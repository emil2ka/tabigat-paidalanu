(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,P=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,je=36285,Me=36286,Ne=2300,Pe=2301,F=2302,Fe=2303,Ie=2400,Le=2401,I=2402,Re=3200,ze=`srgb`,Be=`srgb-linear`,Ve=`linear`,He=`srgb`,Ue=7680,We=35044,Ge=2e3;function Ke(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ye(){let e=Je(`canvas`);return e.style.display=`block`,e}var Xe={};function Ze(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function $e(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function et(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function tt(...e){let t=e.join(` `);t in Xe||(Xe[t]=!0,$e(...e))}function nt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var rt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},it=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},at=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ot=1234567,st=Math.PI/180,ct=180/Math.PI;function lt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(at[e&255]+at[e>>8&255]+at[e>>16&255]+at[e>>24&255]+`-`+at[t&255]+at[t>>8&255]+`-`+at[t>>16&15|64]+at[t>>24&255]+`-`+at[n&63|128]+at[n>>8&255]+`-`+at[n>>16&255]+at[n>>24&255]+at[r&255]+at[r>>8&255]+at[r>>16&255]+at[r>>24&255]).toLowerCase()}function ut(e,t,n){return Math.max(t,Math.min(n,e))}function dt(e,t){return(e%t+t)%t}function ft(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function pt(e,t,n){return e===t?0:(n-e)/(t-e)}function mt(e,t,n){return(1-n)*e+n*t}function ht(e,t,n,r){return mt(e,t,1-Math.exp(-n*r))}function gt(e,t=1){return t-Math.abs(dt(e,t*2)-t)}function _t(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function vt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function yt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function bt(e,t){return e+Math.random()*(t-e)}function xt(e){return e*(.5-Math.random())}function St(e){e!==void 0&&(ot=e);let t=ot+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ct(e){return e*st}function wt(e){return e*ct}function Tt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Et(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Dt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ot(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:$e(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function kt(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function At(e,t){if(t.constructor===Float32Array)return e;let n=kt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function jt(e,t){if(t.constructor===Float32Array)return e;let n=kt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Mt={DEG2RAD:st,RAD2DEG:ct,generateUUID:lt,clamp:ut,euclideanModulo:dt,mapLinear:ft,inverseLerp:pt,lerp:mt,damp:ht,pingpong:gt,smoothstep:_t,smootherstep:vt,randInt:yt,randFloat:bt,randFloatSpread:xt,seededRandom:St,degToRad:Ct,radToDeg:wt,isPowerOfTwo:Tt,ceilPowerOfTwo:Et,floorPowerOfTwo:Dt,setQuaternionFromProperEuler:Ot,normalize:jt,denormalize:At},L=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:$e(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ft.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ft.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pt.copy(this).projectOnVector(e),this.sub(Pt)}reflect(e){return this.sub(Pt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pt=new R,Ft=new Nt,It=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Lt.makeScale(e,t)),this}rotate(e){return tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Lt.makeRotation(-e)),this}translate(e,t){return tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Lt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lt=new It,Rt=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zt=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bt(){let e={enabled:!0,workingColorSpace:Be,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ht(e.r),e.g=Ht(e.g),e.b=Ht(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ut(e.r),e.g=Ut(e.g),e.b=Ut(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ve:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Be]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:Rt,fromXYZ:zt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:He,toXYZ:Rt,fromXYZ:zt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var Vt=Bt();function Ht(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ut(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Wt,Gt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wt===void 0&&(Wt=Je(`canvas`)),Wt.width=e.width,Wt.height=e.height;let t=Wt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Wt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ht(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ht(t[e]/255)*255):t[e]=Ht(t[e]);return{data:t,width:e.width,height:e.height}}return $e(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Kt=0,qt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kt++}),this.uuid=lt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Jt(r[t].image)):e.push(Jt(r[t]))}else e=Jt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Jt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Gt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:($e(`Texture: Unable to serialize Texture.`),{})}var Yt=0,Xt=new R,Zt=class r extends it{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yt++}),this.uuid=lt(),this.name=``,this.source=new qt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new L(0,0),this.repeat=new L(1,1),this.center=new L(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xt).x}get height(){return this.source.getSize(Xt).y}get depth(){return this.source.getSize(Xt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?$e(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null,Zt.DEFAULT_MAPPING=300,Zt.DEFAULT_ANISOTROPY=1;var Qt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$t=class extends it{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Zt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new qt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},en=class extends $t{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tn=class extends Zt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},nn=class extends Zt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},rn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/an.setFromMatrixColumn(e,0).length(),i=1/an.setFromMatrixColumn(e,1).length(),a=1/an.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sn,e,cn)}lookAt(e,t,n){let r=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ln.crossVectors(n,dn),ln.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ln.crossVectors(n,dn)),ln.normalize(),un.crossVectors(dn,ln),r[0]=ln.x,r[4]=un.x,r[8]=dn.x,r[1]=ln.y,r[5]=un.y,r[9]=dn.y,r[2]=ln.z,r[6]=un.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=an.set(r[0],r[1],r[2]).length(),o=an.set(r[4],r[5],r[6]).length(),s=an.set(r[8],r[9],r[10]).length();i<0&&(a=-a),on.copy(this);let c=1/a,l=1/o,u=1/s;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=l,on.elements[5]*=l,on.elements[6]*=l,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,t.setFromRotationMatrix(on),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},an=new R,on=new rn,sn=new R(0,0,0),cn=new R(1,1,1),ln=new R,un=new R,dn=new R,fn=new rn,pn=new Nt,mn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ut(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ut(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:$e(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pn.setFromEuler(this),this.setFromQuaternion(pn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER=`XYZ`;var hn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gn=0,_n=new R,vn=new Nt,yn=new rn,bn=new R,xn=new R,Sn=new R,Cn=new Nt,wn=new R(1,0,0),Tn=new R(0,1,0),En=new R(0,0,1),Dn={type:`added`},On={type:`removed`},kn={type:`childadded`,child:null},An={type:`childremoved`,child:null},jn=class e extends it{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gn++}),this.uuid=lt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new mn,r=new Nt,i=new R(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rn},normalMatrix:{value:new It}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vn.setFromAxisAngle(e,t),this.quaternion.multiply(vn),this}rotateOnWorldAxis(e,t){return vn.setFromAxisAngle(e,t),this.quaternion.premultiply(vn),this}rotateX(e){return this.rotateOnAxis(wn,e)}rotateY(e){return this.rotateOnAxis(Tn,e)}rotateZ(e){return this.rotateOnAxis(En,e)}translateOnAxis(e,t){return _n.copy(e).applyQuaternion(this.quaternion),this.position.add(_n.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wn,e)}translateY(e){return this.translateOnAxis(Tn,e)}translateZ(e){return this.translateOnAxis(En,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bn.copy(e):bn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(xn,bn,this.up):yn.lookAt(bn,xn,this.up),this.quaternion.setFromRotationMatrix(yn),r&&(yn.extractRotation(r.matrixWorld),vn.setFromRotationMatrix(yn),this.quaternion.premultiply(vn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(et(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dn),kn.child=e,this.dispatchEvent(kn),kn.child=null):et(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(On),An.child=e,this.dispatchEvent(An),An.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dn),kn.child=e,this.dispatchEvent(kn),kn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xn,e,Sn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xn,Cn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};jn.DEFAULT_UP=new R(0,1,0),jn.DEFAULT_MATRIX_AUTO_UPDATE=!0,jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=class extends jn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Nn={type:`move`},Pn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Ln={h:0,s:0,l:0};function Rn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var zn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Vt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Vt.workingColorSpace){if(e=dt(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Rn(i,r,e+1/3),this.g=Rn(i,r,e),this.b=Rn(i,r,e-1/3)}return Vt.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&$e(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:$e(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);$e(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=Fn[e.toLowerCase()];return n===void 0?$e(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ht(e.r),this.g=Ht(e.g),this.b=Ht(e.b),this}copyLinearToSRGB(e){return this.r=Ut(e.r),this.g=Ut(e.g),this.b=Ut(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return Vt.workingToColorSpace(Bn.copy(this),e),Math.round(ut(Bn.r*255,0,255))*65536+Math.round(ut(Bn.g*255,0,255))*256+Math.round(ut(Bn.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.workingToColorSpace(Bn.copy(this),t);let n=Bn.r,r=Bn.g,i=Bn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Vt.workingColorSpace){return Vt.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=ze){Vt.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,n=Bn.g,r=Bn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(Ln);let n=mt(In.h,Ln.h,t),r=mt(In.s,Ln.s,t),i=mt(In.l,Ln.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new zn;zn.NAMES=Fn;var Vn=class extends jn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new R,Un=new R,Wn=new R,Gn=new R,Kn=new R,qn=new R,Jn=new R,Yn=new R,Xn=new R,Zn=new R,Qn=new Qt,$n=new Qt,er=new Qt,tr=class e{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Hn.subVectors(e,t),r.cross(Hn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Hn.subVectors(r,t),Un.subVectors(n,t),Wn.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(Un),s=Hn.dot(Wn),c=Un.dot(Un),l=Un.dot(Wn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Gn)!==null&&Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Gn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Gn.x),s.addScaledVector(a,Gn.y),s.addScaledVector(o,Gn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Qn.setScalar(0),$n.setScalar(0),er.setScalar(0),Qn.fromBufferAttribute(e,t),$n.fromBufferAttribute(e,n),er.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Qn,i.x),a.addScaledVector($n,i.y),a.addScaledVector(er,i.z),a}static isFrontFacing(e,t,n,r){return Hn.subVectors(n,t),Un.subVectors(e,t),Hn.cross(Un).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),Hn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Kn.subVectors(r,n),qn.subVectors(i,n),Yn.subVectors(e,n);let s=Kn.dot(Yn),c=qn.dot(Yn);if(s<=0&&c<=0)return t.copy(n);Xn.subVectors(e,r);let l=Kn.dot(Xn),u=qn.dot(Xn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Kn,a);Zn.subVectors(e,i);let f=Kn.dot(Zn),p=qn.dot(Zn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(qn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Jn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Jn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Kn,a).addScaledVector(qn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nr=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ir.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ir.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ir.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ir):ir.fromBufferAttribute(r,t),ir.applyMatrix4(e.matrixWorld),this.expandByPoint(ir);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ar.copy(e.boundingBox)),ar.applyMatrix4(e.matrixWorld),this.union(ar)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ir),ir.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),pr.subVectors(this.max,fr),or.subVectors(e.a,fr),sr.subVectors(e.b,fr),cr.subVectors(e.c,fr),lr.subVectors(sr,or),ur.subVectors(cr,sr),dr.subVectors(or,cr);let t=[0,-lr.z,lr.y,0,-ur.z,ur.y,0,-dr.z,dr.y,lr.z,0,-lr.x,ur.z,0,-ur.x,dr.z,0,-dr.x,-lr.y,lr.x,0,-ur.y,ur.x,0,-dr.y,dr.x,0];return!gr(t,or,sr,cr,pr)||(t=[1,0,0,0,1,0,0,0,1],!gr(t,or,sr,cr,pr))?!1:(mr.crossVectors(lr,ur),t=[mr.x,mr.y,mr.z],gr(t,or,sr,cr,pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ir).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ir).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rr=[new R,new R,new R,new R,new R,new R,new R,new R],ir=new R,ar=new nr,or=new R,sr=new R,cr=new R,lr=new R,ur=new R,dr=new R,fr=new R,pr=new R,mr=new R,hr=new R;function gr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){hr.fromArray(e,a);let o=i.x*Math.abs(hr.x)+i.y*Math.abs(hr.y)+i.z*Math.abs(hr.z),s=t.dot(hr),c=n.dot(hr),l=r.dot(hr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _r=new R,vr=new L,yr=0,br=class extends it{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=We,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:kt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix3(e),this.setXY(t,vr.x,vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix4(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyNormalMatrix(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.transformDirection(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?At(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?jt(e,this.array):Math.round(e*t)}},xr=class extends br{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Sr=class extends br{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Cr=class extends br{constructor(e,t,n){super(new Float32Array(e),t,n)}},wr=new nr,Tr=new R,Er=new R,Dr=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Tr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Er.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Er)),this.expandByPoint(Tr.copy(e.center).sub(Er))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Or=0,kr=new rn,Ar=new jn,jr=new R,Mr=new nr,Nr=new nr,Pr=new R,Fr=class e extends it{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Or++}),this.uuid=lt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ke(e)?Sr:xr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new It().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kr.makeRotationFromQuaternion(e),this.applyMatrix4(kr),this}rotateX(e){return kr.makeRotationX(e),this.applyMatrix4(kr),this}rotateY(e){return kr.makeRotationY(e),this.applyMatrix4(kr),this}rotateZ(e){return kr.makeRotationZ(e),this.applyMatrix4(kr),this}translate(e,t,n){return kr.makeTranslation(e,t,n),this.applyMatrix4(kr),this}scale(e,t,n){return kr.makeScale(e,t,n),this.applyMatrix4(kr),this}lookAt(e){return Ar.lookAt(e),Ar.updateMatrix(),this.applyMatrix4(Ar.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Cr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&$e(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)et(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Mr.setFromBufferAttribute(n),this.morphTargetsRelative?(Pr.addVectors(this.boundingBox.min,Mr.min),this.boundingBox.expandByPoint(Pr),Pr.addVectors(this.boundingBox.max,Mr.max),this.boundingBox.expandByPoint(Pr)):(this.boundingBox.expandByPoint(Mr.min),this.boundingBox.expandByPoint(Mr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)et(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new R,1/0);else if(e){let n=this.boundingSphere.center;if(Mr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Nr.setFromBufferAttribute(n),this.morphTargetsRelative?(Pr.addVectors(Mr.min,Nr.min),Mr.expandByPoint(Pr),Pr.addVectors(Mr.max,Nr.max),Mr.expandByPoint(Pr)):(Mr.expandByPoint(Nr.min),Mr.expandByPoint(Nr.max))}Mr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Pr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Pr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Pr.fromBufferAttribute(a,t),o&&(jr.fromBufferAttribute(e,t),Pr.add(jr)),r=Math.max(r,n.distanceToSquared(Pr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&et(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new br(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new R,s[e]=new R;let l=new R,u=new R,d=new R,f=new L,p=new L,m=new L,h=new R,g=new R;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new R,b=new R,x=new R,S=new R;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new br(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new R,i=new R,a=new R,o=new R,s=new R,c=new R,l=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pr.fromBufferAttribute(e,t),Pr.normalize(),e.setXYZ(t,Pr.x,Pr.y,Pr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new br(a,r,i)}if(this.index===null)return $e(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ir=new R,Lr=new R,Rr=new It,zr=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ir.subVectors(n,t).cross(Lr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ir),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rr.getNormalMatrix(e),r=this.coplanarPoint(Ir).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Br=0,Vr=class extends it{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Br++}),this.uuid=lt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ue,this.stencilZFail=Ue,this.stencilZPass=Ue,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?$e(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new zn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new zr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new L().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new L().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Hr=new R,Ur=new R,Wr=new R,Gr=new R,Kr=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hr.copy(this.origin).addScaledVector(this.direction,t),Hr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ur.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(Ur);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Wr),o=Gr.dot(this.direction),s=-Gr.dot(Wr),c=Gr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ur).addScaledVector(Wr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Hr.subVectors(e.center,this.origin);let n=Hr.dot(this.direction),r=Hr.dot(Hr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Hr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=N*(le*D+P*A+ue*te);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qr=class extends Vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new zn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jr=new rn,Yr=new Kr,Xr=new Dr,Zr=new R,Qr=new R,$r=new R,ei=new R,ti=new R,ni=new R,ri=new R,ii=new R,ai=class extends jn{constructor(e=new Fr,t=new qr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ni.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ti.fromBufferAttribute(s,e),a?ni.addScaledVector(ti,r):ni.addScaledVector(ti.sub(t),r))}t.add(ni)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Yr.copy(e.ray).recast(e.near),Xr.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(Xr,Zr)===null||Yr.origin.distanceToSquared(Zr)>(e.far-e.near)**2)||(Jr.copy(i).invert(),Yr.copy(e.ray).applyMatrix4(Jr),(n.boundingBox===null||Yr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Yr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=si(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=si(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=si(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=si(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function oi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ii.copy(s),ii.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ii);return l<n.near||l>n.far?null:{distance:l,point:ii.clone(),object:e}}function si(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Qr),e.getVertexPosition(c,$r),e.getVertexPosition(l,ei);let u=oi(e,t,n,r,Qr,$r,ei,ri);if(u){let e=new R;tr.getBarycoord(ri,Qr,$r,ei,e),i&&(u.uv=tr.getInterpolatedAttribute(i,s,c,l,e,new L)),a&&(u.uv1=tr.getInterpolatedAttribute(a,s,c,l,e,new L)),o&&(u.normal=tr.getInterpolatedAttribute(o,s,c,l,e,new R),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new R,materialIndex:0};tr.getNormal(Qr,$r,ei,t.normal),u.face=t,u.barycoord=e}return u}var ci=class extends Zt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},li=new Dr,ui=new L(.5,.5),di=new R,fi=class{constructor(e=new zr,t=new zr,n=new zr,r=new zr,i=new zr,a=new zr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(e){return li.center.set(0,0,0),li.radius=.7071067811865476+ui.distanceTo(e.center),li.applyMatrix4(e.matrixWorld),this.intersectsSphere(li)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(di.x=r.normal.x>0?e.max.x:e.min.x,di.y=r.normal.y>0?e.max.y:e.min.y,di.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(di)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pi=new rn,mi=class e{constructor(){this.coordinateSystem=Ge,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];pi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new fi),n[e].setFromProjectionMatrix(pi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new fi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},hi=class extends Zt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gi=class extends Zt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_i=class extends gi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vi=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yi=class e extends Fr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Cr(c,3)),this.setAttribute(`normal`,new Cr(l,3)),this.setAttribute(`uv`,new Cr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new R;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bi=class e extends Fr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new R,l=new L;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Cr(a,3)),this.setAttribute(`normal`,new Cr(o,3)),this.setAttribute(`uv`,new Cr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xi=class e extends Fr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Cr(u,3)),this.setAttribute(`normal`,new Cr(d,3)),this.setAttribute(`uv`,new Cr(f,2));function _(){let a=new R,_=new R,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new L,m=new R,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Si=class e extends xi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ci=class e extends Fr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Cr(i,3)),this.setAttribute(`normal`,new Cr(i.slice(),3)),this.setAttribute(`uv`,new Cr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new R,r=new R,i=new R;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new R;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new R;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new R,t=new R,n=new R,r=new R,o=new L,s=new L,c=new L;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},wi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new L:new R);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,r=[],i=[],a=[],o=new R,s=new rn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new R)}i[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ut(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ut(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ti=class extends wi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new L){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ei=class extends Ti{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Di(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Oi=new R,ki=new R,Ai=new Di,ji=new Di,Mi=new Di,Ni=class extends wi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new R){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ki.subVectors(r[0],r[1]).add(r[0]),c=ki);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Oi.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Oi),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ai.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ji.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Mi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ai.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ji.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Mi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ai.calc(s),ji.calc(s),Mi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pi(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Fi(e,t){let n=1-e;return n*n*t}function Ii(e,t){return 2*(1-e)*e*t}function Li(e,t){return e*e*t}function Ri(e,t,n,r){return Fi(e,t)+Ii(e,n)+Li(e,r)}function zi(e,t){let n=1-e;return n*n*n*t}function Bi(e,t){let n=1-e;return 3*n*n*e*t}function Vi(e,t){return 3*(1-e)*e*e*t}function Hi(e,t){return e*e*e*t}function Ui(e,t,n,r,i){return zi(e,t)+Bi(e,n)+Vi(e,r)+Hi(e,i)}var Wi=class extends wi{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ui(e,r.x,i.x,a.x,o.x),Ui(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gi=class extends wi{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ui(e,r.x,i.x,a.x,o.x),Ui(e,r.y,i.y,a.y,o.y),Ui(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ki=class extends wi{constructor(e=new L,t=new L){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qi=class extends wi{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ji=class extends wi{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ri(e,r.x,i.x,a.x),Ri(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yi=class extends wi{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ri(e,r.x,i.x,a.x),Ri(e,r.y,i.y,a.y),Ri(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xi=class extends wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new L){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Pi(o,s.x,c.x,l.x,u.x),Pi(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this}},Zi=Object.freeze({__proto__:null,ArcCurve:Ei,CatmullRomCurve3:Ni,CubicBezierCurve:Wi,CubicBezierCurve3:Gi,EllipseCurve:Ti,LineCurve:Ki,LineCurve3:qi,QuadraticBezierCurve:Ji,QuadraticBezierCurve3:Yi,SplineCurve:Xi}),Qi=class extends wi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Zi[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Zi[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},$i=class extends Qi{constructor(e){super(),this.type=`Path`,this.currentPoint=new L,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ki(this.currentPoint.clone(),new L(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Ji(this.currentPoint.clone(),new L(e,t),new L(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Wi(this.currentPoint.clone(),new L(e,t),new L(n,r),new L(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Xi([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ti(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ea=class extends $i{constructor(e){super(e),this.uuid=lt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new $i().fromJSON(n))}return this}};function ta(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=na(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=la(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ia(a,o,n,s,c,l,0),o}function na(e,t,n,r,i){let a;if(i===Na(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Aa(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Aa(i/r|0,e[i],e[i+1],a);return a&&Sa(a,a.next)&&(ja(a),a=a.next),a}function ra(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Sa(n,n.next)||xa(n.prev,n,n.next)===0)){if(ja(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ia(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ma(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?oa(e,r,i,a):aa(e))t.push(c.i,e.i,l.i),ja(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=sa(ra(e),t),ia(e,t,n,r,i,a,2)):o===2&&ca(e,t,n,r,i,a):ia(ra(e),t,n,r,i,a,1);break}}}function aa(e){let t=e.prev,n=e,r=e.next;if(xa(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&ya(i,s,a,c,o,l,m.x,m.y)&&xa(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function oa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(xa(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ga(p,m,t,n,r),v=ga(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ya(s,u,c,d,l,f,y.x,y.y)&&xa(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ya(s,u,c,d,l,f,b.x,b.y)&&xa(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ya(s,u,c,d,l,f,y.x,y.y)&&xa(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ya(s,u,c,d,l,f,b.x,b.y)&&xa(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function sa(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Sa(r,i)&&Ca(r,n,n.next,i)&&Da(r,i)&&Da(i,r)&&(t.push(r.i,n.i,i.i),ja(n),ja(n.next),n=e=i),n=n.next}while(n!==e);return ra(n)}function ca(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ba(o,e)){let s=ka(o,e);o=ra(o,o.next),s=ra(s,s.next),ia(o,t,n,r,i,a,0),ia(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function la(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=na(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(_a(o))}i.sort(ua);for(let e=0;e<i.length;e++)n=da(i[e],n);return n}function ua(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function da(e,t){let n=fa(e,t);if(!n)return t;let r=ka(n,e);return ra(r,r.next),ra(n,n.next)}function fa(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Sa(e,n))return n;do{if(Sa(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&va(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Da(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&pa(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function pa(e,t){return xa(e.prev,e,t.prev)<0&&xa(t.next,e,e.next)<0}function ma(e,t,n,r){let i=e;do i.z===0&&(i.z=ga(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ha(i)}function ha(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ga(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function _a(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function va(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ya(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&va(e,t,n,r,i,a,o,s)}function ba(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ea(e,t)&&(Da(e,t)&&Da(t,e)&&Oa(e,t)&&(xa(e.prev,e,t.prev)||xa(e,t.prev,t))||Sa(e,t)&&xa(e.prev,e,e.next)>0&&xa(t.prev,t,t.next)>0)}function xa(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Sa(e,t){return e.x===t.x&&e.y===t.y}function Ca(e,t,n,r){let i=Ta(xa(e,t,n)),a=Ta(xa(e,t,r)),o=Ta(xa(n,r,e)),s=Ta(xa(n,r,t));return!!(i!==a&&o!==s||i===0&&wa(e,n,t)||a===0&&wa(e,r,t)||o===0&&wa(n,e,r)||s===0&&wa(n,t,r))}function wa(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ta(e){return e>0?1:e<0?-1:0}function Ea(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ca(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Da(e,t){return xa(e.prev,e,e.next)<0?xa(e,t,e.next)>=0&&xa(e,e.prev,t)>=0:xa(e,t,e.prev)<0||xa(e,e.next,t)<0}function Oa(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function ka(e,t){let n=Ma(e.i,e.x,e.y),r=Ma(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Aa(e,t,n,r){let i=Ma(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ja(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ma(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Na(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Pa=class{static triangulate(e,t,n=2){return ta(e,t,n)}},Fa=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Ia(e),La(n,e);let a=e.length;t.forEach(Ia);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,La(n,t[e]);let o=Pa.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Ia(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function La(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ra=class e extends Fr{constructor(e=new ea([new L(.5,.5),new L(-.5,.5),new L(-.5,-.5),new L(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new Cr(r,3)),this.setAttribute(`uv`,new Cr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?za:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new R,b=new R,x=new R}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Fa.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Fa.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||et(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new L(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new L(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],te,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];te=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),te[e]=A(t[e],t[r],t[i]);j.push(te),M=M.concat(te)}let ne;if(p===0)ne=Fa.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];te=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],te[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=Fa.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];te=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],te[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}ie(),ae();function ie(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];ce(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];ce(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ae(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function le(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ba(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Zi[i.type]().fromJSON(i)),new e(r,t.options)}},za={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new L(a,o),new L(s,c),new L(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new L(o,1-c),new L(l,1-d),new L(f,1-m),new L(h,1-_)]:[new L(s,1-c),new L(u,1-d),new L(p,1-m),new L(g,1-_)]}};function Ba(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Va=class e extends Ci{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ha=class e extends Fr{constructor(e=[new L(0,-.5),new L(.5,0),new L(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ut(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new R,d=new L,f=new R,p=new R,m=new R,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Cr(a,3)),this.setAttribute(`uv`,new Cr(o,2)),this.setAttribute(`normal`,new Cr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Ua=class e extends Ci{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Wa=class e extends Fr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Cr(p,3)),this.setAttribute(`normal`,new Cr(m,3)),this.setAttribute(`uv`,new Cr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ga=class e extends Fr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new R,p=new L;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Cr(s,3)),this.setAttribute(`normal`,new Cr(c,3)),this.setAttribute(`uv`,new Cr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ka=class e extends Fr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new R,d=new R,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Cr(p,3)),this.setAttribute(`normal`,new Cr(m,3)),this.setAttribute(`uv`,new Cr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},qa=class e extends Fr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new R,f=new R,p=new R;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Cr(c,3)),this.setAttribute(`normal`,new Cr(l,3)),this.setAttribute(`uv`,new Cr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Ja=class e extends Fr{constructor(e=new Yi(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,s=new R,c=new L,l=new R,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Cr(u,3)),this.setAttribute(`normal`,new Cr(d,3)),this.setAttribute(`uv`,new Cr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Zi[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ya(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Za(i))i.isRenderTargetTexture?($e(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Za(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Xa(e){let t={};for(let n=0;n<e.length;n++){let r=Ya(e[n]);for(let e in r)t[e]=r[e]}return t}function Za(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Qa(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function $a(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vt.workingColorSpace}var eo={clone:Ya,merge:Xa},to=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,no=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ro=class extends Vr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=to,this.fragmentShader=no,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ya(e.uniforms),this.uniformsGroups=Qa(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new zn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Qt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new It().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new rn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},io=class extends ro{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ao=class extends Vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new zn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oo=class extends Vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Re,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},so=class extends Vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function co(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function lo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var uo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},fo=class extends uo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ie,endingEnd:Ie}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},po=class extends uo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},mo=class extends uo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ho=class extends uo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=vo(n,t,g,y,r);i[p]=go(x,o,_,b,m)}return i}};function go(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function _o(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function vo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=go(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=_o(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var yo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=co(t,this.TimeBufferType),this.values=co(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:co(e.times,Array),values:co(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),lo(e.settings)&&(n.settings={inTangents:co(e.settings.inTangents,Array),outTangents:co(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ne:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case Fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return $e(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ne;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;lo(this.settings)&&(bo(this.settings.inTangents,e),bo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;lo(this.settings)&&(xo(this.settings.inTangents,e),xo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(et(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){et(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){et(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){et(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,lo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function bo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function xo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}yo.prototype.ValueTypeName=``,yo.prototype.TimeBufferType=Float32Array,yo.prototype.ValueBufferType=Float32Array,yo.prototype.DefaultInterpolation=Pe;var So=class extends yo{constructor(e,t,n){super(e,t,n)}};So.prototype.ValueTypeName=`bool`,So.prototype.ValueBufferType=Array,So.prototype.DefaultInterpolation=Ne,So.prototype.InterpolantFactoryMethodLinear=void 0,So.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends yo{constructor(e,t,n,r){super(e,t,n,r)}};Co.prototype.ValueTypeName=`color`;var wo=class extends yo{constructor(e,t,n,r){super(e,t,n,r)}};wo.prototype.ValueTypeName=`number`;var To=class extends uo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Nt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Eo=class extends yo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}};Eo.prototype.ValueTypeName=`quaternion`,Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends yo{constructor(e,t,n){super(e,t,n)}};Do.prototype.ValueTypeName=`string`,Do.prototype.ValueBufferType=Array,Do.prototype.DefaultInterpolation=Ne,Do.prototype.InterpolantFactoryMethodLinear=void 0,Do.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends yo{constructor(e,t,n,r){super(e,t,n,r)}};Oo.prototype.ValueTypeName=`vector`;var ko=class extends jn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new zn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ao=class extends ko{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},jo=new rn,Mo=new R,No=new R,Po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new L(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fi,this._frameExtents=new L(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mo),No.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(No),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(jo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fo=new R,Io=new Nt,Lo=new R,Ro=class extends jn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fo,Io,Lo),Lo.x===1&&Lo.y===1&&Lo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Io,Lo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Fo,Io,Lo),Lo.x===1&&Lo.y===1&&Lo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Io,Lo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zo=new R,Bo=new L,Vo=new L,Ho=class extends Ro{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ct*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(st*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ct*2*Math.atan(Math.tan(st*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zo.x,zo.y).multiplyScalar(-e/zo.z),zo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zo.x,zo.y).multiplyScalar(-e/zo.z)}getViewSize(e,t){return this.getViewBounds(e,Bo,Vo),t.subVectors(Vo,Bo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(st*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Uo=class extends Ro{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wo=class extends Po{constructor(){super(new Uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Go=class extends ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.shadow=new Wo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ko=-90,qo=1,Jo=class extends jn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ho(Ko,qo,e,t);r.layers=this.layers,this.add(r);let i=new Ho(Ko,qo,e,t);i.layers=this.layers,this.add(i);let a=new Ho(Ko,qo,e,t);a.layers=this.layers,this.add(a);let o=new Ho(Ko,qo,e,t);o.layers=this.layers,this.add(o);let s=new Ho(Ko,qo,e,t);s.layers=this.layers,this.add(s);let c=new Ho(Ko,qo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Yo=class extends Ho{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Xo=`\\[\\]\\.:\\/`,Zo=RegExp(`[\\[\\]\\.:\\/]`,`g`),Qo=`[^\\[\\]\\.:\\/]`,$o=`[^`+Xo.replace(`\\.`,``)+`]`,es=`((?:WC+[\\/:])*)`.replace(`WC`,Qo),ts=`(WCOD+)?`.replace(`WCOD`,$o),ns=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Qo),rs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Qo),is=RegExp(`^`+es+ts+ns+rs+`$`),as=[`material`,`materials`,`bones`,`map`],os=class{constructor(e,t,n){let r=n||ss.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ss=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Zo,``)}static parseTrackName(e){let t=is.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);as.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$e(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){et(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){et(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){et(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){et(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){et(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){et(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){et(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;et(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){et(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){et(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ss.Composite=os,ss.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ss.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ss.prototype.GetterByBindingType=[ss.prototype._getValue_direct,ss.prototype._getValue_array,ss.prototype._getValue_arrayElement,ss.prototype._getValue_toArray],ss.prototype.SetterByBindingTypeAndVersioning=[[ss.prototype._setValue_direct,ss.prototype._setValue_direct_setNeedsUpdate,ss.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ss.prototype._setValue_array,ss.prototype._setValue_array_setNeedsUpdate,ss.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ss.prototype._setValue_arrayElement,ss.prototype._setValue_arrayElement_setNeedsUpdate,ss.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ss.prototype._setValue_fromArray,ss.prototype._setValue_fromArray_setNeedsUpdate,ss.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function cs(e,t,n,r){let i=ls(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case O:return e*t/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ls(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?$e(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function us(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ds(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var fs={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,lights_fragment_begin:`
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},z={common:{diffuse:{value:new zn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new L(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new zn(16777215)},opacity:{value:1},center:{value:new L(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},ps={basic:{uniforms:Xa([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.fog]),vertexShader:fs.meshbasic_vert,fragmentShader:fs.meshbasic_frag},lambert:{uniforms:Xa([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new zn(0)},envMapIntensity:{value:1}}]),vertexShader:fs.meshlambert_vert,fragmentShader:fs.meshlambert_frag},phong:{uniforms:Xa([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new zn(0)},specular:{value:new zn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fs.meshphong_vert,fragmentShader:fs.meshphong_frag},standard:{uniforms:Xa([z.common,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.roughnessmap,z.metalnessmap,z.fog,z.lights,{emissive:{value:new zn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fs.meshphysical_vert,fragmentShader:fs.meshphysical_frag},toon:{uniforms:Xa([z.common,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.gradientmap,z.fog,z.lights,{emissive:{value:new zn(0)}}]),vertexShader:fs.meshtoon_vert,fragmentShader:fs.meshtoon_frag},matcap:{uniforms:Xa([z.common,z.bumpmap,z.normalmap,z.displacementmap,z.fog,{matcap:{value:null}}]),vertexShader:fs.meshmatcap_vert,fragmentShader:fs.meshmatcap_frag},points:{uniforms:Xa([z.points,z.fog]),vertexShader:fs.points_vert,fragmentShader:fs.points_frag},dashed:{uniforms:Xa([z.common,z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fs.linedashed_vert,fragmentShader:fs.linedashed_frag},depth:{uniforms:Xa([z.common,z.displacementmap]),vertexShader:fs.depth_vert,fragmentShader:fs.depth_frag},normal:{uniforms:Xa([z.common,z.bumpmap,z.normalmap,z.displacementmap,{opacity:{value:1}}]),vertexShader:fs.meshnormal_vert,fragmentShader:fs.meshnormal_frag},sprite:{uniforms:Xa([z.sprite,z.fog]),vertexShader:fs.sprite_vert,fragmentShader:fs.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fs.background_vert,fragmentShader:fs.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:fs.backgroundCube_vert,fragmentShader:fs.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fs.cube_vert,fragmentShader:fs.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fs.equirect_vert,fragmentShader:fs.equirect_frag},distance:{uniforms:Xa([z.common,z.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fs.distance_vert,fragmentShader:fs.distance_frag},shadow:{uniforms:Xa([z.lights,z.fog,{color:{value:new zn(0)},opacity:{value:1}}]),vertexShader:fs.shadow_vert,fragmentShader:fs.shadow_frag}};ps.physical={uniforms:Xa([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new L(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new zn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new L},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new zn(0)},specularColor:{value:new zn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new L},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:fs.meshphysical_vert,fragmentShader:fs.meshphysical_frag};var ms={r:0,b:0,g:0},hs=new rn,gs=new It;gs.set(-1,0,0,0,1,0,0,0,1);function _s(e,t,n,r,i,a){let o=new zn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ai(new yi(1,1,1),new ro({name:`BackgroundCubeMaterial`,uniforms:Ya(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gs),l.material.toneMapped=Vt.getTransfer(i.colorSpace)!==He,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ai(new Wa(2,2),new ro({name:`BackgroundMaterial`,uniforms:Ya(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Vt.getTransfer(i.colorSpace)!==He,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(ms,$a(e)),n.buffers.color.setClear(ms.r,ms.g,ms.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function vs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ys(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function bs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&($e(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&$e(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&$e(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function xs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new zr,s=new It,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ss=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yi(5,5,5),i=new ro({name:`CubemapFromEquirect`,uniforms:Ya(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ai(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Jo(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Cs=256,ws=3,Ts=20,Es=256,Ds=16,Os=3,ks=new R,As=new zn,js=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Jo(1,10,null),this._boxMesh=new ai(new yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ks}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(As));let h=new Jo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ls(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cs,Dt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Cs:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ms(e,!1,!1),n=Math.log2(e)-ws;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ms(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rs()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ls()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ps(),this._integrationMaterial=Fs());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ds);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Os)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Es*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Is());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ms(e,t,n){return new Ss(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:Be,depthBuffer:n})}function Ns(e,t,n){return new ro({name:e,uniforms:t,vertexShader:fs.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ps(){return Ns(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Es}u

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
	`)}function Fs(){return Ns(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ds}},`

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
	`)}function Is(){return Ns(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ts}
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
	`)}function Ls(){return Ns(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Rs(){return Ns(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zs(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Ss(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new js(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new js(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Bs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Vs(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Sr:xr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Hs(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Us(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:et(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ws(e,t,n){let r=new WeakMap,i=new Qt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new tn(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new L(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Gs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ks={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function qs(e,t,n,r,i,a){let o=new en(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Fr;u.setAttribute(`position`,new Cr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Cr([0,2,0,0,2,0],2));let d=new io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ai(u,d),p=new Uo(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new en(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new en(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new gi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Vt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Ks[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Js=new Zt,Ys=new gi(1,1),Xs=new _i(1),Zs=new tn,Qs=new nn,$s=new hi,ec=[],tc=[],nc=new Float32Array(16),rc=new Float32Array(9),ic=new Float32Array(4);function ac(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ec[i];if(a===void 0&&(a=new Float32Array(i),ec[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function oc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cc(e,t){let n=tc[t];n===void 0&&(n=new Int32Array(t),tc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function lc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(oc(n,t))return;e.uniform2fv(this.addr,t),sc(n,t)}}function dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(oc(n,t))return;e.uniform3fv(this.addr,t),sc(n,t)}}function fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(oc(n,t))return;e.uniform4fv(this.addr,t),sc(n,t)}}function pc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(oc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sc(n,t)}else{if(oc(n,r))return;ic.set(r),e.uniformMatrix2fv(this.addr,!1,ic),sc(n,r)}}function mc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(oc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sc(n,t)}else{if(oc(n,r))return;rc.set(r),e.uniformMatrix3fv(this.addr,!1,rc),sc(n,r)}}function hc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(oc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sc(n,t)}else{if(oc(n,r))return;nc.set(r),e.uniformMatrix4fv(this.addr,!1,nc),sc(n,r)}}function gc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(oc(n,t))return;e.uniform2iv(this.addr,t),sc(n,t)}}function vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(oc(n,t))return;e.uniform3iv(this.addr,t),sc(n,t)}}function yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(oc(n,t))return;e.uniform4iv(this.addr,t),sc(n,t)}}function bc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(oc(n,t))return;e.uniform2uiv(this.addr,t),sc(n,t)}}function Sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(oc(n,t))return;e.uniform3uiv(this.addr,t),sc(n,t)}}function Cc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(oc(n,t))return;e.uniform4uiv(this.addr,t),sc(n,t)}}function wc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Tc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?wc(Ys):Js,n.setTexture2D(t||a,i)}function Ec(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Qs,i)}function Dc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?wc(Xs):$s,n.setTextureCube(t||a,i)}function Oc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Zs,i)}function kc(e){switch(e){case 5126:return lc;case 35664:return uc;case 35665:return dc;case 35666:return fc;case 35674:return pc;case 35675:return mc;case 35676:return hc;case 5124:case 35670:return gc;case 35667:case 35671:return _c;case 35668:case 35672:return vc;case 35669:case 35673:return yc;case 5125:return bc;case 36294:return xc;case 36295:return Sc;case 36296:return Cc;case 35678:case 36198:case 36298:case 36306:case 35682:return Tc;case 35679:case 36299:case 36307:return Ec;case 35680:case 36300:case 36308:case 36293:return Dc;case 36289:case 36303:case 36311:case 36292:return Oc}}function Ac(e,t){e.uniform1fv(this.addr,t)}function jc(e,t){let n=ac(t,this.size,2);e.uniform2fv(this.addr,n)}function Mc(e,t){let n=ac(t,this.size,3);e.uniform3fv(this.addr,n)}function Nc(e,t){let n=ac(t,this.size,4);e.uniform4fv(this.addr,n)}function Pc(e,t){let n=ac(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Fc(e,t){let n=ac(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ic(e,t){let n=ac(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Lc(e,t){e.uniform1iv(this.addr,t)}function Rc(e,t){e.uniform2iv(this.addr,t)}function zc(e,t){e.uniform3iv(this.addr,t)}function Bc(e,t){e.uniform4iv(this.addr,t)}function Vc(e,t){e.uniform1uiv(this.addr,t)}function Hc(e,t){e.uniform2uiv(this.addr,t)}function Uc(e,t){e.uniform3uiv(this.addr,t)}function Wc(e,t){e.uniform4uiv(this.addr,t)}function Gc(e,t,n){let r=this.cache,i=t.length,a=cc(n,i);oc(r,a)||(e.uniform1iv(this.addr,a),sc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?wc(Ys):Js;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Kc(e,t,n){let r=this.cache,i=t.length,a=cc(n,i);oc(r,a)||(e.uniform1iv(this.addr,a),sc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Qs,a[e])}function qc(e,t,n){let r=this.cache,i=t.length,a=cc(n,i);oc(r,a)||(e.uniform1iv(this.addr,a),sc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?wc(Xs):$s;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Jc(e,t,n){let r=this.cache,i=t.length,a=cc(n,i);oc(r,a)||(e.uniform1iv(this.addr,a),sc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Zs,a[e])}function Yc(e){switch(e){case 5126:return Ac;case 35664:return jc;case 35665:return Mc;case 35666:return Nc;case 35674:return Pc;case 35675:return Fc;case 35676:return Ic;case 5124:case 35670:return Lc;case 35667:case 35671:return Rc;case 35668:case 35672:return zc;case 35669:case 35673:return Bc;case 5125:return Vc;case 36294:return Hc;case 36295:return Uc;case 36296:return Wc;case 35678:case 36198:case 36298:case 36306:case 35682:return Gc;case 35679:case 36299:case 36307:return Kc;case 35680:case 36300:case 36308:case 36293:return qc;case 36289:case 36303:case 36311:case 36292:return Jc}}var Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kc(t.type)}},Zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yc(t.type)}},Qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},$c=/(\w+)(\])?(\[|\.)?/g;function el(e,t){e.seq.push(t),e.map[t.id]=t}function tl(e,t,n){let r=e.name,i=r.length;for($c.lastIndex=0;;){let a=$c.exec(r),o=$c.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){el(n,l===void 0?new Xc(s,e,t):new Zc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Qc(s),el(n,e)),n=e}}}var nl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);tl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function rl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var il=37297,al=0;function ol(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var sl=new It;function cl(e){Vt._getMatrix(sl,Vt.workingColorSpace,e);let t=`mat3( ${sl.elements.map(e=>e.toFixed(4))} )`;switch(Vt.getTransfer(e)){case Ve:return[t,`LinearTransferOETF`];case He:return[t,`sRGBTransferOETF`];default:return $e(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ll(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ol(e.getShaderSource(t),r)}return i}function ul(e,t){let n=cl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var dl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function fl(e,t){let n=dl[t];return n===void 0?($e(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var pl=new R;function ml(){return Vt.getLuminanceCoefficients(pl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${pl.x.toFixed(4)}, ${pl.y.toFixed(4)}, ${pl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function hl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(vl).join(`
`)}function gl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function _l(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function vl(e){return e!==``}function yl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(e){return e.replace(xl,Cl)}function Cl(e,t){let n=fs[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Sl(n)}var wl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tl(e){return e.replace(wl,El)}function El(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Dl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Ol={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function kl(e){return Ol[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Al={302:`ENVMAP_MODE_REFRACTION`};function jl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Al[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ml={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Nl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ml[e.combine]||`ENVMAP_BLENDING_NONE`}function Pl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=kl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=jl(n),d=Nl(n),f=hl(n),p=gl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vl).join(`
`),g.length>0&&(g+=`
`)):(h=[Dl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(vl).join(`
`),g=[Dl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:fs.tonemapping_pars_fragment,n.toneMapping===0?``:fl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,fs.colorspace_pars_fragment,ul(`linearToOutputTexel`,n.outputColorSpace),ml(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(vl).join(`
`)),o=Sl(o),o=yl(o,n),o=bl(o,n),s=Sl(s),s=yl(s,n),s=bl(s,n),o=Tl(o),s=Tl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=rl(i,i.VERTEX_SHADER,v),x=rl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ll(i,b,`vertex`),n=ll(i,x,`fragment`);et(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):$e(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new nl(i,m),w=_l(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,il)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=al++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Fl=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ll(e),t.set(e,n)),n}},Ll=class{constructor(e){this.id=Fl++,this.code=e,this.usedTimes=0}};function Rl(e){return e===1030||e===37490||e===36285}function zl(e,t,n,r,i,a){let o=new hn,s=new Il,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&$e(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ps[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Vt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Rl(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&Vt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ps[t];n=eo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Pl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Bl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Vl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Hl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ul(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Vl),r.length>1&&r.sort(t||Hl),i.length>1&&i.sort(t||Hl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Wl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ul,e.set(t,[i])):n>=r.length?(i=new Ul,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Gl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new zn};break;case`SpotLight`:n={position:new R,direction:new R,color:new zn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new zn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new zn,groundColor:new zn};break;case`RectAreaLight`:n={color:new zn,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}function Kl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ql=0;function Jl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Yl(e){let t=new Gl,n=Kl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new R);let i=new R,a=new rn,o=new rn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Jl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=z.LTC_FLOAT_1,r.rectAreaLTC2=z.LTC_FLOAT_2):(r.rectAreaLTC1=z.LTC_HALF_1,r.rectAreaLTC2=z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ql++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Xl(e){let t=new Yl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Zl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Xl(e),t.set(n,[a])):r>=i.length?(a=new Xl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ql=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$l=`uniform sampler2D shadow_pass;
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
}`,eu=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],tu=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],nu=new rn,ru=new R,iu=new R;function au(e,t,n){let i=new fi,a=new L,s=new L,c=new Qt,l=new oo,u=new so,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new ro({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L},radius:{value:4}},vertexShader:Ql,fragmentShader:$l}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Fr;y.setAttribute(`position`,new br(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ai(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&($e(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){$e(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){$e(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new en(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new gi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Ss(a.x),p.map.depthTexture=new _i(a.x,m)):(p.map=new en(a.x,a.y),p.map.depthTexture=new gi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&4294967294?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ru.setFromMatrixPosition(d.matrixWorld),e.position.copy(ru),iu.copy(e.position),iu.add(eu[t]),e.up.copy(tu[t]),e.lookAt(iu),e.updateMatrixWorld(),n.makeTranslation(-ru.x,-ru.y,-ru.z),nu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(nu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new en(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ou(e,t){function n(){let t=!1,n=new Qt,r=null,i=new Qt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new zn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Qt().fromArray(ie),se=new Qt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:et(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:et(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:et(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:et(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(te&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function we(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){et(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){et(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){et(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){et(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){et(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){et(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){et(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){et(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){et(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){et(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new zn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:Be}}function su(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new L,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Je(`canvas`)}function O(e,t,n){let r=1,i=Be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),$e(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&$e(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];$e(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||$e(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Ve:Vt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,$e(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),P(e)}function se(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function P(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ue=0;function de(){ue=0}function fe(){return ue}function pe(e){ue=e}function me(){let e=ue;return e>=p.maxTextures&&$e(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e}function he(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ge(e,t){let n=f.get(e);if(e.isVideoTexture&&Re(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)$e(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)$e(`WebGLRenderer: Texture marked for update but image is incomplete`);else{De(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function _e(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?De(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))}function ve(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?De(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function ye(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Oe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let be={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},xe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},Se={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function Ce(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&$e(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,be[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,be[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,be[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,xe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,xe[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,Se[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function we(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=he(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&le(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function Te(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Ee(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=Te(r.start,t.width,4),c=Te(n.start,t.width,4);r.start<=o+1&&s===c&&Te(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function De(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=we(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Vt.getPrimaries(Vt.workingColorSpace),n=t.colorSpace===``?null:Vt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=ze(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);Ce(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&Ee(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=cs(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else $e(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?$e(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=cs(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Be(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Be(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Oe(e,t,n){if(t.image.length!==6)return;let r=we(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Vt.getPrimaries(Vt.workingColorSpace),o=t.colorSpace===``?null:Vt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=ze(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);Ce(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?$e(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Be(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ke(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),I(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Le(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ae(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;I(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Le(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Le(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);I(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Le(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Le(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function je(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ye(t.depthTexture,0):ge(t.depthTexture,0);let o=i.__webglTexture,s=Le(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)I(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)I(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Me(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)je(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?je(t.__webglFramebuffer[0],e,0):je(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ae(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ae(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ne(e,t,n){let r=f.get(e);t!==void 0&&ke(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Me(e)}function Pe(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&I(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Le(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ae(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),Ce(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ke(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ke(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),Ce(o,r),ke(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),Ce(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ke(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ke(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Me(e)}function F(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}}let Fe=[];function Ie(e){if(e.samples>0){if(I(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Fe.length=0,Fe.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Fe.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Fe))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function Le(e){return Math.min(p.maxSamples,e.samples)}function I(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Re(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function ze(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Vt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&$e(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):et(`WebGLTextures: Unsupported texture color space:`,n)),t}function Be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=me,this.resetTextureUnits=de,this.getTextureUnits=fe,this.setTextureUnits=pe,this.setTexture2D=ge,this.setTexture2DArray=_e,this.setTexture3D=ve,this.setTextureCube=ye,this.rebindTextures=Ne,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=I,this.dispose=se}function cu(e,t){function n(n,r=``){let i,a=Vt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var lu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uu=`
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

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ro({vertexShader:lu,fragmentShader:uu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ai(new Wa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends it{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new du,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new L,k=null,A=null,ee=new Ho;ee.viewport=new Qt;let j=new Ho;j.viewport=new Qt;let te=[ee,j],M=new Yo,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Pn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Pn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Pn,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&$e(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&$e(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new en(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new gi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new en(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ct*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new Ho,o.layers.enable(n),o.viewport=new Qt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new vi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let P=new us;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},pu=new rn,mu=new It;mu.set(-1,0,0,0,1,0,0,0,1);function hu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,$a(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(pu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(mu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function gu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?$e(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):$e(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var _u=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vu=null;function yu(){return vu===null&&(vu=new ci(_u,16,16,k,g),vu.name=`DFG_LUT`,vu.minFilter=o,vu.magFilter=o,vu.wrapS=t,vu.wrapT=t,vu.generateMipmaps=!1,vu.needsUpdate=!0),vu}var bu=class{constructor(e={}){let{canvas:t=Ye(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ze;let ce=0,le=0,P=null,ue=-1,de=null,fe=new Qt,pe=new Qt,me=null,he=new zn(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new Qt(0,0,_e,ve),Ce=new Qt(0,0,_e,ve),we=!1,Te=new fi,Ee=new mi,De=!1,Oe=!1,ke=new rn,Ae=new R,je=new Qt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,Be,Ve,He,Ue,We,Ke,qe,Je,Xe,Qe,tt,rt,it,at,ot,st,ct,lt,ut;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,pt,!1),t.addEventListener(`webglcontextrestored`,mt,!1),t.addEventListener(`webglcontextcreationerror`,ht,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dt()}catch(e){throw t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),et(`WebGLRenderer: `+e.message),e}function dt(){Ie=new Bs(F),Ie.init(),ct=new cu(F,Ie),Le=new bs(F,Ie,e,ct),I=new ou(F,Ie),Le.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ae=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),Re=new Us(F),Be=new Bl,Ve=new su(F,Ie,I,Be,Le,ct,Re),He=new zs(N),Ue=new ds(F),lt=new vs(F,Ue),We=new Vs(F,Ue,Re,lt),Ke=new Gs(F,We,Ue,lt,Re),at=new Ws(F,Le,Ve),tt=new xs(Be),qe=new zl(N,He,Ie,Le,lt,tt),Je=new hu(N,Be),Xe=new Wl,Qe=new Zl(Ie),it=new _s(N,He,I,Ke,x,s),rt=new au(N,Ke,Le),ut=new gu(F,Re,Le,I),ot=new ys(F,Ie,Re),st=new Hs(F,Ie,Re),Re.programs=qe.programs,N.capabilities=Le,N.extensions=Ie,N.properties=Be,N.renderLists=Xe,N.shadowMap=rt,N.state=I,N.info=Re}S!==1009&&(ne=new qs(S,t.width,t.height,o,r,i));let ft=new fu(N,F);this.xr=ft,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){ft.isPresenting?$e(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)et(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){$e(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=it.getClearColor(),r=it.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),it.dispose(),Xe.dispose(),Qe.dispose(),Ve.dispose(),Be.dispose(),He.dispose(),Ke.dispose(),We.dispose(),lt.dispose(),ut.dispose(),qe.dispose(),ft.dispose(),ft.removeEventListener(`sessionstart`,St),ft.removeEventListener(`sessionend`,Ct),wt.stop()};function pt(e){e.preventDefault(),Ze(`WebGLRenderer: Context Lost.`),re=!0}function mt(){Ze(`WebGLRenderer: Context Restored.`),re=!1;let e=Re.autoReset,t=rt.enabled,n=rt.autoUpdate,r=rt.needsUpdate,i=rt.type;dt(),Re.autoReset=e,rt.enabled=t,rt.autoUpdate=n,rt.needsUpdate=r,rt.type=i}function ht(e){et(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gt(e){let t=e.target;t.removeEventListener(`dispose`,gt),_t(t)}function _t(e){vt(e),Be.remove(e)}function vt(e){let t=Be.get(e).programs;t!==void 0&&(t.forEach(function(e){qe.releaseProgram(e)}),e.isShaderMaterial&&qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Pt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=We.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;lt.setup(i,r,s,n,c);let h,g=ot;if(c!==null&&(h=Ue.get(c),g=st,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ue.get(c).bytesPerElement:1,o=Be.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function yt(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),De===!0&&tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,jt(e,t,r),e.side=0,e.needsUpdate=!0,jt(e,t,r),e.side=2):jt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Qe.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),Oe=this.localClippingEnabled,De=tt.init(this.clippingPlanes,Oe),De===!0&&tt.setGlobalState(this.clippingPlanes,t),ie!==null&&rt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yt(o,n,t,e),r.add(o)}else yt(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Be.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bt=null;function xt(e){bt&&bt(e)}function St(){wt.stop()}function Ct(){wt.start()}let wt=new us;wt.setAnimationLoop(xt),typeof self<`u`&&wt.setContext(self),this.setAnimationLoop=function(e){bt=e,ft.setAnimationLoop(e),e===null?wt.stop():wt.start()},ft.addEventListener(`sessionstart`,St),ft.addEventListener(`sessionend`,Ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){et(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=ft.enabled===!0&&ft.isPresenting===!0,r=ne!==null&&(P===null||n)&&ne.begin(N,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(t),t=ft.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,P),j=Qe.get(e,M.length),j.init(t),j.state.textureUnits=Ve.getTextureUnits(),M.push(j),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,Ge,t.reversedDepth),Oe=this.localClippingEnabled,De=tt.init(this.clippingPlanes,Oe),k=Xe.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&Tt(e,t,-1/0,N.sortObjects)}Tt(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(be,xe),Ne=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Ne&&it.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&tt.beginShadows();let i=j.state.shadowsArray;if(rt.render(i,e,t),De===!0&&tt.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Dt(n,r,e,a)}Ne&&it.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Et(k,e,n,n.viewport)}}else r.length>0&&Dt(n,r,e,t),Ne&&it.render(e),Et(k,e,t)}P!==null&&le===0&&(Ve.updateMultisampleRenderTarget(P),Ve.updateRenderTargetMipmap(P)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),lt.resetDefaultState(),ue=-1,de=null,M.pop(),M.length>0?(j=M[M.length-1],Ve.setTextureUnits(j.state.textureUnits),De===!0&&tt.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function Tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=Ke.update(e),a=e.material;a.visible&&k.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,je.z,s,t)}}else a.visible&&k.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tt(i[e],t,n,r)}function Et(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),De===!0&&tt.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&Ot(i,t,n),a.length>0&&Ot(a,t,n),o.length>0&&Ot(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Dt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new en(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),ge=N.getClearAlpha(),ge<1&&N.setClearColor(16777215,.5),N.clear(),Ne&&it.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),De===!0&&tt.setGlobalState(N.clippingPlanes,r),Ot(e,n,r),Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,kt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Ot(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&kt(o,t,n,s,l,c)}}function kt(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function At(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function jt(e,t,n){t.isScene!==!0&&(t=Me);let r=Be.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=qe.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=He.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=qe.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tt.uniform),Nt(e,s),r.needsLights=It(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=At(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Mt(e,t,n,r,i){let a=Be.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=jt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function L(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=nl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=Be.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Pt(e,t,n,r,i){t.isScene!==!0&&(t=Me),Ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Vt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=He.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Be.get(r),y=j.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;tt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==tt.numPlanes||v.numIntersection!==tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===At(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Mt(r,t,i,s,h):jt(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,Ve),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,Ve),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,Ve),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,Ve)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,Ve))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,Ve),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,Ve),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,Ve));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&at.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=yu()),w){if(E.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Ft(O,T),a&&r.fog===!0&&Je.refreshFogUniforms(O,a),Je.refreshMaterialUniforms(O,r,ye,ve,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}nl.upload(F,L(v),O,Ve)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(nl.upload(F,L(v),O,Ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ut.update(n,S),ut.bind(n,S)}}return S}function Ft(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function It(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=Be.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Be.get(e.texture).__webglTexture=t,Be.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Be.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=Be.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)Ve.setupRenderTarget(e);else if(o.__hasExternalTextures)Ve.rebindTextures(e,Be.get(e.texture).__webglTexture,Be.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Be.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ve.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Be.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ve.useMultisampledRTT(e)===!1?Be.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ae),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=Be.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Be.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Be.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Lt(e){let t=Be.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){et(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Lt(o);if(u.__formatReadable===!1){et(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){et(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,ct.convert(c),ct.convert(l),a)}finally{let e=P===null?null:Be.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Lt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,ct.convert(l),ct.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:Be.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await nt(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ve.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ct.convert(t.format),_=ct.convert(t.type),v;t.isData3DTexture?(Ve.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ve.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(Ve.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Be.get(e),r=Be.get(t),h=Be.get(n.__renderTarget),g=Be.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Be.has(e)){let n=Be.get(e),r=Be.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){Be.get(e).__webglFramebuffer===void 0&&Ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ve.setTextureCube(e,0):e.isData3DTexture?Ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ve.setTexture2DArray(e,0):Ve.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}},xu={value:0},Su=`
float mHash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float mNoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mHash(i), mHash(i + vec2(1,0)), f.x), mix(mHash(i + vec2(0,1)), mHash(i + vec2(1,1)), f.x), f.y);
}`;function Cu(){let e=new ao({color:`#1f7384`,roughness:.1,metalness:.22,envMapIntensity:1.9,side:2});return e.onBeforeCompile=e=>{e.uniforms.uClock=xu,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWater;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWater = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nuniform float uClock;\nvarying vec3 vWater;\n${Su}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec2 p = vWater.xz * 2.1;
          float t = uClock * 0.55;
          float e = 0.09;
          #define W(q) (mNoise((q) + vec2(t, t * 0.7)) + mNoise((q) * 2.3 - vec2(t * 1.3, -t)) * 0.5)
          vec3 wn = vec3(W(p) - W(p + vec2(e, 0.0)), 0.0, W(p) - W(p + vec2(0.0, e)));
          normal = normalize(normal + (viewMatrix * vec4(wn.x, 0.0, wn.z, 0.0)).xyz * 1.25);
        }`)},e.customProgramCacheKey=()=>`water`,e}function wu(e=2.2,t=.92){return new ro({side:2,transparent:!0,depthWrite:!1,uniforms:{uClock:xu,uK:{value:new L(e,t)}},clipping:!0,vertexShader:`
      #include <clipping_planes_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }`,fragmentShader:`
      #include <clipping_planes_pars_fragment>
      uniform float uClock; uniform vec2 uK; varying vec2 vUv;
      ${Su}
      void main() {
        #include <clipping_planes_fragment>
        float flow = vUv.y * 9.0 + uClock * uK.x * 3.0;
        float n = mNoise(vec2(vUv.x * 14.0, flow)) * 0.6 + mNoise(vec2(vUv.x * 31.0, flow * 1.9)) * 0.4;
        vec3 c = mix(vec3(0.22, 0.52, 0.62), vec3(1.25, 1.32, 1.38), smoothstep(0.38, 0.78, n));
        float edge = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
        float a = uK.y * edge * (0.62 + 0.38 * n) * smoothstep(0.0, 0.42, vUv.y);
        gl_FragColor = vec4(c, a);
      }`})}function Tu(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Fr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Eu(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Eu(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Eu(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new br(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new R(0,1,0),new R(0,0,1);function B(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Du=new R(-.48,.64,.6).normalize(),Ou=`
  vec3 skyColor(vec3 d, vec3 sun) {
    vec3 top = vec3(0.06, 0.19, 0.46), mid = vec3(0.27, 0.50, 0.82), hor = vec3(1.18, 0.88, 0.62);
    vec3 c = mix(mix(hor, mid, smoothstep(0.0, 0.2, d.y)), top, smoothstep(0.16, 0.66, d.y));
    c = mix(c, vec3(0.62, 0.60, 0.62), smoothstep(0.0, -0.12, d.y));
    float s = max(dot(d, sun), 0.0);
    return c + vec3(1.5, 0.85, 0.35) * pow(s, 10.0) * 0.35;
  }`;function ku(e){let t=new Vn;t.add(new ai(new Ka(50,48,24),new ro({side:1,uniforms:{uSun:{value:Du}},vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
        uniform vec3 uSun; varying vec3 vP;
        ${Ou}
        void main() {
          vec3 d = normalize(vP);
          vec3 c = skyColor(d, uSun) + vec3(9.0, 5.8, 2.8) * pow(max(dot(d, uSun), 0.0), 400.0);
          gl_FragColor = vec4(c, 1.0);
        }`})));let n=new js(e),r=n.fromScene(t,.015).texture;return n.dispose(),r}var Au=new Uo(-1,1,1,-1,0,1),ju=new class extends Fr{constructor(){super(),this.setAttribute(`position`,new Cr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Cr([0,2,0,0,2,0],2))}},Mu=class{constructor(e){this._mesh=new ai(ju,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Au)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Nu=new R;function Pu(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Nu.copy(t),Nu[r]=0,Nu.normalize();let l=.5*o/(o+s),u=1-Nu.angleTo(e)/c;return Math.sign(Nu[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Fu=class e extends yi{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new R,c=new R,l=new R(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new R,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Pu(m,c,`z`,`y`,i,n),f[a+1]=1-Pu(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Pu(m,c,`z`,`y`,i,n),f[a+1]=1-Pu(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Pu(m,c,`x`,`z`,i,e),f[a+1]=Pu(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Pu(m,c,`x`,`z`,i,e),f[a+1]=1-Pu(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Pu(m,c,`x`,`y`,i,e),f[a+1]=1-Pu(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Pu(m,c,`x`,`y`,i,e),f[a+1]=1-Pu(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Iu={grow:0,vanish:1,fall:2,arrive:3,depart:4,paint:5},Lu=`
attribute vec4 aMorph;
uniform float uCh[12];
float morphAt() {
  int c = int(floor(aMorph.w / 10.0 + 0.0001));
  float ph = fract(aMorph.w) / 0.9;
  float t = clamp((uCh[c] - ph * 0.65) / 0.35, 0.0, 1.0);
  return t;
}
void morphIt(inout vec3 p, inout vec3 n) {
  if (aMorph.w < 9.5) return;
  float k = floor(mod(aMorph.w, 10.0) + 0.0001);
  if (k > 4.5) return;
  float t = morphAt(), e = t * t * (3.0 - 2.0 * t);
  vec3 q = aMorph.xyz;
  if (k < 0.5) {
    float u = t - 1.0;
    float s = t <= 0.0 ? 0.0 : 1.0 + 2.2 * u * u * u + 1.2 * u * u;
    p = q + (p - q) * s;
  } else if (k < 1.5) {
    p = q + (p - q) * (1.0 - e);
  } else if (k < 2.5) {
    float a = smoothstep(0.0, 0.74, t);
    a *= a * 1.52;
    float d = fract(sin(dot(q.xz, vec2(12.9898, 78.233))) * 43758.5453) * 6.2832;
    vec3 ax = vec3(cos(d), 0.0, sin(d));
    vec3 r = p - q;
    r = r * cos(a) + cross(ax, r) * sin(a) + ax * dot(ax, r) * (1.0 - cos(a));
    n = n * cos(a) + cross(ax, n) * sin(a) + ax * dot(ax, n) * (1.0 - cos(a));
    p = q + r * (1.0 - smoothstep(0.74, 1.0, t));
  } else if (k < 3.5) {
    p += q * (1.0 - e);
  } else {
    p += q * e;
  }
}
void morphColor(inout vec3 c) {
  if (aMorph.w < 9.5 || floor(mod(aMorph.w, 10.0) + 0.0001) < 4.5) return;
  float t = morphAt();
  c = mix(c, aMorph.xyz, t * t * (3.0 - 2.0 * t));
}`;function Ru(e,t){e.uniforms.uCh=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Lu}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
{ vec3 mp = position; morphIt(mp, objectNormal); }`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{ vec3 mn = vec3(0.0, 1.0, 0.0); morphIt(transformed, mn); }`).replace(`#include <color_vertex>`,`#include <color_vertex>
#ifdef USE_COLOR
morphColor(vColor.rgb);
#endif`)}var zu=e=>e>=9.5&&[Iu.grow,Iu.arrive].includes(Math.floor(e%10+1e-4)),Bu=6.2;Bu*Math.sqrt(3)/2;var V=e=>new zn(e),H=(e,t,n)=>e.clone().lerp(t,Mt.clamp(n,0,1)),Vu=Mt.clamp,U=Mt.lerp,W=(e,t,n)=>{let r=Mt.clamp((n-e)/(t-e),0,1);return r*r*(3-2*r)},G=(e,t,n)=>new R(e,t,n),Hu=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453123;return n-Math.floor(n)};function K(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return U(U(Hu(n,r),Hu(n+1,r),o),U(Hu(n,r+1),Hu(n+1,r+1),o),s)}var q=(e,t)=>K(e,t)*.55+K(e*2.1+7,t*2.1+3)*.3+K(e*4.7+1,t*4.7+9)*.15,Uu=e=>Math.max(1,Math.min(14,Math.ceil(e/.3))),J=(e,t,n,r=0,i=0,a=0,o=0)=>(o?new Fu(e,t,n,3,Math.min(o,e/2.01,t/2.01,n/2.01)):new yi(e,t,n,Uu(e),Uu(t),Uu(n))).translate(r,i,a),Y=(e,t,n,r=0,i=0,a=0,o=18,s=!1)=>new xi(e,t,n,o,Math.max(1,Math.ceil(n/.35)),s).translate(r,i,a),Wu=(e,t,n,r,i,a=24)=>new xi(e,e,t,a,1).rotateX(Math.PI/2).translate(n,r,i),Gu=(e,t,n,r,i,a=12)=>new xi(e,e,t,a,Math.ceil(t/.3),!0).rotateZ(Math.PI/2).translate(n,r,i);function X(e,t,n,r=8){let i=new R().subVectors(t,e),a=new xi(n,n,i.length(),r,Math.max(1,Math.ceil(i.length()/.4)));return a.applyQuaternion(new Nt().setFromUnitVectors(G(0,1,0),i.normalize())),a.translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2)}var Ku=(e,t,n=40,r=8)=>new Ja(new Ni(e,!1,`catmullrom`,.2),n,t,r);function qu(e,t,n=.03){let r=new ea;return e.forEach(([e,t],n)=>n?r.lineTo(e,t):r.moveTo(e,t)),new Ra(r,{depth:Math.max(.01,t-n*2),bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:2,curveSegments:10}).translate(0,0,-(t-n*2)/2)}function Z(e,t,n=1,r=1,i=.75,a=1){let o=new Va(e,n),s=o.attributes.position;for(let n=0;n<s.count;n++){let o=s.getX(n),c=s.getY(n),l=s.getZ(n),u=.68+K((o+c*1.7)*2.2/e+t,(l-c)*2.2/e+t*3.1)*.62;s.setXYZ(n,o*u*r,c*u*i,l*u*a)}return o.computeVertexNormals(),o}var Ju=class{constructor(e){this.index=e,this.buckets=new Map,this.stack=[new rn],this.anim=null}morph(e,t,{at:n=[0,0,0],phase:r=0}={},i){let a=this.stack[this.stack.length-1],o=G(...n);t===`arrive`||t===`depart`?o.applyMatrix3(new It().setFromMatrix4(a)):o.applyMatrix4(a);let s=this.anim;this.anim=[o.x,o.y,o.z,e*10+Iu[t]+Vu(r,0,.999)*.9],i(),this.anim=s}paint(e,t,n,{mat:r=`matte`,vary:i=.16}={}){let a=typeof t==`string`?V(t):t,o=this.buckets.get(r)??[],s=this.buckets.get(`${r}~`)??[];for(let t of[...o,...s.filter(e=>e.userData.painted)]){let r=t.attributes.position,c=!t.attributes.aMorph,l=c?new Float32Array(r.count*4):t.attributes.aMorph.array,u=!1;for(let o=0;o<r.count;o+=3){if(l[o*4+3])continue;let s=n((r.getX(o)+r.getX(o+1)+r.getX(o+2))/3,(r.getY(o)+r.getY(o+1)+r.getY(o+2))/3,(r.getZ(o)+r.getZ(o+1)+r.getZ(o+2))/3,t.attributes.aId.getX(o));if(s<0)continue;u=!0;let c=1+(Hu(o*.31,r.count+e)-.5)*i;for(let t=0;t<3;t++)l.set([a.r*c,a.g*c,a.b*c,e*10+Iu.paint+Vu(s,0,.999)*.9],(o+t)*4)}u&&c&&(t.setAttribute(`aMorph`,new br(l,4)),t.userData.painted=!0,o.splice(o.indexOf(t),1),s.push(t))}s.length&&this.buckets.set(`${r}~`,s),o.length||this.buckets.delete(r)}at(e,t,n,{ry:r=0,rx:i=0,rz:a=0,s:o=1}={},s){let c=new rn().compose(G(e,t,n),new Nt().setFromEuler(new mn(i,r,a,`YXZ`)),G(o,o,o));this.stack.push(this.stack[this.stack.length-1].clone().multiply(c)),s(),this.stack.pop()}add(e,t,{id:n=5,mat:r=`matte`,vary:i=.1,keepUv:a=!1}={}){let o=e.index?e.toNonIndexed():e,s=o.attributes.position.count;if(t!==null){let e=typeof t==`string`?V(t):t,r=new Float32Array(s*3),a=1;for(let t=0;t<s;t++)t%3==0&&(a=1+(Hu(t*.137+s,this.index+n)-.5)*i),r[t*3]=e.r*a,r[t*3+1]=e.g*a,r[t*3+2]=e.b*a;o.setAttribute(`color`,new br(r,3))}for(let e of Object.keys(o.attributes))![`position`,`normal`,`color`].includes(e)&&!(a&&e===`uv`)&&o.deleteAttribute(e);o.clearGroups(),o.applyMatrix4(this.stack[this.stack.length-1]);let c=o.attributes.position.count;if(o.setAttribute(`aId`,new br(new Float32Array(c).fill(n),1)),this.anim){let e=new Float32Array(c*4);for(let t=0;t<c;t++)e.set(this.anim,t*4);o.setAttribute(`aMorph`,new br(e,4))}let l=this.anim?`${r}~`:r;return this.buckets.has(l)||this.buckets.set(l,[]),this.buckets.get(l).push(o),this}raw(e,t,n,r={}){for(let r=0;r<e.length;r+=9){let i=e[r+3]-e[r],a=e[r+4]-e[r+1],o=e[r+5]-e[r+2],s=e[r+6]-e[r],c=e[r+7]-e[r+1],l=e[r+8]-e[r+2];if(!((a*l-o*c)*(t[r]+t[r+3]+t[r+6])+(o*s-i*l)*(t[r+1]+t[r+4]+t[r+7])+(i*c-a*s)*(t[r+2]+t[r+5]+t[r+8])>=0))for(let i of[e,t,n])for(let e=0;e<3;e++)[i[r+3+e],i[r+6+e]]=[i[r+6+e],i[r+3+e]]}let i=new Fr;return i.setAttribute(`position`,new Cr(e,3)),i.setAttribute(`normal`,new Cr(t,3)),i.setAttribute(`color`,new Cr(n,3)),this.add(i,null,r)}build(e){let t=new Mn;for(let[n,r]of this.buckets){let i=n.endsWith(`~`),a=i?n.slice(0,-1):n,o=Tu(r,!1);if(!o)throw Error(`Не склеилась геометрия: ${n}`);for(let e of r)e.dispose();o.setAttribute(`aAO`,new br(new Float32Array(o.attributes.position.count).fill(1),1));let s=new ai(o,e.material(a,i));s.name=a,s.castShadow=![`water`,`murk`,`foam`,`mist`,`drop`,`dropIn`,`cloud`].includes(a),s.receiveShadow=!0,a===`drop`&&(s.renderOrder=2),i&&(s.frustumCulled=!1,s.customDepthMaterial=e.depth),s.userData.g=e.gbuffer(a,i),t.add(s)}return this.buckets.clear(),t}};Array.from({length:6},(e,t)=>[Bu*Math.cos(t*Math.PI/3),Bu*Math.sin(t*Math.PI/3)]);function Yu(e,t,n,r,i,a,{tone:o=0,young:s=!1}={}){let c=V(s?`#5c8c34`:o>.5?`#38682f`:`#27522e`),l=V(s?`#a9c956`:o>.5?`#7da446`:`#4c8246`),u=i*(.2+a()*.05);e.add(Y(i*.018,i*.036,i*.45,t,n+i*.2,r,7),`#5a3c28`,{id:4});let d=Math.max(5,Math.round(i*3.4)),f=[],p=[],m=[],h=(e,t,n,r,i,a)=>{let o=G(0,0,0).crossVectors(t.clone().sub(e),n.clone().sub(e)).normalize();o.y<0&&o.negate();for(let[s,c]of[[e,r],[t,i],[n,a]])f.push(s.x,s.y,s.z),p.push(o.x,o.y,o.z),m.push(c.r,c.g,c.b)};for(let e=0;e<d;e++){let o=e/(d-1),s=u*(1-o*.88)*(.9+a()*.2),f=n+i*(.14+o*.76),p=i/d*1.55,m=9+Math.round((1-o)*4),g=a()*6.28,_=G(t,f+p,r),v=[];for(let e=0;e<m*2;e++){let n=g+e/(m*2)*Math.PI*2,i=e%2==0,o=s*(i?.92+a()*.24:.56+a()*.1);v.push(G(t+Math.cos(n)*o,f+(i?-p*.16-a()*p*.1:p*.1),r+Math.sin(n)*o))}let y=.9+a()*.2,b=c.clone().multiplyScalar(y),x=H(c,l,.45+o*.55).multiplyScalar(y);for(let e=0;e<v.length;e++){let t=v[e],n=v[(e+1)%v.length];h(_,n,t,b,e%2?x:b,e%2?b:x)}}e.raw(f,p,m,{id:2,mat:`leaf`})}function Xu(e,t,n,r,i,a,o=[`#7c9a34`,`#a6ad3c`,`#c49b32`]){let s=o[Math.floor(a()*o.length)];e.add(Y(i*.08,i*.13,i*1.2,t,n+i*.55,r,7),`#d9d2c2`,{id:4});for(let o=0;o<5;o++){let o=i*(.42+a()*.24);e.add(Z(o,a()*40,2,1,.95,1).translate(t+(a()-.5)*i*.75,n+i*1.3+(a()-.35)*i*.65,r+(a()-.5)*i*.75),s,{id:2,vary:.45})}}function Zu(e,t,n,r,i,a,o=`#5b7d2c`){for(let s=0;s<3;s++)e.add(Z(i*(.6+a()*.5),a()*50,1,1,.8,1).translate(t+(a()-.5)*i*1.4,n+i*.35,r+(a()-.5)*i*1.4),o,{id:2,vary:.4})}function Qu(e,t,n,r,i,a=`#8aa238`){for(let o=0;o<4;o++){let o=.09+i()*.12,s=new Si(.022,o,3).translate(0,o/2,0).rotateZ((i()-.5)*.8).rotateX((i()-.5)*.8);e.add(s.translate(t+(i()-.5)*.18,n-.01,r+(i()-.5)*.18),a,{id:1,vary:.3})}}function $u(e,t,n){let r=1e9;for(let i=1;i<n.length;i++){let[a,o]=n[i-1],[s,c]=n[i],l=s-a,u=c-o,d=Vu(((e-a)*l+(t-o)*u)/(l*l+u*u),0,1);r=Math.min(r,Math.hypot(e-a-l*d,t-o-u*d))}return r}var Q=Math.PI*2,ed=(e,t,n=1)=>r=>e+(K(Math.cos(r)*2.1+n,Math.sin(r)*2.1+n*2)-.5)*t+(K(Math.cos(r)*6.4+n*3,Math.sin(r)*6.4+n)-.5)*t*.34,td=(e,t,n,r=0)=>Math.hypot(t,n)<=e(Math.atan2(n,t))-r;function nd(e,t,n,r,{rings:i=80,spokes:a=230,flat:o=!1,id:s=1,mat:c=`matte`,skip:l=null,uv:u=null,lift:d=0}={}){let f=[],p=[],m=[],h=[],g=.05,_=(e,n)=>{let r=n/a*Q,o=t(r)*(e/i);return[Math.cos(r)*o,Math.sin(r)*o]},v=(e,t,i)=>{if(l&&l(e,t,i))return;let a=[e,t,i].map(([e,t])=>G(e,n(e,t)+d,t)),s=a[1].clone().sub(a[0]).cross(a[2].clone().sub(a[0])).normalize();s.y<0&&(s.negate(),[a[1],a[2]]=[a[2],a[1]]);for(let e of a){let t=o?s:G(n(e.x-g,e.z)-n(e.x+g,e.z),g*2,n(e.x,e.z-g)-n(e.x,e.z+g)).normalize(),i=r(e.x,e.z,e.y,o?s.y:t.y);f.push(e.x,e.y,e.z),p.push(t.x,t.y,t.z),m.push(i.r,i.g,i.b),u&&h.push(...u(e.x,e.z))}};for(let e=0;e<i;e++)for(let t=0;t<a;t++)v(_(e,t),_(e+1,t),_(e+1,t+1)),e>0&&v(_(e,t),_(e+1,t+1),_(e,t+1));if(!f.length)return;if(!u)return e.raw(f,p,m,{id:s,mat:c});let y=new Fr;for(let[e,t,n]of[[`position`,f,3],[`normal`,p,3],[`color`,m,3],[`uv`,h,2]])y.setAttribute(e,new Cr(t,n));e.add(y,null,{id:s,mat:c,keepUv:!0})}function rd(e,t,n,r,i,{rings:a=70,spokes:o=200,id:s=3,mat:c=`water`}={}){nd(e,t,()=>r,()=>V(`#0e4450`),{rings:a,spokes:o,id:s,mat:c,skip:(e,t,a)=>!i((e[0]+t[0]+a[0])/3,(e[1]+t[1]+a[1])/3)||Math.min(n(e[0],e[1]),n(t[0],t[1]),n(a[0],a[1]))>r})}function id(e,t,n,r,i,{id:a=1,mat:o=`matte`,out:s=null,smoothed:c=!1,skip:l=null}={}){let u=[],d=[],f=[],p=Array.from({length:t+1},(e,i)=>Array.from({length:n+1},(e,a)=>r(i/t,a/n))),m=(e,r)=>{let i=p[Math.min(t,e+1)][r].clone().sub(p[Math.max(0,e-1)][r]),a=p[e][Math.min(n,r+1)].clone().sub(p[e][Math.max(0,r-1)]);return i.cross(a).normalize()},h=e=>{let r=e.map(([e,t])=>p[e][t]);if(l&&l(r))return;let a=r[1].clone().sub(r[0]).cross(r[2].clone().sub(r[0]));if(a.lengthSq()<1e-10)return;a.normalize();let o=r[0].clone().add(r[1]).add(r[2]).divideScalar(3),h=s?s(o):G(o.x,0,o.z);a.dot(h)<0&&a.negate(),e.forEach(([e,o],s)=>{let l=a;c&&(l=m(e,o),l.dot(h)<0&&l.negate());let p=i(r[s],e/t,o/n);u.push(r[s].x,r[s].y,r[s].z),d.push(l.x,l.y,l.z),f.push(p.r,p.g,p.b)})};for(let e=0;e<t;e++)for(let t=0;t<n;t++)h([[e,t],[e+1,t],[e+1,t+1]]),h([[e,t],[e+1,t+1],[e,t+1]]);e.raw(u,d,f,{id:a,mat:o})}function ad(e,t,n,r,i,{id:a=4,mat:o=`matte`,n:s=28,sides:c=8,flatten:l=1,vary:u=.18,ribs:d=0}={}){let f=new Ni(t,!1,`catmullrom`,.4),p=new Ja(f,s,1,c),m=p.attributes.position,h=new R;for(let e=0;e<=s;e++){f.getPointAt(e/s,h);let t=U(n,r,e/s);for(let n=0;n<=c;n++){let r=e*(c+1)+n,i=t*(1+(d?(Math.abs(Math.sin(n/c*Q*3+K(e*.22,n%c)*1.6))-.6)*d:0));m.setXYZ(r,h.x+(m.getX(r)-h.x)*i,h.y+(m.getY(r)-h.y)*i*l,h.z+(m.getZ(r)-h.z)*i)}}if(p.computeVertexNormals(),!d)return e.add(p,i,{id:a,mat:o,vary:u});let g=p.toNonIndexed(),_=g.attributes.position,v=new Float32Array(_.count*3),y=V(i),b=y.clone().multiplyScalar(.46);for(let e=0;e<_.count;e++){let t=H(b,y,W(.2,.75,K(_.getX(e)*7+_.getZ(e)*5,_.getY(e)*2.6))).multiplyScalar(.84+K(_.getZ(e)*9,_.getX(e)*9+_.getY(e)*7)*.34);v.set([t.r,t.g,t.b],e*3)}g.setAttribute(`color`,new br(v,3)),e.add(g,null,{id:a,mat:o})}function od(e,t,n,r,i,a,{id:o=28,count:s=6}={}){let c=n.clone().normalize();for(let n=0;n<s;n++){let s=c.clone().add(G(a()-.5,a()-.5,a()-.5).multiplyScalar(n===0?.2:1.15)).normalize(),l=r*(n===0?1.35:.45+a()*.6),u=l*(.15+a()*.07),d=new Nt().setFromUnitVectors(G(0,1,0),s),f=new xi(u,u*.8,l,6,3).translate(0,l/2,0),p=new Si(u,u*1.7,6,1).translate(0,l+u*.84,0);for(let n of[f,p]){let r=n.toNonIndexed();r.computeVertexNormals(),r.applyQuaternion(d).translate(t.x,t.y,t.z),e.add(r,i,{id:o,mat:`crystal`,vary:.55})}}}function sd(e,t,n,r,i,a,o=`#6f8c34`){let s=B(a),c=Z(i,a,1,1,1.15,1);e.add(c.translate(t,n,r),`#8a7766`,{id:23,vary:.3}),e.add(Z(i*.78,a+5,1,1.05,.3,1.05).translate(t,n+i*.78,r),o,{id:1,vary:.25});for(let o=0;o<4;o++)e.add(Z(i*.16,a+o,0).translate(t+(s()-.5)*i*2.6,n-i*(.4+s()),r+(s()-.5)*i*2),`#9a8776`,{id:30})}function cd(e,t,n,r,i,a=.25,o=6e3){let s=[];for(let c=0;c<o&&s.length<n;c++){let n=(e()*2-1)*12,o=(e()*2-1)*12;td(t,n,o,a)&&i(n,o)&&(s.some(([e,t])=>(e-n)**2+(t-o)**2<r*r)||s.push([n,o]))}return s}function ld(e,t,n,r,i=()=>!0,a=300){for(let o=0;o<a;o++){let s=(o+r())/a*Q,c=t(s),l=Math.cos(s)*c,u=Math.sin(s)*c;if(!i(l,u))continue;let d=.1+r()*.22;e.add(new Si(.05+r()*.045,d,4).rotateX(Math.PI).translate(l*1.004,n(l,u)-d/2+.035,u*1.004),r()>.5?`#6c8c2c`:`#8aa638`,{id:1,vary:.25})}}function ud(e,t,n,r){let i=q(n*.55,r*5.2+K(n*.8,r)*1.4);return H(V(e),V(t),W(.3,.72,i)).multiplyScalar(.86+K(n*7,r*9)*.28)}var dd=`#1b1c20`,fd=`#8d949c`,pd=`#33373e`,md=`#223a52`;function hd(e,t,n,r,i,a,o){let s=Math.sign(r)||1;e.add(Wu(i*.93,a,t,n,r),dd,{id:7});for(let o of[-.28,.28])e.add(new qa(i*.87,i*.13,6,24).translate(t,n,r+o*a),dd,{id:7});for(let o=0;o<14;o++){let s=o/14*Math.PI*2;e.add(J(i*.2,i*.1,a*.92).translate(i*.95,0,0).rotateZ(s).translate(t,n,r),dd,{id:7})}e.add(Wu(i*.5,.04,t,n,r+s*a*.52),o,{id:8,mat:`metal`}),e.add(Wu(i*.16,.06,t,n,r+s*a*.58),pd,{id:7,mat:`metal`})}function gd(e,{load:t=!0,body:n=`#eda514`,seed:r=3}={}){let i=B(r);e.add(J(1.5,.13,.46,-.05,.4,0),pd,{id:7});for(let t of[-1,1])hd(e,.52,.27,t*.38,.27,.2,n),hd(e,-.42,.29,t*.4,.29,.26,n);e.add(J(.36,.2,.72,.66,.56,0,.05),n,{id:5});for(let t=0;t<5;t++)e.add(J(.02,.03,.34,.846,.5+t*.035,0),pd,{id:7});e.add(J(.34,.34,.3,.56,.84,-.19,.05),n,{id:6}),e.add(J(.02,.18,.24,.735,.88,-.19),md,{id:9,mat:`glass`}),e.add(J(.22,.17,.02,.58,.89,-.345),md,{id:9,mat:`glass`}),e.add(qu([[-.9,.74],[-.62,.55],[.14,.55],[.36,.98],[.3,1.02],[.08,.7],[-.62,.7],[-.92,.86]],.82,.015),n,{id:10});for(let t of[-1,1]){e.add(qu([[-.92,.72],[-.62,.55],[.14,.55],[.36,1],[-.96,.98]],.07,.02).translate(0,0,t*.39),n,{id:10});for(let n of[-.55,-.22,.08])e.add(J(.05,.4,.03,n,.77,t*.437),`#c8860a`,{id:10});e.add(J(.07,.06,.1,.86,.49,t*.26),`#fff1c4`,{id:11,mat:`emit`})}e.add(J(.5,.045,.86,.5,1.06,0,.015),n,{id:10});for(let t=0;t<4;t++)e.add(J(.02,.018,.16,.9,.2+t*.08,.3),fd,{id:8,mat:`metal`});if(e.add(X(G(.34,1.06,.38),G(.34,1.24,.38),.012),fd,{id:8,mat:`metal`}),t)for(let t=0;t<70;t++){let n=i(),a=i()-.5,o=.82+(1-Math.abs(n-.5)*1.6)*(1-Math.abs(a)*1.4)*.28;e.add(Z(.07+i()*.06,t+r,0).translate(-.8+n*.95,o,a*.68),i()>.8?`#35313a`:`#17151a`,{id:13,vary:.4})}}function _d(e,t=`all`){let n=`#e8641a`,r=e=>t===`all`||t===e,i=[[-.55,0],[.58,0],[.74,.1],[.76,.22],[.62,.33],[-.58,.33],[-.73,.23],[-.72,.09]];if(r(`base`))for(let t of[-1,1]){e.add(qu(i,.27,.025).translate(0,0,t*.41),dd,{id:7});for(let n of[-.52,-.18,.18,.54])e.add(Wu(.1,.03,n,.165,t*.555,16),fd,{id:8,mat:`metal`}),e.add(Wu(.035,.05,n,.165,t*.565,10),pd,{id:7});for(let n=0;n<13;n++)e.add(J(.05,.02,.3,-.6+n*.1,.338,t*.41),`#2c2e34`,{id:7})}if(r(`base`)&&(e.add(J(.7,.12,.55,0,.27,0),pd,{id:7}),e.add(Y(.33,.33,.1,-.05,.4,0,24),pd,{id:7,mat:`metal`})),r(`top`)){e.add(J(1,.36,.92,-.16,.64,0,.08),n,{id:5}),e.add(J(.3,.46,.94,-.68,.68,0,.14),n,{id:6}),e.add(J(.42,.2,.42,-.34,.9,-.2,.07),n,{id:5});for(let t=0;t<6;t++)e.add(J(.025,.2,.02,-.55+t*.075,.68,-.468),pd,{id:7});e.add(J(.4,.4,.33,.14,1.02,.27,.03),md,{id:9,mat:`glass`}),e.add(J(.46,.06,.38,.13,1.25,.27,.02),n,{id:6});for(let t of[-.06,.34])for(let r of[.105,.435])e.add(J(.03,.42,.03,t,1.02,r),n,{id:6});e.add(Y(.04,.04,.34,-.48,1.12,-.28,10),pd,{id:7,mat:`metal`})}if(!r(`arm`))return;e.add(qu([[.22,.64],[.46,.56],[1.12,1.36],[1.76,1.24],[1.8,1.38],[1.08,1.6],[.9,1.52]],.19,.035).translate(0,0,-.07),n,{id:10}),e.add(qu([[1.66,1.38],[1.84,1.3],[2.04,.5],[1.92,.44]],.13,.025).translate(0,0,-.07),n,{id:12}),e.add(qu([[1.82,.56],[2.12,.58],[2.44,.24],[2.42,.06],[2.3,.14],[2.04,.14],[1.86,.3]],.46,.02).translate(0,0,-.07),`#565b63`,{id:14,mat:`metal`});for(let t=0;t<4;t++)e.add(new Si(.03,.14,6).rotateZ(-2.4).translate(2.47,.04,-.24+t*.115),`#c9ced4`,{id:8,mat:`metal`});let a=(t,n)=>{let r=t.clone().lerp(n,.55);e.add(X(t,r,.042),pd,{id:7,mat:`metal`}),e.add(X(r,n,.022),`#dfe3e8`,{id:8,mat:`metal`})};a(G(.44,.68,.07),G(1.06,1.24,.07)),a(G(1.14,1.58,-.07),G(1.74,1.46,-.07)),a(G(1.8,1.2,.04),G(2.1,.58,.04))}function vd(e,t=5){let n=B(t);e.add(J(1.55,.1,.4,-.12,.34,0),pd,{id:7});for(let t of[-1,1])for(let n of[.5,-.38,-.78])hd(e,n,.2,t*.31,.2,.17,`#d7dade`);e.add(J(.44,.46,.58,.58,.64,0,.09),`#2f6f48`,{id:5}),e.add(J(.02,.2,.46,.805,.72,0),md,{id:9,mat:`glass`});for(let t of[-1,1])e.add(J(.26,.19,.02,.58,.72,t*.292),md,{id:9,mat:`glass`});e.add(J(.48,.05,.6,.57,.89,0,.02),`#e9ece8`,{id:6});for(let t of[.22,-.3,-.94])for(let n of[-1,1])e.add(J(.05,.46,.05,t,.62,n*.3),fd,{id:8,mat:`metal`});[[-.2,-.066,.067,.2],[-.133,0,.133],[-.067,.067]].forEach((t,r)=>{for(let i of t){let t=.064+n()*.012;yd(e,-.36+(n()-.5)*.08,.47+r*.116,i,t,1.24)}}),e.add(X(G(.28,.4,0),G(.28,1.12,0),.045),`#e0a21c`,{id:10}),e.add(X(G(.28,1.12,0),G(-.3,1.32,.12),.036),`#e0a21c`,{id:10}),e.add(X(G(-.3,1.32,.12),G(-.66,.99,.2),.028),`#e0a21c`,{id:12});for(let t of[-1,1])e.add(Ku([G(-.66,.99,.2),G(-.66+t*.11,.9,.2),G(-.66+t*.05,.8,.2)],.014,10,6),pd,{id:7,mat:`metal`})}function yd(e,t,n,r,i,a,{id:o=15}={}){e.add(Gu(i,a,t,n,r),`#6e4a2c`,{id:o,vary:.3});for(let o of[-1,1]){let s=(i,s,c)=>e.add(new bi(i,14).rotateY(o*Math.PI/2).translate(t+o*(a/2+c),n,r),s,{id:16,vary:0});s(i,`#d9ac6c`,0),s(i*.62,`#c2904f`,.002),s(i*.42,`#d9ac6c`,.004),s(i*.14,`#9a6c38`,.006)}}function bd(e,{w:t=1.2,h:n=.66,d:r=.9,wall:i=`#eadfc8`,roof:a=`#a63f2c`,chimney:o=!0,rise:s=.46,lit:c=!0}={}){e.add(J(t,n,r,0,n/2,0),i,{id:40,vary:.04}),e.add(qu([[-r/2,0],[r/2,0],[0,s]],t,0).rotateY(Math.PI/2).translate(0,n,0),i,{id:40,vary:.04});let l=Math.atan2(s,r/2),u=Math.hypot(s,r/2)+.13;for(let i of[-1,1]){e.add(J(t+.16,.055,u).rotateX(i*l).translate(0,n+s/2-Math.sin(l)*.03+.045,i*(r/4+Math.cos(l)*.045)),a,{id:41+ +(i>0)});for(let a=1;a<5;a++){let o=a/5;e.add(J(t+.17,.018,.022,0,n+s*(1-o)+.085,r/2*i*o),`#7d2f22`,{id:41})}}e.add(J(t+.18,.05,.07,0,n+s+.085,0,.02),`#6e2a1f`,{id:43});let d=(t,r,i)=>{e.add(J(.2,.22,.025).rotateY(i).translate(t,n*.58,r),`#f6f1e4`,{id:44}),e.add(J(.15,.17,.035).rotateY(i).translate(t,n*.58,r),c?`#ffc56e`:md,{id:45,mat:c?`emit`:`glass`}),e.add(J(.018,.18,.045).rotateY(i).translate(t,n*.58,r),`#f6f1e4`,{id:44})};for(let e of[-t*.3,t*.3])d(e,r/2,0);d(t/2,0,Math.PI/2),e.add(J(.2,.36,.03,0,.18,r/2+.005),`#6d4224`,{id:46}),e.add(J(.34,.05,.16,0,.025,r/2+.09),`#b9b1a3`,{id:47}),o&&(e.add(J(.14,.36,.14,-t*.28,n+s*.85,-r*.12),`#a5593f`,{id:48}),e.add(J(.18,.04,.18,-t*.28,n+s*.85+.2,-r*.12),`#5b5550`,{id:48}))}function xd(e,t=`#b9322a`){for(let t of[-1,1])hd(e,-.26,.28,t*.32,.28,.17,`#e7b21d`),hd(e,.42,.16,t*.25,.16,.11,`#e7b21d`);e.add(J(.8,.12,.26,.05,.27,0),pd,{id:7}),e.add(J(.48,.24,.3,.3,.45,0,.07),t,{id:5}),e.add(J(.36,.34,.38,-.16,.72,0,.03),md,{id:9,mat:`glass`});for(let n of[-.33,.01])for(let r of[-.18,.18])e.add(J(.032,.38,.032,n,.72,r),t,{id:6});e.add(J(.46,.055,.46,-.16,.93,0,.02),t,{id:6});for(let n of[-1,1])e.add(J(.34,.05,.19,-.26,.59,n*.31,.02),t,{id:6});e.add(Y(.025,.025,.36,.34,.72,.09,8),pd,{id:7,mat:`metal`})}function Sd(e,{auger:t=1,reel:n=!0}={}){let r=`#2e7d33`,i=`#ecb21c`;for(let t of[-1,1])hd(e,.42,.37,t*.5,.37,.22,i),hd(e,-.62,.23,t*.43,.23,.15,i);e.add(J(1.3,.14,.62,-.12,.44,0),pd,{id:7}),e.add(qu([[-.9,.5],[.28,.5],[.34,1.04],[-.62,1.08],[-.9,.86]],.74,.07),r,{id:5}),e.add(J(.56,.18,.62,-.2,1.14,0,.04),r,{id:6}),e.add(J(.48,.02,.54,-.2,1.235,0),`#caa13c`,{id:17});for(let t of[-1,1]){e.add(J(1,.07,.015,-.28,.78,t*.377),i,{id:10});for(let n=0;n<6;n++)e.add(J(.025,.16,.015,-.78+n*.07,.62,t*.377),pd,{id:7})}e.add(J(.44,.46,.56,.55,1,0,.05),md,{id:9,mat:`glass`});for(let t of[-.28,.28])for(let n of[.34,.765])e.add(J(.032,.48,.032,n,1,t),r,{id:6});e.add(J(.56,.08,.68,.54,1.27,0,.035),`#eef0ea`,{id:18}),e.add(Y(.035,.035,.06,.54,1.35,.2,10),`#ffb12e`,{id:11,mat:`emit`}),e.add(qu([[.5,.5],[1.06,.12],[1.12,.3],[.56,.72]],.4,.03),r,{id:6}),e.add(qu([[.96,.05],[1.46,.05],[1.5,.13],[1.06,.14],[1.02,.36],[.96,.36]],1.72,.012),i,{id:10});for(let t of[-1,1])e.add(qu([[.95,.04],[1.5,.04],[1.56,.1],[1.24,.44],[.95,.4]],.055,.015).translate(0,0,t*.87),i,{id:12});n&&Cd(e,1.3,.34),e.add(Ku([G(-.5,1.02,.34*t),G(-.56,1.32,.46*t),G(-.82,1.4,.84*t),G(-1,1.36,1.06*t)],.065,24,10),r,{id:12}),e.add(Y(.04,.04,.3,-.72,1.2,-.24,10),pd,{id:7,mat:`metal`})}function Cd(e,t=0,n=0){for(let r=0;r<6;r++){let i=r/6*Math.PI*2,a=n+Math.sin(i)*.18,o=t+Math.cos(i)*.18;e.add(Wu(.016,1.66,o,a,0,6),`#c9432f`,{id:19});for(let r of[-.72,-.24,.24,.72])e.add(X(G(t,n,r),G(o,a,r),.01,5),fd,{id:8,mat:`metal`})}e.add(Wu(.028,1.7,t,n,0,8),fd,{id:8,mat:`metal`})}function wd(e,t=2.5){let n=(e,n)=>[G(e*.34,0,n*.34),G(e*.09,t,n*.09)],r=(e,t,r)=>n(e,t)[0].clone().lerp(n(e,t)[1],r),i=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[t,r]of i)e.add(X(...n(t,r),.022,5),fd,{id:50,mat:`metal`});let a=[0,.22,.42,.6,.76,.9,1];for(let t=1;t<a.length;t++)for(let n=0;n<4;n++){let o=i[n],s=i[(n+1)%4];e.add(X(r(...o,a[t]),r(...s,a[t]),.011,4),fd,{id:50,mat:`metal`}),e.add(X(r(...o,a[t-1]),r(...s,a[t]),.009,4),fd,{id:50,mat:`metal`})}for(let n of[t*.86,t*1]){e.add(X(G(0,n,-.52),G(0,n,.52),.017,5),fd,{id:50,mat:`metal`});for(let t of[-.5,.5])e.add(Y(.022,.022,.12,0,n-.08,t,6),`#4e7c86`,{id:51})}}function Td(e,t,n,r,i=.22,a=`#8a6238`){e.add(J(.045,i,.045,t,n+i/2,r),a,{id:52})}function Ed(e,t,n,r=.34){for(let i=1;i<t.length;i++){let[a,o]=t[i-1],[s,c]=t[i],l=Math.max(1,Math.round(Math.hypot(s-a,c-o)/r));for(let t=0;t<=l;t++){let r=a+(s-a)*t/l,i=o+(c-o)*t/l;if(Td(e,r,n(r,i),i),t===l)continue;let u=a+(s-a)*(t+1)/l,d=o+(c-o)*(t+1)/l;for(let t of[.09,.17])e.add(X(G(r,n(r,i)+t,i),G(u,n(u,d)+t,d),.012,4),`#a47a4a`,{id:52})}}}var Dd=`#33373e`,Od=`#223a52`,$=(e,t,n,r,i=1,a=1,o=1,s=2)=>new Va(e,s).scale(i,a,o).translate(t,n,r);function kd(e,{antlers:t=!0,graze:n=!1,mat:r=`matte`}={}){let i=`#a5652f`,a=`#6b3f20`,o={id:33,mat:r};e.add($(.17,0,.42,0,1.75,.95,.82),i,o),e.add($(.1,-.24,.45,0,.9,1,.95),`#f0e2c4`,o);for(let t of[-.19,.19])for(let n of[-.085,.085])ad(e,[G(t,.4,n),G(t+(t>0?.02:-.05),.2,n),G(t+(t>0?.03:-.01),0,n*1.05)],.045,.018,a,{id:33,mat:r,n:8,sides:6});let s=n?G(.52,.16,0):G(.43,.76,0);ad(e,[G(.2,.47,0),G((.2+s.x)/2+.04,(.5+s.y)/2,0),s],.095,.05,i,{id:33,mat:r,n:10}),e.add($(.068,s.x+.045,s.y,0,1.5,.86,.86),i,o),e.add($(.026,s.x+.15,s.y-.012,0),`#2a1a12`,o);for(let n of[-1,1]){if(e.add(new Si(.028,.11,6).rotateX(n*.8).translate(s.x-.02,s.y+.085,n*.065),a,o),!t)continue;let i=G(s.x-.01,s.y+.05,n*.035),c=G(s.x-.08,s.y+.27,n*.14);ad(e,[i,c,G(s.x+0,s.y+.44,n*.2)],.019,.007,`#e8d3a8`,{id:33,mat:r,n:10,sides:5}),ad(e,[c,G(c.x+.12,c.y+.07,c.z+n*.02)],.012,.005,`#e8d3a8`,{id:33,mat:r,n:4,sides:5}),ad(e,[G(c.x+.02,c.y+.09,c.z+n*.025),G(c.x-.08,c.y+.2,c.z+n*.08)],.011,.005,`#e8d3a8`,{id:33,mat:r,n:4,sides:5})}e.add($(.045,-.31,.5,0,1,.8,1),`#f6ecd6`,o)}function Ad(e,t=`#8a4c26`,{graze:n=!1}={}){let r=`#241711`,i={id:34};e.add($(.19,0,.5,0,1.75,1,.85),t,i);for(let n of[-.22,.22])for(let a of[-.1,.1])ad(e,[G(n,.48,a),G(n+(a>0?.035:-.02),.24,a),G(n+(a>0?.015:-.03),.03,a)],.058,.027,t,{id:34,n:8,sides:6}),e.add(Y(.032,.038,.06,n+(a>0?.015:-.03),.03,a,8),r,i);let a=n?G(.6,.2,0):G(.52,.87,0);ad(e,[G(.22,.55,0),G((.22+a.x)/2,(.6+a.y)/2+.03,0),a],.13,.065,t,{id:34,n:10}),e.add($(.08,a.x+.075,a.y-.04,0,1.65,.85,.8).translate(0,0,0),t,i),ad(e,[G(.17,.66,0),G((.2+a.x)/2-.07,(.68+a.y)/2+.09,0),G(a.x+.02,a.y+.075,0)],.05,.02,r,{id:34,n:10,sides:6,flatten:1.5});for(let n of[-1,1])e.add(new Si(.028,.095,5).translate(a.x-.01,a.y+.1,n*.05),t,i);ad(e,[G(-.31,.59,0),G(-.47,.48,0),G(-.5,.2,.02)],.055,.012,r,{id:34,n:10,sides:6})}function jd(e,t=1,{graze:n=!0}={}){let r=B(t);for(let t=0;t<11;t++)e.add($(.085+r()*.03,(r()-.5)*.27,.25+(r()-.5)*.08,(r()-.5)*.13,1,1,1,1),`#f1ebdc`,{id:35,vary:.12});let i=n?.16:.34;e.add($(.065,.25,i,0,1.35,.95,.9),`#3a2f29`,{id:35});for(let t of[-1,1])e.add($(.025,.22,i+.04,t*.07,.8,.6,1.5),`#3a2f29`,{id:35});for(let t of[-.1,.1])for(let n of[-.065,.065])e.add(Y(.018,.016,.17,t,.085,n,6),`#3a2f29`,{id:35})}function Md(e,{r:t=.62,door:n=`#a8402a`}={}){e.add(Y(t,t*1.02,t*.62,0,t*.31,0,36,!0),`#f2ead8`,{id:36,vary:.05});let r=[[t*1.05,.6],[t*.93,.78],[t*.66,.96],[t*.34,1.08],[t*.19,1.11]].map(([e,n])=>new L(e,n*t));e.add(new Ha(r,36),`#e9dfc9`,{id:37,vary:.07}),e.add(new qa(t*.2,t*.045,8,24).rotateX(Math.PI/2).translate(0,t*1.115,0),`#7a4526`,{id:38}),e.add(new bi(t*.17,20).rotateX(-Math.PI/2).translate(0,t*1.105,0),`#3a2418`,{id:38});for(let n of[-1,0,1])e.add(J(t*.36,t*.025,t*.025,0,t*1.125,n*t*.08),`#7a4526`,{id:38});for(let n=0;n<14;n++){let i=(n+.5)/14*Q,a=e=>{let[t,n]=[r[e].x*1.012,r[e].y+.008];return G(Math.cos(i)*t,n,Math.sin(i)*t)};for(let n=0;n<4;n++)e.add(X(a(n),a(n+1),t*.012,4),`#a4442f`,{id:39})}for(let n of[.57,.07])e.add(Y(t*1.035,t*1.035,t*.075,0,t*n,0,36,!0),`#a8372b`,{id:39});for(let n=0;n<24;n++){let r=n/24*Q;Math.abs(Math.atan2(Math.sin(r),Math.cos(r)))<.4||e.add(new Ua(t*.075,0).scale(1,1.45,.28).rotateY(Math.PI/2-r).translate(Math.cos(r)*t*1.025,t*.32,Math.sin(r)*t*1.025),n%2?`#a8372b`:`#2f6f77`,{id:39})}e.add(J(t*.14,t*.62,t*.5,t*.99,t*.31,0,.02),`#6e3a20`,{id:38}),e.add(J(t*.05,t*.5,t*.36,t*1.065,t*.28,0),n,{id:44}),e.add(J(t*.02,t*.5,t*.025,t*1.1,t*.28,0),`#f2d9a0`,{id:44})}function Nd(e,t=3.2){e.add(Y(.055,.13,t,0,t/2,0,14),`#eef0f0`,{id:70,vary:.02}),e.add(J(.34,.15,.16,.03,t+.03,0,.06),`#f5f6f4`,{id:71}),e.add(Y(.2,.24,.08,0,.04,0,20),`#b9b4a8`,{id:72})}function Pd(e,t=1.45){e.add($(.075,.02,0,0,1.3,1,1),`#d8483a`,{id:73});for(let n=0;n<3;n++){let r=qu([[-.05,.05],[.075,.2],[.03,t*.7],[-.012,t],[-.045,t*.97],[-.062,.18]],.026,.006);e.add(r.rotateY(Math.PI/2).rotateX(n/3*Q),`#fbfbf8`,{id:74,vary:.02})}}function Fd(e,t,n,r,i,{roof:a=`#5d6a75`,lit:o=.35,seed:s=1}={}){let c=B(s);e.add(J(t,n,r,0,n/2,0,.025),i,{id:75,vary:.03}),e.add(J(t+.05,.06,r+.05,0,n+.03,0),a,{id:76}),e.add(J(t*.3,.13,r*.3,-t*.18,n+.12,0),`#c9cfd4`,{id:77});let l=Math.max(1,Math.floor((n-.12)/.24)),u=(t,n,r,i)=>{let a=c()<o;e.add(J(.1,.12,.02).rotateY(i).translate(t,n,r),a?`#ffd083`:Od,{id:78,mat:a?`emit`:`glass`})};for(let e=0;e<l;e++){let n=.17+e*.24,i=Math.max(1,Math.floor(t/.2)),a=Math.max(1,Math.floor(r/.2));for(let e=0;e<i;e++)u(-t/2+(e+.5)/i*t,n,r/2+.005,0);for(let e=0;e<a;e++)u(t/2+.005,n,-r/2+(e+.5)/a*r,Math.PI/2),u(-t/2-.005,n,-r/2+(e+.5)/a*r,Math.PI/2)}}function Id(e,t=2.2,n=.17){for(let r=0;r<6;r++){let i=r/6,a=(r+1)/6;e.add(Y(n*(1-a*.3),n*(1-i*.3),t/6,0,(i+.5/6)*t,0,18,!0),r%2&&r>2?`#c0463a`:`#d9d1c4`,{id:79,vary:.05})}e.add(new qa(n*.72,.025,6,20).rotateX(Math.PI/2).translate(0,t,0),`#4a4650`,{id:80}),e.add(new bi(n*.7,16).rotateX(-Math.PI/2).translate(0,t-.02,0),`#17151a`,{id:80})}function Ld(e,t=`#f0902c`,{s:n=1,stripe:r=`#fbf3e0`}={}){e.add($(.16,0,0,0,1.65,.95,.55).scale(n,n,n),t,{id:31,vary:.12,mat:`lit`}),e.add(new qa(.135,.022,6,20).scale(1,.98,1).rotateY(Math.PI/2).scale(n*1,n*1,n*.6).translate(.06*n,0,0),r,{id:31,mat:`lit`});let i=qu([[0,0],[-.2,.15],[-.14,0],[-.2,-.15]],.025,.006).translate(-.23,0,0).scale(n,n,n);e.add(i,t,{id:32,mat:`lit`}),e.add(qu([[.08,.12],[-.1,.24],[-.13,.11]],.018,.004).scale(n,n,n),t,{id:32,mat:`lit`});for(let r of[-1,1])e.add($(.028,.17,.035,r*.063).scale(n,n,n),`#fdfdf8`,{id:31,mat:`lit`}),e.add($(.015,.184,.035,r*.087).scale(n,n,n),`#15131a`,{id:31,mat:`lit`}),e.add(qu([[.02,-.03],[-.11,-.12],[-.07,-.02]],.012,.003).translate(0,0,r*.09).scale(n,n,n),t,{id:32,mat:`lit`})}function Rd(e,{swing:t=.6,mat:n=`lit`}={}){let r=e=>({id:e,mat:n});for(let t of[-1,1])e.add(X(G(t*.05,0,t*.045),G(0,.2,t*.045),.032,7),`#3b4f78`,r(82));e.add($(.09,0,.3,0,.9,1.3,1),`#e8752a`,r(83)),e.add(Y(.088,.088,.025,0,.285,0,14),`#f4f1d8`,r(83)),e.add($(.06,.01,.47,0),`#e0aa7e`,r(84)),e.add(new Ka(.073,16,8,0,Q,0,Math.PI/2).translate(.01,.485,0),`#f6c322`,r(85)),e.add($(.022,.085,.505,0),`#fff4c8`,{id:11,mat:`emit`});let i=G(.17,.36,.02);for(let t of[-1,1])e.add(X(G(0,.37,t*.085),i,.024,6),`#e8752a`,r(83));let a=G(i.x+Math.cos(t)*.24,i.y+Math.sin(t)*.24,.02);e.add(X(G(i.x-Math.cos(t)*.08,i.y-Math.sin(t)*.08,.02),a,.014,6),`#a4743f`,r(86));let o=-Math.sin(t),s=Math.cos(t);ad(e,[G(a.x+o*.13,a.y+s*.13,.02),G(a.x+Math.cos(t)*.035,a.y+Math.sin(t)*.035,.02),G(a.x-o*.13,a.y-s*.13,.02)],.019,.01,`#cdd3da`,{id:87,mat:n,n:10,sides:5})}function zd(e,t=`#1b181d`,{mat:n=`lit`,seed:r=4}={}){let i=B(r);e.add(qu([[-.2,.09],[.2,.09],[.28,.31],[-.28,.31]],.28,.012),`#8b5a3c`,{id:88,mat:n});for(let t of[-.22,.22])e.add(J(.035,.24,.3,t*1.05,.2,0).rotateZ(0),`#555b64`,{id:89,mat:n});for(let t of[-.14,.14])for(let r of[-1,1])e.add(Wu(.065,.035,t,.065,r*.14,14),`#2c2e34`,{id:90,mat:n});for(let a=0;a<22;a++)e.add(Z(.045+i()*.035,a+r,0).translate((i()-.5)*.42,.31+i()*.07,(i()-.5)*.2),t,{id:91,mat:n,vary:.4})}function Bd(e,t=2.9){e.add(qu([[-.2,.84],[.2,.84],[.2,.56],[.28,.36],[.52,.14],[.62,-.02],[.4,-.12],[.1,-.18],[-.22,-.17],[-.44,-.08],[-.36,.08],[-.22,.28],[-.17,.5],[-.26,.62],[-.26,.76]],.22,.06),`#7d8894`,{id:92,mat:`metal`}),e.add(qu([[.62,-.02],[.4,-.12],[.1,-.18],[-.22,-.17],[-.44,-.08],[-.33,.01],[.04,-.04],[.38,.02],[.5,.1]],.25,.025),`#e8eef4`,{id:93,mat:`metal`});let n=[G(.02,.66,0),G(-.6,1.14,0),G(-1.4,1.66,.02),G(-t*.76,t*.74,.03)];ad(e,[G(.34,.5,0),...n],.11,.135,`#c08248`,{id:94,n:34,sides:12,flatten:.9,vary:.22}),ad(e,[n[2].clone().lerp(n[3],.5),n[3]],.15,.162,`#8f3b2a`,{id:95,n:8,sides:12}),e.add($(.17,n[3].x-.03,n[3].y+.02,n[3].z,1,1,.9,1),`#8f3b2a`,{id:95}),e.add(J(.46,.09,.27,0,.84,0,.02),`#5a626c`,{id:96,mat:`metal`})}function Vd(e,t=2.7){let n=[[-1,-1],[1,-1],[1,1],[-1,1]],r=(e,n,r)=>G(e*(.62-.36*r),t*r,n*(.46-.2*r)),i=`#b9422f`;for(let[t,a]of n)e.add(X(r(t,a,0),r(t,a,1),.045,6),i,{id:97});let a=[0,.3,.57,.8,1];for(let t=1;t<a.length;t++)for(let o=0;o<4;o++){let s=n[o],c=n[(o+1)%4];e.add(X(r(...s,a[t]),r(...c,a[t]),.022,5),i,{id:97}),e.add(X(r(...s,a[t-1]),r(...c,a[t]),.016,4),i,{id:97}),e.add(X(r(...c,a[t-1]),r(...s,a[t]),.016,4),i,{id:97})}e.add(J(.76,.07,.72,0,t+.02,0,.015),`#4a5058`,{id:98,mat:`metal`});for(let n of[-.2,.2])for(let r of[-.12,.12])e.add(J(.05,.34,.04,r,t+.2,n),`#4a5058`,{id:98,mat:`metal`});e.add(qu([[-.46,0],[.46,0],[0,.3]],.62,.02).translate(0,t+.68,0),`#3f5d78`,{id:99});for(let n of[-.34,.34])for(let r of[-.26,.26])e.add(X(G(n,t+.05,r),G(n*.9,t+.68,r),.018,4),`#4a5058`,{id:98,mat:`metal`})}function Hd(e,t=.24){e.add(new qa(t,.032,8,32),`#e7b21d`,{id:81,mat:`metal`});for(let n=0;n<6;n++)e.add(J(t*1.9,.022,.022).rotateZ(n/6*Math.PI),`#c9ced4`,{id:81,mat:`metal`});e.add(Wu(.045,.09,0,0,0,12),Dd,{id:7,mat:`metal`})}var Ud=`#dfa87c`,Wd=`#e8752a`,Gd=`#34486e`,Kd=`#2a2320`,qd=`#f6c322`;function Jd(e,{vest:t=Wd,hat:n=qd,mat:r=`lit`,stride:i=.035}={}){let a=e=>({id:e,mat:r});for(let t of[-1,1]){let n=G(t*i,.035,t*.046),r=G(t*i*.6+.014,.135,t*.046),o=G(-.004,.23,t*.04);e.add(J(.1,.05,.062,n.x+.016,.026,n.z,.018),Kd,a(80)),e.add(X(n,r,.027,8),Gd,a(82)),e.add(X(r,o,.033,8),Gd,a(82)),e.add($(.033,r.x,r.y,r.z),`#27385a`,a(82))}e.add($(.064,0,.236,0,.9,.72,1.18),Gd,a(82)),e.add(Y(.068,.068,.028,0,.262,0,16),`#4a3524`,a(81)),e.add(J(.035,.048,.055,-.072,.262,.02,.008),`#26282e`,a(81)),e.add(Y(.084,.068,.145,0,.343,0,18),t,a(83)),e.add($(.084,0,.408,0,.86,.62,1.12),t,a(83));for(let t of[.318,.37])e.add(Y(.08+(t-.3)*.12,.078+(t-.3)*.12,.014,0,t,0,18,!0),`#fff6c8`,{id:79,mat:`emit`});e.add(J(.05,.105,.098,-.09,.358,0,.018),`#5a4632`,a(81)),e.add(Y(.025,.027,.04,.004,.45,0,10),Ud,a(84)),e.add($(.064,.008,.497,0,.96,1.04,.94),Ud,a(84));for(let t of[-1,1])e.add($(.0095,.067,.503,t*.023),`#241a16`,a(85)),e.add(J(.008,.006,.024,.067,.519,t*.023),`#5a3a28`,a(85)),e.add($(.016,.005,.495,t*.061,.8,1.1,.6),Ud,a(84));e.add($(.014,.073,.486,0,1,1,1),`#d4966c`,a(84)),e.add(J(.008,.007,.028,.065,.463,0),`#8a4a38`,a(85)),e.add(new Ka(.075,20,10,0,Q,0,Math.PI/2).translate(.006,.521,0),n,a(86)),e.add(Y(.087,.089,.012,.012,.523,0,22),n,a(86)),e.add(J(.15,.012,.016,.006,.594,0,.005),`#e0a912`,a(86)),e.add(J(.024,.028,.034,.082,.548,0,.006),`#6b7079`,a(81)),e.add($(.0145,.098,.548,0),`#fffbe0`,{id:11,mat:`emit`})}function Yd(e,{pick:t=!0,vest:n=Wd,mat:r=`lit`}={}){let i=e=>({id:e,mat:r});for(let t of[-1,1]){let r=G(0,0,t*.092),a=G(.062,-.075,t*.086),o=G(.168,-.036,t*.032);e.add($(.033,r.x,r.y,r.z),n,i(83)),e.add(X(r,a,.027,8),n,i(83)),e.add(X(a,o,.022,8),Ud,i(84)),e.add($(.029,o.x,o.y,o.z),`#3b2f26`,i(80))}if(!t)return;let a=G(.13,-.052,0),o=G(.37,.075,0);e.add(X(a,o,.021,8),`#5e3418`,i(87));let s=o.clone().sub(a).normalize(),c=G(-s.y,s.x,0);ad(e,[o.clone().addScaledVector(c,.165).addScaledVector(s,-.045),o,o.clone().addScaledVector(c,-.13).addScaledVector(s,-.025)],.032,.011,`#eef3f8`,{id:88,mat:r,n:12,sides:6})}var Xd=e=>e<.6?U(-.5,.95,W(0,.6,e)):e<.74?U(.95,-.5,((e-.6)/.14)**2):-.5+Math.sin((e-.74)*24)*.04*(1-e);function Zd(e,t,{x:n,y:r,z:i,ry:a=0,s:o=1.25,speed:s=.62,off:c=0,chips:l=`#1d1a20`}){e.at(n,r,i,{ry:a,s:o},()=>Jd(e));let u=Math.cos(a),d=-Math.sin(a);t.mover(e=>Yd(e),(e,t)=>{let l=(t*s+c)%1;e.position.set(n+u*.004*o,r+.405*o,i+d*.004*o),e.rotation.set(0,a,Xd(l),`YXZ`),e.scale.setScalar(o)});let f=G(n+u*.4*o,r+.3*o,i+d*.4*o),p=B(Math.round((n+7)*91));for(let e=0;e<7;e++){let n=-u*(.1+p()*.3),r=.1+p()*.45,i=(p()-.35)*.4;t.mover(t=>t.add(Z(.018+p()*.022,e*5.3,0),e%3?l:`#ffd766`,{id:91,mat:`lit`,vary:.3}),(t,a)=>{let o=((a*s+c)%1-.73)/.25;t.visible=o>0&&o<1,t.position.set(f.x+n*o,f.y+r*o-.75*o*o,f.z+i*o),t.rotation.set(o*7+e,o*5,0)},{ao:!1})}}function Qd(e,t,{x:n,y:r,z:i,span:a=.34}){t.mover(e=>e.at(0,0,0,{s:1.18},()=>zd(e,`#17151a`,{seed:12})),(e,t)=>e.position.set(n+Math.sin(t*.45)*a,r+.065,i));for(let e of[0,1])t.mover(t=>t.at(0,0,0,{ry:Math.PI,s:1.2},()=>{Jd(t,{stride:e?.055:-.012,hat:`#f4f1e8`}),t.at(.004,.395,0,{rz:-.04},()=>Yd(t,{pick:!1}))}),(t,o)=>{t.visible=(Math.floor(o*3.2)&1)===e,t.position.set(n+Math.sin(o*.45)*a+.5,r+.012+Math.abs(Math.sin(o*10))*.006,i+.02)})}var $d=G(.34,.64,-.07),ef=Math.PI/2,tf=-.35;function nf(e){let t=e/7.5%1,n=(e,n)=>W(e,n,t);return{p:t,yaw:U(U(ef,tf,n(.32,.5)),ef,n(.64,.86)),pitch:t<.22?U(.55,.24,n(.04,.22)):t<.5?U(.24,.72,n(.22,.34)):t<.86?U(.72,.52,n(.5,.6)):.55}}function rf(e,t,{x:n,y:r,z:i,s:a=.75}){e.morph(3,`vanish`,{at:[n,r,i]},()=>e.at(n,r,i,{ry:.9,s:a},()=>_d(e,`base`)));let o=e=>1-W(0,.45,e[3]),s=(e,t,s)=>{e.visible=o(t)>.02,e.scale.setScalar(Math.max(.001,a*o(t))),e.position.set(n,r,i),e.rotation.set(0,s.yaw,0,`YXZ`)},c=(e,t,n)=>{s(e,t,n);let r=$d.clone().multiplyScalar(a*o(t)).applyAxisAngle(G(0,1,0),n.yaw);e.position.add(r),e.rotation.set(0,n.yaw,n.pitch,`YXZ`)};t.mover(e=>_d(e,`top`),(e,t,n)=>s(e,n,nf(t)));let l=e=>t=>t.at(-$d.x,-$d.y,-$d.z,{},()=>e(t));t.mover(l(e=>_d(e,`arm`)),(e,t,n)=>c(e,n,nf(t)));let u=B(417);t.mover(l(e=>{for(let t=0;t<22;t++)e.add(Z(.07+u()*.07,t*2.3,0).translate(2.08+(u()-.5)*.34,.36+u()*.2,-.07+(u()-.5)*.36),u()>.7?`#3b353f`:`#17151a`,{id:13,vary:.4})}),(e,t,n)=>{let r=nf(t);c(e,n,r),e.visible=e.visible&&r.p>.23&&r.p<.54},{ao:!1});let d=(()=>{let e={yaw:tf,pitch:.58},t=G(1.78,-.42,.07).applyAxisAngle(G(0,0,1),e.pitch);return $d.clone().add(t).multiplyScalar(a).applyAxisAngle(G(0,1,0),e.yaw).add(G(n,r,i))})();for(let e=0;e<16;e++){let n=(u()-.5)*.3,r=(u()-.5)*.3,i=u()*.07;t.mover(t=>t.add(Z(.04+u()*.045,e*4.1,0),u()>.7?`#3b353f`:`#17151a`,{id:13,vary:.4}),(t,a,o)=>{let s=(nf(a).p-.52-i)/.09;t.visible=s>0&&s<1&&o[3]<.05,t.position.set(d.x+n*s,d.y-.48*s*s-.04*s,d.z+r*s),t.rotation.set(s*9+e,s*4,0)},{ao:!1})}let f=G(n,r+.55,i-a/.75*1.35);for(let[e,n,r]of[[f,.16,.42],[G(d.x,d.y-.4,d.z),.54,.84]])t.mover(e=>{for(let t=0;t<12;t++)e.add($(.07+u()*.12,(u()-.5)*.6,(u()-.5)*.25,(u()-.5)*.5,1.2,.85,1.1,2),u()>.5?`#c2ad90`:`#9a8672`,{id:73,mat:`dust`})},(t,i,a)=>{let o=(nf(i).p-n)/(r-n);t.visible=o>0&&o<1&&a[2]>.05,t.position.set(e.x-o*.15,e.y+o*.4,e.z),t.scale.setScalar(Math.max(.001,a[2]*Math.sin(Vu(o,0,1)*Math.PI)*(.6+o*.6)))},{ao:!1})}function af(e,{x0:t,x1:n,y:r,z:i,drop:a}){let o={id:79,mat:`emit`};for(let a=t,s=0;a<n-.05;a+=.2,s++)e.morph(2,`grow`,{at:[a+.06,r,i],phase:.2+s*.05},()=>e.add(J(Math.min(.13,n-a),.034,.02,a+.065,r,i),`#ff4a2e`,o));let s=U(t,n,.52);e.morph(2,`grow`,{at:[s,r,i],phase:.55},()=>e.add(J(.05,a,.02,s,r-.05-a/2,i+.012),`#ff4a2e`,o)),e.morph(2,`grow`,{at:[s,r-a,i],phase:.72},()=>e.add(new Si(.13,.2,4).rotateX(Math.PI).scale(1,1,.25).translate(s,r-a-.12,i+.014),`#ff4a2e`,o))}function of(e,t,{centre:n,level:r,ground:i,pitR:a}){let o=B(523),s=e=>{for(let t=.2;t<2.4;t+=.03){let a=n[0]+Math.cos(e)*t,o=n[1]+Math.sin(e)*t;if(i(a,o)>r-.02)return{x:a,z:o,d:t}}return null};for(let t=0;t<34;t++){let t=s(o()*Q);if(!t||t.z>2.3)continue;let n=Math.max(r-.02,i(t.x,t.z)-.04);e.morph(3,`grow`,{at:[t.x,n,t.z],phase:.45+o()*.5},()=>{for(let r=0;r<5;r++){let i=(o()-.5)*.12,a=(o()-.5)*.12,s=.14+o()*.12;e.add(X(G(t.x+i,n,t.z+a),G(t.x+i*1.5,n+s,t.z+a*1.5),.007,4),`#7f9c35`,{id:14,mat:`lit`,vary:.2}),r<2&&e.add($(.017,t.x+i*1.5,n+s,t.z+a*1.5,1,2.4,1,1),`#7a4a24`,{id:15,mat:`lit`})}})}let c=(e,t)=>{e.add($(.085,0,.045,0,1.45,.72,.95),t,{id:41,mat:`lit`}),e.add(new Si(.035,.09,6).rotateZ(.9).translate(-.13,.08,0),t,{id:41,mat:`lit`}),e.add($(.048,.1,.13,0),`#2f7a4e`,{id:42,mat:`lit`}),e.add(X(G(.075,.06,0),G(.1,.12,0),.025,8),`#f4f1e4`,{id:42,mat:`lit`}),e.add(new Si(.019,.055,6).rotateZ(-Math.PI/2).translate(.165,.122,0),`#f5a21c`,{id:43,mat:`lit`});for(let t of[-1,1])e.add($(.008,.125,.145,t*.036),`#15131a`,{id:43,mat:`lit`});for(let t of[.14,.24])e.add(new qa(t,.006,4,20,Math.PI*.7).rotateX(Math.PI/2).rotateY(Math.PI*.15+Math.PI/2).translate(-.02,.004,0),`#9fdcef`,{id:3,mat:`emit`})};[[`#b98a5a`,0],[`#e9e2d0`,2.2],[`#a8764a`,4.1]].forEach(([e,i],a)=>{t.mover(t=>t.at(0,0,0,{s:1.15},()=>c(t,e)),(e,t,o)=>{let s=t*(.23+a*.03)+i,c=.42+a*.17;e.position.set(n[0]+Math.cos(s)*c*1.2,r+.012+Math.sin(t*3+a)*.006,n[1]+Math.sin(s)*c*.8),e.rotation.y=Math.atan2(-Math.cos(s)*.8,-Math.sin(s)*1.2);let l=W(.7,1,o[3]);e.visible=l>.01,e.scale.setScalar(Math.max(.001,l))},{ao:!1})});for(let[n,r,a,o]of[[.12,.62,.2,0],[1.05,.95,Math.PI-.3,.45]]){let s=i(n,r)-.01,c=Math.cos(a),l=-Math.sin(a),u=[n,s,r];e.morph(3,`grow`,{at:u,phase:.55},()=>{e.at(n,s,r,{ry:a,s:.95},()=>Jd(e,{vest:`#4a9a4c`,hat:`#f4f1e8`,stride:.05}));let t=n+c*.36,o=r+l*.36,u=i(t,o);e.add($(.1,t,u,o,1.2,.35,1.2),`#5a3d28`,{id:14,mat:`lit`,vary:.3}),e.add(X(G(t,u,o),G(t,u+.22,o),.012,5),`#7a5532`,{id:15,mat:`lit`});for(let[n,r]of[[.13,.085],[.2,.062],[.27,.04]])e.add(new Si(r,.11,9).translate(t,u+n,o),`#4f9a3c`,{id:16,mat:`lit`,vary:.25})}),t.mover(e=>{Yd(e,{pick:!1,vest:`#4a9a4c`}),e.add(X(G(.14,-.02,0),G(.31,-.24,0),.012,6),`#b07c45`,{id:87,mat:`lit`}),e.add(J(.07,.085,.07,.33,-.28,0,.012),`#aeb6bf`,{id:88,mat:`lit`})},(e,t,i)=>{let c=W(.75,1,i[3]);e.position.set(n,s+.385,r),e.rotation.set(0,a,Math.sin(t*2.1+o*6)*.22-.05,`YXZ`),e.visible=c>.01,e.scale.setScalar(Math.max(.001,c*.95))},{ao:!1})}}var sf=e=>({id:e,mat:`lit`});function cf({x:e,y:t,z:n,ry:r=0,s:i=1.2},a,[o,s,c=0]){let l=.004+o*Math.cos(a)-s*Math.sin(a),u=.405+o*Math.sin(a)+s*Math.cos(a);return G(e+(l*Math.cos(r)+c*Math.sin(r))*i,t+u*i,n+(-l*Math.sin(r)+c*Math.cos(r))*i)}function lf(e,t,n,{ch:r=1,phase:i=.4,vest:a,hat:o,stride:s=.05,tool:c,body:l,angle:u=()=>0}={}){let{x:d,y:f,z:p,ry:m=0,s:h=1.2}=n;e.morph(r,`grow`,{at:[d,f,p],phase:i},()=>e.at(d,f,p,{ry:m,s:h},()=>{Jd(e,{vest:a,hat:o,stride:s}),l?.(e)}));let g=Math.cos(m),_=-Math.sin(m);t.mover(e=>{Yd(e,{pick:!1,vest:a}),c?.(e)},(e,t,n)=>{let a=W(.82,1,Vu((n[r]-i*.65)/.35,0,1));e.visible=a>.01,e.position.set(d+g*.004*h,f+.405*h,p+_*.004*h),e.rotation.set(0,m,u(t),`YXZ`),e.scale.setScalar(Math.max(.001,a*h))},{ao:!1})}var uf={shovel:e=>{e.add(X(G(.12,-.02,0),G(.31,-.24,0),.012,6),`#b07c45`,sf(87)),e.add(J(.07,.085,.07,.33,-.28,0,.012),`#aeb6bf`,sf(88))},saw:e=>{e.add(J(.13,.1,.1,.19,-.05,0,.025),`#ef5a1a`,sf(89)),e.add(J(.05,.035,.12,.17,.02,0,.012),`#26282e`,sf(81)),e.add(J(.28,.052,.016,.39,-.068,0,.007),`#dbe2e8`,sf(88));for(let t=0;t<8;t++)for(let n of[-1,1])e.add(J(.016,.014,.022,.27+t*.033,-.068+n*.031,0),`#2a2d33`,sf(81))},plank:e=>e.add(J(.1,.038,.74,.2,-.058,0,.008),`#ecc584`,sf(90)),can:e=>{e.add(Y(.062,.068,.115,.2,-.11,0,16),`#3d93b6`,sf(89)),e.add(X(G(.24,-.12,0),G(.35,-.065,0),.014,7),`#3d93b6`,sf(89)),e.add($(.024,.36,-.06,0,.7,1,1),`#bfe6f2`,sf(88))},fork:e=>{e.add(X(G(.05,-.095,0),G(.36,.03,0),.012,6),`#a8763f`,sf(87)),e.add(J(.016,.016,.12,.365,.033,0),`#c9ced4`,sf(88));for(let t of[-.05,0,.05])e.add(X(G(.365,.033,t),G(.47,.085,t),.007,4),`#c9ced4`,sf(88));for(let t=0;t<9;t++)e.add($(.038,.44+t%3*.03,.09+t%2*.035,t*5%7*.022-.066,1.4,.7,1,1),t%2?`#ecc656`:`#d6ab3e`,sf(90))},wand:e=>{e.add(X(G(.14,-.045,0),G(.42,-.085,0),.011,6),`#30343c`,sf(87)),e.add($(.022,.43,-.087,0,1.4,1,1),`#e8c21c`,sf(89))},paper:e=>{e.add(J(.016,.135,.11,.2,-.005,0,.006),`#f6f1e2`,sf(90)),e.add(J(.022,.022,.05,.2,.062,0),`#5a6270`,sf(81));for(let t=0;t<4;t++)e.add(J(.004,.008,.07,.19,.035-t*.026,0),`#5a6270`,sf(81))},angling:e=>{e.add(X(G(.12,-.05,0),G(.66,.36,0),.01,6),`#7a5532`,sf(87)),e.add(X(G(.66,.36,0),G(.68,-.24,0),.0035,4),`#e8eef2`,{id:88,mat:`emit`}),e.add($(.022,.68,-.25,0),`#d8392a`,sf(89))}};function df(e,t,n,{n:r=10,r:i=.022,colour:a,mat:o=`lit`,id:s=91,speed:c=1.6,wobble:l=.012,at:u}){let d=G(n.x-t.x,n.y-t.y,n.z-t.z).multiplyScalar(1/r);e.mover(e=>{for(let n=0;n<r;n++)e.add($(i*(.75+n*7%5*.13),t.x+d.x*n+Math.sin(n*5.1)*l,t.y+d.y*n,t.z+d.z*n+Math.cos(n*3.7)*l,1,1.25,1,1),a,{id:s,mat:o,vary:.2})},(e,t,n)=>{let{k:r,dx:i=0,dy:a=0,dz:o=0}=u(n),s=t*c%1;e.visible=r>.5,e.position.set(i+d.x*s,a+d.y*s,o+d.z*s)},{ao:!1})}function ff(e,t,{make:n,place:r,rate:i=1,ch:a=1,from:o=.85}){for(let s=0;s<t;s++)e.mover(e=>n(e,s),(e,n,c)=>{e.visible=c[a]>o,e.visible&&r(e,(n*i+s/t)%1,s,n)},{ao:!1})}function pf(e,t,n,r,i,{off:a=0,rate:o=.2,hop:s=8,high:c=.2,size:l=1,ch:u=4}={}){let d=Math.atan2(-(i[1]-r[1]),i[0]-r[0]);e.mover(t,(e,t,f)=>{let p=(t*o+a)%1,m=U(r[0],i[0],p),h=U(r[1],i[1],p),g=t*s+a*11,_=Math.sin(g);e.position.set(m,n(m,h)+Math.abs(_)*c,h),e.rotation.set(0,d,Math.cos(g)*Math.sign(_)*.24,`YXZ`);let v=W(.5,.9,f[u])*W(0,.1,p)*W(1,.86,p);e.visible=v>.01,e.scale.setScalar(Math.max(.001,v*l))},{ao:!1})}function mf(e){let t=`#b8a68c`,n={id:38,mat:`lit`};e.add($(.085,0,.11,0,1.55,1,.85),t,n),e.add($(.056,.14,.18,0,1.15,1,.9),t,n),e.add($(.034,-.14,.14,0),`#f7f2e6`,n);for(let r of[-1,1])e.add($(.018,.115,.285,r*.026,.9,4.2,.7).translate(0,0,0),t,n),e.add($(.009,.18,.2,r*.04),`#1c1612`,n),e.add(X(G(.08,.09,r*.04),G(.13,0,r*.045),.018,6),t,n),e.add($(.035,-.07,.06,r*.055,1.7,.8,.7),t,n)}var hf=e=>({id:e,mat:`lit`});function gf(e,t,n,r){((t,i)=>e.morph(1,`grow`,{at:[n,0,r],phase:t},i))(.1,()=>e.at(n,0,r,{},()=>{for(let t of[-1,1])e.add(J(1.7,.05,.055,0,.3,t*.13,.012),`#8d96a0`,{id:80,mat:`metal`});for(let t of[-.76,-.27,.27,.76])e.add(J(.075,.29,.34,t,.145,0,.012),`#74512f`,{id:81});e.add(J(.34,.2,.2,0,.11,-.3,.04),`#2f6f9a`,hf(82)),e.add(new qa(.3,.026,8,24,Math.PI).translate(0,.33,-.005),`#d8442e`,hf(83)),e.add(new Si(.23,.16,20).translate(.02,.075,.3),`#f0d49c`,{id:84,vary:.25});for(let t of[-1,1])e.add(J(.46,.085,.055,-.5,.39,t*.052,.012),`#efcd90`,{id:85}),e.add(J(.46,.09,.02,-.5,.39,t*.09,.008),`#74502f`,{id:86})})),t.mover(e=>{e.add(new xi(.255,.255,.014,36).rotateX(Math.PI/2),`#e6ecf1`,hf(87));for(let t=0;t<24;t++){let n=t/24*Q;e.add(new Si(.024,.06,3).translate(0,.275,0).rotateZ(n),`#aab3bc`,hf(88))}e.add(new xi(.06,.06,.05,16).rotateX(Math.PI/2),`#d8442e`,hf(83));for(let t=0;t<3;t++)e.add(J(.012,.38,.022).rotateZ(t/3*Math.PI),`#9aa4ae`,hf(88))},(e,t,i)=>{let a=W(.4,.75,i[1]);e.visible=a>.01,e.position.set(n,.34,r),e.rotation.z=t*13,e.scale.setScalar(Math.max(.001,a))},{ao:!1}),t.mover(e=>yd(e,0,0,0,.098,.66),(e,t,i)=>{let a=t*.17%1;e.visible=i[1]>.9,e.position.set(n+U(.8,.32,a),.425,r),e.scale.setScalar(Math.max(.001,W(0,.08,a)*W(1,.94,a)))},{ao:!1});let i=B(311);ff(t,14,{rate:1.5,make:(e,t)=>e.add(J(.022,.012,.016),t%3?`#f7dc9e`:`#dcb26a`,hf(89)),place:(e,t,i)=>{let a=.25+i*7%11/18;e.position.set(n+(i*5%9/9-.35)*t*.55,.14+t*.5-t*t*.62,r+.05+a*t*.75),e.rotation.set(t*9+i,t*6,0)}}),i()}function _f(e,t){gf(e,t,-.32,1.44),lf(e,t,{x:.82,y:0,z:1.46,ry:Math.PI,s:1.15},{phase:.3,vest:`#2f7fb0`,angle:e=>-.12+Math.sin(e*1.4)*.1}),e.at(-.08,.02,.36,{ry:-.08},()=>{for(let t of[-1,1])e.add(J(.08,.05,.5,t*.28,.02,0),`#6d4c2d`,{id:81});for(let t=0;t<5;t++)for(let n=0;n<4;n++){let r=.062+t*.052,i=(n-1.5)*.105,a=((t*3+n)%3-1)*.022;e.morph(1,`grow`,{at:[a,r,i],phase:.2+t*.14+n*.02},()=>e.add(J(.86,.042,.092,a,r,i,.008),(t+n)%2?`#efcb8c`:`#dfb070`,{id:85+(t+n)%2}))}}),lf(e,t,{x:.7,y:0,z:.36,ry:Math.PI,s:1.12},{phase:.45,tool:uf.plank,angle:e=>-.06+Math.sin(e*1.7)*.2});let n={x:1.2,y:0,z:2.12,ry:-Math.PI/2,s:1.22};lf(e,t,n,{phase:.35,tool:uf.saw,angle:e=>-.24+Math.sin(e*2.1)*.05+Math.sin(e*43)*.008});let r=cf(n,-.24,[.46,-.075]);ff(t,14,{rate:1.35,make:(e,t)=>e.add(J(.024,.014,.018),t%3?`#f6d898`:`#d3a45e`,hf(89)),place:(e,t,n)=>{let i=n*7%11/11-.5;e.position.set(r.x+i*t*.75,r.y+.03+t*.55-t*t*.72,r.z+(.1+n*3%5/12)*t),e.rotation.set(t*8+n,t*5,0)}})}function vf(e,t,n,{ch:r,w0:i,w1:a,edge:o,core:s,from:c=0,span:l=.7,N:u=16,seed:d=1}){let f=B(d);for(let d=0;d<u;d++){let p=[0,.5,1].map(e=>t.getPoint((d+e)/u)),m=e=>p.map(t=>G(t.x,n(t.x,t.z)+e,t.z)),h=U(i,a,d/u),g=U(i,a,(d+1)/u),_=m(0)[0];e.morph(r,`grow`,{at:_.toArray(),phase:c+d/u*l},()=>{ad(e,m(.012),h,g,o,{id:62,n:8,sides:10,flatten:.24,vary:.2}),ad(e,m(.036),h*.46,g*.46,s,{id:63,n:8,sides:8,flatten:.34,vary:.12});for(let r=0;r<3;r++){let i=t.getPoint((d+f())/u),a=t.getTangent((d+.5)/u),o=f()>.5?1:-1,s=i.x-a.z*o*g*(.8+f()*.7),c=i.z+a.x*o*g*(.8+f()*.7);e.add(Z(.025+f()*.045,d*3+r,0).translate(s,n(s,c)+.025,c),f()>.5?`#9a6e42`:`#bc8f5c`,{id:61,vary:.3})}})}}function yf(e,t,{ground:n,R:r}){let i=G(Math.cos(3.04)*(r(3.04)+.03),0,Math.sin(3.04)*(r(3.04)+.03)),a=new Ni([[1.72,-1.72],[1.02,-1.5],[.28,-1.22],[-.34,-.68],[-1.12,-.62],[-1.9,-.14],[-2.82,-.2],[-3.66,.2],[i.x,i.z]].map(([e,t])=>G(e,0,t)));vf(e,a,n,{ch:4,w0:.075,w1:.22,edge:`#b98a55`,core:`#2f1a0c`,N:22,seed:4});for(let[t,r]of[[[[.15,-2.15],[-.1,-1.7],[-.36,-.74]],5],[[[-.95,.12],[-1.45,-.18],[-1.86,-.18]],6],[[[-2.2,-1.1],[-2.55,-.65],[-2.82,-.22]],7]])vf(e,new Ni(t.map(([e,t])=>G(e,0,t))),n,{ch:4,w0:.035,w1:.1,edge:`#b98a55`,core:`#3a2210`,N:7,from:.25,span:.45,seed:r});for(let e=0;e<12;e++)t.mover(t=>{for(let n=0;n<3;n++)t.add($(.052-n*.01,-n*.075,0,Math.sin(n*2+e)*.025,1.5,.45,1,1),n%2?`#a9773f`:`#c99a5c`,{id:64,mat:`lit`})},(t,r,i)=>{let o=(r*.16+e/12)%1,s=a.getPointAt(o),c=a.getTangentAt(o);t.visible=i[4]>.75,t.position.set(s.x,n(s.x,s.z)+.068,s.z),t.rotation.y=Math.atan2(-c.z,c.x),t.scale.setScalar(Math.max(.001,W(0,.1,o)*W(1,.94,o)*(.7+o*.5)))},{ao:!1});let o=G(Math.cos(3.04),0,Math.sin(3.04));ff(t,16,{ch:4,rate:.62,make:(e,t)=>e.add(Z(.04+t%4*.012,t*2.9,0),t%3?`#8f6034`:`#b98a55`,hf(64)),place:(e,t,r)=>{let a=r*7%9/9-.5,s=n(i.x,i.z);e.position.set(i.x+o.x*(.12+t*.5)-o.z*a*.3,s+.05+t*.2-t*t*2.5,i.z+o.z*(.12+t*.5)+o.x*a*.3),e.rotation.set(t*7+r,t*4,0)}});for(let e=0;e<17;e++){let i=-.35+e/16*3.9,a=1.12+Math.sin(e*4.7)*.2,o=1+Math.cos(i)*a,s=-3+Math.sin(i)*a*.92;Math.hypot(o,s)>r(Math.atan2(s,o))-.25||t.mover(e=>{for(let[t,n,r,i]of[[0,0,1,`#ff6a12`],[.085,.04,.7,`#ffae1c`],[-.075,.025,.55,`#e23a14`],[.01,.07,.4,`#ffe05a`]])e.add(new Si(.075*r,.32*r,7,3).translate(t,.15*r,n),i,{id:11,mat:`emit`,vary:.3})},(t,r,i)=>{let a=W(.45+e%5*.08,1,i[4])*(.82+Math.sin(r*12+e*2.1)*.18);t.visible=a>.01,t.position.set(o,n(o,s)+.01,s),t.scale.set(Math.max(.001,a),Math.max(.001,a*(1+Math.sin(r*8+e*5)*.28)),Math.max(.001,a))},{ao:!1})}ff(t,18,{ch:4,rate:.34,make:(e,t)=>e.add($(.016+t%3*.006,0,0,0,1,1,1,0),t%3?`#ffb327`:`#ff5a1e`,{id:11,mat:`emit`}),place:(e,t,n)=>{let r=n*2.4,i=.2+n*5%9/10;e.position.set(1+Math.cos(r)*i+t*.8+Math.sin(t*14+n)*.1,.8+t*2.4,-3+Math.sin(r)*i*.8),e.scale.setScalar(Math.max(.001,1-t))}});let s=(e,r,i,a)=>pf(t,e,n,r,i,a);s(e=>kd(e,{mat:`lit`}),[.9,-2.05],[-2.9,.42],{off:.12,rate:.17,hop:7.5,high:.3,size:1.12}),s(e=>kd(e,{antlers:!1,mat:`lit`}),[1.75,-1.2],[-1.55,1.15],{off:.58,rate:.19,hop:8.2,high:.26,size:.96}),s(e=>kd(e,{antlers:!1,mat:`lit`}),[.15,-2.4],[-3.4,-.35],{off:.84,rate:.18,hop:8.6,high:.22,size:.74}),s(mf,[.75,-1.5],[-1.7,.45],{off:.3,rate:.27,hop:11,high:.2,size:1.15}),s(mf,[1.4,-1.85],[-2.2,-.75],{off:.74,rate:.24,hop:12,high:.18,size:1});let c=-1.66,l=.55,u={x:c,y:n(c,l)-.02,z:l,ry:.12,s:1.25};lf(e,t,u,{ch:4,phase:.25,vest:`#d8342a`,hat:`#f4f1e8`,tool:uf.saw,angle:e=>-.3+Math.sin(e*2.6)*.05+Math.sin(e*41)*.009});let d=-1.02,f=.49000000000000005,p=n(d,f);e.morph(4,`grow`,{at:[d,p,f],phase:.15},()=>e.at(d,p+.12,f,{ry:Math.PI/2+.16},()=>yd(e,0,0,0,.115,1.15)));let m=cf(u,-.3,[.46,-.075]);ff(t,10,{ch:4,rate:1.4,make:(e,t)=>e.add(J(.026,.016,.02),t%3?`#f6d898`:`#d3a45e`,hf(89)),place:(e,t,n)=>{let r=n*7%11/11-.5;e.position.set(m.x+(.05+r*.2)*t,m.y+.02+t*.55-t*t*.7,m.z+r*t*.7),e.rotation.set(t*8+n,t*5,0)}})}function bf(e,t,{ground:n}){let r=B(631),i=(t,i,a)=>{let o=n(t,i);e.morph(3,`grow`,{at:[t,o,i],phase:a},()=>{e.add(new Ka(.18,14,7,0,Q,0,Math.PI/2).scale(1,.4,1).translate(t,o-.01,i),`#5c3a20`,{id:15}),Yu(e,t,o+.035,i,.4,r,{young:!0})})},a=(r,a,o,s,c=`#4a9a4c`)=>{i(r+Math.cos(o)*.45,a-Math.sin(o)*.45,.5),lf(e,t,{x:r,y:n(r,a)-.015,z:a,ry:o,s:1.15},{ch:3,phase:.4,vest:c,hat:`#f4f1e8`,tool:uf.shovel,angle:e=>Math.sin(e*2.2+s)*.24-.06})};a(-1.62,.42,2.75,0),a(-1.02,1.62,Math.PI-.12,2.2,`#d9892a`);let o={x:-3.18,y:n(-3.18,.32)-.015,z:.32,ry:-1.75,s:1.15};lf(e,t,o,{ch:3,phase:.45,vest:`#2f7fb0`,hat:`#f4f1e8`,tool:uf.can,angle:e=>-.06+Math.sin(e*.9)*.05});let s=cf(o,-.06,[.37,-.065]),c=Math.cos(o.ry),l=-Math.sin(o.ry);df(t,s,G(s.x+c*.22,s.y-.42,s.z+l*.22),{n:8,r:.02,colour:`#8fe2ff`,mat:`emit`,id:92,speed:3.2,at:e=>({k:W(.9,1,e[3])})});let u=-.42,d=1.3,f=n(u,d);e.morph(3,`grow`,{at:[u,f,d],phase:.25},()=>e.at(u,f,d,{ry:.35},()=>{e.add(J(.56,.14,.36,0,.07,0,.015),`#a9763e`,{id:82}),e.add(J(.5,.012,.3,0,.142,0),`#4d3320`,{id:83});for(let t=0;t<3;t++)for(let n=0;n<2;n++)Yu(e,-.16+t*.16,.14,-.07+n*.14,.22+r()*.05,r,{young:!0});e.add(Y(.09,.075,.15,.46,.075,.08,16,!0),`#8f9aa6`,{id:84,mat:`metal`})}));let p=-2.72,m=-.52,h=n(p,m);e.morph(3,`grow`,{at:[p,h,m],phase:.12},()=>{e.add(Y(.035,.095,1.15,p,h+.56,m,9),`#9c8a74`,{id:85,vary:.25});for(let t=0;t<8;t++){let n=t*2.3,r=.5+t%5*.14,i=G(p+Math.cos(n)*.3,h+r+.14,m+Math.sin(n)*.3);e.add(X(G(p,h+r,m),i,.014,5),`#8a7862`,{id:85}),t%2&&e.add($(.05,i.x,i.y,i.z,1.3,.6,1.3,0),`#c07a30`,{id:86,vary:.35})}e.add(new qa(.088,.024,8,20).rotateX(Math.PI/2).translate(p,h+.46,m),`#ff3b24`,{id:87,mat:`emit`})}),lf(e,t,{x:-2.14,y:n(-2.14,-.34)-.015,z:-.34,ry:2.84,s:1.15},{ch:3,phase:.5,vest:`#d9892a`,tool:uf.saw,angle:e=>-.26+Math.sin(e*2.3)*.05+Math.sin(e*42)*.008});for(let[t,r,i,a]of[[-2.5,-1.12,.3,.09],[-2.52,-.93,.24,.09],[-2.51,-1.02,.27,.23]])e.morph(3,`grow`,{at:[t,n(t,r),r],phase:.6},()=>e.at(t,n(t,r)+a,r,{ry:i},()=>yd(e,0,0,0,.085,.62)))}function xf(e,t,n){_f(e,t),yf(e,t,n),bf(e,t,n)}var Sf=ed(5,.62,4),Cf=3.9,wf=[1.35,.9],Tf=(e,t)=>(K(e*2.2,t*2.2)-.5)*.025,Ef=(e,t)=>-(e*.62+t*.82)-.5+(K(e*1.3+4,t*1.3)-.5)*1.5+(K(e*3.7,t*3.7)-.5)*.45,Df=(e,t)=>Sf(Math.atan2(t,e))-Math.hypot(e,t),Of=(e,t)=>{let n=1.3*Math.exp(-((e+2.4)**2+(t+2.3)**2)/4.4)+.6*Math.exp(-((e-.7)**2+(t+3.6)**2)/2.2)+q(e*1.1,t*1.1)*.32;return Tf(e,t)+.025+W(0,.9,Ef(e,t))*(.09+n*W(-.1,1.35,Df(e,t)))};function kf(e,t){let n=Math.cos(e),r=Math.sin(e),i=Math.abs(Math.sin(e*16+K(n*6+3,r*6+t*2.4)*5.5));return{groove:i,r:Sf(e)+.13+i**.55*.23+t**3*.85+(K(n*11+t*3,r*11+t*8)-.5)*.17}}var Af=(e,t)=>Ef(e,t)<1.7||e>-.1,jf=(e,t)=>Math.hypot(e-1,t+3)<1.35,Mf=(e,t)=>Vu(Ef(e,t)/3+(K(e*2.3,t*2.3)-.5)*.3,0,.9);function Nf(e,t,n,r,i){e.add(Y(i,i*1.35,.22,t,n+.1,r,12),`#6e4a2c`,{id:15}),e.add(new bi(i*.97,16).rotateX(-Math.PI/2).translate(t,n+.213,r),`#e8c186`,{id:16}),e.add(new Ga(i*.45,i*.56,16).rotateX(-Math.PI/2).translate(t,n+.216,r),`#b07f46`,{id:16})}function Pf(e,t,n,r,i,a){e.add(Y(i*.014,i*.045,i*.82,t,n+i*.4,r,6),`#221a16`,{id:4});for(let o=0;o<5;o++){let o=a()*Q,s=n+i*(.25+a()*.5);e.add(X(G(t,s,r),G(t+Math.cos(o)*i*.17,s+i*.09,r+Math.sin(o)*i*.17),i*.009,4),`#2b211c`,{id:4})}}function Ff(e,t){let n=B(17);nd(e,Sf,Tf,()=>V(`#ffffff`),{rings:44,spokes:240,id:26,mat:`rings`,uv:(e,t)=>[e,t]});let r=.065;id(e,420,46,(e,t)=>{let n=e*Q;if(t<r){let e=t/r,i=U(Sf(n)-.012,kf(n,0).r,e);return G(Math.cos(n)*i,Tf(Math.cos(n)*Sf(n),Math.sin(n)*Sf(n))*(1-e)+Math.sin(e*Math.PI)*.085,Math.sin(n)*i)}let i=(t-r)/.935,a=kf(n,i).r;return G(Math.cos(n)*a,-i*Cf,Math.sin(n)*a)},(e,t,n)=>{let i=t*Q;if(n<r)return H(V(`#e3bd80`),V(`#5d3d27`),W(.2,.62,n/r+(K(e.x*9,e.z*9)-.5)*.25));let a=(n-r)/.935,o=H(V(`#301e12`),V(`#8f6544`),W(.12,.9,kf(i,a).groove));o.multiplyScalar(.82+K(e.x*7+e.z*7,e.y*3.4)*.42);let s=W(.52,.72,q(e.x*.9+e.z*.4,e.y*1.25+e.z*.8))*W(-2.9,-.4,e.y);return H(o,H(V(`#4a6a20`),V(`#8aa236`),K(e.x*9,e.y*9)),s*.92)},{id:25,mat:`rock`,out:e=>e.y>-.14?G(e.x*.08,1,e.z*.08):G(e.x,.3,e.z)});let i=e=>({id:25,sides:16,n:34,ribs:.34,...e});[.28,1.38,2.05,2.78,3.62,4.45,5.25,5.95].forEach((t,r)=>{let a=(e,n,r=0)=>G(Math.cos(t+r)*(Sf(t)+e),n,Math.sin(t+r)*(Sf(t)+e)),o=(n()-.5)*.2;ad(e,[a(-.62,-.95),a(.2,-2.35),a(.82,-3.38,o*.5),a(1.38,-3.93,o),a(1.68,-4.48-n()*.35,o*1.4)],.66+n()*.14,.055,r%2?`#80573a`:`#8f6443`,i({flatten:.9}));let s=o>0?-1:1;ad(e,[a(.4,-2.85),a(.64,-3.52,s*.17),a(.82,-4.1,s*.25),a(.72,-4.75-n()*.3,s*.28)],.22,.025,`#7a5236`,i({sides:9,n:20,ribs:.22}))});for(let t=0;t<17;t++){let t=n()*Q,r=n()*3.6,a=Math.cos(t)*r,o=Math.sin(t)*r,s=.8+n()*1.5*(1-r/5);ad(e,[G(a,-3.75,o),G(a+(n()-.5)*.7,-3.9-s*.55,o+(n()-.5)*.7),G(a+(n()-.5)*1.1,-3.9-s,o+(n()-.5)*1.1)],.13+n()*.19,.012,`#704b33`,i({sides:9,n:18,ribs:.24}))}e.add(new bi(5.35,40).rotateX(Math.PI/2).translate(0,-3.78,0),`#2c1c12`,{id:25});let a=(t,n,r)=>{let i=kf(t,-n/Cf).r-.1;e.at(Math.cos(t)*i,n,Math.sin(t)*i,{ry:-t},()=>{let t=e=>new Ka(r*e,30,9,Math.PI/2,Math.PI,0,Math.PI/2);e.add(t(1).scale(1,.34,1.18),`#b8622a`,{id:67,vary:.2}),e.add(t(.72).scale(1,.55,1.18).translate(0,.012,0),`#e0943f`,{id:68,vary:.2}),e.add(t(.4).scale(1,.82,1.18).translate(0,.022,0),`#a4511f`,{id:67}),e.add(new qa(r,.03,6,30,Math.PI).rotateX(Math.PI/2).rotateY(Math.PI/2).scale(1,1,1.18),`#f8e3b4`,{id:69}),e.add(new bi(r*.99,30,-Math.PI/2,Math.PI).rotateX(Math.PI/2).scale(1,1,1.18).translate(0,-.012,0),`#f1e0ba`,{id:69})})};for(let[e,t,n]of[[.86,-.82,.62],[1.06,-1.4,.8],[.8,-2.02,.5],[1.22,-2.12,.42],[2.46,-1.15,.46],[2.62,-1.65,.34]])a(e,t,n);nd(e,e=>Sf(e)+.05,Of,(e,t,n,r)=>{let i=H(V(`#54742a`),V(`#86a23a`),q(e*1.5,t*1.5)*1.6-.35);return i=H(i,V(`#33501f`),W(.5,.72,q(e*.9+9,t*.9))),H(i,V(`#a3b64a`),1-W(.02,.5,Ef(e,t)))},{rings:84,spokes:240,skip:(e,t,n)=>Ef((e[0]+t[0]+n[0])/3,(e[1]+t[1]+n[1])/3)<0}),ld(e,e=>Sf(e)+.2,(e,t)=>.1,n,(e,t)=>Ef(e*.96,t*.96)>.2,330);let o=(e,t)=>Ef(e,t)>.28,s=[];for(let[t,r]of cd(n,Sf,62,.56,o,.22)){let i=.95+n()*.7+W(.3,2.6,Ef(t,r))*.65,a=n()<.1,o=Of(t,r)-(a?.05:.07),c=()=>a?Xu(e,t,o,r,i*.4,n,[`#d29a2c`,`#c9742a`,`#8fa436`]):Yu(e,t,o,r,i,n,{tone:n()});if(jf(t,r)){let a=Vu(Math.hypot(t-1,r+3)/1.5,0,.9);e.morph(4,`vanish`,{at:[t,o,r],phase:a},c),e.morph(4,`grow`,{at:[t,o,r],phase:a},()=>Pf(e,t,o,r,i,n)),s.push([t,o,r,i])}else if(Af(t,r)){let n=Mf(t,r);e.morph(2,`fall`,{at:[t,o,r],phase:n},c),e.morph(2,`grow`,{at:[t,o,r],phase:n+.14},()=>Nf(e,t,o,r,.07+i*.045))}else c()}for(let[t,r]of cd(n,Sf,40,.36,(e,t)=>Ef(e,t)>.04,.15)){let i=Of(t,r)-.03,a=.08+n()*.1;Af(t,r)?e.morph(2,`vanish`,{at:[t,i,r],phase:Mf(t,r)},()=>Zu(e,t,i,r,a,n)):Zu(e,t,i,r,a,n)}for(let[t,r]of cd(n,Sf,220,.17,(e,t)=>Ef(e,t)>.06,.1))Qu(e,t,Of(t,r),r,n);e.paint(4,`#2a201a`,(e,t,n,r)=>r===1&&t>.02&&jf(e,n)&&Ef(e,n)>0?Vu(Math.hypot(e-1,n+3)/1.5,0,.9):-1),e.paint(2,`#93663c`,(e,t,n,r)=>r===1&&t>.02&&Ef(e,n)>-.02&&Af(e,n)&&!jf(e,n)&&K(e*2.6,n*2.6)<.82?Mf(e,n):-1);for(let[t,r]of cd(n,Sf,9,.5,(e,t)=>Ef(e,t)>.03&&Ef(e,t)<.4&&t>-1.5,.35)){let i=.08+n()*.07,a=Of(t,r);e.morph(2,`vanish`,{at:[t,a,r],phase:.1},()=>{e.add(Y(i*.35,i*.45,i*1.4,t,a+i*.7,r,10),`#f2ead6`,{id:69}),e.add(new Ka(i,18,8,0,Q,0,Math.PI/2).scale(1,.75,1).translate(t,a+i*1.3,r),`#c8321f`,{id:67});for(let o=0;o<6;o++){let o=n()*Q,s=.25+n()*.95;e.add($(i*.13,t+Math.cos(o)*Math.sin(s)*i,a+i*1.3+Math.cos(s)*i*.76,r+Math.sin(o)*Math.sin(s)*i,1,.6,1,1),`#fbf6ea`,{id:69})}})}e.at(3.1,.02,-.95,{ry:-.34},()=>{[5,4,3,2].forEach((t,r)=>{for(let i=0;i<t;i++)yd(e,(n()-.5)*.14,.15+r*.245,(i-(t-1)/2)*.285,.14,1.75)});for(let t of[-1,1])for(let n of[-.6,.6])e.add(J(.07,.7,.07,n,.35,t*.76),`#7a5532`,{id:52})}),t.mover(e=>e.at(0,0,0,{s:1.2},()=>vd(e)),(e,t,n)=>{let r=(.24+Math.sin(t*.55)*.32)*n[1]*(1-n[4]);e.rotation.y=-.74,e.position.set(2.05+Math.cos(.74)*r,.03,1.65+Math.sin(.74)*r)}),e.at(3.1,.02,-.95,{ry:-.34},()=>{[[-.14,1.12],[.15,1.12],[0,1.36]].forEach(([t,n],r)=>e.morph(1,`grow`,{at:[0,n,t],phase:r*.4},()=>yd(e,0,n,t,.14,1.75)))});for(let[t,n,r,i]of[[1.05,3.05,.35,0],[1.2,3.38,.28,1],[.95,2.72,.46,2]])e.morph(1,`grow`,{at:[t,.12,n],phase:.3+i*.25},()=>e.at(t,.13,n,{ry:r},()=>yd(e,0,0,0,.125,1.4)));for(let[t,n,r]of[[3.75,1.25,.42],[3.95,1.55,.58],[.55,3.45,-.16]])e.at(t,.12,n,{ry:r},()=>yd(e,0,0,0,.12,1.35));e.morph(3,`vanish`,{at:[-.55,0,3.3]},()=>e.at(-.55,-.02,3.3,{ry:-.16,s:1.04},()=>Bd(e,3)));for(let t=0;t<70;t++){let t=n()*Q,r=.15+n()*n()*1.25,i=-.15+Math.cos(t)*r,a=3.4+Math.sin(t)*r*.7;Df(i,a)<.15||e.add(J(.07+n()*.1,.022,.04+n()*.05).rotateY(n()*3).translate(i,.025,a),n()>.4?`#f0cf92`:`#c79558`,{id:16})}for(let[t,n,r]of[[-.95,-.12,.15],[4.2,.35,.13],[-.35,1.35,.12],[1.95,-2.15,.15],[3.7,2.65,.1]])Nf(e,t,0,n,r);for(let t=0;t<3;t++)for(let r=0;r<3;r++){let i=-3.85+t*.68+r*.2,a=.75+r*.64-t*.12;Ef(i,a)>-.05||Df(i,a)<.35||(e.add(new Ka(.27,16,8,0,Q,0,Math.PI/2).scale(1,.42,1).translate(i,.005,a),`#6a4527`,{id:15}),Yu(e,i,.07,a,.58+n()*.2,n,{young:!0}))}e.at(3.35,.01,-2.85,{ry:-.42,s:.84},()=>bd(e,{w:1.3,h:.66,d:.96,wall:`#b07c4c`,roof:`#8a3c2a`})),e.morph(4,`vanish`,{at:[-1.55,0,.28]},()=>e.at(-1.55,Of(-1.55,.28)-.03,.28,{ry:-.35,s:1.3},()=>kd(e))),e.morph(4,`vanish`,{at:[.55,0,-1.55],phase:.2},()=>e.at(.55,0,-1.55,{ry:2.7,s:1.12},()=>kd(e,{antlers:!1,graze:!0})));for(let[t,r,i,a]of[[1.52,.64,.4,.1],[2.02,.44,.28,.4],[.52,.5,.26,.6],[3.04,.48,.24,.72]]){let o=[Math.cos(t)*(Sf(t)+.05),.05,Math.sin(t)*(Sf(t)+.05)];e.morph(4,`grow`,{at:o,phase:a},()=>id(e,12,44,(e,n)=>{let a=n*r,o=t+Math.sin(n*12+t*5)*.045+(e-.5)*(i/5)*(1.25-n*.95+(K(n*9,t*3+e*2)-.5)*.7),s=n<.03?Sf(o)+.04:kf(o,a).r+.035+Math.sin(e*Math.PI)*.025;return G(Math.cos(o)*s,n<.03?.09:-a*Cf,Math.sin(o)*s)},e=>H(V(`#4a2b14`),V(`#9a6a38`),W(.3,.7,q(e.x*7,e.y*4))),{id:15,mat:`rock`,out:e=>G(e.x,.25,e.z)})),e.morph(4,`grow`,{at:o,phase:a},()=>{for(let r=0;r<26;r++){let a=t+(n()-.5)*i/3.4,o=Sf(a)-n()*n()*1.1;e.add(Z(.05+n()*.09,r*3+t*7,0,1.3,.35,1.3).translate(Math.cos(a)*o,.04,Math.sin(a)*o),n()>.5?`#8a5c32`:`#a97c4a`,{id:15,vary:.3})}})}for(let t=-9;t<=9;t++)for(let r=-9;r<=9;r++){let i=t*.56+r*.2+(n()-.5)*.08,a=r*.52-t*.2+(n()-.5)*.08;if(Ef(i,a)<.18||!Af(i,a)||jf(i,a)||Df(i,a)<.35)continue;let o=Of(i,a),s=Vu(.45+r*.07+t*.012,0,.95);e.morph(3,`grow`,{at:[i,o,a],phase:s},()=>{e.add(new Ka(.2,12,6,0,Q,0,Math.PI/2).scale(1,.34,1).translate(i,o-.01,a),`#5c3a20`,{id:15}),Yu(e,i,o+.03,a,.5+n()*.2,n,{young:!0});for(let t=0;t<3;t++)Qu(e,i+(n()-.5)*.42,o,a+(n()-.5)*.42,n,`#9dbb3c`)})}s.forEach(([e,n,r,i],a)=>{t.mover(e=>{for(let[t,n,r,i]of[[0,0,1,`#ff7a1a`],[.12,.08,.7,`#ffb21f`],[-.1,.05,.55,`#e8431c`]])e.add(new Si(.13*r,.55*r,7,3).translate(t,.26*r,n),i,{id:11,mat:`emit`,vary:.3})},(t,o,s)=>{let c=s[4]*(.8+Math.sin(o*11+a*2.1)*.16+Math.sin(o*17+a)*.1);t.visible=s[4]>.02,t.position.set(e,n+.02+a%3*i*.16,r+.06),t.scale.set(c,c*(1.1+Math.sin(o*7+a*5)*.2),c)})});for(let e=0;e<7;e++)t.mover(t=>{for(let[n,r,i,a]of[[0,0,0,.3],[.24,.12,.05,.2],[-.2,.14,-.06,.18]])t.add($(a,n,r,i,1,.85,1,2),e%2?`#5f5752`:`#87807a`,{id:36,mat:`dust`})},(t,n,r)=>{let i=(n*.17+e/7)%1;t.visible=r[4]>.02,t.position.set(1+(e%3-1)*.55+i*i*1.5,1.7+i*3.1,-3),t.scale.setScalar(r[4]*(.35+Math.sin(Math.min(1,i*1.1)*Math.PI)*1.25))});for(let e=0;e<3;e++)t.mover(t=>{for(let n=0;n<9;n++){let r=n*2.4+e,i=.4+n*7%10/4;t.add(new Ua(.1,0).scale(1.5,.28,.8).rotateY(r*2).rotateZ(.5).translate(-1.4+Math.cos(r)*i,n*13%9/10,-1.6+Math.sin(r)*i*.8),n%3?`#8fd04a`:`#c8ec6a`,{id:2,mat:`lit`})}},(t,n,r)=>{let i=(n*.16+e/3)%1,a=r[1]*(1-r[4])*(1-r[2]);t.visible=a>.02,t.position.set(Math.sin(n*.8+e*2)*.18,2.1+i*2.6,0),t.scale.setScalar(a*Math.sin(i*Math.PI))});for(let[e,n,r,i]of[[2.6,3.9,.34,0],[3.2,4.5,.27,2.2],[2.1,4.25,.4,4.1]])t.mover(t=>{t.at(e,0,0,{ry:Math.PI/2,s:.95},()=>{for(let e of[-1,1])t.add(new Si(.07,.42,4).rotateX(e*Math.PI/2).scale(1,.22,1).rotateX(-e*.34).translate(0,.07,e*.2),`#2c2a30`,{id:32});t.add($(.06,0,0,0,.8,.7,1.9,1).rotateY(Math.PI/2),`#34313a`,{id:32})})},(e,t,a)=>{e.position.set(-1.6-a[4]*2.4,n+Math.sin(t*1.3+i)*.16+a[4]*1.4,-1.3),e.rotation.y=t*r+i,e.scale.setScalar(Math.max(.001,1-a[4]))});return xf(e,t,{ground:Of,R:Sf}),{foot:[6.35,6,0]}}var If=`
float rHash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float rNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(rHash(i), rHash(i + vec2(1, 0)), f.x), mix(rHash(i + vec2(0, 1)), rHash(i + vec2(1, 1)), f.x), f.y);
}
const vec2 RING_C = vec2(${wf[0].toFixed(3)}, ${wf[1].toFixed(3)});
float ringDist(vec2 xz) {
  vec2 p = xz - RING_C;
  float a = atan(p.y, p.x), len = length(p);
  return length(p * vec2(1.0, 1.07)) + (rNoise(vec2(cos(a), sin(a)) * 2.4 + 5.0) - 0.5) * 0.68 * smoothstep(0.1, 2.2, len) + (rNoise(xz * 1.35) - 0.5) * 0.14;
}
float ringPhase(float d) { return d * 3.0 + rNoise(vec2(d * 1.9, 0.7)) * 1.25; }`,Lf=e=>{let t=parseInt(e.slice(1),16),n=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return`vec3(${[16,8,0].map(e=>n((t>>e&255)/255).toFixed(4)).join(`, `)})`},Rf=`
${If}
vec3 sawnWood(vec2 xz) {
  vec2 p = xz - RING_C;
  float len = length(p), a = atan(p.y, p.x);
  float d = ringDist(xz), t = ringPhase(d), f = fract(t);
  float late = smoothstep(0.45, 0.9, f) * (1.0 - smoothstep(0.92, 1.0, f));
  vec3 c = mix(${Lf(`#eac78c`)}, ${Lf(`#a96e32`)}, late * (0.55 + 0.45 * rNoise(vec2(floor(t), 3.0))));
  c = mix(c, c * ${Lf(`#d9a57a`)}, smoothstep(1.9, 0.3, d) * 0.85);
  c = mix(c, ${Lf(`#f1d6a4`)}, smoothstep(4.0, 4.9, length(xz)) * 0.45 * (1.0 - late));
  float crack = 0.0;
  for (int k = 0; k < 5; k++) {
    float at = float(k) * 1.31 + 0.55 + rHash(vec2(float(k), 2.0)) * 0.5;
    float off = abs(atan(sin(a - at), cos(a - at))) * len + (rNoise(vec2(len * 3.4, at * 7.0)) - 0.5) * 0.09;
    float reach = 1.1 + rHash(vec2(float(k), 9.0)) * 2.4;
    crack = max(crack, (1.0 - smoothstep(0.006, 0.012 + 0.03 * (1.0 - len / reach), off)) * step(len, reach) * smoothstep(0.02, 0.2, len));
  }
  c *= 0.9 + rNoise(vec2((xz.x * 0.82 + xz.y * 0.57) * 23.0, (xz.y * 0.82 - xz.x * 0.57) * 1.7)) * 0.2;
  return mix(c, ${Lf(`#5a3820`)}, crack * 0.9);
}`,zf=10,Bf=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,Vf=(e,t)=>new ro({vertexShader:Bf,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}),Hf=`
vec3 octDecode(vec2 e) {
  vec3 n = vec3(e.xy, 1.0 - abs(e.x) - abs(e.y));
  if (n.z < 0.0) n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
  return normalize(n);
}`,Uf=(e,t,n)=>new ro({side:e,uniforms:n?{uSlot:t,uCh:n}:{uSlot:t},vertexShader:`
    attribute float aId;
    uniform float uSlot;
    ${n?Lu:``}
    varying vec3 vN; varying float vId;
    void main() {
      vec3 p = position, n = normal;
      ${n?`morphIt(p, n);`:``}
      vN = normalize(normalMatrix * n);
      vId = uSlot * 100.0 + aId;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,fragmentShader:`
    varying vec3 vN; varying float vId;
    void main() {
      vec3 n = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0);
      n /= abs(n.x) + abs(n.y) + abs(n.z);
      vec2 e = n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
      gl_FragColor = vec4(e, floor(vId + 0.5), 1.0);
    }`}),Wf=`
uniform sampler2D tG, tDepth; uniform mat4 uProj, uProjInv; uniform vec2 uRes; uniform float uRadius;
varying vec2 vUv;
${Hf}
vec3 viewPos(vec2 uv) {
  vec4 p = uProjInv * vec4(uv * 2.0 - 1.0, texture2D(tDepth, uv).x * 2.0 - 1.0, 1.0);
  return p.xyz / p.w;
}
void main() {
  if (texture2D(tDepth, vUv).x >= 0.99999) { gl_FragColor = vec4(1.0); return; }
  vec3 P = viewPos(vUv);
  vec3 n = octDecode(texture2D(tG, vUv).xy);
  float rpx = clamp(uRadius * uProj[1][1] * 0.5 * uRes.y / -P.z, 3.0, 90.0);
  float rot = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853;
  float occ = 0.0;
  for (int i = 0; i < 18; i++) {
    float fi = float(i) + 0.5, a = fi * 2.3999632 + rot;
    vec3 v = viewPos(vUv + vec2(cos(a), sin(a)) * sqrt(fi / 18.0) * rpx / uRes) - P;
    float vv = dot(v, v);
    occ += max(0.0, dot(v, n) - 0.02) / (vv + 0.02) * max(0.0, 1.0 - vv / (uRadius * uRadius * 1.8));
  }
  gl_FragColor = vec4(vec3(clamp(1.0 - occ * uRadius * 0.95 / 18.0, 0.0, 1.0)), 1.0);
}`,Gf=`
uniform sampler2D tAO, tDepth; uniform vec2 uTexel; uniform float uNear, uFar; varying vec2 vUv;
float linZ(float d) { float z = d * 2.0 - 1.0; return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear)); }
void main() {
  float zc = linZ(texture2D(tDepth, vUv).x), sum = 0.0, w = 0.0;
  for (int x = -2; x <= 2; x++) for (int y = -2; y <= 2; y++) {
    vec2 uv = vUv + vec2(float(x), float(y)) * uTexel;
    float k = exp(-abs(linZ(texture2D(tDepth, uv).x) - zc) * 3.0);
    sum += texture2D(tAO, uv).r * k; w += k;
  }
  gl_FragColor = vec4(vec3(sum / w), 1.0);
}`,Kf=`
uniform sampler2D tG, tDepth, tReal, tAO;
uniform vec2 uRes;
uniform float uLine, uCss, uNear, uFar, uTime, uExposure;
uniform mat4 uProjInv, uViewInv;
uniform vec3 uCam;
uniform vec4 uSpot[${zf}];   // x, z, поворот, —
uniform vec4 uBox[${zf}];    // низ и верх объекта по высоте, —, —
uniform vec4 uFoot[${zf}];   // полуоси следа, сдвиг центра вдоль объекта, —
uniform vec4 uState[${zf}];  // оживление 0…1, —, место на экране по x, присутствие 0…1
uniform float uTable, uGrid;
uniform vec4 uFocus;  // прожектор крупного плана: центр и сила 0…1
uniform vec3 uFocusR; // его полуоси
varying vec2 vUv;
${Hf}
${If}
float linZ(float d) { float z = d * 2.0 - 1.0; return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear)); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float gridLine(float c, float w) {
  float fw = max(fwidth(c), 1e-5), d = abs(fract(c - 0.5) - 0.5);
  return 1.0 - smoothstep(w * fw * 0.5, w * fw * 0.5 + fw, d);
}
vec3 worldPos(vec2 uv, float d) {
  vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  v /= v.w;
  return (uViewInv * v).xyz;
}
vec2 local(vec2 xz, vec4 s) {
  vec2 p = xz - s.xy;
  float c = cos(s.z), n = sin(s.z);
  return vec2(c * p.x - n * p.y, n * p.x + c * p.y);
}
// расстояние до овального следа объекта
float sdFoot(vec2 xz, int i, float grow) {
  vec2 q = local(xz, uSpot[i]) - vec2(uFoot[i].z, 0.0) + 1e-3, r = uFoot[i].xy + grow;
  float a = length(q / r), b = length(q / (r * r));
  return a * (a - 1.0) / max(b, 1e-6);
}
float frontY(int i, vec2 xz) {
  return mix(uBox[i].x - 0.4, uBox[i].y + 0.35, uState[i].x) + (noise(xz * 1.6 + uTime * 0.6) - 0.5) * 0.3;
}

// условные знаки пластов на боковой грани
float strataInk(float l, vec2 q) {
  if (l < 20.5) { vec2 c = fract(q * vec2(4.2, 4.6)) - 0.5; return (1.0 - smoothstep(0.06, 0.13, abs(c.x))) * step(abs(c.y), 0.3) * 0.62; }
  if (l < 21.5) { vec2 c = vec2(fract(q.x * 1.8 + step(0.5, fract(q.y * 2.0)) * 0.5), fract(q.y * 4.0)) - 0.5; return gridLine(q.y * 4.0, 1.0) * step(abs(c.x), 0.3) * 0.55; }
  if (l < 22.5) { vec2 c = fract(q * 4.0 + vec2(step(0.5, fract(q.y * 2.0)) * 0.5, 0.0)) - 0.5; return smoothstep(0.17, 0.08, length(c)) * 0.7; }
  if (l < 23.5) { float row = floor(q.y * 3.2); return max(gridLine(q.y * 3.2, 1.0), gridLine(q.x * 1.6 + mod(row, 2.0) * 0.5, 1.0)) * 0.46; }
  vec2 c = abs(fract(q * 2.6) - 0.5); return max((1.0 - smoothstep(0.03, 0.08, c.x)) * step(c.y, 0.22), (1.0 - smoothstep(0.03, 0.08, c.y)) * step(c.x, 0.22)) * 0.66;
}

float edgeAt(vec2 uv, float wc, vec3 nc, float idc) {
  vec2 dirs[4] = vec2[4](vec2(1.0, 0.0), vec2(0.0, 1.0), vec2(0.7071, 0.7071), vec2(0.7071, -0.7071));
  float e = 0.0;
  for (int k = 0; k < 4; k++) {
    vec2 off = dirs[k] * uLine / uRes;
    float wa = 1.0 / linZ(texture2D(tDepth, uv + off).x), wb = 1.0 / linZ(texture2D(tDepth, uv - off).x);
    vec4 ga = texture2D(tG, uv + off), gb = texture2D(tG, uv - off);
    e = max(e, smoothstep(0.0012, 0.003, abs(wa + wb - 2.0 * wc) / wc));
    e = max(e, smoothstep(0.2, 0.5, max(1.0 - dot(octDecode(ga.xy), nc), 1.0 - dot(octDecode(gb.xy), nc))) * 0.75);
    e = max(e, max(step(0.5, idc - ga.b), step(0.5, idc - gb.b)));
  }
  return clamp(e, 0.0, 1.0);
}

const mat3 ACES_IN = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777);
const mat3 ACES_OUT = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602);
vec3 aces(vec3 c) {
  vec3 v = ACES_IN * (c / 0.6);
  v = (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.4329510) + 0.238081);
  return clamp(ACES_OUT * v, 0.0, 1.0);
}
vec3 toSRGB(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }

void main() {
  float d = texture2D(tDepth, vUv).x;
  vec4 g = texture2D(tG, vUv);
  float id = floor(g.b + 0.5);
  vec3 P = worldPos(vUv, min(d, 0.99999));
  vec3 rd = normalize(worldPos(vUv, 0.5) - uCam);
  vec2 css = gl_FragCoord.xy / uCss;

  // какому объекту принадлежит точка
  int k = 0;
  if (id > 0.5) k = int(floor(id / 100.0));
  else {
    float best = 1e3;
    for (int i = 0; i < ${zf}; i++) {
      float far = abs(vUv.x - uState[i].z) + (uState[i].w > 0.001 ? 0.0 : 10.0);
      if (far < best) { best = far; k = i; }
    }
  }
  float l = id - float(k) * 100.0;
  float alive = uState[k].x;

  // ── бумага: сетка стола и тени ──
  float fiber = noise(css * 0.85) * 0.55 + noise(css * 0.21) * 0.45;
  vec3 paper = vec3(0.953, 0.936, 0.898) - (fiber - 0.5) * 0.026;
  vec3 table = paper;
  if (rd.y < -0.01) {
    vec3 H = uCam + rd * ((uTable - uCam.y) / rd.y);
    float near = 1e3, shade = 0.0, glow = 0.0, rings = 0.0;
    vec3 ringTone = vec3(0.30, 0.47, 0.60);
    for (int i = 0; i < ${zf}; i++) {
      float seen = uState[i].w;
      if (seen <= 0.001) continue;
      float sd = sdFoot(H.xz, i, -0.9);
      float shadow = sdFoot(H.xz - vec2(1.3, -0.9), i, -1.5);
      float a = uState[i].x;
      near = min(near, sd + (1.0 - seen) * 6.0);
      shade = max(shade, (1.0 - smoothstep(-2.6, 1.5, shadow)) * mix(0.08, 0.25, a) * seen);
      // пунктирный след под объектом
      vec2 q = local(H.xz, uSpot[i]) - vec2(uFoot[i].z, 0.0);
      float line = 1.0 - smoothstep(0.022, 0.022 + fwidth(sd) * 1.6, abs(sd - 0.5));
      float dash = step(0.44, fract(atan(q.y / uFoot[i].y, q.x / uFoot[i].x) * 8.9));
      float on = line * dash * 0.55 * seen * (1.0 - 0.8 * smoothstep(0.7, 1.0, a));
      if (on > rings) { rings = on; ringTone = mix(vec3(0.30, 0.47, 0.60), vec3(0.07, 0.62, 0.36), a); }
      if (a > 0.001 && a < 0.999) glow = max(glow, exp(-abs(sd - 0.5) / 0.35) * seen);
    }
    float fade = max(1.0 - smoothstep(0.4, 4.4, near), uGrid * (1.0 - smoothstep(4.0, 30.0, length(H.xz * vec2(0.62, 1.0)))));
    float g1 = max(gridLine(H.x, 0.7), gridLine(H.z, 0.7));
    table = mix(table, vec3(0.30, 0.47, 0.60), g1 * 0.13 * fade);
    table = mix(table, ringTone, rings);
    table *= mix(vec3(1.0), vec3(0.42, 0.40, 0.38), shade);
    table = mix(table, vec3(0.42, 1.0, 0.68), glow * 0.55);
  }
  vec3 col = table;

  vec4 rs = texture2D(tReal, vUv);
  vec3 real = table;
  if (rs.a > 0.002) {
    vec3 hdr = rs.rgb / rs.a;
    hdr *= mix(1.0, texture2D(tAO, vUv).r, 0.8);
    vec3 c = toSRGB(aces(hdr * uExposure));
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(lum), c, 1.12);
    c = mix(c, c * c * (3.0 - 2.0 * c), 0.2);
    real = mix(table, c, min(rs.a, 1.0));
  }

  float m = alive >= 0.999 ? 1.0 : 0.0;
  float front = 0.0;
  if (alive > 0.001 && alive < 0.999) {
    if (id > 0.5) {
      float fy = frontY(k, P.xz);
      m = smoothstep(fy + 0.025, fy - 0.025, P.y);
      front = exp(-abs(P.y - fy) / 0.085);
    } else m = smoothstep(0.3, 0.7, alive);
  }

  if (id > 0.5) {
    float ao = texture2D(tAO, vUv).r;
    vec3 nW = normalize((uViewInv * vec4(octDecode(g.xy), 0.0)).xyz);
    float ndl = max(dot(nW, normalize(vec3(-0.42, 0.78, 0.46))), 0.0);
    vec3 draw = paper + 0.018;
    draw -= (1.0 - ndl) * vec3(0.1, 0.098, 0.084);
    draw -= (1.0 - ao) * vec3(0.2, 0.2, 0.19);
    vec3 ink = vec3(0.115, 0.135, 0.165);
    float hatch = smoothstep(0.34, 0.06, ndl) * smoothstep(0.62, 0.92, abs(fract((css.x + css.y) / 4.4) - 0.5) * 2.0);
    draw = mix(draw, ink, hatch * 0.17);
    if (l < 1.5) {
      float steep = 1.0 - abs(nW.y);
      float minor = gridLine(P.y / 0.26, 0.8) * smoothstep(0.01, 0.06, steep) * (1.0 - smoothstep(0.2, 0.5, fwidth(P.y / 0.26)));
      draw = mix(draw, vec3(0.50, 0.33, 0.19), minor * 0.5);
    }
    if (l > 2.5 && l < 3.5) {
      draw = mix(draw, vec3(0.78, 0.87, 0.9), 0.85);
      draw = mix(draw, vec3(0.19, 0.44, 0.60), gridLine(P.z * 4.2 + sin(P.x * 3.4) * 0.22 + uTime * 0.25, 1.0) * 0.55);
    }
    if (l > 11.5 && l < 12.5) draw = mix(draw, vec3(0.19, 0.44, 0.60), gridLine((P.x + sin(P.y * 7.0) * 0.03) * 9.0, 0.9) * 0.4);
    vec2 own = local(P.xz, uSpot[k]);
    if (l > 24.5 && l < 25.5) {
      float ang = atan(own.y, own.x);
      draw = mix(draw * vec3(0.95, 0.9, 0.83), vec3(0.42, 0.28, 0.17), gridLine(ang * 17.0 + noise(vec2(P.y * 2.6, ang * 9.0)) * 1.3, 0.9) * 0.4);
    }
    if (l > 25.5 && l < 26.5) {
      float t = ringPhase(ringDist(own)) * 0.5;
      draw = mix(draw * vec3(1.0, 0.95, 0.86), vec3(0.50, 0.31, 0.15), gridLine(t, 0.9) * 0.62 * (1.0 - smoothstep(0.25, 0.55, fwidth(t))));
    }
    if (l > 26.5 && l < 27.5) draw = mix(draw, vec3(0.93, 0.83, 0.76), 0.4);
    if (l > 27.5 && l < 28.5) draw = mix(draw, vec3(0.78, 0.76, 0.93), 0.6);
    if (l > 28.5 && l < 29.5) {
      float t = P.y * 1.9 + sin(P.x * 1.7 + uTime * 0.5) * 0.3 + sin(P.z * 2.3) * 0.2;
      draw = mix(paper, vec3(0.76, 0.88, 0.92), 0.85) - (1.0 - ao) * 0.08;
      draw = mix(draw, vec3(0.19, 0.44, 0.60), gridLine(t, 0.9) * 0.3);
    }
    if (l > 19.5 && l < 24.5) {
      vec2 p = own;
      vec3 tone = l < 20.5 ? vec3(0.82, 0.71, 0.58) : l < 21.5 ? vec3(0.96, 0.85, 0.66) : l < 22.5 ? vec3(0.95, 0.77, 0.66) : l < 23.5 ? vec3(0.92, 0.89, 0.80) : vec3(0.83, 0.79, 0.82);
      draw = paper * tone - (1.0 - ao) * 0.12;
      draw = mix(draw, ink, strataInk(l, vec2(p.x + p.y * 0.58, P.y)));
    }
    vec2 wob = (vec2(noise(css * 0.07), noise(css * 0.07 + 31.0)) - 0.5) * uCss * 0.8 / uRes;
    float edge = edgeAt(vUv + wob, 1.0 / linZ(d), octDecode(g.xy), id);
    if (l > 1.5 && l < 2.5) edge *= 0.6;
    if (l > 9.5 && l < 10.5) edge *= 0.3;
    if (l > 59.5 && l < 60.5) edge *= 0.45;
    if (l < 1.5) edge *= 0.55;
    draw = mix(draw, ink, edge * 0.9);
    if (uFocus.w > 0.001) {
      // пятно сжимается к месту, пока подлетает камера; на кромке — тонкая зелёная черта
      float far = length((P - uFocus.xyz) / (uFocusR * mix(4.0, 1.0, uFocus.w))) + (noise(P.xy * 2.3 + P.z) - 0.5) * 0.05;
      float on = smoothstep(0.0, 0.2, uFocus.w), px = clamp(fwidth(far), 0.0005, 0.012);
      m *= mix(1.0, 1.0 - smoothstep(0.995, 1.025, far), on);
      col = mix(draw, real, m);
      col = mix(col, vec3(0.06, 0.52, 0.32), (1.0 - smoothstep(px * 0.7, px * 1.9, abs(far - 1.028))) * on * 0.75);
    } else col = mix(draw, real, m);
  } else {
    col = mix(table, real, m);
  }

  vec3 mint = vec3(0.30, 1.0, 0.63);
  col = mix(col, vec3(0.80, 1.0, 0.88), front * 0.92);
  col += mint * front * 0.22;

  // кольцо сканера вокруг оживающего объекта
  for (int i = 0; i < ${zf}; i++) {
    float a = uState[i].x;
    if (a <= 0.001 || a >= 0.999 || uState[i].w <= 0.001) continue;
    float fy = mix(uBox[i].x - 0.4, uBox[i].y + 0.35, a);
    float t = (fy - uCam.y) / rd.y;
    if (t <= 0.0 || (id > 0.5 && t > distance(P, uCam))) continue;
    float sd = sdFoot((uCam + rd * t).xz, i, 0.36);
    float line = 1.0 - smoothstep(0.025, 0.025 + fwidth(sd) * 1.5, abs(sd));
    float ends = smoothstep(0.0, 0.06, a) * smoothstep(1.0, 0.9, a);
    col = mix(col, vec3(0.05, 0.72, 0.4), line * 0.85 * ends);
    col += mint * (exp(-abs(sd) / 0.16) * 0.3 + (1.0 - smoothstep(-0.1, 0.05, sd)) * 0.045) * ends;
  }

  vec2 q = vUv - 0.5;
  col *= 1.0 - smoothstep(0.45, 0.9, length(q)) * 0.09;
  col += (hash(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) * 0.012;
  gl_FragColor = vec4(col, 1.0);
}`;function qf(e,t,n){let i=new Mu,a=null,o=Vf(Wf,{tG:{value:null},tDepth:{value:null},uProj:{value:new rn},uProjInv:{value:new rn},uRes:{value:new L},uRadius:{value:.42}}),s=Vf(Gf,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new L},uNear:{value:1},uFar:{value:100}}),c=()=>({value:Array.from({length:zf},()=>new Qt)}),l=Vf(Kf,{tG:{value:null},tDepth:{value:null},tReal:{value:null},tAO:{value:null},uRes:{value:new L},uLine:{value:1.2},uCss:{value:1},uNear:{value:1},uFar:{value:100},uTime:{value:0},uExposure:{value:.9},uProjInv:{value:new rn},uViewInv:{value:new rn},uCam:{value:new R},uSpot:c(),uBox:c(),uFoot:c(),uState:c(),uTable:{value:-9},uGrid:{value:0},uFocus:{value:new Qt},uFocusR:{value:new R(1,1,1)}});function u(e,t,n){if(a)for(let e of a.all)e.dispose();let i=(e,t,n={})=>new en(e,t,{depthBuffer:!1,...n}),o=i(e,t,{type:g,minFilter:r,magFilter:r,depthBuffer:!0});o.depthTexture=new gi(e,t,m);let s=i(e,t,{type:g,samples:4,depthBuffer:!0}),c=i(e>>1,t>>1),u=i(e>>1,t>>1);a={g:o,real:s,a:c,b:u,w:e,h:t,all:[o,s,c,u]},l.uniforms.uCss.value=n,l.uniforms.uLine.value=Math.max(.9,n*.62)}let d=(t,n)=>{i.material=t,e.setRenderTarget(n),i.render(e)},f=[];function p(r){let{g:i,real:c,a:u,b:p,w:m,h}=a;n.updateMatrixWorld(),e.setClearColor(0,0),e.shadowMap.needsUpdate=!0,e.setRenderTarget(c),e.render(t,n),f.length=0,t.traverseVisible(e=>{e.isMesh&&(f.push(e,e.material),e.userData.g?e.material=e.userData.g:e.visible=!1)}),e.setRenderTarget(i),e.render(t,n);for(let e=0;e<f.length;e+=2)f[e].visible=!0,f[e].material=f[e+1];o.uniforms.tG.value=i.texture,o.uniforms.tDepth.value=i.depthTexture,o.uniforms.uProj.value.copy(n.projectionMatrix),o.uniforms.uProjInv.value.copy(n.projectionMatrixInverse),o.uniforms.uRes.value.set(m,h),d(o,u),s.uniforms.tAO.value=u.texture,s.uniforms.tDepth.value=i.depthTexture,s.uniforms.uTexel.value.set(1/u.width,1/u.height),s.uniforms.uNear.value=n.near,s.uniforms.uFar.value=n.far,d(s,p);let g=l.uniforms;g.tG.value=i.texture,g.tDepth.value=i.depthTexture,g.tReal.value=c.texture,g.tAO.value=p.texture,g.uRes.value.set(m,h),g.uTime.value=r,g.uNear.value=n.near,g.uFar.value=n.far,g.uProjInv.value.copy(n.projectionMatrixInverse),g.uViewInv.value.copy(n.matrixWorld),g.uCam.value.copy(n.position),d(l,null)}let h=l.uniforms;return{setSize:u,render:p,spot:h.uSpot.value,box:h.uBox.value,foot:h.uFoot.value,state:h.uState.value,table:h.uTable,grid:h.uGrid,focus:h.uFocus,focusR:h.uFocusR}}function Jf(e,{glow:t=0,rings:n=!1,channels:r=null}={}){return n&&(e.defines={...e.defines,USE_UV:``}),e.onBeforeCompile=e=>{r&&Ru(e,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aAO;
varying float vAO;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAO = aAO;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying float vAO;${n?Rf:``}`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= vAO * vAO * 0.35 + vAO * 0.65;
        reflectedLight.indirectSpecular *= vAO * vAO;
        reflectedLight.directDiffuse *= mix(1.0, vAO, 0.3);`),n&&(e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= sawnWood(vUv);`)),t&&(e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * ${t.toFixed(3)} * (0.45 + 0.55 * vAO);`))},e.customProgramCacheKey=()=>`occluded-${t}-${n}-${!!r}`,e}var Yf=(e,t)=>{let n=new qr(e);return t&&(n.onBeforeCompile=e=>Ru(e,t),n.customProgramCacheKey=()=>`basic-morph-${!!e.side}`),n},Xf=(e,t)=>{let n=Cu();if(e&&Object.assign(n,{roughness:.28,metalness:.08,envMapIntensity:1.1}).color.set(e),t){let e=n.onBeforeCompile;n.onBeforeCompile=n=>{Ru(n,t),e(n)},n.customProgramCacheKey=()=>`water-morph`}return n},Zf=e=>{let t=wu(1.3,.96);return e&&(t.uniforms.uCh=e,t.vertexShader=t.vertexShader.replace(`varying vec2 vUv;`,`varying vec2 vUv;\n${Lu}`).replace(`vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);`,`vec3 tp = position, tn = vec3(0.0, 1.0, 0.0);
        morphIt(tp, tn);
        vec4 mvPosition = modelViewMatrix * vec4(tp, 1.0);`)),t},Qf=`
attribute vec3 color;
varying vec3 vW, vN, vC;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vC = color;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,$f=`
float wHash(vec3 p) { return fract(sin(dot(p, vec3(41.3, 289.1, 117.7))) * 43758.5453); }
float wNoise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(wHash(i), wHash(i + vec3(1,0,0)), f.x), mix(wHash(i + vec3(0,1,0)), wHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(wHash(i + vec3(0,0,1)), wHash(i + vec3(1,0,1)), f.x), mix(wHash(i + vec3(0,1,1)), wHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}`,ep=`const vec3 SUN = normalize(vec3(-0.52, 0.72, 0.46));`,tp=()=>new ro({side:1,uniforms:{uClock:xu},vertexShader:Qf,fragmentShader:`
    uniform float uClock;
    varying vec3 vW, vN, vC;
    ${ep}
    ${$f}
    void main() {
      vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
      float facing = abs(dot(n, v));
      float lit = max(dot(-n, SUN), 0.0);
      float t = uClock * 0.32;
      float a = wNoise(vW * 1.25 + vec3(t, 0.0, t * 0.6)), b = wNoise(vW * 1.7 - vec3(t * 0.8, t * 0.4, 0.0));
      float caustic = pow(clamp(1.0 - abs(a + b - 1.0) * 1.6, 0.0, 1.0), 6.0);
      float ray = smoothstep(0.55, 0.85, wNoise(vec3(vW.x * 1.5 + vW.y * 0.45, t * 0.8, vW.z * 0.6)));
      float high = smoothstep(-6.4, -1.0, vW.y);
      vec3 c = vC * (0.72 + 0.55 * lit) * (0.66 + 0.46 * facing);
      c += vec3(0.42, 0.95, 0.9) * caustic * (0.08 + 0.34 * high);
      c += vec3(0.35, 0.85, 0.85) * ray * high * high * 0.2;
      c *= mix(0.78, 1.0, smoothstep(-0.98, -1.7, vW.y));
      gl_FragColor = vec4(c, 1.0);
    }`}),np=()=>new ro({transparent:!0,depthWrite:!1,uniforms:{uClock:xu},vertexShader:Qf,fragmentShader:`
    uniform float uClock;
    varying vec3 vW, vN, vC;
    ${ep}
    ${$f}
    void main() {
      vec3 n = normalize(vN);
      float t = uClock * 0.4;
      n = normalize(n + (vec3(wNoise(vW * 1.4 + t), wNoise(vW * 1.4 + 7.0 - t), wNoise(vW * 1.4 + 13.0)) - 0.5) * 0.16);
      vec3 v = normalize(cameraPosition - vW), h = normalize(SUN + v), r = reflect(-v, n);
      float fres = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.5);
      float spec = pow(max(dot(n, h), 0.0), 150.0) * 4.0 + pow(max(dot(n, h), 0.0), 26.0) * 0.17;
      float pane = smoothstep(0.935, 0.975, dot(r, normalize(vec3(0.82, 0.2, 0.54)))) * 0.55;
      float sky = smoothstep(0.25, 0.95, r.y) * 0.2;
      float alpha = clamp(0.035 + fres * 0.66 + spec + pane + sky * 0.45, 0.0, 1.0);
      vec3 c = mix(vec3(0.2, 0.66, 0.74), vec3(0.78, 0.97, 1.0), fres);
      c = mix(c, vec3(1.35, 1.42, 1.45), clamp(spec + pane + sky * 0.5, 0.0, 1.0));
      gl_FragColor = vec4(c, alpha);
    }`});function rp(e,t){let n=(e,n)=>Jf(new ao({vertexColors:!0,...e}),{...n,channels:t});switch(e){case`matte`:return n({roughness:.93});case`leaf`:return n({roughness:.86,side:2});case`rock`:return n({roughness:.93,side:2});case`metal`:return n({roughness:.38,metalness:.35});case`glass`:return n({roughness:.08,metalness:.7,envMapIntensity:2.4});case`rings`:return n({roughness:.8},{rings:!0});case`lit`:return n({roughness:.7},{glow:.34});case`crystal`:return n({roughness:.16,metalness:.15,envMapIntensity:1.8},{glow:.62});case`cloud`:return n({roughness:1},{glow:.3});case`mist`:return n({roughness:1,emissive:`#6f8c94`,transparent:!0,opacity:.58,depthWrite:!1});case`dust`:return n({roughness:1,emissive:`#5a4632`,transparent:!0,opacity:.62,depthWrite:!1});case`bell`:return n({roughness:.05,metalness:.2,envMapIntensity:2.6,transparent:!0,opacity:.2,depthWrite:!1,side:2});case`cave`:return Yf({vertexColors:!0,side:2},t);case`emit`:return Yf({vertexColors:!0,color:new zn(1.8,1.8,1.8)},t);case`water`:return Xf(null,t);case`murk`:return Xf(`#5d4a26`,t);case`foam`:return Zf(t);case`dropIn`:return tp();case`drop`:return np();default:throw Error(`Нет материала «${e}»`)}}var ip=new Map;function ap(){let e={value:Array(12).fill(0)},t={value:0},n=new Map,r=new Map,i=null;return{channels:e,slot:t,material(t,r){let i=r?n:ip;return i.has(t)||i.set(t,rp(t,r?e:null)),i.get(t)},get depth(){return i||(i=new oo,i.onBeforeCompile=t=>Ru(t,e),i.customProgramCacheKey=()=>`depth-morph`),i},gbuffer(n,i){if([`mist`,`dust`,`drop`,`bell`].includes(n))return null;let a=n===`dropIn`,o=`${a}-${i}`;return r.has(o)||r.set(o,Uf(a?1:2,t,i?e:null)),r.get(o)}}}var op=[`water`,`murk`,`foam`,`mist`,`dust`,`drop`,`dropIn`,`bell`];function sp(e,t,{samples:n=96,size:i=1536,all:a=!1}={}){let o=t.children.filter(e=>!op.includes(e.name)),s=o.reduce((e,t)=>e+t.geometry.attributes.position.count,0);if(!s)return 0;let c=2048,l=Math.ceil(s/c),u=new Float32Array(c*l*4),d=new Float32Array(c*l*4),f=0;for(let e of o){let t=e.geometry.attributes.position,n=e.geometry.attributes.normal,r=e.name===`leaf`?2:1;for(let e=0;e<t.count;e++,f++)u.set([t.getX(e),t.getY(e),t.getZ(e),r],f*4),d.set([n.getX(e),n.getY(e),n.getZ(e),0],f*4)}let p=e=>{let t=new ci(e,c,l,w,h);return t.needsUpdate=!0,t},m=new Vn,g=new qr({colorWrite:!1,side:2}),_=[];for(let e of o){let t=e.geometry.attributes.aMorph;if(!t){m.add(new ai(e.geometry,g));continue}let n=e.geometry.attributes.position.array,r=new Float32Array(n.length),i=0;for(let e=0;e<t.count;e+=3)(a||!zu(t.getW(e)))&&(r.set(n.subarray(e*3,e*3+9),i),i+=9);if(!i)continue;let o=new Fr;o.setAttribute(`position`,new br(r.slice(0,i),3)),_.push(o),m.add(new ai(o,g))}let v=new nr;for(let e of o)e.geometry.computeBoundingBox(),v.union(e.geometry.boundingBox);let y=v.getBoundingSphere(new Dr),b=y.radius,x=new Uo(-b,b,b,-b,.1,b*4),S=new en(i,i);S.depthTexture=new gi(i,i,h);let C=new en(c,l,{type:h,depthBuffer:!1,minFilter:r,magFilter:r}),T=new ro({depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:201,blendDstAlpha:201,uniforms:{tPos:{value:p(u)},tNor:{value:p(d)},tDepth:{value:S.depthTexture},uVP:{value:new rn},uDir:{value:new R},uR:{value:b}},vertexShader:`void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      uniform sampler2D tPos, tNor, tDepth; uniform mat4 uVP; uniform vec3 uDir; uniform float uR;
      void main() {
        ivec2 px = ivec2(gl_FragCoord.xy);
        vec4 p = texelFetch(tPos, px, 0);
        if (p.w < 0.5) discard;
        vec3 n = texelFetch(tNor, px, 0).xyz;
        float w = p.w > 1.5 ? 0.35 + 0.65 * abs(dot(n, uDir)) : max(dot(n, uDir), 0.0);
        if (w <= 0.001) discard;
        vec4 c = uVP * vec4(p.xyz + n * 0.035 + uDir * 0.045, 1.0);
        vec3 s = c.xyz / c.w * 0.5 + 0.5;
        float seen = step(s.z - 0.0006, texture2D(tDepth, s.xy).r);
        gl_FragColor = vec4(seen * w, w, 0.0, 1.0);
      }`}),E=new Mu(T),D={clear:e.autoClear,color:e.getClearColor(new zn),alpha:e.getClearAlpha()};e.setClearColor(0,0),e.setRenderTarget(C),e.clear();let O=new R;for(let t=0;t<n;t++){let r=1-(t+.5)/n*.97,i=Math.sqrt(1-r*r),a=t*2.3999632;O.set(Math.cos(a)*i,r,Math.sin(a)*i),x.position.copy(y.center).addScaledVector(O,b*2),x.up.set(0,r>.98?0:1,+(r>.98)),x.lookAt(y.center),x.updateMatrixWorld(),e.autoClear=!0,e.setRenderTarget(S),e.render(m,x),T.uniforms.uVP.value.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),T.uniforms.uDir.value.copy(O),e.autoClear=!1,e.setRenderTarget(C),E.render(e)}let k=new Float32Array(c*l*4);e.readRenderTargetPixels(C,0,0,c,l,k),e.setRenderTarget(null),e.autoClear=D.clear,e.setClearColor(D.color,D.alpha),f=0;for(let e of o){let t=e.geometry.attributes.aAO;for(let e=0;e<t.count;e++,f++){let n=k[f*4+1],r=n>.001?k[f*4]/n:.35;t.array[e]=.14+.86*Math.min(1,r*1.08)}t.needsUpdate=!0}for(let e of _)e.dispose();return S.dispose(),C.dispose(),E.dispose(),T.uniforms.tPos.value.dispose(),T.uniforms.tNor.value.dispose(),s}var cp=e=>Math.min(1,Math.max(0,e)),lp=e=>e*e*(3-2*e),up=e=>1+1.9*(e-1)**3+.9*(e-1)**2,dp=(e,t,n)=>e<t?Math.min(t,e+n):Math.max(t,e-n),fp=e=>({x:e.x??0,y:e.y??0,z:e.z??0,s:e.s??1,yaw:e.yaw??0,tilt:e.tilt??0}),pp=e=>Array.from({length:12},(t,n)=>e.ch?.[n]??0);function mp({renderer:e,scene:t,camera:n,pipeline:r,catalog:i,sun:a,names:o}){let s=new Map,c=Object.keys(i),l=e=>{let t=s.get(e);return t||(t={id:e,seed:c.indexOf(e),built:!1,want:!1,appear:0,alive:0,aliveTo:1,wait:0,mix:1,from:fp({}),to:fp({}),now:fp({}),chTo:pp({}),chDur:2.6,enter:`rise`,label:null,el:null},s.set(e,t)),t};function u(n){let r=l(n);if(r.built)return r;let a=i[n];if(!a)throw Error(`Нет объекта «${n}»`);let o=performance.now(),s=ap(),c=new Ju(r.seed),u=[],d=a.build(c,{mover:(e,t,n={})=>u.push({make:e,tick:t,...n})}),f=c.build(s),p=sp(e,f,{size:a.map??1024,samples:a.samples??56,all:d.shadeAll}),m=new Mn;m.add(f);let h=new nr().setFromObject(f),g=u.map(({make:t,tick:n,ao:i=!0})=>{let a=new Ju(r.seed);t(a);let o=a.build(s);return i&&sp(e,o,{samples:24,size:512}),m.add(o),{g:o,tick:n}});return h.isEmpty()&&h.set(new R(-1,-1,-1),new R(1,1,1)),m.visible=!1,t.add(m),Object.assign(r,{built:!0,ms:Math.round(performance.now()-o),group:m,live:g,kit:s,info:d,baked:p,low:d.low??h.min.y-(d.under??.3),high:d.high??h.max.y+(d.over??.4)}),r}function d(e,t=!1){for(let t in e)u(t);let n=[...s.values()].some(t=>t.want&&!e[t.id]);for(let r in e){let i=e[r],a=l(r),o=fp(i);a.chTo=pp(i),a.chDur=i.dur??2.6,!a.want&&a.appear<.001?(a.from=i.from?fp({...i,...i.from}):o,a.to=o,a.now={...a.from},a.mix=+!i.from,a.alive=0,a.enter=i.enter??`rise`,a.wait=(n?.55:.12)+(i.delay??0),a.kit.channels.value=i.chFrom?pp({ch:i.chFrom}):[...a.chTo],a.home=a.enter===`slide`?a.from:null,a.home&&(a.appear=1,a.alive=i.alive??1,a.wait=0)):(a.from={...a.now},a.to=o,a.mix=0,a.want||(a.wait=0)),a.want=!0,a.aliveTo=i.alive??1,a.label=i.label??null,t&&(a.from=a.to=a.now=o,a.mix=1,a.appear=1,a.alive=a.aliveTo,a.wait=0,a.kit.channels.value=[...a.chTo])}for(let n of s.values())e[n.id]||(n.want&&n.home&&(n.from={...n.now},n.to=n.home,n.mix=0),n.want=!1,t&&(n.appear=n.alive=0))}let f=new R,p=new R(-.52,.72,.46).normalize(),m=0;function h(e,t,n){if(e.label&&!e.el&&(e.el=document.createElement(`div`),e.el.className=`name`,o.append(e.el)),e.el){if(e.label){let r=JSON.stringify(e.label);if(e.el.dataset.key!==r){e.el.dataset.key=r;let{num:t,text:n,note:i}=e.label;e.el.innerHTML=`${t?`<i>${t}</i>`:``}<b>${n}</b>${i?`<small>${i}</small>`:``}`}e.el.style.left=`${t*n}px`}e.el.classList.toggle(`on`,!!(e.want&&e.label&&e.appear>.8&&(e.alive>.5||e.aliveTo===0)))}}function g(e,t,i){let a=0,o=14;for(let c of s.values()){if(!c.built)continue;c.want?c.wait>0?c.wait-=e:(c.appear=Math.min(1,c.appear+e/(c.enter===`drop`?1.4:1.15)),c.appear>.55&&(c.alive=dp(c.alive,c.aliveTo,e/(c.alive<c.aliveTo?c.enter===`drop`?2.3:1.8:.8)))):(c.alive=Math.max(0,c.alive-e/(c.home?3:.6)),c.appear=Math.max(0,c.appear-e/(c.home?.85:.95))),c.want&&c.wait>0&&c.appear<.001||(c.mix=Math.min(1,c.mix+e/1.35));let s=lp(c.mix);for(let e in c.to)c.now[e]=Mt.lerp(c.from[e],c.to[e],s);c.mix>=1&&(c.now={...c.to});let l=c.kit.channels.value;if(c.appear>.6||!c.want)for(let t=0;t<12;t++)l[t]=dp(l[t],c.chTo[t],e/c.chDur);let u=c.appear>.001&&a<10;c.group.visible=u;let d=c.now;f.set(d.x,d.y,d.z).project(n);let p=f.x*.5+.5;if(h(c,p,i),!u)continue;let m=c.enter===`drop`?31*(1-c.appear)**3:c.enter===`pop`||c.home?0:-19*(1-up(c.appear)),g=c.home?Math.max(.001,lp(cp(c.appear*2.6))):c.enter===`pop`?Math.max(.001,up(c.appear)):c.enter===`drop`?1:.82+.18*lp(c.appear),_=d.s*g,v=d.y+m+Math.sin(t*.62+c.seed*1.8)*(c.info.float??.16)*c.alive*Math.min(1,d.s);c.group.position.set(d.x,v,d.z),c.group.rotation.set(d.tilt,d.yaw+(c.info.spin??0)*t,0,`YXZ`),c.group.scale.setScalar(_);for(let e of c.live)e.tick(e.g,t,l);let[y,b,x=0]=c.info.foot;c.kit.slot.value=a,r.spot[a].set(d.x,d.z,c.group.rotation.y,0),r.box[a].set(v+c.low*_,v+c.high*_,0,0),r.foot[a].set(y*_,b*_,x*_,0),r.state[a].set(lp(c.alive),0,p,lp(cp(c.appear*1.25-.1))),o=Math.max(o,Math.abs(d.x)+y*_+2,Math.abs(d.z)+b*_+2),a++}for(;a<10;a++)r.state[a].set(0,0,-9,0);_(Math.min(34,Math.ceil(o)))}function _(e){e!==m&&(m=e,a.position.copy(p).multiplyScalar(80),Object.assign(a.shadow.camera,{left:-m,right:m,top:Math.min(m+2,22),bottom:-Math.min(m+2,22),near:25,far:145}),a.shadow.camera.updateProjectionMatrix())}function v(){let e=[];for(let t of s.values())t.built&&(e.push([t,t.group.visible]),t.group.visible=!0);r.render(0);for(let[t,n]of e)t.group.visible=n}return{build:u,arrange:d,advance:g,warm:v,calm:()=>[...s.values()].every(e=>!e.want||e.appear>=1&&e.mix>=1),things:s}}function hp(e,t,n,r,i,a=6){let o=[],s=[],c=[],l=[],u=t[1][0]-t[0][0],d=-(t[1][2]-t[0][2]),f=Math.hypot(d,u)||1;for(let e=0;e<a;e++)for(let p=0;p<8;p++){let m=(e,a)=>{let o=t[0].map((n,r)=>U(n,t[1][r],e)),s=n[0].map((t,r)=>U(t,n[1][r],e));return{p:o.map((e,t)=>U(e,s[t],a)),uv:[e,U(r,i,a)]}},h=[[e,p],[e+1,p],[e+1,p+1],[e,p],[e+1,p+1],[e,p+1]];for(let[e,t]of h){let n=m(e/a,t/8);o.push(...n.p),s.push(d/f*.9,.3,u/f*.9),c.push(...n.uv),l.push(1,1,1)}}let p=new Fr;p.setAttribute(`position`,new Cr(o,3)),p.setAttribute(`normal`,new Cr(s,3)),p.setAttribute(`uv`,new Cr(c,2)),p.setAttribute(`color`,new Cr(l,3)),e.add(p,null,{id:12,mat:`foam`,keepUv:!0})}function gp(e,t,n,r,i=.085){for(let a=0;a<n;a++){let[n,a,o]=r(t);e.add(new Va(.022+t()*t()*i,1).scale(1,.64,1).translate(n,a,o),`#f2f8f8`,{id:12,mat:`mist`})}}function _p(e,t){let n=new ea;return e.forEach(([e,t],r)=>r?n.lineTo(-e,t):n.moveTo(-e,t)),new Ra(n,{depth:t,bevelEnabled:!1}).translate(0,0,-t/2).rotateY(Math.PI/2)}function vp(e,t,{mid:n,damZ:r,piers:i=3,half:a=3.55,TOP:o=1.12,LOW:s=-1.35,DOWN:c=-.46,shut:l=null}){let u=n-a,d=n+a,f=e=>[U(.2,.74,e**1.5),U(o,s,e)],p=[[-.2,s],[-.2,o],[.2,o]];for(let e=1;e<=10;e++)p.push(f(e/10));let m=[],h=[],g=[],_=(e,[t,n])=>{let i=U(u,d,e/70);return G(i,n,r(i)+t)};for(let e=0;e<70;e++)for(let t=0;t<p.length-1;t++){let n=[_(e,p[t]),_(e+1,p[t]),_(e+1,p[t+1]),_(e,p[t+1])],r=n[1].clone().sub(n[0]).cross(n[3].clone().sub(n[0])).normalize();r.z*(t===0?-1:1)<0&&t!==1&&r.negate(),t===1&&r.y<0&&r.negate();for(let e of[0,1,2,0,2,3]){let t=n[e],i=.86+K(t.x*5.5,t.y*.8)*.26,a=V(`#d3cbb9`).multiplyScalar(i*(t.y<c+.2?.72:1));m.push(t.x,t.y,t.z),h.push(r.x,r.y,r.z),g.push(a.r,a.g,a.b)}}e.raw(m,h,g,{id:11});for(let t=-i;t<=i;t++){let i=n+t*.62,a=r(i),c=[[.12,o+.02],[.36,o+.02],[.98,s],[.12,s]];e.add(_p(c,.15).translate(i,0,a),`#e3dbc9`,{id:54}),e.add(J(.2,.36,.34,i,o+.18,a+.12,.03),`#ede5d3`,{id:54}),e.add(J(.24,.05,.4,i,o+.38,a+.12,.015),`#9a4a36`,{id:55})}for(let a=-(i-1);a<i-1;a++){let i=n+a*.62+.09,s=n+(a+1)*.62-.09,u=r((i+s)/2);e.add(J(s-i,.2,.06,(i+s)/2,o-.14,u+.24),`#c0432f`,{id:56});for(let t of[-.12,.12])e.add(Y(.016,.016,.28,(i+s)/2+t,o+.08,u+.24,6),`#70767e`,{id:8,mat:`metal`});let d=()=>{for(let t=0;t<8;t++){let n=.12+t/8*.8,a=.12+(t+1)/8*.8,o=e=>{let[t,n]=f(e);return[[i,n,r(i)+t+.06],[s,n,r(s)+t+.06]]};hp(e,o(n),o(a),1-t/8*.55,1-(t+1)/8*.55,3)}},p=()=>gp(e,t,44,e=>[U(i,s,e()),c+.03+e()*.07,u+.76+e()*e()*.42]);l===null?(d(),p()):(e.morph(l,`vanish`,{at:[(i+s)/2,o-.14,u+.24]},d),e.morph(l,`vanish`,{at:[(i+s)/2,c,u+.9]},p))}for(let t=0;t<70;t++){let n=U(u,d,t/70),i=U(u,d,(t+1)/70),a=G(n,o+.035,r(n)),s=G(i,o+.035,r(i)),c=Math.atan2(-(s.z-a.z),s.x-a.x);e.add(J(a.distanceTo(s)+.012,.05,.42).rotateY(c).translate((n+i)/2,o+.02,(a.z+s.z)/2),`#55565c`,{id:57});for(let r of[-.22,.22])e.add(X(G(n,o+.18,a.z+r),G(i,o+.18,s.z+r),.012,4),`#f0ece2`,{id:58}),t%3==0&&e.add(J(.025,.14,.025,n,o+.11,a.z+r),`#f0ece2`,{id:58});t%8==4&&e.add(J(.15,.012,.025).rotateY(c).translate(n,o+.052,a.z),`#e9e4d6`,{id:57})}for(let[t,n]of[[.2,`#c0392b`],[.72,`#e8e4da`]]){let i=U(u,d,t),a=Math.atan2(-(r(i+.1)-r(i-.1)),.2);e.at(i,o+.05,r(i)-.07,{ry:a},()=>{e.add(J(.28,.09,.15,0,.09,0,.035),n,{id:59}),e.add(J(.15,.08,.14,-.02,.165,0,.035),`#2a4560`,{id:9,mat:`glass`});for(let t of[-.09,.09])for(let n of[-.075,.075])e.add(new xi(.04,.04,.03,12).rotateX(Math.PI/2).translate(t,.045,n),`#17181c`,{id:7})})}}function yp(e,t,n){let{R:r,ground:i,pitR:a,OUT:o,FLOOR:s,damZ:c,MID:l,UP:u,DOWN:d,RIVER:f,toPath:p,inner:m,clearOf:h}=n,g=B(307),_=(e,t)=>K(e*.9,t*.9)*.75,v=(e,t)=>a(e,t)>o+.05;e.paint(1,`#9c8452`,(e,t,n,r)=>r===1&&t>-.35&&t<2.4&&v(e,n)?_(e,n):-1,{vary:.24}),e.paint(1,`#8b7c58`,(e,t,n,r)=>r===2?_(e,n):-1,{mat:`leaf`,vary:.2}),e.paint(1,`#9a8450`,(e,t,n,r)=>r===2?_(e,n):-1,{vary:.3}),e.paint(1,`#8f7a48`,(e,t,n,r)=>r===10?_(e,n):-1,{mat:`leaf`});let y=(e,t)=>t<c(e)-.08&&Math.abs(e-l)<3.05&&t>-6.1,b=(e,t)=>t>=c(e)+.45&&p(e,t,f)<1;for(let[t,n]of[[u+.012,y],[d+.012,b]])e.morph(1,`arrive`,{at:[0,-.9,0]},()=>rd(e,r,i,t,n,{rings:80,spokes:220,mat:`murk`}));for(let[t,n,r]of[[2.6,-2.5,.55],[8.7,-3.7,.5],[1.5,3.6,.42],[-1.7,1.6,.36],[9.2,.9,.34]]){let a=i(t,n);e.morph(1,`grow`,{at:[t,a,n],phase:.2+g()*.6},()=>{for(let i=0;i<r*90;i++){let o=g()*Q,s=Math.sqrt(g())*r;e.add(Z(.05+g()*.1,i+t*9,0).translate(t+Math.cos(o)*s,a+.06+(r-s)*.55*g(),n+Math.sin(o)*s),[`#8d8f94`,`#c8bfa6`,`#7a5a42`,`#3f6f8a`,`#b5503c`][Math.floor(g()*5)],{id:13,vary:.3})}})}[[8.55,2.9,-2.85,1.6],[9,2.5,-1.75,1.35],[6,3.4,-4.8,1.9],[4.9,.9,4.3,1.7],[3.3,1,7,1.1],[-5.5,1.2,4.9,1.4],[-2.4,.9,6,1]].forEach(([e,n,r,i],a)=>{t.mover(e=>{let t=B(330+a),n=a<3;for(let r=0;r<17;r++)e.add($(.18+t()*.34,(t()-.5)*1.8,(t()-.5)*.5+r%4*.13,(t()-.5)*1.2,1.2,.8,1.1,2),n?t()>.5?`#6e6a68`:`#8d8680`:t()>.5?`#c3a676`:`#a98c62`,{id:73,mat:`dust`})},(t,o,s)=>{let c=(o*.085+a*.157)%1;t.position.set(e+c*(a<3?1.3:-1.6),n+c*(a<3?2.1:1),r),t.rotation.y=o*.08+a,t.visible=s[1]>.05,t.scale.setScalar(Math.max(.001,s[1]*i*(.5+c*.8)*Math.min(1,c*6)*Math.min(1,(1-c)*4)))},{ao:!1})});let x=(e,t)=>h(e,t)&&i(e,t)<1.3&&i(e,t)>-.1;for(let[t,n]of cd(g,r,150,.46,x,.35,2e4)){let r=i(t,n);e.morph(2,`grow`,{at:[t,r,n],phase:.15+g()*.8},()=>Yu(e,t,r-.03,n,.32+g()*.3,g,{young:!0}))}let S=-.72;e.morph(2,`arrive`,{at:[0,S-s-.3<0?-1.3:-(S-s+.28),0]},()=>nd(e,r,()=>S,()=>V(`#0e4450`),{rings:120,spokes:320,id:3,mat:`water`,skip:(e,t,n)=>a((e[0]+t[0]+n[0])/3,(e[1]+t[1]+n[1])/3)>o-.22||Math.min(i(...e),i(...t),i(...n))>S})),e.paint(2,`#789b38`,(e,t,n,r)=>r===1&&a(e,n)<o+.05&&t>-.77&&t<.15?.1+K(e*1.6,n*1.6)*.75:-1,{vary:.4});for(let t=0;t<90;t++){let t=g()*Q,n=o-.18-Math.floor(g()*2)*.55-g()*.16,r=4.95+Math.cos(t)*n/.95,a=4.35+Math.sin(t)*n/1.06,s=i(r,a);s<-.6699999999999999||m(r,a)<.3||e.morph(2,`grow`,{at:[r,s,a],phase:.3+g()*.65},()=>Yu(e,r,s-.03,a,.26+g()*.24,g,{young:!0}))}for(let t=0;t<4;t++)for(let n=0;n<5;n++){let r=8.35+t%2*.1-t*.05+n*.001,a=-1.15+t*.62,o=r+n*.3-.9,s=i(o,a);m(o,a)<.35||e.morph(2,`grow`,{at:[o,s,a],phase:.1+(t*5+n)/26},()=>{e.add(J(.26,.022,.38).rotateX(.55).translate(o,s+.22,a),`#1f3f73`,{id:74,mat:`glass`}),e.add(Y(.016,.016,.2,o,s+.1,a,6),`#c9ced4`,{id:8,mat:`metal`})})}[[1.6,-6,2.3],[7.6,2.9,2.2],[-3,1.9,2]].forEach(([n,r,a],o)=>{let s=i(n,r)-.05;e.morph(2,`grow`,{at:[n,s,r],phase:o*.18},()=>e.at(n,s,r,{ry:-Math.PI/2},()=>Nd(e,a))),t.mover(e=>Pd(e,a*.46),(e,t,i)=>{e.position.set(n,s+a+.03,r+.24),e.rotation.set(0,0,-t*1.1-o*2),e.visible=i[2]>.7,e.scale.setScalar(Math.max(.001,(i[2]-.7)/.3))},{ao:!1})})}var bp=ed(10.45,1.15,21),xp=13.2,Sp=-.6,Cp=2.6,wp=.5,Tp=-.5,Ep=e=>-1.65-.62*Math.sin(Math.PI*Vu((e-Sp+Cp)/(2*Cp),0,1)),Dp=[[-.6,-1.5],[-.35,.5],[.5,2.6],[-.2,4.8],[-1,6.9],[-.45,8.8],[-.75,12]],Op=[[3.5,-4.35],[3,-2.2],[2.45,.15],[2.15,2.3],[1.75,4.6],[2.3,7.1],[3.3,9.9]],kp=[[2.45,.2],[4.4,1.25],[7.4,1.1],[10.6,.6]],Ap=(e,t,n,r)=>(i,a,o=0)=>i>e+o&&i<t-o&&a>n+o&&a<r-o,jp=Ap(-7.25,-4.55,3.25,6.45),Mp=Ap(-4.2,-1.95,3.55,7.2),Np=Ap(3.55,8.55,-6.55,-2),Pp=(e,t)=>Math.hypot(e+6.2,t-1.55)<1.35,Fp=[4.95,4.35],Ip=2.85,Lp=.55,Rp=.43,zp=-1.72,Bp=(e,t)=>{let n=(e-Fp[0])*.95,r=(t-Fp[1])*1.06,i=Math.atan2(r,n);return Math.hypot(n,r)+(K(Math.cos(i)*2.4+9,Math.sin(i)*2.4+2)-.5)*.55},Vp=(e,t)=>bp(Math.atan2(t,e))-Math.hypot(e,t),Hp=(e,t,n,r,i,a)=>i*Math.exp(-((e-n)**2+(t-r)**2)/a);function Up(e,t){let n=Bp(e,t),r=(Ip-n)/Lp;if(r>0){let n=Math.floor(r);return(n>=4?zp:-(n+W(0,.2,r-n))*Rp)+(K(e*4.4,t*4.4)-.5)*.09}let i=(q(e*.42,t*.42)-.5)*.42,a=Hp(e,t,-4.7,-6.3,4.5,4.4)+Hp(e,t,-1.7,-8.3,3.3,2.5)+Hp(e,t,-7.5,-3.5,2.4,2.8)+Hp(e,t,1.9,-8.2,2.1,2.2)+Hp(e,t,-2.9,-6.2,1.2,2);a*=.7+q(e*1.35+4,t*1.35)*.62,i+=a+(K(e*3.1,t*3.1)-.5)*.3*W(.5,1.6,a),Math.max(jp(e,t)||Mp(e,t)||Np(e,t)?1:0,+!!Pp(e,t))&&(i=.03);let o=Math.abs(e-Sp),s=t<Ep(e),c=W(3.9,3,o)*W(-7,-6,t)*W(.4,-1,t);if(i=Math.max(i,c*(.9+(q(e*2,t*2)-.5)*.3)),s)i=U(i,-1.2,W(2.95,2.35,o+(K(t*1.7,3)-.5)*.35)*W(-5.9,-5,t+(K(e*1.6,8)-.5)*.5));else{let n=$u(e,t,Dp);i=U(-.95,i,W(.38,1.02,n))}let l=.22+Math.max(0,Vp(e,t))*1.15;return i>l&&(i=l+(i-l)*.12),U(i,Math.min(i,0),W(.35,0,n-Ip))}var Wp=[[0,1],[.06,.99],[.17,.9],[.31,.75],[.46,.6],[.61,.45],[.75,.31],[.88,.17],[1,.004]],Gp=e=>{for(let t=1;t<Wp.length;t++)if(e<=Wp[t][0])return U(Wp[t-1][1],Wp[t][1],(e-Wp[t-1][0])/(Wp[t][0]-Wp[t-1][0]));return 0};function Kp(e,t){let n=e*Q,r=Math.cos(n),i=Math.sin(n),a=(K(r*4.2+t*9,i*4.2-t*7)-.5)*2.1*W(.03,.22,t)+(K(r*11+t*23,i*11+t*17)-.5)*.95*W(.015,.1,t),o=Math.max(0,bp(n)*Gp(t)+a*(1-t*.68)),s=(K(r*6+3,i*6+t*13)-.5)*1.05*W(.07,.28,t)*(1-t*.5),c=Up(r*bp(n),i*bp(n));return G(r*o,c*(1-W(0,.07,t))-t*xp+s,i*o)}var qp=e=>{let t=K(e.x*.55+e.z*.4,7)-.5,n=e.y;return n>-.62+t*.4?0:n>-1.7+t*.8?1:n>-2.9+t*.9?2:n>-4.4+t*1.1?3:4},Jp=[[`#47301f`,`#6f4a2c`],[`#c48e50`,`#e8bc7a`],[`#98482f`,`#c8754c`],[`#a99b82`,`#d4c6a8`],[`#4b4350`,`#7d6f76`]];function Yp(e,t){let n=B(101);nd(e,bp,Up,(e,t,n,r)=>{let i=Bp(e,t),a=q(e*2.2,t*2.2);if(i<2.85){let i=n>-.3?[`#5a3a22`,`#7c522f`]:n>-.78?[`#b97c3c`,`#e6b365`]:n>-1.22?[`#96482f`,`#c46e44`]:[`#17141a`,`#38323b`],o=H(V(i[0]),V(i[1]),q(e*1.9+n*3,n*9+t*1.9)*1.5-.25);if(r>.8){let r=n>-.6?[`#c29964`,`#dcba88`]:n>-1.45?[`#a98365`,`#cca98a`]:[`#77706c`,`#a29890`];o=H(V(r[0]),V(r[1]),a*1.6-.3),n<-1.52&&(o=H(o,V(`#2a262a`),W(.54,.68,q(e*1.6+4,t*1.6))))}return o}let o=H(V(`#587a2a`),V(`#8fa63c`),q(e*1.2,t*1.2)*1.7-.4);if(o=H(o,V(`#3f6022`),W(.52,.74,q(e*.55+9,t*.55))),o=H(o,V(`#b7ab52`),W(.55,.75,q(e*.5+31,t*.5+5))*W(-1,3,e)),jp(e,t)&&(o=e>-5.45?H(V(`#a97d2a`),V(`#c99d3c`),K(e*6,t*6)):H(V(`#cda24a`),V(`#f0cd7c`),W(.35,.65,Math.sin(t*13)*.5+.5))),Mp(e,t)&&(o=H(V(`#3d2718`),V(`#85572f`),Math.sin(e*15+Math.sin(t*.7)*.8)*.5+.4)),Pp(e,t)&&(o=H(o,H(V(`#a98c5e`),V(`#c4aa78`),K(e*6,t*6)),.65)),Np(e,t)){let n=Math.min(Math.abs((e-3.55)%1.25-.62),Math.abs((t+6.55)%1.5-.75));o=H(V(`#9d9a92`),V(`#bdb9ae`),K(e*5,t*5)),n<.14&&(o=V(`#55565c`))}let s=Math.min($u(e,t,Op),$u(e,t,kp));o=H(H(V(`#b39264`),V(`#d3b684`),K(e*6,t*6)),o,W(.17,.3,s)),o=H(o,H(V(`#ac8a5c`),V(`#caaa78`),a),1-W(.1,.5,i-Ip+(a-.5)*.4));let c=H(V(`#74665c`),V(`#b4a28c`),q(e*2.1,n*3.1+t*1.3));o=H(o,c,Math.max(W(.25,.52,1-r)*W(.25,.8,n),W(2,2.75,n+(q(e*2.6,t*2.6)-.5)*1))),o=H(o,H(V(`#e8eef4`),V(`#ffffff`),a),W(2.95,3.35,n+(K(e*3.4,t*3.4)-.5)*.75));let l=$u(e,t,Dp);return t>=Ep(e)?(o=H(V(`#bda97c`),o,W(.7,.98,l)),n<-.3&&(o=H(V(`#4f5f52`),V(`#b3a37e`),W(-.75,-.32,n)))):Math.abs(e- -.6)<3.1&&n<.6799999999999999&&t>-6.2&&(o=H(V(`#3f5148`),V(`#b0a07c`),W(.1,.64,n))),o},{rings:165,spokes:460,flat:!0}),rd(e,bp,Up,wp,(e,t)=>t<Ep(e)-.08&&Math.abs(e- -.6)<3.05&&t>-6.1,{rings:120,spokes:320}),rd(e,bp,Up,Tp,(e,t)=>t>=Ep(e)+.45&&$u(e,t,Dp)<1,{rings:120,spokes:320}),ld(e,bp,Up,n,(e,t)=>Up(e,t)>-.2&&Up(e,t)<1,820);let r=e=>G((e[0].x+e[1].x+e[2].x)/3,(e[0].y+e[1].y+e[2].y)/3,(e[0].z+e[1].z+e[2].z)/3);for(let t=0;t<5;t++)id(e,300,100,Kp,e=>{let n=Math.atan2(e.z,e.x)*10.4,r=ud(Jp[t][0],Jp[t][1],n*.7,e.y*.62).multiplyScalar(.78+K(e.x*1.7+e.z,e.y*1.5+e.z*1.2)*.46);return t===4&&r.lerp(V(`#393046`),W(-6.5,-12,e.y)*.55),r},{id:20+t,mat:`rock`,out:e=>G(e.x,-1.2,e.z),skip:e=>qp(r(e))!==t});for(let t=0;t<520;t++){let r=n(),i=n()<.55?.245+(K(r*17,3)-.5)*.05+(n()-.5)*.018:.1+n()*.72,a=Kp(r,i),o=Math.abs(i-.245)<.05,s=o?.1+n()*.17:.07+n()*n()*.3;e.add(Z(s,t*1.7,0,1.2,.8,1).translate(a.x*.99,a.y,a.z*.99),o?`#1b181e`:[`#9a7650`,`#d8a878`,`#b0603f`,`#c9bb9e`,`#6c606a`][qp(a)],{id:o?13:30,vary:.34})}for(let t=0;t<46;t++){let r=n(),i=.008+n()*.022,a=.05+n()*.13,o=(n()-.5)*.045,s=3+n()*5;ad(e,Array.from({length:8},(e,t)=>{let n=t/7,c=Kp(r+o*Math.sin(n*s),i+a*n);return c.addScaledVector(G(c.x,0,c.z).normalize(),.05+n*.07)}),.05+n()*.065,.008,[`#8a6440`,`#a57c50`,`#73523a`][t%3],{id:4,n:26,sides:6})}for(let[t,r,i,a]of[[1.15,.5,`#4fe0cc`,.75],[2.25,.6,`#a98bff`,.9],[.5,.62,`#ffbe38`,.68],[1.75,.75,`#ffbe38`,.6],[1.45,.9,`#a98bff`,1.1],[2.8,.42,`#4fe0cc`,.6],[.2,.4,`#a98bff`,.55],[5.6,.55,`#4fe0cc`,.7],[3.7,.5,`#ffbe38`,.7]])od(e,Kp(t/Q,r).multiply(G(.95,1,.95)),G(Math.cos(t)*.75,-.9,Math.sin(t)*.75),a,i,n,{count:7});vp(e,n,{mid:Sp,damZ:Ep,piers:3,half:Cp,TOP:.95,LOW:-1.2,DOWN:Tp}),e.at(-1.25,.52,-3.75,{ry:.45,s:1.1},()=>{e.add(J(.56,.1,.22,0,.04,0,.045),`#c8402f`,{id:59}),e.add(Y(.012,.012,.58,0,.37,0,6),`#7a5532`,{id:52}),e.add(new Si(.17,.46,3).scale(1,1,.12).translate(.14,.4,0),`#fbf7ec`,{id:58})}),e.at(1.45,Up(1.45,-.55)-.01,-.5,{ry:-.28,s:.84},()=>bd(e,{w:1.5,h:.62,d:.82,wall:`#ece3cf`,roof:`#a8483a`,chimney:!1,rise:.24}));let i=[];for(let e=1.2;e<2.1;e+=.004)Up(Math.cos(e)*(bp(e)-.015),Math.sin(e)*(bp(e)-.015))<-.77&&i.push(e);i.length&&e.morph(1,`vanish`,{},()=>{let t=i[i.length-1],r=i[0],a=[[Tp,-.04,1],[-.66,.24,.88],[-1.35,.46,.68],[-2.35,.57,.48],[-3.4,.64,.3],[-4.5,.69,.14],[-5.5,.72,0]],o=(e,n,i,a)=>{let o=bp(e)+i;return[Math.cos(e)*o+(e-(t+r)/2)*-a,n,Math.sin(e)*o]};for(let n=1;n<a.length;n++){let[i,s,c]=a[n-1],[l,u,d]=a[n];for(let a=0;a<6;a++){let f=U(t,r,a/6),p=U(t,r,(a+1)/6);hp(e,[o(f,i,s,(n-1)*.42),o(p,i,s,(n-1)*.42)],[o(f,l,u,n*.42),o(p,l,u,n*.42)],c,d,1)}}gp(e,n,110,e=>{let n=U(t,r,e()),i=e(),a=-5.5+i*i*2;return o(n,a,.72+(e()-.5)*.65,2.3+(e()-.5)*2.4)},.09)}),e.at(-6.55,.03,1.25,{ry:.5},()=>bd(e,{w:1.15,h:.64,d:.86,wall:`#b07c4c`,roof:`#8a3c2a`})),e.at(-5.55,.03,2.2,{ry:-.5,s:.95},()=>vd(e,9));for(let t=0;t<3;t++)for(let n=0;n<4-t;n++)yd(e,-6.65+t*.12,.13+t*.2,2.28+n*.23+t*.11,.115,1);let a=new Si(.016,.34,3,1,!0).translate(0,.17,0),o=new Ua(.042,0).scale(.8,2.1,.8).translate(0,.37,0);for(let t=-7.2;t<-5.45;t+=.14)for(let r=3.32;r<6.4;r+=.14){let i=t+(n()-.5)*.09,s=r+(n()-.5)*.09;Vp(i,s)<.25||e.at(i,Up(i,s)-.02,s,{s:.82+n()*.32,rz:(n()-.5)*.28+.07,rx:(n()-.5)*.22,ry:n()*3},()=>{e.add(a.clone(),`#cfa845`,{id:10,mat:`leaf`,vary:.25}),e.add(o.clone(),n()>.35?`#efc35a`:`#dca83e`,{id:10,mat:`leaf`,vary:.3})})}e.at(-5.15,.05,4.9,{ry:-Math.PI/2+.1,s:.95},()=>Sd(e)),e.at(-3.05,.05,5.1,{ry:-Math.PI/2-.06,s:1.05},()=>xd(e));for(let[t,n,r]of[[-4.8,3.6,.4],[-4.75,6.1,-.7],[-1.65,3.75,1.2]])e.at(t,Up(t,n)+.19,n,{ry:r},()=>{e.add(Wu(.2,.28,0,0,0,20),`#dcb250`,{id:18,vary:.2});for(let t of[-1,1])e.add(new bi(.13,18).rotateY(t>0?0:Math.PI).translate(0,0,t*.143),`#c99f43`,{id:19})});Ed(e,[[-7.2,3.1],[-1.95,3.25]],Up,.36);let s=(t,r)=>{let i=Up(t,r),a=.9+n()*.45;e.add(Y(.032,.055,a*.5,t,i+a*.22,r,6),`#6b4b30`,{id:4});for(let o=0;o<4;o++)e.add(Z(.19-o*.032,n()*80,2,.9,1.75,.9).translate(t,i+a*.42+o*a*.19,r),n()>.5?`#55782a`:`#74923a`,{id:2,vary:.45})};for(let e=3.7;e<7.4;e+=.58)s(-1.62,e+(n()-.5)*.08);let c=(t,n,r,i)=>e.at(t,Up(t,n)-.015,n,r,i);c(4.1,-.35,{ry:-1.35,s:1.15},()=>Md(e)),c(5.65,-.7,{ry:-1.8,s:.92},()=>Md(e,{door:`#2f6f77`})),c(6.9,.15,{ry:-2.1,s:.78},()=>Md(e));for(let[t,n,r,i,a]of[[3.45,.55,.3,`#8a4c26`,!0],[5.05,.5,2.9,`#4a2f20`,!1],[7.75,-.6,1.9,`#d9c3a0`,!0],[6.1,1.75,-.4,`#6f3d20`,!1]])c(t,n,{ry:r,s:.82},()=>Ad(e,i,{graze:a}));for(let[t,n,r,i]of[[3.1,1.55,2.4,1],[3.7,1.95,3.6,2],[4.5,1.85,.7,3],[7.25,.65,1.9,4],[8.05,.25,5.1,5],[3.5,1.15,4.2,6]]){let a=()=>c(t,n,{ry:r,s:.85},()=>jd(e,i,{graze:i%2==0}));i%3?e.morph(1,`vanish`,{at:[t,Up(t,n),n],phase:i/9},a):a()}let l=[`#e9e2d3`,`#d9a574`,`#b8cbd8`,`#c8705a`,`#f1ede2`,`#9fb9a8`];for(let[t,r,i,a,o]of[[4.15,-5.65,.7,1.7,.7],[5.4,-5.9,.62,2.45,.62],[6.65,-5.6,.74,1.35,.6],[4.2,-4.2,.78,.72,.62],[6.65,-4.15,.7,1.05,.74],[7.9,-4.3,.62,1.55,.62],[7.85,-5.6,.55,.9,.55],[4.15,-2.75,.82,.55,.62],[6.7,-2.7,.9,.62,.6]])e.at(t,Up(t,r)-.02,r,{},()=>Fd(e,i,a,o,l[Math.floor(n()*l.length)],{seed:Math.floor(n()*999)}));e.at(5.4,Up(5.4,-3.45),-3.45,{s:1.12},()=>{e.add(Y(.52,.6,.12,0,.06,0,28),`#d8d2c6`,{id:72}),e.add(Y(.07,.1,1.9,0,1,0,12),`#f4f3ee`,{id:70});for(let t=0;t<12;t++){let n=t/12*Q,r=(e,t,r)=>G(Math.cos(n+r)*e,t,Math.sin(n+r)*e);ad(e,[r(.34,.1,0),r(.15,.85,.12),r(.15,1.65,.26),r(.3,2.2,.34),r(.34,2.46,.36)],.032,.014,`#f8f7f2`,{id:70,n:24,sides:5,vary:.03})}e.add(new Va(.31,3).translate(0,2.52,0),`#ffbe2e`,{id:71,mat:`metal`,vary:.22})});let u=[[8.55,-2.85,2.25],[9,-1.75,1.8],[7.95,-2.25,1.55]];for(let[t,n,r]of u)e.at(t,Up(t,n)-.03,n,{},()=>Id(e,r,.19));u.forEach(([e,n,r],i)=>{for(let a=0;a<3;a++)t.mover(e=>{for(let[t,n,r,i]of[[0,0,0,.2],[.17,.08,.05,.14],[-.13,.1,-.04,.12]])e.add($(i,t,n,r,1,.85,1,2),`#e2e0dc`,{id:36,mat:`mist`})},(t,o)=>{let s=(o*.16+a/3+i*.19)%1;t.position.set(e+s*s*1.35,r+.12+s*1.7,n),t.scale.setScalar(.35+Math.sin(s*Math.PI)*1)})});let d=[[9.05,-.35,3,-.18],[8.9,2.15,2.55,-.14],[3.25,-8.55,2.7,0],[5.6,-7.8,2.4,.06]];d.forEach(([n,r,i,a],o)=>{let s=Up(n,r)-.05;e.at(n,s,r,{ry:-Math.PI/2+a},()=>Nd(e,i));let c=G(Math.sin(a),0,Math.cos(a));t.mover(e=>Pd(e,i*.46),(e,t)=>{e.position.set(n+c.x*.24,s+i+.03,r+c.z*.24),e.rotation.set(0,a,-t*(.9+o*.13)-o)})});for(let[t,n,r]of[[2,1.15,1.7],[3.2,-1.65,1.75]])e.at(t+.55,Up(t+.55,n)-.04,n,{ry:.4,s:.8},()=>wd(e,r));for(let t of[-.3,.3]){let n=[G(1.55+t*.3,.72,-.3),G(2.55+t*.35,1.12,1.15+t*.3),G(3.75+t*.35,1.15,-1.65+t*.3),G(4.4+t*.3,1,-2.6)];for(let t=1;t<n.length;t++){let r=n[t-1].clone().lerp(n[t],.5);r.y-=.16,e.add(Ku([n[t-1],r,n[t]],.011,20,4),`#2b2f36`,{id:53})}}e.morph(2,`vanish`,{at:[4.35,zp,4.05]},()=>e.at(4.35,zp,4.05,{ry:.25,s:.92},()=>_d(e))),e.morph(2,`vanish`,{at:[6,zp,4.75]},()=>e.at(6,zp,4.75,{ry:2.3,s:.8},()=>gd(e,{load:!0,seed:8}))),e.at(3,Up(3,7.55),7.55,{ry:2.75,s:.82},()=>gd(e,{load:!0,seed:22})),e.at(7.75,Up(7.75,5.6),5.6,{ry:1.25,s:.7},()=>gd(e,{load:!1,seed:31}));for(let[t,r,i,a]of[[5.5,zp,3.2,.45],[4.7,zp,5.2,.34],[7.9,0,4,.5],[6.9,0,6.9,.42]]){e.add(new Si(a,a*.84,18,4,!0).translate(t,r+a*.4,i),`#17151a`,{id:13,vary:.5});for(let o=0;o<a*50;o++){let s=n(),c=n()*6.28,l=a*(.2+s*.95);e.add(Z(.035+n()*.055,o+t*7,0).translate(t+Math.cos(c)*l,r+Math.max(.02,a*.82*(1-l/a)),i+Math.sin(c)*l),`#38323c`,{id:13,vary:.45})}}let f=(e,t)=>$u(e,t,Op)>.45&&$u(e,t,kp)>.4&&!jp(e,t,-.2)&&!Mp(e,t,-.2)&&!Np(e,t,-.25)&&!Pp(e,t)&&Bp(e,t)>3.25&&(t<Ep(e)?!(Math.abs(e- -.6)<3&&t>-6&&Up(e,t)<.65):$u(e,t,Dp)>.95)&&!(Math.abs(e-1.45)<1&&Math.abs(t+.5)<.75)&&!(Math.abs(e+6)<1.5&&Math.abs(t-2.2)<.85)&&Math.abs(t-Ep(e))+Math.max(0,Math.abs(e- -.6)-2.6-.3)>.8,p=(e,t)=>Math.hypot(Up(e+.22,t)-Up(e,t),Up(e,t+.22)-Up(e,t)),m=(e,t)=>f(e,t)&&Up(e,t)<2.35&&p(e,t)<.42&&(e<-3.1||t<-5.8||e<1.5&&t<-4.6);for(let[t,r]of cd(n,bp,300,.46,m,.28,4e4)){let i=.6+n()*.62,a=Up(t,r),o=()=>{n()<.07&&a<.7?Xu(e,t,a-.05,r,i*.44,n,[`#d29a2c`,`#c9742a`,`#8fa436`]):Yu(e,t,a-.08,r,i,n,{tone:n()})};K(t*.55+4,r*.55)>.47&&a<1.6?(e.morph(1,`fall`,{at:[t,a,r],phase:K(t,r)*.8},o),e.morph(1,`grow`,{at:[t,a,r],phase:.85},()=>e.add(Y(.075,.095,.15,t,a+.06,r,9),`#a8784a`,{id:4}))):o()}let h=(e,t)=>f(e,t)&&Up(e,t)<.9&&e>-3.1&&!(e>2.8&&e<8.4&&t>-1.5&&t<2.1)&&!d.some(([n,r])=>Math.hypot(e-n,t-r)<.55)&&!u.some(([n,r])=>Math.hypot(e-n,t-r)<.5);for(let[t,r]of cd(n,bp,62,.62,h,.3,2e4))n()<.3?Xu(e,t,Up(t,r)-.05,r,.3+n()*.16,n,[`#6f9234`,`#8ca23a`,`#b9a436`]):Yu(e,t,Up(t,r)-.06,r,.5+n()*.5,n,{tone:n()});for(let[t,r]of cd(n,bp,190,.34,(e,t)=>f(e,t)&&Up(e,t)<1.5,.18,2e4))Zu(e,t,Up(t,r)-.04,r,.06+n()*.08,n);for(let[t,r]of cd(n,bp,650,.22,(e,t)=>f(e,t)&&Up(e,t)<.8,.12,3e4))Qu(e,t,Up(t,r),r,n);for(let[t,r]of cd(n,bp,130,.3,(e,t)=>f(e,t)&&Up(e,t)<.5,.2,9e3))e.add(new Ua(.034,0).translate(t,Up(t,r)+.08,r),n()>.6?`#f6eeda`:n()>.5?`#f0be2e`:`#e06a5a`,{id:1});for(let t=0;t<130;t++){let r=1+Math.floor(n()*(Dp.length-1)),i=n(),a=U(Dp[r-1][0],Dp[r][0],i)+(n()>.5?1:-1)*(.6+n()*.35),o=U(Dp[r-1][1],Dp[r][1],i);if(Vp(a,o)<.2||o<Ep(a)+.6||$u(a,o,Op)<.25)continue;let s=.045+n()*n()*.17;e.add(Z(s,t*3.1,0).translate(a,Up(a,o)+s*.25,o),n()>.5?`#9b968b`:`#bdb6a6`,{id:30,vary:.25})}for(let[t,n,r]of[[-3.9,-.4,.6],[-4.5,.2,3.4]])c(t,n,{ry:r,s:.85},()=>kd(e,{antlers:r<1}));e.at(.46,-.21999999999999997,2.65,{ry:-.08},()=>{e.add(J(1.85,.08,.5,0,.22,0,.025),`#9a6c40`,{id:52});for(let t of[-1,1]){e.add(J(1.85,.04,.04,0,.42,t*.23),`#b88650`,{id:52});for(let n=-.85;n<=.86;n+=.34)e.add(J(.04,.2,.04,n,.33,t*.23),`#b88650`,{id:52});for(let n of[-.45,.45])e.add(J(.1,.44,.1,n,0,t*.18),`#6e4a2c`,{id:52})}}),t.mover(e=>{for(let t=0;t<12;t++){let n=[[.02,1.38],[.36,1.31],[.62,1.05],[.68,.74],[.54,.42],[.3,.14],[.16,0]].map(([e,t])=>new L(e,t)).reverse();e.add(new Ha(n,5,t/12*Q,Q/12),[`#d8402f`,`#f6ead0`,`#2f7277`,`#f6ead0`][t%4],{id:40+t%4,mat:`lit`,vary:.03})}e.add(J(.26,.2,.26,0,-.46,0,.04),`#8a5a30`,{id:52,mat:`lit`});for(let t of[-.12,.12])for(let n of[-.12,.12])e.add(X(G(t,-.37,n),G(t*1.1,.03,n*1.1),.008,4),`#4a3524`,{id:53});e.add($(.055,0,-.14,0,1,1.5,1),`#ffb83a`,{id:11,mat:`emit`})},(e,t)=>{e.position.set(-10.2+Math.sin(t*.17)*.55,3.2+Math.sin(t*.52)*.3,1.6),e.rotation.y=t*.12});for(let[e,n,r,i]of[[3.4,5.6,.3,0],[4.3,6.1,.24,2.4],[2.7,5.9,.37,4.3]])t.mover(t=>{t.at(e,0,0,{ry:Math.PI/2},()=>{for(let e of[-1,1])t.add(new Si(.075,.44,4).rotateX(e*Math.PI/2).scale(1,.22,1).rotateX(-e*.34).translate(0,.07,e*.21),`#2c2a30`,{id:32});t.add($(.065,0,0,0,.8,.7,1.9,1).rotateY(Math.PI/2),`#34313a`,{id:32})})},(e,t)=>{e.position.set(-3.6,n+Math.sin(t*1.3+i)*.18,-4.6),e.rotation.y=t*r+i});for(let[e,n,r,i,a]of[[-10.4,-4.3,3,.85,0],[9.9,-3.4,4.2,.62,1.7],[-7.3,-8.5,3.6,.52,3.1],[6.9,-7.9,4,.74,4.4],[3.3,-11.3,2.2,.36,5.5],[11.3,-6.1,-2,.45,2.6]])t.mover(e=>sd(e,0,0,0,i,13+a),(t,i)=>{t.position.set(e,n+Math.sin(i*.68+a)*.28,r),t.rotation.y=Math.sin(i*.27+a)*.4});for(let[e,n,r,i,a]of[[-9,-6.2,5,1.35,0],[8.8,-9.4,3.4,1.15,2.2],[11.2,3.4,-4,.8,4.1]])t.mover(e=>{for(let[t,n,r,a]of[[0,0,0,.55],[.55,-.06,.1,.4],[-.55,-.08,-.05,.38],[.2,.22,-.08,.36],[-.22,.15,.12,.3],[1,-.14,0,.24],[-.96,-.16,.05,.22]])e.add($(a*i,t*i,n*i,r*i,1.12,.7,1,3),`#fbfaf5`,{id:36,mat:`cloud`,vary:.02})},(t,i)=>t.position.set(e+Math.sin(i*.19+a)*.6,n+Math.sin(i*.47+a)*.14,r));return yp(e,t,{R:bp,ground:Up,pitR:Bp,OUT:Ip,FLOOR:zp,damZ:Ep,MID:Sp,UP:wp,DOWN:Tp,RIVER:Dp,toPath:$u,inner:Vp,clearOf:f}),{foot:[8.6,8.6,0],under:1.2,over:1.7}}var Xp=e=>({id:e,mat:`lit`}),Zp=-.14,Qp=[-.47,0,.47];function $p(e,t,{power:[n,r],damZ:i}){let a=Math.cos(Zp),o=Math.sin(Zp),s=(e,t,i)=>G(n+e*a+i*o,.02+t,r-e*o+i*a);e.at(n,.02,r,{ry:Zp},()=>{e.add(J(1.46,.045,.79,0,.024,0),`#b9b2a4`,{id:40}),e.add(J(1.44,.5,.035,0,.29,-.37),`#58707f`,{id:41,vary:.05});for(let t of[-.715,.715])e.add(J(.035,.2,.76,t,.14,-.01),`#8c9aa4`,{id:42});for(let t of Qp){e.add(new bi(.17,32).translate(t,.235,.085),`#146d8c`,Xp(43)),e.add(new qa(.172,.043,12,36).translate(t,.235,.12),`#2f86b8`,Xp(44));for(let n=0;n<10;n++){let r=n/10*Q;e.add($(.014,t+Math.cos(r)*.205,.235+Math.sin(r)*.205,.15),`#dfe8ee`,Xp(45))}e.add(J(.22,.04,.2,t,.055,.11),`#59636d`,{id:46}),e.add(Y(.022,.022,.16,t,.44,-.02,8),`#dde3e8`,{id:47,mat:`metal`}),e.add(Y(.125,.125,.14,t,.56,-.07,24),`#e08a2a`,Xp(48));for(let n of[.52,.6])e.add(new qa(.128,.012,6,28).rotateX(Math.PI/2).translate(t,n,-.07),`#7a3f16`,Xp(49));e.add(Y(.05,.095,.045,t,.655,-.07,18),`#cfd6dc`,Xp(45)),e.morph(1,`grow`,{at:[t,.56,-.07],phase:.5},()=>e.add(new qa(.133,.013,6,28).rotateX(Math.PI/2).translate(t,.56,-.07),`#ffe36a`,{id:50,mat:`emit`}))}let t=(t,n)=>{let r=Math.max(2,Math.round(t.distanceTo(n)/.115));for(let i=0;i<r;i+=1)e.morph(5,`grow`,{at:t.clone().lerp(n,(i+.3)/r).toArray(),phase:.55+i/r*.35},()=>e.add(X(t.clone().lerp(n,i/r),t.clone().lerp(n,(i+.6)/r),.0085,4),`#25c47e`,{id:51,mat:`emit`}))};for(let e of[-.75,.75]){for(let n of[-.41,.41])t(G(e,.03,n),G(e,.62,n));t(G(e,.62,-.41),G(e,.86,0)),t(G(e,.86,0),G(e,.62,.41))}t(G(-.75,.86,0),G(.75,.86,0)),t(G(-.75,.03,.41),G(.75,.03,.41))}),Qp.forEach((e,n)=>{let r=s(e,.235,.15);t.mover(e=>{e.add($(.043,0,0,.012,1,1,.9),`#e8492e`,Xp(53));for(let t=0;t<8;t++)e.add(J(.034,.11,.028,.012,.083,0,.009).rotateZ(t/8*Q),`#f4f8fa`,Xp(54));e.add(new qa(.137,.008,5,32),`#bfe9f6`,Xp(55))},(e,t,i)=>{e.position.copy(r),e.rotation.set(0,Zp,-t*(.35+4.6*W(.2,1,i[1]))-n,`YXZ`)},{ao:!1});let i=s(e,.84,-.07);t.mover(e=>e.add(qu([[.012,.12],[-.062,-.008],[-.008,-.004],[-.03,-.12],[.064,.026],[.006,.022],[.05,.12]],.026,.004),`#ffdc2e`,{id:56,mat:`emit`}),(e,t,r)=>{let a=W(.75,1,r[5])*(.82+Math.sin(t*7+n*2.2)*.22);e.visible=a>.01,e.position.copy(i).add(G(0,Math.sin(t*2.4+n)*.03,0)),e.rotation.y=Math.sin(t*1.7+n)*.5,e.scale.setScalar(Math.max(.001,a))},{ao:!1})}),t.mover(e=>{bd(e,{w:1.5,h:.62,d:.82,wall:`#ece3cf`,roof:`#a8483a`,chimney:!1,rise:.24,lit:!1});let t=(t,n,r,i,a,o,s)=>e.morph(1,`grow`,{at:[i,a,o],phase:s*.14},()=>e.add(J(t,n,r,i,a,o),`#ffc56e`,{id:45,mat:`emit`}));for(let[n,r]of[-.52,-.17,.17,.52].entries())e.add(J(.09,.34,.03,r,.28,-.42),`#33414f`,{id:9,mat:`glass`}),t(.095,.345,.036,r,.28,-.423,n);for(let[e,n]of[-.45,.45].entries())t(.152,.172,.042,n,.36,.41,e);t(.042,.172,.152,.75,.36,0,2)},(e,t,i)=>{let a=W(0,1,i[5]);e.visible=a<.97,e.position.set(n,.02+a*1.5,r),e.rotation.y=Zp,e.scale.setScalar(Math.max(.001,1-W(.3,.97,a)))}),Qp.forEach((n,r)=>{let a=s(n,.235,-.36),o=a.x-.02,c=G(o,.86,i(o)+.2),l=[c,G(o,.8,i(o)+.4),G(U(o,a.x,.7),.42,U(c.z,a.z,.72)),a];e.morph(1,`grow`,{at:c.toArray(),phase:r*.12},()=>{ad(e,l,.064,.064,`#7fa6c4`,{id:57,n:28,sides:12,vary:.05});let t=new Ni(l,!1,`catmullrom`,.4);for(let n of[.05,.34,.66,.94]){let r=t.getPointAt(n),i=t.getTangentAt(n);e.add(new qa(.068,.014,6,20).applyQuaternion(new Nt().setFromUnitVectors(G(0,0,1),i)).translate(r.x,r.y,r.z),`#46647c`,{id:58})}});let u=new Ni(l,!1,`catmullrom`,.4);for(let e=0;e<3;e++)t.mover(e=>e.add(new qa(.071,.016,6,20),`#8ff0ff`,{id:59,mat:`emit`}),(t,n,i)=>{let a=(n*.55+e/3+r*.13)%1;t.visible=i[1]>.9&&i[2]<.5,t.position.copy(u.getPointAt(a)),t.quaternion.setFromUnitVectors(G(0,0,1),u.getTangentAt(a)),t.scale.setScalar(Math.max(.001,W(0,.08,a)*W(1,.9,a)))},{ao:!1})});let c=s(-.75,.1,.2);e.morph(1,`grow`,{at:c.toArray(),phase:.55},()=>{e.add(X(G(c.x,.08,c.z-.11),G(.86,-.16,c.z+.03),.024,6),`#a99e8a`,{id:60}),e.add(X(G(c.x,.08,c.z+.11),G(.86,-.16,c.z+.25),.024,6),`#a99e8a`,{id:60}),hp(e,[[c.x,.085,c.z-.09],[c.x,.085,c.z+.09]],[[.82,-.2,c.z+.05],[.82,-.2,c.z+.23]],1,.35,4),gp(e,B(77),34,e=>[.7+e()*.22,-.42+e()*.08,c.z+.02+e()*.3],.05)}),lf(e,t,{x:1.2,y:.03,z:1.5,ry:.85,s:1.08},{phase:.4,vest:`#2f9a6a`,hat:`#f4f1e8`,tool:uf.paper,angle:e=>.06+Math.sin(e*1.1)*.05})}function em(e,t,{ground:n,axis:r,damZ:i,top:a,DOWN:o}){lf(e,t,{x:2.9,y:1.18,z:-2.64,ry:-Math.PI/2-.3,s:.92},{ch:2,phase:.55,vest:`#e8c21c`,hat:`#d8483a`,angle:e=>2.05+Math.sin(e*6)*.35}),t.mover(e=>{e.add(qu([[-.46,.13],[.54,.13],[.36,-.04],[-.38,-.04]],.34,.035),`#8a5a2e`,Xp(61)),e.add(J(.2,.17,.22,.02,.2,0,.025),`#c0432f`,Xp(62)),e.add(J(.14,.12,.16,.06,.34,0,.02),`#e8d9b0`,Xp(63)),e.add($(.09,.28,.2,.03,1,.85,1),`#d8caa4`,Xp(63)),e.at(-.28,.09,0,{s:.74},()=>Jd(e,{vest:`#3d6fb0`,hat:`#7a4a24`})),e.add(X(G(-.2,.36,.1),G(-.62,-.02,.36),.014,6),`#b07c45`,Xp(64))},(e,t,n)=>{let r=W(.55,.9,n[2]);e.visible=r>.01,e.position.set(1.7+Math.sin(t*.24)*.32,a+.045+Math.sin(t*1.9)*.014,-2.14+Math.cos(t*.24)*.1),e.rotation.set(Math.sin(t*1.6)*.05,.3+Math.sin(t*.24)*.2,0,`YXZ`),e.scale.setScalar(Math.max(.001,r))}),[[2.62,-1.7,0],[3.35,-1.55,1],[2.35,-2.75,2],[.9,-1.9,3]].forEach(([e,n,r])=>{t.mover(e=>{if(r===1)e.add(Y(.09,.09,.2,0,0,0,14).rotateZ(1.45),`#9a6a38`,Xp(65));else for(let t=0;t<3;t++)e.add(J(.34-t*.05,.03,.062,t*.04,0,t*.082-.08,.008),t%2?`#c79558`:`#a9763e`,Xp(65))},(t,i,o)=>{let s=W(.7,1,o[2]);t.visible=s>.01,t.position.set(e+Math.sin(i*.3+r)*.1,a+.022+Math.sin(i*2+r*2)*.012,n+Math.cos(i*.23+r)*.08),t.rotation.set(Math.sin(i*1.4+r)*.07,r*1.3+i*.07,0,`YXZ`),t.scale.setScalar(Math.max(.001,s))},{ao:!1})});let s=B(907);[[1,1.3],[-1,1.62],[1,2.05],[-1,2.45],[1,2.7],[-1,3.3],[1,3.5]].forEach(([e,i],a)=>{let c=r(i)+e*.99,l=Math.max(n(c,i),o-.2)+.065,u=s()*Q;t.mover(e=>Ld(e,[`#d9a05a`,`#c98a8a`,`#d8b86a`][a%3],{s:.86,stripe:`#e8e0cc`}),(e,t,n)=>{let r=Math.max(0,Math.sin(t*1.5+a*2.3))**3;e.visible=n[2]>.6,e.position.set(c,l+r*Math.abs(Math.sin(t*17+a))*.13,i),e.rotation.set(Math.PI/2+Math.sin(t*19+a)*r*.6,u+Math.sin(t*11)*r*.4,0,`YXZ`),e.scale.setScalar(Math.max(.001,W(.6,1,n[2])))},{ao:!1})});for(let t=0;t<30;t++){let i=t%2?1:-1,a=.9+s()*3.1,c=r(a)+i*(.9+s()*.26),l=s()*Q,u=[c,n(c,a),a],d=[];for(let e=0;e<4;e++)d.push(G(c,Math.max(n(c,a),o-.22)+.018,a)),l+=(s()-.5)*1.8,c+=Math.cos(l)*.085,a+=Math.sin(l)*.085;e.morph(2,`grow`,{at:u,phase:.35+s()*.55},()=>ad(e,d,.019,.004,`#2a1c10`,{id:66,n:10,sides:4,flatten:.5}))}let c=2.9,l=r(c)+1.34;lf(e,t,{x:l,y:n(l,c)-.02,z:c,ry:Math.PI-.25,s:1.16},{ch:2,phase:.5,vest:`#7a6a4a`,hat:`#c9b48a`,tool:uf.angling,angle:e=>-.12+Math.sin(e*.8)*.05})}function tm(e,t,{ground:n,DOWN:r}){let i=(e,t)=>n(e,t)-.02;lf(e,t,{x:-2.28,y:i(-2.28,.28),z:.28,ry:.12,s:1.16},{ch:3,phase:.4,vest:`#2f9a6a`,hat:`#f4f1e8`,tool:uf.paper,angle:e=>.08+Math.sin(e*1.3)*.06});let a=-2.78,o=.72,s=i(a,o);e.morph(3,`grow`,{at:[a,s,o],phase:.3},()=>e.at(a,s,o,{ry:.28},()=>{for(let t of[-.2,.2])e.add(J(.04,.42,.04,t,.2,0),`#7a5532`,{id:61});e.add(J(.56,.32,.04,0,.5,0,.012),`#1f6fa8`,Xp(62)),e.at(.02,.5,.04,{},()=>Ld(e,`#ffb12e`,{s:.92}))}));for(let e=0;e<3;e++)t.mover(t=>Ld(t,[`#ff8a1e`,`#ffd02e`,`#f2452e`][e],{s:.9}),(t,n,i)=>{let a=(n*.45+e/3)%1;t.visible=i[3]>.75&&a<.72;let o=a/.72;t.position.set(U(-.38+e*.08,-.9,o),U(r-.12,r+.1,o)+Math.sin(Math.PI*o)*.34,U(1.32-e*.12,.82,o)),t.rotation.set(0,Math.atan2(.5,-.52),Math.cos(Math.PI*o)*.8,`YXZ`),t.scale.setScalar(Math.max(.001,W(0,.12,o)*W(1,.86,o)))},{ao:!1});for(let e=0;e<6;e++){let n=-2.3+e*.205+.08;t.mover(e=>{for(let t=0;t<9;t++)e.add($(.019,n,0,1.42+t*.23,1,1.6,1,1),`#b5f0ff`,{id:59,mat:`emit`})},(t,n,r)=>{let i=(n*1.25+e*.37)%1;t.visible=r[3]>.85,t.position.y=.215-i*i*.13},{ao:!1})}let c=-1.96,l=3.68;lf(e,t,{x:c,y:i(c,l),z:l,ry:Math.PI/2-.2,s:1.14},{ch:3,phase:.45,vest:`#d9892a`,hat:`#e8c86a`,tool:uf.shovel,angle:e=>-.05+Math.sin(e*2)*.2});let u=-2.36,d=1.24,f=i(u,d);e.morph(3,`grow`,{at:[u,f,d],phase:.2},()=>{e.add(Y(.045,.045,.34,u,f+.15,d,10),`#2f86b8`,Xp(63)),e.add(X(G(u,.14,d),G(-2.2,.14,1.26),.022,7),`#25272d`,{id:64})}),t.mover(e=>{e.add(new qa(.095,.017,7,26).rotateX(Math.PI/2),`#e8392a`,Xp(65));for(let t=0;t<3;t++)e.add(J(.19,.014,.014).rotateY(t/3*Math.PI),`#e8392a`,Xp(65))},(e,t,n)=>{let r=W(.5,.8,n[3]);e.visible=r>.01,e.position.set(u,f+.345,d),e.rotation.y=Math.sin(t*1.2)*1.4,e.scale.setScalar(Math.max(.001,r))},{ao:!1})}function nm(e,t,n){$p(e,t,n),em(e,t,n),tm(e,t,n)}var rm=ed(5.3,.42,8),im=-.46,am=-1,om=(e,t,n,r,i,a,o=.2)=>W(n-o,n+o,e)*W(r+o,r-o,e)*W(i-o,i+o,t)*W(a+o,a-o,t),sm=(e,t)=>om(e,t,-2.45,-1.15,1.15,3.45,.16),cm=(e,t)=>om(e,t,2.6,3.55,-2.98,-1.82,.18),lm=[2.15,.85],um=e=>Math.sin(e*.55+.4)*.42-.2,dm=e=>-.35-.8*Math.sin(Math.PI*Math.min(1,Math.max(0,(e-um(-.5)+3.7)/7.4))),fm=(e,t)=>rm(Math.atan2(t,e))-Math.hypot(e,t);function pm(e,t){let n=Math.abs(e-um(t)),r=t<dm(e),i=r?2.75:2.3+W(.5,4,t)*.8,a=W(i,i+2.2,n+(q(e*.9,t*.9)-.5)*1.1),o=1.9+q(e*.75+3,t*.75)*2.7-W(.8,4.8,t)*1.65,s;r?s=-1.35+W(1.7,i,n)*1.6:(s=U(-.86,.02+(K(e*2.2,t*2.2)-.5)*.12,W(.78,1.3,n)),Math.abs(e-lm[0])<1.15&&Math.abs(t-lm[1])<.85&&(s=Math.max(s,.02)));let c=W(-3.5,-4.8,t)*(1.5+q(e*1.1,t*1.1)*1.9),l=Math.max(U(s,Math.max(s,o),a),s+c);l+=(K(e*3.4,t*3.4)-.5)*.24*W(.25,1,l);let u=U(1.7,.1,W(-3.6,2.4,t))+Math.max(0,fm(e,t))*1.25;return l=l>u?u+(l-u)*.1:l,l=U(l,.71,cm(e,t)),l=U(l,.03,sm(e,t)),U(l,Math.max(l,1.14),W(-4.35,-4.95,t))}var mm=1.17,hm=e=>-.98+(e+.98)*mm,gm=new Xi([[5.3,-.98],[5.74,-1.42],[5.66,-2.3],[5.02,-3.32],[3.86,-4.36],[2.54,-5.34],[1.34,-6.28],[.52,-7.02],[.015,-7.46]].map(([e,t])=>new L(e,hm(t)))),_m=gm.getPoints(160),vm=e=>{for(let t=1;t<_m.length;t++)if(_m[t].y<=e)return U(_m[t-1].x,_m[t].x,(e-_m[t-1].y)/(_m[t].y-_m[t-1].y||1));return 0};function ym(e,t){let n=gm.getPoint(t),r=U(rm(e)/5.3,1,W(0,.28,t)),i=(Math.sin(e*5+n.y*2.3)*.06+(K(Math.cos(e)*3+n.y,Math.sin(e)*3-n.y)-.5)*.2)*W(.02,.2,t)*W(1,.8,t),a=Math.max(0,n.x*r+i);return G(Math.cos(e)*a,n.y,Math.sin(e)*a)}function bm(e,t,n,r,i,a){let o=new Float32Array(t*(n+1)*3),s=new Float32Array(t*(n+1)*3),c=[];for(let e=0;e<t;e++)for(let a=0;a<=n;a++){let c=r(e/t*Q,a/n),l=e*(n+1)+a,u=i(c,a/n);o.set([c.x,c.y,c.z],l*3),s.set([u.r,u.g,u.b],l*3)}for(let e=0;e<t;e++)for(let r=0;r<n;r++){let i=e*(n+1)+r,a=(e+1)%t*(n+1)+r;c.push(i,a,a+1,i,a+1,i+1)}let l=new Fr;l.setAttribute(`position`,new br(o,3)),l.setAttribute(`color`,new br(s,3)),l.setIndex(c),l.computeVertexNormals();for(let t of a)e.add(l.clone(),null,{id:29,mat:t})}var xm=e=>{let t=W(-.9,-8.4,e);return t<.45?H(V(`#63d2d4`),V(`#1c8aaa`),t/.45):H(V(`#1c8aaa`),V(`#0a3a60`),(t-.45)/.55)};function Sm(e,t){let n=B(23);bm(e,220,90,ym,e=>xm(e.y+(K(e.x*.8,e.z*.8)-.5)*.5),[`dropIn`,`drop`]);for(let t=0;t<20;t++){let t=n()*Q,r=1.4+n()*3.2,i=Math.cos(t)*r,a=Math.sin(t)*r,o=.5+n()*1.25;ad(e,[G(i,-.95,a),G(i+(n()-.5)*.4,-1.05-o*.5,a+(n()-.5)*.4),G(i+(n()-.5)*.7,-1.1-o,a+(n()-.5)*.7)],.055+n()*.045,.006,`#8a6844`,{id:4,mat:`lit`,n:16,sides:5})}for(let t=0;t<38;t++){let r=n()*Q,i=Math.sqrt(n())*1.25,a=.1+n()*.16;e.add(Z(a,t*2.7,0,1,.7,1).translate(Math.cos(r)*i,-7.24+n()*.14+i*.17,Math.sin(r)*i),n()>.5?`#c9b48a`:`#8f9a8c`,{id:30,mat:`lit`,vary:.3})}for(let t=0;t<24;t++){let r=n()*Q,i=Math.sqrt(n())*1.15,a=Math.cos(r)*i,o=Math.sin(r)*i,s=1+n()*1.85,c=.25+n()*.5,l=n()*6;ad(e,[0,.33,.66,1].map(e=>G(a*(1+e*c*1.6)+Math.sin(e*5+l)*.16*e,-7.2+e*s,o*(1+e*c*1.6)+Math.cos(e*4+l)*.16*e)),.085+n()*.04,.012,[`#3f8f4a`,`#6fb04a`,`#2e7a62`,`#a8bc4e`][t%4],{id:2,mat:`lit`,n:18,sides:6,flatten:1})}for(let[t,r,i]of[[.8,-5.55,`#ff6a40`],[2.4,-5.35,`#ffae3c`],[1.5,-6.55,`#ee4a70`],[2,-6.1,`#b868e0`]]){let a=G(Math.cos(t)*(vm(r)-.55),r,Math.sin(t)*(vm(r)-.55));for(let t=0;t<7;t++){let t=a.clone().add(G((n()-.5)*.7,.28+n()*.5,(n()-.5)*.7));ad(e,[a,a.clone().lerp(t,.5).add(G((n()-.5)*.2,0,(n()-.5)*.2)),t],.085,.034,i,{id:33,mat:`lit`,n:8,sides:6}),e.add($(.055,t.x,t.y,t.z,1,1,1,1),i,{id:33,mat:`lit`})}}id(e,340,8,(e,t)=>{let n=e*Q,r=Math.cos(n)*rm(n),i=Math.sin(n)*rm(n);return G(r,U(pm(r,i),am,t),i)},e=>{let t=pm(e.x,e.z),n=Math.atan2(e.z,e.x)*5.3;return t>.85&&e.y>.25?H(V(`#84766a`),V(`#b3a28a`),q(n*.9,e.y*3.2)):e.y>t-.27?H(V(`#47301f`),V(`#6d482c`),K(n*5,e.y*12)):e.y>-.55+(K(n*.8,3)-.5)*.3?H(V(`#bd8a4e`),V(`#dcb070`),q(n,e.y*6)):H(V(`#98503a`),V(`#c07650`),q(n,e.y*6))},{id:21,mat:`rock`}),nd(e,rm,pm,(e,t,n,r)=>{let i=H(V(`#567428`),V(`#86a03a`),q(e*1.4,t*1.4)*1.6-.35),a=H(V(`#75675a`),V(`#b2a088`),q(e*2.3,n*3.4+t));return i=H(i,a,Math.max(W(.24,.5,1-r),W(1.9,2.6,n+(q(e*3,t*3)-.5)*.8))),i=H(i,V(`#f4f6f8`),W(2.92,3.3,n+(K(e*4,t*4)-.5)*.5)),t>=dm(e)&&n<-.2&&(i=H(V(`#55624f`),V(`#b3a37e`),W(-.62,-.24,n))),t<dm(e)&&n<.8200000000000001&&cm(e,t)<.5&&(i=H(V(`#3f5148`),V(`#b0a07c`),W(.2,.78,n))),sm(e,t)>.5&&(i=H(V(`#8a6038`),V(`#a57a48`),q(e*5,t*5))),i},{rings:86,spokes:270,flat:!0}),e.morph(2,`arrive`,{at:[0,-.34,0]},()=>rd(e,rm,pm,.96,(e,t)=>t<dm(e)-.08&&Math.abs(e-um(t))<3.8));let r=(e,t)=>t>=dm(e)+.45&&Math.abs(e-um(t))<2.2;e.morph(2,`depart`,{at:[0,-.22,0]},()=>rd(e,rm,pm,im,r)),e.morph(2,`arrive`,{at:[0,-.36,0]},()=>rd(e,rm,pm,-.66,r,{mat:`murk`})),ld(e,rm,pm,n,(e,t)=>pm(e,t)>-.1&&pm(e,t)<.9,420),vp(e,n,{mid:um(-.5),damZ:dm,DOWN:im,shut:2});let i=[];for(let e=.8;e<2.35;e+=.008)pm(Math.cos(e)*(rm(e)-.01),Math.sin(e)*(rm(e)-.01))<-.66&&i.push(e);let a=i.length?(i[0]+i[i.length-1])/2:0;i.length&&e.morph(2,`vanish`,{at:[Math.cos(a)*rm(a),-.66,Math.sin(a)*rm(a)]},()=>{let t=i[i.length-1],r=i[0],a=(e,t,n)=>{let r=t>am?rm(e)+n:Math.max(rm(e),vm(t))+n;return[Math.cos(e)*r,t,Math.sin(e)*r]},o=[[im,-.03,1],[-.5900000000000001,.15,.86],[-1,.24,.68],[-1.5,.2,.48],[-2.1,.17,.3],[-2.75,.15,.13],[-3.3,.13,0]];for(let n=1;n<o.length;n++){let[i,s,c]=o[n-1],[l,u,d]=o[n];for(let n=0;n<8;n++){let o=e=>U(t,r,e);hp(e,[a(o(n/8),i,s),a(o((n+1)/8),i,s)],[a(o(n/8),l,u),a(o((n+1)/8),l,u)],c,d,1)}}gp(e,n,80,e=>{let n=U(t,r,e()),i=e(),o=-3.1+i*i*.7;return a(n,o,.1+e()*.3)},.07)}),e.at(lm[0],.02,lm[1],{ry:-.14},()=>{for(let t=0;t<3;t++){e.add(J(.24,.24,.24,-.4+t*.4,.12,.76,.03),`#8b949d`,{id:8,mat:`metal`});for(let n of[-.06,.06])e.add(Y(.02,.02,.18,-.4+t*.4+n,.33,.76,6),`#4e7c86`,{id:51})}}),Ed(e,[[1.35,1.95],[3.25,1.75],[3.35,.75]],pm);let o=[3.5,2.5],s=[4.35,-.35],c=pm(...o),l=pm(...s);e.at(o[0],c,o[1],{ry:.5},()=>wd(e,2.25)),e.at(s[0],l-.05,s[1],{ry:.15,s:.8},()=>wd(e,2));let u=[];for(let t of[-.4,.4]){let n=new Qi;u.push(n);let r=G(2.46+t*.14,.45,1.66),i=G(o[0]+Math.sin(.5)*t,c+1.86,o[1]+Math.cos(.5)*t),a=G(s[0]+t*.1,l+1.36,s[1]+t*.8);for(let[t,o]of[[r,i],[i,a]]){let r=t.clone().lerp(o,.5);r.y-=.2,e.add(Ku([t,r,o],.012,24,4),`#2b2f36`,{id:53}),n.add(new Ni([t,r,o],!1,`catmullrom`,.2))}}e.morph(2,`arrive`,{at:[0,-.34,0]},()=>e.at(-.75,.98,-2.55,{ry:.5},()=>{e.add(qu([[-.3,.09],[.36,.09],[.25,-.03],[-.25,-.03]],.2,.025),`#c8402f`,{id:59}),e.add(Y(.012,.012,.56,0,.36,0,6),`#7a5532`,{id:52}),e.add(qu([[.025,.62],[.025,.14],[.28,.16]],.012,.003),`#fbf7ec`,{id:58}),e.add(qu([[-.025,.54],[-.025,.16],[-.22,.17]],.012,.003),`#f0e8d6`,{id:58})}));for(let[t,n,r,i]of[[2.98,-2.64,-.55,1],[3.12,-2.08,-.25,.86]])e.at(t,.7,n,{ry:r,s:i},()=>bd(e,{w:.54,h:.3,d:.4,rise:.21,lit:!1,roof:`#b4482f`}));for(let t=0;t<6;t++){let n=-2.3+t*.205;e.add(J(.12,.05,2.04,n,.05,2.32,.02),`#6d4a2e`,{id:63});for(let r=0;r<13;r++){let i=1.36+r*.16;e.morph(1,`grow`,{at:[n,.07,i],phase:r/18+t*.03},()=>e.add(Z(.068,t*13+r,0,.9,1.15,.9).translate(n,.12,i),r%3?`#74a232`:`#97bf44`,{id:2,vary:.3}))}e.morph(3,`grow`,{at:[n+.08,.13,1.27],phase:t/12},()=>e.add(J(.022,.022,2.04,n+.08,.135,2.29),`#25272d`,{id:64}));for(let t=0;t<9;t++){let r=1.42+t*.23;e.morph(3,`grow`,{at:[n+.08,.12,r],phase:.25+t/14},()=>e.add($(.03,n+.08,.115,r,1,1.35,1,1),`#7fe6ff`,{id:29,mat:`emit`}))}}e.morph(3,`grow`,{at:[-1,.13,1.27]},()=>e.add(J(1.4,.035,.035,-1.69,.14,1.26),`#25272d`,{id:64}));for(let t of[-.075,.075])e.add(J(1.5,.06,.04,-1.7,.05,1.09+t),`#8d7a5c`,{id:62});e.morph(1,`grow`,{at:[-.95,.06,1.09]},()=>e.add(J(1.5,.02,.11,-1.7,.062,1.09),`#ffffff`,{id:3,mat:`water`})),e.add(J(.2,.17,.2,-.95,.09,1.09,.03),`#2f6f9a`,{id:8,mat:`metal`});let d=new Ni([G(-1.8,0,-.6),G(-1.76,0,-.18),G(-1.6,0,.22),G(-1.32,0,.55),G(-.92,0,.76)]),f=Array.from({length:9},(e,t)=>{let n=t/8,r=d.getPointAt(n),i=d.getTangentAt(n);return{x:r.x,y:.66-n*1.1,z:r.z,ry:Math.atan2(i.x,i.z)}});f.forEach((t,r)=>{let i=Math.min(pm(t.x,t.z),t.y-.1)-.12;e.morph(3,`grow`,{at:[t.x,i,t.z],phase:(8-r)/12},()=>e.at(t.x,0,t.z,{ry:t.ry},()=>{e.add(J(.46,t.y-i,.2,0,(t.y+i)/2,0),`#cfc7b5`,{id:54});for(let n of[-1,1])e.add(J(.065,.14,.215,n*.235,t.y+.06,0,.012),`#efe8d8`,{id:55});e.add(J(.4,.075,.035,0,t.y+.025,.088),`#a99e8a`,{id:54}),e.add(J(.4,.02,.185,0,t.y+.048,-.01),`#ffffff`,{id:3,mat:`water`}),gp(e,n,5,e=>[(e()-.5)*.34,t.y+.06,.1+e()*.06],.035)}))});for(let e=0;e<3;e++)t.mover(t=>Ld(t,[`#ff8a1e`,`#ffd02e`,`#f2452e`][e],{s:.82}),(t,n,r)=>{let i=(n*.1+e/3)%1*8,a=Math.floor(i),o=i-a,s=f[8-a],c=f[Math.max(0,7-a)],l=W(.4,.95,o);t.position.set(U(s.x,c.x,l),U(s.y,c.y,l)+.13+Math.sin(Math.PI*l)*.22,U(s.z,c.z,l)),t.rotation.set(0,Math.atan2(-(c.z-s.z),c.x-s.x),Math.cos(Math.PI*l)*.6*Math.sin(Math.PI*l)*2,`YXZ`),t.visible=r[3]>.6,t.scale.setScalar(W(.6,1,r[3])*W(0,.4,i)*W(8,7.6,i)+.001)},{ao:!1});for(let e=0;e<4;e++){let n=um(-.5)+[-.66,-.2,.26,.7][e];t.mover(t=>Ld(t,[`#ff8a1e`,`#f2452e`,`#ffd02e`,`#ff8a1e`][e],{s:1.35}),(t,r,i)=>{let a=(r*.52+e*.29)%1,o=Math.sin(Math.PI*a);t.position.set(n+Math.sin(e*2.7)*.06,-.72+o*.68,dm(n)+.78+(1-o)*.7),t.rotation.set(0,Math.PI/2+Math.sin(e*5.1)*.25,Math.cos(Math.PI*a)*.85,`YXZ`),t.visible=i[2]>.05,t.scale.setScalar(Math.max(.001,W(.2,1,i[2])))},{ao:!1})}for(let e=0;e<6;e++)t.mover(e=>e.add($(.07,0,0,0,1,1,1,1),`#ffd560`,{id:94,mat:`emit`}),(t,n,r)=>{let i=(n*.3+Math.floor(e/2)/3+e%2*.12)%1;t.position.copy(u[e%2].getPointAt(i)),t.visible=r[1]>.05,t.scale.setScalar(Math.max(.001,r[1]*W(0,.06,i)*W(1,.94,i)))},{ao:!1});let p=(e,t)=>{let n=pm(e,t),r=Math.hypot(pm(e+.2,t)-n,pm(e,t+.2)-n),i=t-dm(e);return n>(i<0?.74:-.08)&&n<2.45&&r<.36&&(Math.abs(i)>.75||Math.abs(e-um(t))>3.5)&&!(Math.abs(e-lm[0])<1.3&&t>-.1&&t<2.1)&&Math.hypot(e-o[0],t-o[1])>.7&&Math.hypot(e-s[0],t-s[1])>.55&&sm(e,t)<.05&&om(e,t,-2.6,-.8,.6,3.7)<.1&&om(e,t,-2.2,-1.2,-1,.8)<.1&&om(e,t,2.5,3.65,-3.05,-1.5)<.1},m=(e,t)=>t>dm(e)&&Math.abs(e-um(t))<(t>3?1.55:2);for(let[t,r]of cd(n,rm,100,.43,(e,t)=>p(e,t)&&!m(e,t),.2,12e3))Yu(e,t,pm(t,r)-.07,r,.55+n()*.72,n,{tone:n()});for(let[t,r]of cd(n,rm,44,.33,p,.14))Zu(e,t,pm(t,r)-.04,r,.07+n()*.08,n);for(let[t,r]of cd(n,rm,120,.19,(e,t)=>p(e,t)&&pm(e,t)<.5,.08))Qu(e,t,pm(t,r),r,n);for(let t=0;t<70;t++){let r=U(.35,5,n()),i=um(r)+(n()>.5?1:-1)*(.72+n()*.42),a=.05+n()*n()*.2;fm(i,r)>.2&&e.add(Z(a,t*5.3,0).translate(i,pm(i,r)+a*.2,r),n()>.5?`#8f877a`:`#b2a996`,{id:30,vary:.25})}let h=(e,t,n)=>n<dm(e)-.12&&t<2.4&&pm(e,n)<.96+.16;e.paint(2,`#857357`,(e,t,n,r)=>r===2&&h(e,t,n)?K(e*3,n*3)*.7:-1,{mat:`leaf`}),e.paint(2,`#857357`,(e,t,n,r)=>r===2&&h(e,t,n)?K(e*3,n*3)*.7:-1),e.paint(2,`#8f7650`,(e,t,n,r)=>r===1&&n>dm(e)+.35&&t>-.8&&t<-.32&&Math.abs(e-um(n))<2?K(e*4,n*4)*.6:-1,{vary:.3}),[{y:-2.45,inset:.74,speed:.16,kinds:[[`#ff8a1e`,2.4],[`#ffd02e`,1.8],[`#ff8a1e`,2],[`#f2452e`,2.2],[`#ffd02e`,1.7],[`#ff5f8c`,1.7]]},{y:-4.05,inset:.82,speed:-.12,kinds:[[`#ff5f8c`,2.1],[`#f2452e`,2.6],[`#ffd02e`,1.7],[`#ff8a1e`,2],[`#ffd02e`,2.2]]},{y:-5.45,inset:.78,speed:.21,kinds:[[`#ffd02e`,1.7],[`#ffd02e`,1.35],[`#ff8a1e`,1.55]]}].forEach((e,n)=>{t.mover(t=>{e.kinds.forEach(([r,i],a)=>{let o=a/e.kinds.length*Q+n*.9+a%2*.35,s=e.y+Math.sin(a*2.4+n)*.34,c=vm(s)-e.inset-a%3*.16,l=e.speed>0?-Math.PI/2:Math.PI/2;t.at(Math.cos(o)*c,s,Math.sin(o)*c,{ry:-o+l,rz:Math.sin(a*1.7)*.14},()=>Ld(t,r,{s:i}))})},(t,r)=>{t.rotation.y=-r*e.speed,t.position.y=Math.sin(r*.9+n*2)*.09})});for(let e=0;e<4;e++)t.mover(t=>{let n=e*1.7+.5;for(let e=0;e<6;e++)t.add(new Va(.045+e*7%4*.018,2).translate(Math.cos(n)*1.05+Math.sin(e*2.7)*.2,e*.27,Math.sin(n)*1.05+Math.cos(e*3.1)*.2),`#eaffff`,{id:29,mat:`mist`})},(t,n)=>{let r=(n*.17+e*.27)%1;t.position.y=-6.8+r*4,t.scale.set(.75+r*.5,1,.75+r*.5)});let g=(e,t)=>{let n=new Xi([[.001,-.3],[.17,-.26],[.25,-.1],[.2,.06],[.09,.22],[.001,.44]].map(([e,n])=>new L(e*t,n*t)));bm(e,30,24,(e,t)=>{let r=n.getPoint(1-t);return G(Math.cos(e)*r.x,r.y,Math.sin(e)*r.x)},e=>H(V(`#8fe4e4`),V(`#2a97b8`),W(.4,-.3,e.y/t)),[`dropIn`,`drop`])};for(let[e,n,r,i]of[[.05,.05,1.25,0],[.55,.5,.65,.42],[-.5,.2,.5,.73]])t.mover(e=>g(e,r),(t,r)=>{let a=(r*.26+i)%1;t.position.set(e,-8.75-a*a*1.35,n),t.scale.setScalar(Math.min(1,a*6)*(1-W(.86,1,a)))});return nm(e,t,{ground:pm,axis:um,damZ:dm,power:lm,top:.96,DOWN:im}),{foot:[5.9,5.9,0]}}var Cm=e=>({id:e,mat:`lit`}),wm=[`#f2c23a`,`#e5a926`,`#ffd75c`];function Tm(e,t,{deck:n,combineX:r,slope:i}){let a=-3.7,o=new Nt().setFromEuler(new mn(0,Math.PI+.05,-i(a,1.8),`YZX`)),s=G(-1,1.36,-1.06).multiplyScalar(1.06).applyQuaternion(o).add(G(a,n(a,1.8)+.01,1.8)),c=s.z,l=s.x-a,u=(e,t)=>{let a=r(t)+l,o=W(.02,.4,t[1]);return e.visible=o>.01,e.position.set(a,n(a,c)+.005,c),e.rotation.z=i(a,c),o};t.mover(e=>{e.add(J(.76,.05,.4,0,.2,0),`#2c5f8a`,{id:83});for(let t of[-.2,.2])e.add(J(.78,.18,.035,0,.31,t,.01),`#3d86bd`,{id:84});for(let t of[-.38,.38])e.add(J(.035,.18,.43,t,.31,0,.01),`#3d86bd`,{id:85});for(let t of[-.2,.2])for(let n of[-.23,.23])e.add(Wu(.1,.075,t,.1,n,18),`#1b1c20`,{id:7}),e.add(Wu(.045,.085,t,.1,n,10),`#e7b21d`,{id:8});e.add(X(G(-.38,.2,0),G(-.6,.22,0),.022,6),`#2b2f36`,{id:7}),e.at(-.94,0,0,{ry:Math.PI,s:.78},()=>xd(e,`#2f7d4a`))},(e,t,n)=>e.scale.setScalar(Math.max(.001,u(e,n)))),t.mover(e=>{e.add(new Ka(.34,24,10,0,Q,0,Math.PI/2).scale(1,.55,.53),`#eab52e`,Cm(86));let t=B(61);for(let n=0;n<40;n++){let r=t()*Q,i=t()*.3;e.add($(.022,Math.cos(r)*i,(1-i/.34)*.19,Math.sin(r)*i*.55,1,.8,1,0),wm[n%3],Cm(87))}},(e,t,n)=>{let r=u(e,n);e.position.y+=.26,e.scale.set(Math.max(.001,r),Math.max(.001,W(.5,1,n[1])*(.92+Math.sin(t*.7)*.08)),Math.max(.001,r))},{ao:!1});let d=s,f=G(s.x+.02,n(s.x,c)+.4,c),p=e=>({k:W(.9,1,e[1])});df(t,d,f,{n:17,r:.034,colour:`#f6c53a`,id:88,speed:4.6,wobble:.018,at:p}),df(t,G(d.x+.03,d.y-.02,d.z+.025),G(f.x+.07,f.y,f.z+.04),{n:14,r:.024,colour:`#ffdc6a`,id:87,speed:5.4,wobble:.03,at:p}),ff(t,18,{rate:1.25,from:.93,make:(e,t)=>e.add(J(.09,.012,.016),t%3?`#f0d074`:`#cfa845`,Cm(89)),place:(e,t,r)=>{let i=r*7%13/13-.5;e.position.set(-5.08+t*(.1+r*3%5/8),n(-5,1.8)+.32+t*.95-t*t*.85,1.8+i*1.55+i*t*.4),e.rotation.set(t*6+r,t*8+r,t*5)}});let m=-1.72,h=.9;lf(e,t,{x:m,y:n(m,h)-.015,z:h,ry:Math.PI+.12,s:1.18},{phase:.5,vest:`#c23a2a`,hat:`#e8c86a`,tool:uf.fork,angle:e=>.12+Math.sin(e*2.1)*.34});let g=-1.38,_=2.18;lf(e,t,{x:g,y:n(g,_)-.015,z:_,ry:Math.PI-.55,s:1.14},{phase:.65,vest:`#2f7fb0`,hat:`#e8c86a`,angle:e=>1.85+Math.sin(e*4.2)*.3});for(let[t,r,i,a]of[[-1.28,.62,.3,0],[-1.36,.92,1.2,1],[-1.45,1.66,2.2,2]]){let o=n(t,r);e.morph(1,`grow`,{at:[t,o,r],phase:.55+a*.12},()=>e.at(t,o,r,{ry:i},()=>{e.add($(.12,0,.12,0,1,1.2,.85),`#d8c497`,{id:82}),e.add(Y(.032,.058,.07,0,.27,0,10),`#c3ac7c`,{id:82}),e.add(new qa(.043,.01,5,16).rotateX(Math.PI/2).translate(0,.255,0),`#8a4a2a`,{id:81})}))}}function Em(e,t,{deck:n,CANAL:r,salt:i,when:a}){let o=e=>new Ni(e.map(([e,t])=>G(e,0,t))),s=o([[-1.42,-1.9],[-2.15,-2.4],[-3,-2.5],[-3.85,-2.3],[-4.7,-2.66],[-5.35,-2.5],[-5.9,-2.66]]),c=(e,t)=>n(e,t)+.012;vf(e,s,c,{ch:2,w0:.07,w1:.21,edge:`#c89c64`,core:`#1c0f07`,N:18,from:.15,seed:14}),vf(e,o([[-1.95,-.8],[-1.78,-1.55],[-2.05,-2],[-2.3,-2.4]]),c,{ch:2,w0:.035,w1:.1,edge:`#c89c64`,core:`#251409`,N:8,from:.35,span:.35,seed:15}),vf(e,o([[-4.25,-.75],[-3.95,-1.35],[-4.4,-1.85],[-4.62,-2.6]]),c,{ch:2,w0:.035,w1:.11,edge:`#c89c64`,core:`#251409`,N:9,from:.4,span:.35,seed:16});let l=-2.66;ff(t,26,{ch:2,rate:.55,from:.7,make:(e,t)=>e.add(Z(.04+t%4*.016,t*3.1,0),[`#7a4e28`,`#9c6c3c`,`#c89c64`][t%3],Cm(81)),place:(e,t,r)=>{let i=r*7%11/11-.5;e.position.set(-6.01-t*(.35+r*3%5/14),n(-5.93,l)+.04-t*t*2.3,l+i*(.22+t*.55)),e.rotation.set(t*7+r,t*5,0)}});let u=B(149);for(let t=0,o=0;t<700&&o<85;t++){let s=U(-4.85,-1.2,u()),c=t%4==0?r(s)+(u()>.5?1:-1)*(.25+u()*.3):U(-3.05,-.45,u());if(!i(s,c))continue;o++;let l=n(s,c);e.morph(2,`grow`,{at:[s,l,c],phase:a(s,c)},()=>{for(let t=0;t<3;t++){let n=.022+u()*.032;e.add(new Ua(n,0).scale(.8,1.5,.8).rotateZ((u()-.5)*1.1).translate(s+(u()-.5)*.13,l+n*.8,c+(u()-.5)*.13),t?`#f6f2e8`:`#ffffff`,{id:80})}})}let d={x:-1.42,y:n(-1.42,-.7)-.015,z:-.7,ry:Math.PI+.2,s:1.2};lf(e,t,d,{ch:2,phase:.35,vest:`#f2f0e6`,hat:`#f2f0e6`,tool:uf.wand,angle:e=>-.04+Math.sin(e*1.3)*.12,body:()=>{e.add(Y(.07,.07,.21,-.14,.36,0,14),`#e8cf1c`,{id:78,mat:`lit`}),e.add(Y(.028,.028,.03,-.14,.48,0,10),`#30343c`,{id:79,mat:`lit`}),e.add(J(.07,.04,.075,.066,.473,0,.012),`#3a4048`,{id:79,mat:`lit`})}});let f=cf(d,-.04,[.45,-.087]),p=Math.cos(d.ry),m=-Math.sin(d.ry);ff(t,14,{ch:2,rate:.75,from:.75,make:(e,t)=>e.add($(.055+t%3*.012,0,0,0,1.2,.85,1.2,1),t%2?`#bfe04a`:`#dcee86`,{id:74,mat:`dust`}),place:(e,t,n)=>{let r=(n*5%9/9-.5)*t*.7;e.position.set(f.x+p*t*.95-m*r,f.y-t*t*.42+Math.sin(n*3)*t*.1,f.z+m*t*.95+p*r),e.scale.setScalar(Math.max(.001,(.25+t*1.35)*W(1,.75,t)))}}),e.morph(2,`grow`,{at:[.32,n(.32,-.66),-.66],phase:.55},()=>{ad(e,[[.34,-.66],[.22,-.5],[.24,-.33],[.1,-.2],[.04,-.06]].map(([e,t])=>G(e,n(e,t)+.016,t)),.105,.05,`#9cc21e`,{id:77,n:20,sides:10,flatten:.16}),e.add(new Ka(.19,20,8,0,Q,0,Math.PI/2).scale(1.3,.09,1).translate(.35,n(.35,-.66),-.64),`#9cc21e`,{id:77})}),[-3.45,-2.5,-1.62,-.35,.72].forEach((e,i)=>{t.mover(e=>Ld(e,[`#d6dac4`,`#c2cbb0`,`#e2dccb`][i%3],{s:.62,stripe:`#9aa682`}),(t,a,o)=>{let s=e-(a*.025+i*.07)%.5,c=W(.65,1,o[2]);t.visible=c>.01,t.position.set(s,n(s,r(s))+.045+Math.sin(a*1.8+i)*.008,r(s)),t.rotation.set(Math.PI*.62+Math.sin(a+i)*.06,.15*Math.sin(i*2.7)+i*Math.PI,0,`YXZ`),t.scale.setScalar(Math.max(.001,c))},{ao:!1})})}function Dm(e,t,{deck:n,CANAL:r}){let i=-.5,a=.36,o=n(i,a);e.morph(3,`grow`,{at:[i,o,a],phase:.1},()=>{e.add(J(.27,.19,.22,i,o+.1,a,.03),`#2f86b8`,{id:76}),e.add(Y(.055,.055,.09,-.44,o+.23,a,12),`#d9dee3`,{id:75,mat:`metal`}),e.add(X(G(-.56,o+.08,.26),G(-.58,n(i,r(i))+.01,r(i)+.06),.035,8),`#25272d`,{id:74})});let s=[];for(let e=-.4;e<=3.12;e+=.22)s.push(G(e,n(e,.43)+.085,.43));e.morph(3,`grow`,{at:s[0].toArray(),phase:.2},()=>ad(e,s,.036,.036,`#2f86b8`,{id:73,n:60,sides:8,vary:.05})),t.mover(e=>{e.add(new qa(.105,.018,7,28),`#e8392a`,Cm(72));for(let t=0;t<3;t++)e.add(J(.21,.016,.016).rotateZ(t/3*Math.PI),`#e8392a`,Cm(72))},(e,t,n)=>{let r=W(.4,.75,n[3]);e.visible=r>.01,e.position.set(-.56,o+.17,.495),e.rotation.z=-t*3.2,e.scale.setScalar(Math.max(.001,r))},{ao:!1});let c=[];for(let e=-.47;e<3.1;e+=.469)for(let t=.52,n=0;t<3.15;t+=.43,n++)c.push([e+.13,t+.07,n]);for(let[t,r]of c)e.morph(3,`grow`,{at:[t,n(t,r),r],phase:.45+r/9},()=>e.add(new bi(.095,14).rotateX(-Math.PI/2).translate(t,n(t,r)+.016,r),`#2a180d`,{id:71,vary:.2}));for(let e=0;e<3;e++)t.mover(t=>{for(let[r,i,a]of c)a%3===e&&t.add($(.024,r,n(r,i),i,1,1.7,1,1),`#aeeeff`,{id:70,mat:`emit`})},(t,n,r)=>{let i=(n*1.2+e/3)%1;t.visible=r[3]>.85,t.position.y=.2-i*i*.18},{ao:!1});let l=1.31,u=2.8;lf(e,t,{x:l,y:n(l,u)-.015,z:u,ry:-.5,s:1.22},{ch:3,phase:.45,vest:`#d9892a`,hat:`#e8c86a`,tool:uf.paper,angle:e=>.1+Math.sin(e*1.2)*.07});let d=2.24,f=2.55,p=n(d,f);e.morph(3,`grow`,{at:[d,p,f],phase:.6},()=>{e.add(Y(.014,.014,.46,d,p+.23,f,8),`#d9dee3`,{id:69,mat:`metal`}),e.add(J(.13,.1,.06,d,p+.5,f,.015),`#f2efe4`,{id:68}),e.add($(.025,d,p+.51,2.586),`#4dff8a`,{id:67,mat:`emit`}),e.add(J(.19,.012,.12).rotateX(-.5).translate(d,p+.62,2.54),`#24405e`,{id:66,mat:`glass`})});for(let[t,[r,i]]of[[-.68,`#f7c21c`],[-1.12,`#4fa03c`],[-2.42,`#7fb7a0`],[-2.8,`#2f6b3a`]].entries()){let a=-1.2,o=n(a,r);e.morph(3,`grow`,{at:[a,o,r],phase:.3+t*.12},()=>e.at(a,o,r,{ry:.25},()=>{e.add(J(.035,.3,.035,0,.14,0),`#8a6238`,{id:65}),e.add(J(.24,.17,.035,0,.35,0,.012),`#f4ecd6`,{id:64}),e.add($(.052,0,.35,.02,1,1,.45),i,{id:63})}))}let m=-2.55,h=-1.5;t.mover(e=>{let t=.66;[`#f7c21c`,`#4fa03c`,`#58bfa0`,`#2f6b3a`].forEach((n,r)=>{let i=r/4*Q;e.add(new qa(t,.062,10,30,Q/4-.42).rotateZ(i).rotateX(-Math.PI/2),n,Cm(62-r));let a=i+Q/4-.34;e.add(new Si(.15,.24,12).rotateZ(a).rotateX(-Math.PI/2).translate(Math.cos(a)*t,0,-Math.sin(a)*t),n,Cm(62-r))})},(e,t,r)=>{let i=W(.8,1,r[3]);e.visible=i>.01,e.position.set(m,n(m,h)+1.24+Math.sin(t*1.1)*.05,h),e.rotation.set(.16,t*.55,0,`XYZ`),e.scale.setScalar(Math.max(.001,i))},{ao:!1})}function Om(e,t,n){Tm(e,t,n),Em(e,t,n),Dm(e,t,n)}var km=-5.9,Am=3.55,jm=4.25,Mm=.15,Nm=.98,Pm=1.08,Fm=.095,Im=Math.PI*2+.95,Lm=Pm*Im-Fm*Im*Im/2,Rm=9.45+Lm,zm=(e,t)=>.4*Math.sin(e*.52+.9)+.15*Math.sin(t*.72+.4)+.06*Math.sin(e*1.4-t*.9)-.1;function Bm(e,t){if(e<=9.45){let n=km+e,r=.05;return{p:G(n,zm(n,t),t),n:G(zm(n-r,t)-zm(n+r,t),r*2,zm(n,t-r)-zm(n,t+r)).normalize()}}let n=(Pm-Math.sqrt(Math.max(0,Pm*Pm-2*Fm*(e-9.45))))/Fm,r=Pm-Fm*n,i=zm(Am,t);return{p:G(Am+r*Math.sin(n),i+Pm-r*Math.cos(n),t),n:G(-Math.sin(n),Math.cos(n),0)}}var Vm=(e,t,n)=>{let{p:r,n:i}=Bm(e,t);return r.addScaledVector(i,n)},Hm=(e,t)=>zm(e,t)+Mm,Um=`#a52f26`,Wm=`#6e1f20`,Gm=`#f3e8cc`,Km=`#dc9b33`,qm=`#2f7277`,Jm=(e,t)=>V(e).multiplyScalar(.88+K(t.x*11,t.z*11+t.y*7)*.2),Ym=(e,t,n,r)=>(i,a,o=0)=>i>e+o&&i<t-o&&a>n+o&&a<r-o,Xm=Ym(-4.85,-1.2,.35,3.18),Zm=Ym(-4.85,-1.2,-3.18,-.4),Qm=Ym(-.62,3.2,.35,3.18),$m=Ym(-.62,3.2,-3.18,-.4),eh=e=>-.02+Math.sin(e*.9)*.1;function th(e,t){let n=B(41),r=(e,t)=>e>-4.94&&e<3.3&&Math.abs(t)<3.27;id(e,330,190,(e,t)=>Vm(e*Rm,U(-4.25,jm,t),Mm),(e,t,n)=>{let i=t*Rm,a=U(-4.25,jm,n),o=km+i,s=Math.min(jm-Math.abs(a),i);if(i>9.25||!r(o,a)){if(s<.13)return Jm(Gm,e);if(s<.24)return Jm(Wm,e);if(i>9.45+.12){let t=Math.floor((i-9.45)/.62);return Jm(Math.abs(a)<3.27?[Um,Gm,Um,qm,Um,Km][t%6]:Um,e)}return Math.max(Math.abs(a)-3.27,-4.94-o,o-3.3)<.1?Jm(Km,e):Jm(Um,e)}let c=H(V(`#6c8a2e`),V(`#97a842`),q(o*1.5,a*1.5)*1.6-.35);Xm(o,a)&&(c=o>-2.45?H(V(`#a97d2a`),V(`#c99d3c`),K(o*6,a*6)):H(V(`#cda24a`),V(`#f0cd7c`),W(.35,.65,Math.sin(a*15)*.5+.5))),Zm(o,a)&&(c=H(V(`#3d2718`),V(`#85572f`),Math.sin(a*17+Math.sin(o*.7)*.8)*.5+.4)),Qm(o,a)&&(c=H(V(`#4f3420`),V(`#86603a`),Math.cos(o*13.4)*.5+.38)),$m(o,a)&&(c=H(c,H(V(`#b09462`),V(`#cdb480`),K(o*6,a*6)),W(.4,.72,q(o*1.2+3,a*1.2))*.8));let l=Math.abs(a-eh(o));return l<.33&&(c=l<.22?V(`#2f8fa6`).multiplyScalar(.9+K(o*5,a*11)*.25):V(`#bfa878`)),c},{id:27,out:e=>i(e,1)}),id(e,240,60,(e,t)=>Vm(e*Rm,U(-4.25,jm,t),-.15),(e,t,n)=>{let r=t*Rm,i=U(-4.25,jm,n);if(jm-Math.abs(i)<.14)return Jm(Gm,e);if(jm-Math.abs(i)<Nm)return Jm(Um,e);let a=Math.floor(r/.62),o=Math.abs(r/.62%1-.5)*2;return Jm(a%2?Math.abs(Math.abs(i)-1.6)<o*.55?Km:Wm:Gm,e)},{id:23,out:e=>i(e,-1)});for(let t of[-1,1])id(e,420,4,(e,n)=>Vm(e*Rm,t*jm,U(-.15,Mm,n)),(e,t,n)=>Jm(n<.26?Um:n<.74?Gm:Um,e),{id:22,out:()=>G(0,0,t)});for(let t of[0,Rm])id(e,1,80,(e,n)=>Vm(t,U(-4.25,jm,n),U(-.15,Mm,e)),e=>Jm(Gm,e),{id:22,out:()=>t===0?G(-1,0,0):Bm(Rm-.01,0).p.clone().sub(Bm(Rm-.1,0).p)});function i(e,t){return e.x<=3.5599999999999996&&e.y<zm(Am,e.z)+.5?G(0,t,0):G(Am,zm(Am,e.z)+Pm,e.z).sub(e).multiplyScalar(t)}let a=(t,n,r,i,a=62)=>{ad(e,t.map(([e,t])=>Vm(e,t,.16799999999999998)),n,r,i,{id:a,n:Math.max(8,t.length*3),sides:6,flatten:.62,vary:.06})},o=t=>{for(let e of[-1,1]){let n=[[e*.012,-.31],[e*.014,-.13],[e*.016,0]];for(let t=0;t<=18;t++){let r=t/18,i=Math.PI-r*Math.PI*2.45,a=.2*(1-r*.72);n.push([e*(.215+Math.cos(i)*a),.12+Math.sin(i)*a])}a(n.map(([e,n])=>t(e,n)),.05,.018,Gm),a([[0,-.2],[e*.14,-.2],[e*.27,-.29]].map(([e,n])=>t(e,n)),.033,.012,Gm)}let[n,r]=t(0,-.35),{p:i,n:o}=Bm(n,r);e.add(new Ua(.075,0).scale(1,.4,1).translate(i.x+o.x*.16999999999999998,i.y+o.y*.16999999999999998,r),Km,{id:63})},s=(t,n,r,i)=>{let{p:a,n:o}=Bm(t,n),s=new Ua(r,0).scale(1,.38,1);s.applyQuaternion(new Nt().setFromUnitVectors(G(0,1,0),o)),e.add(s.translate(a.x+o.x*.16499999999999998,a.y+o.y*.16499999999999998,a.z+o.z*.16499999999999998),i,{id:63})},c=jm-Nm/2-.05;for(let e of[-1,1])for(let t=0;t<9;t++){let n=.62+t*1.04;if(n>9.149999999999999)continue;let r=t%2?-1:1;o((t,i)=>[n+t,e*(c+i*r*.98)]),s(n+.52,e*c,.14,Km),s(n+.52,e*c,.075,qm)}for(let e=0;e<6;e++){let t=-2.62+e*1.048,n=e%2?-1:1;o((e,r)=>[.55+r*n*.98,t+e]),e<5&&(s(.55,t+.52,.14,Km),s(.55,t+.52,.075,qm))}for(let e=0;e<5;e++){let t=10+e*.94;for(let n of[-1,1])o((r,i)=>[t+r*(.9-e*.07),n*(c+i*.98)]);s(t+.47,0,.3-e*.032,Gm),s(t+.47,0,.15-e*.016,qm)}for(let t of[-1,1]){let n=[];for(let e=0;e<=70;e++)n.push(Vm(8.85+e/70*(Lm+.55),t*4.262,0));ad(e,n,.042,.028,Km,{id:62,n:200,sides:6})}let l=(t,r,i,a,o=1)=>{e.add($(.085*o,t,r-.03,i,1,1,1,2),Km,{id:64}),e.add(new qa(.055*o,.022*o,6,14).rotateX(Math.PI/2).translate(t+a*.03,r-.12*o,i),qm,{id:64});for(let s=0;s<11;s++){let c=s/11*Math.PI*2,l=.07+n()*.07,u=(.55+n()*.22)*o;ad(e,[G(t+a*.02,r-.1*o,i),G(t+a*.12+Math.cos(c)*l*.7,r-u*.55,i+Math.sin(c)*l*.7),G(t+a*(.1+n()*.12)+Math.cos(c)*l,r-u,i+Math.sin(c)*l)],.026*o,.008,s%3==0?Gm:Um,{id:65,n:10,sides:4})}};for(let e=0;e<13;e++){let t=U(-4.07,4.07,e/12);l(-5.96,zm(km,t)-.03,t,-1,e===0||e===12?1.35:.95)}let u=new Si(.014,.34,3,1,!0).translate(0,.17,0),d=new Ua(.036,0).scale(.8,2.1,.8).translate(0,.37,0),f=(e,t)=>Vu((-e-2.65)/2.35-.1,0,.64)/.65+(t>2.6?.08:0);for(let t=-4.82;t<-2.45;t+=.117)for(let r=.42;r<3.15;r+=.117){let i=t+(n()-.5)*.08,a=r+(n()-.5)*.08;if(Math.abs(a-eh(i))<.38)continue;let o=.82+n()*.32+(K(i*1.4,a*1.4)-.5)*.35,s=Hm(i,a)-.02,c=a>.8,l=f(i,a),p=()=>e.at(i,s,a,{s:o,rz:(n()-.5)*.28+.07,rx:(n()-.5)*.22,ry:n()*3},()=>{e.add(u.clone(),`#cfa845`,{id:10,mat:`leaf`,vary:.25}),e.add(d.clone(),n()>.35?`#efc35a`:`#dca83e`,{id:10,mat:`leaf`,vary:.3})});c?(e.morph(1,`vanish`,{at:[i,s,a],phase:l},p),e.morph(1,`grow`,{at:[i,s,a],phase:Math.min(.99,l+.04)},()=>e.add(new Si(.024,.075,4,1,!0).translate(i,s+.05,a),`#d4ae55`,{id:10,mat:`leaf`,vary:.35}))):p()}for(let t=-2.36;t<-1.25;t+=.13)for(let n=.45;n<3.1;n+=.2)e.add(new Si(.022,.07,4,1,!0).translate(t,Hm(t,n)+.03,n),`#d9b45c`,{id:10,mat:`leaf`,vary:.3});let p=(e,t)=>Math.atan2(Hm(e+.4,t)-Hm(e-.4,t),.8),m=e=>U(-2,-3.7,e[1]);t.mover(e=>Sd(e,{auger:-1,reel:!1}),(e,t,n)=>{let r=m(n);e.position.set(r,Hm(r,1.8)+.01+Math.sin(t*21)*.004,1.8),e.rotation.set(0,Math.PI+.05,-p(r,1.8),`YZX`),e.scale.setScalar(1.06)});let h=new Nt,g=new Nt,_=G(0,0,1);t.mover(e=>Cd(e),(e,t,n)=>{let r=m(n);h.setFromEuler(new mn(0,Math.PI+.05,-p(r,1.8),`YZX`)),e.position.set(1.3,.34,0).multiplyScalar(1.06).applyQuaternion(h).add(G(r,Hm(r,1.8)+.01+Math.sin(t*21)*.004,1.8)),e.quaternion.copy(h).multiply(g.setFromAxisAngle(_,-t*4.5*n[1])),e.scale.setScalar(1.06)},{ao:!1});let v=(t,n,r,i=1)=>{e.at(t,Hm(t,n)+.18*i,n,{ry:r,s:i},()=>{e.add(Wu(.2,.28,0,0,0,20),`#dcb250`,{id:18,vary:.2});for(let t of[-1,1])for(let[n,r]of[[.17,`#ecca76`],[.11,`#c99f43`],[.05,`#ecca76`]])e.add(new bi(n,18).rotateY(t>0?0:Math.PI).translate(0,0,t*(.142+(.2-n)*.012)),r,{id:19})})};for(let[e,t,n]of[[-1.4,.75,.4],[-1.55,2.9,-.7]])v(e,t,n);for(let[t,n,r]of[[-2.2,.86,.5],[-2.05,1.92,-.3],[-4.72,2.98,1.1],[-1.86,2.46,.2],[-1.62,1.35,1.4]])e.morph(1,`grow`,{at:[t,Hm(t,n),n],phase:Math.min(.98,f(t-.9,n)+.1)},()=>v(t,n,r,1.08));e.at(-2.9,Hm(-2.9,-1.75)+.01,-1.72,{ry:.08},()=>e.at(0,0,0,{rz:p(-2.9,-1.75),s:1.2},()=>{xd(e),e.add(J(.06,.05,.9,-.68,.24,0),`#2b4f77`,{id:66}),e.add(X(G(-.42,.3,0),G(-.68,.24,0),.025),`#2b4f77`,{id:66});for(let t of[-.36,-.12,.12,.36])e.add(X(G(-.68,.24,t),G(-.82,.08,t),.02),`#2b4f77`,{id:66}),e.add(new Si(.07,.17,4).rotateZ(1.9).translate(-.84,.06,t),`#9aa2ab`,{id:8,mat:`metal`})}));for(let t=-.47;t<3.2;t+=.469)for(let r=.52;r<3.15;r+=.215){if(Math.abs(r-eh(t))<.42)continue;let i=.085+n()*.04;e.add(Z(i,n()*90,1,1,.85,1).translate(t+(n()-.5)*.04,Hm(t,r)+i*.45,r),n()>.5?`#55932c`:`#78b23a`,{id:60,vary:.4}),n()<.14&&e.add($(.04,t,Hm(t,r)+i*1.05,r+.03,1,1,1,1),`#e8542f`,{id:60})}let y=(t,n,r,i)=>e.at(t,Hm(t,n)-.015,n,r,i);y(.85,-2.05,{ry:-1.25,s:1.35},()=>Md(e)),y(2.2,-1.75,{ry:-1.85,s:.98},()=>Md(e,{door:`#2f6f77`})),y(-.15,-.95,{ry:-.5,s:.92},()=>Ad(e,`#8a4c26`,{graze:!0})),y(1.95,-2.9,{ry:3.35,s:.92},()=>Ad(e,`#4a2f20`)),y(1.45,-.82,{ry:.4,s:.8},()=>Ad(e,`#d9c3a0`,{graze:!0}));for(let[t,n,r,i]of[[2.2,-.62,2.4,1],[2.6,-.95,3.6,2],[.45,-.68,.7,3],[.2,-2.8,1.9,4]])y(t,n,{ry:r,s:.95},()=>jd(e,i,{graze:i%2==0}));Ed(e,[[-.45,-3.12],[1.6,-3.14],[3.15,-3.1]],Hm,.33);let b=(t,r)=>{let i=Hm(t,r),a=.95+n()*.45;e.add(Y(.032,.055,a*.5,t,i+a*.22,r,6),`#6b4b30`,{id:4});for(let o=0;o<4;o++){let s=.19-o*.032;e.add(Z(s,n()*80,2,.9,1.75,.9).translate(t+(n()-.5)*.05,i+a*.42+o*a*.19,r+(n()-.5)*.05),n()>.5?`#55782a`:`#74923a`,{id:2,vary:.45})}};for(let e=-4.6;e<-1.3;e+=.62)b(e,-3.08+(n()-.5)*.08);for(let e of[-.9,-.95])b(e,e===-.9?-2.4:-1.4);Xu(e,-.95,Hm(-.95,-2.95)-.03,-2.95,.42,n,[`#6f9234`,`#8ca23a`]),e.at(-.91,Hm(-.91,0)+.03,eh(-.91),{},()=>e.add(J(.5,.06,.85,0,.03,0,.02),`#8a6238`,{id:52}));for(let t=0;t<640;t++){let t=U(-4.88,3.25,n()),r=U(-3.22,3.22,n());Xm(t,r)||Zm(t,r)||Qm(t,r)||Math.abs(r-eh(t))<.36||(n()<.8?Qu(e,t,Hm(t,r),r,n):e.add(new Ua(.03,0).translate(t,Hm(t,r)+.07,r),n()>.6?`#f6eeda`:n()>.5?`#f0be2e`:`#c08ad0`,{id:1}))}for(let t=0;t<46;t++){let r=U(-4.8,3.15,n()),i=eh(r)+(n()>.5?1:-1)*(.27+n()*.06);e.add(Z(.035+n()*.05,t,0).translate(r,Hm(r,i)+.02,i),`#cdbd94`,{id:30,vary:.3})}for(let[t,r]of[[-1.05,-.62],[3.1,-3],[-1.1,3.1]])Zu(e,t,Hm(t,r)-.02,r,.11,n);let x=(t,n,r,i,a=1)=>e.morph(a,`grow`,{at:[t,Hm(t,n),n],phase:r},i);for(let[t,[r,i,a]]of[[.02,-1.62,`#d9432f`],[.36,-1.42,`#ef9a25`],[-.22,-1.28,`#7fae34`],[.12,-2.12,`#ef9a25`]].entries())x(r,i,.35+t*.12,()=>{let t=Hm(r,i);e.add(J(.3,.14,.22,r,t+.07,i,.015),`#a6743c`,{id:67});for(let o=0;o<11;o++)e.add($(.05,r+(n()-.5)*.2,t+.15+n()*.04,i+(n()-.5)*.13,1,1,1,1),a,{id:68,vary:.3})});x(-.05,-2.55,.6,()=>{let t=Hm(-.05,-2.55);e.add(new Si(.34,.3,18).translate(-.05,t+.15,-2.55),`#e8bf55`,{id:69,vary:.2});for(let[n,r]of[[.42,.05],[.4,.33],[.62,.2]])e.add($(.12,-.05+n,t+.13,-2.55+r,1,1.25,1,2),`#d8caa4`,{id:67})});for(let[t,[n,r,i]]of[[-.3,-.72,1.1],[2.95,-2.45,2.6],[1.15,-.6,4]].entries())x(n,r,.55+t*.15,()=>e.at(n,Hm(n,r)-.015,r,{ry:i,s:.82},()=>jd(e,t+5,{graze:t!==1})));let S=B(97);for(let t=0;t<44;t++){let n=t%3==0,r=n?U(-4.7,-2.5,S()):U(-4.7,-1.35,S()),i=n?U(1.4,3,S()):U(-2.95,-.5,S()),a=S()*6.28,o=[r,Hm(r,i),i],s=[];for(let e=0;e<5;e++)s.push(G(r,Hm(r,i)+.014,i)),a+=(S()-.5)*1.7,r+=Math.cos(a)*.15,i+=Math.sin(a)*.15;e.morph(2,`grow`,{at:o,phase:S()*.8},()=>ad(e,s,.036,.006,`#1d0f06`,{id:70,n:14,sides:4,flatten:.5}))}for(let[t,[n,r]]of[[.2,-.46],[.46,-.5],[.33,-.72],[2.75,-.42]].entries())x(n,r,.2+t*.1,()=>{let t=Hm(n,r);e.add(Y(.11,.11,.27,n,t+.14,r,16),`#d8cf2c`,{id:71});for(let i of[.07,.21])e.add(Y(.115,.115,.028,n,t+i,r,16),`#2a2a22`,{id:72})},2);let C=(e,t)=>e>-4.9&&e<3.2&&Math.abs(t)<3.2,w=(e,t)=>q(e*1.9+11,t*1.9+4)>.605-W(1.5,.2,Math.abs(t-eh(e)))*.1,T=(e,t)=>K(e*1.3,t*1.3)*.75;e.paint(2,`#6f7432`,(e,t,n,r)=>r===27&&C(e,n)&&Math.abs(n-eh(e))<.23?.1:-1),e.paint(2,`#eee8da`,(e,t,n,r)=>r===27&&C(e,n)&&w(e,n)?T(e,n):-1,{vary:.1}),e.paint(2,`#a98a55`,(e,t,n,r)=>r===27&&C(e,n)&&!Zm(e,n)&&!Xm(e,n)&&!Qm(e,n)?T(e,n):-1),e.paint(2,`#a9793a`,(e,t,n,r)=>r===60?T(e,n):-1,{vary:.35}),e.paint(2,`#b0903c`,(e,t,n,r)=>r===2||r===1?T(e,n):-1,{vary:.35});for(let[e,[n,r]]of[[-1.2,.55],[-2.35,.8],[2.2,.65],[.9,1]].entries())t.mover(t=>{let n=B(60+e);for(let e=0;e<16;e++)t.add($(.09+n()*.17,(n()-.5)*1.5,(n()-.5)*.35+e%5*.05,(n()-.5)*.6,1.25,.75,1,2),n()>.5?`#c8a877`:`#b29062`,{id:73,mat:`dust`})},(t,i,a)=>{let o=(i*.13+e*.27)%1,s=U(-1.2,-5.4,o);t.position.set(s,Hm(Math.max(s,km),n)+r+o*.7,n),t.rotation.y=Math.sin(i*.8+e)*.4,t.visible=a[2]>.05,t.scale.setScalar(Math.max(.001,a[2]*W(0,.2,o)*W(1,.7,o)*(.8+o*.5)))},{ao:!1});for(let[e,[n,r]]of[[.5,1.3],[2.1,2.3]].entries())t.mover(t=>{let n=B(80+e);for(let e=0;e<20;e++)t.add($(.06+n()*.12,(n()-.5)*1.3,(n()-.5)*.3,(n()-.5)*1,1.1,.8,1.1,2),n()>.5?`#b9d646`:`#d6e27a`,{id:74,mat:`dust`})},(t,i,a)=>{t.position.set(n+Math.sin(i*.5+e*3)*.25,Hm(n,r)+.62+Math.sin(i*.9+e)*.07,r),t.rotation.y=i*.18,t.visible=a[2]>.05,t.scale.setScalar(Math.max(.001,W(.25,1,a[2])))},{ao:!1});[[-.68,.2,(t,n,r)=>{e.add(Y(.012,.016,.24,t,n+.12,r,5),`#5f8a2c`,{id:75}),e.add(new xi(.085,.085,.025,12).rotateX(1.15).translate(t,n+.25,r+.02),`#f7c21c`,{id:76}),e.add($(.036,t,n+.262,r+.04,1,.8,1,1),`#5a3a16`,{id:76})}],[-1.12,.17,(t,n,r)=>e.add(Z(.082,t*31+r,0,1.2,.55,1.2).translate(t,n+.035,r),`#4fa03c`,{id:77,vary:.4})],[-2.42,.24,(t,n,r)=>e.add($(.092,t,n+.06,r,1,.82,1,1),`#7fb7a0`,{id:78,vary:.25})],[-2.8,.17,(t,n,r)=>e.add(new Si(.058,.19,5).translate(t,n+.09,r),`#2f6b3a`,{id:79,vary:.35})]].forEach(([e,t,n],r)=>{for(let i of[-.09,.09])for(let a=-4.72+(i>0?t/2:0);a<-1.35;a+=t)x(a,e+i,r*.14+(a+4.8)/12,()=>n(a,Hm(a,e+i),e+i),3)});for(let t=-4.72;t<-2.45;t+=.17)for(let n=1.36;n<3.12;n+=.26)x(t,n,.2+(-2.4-t)/5,()=>e.add(Z(.055,t*17+n*5,0,1,.8,1).translate(t,Hm(t,n)+.045,n),`#74b23c`,{id:80,vary:.4}),3);for(let t=-.47,n=0;t<3.2;t+=.469,n++){let r=[];for(let e=.4;e<=3.17;e+=.23)r.push(G(t+.13,Hm(t+.13,e)+.07,e));x(t+.13,.4,n/11,()=>ad(e,r,.019,.019,`#22242a`,{id:81,n:36,sides:5}),3);for(let n=.52;n<3.15;n+=.43)x(t+.13,n,.3+n/7,()=>e.add($(.036,t+.13,Hm(t+.13,n)+.05,n+.07,1,1.35,1,1),`#63d9ff`,{id:82,mat:`emit`}),3)}for(let t=0;t<7;t++){let r=-.93+t%2*.08,i=.55+t*.41;x(r,i,t/9,()=>Xu(e,r,Hm(r,i)-.03,i,.19,n,[`#5f8c30`,`#7da23a`]),3)}for(let t=0;t<20;t++){let r=-4.6+t*.4;x(r,3.24,.15+t/28,()=>Zu(e,r,Hm(r,3.24)-.02,3.24,.095,n,t%2?`#4f7f2c`:`#678f30`),3)}for(let[e,n,r,i,a]of[[-4.3,-2.15,4.2,1.05,0],[3.9,-1.75,4,.85,2.4],[-.4,-2.75,2.2,1.3,4.2]])t.mover(e=>{for(let[t,n,r,a]of[[0,0,0,.55],[.55,-.06,.1,.4],[-.55,-.08,-.05,.38],[.2,.22,-.08,.36],[-.22,.15,.12,.3],[1,-.14,0,.24],[-.96,-.16,.05,.22]])e.add($(a*i,t*i,n*i,r*i,1.12,.7,1,3),`#fbfaf5`,{id:36,mat:`cloud`,vary:.02})},(t,i)=>t.position.set(e+Math.sin(i*.24+a)*.42,n+Math.sin(i*.61+a)*.1,r));return Om(e,t,{deck:Hm,CANAL:eh,salt:w,when:T,combineX:m,slope:p}),{foot:[6.45,4.8,-.4]}}var nh=ed(5.2,.55,12),rh=2.7,ih=7.1,ah=e=>Math.sin(e)>0?Math.min(nh(e),rh/Math.sin(e)):nh(e),oh=[2.05,-1.35],sh=2.55,ch=.48,lh=.4,uh=-1.6,dh=[-3.35,1.75],fh=-.68,ph=(e,t)=>{let n=(e-oh[0])*.92,r=(t-oh[1])*1.08,i=Math.atan2(r,n);return Math.hypot(n,r)+(K(Math.cos(i)*2.4+5,Math.sin(i)*2.4+5)-.5)*.45};function mh(e,t){let n=ph(e,t),r=(sh-n)/ch;if(r>0){let n=Math.floor(r);return(n>=4?uh:-(n+W(0,.2,r-n))*lh)+(K(e*4.6,t*4.6)-.5)*.08}let i=W(0,.7,rh-t)*W(0,.4,n-sh),a=1.35*Math.exp(-((e+3.1)**2+(t+2.9)**2)/2.1)*(.72+q(e*2.2,t*2.2)*.6);return U(((q(e*.9,t*.9)-.5)*.2+a)*i,-.1,W(.78,.5,Math.hypot(e-dh[0],(t-dh[1])*1.25)))}var hh={x0:-.57,x1:.27,y0:-4.25,y1:-.14},gh=[hh,{x0:-3.3,x1:-.57,y0:-3.02,y1:-2.14},{x0:.27,x1:2.4,y0:-4.25,y1:-3.42},{x0:.27,x1:3,y0:-2.06,y1:-1.26}],_h=[[-2.45,-2.29],[-1.15,-2.29],[.9,-3.57],[1.9,-3.57],[1.05,-1.41],[2.35,-1.41],[-.38,-.7],[-.38,-3.7]],vh=.82,yh=[[0,1],[.08,1],[.22,.95],[.42,.87],[.62,.73],[.78,.54],[.9,.31],[1,.015]],bh=e=>{for(let t=1;t<yh.length;t++)if(e<=yh[t][0])return U(yh[t-1][1],yh[t][1],(e-yh[t-1][0])/(yh[t][0]-yh[t-1][0]));return 0};function xh(e,t){let n=Math.cos(e),r=Math.sin(e),i=(K(n*3.2+t*6,r*3.2-t*5)-.5)*1.05*W(.03,.2,t)+(K(n*8.5+t*15,r*8.5+t*11)-.5)*.55*W(.015,.1,t);return Math.max(0,nh(e)*bh(t)+i*(1-t*.72))}var Sh=e=>-e*ih;function Ch(e){let t=null,n=null;for(let r=0;r<=720;r++){let i=r/720*Math.PI,a=xh(i,e);if(Math.sin(i)*a<2.7)continue;let o=Math.cos(i)*a;t===null&&(t=o),n=o}return t===null?null:[n,t]}var wh=(e,t)=>t>-.34+(K(e*1.7,2)-.5)*.16?0:t>-1.16+(K(e*.7,5)-.5)*.45?1:t>-2.16+Math.sin(e*.9)*.09+(K(e*.8,11)-.5)*.25?2:t>-3.04+Math.sin(e*.9+.4)*.12+(K(e*.9,17)-.5)*.28?3:4,Th=[[`#47301f`,`#6f4a2c`],[`#c48e50`,`#e6b977`],[`#9a4c36`,`#c8784e`],[`#121015`,`#3c353e`],[`#575d72`,`#8b8fa2`]],Eh=(e,t,n)=>{let r=ud(Th[e][0],Th[e][1],t,n);return e===4&&K(t*1.9,n*3.4)>.68&&r.lerp(V(`#b9a78e`),.45),r};function Dh(e,t){let n=B(67);nd(e,ah,mh,(e,t,n,r)=>{let i=q(e*2.4,t*2.4),a=ph(e,t);if(a<sh){let a=n>-.3?[`#5a3a22`,`#7c522f`]:n>-.72?[`#b97c3c`,`#e6b365`]:n>-1.15?[`#96482f`,`#c46e44`]:[`#17141a`,`#38323b`],o=H(V(a[0]),V(a[1]),q(e*1.9+n*3,n*9+t*1.9)*1.5-.25);if(r>.8){let r=n>-.55?[`#c29964`,`#dcba88`]:n>-1.35?[`#a98365`,`#cca98a`]:[`#77706c`,`#a29890`];o=H(V(r[0]),V(r[1]),i*1.6-.3),n<-1.4000000000000001&&(o=H(o,V(`#2a262a`),W(.54,.68,q(e*1.6+4,t*1.6))))}return o}let o=H(V(`#66822c`),V(`#93a542`),q(e*1.6,t*1.6)*1.6-.35);if(n<-.045&&Math.hypot(e-dh[0],(t-dh[1])*1.25)<.8)return H(V(`#6b5236`),V(`#93744c`),i);let s=H(H(V(`#ac8a5c`),V(`#caaa78`),i),o,W(.15,.62,a-sh+(i-.5)*.5));return s=H(s,H(V(`#7d7068`),V(`#b4a494`),i),W(.2,.46,1-r)+W(.65,.95,n)),s},{rings:92,spokes:280,flat:!0}),ld(e,ah,mh,n,(e,t)=>t<2.6500000000000004,300);let r=(e,t)=>{let n=e*Q,r=xh(n,t),i=Math.cos(n)*r,a=Math.min(rh,Math.sin(n)*r),o=mh(Math.cos(n)*ah(n),Math.sin(n)*ah(n));return G(i,Sh(t)+o*(1-W(0,.09,t)),a)},i=e=>e.every(e=>e.z>=2.699999),a=e=>[(e[0].x+e[1].x+e[2].x)/3,(e[0].y+e[1].y+e[2].y)/3,(e[0].z+e[1].z+e[2].z)/3];for(let t=0;t<5;t++)id(e,230,74,r,e=>{let n=Math.atan2(e.z,e.x)*5.2;return Eh(t,n,e.y).multiplyScalar(.8+K(e.x*2.6+e.z,e.y*2.2+e.z*1.7)*.4)},{id:20+t,mat:`rock`,out:e=>G(e.x,-.4,e.z),skip:e=>{if(i(e))return!0;let n=a(e);return wh(n[0]+n[2],n[1])!==t}});let o=.4;for(;o<1&&Ch(o+.004);)o+=.004;let s=new Map,c=e=>{let t=Math.round(e*1e5);return s.has(t)||s.set(t,Ch(Vu(-e/ih,0,o))??[0,0]),s.get(t)},l=[0,...gh.flatMap(e=>[e.y0,e.y1]),-o*ih].filter(e=>e>=-o*ih-1e-6),u=[...new Set(l)].sort((e,t)=>t-e);for(let t=1;t<u.length;t++){let n=u[t-1],r=u[t],i=(n+r)/2,o=gh.filter(e=>i<e.y1&&i>e.y0).sort((e,t)=>e.x0-t.x0),s=[],l=e=>c(e)[0];for(let e of o){let t=e.x0;t-l(i)>.02&&s.push([l,()=>t]);let n=e.x1;l=()=>n}s.push([l,e=>c(e)[1]]);for(let[t,o]of s){let s=o(i)-t(i);if(s<.02)continue;let c=Math.ceil(s/.065),l=Math.max(1,Math.ceil((n-r)/.055));for(let i=0;i<5;i++)id(e,c,l,(e,i)=>{let a=U(n,r,i),s=U(t(a),o(a),e);return G(s,a>-.02?mh(s,rh):a,rh)},e=>Eh(i,e.x,e.y),{id:20+i,out:()=>G(0,0,1),skip:e=>{let t=a(e);return wh(t[0],t[1])!==i}})}}let d=(e,t=1)=>{let n=0;for(let[t,r]of _h)n+=Math.exp(-(((e.x-t)**2+(e.y-r+.22)**2)/.3+(e.z-2.2)**2/.6));let r=.75+K(e.x*6+e.z*5,e.y*7)*.55;return H(V(`#2a1c15`),V(`#e09a48`),Math.min(1,n*.9)).multiplyScalar(r*t)},f=(t,n,r,i,a)=>id(e,t,n,r,e=>d(e,a),{id:24,mat:`cave`,out:()=>i}),p=e=>Math.max(1,Math.ceil(e/.09));for(let e of gh){let t=e.x1-e.x0,n=e.y1-e.y0,r=1.8800000000000003;f(p(t),p(n),(i,a)=>G(e.x0+i*t,e.y0+a*n,r),G(0,0,1),1),f(p(t),p(vh),(n,i)=>G(e.x0+n*t,e.y0,r+i*vh),G(0,1,0),.9),f(p(t),p(vh),(n,i)=>G(e.x0+n*t,e.y1,r+i*vh),G(0,-1,0),.55);for(let[t,n]of[[e.x0,1],[e.x1,-1]]){let i=gh.filter(n=>n!==e&&(Math.abs(n.x0-t)<.01||Math.abs(n.x1-t)<.01)),a=[e.y0,e.y1,...i.flatMap(e=>[e.y0,e.y1]).filter(t=>t>e.y0&&t<e.y1)].sort((e,t)=>e-t);for(let e=1;e<a.length;e++){let o=a[e-1],s=a[e],c=(o+s)/2;s-o<.01||i.some(e=>c>e.y0&&c<e.y1)||f(p(vh),p(s-o),(e,n)=>G(t,o+n*(s-o),r+e*vh),G(n,0,0),.75)}}}let m=e=>({id:52,mat:`lit`,vary:.28,...e}),h=`#b87f45`;for(let t of gh.slice(1)){let n=Math.max(2,Math.round((t.x1-t.x0)/.95));for(let r=0;r<=n;r++){let i=U(t.x0+.05,t.x1-.05,r/n);for(let n of[2.6550000000000002,1.9500000000000004])e.add(J(.07,t.y1-t.y0,.07,i,(t.y0+t.y1)/2,n),h,m());e.add(J(.075,.07,vh,i,t.y1-.035,rh-vh/2),h,m())}for(let n of[2.68,1.9500000000000004])e.add(J(t.x1-t.x0,.075,.085,(t.x0+t.x1)/2,t.y1+.005,n),`#c89055`,m());for(let n of[2.46,2.2])e.add(J(t.x1-t.x0,.025,.03,(t.x0+t.x1)/2,t.y0+.045,n),`#b9c0c8`,{id:61,mat:`lit`});for(let n=t.x0+.09;n<t.x1;n+=.17)e.add(J(.07,.025,.42,n,t.y0+.018,2.33),`#6b472c`,m())}for(let t of[hh.x0+.035,hh.x1-.035])e.add(J(.07,hh.y1-hh.y0,.08,t,(hh.y0+hh.y1)/2,2.6700000000000004),`#c89055`,m());for(let t=hh.y1;t>hh.y0;t-=.66)e.add(J(hh.x1-hh.x0,.06,.06,-.15,t,1.9300000000000004),h,m());for(let t of[.04,.16])e.add(J(.022,hh.y1-hh.y0,.022,t,(hh.y0+hh.y1)/2,1.9800000000000004),`#c9ced4`,{id:61,mat:`lit`});for(let t=hh.y0+.1;t<hh.y1;t+=.14)e.add(J(.12,.018,.018,.1,t,1.9800000000000004),`#c9ced4`,{id:61,mat:`lit`});for(let t of[-.31,-.15])e.add(X(G(t,2.85,2.3400000000000003),G(t,hh.y0+.1,2.3400000000000003),.011,5),`#9aa1aa`,{id:62,mat:`lit`});for(let[t,n]of _h)e.add(J(.015,.09,.015,t,n+.075,2.1500000000000004),`#555c64`,{id:62,mat:`lit`}),e.add($(.052,t,n,2.1500000000000004,1,1.15,1),`#ffd27a`,{id:11,mat:`emit`});let[,g,_,v]=gh;e.at(1.38,_.y0+.055,2.33,{s:1.2},()=>zd(e,`#f0b92c`,{seed:9})),Zd(e,t,{x:-2.74,y:g.y0+.01,z:2.46,ry:Math.PI,s:1.22,off:.15}),Zd(e,t,{x:1.9,y:_.y0+.01,z:2.48,ry:.06,s:1.22,off:.55,chips:`#d9a42c`}),Zd(e,t,{x:2.5,y:v.y0+.01,z:2.48,ry:-.08,s:1.2,off:0}),Qd(e,t,{x:.82,y:v.y0,z:2.33,span:.27});for(let[t,r]of[[-3.2,g.y0],[2.33,_.y0],[2.93,v.y0]])for(let i=0;i<12;i++)e.add(Z(.04+n()*.05,i+t*9,0).translate(t+(n()-.5)*.2,r+.04+n()*.06,2.5-n()*.4),t<0?`#1d1a20`:`#d9a42c`,{id:91,mat:`lit`});t.mover(e=>e.at(0,0,0,{s:1.28},()=>zd(e,`#1b181d`,{seed:2})),(e,t)=>e.position.set(-1.7+Math.sin(t*.5)*.68,g.y0+.06,2.33)),t.mover(e=>{for(let t of[-.31,.31])for(let n of[-.24,.24])e.add(J(.045,.66,.045,t,.33,n),`#f0b323`,{id:71,mat:`lit`});for(let t of[.02,.66])e.add(J(.68,.055,.54,0,t,0),`#c98a18`,{id:72,mat:`lit`});e.at(-.12,.045,.03,{ry:-1.25,s:.9},()=>{Jd(e),e.at(0,.4,0,{rz:-.75},()=>Yd(e,{pick:!1}))}),e.at(.15,.04,-.04,{s:.52},()=>zd(e,`#17151a`,{seed:33})),e.add(J(.07,.08,.07,0,.73,0),`#555c64`,{id:62,mat:`lit`})},(e,t)=>{let n=.5-.5*Math.cos(t*.42);e.position.set(-.16,U(-.92,hh.y0+.02,W(.08,.92,n)),2.37)});for(let[t,r,i,a]of[[-1.7,-3.75,`#ffc233`,.2],[-1.3,-3.98,`#ffd766`,.13],[-2.25,-3.55,`#ffb21f`,.12],[2.75,-3.05,`#ffc233`,.14],[-2.9,-1.55,`#4fe0cc`,.13],[3.35,-2.55,`#a98bff`,.15],[-1.05,-4.55,`#a98bff`,.2],[1.15,-4.65,`#4fe0cc`,.17]]){let o=c(r);t<o[0]+.2||t>o[1]-.2||od(e,G(t,r,2.6700000000000004),G((n()-.5)*.8,(n()-.3)*.6,1),a,i,n,{count:5})}for(let t=0;t<150;t++){let r=n(),i=U(-3.4,3.2,r),a=-3.62-Math.sin(r*7)*.22+(n()-.5)*.14,o=c(a);i<o[0]+.15||i>o[1]-.15||gh.some(e=>i>e.x0-.08&&i<e.x1+.08&&a>e.y0-.08&&a<e.y1+.08)||e.add(Z(.022+n()*n()*.055,t*3.7,0,1.4,.7,.6).translate(i,a,rh),n()>.35?`#ffc233`:`#ffe28a`,{id:28,mat:`crystal`,vary:.4})}for(let t=0;t<90;t++){let r=U(-4.3,4.3,n()),i=U(-.45,-4.9,n()),a=c(i);if(r<a[0]+.15||r>a[1]-.15||gh.some(e=>r>e.x0-.12&&r<e.x1+.12&&i>e.y0-.12&&i<e.y1+.12))continue;let o=wh(r,i);e.add(Z(.035+n()*n()*.11,t*2.1,0,1.2,.75,.5).translate(r,i,rh),[`#9a7650`,`#e8c084`,`#d0926a`,`#2d2831`,`#a3a8ba`][o],{id:30,vary:.3})}for(let[t,r,i,a]of[[.25,.68,`#4fe0cc`,.42],[2.9,.7,`#a98bff`,.5],[1.25,.83,`#ffbe38`,.55],[2.05,.9,`#4fe0cc`,.62],[.65,.92,`#a98bff`,.5],[1.62,.975,`#a98bff`,.9],[3.5,.82,`#ffbe38`,.4],[5.9,.76,`#4fe0cc`,.45]]){let o=xh(t,r)*.93;od(e,G(Math.cos(t)*o,Sh(r),Math.min(2.6,Math.sin(t)*o)),G(Math.cos(t)*.65,-1,Math.sin(t)*.65),a,i,n,{count:7})}let y=2.18;e.at(-.23,0,y,{},()=>Vd(e,2.3));for(let[e,n]of[[-.36,1],[-.1,-1]])t.mover(e=>Hd(e,.25),(t,r)=>{t.position.set(e,2.67,2.3400000000000003+(n>0?0:-.1)),t.rotation.z=Math.sin(r*.42)*7*n});e.at(-2.45,mh(-2.45,1.15),1.1,{ry:.16,s:.92},()=>bd(e,{w:1.2,h:.62,d:.8,wall:`#d6c9ac`,roof:`#3f5d78`,chimney:!1,rise:.28})),e.add(X(G(-1.9,.6,1.15),G(-.45,2.6,y),.012,4),`#2b2f36`,{id:53}),e.at(-4,mh(-4,.2),.25,{},()=>{e.add(Y(.15,.19,1.45,0,.72,0,14),`#b5563f`,{id:79,vary:.18}),e.add(Y(.18,.18,.1,0,1.47,0,14),`#4a4650`,{id:80})});for(let e=0;e<3;e++)t.mover(e=>{for(let[t,n,r,i]of[[0,0,0,.15],[.13,.06,.04,.1],[-.1,.07,-.03,.09]])e.add($(i,t,n,r,1,.85,1,2),`#d9d8d4`,{id:36,mat:`mist`})},(t,n)=>{let r=(n*.19+e/3)%1;t.position.set(-4+r*r*1.05,mh(-4,.2)+1.6+r*1.5,.25),t.scale.setScalar(.35+Math.sin(r*Math.PI)*.95)});rf(e,t,{x:1.7,y:uh,z:-1.1,s:.75}),e.morph(3,`vanish`,{at:[2.95,uh,-.72]},()=>e.at(2.95,uh,-.72,{ry:2.55,s:.76},()=>gd(e,{load:!0,seed:8})));let b=e=>U(3.4,4.05,W(0,1,e[2]));t.mover(e=>e.at(0,0,0,{ry:3.45,s:.8},()=>gd(e,{load:!0,seed:22})),(e,t,n)=>e.position.set(b(n),mh(3.4,1.75)+Math.abs(Math.sin(t*13))*.004,1.72));for(let e=0;e<5;e++)t.mover(t=>{let n=B(190+e);for(let e=0;e<9;e++)t.add($(.05+n()*.09,(n()-.5)*.34,(n()-.5)*.18,(n()-.5)*.36,1.2,.85,1.1,2),n()>.5?`#c4ae8f`:`#9c8873`,{id:73,mat:`dust`})},(t,n,r)=>{let i=(n*.5+e/5)%1;t.position.set(b(r)+.72+i*.75,mh(3.4,1.75)+.12+i*i*.6,1.72-i*.25),t.visible=r[2]>.05,t.scale.setScalar(Math.max(.001,r[2]*(.35+i*1.15)*W(0,.12,i)*W(1,.65,i)))},{ao:!1});let x=(t,r,i,a,o,s)=>{let c=new Si(a,a*.84,34,9,!0),l=c.attributes.position;for(let e=0;e<l.count;e++){let n=1+(K(l.getX(e)*9+t,(l.getY(e)+l.getZ(e))*9+i)-.5)*.34;l.setXYZ(e,l.getX(e)*n,l.getY(e),l.getZ(e)*n)}let u=c.toNonIndexed();u.computeVertexNormals(),e.add(u.translate(t,r+a*.4,i),o,{id:13,vary:.45});for(let o=0;o<a*55;o++){let c=n(),l=n()*6.28,u=a*(.25+c*.9);e.add(Z(.03+n()*.05,o+t*7,0).translate(t+Math.cos(l)*u,r+Math.max(.02,a*.82*(1-u/a)),i+Math.sin(l)*u),s,{id:13,vary:.4})}};x(-2.3,-.03,-.75,.68,`#161419`,`#3b353f`);let S=(t,r,i,a,o,s)=>{e.morph(3,`vanish`,{at:[t,r,i]},()=>x(t,r,i,a,o,s)),e.morph(3,`grow`,{at:[t,r,i],phase:.35},()=>{e.add(Z(a*.95,t*13,3,1,.46,1).translate(t,r+a*.1,i),`#6f9434`,{id:14,vary:.35});for(let o=0;o<6;o++)Yu(e,t+(n()-.5)*a*1.1,r+a*.34,i+(n()-.5)*a*1.1,.24+n()*.2,n,{young:!0})})};S(-3.35,0,-.95,.46,`#161419`,`#3b353f`),S(2.55,-1.62,-2.4,.36,`#18161b`,`#37323c`),S(4.35,0,.35,.4,`#9b6a40`,`#cfa06a`);let C=(t,n,r,i,a,o=1)=>e.morph(o,`grow`,{at:[t,n,r],phase:i},a);C(-1.3,0,-1.85,.5,()=>x(-1.3,-.02,-1.85,.52,`#161419`,`#413a45`)),C(-2.95,0,.12,.66,()=>x(-2.95,-.02,.12,.34,`#161419`,`#413a45`)),C(-1.4,0,1.9,.3,()=>e.at(-1.4,mh(-1.4,1.9),1.9,{ry:.18,s:.74},()=>gd(e,{load:!0,seed:31})));for(let t=0;t<3;t++){let n=-1.55+t*.1,r=.55-t*.5;C(n,0,r,.2+t*.16,()=>e.at(n,mh(n,r),r,{ry:1.77,s:.9},()=>zd(e,`#1b181d`,{seed:40+t,mat:`matte`})))}let w=[G(-.62,.95,1.9800000000000002),G(-2.12,.82,-.42)];C(w[0].x,w[0].y,w[0].z,.05,()=>{let t=w[1].clone().sub(w[0]),n=t.length(),r=Math.atan2(-t.z,t.x),i=Math.atan2(t.y,Math.hypot(t.x,t.z)),a=w[0].clone().lerp(w[1],.5);e.at(a.x,a.y,a.z,{ry:r,rz:i},()=>{e.add(J(n,.05,.22),`#2a2c31`,{id:15});for(let t of[-1,1])e.add(J(n,.07,.035,0,.03,t*.125),`#e0a01c`,{id:16})});for(let t of[.22,.55,.85]){let n=w[0].clone().lerp(w[1],t);for(let t of[-.09,.09])e.add(X(G(n.x+t,mh(n.x,n.z),n.z+t),G(n.x,n.y-.03,n.z),.018,5),`#6b7079`,{id:8,mat:`metal`})}});for(let e=0;e<6;e++)t.mover(t=>{for(let n=0;n<3;n++)t.add(Z(.055,e*7+n,0).translate((n-1)*.07,.065,n%2*.05-.025),`#141217`,{id:13,vary:.4})},(t,n,r)=>{let i=(n*.24+e/6)%1;t.position.copy(w[0]).lerp(w[1],i),t.visible=r[1]>.7},{ao:!1});Ed(e,[[-4.15,2.6300000000000003],[-1.05,2.6300000000000003]],mh,.31),Ed(e,[[.62,2.6300000000000003],[4.15,2.6300000000000003]],mh,.31);let T=e=>.66/Math.hypot(Math.cos(e),Math.sin(e)*1.25);e.morph(2,`vanish`,{at:[dh[0],-.11,dh[1]]},()=>e.at(dh[0],0,dh[1],{},()=>nd(e,T,()=>-.045,()=>V(`#1d6f86`),{rings:8,spokes:48,id:3,mat:`water`})));let E=[-3.95,2.54];e.add(Y(.15,.16,.2,E[0],.1,E[1],16),`#b9aa90`,{id:52}),e.add(Y(.11,.11,.02,E[0],.205,E[1],16),`#14232b`,{id:53});for(let t of[-.12,.12])e.add(J(.03,.34,.03,E[0]+t,.37,E[1]),`#7a5532`,{id:52});e.add(new Si(.23,.14,4).rotateY(Math.PI/4).translate(E[0],.6,E[1]),`#a8483a`,{id:41});let D=B(131),O=-.62,k=.1;for(let t=O;t>-1.98;t-=k){let n=Math.round((O-t)/k),r=c(t-k);for(let[i,a]of[[r[0]+.04,hh.x0-.02],[3.02,r[1]-.04]])for(let r=i;r<a-.03;r+=.24){let i=Math.min(.245,a-r),o=r+i/2,s=t-k/2;if(n===0&&Math.sin(r*4.1)>.35)continue;let c=H(V(`#1f8fc4`),V(`#0d3f74`),n/14).multiplyScalar(.9+D()*.2),l=()=>{e.add(J(i,.10400000000000001,.012,o,s,2.714),c,{id:3,mat:`lit`,vary:.04}),(n===1||D()>.93)&&e.add(J(i*.5,.012,.012,o,s+(D()-.5)*.06,2.724),`#c8f4ff`,{id:3,mat:`emit`})};n>=11?l():e.morph(2,`vanish`,{at:[o,s-.05,2.714],phase:n/14*.9+D()*.06},l)}}af(e,{x0:3.06,x1:c(-.72)[1]-.06,y:-.615,z:2.75,drop:.78}),af(e,{x0:c(-.72)[0]+.08,x1:hh.x0-.04,y:-.615,z:2.75,drop:.78}),e.add(J(.07,1.95,.05,E[0],-.92,2.73,.02),`#8f98a2`,{id:8,mat:`metal`}),e.morph(2,`vanish`,{at:[E[0],-1.9,2.762]},()=>e.add(J(.035,1.3,.016,E[0],-1.26,2.762),`#4fd0ff`,{id:11,mat:`emit`}));let A=B(211);for(let t=0;t<26;t++){let n=t/26*Math.PI*2+A()*.2,r=oh[0]+Math.cos(n)*2.63/.92,i=oh[1]+Math.sin(n)*2.63/1.08,a=n+(A()-.5);(i>2.35||Math.hypot(r,i)>ah(Math.atan2(i,r))-.4)&&(r=U(-3.4,-.9,A()),i=U(-.2,2.2,A()),a=A()*6.28);let o=[r,mh(r,i),i],s=[];for(let e=0;e<5&&!(i>2.62||Math.hypot(r,i)>ah(Math.atan2(i,r))-.12);e++)s.push(G(r,mh(r,i)+.025,i)),a+=(A()-.5)*1.5,r+=Math.cos(a)*.19,i+=Math.sin(a)*.19;s.length>2&&e.morph(2,`grow`,{at:o,phase:A()*.75},()=>ad(e,s,.045,.008,`#160d07`,{id:70,n:14,sides:4,flatten:.55}))}for(let t=0;t<5;t++){let n=-.03,r=[.75,1.9,3.25,-1.2,-2.35][t],i=[G(r,n,2.7350000000000003)];for(let e=1;e<6;e++)i.push(G(r+(A()-.5)*.34,n-e*.2,2.7350000000000003));e.morph(2,`grow`,{at:[r,n,2.7350000000000003],phase:.2+A()*.5},()=>ad(e,i,.034,.004,`#0d0705`,{id:70,n:18,sides:4,flatten:.6}))}let ee=(e,t)=>t<2.25&&ph(e,t)>2.9699999999999998&&Math.hypot(e-dh[0],t-dh[1])>.85&&Math.hypot(e+2.45,t-1.1)>1.05&&Math.hypot(e+4,t-.2)>.5&&Math.hypot(e+2.7,t+.85)>1.2&&Math.hypot(e-3.4,t-1.75)>1&&Math.hypot(e+.2,t-y)>1&&Math.hypot(e-4.35,t-.35)>.6;for(let[t,[r,i]]of cd(n,ah,34,.47,(e,t)=>ee(e,t)&&(t<-1.9||e<-3.9||e>4.2),.25).entries()){let a=mh(r,i)-.05,o=()=>Yu(e,r,a,i,.55+n()*.6,n,{tone:n()});t%3==0||ph(r,i)<3.4?e.morph(2,`vanish`,{at:[r,a,i],phase:n()*.8},o):o()}for(let[t,r]of cd(n,ah,40,.3,ee,.15))Zu(e,t,mh(t,r)-.03,r,.06+n()*.07,n);for(let[t,r]of cd(n,ah,170,.17,ee,.08))Qu(e,t,mh(t,r),r,n);for(let[t,r]of cd(n,ah,26,.3,(e,t)=>ee(e,t)&&Math.hypot(e+3.1,t+2.9)<1.9,.2))e.add(Z(.07+n()*.17,t*7+r,0).translate(t,mh(t,r)+.05,r),n()>.5?`#9a8e82`:`#bcb0a0`,{id:30,vary:.25});let j=(e,t)=>K(e*1.4,t*1.4)*.75;e.paint(2,`#8d866c`,(e,t,n,r)=>r===2?j(e,n):-1,{mat:`leaf`}),e.paint(2,`#94896a`,(e,t,n,r)=>(r===2||r===1)&&t>-.1&&ph(e,n)>3.0999999999999996?j(e,n):-1,{vary:.22}),e.paint(2,`#8a6f52`,(e,t,n,r)=>r===1&&t>-.1&&n<2.6900000000000004&&ph(e,n)>sh&&ph(e,n)<3.0999999999999996?j(e,n):-1,{vary:.22});for(let[e,[n,r,i,a]]of[[1.6,-.5,-1.4,1.35],[3.2,.2,-2.1,1.1],[.5,.35,-.4,.9],[-2.2,.75,-.9,1.05],[3.35,.45,1.65,.8],[-1,.6,-2.4,1]].entries())t.mover(t=>{let n=B(140+e);for(let e=0;e<18;e++)t.add($(.12+n()*.24,(n()-.5)*1.5,(n()-.5)*.45+e%4*.09,(n()-.5)*1,1.2,.8,1.1,2),n()>.5?`#b6a28a`:`#8f7f6e`,{id:73,mat:`dust`})},(t,o,s)=>{let c=(o*.1+e*.173)%1;t.position.set(n-c*.9,r+c*1.5,i+Math.sin(o*.4+e)*.2),t.rotation.y=o*.11+e,t.visible=s[2]>.05,t.scale.setScalar(Math.max(.001,s[2]*a*(.45+c*.85)*W(0,.18,c)*W(1,.72,c)))},{ao:!1});e.morph(3,`arrive`,{at:[0,-1.1400000000000001,0]},()=>nd(e,ah,()=>fh,()=>V(`#0e4450`),{rings:84,spokes:250,id:3,mat:`water`,skip:(e,t,n)=>ph((e[0]+t[0]+n[0])/3,(e[1]+t[1]+n[1])/3)>2.3499999999999996||Math.min(mh(...e),mh(...t),mh(...n))>fh})),e.paint(3,`#7a9c38`,(e,t,n,r)=>r===1&&ph(e,n)<sh&&t>-.74&&t<.1&&n<2.6900000000000004?Vu(.15+(t-fh)*.5+K(e*2.2,n*2.2)*.35,0,.99):-1,{vary:.4});let te=B(251);for(let t=0;t<95;t++){let t=te()*6.283,n=2.4099999999999997-Math.floor(te()*2)*ch-te()*.16,r=oh[0]+Math.cos(t)*n/.92,i=oh[1]+Math.sin(t)*n/1.08,a=mh(r,i);i>2.45||a<-.64||Math.hypot(r,i)>ah(Math.atan2(i,r))-.2||e.morph(3,`grow`,{at:[r,a,i],phase:.25+te()*.7},()=>Yu(e,r,a-.03,i,.2+te()*.2,te,{young:!0}))}for(let[t,n]of cd(te,ah,34,.3,(e,t)=>ee(e,t)&&(e<-.9||e>3.4),.2)){let r=mh(t,n);e.morph(3,`grow`,{at:[t,r,n],phase:.2+te()*.75},()=>Yu(e,t,r-.03,n,.24+te()*.2,te,{young:!0}))}of(e,t,{centre:oh,level:fh,ground:mh,pitR:ph}),t.mover(e=>{for(let t of[-1,1])for(let n of[-.42,.02,.5])e.add(Wu(.17,.14,n,.17,t*.27,18),`#1b1c20`,{id:7});e.add(J(1.3,.1,.36,.02,.27,0),`#33373e`,{id:7}),e.add(J(.34,.4,.48,.5,.53,0,.07),`#f4f1e8`,{id:5}),e.add(J(.02,.17,.4,.675,.62,0),`#223a52`,{id:9,mat:`glass`}),e.add(new xi(.24,.24,.82,22).rotateZ(Math.PI/2).translate(-.18,.57,0),`#2f8fd0`,{id:10,mat:`metal`});for(let t of[-.45,.09])e.add(new qa(.245,.02,6,26).rotateY(Math.PI/2).translate(t,.57,0),`#f4f1e8`,{id:12});let t=B(305);for(let n=0;n<90;n++){let n=t(),r=(t()-.5)*2;e.add($(.018+t()*.028,-.66-n*.75,.33+Math.sin(n*2.6)*.16-n*n*.34,r*(.12+n*.5),1,1,1,1),`#bfeaff`,{id:29,mat:`mist`})}},(e,t,n)=>{let r=1.3+Math.sin(t*.33)*.85;e.position.set(r,mh(r,1.82)+.01,1.82),e.rotation.y=Math.cos(t*.33)>=0?0:Math.PI,e.visible=n[3]>.05,e.scale.setScalar(Math.max(.001,W(0,.6,n[3])*.82))},{ao:!1});for(let[e,n,r,i,a]of[[-5.55,-3.5,.9,.5,0],[5.35,-2.9,.4,.38,2.1],[-3.9,-5.7,.2,.3,3.9],[3.7,-5.35,1,.46,5.2]])t.mover(e=>sd(e,0,0,0,i,7+a),(t,i)=>{t.position.set(e,n+Math.sin(i*.75+a)*.19,r),t.rotation.y=Math.sin(i*.3+a)*.35});return{foot:[5.85,5.2,0]}}var Oh=e=>({id:e,mat:`lit`}),kh=(e,t,n,r,i)=>e.morph(t,`grow`,{at:n.toArray?n.toArray():n,phase:r},i),Ah=e=>t=>({k:+(t[e]>.9)});function jh(e,t,n,r,i,a=`#c9d2da`){t.slice(1).forEach((o,s)=>{let c=t[s],l=c.distanceTo(o);e.add(X(c,o,n,12),r,{id:i});for(let t=.3;t<l-.15;t+=.4){let r=c.clone().lerp(o,t/l),s=o.clone().sub(c).normalize();e.add(X(r,r.clone().addScaledVector(s,.045),n*1.32,12),a,{id:i+1})}});for(let a of t)e.add($(n*1.18,a.x,a.y,a.z),r,{id:i})}function Mh(e,t,n,r,i,a,o=.17){for(let s=n;s<r-o*.5;s+=o)e.add(X(t(s),t(s+o*.6),.016,6),i,{id:a,mat:`emit`})}var Nh=e=>{let t=G(.13,-.052,0),n=G(.36,.07,0);e.add(X(t,n,.019,8),`#8a5526`,Oh(87));let r=n.clone().sub(t).normalize(),i=G(-r.y,r.x,0);ad(e,[n.clone().addScaledVector(i,.15).addScaledVector(r,-.04),n,n.clone().addScaledVector(i,-.12).addScaledVector(r,-.02)],.03,.011,`#f2f6fa`,{id:88,mat:`lit`,n:12,sides:6})},Ph=(e,t=0)=>n=>{let r=(n*e+t)%1;return r<.6?U(-.5,.95,W(0,.6,r)):r<.74?U(.95,-.5,((r-.6)/.14)**2):-.5};function Fh(e,t,n,{ch:r,speed:i=.65,off:a=0,chips:o}){lf(e,t,n,{ch:r,phase:.45,tool:Nh,angle:Ph(i,a)});let s=n.s,c=Math.cos(n.ry??0),l=-Math.sin(n.ry??0),u=G(n.x+c*.4*s,n.y+.31*s,n.z+l*.4*s);ff(t,8,{ch:r,rate:1,from:.9,make:(e,t)=>e.add(Z(.018+t%3*.008,t*4.7,0),o[t%o.length],Oh(89)),place:(e,t,n,r)=>{let o=((r*i+a)%1-.73)/.24;e.visible=o>0&&o<1,e.position.set(u.x-c*o*(.08+n%4*.07),u.y+o*(.12+n%3*.13)-o*o*.6,u.z+(n%5-2)*.07*o),e.rotation.set(o*7+n,o*5,0)}})}function Ih(e,t,{x0:n,x1:r,y:i,z:a,tall:o=.64,frames:s=4,rails:c=!0,seed:l=3}){let u=B(l),d=(n+r)/2,f=r-n,p=G(d,i,a);kh(e,t,p,0,()=>{e.add(J(f,.09,.64,d,i-.045,a+.27,.025),`#5b5158`,{id:71}),e.add(J(f,.035,.05,d,i-.07,a+.59),`#2b262b`,{id:72}),e.add(J(f-.06,o,.05,d,i+o/2,a-.025),`#191418`,{id:73,vary:.06});for(let t=n+.03;t<r;t+=.13)e.add(Z(.07+u()*.05,t*31,0,1.2,.75,.7).translate(t,i+o+(u()-.5)*.05,a+.01),u()>.5?`#2e292f`:`#46404a`,{id:74,vary:.3});for(let t of[n+.02,r-.02])for(let n=.06;n<o;n+=.14)e.add(Z(.08+u()*.04,n*91+t,0).translate(t,i+n,a+.02),`#3a343c`,{id:74,vary:.3})});for(let r=0;r<s;r++){let c=n+.12+r/(s-1)*(f-.24);kh(e,t,G(c,i,a),.12+r*.08,()=>{e.add(J(.07,o,.07,c,i+o/2,a+.04),`#b07c45`,{id:75}),e.add(J(.085,.075,.6,c,i+o+.02,a+.27),`#c28d52`,{id:76}),(r===0||r===s-1)&&e.add(J(.065,o,.065,c,i+o/2,a+.53),`#a8743f`,{id:75}),e.add($(.034,c+.09,i+o-.07,a+.09),`#fff2b8`,{id:11,mat:`emit`})})}c&&kh(e,t,p,.1,()=>{for(let t=n+.1;t<r-.05;t+=.17)e.add(J(.06,.018,.3,t,i+.009,a+.37),`#7a5532`,{id:77});for(let t of[.27,.47])e.add(X(G(n+.06,i+.028,a+t),G(r-.06,i+.028,a+t),.012,6),`#c9ced4`,{id:78,mat:`metal`})})}var Lh=(e,t,n,r)=>{let i=0;for(let a of t)for(let t=0;t<=6;t++)i=Math.max(i,e(a,U(n,r,t/6)).z);return i};function Rh(e,t,{face:n,meadow:r}){let i=-1.3,a=Lh(n,[0,1,2],-1.5,-1.1)+.15,o=r(i,2.2),s=n(2,i,.6).y;kh(e,3,G(i,o,2.2),0,()=>{e.add(Y(.3,.33,.07,i,o+.035,2.2,24),`#c3bcae`,{id:61}),jh(e,[G(i,o+.06,2.2),G(i,o+.55,2.2),G(-1.08,o+.55,2.2),G(-1.08,o+.45,2.2)],.048,`#2b7fae`,62),e.add(J(.56,.14,.28,-.9400000000000001,o+.08,2.3,.02),`#a8743f`,{id:64}),e.add(J(.48,.025,.2,-.9400000000000001,o+.158,2.3),`#48bfe8`,{id:65,mat:`lit`})}),kh(e,3,G(-1.92,o,1.9),.15,()=>e.at(-1.92,o-.02,1.9,{ry:.25},()=>bd(e,{w:.55,h:.34,d:.42,wall:`#efe6d0`,roof:`#2b7fae`,chimney:!1,rise:.24})));let c=B(27);for(let t=0;t<4;t++){let n=-.38+t*.24;kh(e,3,G(n,o,2),.25+t*.1,()=>{let t=r(n,2);e.add(J(.15,.06,.86,n,t+.02,1.98,.025),`#7a4e2a`,{id:66,vary:.2});for(let r=0;r<6;r++)e.add($(.055+c()*.015,n,t+.09,1.62+r*.145,1,.9,1,1),c()>.4?`#6aa832`:`#8cc43c`,{id:67})})}kh(e,3,G(-.68,o,2.3),.3,()=>e.add(J(.2,.025,.07,-.56,r(-.56,2.3)+.05,2.3),`#48bfe8`,{id:65,mat:`lit`})),lf(e,t,{x:-.1200000000000001,y:r(-.1200000000000001,2.52)-.02,z:2.52,ry:1.25,s:.86},{ch:3,phase:.55,vest:`#d9892a`,hat:`#e8c86a`,tool:uf.can,angle:e=>-.12+Math.sin(e*1.4)*.14}),t.mover(e=>{e.add(new qa(.085,.016,7,24),`#e8392a`,Oh(68));for(let t=0;t<3;t++)e.add(J(.17,.014,.014).rotateZ(t/3*Math.PI),`#e8392a`,Oh(68))},(e,t,n)=>{let r=W(.4,.7,n[3]);e.visible=r>.01,e.position.set(i,o+.36,2.275),e.rotation.z=-t*2.6,e.scale.setScalar(Math.max(.001,r))},{ao:!1}),df(t,G(-1.08,o+.43,2.2),G(-1.08,o+.17,2.24),{n:7,r:.028,colour:`#bdf0ff`,mat:`emit`,id:69,speed:4,at:Ah(3)}),kh(e,3,G(i,o,a),.05,()=>{jh(e,[G(i,o+.06,2.3),G(i,o+.04,a),G(i,s+.17,a)],.062,`#4f5b66`,70),e.add(Y(.1,.1,.34,i,s,a,16),`#9fb3c0`,{id:72});for(let t=-.12;t<=.13;t+=.062)e.add(new qa(.102,.009,5,20).rotateX(Math.PI/2).translate(i,s+t,a),`#27333d`,{id:73})}),df(t,G(i,s+.1,a+.09),G(i,o,a+.09),{n:22,r:.034,colour:`#d4f6ff`,mat:`emit`,id:74,speed:2.6,wobble:.006,at:Ah(3)});for(let r of[-1,1])df(t,G(i+r*1.12,s,Lh(n,[2],i+r*1.12,i+r*.2)+.12),G(i+r*.15,s,a+.03),{n:9,r:.033,colour:`#8fe4ff`,mat:`emit`,id:75,speed:2.2,wobble:.03,at:Ah(3)}),kh(e,3,G(i+r*.6,s,a),.5,()=>e.add(new Si(.085,.19,12).rotateZ(r*Math.PI/2).translate(i+r*.55,s+.02,a+.07),`#e8fbff`,{id:76,mat:`emit`}));let l=n(2,i,.1).y,u=e=>t=>G(t,l-e*Math.exp(-(((t-i)/.4)**2)),n(2,t).z+.14);kh(e,3,G(-2.5,l,a),.65,()=>Mh(e,u(0),-2.5,-.10000000000000009,`#eafaff`,77)),kh(e,3,G(i,l,a),.92,()=>Mh(e,u(.27),-2.15,-.45000000000000007,`#ff4a33`,78,.12))}function zh(e,t,{face:n,meadow:r}){let i=n(3,1.148,.5),a=i.x,o=i.z+.2,s=r(a,2.15),c=2.17,l=G(a+.43,s+.66,c),u=G(a+.82,s+.25,c);kh(e,4,G(a+.45,s,c),0,()=>{e.add(J(1.3,.07,.34,a+.45,s+.035,c,.02),`#6b7079`,{id:61}),e.add(Y(.07,.085,.16,a,s+.14,c,14),`#c4392a`,{id:62}),e.add(Wu(.05,.2,a,s+.17,c,12),`#e7b21d`,{id:63});for(let t of[-.13,.13])for(let n of[-.2,.2])e.add(X(G(l.x+n,s+.06,c+t),G(l.x,l.y,c+t*.35),.025,7),`#e7b21d`,{id:64});e.add(J(.3,.2,.24,a+.98,s+.17,c,.04),`#2f6b8a`,{id:65})});let d=e=>Math.sin(e*2.1)*.19,f=(e,t)=>{let n=W(.35,.75,t[4]);return e.visible=n>.01,e.scale.setScalar(Math.max(.001,n)),n};t.mover(e=>{e.add(J(.98,.075,.1,-.03,.02,0,.015),`#f0bc1c`,Oh(66)),e.add(qu([[-.04,.14],[-.13,.08],[-.16,-.04],[-.13,-.17],[-.05,-.2],[.05,.03],[.05,.1]],.13,.015).translate(-.47,0,0),`#c4392a`,Oh(67)),e.add($(.055,0,0,0),`#2c2f36`,Oh(68))},(e,t,n)=>{f(e,n),e.position.copy(l),e.rotation.z=d(t)},{ao:!1}),t.mover(e=>{e.add(Wu(.17,.05,0,0,0,22),`#2c2f36`,Oh(68)),e.add(J(.12,.2,.09,0,-.13,0,.03),`#c4392a`,Oh(67))},(e,t,n)=>{f(e,n),e.position.set(u.x,u.y,2.26),e.rotation.z=t*2.1},{ao:!1});let p=(e,n,r,i)=>t.mover(e=>e.add(Y(r,r,1,0,0,0,8),i,Oh(69)),(t,r,i)=>{let a=f(t,i),o=e(r),s=n(r).clone().sub(o);t.position.copy(o).addScaledVector(s,.5),t.quaternion.setFromUnitVectors(G(0,1,0),s.clone().normalize()),t.scale.set(a||.001,s.length(),a||.001)},{ao:!1}),m=(e,t,n)=>{let r=d(e);return G(l.x+t*Math.cos(r)-n*Math.sin(r),l.y+t*Math.sin(r)+n*Math.cos(r),c)};p(e=>m(e,.43,0).setZ(2.26),e=>G(u.x+Math.cos(e*2.1)*.12,u.y+Math.sin(e*2.1)*.12,2.26),.018,`#c9ced4`),p(e=>G(a,m(e,-.6,-.1).y,c),()=>G(a,s+.2,c),.014,`#e8eef2`),kh(e,4,G(a+1.55,s,1.7),.3,()=>{let t=a+1.5,n=r(t,1.7)-.02;e.add(Y(.27,.27,.46,t,n+.23,1.7,28),`#dfe3e6`,{id:70}),e.add(new Si(.29,.13,28).translate(t,n+.52,1.7),`#b8bfc6`,{id:71}),e.add(new qa(.272,.022,6,32).rotateX(Math.PI/2).translate(t,n+.3,1.7),`#c4392a`,{id:72})});let h=a-.72,g=r(h,c);kh(e,4,G(h,g,c),.2,()=>{e.add(X(G(h,g,c),G(h,g+.86,c),.033,10),`#8d949c`,{id:73,mat:`metal`}),e.add(Y(.055,.045,.07,h,g+.88,c,12),`#4a5058`,{id:74})}),[[`#ff7a1a`,.1,.34,0],[`#ffc233`,.068,.25,2.1],[`#fff0a0`,.038,.15,4.3]].forEach(([e,n,r,i])=>{t.mover(t=>t.add(new Si(n,r,14).translate(0,r/2,0),e,{id:75,mat:`emit`}),(e,t,n)=>{let r=W(.7,1,n[4]);e.visible=r>.01,e.position.set(h+.008*i,g+.9,c+.012*i),e.scale.set(r||.001,Math.max(.001,r*(.85+Math.sin(t*9+i)*.18)),r||.001),e.rotation.z=-.16+Math.sin(t*6.3+i)*.13},{ao:!1})}),kh(e,4,G(a,s,o),.05,()=>jh(e,[G(a,s+.07,c),G(a,s+.04,o),G(a,i.y-.04,o)],.062,`#3a3f47`,76));let _=i.y+.15;kh(e,4,G(a-.4,_,o),.25,()=>jh(e,[G(a-.36,_,o-.03),G(h,_,o),G(h,g+.03,o),G(h,g+.05,c)],.036,`#8f969e`,78,`#e2e6ea`)),df(t,G(a,i.y,o+.09),G(a,s,o+.09),{n:20,r:.037,colour:`#ffa51e`,mat:`emit`,id:80,speed:2.4,wobble:.006,at:Ah(4)}),df(t,G(h,_,o+.06),G(h,g,o+.06),{n:17,r:.024,colour:`#fff7b8`,mat:`emit`,id:81,speed:3.6,wobble:.01,at:Ah(4)}),df(t,G(a+.68,i.y-.08,i.z+.17),G(a+.08,i.y-.05,o+.04),{n:7,r:.034,colour:`#ffa51e`,mat:`emit`,id:80,speed:2.2,wobble:.02,at:Ah(4)}),lf(e,t,{x:a-.33,y:r(a-.33,2.45)-.02,z:2.45,ry:.25,s:.84},{ch:4,phase:.6,vest:`#c23a2a`,hat:`#f4f1e8`,tool:uf.paper,angle:e=>.08+Math.sin(e*1.2)*.08})}function Bh(e,t,{face:n,meadow:r}){let i=-2.3,a=.12,o=n(4,-1.1,1).y-.03,s=Lh(n,[4],i,a)+.1;Ih(e,5,{x0:i,x1:a,y:o,z:s,tall:.62,frames:4,seed:51});let c=B(77);kh(e,5,G(-2.0999999999999996,o,s+.2),.35,()=>{for(let t=0;t<22;t++)e.add(Z(.04+c()*.045,t*3.9,0).translate(-2.1999999999999997+c()*.2,o+.04+c()*c()*.2,s+.1+c()*.42),c()>.8?`#5d5668`:`#17151b`,{id:79,vary:.4})}),Fh(e,t,{x:-1.6799999999999997,y:o,z:s+.19,ry:Math.PI,s:.86},{ch:5,chips:[`#17151b`,`#2c2833`,`#8d84a0`]});let l=e=>U(-.9499999999999997,-.18,.5-.5*Math.cos(e*.62)),u=(e,t)=>{let n=W(.4,.75,t[5]);return e.visible=n>.01,n};t.mover(e=>zd(e,`#17151b`,{seed:31}),(e,t,n)=>{let r=u(e,n);e.position.set(l(t),o+.03,s+.37),e.scale.setScalar(Math.max(.001,r*.8))},{ao:!1});for(let e of[0,1])t.mover(t=>{Jd(t,{stride:e?.055:-.012,hat:`#f4f1e8`}),t.at(.004,.395,0,{rz:-.04},()=>Yd(t,{pick:!1}))},(t,n,r)=>{let i=u(t,r);t.visible=i>.01&&(Math.floor(n*3.4)&1)===e,t.position.set(l(n)-.36,o,s+.38),t.scale.setScalar(Math.max(.001,i*.86))},{ao:!1});let d=.4,f=Lh(n,[0,1,2,3,4],.25,.55)+.1,p=r(d,2.3);kh(e,5,G(d,o,f),.1,()=>{for(let t of[-.16,.16])e.add(X(G(d+t,o-.04,f),G(d+t,p+.05,f),.022,8),`#c4573a`,{id:61}),e.add(X(G(d+t,p+.05,f),G(d+t,p+.04,2.3),.022,8),`#c4573a`,{id:61});for(let t=o+.1;t<p;t+=.34)e.add(J(.34,.022,.022,d,t,f-.03),`#8d949c`,{id:62});e.add(J(.36,.08,.5,.38,o-.04,s+.27,.02),`#5b5158`,{id:71})}),kh(e,5,G(d,p,2.3),.4,()=>e.at(d,p-.02,2.25,{s:.46},()=>Vd(e,1.75))),t.mover(e=>{for(let t of[0,.34])e.add(J(.28,.035,.24,0,t,0),`#e7b21d`,Oh(63));for(let t of[-.125,.125])for(let n of[-.105,.105])e.add(J(.025,.34,.025,t,.17,n),`#e7b21d`,Oh(63));for(let t=0;t<10;t++)e.add(Z(.045+t%3*.012,t*6.1,0).translate((t%4-1.5)*.055,.07+t%2*.05,(t%3-1)*.06),`#17151b`,{id:64,vary:.4})},(e,t,n)=>{let r=u(e,n),i=t/7%1,a=i<.12?0:i<.55?W(.12,.55,i):i<.68?1:1-W(.68,1,i);e.position.set(d,U(o+.01,p-.2,a),f+.07),e.scale.setScalar(Math.max(.001,r))},{ao:!1})}function Vh(e,t,{face:n}){let r=-1.05,i=1.52,a=n(7,.2,1).y-.03,o=Lh(n,[7],r,i)+.06;Ih(e,6,{x0:r,x1:i,y:a,z:o,tall:.68,frames:3,rails:!1,seed:93});let s=B(131);for(let[t,r]of[[[-2.55,.3],[-2.05,.55],[-1.7,.2],[-1.2,.42]],[[1.5,.62],[1.95,.22],[2.3,.5],[2.7,.28]],[[-.55,.62],[-.2,.3],[.2,.52],[.55,.24],[.95,.5]]].entries()){let i=t===2,a=r.map(([e,t])=>{let r=n(7,e,t);return i&&(r.z=o+.012),i?r:r.setZ(r.z+.09)});kh(e,6,a[0],.15+t*.15,()=>{ad(e,a,.045,.022,t===1?`#e8853a`:`#f6c73a`,{id:61+t,mat:`lit`,n:40,sides:6,vary:.35});for(let t=0;t<16;t++){let t=s()*(a.length-1),n=a[Math.floor(t)],r=a[Math.min(a.length-1,Math.floor(t)+1)],i=n.clone().lerp(r,t%1);e.add(new Ua(.022+s()*.028,0).translate(i.x+(s()-.5)*.09,i.y+(s()-.5)*.11,i.z+.035),s()>.5?`#fff0a8`:`#ffb52e`,{id:64,mat:s()>.7?`emit`:`crystal`})}})}let c=-.5,l=o+.33,u=G(n(7,.34).x,a+.34,o+.19);kh(e,6,G(c,a,l),.25,()=>{for(let t of[-.17,.17]){e.add(J(.56,.11,.08,c,a+.06,l+t,.045),`#2b2e35`,{id:66});for(let n=-2;n<=2;n++)e.add(Wu(.032,.095,c+n*.11,a+.06,l+t,10),`#9aa1aa`,{id:67})}e.add(J(.46,.15,.28,c,a+.19,l,.045),`#f0b81c`,{id:68}),e.add(J(.19,.18,.24,-.63,a+.34,l,.035),`#f6cc45`,{id:69}),e.add(J(.012,.11,.18,-.532,a+.35,l),`#8fd0f0`,{id:70,mat:`glass`}),e.add($(.032,-.6,a+.455,l+.07),`#fff6c0`,{id:11,mat:`emit`});let t=G(-.09999999999999998,a+.5,l-.04);e.add(X(G(-.37,a+.26,l),t,.045,9),`#f0b81c`,{id:71}),e.add(X(t,G(u.x-.27,u.y,u.z),.037,9),`#e7a312`,{id:72}),e.add($(.062,t.x,t.y,t.z),`#2b2e35`,{id:73})});let d=e=>W(.5,.8,e[6]);t.mover(e=>{e.add(Y(.048,.048,.15,0,0,0,12).rotateZ(Math.PI/2).translate(-.19,0,0),`#5d646e`,Oh(74)),e.add(Y(.018,.018,.14,0,0,0,8).rotateZ(Math.PI/2).translate(-.08,0,0),`#dbe2e8`,Oh(75)),e.add(new Si(.052,.1,6).rotateZ(-Math.PI/2).translate(.025,0,0),`#f2f6fa`,Oh(76));for(let t=0;t<4;t++)e.add(J(.09,.012,.012,-.06,Math.cos(t/4*Q)*.024,Math.sin(t/4*Q)*.024),`#9aa1aa`,Oh(77))},(e,t,n)=>{let r=d(n);e.visible=r>.01,e.position.set(u.x+Math.sin(t*26)*.008,u.y,u.z),e.rotation.x=t*17,e.scale.setScalar(Math.max(.001,r))},{ao:!1}),ff(t,20,{ch:6,rate:1.7,from:.9,make:(e,t)=>t%2?e.add($(.014,0,0,0,1,1,1,0),t%4==1?`#ffd24a`:`#ff8a1e`,{id:78,mat:`emit`}):e.add(Z(.022,t*8.3,0),`#8a7880`,Oh(79)),place:(e,t,n,r)=>{let i=n*2.4%1.9-.7;e.position.set(u.x+.07-t*(.12+n*7%5*.06),u.y+Math.sin(i)*t*.5-t*t*.42,u.z+Math.cos(n*3.1)*t*.22),e.rotation.set(t*8+n,t*6,0)}}),Fh(e,t,{x:1.22,y:a,z:o+.24,ry:Math.PI,s:.86},{ch:6,speed:.72,off:.35,chips:[`#6c5a62`,`#4fe0cc`,`#ffb52e`]}),kh(e,6,G(-.99,a,l),.6,()=>{for(let t=0;t<20;t++)e.add(Z(.038+s()*.045,t*2.7,0).translate(-.99+s()*.2,a+.04+s()*s()*.19,o+.2+s()*.36),s()>.72?s()>.5?`#ffb52e`:`#4fe0cc`:`#6c5a62`,{id:80,vary:.35})})}function Hh(e,t,n){Rh(e,t,n),zh(e,t,n),Bh(e,t,n),Vh(e,t,n)}var Uh=3.5,Wh=2.7,Gh=e=>{let t=Math.abs(Math.cos(e))/Uh,n=Math.abs(Math.sin(e))/Wh;return(t**5+n**5)**-.2*(1+(K(Math.cos(e)*5+3,Math.sin(e)*5)-.5)*.07)},Kh=[[`Топырақ`,.5,`#47301f`,`#6f4a2c`],[`Саз`,.62,`#b57a43`,`#dca566`],[`Сулы құм`,.62,`#3f8ea0`,`#a9cfb0`],[`Құмтас`,.68,`#a04f36`,`#d08655`],[`Көмір`,.52,`#0f0e11`,`#3a353d`],[`Әктас`,.7,`#a99d86`,`#dbd0b6`],[`Тақтатас`,.58,`#343c47`,`#626e78`],[`Түпкі тау жынысы`,.86,`#4b414b`,`#7b6a6e`]],qh=Kh.reduce((e,t)=>[...e,e[e.length-1]-t[1]],[0]),Jh=e=>(3.4-e)*.56,Yh=e=>(qh[e]+qh[e+1])/2,Xh=e=>(t,n)=>qh[e]+(e===0?(q(t*.9,n*.9)-.5)*.34:(q(t*.8+e*7,n*.8)-.5)*.26),Zh=e=>e<Kh.length-1?Xh(e+1):()=>qh[Kh.length];function Qh(e,t,n=.5){let r=Wh;for(let e=0;e<3;e++)r=Math.sqrt(Math.max(0,Gh(Math.atan2(r,t))**2-t*t));return G(t,U(Xh(e)(t,r),Zh(e)(t,r),n)+Jh(e),r)}var $h=(e,t)=>Xh(0)(e,t)+Jh(0);function eg(e,t){let n=B(163);return Kh.forEach(([,,t,r],i)=>{let a=Xh(i),o=i<Kh.length-1?Xh(i+1):()=>qh[Kh.length],s=Jh(i);e.morph(1,`arrive`,{at:[0,-s,0],phase:i*.075},()=>e.at(0,s,0,{},()=>{id(e,260,12,(e,t)=>{let n=e*Q,r=Gh(n),s=Math.cos(n)*r,c=Math.sin(n)*r,l=1+Math.sin(t*Math.PI)*(K(n*9,i*3+t*4)-.45)*.05;return G(s*l,U(a(s,c),o(s,c),t),c*l)},e=>ud(t,r,Math.atan2(e.z,e.x)*4.6,e.y*1.5).multiplyScalar(.9+K(e.x*4+e.z,e.y*9)*.22),{id:20+i,mat:`rock`,out:e=>G(e.x,0,e.z)}),nd(e,Gh,a,(e,n)=>i===0?H(V(`#5f8128`),V(`#97a842`),q(e*1.6,n*1.6)*1.6-.35):H(V(t),V(r),q(e*2.4,n*2.4)*1.5-.2),{rings:30,spokes:130,flat:!0,id:i===0?1:20+i});for(let s=0;s<46;s++){let c=n()*Q,l=Gh(c),u=Math.cos(c)*l,d=Math.sin(c)*l,f=U(a(u,d)-.08,o(u,d)+.08,n());e.add(Z(.03+n()*n()*.1,s+i*53,0,1.2,.7,1).translate(u*.995,f,d*.995),i===4?`#221f26`:H(V(t),V(r),n()*1.4).getStyle(),{id:30,vary:.3})}tg(e,n,i,a,o)}))}),Hh(e,t,{face:Qh,meadow:$h}),{foot:[4.1,3.3,0],shadeAll:!0,float:.06,low:qh[Kh.length]+Jh(7)-.3,high:Jh(0)+1.7}}function tg(e,t,n,r,i){let a=(e,t=.5)=>{let n=U(-3.5*.82,Uh*.82,e),a=Math.atan2(Wh,n),o=Wh;for(let e=0;e<3;e++)o=Math.sqrt(Math.max(0,Gh(Math.atan2(o,n))**2-n*n));return G(n,U(r(n,o),i(n,o),t),o||Math.sin(a)*Gh(a))},o=(t,n,r)=>e.morph(2,`grow`,{at:[n.x,n.y,n.z],phase:t},r);if(n===0){ld(e,Gh,r,t,()=>!0,230);let n=(e,t)=>!(e>.4&&t>.1);for(let[i,a]of cd(t,Gh,17,.8,(e,t)=>n(e,t)&&t<.6,.45))Yu(e,i,r(i,a)-.05,a,.65+t()*.6,t,{tone:t()});for(let[i,a]of cd(t,Gh,18,.5,n,.25))Zu(e,i,r(i,a)-.03,a,.07+t()*.07,t);for(let[n,i]of cd(t,Gh,110,.2,()=>!0,.15))Qu(e,n,r(n,i),i,t);let i=r(1.9,.9);for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.add(J(.05,1.5,.05).applyMatrix4(new rn().makeShear(0,0,-t*.2,-n*.2,0,0)).translate(1.9+t*.34,i+.72,.9+n*.34),`#b9422f`,{id:97});for(let t of[.35,.8,1.2])e.add(J(.66-t*.4,.035,.66-t*.4,1.9,i+t,.9),`#e0a01c`,{id:98});e.add(J(.3,.16,.3,1.9,i+1.52,.9,.03),`#3f5d78`,{id:99}),e.add(Y(.035,.035,1.5,1.9,i+.7,.9,8),`#8d949c`,{id:8,mat:`metal`})}if(n===1)for(let n=0;n<14;n++){let r=a((n+t())/14,.02);ad(e,[r.clone().add(G(0,.04,.02)),r.clone().add(G((t()-.5)*.2,-.16-t()*.1,.07)),r.clone().add(G((t()-.5)*.35,-.34-t()*.2,.05))],.028,.004,`#caa37a`,{id:4,n:12,sides:5})}if(n===2)for(let n=0;n<90;n++){let n=a(t(),.2+t()*.65);e.add($(.025+t()*.035,n.x,n.y,n.z+.015,1,1.45,.7,1),t()>.3?`#7fe0ff`:`#2fa6dd`,{id:29,mat:`lit`})}if(n===4)for(let n=0;n<70;n++){let r=a(t(),.12+t()*.76);e.add(Z(.03+t()*.06,n*3.3,0,1.3,.8,.5).translate(r.x,r.y,r.z),t()>.82?`#b9b3c6`:`#17151b`,{id:13,mat:t()>.82?`crystal`:`glass`,vary:.35})}if(n===5)for(let n=0;n<9;n++){let r=a((n+.5)/9+(t()-.5)*.05,.25+t()*.5);for(let n=0;n<3;n++)e.add(new qa(.1-n*.032,.014,5,16,Q*.86).rotateZ(t()*6+n).translate(r.x,r.y,r.z+.02),`#f6efdc`,{id:31})}if(n===3){let n=a(.7,.5);o(.1,n,()=>{e.add($(.5,n.x,n.y-.07,n.z-.06,1.7,.4,.42),`#100c0a`,{id:33,mat:`glass`}),e.add($(.36,n.x+.06,n.y+.13,n.z-.04,1.7,.36,.45),`#ffd75c`,{id:34,mat:`lit`});for(let r=0;r<9;r++)e.add($(.025+t()*.03,n.x-.55+t()*1.2,n.y+.1+t()*.12,n.z+.14,1,1,1,1),`#fff2b0`,{id:34,mat:`emit`})})}if(n===7){for(let[n,r,i]of[[.2,.42,.3],[.29,.28,.45],[.12,.24,.55]]){let s=a(n,.45);o(i,s,()=>od(e,G(s.x,s.y,s.z-.05),G((n-.2)*2,.25,1),r,`#ffb52e`,t,{count:7}))}for(let[n,r]of[[.6,`#4fe0cc`],[.84,`#a98bff`]]){let i=a(n,.55);o(.65,i,()=>od(e,G(i.x,i.y,i.z-.05),G((n-.7)*2,.1,1),.3,r,t,{count:6}))}}}var ng=.74,rg=[0,7.2,11.9,16.6],ig=-2.3,ag=.34;function og(e,t){let n=Up(e,t)/ag,r=Math.floor(n);return(r+W(.72,1,n-r))*ag}var sg=[[-6,`#6d5a44`],[-2,`#8d7a58`],[-1,`#6f9455`],[0,`#8cad5e`],[1,`#b6c368`],[2,`#d9cb72`],[3,`#d7ae5c`],[5,`#bd8548`],[7,`#9c6440`],[9,`#82584a`],[10,`#b6aaa2`],[11,`#f4f6f8`]],cg=e=>{let t=Math.floor(e/ag+.12),n=sg[0][1];for(let[e,r]of sg)t>=e&&(n=r);return V(n)},lg=(e,t)=>og(e,t);function ug(e,t,n=null){let r=n!==null,i=B(419),a=e.stack[e.stack.length-1];e.stack.push(a.clone().multiply(new rn().makeScale(1,1,ng)));let o=(t,i,a,o,s,c=og(i,a))=>{r?t===n&&s():e.morph(1,`arrive`,{at:[0,c-rg[t],0],phase:o},()=>e.at(0,rg[t],0,{},s))},s=(e,t)=>(e-1)*.16+K(t*.35,e*5)*.12;r&&n!==0||(nd(e,bp,og,(e,t,n,r)=>{let i=cg(Up(e,t)).multiplyScalar(.94+K(e*5,t*5)*.12);return r<.82?i.multiplyScalar(.58):i},{rings:190,spokes:520,flat:!0,id:1}),id(e,300,6,(e,t)=>{let n=e*Q,r=bp(n),i=Math.cos(n)*r,a=Math.sin(n)*r;return G(i,U(og(i,a),ig,t),a)},e=>e.y>-1.7499999999999998?H(V(`#8a5f3a`),V(`#c08e5a`),K(e.x*2+e.z,e.y*4)):V(`#54443a`),{id:21,mat:`rock`,out:e=>G(e.x,0,e.z)}),nd(e,bp,()=>ig,()=>V(`#3e332c`),{rings:4,spokes:160,flat:!0,id:22}));let c=(e,t,n=1.012)=>G(Math.cos(e)*bp(e)*n,t,Math.sin(e)*bp(e)*n),l=[`#a9713c`,`#1789b8`,`#4f8a2c`,`#c4532f`],u=(t,n,r)=>{let i=Array.from({length:121},(e,n)=>c(n/120*Q,t));e.add(Ku(i,r,360,7),n,{id:40+Math.round(t),mat:`lit`,vary:.04})};r&&n!==0||u(-1.7999999999999998,l[0],.1),n>0&&y(n,l[n]);for(let t=1;t<4&&!r;t++)e.morph(1,`grow`,{at:[0,rg[t],0],phase:s(t,0)},()=>{nd(e,e=>bp(e)*1.012,()=>rg[t]-.04,()=>V([``,`#bfe9ff`,`#e2f4c4`,`#ffe6d2`][t]),{rings:10,spokes:140,flat:!0,mat:`bell`}),u(rg[t]-.04,l[t],.085)});for(let t of r?[]:[.12,.98,2.16,3.02])for(let n=1;n<4;n++){let r=n===1?og(Math.cos(t)*bp(t),Math.sin(t)*bp(t)):rg[n-1];e.morph(1,`grow`,{at:c(t,r).toArray(),phase:.45+n*.12},()=>{for(let i=r+.3;i<rg[n]-.3;i+=.52)e.add(X(c(t,i),c(t,i+.26),.035,5),`#5d6670`,{id:60})})}r&&dg(e,n?0:.35);let d=(e,t)=>t<Ep(e)-.05&&Math.abs(e- -.6)<3.05&&t>-6.1&&Up(e,t)<.5,f=(e,t)=>t>=Ep(e)+.3&&$u(e,t,Dp)<.56&&Vp(e,t)>.02,p=(t,n)=>nd(e,bp,()=>.05,()=>V(n),{rings:130,spokes:360,flat:!0,id:3,mat:`lit`,skip:(e,n,r)=>!t((e[0]+n[0]+r[0])/3,(e[1]+n[1]+r[1])/3)});o(1,0,0,0,()=>p(d,`#1f7fb4`),wp),o(1,0,0,.06,()=>p(f,`#2596c9`),Tp);let m=(t,n,r=`#35aee0`)=>{let i=new Ni(t.map(([e,t])=>G(e,0,t))),a=Math.ceil(i.getLength()/.42);for(let t=0;t<a;t++){let c=i.getPoint(t/a),l=i.getPoint((t+1)/a),u=n*(.45+t/a*.55);o(1,c.x,c.z,s(1,c.x),()=>e.add(X(G(c.x,.08,c.z),G(l.x,.08,l.z),u,7),r,{id:3,mat:`lit`,vary:.05}),og((c.x+l.x)/2,(c.z+l.z)/2)+.04)}};m([[-5.2,-6.6],[-4.1,-5.4],[-3.4,-4.4],[-2.5,-3.7]],.17),m([[1.9,-7.9],[1.1,-6.5],[1.3,-5.4],[.7,-4.5]],.15),m([[-8.2,-3.3],[-6.4,-2.7],[-5.1,-1.2],[-3.1,-.4],[-.6,.2]],.17),m([[7.6,-1.4],[6.1,-.9],[4.4,-1.2],[2.4,-.4],[.2,.9]],.13),m([[.35,2.5],[-1.5,3.25],[-3.2,3.1],[-4.5,3.2],[-6.9,3]],.08,`#6fd0f0`);for(let[t,n,r]of[[-7.4,.2,.55],[6.9,-1.9,.42],[Fp[0]-.2,Fp[1]+.2,.75]])o(1,t,n,s(1,t),()=>e.add(Y(r,r,.07,t,.06,n,26),`#2a8fc4`,{id:3,mat:`lit`,vary:.03}),og(t,n)+.06);let h=(e,t)=>!(Np(e,t)||jp(e,t)||Mp(e,t)||Pp(e,t))&&Bp(e,t)>3.35&&$u(e,t,Dp)>.95&&$u(e,t,Op)>.4&&$u(e,t,kp)>.35&&!(Math.abs(e- -.6)<3.2&&t<Ep(e)+.7&&t>-6.2),g=(e,t)=>h(e,t)&&Up(e,t)<2.7&&(e<-2.2&&t<1.2||t<-6||q(e*.5+9,t*.5)>.6);for(let[t,n]of cd(i,bp,330,.47,g,.3,3e4))o(2,t,n,s(2,t)+i()*.08,()=>{i()>.86?Xu(e,t,0,n,.22+i()*.12,i,[`#8aa53a`,`#d2a63a`,`#c9752f`]):Yu(e,t,-.02,n,.5+i()*.5,i,{tone:i()})});for(let[t,n]of cd(i,bp,150,.5,(e,t)=>h(e,t)&&!g(e,t)&&Up(e,t)<1.2,.35,2e4))o(2,t,n,s(2,t)+i()*.08,()=>Zu(e,t,0,n,.08+i()*.09,i,i()>.5?`#7d9c34`:`#98ac45`));for(let t=-7.1;t<-4.65;t+=.3)for(let n=3.45;n<6.3;n+=.32)Vp(t,n)<.25||o(2,t,n,s(2,t),()=>e.add(J(.24,.18,.26,t,.09,n,.05),i()>.45?`#eec04f`:`#d9a335`,{id:10,vary:.2}));for(let t=-4.05;t<-2;t+=.34)for(let n=3.7;n<7.05;n+=.42)Vp(t,n)<.25||o(2,t,n,s(2,t),()=>{e.add(J(.2,.08,.43,t,.04,n,.03),`#86542f`,{id:13,vary:.2}),i()>.45&&Zu(e,t,.07,n,.065,i,`#5f9a34`)});let _=(t,n)=>{let r=new Ni(t.map(([e,t])=>G(e,0,t))),i=Math.ceil(r.getLength()/.34);for(let t=0;t<i;t++){let a=r.getPoint(t/i),c=r.getPoint((t+1)/i),l=(a.x+c.x)/2,u=(a.z+c.z)/2;if(Vp(l,u)<.15)continue;let d=a.distanceTo(c),f=Math.atan2(c.x-a.x,c.z-a.z);o(3,l,u,s(3,l),()=>e.at(l,0,u,{ry:f},()=>{e.add(J(n,.08,d+.05,0,.05,0),`#4c5058`,{id:81,vary:.04}),t%2==0&&e.add(J(.045,.02,d*.6,0,.1,0),`#f6efdc`,{id:82,mat:`lit`})}),og(l,u)+.03)}};_(Op,.42),_(kp,.34),_([[3,-2.15],[5.6,-2.2],[8.6,-2.35]],.3),_([[2.2,2.2],[.5,1.5],[-2.2,1.75],[-5.4,2.2]],.28);let v=[`#e9dcc0`,`#c9573f`,`#8fb0c4`,`#d9a441`,`#e7e4dc`];for(let t=0;t<4;t++)for(let n=0;n<3;n++){let r=4.15+t*1.25+(i()-.5)*.15,a=-5.9+n*1.35+(i()-.5)*.15;if(Vp(r,a)<.5)continue;let c=.5+i()*i()*1.25;o(3,r,a,s(3,r)+i()*.08,()=>e.at(r,0,a,{},()=>Fd(e,.6+i()*.2,c,.55+i()*.2,v[(t+n*2)%5],{seed:40+t*5+n})))}for(let[t,n,r]of[[8.75,-3.55,2.1],[8.9,-2.55,1.7]])o(3,t,n,s(3,t),()=>e.at(t,0,n,{},()=>Id(e,r,.15)));for(let[t,n,r,i]of[[-6.55,1.25,.5,.95],[-5.45,2,-.4,.7],[1.45,-.5,-.28,.72]])o(3,t,n,s(3,t),()=>e.at(t,0,n,{ry:r,s:i},()=>bd(e,{w:1.1,h:.6,d:.8,wall:`#e7d6b6`,roof:`#a8483a`})));for(let[t,n,r]of[[5.3,-.35,.8],[6.55,.15,.7],[7.3,-.7,.62]])o(3,t,n,s(3,t),()=>e.at(t,0,n,{ry:.4,s:r},()=>Md(e)));for(let t=0;t<18;t++){let n=Sp-Cp+t/18*Cp*2,r=Sp-Cp+(t+1)/18*Cp*2,i=(n+r)/2,a=Math.atan2(r-n,Ep(r)-Ep(n));o(3,i,Ep(i),s(3,i),()=>e.at(i,0,Ep(i),{ry:a},()=>{e.add(J(.34,.5,Math.hypot(r-n,Ep(r)-Ep(n))+.03,0,.25,0),`#d6cebb`,{id:11}),e.add(J(.44,.07,.12,0,.54,0),t%3?`#b9422f`:`#eef0f0`,{id:12})}),wp+.05)}o(3,.15,1.75,s(3,0),()=>e.at(.15,0,1.75,{ry:.45},()=>{e.add(J(2,.1,.4,0,.18,0),`#a8744a`,{id:52});for(let t of[-.95,-.35,.35,.95])for(let n of[-.17,.17])e.add(Y(.025,.025,.26,t,.28,n,6),`#7a5532`,{id:53})}),.02);for(let t=0;t<4;t++){let n=Ip-t*.56;for(let r=0;r<26;r++){let i=r/26*Q,a=(r+.72)/26*Q,c=e=>G(Fp[0]+Math.cos(e)*n/.95,.07,Fp[1]+Math.sin(e)*n/1.06),l=c((i+a)/2);Vp(l.x,l.z)<.2||o(3,l.x,l.z,s(3,l.x),()=>e.add(X(c(i),c(a),.065,6),t%2?`#e2a23c`:`#c4532f`,{id:83+t,mat:`lit`}),og(l.x,l.z)+.05)}}for(let[t,n]of[[3.6,-.9],[2.9,-3.7],[-2.3,.7]])o(3,t,n,s(3,t),()=>e.at(t,0,n,{s:.62},()=>wd(e,2.4)));return[[9,1.9,2.3],[7.9,3.4,1.8],[-8.4,-.9,2]].forEach(([i,a,c],l)=>{o(3,i,a,s(3,i),()=>e.at(i,0,a,{ry:-Math.PI/2},()=>Nd(e,c)));let u=s(3,i);r&&n!==3||t.mover(e=>Pd(e,c*.46),(e,t,n)=>{let o=Math.min(1,Math.max(0,(n[1]-u*.65)/.35)),s=o*o*(3-2*o),d=r?0:U(og(i,a),rg[3],s);e.position.set(i,d+c+.03,(a+.24)*ng),e.rotation.set(0,0,-t*1.1-l*2),e.visible=!0},{ao:!1})}),e.stack.pop(),r?{foot:[11.4,8.8,0],shadeAll:!0,float:.1,low:n?-.9:-2.5999999999999996,high:n===0?7:4}:{foot:[11.4,8.8,0],shadeAll:!0,float:.1,low:-2.5999999999999996,high:rg[3]+3};function y(t,n){let r=e=>bp(e)*1.045;nd(e,r,()=>-.06,()=>V(`#f1ead8`),{rings:10,spokes:160,flat:!0,id:61}),nd(e,r,()=>-.52,()=>V(`#bdb29a`),{rings:4,spokes:160,flat:!0,id:62}),id(e,220,2,(e,t)=>{let n=e*Q,i=r(n);return G(Math.cos(n)*i,-.06-t*.46,Math.sin(n)*i)},()=>V(n),{id:63,out:e=>G(e.x,0,e.z)});let i=Array.from({length:121},(e,t)=>{let n=t/120*Q;return G(Math.cos(n)*r(n),-.04,Math.sin(n)*r(n))});e.add(Ku(i,.11,360,7),n,{id:64,mat:`lit`,vary:.04});let a=(e,t)=>Math.hypot(e,t)<r(Math.atan2(t,e))-.35;for(let t=-9;t<=9;t+=3)for(let n=-11.4;n<11.4;n+=.3)a(t,n)&&a(t,n+.3)&&e.add(J(.03,.012,.3,t,-.045,n+.15),`#b7ab8c`,{id:61,mat:`lit`,vary:.02}),a(n,t)&&a(n+.3,t)&&e.add(J(.3,.012,.03,n+.15,-.045,t),`#b7ab8c`,{id:61,mat:`lit`,vary:.02})}}function dg(e,t){e.at(-3,t,8.55,{},()=>{e.add(Y(.62,.62,.06,0,.02,0,36),`#fbf6ea`,{id:65}),e.add(new qa(.62,.045,6,40).rotateX(Math.PI/2).translate(0,.06,0),`#2a2f36`,{id:66}),e.add(new Si(.17,.62,4).rotateX(-Math.PI/2).scale(1,.4,1).translate(0,.12,-.26),`#c4392a`,{id:67,mat:`lit`}),e.add(new Si(.17,.5,4).rotateX(Math.PI/2).scale(1,.4,1).translate(0,.12,.26),`#3a414c`,{id:68,mat:`lit`})});for(let n=0;n<6;n++)e.add(J(.5,.12,.24,-7.25+n*.5,t+.06,7.15),n%2?`#fbf6ea`:`#2a2f36`,{id:69+n%2,mat:`lit`})}var fg=19.6,pg=11.6,mg=4,hg=e=>{let t=(e+fg/2)/fg*mg,n=Math.min(3,Math.max(0,Math.floor(t))),r=t-n;return U(n%2?0:.85,n%2?.85:0,r)},gg=[5.9,-2.2],_g=(e,t)=>1.7*Math.exp(-((e-gg[0])**2+(t-gg[1])**2)/3.4)+.45*Math.exp(-((e+.4)**2+(t+3.2)**2)/2.5),vg=(e,t)=>hg(e)+_g(e,t),yg=[[[-8.3,3.9],[-7.4,2.3],[-5.9,2.5],[-5.1,.7]],[[-5.1,.7],[-3.3,-.3],[-2.1,2.5],[.1,3],[1.2,1.5]],[[1.2,1.5],[2,-.4],[3.9,.7],[5,-.6],[4.8,-1.8],[gg[0],gg[1]]]],bg=[yg[0].at(-1),yg[1].at(-1),gg],xg=[[-2.4,-6],[-1.7,-3.2],[-3,-1.2],[-3.7,1.8],[-2.8,3.6],[-3.4,6]];function Sg(e,t){let n=B(521),r=(e,t)=>{let n=H(V(`#efe5c8`),V(`#e6d9b4`),q(e*1.4,t*1.4)),r=q(e*.42+3,t*.42);r>.52&&(n=H(n,V(`#bccf8e`),W(.52,.57,r))),r>.66&&(n=H(n,V(`#8fb06a`),W(.66,.7,r)));let i=_g(e,t);i>.12&&(n=H(n,H(V(`#e2c583`),V(`#b98756`),W(.5,1.5,i)),W(.12,.35,i)));let a=Math.abs((i+.02)%.22-.11);i>.18&&a<.022&&(n=H(n,V(`#7e5b3c`),.75));let o=$u(e,t,xg);o<.5&&(n=H(V(`#4fa8cf`),n,W(.28,.5,o))),Math.min(Math.abs((e+100)%2.45-1.22),Math.abs((t+100)%2.3-1.15))>1.13&&(n=n.multiplyScalar(.88));let s=Math.min(fg/2-Math.abs(e),pg/2-Math.abs(t));return s<.42&&(n=V(s>.3?`#3a4a52`:`#f6f0dc`)),Math.abs((e+fg/2)/(fg/mg)%1-.5)>.485&&(n=n.multiplyScalar(.82)),n};id(e,300,180,(e,t)=>{let n=(e-.5)*fg,r=(t-.5)*pg;return G(n,vg(n,r),r)},e=>r(e.x,e.z),{id:1,out:()=>G(0,1,0)}),id(e,300,4,(e,t)=>{let n=(e-.5)*fg,r=(t-.5)*pg;return G(n,vg(n,r)-.16,r)},()=>V(`#c9b98f`),{id:22,mat:`rock`,out:()=>G(0,-1,0)});for(let t of[-1,1])id(e,200,1,(e,n)=>{let r=(e-.5)*fg,i=t*pg/2;return G(r,vg(r,i)-n*.16,i)},()=>V(`#a8956c`),{id:23,out:()=>G(0,0,t)}),id(e,60,1,(e,n)=>{let r=t*fg/2,i=(e-.5)*pg;return G(r,vg(r,i)-n*.16,i)},()=>V(`#a8956c`),{id:24,out:()=>G(t,0,0)});let i=(t,n,r,i=1)=>e.at(t,vg(t,n)-.02,n,{s:i},r);for(let[t,r]of[[-8.4,-4.4],[-7.7,-4],[-8,-3.1],[8.3,3.9],[7.5,4.4],[8.6,2.8],[-.2,-4.6],[.6,-4.2],[3,4.6],[-8.6,-.7]])i(t,r,()=>Yu(e,0,0,0,.85+n()*.55,n,{tone:n()}));i(yg[0][0][0],yg[0][0][1],()=>{e.add(Y(.035,.012,.9,0,.45,0,8),`#8d949c`,{id:8,mat:`metal`}),e.add($(.27,0,1,0),`#d8483a`,{id:90,mat:`lit`})}),yg.forEach((t,n)=>{let r=new Ni(t.map(([e,t])=>G(e,0,t))),i=Math.round(r.getLength()/.42);for(let t=1;t<i;t++){let a=r.getPointAt(t/i),o=r.getTangentAt(t/i),s=vg(a.x,a.z);e.morph(n+1,`grow`,{at:[a.x,s,a.z],phase:t/i*.62},()=>e.at(a.x,s+.05,a.z,{ry:Math.atan2(o.x,o.z)},()=>e.add(J(.15,.07,.27,0,0,0,.03),`#c4432f`,{id:91,mat:`lit`,vary:.05})))}});let a=[`#e8a21c`,`#2b8fc0`,`#3f8a46`];bg.forEach(([n,r],i)=>{let o=vg(n,r);e.add(Y(.46,.5,.09,n,o+.02,r,28),`#f8f3e2`,{id:92}),e.add(new qa(.42,.05,6,30).rotateX(Math.PI/2).translate(n,o+.09,r),`#3a4a52`,{id:93}),e.morph(i+1,`grow`,{at:[n,o,r],phase:.66},()=>{e.add(Y(.05,.06,2.5,n,o+1.25,r,10),`#6b4a2c`,{id:52}),e.add($(.1,n,o+2.55,r),`#f6c322`,{id:94,mat:`lit`})}),t.mover(e=>{for(let t=0;t<7;t++){let n=.19,r=.82-t*.075;e.add(J(n,r,.045,t*n+n/2+.05,0,0),a[i],{id:95+i,mat:`lit`,vary:.04})}},(e,t,a)=>{let s=Math.min(1,Math.max(0,(a[i+1]-.66*.65-.06)/.28));e.visible=s>.01,e.position.set(n,o+2.05,r),e.rotation.y=-.18+Math.sin(t*2.1+i*2)*.16,e.scale.set(Math.max(.001,s),Math.max(.001,s),1)},{ao:!1})});let o=(t,n,r,a,o,s=1.25)=>{let c=vg(n,r);e.morph(t,`grow`,{at:[n,c,r],phase:a},()=>i(n,r,o,s))},[s,c]=bg[0];o(1,s-2,c-1.1,.55,()=>{Yu(e,0,0,0,1.5,n),Yu(e,.5,0,.35,1.05,n,{tone:1}),Yu(e,-.45,0,.3,.9,n)}),o(1,s-.1,c-1.9,.65,()=>{e.add(Y(.85,.9,.12,0,.06,0,30),`#cdbb8e`,{id:40}),e.add(Y(.72,.72,.06,0,.13,0,30),`#2a93c6`,{id:3,mat:`water`}),e.add($(.17,.15,.2,.1,1.4,.5,.8),`#c8402f`,{id:41}),e.add(Y(.015,.015,.5,.15,.45,.1,6),`#7a5532`,{id:52})}),o(1,s+1.8,c-.9,.75,()=>{for(let t=-3;t<=3;t++){e.add(J(.14,.09,1.5,t*.22,.05,0,.03),`#8a5a34`,{id:13});for(let r=-3;r<=3;r++)e.add(new Si(.055,.34+n()*.1,4).translate(t*.22,.26,r*.2),n()>.4?`#efc04c`:`#d99f2e`,{id:10,mat:`leaf`})}}),o(1,s+1.9,c+1.3,.85,()=>{for(let t=0;t<22;t++){let r=n()*Q,i=Math.sqrt(n())*.55;e.add(Z(.13+n()*.12,t*2.7,0).translate(Math.cos(r)*i,.1+(.55-i)*.9*n(),Math.sin(r)*i),n()>.7?`#b9763f`:`#47424b`,{id:13,vary:.35})}e.at(.75,0,.25,{ry:-.6,s:1.7},()=>Rd(e,{swing:.9}))});let[l,u]=bg[1];o(2,l+1.9,u+.9,.55,()=>{e.add(Y(.42,.55,.18,0,.09,0,24),`#5a4632`,{id:42}),e.add(Y(.07,.09,1.9,0,1.1,0,12),`#c99a3a`,{id:43,mat:`metal`}),e.add($(.13,0,2.12,0),`#c99a3a`,{id:44,mat:`metal`}),e.add(X(G(-.95,1.86,0),G(.95,2.18,0),.045,8),`#c99a3a`,{id:43,mat:`metal`});for(let[t,r,i]of[[-.95,1.86,`green`],[.95,2.18,`dark`]]){for(let n of[-.36,.36])e.add(X(G(t,r,0),G(t+n,r-.92,0),.012,5),`#8d949c`,{id:8,mat:`metal`});if(e.add(Y(.47,.32,.11,t,r-.97,0,28),`#d9ac45`,{id:45,mat:`metal`}),i===`green`)Yu(e,t,r-.93,0,.62,n,{young:!0});else for(let i=0;i<7;i++)e.add(Z(.1+n()*.06,i*3,0).translate(t+(n()-.5)*.4,r-.86+(i>4?.13:0),(n()-.5)*.3),`#3d3841`,{id:13})}}),o(2,l-.9,u-2,.75,()=>{e.add(new qa(.7,.1,10,40).translate(.2,1.25,0),`#3a4a52`,{id:46,mat:`metal`}),e.add(new Ka(.68,30,20).scale(1,1,.14).translate(.2,1.25,0),`#d6f1ff`,{id:47,mat:`bell`}),e.add(X(G(-.3,.74,0),G(-.95,.06,0),.12,10),`#9a5c32`,{id:48}),Zu(e,.35,0,-.35,.3,n)});let[d,f]=bg[2];o(3,d-.2,f+2.2,.72,()=>{for(let t of[-1,1]){ad(e,[G(t*1,.04,.55),G(t*.62,.22,.12),G(t*.2,.3,0)],.17,.26,`#d99f74`,{id:49,n:14,sides:10,flatten:.75});for(let n=0;n<4;n++)ad(e,[G(t*.27,.33,-.28+n*.17),G(t*.5,.58,-.3+n*.18),G(t*.52,.82-n*.03,-.3+n*.18)],.085,.055,`#e2aa7e`,{id:60+n,n:10,sides:7})}e.add($(.42,0,.36,0,1.05,.55,1),`#5d3d24`,{id:64}),ad(e,[G(0,.5,0),G(.04,.95,0),G(0,1.32,.02)],.06,.035,`#5f8a2c`,{id:65,n:10,sides:7});for(let t of[-1,1])e.add($(.34,0,0,0,1,.2,.56).rotateZ(t*.5).translate(t*.31,1.34+(t>0?.12:0),0),t>0?`#86bb3c`:`#6da233`,{id:66,mat:`lit`})},1.42);for(let[t,r,i,a]of[[-1.5,-.6,1,.8],[1.2,-.5,1.25,.86],[1.7,.7,.85,.92],[-.7,-1.5,.9,.97],[.7,-1.7,1.05,.9]])o(3,d+t,f+r,a,()=>Xu(e,0,0,0,i*.5,n,[`#6f9c36`,`#98b53c`,`#d3a834`]));return{foot:[10.4,6.4,0],shadeAll:!0,float:.07,low:-.7,high:5.4}}function Cg(e,t,n,r,i=[`#5f8128`,`#97a842`]){let a=ed(n,.28,r),o=(e,t)=>(q(e*.8+r,t*.8)-.5)*.16;nd(e,a,o,(e,t)=>H(V(i[0]),V(i[1]),q(e*1.5+r,t*1.5)*1.7-.4),{rings:26,spokes:110,flat:!0}),id(e,150,22,(e,t)=>{let i=e*Q,s=Math.max(.004,(1-t)**.72*(1+(K(Math.cos(i)*4+t*8+r,Math.sin(i)*4-t*6)-.5)*.5*Math.min(1,t*5))),c=a(i)*s,l=Math.cos(i)*c,u=Math.sin(i)*c;return G(l,o(Math.cos(i)*a(i),Math.sin(i)*a(i))*(1-t)-t*n*.82,u)},e=>{let t=e.y,n=t>-.35?[`#47301f`,`#6f4a2c`]:t>-1.05?[`#b97c3c`,`#e6b365`]:t>-1.75?[`#96482f`,`#c46e44`]:[`#6a5f66`,`#938389`];return ud(n[0],n[1],Math.atan2(e.z,e.x)*5,t*2.2).multiplyScalar(.85+K(e.x*3+e.z,t*4)*.34)},{id:21,mat:`rock`,out:e=>G(e.x,-.6,e.z)}),ld(e,a,o,t,()=>!0,Math.round(n*55));for(let[r,i]of cd(t,a,Math.round(n*9),.34,()=>!0,.2))Qu(e,r,o(r,i),i,t);return{rim:a,top:o}}var wg=e=>({foot:[e+.5,e+.5,0],float:.13,low:-e*.82-.3}),Tg=G(-1.75,6.15,-.7);function Eg(e,t){let n=B(601),{top:r}=Cg(e,n,3.3,2);e.at(1.15,0,-.35,{ry:-.12},()=>Nd(e,4.6)),t.mover(e=>Pd(e,2.15),(e,t,n)=>{e.position.set(1.18,4.63,-.1),e.rotation.set(0,-.12,-(t*(.9+n[1]*1.6)))},{ao:!1}),e.at(2.1,0,.9,{ry:-.2,s:.6},()=>Nd(e,3.4)),t.mover(e=>Pd(e,.95),(e,t,n)=>{e.position.set(2.04,2.07,1.07),e.rotation.set(0,-.2,-(t*(1.2+n[1]*1.9)+1))},{ao:!1});for(let t=0;t<3;t++)for(let n=0;n<2;n++){let r=-2.05+t*.78+n*.12,i=.35+n*.85;e.add(J(.66,.05,.7).rotateX(.6).translate(r,.5,i),`#1f3f73`,{id:74,mat:`glass`}),e.add(J(.7,.03,.74).rotateX(.6).translate(r,.47,i-.02),`#dfe5ea`,{id:75}),e.add(Y(.025,.025,.46,r,.23,i-.05,6),`#8d949c`,{id:8,mat:`metal`})}for(let[t,i]of[[-2.6,-.8],[-2.2,-1.7],[.1,-2.5],[2.6,-1.1]])Yu(e,t,r(t,i)-.05,i,.7+n()*.5,n,{young:!0});t.mover(e=>{e.add($(.92,0,0,0,1,1,1,4),`#ffc42e`,{id:76,mat:`crystal`,vary:.06})},(e,t,n)=>{e.position.copy(Tg),e.rotation.y=t*.25,e.scale.setScalar(1+n[1]*(.14+Math.sin(t*2.3)*.035))},{ao:!1}),t.mover(e=>{for(let t=0;t<14;t++){let n=t/14*Q,r=t%2==0;e.add(J(r?.62:.36,.13,.1,0,0,0,.05).translate(1.38+(r?.13:0),0,0).rotateZ(n),`#ffab1f`,{id:77,mat:`lit`,vary:.05})}},(e,t,n)=>{e.position.copy(Tg),e.rotation.z=t*.22,e.scale.setScalar(1+n[1]*(.26+Math.sin(t*3.1)*.05))},{ao:!1});for(let e=0;e<12;e++)t.mover(e=>e.add($(.085,0,0,0),`#ffe27a`,{id:78,mat:`emit`}),(t,n,r)=>{let i=(n*.42+e/12)%1,a=G(-2+e%3*.78,.6,.55+e%2*.6);t.position.lerpVectors(Tg,a,i),t.visible=r[1]>.15&&i>.2&&i<.95,t.scale.setScalar(Math.max(.001,r[1]*Math.sin(i*Math.PI)*1.2))},{ao:!1});return{...wg(3.3),high:8.2}}function Dg(e,t){let n=B(613),{top:r}=Cg(e,n,3.3,5),i=2.45;e.add(new qa(i,.13,10,60).rotateX(Math.PI/2).translate(0,.14,0),`#a8744a`,{id:40,mat:`rings`}),e.add(new xi(i,i,2.35,56,1,!0).translate(0,1.315,0),`#d8f2ff`,{id:41,mat:`bell`}),e.add(new Ka(i,56,24,0,Q,0,Math.PI/2).translate(0,2.49,0),`#d8f2ff`,{id:42,mat:`bell`}),e.add(new qa(i,.035,6,60).rotateX(Math.PI/2).translate(0,2.49,0),`#9ccbe0`,{id:43,mat:`metal`}),e.add(Y(.1,.16,.3,0,5.040000000000001,0,14),`#c99a3a`,{id:44,mat:`metal`}),e.add($(.24,0,5.3500000000000005,0),`#c99a3a`,{id:45,mat:`metal`});for(let[t,i]of[[-1.4,-.7],[1.45,-.5],[-1.1,1]])Zu(e,t,r(t,i),i,.22+n()*.12,n);e.add(Y(.3,.38,.34,1,.15,.95,18),`#7a5230`,{id:46}),e.add(Y(.29,.29,.03,1,.33,.95,18),`#e3bf8c`,{id:47,mat:`rings`});for(let[t,i]of[[-2.7,1.2],[2.8,.6],[2.4,-1.6]])Yu(e,t,r(t,i)-.05,i,.6+n()*.35,n,{young:!0});let a=e=>e%8/8;return t.mover(e=>Yu(e,0,0,0,4.35,B(7),{tone:.9}),(e,t,n)=>{let r=a(t),i=1,o=0;if(n[1]>.5){if(r<.22)i=1;else if(r<.34){let e=(r-.22)/.12;o=e*e*1.15,i=1-e*.25}else r<.4?(o=1.15,i=.75*(1-(r-.34)/.06)):i=.12+.88*W(.4,.97,r)}e.position.set(-.15,-.05,-.1),e.rotation.z=-o*.62,e.scale.setScalar(Math.max(.001,i))}),t.mover(e=>{for(let t of[0,Math.PI]){e.add(new qa(3.05,.1,8,50,Math.PI*.72).rotateX(Math.PI/2).rotateY(t),`#2f9a58`,{id:48,mat:`lit`});let n=Math.cos(Math.PI*.72)*3.05,r=Math.sin(Math.PI*.72)*3.05,i=new Si(.3,.62,12).rotateX(Math.PI/2).rotateY(Math.atan2(-Math.sin(Math.PI*.72),Math.cos(Math.PI*.72)));i.translate(n,0,r).rotateY(t),e.add(i,`#2f9a58`,{id:48,mat:`lit`})}},(e,t,n)=>{e.position.set(0,2.05+Math.sin(t*1.3)*.08,0),e.rotation.set(.12,-t*.75,.05),e.visible=n[1]>.03,e.scale.setScalar(Math.max(.001,n[1]))},{ao:!1}),{...wg(3.3),high:6.2}}function Og(e,t){let n=B(631),{top:r}=Cg(e,n,3.3,8,[`#8d7a52`,`#b5a06a`]),i=`#8a4f2c`,a=`#c99a3a`,o=3.05,s=2.4;e.add(Y(2.2,2.3,.32,0,.28,0,44),i,{id:40}),e.add(new qa(1.92,.18,10,60).rotateX(Math.PI/2).translate(0,5.749999999999999,0),i,{id:41});for(let t=0;t<3;t++){let n=t/3*Q+.55+Math.PI;e.add(X(G(0,5.789999999999999,0),G(Math.cos(n)*1.92,5.789999999999999,Math.sin(n)*1.92),.09,8),i,{id:41})}e.add($(.26,0,5.929999999999999,0),a,{id:42,mat:`metal`});for(let t=0;t<3;t++){let n=t/3*Q+.55+Math.PI,r=Math.cos(n)*1.92,i=Math.sin(n)*1.92;e.add(Y(.085,.085,5,r,o,i,12),a,{id:43+t,mat:`metal`}),e.add($(.17,r,o,i),a,{id:43+t,mat:`metal`})}let c=[];for(let e=0;e<=40;e++){let t=e/40*2-1,n=Math.abs(t);c.push(new L(.16+1.59*Math.sin(Math.min(1,n*1.22)*Math.PI/2)**1.25*(1-W(.86,1,n)*.12),o+t*s))}e.add(new Ha(c,56),`#d8f2ff`,{id:46,mat:`bell`}),e.add(new qa(.19,.055,8,28).rotateX(Math.PI/2).translate(0,o,0),a,{id:47,mat:`metal`});let l=e=>{let t=Math.abs(e-o)/s;return .16+1.59*Math.sin(Math.min(1,t*1.22)*Math.PI/2)**1.25*(1-W(.86,1,t)*.12)},u=(t,r,i,a)=>e.add(Z(.11+n()*.11,a*3.7,0,1.1,.85,1).translate(t,r,i),n()>.86?`#6d6878`:n()>.5?`#1c1920`:`#332e39`,{id:13,mat:n()>.7?`glass`:`matte`,vary:.3});for(let t=0;t<330;t++){let r=n()**.8,i=3.27+r*1.35,a=Math.sqrt(n())*Math.max(.02,l(i)-.2),o=n()*Q;e.morph(1,`vanish`,{at:[Math.cos(o)*a*.15,3.15,Math.sin(o)*a*.15],phase:.97-r*.9-a*.04},()=>u(Math.cos(o)*a,i,Math.sin(o)*a,t))}let d=.8499999999999999;for(let t=0;t<400;t++){let r=Math.sqrt(n())*1.42,i=n()*Q,a=Math.max(.03,1.3*(1-r/1.5)),o=n(),s=d+o*a,c=Math.cos(i)*r,l=Math.sin(i)*r;t<26?u(c*.5,d+o*.16,l*.5,t+500):e.morph(1,`grow`,{at:[c,s,l],phase:Math.min(.99,(s-d)/1.3*.85+n()*.12)},()=>u(c,s,l,t+500))}for(let e=0;e<16;e++)t.mover(t=>t.add(Z(.065,e,0),`#1c1920`,{id:13}),(t,n,r)=>{let i=(n*1.25+e/16)%1;t.position.set(Math.sin(e*7.3)*.05,3.1999999999999997-i*i*1.45,Math.cos(e*3.1)*.05),t.rotation.set(n*3+e,e,0),t.visible=r[1]>.01&&r[1]<.99},{ao:!1});e.add(Y(.42,.42,.95,2.45,.46,.7,24),`#2d4a63`,{id:48,mat:`metal`});for(let t of[.2,.72])e.add(new qa(.43,.035,6,28).rotateX(Math.PI/2).translate(2.45,t,.7),`#e0a01c`,{id:49,mat:`metal`});od(e,G(-2.45,.02,.9),G(-.15,1,.2),.62,`#ffb52e`,n,{count:8});for(let t=0;t<26;t++){let r=n()*Q,i=Math.sqrt(n())*.55;e.add(Z(.1+n()*.16,t*5.1,0).translate(-1.4+Math.cos(r)*i,.12+(.55-i)*.5*n(),2.05+Math.sin(r)*i*.6),n()>.8?`#6d6878`:`#232028`,{id:13,vary:.3})}return{...wg(3.3),high:6.9}}var kg=[[[178.1,-17.5],[178.4,-17.3],[178.7,-17.6],[178.6,-18.2],[177.9,-18.3],[177.4,-18.2],[177.3,-17.7],[177.7,-17.4],[178.1,-17.5]],[[-180,-16.1],[-179.8,-16],[-179.9,-16.5],[-180,-16.6],[179.4,-16.8],[178.7,-17],[178.6,-16.6],[179.1,-16.4],[179.4,-16.4],[180,-16.1],[-180,-16.1]],[[39.2,-4.7],[38.7,-5.9],[38.8,-6.5],[39.4,-6.8],[39.5,-7.1],[39.2,-7.7],[39.3,-8],[39.2,-8.5],[39.5,-9.1],[40,-10.1],[40.3,-10.3],[40.5,-10.8],[40.4,-11.8],[40.6,-12.6],[40.6,-14.2],[40.8,-14.7],[40.5,-15.4],[40.1,-16.1],[39.5,-16.7],[38.5,-17.1],[37.4,-17.6],[36.3,-18.7],[35.9,-18.8],[35.2,-19.6],[34.8,-19.8],[34.7,-20.5],[35.2,-21.3],[35.4,-21.8],[35.4,-22.1],[35.6,-22.1],[35.5,-23.1],[35.4,-23.5],[35.6,-23.7],[35.5,-24.1],[35,-24.5],[34.2,-24.8],[33,-25.4],[32.6,-25.7],[32.7,-26.1],[32.9,-26.2],[32.8,-26.7],[32.6,-27.5],[32.5,-28.3],[32.2,-28.8],[31.5,-29.3],[31.3,-29.4],[30.9,-29.9],[30.6,-30.4],[30.1,-31.1],[28.9,-32.2],[28.2,-32.8],[27.5,-33.2],[26.4,-33.6],[25.9,-33.7],[25.8,-33.9],[25.2,-33.8],[24.7,-34],[23.6,-33.8],[23,-33.9],[22.6,-33.9],[21.5,-34.3],[20.7,-34.4],[20.1,-34.8],[19.6,-34.8],[19.2,-34.5],[18.9,-34.4],[18.4,-34],[18.4,-34.1],[18.2,-33.9],[18.3,-33.3],[17.9,-32.6],[18.2,-32.4],[18.2,-31.7],[17.6,-30.7],[17.1,-29.9],[17.1,-29.9],[16.3,-28.6],[15.6,-27.8],[15.2,-27.1],[15,-26.1],[14.7,-25.4],[14.4,-23.9],[14.4,-22.7],[14.3,-22.1],[13.9,-21.7],[13.4,-20.9],[12.8,-19.7],[12.6,-19],[11.8,-18.1],[11.7,-17.3],[11.6,-16.7],[11.8,-15.8],[12.1,-14.9],[12.2,-14.4],[12.5,-13.5],[12.7,-13.1],[13.3,-12.5],[13.6,-12],[13.7,-11.3],[13.7,-10.7],[13.4,-10.4],[13.1,-9.8],[12.9,-9.2],[12.9,-9],[13.2,-8.6],[12.9,-7.6],[12.7,-6.9],[12.2,-6.3],[12.3,-6.1],[12.2,-5.8],[11.9,-5],[11.1,-4],[10.1,-3],[9.4,-2.1],[8.8,-1.1],[8.8,-.8],[9,-.5],[9.3,.3],[9.5,1],[9.3,1.2],[9.6,2.3],[9.8,3.1],[9.4,3.7],[8.9,3.9],[8.7,4.4],[8.5,4.5],[8.5,4.8],[7.5,4.4],[7.1,4.5],[6.7,4.2],[5.9,4.3],[5.4,4.9],[5,5.6],[4.3,6.3],[3.6,6.3],[2.7,6.3],[1.9,6.1],[1.1,5.9],[-.5,5.3],[-1.1,5],[-2,4.7],[-2.9,5],[-3.3,5],[-4,5.2],[-4.6,5.2],[-5.8,5],[-6.5,4.7],[-7.5,4.3],[-7.7,4.4],[-8,4.4],[-9,4.8],[-9.9,5.6],[-10.8,6.1],[-11.4,6.8],[-11.7,6.9],[-12.4,7.3],[-12.9,7.8],[-13.1,8.2],[-13.2,8.9],[-13.7,9.5],[-14.1,9.9],[-14.3,10],[-14.6,10.2],[-14.7,10.7],[-14.8,10.9],[-15.1,11],[-15.7,11.5],[-16.1,11.5],[-16.3,11.8],[-16.3,12],[-16.6,12.2],[-16.7,12.4],[-16.8,13.2],[-16.7,13.6],[-17.1,14.4],[-17.6,14.7],[-17.2,14.9],[-16.7,15.6],[-16.5,16.1],[-16.6,16.7],[-16.3,17.2],[-16.1,18.1],[-16.3,19.1],[-16.4,19.6],[-16.3,20.1],[-16.5,20.6],[-17.1,21],[-17,21.4],[-17,21.9],[-16.6,22.2],[-16.3,22.7],[-16.3,23],[-16,23.7],[-15.4,24.4],[-15.1,24.5],[-14.8,25.1],[-14.8,25.6],[-14.4,26.3],[-13.8,26.6],[-13.1,27.6],[-13.1,27.7],[-12.6,28],[-11.7,28.1],[-10.9,28.8],[-10.4,29.1],[-9.6,29.9],[-9.8,31.2],[-9.4,32],[-9.3,32.6],[-8.7,33.2],[-7.7,33.7],[-6.9,34.1],[-6.2,35.1],[-5.9,35.8],[-5.2,35.8],[-4.6,35.3],[-3.6,35.4],[-2.6,35.2],[-2.2,35.2],[-1.2,35.7],[-.1,35.9],[.5,36.3],[1.5,36.6],[3.2,36.8],[4.8,36.9],[5.3,36.7],[6.3,37.1],[7.3,37.1],[7.7,36.9],[8.4,36.9],[9.5,37.4],[10.2,37.2],[10.2,36.7],[11,37.1],[11.1,36.9],[10.6,36.4],[10.6,35.9],[10.9,35.7],[10.8,34.8],[10.2,34.3],[10.3,33.8],[10.9,33.8],[11.1,33.3],[11.5,33.1],[12.7,32.8],[13.1,32.9],[13.9,32.7],[15.2,32.3],[15.7,31.4],[16.6,31.2],[18,30.8],[19.1,30.3],[19.6,30.5],[20.1,31],[19.8,31.8],[20.1,32.2],[20.9,32.7],[21.5,32.8],[22.9,32.6],[23.2,32.2],[23.6,32.2],[23.9,32],[24.9,31.9],[25.2,31.6],[26.5,31.6],[27.5,31.3],[28.4,31],[28.9,30.9],[29.7,31.2],[30.1,31.5],[31,31.6],[31.7,31.4],[32,30.9],[32.2,31.3],[33,31],[33.8,31],[34.3,31.2],[34.6,31.5],[34.5,31.6],[34.8,32.1],[35,32.8],[35.1,33.1],[35.1,33.1],[35.5,33.9],[36,34.6],[36,34.6],[35.9,35.4],[36.1,35.8],[35.8,36.3],[36.2,36.7],[35.6,36.6],[34.7,36.8],[34,36.2],[32.5,36.1],[31.7,36.6],[30.6,36.7],[30.4,36.3],[29.7,36.1],[28.7,36.7],[27.6,36.7],[27,37.7],[26.3,38.2],[26.8,39],[26.2,39.5],[27.3,40.4],[28.8,40.5],[29.2,41.2],[31.1,41.1],[32.3,41.7],[33.5,42],[35.2,42],[36.9,41.3],[38.3,40.9],[39.5,41.1],[40.4,41],[41.6,41.5],[41.7,42],[41.5,42.6],[40.9,43],[40.3,43.1],[40,43.4],[38.7,44.3],[37.5,44.7],[36.7,45.2],[37.4,45.4],[38.2,46.2],[37.7,46.6],[39.1,47],[39.1,47.3],[38.2,47.1],[37.4,47],[36.8,46.7],[35.8,46.6],[35,46.3],[35,45.7],[35,45.7],[35.5,45.4],[36.5,45.5],[36.3,45.1],[35.2,44.9],[33.9,44.4],[33.3,44.6],[33.5,45],[32.5,45.3],[32.6,45.5],[33.6,45.9],[33.4,46],[33.3,46.1],[31.7,46.3],[31.7,46.7],[30.7,46.6],[30.4,46],[29.6,45.3],[29.6,45],[29.1,44.8],[28.8,44.9],[28.6,43.7],[28,43.3],[27.7,42.6],[28,42],[28.1,41.6],[29,41.3],[28.8,41.1],[27.6,41],[27.2,40.7],[26.4,40.2],[26,40.6],[26.1,40.8],[25.4,40.9],[24.9,40.9],[23.7,40.7],[24.4,40.1],[23.9,40],[23.3,40],[22.8,40.5],[22.6,40.3],[22.9,39.7],[23.4,39.2],[23,39],[23.5,38.5],[24,38.2],[24,37.7],[23.1,37.9],[23.4,37.4],[22.8,37.3],[23.2,36.4],[22.5,36.4],[21.7,36.8],[21.3,37.6],[21.1,38.3],[20.7,38.8],[20.2,39.3],[20.2,39.6],[20,39.7],[20,39.9],[19.4,40.3],[19.3,40.7],[19.4,41.4],[19.5,41.7],[19.4,41.9],[19.2,42],[18.9,42.3],[18.4,42.5],[17.5,42.8],[16.9,43.2],[16,43.5],[15.2,44.2],[15.4,44.3],[14.9,44.7],[14.9,45.1],[14.3,45.2],[14,44.8],[13.7,45.1],[13.7,45.5],[13.7,45.5],[13.9,45.6],[13.1,45.7],[12.3,45.4],[12.4,44.9],[12.3,44.6],[12.6,44.1],[13.5,43.6],[14,42.8],[15.1,42],[15.9,42],[16.2,41.7],[15.9,41.5],[16.8,41.2],[17.5,40.9],[18.4,40.4],[18.5,40.2],[18.3,39.8],[17.7,40.3],[16.9,40.4],[16.5,39.8],[17.2,39.4],[17.1,38.9],[16.6,38.8],[16.1,38],[15.7,37.9],[15.7,38.2],[15.9,38.8],[16.1,39],[15.7,39.5],[15.4,40],[15,40.2],[14.7,40.6],[14.1,40.8],[13.6,41.2],[12.9,41.3],[12.1,41.7],[11.2,42.4],[10.5,42.9],[10.2,43.9],[9.7,44],[8.9,44.4],[8.4,44.2],[7.8,43.8],[7.4,43.7],[6.5,43.1],[4.6,43.4],[3.1,43.1],[3,42.5],[3,41.9],[2.1,41.2],[.8,41],[.7,40.7],[.1,40.1],[-.3,39.3],[.1,38.7],[-.5,38.3],[-.7,37.6],[-1.4,37.4],[-2.1,36.7],[-3.4,36.7],[-4.4,36.7],[-5,36.3],[-5.4,35.9],[-5.9,36],[-6.2,36.4],[-6.5,36.9],[-7.5,37.1],[-7.9,36.8],[-8.4,37],[-8.9,36.9],[-8.7,37.7],[-8.8,38.3],[-9.3,38.4],[-9.5,38.7],[-9.4,39.4],[-9,39.8],[-9,40.2],[-8.8,40.8],[-8.8,41.2],[-9,41.5],[-9,41.9],[-9,42.6],[-9.4,43],[-8,43.7],[-6.8,43.6],[-5.4,43.6],[-4.3,43.4],[-3.5,43.5],[-1.9,43.4],[-1.4,44],[-1.2,46],[-2.2,47.1],[-3,47.6],[-4.5,48],[-4.6,48.7],[-3.3,48.9],[-1.6,48.6],[-1.9,49.8],[-1,49.3],[1.3,50.1],[1.6,50.9],[2.5,51.1],[3.3,51.3],[3.8,51.6],[4.7,53.1],[6.1,53.5],[6.9,53.5],[7.1,53.7],[7.9,53.7],[8.1,53.5],[8.8,54],[8.6,54.4],[8.5,55],[8.1,55.5],[8.1,56.5],[8.3,56.8],[8.5,57.1],[9.4,57.2],[9.8,57.4],[10.6,57.7],[10.5,57.2],[10.3,56.9],[10.4,56.6],[10.9,56.5],[10.7,56.1],[10.4,56.2],[9.6,55.5],[9.9,55],[9.9,54.6],[10.9,54.4],[10.9,54],[12,54.2],[12.5,54.5],[13.6,54.1],[14.1,53.8],[14.8,54.1],[16.4,54.5],[17.6,54.9],[18.6,54.7],[18.7,54.4],[19.7,54.4],[19.9,54.9],[21.3,55.2],[21.1,56],[21.1,56.8],[21.6,57.4],[22.5,57.8],[23.3,57],[24.1,57],[24.3,57.8],[24.4,58.4],[24.1,58.3],[23.4,58.6],[23.3,59.2],[24.6,59.5],[25.9,59.6],[26.9,59.4],[28,59.5],[29.1,60],[28.1,60.5],[26.3,60.4],[24.5,60.1],[22.9,59.8],[22.3,60.4],[21.3,60.7],[21.5,61.7],[21.1,62.6],[21.5,63.2],[22.4,63.8],[24.7,64.9],[25.4,65.1],[25.3,65.5],[23.9,66],[22.2,65.7],[21.2,65],[21.4,64.4],[19.8,63.6],[17.8,62.7],[17.1,61.3],[17.8,60.6],[18.8,60.1],[17.9,59],[16.8,58.7],[16.4,57],[15.9,56.1],[14.7,56.2],[14.1,55.4],[12.9,55.4],[12.6,56.3],[11.8,57.4],[11,58.9],[10.4,59.5],[8.4,58.3],[7,58.1],[5.7,58.6],[5.3,59.7],[5,62],[5.9,62.6],[8.6,63.5],[10.5,64.5],[12.4,65.9],[14.8,67.8],[16.4,68.6],[19.2,69.8],[21.4,70.3],[23,70.2],[24.5,71],[26.4,71],[28.2,71.2],[31.3,70.5],[30,70.2],[31.1,69.6],[32.1,69.9],[33.8,69.3],[36.5,69.1],[40.3,67.9],[41.1,67.5],[41.1,66.8],[40,66.3],[38.4,66],[33.9,66.8],[33.2,66.6],[34.8,65.9],[34.9,65.4],[34.9,64.4],[36.2,64.1],[37,63.9],[37.1,64.3],[36.5,64.8],[37.2,65.1],[39.6,64.5],[40.4,64.8],[39.8,65.5],[42.1,66.5],[43,66.4],[44,66.1],[44.5,66.8],[43.7,67.4],[44.2,68],[43.5,68.6],[46.3,68.2],[46.8,67.7],[45.6,67.6],[45.6,67],[46.3,66.7],[47.9,66.9],[48.1,67.5],[50.2,68],[53.7,68.9],[54.5,68.8],[53.5,68.2],[54.7,68.1],[55.4,68.4],[57.3,68.5],[58.8,68.9],[59.9,68.3],[61.1,68.9],[60,69.5],[60.6,69.9],[63.5,69.5],[64.9,69.2],[68.5,68.1],[69.2,68.6],[68.2,69.1],[68.1,69.4],[66.9,69.5],[67.3,69.9],[66.7,70.7],[66.7,71],[68.5,71.9],[69.2,72.8],[69.9,73],[72.6,72.8],[72.8,72.2],[71.8,71.4],[72.5,71.1],[72.8,70.4],[72.6,69],[73.7,68.4],[73.2,67.7],[71.3,66.3],[72.4,66.2],[72.8,66.5],[73.9,66.8],[74.2,67.3],[75.1,67.8],[74.5,68.3],[74.9,69],[73.8,69.1],[73.6,69.6],[74.4,70.6],[73.1,71.4],[74.9,72.1],[74.7,72.8],[75.2,72.9],[75.7,72.3],[75.3,71.3],[76.4,71.2],[75.9,71.9],[77.6,72.3],[79.7,72.3],[81.5,71.7],[80.6,72.6],[80.5,73.6],[82.2,73.9],[84.7,73.8],[86.8,73.9],[86,74.5],[87.2,75.1],[88.3,75.1],[90.3,75.6],[92.9,75.8],[93.2,76],[95.9,76.1],[96.7,75.9],[98.9,76.4],[100.8,76.4],[101,76.9],[102,77.3],[104.4,77.7],[106.1,77.4],[104.7,77.1],[107,77],[107.2,76.5],[108.2,76.7],[111.1,76.7],[113.3,76.2],[114.1,75.8],[113.9,75.3],[112.8,75],[110.2,74.5],[109.4,74.2],[110.6,74],[112.1,73.8],[113,74],[113.5,73.3],[114,73.6],[115.6,73.8],[118.8,73.6],[119,73.1],[123.2,73],[123.3,73.7],[125.4,73.6],[127,73.6],[128.6,73],[129.1,72.4],[128.5,72],[129.7,71.2],[131.3,70.8],[132.3,71.8],[133.9,71.4],[135.6,71.7],[137.5,71.3],[138.2,71.6],[139.9,71.5],[139.1,72.4],[140.5,72.8],[149.5,72.2],[150.4,71.6],[153,70.8],[157,71],[159,70.9],[159.8,70.5],[159.7,69.7],[160.9,69.4],[162.3,69.6],[164.1,69.7],[165.9,69.5],[167.8,69.6],[169.6,68.7],[170.8,69],[170,69.7],[170.5,70.1],[173.6,69.8],[175.7,69.9],[178.6,69.4],[-180,69],[-177.5,68.2],[-174.9,67.2],[-175,66.6],[-174.3,66.3],[-174.6,67.1],[-171.9,66.9],[-169.9,66],[-170.9,65.5],[-172.5,65.4],[-172.6,64.5],[-173,64.3],[-173.9,64.3],[-174.7,64.6],[-176,64.9],[-176.2,65.4],[-177.2,65.5],[-178.4,65.4],[-178.9,65.7],[-178.7,66.1],[-179.9,65.9],[-179.4,65.4],[-180,65],[180,65],[178.7,64.5],[177.4,64.6],[178.3,64.1],[178.9,63.3],[179.4,63],[179.5,62.6],[179.2,62.3],[177.4,62.5],[174.6,61.8],[173.7,61.7],[172.1,60.9],[170.7,60.3],[170.3,59.9],[168.9,60.6],[166.3,59.8],[165.8,60.2],[164.9,59.7],[163.5,59.9],[163.2,59.2],[162,58.2],[162.1,57.8],[163.2,57.6],[163.1,56.2],[162.1,56.1],[161.7,55.3],[162.1,54.9],[160.4,54.3],[160,53.2],[158.5,53],[158.2,51.9],[156.8,51],[156.4,51.7],[156,53.2],[155.4,55.4],[155.9,56.8],[156.8,57.4],[156.8,57.8],[158.4,58.1],[160.1,59.3],[161.9,60.3],[163.7,61.1],[164.5,62.6],[163.3,62.5],[162.7,61.6],[160.1,60.5],[159.3,61.8],[156.7,61.4],[154.2,59.8],[155,59.1],[152.8,58.9],[151.3,58.8],[151.3,59.5],[149.8,59.7],[148.5,59.2],[145.5,59.3],[142.2,59],[139,57.1],[135.1,54.7],[136.7,54.6],[137.2,54],[138.2,53.8],[138.8,54.3],[139.9,54.2],[141.3,53.1],[141.4,52.2],[140.6,51.2],[140.5,50],[140.1,48.4],[138.6,47],[138.2,46.3],[136.9,45.1],[135.5,44],[134.9,43.4],[133.5,42.8],[132.9,42.8],[132.3,43.3],[130.9,42.6],[130.8,42.2],[130.4,42.3],[130,41.9],[129.7,41.6],[129.7,40.9],[129.2,40.7],[129,40.5],[128.6,40.2],[128,40],[127.5,39.8],[127.5,39.3],[127.4,39.2],[127.8,39.1],[128.4,38.6],[129.2,37.4],[129.5,36.8],[129.5,35.6],[129.1,35.1],[128.2,34.9],[127.4,34.5],[126.5,34.4],[126.4,34.9],[126.6,35.7],[126.1,36.7],[126.9,36.9],[126.2,37.7],[125.7,37.9],[125.6,37.8],[125.3,37.7],[125.2,37.9],[125,37.9],[124.7,38.1],[125,38.5],[125.2,38.7],[125.1,38.8],[125.4,39.4],[125.3,39.6],[124.7,39.7],[124.3,39.9],[122.9,39.6],[122.1,39.2],[121.1,38.9],[121.6,39.4],[121.4,39.8],[122.2,40.4],[121.6,40.9],[120.8,40.6],[119.6,39.9],[119,39.3],[118,39.2],[117.5,38.7],[118.1,38.1],[118.9,37.9],[118.9,37.4],[119.7,37.2],[120.8,37.9],[121.7,37.5],[122.4,37.5],[122.5,36.9],[121.1,36.7],[120.6,36.1],[119.7,35.6],[119.2,34.9],[120.2,34.4],[120.6,33.4],[121.2,32.5],[121.9,31.7],[121.9,30.9],[121.3,30.7],[121.5,30.1],[122.1,29.8],[121.9,29],[121.7,28.2],[121.1,28.1],[120.4,27.1],[119.6,25.7],[118.7,24.5],[117.3,23.6],[115.9,22.8],[114.8,22.7],[114.2,22.2],[113.8,22.5],[113.2,22.1],[111.8,21.6],[110.8,21.4],[110.4,20.3],[109.9,20.3],[109.6,21],[109.9,21.4],[108.5,21.7],[108,21.6],[106.7,20.7],[105.9,19.8],[105.7,19.1],[106.4,18],[107.4,16.7],[108.3,16.1],[108.9,15.3],[109.3,13.4],[109.2,11.7],[108.4,11],[107.2,10.4],[106.4,9.5],[105.2,8.6],[104.8,9.2],[105.1,9.9],[104.3,10.5],[103.5,10.6],[103.1,11.2],[102.6,12.2],[101.7,12.6],[100.8,12.6],[101,13.4],[100.1,13.4],[100,12.3],[99.5,10.8],[99.2,10],[99.2,9.2],[99.9,9.2],[100.3,8.3],[100.5,7.4],[101,6.9],[101.6,6.7],[102.1,6.2],[102.4,6.1],[103,5.5],[103.4,4.9],[103.4,4.2],[103.3,3.7],[103.4,3.4],[103.5,2.8],[103.9,2.5],[104.2,1.6],[104.2,1.3],[103.5,1.2],[102.6,2],[101.4,2.8],[101.3,3.3],[100.7,3.9],[100.6,4.8],[100.2,5.3],[100.3,6],[100.1,6.5],[99.7,6.8],[99.5,7.3],[99,7.9],[98.5,8.4],[98.3,7.8],[98.1,8.3],[98.3,9],[98.6,9.9],[98.5,10.7],[98.8,11.4],[98.4,12],[98.5,13.1],[98.1,13.6],[97.8,14.8],[97.6,16.1],[97.2,16.9],[96.5,16.4],[95.4,15.7],[94.8,15.8],[94.2,16],[94.5,17.3],[94.3,18.2],[93.5,19.4],[93.7,19.7],[93.1,19.9],[92.4,20.7],[92.1,21.2],[92,21.7],[91.8,22.2],[91.4,22.8],[90.5,22.8],[90.6,22.4],[90.3,21.8],[89.8,22],[89.7,21.9],[89.4,22],[89,22.1],[88.9,21.7],[88.2,21.7],[87,21.5],[87,20.7],[86.5,20.2],[85.1,19.5],[83.9,18.3],[83.2,17.7],[82.2,17],[82.2,16.6],[81.7,16.3],[80.8,16],[80.3,15.9],[80,15.1],[80.2,13.8],[80.3,13],[79.9,12.1],[79.9,10.4],[79.3,10.3],[78.9,9.5],[79.2,9.2],[78.3,8.9],[77.9,8.3],[77.5,8],[76.6,8.9],[76.1,10.3],[75.7,11.3],[75.4,11.8],[74.9,12.7],[74.6,14],[74.4,14.6],[73.5,16],[73.1,17.9],[72.8,19.2],[72.8,20.4],[72.6,21.4],[71.2,20.8],[70.5,20.9],[69.2,22.1],[69.6,22.5],[69.3,22.8],[68.2,23.7],[67.4,23.9],[67.1,24.7],[66.4,25.4],[64.5,25.2],[62.9,25.2],[61.5,25.1],[59.6,25.4],[58.5,25.6],[57.4,25.7],[57,27],[56.5,27.1],[55.7,27],[54.7,26.5],[53.5,26.8],[52.5,27.6],[51.5,27.9],[50.9,28.8],[50.1,30.1],[49.6,30],[48.9,30.3],[48.6,29.9],[48,30],[48.2,29.5],[48.1,29.3],[48.4,28.6],[48.8,27.7],[49.3,27.5],[49.5,27.1],[50.2,26.7],[50.2,26.3],[50.1,25.9],[50.2,25.6],[50.5,25.3],[50.7,25],[50.8,24.8],[50.7,25.5],[51,26],[51.3,26.1],[51.6,25.8],[51.6,25.2],[51.4,24.6],[51.6,24.2],[51.8,24.3],[51.8,24],[52.6,24.2],[53.4,24.2],[54,24.1],[54.7,24.8],[55.4,25.4],[56.1,26.1],[56.4,26.4],[56.5,26.3],[56.4,25.9],[56.3,25.7],[56.4,24.9],[56.8,24.2],[57.4,23.9],[58.1,23.7],[58.7,23.6],[59.2,23],[59.4,22.7],[59.8,22.5],[59.8,22.3],[59.4,21.7],[59.3,21.4],[58.9,21.1],[58.5,20.4],[58,20.5],[57.8,20.2],[57.7,19.7],[57.8,19.1],[57.7,18.9],[57.2,18.9],[56.6,18.6],[56.5,18.1],[56.3,17.9],[55.7,17.9],[55.3,17.6],[55.3,17.2],[54.8,16.9],[54.2,17],[53.6,16.7],[53.1,16.7],[52.4,16.4],[52.2,15.9],[52.2,15.6],[51.2,15.2],[49.6,14.7],[48.7,14],[48.2,13.9],[47.9,14],[47.4,13.6],[46.7,13.4],[45.9,13.3],[45.6,13.3],[45.4,13],[45.1,13],[45,12.7],[44.5,12.7],[44.2,12.6],[43.5,12.6],[43.2,13.2],[43.3,13.8],[43.1,14.1],[42.9,14.8],[42.6,15.2],[42.8,15.3],[42.7,15.7],[42.8,15.9],[42.8,16.3],[42.6,16.8],[42.3,17.1],[42.3,17.5],[41.8,17.8],[41.2,18.7],[40.9,19.5],[40.2,20.2],[39.8,20.3],[39.1,21.3],[39,22],[39.1,22.6],[38.5,23.7],[38,24.1],[37.5,24.3],[37.2,24.9],[37.2,25.1],[36.9,25.6],[36.6,25.8],[36.3,26.6],[35.6,27.4],[35.1,28.1],[34.6,28.1],[34.8,28.6],[34.8,29],[35,29.4],[34.9,29.5],[34.6,29.1],[34.4,28.3],[34.2,27.8],[33.9,27.6],[33.6,28],[33.1,28.4],[32.4,29.9],[32.3,29.8],[32.7,28.7],[33.3,27.7],[34.1,26.1],[34.5,25.6],[34.8,25],[35.7,23.9],[35.5,23.8],[35.5,23.1],[36.7,22.2],[36.9,22],[37.2,21],[37,20.8],[37.1,19.8],[37.5,18.6],[37.9,18.4],[38.4,18],[39,16.8],[39.3,15.9],[39.8,15.4],[41.2,14.5],[41.7,13.9],[42.3,13.3],[42.6,13],[43.1,12.7],[43.3,12.4],[43.3,12],[42.7,11.7],[43.1,11.5],[43.5,11.3],[43.7,10.9],[44.1,10.4],[44.6,10.4],[45.6,10.7],[46.6,10.8],[47.5,11.1],[48,11.2],[48.4,11.4],[48.9,11.4],[49.3,11.4],[49.7,11.6],[50.3,11.7],[50.7,12],[51.1,12],[51.1,11.7],[51,11.2],[51,10.6],[50.8,10.3],[50.6,9.2],[50.1,8.1],[49.5,6.8],[48.6,5.3],[47.7,4.2],[46.6,2.9],[45.6,2],[44.1,1.1],[43.1,.3],[42,-.9],[41.8,-1.4],[41.6,-1.7],[40.9,-2.1],[40.6,-2.5],[40.3,-2.6],[40.1,-3.3],[39.8,-3.7],[39.6,-4.3],[39.2,-4.7]],[[-141,69.7],[-139.1,69.5],[-137.5,69],[-136.5,68.9],[-135.6,69.3],[-134.4,69.6],[-132.9,69.5],[-131.4,69.9],[-129.8,70.2],[-129.1,69.8],[-128.4,70],[-128.1,70.5],[-127.4,70.4],[-125.8,69.5],[-124.4,70.2],[-124.3,69.4],[-123.1,69.6],[-122.7,69.9],[-121.5,69.8],[-119.9,69.4],[-117.6,69],[-116.2,68.8],[-115.2,68.9],[-113.9,68.4],[-115.3,67.9],[-113.5,67.7],[-110.8,67.8],[-109.9,68],[-108.9,67.4],[-107.8,67.9],[-108.8,68.3],[-108.2,68.7],[-107,68.7],[-106.1,68.8],[-105.3,68.6],[-104.3,68],[-103.2,68.1],[-101.5,67.6],[-99.9,67.8],[-98.4,67.8],[-98.6,68.4],[-97.7,68.6],[-96.1,68.2],[-96.1,67.3],[-95.5,68.1],[-94.7,68.1],[-94.2,69.1],[-95.3,69.7],[-96.5,70.1],[-96.4,71.2],[-95.2,71.9],[-93.9,71.8],[-92.9,71.3],[-91.5,70.2],[-92.4,69.7],[-90.5,69.5],[-90.5,68.5],[-89.2,69.3],[-88,68.6],[-88.3,67.9],[-87.3,67.2],[-86.3,67.9],[-85.6,68.8],[-85.5,69.9],[-84.1,69.8],[-82.6,69.7],[-81.3,69.2],[-81.2,68.7],[-82,68.1],[-81.3,67.6],[-81.4,67.1],[-83.3,66.4],[-84.7,66.3],[-85.8,66.6],[-86.1,66.1],[-87,65.2],[-87.3,64.8],[-88.5,64.1],[-89.9,64],[-90.7,63.6],[-90.8,63],[-91.9,62.8],[-93.2,62],[-94.2,60.9],[-94.6,60.1],[-94.7,58.9],[-93.2,58.8],[-92.8,57.8],[-92.3,57.1],[-90.9,57.3],[-89,56.9],[-88,56.5],[-87.3,56],[-86.1,55.7],[-85,55.3],[-83.4,55.2],[-82.3,55.1],[-82.4,54.3],[-82.1,53.3],[-81.4,52.2],[-79.9,51.2],[-79.1,51.5],[-78.6,52.6],[-79.1,54.1],[-79.8,54.7],[-78.2,55.1],[-77.1,55.8],[-76.5,56.5],[-76.6,57.2],[-77.3,58.1],[-78.5,58.8],[-77.3,59.9],[-77.8,60.8],[-78.1,62.3],[-77.4,62.6],[-75.7,62.3],[-74.7,62.2],[-73.8,62.4],[-72.9,62.1],[-71.7,61.5],[-71.4,61.1],[-69.6,61.1],[-69.6,60.2],[-69.3,59],[-68.4,58.8],[-67.7,58.2],[-66.2,58.8],[-65.2,59.9],[-64.6,60.3],[-63.8,59.4],[-62.5,58.2],[-61.4,57],[-61.8,56.3],[-60.5,55.8],[-59.6,55.2],[-58,54.9],[-57.3,54.6],[-56.9,53.8],[-56.2,53.6],[-55.8,53.3],[-55.7,52.1],[-56.4,51.8],[-57.1,51.4],[-58.8,51.1],[-60,50.2],[-61.7,50.1],[-63.9,50.3],[-65.4,50.3],[-66.4,50.2],[-67.2,49.5],[-68.5,49.1],[-70,47.7],[-71.1,46.8],[-70.3,47],[-68.7,48.3],[-66.6,49.1],[-65.1,49.2],[-64.2,48.7],[-65.1,48.1],[-64.8,47],[-64.5,46.2],[-63.2,45.7],[-61.5,45.9],[-60.5,47],[-60.5,46.3],[-59.8,45.9],[-61,45.3],[-63.3,44.7],[-64.2,44.3],[-65.4,43.5],[-66.1,43.6],[-66.2,44.5],[-64.4,45.3],[-66,45.3],[-67.1,45.1],[-67,44.8],[-68,44.3],[-69.1,44],[-70.1,43.7],[-70.6,43.1],[-70.8,42.9],[-70.8,42.3],[-70.5,41.8],[-70.1,41.8],[-70.2,42.1],[-69.9,41.9],[-70,41.6],[-70.6,41.5],[-71.1,41.5],[-71.9,41.3],[-72.3,41.3],[-72.9,41.2],[-73.7,40.9],[-72.2,41.1],[-71.9,40.9],[-73.3,40.6],[-74,40.6],[-74,40.8],[-74.3,40.5],[-74,40.4],[-74.2,39.7],[-74.9,38.9],[-75,39.2],[-75.2,39.2],[-75.5,39.5],[-75.3,39],[-75.1,38.8],[-75.1,38.4],[-75.4,38],[-75.9,37.2],[-76,37.3],[-75.7,37.9],[-76.2,38.3],[-76.4,39.1],[-76.5,38.7],[-76.3,38.1],[-77,38.2],[-76.3,37.9],[-76.3,37],[-76,36.9],[-75.9,36.6],[-75.7,35.6],[-76.4,34.8],[-77.4,34.5],[-78.1,33.9],[-78.6,33.9],[-79.1,33.5],[-79.2,33.2],[-80.3,32.5],[-80.9,32],[-81.3,31.4],[-81.5,30.7],[-81.3,30],[-81,29.2],[-80.5,28.5],[-80.5,28],[-80.1,26.9],[-80.1,26.2],[-80.1,25.8],[-80.4,25.2],[-80.7,25.1],[-81.2,25.2],[-81.3,25.6],[-81.7,25.9],[-82.2,26.7],[-82.7,27.5],[-82.9,27.9],[-82.7,28.6],[-82.9,29.1],[-83.7,29.9],[-84.1,30.1],[-85.1,29.6],[-85.3,29.7],[-85.8,30.2],[-86.4,30.4],[-87.5,30.3],[-88.4,30.4],[-89.2,30.3],[-89.6,30.2],[-89.4,29.9],[-89.4,29.5],[-89.2,29.3],[-89.4,29.2],[-89.8,29.3],[-90.2,29.1],[-90.9,29.1],[-91.6,29.7],[-92.5,29.6],[-93.2,29.8],[-93.8,29.7],[-94.7,29.5],[-95.6,28.7],[-96.6,28.3],[-97.1,27.8],[-97.4,27.4],[-97.4,26.7],[-97.3,26.2],[-97.1,25.9],[-97.5,25],[-97.7,24.3],[-97.8,22.9],[-97.9,22.4],[-97.7,21.9],[-97.4,21.4],[-97.2,20.6],[-96.5,19.9],[-96.3,19.3],[-95.9,18.8],[-94.8,18.6],[-94.4,18.1],[-93.5,18.4],[-92.8,18.5],[-92,18.7],[-91.4,18.9],[-90.8,19.3],[-90.5,19.9],[-90.5,20.7],[-90.3,21],[-89.6,21.3],[-88.5,21.5],[-87.7,21.5],[-87.1,21.5],[-86.8,21.3],[-86.8,20.8],[-87.4,20.3],[-87.6,19.6],[-87.4,19.5],[-87.6,19],[-87.8,18.3],[-88.1,18.5],[-88.3,18.5],[-88.3,18.4],[-88.1,18.3],[-88.1,18.1],[-88.3,17.6],[-88.2,17.5],[-88.3,17.1],[-88.2,17],[-88.4,16.5],[-88.6,16.3],[-88.7,16.2],[-88.9,15.9],[-88.6,15.7],[-88.5,15.9],[-88.2,15.7],[-88.1,15.7],[-87.9,15.9],[-87.6,15.9],[-87.5,15.8],[-87.4,15.8],[-86.9,15.8],[-86.4,15.8],[-86.1,15.9],[-86,16],[-85.7,16],[-85.4,15.9],[-85.2,15.9],[-85,16],[-84.5,15.9],[-84.4,15.8],[-84.1,15.6],[-83.8,15.4],[-83.4,15.3],[-83.1,15],[-83.2,14.9],[-83.3,14.7],[-83.2,14.3],[-83.4,14],[-83.5,13.6],[-83.6,13.1],[-83.5,12.9],[-83.5,12.4],[-83.6,12.3],[-83.7,11.9],[-83.7,11.6],[-83.9,11.4],[-83.8,11.1],[-83.7,10.9],[-83.4,10.4],[-83,10],[-82.5,9.6],[-82.2,9.2],[-82.2,9],[-81.8,9],[-81.7,9],[-81.4,8.8],[-80.9,8.9],[-80.5,9.1],[-79.9,9.3],[-79.6,9.6],[-79,9.6],[-79.1,9.5],[-78.5,9.4],[-78.1,9.2],[-77.7,8.9],[-77.4,8.7],[-76.8,8.6],[-76.1,9.3],[-75.7,9.4],[-75.7,9.8],[-75.5,10.6],[-74.9,11.1],[-74.3,11.1],[-74.2,11.3],[-73.4,11.2],[-72.6,11.7],[-72.2,12],[-71.8,12.4],[-71.4,12.4],[-71.1,12.1],[-71.3,11.8],[-71.4,11.5],[-71.9,11.4],[-71.6,11],[-71.6,10.4],[-72.1,9.9],[-71.7,9.1],[-71.3,9.1],[-71,9.9],[-71.4,10.2],[-71.4,11],[-70.2,11.4],[-70.3,11.8],[-69.9,12.2],[-69.6,11.5],[-68.9,11.4],[-68.2,10.9],[-68.2,10.6],[-67.3,10.5],[-66.2,10.6],[-65.7,10.2],[-64.9,10.1],[-64.3,10.4],[-64.3,10.6],[-63.1,10.7],[-61.9,10.7],[-62.7,10.4],[-62.4,9.9],[-61.6,9.9],[-60.8,9.4],[-60.7,8.6],[-60.2,8.6],[-59.8,8.4],[-59.1,8],[-58.5,7.3],[-58.5,6.8],[-58.1,6.8],[-57.5,6.3],[-57.1,6],[-55.9,5.8],[-55.8,6],[-55,6],[-54,5.8],[-53.6,5.6],[-52.9,5.4],[-51.8,4.6],[-51.7,4.2],[-51.3,4.2],[-51.1,3.6],[-50.5,1.9],[-50,1.7],[-49.9,1],[-50.7,.2],[-50.4,-.1],[-48.6,-.2],[-48.6,-1.2],[-47.8,-.6],[-46.6,-.9],[-44.9,-1.6],[-44.4,-2.1],[-44.6,-2.7],[-43.4,-2.4],[-41.5,-2.9],[-40,-2.9],[-38.5,-3.7],[-37.2,-4.8],[-36.5,-5.1],[-35.6,-5.1],[-35.2,-5.5],[-34.9,-6.7],[-34.7,-7.3],[-35.1,-9],[-35.6,-9.6],[-37,-11],[-37.7,-12.2],[-38.4,-13],[-38.7,-13.1],[-39,-13.8],[-38.9,-15.7],[-39.2,-17.2],[-39.3,-17.9],[-39.6,-18.3],[-39.8,-19.6],[-40.8,-20.9],[-40.9,-21.9],[-41.8,-22.4],[-42,-23],[-43.1,-23],[-44.6,-23.4],[-45.4,-23.8],[-46.5,-24.1],[-47.6,-24.9],[-48.5,-25.9],[-48.6,-26.6],[-48.5,-27.2],[-48.7,-28.2],[-48.9,-28.7],[-49.6,-29.2],[-50.7,-31],[-51.6,-31.8],[-52.3,-32.2],[-52.7,-33.2],[-53.4,-33.8],[-53.8,-34.4],[-54.9,-35],[-55.7,-34.8],[-56.2,-34.9],[-57.1,-34.4],[-57.8,-34.5],[-58.4,-33.9],[-58.5,-34.4],[-57.2,-35.3],[-57.4,-36],[-56.7,-36.4],[-56.8,-36.9],[-57.7,-38.2],[-59.2,-38.7],[-61.2,-38.9],[-62.3,-38.8],[-62.1,-39.4],[-62.3,-40.2],[-62.1,-40.7],[-62.7,-41],[-63.8,-41.2],[-64.7,-40.8],[-65.1,-41.1],[-65,-42.1],[-64.3,-42.4],[-63.8,-42],[-63.5,-42.6],[-64.4,-42.9],[-65.2,-43.5],[-65.3,-44.5],[-65.6,-45],[-66.5,-45],[-67.3,-45.6],[-67.6,-46.3],[-66.6,-47],[-65.6,-47.2],[-66,-48.1],[-67.2,-48.7],[-67.8,-49.9],[-68.7,-50.3],[-69.1,-50.7],[-68.8,-51.8],[-68.2,-52.4],[-68.6,-52.3],[-69.5,-52.3],[-69.9,-52.5],[-70.8,-52.9],[-71,-53.8],[-71.4,-53.9],[-72.6,-53.5],[-73.7,-52.8],[-74.9,-52.3],[-75.3,-51.6],[-75,-51],[-75.5,-50.4],[-75.6,-48.7],[-75.2,-47.7],[-74.1,-46.9],[-75.6,-46.6],[-74.7,-45.8],[-74.4,-44.1],[-73.2,-44.5],[-72.7,-42.4],[-73.4,-42.1],[-73.7,-43.4],[-74.3,-43.2],[-74,-41.8],[-73.7,-39.9],[-73.2,-39.3],[-73.5,-38.3],[-73.6,-37.2],[-73.2,-37.1],[-72.6,-35.5],[-71.9,-33.9],[-71.4,-32.4],[-71.7,-30.9],[-71.4,-30.1],[-71.5,-28.9],[-70.9,-27.6],[-70.7,-25.7],[-70.4,-23.6],[-70.1,-21.4],[-70.2,-19.8],[-70.4,-18.3],[-71.4,-17.8],[-71.5,-17.4],[-73.4,-16.4],[-75.2,-15.3],[-76,-14.6],[-76.4,-13.8],[-76.3,-13.5],[-77.1,-12.2],[-78.1,-10.4],[-79,-8.4],[-79.4,-7.9],[-79.8,-7.2],[-80.5,-6.5],[-81.3,-6.1],[-80.9,-5.7],[-81.4,-4.7],[-81.1,-4],[-80.3,-3.4],[-79.8,-2.7],[-80,-2.2],[-80.4,-2.7],[-81,-2.2],[-80.8,-2],[-80.9,-1.1],[-80.6,-.9],[-80.4,-.3],[-80,.4],[-80.1,.8],[-79.5,1],[-78.9,1.4],[-79,1.7],[-78.6,1.8],[-78.7,2.3],[-78.4,2.6],[-77.9,2.7],[-77.5,3.3],[-77.1,3.8],[-77.5,4.1],[-77.3,4.7],[-77.5,5.6],[-77.3,5.8],[-77.5,6.7],[-77.9,7.2],[-78.2,7.5],[-78.4,8.1],[-78.2,8.3],[-78.4,8.4],[-78.6,8.7],[-79.1,9],[-79.6,8.9],[-79.8,8.6],[-80.2,8.3],[-80.4,8.3],[-80.5,8.1],[-80,7.5],[-80.3,7.4],[-80.4,7.3],[-80.9,7.2],[-81.1,7.8],[-81.2,7.6],[-81.5,7.7],[-81.7,8.1],[-82.1,8.2],[-82.4,8.3],[-82.8,8.3],[-82.8,8.1],[-83,8.2],[-83.5,8.4],[-83.7,8.7],[-83.6,8.8],[-83.6,9.1],[-83.9,9.3],[-84.3,9.5],[-84.6,9.6],[-84.7,9.9],[-85,10.1],[-84.9,9.8],[-85.1,9.6],[-85.3,9.8],[-85.7,9.9],[-85.8,10.1],[-85.8,10.4],[-85.7,10.8],[-85.9,10.9],[-85.7,11.1],[-86.1,11.4],[-86.5,11.8],[-86.7,12.1],[-87.2,12.5],[-87.7,12.9],[-87.6,13.1],[-87.4,12.9],[-87.3,13],[-87.5,13.3],[-87.8,13.4],[-87.9,13.1],[-88.5,13.2],[-88.8,13.3],[-89.3,13.5],[-89.8,13.5],[-90.1,13.7],[-90.6,13.9],[-91.2,13.9],[-91.7,14.1],[-92.2,14.5],[-93.4,15.6],[-93.9,15.9],[-94.7,16.2],[-95.3,16.1],[-96.1,15.8],[-96.6,15.7],[-97.3,15.9],[-98,16.1],[-98.9,16.6],[-99.7,16.7],[-100.8,17.2],[-101.7,17.6],[-101.9,17.9],[-102.5,18],[-103.5,18.3],[-103.9,18.7],[-105,19.3],[-105.5,19.9],[-105.7,20.4],[-105.4,20.5],[-105.5,20.8],[-105.3,21.1],[-105.3,21.4],[-105.6,21.9],[-105.7,22.3],[-106,22.8],[-106.9,23.8],[-107.9,24.5],[-108.4,25.2],[-109.3,25.6],[-109.4,25.8],[-109.3,26.4],[-109.8,26.7],[-110.4,27.2],[-110.6,27.9],[-111.2,27.9],[-111.8,28.5],[-112.2,29],[-112.3,29.3],[-112.8,30],[-113.2,30.8],[-113.1,31.2],[-113.9,31.6],[-114.2,31.5],[-114.8,31.8],[-114.9,31.4],[-114.8,30.9],[-114.7,30.2],[-114.3,29.8],[-113.6,29.1],[-113.4,28.8],[-113.3,28.8],[-113.1,28.4],[-113,28.4],[-112.8,27.8],[-112.5,27.5],[-112.2,27.2],[-111.6,26.7],[-111.3,25.7],[-111,25.3],[-110.7,24.8],[-110.7,24.3],[-110.2,24.3],[-109.8,23.8],[-109.4,23.4],[-109.4,23.2],[-109.9,22.8],[-110,22.8],[-110.3,23.4],[-110.9,24],[-111.7,24.5],[-112.2,24.7],[-112.2,25.5],[-112.3,26],[-112.8,26.3],[-113.5,26.8],[-113.6,26.6],[-113.8,26.9],[-114.5,27.1],[-115.1,27.7],[-115,27.8],[-114.6,27.7],[-114.2,28.1],[-114.2,28.6],[-114.9,29.3],[-115.5,29.6],[-115.9,30.2],[-116.3,30.8],[-116.7,31.6],[-117.1,32.5],[-117.3,33],[-117.9,33.6],[-118.4,33.7],[-118.5,34],[-119.1,34.1],[-119.4,34.3],[-120.4,34.4],[-120.6,34.6],[-120.7,35.2],[-121.7,36.2],[-122.5,37.6],[-122.5,37.8],[-123,38.1],[-123.7,39],[-123.9,39.8],[-124.4,40.3],[-124.2,41.1],[-124.2,42],[-124.5,42.8],[-124.1,43.7],[-124,44.6],[-123.9,45.5],[-124.1,46.9],[-124.4,47.7],[-124.7,48.2],[-124.6,48.4],[-123.1,48],[-122.6,47.1],[-122.3,47.4],[-122.5,48.2],[-122.8,49],[-123,49],[-124.9,50],[-125.6,50.4],[-127.4,50.8],[-128,51.7],[-127.8,52.3],[-129.1,52.8],[-129.3,53.6],[-130.5,54.3],[-130.5,54.8],[-131.1,55.2],[-132,55.5],[-132.2,56.4],[-133.5,57.2],[-134.1,58.1],[-135,58.2],[-136.6,58.2],[-137.8,58.5],[-139.9,59.5],[-140.8,59.7],[-142.6,60.1],[-144,60],[-145.9,60.5],[-147.1,60.9],[-148.2,60.7],[-148,60],[-148.6,59.9],[-149.7,59.7],[-150.6,59.4],[-151.7,59.2],[-151.9,59.7],[-151.4,60.7],[-150.3,61],[-150.6,61.3],[-151.9,60.7],[-152.6,60.1],[-154,59.4],[-153.3,58.9],[-154.2,58.1],[-155.3,57.7],[-156.3,57.4],[-156.6,57],[-158.1,56.5],[-158.4,56],[-159.6,55.6],[-160.3,55.6],[-161.2,55.4],[-162.2,55],[-163.1,54.7],[-164.8,54.4],[-164.9,54.6],[-163.8,55],[-162.9,55.3],[-161.8,55.9],[-160.6,56],[-160.1,56.4],[-158.7,57],[-158.5,57.2],[-157.7,57.6],[-157.6,58.3],[-157,58.9],[-158.2,58.6],[-158.5,58.8],[-159.1,58.4],[-159.7,58.9],[-160,58.6],[-160.4,59.1],[-161.4,58.7],[-162,58.7],[-162.1,59.3],[-161.9,59.6],[-162.5,60],[-163.8,59.8],[-164.7,60.3],[-165.3,60.5],[-165.4,61.1],[-166.1,61.5],[-165.7,62.1],[-164.9,62.6],[-164.6,63.1],[-163.8,63.2],[-163.1,63.1],[-162.3,63.5],[-161.5,63.5],[-160.8,63.8],[-161,64.2],[-161.5,64.4],[-160.8,64.8],[-161.4,64.8],[-162.5,64.6],[-162.8,64.3],[-163.5,64.6],[-165,64.4],[-166.4,64.7],[-166.8,65.1],[-168.1,65.7],[-166.7,66.1],[-164.5,66.6],[-163.7,66.6],[-163.8,66.1],[-161.7,66.1],[-162.5,66.7],[-163.7,67.1],[-164.4,67.6],[-165.4,68],[-166.8,68.4],[-166.2,68.9],[-164.4,68.9],[-163.2,69.4],[-162.9,69.9],[-161.9,70.3],[-160.9,70.4],[-159,70.9],[-158.1,70.8],[-156.6,71.4],[-155.1,71.1],[-154.3,70.7],[-153.9,70.9],[-152.2,70.8],[-152.3,70.6],[-150.7,70.4],[-149.7,70.5],[-147.6,70.2],[-145.7,70.1],[-144.9,70],[-143.6,70.2],[-142.1,69.9],[-141,69.7]],[[-84,62.5],[-83.2,62.9],[-81.9,62.9],[-81.9,62.7],[-83.1,62.2],[-83.8,62.2],[-84,62.5]],[[-79.8,72.8],[-80.9,73.3],[-80.8,73.7],[-80.4,73.8],[-78.1,73.7],[-76.3,73.1],[-76.3,72.8],[-77.3,72.9],[-78.4,72.9],[-79.5,72.7],[-79.8,72.8]],[[-80.3,62.1],[-79.9,62.4],[-79.5,62.4],[-79.3,62.2],[-79.7,61.6],[-80.1,61.7],[-80.4,62],[-80.3,62.1]],[[-93.6,75],[-94.2,74.6],[-95.6,74.7],[-96.8,74.9],[-96.3,75.4],[-94.9,75.6],[-94,75.3],[-93.6,75]],[[-93.8,77.5],[-94.3,77.5],[-96.2,77.6],[-96.4,77.8],[-94.4,77.8],[-93.7,77.6],[-93.8,77.5]],[[-96.8,78.8],[-95.6,78.4],[-95.8,78.1],[-97.3,77.8],[-98.1,78.1],[-98.6,78.5],[-98.6,78.9],[-97.3,78.8],[-96.8,78.8]],[[-88.1,74.4],[-89.8,74.5],[-92.4,74.8],[-92.8,75.4],[-92.9,75.9],[-93.9,76.3],[-96,76.4],[-97.1,76.8],[-96.7,77.2],[-94.7,77.1],[-93.6,76.8],[-91.6,76.8],[-90.7,76.5],[-91,76.1],[-89.8,75.8],[-89.2,75.6],[-87.8,75.6],[-86.4,75.5],[-84.8,75.7],[-82.8,75.8],[-81.1,75.7],[-80.1,75.3],[-79.8,74.9],[-80.5,74.7],[-81.9,74.4],[-83.2,74.6],[-86.1,74.4],[-88.1,74.4]],[[-111.3,78.2],[-109.9,78],[-110.2,77.7],[-112.1,77.4],[-113.5,77.7],[-112.7,78.1],[-111.3,78.2]],[[-111,78.8],[-109.7,78.6],[-110.9,78.4],[-112.5,78.4],[-112.5,78.6],[-111.5,78.9],[-111,78.8]],[[-55.6,51.3],[-56.1,50.7],[-56.8,49.8],[-56.1,50.1],[-55.5,49.9],[-55.8,49.6],[-54.9,49.3],[-54.5,49.6],[-53.5,49.2],[-53.8,48.5],[-53.1,48.7],[-53,48.2],[-52.6,47.5],[-53.1,46.7],[-53.5,46.6],[-54.2,46.8],[-54,47.6],[-54.2,47.8],[-55.4,46.9],[-56,46.9],[-55.3,47.4],[-56.3,47.6],[-57.3,47.6],[-59.3,47.6],[-59.4,47.9],[-58.8,48.3],[-59.2,48.5],[-58.4,49.1],[-57.4,50.7],[-56.7,51.3],[-55.9,51.6],[-55.4,51.6],[-55.6,51.3]],[[-83.9,65.1],[-82.8,64.8],[-81.6,64.5],[-81.6,64],[-80.8,64.1],[-80.1,63.7],[-81,63.4],[-82.5,63.7],[-83.1,64.1],[-84.1,63.6],[-85.5,63.1],[-85.9,63.6],[-87.2,63.5],[-86.4,64],[-86.2,64.8],[-85.9,65.7],[-85.2,65.7],[-85,65.2],[-84.5,65.4],[-83.9,65.1]],[[-78.8,72.4],[-77.8,72.8],[-75.6,72.2],[-74.2,71.8],[-74.1,71.3],[-72.2,71.6],[-71.2,70.9],[-68.8,70.5],[-67.9,70.1],[-67,69.2],[-68.8,68.7],[-66.5,68.1],[-64.9,67.8],[-63.4,66.9],[-61.9,66.9],[-62.2,66.2],[-63.9,65],[-65.1,65.4],[-66.7,66.4],[-68,66.3],[-68.1,65.7],[-67.1,65.1],[-65.7,64.6],[-65.3,64.4],[-64.7,63.4],[-65,62.7],[-66.3,62.9],[-68.8,63.7],[-67.4,62.9],[-66.3,62.3],[-66.2,61.9],[-68.9,62.3],[-71,62.9],[-72.2,63.4],[-71.9,63.7],[-73.4,64.2],[-74.8,64.7],[-74.8,64.4],[-77.7,64.2],[-78.6,64.6],[-77.9,65.3],[-76,65.3],[-74,65.5],[-74.3,65.8],[-73.9,66.3],[-72.7,67.3],[-72.9,67.7],[-73.3,68.1],[-74.8,68.6],[-76.9,68.9],[-76.2,69.1],[-77.3,69.8],[-78.2,69.8],[-79,70.2],[-79.5,69.9],[-81.3,69.7],[-84.9,70],[-87.1,70.3],[-88.7,70.4],[-89.5,70.8],[-88.5,71.2],[-89.9,71.2],[-90.2,72.2],[-89.4,73.1],[-88.4,73.5],[-85.8,73.8],[-86.6,73.2],[-85.8,72.5],[-84.9,73.3],[-82.3,73.8],[-80.6,72.7],[-80.8,72.1],[-78.8,72.4]],[[-94.5,74.1],[-92.4,74.1],[-90.5,73.9],[-92,73],[-93.2,72.8],[-94.3,72],[-95.4,72.1],[-96,72.9],[-96,73.4],[-95.5,73.9],[-94.5,74.1]],[[-122.9,76.1],[-121.2,76.9],[-119.1,77.5],[-117.6,77.5],[-116.2,77.6],[-116.3,76.9],[-117.1,76.5],[-118,76.5],[-119.9,76.1],[-121.5,75.9],[-122.9,76.1]],[[-132.7,54],[-131.7,54.1],[-132.1,53],[-131.2,52.2],[-131.6,52.2],[-132.2,52.6],[-132.6,53.1],[-133.1,53.4],[-133.2,53.9],[-133.2,54.2],[-132.7,54]],[[-105.5,79.3],[-103.5,79.2],[-100.8,78.8],[-100.1,78.3],[-99.7,77.9],[-101.3,78],[-102.9,78.3],[-105.2,78.4],[-104.2,78.7],[-105.4,78.9],[-105.5,79.3]],[[-123.5,48.5],[-124,48.4],[-125.7,48.8],[-126,49.2],[-126.8,49.5],[-127,49.8],[-128.1,50],[-128.4,50.5],[-128.4,50.8],[-127.3,50.6],[-126.7,50.4],[-125.8,50.3],[-125.4,49.9],[-124.9,49.5],[-123.9,49.1],[-123.5,48.5]],[[-121.5,74.4],[-120.1,74.2],[-117.6,74.2],[-116.6,73.9],[-115.5,73.5],[-116.8,73.2],[-119.2,72.5],[-120.5,71.8],[-120.5,71.4],[-123.1,70.9],[-123.6,71.3],[-125.9,71.9],[-125.5,72.3],[-124.8,73],[-123.9,73.7],[-124.9,74.3],[-121.5,74.4]],[[-107.8,75.8],[-106.9,76],[-105.9,76],[-105.7,75.5],[-106.3,75],[-109.7,74.9],[-112.2,74.4],[-113.7,74.4],[-113.9,74.7],[-111.8,75.2],[-116.3,75],[-117.7,75.2],[-116.3,76.2],[-115.4,76.5],[-112.6,76.1],[-110.8,75.5],[-109.1,75.5],[-110.5,76.4],[-109.6,76.8],[-108.6,76.7],[-108.2,76.2],[-107.8,75.8]],[[-106.5,73.1],[-105.4,72.7],[-104.8,71.7],[-104.5,71],[-102.8,70.5],[-101,70],[-101.1,69.6],[-102.7,69.5],[-102.1,69.1],[-102.4,68.8],[-104.2,68.9],[-106,69.2],[-107.1,69.1],[-109,68.8],[-111.5,68.6],[-113.3,68.5],[-113.9,69],[-115.2,69.3],[-116.1,69.2],[-117.3,70],[-116.7,70.1],[-115.1,70.2],[-113.7,70.2],[-112.4,70.4],[-114.3,70.6],[-116.5,70.5],[-117.9,70.5],[-118.4,70.9],[-116.1,71.3],[-117.7,71.3],[-119.4,71.6],[-118.6,72.3],[-117.9,72.7],[-115.2,73.3],[-114.2,73.1],[-114.7,72.7],[-112.4,73],[-111.1,72.5],[-109.9,73],[-109,72.6],[-108.2,71.7],[-107.7,72.1],[-108.4,73.1],[-107.5,73.2],[-106.5,73.1]],[[-100.4,72.7],[-101.5,73.4],[-100.4,73.8],[-99.2,73.6],[-97.4,73.8],[-97.1,73.5],[-98.1,73],[-96.5,72.6],[-96.7,71.7],[-98.4,71.3],[-99.3,71.4],[-100,71.7],[-102.5,72.5],[-102.5,72.8],[-100.4,72.7]],[[-106.6,73.6],[-105.3,73.6],[-104.5,73.4],[-105.4,72.8],[-106.9,73.5],[-106.6,73.6]],[[-98.5,76.7],[-97.7,76.3],[-97.7,75.7],[-98.2,75],[-99.8,74.9],[-100.9,75.1],[-100.9,75.6],[-102.5,75.6],[-102.6,76.3],[-101.5,76.3],[-100,76.6],[-98.6,76.6],[-98.5,76.7]],[[-96,80.6],[-95.3,80.9],[-94.3,81],[-94.7,81.2],[-92.4,81.3],[-91.1,80.7],[-89.4,80.5],[-87.8,80.3],[-87,79.7],[-85.8,79.3],[-87.2,79],[-89,78.3],[-90.8,78.2],[-92.9,78.3],[-94,78.8],[-93.9,79.1],[-93.1,79.4],[-95,79.4],[-96.1,79.7],[-96.7,80.2],[-96,80.6]],[[-91.6,81.9],[-90.1,82.1],[-88.9,82.1],[-87,82.3],[-85.5,82.7],[-84.3,82.6],[-83.2,82.3],[-82.4,82.9],[-81.1,83],[-79.3,83.1],[-76.3,83.2],[-75.7,83.1],[-72.8,83.2],[-70.7,83.2],[-68.5,83.1],[-65.8,83],[-63.7,82.9],[-61.9,82.6],[-61.9,82.4],[-64.3,81.9],[-66.8,81.7],[-67.7,81.5],[-65.5,81.5],[-67.8,80.9],[-69.5,80.6],[-71.2,79.8],[-73.2,79.6],[-73.9,79.4],[-76.9,79.3],[-75.5,79.2],[-76.2,79],[-75.4,78.5],[-76.3,78.2],[-77.9,77.9],[-78.4,77.5],[-79.8,77.2],[-79.6,77],[-77.9,77],[-77.9,76.8],[-80.6,76.2],[-83.2,76.5],[-86.1,76.3],[-87.6,76.4],[-89.5,76.5],[-89.6,77],[-87.8,77.2],[-88.3,77.9],[-87.6,78],[-85,77.5],[-86.3,78.2],[-88,78.4],[-87.2,78.8],[-85.4,79],[-85.1,79.3],[-86.5,79.7],[-86.9,80.3],[-84.2,80.2],[-83.4,80.1],[-81.8,80.5],[-84.1,80.6],[-87.6,80.5],[-89.4,80.9],[-90.2,81.3],[-91.4,81.6],[-91.6,81.9]],[[-75.2,67.4],[-75.9,67.1],[-77,67.1],[-77.2,67.6],[-76.8,68.1],[-75.9,68.3],[-75.1,68],[-75.1,67.6],[-75.2,67.4]],[[-96.3,69.5],[-95.6,69.1],[-96.3,68.8],[-97.6,69.1],[-98.4,69],[-99.8,69.4],[-98.9,69.7],[-98.2,70.1],[-97.2,69.9],[-96.6,69.7],[-96.3,69.5]],[[-64.5,49.9],[-64.2,50],[-62.9,49.7],[-61.8,49.3],[-61.8,49.1],[-62.3,49.1],[-63.6,49.4],[-64.5,49.9]],[[-64,47],[-63.7,46.5],[-62.9,46.4],[-62,46.4],[-62.5,46],[-62.9,46],[-64.1,46.4],[-64.4,46.7],[-64,47]],[[-155.4,20.1],[-155.2,20],[-155.1,19.9],[-154.8,19.5],[-154.8,19.5],[-155.2,19.2],[-155.5,19.1],[-155.7,18.9],[-155.9,19.1],[-155.9,19.3],[-156.1,19.7],[-156,19.8],[-155.9,20],[-155.9,20.2],[-155.9,20.3],[-155.8,20.2],[-155.4,20.1]],[[-156,20.8],[-156.1,20.6],[-156.4,20.6],[-156.6,20.8],[-156.7,20.9],[-156.7,20.9],[-156.6,21],[-156.3,20.9],[-156,20.8]],[[-156.8,21.2],[-156.8,21.1],[-157.3,21.1],[-157.3,21.2],[-156.8,21.2]],[[-158,21.7],[-157.9,21.7],[-157.7,21.3],[-157.7,21.3],[-157.8,21.3],[-158.1,21.3],[-158.3,21.5],[-158.3,21.6],[-158,21.7]],[[-159.4,22.2],[-159.3,22],[-159.5,21.9],[-159.8,22.1],[-159.7,22.1],[-159.6,22.2],[-159.4,22.2]],[[-166.5,60.4],[-165.7,60.3],[-165.6,59.9],[-166.2,59.8],[-166.8,59.9],[-167.5,60.2],[-166.5,60.4]],[[-153.2,58],[-152.6,57.9],[-152.1,57.6],[-153,57.1],[-154,56.7],[-154.5,57],[-154.7,57.5],[-153.8,57.8],[-153.2,58]],[[-171.7,63.8],[-171.1,63.6],[-170.5,63.7],[-169.7,63.4],[-168.7,63.3],[-168.8,63.2],[-169.5,63],[-170.3,63.2],[-170.7,63.4],[-171.6,63.3],[-171.8,63.4],[-171.7,63.8]],[[141,-2.6],[142.7,-3.3],[144.6,-3.9],[145.3,-4.4],[145.8,-4.9],[146,-5.5],[147.6,-6.1],[147.9,-6.6],[147,-6.7],[147.2,-7.4],[148.1,-8],[148.7,-9.1],[149.3,-9.1],[149.3,-9.5],[150,-9.7],[149.7,-9.9],[150.8,-10.3],[150.7,-10.6],[150,-10.7],[149.8,-10.4],[148.9,-10.3],[147.9,-10.1],[147.1,-9.5],[146.6,-8.9],[146,-8.1],[144.7,-7.6],[143.9,-7.9],[143.3,-8.2],[143.4,-9],[142.6,-9.3],[142.1,-9.2],[141,-9.1],[140.1,-8.3],[139.1,-8.1],[138.9,-8.4],[137.6,-8.4],[138,-7.6],[138.7,-7.3],[138.4,-6.2],[137.9,-5.4],[136,-4.5],[135.2,-4.5],[133.7,-3.5],[133.4,-4],[133,-4.1],[132.8,-3.7],[132.8,-3.3],[132,-2.8],[133.1,-2.5],[133.8,-2.5],[133.7,-2.2],[132.2,-2.2],[131.8,-1.6],[130.9,-1.4],[130.5,-.9],[131.9,-.7],[132.4,-.4],[134,-.8],[134.1,-1.2],[134.4,-2.8],[135.5,-3.4],[136.3,-2.3],[137.4,-1.7],[138.3,-1.7],[139.2,-2.1],[139.9,-2.4],[141,-2.6]],[[152.6,-3.7],[153,-4],[153.1,-4.5],[152.8,-4.8],[152.6,-4.2],[152.4,-3.8],[152,-3.5],[151.4,-3],[150.7,-2.7],[150.9,-2.5],[151.5,-2.8],[151.8,-3],[152.2,-3.2],[152.6,-3.7]],[[151.3,-5.8],[150.8,-6.1],[150.2,-6.3],[149.7,-6.3],[148.9,-6],[148.3,-5.7],[148.4,-5.4],[149.3,-5.6],[149.8,-5.5],[150,-5],[150.1,-5],[150.2,-5.5],[150.8,-5.5],[151.1,-5.1],[151.6,-4.8],[151.5,-4.2],[152.1,-4.1],[152.3,-4.3],[152.3,-4.9],[152,-5.5],[151.5,-5.6],[151.3,-5.8]],[[154.8,-5.3],[155.1,-5.6],[155.5,-6.2],[156,-6.5],[155.9,-6.8],[155.6,-6.9],[155.2,-6.5],[154.7,-5.9],[154.5,-5.1],[154.7,-5],[154.8,-5.3]],[[125.1,-9.4],[124.4,-10.1],[123.6,-10.4],[123.5,-10.2],[123.6,-9.9],[124,-9.3],[125,-8.9],[125.1,-8.7],[125.9,-8.4],[126.6,-8.4],[127,-8.3],[127.3,-8.4],[127,-8.7],[125.9,-9.1],[125.1,-9.4]],[[134.2,-6.9],[134.1,-6.1],[134.3,-5.8],[134.5,-5.4],[134.7,-5.7],[134.7,-6.2],[134.2,-6.9]],[[115.5,5.4],[116.2,6.1],[116.7,6.9],[117.1,6.9],[117.6,6.4],[117.7,6],[118.3,5.7],[119.2,5.4],[119.1,5],[118.4,5],[118.6,4.5],[117.9,4.1],[117.3,3.2],[118,2.3],[117.9,1.8],[119,.9],[117.8,.8],[117.5,.1],[117.5,-.8],[116.6,-1.5],[116.5,-2.5],[116.1,-4],[116,-3.7],[114.9,-4.1],[114.5,-3.5],[113.8,-3.4],[113.3,-3.1],[112.1,-3.5],[111.7,-3],[111,-3],[110.2,-2.9],[110.1,-1.6],[109.6,-1.3],[109.1,-.5],[109,.4],[109.1,1.3],[109.7,2],[110.4,1.7],[111.2,1.9],[111.4,2.7],[111.8,2.9],[113,3.1],[113.7,3.9],[114.2,4.5],[114.6,4.9],[115.5,5.4]],[[129.4,-2.8],[130.5,-3.1],[130.8,-3.9],[130,-3.4],[129.2,-3.4],[128.6,-3.4],[127.9,-3.4],[128.1,-2.8],[129.4,-2.8]],[[126.9,-3.8],[126.2,-3.6],[126,-3.2],[127,-3.1],[127.2,-3.5],[126.9,-3.8]],[[127.9,2.2],[128,1.6],[128.6,1.5],[128.7,1.1],[128.6,.3],[128.1,.4],[128,-.3],[128.4,-.8],[128.1,-.9],[127.7,-.3],[127.4,1],[127.6,1.8],[127.9,2.2]],[[122.9,.9],[124.1,.9],[125.1,1.6],[125.2,1.4],[124.4,.4],[123.7,.2],[122.7,.4],[121.1,.4],[120.2,.2],[120,-.5],[120.9,-1.4],[121.5,-1],[123.3,-.6],[123.3,-1.1],[122.8,-.9],[122.4,-1.5],[121.5,-1.9],[122.5,-3.2],[122.3,-3.5],[123.2,-4.7],[123.2,-5.3],[122.6,-5.6],[122.2,-5.3],[122.7,-4.5],[121.7,-4.9],[121.5,-4.6],[121.6,-4.2],[120.9,-3.6],[121,-2.6],[120.3,-2.9],[120.4,-4.1],[120.4,-5.5],[119.8,-5.7],[119.4,-5.4],[119.7,-4.5],[119.5,-3.5],[119.1,-3.5],[118.8,-2.8],[119.2,-2.1],[119.3,-1.4],[119.8,.2],[120,.6],[120.9,1.3],[121.7,1],[122.9,.9]],[[120.3,-10.3],[119,-9.6],[119.9,-9.4],[120.4,-9.7],[120.8,-10],[120.7,-10.2],[120.3,-10.3]],[[121.3,-8.5],[122,-8.5],[122.9,-8.1],[122.8,-8.7],[121.3,-8.9],[119.9,-8.8],[119.9,-8.4],[120.7,-8.2],[121.3,-8.5]],[[118.3,-8.4],[118.9,-8.3],[119.1,-8.7],[118,-8.9],[117.3,-9],[116.7,-9],[117.1,-8.5],[117.6,-8.4],[117.9,-8.1],[118.3,-8.4]],[[108.5,-6.4],[108.6,-6.8],[110.5,-6.9],[110.8,-6.5],[112.6,-6.9],[113,-7.6],[114.5,-7.8],[115.7,-8.4],[114.6,-8.8],[113.5,-8.3],[112.6,-8.4],[111.5,-8.3],[110.6,-8.1],[109.4,-7.7],[108.7,-7.6],[108.3,-7.8],[106.5,-7.4],[106.3,-6.9],[105.4,-6.9],[106.1,-5.9],[107.3,-6],[108.1,-6.3],[108.5,-6.4]],[[104.4,-1.1],[104.5,-1.8],[104.9,-2.3],[105.6,-2.4],[106.1,-3.1],[105.9,-4.3],[105.8,-5.9],[104.7,-5.9],[103.9,-5],[102.6,-4.2],[102.2,-3.6],[101.4,-2.8],[100.9,-2.1],[100.1,-.7],[99.3,.2],[99,1],[98.6,1.8],[97.7,2.5],[97.2,3.3],[96.4,3.9],[95.4,5],[95.3,5.5],[95.9,5.4],[97.5,5.2],[98.4,4.3],[99.1,3.6],[99.7,3.2],[100.6,2.1],[101.7,2.1],[102.5,1.4],[103.1,.6],[103.8,.1],[103.4,-.7],[104,-1.1],[104.4,-1.1]],[[-68.6,-52.6],[-68.3,-53.1],[-67.8,-53.8],[-66.5,-54.5],[-65.1,-54.7],[-65.5,-55.2],[-66.5,-55.2],[-67,-54.9],[-67.3,-55.3],[-68.1,-55.6],[-68.6,-55.6],[-69.2,-55.5],[-70,-55.2],[-71,-55.1],[-72.3,-54.5],[-73.3,-54],[-74.7,-52.8],[-73.8,-53],[-72.4,-53.7],[-71.1,-54.1],[-70.6,-53.6],[-70.3,-52.9],[-69.3,-52.5],[-68.6,-52.6]],[[-71.7,18],[-72.4,18.2],[-72.8,18.1],[-73.5,18.2],[-73.9,18],[-74.5,18.3],[-74.4,18.7],[-73.4,18.5],[-72.7,18.4],[-72.3,18.7],[-72.8,19.1],[-72.8,19.5],[-73.4,19.6],[-73.2,19.9],[-72.6,19.9],[-71.7,19.7],[-71.6,19.9],[-70.8,19.9],[-70.2,19.6],[-70,19.6],[-69.8,19.3],[-69.2,19.3],[-69.3,19],[-68.8,19],[-68.3,18.6],[-68.7,18.2],[-69.2,18.4],[-69.6,18.4],[-70,18.4],[-70.1,18.2],[-70.5,18.2],[-70.7,18.4],[-71,18.3],[-71.4,17.6],[-71.7,17.8],[-71.7,18]],[[93.8,81],[95.9,81.3],[97.9,80.7],[100.2,79.8],[99.9,78.9],[97.8,78.8],[95,79],[93.3,79.4],[92.5,80.1],[91.2,80.3],[93.8,81]],[[102.8,79.3],[105.4,78.7],[105.1,78.3],[99.4,77.9],[101.3,79.2],[102.1,79.3],[102.8,79.3]],[[138.8,76.1],[141.5,76.1],[145.1,75.6],[144.3,74.8],[140.6,74.8],[139,74.6],[137,75.3],[137.5,75.9],[138.8,76.1]],[[148.2,75.3],[150.7,75.1],[149.6,74.7],[148,74.8],[146.1,75.2],[146.4,75.5],[148.2,75.3]],[[139.9,73.4],[140.8,73.8],[142.1,73.9],[143.5,73.5],[143.6,73.2],[142.1,73.2],[140,73.3],[139.9,73.4]],[[44.8,80.6],[46.8,80.8],[48.3,80.8],[48.5,80.5],[49.1,80.8],[50,80.9],[51.5,80.7],[51.1,80.5],[49.8,80.4],[48.9,80.3],[48.8,80.2],[47.6,80],[46.5,80.2],[47.1,80.6],[44.8,80.6]],[[53.5,73.8],[55.9,74.6],[55.6,75.1],[57.9,75.6],[61.2,76.3],[64.5,76.4],[66.2,76.8],[68.2,76.9],[68.9,76.5],[68.2,76.2],[64.6,75.7],[61.6,75.3],[58.5,74.3],[57,73.3],[55.4,72.4],[55.6,71.5],[57.5,70.7],[56.9,70.6],[53.7,70.8],[53.4,71.2],[51.6,71.5],[51.5,72],[52.5,72.2],[52.4,72.8],[54.4,73.6],[53.5,73.8]],[[142.9,53.7],[143.3,52.7],[143.2,51.8],[143.6,50.7],[144.7,49],[143.2,49.3],[142.6,47.9],[143.5,46.8],[143.5,46.1],[142.7,46.7],[142.1,46],[141.9,46.8],[142,47.8],[141.9,48.9],[142.1,49.6],[142.2,51],[141.6,51.9],[141.7,53.3],[142.6,53.8],[142.2,54.2],[142.7,54.4],[142.9,53.7]],[[-180,71.5],[-179.9,71.6],[-179,71.6],[-177.6,71.3],[-177.7,71.1],[-178.7,70.9],[-180,70.8],[178.9,70.8],[178.7,71.1],[-180,71.5]],[[-79,26.8],[-78.5,26.9],[-77.8,26.8],[-77.8,26.6],[-78.9,26.4],[-79,26.8]],[[-77.8,27],[-77,26.6],[-77.2,25.9],[-77.4,26],[-77.3,26.5],[-77.8,26.9],[-77.8,27]],[[-78.2,25.2],[-77.9,25.2],[-77.5,24.3],[-77.5,23.8],[-77.8,23.7],[-78,24.3],[-78.4,24.6],[-78.2,25.2]],[[-61.2,-51.8],[-60,-51.3],[-59.2,-51.5],[-58.5,-51.1],[-57.7,-51.5],[-58,-51.9],[-59.4,-52.2],[-59.8,-51.8],[-60.7,-52.3],[-61.2,-51.8]],[[15.1,79.7],[15.5,80],[17,80.1],[18.3,79.7],[21.5,79],[19,78.6],[18.5,77.8],[17.6,77.6],[17.1,76.8],[15.9,76.8],[13.8,77.4],[14.7,77.7],[13.2,78],[11.2,78.9],[10.4,79.7],[13.2,80],[13.7,79.7],[15.1,79.7]],[[27.4,80.1],[25.9,79.5],[23,79.4],[20.1,79.6],[19.9,79.8],[18.5,79.9],[17.4,80.3],[20.5,80.6],[21.9,80.4],[22.9,80.7],[25.4,80.4],[27.4,80.1]],[[24.7,77.9],[22.5,77.4],[20.7,77.7],[21.4,77.9],[20.8,78.3],[22.9,78.5],[23.3,78.1],[24.7,77.9]],[[-46.8,82.6],[-43.4,83.2],[-39.9,83.2],[-38.6,83.5],[-35.1,83.6],[-27.1,83.5],[-20.8,82.7],[-22.7,82.3],[-26.5,82.3],[-31.9,82.2],[-31.4,82],[-27.9,82.1],[-24.8,81.8],[-22.9,82.1],[-22.1,81.7],[-23.2,81.2],[-20.6,81.5],[-15.8,81.9],[-12.8,81.7],[-12.2,81.3],[-16.3,80.6],[-16.8,80.3],[-20,80.2],[-17.7,80.1],[-18.9,79.4],[-19.7,78.8],[-19.7,77.6],[-18.5,77],[-20,76.9],[-21.7,76.6],[-19.8,76.1],[-19.6,75.2],[-20.7,75.2],[-19.4,74.3],[-21.6,74.2],[-20.4,73.8],[-20.8,73.5],[-22.2,73.3],[-23.6,73.3],[-22.3,72.6],[-22.3,72.2],[-24.3,72.6],[-24.8,72.3],[-23.4,72.1],[-22.1,71.5],[-21.8,70.7],[-23.5,70.5],[-24.3,70.9],[-25.5,71.4],[-25.2,70.8],[-26.4,70.2],[-23.7,70.2],[-22.3,70.1],[-25,69.3],[-27.7,68.5],[-30.7,68.1],[-31.8,68.1],[-32.8,67.7],[-34.2,66.7],[-36.4,66],[-37,65.9],[-38.4,65.7],[-39.8,65.5],[-40.7,64.8],[-40.7,64.1],[-41.2,63.5],[-42.8,62.7],[-42.4,61.9],[-42.9,61.1],[-43.4,60.1],[-44.8,60],[-46.3,60.9],[-48.3,60.9],[-49.2,61.4],[-49.9,62.4],[-51.6,63.6],[-52.1,64.3],[-52.3,65.2],[-53.7,66.1],[-53.3,66.8],[-54,67.2],[-53,68.4],[-51.5,68.7],[-51.1,69.1],[-50.9,69.9],[-52,69.6],[-52.6,69.4],[-53.5,69.3],[-54.7,69.6],[-54.8,70.3],[-54.4,70.8],[-53.4,70.8],[-51.4,70.6],[-53.1,71.2],[-54,71.5],[-55,71.4],[-55.8,71.7],[-54.7,72.6],[-55.3,73],[-56.1,73.7],[-57.3,74.7],[-58.6,75.1],[-58.6,75.5],[-61.3,76.1],[-63.4,76.2],[-66.1,76.1],[-68.5,76.1],[-69.7,76.4],[-71.4,77],[-68.8,77.3],[-66.8,77.4],[-71,77.6],[-73.3,78],[-73.2,78.4],[-69.4,78.9],[-65.7,79.4],[-65.3,79.8],[-68,80.1],[-67.1,80.5],[-63.7,81.2],[-62.2,81.3],[-62.6,81.8],[-60.3,82],[-57.2,82.2],[-54.1,82.2],[-53,81.9],[-50.4,82.4],[-48,82.1],[-46.6,82],[-44.5,81.7],[-46.9,82.2],[-46.8,82.6]],[[68.9,-48.6],[69.6,-48.9],[70.5,-49.1],[70.6,-49.3],[70.3,-49.7],[68.7,-49.8],[68.7,-49.2],[68.9,-48.8],[68.9,-48.6]],[[8.7,42.6],[9.4,43],[9.6,42.2],[9.2,41.4],[8.8,41.6],[8.5,42.3],[8.7,42.6]],[[-66.3,18.5],[-65.8,18.4],[-65.6,18.2],[-65.8,18],[-66.6,18],[-67.2,17.9],[-67.2,18.4],[-67.1,18.5],[-66.3,18.5]],[[-77.6,18.5],[-76.9,18.4],[-76.4,18.2],[-76.2,17.9],[-76.9,17.9],[-77.2,17.7],[-77.8,17.9],[-78.3,18.2],[-78.2,18.5],[-77.8,18.5],[-77.6,18.5]],[[-82.3,23.2],[-81.4,23.1],[-80.6,23.1],[-79.7,22.8],[-79.3,22.4],[-78.3,22.5],[-78,22.3],[-77.1,21.7],[-76.5,21.2],[-76.2,21.2],[-75.6,21],[-75.7,20.7],[-74.9,20.7],[-74.2,20.3],[-74.3,20.1],[-75,19.9],[-75.6,19.9],[-76.3,20],[-77.8,19.9],[-77.1,20.4],[-77.5,20.7],[-78.1,20.7],[-78.5,21],[-78.7,21.6],[-79.3,21.6],[-80.2,21.8],[-80.5,22],[-81.8,22.2],[-82.2,22.4],[-81.8,22.6],[-82.8,22.7],[-83.5,22.2],[-83.9,22.2],[-84.1,21.9],[-84.5,21.8],[-85,21.9],[-84.4,22.2],[-84.2,22.6],[-83.8,22.8],[-83.3,23],[-82.5,23.1],[-82.3,23.2]],[[49.5,-12.5],[49.8,-12.9],[50.1,-13.6],[50.2,-14.8],[50.5,-15.2],[50.4,-15.7],[50.2,-16],[49.9,-15.4],[49.7,-15.7],[49.9,-16.5],[49.8,-16.9],[49.5,-17.1],[49.4,-18],[49,-19.1],[48.5,-20.5],[47.9,-22.4],[47.5,-23.8],[47.1,-24.9],[46.3,-25.2],[45.4,-25.6],[44.8,-25.3],[44,-25],[43.8,-24.5],[43.7,-23.6],[43.3,-22.8],[43.3,-22.1],[43.4,-21.3],[43.9,-21.2],[43.9,-20.8],[44.4,-20.1],[44.5,-19.4],[44.2,-19],[44,-18.3],[44,-17.4],[44.3,-16.9],[44.4,-16.2],[44.9,-16.2],[45.5,-16],[45.9,-15.8],[46.3,-15.8],[46.9,-15.2],[47.7,-14.6],[48,-14.1],[47.9,-13.7],[48.3,-13.8],[48.8,-13.1],[48.9,-12.5],[49.2,-12],[49.5,-12.5]],[[167.2,-15.9],[167.8,-16.5],[167.5,-16.6],[167.2,-16.2],[167.2,-15.9]],[[166.8,-15.7],[166.7,-15.4],[166.6,-14.6],[167.1,-14.9],[167.3,-15.7],[167,-15.6],[166.8,-15.7]],[[26.3,35.3],[26.2,35],[24.7,34.9],[24.7,35.1],[23.5,35.3],[23.7,35.7],[24.2,35.4],[25,35.4],[25.8,35.4],[25.7,35.2],[26.3,35.3]],[[-6.2,53.9],[-6,53.2],[-6.8,52.3],[-8.6,51.7],[-10,51.8],[-9.2,52.9],[-9.7,53.9],[-8.3,54.7],[-7.6,55.1],[-6.7,55.2],[-5.7,54.6],[-6.2,53.9]],[[165.8,-21.1],[166.6,-21.7],[167.1,-22.2],[166.7,-22.4],[166.2,-22.1],[165.5,-21.7],[164.8,-21.1],[164.2,-20.4],[164,-20.1],[164.5,-20.1],[165,-20.5],[165.5,-20.8],[165.8,-21.1]],[[162.1,-10.5],[162.4,-10.8],[161.7,-10.8],[161.3,-10.2],[161.9,-10.4],[162.1,-10.5]],[[161.7,-9.6],[161.5,-9.8],[160.8,-8.9],[160.6,-8.3],[160.9,-8.3],[161.3,-9.1],[161.7,-9.6]],[[160.9,-9.9],[160.5,-9.9],[159.9,-9.8],[159.6,-9.6],[159.7,-9.2],[160.4,-9.4],[160.7,-9.6],[160.9,-9.9]],[[159.6,-8],[159.9,-8.3],[159.9,-8.5],[159.1,-8.1],[158.6,-7.8],[158.2,-7.4],[158.4,-7.3],[158.8,-7.6],[159.6,-8]],[[157.1,-7],[157.5,-7.3],[157.3,-7.4],[156.9,-7.2],[156.5,-6.8],[156.5,-6.6],[157.1,-7]],[[176.9,-40.1],[176.5,-40.6],[176,-41.3],[175.2,-41.7],[175.1,-41.4],[174.7,-41.3],[175.2,-40.5],[174.9,-39.9],[173.8,-39.5],[173.9,-39.1],[174.6,-38.8],[174.7,-38],[174.7,-37.4],[174.3,-36.7],[174.3,-36.5],[173.8,-36.1],[173.1,-35.2],[172.6,-34.5],[173,-34.5],[173.6,-35],[174.3,-35.3],[174.6,-36.2],[175.3,-37.2],[175.4,-36.5],[175.8,-36.8],[176,-37.6],[176.8,-37.9],[177.4,-38],[178,-37.6],[178.5,-37.7],[178.3,-38.6],[178,-39.2],[177.2,-39.1],[176.9,-39.4],[177,-39.9],[176.9,-40.1]],[[169.7,-43.6],[170.5,-43],[171.1,-42.5],[171.6,-41.8],[172,-41.5],[172.1,-41],[172.8,-40.5],[173,-40.9],[173.2,-41.3],[174,-40.9],[174.2,-41.3],[174.2,-41.8],[173.9,-42.2],[173.2,-43],[172.7,-43.4],[173.1,-43.9],[172.3,-43.9],[171.5,-44.2],[171.2,-44.9],[170.6,-45.9],[169.8,-46.4],[169.3,-46.6],[168.4,-46.6],[167.8,-46.3],[166.7,-46.2],[166.5,-45.9],[167,-45.1],[168.3,-44.1],[168.9,-43.9],[169.7,-43.6]],[[147.7,-40.8],[148.3,-40.9],[148.4,-42.1],[148,-42.4],[147.9,-43.2],[147.6,-42.9],[146.9,-43.6],[146.7,-43.6],[146,-43.5],[145.4,-42.7],[145.3,-42],[144.7,-41.2],[144.7,-40.7],[145.4,-40.8],[146.4,-41.1],[146.9,-41],[147.7,-40.8]],[[126.1,-32.2],[125.1,-32.7],[124.2,-33],[124,-33.5],[123.7,-33.9],[122.8,-33.9],[122.2,-34],[121.3,-33.8],[120.6,-33.9],[119.9,-34],[119.3,-34.5],[119,-34.5],[118.5,-34.7],[118,-35.1],[117.3,-35],[116.6,-35],[115.6,-34.4],[115,-34.2],[115,-33.6],[115.5,-33.5],[115.7,-33.3],[115.7,-32.9],[115.8,-32.2],[115.7,-31.6],[115.2,-30.6],[115,-30],[115,-29.5],[114.6,-28.8],[114.6,-28.5],[114.2,-28.1],[114,-27.3],[113.5,-26.5],[113.3,-26.1],[113.8,-26.5],[113.4,-25.6],[113.9,-25.9],[114.2,-26.3],[114.2,-25.8],[113.7,-25],[113.6,-24.7],[113.4,-24.4],[113.5,-23.8],[113.7,-23.6],[113.8,-23.1],[113.7,-22.5],[114.1,-21.8],[114.2,-22.5],[114.6,-21.8],[115.5,-21.5],[115.9,-21.1],[116.7,-20.7],[117.2,-20.6],[117.4,-20.7],[118.2,-20.4],[118.8,-20.3],[119,-20],[119.3,-20],[119.8,-20],[120.9,-19.7],[121.4,-19.2],[121.7,-18.7],[122.2,-18.2],[122.3,-17.8],[122.3,-17.3],[123,-16.4],[123.4,-17.3],[123.9,-17.1],[123.5,-16.6],[123.8,-16.1],[124.3,-16.3],[124.4,-15.6],[124.9,-15.1],[125.2,-14.7],[125.7,-14.5],[125.7,-14.2],[126.1,-14.3],[126.1,-14.1],[126.6,-14],[127.1,-13.8],[127.8,-14.3],[128.4,-14.9],[129,-14.9],[129.6,-15],[129.4,-14.4],[129.9,-13.6],[130.3,-13.4],[130.2,-13.1],[130.6,-12.5],[131.2,-12.2],[131.7,-12.3],[132.6,-12.1],[132.6,-11.6],[131.8,-11.3],[132.4,-11.1],[133,-11.4],[133.6,-11.8],[134.4,-12],[134.7,-11.9],[135.3,-12.2],[135.9,-12],[136.3,-12],[136.5,-11.9],[137,-12.4],[136.7,-12.9],[136.3,-13.3],[136,-13.3],[136.1,-13.7],[135.8,-14.2],[135.4,-14.7],[135.5,-15],[136.3,-15.6],[137.1,-15.9],[137.6,-16.2],[138.3,-16.8],[138.6,-16.8],[139.1,-17.1],[139.3,-17.4],[140.2,-17.7],[140.9,-17.4],[141.1,-16.8],[141.3,-16.4],[141.4,-15.8],[141.7,-15],[141.6,-14.6],[141.6,-14.3],[141.5,-13.7],[141.7,-12.9],[141.8,-12.7],[141.7,-12.4],[141.9,-11.9],[142.1,-11.3],[142.1,-11],[142.5,-10.7],[142.8,-11.2],[142.9,-11.8],[143.1,-11.9],[143.2,-12.3],[143.5,-12.8],[143.6,-13.4],[143.6,-13.8],[143.9,-14.5],[144.6,-14.2],[144.9,-14.6],[145.4,-15],[145.3,-15.4],[145.5,-16.3],[145.6,-16.8],[145.9,-16.9],[146.2,-17.8],[146.1,-18.3],[146.4,-19],[147.5,-19.5],[148.2,-20],[148.8,-20.4],[148.7,-20.6],[149.3,-21.3],[149.7,-22.3],[150.1,-22.1],[150.5,-22.6],[150.7,-22.4],[150.9,-23.5],[151.6,-24.1],[152.1,-24.5],[152.9,-25.3],[153.1,-26.1],[153.2,-26.6],[153.1,-27.3],[153.6,-28.1],[153.5,-29],[153.3,-29.5],[153.1,-30.4],[153.1,-30.9],[152.9,-31.6],[152.4,-32.6],[151.7,-33],[151.3,-33.8],[151,-34.3],[150.7,-35.2],[150.3,-35.7],[150.1,-36.4],[149.9,-37.1],[150,-37.4],[149.4,-37.8],[148.3,-37.8],[147.4,-38.2],[146.9,-38.6],[146.3,-39],[145.5,-38.6],[144.9,-38.4],[145,-37.9],[144.5,-38.1],[143.6,-38.8],[142.7,-38.5],[142.2,-38.4],[141.6,-38.3],[140.6,-38],[140,-37.4],[139.8,-36.6],[139.6,-36.1],[139.1,-35.7],[138.1,-35.6],[138.4,-35.1],[138.2,-34.4],[137.7,-35.1],[136.8,-35.3],[137.4,-34.7],[137.5,-34.1],[137.9,-33.6],[137.8,-32.9],[137,-33.8],[136.4,-34.1],[136,-34.9],[135.2,-34.5],[135.2,-33.9],[134.6,-33.2],[134.1,-32.8],[134.3,-32.6],[133,-32],[132.3,-32],[131.3,-31.5],[129.5,-31.6],[128.2,-31.9],[127.1,-32.3],[126.1,-32.2]],[[81.8,7.5],[81.6,6.5],[81.2,6.2],[80.3,6],[79.9,6.8],[79.7,8.2],[80.1,9.8],[80.8,9.3],[81.3,8.6],[81.8,7.5]],[[109.5,18.2],[108.7,18.5],[108.6,19.4],[109.1,19.8],[110.2,20.1],[110.8,20.1],[111,19.7],[110.6,19.3],[110.3,18.7],[109.5,18.2]],[[121.8,24.4],[121.2,22.8],[120.7,22],[120.2,22.8],[120.1,23.6],[120.7,24.5],[121.5,25.3],[122,25],[121.8,24.4]],[[14.8,38.1],[15.5,38.2],[15.2,37.4],[15.3,37.1],[15.1,36.6],[14.3,37],[13.8,37.1],[12.4,37.6],[12.6,38.1],[13.7,38],[14.8,38.1]],[[8.7,40.9],[9.2,41.2],[9.8,40.5],[9.7,39.2],[9.2,39.2],[8.8,38.9],[8.4,39.2],[8.4,40.4],[8.2,41],[8.7,40.9]],[[12.4,56.1],[12.7,55.6],[12.1,54.8],[11,55.4],[10.9,55.8],[12.4,56.1]],[[-3.1,53.4],[-3.1,53.4],[-2.9,54],[-3.6,54.6],[-3.6,54.6],[-4.8,54.8],[-5.1,55.1],[-4.7,55.5],[-5,55.8],[-5.6,55.3],[-5.6,56.3],[-6.2,56.8],[-5.8,57.8],[-5,58.6],[-4.2,58.6],[-3,58.6],[-4.1,57.6],[-3.1,57.7],[-2,57.7],[-2.2,56.9],[-3.1,56],[-2.1,55.9],[-2,55.8],[-1.1,54.6],[-.4,54.5],[.2,53.3],[.5,52.9],[1.7,52.7],[1.6,52.1],[1,51.8],[1.4,51.3],[.5,50.8],[-.8,50.8],[-2.5,50.5],[-3,50.7],[-3.6,50.2],[-4.5,50.3],[-5.2,50],[-5.8,50.2],[-4.3,51.2],[-3.4,51.4],[-3.4,51.4],[-5,51.6],[-5.3,52],[-4.2,52.3],[-4.8,52.8],[-4.6,53.5],[-3.1,53.4]],[[-14.5,66.5],[-14.7,65.8],[-13.6,65.1],[-14.9,64.4],[-17.8,63.7],[-18.7,63.5],[-20,63.6],[-22.8,64],[-21.8,64.4],[-24,64.9],[-22.2,65.1],[-22.2,65.4],[-24.3,65.6],[-23.7,66.3],[-22.1,66.4],[-20.6,65.7],[-19.1,66.3],[-17.8,66],[-16.2,66.5],[-14.5,66.5]],[[120.8,12.7],[120.3,13.5],[121.2,13.4],[121.5,13.1],[121.3,12.2],[120.8,12.7]],[[122.6,10],[122.8,10.3],[122.9,10.9],[123.5,10.9],[123.3,10.3],[124.1,11.2],[124,10.3],[123.6,9.9],[123.3,9.3],[123,9],[122.4,9.7],[122.6,10]],[[126.4,8.4],[126.5,7.8],[126.5,7.2],[126.2,6.3],[125.8,7.3],[125.4,6.8],[125.7,6],[125.4,5.6],[124.2,6.2],[123.9,6.9],[124.2,7.4],[123.6,7.8],[123.3,7.4],[122.8,7.5],[122.1,6.9],[121.9,7.2],[122.3,8],[122.9,8.3],[123.5,8.7],[123.8,8.2],[124.6,8.5],[124.8,9],[125.5,9],[125.4,9.8],[126.2,9.3],[126.3,8.8],[126.4,8.4]],[[118.5,9.3],[117.2,8.4],[117.7,9.1],[118.4,9.7],[119,10.4],[119.5,11.4],[119.7,10.6],[119,10],[118.5,9.3]],[[122.3,18.2],[122.2,17.8],[122.5,17.1],[122.3,16.3],[121.7,15.9],[121.5,15.1],[121.7,14.3],[122.3,14.2],[122.7,14.3],[124,13.8],[123.9,13.2],[124.2,13],[124.1,12.5],[123.3,13],[122.9,13.6],[122.7,13.2],[122,13.8],[121.1,13.6],[120.6,13.9],[120.7,14.3],[121,14.5],[120.7,14.8],[120.6,14.4],[120.1,15],[119.9,15.4],[119.9,16.4],[120.3,16],[120.4,17.6],[120.7,18.5],[121.3,18.5],[121.9,18.2],[122.2,18.5],[122.3,18.2]],[[122,11.4],[121.9,11.9],[122.5,11.6],[123.1,11.6],[123.1,11.2],[122.6,10.7],[122,10.4],[122,10.9],[122,11.4]],[[125.5,12.2],[125.8,11],[125,11.3],[125,11],[125.3,10.4],[124.8,10.1],[124.8,10.8],[124.5,10.9],[124.3,11.5],[124.9,11.4],[124.9,11.8],[124.3,12.6],[125.2,12.5],[125.5,12.2]],[[141.9,39.2],[141,38.2],[141,37.1],[140.6,36.3],[140.8,35.8],[140.3,35.1],[139,34.7],[137.2,34.6],[135.8,33.5],[135.1,33.8],[135.1,34.6],[133.3,34.4],[132.2,33.9],[131,33.9],[132,33.1],[131.3,31.5],[130.7,31],[130.2,31.4],[130.4,32.3],[129.8,32.6],[129.4,33.3],[130.4,33.6],[130.9,34.2],[131.9,34.8],[132.6,35.4],[134.6,35.7],[135.7,35.5],[136.7,37.3],[137.4,36.8],[138.9,37.8],[139.4,38.2],[140.1,39.4],[139.9,40.6],[140.3,41.2],[141.4,41.4],[141.9,40],[141.9,39.2]],[[144.6,44],[145.3,44.4],[145.5,43.3],[144.1,43],[143.2,42],[141.6,42.7],[141.1,41.6],[140,41.6],[139.8,42.6],[140.3,43.3],[141.4,43.4],[141.7,44.8],[142,45.6],[143.1,44.5],[143.9,44.2],[144.6,44]],[[132.4,33.5],[132.9,34.1],[133.5,33.9],[133.9,34.4],[134.6,34.1],[134.8,33.8],[134.2,33.2],[133.8,33.5],[133.3,33.3],[133,32.7],[132.4,33],[132.4,33.5]],[[-48.7,-78],[-48.2,-78],[-46.7,-77.8],[-45.2,-78],[-43.9,-78.5],[-43.5,-79.1],[-43.4,-79.5],[-43.3,-80],[-44.9,-80.3],[-46.5,-80.6],[-48.4,-80.8],[-50.5,-81],[-52.9,-81],[-54.2,-80.6],[-54,-80.2],[-51.9,-79.9],[-51,-79.6],[-50.4,-79.2],[-49.9,-78.8],[-49.3,-78.5],[-48.7,-78]],[[-66.3,-80.3],[-64,-80.3],[-61.9,-80.4],[-61.1,-80],[-60.6,-79.6],[-59.6,-80],[-59.9,-80.5],[-60.2,-81],[-62.3,-80.9],[-64.5,-80.9],[-65.7,-80.6],[-65.7,-80.5],[-66.3,-80.3]],[[-73.9,-71.3],[-73.2,-71.2],[-72.1,-71.2],[-71.8,-70.7],[-71.7,-70.3],[-71.7,-69.5],[-71.2,-69],[-70.3,-68.9],[-69.7,-69.3],[-69.5,-69.6],[-69.1,-70.1],[-68.7,-70.5],[-68.5,-71],[-68.3,-71.4],[-68.5,-71.8],[-68.8,-72.2],[-70,-72.3],[-71.1,-72.5],[-72.4,-72.5],[-71.9,-72.1],[-73.1,-72.2],[-74.2,-72.4],[-75,-72.1],[-75,-71.7],[-73.9,-71.3]],[[-102.3,-71.9],[-101.7,-71.7],[-100.4,-71.9],[-99,-71.9],[-97.9,-72.1],[-96.8,-72],[-96.2,-72.5],[-97,-72.4],[-98.2,-72.5],[-99.4,-72.4],[-100.8,-72.5],[-101.8,-72.3],[-102.3,-71.9]],[[-122.6,-73.7],[-122.4,-73.3],[-121.2,-73.5],[-119.9,-73.7],[-118.7,-73.5],[-119.3,-73.8],[-120.2,-74.1],[-121.6,-74],[-122.6,-73.7]],[[-127.3,-73.5],[-126.6,-73.2],[-125.6,-73.5],[-124,-73.9],[-124.6,-73.8],[-125.9,-73.7],[-127.3,-73.5]],[[-163.7,-78.6],[-163.1,-78.2],[-161.2,-78.4],[-160.2,-78.7],[-159.5,-79],[-159.2,-79.5],[-161.1,-79.6],[-162.4,-79.3],[-163,-78.9],[-163.1,-78.9],[-163.7,-78.6]],[[-180,-84.7],[-179.9,-84.7],[-179.1,-84.1],[-177.3,-84.5],[-177.1,-84.4],[-176.1,-84.1],[-175.9,-84.1],[-175.8,-84.1],[-174.4,-84.5],[-173.1,-84.1],[-172.9,-84.1],[-170,-83.9],[-169,-84.1],[-168.5,-84.2],[-167,-84.6],[-164.2,-84.8],[-161.9,-85.1],[-158.1,-85.4],[-155.2,-85.1],[-150.9,-85.3],[-148.5,-85.6],[-145.9,-85.3],[-143.1,-85],[-142.9,-84.6],[-146.8,-84.5],[-150.1,-84.3],[-150.9,-83.9],[-153.6,-83.7],[-153.4,-83.2],[-153,-82.8],[-152.7,-82.5],[-152.9,-82],[-154.5,-81.8],[-155.3,-81.4],[-156.8,-81.1],[-154.4,-81.2],[-152.1,-81],[-150.6,-81.3],[-148.9,-81],[-147.2,-80.7],[-146.4,-80.3],[-146.8,-79.9],[-148.1,-79.7],[-149.5,-79.4],[-151.6,-79.3],[-153.4,-79.2],[-155.3,-79.1],[-156,-78.7],[-157.3,-78.4],[-158.1,-78],[-158.4,-76.9],[-157.9,-77],[-157,-77.3],[-155.3,-77.2],[-153.7,-77.1],[-152.9,-77.5],[-151.3,-77.4],[-150,-77.2],[-148.7,-76.9],[-147.6,-76.6],[-146.1,-76.5],[-146.1,-76.1],[-146.5,-75.7],[-146.2,-75.4],[-144.9,-75.2],[-144.3,-75.5],[-142.8,-75.3],[-141.6,-75.1],[-140.2,-75.1],[-138.9,-75],[-137.5,-74.7],[-136.4,-74.5],[-135.2,-74.3],[-134.4,-74.4],[-133.7,-74.4],[-132.3,-74.3],[-130.9,-74.5],[-129.6,-74.5],[-128.2,-74.3],[-126.9,-74.4],[-125.4,-74.5],[-124,-74.5],[-122.6,-74.5],[-121.1,-74.5],[-119.7,-74.5],[-118.7,-74.2],[-117.5,-74],[-116.2,-74.2],[-115,-74.1],[-113.9,-73.7],[-113.3,-74],[-112.9,-74.4],[-112.3,-74.7],[-111.3,-74.4],[-110.1,-74.8],[-108.7,-74.9],[-107.6,-75.2],[-106.1,-75.1],[-104.9,-74.9],[-103.4,-75],[-102,-75.1],[-100.6,-75.3],[-100.1,-74.9],[-100.8,-74.5],[-101.3,-74.2],[-102.5,-74.1],[-103.1,-73.7],[-103.3,-73.4],[-103.7,-72.6],[-102.9,-72.8],[-101.6,-72.8],[-100.3,-72.8],[-99.1,-72.9],[-98.1,-73.2],[-97.7,-73.6],[-96.3,-73.6],[-95,-73.5],[-93.7,-73.3],[-92.4,-73.2],[-91.4,-73.4],[-90.1,-73.3],[-89.2,-72.6],[-88.4,-73],[-87.3,-73.2],[-86,-73.1],[-85.2,-73.5],[-83.9,-73.5],[-82.7,-73.6],[-81.5,-73.9],[-80.7,-73.5],[-80.3,-73.1],[-79.3,-73.5],[-77.9,-73.4],[-76.9,-73.6],[-76.2,-74],[-74.9,-73.9],[-73.9,-73.7],[-72.8,-73.4],[-71.6,-73.3],[-70.2,-73.1],[-68.9,-73],[-68,-72.8],[-67.4,-72.5],[-67.1,-72],[-67.3,-71.6],[-67.6,-71.2],[-67.9,-70.9],[-68.2,-70.5],[-68.5,-70.1],[-68.5,-69.7],[-68.4,-69.3],[-68,-69],[-67.6,-68.5],[-67.4,-68.2],[-67.6,-67.7],[-67.7,-67.3],[-67.3,-66.9],[-66.7,-66.6],[-66.1,-66.2],[-65.4,-65.9],[-64.6,-65.6],[-64.2,-65.2],[-63.6,-64.9],[-63,-64.6],[-62,-64.6],[-61.4,-64.3],[-60.7,-64.1],[-59.9,-64],[-59.2,-63.7],[-58.6,-63.4],[-57.8,-63.3],[-57.2,-63.5],[-57.6,-63.9],[-58.6,-64.2],[-59,-64.4],[-59.8,-64.2],[-60.6,-64.3],[-61.3,-64.5],[-62,-64.8],[-62.5,-65.1],[-62.6,-65.5],[-62.6,-65.9],[-62.1,-66.2],[-62.8,-66.4],[-63.7,-66.5],[-64.3,-66.8],[-64.9,-67.1],[-65.5,-67.6],[-65.7,-68],[-65.3,-68.4],[-64.8,-68.7],[-64,-68.9],[-63.2,-69.2],[-62.8,-69.6],[-62.6,-70],[-62.3,-70.4],[-61.8,-70.7],[-61.5,-71.1],[-61.4,-72],[-61.1,-72.4],[-61,-72.8],[-60.7,-73.2],[-60.8,-73.7],[-61.4,-74.1],[-62,-74.4],[-63.3,-74.6],[-63.7,-74.9],[-64.4,-75.3],[-65.9,-75.6],[-67.2,-75.8],[-68.4,-76],[-69.8,-76.2],[-70.6,-76.6],[-72.2,-76.7],[-74,-76.6],[-75.6,-76.7],[-77.2,-76.7],[-76.9,-77.1],[-75.4,-77.3],[-74.3,-77.6],[-73.7,-77.9],[-74.8,-78.2],[-76.5,-78.1],[-77.9,-78.4],[-78,-78.8],[-78,-79.2],[-76.8,-79.5],[-76.6,-79.9],[-75.4,-80.3],[-73.2,-80.4],[-71.4,-80.7],[-70,-81],[-68.2,-81.3],[-65.7,-81.5],[-63.3,-81.7],[-61.6,-82],[-59.7,-82.4],[-58.7,-82.8],[-58.2,-83.2],[-57,-82.9],[-55.4,-82.6],[-53.6,-82.3],[-51.5,-82],[-49.8,-81.7],[-47.3,-81.7],[-44.8,-81.8],[-42.8,-82.1],[-42.2,-81.7],[-40.8,-81.4],[-38.2,-81.3],[-36.3,-81.1],[-34.4,-80.9],[-32.3,-80.8],[-30.1,-80.6],[-28.6,-80.3],[-29.3,-80],[-29.7,-79.6],[-29.7,-79.3],[-31.6,-79.3],[-33.7,-79.5],[-35.6,-79.5],[-35.9,-79.1],[-35.8,-78.3],[-35.3,-78.1],[-33.9,-77.9],[-32.2,-77.7],[-31,-77.4],[-29.8,-77.1],[-28.9,-76.7],[-27.5,-76.5],[-26.2,-76.4],[-25.5,-76.3],[-23.9,-76.2],[-22.5,-76.1],[-21.2,-75.9],[-20,-75.7],[-18.9,-75.4],[-17.5,-75.1],[-16.6,-74.8],[-15.7,-74.5],[-15.4,-74.1],[-16.5,-73.9],[-16.1,-73.5],[-15.4,-73.1],[-14.4,-73],[-13.3,-72.7],[-12.3,-72.4],[-11.5,-72],[-11,-71.5],[-10.3,-71.3],[-9.1,-71.3],[-8.6,-71.7],[-7.4,-71.7],[-7.4,-71.3],[-6.9,-70.9],[-5.8,-71],[-5.5,-71.4],[-4.3,-71.5],[-3,-71.3],[-1.8,-71.2],[-.7,-71.2],[-.2,-71.6],[.9,-71.3],[1.9,-71.1],[3,-71],[4.1,-70.9],[5.2,-70.6],[6.3,-70.5],[7.1,-70.2],[7.7,-69.9],[8.5,-70.1],[9.5,-70],[10.3,-70.5],[10.8,-70.8],[12,-70.6],[12.4,-70.2],[13.4,-70],[14.7,-70],[15.1,-70.4],[15.9,-70],[17,-69.9],[18.2,-69.9],[19.3,-69.9],[20.4,-70],[21.5,-70.1],[21.9,-70.4],[22.6,-70.7],[23.7,-70.5],[24.8,-70.5],[26,-70.5],[27.1,-70.5],[28.1,-70.3],[29.2,-70.2],[30,-69.9],[31,-69.8],[32,-69.7],[32.8,-69.4],[33.3,-68.8],[33.9,-68.5],[34.9,-68.7],[35.3,-69],[36.2,-69.2],[37.2,-69.2],[37.9,-69.5],[38.6,-69.8],[39.7,-69.5],[40,-69.1],[40.9,-68.9],[42,-68.6],[42.9,-68.5],[44.1,-68.3],[44.9,-68.1],[45.7,-67.8],[46.5,-67.6],[47.4,-67.7],[48.3,-67.4],[49,-67.1],[49.9,-67.1],[50.8,-66.9],[50.9,-66.5],[51.8,-66.2],[52.6,-66.1],[53.6,-65.9],[54.5,-65.8],[55.4,-65.9],[56.4,-66],[57.2,-66.2],[57.3,-66.7],[58.1,-67],[58.7,-67.3],[59.9,-67.4],[60.6,-67.7],[61.4,-68],[62.4,-68],[63.2,-67.8],[64.1,-67.4],[65,-67.6],[66,-67.7],[66.9,-67.9],[67.9,-67.9],[68.9,-67.9],[69.7,-69],[69.7,-69.2],[69.6,-69.7],[68.6,-69.9],[67.8,-70.3],[67.9,-70.7],[69.1,-70.7],[68.9,-71.1],[68.4,-71.4],[67.9,-71.9],[68.7,-72.2],[69.9,-72.3],[71,-72.1],[71.6,-71.7],[71.9,-71.3],[72.5,-71],[73.1,-70.7],[73.3,-70.4],[73.9,-69.9],[74.5,-69.8],[75.6,-69.7],[76.6,-69.6],[77.6,-69.5],[78.1,-69.1],[78.4,-68.7],[79.1,-68.3],[80.1,-68.1],[80.9,-67.9],[81.5,-67.5],[82.1,-67.4],[82.8,-67.2],[83.8,-67.3],[84.7,-67.2],[85.7,-67.1],[86.8,-67.1],[87.5,-66.9],[88,-66.2],[88.4,-66.5],[88.8,-67],[89.7,-67.1],[90.6,-67.2],[91.6,-67.1],[92.6,-67.2],[93.5,-67.2],[94.2,-67.1],[95,-67.2],[95.8,-67.4],[96.7,-67.2],[97.8,-67.2],[98.7,-67.1],[99.7,-67.2],[100.4,-66.9],[100.9,-66.6],[101.6,-66.3],[102.8,-65.6],[103.5,-65.7],[104.2,-66],[104.9,-66.3],[106.2,-66.9],[107.2,-67],[108.1,-67],[109.2,-66.8],[110.2,-66.7],[111.1,-66.4],[111.7,-66.1],[112.9,-66.1],[113.6,-65.9],[114.4,-66.1],[114.9,-66.4],[115.6,-66.7],[116.7,-66.7],[117.4,-66.9],[118.6,-67.2],[119.8,-67.3],[120.9,-67.2],[121.7,-66.9],[122.3,-66.6],[123.2,-66.5],[124.1,-66.6],[125.2,-66.7],[126.1,-66.6],[127,-66.6],[127.9,-66.7],[128.8,-66.8],[129.7,-66.6],[130.8,-66.4],[131.8,-66.4],[132.9,-66.4],[133.9,-66.3],[134.8,-66.2],[135,-65.7],[135.1,-65.3],[135.7,-65.6],[135.9,-66],[136.2,-66.4],[136.6,-66.8],[137.5,-67],[138.6,-66.9],[139.9,-66.9],[140.8,-66.8],[142.1,-66.8],[143.1,-66.8],[144.4,-66.8],[145.5,-66.9],[146.2,-67.2],[146,-67.6],[146.6,-67.9],[147.7,-68.1],[148.8,-68.4],[150.1,-68.6],[151.5,-68.7],[152.5,-68.9],[153.6,-68.9],[154.3,-68.6],[155.2,-68.8],[155.9,-69.1],[156.8,-69.4],[158,-69.5],[159.2,-69.6],[159.7,-70],[160.8,-70.2],[161.6,-70.6],[162.7,-70.7],[163.8,-70.7],[164.9,-70.8],[166.1,-70.8],[167.3,-70.8],[168.4,-71],[169.5,-71.2],[170.5,-71.4],[171.2,-71.7],[171.1,-72.1],[170.6,-72.4],[170.1,-72.9],[169.8,-73.2],[169.3,-73.7],[168,-73.8],[167.4,-74.2],[166.1,-74.4],[165.6,-74.8],[165,-75.1],[164.2,-75.5],[163.8,-75.9],[163.6,-76.2],[163.5,-76.7],[163.5,-77.1],[164.1,-77.5],[164.3,-77.8],[164.7,-78.2],[166.6,-78.3],[167,-78.8],[165.2,-78.9],[163.7,-79.1],[161.8,-79.2],[160.9,-79.7],[160.7,-80.2],[160.3,-80.6],[159.8,-80.9],[161.1,-81.3],[161.6,-81.7],[162.5,-82.1],[163.7,-82.4],[165.1,-82.7],[166.6,-83],[168.9,-83.3],[169.4,-83.8],[172.3,-84],[172.5,-84.1],[173.2,-84.4],[176,-84.2],[178.3,-84.5],[180,-84.7],[-180,-84.7]],[[32.7,35.1],[32.8,35.1],[32.9,35.4],[33.7,35.4],[34.6,35.7],[33.9,35.2],[34,35.1],[34,35],[33,34.6],[32.5,34.7],[32.3,35.1],[32.7,35.1]],[[-61.7,10.8],[-61.1,10.9],[-60.9,10.9],[-60.9,10.1],[-61.8,10],[-62,10.1],[-61.7,10.4],[-61.7,10.8]]],Ag=[[70.95,42.25],[70.86,42.21],[70.76,42.19],[70.71,42.17],[70.66,42.11],[70.61,42.06],[70.58,42.04],[70.54,42.04],[70.49,42.08],[70.41,42.08],[70.33,42.03],[70.22,41.95],[70.09,41.82],[69.96,41.75],[69.79,41.7],[69.66,41.67],[69.57,41.63],[69.4,41.54],[69.37,41.49],[69.25,41.46],[69.15,41.43],[69.06,41.37],[69.04,41.26],[68.99,41.2],[68.85,41.12],[68.74,41.04],[68.66,40.96],[68.58,40.88],[68.56,40.83],[68.56,40.77],[68.59,40.71],[68.6,40.66],[68.57,40.62],[68.5,40.61],[68.41,40.62],[68.29,40.66],[68.16,40.72],[68.11,40.75],[68.05,40.81],[68.06,40.86],[68.09,40.96],[68.11,41.03],[68.06,41.06],[68.02,41.1],[67.99,41.13],[67.93,41.2],[67.87,41.18],[67.8,41.16],[67.74,41.19],[67.53,41.18],[67.37,41.17],[67.23,41.16],[67.04,41.15],[66.81,41.14],[66.75,41.16],[66.71,41.18],[66.67,41.27],[66.65,41.35],[66.6,41.49],[66.57,41.61],[66.54,41.74],[66.52,41.89],[66.5,41.99],[66.33,42],[66.19,42],[66.01,42],[66.01,42.09],[66.01,42.19],[66.02,42.31],[66.05,42.47],[66.06,42.61],[66.08,42.77],[66.09,42.87],[66.1,42.99],[66,42.95],[65.9,42.91],[65.8,42.88],[65.73,42.97],[65.67,43.06],[65.57,43.2],[65.5,43.31],[65.37,43.37],[65.27,43.42],[65.17,43.49],[65.08,43.57],[65,43.65],[64.91,43.71],[64.81,43.69],[64.71,43.65],[64.6,43.61],[64.5,43.57],[64.44,43.55],[64.32,43.56],[64.21,43.57],[64.01,43.58],[63.85,43.59],[63.68,43.6],[63.45,43.61],[63.21,43.63],[63.05,43.61],[62.85,43.58],[62.64,43.56],[62.46,43.54],[62.24,43.51],[62.07,43.49],[61.99,43.49],[61.89,43.58],[61.72,43.71],[61.62,43.8],[61.53,43.88],[61.39,43.99],[61.27,44.08],[61.16,44.17],[61.1,44.25],[61.07,44.35],[61.01,44.39],[60.88,44.45],[60.74,44.52],[60.6,44.59],[60.46,44.65],[60.33,44.72],[60.19,44.78],[60.05,44.85],[59.91,44.92],[59.77,44.98],[59.64,45.05],[59.5,45.11],[59.36,45.18],[59.22,45.24],[59.08,45.31],[58.95,45.38],[58.81,45.44],[58.67,45.51],[58.56,45.56],[58.45,45.54],[58.29,45.51],[58.12,45.47],[57.96,45.44],[57.67,45.38],[57.48,45.34],[57.33,45.3],[57.17,45.27],[56.97,45.22],[56.79,45.18],[56.59,45.13],[56.41,45.09],[56.26,45.06],[56.1,45.02],[55.98,44.99],[55.98,44.77],[55.98,44.54],[55.98,44.31],[55.98,44.08],[55.98,43.85],[55.98,43.62],[55.98,43.39],[55.98,43.16],[55.98,42.93],[55.98,42.7],[55.98,42.47],[55.98,42.24],[55.98,42.01],[55.98,41.78],[55.98,41.55],[55.98,41.32],[55.94,41.32],[55.84,41.31],[55.68,41.28],[55.55,41.26],[55.49,41.27],[55.44,41.3],[55.39,41.35],[55.32,41.41],[55.25,41.46],[55.16,41.56],[55.1,41.64],[54.95,41.81],[54.93,41.86],[54.9,41.92],[54.86,41.97],[54.68,42.08],[54.47,42.18],[54.27,42.28],[54.21,42.3],[54.12,42.33],[54.01,42.34],[53.93,42.33],[53.69,42.3],[53.5,42.26],[53.25,42.21],[53.06,42.15],[53.01,42.13],[52.87,42.06],[52.7,41.94],[52.49,41.78],[52.47,41.89],[52.46,42.05],[52.46,42.1],[52.52,42.24],[52.57,42.33],[52.62,42.43],[52.64,42.56],[52.6,42.76],[52.55,42.81],[52.49,42.82],[52.43,42.82],[52.32,42.82],[52.27,42.8],[52.18,42.87],[52.08,42.88],[52.02,42.86],[51.96,42.85],[51.9,42.87],[51.85,42.91],[51.81,42.95],[51.78,43],[51.7,43.1],[51.62,43.16],[51.51,43.17],[51.35,43.17],[51.3,43.17],[51.29,43.23],[51.31,43.36],[51.31,43.42],[51.3,43.48],[51.27,43.53],[51.24,43.58],[51.14,43.65],[51.06,43.75],[50.94,43.96],[50.83,44.19],[50.78,44.23],[50.69,44.27],[50.47,44.29],[50.33,44.33],[50.28,44.36],[50.25,44.41],[50.25,44.46],[50.27,44.53],[50.3,44.58],[50.41,44.62],[50.65,44.63],[50.86,44.63],[51.05,44.53],[51.11,44.51],[51.18,44.5],[51.31,44.53],[51.38,44.54],[51.54,44.53],[51.49,44.58],[51.43,44.6],[51.37,44.6],[51.31,44.62],[51.22,44.71],[51.06,44.81],[51.02,44.85],[51.01,44.92],[51.04,44.98],[51.15,45.04],[51.25,45.12],[51.3,45.23],[51.33,45.28],[51.42,45.36],[51.54,45.34],[51.73,45.4],[52.05,45.39],[52.43,45.4],[52.53,45.4],[52.77,45.34],[52.91,45.32],[53.08,45.31],[53.2,45.33],[53.08,45.41],[52.84,45.5],[52.77,45.57],[52.89,45.78],[53.04,45.97],[53.13,46.19],[53.11,46.41],[53.06,46.48],[53.08,46.55],[53.13,46.61],[53.17,46.67],[53.14,46.74],[53.07,46.86],[53.03,46.89],[52.92,46.95],[52.68,46.96],[52.48,46.99],[52.42,46.96],[52.39,46.92],[52.34,46.9],[52.19,46.84],[52.14,46.83],[52.09,46.84],[52.01,46.9],[51.95,46.9],[51.75,46.93],[51.65,47.02],[51.62,47.03],[51.29,47.1],[51.18,47.11],[50.92,47.04],[50.73,46.95],[50.68,46.94],[50.58,46.88],[50.53,46.87],[50.47,46.88],[50.42,46.88],[50.31,46.79],[50.1,46.7],[50,46.63],[49.89,46.59],[49.76,46.57],[49.63,46.57],[49.59,46.54],[49.44,46.54],[49.35,46.52],[49.34,46.49],[49.36,46.41],[49.29,46.44],[49.21,46.38],[49.23,46.34],[49.19,46.35],[48.96,46.44],[48.78,46.51],[48.61,46.57],[48.58,46.58],[48.54,46.61],[48.51,46.65],[48.5,46.7],[48.52,46.73],[48.56,46.76],[48.61,46.77],[48.65,46.76],[48.69,46.74],[48.78,46.71],[48.88,46.71],[48.95,46.73],[48.96,46.77],[48.83,46.95],[48.71,47.1],[48.6,47.26],[48.55,47.32],[48.41,47.46],[48.27,47.59],[48.17,47.71],[48.11,47.75],[47.94,47.76],[47.6,47.79],[47.48,47.8],[47.39,47.77],[47.29,47.74],[47.2,47.79],[47.13,47.88],[47.09,47.95],[47.11,48.02],[47.12,48.13],[47.07,48.23],[47,48.28],[46.85,48.32],[46.66,48.41],[46.61,48.57],[46.7,48.8],[46.85,48.97],[46.96,49.04],[47.01,49.1],[47.03,49.15],[47.02,49.2],[46.95,49.25],[46.85,49.3],[46.8,49.37],[46.82,49.5],[46.89,49.7],[46.99,49.85],[47.13,49.94],[47.25,50],[47.3,50.06],[47.3,50.14],[47.3,50.22],[47.33,50.27],[47.37,50.32],[47.43,50.36],[47.5,50.4],[47.6,50.41],[47.71,50.38],[47.85,50.28],[48.06,50.09],[48.18,49.97],[48.22,49.93],[48.34,49.86],[48.43,49.83],[48.6,49.87],[48.76,49.93],[48.81,49.96],[48.84,50.01],[48.82,50.1],[48.79,50.16],[48.75,50.23],[48.7,50.35],[48.67,50.55],[48.62,50.61],[48.66,50.62],[48.74,50.61],[48.81,50.6],[48.92,50.65],[49.06,50.73],[49.32,50.85],[49.38,50.93],[49.42,51.03],[49.5,51.08],[49.67,51.1],[49.82,51.13],[49.93,51.2],[50.1,51.25],[50.25,51.29],[50.31,51.32],[50.36,51.37],[50.52,51.51],[50.64,51.59],[50.76,51.67],[50.79,51.73],[50.88,51.72],[51.02,51.68],[51.16,51.65],[51.27,51.59],[51.29,51.54],[51.3,51.5],[51.35,51.47],[51.4,51.47],[51.48,51.48],[51.61,51.48],[51.77,51.55],[52.01,51.67],[52.22,51.71],[52.33,51.68],[52.42,51.59],[52.5,51.51],[52.57,51.48],[52.62,51.48],[52.63,51.48],[52.73,51.5],[52.74,51.5],[52.82,51.49],[52.9,51.47],[53.04,51.46],[53.23,51.49],[53.25,51.49],[53.34,51.48],[53.45,51.45],[53.53,51.4],[53.69,51.25],[53.78,51.21],[53.96,51.16],[54.04,51.12],[54.14,51.04],[54.19,51],[54.3,50.91],[54.42,50.78],[54.45,50.67],[54.47,50.58],[54.52,50.54],[54.56,50.54],[54.6,50.55],[54.64,50.59],[54.65,50.66],[54.64,50.78],[54.61,50.88],[54.56,50.91],[54.55,50.95],[54.57,50.99],[54.64,51.01],[54.73,51],[54.87,50.94],[55.01,50.87],[55.19,50.74],[55.36,50.67],[55.54,50.6],[55.69,50.58],[55.8,50.6],[55.93,50.65],[56.05,50.71],[56.1,50.78],[56.14,50.84],[56.32,50.94],[56.49,51.02],[56.57,51],[56.62,50.98],[56.79,51.03],[56.85,51.05],[57.01,51.07],[57.18,51.04],[57.31,50.95],[57.44,50.89],[57.56,50.9],[57.65,50.92],[57.72,50.98],[57.76,51.05],[57.83,51.09],[57.84,51.09],[58.05,51.07],[58.17,51.07],[58.19,51.08],[58.36,51.06],[58.55,50.97],[58.66,50.87],[58.82,50.74],[58.88,50.69],[58.98,50.68],[59.06,50.67],[59.17,50.65],[59.45,50.62],[59.5,50.61],[59.52,50.58],[59.5,50.51],[59.52,50.49],[59.75,50.54],[59.81,50.58],[59.89,50.69],[59.96,50.8],[60,50.84],[60.06,50.85],[60.11,50.83],[60.19,50.77],[60.29,50.7],[60.42,50.68],[60.51,50.67],[60.64,50.66],[60.94,50.7],[61.23,50.78],[61.39,50.86],[61.47,50.99],[61.51,51.14],[61.58,51.23],[61.56,51.32],[61.41,51.41],[61.36,51.44],[61.02,51.49],[60.99,51.53],[60.97,51.54],[60.63,51.62],[60.46,51.65],[60.42,51.7],[60.39,51.77],[60.28,51.83],[60.07,51.89],[60.03,51.93],[60.06,51.98],[60.23,52.03],[60.42,52.13],[60.5,52.15],[60.67,52.15],[60.83,52.23],[60.94,52.28],[60.99,52.34],[60.98,52.39],[60.82,52.57],[60.77,52.68],[60.8,52.74],[60.89,52.82],[60.94,52.86],[61.01,52.93],[61.05,52.97],[61.21,52.99],[61.4,53],[61.53,52.98],[61.72,52.97],[61.89,52.96],[61.97,52.94],[62.04,52.97],[62.08,53.01],[62.08,53.06],[62.02,53.11],[61.77,53.17],[61.66,53.23],[61.58,53.22],[61.44,53.24],[61.31,53.28],[61.2,53.29],[61.16,53.34],[61.18,53.41],[61.23,53.45],[61.31,53.47],[61.4,53.46],[61.5,53.49],[61.53,53.5],[61.53,53.52],[61.52,53.55],[61.47,53.58],[61.41,53.59],[61.34,53.57],[61.25,53.55],[61.1,53.58],[60.98,53.62],[60.99,53.66],[61.07,53.71],[61.11,53.75],[61.11,53.81],[61.11,53.88],[61.14,53.96],[61.23,54.02],[61.33,54.05],[61.6,54],[61.93,53.95],[61.99,53.95],[62,53.98],[62.04,54],[62.5,54.01],[62.59,54.04],[62.63,54.07],[63.07,54.1],[63.12,54.14],[63.19,54.17],[63.29,54.17],[63.41,54.18],[63.58,54.22],[63.7,54.24],[63.72,54.25],[63.85,54.24],[64,54.27],[64.04,54.28],[64.06,54.3],[64.2,54.35],[64.46,54.38],[64.53,54.36],[64.65,54.35],[64.81,54.37],[64.93,54.4],[65,54.37],[65.09,54.34],[65.16,54.36],[65.19,54.44],[65.24,54.52],[65.32,54.55],[65.38,54.56],[65.44,54.59],[65.48,54.62],[65.71,54.62],[65.91,54.69],[65.95,54.66],[66.22,54.67],[66.56,54.72],[66.75,54.74],[67.1,54.79],[67.26,54.83],[67.48,54.85],[67.69,54.87],[67.83,54.94],[67.94,54.95],[68.07,54.96],[68.15,54.98],[68.21,55],[68.24,55.05],[68.23,55.12],[68.2,55.16],[68.3,55.19],[68.44,55.2],[68.52,55.21],[68.71,55.31],[68.84,55.36],[68.98,55.39],[69.25,55.37],[69.49,55.36],[69.74,55.31],[69.87,55.25],[69.98,55.2],[70.09,55.18],[70.18,55.16],[70.29,55.18],[70.37,55.21],[70.42,55.25],[70.49,55.28],[70.74,55.3],[70.79,55.26],[70.91,55.13],[70.99,54.95],[71.13,54.71],[71.19,54.6],[71.16,54.54],[71.16,54.46],[71.15,54.36],[71.05,54.26],[71.09,54.21],[71.34,54.16],[71.68,54.18],[71.89,54.22],[72.01,54.21],[72.07,54.23],[72.11,54.31],[72.19,54.33],[72.27,54.27],[72.33,54.18],[72.39,54.12],[72.38,54.05],[72.41,53.96],[72.45,53.94],[72.53,53.98],[72.59,54],[72.6,54.02],[72.57,54.06],[72.56,54.09],[72.58,54.12],[72.62,54.13],[72.74,54.12],[72.91,54.11],[73.12,53.98],[73.23,53.96],[73.28,53.96],[73.38,53.96],[73.51,54],[73.59,54.04],[73.62,54.07],[73.67,54.06],[73.71,54.04],[73.72,54],[73.68,53.93],[73.55,53.87],[73.4,53.81],[73.31,53.71],[73.28,53.6],[73.33,53.54],[73.36,53.51],[73.37,53.45],[73.41,53.45],[73.47,53.47],[73.64,53.58],[73.73,53.6],[73.86,53.62],[74.07,53.61],[74.21,53.58],[74.28,53.53],[74.35,53.49],[74.4,53.5],[74.43,53.55],[74.43,53.6],[74.45,53.65],[74.68,53.75],[74.84,53.83],[74.89,53.83],[74.99,53.82],[75.05,53.83],[75.22,53.89],[75.38,53.97],[75.39,54.02],[75.4,54.07],[75.44,54.09],[75.66,54.11],[75.69,54.12],[75.88,54.17],[76.14,54.26],[76.26,54.31],[76.5,54.34],[76.54,54.35],[76.61,54.39],[76.76,54.44],[76.84,54.44],[76.79,54.32],[76.7,54.18],[76.65,54.14],[76.42,54.15],[76.42,54.11],[76.46,54.05],[76.48,54.02],[76.51,53.99],[76.57,53.94],[76.82,53.82],[77.13,53.67],[77.47,53.5],[77.7,53.38],[77.8,53.32],[77.86,53.27],[78.03,53.09],[78.2,52.93],[78.48,52.64],[78.72,52.36],[78.99,52.05],[79.15,51.87],[79.47,51.49],[79.56,51.38],[79.72,51.16],[79.86,50.96],[79.99,50.78],[80.07,50.76],[80.07,50.81],[80.08,50.84],[80.13,50.86],[80.22,50.91],[80.27,50.92],[80.34,50.92],[80.42,50.95],[80.45,51],[80.43,51.09],[80.42,51.14],[80.45,51.18],[80.49,51.2],[80.55,51.22],[80.61,51.22],[80.65,51.28],[80.74,51.29],[80.81,51.28],[80.88,51.28],[80.93,51.24],[80.97,51.19],[81.03,51.18],[81.13,51.19],[81.14,51.15],[81.11,51.07],[81.08,51.01],[81.07,50.97],[81.13,50.95],[81.32,50.97],[81.39,50.96],[81.41,50.91],[81.44,50.87],[81.45,50.82],[81.43,50.77],[81.47,50.74],[81.63,50.74],[81.75,50.76],[81.94,50.77],[82.1,50.71],[82.21,50.72],[82.33,50.74],[82.49,50.73],[82.61,50.77],[82.69,50.83],[82.72,50.87],[82.76,50.89],[82.92,50.89],[83.02,50.9],[83.09,50.96],[83.16,50.99],[83.27,50.99],[83.36,50.99],[83.58,50.93],[83.72,50.89],[83.86,50.82],[83.94,50.78],[84,50.68],[84.1,50.61],[84.17,50.52],[84.2,50.44],[84.26,50.29],[84.32,50.24],[84.4,50.24],[84.5,50.22],[84.61,50.2],[84.84,50.09],[84.92,50.09],[84.99,50.06],[85,50.01],[84.97,49.95],[85,49.89],[85.08,49.82],[85.14,49.75],[85.21,49.66],[85.23,49.62],[85.29,49.6],[85.37,49.62],[85.5,49.61],[85.88,49.56],[85.93,49.55],[85.97,49.5],[86.03,49.5],[86.09,49.51],[86.18,49.5],[86.24,49.55],[86.29,49.59],[86.42,49.64],[86.52,49.71],[86.61,49.77],[86.68,49.78],[86.73,49.75],[86.73,49.7],[86.67,49.66],[86.62,49.61],[86.63,49.56],[86.72,49.56],[86.81,49.49],[86.95,49.32],[87,49.29],[87.07,49.25],[87.15,49.24],[87.23,49.22],[87.3,49.15],[87.32,49.09],[87.23,49.11],[87.05,49.11],[86.94,49.1],[86.89,49.09],[86.81,49.05],[86.75,49.01],[86.73,48.94],[86.76,48.86],[86.72,48.7],[86.67,48.63],[86.55,48.53],[86.48,48.5],[86.37,48.49],[86.27,48.45],[86.06,48.42],[85.83,48.41],[85.75,48.38],[85.69,48.31],[85.65,48.25],[85.63,48.2],[85.56,48.05],[85.52,47.92],[85.56,47.75],[85.59,47.56],[85.59,47.49],[85.64,47.4],[85.67,47.34],[85.66,47.25],[85.58,47.19],[85.53,47.1],[85.48,47.06],[85.36,47.05],[85.23,47.04],[85.11,46.96],[85.01,46.91],[84.86,46.84],[84.79,46.83],[84.75,46.86],[84.72,46.94],[84.67,46.97],[84.59,46.98],[84.53,46.98],[84.34,47],[84.21,46.99],[84.12,46.98],[84.02,46.97],[83.83,47],[83.71,47.02],[83.63,47.04],[83.44,47.11],[83.19,47.19],[83.09,47.21],[83.03,47.19],[83.02,47.14],[83,47.03],[82.98,46.97],[82.8,46.62],[82.69,46.39],[82.55,46.16],[82.51,46.01],[82.43,45.81],[82.35,45.67],[82.32,45.6],[82.31,45.56],[82.33,45.52],[82.45,45.47],[82.58,45.44],[82.61,45.42],[82.63,45.37],[82.62,45.29],[82.6,45.22],[82.56,45.16],[82.52,45.13],[82.48,45.12],[82.4,45.16],[82.32,45.21],[82.27,45.22],[82.12,45.2],[81.99,45.16],[81.95,45.16],[81.87,45.18],[81.79,45.23],[81.76,45.31],[81.69,45.35],[81.6,45.31],[81.33,45.25],[81.04,45.17],[80.86,45.13],[80.78,45.13],[80.64,45.13],[80.51,45.11],[80.42,45.08],[80.23,45.03],[80.06,45.01],[79.95,44.94],[79.87,44.88],[79.88,44.86],[79.93,44.83],[80,44.8],[80.13,44.8],[80.25,44.81],[80.36,44.77],[80.46,44.75],[80.48,44.71],[80.46,44.68],[80.4,44.68],[80.38,44.66],[80.39,44.63],[80.35,44.55],[80.34,44.44],[80.35,44.33],[80.37,44.22],[80.36,44.17],[80.35,44.1],[80.39,44.05],[80.43,43.95],[80.5,43.89],[80.59,43.69],[80.65,43.56],[80.7,43.43],[80.66,43.35],[80.67,43.31],[80.73,43.27],[80.76,43.2],[80.79,43.16],[80.78,43.12],[80.75,43.1],[80.62,43.13],[80.51,43.09],[80.39,43.04],[80.38,43.02],[80.37,43],[80.38,42.97],[80.45,42.94],[80.55,42.91],[80.54,42.87],[80.42,42.86],[80.25,42.8],[80.2,42.73],[80.16,42.67],[80.16,42.62],[80.18,42.52],[80.21,42.4],[80.25,42.27],[80.26,42.24],[80.23,42.21],[80.21,42.19],[80.07,42.3],[79.92,42.41],[79.8,42.44],[79.6,42.46],[79.49,42.46],[79.43,42.48],[79.37,42.55],[79.3,42.61],[79.2,42.67],[79.17,42.76],[79.13,42.78],[79.06,42.76],[78.95,42.77],[78.89,42.78],[78.79,42.79],[78.64,42.83],[78.53,42.86],[78.37,42.87],[78.29,42.86],[78.02,42.86],[77.8,42.9],[77.62,42.9],[77.51,42.9],[77.46,42.9],[77.37,42.9],[77.24,42.91],[77.06,42.97],[76.99,42.97],[76.95,42.97],[76.65,42.93],[76.51,42.92],[76.22,42.92],[75.93,42.93],[75.84,42.94],[75.79,42.93],[75.68,42.83],[75.63,42.81],[75.36,42.84],[75.05,42.9],[74.82,42.98],[74.62,43.06],[74.36,43.18],[74.21,43.24],[74.19,43.2],[74.14,43.19],[74.09,43.19],[73.95,43.2],[73.89,43.13],[73.72,43.09],[73.61,43.05],[73.56,43],[73.45,42.7],[73.42,42.59],[73.49,42.41],[73.41,42.42],[73.32,42.47],[73.28,42.5],[73.19,42.53],[72.86,42.56],[72.79,42.6],[72.75,42.64],[72.66,42.66],[72.54,42.68],[72.28,42.76],[72.16,42.76],[71.82,42.82],[71.76,42.82],[71.74,42.82],[71.6,42.78],[71.51,42.77],[71.42,42.78],[71.26,42.73],[71.17,42.67],[71.1,42.59],[71.02,42.54],[71,42.46],[70.95,42.42],[70.89,42.34],[70.89,42.29],[70.95,42.25]],jg=Math.PI/180,Mg=(e,t,n)=>{let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r},Ng=2048,Pg=1024;function Fg(){let e=Object.assign(document.createElement(`canvas`),{width:Ng,height:Pg}).getContext(`2d`,{willReadFrequently:!0}),t=(t,n)=>{e.fillStyle=n,e.beginPath();for(let n of t)for(let t of[-360,0,360]){let r=0;n.forEach(([i,a],o)=>{o&&i+r-n[o-1][0]-r>180?r-=360:o&&i-n[o-1][0]<-180&&(r+=360);let s=(i+r+t+180)/360*Ng,c=(90-a)/180*Pg;o?e.lineTo(s,c):e.moveTo(s,c)}),e.closePath()}e.fill(`evenodd`)};t(kg,`#00ff00`),t([Ag],`#ff0000`);let n=e.getImageData(0,0,Ng,Pg).data;return(e,t)=>{let r=Math.min(2047,Math.max(0,Math.floor((e+180)/360*Ng))),i=(Math.min(1023,Math.max(0,Math.floor((90-t)/180*Pg)))*Ng+r)*4;return n[i]>127?2:+(n[i+1]>127)}}function Ig(e,t){let n=3.45,r=9*jg,i=(e,t,i=n)=>G(Math.cos(t*jg)*Math.sin((e-67)*jg),Math.sin(t*jg),Math.cos(t*jg)*Math.cos((e-67)*jg)).multiplyScalar(i).applyAxisAngle(G(1,0,0),r),a=new Va(1,56),o=Fg(),s=a.attributes.position,c=[],l=[],u=[],d=G(0,0,0),f=G(0,0,0),p=G(0,0,0),m=G(0,0,0);for(let e=0;e<s.count;e+=3){d.fromBufferAttribute(s,e),f.fromBufferAttribute(s,e+1),p.fromBufferAttribute(s,e+2),m.copy(d).add(f).add(p).normalize();let t=Math.asin(m.y)/jg,i=o((Math.atan2(m.x,m.z)/jg+67+540)%360-180,t),a=i===2,h=i>0,g=q(m.x*9+3,m.y*9+m.z*7),_,v=1;if(a)_=H(V(`#e5531f`),V(`#f39a2e`),g*1.4-.2),v=1.034;else if(h){let e=W(.35,.65,q(m.x*3.1,m.z*3.1+m.y))*W(55,20,Math.abs(t-25));_=H(H(V(`#4f8a3c`),V(`#9bb558`),g*1.7-.4),V(`#d9bd78`),e*1.2),Math.abs(t)>66&&(_=H(_,V(`#eef4f8`),W(64,72,Math.abs(t)))),v=1.017+g*.012}else _=H(V(`#155a86`),V(`#2f93bd`),q(m.x*4,m.y*4-m.z*3)*1.5-.25),Math.abs(t)>76&&(_=V(`#dcebf3`));let y=[d,f,p].map(e=>e.clone().normalize().multiplyScalar(n*v).applyAxisAngle(G(1,0,0),r)),b=y[1].clone().sub(y[0]).cross(y[2].clone().sub(y[0])).normalize();for(let e of y){let t=e.clone().normalize(),n=h?b:t;c.push(e.x,e.y,e.z),l.push(n.x,n.y,n.z),u.push(_.r,_.g,_.b)}}e.raw(c,l,u,{id:1});let h=Ag.filter((e,t)=>t%5==0).map(([e,t])=>i(e,t,n*1.043));return e.add(Ku([...h,h[0]],.028,640,5),`#fff3d6`,{id:40,mat:`lit`}),t.mover(e=>{e.add(new qa(n*1.38,.028,6,120).rotateX(Math.PI/2),`#c99a3a`,{id:41,mat:`metal`})},e=>e.rotation.set(.2,0,.26),{ao:!1}),t.mover(e=>{e.add(J(.2,.2,.3,0,0,0,.04),`#d9dfe4`,{id:42,mat:`metal`});for(let t of[-1,1])e.add(J(.5,.03,.24,t*.37,0,0),`#274a86`,{id:43,mat:`glass`})},(e,t)=>{let r=t*.5;e.position.set(Math.cos(r)*n*1.38,0,Math.sin(r)*n*1.38).applyEuler(new mn(.2,0,.26)),e.rotation.set(.4,-r,.3)},{ao:!1}),t.mover(e=>{e.add(new qa(.62,.045,8,40),`#ffffff`,{id:44,mat:`emit`})},(e,t)=>{let r=i(67.5,48.2,n*1.09);e.position.copy(r),e.quaternion.setFromUnitVectors(G(0,0,1),r.clone().normalize());let a=t*.7%1;e.scale.setScalar(.7+a*1.15),e.visible=a<.85},{ao:!1}),{foot:[3.9,3.9,0],float:.2,low:-4.2,high:4.4}}var Lg=.33,Rg=67,zg=48,Bg=(e,t)=>[(e-Rg)*.669*Lg,-(t-zg)*Lg],Vg=(e,t)=>[e/(.669*Lg)+Rg,-t/Lg+zg],Hg=Bg(71.43,51.15),Ug=2.35,Wg=[[84.6,49.6,1,1.6],[86,49.2,.8,1],[80.4,45.2,.75,1.2],[77.3,43.1,.95,1.1],[75.2,42.9,.8,1.1],[70.8,42.2,.7,.9],[68.8,43.4,.4,1.2],[79.6,42.7,.9,.9],[75.6,49.2,.22,1.3],[58.6,48.9,.2,1]],Gg=[[[85.4,48],[83.2,49.2],[81,50.2],[78.2,51.6],[76.6,52.8],[74.2,54.2]],[[69.2,41.4],[67.6,43.2],[66.4,44.4],[63.6,45.2],[61.3,46.1]],[[51.8,46.9],[51.5,49],[52,50.9],[54.8,51],[56.8,50.6]],[[80.3,43.9],[78.4,43.8],[77,44.4],[75.6,45.3],[74.5,46.2]],[[73.6,50.5],[71.6,51.1],[69.4,51.9],[67.6,52.9],[68.4,54.7]]],Kg=[[73.5,46.55],[74.3,46.15],[75.5,46.55],[76.8,46.4],[78,46.5],[79.1,46.75]];function qg(e,t){let n=(e,t)=>Wg.reduce((n,[r,i,a,o])=>n+a*Math.exp(-(((e-r)*.7)**2+(t-i)**2)/o),0),r=(e,t)=>{let[r,i]=Vg(e,t);return n(r,i)*(.65+K(e*5,t*5)*.65)+(q(e*1.7,t*1.7)-.5)*.09},i=(e,t)=>$u(e,t,Kg)<.34+(K(e*3,t*3)-.5)*.18||Math.hypot((e-60.4)*.8,t-46.15)<.72+(K(e*2,t*2)-.5)*.4||Math.hypot((e-84)*.8,t-48.05)<.34,a=(e,t)=>{let[a,o]=Vg(e,t),s=o+(q(a*.35,o*.35)-.5)*3.4,c=V(`#dcc08a`);c=H(c,V(`#cdb468`),W(44.6,46.8,s)),c=H(c,V(`#c4bf62`),W(47.4,49.4,s)),c=H(c,V(`#8fae55`),W(50.4,52.2,s)),c=H(c,V(`#689447`),W(52.8,54.2,s)),c=H(c,V(`#dfc795`),W(.55,.72,q(a*.5+9,o*.5))*W(49,45,o));let l=n(a,o);c=H(c,V(`#5f7e3e`),W(.12,.3,l)),c=H(c,V(`#8d725c`),W(.34,.56,l)),c=H(c,V(`#f2f5f8`),W(.72,.9,r(e,t)));let u=Math.hypot((a-71.43)*.67,o-51.15);return u<Ug&&(c=H(c,V(`#f0873a`),.5)),Math.abs(u-Ug)<.13&&(c=V(`#fff3d6`)),i(a,o)&&(c=H(V(`#1f7fb0`),V(`#49b0d2`),K(e*6,t*6))),Math.min(...Gg.map(e=>$u(a,o,e)))<.17&&(c=V(`#3597c4`)),c.multiplyScalar(.95+K(e*9,t*9)*.1)},o=Ag.map(([e,t])=>Bg(e,t)),s=(e,t)=>Mg(e,t,o),c=.062,l=[],u=[],d=[],f=Math.min(...o.map(e=>e[0])),p=Math.max(...o.map(e=>e[0])),m=Math.min(...o.map(e=>e[1])),h=Math.max(...o.map(e=>e[1]));for(let e=f;e<p;e+=c)for(let t=m;t<h;t+=c)for(let n of[[[e,t],[e,t+c],[e+c,t]],[[e+c,t],[e,t+c],[e+c,t+c]]]){if(!s((n[0][0]+n[1][0]+n[2][0])/3,(n[0][1]+n[1][1]+n[2][1])/3))continue;let e=n.map(([e,t])=>G(e,r(e,t),t)),t=e[1].clone().sub(e[0]).cross(e[2].clone().sub(e[0])).normalize();t.y<0&&t.negate();for(let n of e){let e=a(n.x,n.z);l.push(n.x,n.y,n.z),u.push(t.x,t.y,t.z),d.push(e.r,e.g,e.b)}}e.raw(l,u,d,{id:1});let g={pos:[],nor:[],clr:[]};for(let e=0;e<o.length;e++){let[t,n]=o[e],[i,a]=o[(e+1)%o.length],c=G(a-n,0,t-i).normalize();s((t+i)/2+c.x*.03,(n+a)/2+c.z*.03)&&c.negate();let l=[r(t,n),r(i,a)];for(let[r,o]of[[.2,`#8a5f36`],[.5,`#c79a5e`],[.74,`#8d4f35`]]){let s=[-r,-r],u=[[t,l[0],n],[i,l[1],a],[i,s[1],a],[t,l[0],n],[i,s[1],a],[t,s[0],n]],d=V(o).multiplyScalar(.9+K(e*.7,r*9)*.22);for(let e of u)g.pos.push(...e),g.nor.push(c.x,c.y,c.z),g.clr.push(d.r,d.g,d.b);l=s}}e.raw(g.pos,g.nor,g.clr,{id:21,mat:`rock`});let _=o.filter((e,t)=>t%2==0).map(([e,t])=>G(e,r(e,t)+.02,t));e.add(Ku([..._,_[0]],.045,900,5),`#7a4a2c`,{id:40});let v=B(641);for(let t=0,a=0;t<4e3&&a<150;t++){let t=U(f,p,v()),o=U(m,h,v()),[c,l]=Vg(t,o);(l>52.4&&c>63||n(c,l)>.14&&n(c,l)<.5)&&s(t,o)&&!i(c,l)&&(Yu(e,t,r(t,o)-.02,o,.14+v()*.13,v,{tone:v()}),a++)}let[y,b]=Hg,x=r(y,b);e.add(Y(.025,.06,.55,y,x+.27,b,8),`#eef0f0`,{id:41}),e.add($(.11,y,x+.62,b),`#e9b53a`,{id:42,mat:`crystal`});for(let[t,n,r]of[[-.2,.08,.2],[.2,.1,.27],[.05,.22,.15],[-.1,-.17,.17]])e.add(J(.11,r,.11,y+t,x+r/2,b+n),`#e7ecef`,{id:43});return t.mover(e=>e.add(new qa(.4,.035,8,36).rotateX(Math.PI/2),`#ffffff`,{id:44,mat:`emit`}),(e,t)=>{let n=t*.7%1;e.position.set(y,x+.14,b),e.scale.setScalar(.75+n*1.6),e.visible=n<.85},{ao:!1}),{foot:[4.9,2.8,0],float:.2,low:-1.1,high:2}}function Jg(e,t,n,r,i,a){nd(e,n,r,i,{rings:70,spokes:220,flat:!0}),id(e,170,24,(e,t)=>{let i=e*Q,o=Math.max(.004,(1-t)**.7*(1+(K(Math.cos(i)*4+t*8+a,Math.sin(i)*4-t*6)-.5)*.5*Math.min(1,t*5))),s=n(i)*o;return G(Math.cos(i)*s,r(Math.cos(i)*n(i),Math.sin(i)*n(i))*(1-W(0,.2,t))-t*3.1,Math.sin(i)*s)},e=>{let t=e.y,n=t>-.4?[`#47301f`,`#6f4a2c`]:t>-1.15?[`#b97c3c`,`#e6b365`]:t>-1.95?[`#96482f`,`#c46e44`]:[`#6a5f66`,`#938389`];return ud(n[0],n[1],Math.atan2(e.z,e.x)*5,t*2.2).multiplyScalar(.85+K(e.x*3+e.z,t*4)*.34)},{id:21,mat:`rock`,out:e=>G(e.x,-.7,e.z)}),ld(e,n,r,t,(e,t)=>r(e,t)>-.2,210)}function Yg(e,t){let n=B(653),r=ed(3.9,.4,9),i=[-1.2,.7],a=(e,t)=>Math.hypot((e-i[0])*.85,t-i[1])+(K(e*2.2,t*2.2)-.5)*.45,o=[[-2,-1.6,1.25,.9],[-.4,-2.5,1,.7],[-2.9,-.2,.7,.6],[1,-2.8,.55,.5]],s=[[-1,1.6],[-.2,2.3],[-.5,3],[0,4.4]],c=[[4.2,-1.4],[2.4,-.8],[1.3,.3],[1.6,1.6],[.9,4.2]],l=(e,t)=>{let n=o.reduce((n,[r,i,a,o])=>n+a*Math.exp(-((e-r)**2+(t-i)**2)/o),0);return n+=(q(e*1.1,t*1.1)-.5)*.2+(K(e*5,t*5)-.5)*.16*W(.35,.8,n),n=U(n,-.42,W(1.4,.9,a(e,t))),U(n,-.3,W(.34,.14,$u(e,t,s)))},u=[[1.55,3,-1.2,-.05,`#e8bd4c`],[2,3.2,.45,1.75,`#8c5a34`],[.2,1.3,-1.7,-.9,`#a9b84a`]];Jg(e,n,r,l,(e,t,n,r)=>{let i=H(V(`#5c8130`),V(`#9aaa45`),q(e*1.5,t*1.5)*1.7-.4);for(let[n,r,a,o,s]of u)e>n&&e<r&&t>a&&t<o&&(i=V(s).multiplyScalar(Math.sin(t*22)>0?1:.82));return i=H(i,V(`#8d7d6c`),Math.max(W(.22,.45,1-r)*W(.3,.7,n),W(.95,1.15,n))),a(e,t)<1.34&&(i=H(V(`#d9c48c`),i,W(1.2,1.34,a(e,t)))),n<-.2&&(i=V(`#6d6a4e`)),H(V(`#d2b483`),i,W(.1,.17,$u(e,t,c)))},3),rd(e,r,l,-.16,(e,t)=>a(e,t)<1.4||$u(e,t,s)<.5,{rings:90,spokes:260});for(let[t,i]of cd(n,r,110,.27,(e,t)=>l(e,t)>.1&&l(e,t)<.95&&a(e,t)>1.45&&e<.9&&t<1.2,.2,2e4))Yu(e,t,l(t,i)-.04,i,.34+n()*.36,n,{tone:n()});for(let[t,i]of cd(n,r,22,.42,(e,t)=>e<-2.2&&t>.4||t>2.2&&Math.abs(e)>1.1,.25,2e4))Xu(e,t,l(t,i)-.04,i,.16+n()*.1,n,[`#8aa53a`,`#d2a63a`,`#c9752f`]);for(let t=0;t<30;t++){let r=n()*Q,i=-1.9+Math.cos(r)*n()*.7,a=-1.5+Math.sin(r)*n()*.5;l(i,a)>.8&&e.add(Z(.1+n()*.16,t*4,0).translate(i,l(i,a),a),`#b5a08a`,{id:30,vary:.25})}for(let[t,n,r,i]of[[1.95,-2.1,.3,.34],[2.65,-1.75,-.2,.3],[1.35,-1.75,.1,.27],[2.35,-2.6,.8,.26]])e.at(t,l(t,n)-.02,n,{ry:r,s:i},()=>bd(e,{w:1.2,h:.6,d:.85}));return t.mover(e=>{e.add(new Si(.2,.55,20).rotateX(Math.PI).translate(0,.28,0),`#d8483a`,{id:90,mat:`lit`}),e.add($(.3,0,.68,0),`#d8483a`,{id:90,mat:`lit`}),e.add($(.12,0,.72,.24),`#fff7e6`,{id:91,mat:`lit`})},(e,t)=>e.position.set(1.95,1.05+Math.abs(Math.sin(t*2))*.28,-2.05),{ao:!1}),{foot:[4.4,4.4,0],float:.16,low:-3.4,high:2.6}}function Xg(e){let t=B(661),n=ed(3.7,.35,13),r=(e,t)=>(q(e*.9+4,t*.9)-.5)*.14,i=[[-4,.9],[-1.6,.35],[.4,.5],[2,-.1],[4,-.5]],a=[[.4,.5],[.2,2.2],[.8,4]];Jg(e,t,n,r,(e,t)=>{let n=H(V(`#5f8a30`),V(`#9fb047`),q(e*1.7,t*1.7)*1.7-.4);return e>-2.9&&e<-.5&&t>1.2&&t<2.7&&(n=Math.sin(e*19)>0?V(`#85542e`):V(`#6b4224`)),H(V(`#d6b887`),n,W(.2,.33,Math.min($u(e,t,i),$u(e,t,a))))},7);let o=(t,n,i,a)=>e.at(t,r(t,n)-.03,n,i,a);for(let[t,n,r,i,a,s]of[[-1.85,-.95,.15,1.35,`#f0e4c8`,`#a8402a`],[.1,-1.55,-.1,1.15,`#bcd3da`,`#4d6472`],[1.75,-1.35,-.45,1.25,`#efd9a8`,`#7a4a32`],[2.15,1.25,2.9,1.05,`#e9c9b4`,`#3f6e50`],[-.4,-2.85,.2,.8,`#d9c7a5`,`#8a5a34`]])o(t,n,{ry:r,s:.82},()=>bd(e,{w:i,h:.7,d:.9,wall:a,roof:s}));Ed(e,[[-3,1.1],[-.4,1.1],[-.4,2.8],[-3,2.8],[-3,1.1]],r,.3);for(let n=-2.75;n<-.6;n+=.27)for(let i=1.35;i<2.65;i+=.26)Zu(e,n,r(n,i)-.02,i,.055+t()*.025,t,t()>.25?`#4f8c30`:`#c4532f`);o(1.2,1.9,{},()=>{e.add(Y(.3,.32,.34,0,.17,0,20),`#a39a90`,{id:40}),e.add(Y(.22,.22,.02,0,.35,0,20),`#123a52`,{id:41,mat:`glass`});for(let t of[-1,1])e.add(J(.05,.72,.05,t*.28,.36,0),`#7a5230`,{id:42});e.add(J(.8,.07,.42,0,.76,0),`#a8402a`,{id:43})});for(let[n,i,a]of[[-2.9,-.4,.3],[-3,-1.5,.26],[2.95,.4,.28],[1.1,-2.6,.24],[-1.9,-2.3,.28],[2.5,-2.3,.22]])Xu(e,n,r(n,i)-.03,i,a,t,[`#6f9c36`,`#98b53c`,`#d3a834`]);for(let[t,n,r]of[[1.9,2.3,.4],[2.5,2,-1.2],[-1.4,3.1,2.4]])o(t,n,{ry:r,s:.95},()=>jd(e,Math.round(t*17+60)));o(-.9,-.15,{ry:.3,s:.8},()=>Ad(e));for(let[o,s]of cd(t,n,70,.32,(e,t)=>Math.min($u(e,t,i),$u(e,t,a))>.4,.15))Qu(e,o,r(o,s),s,t);return{foot:[4.2,4.2,0],float:.16,low:-3.4,high:2.2}}function Zg(e,t,{s:n=1}={}){for(let t of[-1,1])e.add(X(G(t*.07*n,0,0),G(t*.05*n,.34*n,0),.05*n,8),`#35445e`,{id:82});e.add($(.15*n,0,.53*n,0,.95,1.45,.8),t,{id:83}),e.add($(.11*n,0,.85*n,0),`#e0aa7e`,{id:84}),e.add($(.115*n,0,.9*n,-.02,1,.7,1),`#3a2a20`,{id:85})}function Qg(e,t){let n=B(673),r=ed(7.4,.5,17),i=e=>r(e)*(1-.34*Math.sin(e)**2),a=[[-1.9,4.6],[-2.4,2.4],[-3.4,.9],[-3.7,-.4]],o=[[2.3,4.6],[3.1,2.2],[3.4,.2],[3.9,-1.6]],s=[-4.1,-1.7],c=(e,t)=>Math.hypot((e-s[0])*.75,t-s[1])+(K(e*2,t*2)-.5)*.35,l=(e,t)=>U((q(e*.8,t*.8)-.5)*.16,-.4,W(1.3,.9,c(e,t)));Jg(e,n,i,l,(e,t,n)=>{let r=H(V(`#5c8530`),V(`#9bad45`),q(e*1.4,t*1.4)*1.7-.4);return e>.2&&(r=H(r,V(`#7d8a46`),.4)),c(e,t)<1.25&&(r=V(`#d6c08a`)),n<-.2&&(r=V(`#6d6a4e`)),H(V(`#d6b887`),r,W(.28,.42,Math.min($u(e,t,a),$u(e,t,o))))},11),rd(e,i,l,-.15,(e,t)=>c(e,t)<1.3,{rings:80,spokes:240}),Ed(e,[[.05,-4.2],[.05,4.4]],l,.42);let u=(t,n,r,i)=>e.at(t,l(t,n)-.02,n,r,i);for(let t of[-1,1])u(-2.15+t*.85,3.35-t*.12,{},()=>e.add(Y(.08,.11,1.15,0,.57,0,10),`#8a5a34`,{id:40}));u(-2.15,3.35,{},()=>e.add(J(2,.28,.1,0,1.24,0,.04).rotateY(.14),`#3f8a46`,{id:41})),u(-3,.4,{ry:.4,s:1.25},()=>Zg(e,`#d8483a`)),u(-2.5,.75,{ry:-.3,s:.95},()=>Zg(e,`#2b8fc0`)),u(-5.4,-.2,{ry:1.2,s:1.1},()=>{Zg(e,`#e8a21c`),e.add(X(G(.1,.55,0),G(.95,1.25,-.4),.018,5),`#6b4a2c`,{id:86})}),u(-1.35,-.9,{ry:-.5},()=>{e.add(new Si(.55,.8,4).rotateY(Math.PI/4).translate(0,.4,0),`#e8752a`,{id:42}),e.add(new Si(.2,.45,3).translate(0,.2,.34),`#5a3522`,{id:43})});for(let[t,r]of[[-5.9,1.2],[-6.2,-.9],[-2.3,-3.1],[-1.2,-2.7],[-3.4,-3.6],[-5.8,-2.6],[-.9,1.5],[-4.9,2.2]])Yu(e,t,l(t,r)-.04,r,.85+n()*.7,n,{tone:n()});for(let[t,r]of[[-5.2,1.3],[-.9,2.6],[-4.4,2.9]])Xu(e,t,l(t,r)-.03,r,.3,n);for(let[t,r]of[[1,-2.9],[1.8,-3.5],[1.1,-1.7],[.9,-.4],[2.2,-2.5],[1,1.3],[5.9,1.4],[6.2,.3],[5.4,2.4]])Yu(e,t,l(t,r)-.04,r,.9+n()*.75,n,{tone:n()});u(1.9,-.8,{ry:-.4,s:1.35},()=>kd(e));for(let t=0;t<80;t++){let r=n()*Q,i=Math.sqrt(n())*1.35,a=5+Math.cos(r)*i,o=-1.9+Math.sin(r)*i*.8;e.add(Z(.14+n()*.2,t*2.9,0).translate(a,l(a,o)+(1.35-i)*.75*n()+.08,o),[`#b9763f`,`#8d6a52`,`#5c5360`,`#d09a58`][t%4],{id:13,vary:.3})}u(4.65,1.75,{ry:-.35},()=>{e.add(J(.85,1.05,.8,0,.52,0,.04),`#e7e0cc`,{id:44}),e.add(J(1.05,.14,1,0,1.12,0,.03),`#2d4a63`,{id:45}),e.add(J(.5,.36,.03,0,.7,.42),`#274a62`,{id:46,mat:`glass`})}),u(2,2.75,{},()=>{e.add(J(.28,.85,.28,0,.42,0,.04),`#e0a01c`,{id:47}),e.add(J(.34,.12,.34,0,.9,0),`#3a3f46`,{id:48})}),u(4.15,3,{},()=>e.add(Y(.07,.09,.7,0,.35,0,10),`#8d949c`,{id:8,mat:`metal`}));let d=e=>{let t=e%7/7;return W(.34,.48,t)*(1-W(.82,.94,t))};return t.mover(e=>{for(let t=0;t<9;t++)e.add(J(.25,.15,.12,.13+t*.25,0,0),t%2?`#f4f1e6`:`#d8362a`,{id:49,mat:`lit`,vary:.03})},(e,t)=>{e.position.set(2,.9+l(2,2.75),2.75),e.rotation.set(0,-.1,d(t)*1.32)},{ao:!1}),t.mover(e=>{e.add(J(.72,.95,.05,0,0,0,.02),`#fdf8ea`,{id:60,mat:`lit`});for(let t=0;t<4;t++)e.add(J(.48,.04,.02,0,.27-t*.14,.04),`#5d6a75`,{id:61});e.add(new qa(.13,.035,8,24).translate(.16,-.27,.05),`#2f9a58`,{id:62,mat:`lit`})},(e,t)=>{let n=t%7/7,r=W(.04,.3,n);e.position.set(U(2.9,4.45,r),U(3.1,1.9,r)+Math.sin(r*Math.PI)*.8,U(4,2.4,r)),e.rotation.set(-.35,-.25+(1-r)*.6,(1-r)*-.3),e.scale.setScalar(Math.max(.001,W(0,.07,n)*(1-W(.3,.37,n))))},{ao:!1}),{foot:[7.9,5.4,0],float:.12,low:-3.4,high:3.2}}var $g=[[-6,2.3],[-3.2,2.9],[-.4,2.5],[2.4,3.1],[6,2.4]],e_=[[2.2,-2,3.5],[3.35,-1.65,2.9]];function t_(e,t){let n=B(701),r=ed(5,.4,23),i=(e,t)=>$u(e,t,$g),a=(e,t)=>U((q(e*.8,t*.8)-.5)*.1,-.5,W(.78,.42,i(e,t))),o=(e,t)=>t>-3.6&&t<1.35&&Math.abs(e)<4.2,s=(e,t)=>Math.abs(t-.72)<.34||Math.abs(e+.15)<.27&&t<.7&&t>-4.6;nd(e,r,a,(e,t,n)=>{let r=H(V(`#5a822f`),V(`#9aac46`),q(e*1.5,t*1.5)*1.7-.4);return o(e,t)&&(r=H(V(`#a7a49b`),V(`#c6c2b6`),K(e*5,t*5))),s(e,t)&&(r=V(`#4c5058`),(Math.abs(t-.72)<.03&&Math.sin(e*9)>0||Math.abs(e+.15)<.025&&Math.sin(t*9)>0)&&(r=V(`#f3ecd6`))),i(e,t)<.86&&(r=H(V(`#c8b385`),r,W(.72,.86,i(e,t)))),n<-.3&&(r=V(`#5f6350`)),r},{rings:90,spokes:300,flat:!0}),id(e,190,28,(e,t)=>{let n=e*Q,i=Math.max(.004,(1-t)**.68*(1+(K(Math.cos(n)*4+t*8,Math.sin(n)*4-t*6)-.5)*.5*Math.min(1,t*5))),o=r(n)*i;return G(Math.cos(n)*o,a(Math.cos(n)*r(n),Math.sin(n)*r(n))*(1-W(0,.2,t))-t*4.1,Math.sin(n)*o)},e=>{let t=e.y,n=t>-.45?[`#47301f`,`#6f4a2c`]:t>-1.4?[`#b97c3c`,`#e6b365`]:t>-2.5?[`#96482f`,`#c46e44`]:[`#6a5f66`,`#938389`];return ud(n[0],n[1],Math.atan2(e.z,e.x)*6,t*2).multiplyScalar(.85+K(e.x*3+e.z,t*4)*.34)},{id:21,mat:`rock`,out:e=>G(e.x,-.8,e.z)}),ld(e,r,a,n,(e,t)=>!o(e,t)&&i(e,t)>.8,240),rd(e,r,a,-.2,(e,t)=>i(e,t)<.9,{rings:100,spokes:300});let c=(t,n,r,i)=>e.at(t,a(t,n)-.02,n,r,i),l=[[-3.15,-.45,.95,1.25,.8,`#e9dcc0`],[-1.9,-.55,.85,1.85,.8,`#c9573f`],[-1.15,-2,.8,2.5,.8,`#8fb0c4`],[-2.5,-2.05,.9,1.6,.85,`#e7e4dc`],[-1.75,-3.35,1.1,1.15,.75,`#d9a441`],[-3.35,-1.65,.6,.95,.7,`#a9bd8f`],[.8,-3.5,.85,1.35,.75,`#d8b9a0`]];l.forEach(([t,n,r,i,a,o],s)=>c(t,n,{},()=>Fd(e,r,i,a,o,{seed:71+s,lit:.4}))),c(2.1,-.65,{},()=>{e.add(J(2.35,.9,1.25,0,.45,0,.03),`#c7bfb0`,{id:40});for(let t=0;t<4;t++){let n=new xi(.36,.36,1.25,3).rotateX(Math.PI/2).rotateZ(Math.PI/2+.25).scale(.95,.72,1).translate(-.86+t*.57,1.02,0);e.add(n,`#5d6a75`,{id:41})}for(let t=0;t<6;t++)e.add(J(.24,.26,.03,-.9+t*.36,.5,.63),`#ffd083`,{id:42,mat:`emit`})});for(let[t,n,r]of e_)c(t,n,{},()=>Id(e,r,.24));for(let[t,n,r]of[[3.55,-.2,1],[4,-.95,.75]])c(t,n,{s:r},()=>{e.add(Y(.34,.34,.75,0,.37,0,20),`#d9dee2`,{id:43,mat:`metal`}),e.add($(.34,0,.75,0,1,.45,1),`#c0463a`,{id:44})});for(let[t,n,r,i]of[[-2.6,.86,Math.PI/2,`#e0a01c`],[1.2,.58,-Math.PI/2,`#2b8fc0`],[-.28,-1.4,0,`#d8483a`],[3.5,.86,Math.PI/2,`#f4f1e6`]])c(t,n,{ry:r},()=>{e.add(J(.22,.14,.44,0,.12,0,.04),i,{id:45}),e.add(J(.2,.11,.22,0,.23,-.03,.04),`#2c3a48`,{id:46,mat:`glass`});for(let t of[-1,1])for(let n of[-.14,.14])e.add(new xi(.055,.055,.05,12).rotateZ(Math.PI/2).translate(t*.11,.055,n),`#1d1b1f`,{id:47})});e.add(J(.62,.1,2,-.4,.02,2.55,.03),`#9d9a92`,{id:48});for(let t of[-1,1])for(let n=0;n<6;n++)e.add(J(.04,.2,.04,-.4+t*.29,.16,1.7+n*.34),`#c0463a`,{id:49});ad(e,[G(2.7,.12,.1),G(2.75,.14,1.2),G(2.8,.06,1.95),G(2.82,-.1,2.28)],.13,.13,`#6d6670`,{id:50,mat:`metal`,n:20,sides:10,vary:.05});let u=(e,t)=>!o(e,t)&&i(e,t)>.95;for(let[t,i]of cd(n,r,46,.5,u,.35,2e4))n()>.45?Yu(e,t,a(t,i)-.04,i,.55+n()*.5,n,{tone:n()}):Xu(e,t,a(t,i)-.03,i,.17+n()*.1,n,[`#6f9c36`,`#98b53c`,`#b9ac3c`]);for(let[t,r]of[[-3.6,.35],[-2.1,1.28],[.7,-.25],[.55,-2.1],[1.4,1.35]])c(t,r,{},()=>Xu(e,0,0,0,.15,n,[`#7fa83a`,`#9cb93f`]));let d=(e,t)=>K(e*1.1,t*1.1)*.75;e.paint(1,`#96804e`,(e,t,n,r)=>r===1&&t>-.25&&!o(e,n)?d(e,n):-1,{vary:.24}),e.paint(1,`#8b7a4c`,(e,t,n,r)=>r===2?d(e,n):-1,{mat:`leaf`,vary:.22}),e.paint(1,`#94804c`,(e,t,n,r)=>r===2?d(e,n):-1,{vary:.3}),e.paint(1,`#8d8478`,(e,t,n,r)=>r===75?d(e,n)*.9:-1,{vary:.2}),e.morph(1,`arrive`,{at:[0,-.55,0]},()=>rd(e,r,a,-.18,(e,t)=>i(e,t)<.92&&e<4.9,{rings:100,spokes:300,mat:`murk`}));for(let[t,r,i]of[[3.2,1.45,.45],[-3.7,1.35,.4],[4.2,3.6,.35]]){let o=a(t,r);e.morph(1,`grow`,{at:[t,o,r],phase:.3+n()*.5},()=>{for(let a=0;a<i*100;a++){let s=n()*Q,c=Math.sqrt(n())*i;e.add(Z(.05+n()*.08,a+t*9,0).translate(t+Math.cos(s)*c,o+.05+(i-c)*.6*n(),r+Math.sin(s)*c),[`#8d8f94`,`#c8bfa6`,`#7a5a42`,`#3f6f8a`,`#b5503c`][Math.floor(n()*5)],{id:13,vary:.3})}})}for(let e=0;e<9;e++)t.mover(e=>e.add($(.09,0,0,0,1,1.3,1,1),`#4a3822`,{id:51}),(t,n,r)=>{let i=(n*1.1+e/9)%1;t.position.set(2.82+Math.sin(e*5)*.04,-.1-i*i*.18,2.3+i*.42),t.visible=r[1]>.1,t.scale.setScalar(Math.max(.001,r[1]*(1-i*.4)))},{ao:!1});e_.forEach(([e,n,r],i)=>{for(let o of[!1,!0])for(let s=0;s<(o?7:4);s++)t.mover(e=>{let t=B(720+s+i*11+(o?50:0));for(let n=0;n<8;n++)e.add($(.12+t()*.16,(t()-.5)*.45,(t()-.5)*.25,(t()-.5)*.35,1.1,.85,1,2),o?t()>.5?`#59545a`:`#7a7276`:t()>.5?`#f4f2ee`:`#dcd9d4`,{id:52,mat:o?`dust`:`mist`})},(t,c,l)=>{let u=(c*(o?.16:.2)+s/(o?7:4)+i*.3)%1,d=o?l[1]*1.5:(1-l[1])*(1-l[2]*.7);t.position.set(e+u*(o?2.1:.8),a(e,n)+r+.2+u*(o?2.6:1.5),n-u*.4),t.rotation.y=s+c*.1,t.visible=d>.04,t.scale.setScalar(Math.max(.001,d*(.35+u*.9)*Math.min(1,u*7)*Math.min(1,(1-u)*3.5)))},{ao:!1})}),e_.forEach(([t,n,r],i)=>{let o=a(t,n)+r;e.morph(2,`grow`,{at:[t,o,n],phase:i*.15},()=>{e.add(Y(.31,.31,.42,t,o+.12,n,20),`#3f8a46`,{id:53}),e.add(new qa(.32,.035,6,24).rotateX(Math.PI/2).translate(t,o+.34,n),`#e9f4e6`,{id:54,mat:`lit`})})});let f=(t,n,r)=>{let i=a(t,n);e.morph(2,`grow`,{at:[t,i,n],phase:r},()=>{e.add(Y(.46,.48,.26,t,i+.12,n,28),`#cfd6da`,{id:55}),e.add(Y(.39,.39,.03,t,i+.26,n,28),`#2f9ec8`,{id:3,mat:`water`}),e.add(J(.88,.04,.07,t,i+.32,n),`#c0463a`,{id:56})})};f(3.55,1.38,.35),f(4.3,.55,.45),l.forEach(([t,n,r,i,o],s)=>{let c=a(t,n)+i+.09;e.morph(2,`grow`,{at:[t,c,n],phase:.2+s*.07},()=>e.add(J(r*.86,.025,o*.7).rotateX(.35).translate(t,c+.14,n),`#1f3f73`,{id:57,mat:`glass`}))});for(let[t,s]of cd(n,r,60,.34,(e,t)=>i(e,t)>.95&&!o(e,t),.2,2e4)){let r=a(t,s);e.morph(2,`grow`,{at:[t,r,s],phase:.3+n()*.65},()=>Yu(e,t,r-.03,s,.3+n()*.25,n,{young:!0}))}return{foot:[5.5,5.5,0],float:.15,low:-4.4,high:6.6}}var n_=[{from:[-17.6,3.2,1.4],to:[-8.6,2,1.2],up:4.2,ch:1,ink:`#a2742f`,bits:[`#c49a5c`,`#8f6e44`,`#6d625c`],count:46,size:.17},{from:[-3.6,.6,3],to:[4.6,-.7,3.8],up:2.8,ch:2,ink:`#6a4a24`,bits:[`#6a4a24`,`#8d6a30`,`#4f5a28`],count:26,size:.15},{from:[17.2,1.4,3],to:[9,-.7,3.8],up:3.4,ch:2,ink:`#4c4750`,bits:[`#4c4750`,`#6a4a24`,`#77707a`],count:30,size:.16}],r_=(e,t)=>G(U(e.from[0],e.to[0],t),U(e.from[1],e.to[1],t)+Math.sin(t*Math.PI)*e.up,U(e.from[2],e.to[2],t));function i_(e,t){let n=B(733);return n_.forEach((r,i)=>{for(let t=0;t<23;t++){let n=r_(r,t/24),a=r_(r,(t+.58)/24);e.morph(r.ch,`grow`,{at:n.toArray(),phase:t/24*.8},()=>e.add(X(n,a,.085,6),r.ink,{id:40+i,mat:`lit`,vary:.04}))}let a=r_(r,1),o=a.clone().sub(r_(r,.95)).normalize();e.morph(r.ch,`grow`,{at:a.toArray(),phase:.85},()=>{let t=new Si(.46,.95,16).applyQuaternion(new Nt().setFromUnitVectors(G(0,1,0),o)).translate(a.x,a.y,a.z);e.add(t,r.ink,{id:45+i,mat:`lit`})});for(let e=0;e<r.count;e++){let a=n(),o=G((n()-.5)*1.5,(n()-.5)*1.2,(n()-.5)*1),s=r.size*(.55+n()*.9),c=r.bits[e%r.bits.length];t.mover(t=>t.add(Z(s,e*3.1+i,0,1,1,1),c,{id:50+i,mat:i===0&&e%3==0?`dust`:`matte`}),(t,n,s)=>{let c=(n*(i===0?.2:.26)+a)%1,l=Math.sin(c*Math.PI);t.position.copy(r_(r,c)).addScaledVector(o,.25+l),t.rotation.set(n*1.7+e,n+i,0);let u=W(.35,.9,s[r.ch]);t.visible=u>.02,t.scale.setScalar(Math.max(.001,u*(.45+l*.75)))},{ao:!1})}}),{foot:[.2,.2,0],float:0,low:-3,high:9}}var a_=e=>(e-2.5)*5.25,o_=e=>-2.3+e*.72;function s_(e,t){let n=B(751),r=[`#c98a2a`,`#b9962f`,`#8f9c34`,`#5f9440`,`#3b8a58`,`#2c7f78`];for(let t=0;t<6;t++){let i=a_(t),a=o_(t);e.morph(1,`arrive`,{at:[0,-2.2-t*.35,0],phase:t*.12},()=>e.at(i,a,0,{},()=>{let a=ed(2.05,.2,40+t);nd(e,a,()=>.012,(e,t)=>H(V(`#5f8730`),V(`#9db046`),K((e+i)*2.4,t*2.4)*1.5-.25),{rings:10,spokes:60,flat:!0}),id(e,80,12,(e,n)=>{let r=e*Q,i=Math.max(.004,(1-n)**.6*(1+(K(Math.cos(r)*4+n*7+t,Math.sin(r)*4)-.5)*.45*Math.min(1,n*5)));return G(Math.cos(r)*a(r)*i,-n*(2.2+t*.22),Math.sin(r)*a(r)*i)},e=>ud(e.y>-.5?`#6f4a2c`:e.y>-1.4?`#b97c3c`:`#6a5f66`,e.y>-.5?`#8a6038`:e.y>-1.4?`#e6b365`:`#938389`,Math.atan2(e.z,e.x)*4,e.y*2.4),{id:21,mat:`rock`,out:e=>G(e.x,-.5,e.z)}),ld(e,a,()=>0,n,()=>!0,90),e.add(new qa(1.5,.075,8,44).rotateX(Math.PI/2).translate(0,.07,0),r[t],{id:40+t,mat:`lit`})}))}for(let t=0;t<5;t++){let n=G(a_(t)+1.9,o_(t)+.15,.4),r=G(a_(t+1)-1.9,o_(t+1)+.15,.4);for(let i=0;i<4;i++){let a=n.clone().lerp(r,i/4),o=n.clone().lerp(r,(i+.6)/4);a.y+=Math.sin(i/4*Math.PI)*.55,o.y+=Math.sin((i+.6)/4*Math.PI)*.55,e.morph(1,`grow`,{at:a.toArray(),phase:.45+t*.1},()=>e.add(X(a,o,.075,6),`#c4432f`,{id:50,mat:`lit`}))}}let i=(t,n)=>{let r=a_(t),i=o_(t);e.morph(1,`grow`,{at:[r,i,0],phase:.35+t*.12},()=>e.at(r,i,0,{},n))},a=(t,n,r,i,a=1.25,o=1.6,s=!1)=>e.at(t,n+o/2+.06,r,{ry:i,rx:-.18},()=>{e.add(J(a,o,.07,0,0,0,.02),`#fbf6e6`,{id:60,mat:`lit`,vary:.03});for(let t=0;t<5;t++)e.add(J(a*(t%2?.55:.72),.055,.02,t%2?-a*.08:0,o*.3-t*.2,.05),`#6b7682`,{id:61});s&&(e.add(X(G(-.05,-.42,.09),G(.14,-.62,.09),.065,8),`#2f9a58`,{id:62,mat:`lit`}),e.add(X(G(.14,-.62,.09),G(.52,-.22,.09),.065,8),`#2f9a58`,{id:62,mat:`lit`}))}),o=(t,n,r,i=1)=>{e.add(new qa(.52*i,.085*i,10,36).translate(t,n,r),`#3a4a52`,{id:63,mat:`metal`}),e.add(new Ka(.5*i,26,18).scale(1,1,.14).translate(t,n,r),`#d6f1ff`,{id:64,mat:`bell`}),e.add(X(G(t+.36*i,n-.36*i,r),G(t+.88*i,n-.9*i,r),.095*i,10),`#9a5c32`,{id:65})};return i(0,()=>{a(-.2,.05,0,.2),a(.45,.05,-.55,-.3,1,1.3)}),i(1,()=>{for(let[t,n]of[[-1,-.75],[1,-.75],[1,.75],[-1,.75]])e.add(Y(.055,.07,.75,t,.37,n,8),`#e0a01c`,{id:66});for(let[t,n]of[[[-1,-.75],[1,-.75]],[[1,-.75],[1,.75]],[[1,.75],[-1,.75]],[[-1,.75],[-1,-.75]]])e.add(X(G(t[0],.65,t[1]),G(n[0],.65,n[1]),.035,6),`#d8483a`,{id:67,mat:`lit`});Yu(e,-.25,0,-.1,1.35,n),Zu(e,.5,0,.2,.24,n)}),i(2,()=>{for(let t=0;t<4;t++)e.add(J(1.5,.24,1.1,t%2*.09-.04,.17+t*.27,0,.04),[`#2b6f8a`,`#fbf6e6`,`#c4543a`,`#fbf6e6`][t],{id:68+t%2});e.add(X(G(-.55,1.15,.25),G(.6,1.27,-.2),.075,8),`#e0a01c`,{id:70})}),i(3,()=>{a(-.25,.05,-.3,.18),o(.35,1.05,.42,1)}),i(4,()=>{a(.35,.05,-.35,-.22,1.35,1.75,!0),e.add(Y(.42,.46,.22,-.72,.13,.5,24),`#b4432c`,{id:71}),e.add(Y(.14,.2,.55,-.72,.5,.5,16),`#8a5a34`,{id:72}),e.add($(.24,-.72,.9,.5),`#8a5a34`,{id:72})}),i(5,()=>{Yu(e,0,0,0,2,n,{young:!0}),Zu(e,-.75,0,.35,.22,n)}),t.mover(e=>{e.add(new qa(1.28,.075,8,40,Math.PI*1.6),`#2f9a58`,{id:73,mat:`lit`});let t=Math.PI*1.6;e.add(new Si(.24,.5,12).rotateZ(t).translate(Math.cos(t)*1.28,Math.sin(t)*1.28,0),`#2f9a58`,{id:73,mat:`lit`})},(e,t,n)=>{let r=W(.8,1,n[1]);e.position.set(a_(5),o_(5)+1.15,.1),e.rotation.set(0,0,t*.8),e.visible=r>.01,e.scale.setScalar(Math.max(.001,r))},{ao:!1}),{foot:[15.4,2.4,0],shadeAll:!0,float:.08,low:-6,high:5.2}}var c_=[[`#d8483a`,`#f7efd9`],[`#2b8fc0`,`#f6c94c`],[`#3f8a46`,`#f3a24a`]],l_=e=>t=>{let[n,r]=c_[e],i=e=>{if(e<.62)return Math.sin(e/.62*Math.PI*.5)*2.55;let t=(e-.62)/.38;return 2.55*Math.cos(t*Math.PI*.5)**.85*(1-t*.2)+.5*t},a=2.55,o=e=>1+Math.abs(Math.sin(e*7))*.055;id(t,168,60,(e,t)=>{let n=e*Q,r=i(t)*o(n);return G(Math.cos(n)*r,8.3-t*5.750000000000001,Math.sin(n)*r)},e=>{let t=(Math.atan2(e.z,e.x)/Q+1)%1,i=Math.floor(t*14)%2==0;return V(e.y>5.05&&e.y<5.75?`#fbf6e6`:i?n:r).multiplyScalar(.95+K(t*60,e.y*5)*.1)},{id:40,mat:`lit`,out:e=>G(e.x,e.y-5.6,e.z)}),t.add(new qa(.52,.08,8,32).rotateX(Math.PI/2).translate(0,a,0),`#7a4a2c`,{id:41}),t.add($(.2,0,8.38,0),n,{id:42});for(let[e,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.add(X(G(e*.37,a,n*.37),G(e*.58,1,n*.58),.025,5),`#6b4a2c`,{id:43});t.add(Y(.11,.17,.3,0,1.85,0,10),`#ffb43a`,{id:44,mat:`emit`});for(let e=0;e<5;e++)t.add(J(1.28-e*.025,.19,1.28-e*.025,0,.12+e*.19,0,.07),e%2?`#a8743f`:`#8a5a30`,{id:45+e%2});t.add(J(1.38,.09,1.38,0,1.05,0,.04),`#5f3b1f`,{id:47});for(let[e,n,r]of[[-.8,.2,`#c9a56a`],[.8,-.1,`#c9a56a`]])t.add(X(G(e*.78,.9,n),G(e,.55,n),.012,4),`#6b4a2c`,{id:43}),t.add($(.17,e,.42,n,.85,1.15,.85),r,{id:48});return{foot:[2.9,2.9,0],float:.34,low:-.2,high:8.8}},u_=l_(0),d_=l_(1),f_=l_(2),p_={island:{build:Yp,map:2048,samples:80},twin:{build:Yp,map:1536,samples:56},stump:{build:Ff,map:1536,samples:72},drop:{build:Sm,map:1536,samples:72},carpet:{build:th,map:1536,samples:72},mine:{build:Dh,map:1536,samples:72},core:{build:eg,map:1536,samples:64},gis:{build:ug,map:1536,samples:56},goals:{build:Sg,map:1536,samples:64},sunwind:{build:Eg,map:1024,samples:56},dome:{build:Dg,map:1024,samples:56},hourglass:{build:Og,map:1024,samples:56},globe:{build:Ig,map:1024,samples:40},kz:{build:qg,map:1536,samples:56},region:{build:Yg,map:1024,samples:56},village:{build:Xg,map:1024,samples:56},access:{build:Qg,map:1536,samples:56},city:{build:t_,map:1536,samples:64},flows:{build:i_,map:512,samples:16},stairs:{build:s_,map:1536,samples:56},balloon3:{build:u_,map:512,samples:40},balloon2:{build:d_,map:512,samples:40},balloon1:{build:f_,map:512,samples:40},map0:{build:(e,t)=>ug(e,t,0),map:1024,samples:40},map1:{build:(e,t)=>ug(e,t,1),map:1024,samples:40},map2:{build:(e,t)=>ug(e,t,2),map:1024,samples:40},map3:{build:(e,t)=>ug(e,t,3),map:1024,samples:40}},m_={q:`ГАЖ-дың маңызы неде? Ол қайда қолданылады?`,layers:[`Жер бедері`,`Гидрография`,`Өсімдік пен егістік`,`Жолдар мен нысандар`],def:`ГАЖ — кеңістіктегі деректерді жинап, сақтап, талдайтын және картада қабат-қабат көрсететін жүйе.`,uses:[`жер, орман және су ресурстарын есепке алу`,`өрт пен су тасқынын бақылау`,`қала мен жолдарды жоспарлау`,`қоршаған ортаның жай-күйін бағалау`]},h_={goals:[`Табиғатты пайдалану түрлері туралы түсінік қалыптастыру, ресурстарды пайдаланудың оң және теріс әсерлерін талдау, экологиялық жағдайды бағалау және ұтымды пайдалану жолдарын анықтау.`,`Табиғатты пайдаланудың қоршаған ортаға әсерін бағалау әдістерін меңгерту.`,`Экологиялық мәдениетті және табиғатты қорғау құндылықтарын қалыптастыру.`],results:[`табиғатты пайдалану түрлерін ажыратады`,`табиғи ресурстардың жіктелуін біледі`,`адам әрекетінің қоршаған ортаға әсерін анықтайды`,`экологиялық жағдайды бағалап, табиғатты қорғау бойынша ұсыныстар мен таза өндіріс жобаларын дайындайды`]},g_={q:`Барлық ресурс бір күні таусыла ма?`,groups:[{title:`Сарқылмайтын`,text:`Күн сәулесі, жел, толқын және жер жылуы: пайдаланғаннан азаймайды.`,places:[`wind`]},{title:`Қалпына келетін`,text:`Орман, топырақ, тұщы су, өсімдік пен жануарлар. Тым көп алынса, қалпына келіп үлгермейді.`,places:[`forest`,`water`,`farm`,`pasture`]},{title:`Қалпына келмейтін`,text:`Көмір, мұнай, газ, металл кендері. Жер қойнауында миллиондаған жыл бойы түзілген.`,places:[]}]},__={def:`Табиғатты пайдалану — қоғамның өмір сүруіне қажетті материалдық және энергетикалық ресурстарды, ақпаратты, табиғат ресурстары мен құбылыстарының алуан түрін пайдалана алу мүмкіндігі.`,rows:[[`Салалық`,`жер қойнауын, жерді, суды, орманды пайдалану; кәсіпшілік`],[`Ресурстық`,`өнеркәсіптік, ауыл шаруашылық, көліктік, рекреациялық, тұрмыстық-коммуналдық`],[`Аумақтық`,`жаһандық, ұлттық, өңірлік, жергілікті`]],access:[[`Жалпы`,`арнайы техникалық құралдарсыз, баршаға қолжетімді пайдалану`],[`Арнайы`,`мемлекеттік органдардың рұқсатымен: жер қойнауы, жер, су, орман, жануарлар дүниесі`]]},v_={text:`Бетінен көрінбейтін байлық: қабат-қабат жатқан тау жыныстары, жер асты суы, көмір, мұнай, газ және кен.`,facts:[[`Ресурс`,`пайдалы қазбалар мен жер асты суы`],[`Қалпына келуі`,`көмір, мұнай мен кен адам өмірі ішінде қайта түзілмейді`],[`Теріс әсері`,`жердің опырылуы, жер асты суының азаюы мен ластануы`],[`Ұтымды жол`,`кешенді пайдалану, шығынды азайту, жерді қалпына келтіру`]],layers:[[`soil`,`Топырақ`],[`clay`,`Саз`],[`aquifer`,`Сулы құм`],[`sandstone`,`Құмтас`],[`coal`,`Көмір`],[`limestone`,`Әктас`],[`shale`,`Тақтатас`],[`bedrock`,`Түпкі тау жынысы`]],finds:[[`oil`,`Мұнай мен газ`],[`ore`,`Кен`]],presets:[[`Алқап`,15.6],[`Карьер`,9.2],[`Бөген`,1.2],[`Қала`,-9.8]]},y_={now:`Аумақ қазір осындай. Оны әрі қарай қалай пайдалансақ, не болады?`,bad:{text:`Ресурстың қалпына келуіне мүмкіндік берілмейді: ортаның сапасы нашарлап, экожүйелер бұзылады.`,items:[`орман кесіліп, орны қалпына келтірілмейді`,`топырақ эрозияға ұшырап, тұзданады`,`мал тым көп: жайылым шөлейттенеді`,`өзен суы ластанады`,`зауыт сүзгісіз, қалдық үйіліп жатыр`,`карьерден шаң көтеріледі`]},good:{text:`Қажеттілік барынша толық өтеледі, ал табиғаттағы тепе-теңдік пен қалпына келу сақталады.`,items:[`ағаш қайта отырғызылады`,`ауыспалы егіс, тамшылатып суару, ағаш алқаптары`,`жайылым кезекпен пайдаланылады`,`балық өткелі салынып, су тазартылады`,`сүзгілер және күн электр станциясы`,`карьер орны қалпына келтіріледі: көл мен жасыл баспалдақтар`]},principles:[`табиғи құбылыстар мен экологиялық жағдайларды қорғау`,`табиғи ресурстарды қорғау`,`табиғи ресурстарды ұтымды пайдалану`,`адамның тіршілік ортасын қорғау`,`қоршаған ортаны қорғау`],odum:`Ю. Одум: ұтымды пайдалану адамның материалдық, эстетикалық және демалыс қажеттіліктеріне сай орта жасайды әрі тұтыну мен қалпына келу тепе-теңдігін сақтап, пайдалы өнімді үздіксіз алуға мүмкіндік береді.`},b_={def:`Қоршаған ортаға әсерді бағалау — белгіленіп отырған қызметтің қоршаған ортаға ықтимал елеулі әсерін зерттеулер негізінде анықтау, зерделеу, сипаттау және бағалау процесі.`,law:`ҚР Экологиялық кодексі, 64–67-баптар`,impacts:[{title:`Тікелей әсер`,text:`қызметтің өзі тудырады: карьер жерді бұзады`,places:[`quarry`]},{title:`Жанама әсер`,text:`салдарынан туады: шаң егістікке қонып, өнім азаяды`,places:[`farm`]},{title:`Жинақталған (кумулятивтік) әсер`,text:`бұрынғы, қазіргі және болжанатын әсерлер қосылып күшейеді: өзен бірнеше көзден ластанады`,places:[`water`,`city`]}],ways:[[`Мониторинг`,`ауа, су, топырақ көрсеткіштерін тұрақты бақылау`],[`Картаға түсіру, ГАЖ`,`ластанған және бұзылған жерлерді картадан көру`],[`Балдық бағалау`,`әр компонентке балл қойып, салыстыру`],[`Салдарды салыстыру`,`оң және теріс жақтарын қатар талдау`]],stages:[`өтінішті қарау, скрининг`,`бағалаудың қамту саласын айқындау`,`ықтимал әсер туралы есеп дайындау`,`есептің сапасын бағалау`,`қорытынды шығару және оны есепке алу`,`жобадан кейінгі талдау (қажет болған жағдайда)`],gate:`Бағалау міндетті болса, оны жүргізбей қызметті бастауға тыйым салынады (65-бап).`},x_={hint:`Нысанды таңдап, әр компонентке әсерді бағалаңдар: 0 — жоқ, 1 — әлсіз, 2 — орташа, 3 — күшті.`,objects:[[`quarry`,`Карьер`],[`water`,`Бөген`],[`city`,`Қала, зауыт`],[`farm`,`Егістік`],[`pasture`,`Жайылым`],[`forest`,`Орман кесу`]],parts:[`Атмосфералық ауа`,`Жер үсті және жер асты сулары`,`Жер мен топырақ`,`Ландшафт`,`Өсімдік пен жануарлар`,`Халық денсаулығы`],levels:[[5,`төмен`,`low`],[11,`орташа`,`mid`],[18,`жоғары`,`high`]]},S_={list:[{name:`1-топ`,what:`Карьер`,places:[`quarry`]},{name:`2-топ`,what:`Бөген мен су қоймасы`,places:[`water`]},{name:`3-топ`,what:`Қала мен өнеркәсіп`,places:[`city`]}],tasks:[`табиғатты пайдалану түрін анықтаңдар`,`оң және теріс әсерін жазыңдар`,`бағалау кестесін толтырып, әсер деңгейін анықтаңдар`,`ұтымды пайдалануға 3 ұсыныс немесе таза өндіріс жобасын ұсыныңдар`],minutes:10},C_=[{q:`Қалпына келмейтін ресурс ашық әдіспен қазылатын жерді табыңдар.`,a:`quarry`},{q:`Сарқылмайтын ресурс пайдаланылып тұрған жерді табыңдар.`,a:`wind`},{q:`«Қайта отырғызу» ұтымды жол болатын пайдалану түрін табыңдар.`,a:`forest`},{q:`Балық өткелі қажет болатын нысанды табыңдар.`,a:`water`},{q:`Топырақтың тұздануы мен эрозиясы қаупі бар аумақты табыңдар.`,a:`farm`},{q:`Кезекпен пайдаланбаса, шөлейттенетін аумақты табыңдар.`,a:`pasture`},{q:`Барлық ресурс түйісіп, ауа мен су ластануы мүмкін жерді табыңдар.`,a:`city`}],w_={criteria:[`табиғатты пайдалану түрлерін дұрыс жіктейді`,`табиғи ресурстарды пайдалану ерекшеліктерін сипаттайды`,`қоршаған ортаға әсер ететін факторларды анықтайды`,`экологиялық мәселелерге талдау жасайды`,`табиғатты ұтымды пайдалану жолдарын ұсынады`],reflection:[[`3`,`бүгін білген жаңа ұғым`],[`2`,`өз өлкеңнен алынған мысал`],[`1`,`әлі түсініксіз қалған сұрақ`]]},T_={lines:[`Табиғатты пайдалану салалық, ресурстық және аумақтық түрлерге бөлінеді.`,`Ресурстар сарқылмайтын, қалпына келетін және қалпына келмейтін болады.`,`Пайдаланудың әр түрінің оң да, теріс те әсері бар.`,`Әсерді бағалау — шешім қабылдамас бұрын жасалатын қадам.`,`Ұтымды пайдалану тепе-теңдік пен қалпына келуді сақтайды.`],homework:`§11–12 оқу. Өз елді мекеніңдегі бір нысанды таңдап, оның қоршаған ортаға әсерін кесте бойынша бағалау және 3 ұсыныс жазу.`,thanks:`Назарларыңызға рақмет!`},E_=(e,t=0)=>Math.atan2(-e,90)*.55+t,D_=(e,t,n=1,r=``)=>`<header class="ask ${r}" data-up="${n}"><p>${e}</p><h1>${t}</h1></header>`,O_=(e,t,n)=>`<div class="head" data-only="${e}"><p class="kicker">${t}</p><h2>${n}</h2></div>`,k_={id:`assess`,title:`Әсерді бағалау`,steps:7,flow:[[0],[1,2,3,4],[5],[6]],gap:{2:5,3:3.4,4:3.4},view:e=>e<2?{wide:36,tall:22,y:4.6,shiftX:0,table:-6,grid:0}:e<6?{wide:54,tall:29,y:.1,shiftX:0,table:-9.5,grid:0}:{wide:33.5,tall:20,y:-.5,shiftX:0,table:-8.5,grid:0},cast:e=>{if(e===0)return{};if(e===1)return{city:{y:-.6,s:.86,yaw:-.1,enter:`rise`}};if(e===6)return{stairs:{ch:{1:1},chFrom:{},dur:3.8}};let t={mine:{x:-19.4,y:.5,s:.9,yaw:.1,ch:{1:1,2:1},chFrom:{1:1},dur:3.2},flows:{ch:{1:+(e>=3),2:+(e>=4)},dur:2.2}};return e>=3&&(t.carpet={x:-6.5,y:-.6,s:.9,yaw:-.12,tilt:.18,ch:{1:1,2:1},chFrom:{1:1},dur:4}),e>=4&&(t.drop={x:6.5,y:1.2,s:.84,yaw:-.06,tilt:.16,ch:{1:1,2:1},chFrom:{1:1},dur:4},t.city={x:19.4,y:-.3,s:.94,yaw:-.16,ch:{1:1},chFrom:{},dur:4,delay:.2}),t},html:`${D_(`Миға шабуыл`,`Карьердің зияны <em>тек сол жерде</em> қала ма?`,1,`fade`)}
  <div class="defn" data-only="1,2,3,4"><p class="kicker">Қоршаған ортаға әсерді бағалау</p><blockquote>${b_.def}</blockquote><p class="law">${b_.law}</p></div>
  <div class="quad" data-only="2,3,4">${b_.impacts.map((e,t)=>`<div class="i${t+1}" data-at="${t+2}"><h3>${e.title}</h3><p>${e.text}</p></div>`).join(``)}</div>
  ${O_(`5`,`Қалай бағалаймыз`,`Бағалау әдістері`)}
  <div class="quad" data-only="5">${b_.ways.map(([e,t])=>`<div><h3>${e}</h3><p>${t}</p></div>`).join(``)}</div>
  ${O_(`6`,`Рет-ретімен`,`Бағалау кезеңдері`)}
  <div class="six" data-only="6">${b_.stages.map((e,t)=>`<div><i>${t+1}</i><p>${e}</p></div>`).join(``)}</div>
  <p class="gate" data-only="6">${b_.gate}</p>`},A_={quarry:{id:`mine`,wide:31,tall:17.5,y:-1.9,table:-11,pose:{yaw:-.08},ch:e=>({1:1,2:e})},water:{id:`drop`,wide:31.5,tall:18,y:-2.55,table:-12.2,pose:{tilt:.17},ch:e=>({1:1,2:e})},city:{id:`city`,wide:30,tall:17,y:.2,table:-7.5,pose:{yaw:-.18,tilt:.05},ch:e=>({1:e})},farm:{id:`carpet`,wide:31.5,tall:17.8,shift:.25,y:-.2,table:-8.2,pose:{yaw:-.24,tilt:.2},ch:e=>({1:1,2:e})},forest:{id:`stump`,wide:31,tall:17.5,y:-.9,table:-8.6,pose:{yaw:-.1},ch:e=>({1:1,2:e,4:e})}},j_=x_.objects.filter(([e])=>A_[e]),M_={site:`quarry`,scores:Object.fromEntries(j_.map(([e])=>[e,x_.parts.map(()=>null)]))};function N_(e){let t=M_.scores[e],n=t.reduce((e,t)=>e+(t??0),0),r=t.filter(e=>e!==null).length,[,i,a]=x_.levels.find(([e])=>n<=e);return{total:n,filled:r,name:i,cls:a}}function P_(e){let t=N_(M_.site);for(let t of e.querySelectorAll(`[data-site]`))t.classList.toggle(`on`,t.dataset.site===M_.site);for(let t of e.querySelectorAll(`[data-score]`)){let[e,n]=t.dataset.score.split(`:`).map(Number);t.classList.toggle(`on`,M_.scores[M_.site][e]===n)}let n=e.querySelector(`.total`);n.className=`total ${t.filled?t.cls:``}`,n.querySelector(`b`).textContent=t.total,n.querySelector(`em`).textContent=t.filled?`әсер деңгейі: ${t.name}`:`балл қойыңыз`,e.querySelector(`.gauge u`).style.width=`${t.total/18*100}%`,e.querySelector(`.gauge`).className=`gauge ${t.filled?t.cls:``}`}var F_={id:`matrix`,title:`Бағалау кестесі`,steps:1,view:()=>{let e=A_[M_.site];return{wide:e.wide,tall:e.tall,y:e.y,shiftX:e.shift??.235,table:e.table,grid:0}},cast:()=>{let e=A_[M_.site];return{[e.id]:{...e.pose,ch:e.ch(N_(M_.site).total/18),dur:1.7}}},html:`<div class="board">
    <p class="kicker">Балдық бағалау</p>
    <h2>Бағалау кестесі</h2>
    <p class="hint">${x_.hint}</p>
    <div class="tabs">${j_.map(([e,t])=>`<button data-site="${e}">${t}</button>`).join(``)}</div>
    <div class="rows">${x_.parts.map((e,t)=>`<span>${e}</span><div>${[0,1,2,3].map(e=>`<button class="v${e}" data-score="${t}:${e}">${e}</button>`).join(``)}</div>`).join(``)}</div>
    <div class="total"><span>Қосынды: <b>0</b> / 18</span><em></em></div>
    <div class="gauge"><u></u></div>
    <p class="note">0–5 — төмен · 6–11 — орташа · 12–18 — жоғары</p>
  </div>`,mount:(e,{refresh:t})=>{e.addEventListener(`click`,n=>{let r=n.target.closest(`button`);if(r){if(r.dataset.site)M_.site=r.dataset.site;else{let[e,t]=r.dataset.score.split(`:`).map(Number);M_.scores[M_.site][e]=M_.scores[M_.site][e]===t?null:t}r.blur(),P_(e),t()}})},show:e=>P_(e)},I_=[[`mine`,-16.2,1.35,.76,.1,0],[`drop`,0,2.05,.7,0,.16],[`city`,16.4,.75,.84,-.14,.04]],L_=S_.minutes*60,R_={left:L_,since:0,running:!1,started:!1,rang:!1},z_=()=>Math.max(0,R_.running?R_.left-(performance.now()-R_.since)/1e3:R_.left);function B_(e){e!==R_.running&&(e?R_.since=performance.now():R_.left=z_(),R_.running=e,R_.started=!0)}function V_(){try{let e=new AudioContext;[523,659,784,1046].forEach((t,n)=>{let r=e.createOscillator(),i=e.createGain(),a=e.currentTime+n*.22;r.frequency.value=t,i.gain.setValueAtTime(1e-4,a),i.gain.exponentialRampToValueAtTime(.22,a+.03),i.gain.exponentialRampToValueAtTime(1e-4,a+1.1),r.connect(i).connect(e.destination),r.start(a),r.stop(a+1.2)})}catch{}}function H_(e){let t=z_(),n=1-t/L_,r=Math.ceil(t);e.querySelector(`.timer b`).textContent=t>0?`${String(Math.floor(r/60)).padStart(2,`0`)}:${String(r%60).padStart(2,`0`)}`:`Уақыт бітті!`;let i=1-n;e.querySelector(`.sun`).setAttribute(`transform`,`translate(${i*i*30+2*i*n*360+n*n*690} ${i*i*150+2*i*n*-112+n*n*150})`),e.querySelector(`.past`).style.strokeDashoffset=String(1-n),e.querySelector(`.timer`).classList.toggle(`late`,t<60),e.querySelector(`[data-t=toggle]`).textContent=R_.running?`Тоқтату`:R_.started?`Жалғастыру`:`Бастау`,t<=0&&R_.running&&(B_(!1),R_.rang||(R_.rang=!0,V_()))}var U_={id:`groups`,title:`Топтық жұмыс`,steps:2,view:{wide:52,tall:29,y:1.5,shiftX:0,table:-9.5,grid:0,lab:69.5},cast:()=>Object.fromEntries(I_.map(([e,t,n,r,i,a],o)=>[e,{x:t,y:n,s:r,yaw:i,tilt:a,ch:{1:e===`city`?0:1},delay:.1+o*.15,label:{text:S_.list[o].what,note:S_.list[o].name}}])),html:`${O_(`0`,`${S_.minutes} минут`,`Топтық жұмыс`)}
  <div class="timer" data-only="1">
    <svg viewBox="0 0 720 160" aria-hidden="true">
      <path class="way" d="M30 150 Q360 -112 690 150" />
      <path class="past" pathLength="1" d="M30 150 Q360 -112 690 150" />
      <g class="sun"><circle r="27" class="halo" /><circle r="17" /></g>
    </svg>
    <b></b>
    <div><button data-t="toggle"></button><button data-t="reset">Қайта</button></div>
  </div>
  <div class="quad tasks">${S_.tasks.map((e,t)=>`<div><i>${t+1}</i><p>${e}</p></div>`).join(``)}</div>`,mount:e=>{e.querySelector(`.timer`).addEventListener(`click`,t=>{let n=t.target.closest(`button`);n&&(n.dataset.t===`reset`?Object.assign(R_,{left:L_,running:!1,started:!1,rang:!1}):z_()>0&&B_(!R_.running),n.blur(),H_(e))})},show:(e,t)=>{t===1&&!R_.started&&B_(!0),H_(e)},tick:e=>H_(e)},W_=[[`stump`,-22.4,-.2,.72,`Орман`],[`sunwind`,-11.5,-1.5,.95,`Жел мен күн`],[`drop`,-.2,1,.7,`Бөген`],[`mine`,11.1,.4,.76,`Карьер`],[`carpet`,22.4,-.9,.84,`Егістік`]],G_=[[`quarry`,`mine`],[`wind`,`sunwind`],[`forest`,`stump`],[`water`,`drop`],[`farm`,`carpet`]].map(([e,t])=>({id:t,q:C_.find(t=>t.a===e).q})),K_={id:`test`,title:`Тест`,steps:G_.length*2,view:{wide:57,tall:28,y:.6,shiftX:0,table:-9.5,grid:.5,lab:74},cast:e=>{let t=Math.floor(e/2),n=e%2==1;return Object.fromEntries(W_.map(([e,r,i,a,o],s)=>{let c=G_.findIndex(t=>t.id===e),l=n&&c===t,u=c<t||l;return[e,{x:r,y:i+(l?1.5:0),s:a*(l?1.2:1),yaw:E_(r,e===`carpet`?-.2:-.05),tilt:e===`carpet`?.16:e===`drop`?.1:0,alive:+!!u,ch:{1:+!!l},delay:.05+s*.07,label:{num:s+1,text:u?o:`?`}}]}))},html:G_.map((e,t)=>`<div class="head quiz" data-only="${t*2},${t*2+1}"><p class="kicker">Сұрақ ${t+1} / ${G_.length}</p><h2>${e.q}</h2></div>`).join(``)},q_=w_.criteria.map(()=>S_.list.map(()=>!1));function J_(e){for(let t of e.querySelectorAll(`[data-mark]`)){let[e,n]=t.dataset.mark.split(`:`).map(Number);t.classList.toggle(`on`,q_[e][n]),t.textContent=q_[e][n]?`✓`:``}e.querySelectorAll(`[data-sum]`).forEach((e,t)=>e.textContent=q_.reduce((e,n)=>e+ +!!n[t],0))}var Y_=[[`balloon3`,-10.8,`ұғым`],[`balloon2`,0,`мысал`],[`balloon1`,10.8,`сұрақ`]],X_={id:`marks`,title:`Бағалау · 3-2-1`,steps:4,flow:[[0],[1,2,3]],gap:.8,view:e=>({wide:36,tall:21,y:4.1,shiftX:0,table:-7,grid:0,lab:76}),cast:e=>Object.fromEntries(Y_.slice(0,e).map(([e,t,n],r)=>[e,{x:t,y:-.9+[.4,0,-.35][r],s:.9,yaw:.3*(r-1),label:{text:`${w_.reflection[r][0]} ${n}`,note:w_.reflection[r][1]}}])),html:`<div class="sheetmarks" data-only="0">
    <p class="kicker">Бағалау</p>
    <h2>Критерийлер</h2>
    <div class="table">
      <span></span>${S_.list.map(e=>`<em>${e.name}</em>`).join(``)}
      ${w_.criteria.map((e,t)=>`<span>${e}</span>${S_.list.map((e,n)=>`<button data-mark="${t}:${n}"></button>`).join(``)}`).join(``)}
      <span class="sum">барлығы</span>${S_.list.map(()=>`<b data-sum></b>`).join(``)}
    </div>
  </div>
  ${O_(`1,2,3`,`Кері байланыс`,`3 · 2 · 1`)}`,mount:e=>{e.addEventListener(`click`,t=>{let n=t.target.closest(`[data-mark]`);if(!n)return;let[r,i]=n.dataset.mark.split(`:`).map(Number);q_[r][i]=!q_[r][i],n.blur(),J_(e)})},show:e=>J_(e)},Z_=[[`stump`,-7.4,7.2],[`drop`,7.8,7.9],[`carpet`,-8.2,-3],[`mine`,8.3,-2.4]],Q_={id:`finale`,title:`Қорытынды`,steps:3,view:e=>e<2?{wide:45,tall:27,y:1.1,shiftX:.215,table:-13,grid:0}:{wide:40,tall:26,y:2.2,shiftX:0,table:-15,grid:0},cast:e=>{let t={island:{y:e<2?-.6:-2.6,s:e===0?.5:e===1?.78:.82,ch:e>0?{2:1}:{},dur:4}};for(let[n,[r,i,a]]of Z_.entries())e===0&&(t[r]={x:i,y:a,s:.36,yaw:E_(i),tilt:r===`carpet`?.2:0,delay:.2+n*.15,enter:`pop`}),e===1&&(t[r]={x:0,y:-.6,s:.02,enter:`pop`});return t},html:`<div class="panel" data-only="0">
    <p class="kicker">Қорытынды</p>
    <h2>Бүгін білдік</h2>
    <ol class="sums">${T_.lines.map(e=>`<li>${e}</li>`).join(``)}</ol>
  </div>
  <div class="panel" data-only="1">
    <p class="kicker">Үй тапсырмасы</p>
    <h2>Үйге</h2>
    <p class="home">${T_.homework}</p>
  </div>
  <div class="head thanks" data-only="2"><p class="kicker">Табиғатты ұтымды пайдаланайық</p><h2>${T_.thanks}</h2></div>`},$_=13.75,ev=(e,t=0)=>Math.atan2(-e,90)*.55+t,tv={title:{wide:40.5,tall:24.8,y:-2.75,shiftX:.168,table:-15.6,grid:0},ask:{grid:.85},row:{grid:0}},nv={id:`title`,title:`Мұқаба`,steps:1,view:tv.title,cast:()=>({island:{enter:`drop`}}),html:`<div class="cover">
    <p class="kicker">Ашық сабақ · География</p>
    <h1><span>Табиғатты</span><span>пайдалану</span><span>түрлері</span></h1>
    <p class="sub">Табиғатты пайдалану түрлерінің<br><b>қоршаған ортаға әсерін бағалау</b></p>
    <dl><div><dt>Педагог</dt><dd>Онгарбаева А.С.</dd></div><div><dt>Топ</dt><dd>БҚ2504</dd></div></dl>
    <p class="school">«Astana IT University» колледжі</p>
  </div>`},rv=(e,t,n=1,r=``)=>`<header class="ask ${r}" data-up="${n}"><p>${e}</p><h1>${t}</h1></header>`,iv=[[`stump`,-1.49,0,.08,`Орман шаруашылығы`,{}],[`drop`,-.5,1.55,0,`Су шаруашылығы`,{}],[`carpet`,.52,-1.55,-.2,`Егіншілік`,{tilt:.15,s:1.08}],[`mine`,1.5,.95,.02,`Тау-кен өндіру`,{}]],av=(e=()=>({}))=>Object.fromEntries(iv.map(([t,n,r,i,a,o],s)=>{let c=n*$_;return[t,{x:c,y:r,yaw:ev(c,i),delay:.15+s*.13,label:{num:s+1,text:a},...o,...e(t,s)}]})),ov={id:`storm`,title:`Миға шабуыл`,steps:2,view:e=>e?tv.row:tv.ask,cast:e=>e?av():{},html:rv(`Миға шабуыл`,`Табиғатты пайдаланудың <em>қандай түрлерін</em> білесіңдер?`)},sv=[`биіктіктер мен ойпаттар`,`өзен, бөген, арық`,`орман, егістік, жайылым`,`жол, қала, бөгет, карьер`],cv={y:-8.2,s:.86,yaw:-.16,tilt:.1},lv={x:0,y:-.9,z:0,s:1,yaw:-.07,tilt:.5},uv={wide:42,tall:23,y:0,el:36,shiftX:.205,table:-13.5,grid:0},dv=e=>{let t=rg[e]*cv.s,n=t*Math.sin(cv.tilt);return{x:n*Math.sin(cv.yaw),y:cv.y+t*Math.cos(cv.tilt),z:n*Math.cos(cv.yaw),s:cv.s,yaw:cv.yaw-1.25,tilt:cv.tilt}},fv=(e,t,n=lg(e,t)+.2)=>[e,n,t*ng],pv=[{tone:`#a9713c`,what:`биіктіктер мен ойпаттар`,use:`Бұл қабаттан судың қайда ағатыны мен тік беткейлер көрінеді: сел мен көшкін қаупін бағалауға болады.`,marks:[[`таулар`,fv(-4.7,-6.3)],[`өзен аңғары`,fv(-.85,6.7)],[`қазаншұңқыр`,fv(4.95,4.35)],[`жазық`,fv(-5.6,4.3)]]},{tone:`#1789b8`,what:`өзендер, су қоймасы, көлдер, арықтар`,use:`Су тасқынын болжау мен су қорын есепке алу осы қабатқа сүйенеді.`,marks:[[`су қоймасы`,fv(-.6,-4.2,.15)],[`өзен`,fv(-.1,4.7,.15)],[`арық`,fv(-4.5,3.2,.2)],[`көл`,fv(-7.4,.2,.15)]]},{tone:`#4f8a2c`,what:`орман, егістік, жайылым`,use:`Ғарыштық суреттермен салыстырып, орман өртін, кесілген аумақтарды және тозған жерді табады.`,marks:[[`орман`,fv(-5.4,-2.2,1.1)],[`бидай алқабы`,fv(-6.5,3.6,.35)],[`жыртылған жер`,fv(-2.6,6.3,.25)],[`бұталар`,fv(6.6,.3,.4)]]},{tone:`#c4532f`,what:`қала, жол, бөгет, карьер`,use:`Жаңа жол мен құрылысты жоспарлағанда және ластану көзінің елді мекенге қашықтығын өлшегенде керек.`,marks:[[`қала`,fv(5.4,-4.6,1.5)],[`бөгет`,fv(-.6,-2.3,.6)],[`карьер`,fv(4.95,4.35,.2)],[`ауыл`,fv(-6.4,1.4,1)]]}],mv={id:`gis`,title:`ГАЖ`,steps:8,flow:[[0],[1,2],[3]],gap:2.6,view:e=>e>3?uv:{wide:52,tall:32,y:0,shiftX:.105,table:-15.4,grid:0},cast:e=>e===0?{}:e>3?{[`map${e-4}`]:{...lv,from:dv(e-4),enter:`slide`}}:{gis:{...cv,y:e===1?-2.6:cv.y,s:e===1?1:cv.s,ch:e>1?{1:1}:{},dur:3.2}},pins:[...m_.layers.map((e,t)=>({obj:`gis`,at:[10.1,rg[t]+(t?0:-.4),2.2*ng],column:.79,only:`2,3`,text:e,note:sv[t],noteAt:2})),...pv.flatMap((e,t)=>e.marks.map(([e,n])=>({obj:`map${t}`,at:n,side:`up plate`,only:`${4+t}`,text:e})))],spots:m_.layers.map((e,t)=>{let n=2.62,r=bp(n)*.93;return{obj:`gis`,at:[Math.cos(n)*r,t?rg[t]+.35:.6,Math.sin(n)*r*ng],on:3,to:4+t,title:e}}),html:`${rv(`Миға шабуыл`,`ГАЖ-дың маңызы неде? <em>Ол қайда</em> қолданылады?`,1,`fade`)}
  <div class="panel narrow" data-only="1,2,3">
    <p class="kicker">Геоақпараттық жүйе</p>
    <h2>ГАЖ</h2>
    <p class="res" data-at="2">${m_.def}</p>
    <ul class="facts plain">${m_.uses.map(e=>`<li data-at="3"><b>${e}</b></li>`).join(``)}</ul>
  </div>
  <div class="veil" data-only="4,5,6,7"></div>
  ${pv.map((e,t)=>`<div class="zoom tinted" data-only="${4+t}" style="--tone:${e.tone}">
    <p class="kicker">ГАЖ қабаты · ${t+1}/4</p>
    <i>${m_.layers[t]}</i><b>${e.what}</b><small>${e.use}</small>
  </div>`).join(``)}`},hv=[`Түсінік`,`Бағалау әдістері`,`Экологиялық мәдениет`],gv={id:`goals`,title:`Мақсат`,steps:5,flow:[[0,1,2,3],[4]],gap:{1:1.8,2:2.8,3:2.8},view:{wide:39,tall:19,y:.9,shiftX:.212,table:-7.5,grid:0},cast:e=>({goals:{y:-.7,tilt:.33,yaw:-.14,ch:{1:+(e>=1),2:+(e>=2),3:+(e>=3)}}}),pins:bg.map(([e,t],n)=>({obj:`goals`,at:[e,vg(e,t)+2.65,t],from:n+1,side:`up`,text:hv[n]})),html:`<div class="panel swap">
    <div data-only="0,1,2,3">
      <p class="kicker">Бүгінгі сабақ</p>
      <h2>Мақсаты</h2>
      <ol class="aims">${h_.goals.map((e,t)=>`<li data-at="${t+1}"><i>${t+1}</i><b>${e}</b></li>`).join(``)}</ol>
    </div>
    <div data-only="4">
      <p class="kicker">Сабақ соңында білім алушы</p>
      <h2>Нәтижесі</h2>
      <ul class="facts plain">${h_.results.map(e=>`<li><b>${e}</b></li>`).join(``)}</ul>
    </div>
  </div>`},_v={id:`resources`,title:`Ресурстар`,steps:5,flow:[[0],[1,2,3,4]],gap:{2:1.9,3:2.8,4:2.8},view:{wide:36,tall:20,y:2.5,shiftX:0,table:-7,grid:0},cast:e=>e===0?{}:{sunwind:{x:-12,ch:{1:+(e>=2)},delay:.1},dome:{x:0,ch:{1:+(e>=3)},delay:.3},hourglass:{x:12,ch:{1:+(e>=4)},dur:7,delay:.5}},html:`${rv(`Ойланайық`,g_.q.replace(`таусыла ма?`,`<em>таусыла ма?</em>`))}
  <div class="trio">${g_.groups.map((e,t)=>`<div class="t${t+1}" data-at="${t+2}"><h3>${e.title}</h3><p>${e.text}</p></div>`).join(``)}</div>`},vv=[[`globe`,-13.9,.9,`Жаһандық`,`бүкіл Жер шары`],[`kz`,-4.7,.2,`Ұлттық`,`Қазақстан`],[`region`,4.8,.7,`Өңірлік`,`облыс, алқап`],[`village`,14.1,.7,`Жергілікті`,`ауыл, аудан`]],yv=[null,[0,2.2,2.7],[1,.3,-1],[1.95,.6,-2]],bv=e=>Object.fromEntries(vv.slice(0,e+1).map(([t,n,r,i,a],o)=>[t,{x:n,y:r,s:o===e?1.08:.86,from:o?{x:vv[o-1][1]+yv[o][0]*.86,y:vv[o-1][2]+yv[o][1]*.86,z:yv[o][2]*.86,s:.08}:null,enter:o?`pop`:`rise`,dur:1.4,label:{num:o+1,text:i,note:a}}])),xv=()=>Object.fromEntries([`stump`,`drop`,`carpet`,`mine`].map((e,t)=>{let n=(t-1.5)*12.4;return[e,{x:n,y:[-2.6,-1.2,-3.1,-1.7][t],s:.6,yaw:ev(n,[.08,0,-.2,.02][t]),tilt:t===2?.15:0,delay:.1+t*.1}]})),Sv={id:`types`,title:`Түрлері`,steps:8,flow:[[0],[1,2],[3,4,5,6],[7]],gap:{2:3.2,4:2.2,5:2.2,6:2.2},view:e=>e<3?{wide:54,tall:30,y:4.9,shiftX:0,table:-8,grid:0}:e<7?{wide:40.5,tall:22,y:1.5,shiftX:0,table:-7,grid:0,lab:74}:{wide:22.5,tall:16.4,y:.9,shiftX:0,table:-6,grid:0},cast:e=>e===0?{}:e<3?xv():e<7?bv(e-3):{access:{y:.1,tilt:.12}},html:`${rv(`Миға шабуыл`,`Табиғатты пайдалану <em>дегеніміз не?</em>`,1,`fade`)}
  <div class="defn" data-only="1,2">
    <p class="kicker">Анықтама</p>
    <blockquote>${__.def}</blockquote>
    <div class="rows">${__.rows.slice(0,2).map(([e,t])=>`<div data-at="2"><i>${e}</i><b>${t}</b></div>`).join(``)}</div>
  </div>
  <div class="head" data-only="3,4,5,6"><p class="kicker">Табиғатты пайдалану түрлері</p><h2>Аумақтық: кең ауқымнан жақынға</h2></div>
  <div class="head" data-only="7"><p class="kicker">Пайдалану құқығы бойынша</p><h2>Кімге және қалай рұқсат?</h2></div>
  <div class="duo" data-only="7">${__.access.map(([e,t],n)=>`<div class="t${n+1}"><h3>${e}</h3><p>${t}</p></div>`).join(``)}</div>`};function Cv(e,t,n,{at:r,r:i,wide:a,el:o=33,az:s=0,lift:c=[0,0,0]}){let l=t.tilt??0,u=t.yaw??0,d=r[1]*Math.cos(l)-r[2]*Math.sin(l),f=r[1]*Math.sin(l)+r[2]*Math.cos(l);return{wide:a,tall:a*.5,el:o,az:s,shiftX:n.shiftX??.2,table:n.table,grid:0,x:r[0]*Math.cos(u)+f*Math.sin(u)+c[0],y:d+c[1],z:-r[0]*Math.sin(u)+f*Math.cos(u)+c[2],focus:{obj:e,at:r,r:i}}}var wv=({key:e,id:t,no:n,name:r,res:i,rows:a,notes:o,whole:s,near:c,pose:l,states:u,marks:d,slow:f=5})=>{let p=r.replace(`<br>`,` `),m=[[1,`plus`,`Пайдасы`],[2,`minus`,`Зияны`],[4,`way`,`Ұтымды жол`]];return{id:`c-${e}`,title:p,steps:5,flow:[[0,1],[2],[3]],gap:1.9,view:e=>c[e]??s,cast:e=>({[t]:{...l,ch:u[Math.min(e,3)],dur:e===2?f:2.8}}),spots:m.map(([e,,n],r)=>({obj:t,at:d[r],on:3,to:e,title:n})),html:`<div class="veil" data-only="1,2,4"></div>
    <div class="panel" data-only="0,3">
      <p class="kicker">Табиғатты пайдалану · ${n}/4</p>
      <h2>${r}</h2>
      <p class="res">${i}</p>
      <ul class="three">
        <li class="plus" data-at="1"><i>Пайдасы</i><b>${a[0]}</b></li>
        <li class="minus" data-at="2"><i>Зияны</i><b>${a[1]}</b></li>
        <li class="way" data-at="3"><i>Ұтымды жол</i><b>${a[2]}</b></li>
      </ul>
    </div>
    ${m.map(([e,t,n],r)=>`<div class="zoom ${t}" data-only="${e}">
      <p class="kicker">${p}</p>
      <i>${n}</i><b>${a[r]}</b><small>${o[r]}</small>
    </div>`).join(``)}`}},Tv={pose:{yaw:-.1},whole:{wide:25.5,tall:16.4,y:-.9,table:-8.6,shiftX:.2,grid:0}},Ev=e=>Cv(`stump`,Tv.pose,Tv.whole,e),Dv=wv({key:`stump`,id:`stump`,no:1,name:`Орман<br>шаруашылығы`,res:`Ресурс: орман — қалпына келетін`,...Tv,rows:[`сүрек, таза ауа, топырақ пен суды қорғау`,`шамадан тыс кесу мен өрт: эрозия күшейеді, жануарлардың мекені азаяды`,`қайта отырғызу, санитарлық кесу`],notes:[`Кесілген ағаш тақтайға айналады: одан үй мен жиһаз жасалады, қағаз өндіріледі.`,`Орман жанып, шамадан тыс кесілгенде аңдар мекенінен айырылады, ал жаңбыр топырақты шайып әкетеді.`,`Кесілген жерге жас көшет отырғызылады, ал қураған және ауру ағаштар таңдап кесіледі.`],states:[{},{1:1},{1:1,2:1,4:1},{2:1,3:1}],near:{1:Ev({at:[1.1,.35,1.35],r:[2.6,2,2.4],wide:8,el:37,az:-5}),2:Ev({at:[-.6,.35,-1.1],r:[3.6,2.8,2.7],wide:10.8,el:39,az:-10,lift:[0,.2,0]}),4:Ev({at:[-2.15,.35,.3],r:[2.7,2,2.6],wide:8.6,el:40,az:-4})},marks:[[1.5,.9,.4],[.1,1.5,-2.2],[-2.3,1,.2]]}),Ov={pose:{tilt:.17},whole:{wide:24.6,tall:17.4,y:-2.55,table:-12.2,shiftX:.2,grid:0}},kv=e=>Cv(`drop`,Ov.pose,Ov.whole,e),Av=wv({key:`drop`,id:`drop`,no:2,name:`Су<br>шаруашылығы`,res:`Ресурс: су — қалпына келетін`,...Ov,rows:[`электр энергиясы, егістікті суару, су қоры`,`жерді су басады, балықтың жолы кесіледі, төменгі ағыста су азаяды`,`балық өткелі, суды үнемдеп пайдалану`],notes:[`Бөгеттен құлаған су турбинаны айналдырады, ал ток сым арқылы елге тарайды.`,`Бөгет үстіндегі үйлерді су басады, ал төменде өзен тартылып, балық жоғары өте алмайды.`,`Балық баспалдақпен жоғары көтеріледі, ал егістікте су әр өсімдіктің түбіне тамшылап барады.`],states:[{},{1:1,5:1},{1:1,2:1},{1:1,3:1}],near:{1:kv({at:[2.1,.35,.45],r:[2.1,1.6,1.9],wide:6.6,el:37,az:-4}),2:kv({at:[1.05,.2,-.3],r:[3.45,2.4,3.9],wide:11.4,el:43,az:-8}),4:kv({at:[-1.7,.2,1.65],r:[1.95,1.6,2.7],wide:7.5,el:43,az:12})},marks:[[2.15,1,.85],[.35,-.1,1.9],[-1.65,.8,.9]]}),jv={pose:{tilt:.2,yaw:-.24},whole:{wide:25,tall:14.6,y:-.2,table:-8.2,shiftX:.2,grid:0}},Mv=e=>Cv(`carpet`,jv.pose,jv.whole,e),Nv=wv({key:`carpet`,id:`carpet`,no:3,name:`Егіншілік`,res:`Ресурс: топырақ пен су; топырақ өте баяу қалпына келеді`,...jv,rows:[`азық-түлік, мал азығы, жұмыс орны`,`топырақ эрозиясы мен тұздануы, тыңайтқыш пен улы химикаттар`,`ауыспалы егіс, тамшылатып суару`],notes:[`Комбайн астықты жинап, бірден тіркемеге төгеді: бұл — нан да, малға азық та.`,`Жел мен су құнарлы қабатты ұшырып-шайып әкетеді, жерге тұз шығады, химикаттар арыққа түседі.`,`Дақылдар жыл сайын орын ауыстырады, ал су тікелей тамырға тамшылап беріледі.`],states:[{},{1:1},{1:1,2:1},{1:1,3:1}],near:{1:Mv({at:[-3,.6,1.9],r:[2.85,1.9,1.95],wide:8.2,el:39,az:-8}),2:Mv({at:[-2.15,.15,-1.2],r:[3.75,1.8,2.5],wide:10.8,el:45,az:-6}),4:Mv({at:[-.5,.35,.15],r:[4.4,2.2,3.8],wide:12.6,el:46,az:-2})},marks:[[-2.9,1.5,1.8],[-4.35,.7,-1.95],[1.3,.9,1.8]]}),Pv=wv({key:`mine`,id:`mine`,no:4,name:`Тау-кен<br>өндіру`,res:`Ресурс: көмір, кен — қалпына келмейтін`,whole:{wide:25.5,tall:17,y:-1.9,table:-11,shiftX:.2,grid:0},pose:{yaw:-.08},slow:5.5,rows:[`отын мен шикізат, жұмыс орны`,`жер бедері бұзылады, шаң көтеріледі, жер асты суының деңгейі төмендейді`,`жерді қалпына келтіру (рекультивация), шаңды басу`],notes:[`Кеншілер тереңнен көмір мен кенді қазып, жер бетіне шығарады.`,`Қызыл үзік сызық — жер асты суының бұрынғы деңгейі.`,`Карьер орны көлге айналады, жағалауға ағаш отырғызылады, су себетін көлік шаңды басады.`],states:[{},{1:1},{1:1,2:1},{1:1,3:1}],near:{1:{wide:9.8,tall:4.9,x:.55,y:-2.62,z:2.7,el:7,shiftX:.2,table:-11,grid:0,focus:{obj:`mine`,at:[.6,-2.65,2.6],r:[3.35,2.1,1.9]}},2:{wide:10.8,tall:6.4,x:2.55,y:-.85,z:.6,el:34,az:-11,shiftX:.2,table:-11,grid:0,focus:{obj:`mine`,at:[2.8,-.85,.5],r:[2.9,2.6,3.7]}},4:{wide:11,tall:6.2,x:2.1,y:-.55,z:-.3,el:37,shiftX:.2,table:-11,grid:0,focus:{obj:`mine`,at:[2.1,-.6,-.2],r:[3.5,2.4,3.4]}}},marks:[[-.15,-2.35,2.8],[3.85,-1.3,2.8],[2,-.55,-1]]}),Fv={pose:{yaw:-.2},whole:{wide:31,tall:15.4,y:-2.4,shiftX:.115,table:-10.4,grid:0}},Iv=e=>Cv(`core`,Fv.pose,{shiftX:.205,table:-10.4},e),Lv=[{name:`Жер асты суы`,tone:`#1789b8`,what:`ауыз су мен суару көзі`,use:`Шамадан тыс сорылса, су деңгейі төмендеп (қызыл сызық), құдықтар тартылады. Сорылатын мөлшерді бақылау керек.`,view:Iv({at:[-.9,.86,2.8],r:[2.35,2.45,1.95],wide:9.1,el:15,az:-6}),spot:[-1.95,Qh(2,-1.95).y+.05,2.9]},{name:`Мұнай мен газ`,tone:`#c67d12`,what:`отын және химия өнеркәсібінің шикізаты`,use:`Төгілген мұнай топырақ пен суды ластайды, ал ілеспе газды жағу ауаны бүлдіреді. Газды да пайдаға асыру керек.`,view:Iv({at:[1.35,.55,2.8],r:[2.2,3.35,1.85],wide:11.4,el:15,az:-6}),spot:[1.15,Qh(3,1.15).y,3.05]},{name:`Көмір`,tone:`#3a353d`,what:`электр, жылу және металл балқыту отыны`,use:`Қазылған қуыстар опырылып, жер шөгуі мүмкін, ал көмір жанғанда түтін мен көмірқышқыл газы шығады.`,view:Iv({at:[-.9,-2.8,2.95],r:[2.25,1.15,1.3],wide:6.8,el:17,az:-7}),spot:[-1.9,Qh(4,-1.9).y+.2,2.95]},{name:`Кен`,tone:`#c4532f`,what:`темір, мыс, алтын және басқа металдар`,use:`Бос жыныс үйінділері жерді алып жатады, ауыр металдар суға өтуі мүмкін. Кенді толық пайдаланып, металды қайта өңдеу керек.`,view:Iv({at:[.25,-6.6,2.95],r:[2.1,1.05,1.3],wide:6.8,el:17,az:-7}),spot:[.1,Qh(7,.1).y+.3,2.95]}],Rv={id:`core`,title:`Жер қойнауы`,steps:8,flow:[[0],[1,2,3]],gap:2.4,view:e=>e>3?Lv[e-4].view:Fv.whole,cast:e=>({core:{...Fv.pose,ch:e>3?{1:1,2:1,[e-1]:1}:[{},{1:1},{1:1,2:1},{1:1,2:1}][e],dur:e>3?2.4:void 0}}),pins:Kh.map(([e],t)=>({obj:`core`,at:[Uh-.1,Yh(t)+Jh(t),1.7],column:.815,only:`1,2,3`,text:e,note:t===2?`жер асты суы`:t===3?`мұнай мен газ`:t===7?`кен`:null,noteAt:t===2?1:2})),spots:Lv.map((e,t)=>({obj:`core`,at:e.spot,on:3,to:4+t,title:e.name})),html:`<div class="panel" data-only="0,1,2,3">
    <p class="kicker">Жер қойнауын пайдалану</p>
    <h2>Жер қойнауы</h2>
    <p class="res">${v_.text}</p>
    <ul class="facts">${v_.facts.map(([e,t])=>`<li data-at="3"><i>${e}</i><b>${t}</b></li>`).join(``)}</ul>
  </div>
  <div class="veil" data-only="4,5,6,7"></div>
  ${Lv.map((e,t)=>`<div class="zoom tinted" data-only="${4+t}" style="--tone:${e.tone}">
    <p class="kicker">Жер қойнауы · ${t+1}/4</p>
    <i>${e.name}</i><b>${e.what}</b><small>${e.use}</small>
  </div>`).join(``)}`},zv=(e,t,n,r,i)=>`<div class="fate ${e}" data-at="${t}">
    <h3>${n}</h3><p>${r}</p><ul>${i.map(e=>`<li>${e}</li>`).join(``)}</ul>
  </div>`,Bv=[nv,ov,mv,gv,_v,Sv,Dv,Av,Nv,Pv,Rv,{id:`futures`,title:`Ұтымды және ұтымсыз`,steps:4,flow:[[0],[1,2],[3]],gap:4.5,view:e=>({wide:42,tall:27,y:e===0?2.6:e<3?-6.4:-2.8,shiftX:0,table:e===0?-16:-48,grid:0}),cast:e=>{if(e===0)return{island:{y:-3.4,s:.74}};let t=e<3?10.4:14.2,n=e<3?.56:.4;return{twin:{x:-t,y:-.4,s:n,ch:{1:1},enter:`pop`,dur:3.4},island:{x:t,y:-.4,s:n,ch:e>1?{2:1}:{},dur:3.4}}},html:`<header class="ask" data-up="0"><p>Табиғатты пайдалану</p><h1>Аумақ қазір осындай. Оны әрі қарай <em>қалай пайдаланамыз?</em></h1></header>
  <div class="fates" data-only="1,2">
    ${zv(`bad`,1,`Ұтымсыз`,y_.bad.text,y_.bad.items)}
    ${zv(`good`,2,`Ұтымды`,y_.good.text,y_.good.items)}
  </div>
  <div class="creed" data-at="3">
    <p class="kicker">Ұтымды пайдалану қағидалары</p>
    <ol>${y_.principles.map(e=>`<li>${e}</li>`).join(``)}</ol>
    <blockquote>${y_.odum}</blockquote>
  </div>`},k_,F_,U_,K_,X_,Q_],Vv=new URLSearchParams(location.search),Hv=Vv.has(`still`),Uv=e=>document.getElementById(e),Wv=()=>new Promise(e=>requestAnimationFrame(()=>setTimeout(e,0)));await Promise.all([`600 64px "Cormorant Garamond"`,`400 16px "PT Mono"`,`600 24px "Golos Text"`,`400 24px "Golos Text"`].map(e=>document.fonts.load(e,`Қазақ тілі Әә Ғғ Ңң Өө Ұұ Үү Һһ Іі Abc 123`)));var Gv=Uv(`c`),Kv=new bu({canvas:Gv,antialias:!1,powerPreference:`high-performance`});Kv.shadowMap.enabled=!0,Kv.shadowMap.type=1,Kv.shadowMap.autoUpdate=!1;var qv=new Vn;qv.environment=ku(Kv),qv.environmentIntensity=.36;var Jv=new Go(`#ffe2b8`,3.5);Jv.castShadow=!0,Jv.shadow.mapSize.set(4096,4096),Jv.shadow.bias=-25e-5,Jv.shadow.normalBias=.028,Jv.shadow.radius=2.2;var Yv=new Go(`#ffd9b4`,.95);Yv.position.set(.55,-.42,.72),qv.add(Jv,Jv.target,Yv,new Ao(`#c4dcff`,`#8d7556`,1.25));var Xv=new Ho(19,16/9,20,260),Zv=qf(Kv,qv,Xv),Qv=mp({renderer:Kv,scene:qv,camera:Xv,pipeline:Zv,catalog:p_,sun:Jv,names:Uv(`names`)}),$v=Bv.map(e=>{let t=document.createElement(`section`);return t.className=`sheet`,t.id=`sl-${e.id}`,t.innerHTML=e.html??``,Uv(`sheets`).append(t),e.pins?.forEach(e=>{let n=document.createElement(`div`);n.className=`pin ${e.side??`right`}`,e.only?n.dataset.only=e.only:n.dataset.at=e.from??0,n.innerHTML=`<u></u><div><b>${e.text}</b>${e.note?`<small data-at="${e.noteAt??e.from??0}">${e.note}</small>`:``}</div>`,t.append(n),e.el=n}),e.spots?.forEach(e=>{let n=document.createElement(`button`);n.type=`button`,n.className=`spot`,n.title=e.title,n.dataset.only=e.on,n.innerHTML=`<i>+</i>`,n.addEventListener(`click`,()=>{n.blur(),Sy(e.to)}),t.append(n),e.el=n}),e.mount?.(t,{refresh:wy}),t}),ey=e=>e.split(`,`).map(Number);function ty(e,t){for(let n of e.querySelectorAll(`[data-at]`))n.classList.toggle(`in`,t>=Number(n.dataset.at));for(let n of e.querySelectorAll(`[data-only]`))n.classList.toggle(`in`,ey(n.dataset.only).includes(t));for(let n of e.querySelectorAll(`[data-up]`))n.classList.toggle(`up`,t>=Number(n.dataset.up));e.dataset.step=t}var ny=new R;function ry(e){for(let t of e.pins??[]){let e=Qv.things.get(t.obj);if(!e?.built)continue;e.group.updateMatrixWorld(),ny.set(...t.at).applyMatrix4(e.group.matrixWorld).project(Xv);let n=(ny.x*.5+.5)*Oy,r=(.5-ny.y*.5)*ky;t.el.style.transform=`translate(${n}px, ${r}px)`,t.column&&t.el.style.setProperty(`--reach`,`${Math.max(12,t.column*Oy-n)}px`)}for(let t of e.spots??[]){let e=Qv.things.get(t.obj);e?.built&&(e.group.updateMatrixWorld(),ny.set(...t.at).applyMatrix4(e.group.matrixWorld).project(Xv),t.el.style.left=`${(ny.x*.5+.5)*Oy}px`,t.el.style.top=`${(.5-ny.y*.5)*ky}px`)}}function iy(){let e=_y.now,t=e.fobj&&Qv.things.get(e.fobj);if(!t?.built||e.fk<.001)return Zv.focus.value.set(0,0,0,0);t.group.updateMatrixWorld(),ny.set(e.fx,e.fy,e.fz).applyMatrix4(t.group.matrixWorld),Zv.focus.value.set(ny.x,ny.y,ny.z,e.fk),Zv.focusR.value.set(e.frx,e.fry,e.frz).multiplyScalar(t.group.scale.x)}var ay=0,oy=0,sy=0,cy=[],ly=0,uy=null,dy=e=>e.flow?e.flow.flat().map(e=>[e]):Array.from({length:e.steps},(e,t)=>[t]),fy=(e,t)=>(typeof e.gap==`number`?e.gap:e.gap?.[t])??2.2,py={wide:55.5,tall:24,y:.7,shiftX:0,table:-9.5,grid:0,lab:86.4,x:0,z:0,el:33,az:0,fk:0,fx:0,fy:0,fz:0,frx:1,fry:1,frz:1,fobj:``},my=[`fx`,`fy`,`fz`,`frx`,`fry`,`frz`,`fobj`];function hy(e,t){let{focus:n,...r}=(typeof e.view==`function`?e.view(t):e.view)??{},i={...py,...r};return n&&Object.assign(i,{fk:1,fobj:n.obj,fx:n.at[0],fy:n.at[1],fz:n.at[2],frx:n.r[0],fry:n.r[1],frz:n.r[2]}),i}var gy=hy(Bv[0],0),_y={from:{...gy},to:gy,t:1,now:{...gy}};function vy(e,t,n){let r={..._y.now};if(t&&(r.fk=0),r.fk<.01)for(let t of my)r[t]=e[t];else if(!e.fk)for(let t of my)e[t]=r[t];_y.from=r,_y.to=e,_y.t=+!!n,n&&(_y.now={...e})}function yy(e,t=0,n=!1){e=Math.min(Bv.length-1,Math.max(0,e));let r=Bv[e];t=Math.min(r.steps-1,Math.max(0,t));let i=e!==ay;Qv.arrange(r.cast?.(t)??{},n);let a=hy(r,t);vy(a,i,n),document.documentElement.style.setProperty(`--lab`,`${a.lab}%`),$v.forEach((n,r)=>{n.classList.toggle(`on`,r===e),r===e&&ty(n,t)}),ay=e,sy=t,document.body.dataset.slide=r.id,document.body.dataset.step=t,Uv(`count`).textContent=`${e+1} / ${Bv.length}`;for(let t of Uv(`menu`).querySelectorAll(`button`))t.classList.toggle(`here`,Number(t.dataset.i)===e);(i||n)&&Bv.forEach((t,n)=>n!==e&&t.leave?.($v[n])),r.show?.($v[e],t)}function by(){uy=null,document.body.classList.remove(`peek`)}function xy(e,t=0,n=!1){e=Math.min(Bv.length-1,Math.max(0,e));let r=Bv[e],i=dy(r);oy=Math.min(i.length-1,Math.max(0,t));let a=i[oy];by(),cy=n?[]:a.slice(1),cy.length&&(ly=fy(r,cy[0])),yy(e,n?a.at(-1):a[0])}function Sy(e){uy===null&&(uy=sy),cy=[],document.body.classList.add(`peek`),yy(ay,e)}function Cy(){if(uy===null)return!1;let e=uy;return by(),yy(ay,e),!0}function wy(){let e=Bv[ay];Qv.arrange(e.cast?.(sy)??{}),vy(hy(e,sy),!1,!1),ty($v[ay],sy)}var Ty=()=>{Cy()||(oy<dy(Bv[ay]).length-1?xy(ay,oy+1):ay<Bv.length-1&&xy(ay+1))},Ey=()=>{Cy()||(oy>0?xy(ay,oy-1,!0):ay>0&&xy(ay-1,dy(Bv[ay-1]).length-1,!0))};Bv.forEach((e,t)=>{let n=document.createElement(`button`);n.dataset.i=t,n.innerHTML=`<i>${t+1}</i>${e.title}`,n.addEventListener(`click`,()=>{xy(t),Uv(`menu`).classList.remove(`open`)}),Uv(`menu`).append(n)}),Uv(`count`).addEventListener(`click`,()=>Uv(`menu`).classList.toggle(`open`));var Dy=``;window.addEventListener(`keydown`,e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;let t=e.key.toLowerCase();if(Bv[ay].key?.(t,$v[ay]))e.preventDefault();else{if([`ArrowRight`,`ArrowDown`,`PageDown`,` `,`Enter`].includes(e.key))e.key===`Enter`&&Dy?(xy(Number(Dy)-1),Dy=``):Ty();else if([`ArrowLeft`,`ArrowUp`,`PageUp`,`Backspace`].includes(e.key))Ey();else if(/^\d$/.test(t))Dy=(Dy+t).slice(-2),setTimeout(()=>Dy=``,2500);else if(t===`r`||t===`к`)xy(0);else if(t===`m`||t===`ь`)Uv(`menu`).classList.toggle(`open`);else if(t===`escape`)Uv(`menu`).classList.remove(`open`),Cy();else if(t===`f`||t===`а`)document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();else return;e.preventDefault()}}),Uv(`close`).addEventListener(`click`,e=>{e.currentTarget.blur(),Cy()}),Gv.addEventListener(`pointerdown`,e=>{e.button===0&&(Uv(`menu`).classList.contains(`open`)?Uv(`menu`).classList.remove(`open`):Ty())});var Oy=0,ky=0;function Ay(){let e=_y.now,t=Oy/ky,n=Math.tan(Mt.degToRad(Xv.fov/2)),r=Math.max(e.wide/2/(n*t),e.tall/2/n),i=Mt.degToRad(e.el),a=Mt.degToRad(e.az),o=new R(e.x,e.y,e.z);Xv.aspect=t,Xv.position.set(Math.sin(a)*Math.cos(i),Math.sin(i),Math.cos(a)*Math.cos(i)).multiplyScalar(r).add(o),Xv.near=Math.max(.6,r-48),Xv.far=r+140,Xv.lookAt(o),Xv.setViewOffset(Oy,ky,-Oy*e.shiftX,0,Oy,ky),Xv.updateProjectionMatrix(),Xv.updateMatrixWorld(),Zv.table.value=e.table,Zv.grid.value=e.grid}function jy(){Oy=window.innerWidth,ky=window.innerHeight;let e=Hv?2:Math.min(1.5,Math.max(window.devicePixelRatio||1,1.25));Kv.setPixelRatio(e),Kv.setSize(Oy,ky),Zv.setSize(Math.round(Oy*e),Math.round(ky*e),e*Mt.clamp(Math.min(Oy/1920,ky/1080),.75,1.6))}function My(e,t){cy.length&&(ly-=e)<=0&&(yy(ay,cy.shift()),cy.length&&(ly=fy(Bv[ay],cy[0]))),_y.t<1&&(_y.t=Math.min(1,_y.t+e/1.5));let n=lp(_y.t);for(let e in _y.to)_y.now[e]=typeof _y.to[e]==`number`?Mt.lerp(_y.from[e],_y.to[e],n):_y.to[e];Ay(),Qv.advance(e,t,Oy),iy(),ry(Bv[ay]),Bv[ay].tick?.($v[ay],e,sy)}var Ny=0,Py=performance.now();function Fy(e){let t=Math.min(.1,(e-Py)/1e3);Py=e,Hv||(Ny+=t,xu.value=Ny,My(t,Ny)),Zv.render(Ny),requestAnimationFrame(Fy)}jy(),window.addEventListener(`resize`,()=>{jy(),Hv&&My(0,Ny)});var Iy=(e,t)=>{if(e===null)return t;let n=Bv.findIndex(t=>t.id===e);return n>=0?n:Number(e)},Ly=Iy(Vv.get(`s`),0),Ry=Number(Vv.get(`k`)??0);if(Hv){if(document.documentElement.classList.add(`still`),Ny=Number(Vv.get(`clock`)??3.2),Vv.has(`from`)){yy(Iy(Vv.get(`from`),0),Number(Vv.get(`fk`)??0),!0),My(0,Ny),yy(Ly,Ry);for(let e=0;e<Number(Vv.get(`t`)??1);e+=1/60)Ny+=1/60,My(1/60,Ny)}else yy(Ly,Ry,!0),My(0,Ny),My(0,Ny);xu.value=Ny}else{let e=[...new Set(Bv.flatMap(e=>Array.from({length:e.steps},(t,n)=>Object.keys(e.cast?.(n)??{})).flat()))],t=Uv(`load`);for(let n=0;n<e.length;n++)t.style.setProperty(`--done`,n/e.length),await Wv(),Qv.build(e[n]);t.style.setProperty(`--done`,1),await Wv(),Qv.warm(),xy(Ly,Ry),My(0,0)}Zv.render(Ny),requestAnimationFrame(e=>{Py=e,Fy(e),document.documentElement.classList.add(`ready`),window.__ready=!0}),window.__slide={go:xy,show:yy,next:Ty,back:Ey,peek:Sy,stage:Qv,renderer:Kv,state:()=>({at:ay,press:oy,step:sy}),flows:()=>Bv.map(e=>dy(e).length)};