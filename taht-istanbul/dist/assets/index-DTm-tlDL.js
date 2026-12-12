(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bo="170",Uh=0,nl=1,Nh=2,So=1,Cc=2,Yi=3,mn=0,ci=1,ni=2,Ki=0,kn=1,Qi=2,sl=3,al=4,Oh=5,Rn=100,Fh=101,Bh=102,zh=103,Hh=104,Gh=200,Vh=201,Wh=202,Xh=203,Lr=204,kr=205,jh=206,Yh=207,qh=208,$h=209,Kh=210,Jh=211,Zh=212,Qh=213,tu=214,Ir=0,Dr=1,Ur=2,hs=3,Nr=4,Or=5,Fr=6,Br=7,Pc=0,eu=1,iu=2,fn=0,Lc=1,kc=2,Ic=3,wo=4,nu=5,Dc=6,Uc=7,Nc=300,us=301,ds=302,zr=303,Hr=304,Fa=306,pn=1e3,Pn=1001,Gr=1002,gi=1003,su=1004,Js=1005,Oi=1006,Wa=1007,dn=1008,tn=1009,Oc=1010,Fc=1011,Hs=1012,To=1013,Un=1014,Fi=1015,Ji=1016,Eo=1017,Ao=1018,fs=1020,Bc=35902,zc=1021,Hc=1022,ki=1023,Gc=1024,Vc=1025,rs=1026,ps=1027,Ro=1028,Co=1029,Wc=1030,Po=1031,Lo=1033,wa=33776,Ta=33777,Ea=33778,Aa=33779,Vr=35840,Wr=35841,Xr=35842,jr=35843,Yr=36196,qr=37492,$r=37496,Kr=37808,Jr=37809,Zr=37810,Qr=37811,to=37812,eo=37813,io=37814,no=37815,so=37816,ao=37817,ro=37818,oo=37819,lo=37820,co=37821,Ra=36492,ho=36494,uo=36495,Xc=36283,fo=36284,po=36285,mo=36286,au=3200,ru=3201,jc=0,ou=1,un="",ii="srgb",xs="srgb-linear",Ba="linear",be="srgb",Hn=7680,rl=519,lu=512,cu=513,hu=514,Yc=515,uu=516,du=517,fu=518,pu=519,ol=35044,Xa=35048,ll="300 es",$i=2e3,ka=2001;class _s{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cl=1234567;const Os=Math.PI/180,Gs=180/Math.PI;function Ms(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function Ge(n,t,e){return Math.max(t,Math.min(e,n))}function ko(n,t){return(n%t+t)%t}function mu(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function gu(n,t,e){return n!==t?(e-n)/(t-n):0}function Fs(n,t,e){return(1-e)*n+e*t}function vu(n,t,e,i){return Fs(n,t,1-Math.exp(-e*i))}function yu(n,t=1){return t-Math.abs(ko(n,t*2)-t)}function xu(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function _u(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Mu(n,t){return n+Math.floor(Math.random()*(t-n+1))}function bu(n,t){return n+Math.random()*(t-n)}function Su(n){return n*(.5-Math.random())}function wu(n){n!==void 0&&(cl=n);let t=cl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tu(n){return n*Os}function Eu(n){return n*Gs}function Au(n){return(n&n-1)===0&&n!==0}function Ru(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Cu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pu(n,t,e,i,s){const a=Math.cos,r=Math.sin,o=a(e/2),c=r(e/2),l=a((t+i)/2),h=r((t+i)/2),u=a((t-i)/2),d=r((t-i)/2),f=a((i-t)/2),v=r((i-t)/2);switch(s){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*v,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*v,o*l);break;case"ZYZ":n.set(c*v,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ns(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ti(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const hl={DEG2RAD:Os,RAD2DEG:Gs,generateUUID:Ms,clamp:Ge,euclideanModulo:ko,mapLinear:mu,inverseLerp:gu,lerp:Fs,damp:vu,pingpong:yu,smoothstep:xu,smootherstep:_u,randInt:Mu,randFloat:bu,randFloatSpread:Su,seededRandom:wu,degToRad:Tu,radToDeg:Eu,isPowerOfTwo:Au,ceilPowerOfTwo:Ru,floorPowerOfTwo:Cu,setQuaternionFromProperEuler:Pu,normalize:ti,denormalize:ns};class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qt{constructor(t,e,i,s,a,r,o,c,l){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,r,o,c,l)}set(t,e,i,s,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,r=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],v=i[8],p=s[0],m=s[3],g=s[6],_=s[1],b=s[4],y=s[7],A=s[2],R=s[5],S=s[8];return a[0]=r*p+o*_+c*A,a[3]=r*m+o*b+c*R,a[6]=r*g+o*y+c*S,a[1]=l*p+h*_+u*A,a[4]=l*m+h*b+u*R,a[7]=l*g+h*y+u*S,a[2]=d*p+f*_+v*A,a[5]=d*m+f*b+v*R,a[8]=d*g+f*y+v*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-i*a*h+i*o*c+s*a*l-s*r*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*r-o*l,d=o*c-h*a,f=l*a-r*c,v=e*u+i*d+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/v;return t[0]=u*p,t[1]=(s*l-h*i)*p,t[2]=(o*i-s*r)*p,t[3]=d*p,t[4]=(h*e-s*c)*p,t[5]=(s*a-o*e)*p,t[6]=f*p,t[7]=(i*c-l*e)*p,t[8]=(r*e-i*a)*p,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*r+l*o)+r+t,-s*l,s*c,-s*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ja.makeScale(t,e)),this}rotate(t){return this.premultiply(ja.makeRotation(-t)),this}translate(t,e){return this.premultiply(ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ja=new Qt;function qc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lu(){const n=Ia("canvas");return n.style.display="block",n}const ul={};function Ds(n){n in ul||(ul[n]=!0,console.warn(n))}function ku(n,t,e){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function Iu(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Du(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ce={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===be&&(n.r=Zi(n.r),n.g=Zi(n.g),n.b=Zi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===be&&(n.r=os(n.r),n.g=os(n.g),n.b=os(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===un?Ba:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const dl=[.64,.33,.3,.6,.15,.06],fl=[.2126,.7152,.0722],pl=[.3127,.329],ml=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gl=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce.define({[xs]:{primaries:dl,whitePoint:pl,transfer:Ba,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:fl,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:dl,whitePoint:pl,transfer:be,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:fl,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}});let Gn;class Uu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Gn===void 0&&(Gn=Ia("canvas")),Gn.width=t.width,Gn.height=t.height;const i=Gn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Gn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ia("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Zi(a[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zi(e[i]/255)*255):e[i]=Zi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nu=0;class $c{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Ya(s[r].image)):a.push(Ya(s[r]))}else a=Ya(s);i.url=a}return e||(t.images[this.uuid]=i),i}}function Ya(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ou=0;class Ze extends _s{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,i=Pn,s=Pn,a=Oi,r=dn,o=ki,c=tn,l=Ze.DEFAULT_ANISOTROPY,h=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Ms(),this.name="",this.source=new $c(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pn:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case Gr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pn:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case Gr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Nc;Ze.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,i=0,s=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,a;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],v=c[9],p=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-p)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+p)<.1&&Math.abs(v+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,y=(f+1)/2,A=(g+1)/2,R=(h+d)/4,S=(u+p)/4,T=(v+m)/4;return b>y&&b>A?b<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(b),s=R/i,a=S/i):y>A?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=R/s,a=T/s):A<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),i=S/a,s=T/a),this.set(i,s,a,e),this}let _=Math.sqrt((m-v)*(m-v)+(u-p)*(u-p)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-v)/_,this.y=(u-p)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fu extends _s{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new Ze(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new $c(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ii extends Fu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Kc extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gi,this.minFilter=gi,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bu extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gi,this.minFilter=gi,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,a,r,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const d=a[r+0],f=a[r+1],v=a[r+2],p=a[r+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=p;return}if(u!==p||c!==d||l!==f||h!==v){let m=1-o;const g=c*d+l*f+h*v+u*p,_=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){const A=Math.sqrt(b),R=Math.atan2(A,g*_);m=Math.sin(m*R)/A,o=Math.sin(o*R)/A}const y=o*_;if(c=c*m+d*y,l=l*m+f*y,h=h*m+v*y,u=u*m+p*y,m===1-o){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,a,r){const o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=a[r],d=a[r+1],f=a[r+2],v=a[r+3];return t[e]=o*v+h*u+c*f-l*d,t[e+1]=c*v+h*d+l*u-o*f,t[e+2]=l*v+h*f+o*d-c*u,t[e+3]=h*v-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(a/2),d=c(i/2),f=c(s/2),v=c(a/2);switch(r){case"XYZ":this._x=d*h*u+l*f*v,this._y=l*f*u-d*h*v,this._z=l*h*v+d*f*u,this._w=l*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+l*f*v,this._y=l*f*u-d*h*v,this._z=l*h*v-d*f*u,this._w=l*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-l*f*v,this._y=l*f*u+d*h*v,this._z=l*h*v+d*f*u,this._w=l*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-l*f*v,this._y=l*f*u+d*h*v,this._z=l*h*v-d*f*u,this._w=l*h*u+d*f*v;break;case"YZX":this._x=d*h*u+l*f*v,this._y=l*f*u+d*h*v,this._z=l*h*v-d*f*u,this._w=l*h*u-d*f*v;break;case"XZY":this._x=d*h*u-l*f*v,this._y=l*f*u-d*h*v,this._z=l*h*v+d*f*u,this._w=l*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(a-l)*f,this._z=(r-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(a-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(r-s)/f,this._x=(a+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-i*l,this._z=a*h+r*l+i*c-s*o,this._w=r*h-i*o-s*c-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+i*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*a+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,i=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*s,this.y=a[1]*e+a[4]*i+a[7]*s,this.z=a[2]*e+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*s-o*i),h=2*(o*e-a*s),u=2*(a*i-r*e);return this.x=e+c*l+r*u-o*h,this.y=i+c*h+o*l-a*u,this.z=s+c*u+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s,this.y=a[1]*e+a[5]*i+a[9]*s,this.z=a[2]*e+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=s*c-a*o,this.y=a*r-i*c,this.z=i*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qa.copy(this).projectOnVector(t),this.sub(qa)}reflect(t){return this.sub(qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qa=new L,vl=new vn;class Bn{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Ei):Ei.fromBufferAttribute(a,r),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zs.copy(i.boundingBox)),Zs.applyMatrix4(t.matrixWorld),this.union(Zs)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Es),Qs.subVectors(this.max,Es),Vn.subVectors(t.a,Es),Wn.subVectors(t.b,Es),Xn.subVectors(t.c,Es),an.subVectors(Wn,Vn),rn.subVectors(Xn,Wn),_n.subVectors(Vn,Xn);let e=[0,-an.z,an.y,0,-rn.z,rn.y,0,-_n.z,_n.y,an.z,0,-an.x,rn.z,0,-rn.x,_n.z,0,-_n.x,-an.y,an.x,0,-rn.y,rn.x,0,-_n.y,_n.x,0];return!$a(e,Vn,Wn,Xn,Qs)||(e=[1,0,0,0,1,0,0,0,1],!$a(e,Vn,Wn,Xn,Qs))?!1:(ta.crossVectors(an,rn),e=[ta.x,ta.y,ta.z],$a(e,Vn,Wn,Xn,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Gi=[new L,new L,new L,new L,new L,new L,new L,new L],Ei=new L,Zs=new Bn,Vn=new L,Wn=new L,Xn=new L,an=new L,rn=new L,_n=new L,Es=new L,Qs=new L,ta=new L,Mn=new L;function $a(n,t,e,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Mn.fromArray(n,a);const o=s.x*Math.abs(Mn.x)+s.y*Math.abs(Mn.y)+s.z*Math.abs(Mn.z),c=t.dot(Mn),l=e.dot(Mn),h=i.dot(Mn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const zu=new Bn,As=new L,Ka=new L;class Ys{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):zu.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);const e=As.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(As,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(Ka)),this.expandByPoint(As.copy(t.center).sub(Ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vi=new L,Ja=new L,ea=new L,on=new L,Za=new L,ia=new L,Qa=new L;class Hu{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ja.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),on.copy(this.origin).sub(Ja);const a=t.distanceTo(e)*.5,r=-this.direction.dot(ea),o=on.dot(this.direction),c=-on.dot(ea),l=on.lengthSq(),h=Math.abs(1-r*r);let u,d,f,v;if(h>0)if(u=r*c-o,d=r*o-c,v=a*h,u>=0)if(d>=-v)if(d<=v){const p=1/h;u*=p,d*=p,f=u*(u+r*d+2*o)+d*(r*u+d+2*c)+l}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*c)+l;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-v?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-c),a),f=-u*u+d*(d+2*c)+l):d<=v?(u=0,d=Math.min(Math.max(-a,-c),a),f=d*(d+2*c)+l):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-c),a),f=-u*u+d*(d+2*c)+l);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ja).addScaledVector(ea,d),f}intersectSphere(t,e){Vi.subVectors(t.center,this.origin);const i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(a=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,s,a){Za.subVectors(e,t),ia.subVectors(i,t),Qa.crossVectors(Za,ia);let r=this.direction.dot(Qa),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;on.subVectors(this.origin,t);const c=o*this.direction.dot(ia.crossVectors(on,ia));if(c<0)return null;const l=o*this.direction.dot(Za.cross(on));if(l<0||c+l>r)return null;const h=-o*on.dot(Qa);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,i,s,a,r,o,c,l,h,u,d,f,v,p,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,r,o,c,l,h,u,d,f,v,p,m)}set(t,e,i,s,a,r,o,c,l,h,u,d,f,v,p,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=v,g[11]=p,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/jn.setFromMatrixColumn(t,0).length(),a=1/jn.setFromMatrixColumn(t,1).length(),r=1/jn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const d=r*h,f=r*u,v=o*h,p=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+v*l,e[5]=d-p*l,e[9]=-o*c,e[2]=p-d*l,e[6]=v+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,v=l*h,p=l*u;e[0]=d+p*o,e[4]=v*o-f,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=f*o-v,e[6]=p+d*o,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,v=l*h,p=l*u;e[0]=d-p*o,e[4]=-r*u,e[8]=v+f*o,e[1]=f+v*o,e[5]=r*h,e[9]=p-d*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,f=r*u,v=o*h,p=o*u;e[0]=c*h,e[4]=v*l-f,e[8]=d*l+p,e[1]=c*u,e[5]=p*l+d,e[9]=f*l-v,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,v=o*c,p=o*l;e[0]=c*h,e[4]=p-d*u,e[8]=v*u+f,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+v,e[10]=d-p*u}else if(t.order==="XZY"){const d=r*c,f=r*l,v=o*c,p=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+p,e[5]=r*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=o*h,e[10]=p*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gu,t,Vu)}lookAt(t,e,i){const s=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),ln.crossVectors(i,di),ln.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),ln.crossVectors(i,di)),ln.normalize(),na.crossVectors(di,ln),s[0]=ln.x,s[4]=na.x,s[8]=di.x,s[1]=ln.y,s[5]=na.y,s[9]=di.y,s[2]=ln.z,s[6]=na.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,r=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],v=i[2],p=i[6],m=i[10],g=i[14],_=i[3],b=i[7],y=i[11],A=i[15],R=s[0],S=s[4],T=s[8],x=s[12],M=s[1],C=s[5],I=s[9],k=s[13],V=s[2],H=s[6],U=s[10],O=s[14],D=s[3],Q=s[7],Z=s[11],pt=s[15];return a[0]=r*R+o*M+c*V+l*D,a[4]=r*S+o*C+c*H+l*Q,a[8]=r*T+o*I+c*U+l*Z,a[12]=r*x+o*k+c*O+l*pt,a[1]=h*R+u*M+d*V+f*D,a[5]=h*S+u*C+d*H+f*Q,a[9]=h*T+u*I+d*U+f*Z,a[13]=h*x+u*k+d*O+f*pt,a[2]=v*R+p*M+m*V+g*D,a[6]=v*S+p*C+m*H+g*Q,a[10]=v*T+p*I+m*U+g*Z,a[14]=v*x+p*k+m*O+g*pt,a[3]=_*R+b*M+y*V+A*D,a[7]=_*S+b*C+y*H+A*Q,a[11]=_*T+b*I+y*U+A*Z,a[15]=_*x+b*k+y*O+A*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],p=t[7],m=t[11],g=t[15];return v*(+a*c*u-s*l*u-a*o*d+i*l*d+s*o*f-i*c*f)+p*(+e*c*f-e*l*d+a*r*d-s*r*f+s*l*h-a*c*h)+m*(+e*l*u-e*o*f-a*r*u+i*r*f+a*o*h-i*l*h)+g*(-s*o*h-e*c*u+e*o*d+s*r*u-i*r*d+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],p=t[13],m=t[14],g=t[15],_=u*m*l-p*d*l+p*c*f-o*m*f-u*c*g+o*d*g,b=v*d*l-h*m*l-v*c*f+r*m*f+h*c*g-r*d*g,y=h*p*l-v*u*l+v*o*f-r*p*f-h*o*g+r*u*g,A=v*u*c-h*p*c-v*o*d+r*p*d+h*o*m-r*u*m,R=e*_+i*b+s*y+a*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/R;return t[0]=_*S,t[1]=(p*d*a-u*m*a-p*s*f+i*m*f+u*s*g-i*d*g)*S,t[2]=(o*m*a-p*c*a+p*s*l-i*m*l-o*s*g+i*c*g)*S,t[3]=(u*c*a-o*d*a-u*s*l+i*d*l+o*s*f-i*c*f)*S,t[4]=b*S,t[5]=(h*m*a-v*d*a+v*s*f-e*m*f-h*s*g+e*d*g)*S,t[6]=(v*c*a-r*m*a-v*s*l+e*m*l+r*s*g-e*c*g)*S,t[7]=(r*d*a-h*c*a+h*s*l-e*d*l-r*s*f+e*c*f)*S,t[8]=y*S,t[9]=(v*u*a-h*p*a-v*i*f+e*p*f+h*i*g-e*u*g)*S,t[10]=(r*p*a-v*o*a+v*i*l-e*p*l-r*i*g+e*o*g)*S,t[11]=(h*o*a-r*u*a-h*i*l+e*u*l+r*i*f-e*o*f)*S,t[12]=A*S,t[13]=(h*p*s-v*u*s+v*i*d-e*p*d-h*i*m+e*u*m)*S,t[14]=(v*o*s-r*p*s-v*i*c+e*p*c+r*i*m-e*o*m)*S,t[15]=(r*u*s-h*o*s+h*i*c-e*u*c-r*i*d+e*o*d)*S,this}scale(t){const e=this.elements,i=t.x,s=t.y,a=t.z;return e[0]*=i,e[4]*=s,e[8]*=a,e[1]*=i,e[5]*=s,e[9]*=a,e[2]*=i,e[6]*=s,e[10]*=a,e[3]*=i,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),a=1-i,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,u=o+o,d=a*l,f=a*h,v=a*u,p=r*h,m=r*u,g=o*u,_=c*l,b=c*h,y=c*u,A=i.x,R=i.y,S=i.z;return s[0]=(1-(p+g))*A,s[1]=(f+y)*A,s[2]=(v-b)*A,s[3]=0,s[4]=(f-y)*R,s[5]=(1-(d+g))*R,s[6]=(m+_)*R,s[7]=0,s[8]=(v+b)*S,s[9]=(m-_)*S,s[10]=(1-(d+p))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let a=jn.set(s[0],s[1],s[2]).length();const r=jn.set(s[4],s[5],s[6]).length(),o=jn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],Ai.copy(this);const l=1/a,h=1/r,u=1/o;return Ai.elements[0]*=l,Ai.elements[1]*=l,Ai.elements[2]*=l,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=u,Ai.elements[9]*=u,Ai.elements[10]*=u,e.setFromRotationMatrix(Ai),i.x=a,i.y=r,i.z=o,this}makePerspective(t,e,i,s,a,r,o=$i){const c=this.elements,l=2*a/(e-t),h=2*a/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let f,v;if(o===$i)f=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===ka)f=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,a,r,o=$i){const c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(r-a),d=(e+t)*l,f=(i+s)*h;let v,p;if(o===$i)v=(r+a)*u,p=-2*u;else if(o===ka)v=a*u,p=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=p,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const jn=new L,Ai=new fe,Gu=new L(0,0,0),Vu=new L(1,1,1),ln=new L,na=new L,di=new L,yl=new fe,xl=new vn;class vi{constructor(t=0,e=0,i=0,s=vi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ge(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xl.setFromEuler(this),this.setFromQuaternion(xl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vi.DEFAULT_ORDER="XYZ";class Jc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wu=0;const _l=new L,Yn=new vn,Wi=new fe,sa=new L,Rs=new L,Xu=new L,ju=new vn,Ml=new L(1,0,0),bl=new L(0,1,0),Sl=new L(0,0,1),wl={type:"added"},Yu={type:"removed"},qn={type:"childadded",child:null},tr={type:"childremoved",child:null};class We extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=We.DEFAULT_UP.clone();const t=new L,e=new vi,i=new vn,s=new L(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Qt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=We.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yn.setFromAxisAngle(t,e),this.quaternion.multiply(Yn),this}rotateOnWorldAxis(t,e){return Yn.setFromAxisAngle(t,e),this.quaternion.premultiply(Yn),this}rotateX(t){return this.rotateOnAxis(Ml,t)}rotateY(t){return this.rotateOnAxis(bl,t)}rotateZ(t){return this.rotateOnAxis(Sl,t)}translateOnAxis(t,e){return _l.copy(t).applyQuaternion(this.quaternion),this.position.add(_l.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ml,t)}translateY(t){return this.translateOnAxis(bl,t)}translateZ(t){return this.translateOnAxis(Sl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sa.copy(t):sa.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Rs,sa,this.up):Wi.lookAt(sa,Rs,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),Yn.setFromRotationMatrix(Wi),this.quaternion.premultiply(Yn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wl),qn.child=t,this.dispatchEvent(qn),qn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yu),tr.child=t,this.dispatchEvent(tr),tr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wl),qn.child=t,this.dispatchEvent(qn),qn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,Xu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,ju,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];a(t.shapes,u)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),v=r(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}We.DEFAULT_UP=new L(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ri=new L,Xi=new L,er=new L,ji=new L,$n=new L,Kn=new L,Tl=new L,ir=new L,nr=new L,sr=new L,ar=new we,rr=new we,or=new we;class Li{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ri.subVectors(t,e),s.cross(Ri);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,i,s,a){Ri.subVectors(s,e),Xi.subVectors(i,e),er.subVectors(t,e);const r=Ri.dot(Ri),o=Ri.dot(Xi),c=Ri.dot(er),l=Xi.dot(Xi),h=Xi.dot(er),u=r*l-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,v=(r*h-o*c)*d;return a.set(1-f-v,v,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,i,s,a,r,o,c){return this.getBarycoord(t,e,i,s,ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,ji.x),c.addScaledVector(r,ji.y),c.addScaledVector(o,ji.z),c)}static getInterpolatedAttribute(t,e,i,s,a,r){return ar.setScalar(0),rr.setScalar(0),or.setScalar(0),ar.fromBufferAttribute(t,e),rr.fromBufferAttribute(t,i),or.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(ar,a.x),r.addScaledVector(rr,a.y),r.addScaledVector(or,a.z),r}static isFrontFacing(t,e,i,s){return Ri.subVectors(i,e),Xi.subVectors(t,e),Ri.cross(Xi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),Ri.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Li.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Li.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,a){return Li.getInterpolation(t,this.a,this.b,this.c,e,i,s,a)}containsPoint(t){return Li.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Li.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,a=this.c;let r,o;$n.subVectors(s,i),Kn.subVectors(a,i),ir.subVectors(t,i);const c=$n.dot(ir),l=Kn.dot(ir);if(c<=0&&l<=0)return e.copy(i);nr.subVectors(t,s);const h=$n.dot(nr),u=Kn.dot(nr);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(i).addScaledVector($n,r);sr.subVectors(t,a);const f=$n.dot(sr),v=Kn.dot(sr);if(v>=0&&f<=v)return e.copy(a);const p=f*l-c*v;if(p<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(i).addScaledVector(Kn,o);const m=h*v-f*u;if(m<=0&&u-h>=0&&f-v>=0)return Tl.subVectors(a,s),o=(u-h)/(u-h+(f-v)),e.copy(s).addScaledVector(Tl,o);const g=1/(m+p+d);return r=p*g,o=d*g,e.copy(i).addScaledVector($n,r).addScaledVector(Kn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Zc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cn={h:0,s:0,l:0},aa={h:0,s:0,l:0};function lr(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Et{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ii){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=ko(t,1),e=Ge(e,0,1),i=Ge(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=lr(r,a,t+1/3),this.g=lr(r,a,t),this.b=lr(r,a,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=ii){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ii){const i=Zc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ii){return ce.fromWorkingColorSpace(qe.copy(this),t),Math.round(Ge(qe.r*255,0,255))*65536+Math.round(Ge(qe.g*255,0,255))*256+Math.round(Ge(qe.b*255,0,255))}getHexString(t=ii){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(qe.copy(this),e);const i=qe.r,s=qe.g,a=qe.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const u=r-o;switch(l=h<=.5?u/(r+o):u/(2-r-o),r){case i:c=(s-a)/u+(s<a?6:0);break;case s:c=(a-i)/u+2;break;case a:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=ii){ce.fromWorkingColorSpace(qe.copy(this),t);const e=qe.r,i=qe.g,s=qe.b;return t!==ii?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(cn),this.setHSL(cn.h+t,cn.s+e,cn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(cn),t.getHSL(aa);const i=Fs(cn.h,aa.h,e),s=Fs(cn.s,aa.s,e),a=Fs(cn.l,aa.l,e);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*s,this.g=a[1]*e+a[4]*i+a[7]*s,this.b=a[2]*e+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new Et;Et.NAMES=Zc;let qu=0;class qs extends _s{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Ms(),this.name="",this.blending=kn,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lr,this.blendDst=kr,this.blendEquation=Rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hn,this.stencilZFail=Hn,this.stencilZPass=Hn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==kn&&(i.blending=this.blending),this.side!==mn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Lr&&(i.blendSrc=this.blendSrc),this.blendDst!==kr&&(i.blendDst=this.blendDst),this.blendEquation!==Rn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Se extends qs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ue=new L,ra=new lt;class hi{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ol,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ns(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ti(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=ti(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=ti(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ti(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=ti(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ti(e,this.array),i=ti(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ti(e,this.array),i=ti(i,this.array),s=ti(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t*=this.itemSize,this.normalized&&(e=ti(e,this.array),i=ti(i,this.array),s=ti(s,this.array),a=ti(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ol&&(t.usage=this.usage),t}}class Qc extends hi{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class th extends hi{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class he extends hi{constructor(t,e,i){super(new Float32Array(t),e,i)}}let $u=0;const xi=new fe,cr=new We,Jn=new L,fi=new Bn,Cs=new Bn,He=new L;class Ve extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qc(t)?th:Qc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Qt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return cr.lookAt(t),cr.updateMatrix(),this.applyMatrix4(cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jn).negate(),this.translate(Jn.x,Jn.y,Jn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new he(i,3))}else{for(let i=0,s=e.count;i<s;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const a=e[i];fi.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(fi.min,Cs.min),fi.expandByPoint(He),He.addVectors(fi.max,Cs.max),fi.expandByPoint(He)):(fi.expandByPoint(Cs.min),fi.expandByPoint(Cs.max))}fi.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)He.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(He));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)He.fromBufferAttribute(o,l),c&&(Jn.fromBufferAttribute(t,l),He.add(Jn)),s=Math.max(s,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hi(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<i.count;T++)o[T]=new L,c[T]=new L;const l=new L,h=new L,u=new L,d=new lt,f=new lt,v=new lt,p=new L,m=new L;function g(T,x,M){l.fromBufferAttribute(i,T),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,M),d.fromBufferAttribute(a,T),f.fromBufferAttribute(a,x),v.fromBufferAttribute(a,M),h.sub(l),u.sub(l),f.sub(d),v.sub(d);const C=1/(f.x*v.y-v.x*f.y);isFinite(C)&&(p.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(C),o[T].add(p),o[x].add(p),o[M].add(p),c[T].add(m),c[x].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,x=_.length;T<x;++T){const M=_[T],C=M.start,I=M.count;for(let k=C,V=C+I;k<V;k+=3)g(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const b=new L,y=new L,A=new L,R=new L;function S(T){A.fromBufferAttribute(s,T),R.copy(A);const x=o[T];b.copy(x),b.sub(A.multiplyScalar(A.dot(x))).normalize(),y.crossVectors(R,x);const C=y.dot(c[T])<0?-1:1;r.setXYZW(T,b.x,b.y,b.z,C)}for(let T=0,x=_.length;T<x;++T){const M=_[T],C=M.start,I=M.count;for(let k=C,V=C+I;k<V;k+=3)S(t.getX(k+0)),S(t.getX(k+1)),S(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new L,a=new L,r=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),p=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(p,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,v=0;for(let p=0,m=c.length;p<m;p++){o.isInterleavedBufferAttribute?f=c[p]*o.data.stride+o.offset:f=c[p]*h;for(let g=0;g<h;g++)d[v++]=l[f++]}return new hi(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ve,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,i);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],u=a[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const El=new fe,bn=new Hu,oa=new Ys,Al=new L,la=new L,ca=new L,ha=new L,hr=new L,ua=new L,Rl=new L,da=new L;class dt extends We{constructor(t=new Ve,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){ua.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],u=a[c];h!==0&&(hr.fromBufferAttribute(u,t),r?ua.addScaledVector(hr,h):ua.addScaledVector(hr.sub(e),h))}e.add(ua)}return e}raycast(t,e){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(a),bn.copy(t.ray).recast(t.near),!(oa.containsPoint(bn.origin)===!1&&(bn.intersectSphere(oa,Al)===null||bn.origin.distanceToSquared(Al)>(t.far-t.near)**2))&&(El.copy(a).invert(),bn.copy(t.ray).applyMatrix4(El),!(i.boundingBox!==null&&bn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bn)))}_computeIntersections(t,e,i){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,p=d.length;v<p;v++){const m=d[v],g=r[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,A=b;y<A;y+=3){const R=o.getX(y),S=o.getX(y+1),T=o.getX(y+2);s=fa(this,g,t,i,l,h,u,R,S,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),p=Math.min(o.count,f.start+f.count);for(let m=v,g=p;m<g;m+=3){const _=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=fa(this,r,t,i,l,h,u,_,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let v=0,p=d.length;v<p;v++){const m=d[v],g=r[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,A=b;y<A;y+=3){const R=y,S=y+1,T=y+2;s=fa(this,g,t,i,l,h,u,R,S,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),p=Math.min(c.count,f.start+f.count);for(let m=v,g=p;m<g;m+=3){const _=m,b=m+1,y=m+2;s=fa(this,r,t,i,l,h,u,_,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Ku(n,t,e,i,s,a,r,o){let c;if(t.side===ci?c=i.intersectTriangle(r,a,s,!0,o):c=i.intersectTriangle(s,a,r,t.side===mn,o),c===null)return null;da.copy(o),da.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(da);return l<e.near||l>e.far?null:{distance:l,point:da.clone(),object:n}}function fa(n,t,e,i,s,a,r,o,c,l){n.getVertexPosition(o,la),n.getVertexPosition(c,ca),n.getVertexPosition(l,ha);const h=Ku(n,t,e,i,la,ca,ha,Rl);if(h){const u=new L;Li.getBarycoord(Rl,la,ca,ha,u),s&&(h.uv=Li.getInterpolatedAttribute(s,o,c,l,u,new lt)),a&&(h.uv1=Li.getInterpolatedAttribute(a,o,c,l,u,new lt)),r&&(h.normal=Li.getInterpolatedAttribute(r,o,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new L,materialIndex:0};Li.getNormal(la,ca,ha,d.normal),h.face=d,h.barycoord=u}return h}class Je extends Ve{constructor(t=1,e=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,f=0;v("z","y","x",-1,-1,i,e,t,r,a,0),v("z","y","x",1,-1,i,e,-t,r,a,1),v("x","z","y",1,1,t,i,e,s,r,2),v("x","z","y",1,-1,t,i,-e,s,r,3),v("x","y","z",1,-1,t,e,i,s,a,4),v("x","y","z",-1,-1,t,e,-i,s,a,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function v(p,m,g,_,b,y,A,R,S,T,x){const M=y/S,C=A/T,I=y/2,k=A/2,V=R/2,H=S+1,U=T+1;let O=0,D=0;const Q=new L;for(let Z=0;Z<U;Z++){const pt=Z*C-k;for(let Mt=0;Mt<H;Mt++){const ne=Mt*M-I;Q[p]=ne*_,Q[m]=pt*b,Q[g]=V,l.push(Q.x,Q.y,Q.z),Q[p]=0,Q[m]=0,Q[g]=R>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Mt/S),u.push(1-Z/T),O+=1}}for(let Z=0;Z<T;Z++)for(let pt=0;pt<S;pt++){const Mt=d+pt+H*Z,ne=d+pt+H*(Z+1),Y=d+(pt+1)+H*(Z+1),nt=d+(pt+1)+H*Z;c.push(Mt,ne,nt),c.push(ne,Y,nt),D+=6}o.addGroup(f,D,x),f+=D,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ms(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ei(n){const t={};for(let e=0;e<n.length;e++){const i=ms(n[e]);for(const s in i)t[s]=i[s]}return t}function Ju(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function eh(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Vs={clone:ms,merge:ei};var Zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ne extends qs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zu,this.fragmentShader=Qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=Ju(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class ih extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=$i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hn=new L,Cl=new lt,Pl=new lt;class oi extends ih{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hn.x,hn.y).multiplyScalar(-t/hn.z),hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hn.x,hn.y).multiplyScalar(-t/hn.z)}getViewSize(t,e){return this.getViewBounds(t,Cl,Pl),e.subVectors(Pl,Cl)}setViewOffset(t,e,i,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Os*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,e-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zn=-90,Qn=1;class td extends We{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new oi(Zn,Qn,t,e);s.layers=this.layers,this.add(s);const a=new oi(Zn,Qn,t,e);a.layers=this.layers,this.add(a);const r=new oi(Zn,Qn,t,e);r.layers=this.layers,this.add(r);const o=new oi(Zn,Qn,t,e);o.layers=this.layers,this.add(o);const c=new oi(Zn,Qn,t,e);c.layers=this.layers,this.add(c);const l=new oi(Zn,Qn,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===$i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const p=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,a),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=p,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class nh extends Ze{constructor(t,e,i,s,a,r,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:us,super(t,e,i,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ed extends Ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new nh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Oi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Je(5,5,5),a=new Ne({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ci,blending:Ki});a.uniforms.tEquirect.value=e;const r=new dt(s,a),o=e.minFilter;return e.minFilter===dn&&(e.minFilter=Oi),new td(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(a)}}const ur=new L,id=new L,nd=new Qt;class En{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ur.subVectors(i,e).cross(id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ur),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||nd.getNormalMatrix(t),s=this.coplanarPoint(ur).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Sn=new Ys,pa=new L;class Io{constructor(t=new En,e=new En,i=new En,s=new En,a=new En,r=new En){this.planes=[t,e,i,s,a,r]}set(t,e,i,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$i){const i=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],v=s[9],p=s[10],m=s[11],g=s[12],_=s[13],b=s[14],y=s[15];if(i[0].setComponents(c-a,d-l,m-f,y-g).normalize(),i[1].setComponents(c+a,d+l,m+f,y+g).normalize(),i[2].setComponents(c+r,d+h,m+v,y+_).normalize(),i[3].setComponents(c-r,d-h,m-v,y-_).normalize(),i[4].setComponents(c-o,d-u,m-p,y-b).normalize(),e===$i)i[5].setComponents(c+o,d+u,m+p,y+b).normalize();else if(e===ka)i[5].setComponents(o,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Sn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Sn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Sn)}intersectsSprite(t){return Sn.center.set(0,0,0),Sn.radius=.7071067811865476,Sn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Sn)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(pa.x=s.normal.x>0?t.max.x:t.min.x,pa.y=s.normal.y>0?t.max.y:t.min.y,pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function sh(){let n=null,t=!1,e=null,i=null;function s(a,r){e(a,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function sd(n){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){const v=u[d],p=u[f];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,u[d]=p)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){const p=u[f];n.bufferSubData(l,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}class ke extends Ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],v=[],p=[],m=[];for(let g=0;g<h;g++){const _=g*d-r;for(let b=0;b<l;b++){const y=b*u-a;v.push(y,-_,0),p.push(0,0,1),m.push(b/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){const b=_+l*g,y=_+l*(g+1),A=_+1+l*(g+1),R=_+1+l*g;f.push(b,y,R),f.push(y,A,R)}this.setIndex(f),this.setAttribute("position",new he(v,3)),this.setAttribute("normal",new he(p,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.widthSegments,t.heightSegments)}}var ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rd=`#ifdef USE_ALPHAHASH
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
#endif`,od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ud=`#ifdef USE_AOMAP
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
#endif`,dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fd=`#ifdef USE_BATCHING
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
#endif`,pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,xd=`#ifdef USE_BUMPMAP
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
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rd=`#define PI 3.141592653589793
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
} // validated`,Cd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pd=`vec3 transformedNormal = objectNormal;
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
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Od=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jd=`#ifdef USE_GRADIENTMAP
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
}`,Yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kd=`uniform bool receiveShadow;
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
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nf=`PhysicalMaterial material;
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
#endif`,sf=`struct PhysicalMaterial {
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
}`,af=`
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
#endif`,rf=`#if defined( RE_IndirectDiffuse )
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
#endif`,of=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mf=`#if defined( USE_POINTS_UV )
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
#endif`,gf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_f=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`#ifdef USE_MORPHTARGETS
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
#endif`,bf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rf=`#ifdef USE_NORMALMAP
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
#endif`,Cf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,If=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Df=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Of=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ff=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wf=`float getShadowMask() {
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
}`,Xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Yf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,$f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qf=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#ifdef USE_TRANSMISSION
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rp=`uniform sampler2D t2D;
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`#include <common>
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
}`,dp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fp=`#define DISTANCE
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
}`,pp=`#define DISTANCE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`uniform float scale;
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
}`,yp=`uniform vec3 diffuse;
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
}`,xp=`#include <common>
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
}`,_p=`uniform vec3 diffuse;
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
}`,Mp=`#define LAMBERT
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
}`,bp=`#define LAMBERT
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
}`,Sp=`#define MATCAP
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
}`,wp=`#define MATCAP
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
}`,Tp=`#define NORMAL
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
}`,Ep=`#define NORMAL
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
}`,Ap=`#define PHONG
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
}`,Rp=`#define PHONG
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
}`,Cp=`#define STANDARD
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
}`,Pp=`#define STANDARD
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
}`,Lp=`#define TOON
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
}`,kp=`#define TOON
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
}`,Ip=`uniform float size;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Np=`uniform vec3 color;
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
}`,Op=`uniform float rotation;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:ad,alphahash_pars_fragment:rd,alphamap_fragment:od,alphamap_pars_fragment:ld,alphatest_fragment:cd,alphatest_pars_fragment:hd,aomap_fragment:ud,aomap_pars_fragment:dd,batching_pars_vertex:fd,batching_vertex:pd,begin_vertex:md,beginnormal_vertex:gd,bsdfs:vd,iridescence_fragment:yd,bumpmap_pars_fragment:xd,clipping_planes_fragment:_d,clipping_planes_pars_fragment:Md,clipping_planes_pars_vertex:bd,clipping_planes_vertex:Sd,color_fragment:wd,color_pars_fragment:Td,color_pars_vertex:Ed,color_vertex:Ad,common:Rd,cube_uv_reflection_fragment:Cd,defaultnormal_vertex:Pd,displacementmap_pars_vertex:Ld,displacementmap_vertex:kd,emissivemap_fragment:Id,emissivemap_pars_fragment:Dd,colorspace_fragment:Ud,colorspace_pars_fragment:Nd,envmap_fragment:Od,envmap_common_pars_fragment:Fd,envmap_pars_fragment:Bd,envmap_pars_vertex:zd,envmap_physical_pars_fragment:Jd,envmap_vertex:Hd,fog_vertex:Gd,fog_pars_vertex:Vd,fog_fragment:Wd,fog_pars_fragment:Xd,gradientmap_pars_fragment:jd,lightmap_pars_fragment:Yd,lights_lambert_fragment:qd,lights_lambert_pars_fragment:$d,lights_pars_begin:Kd,lights_toon_fragment:Zd,lights_toon_pars_fragment:Qd,lights_phong_fragment:tf,lights_phong_pars_fragment:ef,lights_physical_fragment:nf,lights_physical_pars_fragment:sf,lights_fragment_begin:af,lights_fragment_maps:rf,lights_fragment_end:of,logdepthbuf_fragment:lf,logdepthbuf_pars_fragment:cf,logdepthbuf_pars_vertex:hf,logdepthbuf_vertex:uf,map_fragment:df,map_pars_fragment:ff,map_particle_fragment:pf,map_particle_pars_fragment:mf,metalnessmap_fragment:gf,metalnessmap_pars_fragment:vf,morphinstance_vertex:yf,morphcolor_vertex:xf,morphnormal_vertex:_f,morphtarget_pars_vertex:Mf,morphtarget_vertex:bf,normal_fragment_begin:Sf,normal_fragment_maps:wf,normal_pars_fragment:Tf,normal_pars_vertex:Ef,normal_vertex:Af,normalmap_pars_fragment:Rf,clearcoat_normal_fragment_begin:Cf,clearcoat_normal_fragment_maps:Pf,clearcoat_pars_fragment:Lf,iridescence_pars_fragment:kf,opaque_fragment:If,packing:Df,premultiplied_alpha_fragment:Uf,project_vertex:Nf,dithering_fragment:Of,dithering_pars_fragment:Ff,roughnessmap_fragment:Bf,roughnessmap_pars_fragment:zf,shadowmap_pars_fragment:Hf,shadowmap_pars_vertex:Gf,shadowmap_vertex:Vf,shadowmask_pars_fragment:Wf,skinbase_vertex:Xf,skinning_pars_vertex:jf,skinning_vertex:Yf,skinnormal_vertex:qf,specularmap_fragment:$f,specularmap_pars_fragment:Kf,tonemapping_fragment:Jf,tonemapping_pars_fragment:Zf,transmission_fragment:Qf,transmission_pars_fragment:tp,uv_pars_fragment:ep,uv_pars_vertex:ip,uv_vertex:np,worldpos_vertex:sp,background_vert:ap,background_frag:rp,backgroundCube_vert:op,backgroundCube_frag:lp,cube_vert:cp,cube_frag:hp,depth_vert:up,depth_frag:dp,distanceRGBA_vert:fp,distanceRGBA_frag:pp,equirect_vert:mp,equirect_frag:gp,linedashed_vert:vp,linedashed_frag:yp,meshbasic_vert:xp,meshbasic_frag:_p,meshlambert_vert:Mp,meshlambert_frag:bp,meshmatcap_vert:Sp,meshmatcap_frag:wp,meshnormal_vert:Tp,meshnormal_frag:Ep,meshphong_vert:Ap,meshphong_frag:Rp,meshphysical_vert:Cp,meshphysical_frag:Pp,meshtoon_vert:Lp,meshtoon_frag:kp,points_vert:Ip,points_frag:Dp,shadow_vert:Up,shadow_frag:Np,sprite_vert:Op,sprite_frag:Fp},ht={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Ui={basic:{uniforms:ei([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:ei([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Et(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:ei([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:ei([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:ei([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Et(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:ei([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:ei([ht.points,ht.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:ei([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:ei([ht.common,ht.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:ei([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:ei([ht.sprite,ht.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:ei([ht.common,ht.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:ei([ht.lights,ht.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Ui.physical={uniforms:ei([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const ma={r:0,b:0,g:0},wn=new vi,Bp=new fe;function zp(n,t,e,i,s,a,r){const o=new Et(0);let c=a===!0?0:1,l,h,u=null,d=0,f=null;function v(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?e:t).get(b)),b}function p(_){let b=!1;const y=v(_);y===null?g(o,c):y&&y.isColor&&(g(y,1),b=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,b){const y=v(b);y&&(y.isCubeTexture||y.mapping===Fa)?(h===void 0&&(h=new dt(new Je(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:ms(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),wn.copy(b.backgroundRotation),wn.x*=-1,wn.y*=-1,wn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(wn.y*=-1,wn.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bp.makeRotationFromEuler(wn)),h.material.toneMapped=ce.getTransfer(y.colorSpace)!==be,(u!==y||d!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new dt(new ke(2,2),new Ne({name:"BackgroundMaterial",uniforms:ms(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ce.getTransfer(y.colorSpace)!==be,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,b){_.getRGB(ma,eh(n)),i.buffers.color.setClear(ma.r,ma.g,ma.b,b,r)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),c=b,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,g(o,c)},render:p,addToRenderList:m}}function Hp(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let a=s,r=!1;function o(M,C,I,k,V){let H=!1;const U=u(k,I,C);a!==U&&(a=U,l(a.object)),H=f(M,k,I,V),H&&v(M,k,I,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,y(M,C,I,k),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,C,I){const k=I.wireframe===!0;let V=i[M.id];V===void 0&&(V={},i[M.id]=V);let H=V[C.id];H===void 0&&(H={},V[C.id]=H);let U=H[k];return U===void 0&&(U=d(c()),H[k]=U),U}function d(M){const C=[],I=[],k=[];for(let V=0;V<e;V++)C[V]=0,I[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,C,I,k){const V=a.attributes,H=C.attributes;let U=0;const O=I.getAttributes();for(const D in O)if(O[D].location>=0){const Z=V[D];let pt=H[D];if(pt===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),Z===void 0||Z.attribute!==pt||pt&&Z.data!==pt.data)return!0;U++}return a.attributesNum!==U||a.index!==k}function v(M,C,I,k){const V={},H=C.attributes;let U=0;const O=I.getAttributes();for(const D in O)if(O[D].location>=0){let Z=H[D];Z===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor));const pt={};pt.attribute=Z,Z&&Z.data&&(pt.data=Z.data),V[D]=pt,U++}a.attributes=V,a.attributesNum=U,a.index=k}function p(){const M=a.newAttributes;for(let C=0,I=M.length;C<I;C++)M[C]=0}function m(M){g(M,0)}function g(M,C){const I=a.newAttributes,k=a.enabledAttributes,V=a.attributeDivisors;I[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),V[M]!==C&&(n.vertexAttribDivisor(M,C),V[M]=C)}function _(){const M=a.newAttributes,C=a.enabledAttributes;for(let I=0,k=C.length;I<k;I++)C[I]!==M[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function b(M,C,I,k,V,H,U){U===!0?n.vertexAttribIPointer(M,C,I,V,H):n.vertexAttribPointer(M,C,I,k,V,H)}function y(M,C,I,k){p();const V=k.attributes,H=I.getAttributes(),U=C.defaultAttributeValues;for(const O in H){const D=H[O];if(D.location>=0){let Q=V[O];if(Q===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){const Z=Q.normalized,pt=Q.itemSize,Mt=t.get(Q);if(Mt===void 0)continue;const ne=Mt.buffer,Y=Mt.type,nt=Mt.bytesPerElement,At=Y===n.INT||Y===n.UNSIGNED_INT||Q.gpuType===To;if(Q.isInterleavedBufferAttribute){const ct=Q.data,Ft=ct.stride,Gt=Q.offset;if(ct.isInstancedInterleavedBuffer){for(let qt=0;qt<D.locationSize;qt++)g(D.location+qt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let qt=0;qt<D.locationSize;qt++)m(D.location+qt);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let qt=0;qt<D.locationSize;qt++)b(D.location+qt,pt/D.locationSize,Y,Z,Ft*nt,(Gt+pt/D.locationSize*qt)*nt,At)}else{if(Q.isInstancedBufferAttribute){for(let ct=0;ct<D.locationSize;ct++)g(D.location+ct,Q.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ct=0;ct<D.locationSize;ct++)m(D.location+ct);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let ct=0;ct<D.locationSize;ct++)b(D.location+ct,pt/D.locationSize,Y,Z,pt*nt,pt/D.locationSize*ct*nt,At)}}else if(U!==void 0){const Z=U[O];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(D.location,Z);break;case 3:n.vertexAttrib3fv(D.location,Z);break;case 4:n.vertexAttrib4fv(D.location,Z);break;default:n.vertexAttrib1fv(D.location,Z)}}}}_()}function A(){T();for(const M in i){const C=i[M];for(const I in C){const k=C[I];for(const V in k)h(k[V].object),delete k[V];delete C[I]}delete i[M]}}function R(M){if(i[M.id]===void 0)return;const C=i[M.id];for(const I in C){const k=C[I];for(const V in k)h(k[V].object),delete k[V];delete C[I]}delete i[M.id]}function S(M){for(const C in i){const I=i[C];if(I[M.id]===void 0)continue;const k=I[M.id];for(const V in k)h(k[V].object),delete k[V];delete I[M.id]}}function T(){x(),r=!0,a!==s&&(a=s,l(a.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:x,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:S,initAttributes:p,enableAttribute:m,disableUnusedAttributes:_}}function Gp(n,t,e){let i;function s(l){i=l}function a(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function r(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<l.length;v++)r(l[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let v=0;for(let p=0;p<u;p++)v+=h[p]*d[p];e.update(v,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Vp(n,t,e,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(S){return!(S!==ki&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const T=S===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==tn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Fi&&!T)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:p,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:A,maxSamples:R}}function Wp(n){const t=this;let e=null,i=0,s=!1,a=!1;const r=new En,o=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const v=u.clippingPlanes,p=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||v===null||v.length===0||a&&!m)a?h(null):l();else{const _=a?0:i,b=_*4;let y=g.clippingState||null;c.value=y,y=h(v,d,b,f);for(let A=0;A!==b;++A)y[A]=e[A];g.clippingState=y,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,v){const p=u!==null?u.length:0;let m=null;if(p!==0){if(m=c.value,v!==!0||m===null){const g=f+p*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=f;b!==p;++b,y+=4)r.copy(u[b]).applyMatrix4(_,o),r.normal.toArray(m,y),m[y+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,m}}function Xp(n){let t=new WeakMap;function e(r,o){return o===zr?r.mapping=us:o===Hr&&(r.mapping=ds),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===zr||o===Hr)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new ed(c.height);return l.fromEquirectangularTexture(n,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}class Do extends ih{constructor(t=-1,e=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const as=4,Ll=[.125,.215,.35,.446,.526,.582],Cn=20,dr=new Do,kl=new Et;let fr=null,pr=0,mr=0,gr=!1;const An=(1+Math.sqrt(5))/2,ts=1/An,Il=[new L(-An,ts,0),new L(An,ts,0),new L(-ts,0,An),new L(ts,0,An),new L(0,An,-ts),new L(0,An,ts),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Dl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){fr=this._renderer.getRenderTarget(),pr=this._renderer.getActiveCubeFace(),mr=this._renderer.getActiveMipmapLevel(),gr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fr,pr,mr),this._renderer.xr.enabled=gr,t.scissorTest=!1,ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===us||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fr=this._renderer.getRenderTarget(),pr=this._renderer.getActiveCubeFace(),mr=this._renderer.getActiveMipmapLevel(),gr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Oi,minFilter:Oi,generateMipmaps:!1,type:Ji,format:ki,colorSpace:xs,depthBuffer:!1},s=Ul(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ul(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jp(a)),this._blurMaterial=Yp(a,t,e)}return s}_compileMaterial(t){const e=new dt(this._lodPlanes[0],t);this._renderer.compile(e,dr)}_sceneToCubeUV(t,e,i,s){const o=new oi(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(kl),h.toneMapping=fn,h.autoClear=!1;const f=new Se({name:"PMREM.Background",side:ci,depthWrite:!1,depthTest:!1}),v=new dt(new Je,f);let p=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,p=!0):(f.color.copy(kl),p=!0);for(let g=0;g<6;g++){const _=g%3;_===0?(o.up.set(0,c[g],0),o.lookAt(l[g],0,0)):_===1?(o.up.set(0,0,c[g]),o.lookAt(0,l[g],0)):(o.up.set(0,c[g],0),o.lookAt(0,0,l[g]));const b=this._cubeSize;ga(s,_*b,g>2?b:0,b,b),h.setRenderTarget(s),p&&h.render(v,o),h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===us||t.mapping===ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ol()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nl());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new dt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const c=this._cubeSize;ga(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,dr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Il[(s-a-1)%Il.length];this._blur(t,a-1,a,r,o)}e.autoClear=i}_blur(t,e,i,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",a),this._halfBlur(r,t,i,i,s,"longitudinal",a)}_halfBlur(t,e,i,s,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new dt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,v=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Cn-1),p=a/v,m=isFinite(a)?1+Math.floor(h*p):Cn;m>Cn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Cn}`);const g=[];let _=0;for(let S=0;S<Cn;++S){const T=S/p,x=Math.exp(-T*T/2);g.push(x),S===0?_+=x:S<m&&(_+=2*x)}for(let S=0;S<g.length;S++)g[S]=g[S]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=v,d.mipInt.value=b-i;const y=this._sizeLods[s],A=3*y*(s>b-as?s-b+as:0),R=4*(this._cubeSize-y);ga(e,A,R,3*y,2*y),c.setRenderTarget(e),c.render(u,dr)}}function jp(n){const t=[],e=[],i=[];let s=n;const a=n-as+1+Ll.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let c=1/o;r>n-as?c=Ll[r-n+as-1]:r===0&&(c=0),i.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,p=3,m=2,g=1,_=new Float32Array(p*v*f),b=new Float32Array(m*v*f),y=new Float32Array(g*v*f);for(let R=0;R<f;R++){const S=R%3*2/3-1,T=R>2?0:-1,x=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];_.set(x,p*v*R),b.set(d,m*v*R);const M=[R,R,R,R,R,R];y.set(M,g*v*R)}const A=new Ve;A.setAttribute("position",new hi(_,p)),A.setAttribute("uv",new hi(b,m)),A.setAttribute("faceIndex",new hi(y,g)),t.push(A),s>as&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ul(n,t,e){const i=new Ii(n,t,e);return i.texture.mapping=Fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ga(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Yp(n,t,e){const i=new Float32Array(Cn),s=new L(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:Cn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Nl(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Ol(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Uo(){return`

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
	`}function qp(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===zr||c===Hr,h=c===us||c===ds;if(l||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Dl(n)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Dl(n)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function $p(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ds("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Kp(n,t,e,i){const s={},a=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);for(const v in d.morphAttributes){const p=d.morphAttributes[v];for(let m=0,g=p.length;m<g;m++)t.remove(p[m])}d.removeEventListener("dispose",r),delete s[d.id];const f=a.get(d);f&&(t.remove(f),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const v in d)t.update(d[v],n.ARRAY_BUFFER);const f=u.morphAttributes;for(const v in f){const p=f[v];for(let m=0,g=p.length;m<g;m++)t.update(p[m],n.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,v=u.attributes.position;let p=0;if(f!==null){const _=f.array;p=f.version;for(let b=0,y=_.length;b<y;b+=3){const A=_[b+0],R=_[b+1],S=_[b+2];d.push(A,R,R,S,S,A)}}else if(v!==void 0){const _=v.array;p=v.version;for(let b=0,y=_.length/3-1;b<y;b+=3){const A=b+0,R=b+1,S=b+2;d.push(A,R,R,S,S,A)}}else return;const m=new(qc(d)?th:Qc)(d,1);m.version=p;const g=a.get(u);g&&t.remove(g),a.set(u,m)}function h(u){const d=a.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Jp(n,t,e){let i;function s(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function c(d,f){n.drawElements(i,f,a,d*r),e.update(f,i,1)}function l(d,f,v){v!==0&&(n.drawElementsInstanced(i,f,a,d*r,v),e.update(f,i,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,d,0,v);let m=0;for(let g=0;g<v;g++)m+=f[g];e.update(m,i,1)}function u(d,f,v,p){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d.length;g++)l(d[g]/r,f[g],p[g]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,a,d,0,p,0,v);let g=0;for(let _=0;_<v;_++)g+=f[_]*p[_];e.update(g,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Zp(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=o*(a/3);break;case n.LINES:e.lines+=o*(a/2);break;case n.LINE_STRIP:e.lines+=o*(a-1);break;case n.LINE_LOOP:e.lines+=o*a;break;case n.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Qp(n,t,e){const i=new WeakMap,s=new we;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let M=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const v=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let y=0;v===!0&&(y=1),p===!0&&(y=2),m===!0&&(y=3);let A=o.attributes.position.count*y,R=1;A>t.maxTextureSize&&(R=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const S=new Float32Array(A*R*4*u),T=new Kc(S,A,R,u);T.type=Fi,T.needsUpdate=!0;const x=y*4;for(let C=0;C<u;C++){const I=g[C],k=_[C],V=b[C],H=A*R*4*C;for(let U=0;U<I.count;U++){const O=U*x;v===!0&&(s.fromBufferAttribute(I,U),S[H+O+0]=s.x,S[H+O+1]=s.y,S[H+O+2]=s.z,S[H+O+3]=0),p===!0&&(s.fromBufferAttribute(k,U),S[H+O+4]=s.x,S[H+O+5]=s.y,S[H+O+6]=s.z,S[H+O+7]=0),m===!0&&(s.fromBufferAttribute(V,U),S[H+O+8]=s.x,S[H+O+9]=s.y,S[H+O+10]=s.z,S[H+O+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new lt(A,R)},i.set(o,d),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let v=0;for(let m=0;m<l.length;m++)v+=l[m];const p=o.morphTargetsRelative?1:1-v;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function t0(n,t,e,i){let s=new WeakMap;function a(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function r(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:r}}class ah extends Ze{constructor(t,e,i,s,a,r,o,c,l,h=rs){if(h!==rs&&h!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===rs&&(i=Un),i===void 0&&h===ps&&(i=fs),super(null,s,a,r,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:gi,this.minFilter=c!==void 0?c:gi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const rh=new Ze,Fl=new ah(1,1),oh=new Kc,lh=new Bu,ch=new nh,Bl=[],zl=[],Hl=new Float32Array(16),Gl=new Float32Array(9),Vl=new Float32Array(4);function bs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let a=Bl[s];if(a===void 0&&(a=new Float32Array(s),Bl[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,n[r].toArray(a,o)}return a}function Be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function za(n,t){let e=zl[t];e===void 0&&(e=new Int32Array(t),zl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function e0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function i0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2fv(this.addr,t),ze(e,t)}}function n0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;n.uniform3fv(this.addr,t),ze(e,t)}}function s0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4fv(this.addr,t),ze(e,t)}}function a0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;Vl.set(i),n.uniformMatrix2fv(this.addr,!1,Vl),ze(e,i)}}function r0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;Gl.set(i),n.uniformMatrix3fv(this.addr,!1,Gl),ze(e,i)}}function o0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;Hl.set(i),n.uniformMatrix4fv(this.addr,!1,Hl),ze(e,i)}}function l0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function c0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2iv(this.addr,t),ze(e,t)}}function h0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3iv(this.addr,t),ze(e,t)}}function u0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4iv(this.addr,t),ze(e,t)}}function d0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function f0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2uiv(this.addr,t),ze(e,t)}}function p0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3uiv(this.addr,t),ze(e,t)}}function m0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4uiv(this.addr,t),ze(e,t)}}function g0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(Fl.compareFunction=Yc,a=Fl):a=rh,e.setTexture2D(t||a,s)}function v0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||lh,s)}function y0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ch,s)}function x0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||oh,s)}function _0(n){switch(n){case 5126:return e0;case 35664:return i0;case 35665:return n0;case 35666:return s0;case 35674:return a0;case 35675:return r0;case 35676:return o0;case 5124:case 35670:return l0;case 35667:case 35671:return c0;case 35668:case 35672:return h0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return x0}}function M0(n,t){n.uniform1fv(this.addr,t)}function b0(n,t){const e=bs(t,this.size,2);n.uniform2fv(this.addr,e)}function S0(n,t){const e=bs(t,this.size,3);n.uniform3fv(this.addr,e)}function w0(n,t){const e=bs(t,this.size,4);n.uniform4fv(this.addr,e)}function T0(n,t){const e=bs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function E0(n,t){const e=bs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function A0(n,t){const e=bs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function R0(n,t){n.uniform1iv(this.addr,t)}function C0(n,t){n.uniform2iv(this.addr,t)}function P0(n,t){n.uniform3iv(this.addr,t)}function L0(n,t){n.uniform4iv(this.addr,t)}function k0(n,t){n.uniform1uiv(this.addr,t)}function I0(n,t){n.uniform2uiv(this.addr,t)}function D0(n,t){n.uniform3uiv(this.addr,t)}function U0(n,t){n.uniform4uiv(this.addr,t)}function N0(n,t,e){const i=this.cache,s=t.length,a=za(e,s);Be(i,a)||(n.uniform1iv(this.addr,a),ze(i,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||rh,a[r])}function O0(n,t,e){const i=this.cache,s=t.length,a=za(e,s);Be(i,a)||(n.uniform1iv(this.addr,a),ze(i,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||lh,a[r])}function F0(n,t,e){const i=this.cache,s=t.length,a=za(e,s);Be(i,a)||(n.uniform1iv(this.addr,a),ze(i,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||ch,a[r])}function B0(n,t,e){const i=this.cache,s=t.length,a=za(e,s);Be(i,a)||(n.uniform1iv(this.addr,a),ze(i,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||oh,a[r])}function z0(n){switch(n){case 5126:return M0;case 35664:return b0;case 35665:return S0;case 35666:return w0;case 35674:return T0;case 35675:return E0;case 35676:return A0;case 5124:case 35670:return R0;case 35667:case 35671:return C0;case 35668:case 35672:return P0;case 35669:case 35673:return L0;case 5125:return k0;case 36294:return I0;case 36295:return D0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return B0}}class H0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_0(e.type)}}class G0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z0(e.type)}}class V0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],i)}}}const vr=/(\w+)(\])?(\[|\.)?/g;function Wl(n,t){n.seq.push(t),n.map[t.id]=t}function W0(n,t,e){const i=n.name,s=i.length;for(vr.lastIndex=0;;){const a=vr.exec(i),r=vr.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){Wl(e,l===void 0?new H0(o,n,t):new G0(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new V0(o),Wl(e,u)),e=u}}}class Ca{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);W0(a,r,this)}}setValue(t,e,i,s){const a=this.map[e];a!==void 0&&a.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Xl(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const X0=37297;let j0=0;function Y0(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const jl=new Qt;function q0(n){ce._getMatrix(jl,ce.workingColorSpace,n);const t=`mat3( ${jl.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case Ba:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Yl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Y0(n.getShaderSource(t),r)}else return s}function $0(n,t){const e=q0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function K0(n,t){let e;switch(t){case Lc:e="Linear";break;case kc:e="Reinhard";break;case Ic:e="Cineon";break;case wo:e="ACESFilmic";break;case Dc:e="AgX";break;case Uc:e="Neutral";break;case nu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const va=new L;function J0(){ce.getLuminanceCoefficients(va);const n=va.x.toFixed(4),t=va.y.toFixed(4),e=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function Q0(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function tm(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(t,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:n.getAttribLocation(t,r),locationSize:o}}return e}function Us(n){return n!==""}function ql(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $l(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const em=/^[ \t]*#include +<([\w\d./]+)>/gm;function go(n){return n.replace(em,nm)}const im=new Map;function nm(n,t){let e=ee[t];if(e===void 0){const i=im.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return go(e)}const sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kl(n){return n.replace(sm,am)}function am(n,t,e,i){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Jl(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function rm(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===So?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yi&&(t="SHADOWMAP_TYPE_VSM"),t}function om(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case us:case ds:t="ENVMAP_TYPE_CUBE";break;case Fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lm(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ds:t="ENVMAP_MODE_REFRACTION";break}return t}function cm(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pc:t="ENVMAP_BLENDING_MULTIPLY";break;case eu:t="ENVMAP_BLENDING_MIX";break;case iu:t="ENVMAP_BLENDING_ADD";break}return t}function hm(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function um(n,t,e,i){const s=n.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=rm(e),l=om(e),h=lm(e),u=cm(e),d=hm(e),f=Z0(e),v=Q0(a),p=s.createProgram();let m,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Us).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Us).join(`
`),g.length>0&&(g+=`
`)):(m=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),g=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fn?"#define TONE_MAPPING":"",e.toneMapping!==fn?ee.tonemapping_pars_fragment:"",e.toneMapping!==fn?K0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,$0("linearToOutputTexel",e.outputColorSpace),J0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Us).join(`
`)),r=go(r),r=ql(r,e),r=$l(r,e),o=go(o),o=ql(o,e),o=$l(o,e),r=Kl(r),o=Kl(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const b=_+m+r,y=_+g+o,A=Xl(s,s.VERTEX_SHADER,b),R=Xl(s,s.FRAGMENT_SHADER,y);s.attachShader(p,A),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(C){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(p).trim(),k=s.getShaderInfoLog(A).trim(),V=s.getShaderInfoLog(R).trim();let H=!0,U=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,A,R);else{const O=Yl(s,A,"vertex"),D=Yl(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+O+`
`+D)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(k===""||V==="")&&(U=!1);U&&(C.diagnostics={runnable:H,programLog:I,vertexShader:{log:k,prefix:m},fragmentShader:{log:V,prefix:g}})}s.deleteShader(A),s.deleteShader(R),T=new Ca(s,p),x=tm(s,p)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(p,X0)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=R,this}let dm=0;class fm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new pm(t),e.set(t,i)),i}}class pm{constructor(t){this.id=dm++,this.code=t,this.usedTimes=0}}function mm(n,t,e,i,s,a,r){const o=new Jc,c=new fm,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,C,I,k){const V=I.fog,H=k.geometry,U=x.isMeshStandardMaterial?I.environment:null,O=(x.isMeshStandardMaterial?e:t).get(x.envMap||U),D=O&&O.mapping===Fa?O.image.height:null,Q=v[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const Z=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pt=Z!==void 0?Z.length:0;let Mt=0;H.morphAttributes.position!==void 0&&(Mt=1),H.morphAttributes.normal!==void 0&&(Mt=2),H.morphAttributes.color!==void 0&&(Mt=3);let ne,Y,nt,At;if(Q){const Me=Ui[Q];ne=Me.vertexShader,Y=Me.fragmentShader}else ne=x.vertexShader,Y=x.fragmentShader,c.update(x),nt=c.getVertexShaderID(x),At=c.getFragmentShaderID(x);const ct=n.getRenderTarget(),Ft=n.state.buffers.depth.getReversed(),Gt=k.isInstancedMesh===!0,qt=k.isBatchedMesh===!0,pe=!!x.map,jt=!!x.matcap,Le=!!O,F=!!x.aoMap,Xe=!!x.lightMap,se=!!x.bumpMap,Kt=!!x.normalMap,It=!!x.displacementMap,me=!!x.emissiveMap,zt=!!x.metalnessMap,P=!!x.roughnessMap,w=x.anisotropy>0,G=x.clearcoat>0,tt=x.dispersion>0,it=x.iridescence>0,J=x.sheen>0,Dt=x.transmission>0,ft=w&&!!x.anisotropyMap,bt=G&&!!x.clearcoatMap,ue=G&&!!x.clearcoatNormalMap,st=G&&!!x.clearcoatRoughnessMap,St=it&&!!x.iridescenceMap,Vt=it&&!!x.iridescenceThicknessMap,Xt=J&&!!x.sheenColorMap,wt=J&&!!x.sheenRoughnessMap,re=!!x.specularMap,te=!!x.specularColorMap,Ae=!!x.specularIntensityMap,N=Dt&&!!x.transmissionMap,ut=Dt&&!!x.thicknessMap,$=!!x.gradientMap,et=!!x.alphaMap,yt=x.alphaTest>0,mt=!!x.alphaHash,Jt=!!x.extensions;let De=fn;x.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(De=n.toneMapping);const je={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:ne,fragmentShader:Y,defines:x.defines,customVertexShaderID:nt,customFragmentShaderID:At,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:qt,batchingColor:qt&&k._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&k.instanceColor!==null,instancingMorph:Gt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:xs,alphaToCoverage:!!x.alphaToCoverage,map:pe,matcap:jt,envMap:Le,envMapMode:Le&&O.mapping,envMapCubeUVHeight:D,aoMap:F,lightMap:Xe,bumpMap:se,normalMap:Kt,displacementMap:d&&It,emissiveMap:me,normalMapObjectSpace:Kt&&x.normalMapType===ou,normalMapTangentSpace:Kt&&x.normalMapType===jc,metalnessMap:zt,roughnessMap:P,anisotropy:w,anisotropyMap:ft,clearcoat:G,clearcoatMap:bt,clearcoatNormalMap:ue,clearcoatRoughnessMap:st,dispersion:tt,iridescence:it,iridescenceMap:St,iridescenceThicknessMap:Vt,sheen:J,sheenColorMap:Xt,sheenRoughnessMap:wt,specularMap:re,specularColorMap:te,specularIntensityMap:Ae,transmission:Dt,transmissionMap:N,thicknessMap:ut,gradientMap:$,opaque:x.transparent===!1&&x.blending===kn&&x.alphaToCoverage===!1,alphaMap:et,alphaTest:yt,alphaHash:mt,combine:x.combine,mapUv:pe&&p(x.map.channel),aoMapUv:F&&p(x.aoMap.channel),lightMapUv:Xe&&p(x.lightMap.channel),bumpMapUv:se&&p(x.bumpMap.channel),normalMapUv:Kt&&p(x.normalMap.channel),displacementMapUv:It&&p(x.displacementMap.channel),emissiveMapUv:me&&p(x.emissiveMap.channel),metalnessMapUv:zt&&p(x.metalnessMap.channel),roughnessMapUv:P&&p(x.roughnessMap.channel),anisotropyMapUv:ft&&p(x.anisotropyMap.channel),clearcoatMapUv:bt&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:ue&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:wt&&p(x.sheenRoughnessMap.channel),specularMapUv:re&&p(x.specularMap.channel),specularColorMapUv:te&&p(x.specularColorMap.channel),specularIntensityMapUv:Ae&&p(x.specularIntensityMap.channel),transmissionMapUv:N&&p(x.transmissionMap.channel),thicknessMapUv:ut&&p(x.thicknessMap.channel),alphaMapUv:et&&p(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Kt||w),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(pe||et),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ft,skinning:k.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Mt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:De,decodeVideoTexture:pe&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===be,decodeVideoTextureEmissive:me&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ni,flipSided:x.side===ci,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Jt&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&x.extensions.multiDraw===!0||qt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function g(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(_(M,x),b(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function _(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function b(x,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),x.push(o.mask)}function y(x){const M=v[x.type];let C;if(M){const I=Ui[M];C=Vs.clone(I.uniforms)}else C=x.uniforms;return C}function A(x,M){let C;for(let I=0,k=h.length;I<k;I++){const V=h[I];if(V.cacheKey===M){C=V,++C.usedTimes;break}}return C===void 0&&(C=new um(n,M,x,a),h.push(C)),C}function R(x){if(--x.usedTimes===0){const M=h.indexOf(x);h[M]=h[h.length-1],h.pop(),x.destroy()}}function S(x){c.remove(x)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:A,releaseProgram:R,releaseShaderCache:S,programs:h,dispose:T}}function gm(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,c){n.get(r)[o]=c}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:a}}function vm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Zl(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ql(){const n=[];let t=0;const e=[],i=[],s=[];function a(){t=0,e.length=0,i.length=0,s.length=0}function r(u,d,f,v,p,m){let g=n[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:p,group:m},n[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=v,g.renderOrder=u.renderOrder,g.z=p,g.group=m),t++,g}function o(u,d,f,v,p,m){const g=r(u,d,f,v,p,m);f.transmission>0?i.push(g):f.transparent===!0?s.push(g):e.push(g)}function c(u,d,f,v,p,m){const g=r(u,d,f,v,p,m);f.transmission>0?i.unshift(g):f.transparent===!0?s.unshift(g):e.unshift(g)}function l(u,d){e.length>1&&e.sort(u||vm),i.length>1&&i.sort(d||Zl),s.length>1&&s.sort(d||Zl)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:a,push:o,unshift:c,finish:h,sort:l}}function ym(){let n=new WeakMap;function t(i,s){const a=n.get(i);let r;return a===void 0?(r=new Ql,n.set(i,[r])):s>=a.length?(r=new Ql,a.push(r)):r=a[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function xm(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Et};break;case"SpotLight":e={position:new L,direction:new L,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function _m(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Mm=0;function bm(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Sm(n){const t=new xm,e=_m(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);const s=new L,a=new fe,r=new fe;function o(l){let h=0,u=0,d=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let f=0,v=0,p=0,m=0,g=0,_=0,b=0,y=0,A=0,R=0,S=0;l.sort(bm);for(let x=0,M=l.length;x<M;x++){const C=l[x],I=C.color,k=C.intensity,V=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*k,u+=I.g*k,d+=I.b*k;else if(C.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(C.sh.coefficients[U],k);S++}else if(C.isDirectionalLight){const U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const O=C.shadow,D=e.get(C);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize=O.mapSize,i.directionalShadow[f]=D,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=C.shadow.matrix,_++}i.directional[f]=U,f++}else if(C.isSpotLight){const U=t.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(I).multiplyScalar(k),U.distance=V,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,i.spot[p]=U;const O=C.shadow;if(C.map&&(i.spotLightMap[A]=C.map,A++,O.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[p]=O.matrix,C.castShadow){const D=e.get(C);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize=O.mapSize,i.spotShadow[p]=D,i.spotShadowMap[p]=H,y++}p++}else if(C.isRectAreaLight){const U=t.get(C);U.color.copy(I).multiplyScalar(k),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=U,m++}else if(C.isPointLight){const U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){const O=C.shadow,D=e.get(C);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize=O.mapSize,D.shadowCameraNear=O.camera.near,D.shadowCameraFar=O.camera.far,i.pointShadow[v]=D,i.pointShadowMap[v]=H,i.pointShadowMatrix[v]=C.shadow.matrix,b++}i.point[v]=U,v++}else if(C.isHemisphereLight){const U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(k),U.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[g]=U,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const T=i.hash;(T.directionalLength!==f||T.pointLength!==v||T.spotLength!==p||T.rectAreaLength!==m||T.hemiLength!==g||T.numDirectionalShadows!==_||T.numPointShadows!==b||T.numSpotShadows!==y||T.numSpotMaps!==A||T.numLightProbes!==S)&&(i.directional.length=f,i.spot.length=p,i.rectArea.length=m,i.point.length=v,i.hemi.length=g,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+A-R,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=S,T.directionalLength=f,T.pointLength=v,T.spotLength=p,T.rectAreaLength=m,T.hemiLength=g,T.numDirectionalShadows=_,T.numPointShadows=b,T.numSpotShadows=y,T.numSpotMaps=A,T.numLightProbes=S,i.version=Mm++)}function c(l,h){let u=0,d=0,f=0,v=0,p=0;const m=h.matrixWorldInverse;for(let g=0,_=l.length;g<_;g++){const b=l[g];if(b.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(b.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),r.identity(),a.copy(b.matrixWorld),a.premultiply(m),r.extractRotation(a),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),v++}else if(b.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const y=i.hemi[p];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:i}}function tc(n){const t=new Sm(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function a(h){e.push(h)}function r(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function wm(n){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new tc(n),t.set(s,[o])):a>=r.length?(o=new tc(n),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class Tm extends qs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Em extends qs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Am=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rm=`uniform sampler2D shadow_pass;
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
}`;function Cm(n,t,e){let i=new Io;const s=new lt,a=new lt,r=new we,o=new Tm({depthPacking:ru}),c=new Em,l={},h=e.maxTextureSize,u={[mn]:ci,[ci]:mn,[ni]:ni},d=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Am,fragmentShader:Rm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new Ve;v.setAttribute("position",new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new dt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=So;let g=this.type;this.render=function(R,S,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const x=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Ki),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const k=g!==Yi&&this.type===Yi,V=g===Yi&&this.type!==Yi;for(let H=0,U=R.length;H<U;H++){const O=R[H],D=O.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const Q=D.getFrameExtents();if(s.multiply(Q),a.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/Q.x),s.x=a.x*Q.x,D.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/Q.y),s.y=a.y*Q.y,D.mapSize.y=a.y)),D.map===null||k===!0||V===!0){const pt=this.type!==Yi?{minFilter:gi,magFilter:gi}:{};D.map!==null&&D.map.dispose(),D.map=new Ii(s.x,s.y,pt),D.map.texture.name=O.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();const Z=D.getViewportCount();for(let pt=0;pt<Z;pt++){const Mt=D.getViewport(pt);r.set(a.x*Mt.x,a.y*Mt.y,a.x*Mt.z,a.y*Mt.w),I.viewport(r),D.updateMatrices(O,pt),i=D.getFrustum(),y(S,T,D.camera,O,this.type)}D.isPointLightShadow!==!0&&this.type===Yi&&_(D,T),D.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(x,M,C)};function _(R,S){const T=t.update(p);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ii(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(S,null,T,d,p,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(S,null,T,f,p,null)}function b(R,S,T,x){let M=null;const C=T.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)M=C;else if(M=T.isPointLight===!0?c:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const I=M.uuid,k=S.uuid;let V=l[I];V===void 0&&(V={},l[I]=V);let H=V[k];H===void 0&&(H=M.clone(),V[k]=H,S.addEventListener("dispose",A)),M=H}if(M.visible=S.visible,M.wireframe=S.wireframe,x===Yi?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:u[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const I=n.properties.get(M);I.light=T}return M}function y(R,S,T,x,M){if(R.visible===!1)return;if(R.layers.test(S.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Yi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,R.matrixWorld);const k=t.update(R),V=R.material;if(Array.isArray(V)){const H=k.groups;for(let U=0,O=H.length;U<O;U++){const D=H[U],Q=V[D.materialIndex];if(Q&&Q.visible){const Z=b(R,Q,x,M);R.onBeforeShadow(n,R,S,T,k,Z,D),n.renderBufferDirect(T,null,k,Z,R,D),R.onAfterShadow(n,R,S,T,k,Z,D)}}}else if(V.visible){const H=b(R,V,x,M);R.onBeforeShadow(n,R,S,T,k,H,null),n.renderBufferDirect(T,null,k,H,R,null),R.onAfterShadow(n,R,S,T,k,H,null)}}const I=R.children;for(let k=0,V=I.length;k<V;k++)y(I[k],S,T,x,M)}function A(R){R.target.removeEventListener("dispose",A);for(const T in l){const x=l[T],M=R.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}const Pm={[Ir]:Dr,[Ur]:Fr,[Nr]:Br,[hs]:Or,[Dr]:Ir,[Fr]:Ur,[Br]:Nr,[Or]:hs};function Lm(n,t){function e(){let N=!1;const ut=new we;let $=null;const et=new we(0,0,0,0);return{setMask:function(yt){$!==yt&&!N&&(n.colorMask(yt,yt,yt,yt),$=yt)},setLocked:function(yt){N=yt},setClear:function(yt,mt,Jt,De,je){je===!0&&(yt*=De,mt*=De,Jt*=De),ut.set(yt,mt,Jt,De),et.equals(ut)===!1&&(n.clearColor(yt,mt,Jt,De),et.copy(ut))},reset:function(){N=!1,$=null,et.set(-1,0,0,0)}}}function i(){let N=!1,ut=!1,$=null,et=null,yt=null;return{setReversed:function(mt){if(ut!==mt){const Jt=t.get("EXT_clip_control");ut?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);const De=yt;yt=null,this.setClear(De)}ut=mt},getReversed:function(){return ut},setTest:function(mt){mt?ct(n.DEPTH_TEST):Ft(n.DEPTH_TEST)},setMask:function(mt){$!==mt&&!N&&(n.depthMask(mt),$=mt)},setFunc:function(mt){if(ut&&(mt=Pm[mt]),et!==mt){switch(mt){case Ir:n.depthFunc(n.NEVER);break;case Dr:n.depthFunc(n.ALWAYS);break;case Ur:n.depthFunc(n.LESS);break;case hs:n.depthFunc(n.LEQUAL);break;case Nr:n.depthFunc(n.EQUAL);break;case Or:n.depthFunc(n.GEQUAL);break;case Fr:n.depthFunc(n.GREATER);break;case Br:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}et=mt}},setLocked:function(mt){N=mt},setClear:function(mt){yt!==mt&&(ut&&(mt=1-mt),n.clearDepth(mt),yt=mt)},reset:function(){N=!1,$=null,et=null,yt=null,ut=!1}}}function s(){let N=!1,ut=null,$=null,et=null,yt=null,mt=null,Jt=null,De=null,je=null;return{setTest:function(Me){N||(Me?ct(n.STENCIL_TEST):Ft(n.STENCIL_TEST))},setMask:function(Me){ut!==Me&&!N&&(n.stencilMask(Me),ut=Me)},setFunc:function(Me,wi,zi){($!==Me||et!==wi||yt!==zi)&&(n.stencilFunc(Me,wi,zi),$=Me,et=wi,yt=zi)},setOp:function(Me,wi,zi){(mt!==Me||Jt!==wi||De!==zi)&&(n.stencilOp(Me,wi,zi),mt=Me,Jt=wi,De=zi)},setLocked:function(Me){N=Me},setClear:function(Me){je!==Me&&(n.clearStencil(Me),je=Me)},reset:function(){N=!1,ut=null,$=null,et=null,yt=null,mt=null,Jt=null,De=null,je=null}}}const a=new e,r=new i,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],v=null,p=!1,m=null,g=null,_=null,b=null,y=null,A=null,R=null,S=new Et(0,0,0),T=0,x=!1,M=null,C=null,I=null,k=null,V=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,O=0;const D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(D)[1]),U=O>=1):D.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),U=O>=2);let Q=null,Z={};const pt=n.getParameter(n.SCISSOR_BOX),Mt=n.getParameter(n.VIEWPORT),ne=new we().fromArray(pt),Y=new we().fromArray(Mt);function nt(N,ut,$,et){const yt=new Uint8Array(4),mt=n.createTexture();n.bindTexture(N,mt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<$;Jt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,et,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(ut+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return mt}const At={};At[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ct(n.DEPTH_TEST),r.setFunc(hs),se(!1),Kt(nl),ct(n.CULL_FACE),F(Ki);function ct(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Ft(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Gt(N,ut){return u[N]!==ut?(n.bindFramebuffer(N,ut),u[N]=ut,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ut),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function qt(N,ut){let $=f,et=!1;if(N){$=d.get(ut),$===void 0&&($=[],d.set(ut,$));const yt=N.textures;if($.length!==yt.length||$[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,Jt=yt.length;mt<Jt;mt++)$[mt]=n.COLOR_ATTACHMENT0+mt;$.length=yt.length,et=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,et=!0);et&&n.drawBuffers($)}function pe(N){return v!==N?(n.useProgram(N),v=N,!0):!1}const jt={[Rn]:n.FUNC_ADD,[Fh]:n.FUNC_SUBTRACT,[Bh]:n.FUNC_REVERSE_SUBTRACT};jt[zh]=n.MIN,jt[Hh]=n.MAX;const Le={[Gh]:n.ZERO,[Vh]:n.ONE,[Wh]:n.SRC_COLOR,[Lr]:n.SRC_ALPHA,[Kh]:n.SRC_ALPHA_SATURATE,[qh]:n.DST_COLOR,[jh]:n.DST_ALPHA,[Xh]:n.ONE_MINUS_SRC_COLOR,[kr]:n.ONE_MINUS_SRC_ALPHA,[$h]:n.ONE_MINUS_DST_COLOR,[Yh]:n.ONE_MINUS_DST_ALPHA,[Jh]:n.CONSTANT_COLOR,[Zh]:n.ONE_MINUS_CONSTANT_COLOR,[Qh]:n.CONSTANT_ALPHA,[tu]:n.ONE_MINUS_CONSTANT_ALPHA};function F(N,ut,$,et,yt,mt,Jt,De,je,Me){if(N===Ki){p===!0&&(Ft(n.BLEND),p=!1);return}if(p===!1&&(ct(n.BLEND),p=!0),N!==Oh){if(N!==m||Me!==x){if((g!==Rn||y!==Rn)&&(n.blendEquation(n.FUNC_ADD),g=Rn,y=Rn),Me)switch(N){case kn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qi:n.blendFunc(n.ONE,n.ONE);break;case sl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case al:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case kn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case sl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case al:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,b=null,A=null,R=null,S.set(0,0,0),T=0,m=N,x=Me}return}yt=yt||ut,mt=mt||$,Jt=Jt||et,(ut!==g||yt!==y)&&(n.blendEquationSeparate(jt[ut],jt[yt]),g=ut,y=yt),($!==_||et!==b||mt!==A||Jt!==R)&&(n.blendFuncSeparate(Le[$],Le[et],Le[mt],Le[Jt]),_=$,b=et,A=mt,R=Jt),(De.equals(S)===!1||je!==T)&&(n.blendColor(De.r,De.g,De.b,je),S.copy(De),T=je),m=N,x=!1}function Xe(N,ut){N.side===ni?Ft(n.CULL_FACE):ct(n.CULL_FACE);let $=N.side===ci;ut&&($=!$),se($),N.blending===kn&&N.transparent===!1?F(Ki):F(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);const et=N.stencilWrite;o.setTest(et),et&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),me(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):Ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function se(N){M!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),M=N)}function Kt(N){N!==Uh?(ct(n.CULL_FACE),N!==C&&(N===nl?n.cullFace(n.BACK):N===Nh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ft(n.CULL_FACE),C=N}function It(N){N!==I&&(U&&n.lineWidth(N),I=N)}function me(N,ut,$){N?(ct(n.POLYGON_OFFSET_FILL),(k!==ut||V!==$)&&(n.polygonOffset(ut,$),k=ut,V=$)):Ft(n.POLYGON_OFFSET_FILL)}function zt(N){N?ct(n.SCISSOR_TEST):Ft(n.SCISSOR_TEST)}function P(N){N===void 0&&(N=n.TEXTURE0+H-1),Q!==N&&(n.activeTexture(N),Q=N)}function w(N,ut,$){$===void 0&&(Q===null?$=n.TEXTURE0+H-1:$=Q);let et=Z[$];et===void 0&&(et={type:void 0,texture:void 0},Z[$]=et),(et.type!==N||et.texture!==ut)&&(Q!==$&&(n.activeTexture($),Q=$),n.bindTexture(N,ut||At[N]),et.type=N,et.texture=ut)}function G(){const N=Z[Q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function tt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Vt(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Xt(N){ne.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ne.copy(N))}function wt(N){Y.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Y.copy(N))}function re(N,ut){let $=l.get(ut);$===void 0&&($=new WeakMap,l.set(ut,$));let et=$.get(N);et===void 0&&(et=n.getUniformBlockIndex(ut,N.name),$.set(N,et))}function te(N,ut){const et=l.get(ut).get(N);c.get(ut)!==et&&(n.uniformBlockBinding(ut,et,N.__bindingPointIndex),c.set(ut,et))}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,Z={},u={},d=new WeakMap,f=[],v=null,p=!1,m=null,g=null,_=null,b=null,y=null,A=null,R=null,S=new Et(0,0,0),T=0,x=!1,M=null,C=null,I=null,k=null,V=null,ne.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ct,disable:Ft,bindFramebuffer:Gt,drawBuffers:qt,useProgram:pe,setBlending:F,setMaterial:Xe,setFlipSided:se,setCullFace:Kt,setLineWidth:It,setPolygonOffset:me,setScissorTest:zt,activeTexture:P,bindTexture:w,unbindTexture:G,compressedTexImage2D:tt,compressedTexImage3D:it,texImage2D:St,texImage3D:Vt,updateUBOMapping:re,uniformBlockBinding:te,texStorage2D:ue,texStorage3D:st,texSubImage2D:J,texSubImage3D:Dt,compressedTexSubImage2D:ft,compressedTexSubImage3D:bt,scissor:Xt,viewport:wt,reset:Ae}}function ec(n,t,e,i){const s=km(i);switch(e){case zc:return n*t;case Gc:return n*t;case Vc:return n*t*2;case Ro:return n*t/s.components*s.byteLength;case Co:return n*t/s.components*s.byteLength;case Wc:return n*t*2/s.components*s.byteLength;case Po:return n*t*2/s.components*s.byteLength;case Hc:return n*t*3/s.components*s.byteLength;case ki:return n*t*4/s.components*s.byteLength;case Lo:return n*t*4/s.components*s.byteLength;case wa:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ea:case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wr:case jr:return Math.max(n,16)*Math.max(t,8)/4;case Vr:case Xr:return Math.max(n,8)*Math.max(t,8)/2;case Yr:case qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $r:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jr:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zr:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Qr:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case to:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case eo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case io:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case no:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case so:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ao:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ro:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case oo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case lo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case co:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ra:case ho:case uo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xc:case fo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case po:case mo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function km(n){switch(n){case tn:case Oc:return{byteLength:1,components:1};case Hs:case Fc:case Ji:return{byteLength:2,components:1};case Eo:case Ao:return{byteLength:2,components:4};case Un:case To:case Fi:return{byteLength:4,components:1};case Bc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Im(n,t,e,i,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,w){return f?new OffscreenCanvas(P,w):Ia("canvas")}function p(P,w,G){let tt=1;const it=zt(P);if((it.width>G||it.height>G)&&(tt=G/Math.max(it.width,it.height)),tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const J=Math.floor(tt*it.width),Dt=Math.floor(tt*it.height);u===void 0&&(u=v(J,Dt));const ft=w?v(J,Dt):u;return ft.width=J,ft.height=Dt,ft.getContext("2d").drawImage(P,0,0,J,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+J+"x"+Dt+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function m(P){return P.generateMipmaps}function g(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(P,w,G,tt,it=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=w;if(w===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),w===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),w===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),w===n.RGBA){const Dt=it?Ba:ce.getTransfer(tt);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=Dt===be?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(P,w){let G;return P?w===null||w===Un||w===fs?G=n.DEPTH24_STENCIL8:w===Fi?G=n.DEPTH32F_STENCIL8:w===Hs&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Un||w===fs?G=n.DEPTH_COMPONENT24:w===Fi?G=n.DEPTH_COMPONENT32F:w===Hs&&(G=n.DEPTH_COMPONENT16),G}function A(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==gi&&P.minFilter!==Oi?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function R(P){const w=P.target;w.removeEventListener("dispose",R),T(w),w.isVideoTexture&&h.delete(w)}function S(P){const w=P.target;w.removeEventListener("dispose",S),M(w)}function T(P){const w=i.get(P);if(w.__webglInit===void 0)return;const G=P.source,tt=d.get(G);if(tt){const it=tt[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&x(P),Object.keys(tt).length===0&&d.delete(G)}i.remove(P)}function x(P){const w=i.get(P);n.deleteTexture(w.__webglTexture);const G=P.source,tt=d.get(G);delete tt[w.__cacheKey],r.memory.textures--}function M(P){const w=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(w.__webglFramebuffer[tt]))for(let it=0;it<w.__webglFramebuffer[tt].length;it++)n.deleteFramebuffer(w.__webglFramebuffer[tt][it]);else n.deleteFramebuffer(w.__webglFramebuffer[tt]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let tt=0;tt<w.__webglFramebuffer.length;tt++)n.deleteFramebuffer(w.__webglFramebuffer[tt]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let tt=0;tt<w.__webglColorRenderbuffer.length;tt++)w.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[tt]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=P.textures;for(let tt=0,it=G.length;tt<it;tt++){const J=i.get(G[tt]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),r.memory.textures--),i.remove(G[tt])}i.remove(P)}let C=0;function I(){C=0}function k(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function V(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function H(P,w){const G=i.get(P);if(P.isVideoTexture&&It(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const tt=P.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,P,w);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function U(P,w){const G=i.get(P);if(P.version>0&&G.__version!==P.version){Y(G,P,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function O(P,w){const G=i.get(P);if(P.version>0&&G.__version!==P.version){Y(G,P,w);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function D(P,w){const G=i.get(P);if(P.version>0&&G.__version!==P.version){nt(G,P,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}const Q={[pn]:n.REPEAT,[Pn]:n.CLAMP_TO_EDGE,[Gr]:n.MIRRORED_REPEAT},Z={[gi]:n.NEAREST,[su]:n.NEAREST_MIPMAP_NEAREST,[Js]:n.NEAREST_MIPMAP_LINEAR,[Oi]:n.LINEAR,[Wa]:n.LINEAR_MIPMAP_NEAREST,[dn]:n.LINEAR_MIPMAP_LINEAR},pt={[lu]:n.NEVER,[pu]:n.ALWAYS,[cu]:n.LESS,[Yc]:n.LEQUAL,[hu]:n.EQUAL,[fu]:n.GEQUAL,[uu]:n.GREATER,[du]:n.NOTEQUAL};function Mt(P,w){if(w.type===Fi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Oi||w.magFilter===Wa||w.magFilter===Js||w.magFilter===dn||w.minFilter===Oi||w.minFilter===Wa||w.minFilter===Js||w.minFilter===dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Q[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Q[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Q[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Z[w.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Z[w.minFilter]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===gi||w.minFilter!==Js&&w.minFilter!==dn||w.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ne(P,w){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",R));const tt=w.source;let it=d.get(tt);it===void 0&&(it={},d.set(tt,it));const J=V(w);if(J!==P.__cacheKey){it[J]===void 0&&(it[J]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,G=!0),it[J].usedTimes++;const Dt=it[P.__cacheKey];Dt!==void 0&&(it[P.__cacheKey].usedTimes--,Dt.usedTimes===0&&x(w)),P.__cacheKey=J,P.__webglTexture=it[J].texture}return G}function Y(P,w,G){let tt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=n.TEXTURE_3D);const it=ne(P,w),J=w.source;e.bindTexture(tt,P.__webglTexture,n.TEXTURE0+G);const Dt=i.get(J);if(J.version!==Dt.__version||it===!0){e.activeTexture(n.TEXTURE0+G);const ft=ce.getPrimaries(ce.workingColorSpace),bt=w.colorSpace===un?null:ce.getPrimaries(w.colorSpace),ue=w.colorSpace===un||ft===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let st=p(w.image,!1,s.maxTextureSize);st=me(w,st);const St=a.convert(w.format,w.colorSpace),Vt=a.convert(w.type);let Xt=b(w.internalFormat,St,Vt,w.colorSpace,w.isVideoTexture);Mt(tt,w);let wt;const re=w.mipmaps,te=w.isVideoTexture!==!0,Ae=Dt.__version===void 0||it===!0,N=J.dataReady,ut=A(w,st);if(w.isDepthTexture)Xt=y(w.format===ps,w.type),Ae&&(te?e.texStorage2D(n.TEXTURE_2D,1,Xt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,Xt,st.width,st.height,0,St,Vt,null));else if(w.isDataTexture)if(re.length>0){te&&Ae&&e.texStorage2D(n.TEXTURE_2D,ut,Xt,re[0].width,re[0].height);for(let $=0,et=re.length;$<et;$++)wt=re[$],te?N&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,wt.width,wt.height,St,Vt,wt.data):e.texImage2D(n.TEXTURE_2D,$,Xt,wt.width,wt.height,0,St,Vt,wt.data);w.generateMipmaps=!1}else te?(Ae&&e.texStorage2D(n.TEXTURE_2D,ut,Xt,st.width,st.height),N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,st.width,st.height,St,Vt,st.data)):e.texImage2D(n.TEXTURE_2D,0,Xt,st.width,st.height,0,St,Vt,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){te&&Ae&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,Xt,re[0].width,re[0].height,st.depth);for(let $=0,et=re.length;$<et;$++)if(wt=re[$],w.format!==ki)if(St!==null)if(te){if(N)if(w.layerUpdates.size>0){const yt=ec(wt.width,wt.height,w.format,w.type);for(const mt of w.layerUpdates){const Jt=wt.data.subarray(mt*yt/wt.data.BYTES_PER_ELEMENT,(mt+1)*yt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,mt,wt.width,wt.height,1,St,Jt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,wt.width,wt.height,st.depth,St,wt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Xt,wt.width,wt.height,st.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?N&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,wt.width,wt.height,st.depth,St,Vt,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,$,Xt,wt.width,wt.height,st.depth,0,St,Vt,wt.data)}else{te&&Ae&&e.texStorage2D(n.TEXTURE_2D,ut,Xt,re[0].width,re[0].height);for(let $=0,et=re.length;$<et;$++)wt=re[$],w.format!==ki?St!==null?te?N&&e.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,wt.width,wt.height,St,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,$,Xt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?N&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,wt.width,wt.height,St,Vt,wt.data):e.texImage2D(n.TEXTURE_2D,$,Xt,wt.width,wt.height,0,St,Vt,wt.data)}else if(w.isDataArrayTexture)if(te){if(Ae&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,Xt,st.width,st.height,st.depth),N)if(w.layerUpdates.size>0){const $=ec(st.width,st.height,w.format,w.type);for(const et of w.layerUpdates){const yt=st.data.subarray(et*$/st.data.BYTES_PER_ELEMENT,(et+1)*$/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,st.width,st.height,1,St,Vt,yt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,St,Vt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Xt,st.width,st.height,st.depth,0,St,Vt,st.data);else if(w.isData3DTexture)te?(Ae&&e.texStorage3D(n.TEXTURE_3D,ut,Xt,st.width,st.height,st.depth),N&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,St,Vt,st.data)):e.texImage3D(n.TEXTURE_3D,0,Xt,st.width,st.height,st.depth,0,St,Vt,st.data);else if(w.isFramebufferTexture){if(Ae)if(te)e.texStorage2D(n.TEXTURE_2D,ut,Xt,st.width,st.height);else{let $=st.width,et=st.height;for(let yt=0;yt<ut;yt++)e.texImage2D(n.TEXTURE_2D,yt,Xt,$,et,0,St,Vt,null),$>>=1,et>>=1}}else if(re.length>0){if(te&&Ae){const $=zt(re[0]);e.texStorage2D(n.TEXTURE_2D,ut,Xt,$.width,$.height)}for(let $=0,et=re.length;$<et;$++)wt=re[$],te?N&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,St,Vt,wt):e.texImage2D(n.TEXTURE_2D,$,Xt,St,Vt,wt);w.generateMipmaps=!1}else if(te){if(Ae){const $=zt(st);e.texStorage2D(n.TEXTURE_2D,ut,Xt,$.width,$.height)}N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,Vt,st)}else e.texImage2D(n.TEXTURE_2D,0,Xt,St,Vt,st);m(w)&&g(tt),Dt.__version=J.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function nt(P,w,G){if(w.image.length!==6)return;const tt=ne(P,w),it=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);const J=i.get(it);if(it.version!==J.__version||tt===!0){e.activeTexture(n.TEXTURE0+G);const Dt=ce.getPrimaries(ce.workingColorSpace),ft=w.colorSpace===un?null:ce.getPrimaries(w.colorSpace),bt=w.colorSpace===un||Dt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const ue=w.isCompressedTexture||w.image[0].isCompressedTexture,st=w.image[0]&&w.image[0].isDataTexture,St=[];for(let et=0;et<6;et++)!ue&&!st?St[et]=p(w.image[et],!0,s.maxCubemapSize):St[et]=st?w.image[et].image:w.image[et],St[et]=me(w,St[et]);const Vt=St[0],Xt=a.convert(w.format,w.colorSpace),wt=a.convert(w.type),re=b(w.internalFormat,Xt,wt,w.colorSpace),te=w.isVideoTexture!==!0,Ae=J.__version===void 0||tt===!0,N=it.dataReady;let ut=A(w,Vt);Mt(n.TEXTURE_CUBE_MAP,w);let $;if(ue){te&&Ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,re,Vt.width,Vt.height);for(let et=0;et<6;et++){$=St[et].mipmaps;for(let yt=0;yt<$.length;yt++){const mt=$[yt];w.format!==ki?Xt!==null?te?N&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,0,0,mt.width,mt.height,Xt,mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,re,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,0,0,mt.width,mt.height,Xt,wt,mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,re,mt.width,mt.height,0,Xt,wt,mt.data)}}}else{if($=w.mipmaps,te&&Ae){$.length>0&&ut++;const et=zt(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,re,et.width,et.height)}for(let et=0;et<6;et++)if(st){te?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,St[et].width,St[et].height,Xt,wt,St[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,re,St[et].width,St[et].height,0,Xt,wt,St[et].data);for(let yt=0;yt<$.length;yt++){const Jt=$[yt].image[et].image;te?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,0,0,Jt.width,Jt.height,Xt,wt,Jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,re,Jt.width,Jt.height,0,Xt,wt,Jt.data)}}else{te?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Xt,wt,St[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,re,Xt,wt,St[et]);for(let yt=0;yt<$.length;yt++){const mt=$[yt];te?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,0,0,Xt,wt,mt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,re,Xt,wt,mt.image[et])}}}m(w)&&g(n.TEXTURE_CUBE_MAP),J.__version=it.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function At(P,w,G,tt,it,J){const Dt=a.convert(G.format,G.colorSpace),ft=a.convert(G.type),bt=b(G.internalFormat,Dt,ft,G.colorSpace),ue=i.get(w),st=i.get(G);if(st.__renderTarget=w,!ue.__hasExternalTextures){const St=Math.max(1,w.width>>J),Vt=Math.max(1,w.height>>J);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,J,bt,St,Vt,w.depth,0,Dt,ft,null):e.texImage2D(it,J,bt,St,Vt,0,Dt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Kt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,it,st.__webglTexture,0,se(w)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,it,st.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(P,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){const tt=w.depthTexture,it=tt&&tt.isDepthTexture?tt.type:null,J=y(w.stencilBuffer,it),Dt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=se(w);Kt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,J,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,J,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,J,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,P)}else{const tt=w.textures;for(let it=0;it<tt.length;it++){const J=tt[it],Dt=a.convert(J.format,J.colorSpace),ft=a.convert(J.type),bt=b(J.internalFormat,Dt,ft,J.colorSpace),ue=se(w);G&&Kt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,bt,w.width,w.height):Kt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,bt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,bt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=i.get(w.depthTexture);tt.__renderTarget=w,(!tt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);const it=tt.__webglTexture,J=se(w);if(w.depthTexture.format===rs)Kt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(w.depthTexture.format===ps)Kt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Gt(P){const w=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const tt=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){const it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",it)};tt.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=tt}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ft(w.__webglFramebuffer,P)}else if(G){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=n.createRenderbuffer(),ct(w.__webglDepthbuffer[tt],P,!1);else{const it=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,J)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ct(w.__webglDepthbuffer,P,!1);else{const tt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,it)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(P,w,G){const tt=i.get(P);w!==void 0&&At(tt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Gt(P)}function pe(P){const w=P.texture,G=i.get(P),tt=i.get(w);P.addEventListener("dispose",S);const it=P.textures,J=P.isWebGLCubeRenderTarget===!0,Dt=it.length>1;if(Dt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=w.version,r.memory.textures++),J){G.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[ft]=[];for(let bt=0;bt<w.mipmaps.length;bt++)G.__webglFramebuffer[ft][bt]=n.createFramebuffer()}else G.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)G.__webglFramebuffer[ft]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let ft=0,bt=it.length;ft<bt;ft++){const ue=i.get(it[ft]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),r.memory.textures++)}if(P.samples>0&&Kt(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ft=0;ft<it.length;ft++){const bt=it[ft];G.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ft]);const ue=a.convert(bt.format,bt.colorSpace),st=a.convert(bt.type),St=b(bt.internalFormat,ue,st,bt.colorSpace,P.isXRRenderTarget===!0),Vt=se(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,St,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,G.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),Mt(n.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)At(G.__webglFramebuffer[ft][bt],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt);else At(G.__webglFramebuffer[ft],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(w)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let ft=0,bt=it.length;ft<bt;ft++){const ue=it[ft],st=i.get(ue);e.bindTexture(n.TEXTURE_2D,st.__webglTexture),Mt(n.TEXTURE_2D,ue),At(G.__webglFramebuffer,P,ue,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),m(ue)&&g(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,tt.__webglTexture),Mt(ft,w),w.mipmaps&&w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)At(G.__webglFramebuffer[bt],P,w,n.COLOR_ATTACHMENT0,ft,bt);else At(G.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,ft,0);m(w)&&g(ft),e.unbindTexture()}P.depthBuffer&&Gt(P)}function jt(P){const w=P.textures;for(let G=0,tt=w.length;G<tt;G++){const it=w[G];if(m(it)){const J=_(P),Dt=i.get(it).__webglTexture;e.bindTexture(J,Dt),g(J),e.unbindTexture()}}}const Le=[],F=[];function Xe(P){if(P.samples>0){if(Kt(P)===!1){const w=P.textures,G=P.width,tt=P.height;let it=n.COLOR_BUFFER_BIT;const J=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(P),ft=w.length>1;if(ft)for(let bt=0;bt<w.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let bt=0;bt<w.length;bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[bt]);const ue=i.get(w[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,G,tt,0,0,G,tt,it,n.NEAREST),c===!0&&(Le.length=0,F.length=0,Le.push(n.COLOR_ATTACHMENT0+bt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Le.push(J),F.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let bt=0;bt<w.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[bt]);const ue=i.get(w[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,ue,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function se(P){return Math.min(s.maxSamples,P.samples)}function Kt(P){const w=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function It(P){const w=r.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function me(P,w){const G=P.colorSpace,tt=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==xs&&G!==un&&(ce.getTransfer(G)===be?(tt!==ki||it!==tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function zt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=I,this.setTexture2D=H,this.setTexture2DArray=U,this.setTexture3D=O,this.setTextureCube=D,this.rebindTextures=qt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Kt}function Dm(n,t){function e(i,s=un){let a;const r=ce.getTransfer(s);if(i===tn)return n.UNSIGNED_BYTE;if(i===Eo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ao)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Oc)return n.BYTE;if(i===Fc)return n.SHORT;if(i===Hs)return n.UNSIGNED_SHORT;if(i===To)return n.INT;if(i===Un)return n.UNSIGNED_INT;if(i===Fi)return n.FLOAT;if(i===Ji)return n.HALF_FLOAT;if(i===zc)return n.ALPHA;if(i===Hc)return n.RGB;if(i===ki)return n.RGBA;if(i===Gc)return n.LUMINANCE;if(i===Vc)return n.LUMINANCE_ALPHA;if(i===rs)return n.DEPTH_COMPONENT;if(i===ps)return n.DEPTH_STENCIL;if(i===Ro)return n.RED;if(i===Co)return n.RED_INTEGER;if(i===Wc)return n.RG;if(i===Po)return n.RG_INTEGER;if(i===Lo)return n.RGBA_INTEGER;if(i===wa||i===Ta||i===Ea||i===Aa)if(r===be)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===wa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===wa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ea)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Aa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vr||i===Wr||i===Xr||i===jr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Vr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yr||i===qr||i===$r)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Yr||i===qr)return r===be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===$r)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Kr||i===Jr||i===Zr||i===Qr||i===to||i===eo||i===io||i===no||i===so||i===ao||i===ro||i===oo||i===lo||i===co)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Kr)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jr)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zr)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qr)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===to)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eo)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===io)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===no)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===so)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ao)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ro)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oo)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lo)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===co)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ra||i===ho||i===uo)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Ra)return r===be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ho)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xc||i===fo||i===po||i===mo)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ra)return a.COMPRESSED_RED_RGTC1_EXT;if(i===fo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===po)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class Um extends oi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ve extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nm={type:"move"};class yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const p of t.hand.values()){const m=e.getJointPose(p,i),g=this._getHandJoint(l,p);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;l.inputState.pinching&&d>f+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ve;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Om=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fm=`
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

}`;class Bm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Ze,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ne({vertexShader:Om,fragmentShader:Fm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dt(new ke(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zm extends _s{constructor(t,e){super();const i=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,v=null;const p=new Bm,m=e.getContextAttributes();let g=null,_=null;const b=[],y=[],A=new lt;let R=null;const S=new oi;S.viewport=new we;const T=new oi;T.viewport=new we;const x=[S,T],M=new Um;let C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=b[Y];return nt===void 0&&(nt=new yr,b[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=b[Y];return nt===void 0&&(nt=new yr,b[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=b[Y];return nt===void 0&&(nt=new yr,b[Y]=nt),nt.getHandSpace()};function k(Y){const nt=y.indexOf(Y.inputSource);if(nt===-1)return;const At=b[nt];At!==void 0&&(At.update(Y.inputSource,Y.frame,l||r),At.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",H);for(let Y=0;Y<b.length;Y++){const nt=y[Y];nt!==null&&(y[Y]=null,b[Y].disconnect(nt))}C=null,I=null,p.reset(),t.setRenderTarget(g),f=null,d=null,u=null,s=null,_=null,ne.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",V),s.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ii(f.framebufferWidth,f.framebufferHeight,{format:ki,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,At=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?ps:rs,At=m.stencil?fs:Un);const Ft={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:a};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ii(d.textureWidth,d.textureHeight,{format:ki,type:tn,depthTexture:new ah(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(Y){for(let nt=0;nt<Y.removed.length;nt++){const At=Y.removed[nt],ct=y.indexOf(At);ct>=0&&(y[ct]=null,b[ct].disconnect(At))}for(let nt=0;nt<Y.added.length;nt++){const At=Y.added[nt];let ct=y.indexOf(At);if(ct===-1){for(let Gt=0;Gt<b.length;Gt++)if(Gt>=y.length){y.push(At),ct=Gt;break}else if(y[Gt]===null){y[Gt]=At,ct=Gt;break}if(ct===-1)break}const Ft=b[ct];Ft&&Ft.connect(At)}}const U=new L,O=new L;function D(Y,nt,At){U.setFromMatrixPosition(nt.matrixWorld),O.setFromMatrixPosition(At.matrixWorld);const ct=U.distanceTo(O),Ft=nt.projectionMatrix.elements,Gt=At.projectionMatrix.elements,qt=Ft[14]/(Ft[10]-1),pe=Ft[14]/(Ft[10]+1),jt=(Ft[9]+1)/Ft[5],Le=(Ft[9]-1)/Ft[5],F=(Ft[8]-1)/Ft[0],Xe=(Gt[8]+1)/Gt[0],se=qt*F,Kt=qt*Xe,It=ct/(-F+Xe),me=It*-F;if(nt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(me),Y.translateZ(It),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ft[10]===-1)Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const zt=qt+It,P=pe+It,w=se-me,G=Kt+(ct-me),tt=jt*pe/P*zt,it=Le*pe/P*zt;Y.projectionMatrix.makePerspective(w,G,tt,it,zt,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Q(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let nt=Y.near,At=Y.far;p.texture!==null&&(p.depthNear>0&&(nt=p.depthNear),p.depthFar>0&&(At=p.depthFar)),M.near=T.near=S.near=nt,M.far=T.far=S.far=At,(C!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,I=M.far),S.layers.mask=Y.layers.mask|2,T.layers.mask=Y.layers.mask|4,M.layers.mask=S.layers.mask|T.layers.mask;const ct=Y.parent,Ft=M.cameras;Q(M,ct);for(let Gt=0;Gt<Ft.length;Gt++)Q(Ft[Gt],ct);Ft.length===2?D(M,S,T):M.projectionMatrix.copy(S.projectionMatrix),Z(Y,M,ct)};function Z(Y,nt,At){At===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(At.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Gs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(M)};let pt=null;function Mt(Y,nt){if(h=nt.getViewerPose(l||r),v=nt,h!==null){const At=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let ct=!1;At.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let Gt=0;Gt<At.length;Gt++){const qt=At[Gt];let pe=null;if(f!==null)pe=f.getViewport(qt);else{const Le=u.getViewSubImage(d,qt);pe=Le.viewport,Gt===0&&(t.setRenderTargetTextures(_,Le.colorTexture,d.ignoreDepthValues?void 0:Le.depthStencilTexture),t.setRenderTarget(_))}let jt=x[Gt];jt===void 0&&(jt=new oi,jt.layers.enable(Gt),jt.viewport=new we,x[Gt]=jt),jt.matrix.fromArray(qt.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(qt.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(pe.x,pe.y,pe.width,pe.height),Gt===0&&(M.matrix.copy(jt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(jt)}const Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){const Gt=u.getDepthInformation(At[0]);Gt&&Gt.isValid&&Gt.texture&&p.init(t,Gt,s.renderState)}}for(let At=0;At<b.length;At++){const ct=y[At],Ft=b[At];ct!==null&&Ft!==void 0&&Ft.update(ct,nt,l||r)}pt&&pt(Y,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),v=null}const ne=new sh;ne.setAnimationLoop(Mt),this.setAnimationLoop=function(Y){pt=Y},this.dispose=function(){}}}const Tn=new vi,Hm=new fe;function Gm(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,eh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,b,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?a(m,g):g.isMeshToonMaterial?(a(m,g),u(m,g)):g.isMeshPhongMaterial?(a(m,g),h(m,g)):g.isMeshStandardMaterial?(a(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(a(m,g),v(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),p(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,_,b):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ci&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ci&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=t.get(g),b=_.envMap,y=_.envMapRotation;b&&(m.envMap.value=b,Tn.copy(y),Tn.x*=-1,Tn.y*=-1,Tn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Tn.y*=-1,Tn.z*=-1),m.envMapRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(Tn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ci&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function p(m,g){const _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Vm(n,t,e,i){let s={},a={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){const y=b.program;i.uniformBlockBinding(_,y)}function l(_,b){let y=s[_.id];y===void 0&&(v(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",m));const A=b.program;i.updateUBOMapping(_,A);const R=t.render.frame;a[_.id]!==R&&(d(_),a[_.id]=R)}function h(_){const b=u();_.__bindingPointIndex=b;const y=n.createBuffer(),A=_.__size,R=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,A,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function u(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const b=s[_.id],y=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let R=0,S=y.length;R<S;R++){const T=Array.isArray(y[R])?y[R]:[y[R]];for(let x=0,M=T.length;x<M;x++){const C=T[x];if(f(C,R,x,A)===!0){const I=C.__offset,k=Array.isArray(C.value)?C.value:[C.value];let V=0;for(let H=0;H<k.length;H++){const U=k[H],O=p(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,I+V,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,V),V+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,b,y,A){const R=_.value,S=b+"_"+y;if(A[S]===void 0)return typeof R=="number"||typeof R=="boolean"?A[S]=R:A[S]=R.clone(),!0;{const T=A[S];if(typeof R=="number"||typeof R=="boolean"){if(T!==R)return A[S]=R,!0}else if(T.equals(R)===!1)return T.copy(R),!0}return!1}function v(_){const b=_.uniforms;let y=0;const A=16;for(let S=0,T=b.length;S<T;S++){const x=Array.isArray(b[S])?b[S]:[b[S]];for(let M=0,C=x.length;M<C;M++){const I=x[M],k=Array.isArray(I.value)?I.value:[I.value];for(let V=0,H=k.length;V<H;V++){const U=k[V],O=p(U),D=y%A,Q=D%O.boundary,Z=D+Q;y+=Q,Z!==0&&A-Z<O.storage&&(y+=A-Z),I.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=O.storage}}}const R=y%A;return R>0&&(y+=A-R),_.__size=y,_.__cache={},this}function p(_){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function m(_){const b=_.target;b.removeEventListener("dispose",m);const y=r.indexOf(b.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function g(){for(const _ in s)n.deleteBuffer(s[_]);r=[],s={},a={}}return{bind:c,update:l,dispose:g}}class Wm{constructor(t={}){const{canvas:e=Lu(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const v=new Uint32Array(4),p=new Int32Array(4);let m=null,g=null;const _=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ii,this.toneMapping=fn,this.toneMappingExposure=1;const y=this;let A=!1,R=0,S=0,T=null,x=-1,M=null;const C=new we,I=new we;let k=null;const V=new Et(0);let H=0,U=e.width,O=e.height,D=1,Q=null,Z=null;const pt=new we(0,0,U,O),Mt=new we(0,0,U,O);let ne=!1;const Y=new Io;let nt=!1,At=!1;const ct=new fe,Ft=new fe,Gt=new L,qt=new we,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function Le(){return T===null?D:1}let F=i;function Xe(E,B){return e.getContext(E,B)}try{const E={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bo}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),F===null){const B="webgl2";if(F=Xe(B,E),F===null)throw Xe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let se,Kt,It,me,zt,P,w,G,tt,it,J,Dt,ft,bt,ue,st,St,Vt,Xt,wt,re,te,Ae,N;function ut(){se=new $p(F),se.init(),te=new Dm(F,se),Kt=new Vp(F,se,t,te),It=new Lm(F,se),Kt.reverseDepthBuffer&&d&&It.buffers.depth.setReversed(!0),me=new Zp(F),zt=new gm,P=new Im(F,se,It,zt,Kt,te,me),w=new Xp(y),G=new qp(y),tt=new sd(F),Ae=new Hp(F,tt),it=new Kp(F,tt,me,Ae),J=new t0(F,it,tt,me),Xt=new Qp(F,Kt,P),st=new Wp(zt),Dt=new mm(y,w,G,se,Kt,Ae,st),ft=new Gm(y,zt),bt=new ym,ue=new wm(se),Vt=new zp(y,w,G,It,J,f,c),St=new Cm(y,J,Kt),N=new Vm(F,me,Kt,It),wt=new Gp(F,se,me),re=new Jp(F,se,me),me.programs=Dt.programs,y.capabilities=Kt,y.extensions=se,y.properties=zt,y.renderLists=bt,y.shadowMap=St,y.state=It,y.info=me}ut();const $=new zm(y,F);this.xr=$,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(E){E!==void 0&&(D=E,this.setSize(U,O,!1))},this.getSize=function(E){return E.set(U,O)},this.setSize=function(E,B,W=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=E,O=B,e.width=Math.floor(E*D),e.height=Math.floor(B*D),W===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(U*D,O*D).floor()},this.setDrawingBufferSize=function(E,B,W){U=E,O=B,D=W,e.width=Math.floor(E*W),e.height=Math.floor(B*W),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(pt)},this.setViewport=function(E,B,W,X){E.isVector4?pt.set(E.x,E.y,E.z,E.w):pt.set(E,B,W,X),It.viewport(C.copy(pt).multiplyScalar(D).round())},this.getScissor=function(E){return E.copy(Mt)},this.setScissor=function(E,B,W,X){E.isVector4?Mt.set(E.x,E.y,E.z,E.w):Mt.set(E,B,W,X),It.scissor(I.copy(Mt).multiplyScalar(D).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(E){It.setScissorTest(ne=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){Z=E},this.getClearColor=function(E){return E.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(E=!0,B=!0,W=!0){let X=0;if(E){let z=!1;if(T!==null){const rt=T.texture.format;z=rt===Lo||rt===Po||rt===Co}if(z){const rt=T.texture.type,gt=rt===tn||rt===Un||rt===Hs||rt===fs||rt===Eo||rt===Ao,Ct=Vt.getClearColor(),Pt=Vt.getClearAlpha(),Yt=Ct.r,Zt=Ct.g,Lt=Ct.b;gt?(v[0]=Yt,v[1]=Zt,v[2]=Lt,v[3]=Pt,F.clearBufferuiv(F.COLOR,0,v)):(p[0]=Yt,p[1]=Zt,p[2]=Lt,p[3]=Pt,F.clearBufferiv(F.COLOR,0,p))}else X|=F.COLOR_BUFFER_BIT}B&&(X|=F.DEPTH_BUFFER_BIT),W&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),bt.dispose(),ue.dispose(),zt.dispose(),w.dispose(),G.dispose(),J.dispose(),Ae.dispose(),N.dispose(),Dt.dispose(),$.dispose(),$.removeEventListener("sessionstart",$o),$.removeEventListener("sessionend",Ko),xn.stop()};function et(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=me.autoReset,B=St.enabled,W=St.autoUpdate,X=St.needsUpdate,z=St.type;ut(),me.autoReset=E,St.enabled=B,St.autoUpdate=W,St.needsUpdate=X,St.type=z}function mt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Jt(E){const B=E.target;B.removeEventListener("dispose",Jt),De(B)}function De(E){je(E),zt.remove(E)}function je(E){const B=zt.get(E).programs;B!==void 0&&(B.forEach(function(W){Dt.releaseProgram(W)}),E.isShaderMaterial&&Dt.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,W,X,z,rt){B===null&&(B=pe);const gt=z.isMesh&&z.matrixWorld.determinant()<0,Ct=kh(E,B,W,X,z);It.setMaterial(X,gt);let Pt=W.index,Yt=1;if(X.wireframe===!0){if(Pt=it.getWireframeAttribute(W),Pt===void 0)return;Yt=2}const Zt=W.drawRange,Lt=W.attributes.position;let ge=Zt.start*Yt,Re=(Zt.start+Zt.count)*Yt;rt!==null&&(ge=Math.max(ge,rt.start*Yt),Re=Math.min(Re,(rt.start+rt.count)*Yt)),Pt!==null?(ge=Math.max(ge,0),Re=Math.min(Re,Pt.count)):Lt!=null&&(ge=Math.max(ge,0),Re=Math.min(Re,Lt.count));const Ce=Re-ge;if(Ce<0||Ce===1/0)return;Ae.setup(z,X,Ct,W,Pt);let ai,ye=wt;if(Pt!==null&&(ai=tt.get(Pt),ye=re,ye.setIndex(ai)),z.isMesh)X.wireframe===!0?(It.setLineWidth(X.wireframeLinewidth*Le()),ye.setMode(F.LINES)):ye.setMode(F.TRIANGLES);else if(z.isLine){let Ut=X.linewidth;Ut===void 0&&(Ut=1),It.setLineWidth(Ut*Le()),z.isLineSegments?ye.setMode(F.LINES):z.isLineLoop?ye.setMode(F.LINE_LOOP):ye.setMode(F.LINE_STRIP)}else z.isPoints?ye.setMode(F.POINTS):z.isSprite&&ye.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ye.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))ye.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ut=z._multiDrawStarts,Hi=z._multiDrawCounts,xe=z._multiDrawCount,Ti=Pt?tt.get(Pt).bytesPerElement:1,zn=zt.get(X).currentProgram.getUniforms();for(let ui=0;ui<xe;ui++)zn.setValue(F,"_gl_DrawID",ui),ye.render(Ut[ui]/Ti,Hi[ui])}else if(z.isInstancedMesh)ye.renderInstances(ge,Ce,z.count);else if(W.isInstancedBufferGeometry){const Ut=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Hi=Math.min(W.instanceCount,Ut);ye.renderInstances(ge,Ce,Hi)}else ye.render(ge,Ce)};function Me(E,B,W){E.transparent===!0&&E.side===ni&&E.forceSinglePass===!1?(E.side=ci,E.needsUpdate=!0,Ks(E,B,W),E.side=mn,E.needsUpdate=!0,Ks(E,B,W),E.side=ni):Ks(E,B,W)}this.compile=function(E,B,W=null){W===null&&(W=E),g=ue.get(W),g.init(B),b.push(g),W.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),E!==W&&E.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),g.setupLights();const X=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const rt=z.material;if(rt)if(Array.isArray(rt))for(let gt=0;gt<rt.length;gt++){const Ct=rt[gt];Me(Ct,W,z),X.add(Ct)}else Me(rt,W,z),X.add(rt)}),b.pop(),g=null,X},this.compileAsync=function(E,B,W=null){const X=this.compile(E,B,W);return new Promise(z=>{function rt(){if(X.forEach(function(gt){zt.get(gt).currentProgram.isReady()&&X.delete(gt)}),X.size===0){z(E);return}setTimeout(rt,10)}se.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let wi=null;function zi(E){wi&&wi(E)}function $o(){xn.stop()}function Ko(){xn.start()}const xn=new sh;xn.setAnimationLoop(zi),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(E){wi=E,$.setAnimationLoop(E),E===null?xn.stop():xn.start()},$.addEventListener("sessionstart",$o),$.addEventListener("sessionend",Ko),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(B),B=$.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,B,T),g=ue.get(E,b.length),g.init(B),b.push(g),Ft.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(Ft),At=this.localClippingEnabled,nt=st.init(this.clippingPlanes,At),m=bt.get(E,_.length),m.init(),_.push(m),$.enabled===!0&&$.isPresenting===!0){const rt=y.xr.getDepthSensingMesh();rt!==null&&Va(rt,B,-1/0,y.sortObjects)}Va(E,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Q,Z),jt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,jt&&Vt.addToRenderList(m,E),this.info.render.frame++,nt===!0&&st.beginShadows();const W=g.state.shadowsArray;St.render(W,E,B),nt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,z=m.transmissive;if(g.setupLights(),B.isArrayCamera){const rt=B.cameras;if(z.length>0)for(let gt=0,Ct=rt.length;gt<Ct;gt++){const Pt=rt[gt];Zo(X,z,E,Pt)}jt&&Vt.render(E);for(let gt=0,Ct=rt.length;gt<Ct;gt++){const Pt=rt[gt];Jo(m,E,Pt,Pt.viewport)}}else z.length>0&&Zo(X,z,E,B),jt&&Vt.render(E),Jo(m,E,B);T!==null&&(P.updateMultisampleRenderTarget(T),P.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(y,E,B),Ae.resetDefaultState(),x=-1,M=null,b.pop(),b.length>0?(g=b[b.length-1],nt===!0&&st.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Va(E,B,W,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){X&&qt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ft);const gt=J.update(E),Ct=E.material;Ct.visible&&m.push(E,gt,Ct,W,qt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){const gt=J.update(E),Ct=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),qt.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),qt.copy(gt.boundingSphere.center)),qt.applyMatrix4(E.matrixWorld).applyMatrix4(Ft)),Array.isArray(Ct)){const Pt=gt.groups;for(let Yt=0,Zt=Pt.length;Yt<Zt;Yt++){const Lt=Pt[Yt],ge=Ct[Lt.materialIndex];ge&&ge.visible&&m.push(E,gt,ge,W,qt.z,Lt)}}else Ct.visible&&m.push(E,gt,Ct,W,qt.z,null)}}const rt=E.children;for(let gt=0,Ct=rt.length;gt<Ct;gt++)Va(rt[gt],B,W,X)}function Jo(E,B,W,X){const z=E.opaque,rt=E.transmissive,gt=E.transparent;g.setupLightsView(W),nt===!0&&st.setGlobalState(y.clippingPlanes,W),X&&It.viewport(C.copy(X)),z.length>0&&$s(z,B,W),rt.length>0&&$s(rt,B,W),gt.length>0&&$s(gt,B,W),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Zo(E,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[X.id]===void 0&&(g.state.transmissionRenderTarget[X.id]=new Ii(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Ji:tn,minFilter:dn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const rt=g.state.transmissionRenderTarget[X.id],gt=X.viewport||C;rt.setSize(gt.z,gt.w);const Ct=y.getRenderTarget();y.setRenderTarget(rt),y.getClearColor(V),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),jt&&Vt.render(W);const Pt=y.toneMapping;y.toneMapping=fn;const Yt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),g.setupLightsView(X),nt===!0&&st.setGlobalState(y.clippingPlanes,X),$s(E,W,X),P.updateMultisampleRenderTarget(rt),P.updateRenderTargetMipmap(rt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Lt=0,ge=B.length;Lt<ge;Lt++){const Re=B[Lt],Ce=Re.object,ai=Re.geometry,ye=Re.material,Ut=Re.group;if(ye.side===ni&&Ce.layers.test(X.layers)){const Hi=ye.side;ye.side=ci,ye.needsUpdate=!0,Qo(Ce,W,X,ai,ye,Ut),ye.side=Hi,ye.needsUpdate=!0,Zt=!0}}Zt===!0&&(P.updateMultisampleRenderTarget(rt),P.updateRenderTargetMipmap(rt))}y.setRenderTarget(Ct),y.setClearColor(V,H),Yt!==void 0&&(X.viewport=Yt),y.toneMapping=Pt}function $s(E,B,W){const X=B.isScene===!0?B.overrideMaterial:null;for(let z=0,rt=E.length;z<rt;z++){const gt=E[z],Ct=gt.object,Pt=gt.geometry,Yt=X===null?gt.material:X,Zt=gt.group;Ct.layers.test(W.layers)&&Qo(Ct,B,W,Pt,Yt,Zt)}}function Qo(E,B,W,X,z,rt){E.onBeforeRender(y,B,W,X,z,rt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(y,B,W,X,E,rt),z.transparent===!0&&z.side===ni&&z.forceSinglePass===!1?(z.side=ci,z.needsUpdate=!0,y.renderBufferDirect(W,B,X,z,E,rt),z.side=mn,z.needsUpdate=!0,y.renderBufferDirect(W,B,X,z,E,rt),z.side=ni):y.renderBufferDirect(W,B,X,z,E,rt),E.onAfterRender(y,B,W,X,z,rt)}function Ks(E,B,W){B.isScene!==!0&&(B=pe);const X=zt.get(E),z=g.state.lights,rt=g.state.shadowsArray,gt=z.state.version,Ct=Dt.getParameters(E,z.state,rt,B,W),Pt=Dt.getProgramCacheKey(Ct);let Yt=X.programs;X.environment=E.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(E.isMeshStandardMaterial?G:w).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Yt===void 0&&(E.addEventListener("dispose",Jt),Yt=new Map,X.programs=Yt);let Zt=Yt.get(Pt);if(Zt!==void 0){if(X.currentProgram===Zt&&X.lightsStateVersion===gt)return el(E,Ct),Zt}else Ct.uniforms=Dt.getUniforms(E),E.onBeforeCompile(Ct,y),Zt=Dt.acquireProgram(Ct,Pt),Yt.set(Pt,Zt),X.uniforms=Ct.uniforms;const Lt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=st.uniform),el(E,Ct),X.needsLights=Dh(E),X.lightsStateVersion=gt,X.needsLights&&(Lt.ambientLightColor.value=z.state.ambient,Lt.lightProbe.value=z.state.probe,Lt.directionalLights.value=z.state.directional,Lt.directionalLightShadows.value=z.state.directionalShadow,Lt.spotLights.value=z.state.spot,Lt.spotLightShadows.value=z.state.spotShadow,Lt.rectAreaLights.value=z.state.rectArea,Lt.ltc_1.value=z.state.rectAreaLTC1,Lt.ltc_2.value=z.state.rectAreaLTC2,Lt.pointLights.value=z.state.point,Lt.pointLightShadows.value=z.state.pointShadow,Lt.hemisphereLights.value=z.state.hemi,Lt.directionalShadowMap.value=z.state.directionalShadowMap,Lt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Lt.spotShadowMap.value=z.state.spotShadowMap,Lt.spotLightMatrix.value=z.state.spotLightMatrix,Lt.spotLightMap.value=z.state.spotLightMap,Lt.pointShadowMap.value=z.state.pointShadowMap,Lt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Zt,X.uniformsList=null,Zt}function tl(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=Ca.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function el(E,B){const W=zt.get(E);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function kh(E,B,W,X,z){B.isScene!==!0&&(B=pe),P.resetTextureUnits();const rt=B.fog,gt=X.isMeshStandardMaterial?B.environment:null,Ct=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:xs,Pt=(X.isMeshStandardMaterial?G:w).get(X.envMap||gt),Yt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Zt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Lt=!!W.morphAttributes.position,ge=!!W.morphAttributes.normal,Re=!!W.morphAttributes.color;let Ce=fn;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ce=y.toneMapping);const ai=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ye=ai!==void 0?ai.length:0,Ut=zt.get(X),Hi=g.state.lights;if(nt===!0&&(At===!0||E!==M)){const yi=E===M&&X.id===x;st.setState(X,E,yi)}let xe=!1;X.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Hi.state.version||Ut.outputColorSpace!==Ct||z.isBatchedMesh&&Ut.batching===!1||!z.isBatchedMesh&&Ut.batching===!0||z.isBatchedMesh&&Ut.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ut.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ut.instancing===!1||!z.isInstancedMesh&&Ut.instancing===!0||z.isSkinnedMesh&&Ut.skinning===!1||!z.isSkinnedMesh&&Ut.skinning===!0||z.isInstancedMesh&&Ut.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ut.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ut.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ut.instancingMorph===!1&&z.morphTexture!==null||Ut.envMap!==Pt||X.fog===!0&&Ut.fog!==rt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==st.numPlanes||Ut.numIntersection!==st.numIntersection)||Ut.vertexAlphas!==Yt||Ut.vertexTangents!==Zt||Ut.morphTargets!==Lt||Ut.morphNormals!==ge||Ut.morphColors!==Re||Ut.toneMapping!==Ce||Ut.morphTargetsCount!==ye)&&(xe=!0):(xe=!0,Ut.__version=X.version);let Ti=Ut.currentProgram;xe===!0&&(Ti=Ks(X,B,z));let zn=!1,ui=!1,ws=!1;const Pe=Ti.getUniforms(),Di=Ut.uniforms;if(It.useProgram(Ti.program)&&(zn=!0,ui=!0,ws=!0),X.id!==x&&(x=X.id,ui=!0),zn||M!==E){It.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),Iu(ct),Du(ct),Pe.setValue(F,"projectionMatrix",ct)):Pe.setValue(F,"projectionMatrix",E.projectionMatrix),Pe.setValue(F,"viewMatrix",E.matrixWorldInverse);const nn=Pe.map.cameraPosition;nn!==void 0&&nn.setValue(F,Gt.setFromMatrixPosition(E.matrixWorld)),Kt.logarithmicDepthBuffer&&Pe.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Pe.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,ui=!0,ws=!0)}if(z.isSkinnedMesh){Pe.setOptional(F,z,"bindMatrix"),Pe.setOptional(F,z,"bindMatrixInverse");const yi=z.skeleton;yi&&(yi.boneTexture===null&&yi.computeBoneTexture(),Pe.setValue(F,"boneTexture",yi.boneTexture,P))}z.isBatchedMesh&&(Pe.setOptional(F,z,"batchingTexture"),Pe.setValue(F,"batchingTexture",z._matricesTexture,P),Pe.setOptional(F,z,"batchingIdTexture"),Pe.setValue(F,"batchingIdTexture",z._indirectTexture,P),Pe.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&Pe.setValue(F,"batchingColorTexture",z._colorsTexture,P));const Ts=W.morphAttributes;if((Ts.position!==void 0||Ts.normal!==void 0||Ts.color!==void 0)&&Xt.update(z,W,Ti),(ui||Ut.receiveShadow!==z.receiveShadow)&&(Ut.receiveShadow=z.receiveShadow,Pe.setValue(F,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Di.envMap.value=Pt,Di.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(Di.envMapIntensity.value=B.environmentIntensity),ui&&(Pe.setValue(F,"toneMappingExposure",y.toneMappingExposure),Ut.needsLights&&Ih(Di,ws),rt&&X.fog===!0&&ft.refreshFogUniforms(Di,rt),ft.refreshMaterialUniforms(Di,X,D,O,g.state.transmissionRenderTarget[E.id]),Ca.upload(F,tl(Ut),Di,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ca.upload(F,tl(Ut),Di,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Pe.setValue(F,"center",z.center),Pe.setValue(F,"modelViewMatrix",z.modelViewMatrix),Pe.setValue(F,"normalMatrix",z.normalMatrix),Pe.setValue(F,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const yi=X.uniformsGroups;for(let nn=0,sn=yi.length;nn<sn;nn++){const il=yi[nn];N.update(il,Ti),N.bind(il,Ti)}}return Ti}function Ih(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Dh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,B,W){zt.get(E.texture).__webglTexture=B,zt.get(E.depthTexture).__webglTexture=W;const X=zt.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const W=zt.get(E);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,W=0){T=E,R=B,S=W;let X=!0,z=null,rt=!1,gt=!1;if(E){const Pt=zt.get(E);if(Pt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(F.FRAMEBUFFER,null),X=!1;else if(Pt.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Pt.__hasExternalTextures)P.rebindTextures(E,zt.get(E.texture).__webglTexture,zt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Lt=E.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&zt.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}const Yt=E.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(gt=!0);const Zt=zt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Zt[B])?z=Zt[B][W]:z=Zt[B],rt=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?z=zt.get(E).__webglMultisampledFramebuffer:Array.isArray(Zt)?z=Zt[W]:z=Zt,C.copy(E.viewport),I.copy(E.scissor),k=E.scissorTest}else C.copy(pt).multiplyScalar(D).floor(),I.copy(Mt).multiplyScalar(D).floor(),k=ne;if(It.bindFramebuffer(F.FRAMEBUFFER,z)&&X&&It.drawBuffers(E,z),It.viewport(C),It.scissor(I),It.setScissorTest(k),rt){const Pt=zt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pt.__webglTexture,W)}else if(gt){const Pt=zt.get(E.texture),Yt=B||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.__webglTexture,W||0,Yt)}x=-1},this.readRenderTargetPixels=function(E,B,W,X,z,rt,gt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(Ct=Ct[gt]),Ct){It.bindFramebuffer(F.FRAMEBUFFER,Ct);try{const Pt=E.texture,Yt=Pt.format,Zt=Pt.type;if(!Kt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&W>=0&&W<=E.height-z&&F.readPixels(B,W,X,z,te.convert(Yt),te.convert(Zt),rt)}finally{const Pt=T!==null?zt.get(T).__webglFramebuffer:null;It.bindFramebuffer(F.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,B,W,X,z,rt,gt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(Ct=Ct[gt]),Ct){const Pt=E.texture,Yt=Pt.format,Zt=Pt.type;if(!Kt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-X&&W>=0&&W<=E.height-z){It.bindFramebuffer(F.FRAMEBUFFER,Ct);const Lt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Lt),F.bufferData(F.PIXEL_PACK_BUFFER,rt.byteLength,F.STREAM_READ),F.readPixels(B,W,X,z,te.convert(Yt),te.convert(Zt),0);const ge=T!==null?zt.get(T).__webglFramebuffer:null;It.bindFramebuffer(F.FRAMEBUFFER,ge);const Re=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ku(F,Re,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Lt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,rt),F.deleteBuffer(Lt),F.deleteSync(Re),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,W=0){E.isTexture!==!0&&(Ds("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-W),z=Math.floor(E.image.width*X),rt=Math.floor(E.image.height*X),gt=B!==null?B.x:0,Ct=B!==null?B.y:0;P.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,gt,Ct,z,rt),It.unbindTexture()},this.copyTextureToTexture=function(E,B,W=null,X=null,z=0){E.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],B=arguments[2],z=arguments[3]||0,W=null);let rt,gt,Ct,Pt,Yt,Zt,Lt,ge,Re;const Ce=E.isCompressedTexture?E.mipmaps[z]:E.image;W!==null?(rt=W.max.x-W.min.x,gt=W.max.y-W.min.y,Ct=W.isBox3?W.max.z-W.min.z:1,Pt=W.min.x,Yt=W.min.y,Zt=W.isBox3?W.min.z:0):(rt=Ce.width,gt=Ce.height,Ct=Ce.depth||1,Pt=0,Yt=0,Zt=0),X!==null?(Lt=X.x,ge=X.y,Re=X.z):(Lt=0,ge=0,Re=0);const ai=te.convert(B.format),ye=te.convert(B.type);let Ut;B.isData3DTexture?(P.setTexture3D(B,0),Ut=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),Ut=F.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),Ut=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);const Hi=F.getParameter(F.UNPACK_ROW_LENGTH),xe=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ti=F.getParameter(F.UNPACK_SKIP_PIXELS),zn=F.getParameter(F.UNPACK_SKIP_ROWS),ui=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ce.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ce.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Pt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Yt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Zt);const ws=E.isDataArrayTexture||E.isData3DTexture,Pe=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Di=zt.get(E),Ts=zt.get(B),yi=zt.get(Di.__renderTarget),nn=zt.get(Ts.__renderTarget);It.bindFramebuffer(F.READ_FRAMEBUFFER,yi.__webglFramebuffer),It.bindFramebuffer(F.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let sn=0;sn<Ct;sn++)ws&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,zt.get(E).__webglTexture,z,Zt+sn),E.isDepthTexture?(Pe&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,zt.get(B).__webglTexture,z,Re+sn),F.blitFramebuffer(Pt,Yt,rt,gt,Lt,ge,rt,gt,F.DEPTH_BUFFER_BIT,F.NEAREST)):Pe?F.copyTexSubImage3D(Ut,z,Lt,ge,Re+sn,Pt,Yt,rt,gt):F.copyTexSubImage2D(Ut,z,Lt,ge,Re+sn,Pt,Yt,rt,gt);It.bindFramebuffer(F.READ_FRAMEBUFFER,null),It.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Pe?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Ut,z,Lt,ge,Re,rt,gt,Ct,ai,ye,Ce.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Ut,z,Lt,ge,Re,rt,gt,Ct,ai,Ce.data):F.texSubImage3D(Ut,z,Lt,ge,Re,rt,gt,Ct,ai,ye,Ce):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,z,Lt,ge,rt,gt,ai,ye,Ce.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,z,Lt,ge,Ce.width,Ce.height,ai,Ce.data):F.texSubImage2D(F.TEXTURE_2D,z,Lt,ge,rt,gt,ai,ye,Ce);F.pixelStorei(F.UNPACK_ROW_LENGTH,Hi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ti),F.pixelStorei(F.UNPACK_SKIP_ROWS,zn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ui),z===0&&B.generateMipmaps&&F.generateMipmap(Ut),It.unbindTexture()},this.copyTextureToTexture3D=function(E,B,W=null,X=null,z=0){return E.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],B=arguments[3],z=arguments[4]||0),Ds('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,W,X,z)},this.initRenderTarget=function(E){zt.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),It.unbindTexture()},this.resetState=function(){R=0,S=0,T=null,It.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}class Ha{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Et(t),this.near=e,this.far=i}clone(){return new Ha(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class hh extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Xm extends Ze{constructor(t=null,e=1,i=1,s,a,r,o,c,l=gi,h=gi,u,d){super(null,r,o,c,l,h,s,a,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ls extends hi{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const es=new fe,ic=new fe,ya=[],nc=new Bn,jm=new fe,Ps=new dt,Ls=new Ys;class Ws extends dt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,es),nc.copy(t.boundingBox).applyMatrix4(es),this.boundingBox.union(nc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ys),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,es),Ls.copy(t.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Ps.geometry=this.geometry,Ps.material=this.material,Ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(i),t.ray.intersectsSphere(Ls)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,es),ic.multiplyMatrices(i,es),Ps.matrixWorld=ic,Ps.raycast(t,ya);for(let r=0,o=ya.length;r<o;r++){const c=ya[r];c.instanceId=a,c.object=this,e.push(c)}ya.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xm(new Float32Array(s*this.count),s,this.count,Ro,Fi));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=s*t;a[c]=o,a.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class uh extends Ze{constructor(t,e,i,s,a,r,o,c,l){super(t,e,i,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),a+=i.distanceTo(s),e.push(a),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const a=i.length;let r;e?r=e:r=t*i[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(a-1);const h=i[s],d=i[s+1]-h,f=(r-h)/d;return(s+f)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),c=e||(r.isVector2?new lt:new L);return c.copy(o).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new L,s=[],a=[],r=[],o=new L,c=new fe;for(let f=0;f<=t;f++){const v=f/t;s[f]=this.getTangentAt(v,new L)}a[0]=new L,r[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Ge(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(o,v))}r[f].crossVectors(s[f],a[f])}if(e===!0){let f=Math.acos(Ge(a[0].dot(a[t]),-1,1));f/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let v=1;v<=t;v++)a[v].applyMatrix4(c.makeRotationAxis(s[v],f*v)),r[v].crossVectors(s[v],a[v])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class No extends Bi{constructor(t=0,e=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new lt){const i=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+t*a;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ym extends No{constructor(t,e,i,s,a,r){super(t,e,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Oo(){let n=0,t=0,e=0,i=0;function s(a,r,o,c){n=a,t=o,e=-3*a+3*r-2*o-c,i=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,h,u){let d=(r-a)/l-(o-a)/(l+h)+(o-r)/h,f=(o-r)/h-(c-r)/(h+u)+(c-o)/u;d*=h,f*=h,s(r,o,d,f)},calc:function(a){const r=a*a,o=r*a;return n+t*a+e*r+i*o}}}const xa=new L,xr=new Oo,_r=new Oo,Mr=new Oo;class dh extends Bi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){const i=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%a]:(xa.subVectors(s[0],s[1]).add(s[0]),l=xa);const u=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(xa.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=xa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);p<1e-4&&(p=1),v<1e-4&&(v=p),m<1e-4&&(m=p),xr.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,v,p,m),_r.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,v,p,m),Mr.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,v,p,m)}else this.curveType==="catmullrom"&&(xr.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),_r.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Mr.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(xr.calc(c),_r.calc(c),Mr.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function sc(n,t,e,i,s){const a=(i-t)*.5,r=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+a+r)*c+(-3*e+3*i-2*a-r)*o+a*n+e}function qm(n,t){const e=1-n;return e*e*t}function $m(n,t){return 2*(1-n)*n*t}function Km(n,t){return n*n*t}function Bs(n,t,e,i){return qm(n,t)+$m(n,e)+Km(n,i)}function Jm(n,t){const e=1-n;return e*e*e*t}function Zm(n,t){const e=1-n;return 3*e*e*n*t}function Qm(n,t){return 3*(1-n)*n*n*t}function tg(n,t){return n*n*n*t}function zs(n,t,e,i,s){return Jm(n,t)+Zm(n,e)+Qm(n,i)+tg(n,s)}class fh extends Bi{constructor(t=new lt,e=new lt,i=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new lt){const i=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(zs(t,s.x,a.x,r.x,o.x),zs(t,s.y,a.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class eg extends Bi{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){const i=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(zs(t,s.x,a.x,r.x,o.x),zs(t,s.y,a.y,r.y,o.y),zs(t,s.z,a.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ph extends Bi{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ig extends Bi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mh extends Bi{constructor(t=new lt,e=new lt,i=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new lt){const i=e,s=this.v0,a=this.v1,r=this.v2;return i.set(Bs(t,s.x,a.x,r.x),Bs(t,s.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gh extends Bi{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){const i=e,s=this.v0,a=this.v1,r=this.v2;return i.set(Bs(t,s.x,a.x,r.x),Bs(t,s.y,a.y,r.y),Bs(t,s.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vh extends Bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const i=e,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return i.set(sc(o,c.x,l.x,h.x,u.x),sc(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new lt().fromArray(s))}return this}}var vo=Object.freeze({__proto__:null,ArcCurve:Ym,CatmullRomCurve3:dh,CubicBezierCurve:fh,CubicBezierCurve3:eg,EllipseCurve:No,LineCurve:ph,LineCurve3:ig,QuadraticBezierCurve:mh,QuadraticBezierCurve3:gh,SplineCurve:vh});class ng extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vo[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=i){const r=s[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new vo[s.type]().fromJSON(s))}return this}}class sg extends ng{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new ph(this.currentPoint.clone(),new lt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const a=new mh(this.currentPoint.clone(),new lt(t,e),new lt(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,a,r){const o=new fh(this.currentPoint.clone(),new lt(t,e),new lt(i,s),new lt(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new vh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,a,r){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,a,r),this}absarc(t,e,i,s,a,r){return this.absellipse(t,e,i,i,s,a,r),this}ellipse(t,e,i,s,a,r,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,a,r,o,c),this}absellipse(t,e,i,s,a,r,o,c){const l=new No(t,e,i,s,a,r,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Fo extends Ve{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ge(s,0,Math.PI*2);const a=[],r=[],o=[],c=[],l=[],h=1/e,u=new L,d=new lt,f=new L,v=new L,p=new L;let m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(p.x,p.y,p.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.x+=p.x,f.y+=p.y,f.z+=p.z,f.normalize(),c.push(f.x,f.y,f.z),p.copy(v)}for(let _=0;_<=e;_++){const b=i+_*h*s,y=Math.sin(b),A=Math.cos(b);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*y,u.y=t[R].y,u.z=t[R].x*A,r.push(u.x,u.y,u.z),d.x=_/e,d.y=R/(t.length-1),o.push(d.x,d.y);const S=c[3*R+0]*y,T=c[3*R+1],x=c[3*R+0]*A;l.push(S,T,x)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){const y=b+_*t.length,A=y,R=y+t.length,S=y+t.length+1,T=y+1;a.push(A,R,T),a.push(S,T,R)}this.setIndex(a),this.setAttribute("position",new he(r,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fo(t.points,t.segments,t.phiStart,t.phiLength)}}class Bo extends Fo{constructor(t=1,e=1,i=4,s=8){const a=new sg;a.absarc(0,-e/2,t,Math.PI*1.5,0),a.absarc(0,e/2,t,0,Math.PI*.5),super(a.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new Bo(t.radius,t.length,t.capSegments,t.radialSegments)}}class Si extends Ve{constructor(t=1,e=1,i=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],d=[],f=[];let v=0;const p=[],m=i/2;let g=0;_(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function _(){const y=new L,A=new L;let R=0;const S=(e-t)/i;for(let T=0;T<=a;T++){const x=[],M=T/a,C=M*(e-t)+t;for(let I=0;I<=s;I++){const k=I/s,V=k*c+o,H=Math.sin(V),U=Math.cos(V);A.x=C*H,A.y=-M*i+m,A.z=C*U,u.push(A.x,A.y,A.z),y.set(H,S,U).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-M),x.push(v++)}p.push(x)}for(let T=0;T<s;T++)for(let x=0;x<a;x++){const M=p[x][T],C=p[x+1][T],I=p[x+1][T+1],k=p[x][T+1];(t>0||x!==0)&&(h.push(M,C,k),R+=3),(e>0||x!==a-1)&&(h.push(C,I,k),R+=3)}l.addGroup(g,R,0),g+=R}function b(y){const A=v,R=new lt,S=new L;let T=0;const x=y===!0?t:e,M=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),v++;const C=v;for(let I=0;I<=s;I++){const V=I/s*c+o,H=Math.cos(V),U=Math.sin(V);S.x=x*U,S.y=m*M,S.z=x*H,u.push(S.x,S.y,S.z),d.push(0,M,0),R.x=H*.5+.5,R.y=U*.5*M+.5,f.push(R.x,R.y),v++}for(let I=0;I<s;I++){const k=A+I,V=C+I;y===!0?h.push(V,V+1,k):h.push(V+1,V,k),T+=3}l.addGroup(g,T,y===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gs extends Si{constructor(t=1,e=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new gs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zo extends Ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const a=[],r=[];o(s),l(i),h(),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(a.slice(),3)),this.setAttribute("uv",new he(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const b=new L,y=new L,A=new L;for(let R=0;R<e.length;R+=3)f(e[R+0],b),f(e[R+1],y),f(e[R+2],A),c(b,y,A,_)}function c(_,b,y,A){const R=A+1,S=[];for(let T=0;T<=R;T++){S[T]=[];const x=_.clone().lerp(y,T/R),M=b.clone().lerp(y,T/R),C=R-T;for(let I=0;I<=C;I++)I===0&&T===R?S[T][I]=x:S[T][I]=x.clone().lerp(M,I/C)}for(let T=0;T<R;T++)for(let x=0;x<2*(R-T)-1;x++){const M=Math.floor(x/2);x%2===0?(d(S[T][M+1]),d(S[T+1][M]),d(S[T][M])):(d(S[T][M+1]),d(S[T+1][M+1]),d(S[T+1][M]))}}function l(_){const b=new L;for(let y=0;y<a.length;y+=3)b.x=a[y+0],b.y=a[y+1],b.z=a[y+2],b.normalize().multiplyScalar(_),a[y+0]=b.x,a[y+1]=b.y,a[y+2]=b.z}function h(){const _=new L;for(let b=0;b<a.length;b+=3){_.x=a[b+0],_.y=a[b+1],_.z=a[b+2];const y=m(_)/2/Math.PI+.5,A=g(_)/Math.PI+.5;r.push(y,1-A)}v(),u()}function u(){for(let _=0;_<r.length;_+=6){const b=r[_+0],y=r[_+2],A=r[_+4],R=Math.max(b,y,A),S=Math.min(b,y,A);R>.9&&S<.1&&(b<.2&&(r[_+0]+=1),y<.2&&(r[_+2]+=1),A<.2&&(r[_+4]+=1))}}function d(_){a.push(_.x,_.y,_.z)}function f(_,b){const y=_*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function v(){const _=new L,b=new L,y=new L,A=new L,R=new lt,S=new lt,T=new lt;for(let x=0,M=0;x<a.length;x+=9,M+=6){_.set(a[x+0],a[x+1],a[x+2]),b.set(a[x+3],a[x+4],a[x+5]),y.set(a[x+6],a[x+7],a[x+8]),R.set(r[M+0],r[M+1]),S.set(r[M+2],r[M+3]),T.set(r[M+4],r[M+5]),A.copy(_).add(b).add(y).divideScalar(3);const C=m(A);p(R,M+0,_,C),p(S,M+2,b,C),p(T,M+4,y,C)}}function p(_,b,y,A){A<0&&_.x===1&&(r[b]=_.x-1),y.x===0&&y.z===0&&(r[b]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zo(t.vertices,t.indices,t.radius,t.details)}}class Ho extends zo{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ho(t.radius,t.detail)}}class Go extends Ve{constructor(t=.5,e=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new L,v=new lt;for(let p=0;p<=s;p++){for(let m=0;m<=i;m++){const g=a+m/i*r;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,h.push(v.x,v.y)}u+=d}for(let p=0;p<s;p++){const m=p*(i+1);for(let g=0;g<i;g++){const _=g+m,b=_,y=_+i+1,A=_+i+2,R=_+1;o.push(b,y,R),o.push(y,A,R)}}this.setIndex(o),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Go(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class si extends Ve{constructor(t=1,e=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+o,Math.PI);let l=0;const h=[],u=new L,d=new L,f=[],v=[],p=[],m=[];for(let g=0;g<=i;g++){const _=[],b=g/i;let y=0;g===0&&r===0?y=.5/e:g===i&&c===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){const R=A/e;u.x=-t*Math.cos(s+R*a)*Math.sin(r+b*o),u.y=t*Math.cos(r+b*o),u.z=t*Math.sin(s+R*a)*Math.sin(r+b*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),p.push(d.x,d.y,d.z),m.push(R+y,1-b),_.push(l++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){const b=h[g][_+1],y=h[g][_],A=h[g+1][_],R=h[g+1][_+1];(g!==0||r>0)&&f.push(b,y,R),(g!==i-1||c<Math.PI)&&f.push(y,A,R)}this.setIndex(f),this.setAttribute("position",new he(v,3)),this.setAttribute("normal",new he(p,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class In extends Ve{constructor(t=1,e=.4,i=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:a},i=Math.floor(i),s=Math.floor(s);const r=[],o=[],c=[],l=[],h=new L,u=new L,d=new L;for(let f=0;f<=i;f++)for(let v=0;v<=s;v++){const p=v/s*a,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(p),u.y=(t+e*Math.cos(m))*Math.sin(p),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(p),h.y=t*Math.sin(p),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(v/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let v=1;v<=s;v++){const p=(s+1)*f+v-1,m=(s+1)*(f-1)+v-1,g=(s+1)*(f-1)+v,_=(s+1)*f+v;r.push(p,m,_),r.push(m,g,_)}this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Vo extends Ve{constructor(t=new gh(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new L,c=new L,l=new lt;let h=new L;const u=[],d=[],f=[],v=[];p(),this.setIndex(v),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function p(){for(let b=0;b<e;b++)m(b);m(a===!1?e:0),_(),g()}function m(b){h=t.getPointAt(b/e,h);const y=r.normals[b],A=r.binormals[b];for(let R=0;R<=s;R++){const S=R/s*Math.PI*2,T=Math.sin(S),x=-Math.cos(S);c.x=x*y.x+T*A.x,c.y=x*y.y+T*A.y,c.z=x*y.z+T*A.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){const A=(s+1)*(b-1)+(y-1),R=(s+1)*b+(y-1),S=(s+1)*b+y,T=(s+1)*(b-1)+y;v.push(A,R,T),v.push(R,S,T)}}function _(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)l.x=b/e,l.y=y/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Vo(new vo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ag extends Ne{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class _e extends qs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wo extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class yh extends Wo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const br=new fe,ac=new L,rc=new L;class xh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Io,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;ac.setFromMatrixPosition(t.matrixWorld),e.position.copy(ac),rc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rc),e.updateMatrixWorld(),br.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(br),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(br)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const oc=new fe,ks=new L,Sr=new L;class rg extends xh{constructor(){super(new oi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,a=t.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),ks.setFromMatrixPosition(t.matrixWorld),i.position.copy(ks),Sr.copy(i.position),Sr.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Sr),i.updateMatrixWorld(),s.makeTranslation(-ks.x,-ks.y,-ks.z),oc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oc)}}class _h extends Wo{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new rg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class og extends xh{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Da extends Wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new og}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lg extends Ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class cg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=lc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function lc(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bo);const Mh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ss{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const hg=new Do(-1,1,1,-1,0,1);class ug extends Ve{constructor(){super(),this.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new he([0,2,0,0,2,0],2))}}const dg=new ug;class Xo{constructor(t){this._mesh=new dt(dg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,hg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class fg extends Ss{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ne?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Vs.clone(t.uniforms),this.material=new Ne({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Xo(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class cc extends Ss{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class pg extends Ss{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class mg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new lt);this._width=i.width,this._height=i.height,e=new Ii(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ji}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fg(Mh),this.copyPass.material.blending=Ki,this.clock=new cg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,a=this.passes.length;s<a;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}cc!==void 0&&(r instanceof cc?i=!0:r instanceof pg&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class gg extends Ss{constructor(t,e,i=null,s=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Et}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const vg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class vs extends Ss{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new lt(t.x,t.y):new lt(256,256),this.clearColor=new Et(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ii(a,r,{type:Ji}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Ii(a,r,{type:Ji});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Ii(a,r,{type:Ji});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),r=Math.round(r/2)}const o=vg;this.highPassUniforms=Vs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ne({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new lt(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Mh;this.copyUniforms=Vs.clone(h.uniforms),this.blendMaterial=new Ne({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Qi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Et,this.oldClearAlpha=1,this.basic=new Se,this.fsQuad=new Xo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,s),this.renderTargetsVertical[a].setSize(i,s),this.separableBlurMaterials[a].uniforms.invSize.value=new lt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=vs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=vs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ne({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ne({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}vs.BlurDirectionX=new lt(1,0);vs.BlurDirectionY=new lt(0,1);const yg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class xg extends Ss{constructor(){super();const t=yg;this.uniforms=Vs.clone(t.uniforms),this.material=new ag({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Xo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ic?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Uc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const bh="taht-istanbul-settings-v1";function _g(){return/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&window.innerWidth<1400?1:2}const at={quality:_g(),fps:60,dynamicRes:!0,music:.15,sfx:1,voices:!0,clock:.3,heart:.2,voiceVol:.85,audioV:2,devMode:new URLSearchParams(location.search).has("dev"),shake:!0,username:"",selectedChar:"riza",costume:0};try{const n=JSON.parse(localStorage.getItem(bh)||"{}");n.audioV!==2&&(delete n.music,delete n.sfx),Object.assign(at,n),at.audioV=2}catch{}new URLSearchParams(location.search).has("dev")&&(at.devMode=!0);const hc=new URLSearchParams(location.search).get("q");hc!==null&&(at.quality=Math.max(0,Math.min(3,+hc)));function is(){try{localStorage.setItem(bh,JSON.stringify(at))}catch{}}const Mg=["Düşük","Orta","Yüksek","Ultra"],wr=()=>"ontouchstart"in window||navigator.maxTouchPoints>0;class bg{constructor(t){this.canvas=t,this.composer=null,this.bloom=null,this.renderPass=null,this.scale=1,this.maxScale=1,this.frameTimes=[],this.lastAdjust=0,this.gl=new Wm({canvas:t,antialias:at.quality>=2,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.gl.outputColorSpace=ii,this.gl.toneMapping=wo,this.gl.toneMappingExposure=.95,this.gl.shadowMap.enabled=at.quality>=1,this.gl.shadowMap.type=at.quality>=2?Cc:So,this.applyQuality()}applyQuality(){const t=window.devicePixelRatio||1,e=[1,1.5,2,2.5];this.maxScale=Math.min(t,e[at.quality]),at.quality===0&&(this.maxScale=Math.min(t,.85)),this.scale=this.maxScale,this.gl.shadowMap.enabled=at.quality>=1,this.resize()}setupComposer(t,e){if(this.composer?.dispose(),this.composer=null,this.bloom=null,at.quality<2)return;const i=this.gl.getSize(new lt);this.composer=new mg(this.gl),this.renderPass=new gg(t,e),this.composer.addPass(this.renderPass),this.bloom=new vs(new lt(i.x/2,i.y/2),at.quality>=3?.55:.45,.45,.92),this.composer.addPass(this.bloom),this.composer.addPass(new xg),this.composer.setPixelRatio(this.scale),this.composer.setSize(i.x,i.y)}resize(){const t=window.innerWidth,e=window.innerHeight;this.gl.setPixelRatio(this.scale),this.gl.setSize(t,e,!1),this.composer&&(this.composer.setPixelRatio(this.scale),this.composer.setSize(t,e))}trackFrame(t,e){if(!at.dynamicRes||(this.frameTimes.push(t),this.frameTimes.length>40&&this.frameTimes.shift(),e-this.lastAdjust<1500||this.frameTimes.length<40))return;const i=this.frameTimes.reduce((r,o)=>r+o,0)/this.frameTimes.length,s=1e3/at.fps;let a=this.scale;i>s*1.25?a=Math.max(.5,this.scale*.85):i<s*.8&&this.scale<this.maxScale&&(a=Math.min(this.maxScale,this.scale*1.1)),Math.abs(a-this.scale)>.02&&(this.scale=a,this.resize(),this.lastAdjust=e,this.frameTimes.length=0)}render(t,e){this.composer?(this.renderPass&&(this.renderPass.scene=t,this.renderPass.camera=e),this.composer.render()):this.gl.render(t,e)}}class Sg{constructor(t){this.hemi=new yh(9074896,3811384,1.1),t.add(this.hemi),this.sun=new Da(16758928,2),this.sun.position.set(-30,60,50),this.sun.castShadow=at.quality>=1;const e=[512,1024,2048,4096][at.quality];this.sun.shadow.mapSize.set(e,e),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,t.add(this.sun,this.sun.target),this.rim=new Da(16740512,.9),this.rim.position.set(40,20,-40),t.add(this.rim)}follow(t,e,i,s){const a=this.sun;a.target.position.set(t,e,0),a.position.set(t-30,e+55,55);const r=a.shadow.camera,o=Math.max(i,s)*1.25+4;r.left=-o,r.right=o,r.top=o,r.bottom=-o,r.near=1,r.far=200,r.updateProjectionMatrix()}}class yn{constructor(t=12345){this.s=t>>>0||1}next(){let t=this.s+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)]}chance(t){return this.next()<t}}const Ie=(n,t,e)=>n<t?t:n>e?e:n,ss=(n,t,e)=>n+(t-n)*e,Tr=(n,t,e,i)=>ss(n,t,1-Math.exp(-e*i)),wg="taht-istanbul-audio",Nn="tracks";function jo(){return new Promise((n,t)=>{if(!("indexedDB"in window)){t(new Error("no idb"));return}const e=indexedDB.open(wg,1);e.onupgradeneeded=()=>e.result.createObjectStore(Nn),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}async function Tg(n){try{const t=await jo();return await new Promise(e=>{const i=t.transaction(Nn,"readonly").objectStore(Nn).get(n);i.onsuccess=()=>e(i.result&&i.result.data?i.result:null),i.onerror=()=>e(null)})}catch{return null}}async function Eg(n,t,e){try{const i=await jo();return await new Promise(s=>{const a=i.transaction(Nn,"readwrite");a.objectStore(Nn).put({data:t,name:e},n),a.oncomplete=()=>s(!0),a.onerror=()=>s(!1),a.onabort=()=>s(!1)})}catch{return!1}}async function Ag(n){try{const t=await jo();await new Promise(e=>{const i=t.transaction(Nn,"readwrite");i.objectStore(Nn).delete(n),i.oncomplete=()=>e(),i.onerror=()=>e()})}catch{}}class Rg{constructor(){this.ctx=null,this.jet=null,this.windBed=null,this.mode="off",this.nextNote=0,this.step=0,this.bar=0,this.timer=null,this.rng=new yn(99),this.melody=[],this.paused=!1,this.tracks={menu:{url:"audio/menu.mp3",buf:null,state:"idle",custom:null},match:{url:"audio/match-ambient.mp3",buf:null,state:"idle",custom:null}},this.filePlayer=null,this.amb=null,this.voices=[]}trackInfo(t){const e=this.tracks[t];return{custom:e.custom,state:e.state}}decode(t){const e=this.ctx;return new Promise((i,s)=>{const a=e.decodeAudioData(t,i,s);a&&typeof a.then=="function"&&a.then(i,s)})}async setCustomTrack(t,e){if(this.unlock(),!this.ctx)return!1;const i=await e.arrayBuffer();let s;try{s=await this.decode(i.slice(0))}catch{return!1}await Eg(t,i,e.name);const a=this.tracks[t];return a.buf=s,a.state="ready",a.custom=e.name,this.restartFileMusic(),!0}async resetCustomTrack(t){await Ag(t);const e=this.tracks[t];e.custom=null,e.buf=null,e.state="idle",this.loadTrack(t),this.restartFileMusic()}restartFileMusic(){if(this.filePlayer){const t=this.filePlayer.key;this.filePlayer.key="_"+t}this.refreshFileMusic()}unlock(){if(this.ctx){this.ctx.state!=="running"&&!this.paused&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.connect(e.destination);const i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=4,i.connect(this.master);const s=()=>{const o=e.createGain();return o.connect(i),o};this.sfxBus=s(),this.musicBus=s(),this.clockBus=s(),this.heartBus=s(),this.voiceBus=s(),this.synthBus=e.createGain(),this.synthBus.gain.value=2.2,this.synthBus.connect(this.musicBus),this.noiseBuf=e.createBuffer(1,e.sampleRate*2,e.sampleRate);const a=this.noiseBuf.getChannelData(0);for(let o=0;o<a.length;o++)a[o]=Math.random()*2-1;try{const o=e.createBufferSource();o.buffer=e.createBuffer(1,1,22050),o.connect(e.destination),o.start(0)}catch{}e.state!=="running"&&e.resume().catch(()=>{}),this.applyVolumes(),this.timer=window.setInterval(()=>this.schedule(),50);for(const o of Object.keys(this.tracks))this.loadTrack(o);const r=this.mode;this.mode="off",this.setMusic(r)}get running(){return!!this.ctx&&this.ctx.state==="running"}applyVolumes(){if(!this.ctx)return;const t=this.ctx.currentTime;this.sfxBus.gain.setTargetAtTime(at.sfx,t,.02),this.musicBus.gain.setTargetAtTime(at.music,t,.02),this.clockBus.gain.setTargetAtTime(at.clock,t,.02),this.heartBus.gain.setTargetAtTime(at.heart,t,.02),this.voiceBus.gain.setTargetAtTime(at.voiceVol,t,.02)}setPaused(t){if(this.paused=t,!!this.ctx&&(t?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}),t))try{window.speechSynthesis?.cancel()}catch{}}loadTrack(t){const e=this.tracks[t];!this.ctx||e.state!=="idle"||(e.state="loading",Tg(t).then(async i=>{if(i)try{const a=await this.decode(i.data.slice(0));return e.custom=i.name,a}catch{}const s=await fetch(e.url);if(!s.ok)throw new Error(String(s.status));return this.decode(await s.arrayBuffer())}).then(i=>{e.state==="loading"&&(e.buf=i,e.state="ready",this.refreshFileMusic())}).catch(()=>{e.state==="loading"&&(e.state="failed",this.refreshFileMusic())}))}wantedTrack(){const t=this.mode;return t==="menu"?"menu":t==="battle"||t==="tense"?"match":null}synthActive(){const t=this.wantedTrack();return t?this.tracks[t].state==="failed":this.mode!=="off"}refreshFileMusic(){const t=this.ctx;if(!t)return;const e=this.wantedTrack(),i=e?this.tracks[e]:null;if(this.filePlayer&&this.filePlayer.key===e)return;const s=t.currentTime;if(this.filePlayer){const o=this.filePlayer;this.filePlayer=null,o.g.gain.cancelScheduledValues(s),o.g.gain.setValueAtTime(o.g.gain.value,s),o.g.gain.linearRampToValueAtTime(0,s+1.2);try{o.src.stop(s+1.3)}catch{}}if(!e||!i||i.state!=="ready"||!i.buf)return;const a=t.createBufferSource();a.buffer=i.buf,a.loop=!0;const r=t.createGain();r.gain.setValueAtTime(0,s),r.gain.linearRampToValueAtTime(1,s+1.5),a.connect(r).connect(this.musicBus),a.start(s),this.filePlayer={key:e,src:a,g:r}}setSuddenDeathAmbience(t){const e=this.ctx;if(!e)return;const i=e.currentTime;if(!t){if(!this.amb)return;const r=this.amb;this.amb=null,r.g.gain.cancelScheduledValues(i),r.g.gain.setValueAtTime(r.g.gain.value,i),r.g.gain.linearRampToValueAtTime(0,i+1.5);for(const o of r.nodes)try{o.stop(i+1.6)}catch{}return}if(this.amb)return;const s=e.createGain();s.gain.setValueAtTime(0,i),s.gain.linearRampToValueAtTime(1,i+4),s.connect(this.sfxBus);const a=[];for(const[r,o,c,l]of[["lowpass",420,.16,.07],["bandpass",1400,.035,.11]]){const h=e.createBufferSource();h.buffer=this.noiseBuf,h.loop=!0,h.playbackRate.value=.7+Math.random()*.2;const u=e.createBiquadFilter();u.type=r,u.frequency.value=o,u.Q.value=.7;const d=e.createGain();d.gain.value=c;const f=e.createOscillator();f.frequency.value=l;const v=e.createGain();v.gain.value=c*.6,f.connect(v).connect(d.gain),h.connect(u).connect(d).connect(s),h.start(i),f.start(i),a.push(h,f)}for(const[r,o]of[[36.7,.05],[55.3,.035],[73.6,.02]]){const c=e.createOscillator();c.type="sawtooth",c.frequency.value=r,c.detune.value=Math.random()*8-4;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=160;const h=e.createGain();h.gain.value=o,c.connect(l).connect(h).connect(s),c.start(i),a.push(c)}this.amb={nodes:a,g:s,nextSiren:i+6}}distantSiren(t){const e=this.ctx,i=this.amb,s=7,a=e.createOscillator();a.type="triangle";const r=e.createOscillator();r.type="sine",a.frequency.setValueAtTime(480,t),r.frequency.setValueAtTime(482*1.5,t);for(let v=0;v<3;v++){const p=t+v*(s/3);a.frequency.linearRampToValueAtTime(760,p+s/6),a.frequency.linearRampToValueAtTime(480,p+s/3),r.frequency.linearRampToValueAtTime(1140,p+s/6),r.frequency.linearRampToValueAtTime(723,p+s/3)}const o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=1300;const c=e.createGain();c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(.045,t+1.6),c.gain.setValueAtTime(.045,t+s-2),c.gain.linearRampToValueAtTime(0,t+s);const l=e.createGain();l.gain.value=.35;const h=e.createDelay(1);h.delayTime.value=.42;const u=e.createGain();u.gain.value=.35;const d=e.createStereoPanner?e.createStereoPanner():null;a.connect(o),r.connect(l).connect(o),o.connect(c);const f=d??i.g;d&&(d.pan.value=Math.random()<.5?-.7:.7,d.connect(i.g)),c.connect(f),c.connect(h),h.connect(u).connect(h),h.connect(f),a.start(t),r.start(t),a.stop(t+s+.1),r.stop(t+s+.1)}env(t,e,i,s,a){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(s,e+i),t.gain.exponentialRampToValueAtTime(1e-4,e+i+a)}noise(t,e,i,s,a,r,o,c){const l=this.ctx,h=l.createBufferSource();h.buffer=this.noiseBuf,h.loop=!0;const u=l.createBiquadFilter();u.type=i,u.frequency.setValueAtTime(s,t),u.Q.value=a,c&&u.frequency.exponentialRampToValueAtTime(c,t+e);const d=l.createGain();this.env(d,t,.005,r,e),h.connect(u).connect(d).connect(o||this.sfxBus),h.start(t,Math.random()),h.stop(t+e+.1)}tone(t,e,i,s,a,r,o,c=.005){const l=this.ctx,h=l.createOscillator();h.type=e,h.frequency.setValueAtTime(i,t),h.frequency.exponentialRampToValueAtTime(Math.max(1,s),t+a);const u=l.createGain();this.env(u,t,c,r,a),h.connect(u).connect(o||this.sfxBus),h.start(t),h.stop(t+a+c+.05)}play(t,e=1,i=1){const s=this.ctx;if(!s||this.paused)return;const a=s.currentTime,r=e;switch(t){case"explosion":this.noise(a,1.1*i,"lowpass",1800,.7,.9*r,void 0,90),this.tone(a,"sine",120/i,30,.7,.9*r),this.noise(a,.08,"highpass",3e3,.5,.4*r);break;case"bigExplosion":this.noise(a,2.2,"lowpass",1400,.7,1*r,void 0,50),this.tone(a,"sine",90,22,1.4,1*r),this.tone(a+.05,"triangle",60,20,1.2,.6*r);break;case"shoot":this.noise(a,.25,"bandpass",900,1.2,.5*r,void 0,300),this.tone(a,"square",220*i,80,.15,.15*r);break;case"energy":this.tone(a,"sawtooth",300*i,1200,.25,.18*r),this.tone(a,"sine",600*i,2e3,.3,.2*r);break;case"bounce":this.tone(a,"sine",300*i,140,.12,.35*r);break;case"punch":this.noise(a,.12,"lowpass",900,1,.8*r),this.tone(a,"sine",160,50,.15,.7*r);break;case"slap":this.noise(a,.09,"highpass",1500,.8,1*r),this.noise(a,.2,"bandpass",2400,3,.4*r);break;case"jump":this.tone(a,"sine",260*i,520*i,.12,.18*r);break;case"flip":this.noise(a,.35,"bandpass",600,2,.25*r,void 0,2e3);break;case"land":this.noise(a,.08,"lowpass",500,1,.35*r);break;case"step":this.noise(a,.04,"bandpass",1200*i,2,.08*r);break;case"splash":this.noise(a,.7,"bandpass",1200,.6,.7*r,void 0,400),this.noise(a+.05,.5,"highpass",3e3,.5,.3*r);break;case"pickup":[0,.07,.14].forEach((o,c)=>this.tone(a+o,"triangle",[660,880,1320][c],[660,880,1320][c],.12,.25*r));break;case"click":this.tone(a,"square",1200,900,.03,.08*r);break;case"ui":this.tone(a,"triangle",700,1e3,.07,.15*r);break;case"tick":this.tone(a,"square",1500,1500,.025,.08*r);break;case"turn":this.tone(a,"sine",220,218,1.4,.35*r),this.tone(a,"sine",330,328,1.2,.18*r),this.tone(a,"sine",440*1.02,436,.9,.1*r);break;case"teleport":this.tone(a,"sine",200,2400,.4,.3*r),this.tone(a+.1,"triangle",2400,300,.35,.2*r);break;case"shield":this.tone(a,"sine",300,900,.5,.3*r),this.tone(a,"triangle",450,1350,.5,.15*r);break;case"heal":[0,.1,.2,.3].forEach((o,c)=>this.tone(a+o,"sine",[523,659,784,1046][c],[523,659,784,1046][c],.3,.2*r));break;case"lightning":this.noise(a,.6,"highpass",800,.3,1*r),this.tone(a,"sawtooth",80,40,.5,.4*r);break;case"gull":this.tone(a,"triangle",1800,1200,.18,.2*r),this.tone(a+.2,"triangle",1900,1100,.22,.18*r);break;case"horn":this.tone(a,"sawtooth",330,330,.5,.18*r,void 0,.02),this.tone(a,"sawtooth",415,415,.5,.15*r,void 0,.02);break;case"ferry":this.tone(a,"sawtooth",98,96,1.6,.1*r,void 0,.2),this.tone(a,"sawtooth",147,145,1.6,.07*r,void 0,.2);break;case"money":for(let o=0;o<5;o++)this.tone(a+o*.05,"triangle",1800+o*200,2400,.08,.12*r);break;case"drown":for(let o=0;o<6;o++)this.tone(a+o*.09,"sine",300+Math.random()*500,900,.07,.2*r);break;case"build":this.noise(a,.3,"lowpass",400,1,.5*r),this.tone(a,"square",110,100,.2,.15*r);break;case"freeze":this.noise(a,.6,"highpass",4e3,2,.4*r,void 0,8e3),this.tone(a,"sine",2e3,3e3,.4,.1*r);break;case"magnet":this.tone(a,"sawtooth",60,70,1.5,.15*r,void 0,.2),this.tone(a,"sine",120,140,1.5,.2*r,void 0,.2);break;case"tornado":this.noise(a,2.5,"bandpass",300,1,.6*r,void 0,900);break;case"blackhole":this.tone(a,"sine",400,30,2.5,.5*r),this.noise(a,2.5,"lowpass",300,2,.4*r,void 0,60);break;case"hurt":this.tone(a,"square",400*i,200*i,.12,.08*r);break;case"win":[0,.15,.3,.45,.7].forEach((o,c)=>this.tone(a+o,"triangle",[293,349,440,587,698][c],[293,349,440,587,698][c],.5,.25*r));break;case"lose":[0,.3,.6].forEach((o,c)=>this.tone(a+o,"sawtooth",[293,277,233][c],[293,277,220][c],.5,.12*r));break;case"siren":for(let o=0;o<6;o++)this.tone(a+o*.6,"sawtooth",600,900,.3,.25*r,void 0,.02),this.tone(a+o*.6+.3,"sawtooth",900,600,.3,.25*r,void 0,.02);break;case"chain":this.noise(a,.4,"bandpass",2e3,4,.3*r);break;case"hook":this.tone(a,"square",800,200,.12,.1*r),this.noise(a+.1,.05,"highpass",3e3,1,.5*r);break;case"crate":this.noise(a,.2,"lowpass",600,1,.6*r),this.tone(a,"sine",90,60,.2,.5*r);break;case"boing":this.tone(a,"sine",180,600,.3,.35*r),this.tone(a+.05,"sine",600,300,.2,.2*r);break;case"tea":this.tone(a,"sine",1400,1500,.15,.15*r),this.tone(a+.12,"sine",1800,1900,.2,.12*r);break}}babble(t,e=5){const i=this.ctx;if(i)for(let s=0;s<e;s++)this.tone(i.currentTime+s*.08,"triangle",(180+Math.random()*120)*t,(150+Math.random()*100)*t,.07,.14,this.voiceBus)}speak(t,e){if(!at.voices||this.paused)return;const i=window.speechSynthesis;if(!i){this.babble(e);return}this.voices.length||(this.voices=i.getVoices());const s=this.voices.find(a=>a.lang&&a.lang.toLowerCase().startsWith("tr"));if(!s){this.babble(e);return}try{i.cancel();const a=new SpeechSynthesisUtterance(t);a.voice=s,a.lang="tr-TR",a.pitch=Math.max(.1,Math.min(2,e)),a.rate=1.08,a.volume=Math.max(0,Math.min(1,at.voiceVol)),i.speak(a)}catch{this.babble(e)}}jetpack(t,e=1){const i=this.ctx;if(i){if(t&&!this.jet){const s=i.createBufferSource();s.buffer=this.noiseBuf,s.loop=!0;const a=i.createBiquadFilter();a.type="lowpass",a.frequency.value=900;const r=i.createGain();r.gain.value=0,s.connect(a).connect(r).connect(this.sfxBus),s.start(),this.jet={src:s,g:r,f:a}}if(this.jet){const s=i.currentTime;if(this.jet.g.gain.setTargetAtTime(t?.35*e:0,s,.05),this.jet.f.frequency.setTargetAtTime(t?700+e*900:300,s,.05),!t){const a=this.jet;this.jet=null,setTimeout(()=>{try{a.src.stop()}catch{}},300)}}}}wind(t){const e=this.ctx;if(e){if(!this.windBed){const i=e.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0;const s=e.createBiquadFilter();s.type="bandpass",s.frequency.value=400,s.Q.value=.6;const a=e.createGain();a.gain.value=0,i.connect(s).connect(a).connect(this.sfxBus),i.start(),this.windBed={g:a,f:s}}this.windBed.g.gain.setTargetAtTime(.02+Math.abs(t)*.05,e.currentTime,.8),this.windBed.f.frequency.setTargetAtTime(300+Math.abs(t)*120,e.currentTime,.8)}}setMusic(t){t!==this.mode&&(this.mode=t,this.step=0,this.bar=0,this.ctx&&(this.nextNote=this.ctx.currentTime+.1),this.melody=[],t==="victory"&&this.ctx&&this.play("win"),t==="defeat"&&this.ctx&&this.play("lose"),this.refreshFileMusic())}schedule(){const t=this.ctx;if(!t||this.paused)return;if(this.amb&&t.currentTime>=this.amb.nextSiren&&(this.distantSiren(t.currentTime+.05),this.amb.nextSiren=t.currentTime+16+Math.random()*18),this.mode==="off"||!this.synthActive()){this.nextNote=t.currentTime+.1;return}const i=60/(this.mode==="tense"?132:this.mode==="menu"?84:this.mode==="battle"?104:90)/2;for(;this.nextNote<t.currentTime+.25;)this.playStep(this.nextNote,this.step,i),this.nextNote+=i,this.step++,this.step%16===0&&this.bar++}playStep(t,e,i){const s=this.synthBus,a=[0,1,4,5,7,8,10,12,13,16,17,19],r=146.83,o=(v,p=0)=>r*Math.pow(2,(a[(v%7+7)%7]+12*(Math.floor(v/7)+p))/12),c=e%16,l=this.mode;if(l==="victory"||l==="defeat"){if(c===0&&this.bar<4){const p=(l==="victory"?[0,3,4,0]:[0,5,3,0])[this.bar%4];for(const m of[0,2,4])this.pad(t,o(p+m,0),i*15,.06,s)}return}const h=l==="tense",u=[0,6,8].includes(c)||h&&c===12,d=[2,4,10,12,14].includes(c)||h&&c%2===1&&this.rng.chance(.3);if((l!=="menu"||c%4===0)&&(u&&this.tone(t,"sine",150,55,.25,l==="menu"?.18:.35,s),d&&this.noise(t,.06,"bandpass",3200,3,l==="menu"?.06:.16,s),h&&c%2===0&&this.noise(t,.03,"highpass",7e3,1,.05,s)),c%4===0){const p=(h?[0,1,0,6]:[0,0,3,4])[this.bar%4];if(this.bass(t,o(p,-1),i*(h?1.5:3.5),s),c===0)for(const m of[0,2,4])this.pad(t,o(p+m,0),i*15,l==="menu"?.035:.025,s)}if(this.melody.length===0||e%128===0&&c===0){this.melody=[];let v=7;for(let p=0;p<32;p++)v+=this.rng.pick([-1,-1,1,1,0,-2,2]),v=Math.max(3,Math.min(12,v)),this.melody.push(this.rng.chance(l==="menu"?.45:h?.75:.6)?v:-1)}const f=this.melody[e%32];f>=0&&this.pluck(t,o(f,0),h?.09:.11,s),l==="menu"&&c===0&&this.bar%2===0&&this.ney(t,o(this.rng.pick([7,8,9,11]),0),i*7,s)}pluck(t,e,i,s){const a=this.ctx,r=a.createOscillator();r.type="sawtooth",r.frequency.value=e;const o=a.createOscillator();o.type="square",o.frequency.value=e*2.002;const c=a.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(e*8,t),c.frequency.exponentialRampToValueAtTime(e*1.5,t+.25),c.Q.value=6;const l=a.createGain();this.env(l,t,.003,i,.45);const h=a.createGain();h.gain.value=.25,r.connect(c),o.connect(h).connect(c),c.connect(l).connect(s),r.start(t),o.start(t),r.stop(t+.6),o.stop(t+.6)}bass(t,e,i,s){const a=this.ctx,r=a.createOscillator();r.type="triangle",r.frequency.value=e;const o=a.createBiquadFilter();o.type="lowpass",o.frequency.value=400;const c=a.createGain();this.env(c,t,.01,.22,i),r.connect(o).connect(c).connect(s),r.start(t),r.stop(t+i+.1)}pad(t,e,i,s,a){const r=this.ctx;for(const o of[-6,6]){const c=r.createOscillator();c.type="sawtooth",c.frequency.value=e,c.detune.value=o;const l=r.createBiquadFilter();l.type="lowpass",l.frequency.value=900;const h=r.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.linearRampToValueAtTime(s,t+i*.3),h.gain.linearRampToValueAtTime(1e-4,t+i),c.connect(l).connect(h).connect(a),c.start(t),c.stop(t+i+.1)}}ney(t,e,i,s){const a=this.ctx,r=a.createOscillator();r.type="sine",r.frequency.value=e*2;const o=a.createOscillator();o.frequency.value=5;const c=a.createGain();c.gain.value=e*.02,o.connect(c).connect(r.frequency);const l=a.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.07,t+.3),l.gain.linearRampToValueAtTime(1e-4,t+i),r.connect(l).connect(s),r.start(t),o.start(t),r.stop(t+i+.1),o.stop(t+i+.1),this.noise(t,i*.6,"bandpass",e*2,8,.02,s)}}const q=new Rg,Cg=[[1900,.011,.55],[2950,.007,.32],[4400,.0045,.2],[1010,.022,.35],[540,.038,.24],[265,.05,.16],[150,.03,.2]],Pg=[[1430,.013,.55],[2330,.008,.3],[3650,.005,.18],[790,.028,.42],[430,.048,.3],[228,.06,.2],[128,.035,.24]];function Yo(n,t,e){const s=q.ctx.createBuffer(1,Math.ceil(n*t),n),a=s.getChannelData(0);e(a,n);let r=0;for(let o=0;o<a.length;o++)r=Math.max(r,Math.abs(a[o]));if(r>0)for(let o=0;o<a.length;o++)a[o]*=.9/r;return s}function uc(n,t){let e=t;const i=()=>(e=e*16807%2147483647)/2147483647,s=n.map(([o,c,l])=>[o*(.97+i()*.06),c*(.9+i()*.2),l*(.85+i()*.3),i()*Math.PI*2]),a=.0055+i()*.004,r=.35+i()*.2;return Yo(q.ctx.sampleRate,.16,(o,c)=>{let l=0,h=0;for(let u=0;u<o.length;u++){const d=u/c;let f=0;for(const[v,p]of[[0,1],[a,r]]){const m=d-v;if(m<0)continue;const g=Math.min(1,m/3e-4);for(const[b,y,A,R]of s)f+=p*A*g*Math.exp(-m/y)*Math.sin(2*Math.PI*b*m+R);const _=Math.random()*2-1;l=.75*(l+_-h),h=_,f+=p*.35*g*Math.exp(-m/.0016)*l}o[u]=f}})}function Lg(){const n=[[95,.09,.6],[210,.07,.45],[480,.04,.35],[920,.02,.25],[1650,.01,.2]],t=196,e=[[t,1.5,.5],[t*2.32,1,.28],[t*3.97,.6,.16],[t*5.44,.35,.08],[t*1.003,1.6,.25]];return Yo(q.ctx.sampleRate,2.6,(i,s)=>{for(let a=0;a<i.length;a++){const r=a/s,o=Math.min(1,r/6e-4);let c=0;for(const[l,h,u]of n)c+=u*o*Math.exp(-r/h)*Math.sin(2*Math.PI*l*r);for(const[l,h,u]of e)c+=.55*u*o*Math.exp(-r/h)*Math.sin(2*Math.PI*l*r);c+=.25*o*Math.exp(-r/.003)*(Math.random()*2-1),i[a]=c}})}function kg(){const n=(t,e,i,s)=>{if(t<0)return 0;const a=i+(e-i)*Math.exp(-t/.05),r=Math.min(1,t/.006)*Math.exp(-t/.075),o=2*Math.PI*a*t;return s*r*(Math.sin(o)+.45*Math.sin(2*o)+.2*Math.sin(3*o))};return Yo(q.ctx.sampleRate,.6,(t,e)=>{let i=0;for(let s=0;s<t.length;s++){const a=s/e,r=n(a,72,46,1)+n(a-.19,82,54,.7);i+=(r-i)*.25,t[s]=i}})}class Ig{constructor(){this.ticks=[],this.tocks=[],this.strike=null,this.heart=null,this.live=[],this.drone=null,this.turnId=-1,this.nextB=1/0,this.beat=0,this.struck=!1,this.stats={ticks:0,hearts:0,strikes:0}}ensure(){if(this.ticks.length||!q.ctx)return!!this.ticks.length;for(let t=0;t<4;t++)this.ticks.push(uc(Cg,11+t*7)),this.tocks.push(uc(Pg,101+t*13));return this.strike=Lg(),this.heart=kg(),!0}below(t){return t>10+1e-6?Math.ceil(t-1-1e-6):t>5+1e-6?Math.ceil((t-.5-1e-6)*2)/2:Math.ceil((t-1/3-1e-6)*3)/3}levelAt(t){return t>15?1:t>10?1.3:t>5?1.45:1.6}play(t,e,i,s,a=1){const r=q.ctx,o=r.createBufferSource();o.buffer=t,o.playbackRate.value=a;const c=r.createGain();c.gain.value=s,o.connect(c).connect(e),o.start(Math.max(i,r.currentTime)),this.live.push(o),o.onended=()=>{const l=this.live.indexOf(o);l>=0&&this.live.splice(l,1)}}setDrone(t){const e=q.ctx,i=e.currentTime;if(t<=0){if(!this.drone)return;const s=this.drone;this.drone=null,s.g.gain.cancelScheduledValues(i),s.g.gain.setValueAtTime(s.g.gain.value,i),s.g.gain.linearRampToValueAtTime(0,i+.4);for(const a of s.oscs)try{a.stop(i+.45)}catch{}return}if(!this.drone){const s=e.createGain();s.gain.value=0;const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=220,a.connect(s).connect(q.clockBus);const r=[55,82.4,110.3].map((o,c)=>{const l=e.createOscillator();return l.type=c?"triangle":"sawtooth",l.frequency.value=o,l.detune.value=c*3,l.connect(a),l.start(i),l});this.drone={oscs:r,g:s}}this.drone.g.gain.setTargetAtTime(t,i,.6)}stop(){for(const t of this.live)try{t.onended=null,t.stop()}catch{}this.live=[],q.ctx&&this.setDrone(0),this.nextB=1/0}update(t){const e=q.ctx;if(!e||e.state!=="running"||!this.ensure())return;if(t.turnId!==this.turnId&&(this.stop(),this.turnId=t.turnId,this.beat=0,this.struck=!1,this.nextB=Math.min(this.below(t.turnLeft+.001),10)),!t.counting){(this.live.length||this.drone)&&(this.struck?this.setDrone(0):this.stop());return}const i=t.turnLeft,s=.12;for(;this.nextB!==1/0&&this.nextB>=0&&i-s<=this.nextB+1e-6;){const a=this.nextB;if(a>1e-6&&i<a-.25){this.nextB=Math.max(0,this.below(a)),this.beat++;continue}const r=e.currentTime+Math.max(0,i-a);if(a<=1e-6){this.play(this.strike,q.clockBus,r,1.5),this.stats.strikes++,this.struck=!0,this.nextB=1/0;break}const c=this.beat%2===1?this.tocks:this.ticks,l=c[Math.random()*c.length|0];this.play(l,q.clockBus,r,this.levelAt(a)*(.92+Math.random()*.12),.985+Math.random()*.03),this.stats.ticks++,this.beat++,a<=5+1e-6&&Math.abs(a-Math.round(a))<1e-4&&(this.play(this.heart,q.heartBus,r+.02,.8+(5-a)*.08),this.stats.hearts++),this.nextB=this.below(a),this.nextB<0&&(this.nextB=0)}this.setDrone(i<=10?i>5?.07:.11:0)}}const _a=new Ig,j=.25,ae=1200,Ke=380,$t=ae*j,Pi=Ke*j,On=3.2,Ni=32,qi=26,Er=1/60,Xs=5.5,yo=74;var ot=(n=>(n[n.Empty=0]="Empty",n[n.Rock=1]="Rock",n[n.Bedrock=2]="Bedrock",n[n.Brick=3]="Brick",n[n.Plaster=4]="Plaster",n[n.Stone=5]="Stone",n[n.Concrete=6]="Concrete",n[n.Wood=7]="Wood",n[n.Metal=8]="Metal",n[n.Tile=9]="Tile",n[n.Asphalt=10]="Asphalt",n[n.Ice=11]="Ice",n[n.Stair=12]="Stair",n))(ot||{});const Dg=13,Ug=[0,.15,1,.2,.1,.3,.35,.05,.55,.1,.25,.05,.05],Ns=[[1,1,1],[.95,.74,.32],[.93,.56,.6],[.86,.36,.33],[.52,.72,.48],[.66,.58,.82],[.55,.7,.86],[.92,.86,.74],[.75,.75,.78]];class Ng{constructor(){this.w=ae,this.h=Ke,this.mat=new Uint8Array(ae*Ke),this.tint=new Uint8Array(ae*Ke),this.bg=new Uint8Array(ae*Ke),this.chunksX=Math.ceil(ae/Ni),this.chunksY=Math.ceil(Ke/Ni),this.dirty=new Set,this.version=0,this.listeners=[]}onChange(t){this.listeners.push(t)}idx(t,e){return e*ae+t}inside(t,e){return t>=0&&e>=0&&t<ae&&e<Ke}getCell(t,e){return t<0||t>=ae?ot.Empty:e<0?ot.Bedrock:e>=Ke?ot.Empty:this.mat[e*ae+t]}solidCell(t,e){return this.getCell(t,e)!==ot.Empty}solidAt(t,e){return this.solidCell(Math.floor(t/j),Math.floor(e/j))}boxSolid(t,e,i,s){const a=Math.floor(t/j),r=Math.floor((i-1e-6)/j),o=Math.floor(e/j),c=Math.floor((s-1e-6)/j);for(let l=o;l<=c;l++)for(let h=a;h<=r;h++)if(this.solidCell(h,l))return!0;return!1}boxSolidChar(t,e,i,s,a){const r=Math.floor(t/j),o=Math.floor((i-1e-6)/j),c=Math.floor(e/j),l=Math.floor((s-1e-6)/j);for(let h=c;h<=l;h++)for(let u=r;u<=o;u++){const d=this.getCell(u,h);if(d!==ot.Empty&&!(d===ot.Stair&&(h+1)*j>a+1e-4))return!0}return!1}circleSolid(t,e,i){const s=Math.floor((t-i)/j),a=Math.floor((t+i)/j),r=Math.floor((e-i)/j),o=Math.floor((e+i)/j),c=i*i;for(let l=r;l<=o;l++)for(let h=s;h<=a;h++){if(!this.solidCell(h,l))continue;const u=Math.max(h*j,Math.min(t,(h+1)*j)),d=Math.max(l*j,Math.min(e,(l+1)*j));if((u-t)**2+(d-e)**2<c)return!0}return!1}normalAt(t,e,i=.75){let s=0,a=0;const r=Math.floor((t-i)/j),o=Math.floor((t+i)/j),c=Math.floor((e-i)/j),l=Math.floor((e+i)/j);for(let u=c;u<=l;u++)for(let d=r;d<=o;d++){if(!this.solidCell(d,u))continue;const f=(d+.5)*j-t,v=(u+.5)*j-e,p=Math.hypot(f,v);p>i||p<1e-5||(s-=f/p,a-=v/p)}const h=Math.hypot(s,a);return h<1e-5?[0,1]:[s/h,a/h]}raycast(t,e,i,s,a,r=j*.5){const o=Math.hypot(i,s)||1;i/=o,s/=o;for(let c=0;c<=a;c+=r)if(this.solidAt(t+i*c,e+s*c))return c;return-1}groundBelow(t,e,i=200){const s=Math.floor(t/j);let a=Math.floor(e/j);const r=Math.max(-1,a-Math.ceil(i/j));for(;a>r;a--)if(this.solidCell(s,a))return(a+1)*j;return-1/0}markDirty(t,e,i,s){const a=Math.max(0,Math.floor((t-1)/Ni)),r=Math.min(this.chunksX-1,Math.floor((i+1)/Ni)),o=Math.max(0,Math.floor((e-1)/Ni)),c=Math.min(this.chunksY-1,Math.floor((s+1)/Ni));for(let l=o;l<=c;l++)for(let h=a;h<=r;h++)this.dirty.add(l*this.chunksX+h);this.version++;for(const l of this.listeners)l(t,e,i,s)}setCell(t,e,i,s=0){if(!this.inside(t,e))return;const a=e*ae+t;this.mat[a]=i,this.tint[a]=s}fillRect(t,e,i,s,a,r=0){const o=Math.round(t/j),c=Math.round(i/j),l=Math.round(e/j),h=Math.round(s/j);for(let u=l;u<h;u++)for(let d=o;d<c;d++)this.setCell(d,u,a,r)}fillCircle(t,e,i,s,a=0){const r=Math.floor((t-i)/j),o=Math.ceil((t+i)/j),c=Math.floor((e-i)/j),l=Math.ceil((e+i)/j);for(let h=c;h<=l;h++)for(let u=r;u<=o;u++)((u+.5)*j-t)**2+((h+.5)*j-e)**2<=i*i&&this.setCell(u,h,s,a)}fillPoly(t,e,i=0){let s=1/0,a=-1/0,r=1/0,o=-1/0;for(const[c,l]of t)s=Math.min(s,c),a=Math.max(a,c),r=Math.min(r,l),o=Math.max(o,l);for(let c=Math.floor(r/j);c<=Math.ceil(o/j);c++)for(let l=Math.floor(s/j);l<=Math.ceil(a/j);l++){const h=(l+.5)*j,u=(c+.5)*j;let d=!1;for(let f=0,v=t.length-1;f<t.length;v=f++){const[p,m]=t[f],[g,_]=t[v];m>u!=_>u&&h<(g-p)*(u-m)/(_-m)+p&&(d=!d)}d&&this.setCell(l,c,e,i)}}clearRect(t,e,i,s){this.fillRect(t,e,i,s,ot.Empty)}bgRect(t,e,i,s,a){const r=Math.round(t/j),o=Math.round(i/j),c=Math.round(e/j),l=Math.round(s/j);for(let h=c;h<l;h++)for(let u=r;u<o;u++)this.inside(u,h)&&(this.bg[h*ae+u]=a+1)}carveCircle(t,e,i,s=.55){const a={removed:0,byMat:new Array(16).fill(0),falling:[]};if(i<=0)return a;const r=Math.max(0,Math.floor((t-i)/j)),o=Math.min(ae-1,Math.ceil((t+i)/j)),c=Math.max(0,Math.floor((e-i)/j)),l=Math.min(Ke-1,Math.ceil((e+i)/j)),h=i*s;for(let u=c;u<=l;u++)for(let d=r;d<=o;d++){const f=u*ae+d,v=Math.hypot((d+.5)*j-t,(u+.5)*j-e),p=this.mat[f];if(p!==ot.Empty){const m=Ug[p];m<1&&v<=i*(1-m*.6)&&(this.mat[f]=0,a.removed++,a.byMat[p]++)}v<=h&&this.bg[f]&&(this.bg[f]=0)}return a.removed>0?(this.detachFloating(t,e,i,a),this.markDirty(r,c,o,l)):h>0&&this.markDirty(r,c,o,l),a}detachFloating(t,e,i,s){const a=Math.ceil(i*2.5/j)+14,r=Math.max(0,Math.floor(t/j)-a),o=Math.min(ae-1,Math.floor(t/j)+a),c=Math.max(0,Math.floor(e/j)-a),l=Math.min(Ke-1,Math.floor(e/j)+a),h=o-r+1,u=l-c+1,d=new Int32Array(h*u),f=[];let v=1,p=ae,m=Ke,g=0,_=0;for(let b=0;b<u;b++)for(let y=0;y<h;y++){const A=b*h+y;if(d[A]||this.mat[(b+c)*ae+y+r]===0)continue;const R=v++;d[A]=R,f.length=0,f.push(A);const S=[];let T=!1;for(;f.length;){const x=f.pop();S.push(x);const M=x%h,C=x/h|0;(M===0||C===0||M===h-1||C===u-1)&&(T=!0);const I=this.mat[(C+c)*ae+M+r];if((I===ot.Bedrock||I===ot.Metal)&&(T=!0),S.length>5e3&&(T=!0),M>0){const k=x-1;!d[k]&&this.mat[(C+c)*ae+M-1+r]&&(d[k]=R,f.push(k))}if(M<h-1){const k=x+1;!d[k]&&this.mat[(C+c)*ae+M+1+r]&&(d[k]=R,f.push(k))}if(C>0){const k=x-h;!d[k]&&this.mat[(C-1+c)*ae+M+r]&&(d[k]=R,f.push(k))}if(C<u-1){const k=x+h;!d[k]&&this.mat[(C+1+c)*ae+M+r]&&(d[k]=R,f.push(k))}}if(!T)for(const x of S){const M=x%h+r,C=(x/h|0)+c,I=C*ae+M;s.falling.push(M,C,this.mat[I]),this.mat[I]=0,p=Math.min(p,M),g=Math.max(g,M),m=Math.min(m,C),_=Math.max(_,C)}}s.falling.length&&this.markDirty(p,m,g,_)}addCircle(t,e,i,s,a=0){const r=Math.floor((t-i)/j),o=Math.ceil((t+i)/j),c=Math.floor((e-i)/j),l=Math.ceil((e+i)/j);for(let h=c;h<=l;h++)for(let u=r;u<=o;u++){if(!this.inside(u,h)||((u+.5)*j-t)**2+((h+.5)*j-e)**2>i*i)continue;const d=h*ae+u;this.mat[d]===0&&(this.mat[d]=s,this.tint[d]=a)}this.markDirty(r,c,o,l)}addRect(t,e,i,s,a,r=0){const o=Math.floor(t/j),c=Math.ceil(i/j),l=Math.floor(e/j),h=Math.ceil(s/j);for(let u=l;u<h;u++)for(let d=o;d<c;d++){if(!this.inside(d,u))continue;const f=u*ae+d;this.mat[f]===0&&(this.mat[f]=a,this.tint[f]=r)}this.markDirty(o,l,c,h)}addLine(t,e,i,s,a,r){const o=Math.hypot(i-t,s-e),c=Math.max(1,Math.ceil(o/(j*.5)));let l=1/0,h=1/0,u=-1/0,d=-1/0;for(let f=0;f<=c;f++){const v=f/c,p=t+(i-t)*v,m=e+(s-e)*v,g=a/2;for(let _=Math.floor((m-g)/j);_<=Math.floor((m+g)/j);_++)for(let b=Math.floor((p-g)/j);b<=Math.floor((p+g)/j);b++){if(!this.inside(b,_))continue;const y=_*ae+b;this.mat[y]===0&&(this.mat[y]=r,this.tint[y]=0),l=Math.min(l,b),u=Math.max(u,b),h=Math.min(h,_),d=Math.max(d,_)}}l<=u&&this.markDirty(l,h,u,d)}convertCircle(t,e,i,s){const a=Math.floor((t-i)/j),r=Math.ceil((t+i)/j),o=Math.floor((e-i)/j),c=Math.ceil((e+i)/j);for(let l=o;l<=c;l++)for(let h=a;h<=r;h++){if(!this.inside(h,l)||((h+.5)*j-t)**2+((l+.5)*j-e)**2>i*i)continue;const u=l*ae+h;this.mat[u]!==0&&this.mat[u]!==ot.Bedrock&&(this.mat[u]=s)}this.markDirty(a,o,r,c)}}function Og(n,t,e=1){const i=document.createElement("canvas");i.width=i.height=n;const s=i.getContext("2d");return t(s,n,new yn(e)),i}function en(n,t,e,i,s=t*t*.25,a=2){for(let r=0;r<s;r++){const o=e.next();n.fillStyle=o>.5?`rgba(255,255,255,${i*e.next()})`:`rgba(0,0,0,${i*e.next()})`,n.fillRect(e.next()*t,e.next()*t,a*e.next()+.5,a*e.next()+.5)}}const Fg=(n,t,e)=>{n.fillStyle="#8a7260",n.fillRect(0,0,t,t);const i=8,s=t/i,a=t/4;for(let r=0;r<i;r++)for(let o=-1;o<5;o++){const c=r%2*a*.5,l=8+e.next()*14,h=38+e.next()*14;n.fillStyle=`hsl(${l},${45+e.next()*20}%,${h}%)`,n.fillRect(o*a+c+2,r*s+2,a-4,s-4),n.fillStyle="rgba(255,255,255,0.08)",n.fillRect(o*a+c+2,r*s+2,a-4,3)}en(n,t,e,.15)},Bg=(n,t,e)=>{n.fillStyle="#e8e2d6",n.fillRect(0,0,t,t);for(let i=0;i<60;i++){const s=e.next()*t,a=e.next()*t,r=10+e.next()*40,o=n.createRadialGradient(s,a,0,s,a,r),c=e.next()>.5;o.addColorStop(0,c?"rgba(120,100,80,0.10)":"rgba(255,255,255,0.12)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(s-r,a-r,r*2,r*2)}for(let i=0;i<2;i++){const s=e.next()*t*.7,a=e.next()*t*.7;for(let r=0;r<3;r++)for(let o=0;o<3-r;o++)n.fillStyle=`hsl(${10+e.next()*10},50%,${40+e.next()*10}%)`,n.fillRect(s+o*18+r%2*9,a+r*9,16,7)}n.strokeStyle="rgba(60,45,35,0.35)",n.lineWidth=1;for(let i=0;i<5;i++){let s=e.next()*t,a=e.next()*t;n.beginPath(),n.moveTo(s,a);for(let r=0;r<6;r++)s+=(e.next()-.5)*22,a+=e.next()*14,n.lineTo(s,a);n.stroke()}en(n,t,e,.1)},zg=(n,t,e)=>{n.fillStyle="#6d655b",n.fillRect(0,0,t,t);const i=5,s=t/i;for(let a=0;a<i;a++){let r=-e.next()*40;for(;r<t;){const o=40+e.next()*50,c=52+e.next()*16;n.fillStyle=`hsl(${30+e.next()*12},${14+e.next()*10}%,${c}%)`,n.fillRect(r+2,a*s+2,o-4,s-4),n.fillStyle="rgba(0,0,0,0.15)",n.fillRect(r+2,a*s+s-7,o-4,5),r+=o}}en(n,t,e,.18)},Hg=(n,t,e)=>{n.fillStyle="#9a9894",n.fillRect(0,0,t,t),en(n,t,e,.12,t*t*.6,2),n.strokeStyle="rgba(0,0,0,0.25)",n.lineWidth=2,n.strokeRect(1,1,t-2,t-2),n.fillStyle="rgba(0,0,0,0.25)";for(const[i,s]of[[20,20],[t-20,20],[20,t-20],[t-20,t-20]])n.beginPath(),n.arc(i,s,4,0,7),n.fill()},Gg=(n,t,e)=>{const s=t/6;for(let a=0;a<6;a++){n.fillStyle=`hsl(${24+e.next()*8},${45+e.next()*15}%,${30+e.next()*12}%)`,n.fillRect(0,a*s,t,s),n.strokeStyle="rgba(0,0,0,0.18)";for(let r=0;r<6;r++){n.beginPath();const o=a*s+e.next()*s;n.moveTo(0,o),n.bezierCurveTo(t*.3,o+4,t*.6,o-4,t,o+2),n.stroke()}n.fillStyle="rgba(0,0,0,0.45)",n.fillRect(0,a*s,t,2),n.fillStyle="#222",n.fillRect(10,a*s+s/2-2,4,4),n.fillRect(t-14,a*s+s/2-2,4,4)}},Vg=(n,t,e)=>{const i=n.createLinearGradient(0,0,t,t);i.addColorStop(0,"#5f6a73"),i.addColorStop(1,"#3f474e"),n.fillStyle=i,n.fillRect(0,0,t,t);for(let s=0;s<40;s++){const a=e.next()*t,r=e.next()*t,o=4+e.next()*18,c=n.createRadialGradient(a,r,0,a,r,o);c.addColorStop(0,"rgba(150,70,30,0.5)"),c.addColorStop(1,"rgba(150,70,30,0)"),n.fillStyle=c,n.fillRect(a-o,r-o,o*2,o*2)}n.strokeStyle="rgba(0,0,0,0.5)",n.lineWidth=3,n.strokeRect(2,2,t/2-4,t-4),n.strokeRect(t/2+2,2,t/2-4,t-4),n.fillStyle="rgba(220,220,220,0.6)";for(let s=12;s<t;s+=32)n.fillRect(8,s,4,4),n.fillRect(t/2-12,s,4,4),n.fillRect(t/2+8,s,4,4),n.fillRect(t-12,s,4,4)},Wg=(n,t,e)=>{n.fillStyle="#7a2e1c",n.fillRect(0,0,t,t);const i=6,s=t/i,a=6,r=t/a;for(let o=0;o<i;o++)for(let c=-1;c<a+1;c++){const l=o%2*r/2,h=n.createLinearGradient(0,o*s,0,o*s+s),u=40+e.next()*12;h.addColorStop(0,`hsl(${12+e.next()*8},62%,${u+10}%)`),h.addColorStop(1,`hsl(12,62%,${u-12}%)`),n.fillStyle=h,n.beginPath(),n.ellipse(c*r+l+r/2,o*s+s/2,r/2-1,s/2+2,0,0,Math.PI*2),n.fill()}en(n,t,e,.12)},Xg=(n,t,e)=>{n.fillStyle="#3c3a38",n.fillRect(0,0,t,t);for(let i=0;i<90;i++){const s=e.next()*t,a=e.next()*t,r=14+e.next()*14;n.fillStyle=`hsl(30,6%,${30+e.next()*22}%)`,n.beginPath(),n.ellipse(s,a,r/2,r/2.6,e.next()*3,0,Math.PI*2),n.fill()}en(n,t,e,.15)},jg=(n,t,e)=>{n.fillStyle="#4a3a2e",n.fillRect(0,0,t,t);for(let i=0;i<70;i++){const s=e.next()*t,a=e.next()*t,r=6+e.next()*30;n.fillStyle=`hsl(${22+e.next()*14},${18+e.next()*14}%,${20+e.next()*20}%)`,n.beginPath(),n.ellipse(s,a,r,r*.6,e.next()*3,0,Math.PI*2),n.fill()}en(n,t,e,.2)},Yg=(n,t,e)=>{n.fillStyle="#26222a",n.fillRect(0,0,t,t);for(let i=0;i<50;i++){const s=e.next()*t,a=e.next()*t,r=10+e.next()*40;n.fillStyle=`hsl(260,8%,${10+e.next()*14}%)`,n.beginPath(),n.moveTo(s,a),n.lineTo(s+r,a+r*.3),n.lineTo(s+r*.4,a+r*.8),n.fill()}en(n,t,e,.2)},qg=(n,t,e)=>{const i=n.createLinearGradient(0,0,t,t);i.addColorStop(0,"#bfefff"),i.addColorStop(1,"#6ac3e8"),n.fillStyle=i,n.fillRect(0,0,t,t),n.strokeStyle="rgba(255,255,255,0.7)";for(let s=0;s<14;s++)n.beginPath(),n.moveTo(e.next()*t,e.next()*t),n.lineTo(e.next()*t,e.next()*t),n.stroke()},$g=(n,t,e)=>{n.fillStyle="#d9cdb8",n.fillRect(0,0,t,t);for(let i=0;i<t;i+=32)n.fillStyle="rgba(120,80,50,0.10)",n.fillRect(i,0,12,t);n.fillStyle="rgba(130,70,40,0.16)";for(let i=16;i<t;i+=48)for(let s=22;s<t;s+=32)n.beginPath(),n.moveTo(s,i-8),n.lineTo(s+6,i),n.lineTo(s,i+8),n.lineTo(s-6,i),n.fill();n.fillStyle="rgba(90,50,30,0.35)",n.fillRect(0,t*.82,t,t*.18),n.fillStyle="rgba(255,230,180,0.3)",n.fillRect(0,t*.82,t,3),en(n,t,e,.06)},Kg={brick:Fg,plaster:Bg,stone:zg,concrete:Hg,wood:Gg,metal:Vg,tile:Wg,asphalt:Xg,rock:jg,bedrock:Yg,ice:qg,wallpaper:$g},dc=new Map;function Dn(n,t=256,e=4){const i=n+t;let s=dc.get(i);return s||(s=new uh(Og(t,Kg[n],n.length*97+7)),s.wrapS=s.wrapT=pn,s.colorSpace=ii,s.anisotropy=e,s.generateMipmaps=!0,s.minFilter=dn,dc.set(i,s)),s}function Fn(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new uh(i);return s.colorSpace=ii,s.anisotropy=4,s}const Ma=[[0,0],[1,0],[1,1],[0,1],[.5,0],[1,.5],[.5,1],[0,.5]],fc=[[],[0,4,7],[4,1,5],[0,1,5,7],[5,2,6],[0,4,5,2,6,7],[4,1,2,6],[0,1,2,6,7],[7,6,3],[0,4,6,3],[4,1,5,6,3,7],[0,1,5,6,3],[7,5,2,3],[0,4,5,2,3],[4,1,2,3,7],[0,1,2,3]],Ar={[ot.Rock]:{tex:"rock",scale:.25,rough:.95,metal:0},[ot.Bedrock]:{tex:"bedrock",scale:.25,rough:.9,metal:0},[ot.Brick]:{tex:"brick",scale:.4,rough:.85,metal:0},[ot.Plaster]:{tex:"plaster",scale:.18,rough:.9,metal:0},[ot.Stone]:{tex:"stone",scale:.3,rough:.85,metal:0},[ot.Concrete]:{tex:"concrete",scale:.35,rough:.9,metal:0},[ot.Wood]:{tex:"wood",scale:.5,rough:.8,metal:0},[ot.Metal]:{tex:"metal",scale:.4,rough:.5,metal:.6},[ot.Tile]:{tex:"tile",scale:.5,rough:.7,metal:0},[ot.Asphalt]:{tex:"asphalt",scale:.4,rough:.9,metal:0},[ot.Stair]:{tex:"wood",scale:.5,rough:.8,metal:0},[ot.Ice]:{tex:"ice",scale:.3,rough:.15,metal:.1}};class pc{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}push(t,e,i,s,a,r,o,c,l,h,u){this.pos.push(t,e,i),this.nor.push(s,a,r),this.uv.push(o,c),this.col.push(l,h,u)}geometry(){if(!this.pos.length)return null;const t=new Ve;return t.setAttribute("position",new he(this.pos,3)),t.setAttribute("normal",new he(this.nor,3)),t.setAttribute("uv",new he(this.uv,2)),t.setAttribute("color",new he(this.col,3)),t.computeBoundingSphere(),t}}class Jg{constructor(t,e){this.terrain=t,this.group=new ve,this.chunkMeshes=[],this.materials=[];const i=e>=2?512:256;for(let a=1;a<Dg;a++){const r=Ar[a];if(!r)continue;const o=Dn(r.tex,i);this.materials[a]=new _e({map:o,vertexColors:!0,roughness:r.rough,metalness:r.metal,bumpMap:e>=2?o:null,bumpScale:1.6})}const s=Dn("wallpaper",i);this.bgMaterial=new _e({map:s,vertexColors:!0,roughness:.95,emissiveMap:s,emissive:new Et(.42,.26,.13)});for(let a=0;a<t.chunksX*t.chunksY;a++)t.dirty.add(a)}update(t=12){let e=0;for(const i of this.terrain.dirty)if(this.build(i),this.terrain.dirty.delete(i),t>=0&&++e>=t)break}build(t){const e=this.terrain,i=this.chunkMeshes[t];if(i)for(const b of i)this.group.remove(b),b.geometry.dispose();const s=t%e.chunksX,a=Math.floor(t/e.chunksX),r=[],o=new pc,c=On/2,l=-On/2,h=s*Ni-(s===0?1:0),u=(s+1)*Ni,d=a*Ni-(a===0?1:0),f=(a+1)*Ni,v=[[0,0],[1,0],[1,1],[0,1]],p=[],m=[];for(let b=d;b<f;b++)for(let y=h;y<u;y++){let A=0;const R=[0,0,0,0];for(let C=0;C<4;C++){const I=e.getCell(y+v[C][0],b+v[C][1]);R[C]=I,I&&(A|=1<<C)}if(A){const C=[3,2,0,1];let I=0;for(;!R[C[I]];)I++;const k=C[I],V=R[k],H=y+v[k][0],U=b+v[k][1],O=e.inside(H,U)?e.tint[e.idx(H,U)]:0,D=Ns[O]||Ns[0],Q=Ar[V]||Ar[ot.Rock],Z=r[V]||(r[V]=new pc),pt=fc[A];p.length=0,m.length=0;for(const Y of pt)p.push((y+.5+Ma[Y][0])*j),m.push((b+.5+Ma[Y][1])*j);const Mt=Q.scale,ne=.92+((y*73856093^b*19349663)&7)/70;for(let Y=1;Y<pt.length-1;Y++)for(const nt of[0,Y,Y+1])Z.push(p[nt],m[nt],c,0,0,1,p[nt]*Mt,m[nt]*Mt,D[0]*ne,D[1]*ne,D[2]*ne);for(let Y=0;Y<pt.length;Y++){const nt=pt[Y],At=pt[(Y+1)%pt.length];if(nt<4||At<4)continue;const ct=p[Y],Ft=m[Y],Gt=p[(Y+1)%pt.length],qt=m[(Y+1)%pt.length];let pe=qt-Ft,jt=-(Gt-ct);const Le=Math.hypot(pe,jt);pe/=Le,jt/=Le;const F=(ct+Ft)*Mt,Xe=(Gt+qt)*Mt,se=jt>.5?1.05:jt<-.5?.7:.88,Kt=D[0]*se,It=D[1]*se,me=D[2]*se;Z.push(ct,Ft,c,pe,jt,0,F,c*Mt,Kt,It,me),Z.push(Gt,qt,c,pe,jt,0,Xe,c*Mt,Kt,It,me),Z.push(Gt,qt,l,pe,jt,0,Xe,l*Mt,Kt,It,me),Z.push(ct,Ft,c,pe,jt,0,F,c*Mt,Kt,It,me),Z.push(Gt,qt,l,pe,jt,0,Xe,l*Mt,Kt,It,me),Z.push(ct,Ft,l,pe,jt,0,F,l*Mt,Kt,It,me)}}if(A===15)continue;let S=0,T=0;for(let C=0;C<4;C++){const I=y+v[C][0],k=b+v[C][1],V=e.inside(I,k)?e.bg[e.idx(I,k)]:0;V&&(S|=1<<C,T=V-1)}if(!S)continue;const x=fc[S],M=Ns[T]||Ns[0];for(let C=1;C<x.length-1;C++)for(const I of[0,C,C+1]){const k=(y+.5+Ma[x[I]][0])*j,V=(b+.5+Ma[x[I]][1])*j,U=.9*this.ao(k,V);o.push(k,V,l+.04,0,0,1,k*.33,V*.33,(M[0]*.7+.3)*U,(M[1]*.7+.3)*U,(M[2]*.7+.3)*U)}}const g=[];for(let b=1;b<r.length;b++){const y=r[b];if(!y)continue;const A=y.geometry();if(!A)continue;const R=new dt(A,this.materials[b]);R.castShadow=!0,R.receiveShadow=!0,R.matrixAutoUpdate=!1,this.group.add(R),g.push(R)}const _=o.geometry();if(_){const b=new dt(_,this.bgMaterial);b.receiveShadow=!0,b.matrixAutoUpdate=!1,this.group.add(b),g.push(b)}this.chunkMeshes[t]=g}ao(t,e){const i=this.terrain,s=Math.floor(t/j),a=Math.floor(e/j);let r=0,o=0;for(let c=-3;c<=3;c++)for(let l=-3;l<=3;l++){const h=1/(1+l*l+c*c);i.solidCell(s+l,a+c)&&(r+=h),o+=h}return 1-Math.min(.75,r/o*1.1)}dispose(){for(const t of this.chunkMeshes)if(t)for(const e of t)e.geometry.dispose();for(const t of this.materials)t?.dispose();this.bgMaterial.dispose()}}function Zg(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),a={},r={},o=n[0].morphTargetsRelative,c=new Ve;let l=0;for(let h=0;h<n.length;++h){const u=n[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const u=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let v=0;v<f.count;++v)u.push(f.getX(v)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(const h in a){const u=mc(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let p=0;p<r[h].length;++p)f.push(r[h][p][d]);const v=mc(f);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(v)}}return c}function mc(n){let t,e,i,s=-1,a=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new hi(r,e,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let v=0;v<e;v++){const p=h.getComponent(d,v);o.setComponent(d+u,v,p)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function Bt(n){const t=[],e=new Et;for(const[i,s,a,r]of n){let o=i.index?i.toNonIndexed():i.clone();r&&o.rotateX(r[0]).rotateY(r[1]).rotateZ(r[2]),a&&o.translate(a[0],a[1],a[2]),e.set(s);const c=o.attributes.position.count,l=new Float32Array(c*3);for(let h=0;h<c;h++)l[h*3]=e.r,l[h*3+1]=e.g,l[h*3+2]=e.b;o.setAttribute("color",new hi(l,3));for(const h of Object.keys(o.attributes))["position","normal","color","uv"].includes(h)||o.deleteAttribute(h);o.attributes.uv||o.setAttribute("uv",new hi(new Float32Array(c*2),2)),t.push(o)}return Zg(t)}const K=(n,t,e)=>new Je(n,t,e),kt=(n,t,e,i=10)=>new Si(n,t,e,i),Ee=(n,t=10)=>new si(n,t,Math.max(6,t-2));class Qg{constructor(t){this.terrain=t,this.group=new ve,this.protos=new Map,this.byAnchor=new Map,this.lights=[],this.tmp=new fe,this.zero=new fe().makeScale(0,0,0),t.onChange((e,i,s,a)=>this.check(e-1,i-1,s+1,a+1))}define(t,e,i,s=!0){this.protos.set(t,{geo:e,mat:i,shadow:s,items:[]})}has(t){return this.protos.has(t)}add(t,e,i,s,a={}){const r=this.protos.get(t);if(!r)throw new Error("prop "+t);const o=a.s??1,c=typeof o=="number"?new L(o,o,o):new L(...o),l=new vn().setFromEuler(new vi(0,a.ry??0,a.rz??0)),h=new fe().compose(new L(e,i,s),l,c);let u=-1;const d=a.anchor===void 0?[e,i-.2]:a.anchor;if(d){u=this.terrain.idx(Math.floor(d[0]/j),Math.floor(d[1]/j));const f=this.byAnchor.get(u)||[];f.push({p:r,i:r.items.length}),this.byAnchor.set(u,f)}r.items.push({m:h,a:u})}light(t,e,i,s,a,r,o){const c=this.terrain.idx(Math.floor(o[0]/j),Math.floor(o[1]/j));this.lights.push({x:t,y:e,z:i,color:s,intensity:a,dist:r,a:c,alive:!0})}finalize(){for(const t of this.protos.values()){if(!t.items.length)continue;const e=new Ws(t.geo,t.mat,t.items.length);t.items.forEach((i,s)=>e.setMatrixAt(s,i.m)),e.castShadow=t.shadow,e.receiveShadow=!0,e.instanceMatrix.needsUpdate=!0,e.computeBoundingSphere(),e.frustumCulled=!1,t.mesh=e,this.group.add(e)}}check(t,e,i,s){const a=this.terrain;for(let r=Math.max(0,e);r<=Math.min(a.h-1,s);r++)for(let o=Math.max(0,t);o<=Math.min(a.w-1,i);o++){const c=a.idx(o,r);if(a.mat[c]!==0)continue;const l=this.byAnchor.get(c);if(l){for(const{p:h,i:u}of l){if(!h.mesh)continue;h.mesh.getMatrixAt(u,this.tmp);const d=this.tmp.elements;this.onBreak&&(d[0]!==0||d[5]!==0)&&this.onBreak(d[12],d[13]),h.mesh.setMatrixAt(u,this.zero),h.mesh.instanceMatrix.needsUpdate=!0}this.byAnchor.delete(c)}}for(const r of this.lights)if(r.alive&&a.mat[r.a]===0){const o=r.a%a.w,c=Math.floor(r.a/a.w);o>=t&&o<=i&&c>=e&&c<=s&&(r.alive=!1)}}dispose(){for(const t of this.protos.values())t.geo.dispose(),t.mesh?.dispose()}}class tv{constructor(t,e,i){this.props=e,this.pool=[],this.timer=0;for(let s=0;s<i;s++){const a=new _h(16760944,0,8,1.6);a.castShadow=!1,t.add(a),this.pool.push(a)}}update(t,e,i){if(this.timer-=t,this.timer>0)return;this.timer=.3;const s=this.props.lights.filter(a=>a.alive).map(a=>({l:a,d:(a.x-e)**2+(a.y-i)**2})).sort((a,r)=>a.d-r.d);this.pool.forEach((a,r)=>{const o=s[r];if(!o||o.d>2500){a.intensity=0;return}a.position.set(o.l.x,o.l.y,o.l.z),a.color.setHex(o.l.color),a.intensity=o.l.intensity,a.distance=o.l.dist})}}const ie=(n={})=>new _e({vertexColors:!0,roughness:.75,...n}),Rr=(n,t=3)=>new Se({color:new Et(n).multiplyScalar(t),toneMapped:!1});function ba(n,t,e,i=512,s=128){return Fn(i,s,a=>{const r=a.createLinearGradient(0,0,0,s);r.addColorStop(0,t),r.addColorStop(1,"#000"),a.fillStyle=r,a.fillRect(0,0,i,s),a.strokeStyle="#d9a640",a.lineWidth=8,a.strokeRect(6,6,i-12,s-12),a.fillStyle=e,a.font=`900 ${s*.5}px Georgia, serif`,a.textAlign="center",a.textBaseline="middle",a.shadowColor=e,a.shadowBlur=12,a.fillText(n,i/2,s/2+4)})}function ev(n){n.define("windowFrame",Bt([[K(1.3,1.9,.12),"#f1e6d0"],[K(.08,1.7,.16),"#7a5a3a",[0,0,.04]],[K(1.15,.08,.16),"#7a5a3a",[0,.1,.04]],[K(.45,1.8,.08),"#3d6b4a",[-.9,0,.02]],[K(.45,1.8,.08),"#3d6b4a",[.9,0,.02]],[K(1.5,.14,.3),"#e8dcc6",[0,-1,.1]]]),ie()),n.define("windowGlass",new ke(1.1,1.65),new Se({map:Fn(64,128,t=>{const e=t.createLinearGradient(0,0,0,128);e.addColorStop(0,"#5a3d8a"),e.addColorStop(.55,"#e0708a"),e.addColorStop(1,"#ffb070"),t.fillStyle=e,t.fillRect(0,0,64,128)}),toneMapped:!1}),!1),n.define("lampCord",kt(.02,.02,.8,4),ie({color:2236962})),n.define("lampShade",Bt([[kt(.12,.35,.3,12),"#c9822e"]]),ie({metalness:.5,roughness:.4})),n.define("bulb",Ee(.13,8),Rr(16760944,4),!1),n.define("streetLamp",Bt([[kt(.07,.11,4,8),"#1f2d26",[0,2,0]],[kt(.18,.22,.25,8),"#1f2d26",[0,.12,0]],[K(.9,.06,.06),"#1f2d26",[.35,3.9,0]],[kt(.14,.24,.35,6),"#1f2d26",[.75,3.75,0]]]),ie({metalness:.6,roughness:.4})),n.define("table",Bt([[K(1.4,.08,.8),"#7a4a2a",[0,.78,0]],[kt(.05,.05,.78,6),"#4a2c18",[0,.39,0]],[kt(.3,.3,.04,10),"#4a2c18",[0,.02,0]],[kt(.05,.04,.12,8),"#c0392b",[-.3,.88,.1]],[kt(.05,.04,.12,8),"#c0392b",[.35,.88,-.1]]]),ie()),n.define("chair",Bt([[K(.45,.06,.45),"#5a3418",[0,.45,0]],[K(.45,.6,.06),"#5a3418",[0,.75,-.2]],[K(.05,.45,.05),"#3a2010",[-.18,.22,.18]],[K(.05,.45,.05),"#3a2010",[.18,.22,.18]],[K(.05,.45,.05),"#3a2010",[-.18,.22,-.18]],[K(.05,.45,.05),"#3a2010",[.18,.22,-.18]]]),ie()),n.define("shelf",Bt([[K(1.6,2.2,.4),"#5a3820",[0,1.1,0]],[K(1.45,.05,.42),"#3a2410",[0,.6,.02]],[K(1.45,.05,.42),"#3a2410",[0,1.2,.02]],[K(1.45,.05,.42),"#3a2410",[0,1.8,.02]],[K(.2,.4,.3),"#8e2a2a",[-.5,.85,.05]],[K(.18,.35,.3),"#2a5a8e",[-.25,.83,.05]],[K(.3,.3,.3),"#d4a24a",[.3,1.4,.05]],[K(.22,.42,.3),"#2e7a3a",[.5,2,.05]]]),ie()),n.define("sofa",Bt([[K(2,.45,.8),"#7a1f2b",[0,.35,0]],[K(2,.6,.2),"#6a1a24",[0,.8,-.32]],[K(.2,.45,.8),"#6a1a24",[-1,.6,0]],[K(.2,.45,.8),"#6a1a24",[1,.6,0]]]),ie()),n.define("frame",Bt([[K(.9,.7,.06),"#c9a040"],[K(.75,.55,.07),"#4a6a8a",[0,0,.01]]]),ie({metalness:.3})),n.define("carpet",Bt([[K(2.2,1.5,.05),"#9a2030"],[K(1.9,1.2,.06),"#c8a050",[0,0,.005]],[K(1.6,.9,.07),"#7a1828",[0,0,.01]]]),ie()),n.define("plant",Bt([[kt(.25,.18,.4,8),"#a0522d",[0,.2,0]],[Ee(.38,7),"#3d8a3a",[0,.7,0]],[Ee(.25,6),"#4fa04a",[.2,.9,.05]]]),ie()),n.define("flowerBox",Bt([[K(1.2,.25,.3),"#8a4a2a",[0,.12,0]],[Ee(.16,6),"#e0303a",[-.35,.35,0]],[Ee(.16,6),"#ff5060",[0,.38,.05]],[Ee(.16,6),"#e0303a",[.35,.35,0]],[Ee(.13,5),"#3a8a3a",[-.18,.3,.08]],[Ee(.13,5),"#3a8a3a",[.18,.3,.08]]]),ie()),n.define("railing",Bt([[K(2.2,.06,.06),"#1d1d22",[0,.95,0]],...[-1,-.6,-.2,.2,.6,1].map(t=>[K(.04,.95,.04),"#1d1d22",[t,.47,0]])]),ie({metalness:.6,roughness:.4})),n.define("awning",Bt([...[0,1,2,3,4,5,6,7].map(t=>[K(.5,.06,1.6),t%2?"#f4efe6":"#c0222e",[-1.75+t*.5,0,0],[.35,0,0]])]),ie({side:ni})),n.define("chimney",Bt([[K(.7,1.4,.7),"#8a4a3a",[0,.7,0]],[K(.85,.15,.85),"#5a3a30",[0,1.45,0]]]),ie()),n.define("tankDecor",Bt([[kt(1.3,1.3,2.2,14),"#7a8590",[0,2.6,0]],[kt(1.35,1.35,.12,14),"#4a5058",[0,3.7,0]],[kt(.1,.1,1.5,5),"#3a3f45",[-.9,.75,.6]],[kt(.1,.1,1.5,5),"#3a3f45",[.9,.75,.6]],[kt(.1,.1,1.5,5),"#3a3f45",[-.9,.75,-.6]],[kt(.1,.1,1.5,5),"#3a3f45",[.9,.75,-.6]]]),ie({metalness:.5,roughness:.5})),n.define("antenna",Bt([[kt(.03,.03,2,4),"#555",[0,1,0]],[K(1.2,.03,.03),"#555",[0,1.7,0]],[K(.8,.03,.03),"#555",[0,1.4,0]],[Ee(.4,10),"#ddd",[.6,.8,.2]]]),ie({metalness:.5})),n.define("dish",Bt([[kt(.5,.1,.18,14),"#e6e6e6",[0,0,0],[Math.PI/2,0,0]],[kt(.03,.03,.6,4),"#888",[0,-.4,0]]]),ie({metalness:.3})),n.define("crate",Bt([[K(1,1,1),"#9a6a3a",[0,.5,0]],[K(1.02,.1,1.02),"#6a4424",[0,.95,0]],[K(1.02,.1,1.02),"#6a4424",[0,.05,0]]]),ie()),n.define("barrel",Bt([[kt(.4,.4,1,10),"#6a3a1a",[0,.5,0]],[kt(.42,.42,.06,10),"#333",[0,.2,0]],[kt(.42,.42,.06,10),"#333",[0,.8,0]]]),ie()),n.define("bench",Bt([[K(2,.08,.5),"#6a4020",[0,.5,0]],[K(2,.4,.06),"#6a4020",[0,.8,-.22]],[K(.08,.5,.45),"#222",[-.85,.25,0]],[K(.08,.5,.45),"#222",[.85,.25,0]]]),ie()),n.define("rail",Bt([[K(1,.12,.12),"#777",[0,.06,.4]],[K(1,.12,.12),"#777",[0,.06,-.4]],[K(.25,.08,1.2),"#4a3424",[0,.02,0]]]),ie({metalness:.7,roughness:.3})),n.define("clock",Bt([[kt(.5,.5,.1,18),"#2a2a2a",[0,0,0],[Math.PI/2,0,0]],[kt(.42,.42,.12,18),"#f4f0e0",[0,0,.01],[Math.PI/2,0,0]],[K(.04,.3,.02),"#111",[0,.12,.08]],[K(.22,.04,.02),"#111",[.1,0,.08]]]),ie()),n.define("grate",Bt([...[-.9,-.6,-.3,0,.3,.6,.9].map(t=>[K(.06,3,.06),"#2a2a2a",[t,0,0]])]),ie({metalness:.7})),n.define("pillarCap",Bt([[K(2.4,.3,1.2),"#c8b898"],[K(2,.2,1),"#b8a888",[0,-.25,0]]]),ie()),n.define("scaffold",Bt([[kt(.06,.06,3.6,5),"#c0c4c8",[-1.4,1.8,.8]],[kt(.06,.06,3.6,5),"#c0c4c8",[1.4,1.8,.8]],[kt(.06,.06,3.6,5),"#c0c4c8",[-1.4,1.8,-.8]],[kt(.06,.06,3.6,5),"#c0c4c8",[1.4,1.8,-.8]],[kt(.04,.04,4,4),"#a0a4a8",[0,1.8,-.8],[0,0,.9]],[kt(.04,.04,4,4),"#a0a4a8",[0,1.8,.8],[0,0,-.9]]]),ie({metalness:.7,roughness:.4})),n.define("ladder",Bt([[K(.07,1,.07),"#8a6a40",[-.4,.5,0]],[K(.07,1,.07),"#8a6a40",[.4,.5,0]],[K(.8,.06,.06),"#8a6a40",[0,.25,0]],[K(.8,.06,.06),"#8a6a40",[0,.75,0]]]),ie()),n.define("ropePost",Bt([[kt(.08,.1,1.4,6),"#5a3a20",[0,.7,0]]]),ie()),n.define("rope",kt(.035,.035,1,4),ie({color:13150328})),n.define("stringBulb",Ee(.09,6),Rr(16765056,5),!1),n.define("flag",Bt([[K(2.2,3.2,.04),"#e30a17"]]),ie({side:ni,roughness:.9})),n.define("flagMark",new ke(2,3),new _e({transparent:!0,roughness:.9,map:Fn(128,192,t=>{t.fillStyle="#fff",t.beginPath(),t.arc(64,82,34,0,7),t.fill(),t.fillStyle="#e30a17",t.beginPath(),t.arc(73,82,27,0,7),t.fill(),t.fillStyle="#fff",t.save(),t.translate(98,82),t.beginPath();for(let e=0;e<10;e++){const i=-Math.PI/2+e*Math.PI/5,s=e%2?6:15;t.lineTo(Math.cos(i)*s,Math.sin(i)*s)}t.fill(),t.restore()})}),!1),n.define("signKahve",new ke(4,1),new Se({map:ba("KAHVEHANE","#3a1410","#ffcf6a"),toneMapped:!1}),!1),n.define("signLokanta",new ke(4,1),new Se({map:ba("LOKANTA","#102a2a","#7ff5e8"),toneMapped:!1}),!1),n.define("signMetro",new ke(5,1),new Se({map:ba("M  KARAKÖY","#0a2a5a","#ffffff"),toneMapped:!1}),!1),n.define("signInsaat",new ke(4,1),new Se({map:ba("İNŞAAT ALANI","#5a4a0a","#ffe060"),toneMapped:!1}),!1),n.define("teaGlass",Bt([[kt(.06,.045,.14,8),"#c0392b",[0,.07,0]],[kt(.08,.08,.015,8),"#ddd",[0,0,0]]]),ie({roughness:.2})),n.define("laundry",Bt([[K(.6,.8,.02),"#e8e8f0",[-.8,-.4,0]],[K(.5,.6,.02),"#d04050",[0,-.3,0]],[K(.55,.9,.02),"#4060c0",[.8,-.45,0]]]),ie({side:ni})),n.define("vine",Bt([[Ee(.35,5),"#2f6e2a",[0,0,0]],[Ee(.3,5),"#3d8a35",[.25,-.4,.05]],[Ee(.28,5),"#2a6025",[-.15,-.8,0]],[Ee(.25,5),"#3d8a35",[.1,-1.2,.05]],[Ee(.08,4),"#e04060",[.2,-.2,.3]]]),ie()),n.define("train",Bt([[K(10,3,2.2),"#d8dde4",[0,1.9,0]],[K(10,.6,2.25),"#2a4a8a",[0,1,0]],[K(10.05,.25,2.25),"#c0392b",[0,2.2,0]],[K(9.6,.9,2.3),"#1a2230",[0,2.65,0]],[K(10,.3,2),"#333",[0,.35,0]],[kt(.35,.35,.3,10),"#222",[-3.5,.35,.9],[Math.PI/2,0,0]],[kt(.35,.35,.3,10),"#222",[3.5,.35,.9],[Math.PI/2,0,0]]]),ie({metalness:.4,roughness:.45})),n.define("trainWin",new ke(9.4,.8),Rr(16769184,1.6),!1),n.define("craneSeg",Bt([[K(.12,2,.12),"#e8b020",[-.6,0,-.6]],[K(.12,2,.12),"#e8b020",[.6,0,-.6]],[K(.12,2,.12),"#e8b020",[-.6,0,.6]],[K(.12,2,.12),"#e8b020",[.6,0,.6]],[K(.08,1.75,.08),"#d8a018",[0,0,-.6],[0,0,.6]],[K(.08,1.75,.08),"#d8a018",[0,0,.6],[0,0,-.6]],[K(1.3,.08,.08),"#d8a018",[0,.95,-.6]],[K(1.3,.08,.08),"#d8a018",[0,.95,.6]]]),ie({metalness:.5,roughness:.5})),n.define("cable",kt(.03,.03,1,4),ie({color:2236962})),n.define("lantern",Bt([[K(.3,.45,.3),"#2a2a2a",[0,0,0]]]),ie()),n.define("cone",Bt([[kt(.04,.25,.6,8),"#ff6a10",[0,.3,0]],[kt(.2,.2,.08,8),"#eee",[0,.32,0]],[K(.55,.05,.55),"#222",[0,.025,0]]]),ie()),n.define("pipe",Bt([[kt(.5,.5,2.5,12),"#5a5a5a",[0,0,0],[0,0,Math.PI/2]]]),ie({metalness:.4})),n.define("waterfall",new ke(2.2,6),new Se({color:9431280,transparent:!0,opacity:.55,toneMapped:!1}),!1)}const Nt=16,xt=3.6,ri=.5,Oe=.75,Fe=-On/2,iv=On/2;function nv(n,t){const e=new yn(1453),i={name:"Galata Çatıları",ladders:[],pads:[],platforms:[],crates:[],spawns:[],waterKeys:[[0,Xs],[60,17.5],[120,24.5],[180,36],[240,52],[300,yo]]},s=[],a=(S,T,x,M,C=!0)=>{if(i.ladders.push({x0:S,x1:T,y0:x,y1:M}),s.push([S,T,x,M]),C)for(let I=x;I<M-.2;I+=1)t.add("ladder",(S+T)/2,I,Fe+.35,{anchor:null})},r=(S,T)=>{t.add("lampCord",S,T-.4,-.6,{anchor:[S,T+.1]}),t.add("lampShade",S,T-.9,-.6,{anchor:[S,T+.1]}),t.add("bulb",S,T-1.05,-.6,{anchor:[S,T+.1]}),t.light(S,T-1.2,.2,16758880,5,9,[S,T+.1])},o=(S,T)=>{t.add("streetLamp",S,T,-.9,{anchor:[S,T-.2]}),t.add("bulb",S+.75,T+3.55,-.9,{anchor:[S,T-.2],s:1.3}),t.light(S+.75,T+3.3,.3,16760944,7,12,[S,T-.2])};n.fillRect(0,0,$t,2.5,ot.Bedrock),n.fillRect(6,2.5,$t-6,Nt-.5,ot.Rock),n.fillRect(6,Nt-.5,$t-6,Nt,ot.Asphalt),n.fillRect(4,2.5,9,Nt,ot.Stone),n.fillRect($t-9,2.5,$t-4,Nt,ot.Stone);const c=(S,T,x,M,C=8)=>{const I=T-S;n.clearRect(S,x,T,x+M-I/2),n.fillCircle((S+T)/2,x+M-I/2,I/2,ot.Empty),n.bgRect(S,x,T,x+M,C)};for(let S=11;S<104;S+=12)c(S,S+10,6,7.5,8),n.clearRect(S+9.5,6,S+12.5,8.6),t.add("pillarCap",S+11,6+7.5-4.6,Fe+.8,{anchor:[S+11,11]}),e.chance(.5)?t.add("bench",S+5,6,-1,{anchor:[S+5,5.8]}):t.add("barrel",S+3,6,-.8,{anchor:[S+3,5.8]}),r(S+5,6+7.5-.1);t.add("clock",41,10.5,Fe+.12,{anchor:[41,14]}),n.clearRect(4,6,12,9.5),n.bgRect(4,6,12,9.5,8),t.add("grate",6.2,7.8,.6,{anchor:[6.2,10]}),t.add("waterfall",4.6,4.5,1.2,{anchor:[5,10]}),c(108,204,6,8.5,6);for(const S of[130,156,182])n.fillRect(S-1,6,S+1,14.5,ot.Stone),t.add("pillarCap",S,10.8,Fe+.8,{anchor:[S,12]});n.fillRect(108,6,204,6.5,ot.Concrete);for(let S=109;S<204;S+=1)t.add("rail",S,6.5,-.2,{anchor:[S,6.3]});t.add("train",143,6.5,-.1,{anchor:[143,6.3]}),t.add("trainWin",143,9.1,1.06,{anchor:[143,6.3]}),t.add("train",168.6,6.5,-.1,{anchor:[168.6,6.3]}),t.add("trainWin",168.6,9.1,1.06,{anchor:[168.6,6.3]}),t.add("signMetro",118,12,Fe+.1,{anchor:[118,15]}),t.add("signMetro",194,12,Fe+.1,{anchor:[194,15]});for(const S of[116,122,190,198])t.add("bench",S,6.5,-1,{anchor:[S,6.3]});for(const S of[118,143,169,194])r(S,14.4);c(206,$t-4,6,4.5,8),n.clearRect($t-9,6,$t-4,9.5),t.add("grate",$t-6.2,7.8,.6,{anchor:[$t-6.2,10]}),t.add("waterfall",$t-4.6,4.5,1.2,{anchor:[$t-5,10]});for(let S=214;S<$t-12;S+=14)t.add("pipe",S,9.5,Fe+.6,{anchor:[S,10.7]}),r(S+7,10.4);n.clearRect(206,11.5,214,14.5),n.bgRect(206,11.5,214,14.5,3),i.crates.push({x:210,y:11.6});const l=(S,T,x)=>{n.clearRect(S,x,T,Nt),n.bgRect(S,x,T,Nt,8),a(S+.3,T-.3,x,Nt+1.2)};l(62,65,9),n.fillRect(62,8.5,65,9,ot.Stone),l(105,108,6),l(204,207,6),n.clearRect(103,6,109,8.6);const h=(S,T,x,M,C)=>{const I=T-S,k=Math.max(1,Math.floor(I/5));for(let U=0;U<k;U++){const O=S+I/k*(U+.5);t.add("windowFrame",O,x+1.75,Fe+.1,{anchor:[O,x+1.75]}),t.add("windowGlass",O,x+1.85,Fe+.11,{anchor:[O,x+1.75]})}r(S+I*(.3+e.next()*.4),x+xt-ri);const V=-1.05,H=e.next();H<.25?(t.add("sofa",S+I*.3,x,V,{anchor:[S+I*.3,x-.2]}),t.add("frame",S+I*.3,x+2,Fe+.1,{anchor:[S+I*.3,x+2]})):H<.5?(t.add("shelf",S+I*.75,x,Fe+.35,{anchor:[S+I*.75,x-.2]}),t.add("table",S+I*.35,x,V,{anchor:[S+I*.35,x-.2]})):H<.75?(t.add("carpet",S+I*.5,x+1.9,Fe+.08,{anchor:[S+I*.5,x+2]}),t.add("plant",S+I*.2,x,V,{anchor:[S+I*.2,x-.2]})):(t.add("crate",S+I*.7,x,V,{anchor:[S+I*.7,x-.2]}),t.add("barrel",S+I*.6,x,V,{anchor:[S+I*.6,x-.2]}))},u=S=>{const T=S.gy??Nt,{x0:x,x1:M,floors:C,tint:I}=S,k=T+C*xt,V=[7,1,2,6,7,5,4,7];for(let H=0;H<C;H++){const U=T+H*xt;if(n.bgRect(x+Oe,U,M-Oe,U+xt,V[(H+I)%V.length]),n.fillRect(x,U,x+Oe,U+xt,ot.Plaster,I),n.fillRect(M-Oe,U,M,U+xt,ot.Plaster,I),n.fillRect(x,U+xt-ri,M,U+xt,ot.Plaster,I),n.fillRect(x-.25,U+xt-ri,x,U+xt,ot.Brick),n.fillRect(M,U+xt-ri,M+.25,U+xt,ot.Brick),H<C-1){const O=H%2===0;if(S.stairs&&M-x>17){const D=O?1:-1,Q=O?x+Oe+.9:M-Oe-.9,Z=Q+D*.8,pt=Q+D*6.05;n.clearRect(Math.min(Z,pt),U+xt-ri,Math.max(Z,pt),U+xt);for(let Mt=0;Mt<12;Mt++){const ne=Q+D*Mt*.55,Y=ne+D*.55,nt=U+(Mt+1)*.3;n.fillRect(Math.min(ne,Y),Math.max(U,nt-.6),Math.max(ne,Y),nt,Mt===11?ot.Plaster:ot.Stair,Mt===11?I:0)}}else{const D=O?x+Oe+.6:M-Oe-2.6;n.clearRect(D,U+xt-ri,D+2,U+xt),a(D+.2,D+1.8,U,U+xt+1.1)}}h(x+Oe,M-Oe,U);for(const O of[-1,1]){const D=O<0?S.balconyL:S.balconyR;if(!D||!D.includes(H))continue;const Q=O<0?x:M-Oe;n.clearRect(Q,U,Q+Oe,U+2.5);const Z=O<0?x-2.4:M,pt=O<0?x:M+2.4;n.fillRect(Z,U-.4,pt,U,ot.Concrete);const Mt=(Z+pt)/2;t.add("railing",Mt,U,-1.2,{anchor:[Mt,U-.2]}),t.add("flowerBox",Mt,U+.95,-1.2,{anchor:[Mt,U-.2]})}}if(S.doorL!==!1&&n.clearRect(x,T,x+Oe,T+2.6),S.doorR!==!1&&n.clearRect(M-Oe,T,M,T+2.6),S.roof==="flat")n.fillRect(x,k,x+.5,k+1,ot.Concrete),n.fillRect(M-.5,k,M,k+1,ot.Concrete);else{const U=Math.min(3,(M-x)*.14);n.fillPoly([[x-.9,k],[M+.9,k],[M+.9,k+.5],[(x+M)/2,k+U],[x-.9,k+.5]],ot.Tile),t.add("chimney",x+(M-x)*.25,k+U*.45,-.6,{anchor:[x+(M-x)*.25,k+.3]})}if(S.tank){const H=x+(M-x)*.72,U=k+(S.roof==="flat"?0:Math.min(3,(M-x)*.14)*.45);t.add("tankDecor",H,U-.2,Fe+1.4,{anchor:[H,k-.2]}),n.fillRect(H-1.3,U+1.5,H+1.3,U+3.8,ot.Metal),i.crates.push({x:H,y:U+3.9})}else S.roof==="flat"&&t.add("antenna",x+3,k,-.8,{anchor:[x+3,k-.2]});if(S.shop==="kahve"){t.add("signKahve",(x+M)/2,T+xt-ri-.7,Fe+.12,{anchor:[(x+M)/2,T+xt-.2]});for(let H=x+3;H<M-3;H+=3.5)t.add("table",H,T,-.9,{anchor:[H,T-.2]}),t.add("chair",H-.8,T,-.9,{ry:1.2,anchor:[H,T-.2]}),t.add("chair",H+.8,T,-.9,{ry:-1.2,anchor:[H,T-.2]}),t.add("teaGlass",H+.1,T+.82,-.7,{anchor:[H,T-.2]})}if(S.shop==="lokanta"){t.add("signLokanta",(x+M)/2,T+xt-ri-.7,Fe+.12,{anchor:[(x+M)/2,T+xt-.2]}),t.add("awning",x-1.4,T+2.9,.2,{ry:Math.PI/2,anchor:[x,T+xt-.2]});for(let H=x+2.5;H<M-2;H+=3.2)t.add("table",H,T,-.9,{anchor:[H,T-.2]}),t.add("chair",H+.8,T,-.9,{ry:-1.2,anchor:[H,T-.2]})}if(S.hidden!==void 0){const H=S.hidden,U=T+H*xt,O=M-Oe-6,D=M-Oe;n.fillRect(O,U,O+Oe,U+xt,ot.Brick),n.fillRect(D,U,D+Oe,U+xt,ot.Plaster,I),n.fillRect(O,U+xt-ri,D+Oe,U+xt,ot.Plaster,I),i.crates.push({x:(O+D)/2+.4,y:U+.05})}S.flag&&(t.add("flag",x+(M-x)*.62,k-xt*1.6,Fe+.3,{anchor:[x+(M-x)*.62,k-.2]}),t.add("flagMark",x+(M-x)*.62,k-xt*1.6,Fe+.33,{anchor:[x+(M-x)*.62,k-.2]}));for(let H=0;H<2;H++){const U=H?M+.1:x-.1,O=T+xt*(1+e.next()*(C-1));t.add("vine",U,O,iv-.2,{anchor:[H?M-.3:x+.3,O]})}return k};u({x0:9,x1:29,floors:7,tint:1,tank:!0,stairs:!0,balconyR:[1,3,5],doorL:!1}),n.fillRect(29,Nt+xt*2-.4,33.5,Nt+xt*2,ot.Wood),n.fillRect(29,Nt+xt*4-.4,33.5,Nt+xt*4,ot.Wood),a(30,31.5,Nt,Nt+xt*4+1.1),u({x0:34,x1:51,floors:5,tint:2,shop:"lokanta",balconyL:[2,4],roof:"tile"}),u({x0:52,x1:61,floors:9,tint:6,roof:"flat",balconyR:[3,6]}),n.fillRect(61,Nt+xt*3-.4,68,Nt+xt*3,ot.Wood),u({x0:68,x1:93,floors:12,tint:3,shop:"kahve",stairs:!0,flag:!0,tank:!0,balconyL:[3,5,9],balconyR:[2,6,10]}),u({x0:95,x1:112,floors:8,tint:4,tank:!1,roof:"flat",balconyR:[2,4,6],hidden:7});const d=112,f=122,v=Nt+8*xt,p=Nt+7*xt;for(let S=d;S<f;S+=.5){const T=(S-d)/(f-d),x=v+(p-v)*T-Math.sin(T*Math.PI)*1.2;n.fillRect(S,x-.25,S+.5,x+0,ot.Wood)}t.add("ropePost",d+.3,v,-1.3,{anchor:[d-.5,v-.2]}),t.add("ropePost",f+.3,p,-1.3,{anchor:[f+1,p-.2]});for(let S=0;S<10;S++){const T=(S+.5)/10,x=d+(f-d)*T,M=v+(p-v)*T-Math.sin(T*Math.PI)*1.2+1.2;t.add("rope",x,M,-1.3,{rz:Math.PI/2+(p-v)/(f-d),s:[1,1.05,1],anchor:[x,M-1.35]})}u({x0:122,x1:149,floors:7,tint:5,stairs:!0,tank:!0,balconyR:[1,3,5]}),i.pads.push({x:153.5,y:Nt,power:25,anchor:[153.5,Nt-.2],alive:!0,cooldown:0}),i.pads.push({x:114.5,y:Nt,power:23,anchor:[114.5,Nt-.2],alive:!0,cooldown:0});for(const S of[151,157])t.add("table",S,Nt,-.9,{anchor:[S,Nt-.2]}),t.add("chair",S+.8,Nt,-.9,{ry:-1,anchor:[S,Nt-.2]});u({x0:159,x1:178,floors:10,tint:7,roof:"tile",balconyL:[2,4,7],hidden:9,tank:!1});const m=184,g=212,_=13;n.fillRect(m-1,Nt-.5,g+10,Nt+.5,ot.Concrete);for(let S=0;S<_;S++){const T=Nt+S*xt;for(const x of[m,m+9,m+18,g-.8])n.fillRect(x,T,x+.8,T+xt,ot.Concrete);{const x=S%2?m+2:g-5;n.fillRect(m,T+xt-ri,x,T+xt,ot.Concrete),n.fillRect(x+3,T+xt-ri,g+.4,T+xt,ot.Concrete),a(x+.4,x+2.6,T,T+xt+1.1),n.fillRect(m+.8,T+xt-ri-.25,g-.8,T+xt-ri,ot.Metal)}S%3===1&&n.bgRect(m+.8,T,m+9,T+xt,8),S%2===0&&t.add("crate",m+5+S%3*4,T,-.9,{anchor:[m+5+S%3*4,T-.2]}),S%3===0&&t.add("cone",m+12,T,-.4,{anchor:[m+12,T-.2]}),r(m+14,T+xt-ri)}t.add("signInsaat",m+5,Nt+2,Fe+.12,{anchor:null});for(let S=1;S<10;S++){const T=Nt+S*xt;n.fillRect(g+.4,T-.3,g+6,T,ot.Wood),t.add("scaffold",g+3.2,T-xt,-.3,{anchor:[g+3.2,T-.1]})}i.platforms.push({kind:"elevator",ax:g+8,ay:Nt+.5,bx:g+8,by:Nt+9*xt,period:16,phase:0,w:3.2,h:.4,x:0,y:0,vx:0,vy:0});const b=g+12.5,y=84;n.fillRect(b-.75,Nt,b+.75,y,ot.Metal),n.fillRect(m+2,y,b+8,y+.8,ot.Metal);for(let S=Nt+1;S<y;S+=2)t.add("craneSeg",b,S,-.9,{anchor:null,s:[1.4,1,1]});for(let S=m+3;S<b+8;S+=2)t.add("craneSeg",S,y+.4,-.9,{anchor:null,rz:Math.PI/2,s:[1,1,1]});a(b+.78,b+1.9,Nt,y+1.2,!1),i.platforms.push({kind:"crane",ax:m+4,ay:70,bx:b-4,by:70,period:18,phase:.3,w:4.2,h:.6,x:0,y:0,vx:0,vy:0}),i.crates.push({x:b+6,y:y+.9}),u({x0:238,x1:260,floors:9,tint:2,stairs:!0,tank:!0,balconyL:[2,6],balconyR:[1,4,7]});const A=u({x0:263,x1:281,floors:4,tint:4,roof:"flat",shop:"kahve"});n.fillRect(266,A,267,A+9,ot.Metal),n.fillRect(277,A,278,A+9,ot.Metal),n.fillRect(264.5,A+9,279.5,A+9.6,ot.Metal),n.fillRect(265.5,A+9.6,278.5,A+15,ot.Metal),t.add("tankDecor",272,A+9.6-2.4,Fe+1.4,{anchor:null,s:[4.6,2.2,1]}),a(279.55,280.45,A,A+9.6+1.1),i.crates.push({x:272,y:A+15.1});for(const S of[32,58.5,94,117,151,158,181,236,262,285])o(S,Nt);const R=(S,T,x,M)=>{const C=Math.floor(Math.hypot(x-S,M-T)/.9);for(let I=1;I<C;I++){const k=I/C,V=S+(x-S)*k,H=T+(M-T)*k-Math.sin(k*Math.PI)*1.4;t.add("stringBulb",V,H,-1.25,{anchor:[I<C/2?S-.6:x+.6,(I<C/2?T:M)-.3]})}};R(29,Nt+xt*3-.2,34,Nt+xt*3-.2),R(51,Nt+xt*2.6,52,Nt+xt*2.6),R(61,Nt+xt*4.5,68,Nt+xt*4.5),R(149,Nt+xt*2.5,159,Nt+xt*2.5),R(93,Nt+xt*3.3,95,Nt+xt*3.3),R(260,Nt+xt*2.5,263,Nt+xt*2.5),t.add("laundry",31.5,Nt+xt*3.5,-1.1,{anchor:[29.3,Nt+xt*3.5]}),t.add("laundry",64.5,Nt+xt*5.3,-1.1,{anchor:[61.3,Nt+xt*5.3]}),n.fillRect(140,64,147,64.6,ot.Metal),i.crates.push({x:143.5,y:64.7});for(let S=10;S<$t-10;S+=1.5)for(let T=n.h-2;T>2;T--){const x=Math.floor(S/j);if(!n.solidCell(x,T)||n.solidCell(x,T+1))continue;const M=(T+1)*j;M<Xs+2||n.boxSolid(S-.4,M+.05,S+.4,M+2.1)||!n.solidAt(S-.4,M-.1)||!n.solidAt(S+.4,M-.1)||i.spawns.push({x:S,y:M,zone:Math.floor(S/50)})}for(const[S,T,x,M]of s){const C=Math.floor(S/j),I=Math.ceil(T/j);for(let k=C;k<I;k++){let V=Math.floor((x+.3)/j);const H=Math.floor((M-.9)/j);for(;V<=H;){if(!n.solidCell(k,V)){V++;continue}let U=V;for(;U<V+6&&n.solidCell(k,U);)U++;!n.solidCell(k,U)&&(U-V)*j<=1.05&&n.clearRect(k*j,V*j,(k+1)*j,U*j),V=U+1}}}return i}class Sh{constructor(t={quality:2}){this.group=new ve,this.ferries=[],this.gullData=[],this.tmpM=new fe,this.time=0;const e=this.centerX=t.centerX??$t/2,i=t.width??$t+600,s=new yn(7),a=new Ne({depthWrite:!1,uniforms:{uTime:{value:0},uSun:{value:new lt(.62,.36)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} ",fragmentShader:`
        varying vec2 vUv; uniform float uTime; uniform vec2 uSun;
        float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
          return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
        float fbm(vec2 p){ float s=0.0,a=0.5; for(int i=0;i<5;i++){ s+=a*n(p); p*=2.03; a*=0.5;} return s; }
        void main(){
          float y = vUv.y;
          vec3 top = vec3(0.10,0.07,0.26);
          vec3 mid = vec3(0.36,0.16,0.44);
          vec3 low = vec3(0.92,0.36,0.48);
          vec3 hor = vec3(1.0,0.62,0.40);
          vec3 c = mix(hor, low, smoothstep(0.0,0.18,y));
          c = mix(c, mid, smoothstep(0.15,0.45,y));
          c = mix(c, top, smoothstep(0.45,0.95,y));
          vec2 d = (vUv - uSun) * vec2(2.4, 1.0);
          float sd = length(d);
          c += vec3(1.0,0.6,0.3) * exp(-sd*7.0) * 0.9 + vec3(1.0,0.85,0.6)*smoothstep(0.035,0.02,sd);
          // clouds: streaky, lit from below by the sunset
          vec2 cp = vec2(vUv.x*7.0 + uTime*0.004, vUv.y*22.0);
          float cl = fbm(cp + fbm(cp*0.5)*1.5);
          float band = smoothstep(0.12,0.3,y)*smoothstep(0.85,0.45,y);
          float cm = smoothstep(0.52,0.78,cl)*band;
          vec3 cc = mix(vec3(1.0,0.55,0.55), vec3(0.42,0.22,0.5), smoothstep(0.2,0.7,y));
          cc = mix(cc, vec3(1.0,0.75,0.55), exp(-sd*3.0));
          c = mix(c, cc, cm*0.75);
          // stars high up
          float st = step(0.9975, h(floor(vUv*vec2(900.0,300.0))));
          c += st * smoothstep(0.6,0.95,y) * 0.8;
          gl_FragColor = vec4(c,1.0);
        }`});this.sky=new dt(new ke(i*3.2,1400),a),this.sky.position.set(e,380,-900),this.sky.renderOrder=-10,this.group.add(this.sky);const r=this.skyline(s,i*1.8,3811932,5913200,2.4,1);r.position.set(e,0,-520),this.group.add(r);const o=this.skyline(s,i*1.3,4928614,6965888,1.6,.7);o.position.set(e+60,0,-330),this.group.add(o);const c=this.galataTower();c.position.set(e+30,18,-330),c.scale.setScalar(2.4),this.group.add(c);const l=new ke(.9,.9),h=new Se({color:new Et(1,.75,.4).multiplyScalar(2.2),toneMapped:!1,fog:!0}),u=t.quality>=2?1400:600,d=new Ws(l,h,u);for(let p=0;p<u;p++){const m=s.chance(.5)?-515:-325,g=e+(s.next()-.5)*i*(m<-400?1.7:1.25),_=6+Math.pow(s.next(),1.6)*(m<-400?34:22),b=.6+s.next()*1.4;this.tmpM.makeScale(b,b,b).setPosition(g,_,m),d.setMatrixAt(p,this.tmpM)}d.frustumCulled=!1,this.group.add(d);for(let p=0;p<4;p++){const m=this.ferry(),g=-60-p*45,_=e-i*.6,b=e+i*.6;m.position.set(_+s.next()*(b-_),4.6,g);const y=(3+s.next()*3)*(p%2?-1:1);y<0&&(m.rotation.y=Math.PI),m.scale.setScalar(1.6+p*.25),this.group.add(m),this.ferries.push({g:m,speed:y,x0:_,x1:b})}const f=Bt([[K(.5,.12,.16),"#f4f4f4"],[K(.9,.04,.3),"#e8e8ee",[-.55,.12,0],[0,0,.45]],[K(.9,.04,.3),"#e8e8ee",[.55,.12,0],[0,0,-.45]],[K(.2,.05,.31),"#333",[-.98,.33,0],[0,0,.45]],[K(.2,.05,.31),"#333",[.98,.33,0],[0,0,-.45]]]),v=26;this.gulls=new Ws(f,new _e({vertexColors:!0,roughness:.8}),v);for(let p=0;p<v;p++)this.gullData.push({x:e+(s.next()-.5)*i,y:40+s.next()*50,z:-10-s.next()*60,vx:(4+s.next()*4)*(s.chance(.5)?1:-1),ph:s.next()*6,s:.9+s.next()*.6});this.gulls.frustumCulled=!1,this.group.add(this.gulls)}skyline(t,e,i,s,a,r){const o=[],c=new Et(i),l=new Et(s);let h=-e/2;for(;h<e/2;){const f=(6+t.next()*12)*a,v=(4+t.next()*10)*a,p=c.clone().lerp(l,t.next());if(o.push([K(f,v,4),"#"+p.getHexString(),[h+f/2,4+v/2+Math.sin(h*.004)*6*a+6,0]]),t.next()<.12*r){const m=h+f/2,g=4+v+Math.sin(h*.004)*6*a+6,_=(5+t.next()*3)*a;o.push([K(_*3,_*1.2,6),"#"+p.getHexString(),[m,g+_*.6,0]]),o.push([Ee(_,14),"#"+p.clone().multiplyScalar(1.1).getHexString(),[m,g+_*1.2,0]]),o.push([Ee(_*.55,10),"#"+p.getHexString(),[m-_*1.2,g+_*1,0]]),o.push([Ee(_*.55,10),"#"+p.getHexString(),[m+_*1.2,g+_*1,0]]);const b=t.chance(.5)?4:2;for(let y=0;y<b;y++){const A=(y<2?1:1.6)*(y%2?1:-1)*_*1.9,R=_*(2.4+(y<2?.3:0));o.push([kt(.35*a,.45*a,R,6),"#"+p.clone().multiplyScalar(1.15).getHexString(),[m+A,g+R/2,0]]),o.push([new gs(.6*a,2.6*a,6),"#"+p.getHexString(),[m+A,g+R+1.3*a,0]])}}h+=f*(.6+t.next()*.5)}const u=Bt(o);return new dt(u,new Se({vertexColors:!0,fog:!0}))}galataTower(){const t=new ve,e=new _e({color:10128026,roughness:.9}),i=new _e({color:4864602,roughness:.9}),s=new _e({color:3813456,roughness:.6,metalness:.3}),a=new dt(new Si(3.4,3.8,22,20),e);a.position.y=11,t.add(a);const r=new dt(new Si(4.2,4.2,.6,20),i);r.position.y=22.3,t.add(r);const o=new dt(new Si(3.2,3.3,3.6,20),e);o.position.y=24.2,t.add(o);const c=new dt(new gs(3.6,7.5,20),s);c.position.y=29.8,t.add(c);const l=new dt(new Si(.05,.12,2.2,6),s);l.position.y=34.6,t.add(l);const h=new Se({color:new Et(1,.75,.45).multiplyScalar(2.5),toneMapped:!1});for(let u=0;u<9;u++){const d=-Math.PI/2+(u-4)*.33,f=new dt(new ke(.55,1.3),h);if(f.position.set(Math.cos(d)*3.25,24.2,-Math.sin(d)*3.25),f.lookAt(Math.cos(d)*10,24.2,-Math.sin(d)*10),t.add(f),u%2===0)for(const v of[8,15]){const p=f.clone();p.position.y=v,p.position.multiplyScalar(1),p.position.set(Math.cos(d)*3.65,v,-Math.sin(d)*3.65),t.add(p)}}return new Se({color:16756848,transparent:!0,opacity:.25,depthWrite:!1,toneMapped:!1,blending:Qi}),new dt(new si(30,20,10,0,Math.PI*2,0,Math.PI/2),new Se({color:4206682,fog:!0})),t}ferry(){const t=new ve,e=Bt([[K(14,1.6,3.2),"#f2f2f2",[0,.8,0]],[K(14.2,.5,3.3),"#2a2a2a",[0,.1,0]],[K(11,1.3,2.9),"#f6f6f6",[0,2.25,0]],[K(8,1.1,2.6),"#ececec",[0,3.45,0]],[kt(.55,.6,2,10),"#e8e8e8",[.5,5,0]],[kt(.58,.58,.5,10),"#222",[.5,6,0]],[K(14.3,.18,3.32),"#c0392b",[0,1.55,0]]]);t.add(new dt(e,new _e({vertexColors:!0,roughness:.5})));const i=new Se({color:new Et(1,.85,.55).multiplyScalar(2.4),toneMapped:!1}),s=new dt(new ke(10.4,.5),i);s.position.set(0,2.3,1.47),t.add(s);const a=new dt(new ke(7.4,.45),i);a.position.set(0,3.5,1.32),t.add(a);const r=new Se({color:16760944,transparent:!0,opacity:.35,blending:Qi,depthWrite:!1,toneMapped:!1}),o=new dt(new ke(11,5),r);return o.rotation.x=-Math.PI/2,o.position.set(0,.05,3.5),t.add(o),t}update(t){this.time+=t,this.sky.material.uniforms.uTime.value=this.time;for(const r of this.ferries)r.g.position.x+=r.speed*t,r.speed>0&&r.g.position.x>r.x1&&(r.g.position.x=r.x0),r.speed<0&&r.g.position.x<r.x0&&(r.g.position.x=r.x1),r.g.position.y=4.6+Math.sin(this.time*.8+r.x0)*.08;const e=new vn,i=new vi,s=new L,a=new L;this.gullData.forEach((r,o)=>{r.x+=r.vx*t,r.x>this.centerX+400&&(r.x=this.centerX-400),r.x<this.centerX-400&&(r.x=this.centerX+400);const c=Math.sin(this.time*9+r.ph);i.set(0,r.vx>0?0:Math.PI,Math.sin(this.time*.7+r.ph)*.15),e.setFromEuler(i),s.set(r.s,r.s*(.6+c*.5),r.s),a.set(r.x,r.y+Math.sin(this.time*.9+r.ph)*1.5,r.z),this.tmpM.compose(a,e,s),this.gulls.setMatrixAt(o,this.tmpM)}),this.gulls.instanceMatrix.needsUpdate=!0}}class wh{constructor(t,e=7){this.frontZ=e,this.group=new ve,this.uniforms={uTime:{value:0},uLevel:{value:0},uCam:{value:new L},uSky:{value:new Et(.85,.45,.6)},uTense:{value:0}},this.level=t;const i=$t+1600,s=new ke(i,900,220,60);s.rotateX(-Math.PI/2),s.translate($t/2,0,-450+e);const a=`
      uniform float uTime; uniform float uLevel; uniform vec3 uCam; uniform vec3 uSky; uniform float uTense;
      float wave(vec2 p){
        return sin(p.x*0.35+uTime*1.6)*0.22 + sin(p.x*0.9-uTime*2.3+p.y*0.4)*0.09 + sin((p.x+p.y)*0.18+uTime*0.9)*0.3;
      }`,r=new Ne({transparent:!0,depthWrite:!0,uniforms:this.uniforms,vertexShader:a+`
        varying vec3 vW; varying float vH;
        void main(){
          vec3 p = position;
          float near = smoothstep(-160.0, 0.0, p.z);
          float h = wave(p.xz) * (0.35 + near*0.9) * (1.0 + uTense*0.6);
          p.y = uLevel + h;
          vH = h;
          vec4 w = modelMatrix*vec4(p,1.0); vW = w.xyz;
          gl_Position = projectionMatrix*viewMatrix*w;
        }`,fragmentShader:a+`
        varying vec3 vW; varying float vH;
        float hsh(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
        float nz(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y); }
        void main(){
          vec3 V = normalize(uCam - vW);
          float e = 0.6;
          vec3 N = normalize(vec3(-(wave(vW.xz+vec2(e,0.0))-wave(vW.xz-vec2(e,0.0))), 2.0*e, -(wave(vW.xz+vec2(0.0,e))-wave(vW.xz-vec2(0.0,e)))));
          N = normalize(N + vec3(nz(vW.xz*0.8+uTime)*0.2-0.1, 0.0, nz(vW.xz*0.8-uTime)*0.2-0.1));
          float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
          float dist = length(uCam.xz - vW.xz);
          vec3 shallow = vec3(0.06, 0.62, 0.62);
          vec3 deep = vec3(0.05, 0.25, 0.40);
          vec3 far = vec3(0.16, 0.12, 0.30);
          vec3 c = mix(shallow, deep, smoothstep(0.0, 60.0, -vW.z));
          c = mix(c, far, smoothstep(40.0, 260.0, -vW.z));
          c = mix(c, uSky, fres*0.35);
          // sun glitter (sun is behind, slightly right)
          vec3 L = normalize(vec3(0.25, 0.25, -1.0));
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 600.0);
          c += vec3(1.0, 0.7, 0.5) * spec * 0.9 * smoothstep(-20.0, -120.0, vW.z);
          // city-light shimmer far away
          float sh = step(0.985, hsh(floor(vW.xz*vec2(0.6,0.08)+vec2(floor(uTime*3.0),0.0)))) * smoothstep(30.0, 200.0, -vW.z);
          c += vec3(1.0,0.75,0.4) * sh * 1.2;
          // foam on crests and near the front edge
          float foam = smoothstep(0.36, 0.55, vH + nz(vW.xz*1.5+uTime*0.6)*0.25) * smoothstep(-60.0, -5.0, vW.z);
          foam += smoothstep(${(e-.8).toFixed(1)}, ${e.toFixed(1)}, vW.z) * (0.3 + 0.7*nz(vW.xz*3.0 + uTime));
          c = mix(c, vec3(0.95, 1.0, 1.0), clamp(foam, 0.0, 1.0) * 0.8);
          c = mix(c, c*vec3(1.1,0.6,0.6), uTense*0.15);
          gl_FragColor = vec4(c, 0.93);
        }`});this.surf=new dt(s,r),this.surf.frustumCulled=!1,this.surf.renderOrder=5,this.group.add(this.surf);const o=new ke(i,1,300,1);o.translate($t/2,-.5,e);const c=new Ne({transparent:!0,depthWrite:!1,uniforms:this.uniforms,vertexShader:a+`
        varying vec3 vW; varying float vTop;
        void main(){
          vec3 p = position;
          vTop = step(-0.01, p.y);
          if (vTop > 0.5) p.y = uLevel + wave(vec2(p.x, p.z)) * 1.25 * (1.0 + uTense*0.6);
          else p.y = -300.0;
          vec4 w = modelMatrix*vec4(p,1.0); vW = w.xyz;
          gl_Position = projectionMatrix*viewMatrix*w;
        }`,fragmentShader:a+`
        varying vec3 vW;
        void main(){
          float d = uLevel - vW.y;
          vec3 top = vec3(0.10, 0.70, 0.68);
          vec3 bot = vec3(0.02, 0.18, 0.30);
          vec3 c = mix(top, bot, smoothstep(0.0, 14.0, d));
          float caust = sin(vW.x*1.3 + uTime*2.0 + sin(vW.y*2.0+uTime))*0.5+0.5;
          c += vec3(0.1,0.25,0.25) * caust * smoothstep(6.0, 0.0, d) * 0.5;
          float edge = smoothstep(0.5, 0.0, d);
          c = mix(c, vec3(0.85,1.0,1.0), edge*0.7);
          float a = mix(0.62, 0.92, smoothstep(0.0, 12.0, d));
          gl_FragColor = vec4(c, a);
        }`});this.front=new dt(o,c),this.front.frustumCulled=!1,this.front.renderOrder=6,this.group.add(this.front)}setTense(t){this.uniforms.uTense.value=t}update(t,e){this.uniforms.uTime.value+=t,this.uniforms.uLevel.value=this.level,this.uniforms.uCam.value.copy(e.position)}}function sv(n,t=4,e=$t-4){const i=new ve,s=new yn(77),a=-On/2-.02,r=-46,o=Dn("asphalt",256).clone();o.needsUpdate=!0,o.wrapS=o.wrapT=pn,o.repeat.set((e-t)/4,(a-r)/4);const c=new dt(new ke(e-t,a-r),new _e({map:o,color:10128026,roughness:.95}));c.rotation.x=-Math.PI/2,c.position.set((t+e)/2,n-.01,(a+r)/2),c.receiveShadow=!0,i.add(c);const l=Dn("stone",256).clone();l.needsUpdate=!0,l.wrapS=l.wrapT=pn,l.repeat.set(10,4);const h=new _e({map:l,color:9075328,roughness:.9});for(const v of[t,e]){const p=new dt(new ke(a-r,n+20),h);p.rotation.y=v===t?-Math.PI/2:Math.PI/2,p.position.set(v,n-(n+20)/2,(a+r)/2),i.add(p)}const u=Fn(128,256,v=>{v.fillStyle="#000",v.fillRect(0,0,128,256);for(let p=10;p<256;p+=32)for(let m=12;m<128;m+=32){const g=Math.random()<.45;v.fillStyle=g?Math.random()<.5?"#ffc070":"#ffe0a0":"#120c18",v.fillRect(m,p,14,18)}});u.wrapS=u.wrapT=pn;const d=[9071226,8022666,10123882,6974086,9075312,8018538],f=new _e({color:6957610,roughness:.8});for(const v of[{z:-9,hMin:4,hMax:13,dim:.85},{z:-24,hMin:8,hMax:22,dim:.6}]){let p=t+1;for(;p<e-4;){const m=5+s.next()*9,g=v.hMin+s.next()*(v.hMax-v.hMin),_=5+s.next()*4;if(p+m>e-1)break;const b=new Et(d[s.int(0,d.length-1)]).multiplyScalar(v.dim),y=u.clone();y.needsUpdate=!0,y.repeat.set(m/4,g/8),y.offset.set(s.next(),s.next());const A=new _e({color:b,roughness:.9,emissive:16777215,emissiveMap:y,emissiveIntensity:.55*v.dim}),R=new dt(new Je(m,g,_),A);if(R.position.set(p+m/2,n+g/2,v.z-_/2+s.range(-1.5,1.5)),i.add(R),s.chance(.6)){const S=new dt(new Si(.01,m*.62,Math.min(3,m*.3),4,1),f);S.rotation.y=Math.PI/4,S.scale.set(1,1,_/m),S.position.set(R.position.x,n+g+Math.min(3,m*.3)/2,R.position.z),i.add(S)}p+=m+s.range(.3,2.5)}}return i}class av{constructor(t,e){this.scene=t,this.terrain=new Ng,this.group=new ve,this.props=new Qg(this.terrain),ev(this.props),this.data=nv(this.terrain,this.props),this.props.finalize(),this.terrain.dirty.clear(),this.terrainRenderer=new Jg(this.terrain,e),this.terrainRenderer.update(-1),this.background=new Sh({quality:e}),this.water=new wh(Xs),this.lightPool=new tv(t,this.props,[2,4,6,8][e]),this.group.add(sv(16),this.background.group,this.terrainRenderer.group,this.props.group,this.water.group),t.add(this.group)}update(t,e,i,s){this.terrainRenderer.update(16),this.background.update(t),this.water.update(t,e),this.lightPool.update(t,i,s)}dispose(){this.scene.remove(this.group),this.terrainRenderer.dispose(),this.props.dispose(),this.group.traverse(t=>{const e=t;e.isMesh&&e.geometry?.dispose()})}}class gc{constructor(t,e,i){this.max=t,this.ps=[],this.free=[];const s=new ke(1,1),a=this.geo=new lg;a.index=s.index,a.setAttribute("position",s.attributes.position),a.setAttribute("uv",s.attributes.uv),this.aOff=new ls(new Float32Array(t*3),3),this.aCol=new ls(new Float32Array(t*4),4),this.aSz=new ls(new Float32Array(t*2),2),this.aOff.setUsage(Xa),this.aCol.setUsage(Xa),this.aSz.setUsage(Xa),a.setAttribute("iOff",this.aOff),a.setAttribute("iCol",this.aCol),a.setAttribute("iSz",this.aSz),a.instanceCount=0;const r=new Ne({transparent:!0,depthWrite:!1,blending:e?Qi:kn,vertexShader:`
        attribute vec3 iOff; attribute vec4 iCol; attribute vec2 iSz; varying vec2 vUv; varying vec4 vCol;
        void main(){
          vUv = uv; vCol = iCol;
          float c = cos(iSz.y), s = sin(iSz.y);
          vec2 p = mat2(c, -s, s, c) * position.xy * iSz.x;
          vec4 mv = modelViewMatrix * vec4(iOff, 1.0);
          mv.xy += p;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:i?`
        varying vec2 vUv; varying vec4 vCol;
        void main(){ vec2 d = vUv - 0.5; float r = dot(d,d)*4.0; float a = smoothstep(1.0, 0.0, r);
          float n = fract(sin(dot(floor(vUv*6.0), vec2(12.9,78.2)))*437.5);
          gl_FragColor = vec4(vCol.rgb * (0.85 + n*0.15), vCol.a * a); }`:`
        varying vec2 vUv; varying vec4 vCol;
        void main(){ vec2 d = vUv - 0.5; float r = length(d)*2.0; float a = pow(max(0.0, 1.0 - r), 1.6);
          gl_FragColor = vec4(vCol.rgb, vCol.a * a); }`});r.toneMapped=!1,this.mesh=new dt(a,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=e?9:8;for(let o=t-1;o>=0;o--)this.free.push(o),this.ps.push({alive:!1})}spawn(t){const e=this.free.pop();e!==void 0&&Object.assign(this.ps[e],t,{alive:!0,life:t.max})}update(t,e){let i=0;for(let s=0;s<this.max;s++){const a=this.ps[s];if(!a.alive)continue;if(a.life-=t,a.life<=0){a.alive=!1,this.free.push(s);continue}a.vy-=qi*a.grav*t,a.vx+=e*.6*t*(a.grav<.1?1:.2);const r=Math.exp(-a.drag*t);a.vx*=r,a.vy*=r,a.vz*=r,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.size+=a.grow*t,a.rot+=a.vr*t;const o=a.life/a.max;this.aOff.setXYZ(i,a.x,a.y,a.z),this.aCol.setXYZW(i,a.r,a.g,a.b,a.a*Math.min(1,o*2.2)*Math.min(1,(1-o)*12+.2)),this.aSz.setXY(i,Math.max(.01,a.size),a.rot),i++}this.geo.instanceCount=i,this.aOff.needsUpdate=!0,this.aCol.needsUpdate=!0,this.aSz.needsUpdate=!0}}class rv{constructor(t,e){this.terrain=t,this.group=new ve,this.debris=[],this.m=new fe,this.q=new vn,this.e=new vi,this.v=new L,this.sc=new L,this.wind=0;const i=[.4,.7,1,1.3][e];this.smoke=new gc(Math.floor(1400*i),!1,!0),this.fire=new gc(Math.floor(1e3*i),!0,!1),this.group.add(this.smoke.mesh,this.fire.mesh),this.maxDebris=Math.floor(260*i),this.debrisMesh=new Ws(new Je(1,1,1),new _e({roughness:.9}),this.maxDebris),this.debrisMesh.castShadow=e>=2,this.debrisMesh.frustumCulled=!1,this.debrisMesh.count=0,this.debrisMesh.instanceColor=new ls(new Float32Array(this.maxDebris*3),3),this.group.add(this.debrisMesh)}puff(t,e,i,s={}){const a=s.color??[.55,.5,.52];for(let r=0;r<i;r++){const o=Math.random()*Math.PI*2,c=(s.speed??3)*(.3+Math.random()),l=.8+Math.random()*.4;this.smoke.spawn({x:t+(Math.random()-.5)*.4,y:e+(Math.random()-.5)*.4,z:(s.z??.6)+(Math.random()-.5)*1.2,vx:Math.cos(o)*c,vy:Math.sin(o)*c+(s.up??1),vz:(Math.random()-.5)*c*.5,max:(s.life??1.6)*(.6+Math.random()*.8),size:(s.size??1)*(.6+Math.random()*.6),grow:(s.size??1)*1.2,r:a[0]*l,g:a[1]*l,b:a[2]*l,a:s.a??.75,drag:2.2,grav:s.grav??-.04,rot:Math.random()*6,vr:(Math.random()-.5)*2})}}sparks(t,e,i,s={}){const a=s.color??[3,1.6,.5];for(let r=0;r<i;r++){const o=Math.random()*Math.PI*2,c=(s.speed??10)*(.3+Math.random());this.fire.spawn({x:t,y:e,z:(s.z??.8)+(Math.random()-.5),vx:Math.cos(o)*c,vy:Math.sin(o)*c,vz:(Math.random()-.5)*3,max:(s.life??.6)*(.5+Math.random()),size:(s.size??.25)*(.5+Math.random()),grow:-.1,r:a[0],g:a[1],b:a[2],a:1,drag:1.5,grav:s.grav??.6,rot:0,vr:0})}}flame(t,e,i,s,a=.5){this.fire.spawn({x:t+(Math.random()-.5)*.1,y:e,z:.1+(Math.random()-.5)*.2,vx:i+(Math.random()-.5),vy:s,vz:0,max:.25+Math.random()*.15,size:a,grow:-a*1.5,r:3,g:1.4+Math.random()*.6,b:.4,a:1,drag:3,grav:0,rot:0,vr:0})}glow(t,e,i,s,a=.25,r=.9){this.fire.spawn({x:t,y:e,z:r,vx:0,vy:0,vz:0,max:a,size:i,grow:i*2,r:s[0],g:s[1],b:s[2],a:1,drag:0,grav:0,rot:0,vr:0})}explosion(t,e,i){this.glow(t,e,i*3.2,[3,1.8,.8],.22),this.glow(t,e,i*1.6,[4,3.4,2.4],.12);for(let s=0;s<14+i*6;s++){const a=Math.random()*Math.PI*2,r=i*(2+Math.random()*5);this.fire.spawn({x:t,y:e,z:.8+(Math.random()-.5)*1.5,vx:Math.cos(a)*r,vy:Math.sin(a)*r+2,vz:(Math.random()-.5)*2,max:.35+Math.random()*.35,size:i*(.5+Math.random()*.6),grow:i*.8,r:3,g:1.2+Math.random(),b:.3,a:1,drag:4,grav:-.1,rot:0,vr:0})}this.sparks(t,e,10+i*6,{speed:i*9}),this.puff(t,e,10+i*6,{size:i*.9,speed:i*2.5,life:2.4,color:[.32,.28,.3],up:1.5}),this.puff(t,e,6+i*3,{size:i*.6,speed:i*4,life:1.2,color:[.7,.62,.55],up:.5,grav:.2})}splash(t,e,i=24,s=1){for(let a=0;a<i;a++){const r=Math.PI*(.2+Math.random()*.6),o=(6+Math.random()*8)*s;this.smoke.spawn({x:t+(Math.random()-.5)*.8,y:e,z:1+(Math.random()-.5)*2,vx:Math.cos(r)*o*.5,vy:Math.sin(r)*o,vz:(Math.random()-.5)*2,max:.8+Math.random()*.5,size:.25+Math.random()*.35,grow:.2,r:.85,g:.97,b:1,a:.95,drag:.6,grav:1,rot:0,vr:0})}}bubbles(t,e,i=6){for(let s=0;s<i;s++)this.smoke.spawn({x:t+(Math.random()-.5),y:e,z:1.5,vx:0,vy:2+Math.random()*2,vz:0,max:1.2,size:.15+Math.random()*.2,grow:0,r:.8,g:1,b:1,a:.7,drag:1,grav:-.05,rot:0,vr:0})}addDebris(t,e,i,s,a,r=.22){let o=this.debris.find(c=>!c.alive);o||(this.debris.length>=this.maxDebris?o=this.debris.reduce((c,l)=>c.life<l.life?c:l):(o={},this.debris.push(o))),Object.assign(o,{x:t,y:e,z:(Math.random()-.5)*2.4,vx:s,vy:a,vz:(Math.random()-.5)*2,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,vr:(Math.random()-.5)*14,s:r*(.6+Math.random()*.9),life:4+Math.random()*3,color:i,alive:!0,rest:0})}update(t){this.smoke.update(t,this.wind),this.fire.update(t,this.wind);let e=0;for(const i of this.debris){if(!i.alive)continue;if(i.life-=t,i.life<=0){i.alive=!1;continue}if(i.rest<1){i.vy-=qi*t;const a=i.x+i.vx*t,r=i.y+i.vy*t;this.terrain&&this.terrain.solidAt(a,r)?(this.terrain.solidAt(a,i.y)?this.terrain.solidAt(i.x,r)?(i.vx*=-.3,i.vy*=-.3):(i.y=r,i.vx*=-.4):(i.x=a,i.vy*=-.3,i.vx*=.6),i.vr*=.6,Math.abs(i.vy)<1&&Math.abs(i.vx)<1&&(i.rest+=t*4)):(i.x=a,i.y=r),i.z+=i.vz*t,i.rx+=i.vr*t,i.rz+=i.vr*.7*t}const s=Math.min(1,i.life);this.e.set(i.rx,i.ry,i.rz),this.q.setFromEuler(this.e),this.v.set(i.x,i.y,i.z),this.sc.setScalar(i.s*s),this.m.compose(this.v,this.q,this.sc),this.debrisMesh.setMatrixAt(e,this.m),this.debrisMesh.setColorAt(e,i.color),e++}this.debrisMesh.count=e,this.debrisMesh.instanceMatrix.needsUpdate=!0,this.debrisMesh.instanceColor&&(this.debrisMesh.instanceColor.needsUpdate=!0)}}class ov{constructor(t){this.x=$t/2,this.y=30,this.dist=34,this.tx=this.x,this.ty=this.y,this.tdist=34,this.minDist=12,this.maxDist=160,this.manualUntil=0,this.manual=!1,this.overview=!1,this.shakeAmt=0,this.shakeT=0,this.time=0,this.followX=0,this.followY=0,this.followActive=!1,this.cam=new oi(36,t,.5,2e3)}halfExtents(t=this.dist){const e=Math.tan(hl.degToRad(this.cam.fov/2))*t;return[e*this.cam.aspect,e]}follow(t,e){this.followX=t,this.followY=e,this.followActive=!0}pan(t,e,i){const[,s]=this.halfExtents(),a=s*2/i;this.tx-=t*a,this.ty+=e*a,this.x=this.tx,this.y=this.ty,this.manual=!0,this.overview=!1}zoomBy(t){this.tdist=Ie(this.tdist*t,this.minDist,this.maxDist),this.overview=!1}setOverview(t){this.overview=t,t&&(this.manual=!1)}recenter(){this.manual=!1,this.overview=!1,this.tdist=Math.min(this.tdist,40)}shake(t){this.shakeAmt=Math.min(1.6,this.shakeAmt+t)}overviewDist(){const t=Math.tan(hl.degToRad(this.cam.fov/2));return Math.max($t*.52/(t*this.cam.aspect),Pi*.52/t)}update(t,e=!0){this.time+=t,this.overview?(this.tx=$t/2,this.ty=Pi*.48,this.tdist=this.overviewDist()):!this.manual&&this.followActive&&(this.tx=this.followX,this.ty=this.followY+1.5);const i=this.overview?3:this.manual?30:5;this.x=Tr(this.x,this.tx,i,t),this.y=Tr(this.y,this.ty,i,t),this.dist=Tr(this.dist,this.tdist,6,t);const[s,a]=this.halfExtents(),r=Math.max(0,$t/2-s+20),o=Math.min(a-4,Pi/2),c=Math.max(o,Pi+6-a);this.x=Ie(this.x,$t/2-r,$t/2+r),this.y=Ie(this.y,o,c),this.manual&&(this.tx=Ie(this.tx,$t/2-r,$t/2+r),this.ty=Ie(this.ty,o,c));let l=0,h=0;this.shakeAmt>.001&&e&&(this.shakeT+=t*40,l=(Math.sin(this.shakeT*1.3)+Math.sin(this.shakeT*2.7))*.25*this.shakeAmt,h=(Math.cos(this.shakeT*1.7)+Math.sin(this.shakeT*3.1))*.25*this.shakeAmt),this.shakeAmt*=Math.exp(-t*5);const u=Math.max(this.dist,On/2+4),d=u*.13;this.cam.position.set(this.x+l,this.y+d+h,u+On/2),this.cam.lookAt(this.x+l*.5,this.y+h*.5,0),this.cam.far=u+1500,this.cam.updateProjectionMatrix()}screenToWorld(t,e,i,s){const r=new L(t/i*2-1,-(e/s)*2+1,.5).unproject(this.cam).sub(this.cam.position).normalize(),o=-this.cam.position.z/r.z;return[this.cam.position.x+r.x*o,this.cam.position.y+r.y*o]}worldToScreen(t,e,i,s,a){const r=new L(t,e,i).project(this.cam);return[(r.x*.5+.5)*s,(-r.y*.5+.5)*a,r.z<1]}}const vc=new Map;function Wt(n,t=.7,e=0,i={}){const s=n+t+e+(i.map?i.map.uuid:"")+(i.emissive??"");let a=vc.get(s);return a||(a=new _e({color:n,roughness:t,metalness:e,...i}),vc.set(s,a)),a}const Ua=new Map;function yc(n,t){const e=n+t;let i=Ua.get(e);return i||(i=Fn(64,64,s=>{s.fillStyle=n,s.fillRect(0,0,64,64),s.fillStyle=t;for(let a=4;a<64;a+=12)s.fillRect(a,0,2,64)}),i.wrapS=i.wrapT=pn,i.repeat.set(3,1),Ua.set(e,i)),i}function xc(n,t){const e="tr"+n+t;let i=Ua.get(e);return i||(i=Fn(64,64,s=>{s.fillStyle=n,s.fillRect(0,0,64,64),s.fillStyle=t,s.fillRect(0,0,6,64),s.fillRect(12,0,6,64)}),Ua.set(e,i)),i}const vt={sph:new si(1,20,16),sphLo:new si(1,10,8),cyl:new Si(1,1,1,12),cap:new Bo(1,1,6,12),box:new Je(1,1,1),torus:new In(1,.28,8,16,Math.PI),cone:new gs(1,1,12)};function _t(n,t,e,i=[0,0,0],s){const a=new dt(n,t);return a.scale.set(...e),a.position.set(...i),a.castShadow=!0,s?.add(a),a}class Th{constructor(t,e=0,i="#ffffff"){this.def=t,this.familyColor=i,this.root=new ve,this.body=new ve,this.hips=new ve,this.torso=new ve,this.head=new ve,this.armL=new ve,this.armR=new ve,this.foreL=new ve,this.foreR=new ve,this.legL=new ve,this.legR=new ve,this.shinL=new ve,this.shinR=new ve,this.hand=new ve,this.jetpack=new ve,this.chute=new ve,this.flames=[],this.t=Math.random()*10,this.blink=2,this.anim="idle",this.face="idle",this.facing=1,this.facingSmooth=1,this.aimAngle=0,this.animT=0,this.thrusting=!1,this.opacity=1,this.allMats=[],this.flipDir=1;const s=t,a=s.costumes[e%s.costumes.length];this.hipH=s.leg+.08,this.root.add(this.body),this.body.position.y=this.hipH,this.body.add(this.hips);const r=Wt(s.skin,.6),o=a.stripes?Wt("#ffffff",.75,0,{map:yc(a.jacket,"rgba(255,255,255,0.28)")}):a.track?Wt("#ffffff",.6,0,{map:xc(a.jacket,a.accent)}):Wt(a.jacket,a.leather?.35:.75,a.leather?.15:0),c=a.stripes?Wt("#ffffff",.75,0,{map:yc(a.pants,"rgba(255,255,255,0.22)")}):a.track?Wt("#ffffff",.6,0,{map:xc(a.pants,a.accent)}):Wt(a.pants,.8),l=Wt(a.shirt,.7),h=Wt(a.shoes,.35,.1),u=Wt("#e8b84a",.25,.9);for(const[O,D,Q]of[[this.legL,this.shinL,-1],[this.legR,this.shinR,1]]){O.position.set(Q*s.bodyW*.45,0,0),this.hips.add(O);const Z=s.leg*.5;_t(vt.cap,c,[.1+s.bodyW*.12,Z*.5,.1+s.bodyW*.12],[0,-Z*.5,0],O),D.position.y=-Z,O.add(D),_t(vt.cap,c,[.09+s.bodyW*.1,Z*.45,.09+s.bodyW*.1],[0,-Z*.5,0],D),_t(vt.sph,h,[.12,.08,.2],[0,-Z-.02,.06],D)}this.hips.add(this.torso);const d=s.bodyW,f=s.bodyH;_t(vt.cap,o,[d*.62,f*.38,d*.5],[0,f*.45,0],this.torso),s.belly>0&&_t(vt.sph,a.vest?Wt(a.jacket,.8):l,[d*.55+s.belly*.35,f*.4+s.belly*.2,d*.45+s.belly*.55],[0,f*.32,.05+s.belly*.1],this.torso),_t(vt.box,l,[d*.38,f*.45,.02],[0,f*.68,d*.48+s.belly*.15],this.torso).rotation.x=-.15,a.tie&&(_t(vt.box,Wt(a.tie,.5),[.06,f*.5,.025],[0,f*.6,d*.5+s.belly*.18],this.torso).rotation.x=-.18),a.vest&&_t(vt.cap,Wt(a.jacket,.85),[d*.64,f*.3,d*.52],[0,f*.5,0],this.torso),a.hoodie&&_t(vt.box,Wt(a.accent,.5,0,{emissive:a.accent,emissiveIntensity:.8}),[d*.5,.04,.02],[0,f*.4,d*.52],this.torso),_t(vt.cyl,Wt(this.familyColor,.4,0,{emissive:this.familyColor,emissiveIntensity:.25}),[d*.66,.05,d*.54],[0,f*.08,0],this.torso),s.acc.includes("chain")&&_t(vt.torus,u,[d*.38,d*.38,d*.3],[0,f*.8,d*.42+s.belly*.1],this.torso).rotation.set(Math.PI,0,0);const v=f*.82;for(const[O,D,Q]of[[this.armL,this.foreL,-1],[this.armR,this.foreR,1]]){O.position.set(Q*(s.shoulder*.62+.04),v,0),this.torso.add(O);const Z=s.arm*.5;_t(vt.sph,o,[.11+d*.08,.12,.11+d*.08],[0,0,0],O),_t(vt.cap,o,[.07+d*.08,Z*.42,.07+d*.08],[0,-Z*.5,0],O),D.position.y=-Z,O.add(D),_t(vt.cap,o,[.065+d*.07,Z*.4,.065+d*.07],[0,-Z*.45,0],D);const pt=s.acc.includes("gloves")?Wt("#1a1a1a",.5):r;if(_t(vt.sph,pt,[.085,.09,.085],[0,-Z-.02,0],D),Q>0&&(this.hand.position.set(0,-Z-.05,.05),D.add(this.hand)),Q<0&&s.acc.includes("watch")&&_t(vt.cyl,u,[.08,.04,.08],[0,-Z+.06,0],D),Q>0&&s.acc.includes("rings")&&_t(vt.cyl,u,[.05,.03,.05],[.04,-Z-.04,.05],D),Q<0&&s.acc.includes("tesbih"))for(let Mt=0;Mt<9;Mt++){const ne=Mt/9*Math.PI*2;_t(vt.sphLo,Wt("#7a1a1a",.3),[.025,.025,.025],[Math.cos(ne)*.07,-Z-.12+Math.sin(ne)*.07,.05],D)}}const p=s.head;this.head.position.y=f+p*.82,this.torso.add(this.head),_t(vt.cyl,r,[.1,.12,.1],[0,-p*.85,0],this.head);const m=_t(vt.sph,r,[p,p*(s.female?1.02:.98),p*.95],[0,0,0],this.head);m.castShadow=!0;for(const O of[-1,1])_t(vt.sph,r,[p*.16,p*.22,p*.1],[O*p*.95,-p*.02,0],this.head);const g=p*.1,_=p*.36,b=p*.8,y=s.eyes==="big"?.26:s.eyes==="squint"?.19:.22,A=s.eyes==="glow"?Wt("#000",1,0,{emissive:a.accent,emissiveIntensity:3}):Wt("#ffffff",.25),R=s.eyes==="glow"?Wt("#fff",1,0,{emissive:"#ffffff",emissiveIntensity:4}):Wt("#1a1410",.2);for(const O of[-1,1]){_t(vt.sph,A,[p*y,p*y*(s.eyes==="squint"?.75:1.1),p*y*.6],[O*_,g,b],this.head);const D=_t(vt.sph,R,[p*y*.48,p*y*.55,p*y*.3],[O*_,g,b+p*y*.5],this.head),Q=_t(vt.sph,r,[p*y*1.12,p*y*1.2,p*y*.7],[O*_,g+p*y*1.1,b+.005],this.head),Z=_t(vt.box,Wt(s.hairColor==="#e8e8e8"?"#d8d8d8":s.hair==="bald"?"#2a2020":s.hairColor,.8),[p*.36,p*.06*s.brows,p*.08],[O*_,g+p*.34,b+.02],this.head);O<0?(this.pupilL=D,this.lidL=Q,this.browL=Z):(this.pupilR=D,this.lidR=Q,this.browR=Z)}if(s.eyes==="glow"){_t(vt.sph,Wt("#050508",1),[p*.86,p*.7,p*.5],[0,0,p*.5],this.head).renderOrder=-1;for(const O of[this.pupilL,this.pupilR,this.lidL,this.lidR,this.browL,this.browR])O.visible=O===this.pupilL||O===this.pupilR;this.pupilL.position.z+=p*.15,this.pupilR.position.z+=p*.15}_t(vt.sph,Wt(s.skin,.55),[p*.16,p*.15,p*.18],[0,-p*.08,p*.95],this.head);const S=Wt(s.lips??"#5a1a1a",.5),T=-p*.4,x=p*.85;this.mouthSmile=_t(vt.torus,S,[p*.2,p*.15,p*.15],[0,T+p*.08,x],this.head),this.mouthSmile.rotation.z=Math.PI,this.mouthFrown=_t(vt.torus,S,[p*.18,p*.12,p*.15],[0,T-p*.06,x],this.head),this.mouthO=_t(vt.sph,Wt("#3a0a0a",.6),[p*.14,p*.17,p*.08],[0,T,x+.01],this.head),this.mouthFlat=_t(vt.box,S,[p*.3,p*.05,p*.06],[0,T,x+.02],this.head),s.acc.includes("goldTooth")&&_t(vt.box,u,[p*.06,p*.06,p*.03],[p*.06,T+p*.02,x+.03],this.head);const M=Wt(s.hairColor,.85);if(s.mustache==="thick"||s.mustache==="white"){const O=s.mustache==="white"?Wt("#f0f0f0",.9):Wt("#2a1a14",.9);for(const D of[-1,1]){const Q=_t(vt.cap,O,[p*.09,p*.17,p*.09],[D*p*.17,-p*.24,p*.92],this.head);Q.rotation.z=D*1.25,Q.rotation.x=.2}}else if(s.mustache==="thin")for(const O of[-1,1]){const D=_t(vt.box,Wt("#2a1a14",.9),[p*.22,p*.04,p*.05],[O*p*.12,-p*.26,p*.94],this.head);D.rotation.z=O*.2}switch(s.beard==="full"&&_t(vt.sph,Wt("#1a1414",.95),[p*.62,p*.42,p*.5],[0,-p*.52,p*.38],this.head),s.beard==="stubble"&&_t(vt.sph,Wt("#3a2e28",1,0,{transparent:!0,opacity:.35}),[p*.86,p*.55,p*.85],[0,-p*.38,p*.08],this.head),s.hair){case"slick":_t(vt.sph,Wt(s.hairColor,.25,.2),[p*1.03,p*.7,p*1.02],[0,p*.32,-p*.08],this.head);break;case"bald":_t(vt.sph,Wt(s.skin,.25,.1),[p*1.005,p*.98,p*.955],[0,.002,0],this.head);break;case"sides":for(const O of[-1,1])_t(vt.sph,M,[p*.3,p*.45,p*.6],[O*p*.82,p*.05,-p*.15],this.head);_t(vt.sph,M,[p*.85,p*.5,p*.4],[0,p*0,-p*.6],this.head);break;case"short":_t(vt.sph,M,[p*1.03,p*.62,p*1],[0,p*.42,-p*.05],this.head);break;case"spiky":_t(vt.sph,M,[p*1.02,p*.6,p*1],[0,p*.42,-p*.05],this.head);for(let O=0;O<9;O++){const D=O/9*Math.PI*2;_t(vt.cone,M,[p*.18,p*.5,p*.18],[Math.cos(D)*p*.5,p*.85,Math.sin(D)*p*.45-p*.05],this.head).rotation.set(Math.sin(D)*.6,0,-Math.cos(D)*.6)}break;case"bob":_t(vt.sph,M,[p*1.1,p*1,p*1.05],[0,p*.12,-p*.1],this.head),_t(vt.box,M,[p*1.6,p*.3,p*.4],[0,p*.62,p*.62],this.head).rotation.x=.4;break;case"pony":_t(vt.sph,M,[p*1.05,p*.8,p*1.02],[0,p*.25,-p*.08],this.head),_t(vt.cap,M,[p*.2,p*.5,p*.2],[0,-p*.1,-p*1.1],this.head).rotation.x=.5;break;case"hood":{const O=Wt(a.jacket,.85);_t(vt.sph,O,[p*1.18,p*1.18,p*1.12],[0,p*.06,-p*.12],this.head),_t(vt.torus,O,[p*.95,p*1.05,p*.6],[0,-p*.05,p*.62],this.head).rotation.z=0;break}}if(s.acc.includes("earrings"))for(const O of[-1,1])_t(vt.sph,u,[.03,.05,.03],[O*p*.96,-p*.25,.02],this.head);if(s.acc.includes("earpiece")&&_t(vt.sph,Wt("#111",.3),[.04,.05,.04],[p*.98,-p*.02,.02],this.head),s.acc.includes("cigar")&&(_t(vt.cyl,Wt("#5a3418",.8),[.025,.2,.025],[p*.25,-p*.42,p*.98],this.head).rotation.set(1.3,0,.5),_t(vt.sph,Wt("#ff6020",1,0,{emissive:"#ff4010",emissiveIntensity:3}),[.03,.03,.03],[p*.36,-p*.44,p*1.12],this.head)),s.glasses&&s.glasses!=="none"){const O=s.glasses==="dark"?Wt("#050505",.1,.5):s.glasses==="gold"?Wt("#3a2a10",.1,.6):Wt("#ff3aa0",.15,.3,{emissive:"#ff3aa0",emissiveIntensity:.4}),D=s.glasses==="color"?Wt("#30e0ff",.3):u;for(const Q of[-1,1])_t(vt.sph,O,[p*.27,p*.2,p*.08],[Q*_,g,b+p*.14],this.head);_t(vt.box,D,[p*1.5,p*.04,p*.04],[0,g+p*.12,b+p*.12],this.head)}if(s.hat!=="none"){const O=Wt(s.hatColor||"#222",.7);if(s.hat==="fedora")_t(vt.cyl,O,[p*1.45,p*.06,p*1.35],[0,p*.62,0],this.head),_t(vt.cyl,O,[p*.78,p*.55,p*.74],[0,p*.9,0],this.head),_t(vt.cyl,Wt("#8a1a22",.6),[p*.8,p*.12,p*.76],[0,p*.72,0],this.head);else if(s.hat==="flatcap")_t(vt.sph,O,[p*1.05,p*.4,p*1.05],[0,p*.6,0],this.head),_t(vt.box,O,[p*.9,p*.06,p*.5],[0,p*.56,p*.9],this.head).rotation.x=.15;else{_t(vt.sph,O,[p*1.04,p*.55,p*1.04],[0,p*.48,0],this.head);const D=_t(vt.box,O,[p*.95,p*.06,p*.7],[0,p*.5,s.hat==="capBack"?-p*1.1:p*1.1],this.head);D.rotation.x=s.hat==="capBack"?-.15:.15}}const C=this.jetpack,I=Wt("#c8a040",.3,.8),k=Wt("#2a2a30",.5,.6);_t(vt.cap,I,[.11,.18,.11],[-.12,0,0],C),_t(vt.cap,I,[.11,.18,.11],[.12,0,0],C),_t(vt.box,k,[.36,.2,.08],[0,.05,.08],C),_t(vt.cone,k,[.09,.12,.09],[-.12,-.28,0],C).rotation.x=Math.PI,_t(vt.cone,k,[.09,.12,.09],[.12,-.28,0],C).rotation.x=Math.PI;const V=new Se({color:new Et(1,.6,.2).multiplyScalar(3),transparent:!0,opacity:.9,toneMapped:!1,depthWrite:!1,blending:Qi});for(const O of[-.12,.12]){const D=_t(vt.cone,V,[.08,.5,.08],[O,-.58,0],C);D.rotation.x=Math.PI,D.castShadow=!1,this.flames.push(D)}C.position.set(0,f*.55,-d*.5-.12),C.visible=!1,this.torso.add(C);const H=new dt(new si(1.2,16,6,0,Math.PI*2,0,Math.PI/2.4),new _e({side:ni,roughness:.8,map:Fn(128,32,O=>{for(let D=0;D<8;D++)O.fillStyle=D%2?"#f4f0e6":this.familyColor,O.fillRect(D*16,0,16,32)})}));H.position.y=2.4,H.scale.y=.6,H.castShadow=!0,this.chute.add(H);for(const O of[-1,1])for(const D of[-1,1]){const Q=_t(vt.cyl,Wt("#ddd",.8),[.008,1.3,.008],[O*.55,1.75,D*.3],this.chute);Q.rotation.z=-O*.4,Q.castShadow=!1}this.chute.visible=!1,this.root.add(this.chute);const U=new Map;this.root.traverse(O=>{const D=O;if(!D.isMesh)return;const Q=D.material;let Z=U.get(Q);Z||(Z=Q.clone(),Z._wasTransparent=Q.transparent,Z._baseOp=Q.opacity,U.set(Q,Z),this.allMats.push(Z)),D.material=Z}),this.setFace("idle")}setFace(t){this.face=t;const e=h=>{for(const u of[this.mouthSmile,this.mouthO,this.mouthFlat,this.mouthFrown])u.visible=u===h},i=this.def.head;let s=0,a=0,r=0,o=1;switch(t){case"happy":e(this.mouthSmile),s=-.1,a=.03;break;case"smug":e(this.mouthSmile),s=.15,r=.45;break;case"angry":e(this.mouthFrown),s=.45,a=-.04,r=.25;break;case"focus":e(this.mouthFlat),s=.2,r=.3;break;case"scared":e(this.mouthO),s=-.4,a=.06,o=.6;break;case"surprised":e(this.mouthO),s=-.2,a=.08,o=.8;break;case"hurt":e(this.mouthFrown),s=-.35,r=.6;break;case"dizzy":e(this.mouthO),r=.4,o=.5;break;case"sad":e(this.mouthFrown),s=-.45,r=.3;break;default:e(this.def.female?this.mouthSmile:this.mouthFlat);break}this.browL.rotation.z=-s,this.browR.rotation.z=s;const c=i*.1+i*.34+a*i*2;this.browL.position.y=c,this.browR.position.y=c,this._lid=r,this.pupilL.scale.setScalar(1),this.pupilR.scale.setScalar(1);const l=this.def.eyes==="big"?.26:this.def.eyes==="squint"?.19:.22;for(const h of[this.pupilL,this.pupilR])h.scale.set(i*l*.48*o,i*l*.55*o,i*l*.3)}setAnim(t){t!==this.anim&&(this.anim=t,this.animT=0)}setOpacity(t){if(!(Math.abs(t-this.opacity)<.01)){this.opacity=t;for(const e of this.allMats){const i=e.transparent;e.transparent=t<1||e._wasTransparent,e.opacity=e._baseOp*t,i!==e.transparent&&(e.needsUpdate=!0)}}}update(t,e,i){const s=this.def,a=s.gait;this.t+=t,this.animT+=t;const r=this.t,o=this.animT;this.facingSmooth+=(this.facing-this.facingSmooth)*Math.min(1,t*12);let c=this.facingSmooth*.95;const l={hipY:this.hipH,bodyRotZ:0,bodyRotX:0,torsoX:a.lean*.5,torsoZ:0,headX:0,headZ:0,headY:0,aL:.08,aR:-.08,aLx:0,aRx:0,fL:0,fR:0,lL:0,lR:0,sL:0,sR:0,legSpread:0},h=r*(this.anim==="run"?13:8.5)*a.speed;switch(this.anim){case"idle":{const p=Math.sin(r*2.2);l.hipY+=p*.008,l.torsoX+=p*.02,l.aL=.12+p*.03,l.aR=-.12-p*.03,l.headX=Math.sin(r*.7)*.05,l.headZ=Math.sin(r*.5)*.06,a.jitter&&(l.headZ+=Math.sin(r*17)*.05,l.torsoZ=Math.sin(r*13)*.04),s.id==="riza"&&(l.aLx=-.4,l.fL=-1.2,l.aRx=-.4,l.fR=-1.2),s.id==="kemal"&&(l.aLx=.6,l.fL=-.8,l.fR=-.5,l.aRx=-.3);break}case"walk":case"run":{const p=this.anim==="run",m=(p?.95:.6)*(.6+a.swing*.4),g=Math.sin(h),_=Math.cos(h);l.lL=g*m,l.lR=-g*m,l.sL=Math.max(0,-_)*m*1.2,l.sR=Math.max(0,_)*m*1.2,l.aLx=-g*m*.9*a.swing,l.aRx=g*m*.9*a.swing,l.fL=-.3-(p?.9:.2),l.fR=-.3-(p?.9:.2),l.hipY+=Math.abs(Math.sin(h))*.05*a.bounce*(p?1.6:1),l.torsoZ=Math.sin(h)*a.sway*.4,l.torsoX=a.lean+(p?.25:.05),l.headZ=-l.torsoZ*.6,a.jitter&&(l.headZ+=Math.sin(r*23)*.08);break}case"crouch":l.hipY=this.hipH*.6,l.lL=-1.1,l.lR=-.9,l.sL=2,l.sR=1.8,l.torsoX=.4,l.aLx=-.6,l.aRx=-.6,l.fL=-1.2,l.fR=-1.2;break;case"slide":l.hipY=this.hipH*.45,l.lL=-1.4,l.lR=-1.2,l.sL=.2,l.sR=.3,l.torsoX=-.7,l.aL=1.2,l.aR=-1.2;break;case"jump":l.lL=-.9,l.lR=-.4,l.sL=1.4,l.sR=.8,l.aL=1.8,l.aR=-1.8,l.torsoX=-.1;break;case"flip":{l.lL=-1.3,l.lR=-1.3,l.sL=2.1,l.sR=2.1,l.aLx=-1.2,l.aRx=-1.2,l.fL=-1.5,l.fR=-1.5,l.bodyRotX=-Math.min(1,o/.55)*Math.PI*2*(this.flipDir||1);break}case"fall":{l.aL=2.4+Math.sin(r*22)*.6,l.aR=-2.4-Math.sin(r*22+1)*.6,l.lL=Math.sin(r*18)*.8,l.lR=-Math.sin(r*18)*.8,l.sL=.6,l.sR=.6,l.headX=-.2;break}case"fly":l.lL=.2+Math.sin(r*6)*.15,l.lR=.1-Math.sin(r*6)*.15,l.sL=.5,l.sR=.6,l.aLx=-.9,l.aRx=-.9,l.fL=-.4,l.fR=-.4,l.torsoX=.25,l.headX=-.15;break;case"chute":l.aL=2.6,l.aR=-2.6,l.fL=.3,l.fR=-.3,l.lL=Math.sin(r*2)*.3,l.lR=-Math.sin(r*2)*.3,l.sL=.3,l.sR=.3;break;case"hang":l.aL=2.9,l.aR=-2.9,l.lL=Math.sin(r*3)*.2,l.lR=-Math.sin(r*3)*.2,l.torsoX=-.1,l.headX=.2,c=this.facingSmooth*1.4;break;case"climb":{const p=Math.sin(r*7*Math.max(.2,Math.min(1,Math.abs(i)/3+(e>.1?.5:0))));l.aL=2.6+p*.4,l.aR=-2.6+p*.4,l.lL=-.6-p*.5,l.lR=-.6+p*.5,l.sL=1,l.sR=1,c=3.14;break}case"swing":l.aL=2.8,l.aR=-2.8,l.lL=-.3,l.lR=.3,l.sL=.8,l.sR=.4;break;case"tumble":l.bodyRotX=r*14*(this.flipDir||1),l.aL=1.5,l.aR=-1.5,l.lL=.6,l.lR=-.6;break;case"down":l.hipY=.25,l.bodyRotX=-1.45,l.aL=1.4,l.aR=-1.4,l.lL=.2,l.lR=-.2,l.headX=-.2;break;case"getup":{const p=Math.min(1,o/.5);l.hipY=.25+(this.hipH-.25)*p,l.bodyRotX=-1.45*(1-p),l.lL=-.9*(1-p),l.sL=1.5*(1-p);break}case"hurt":l.torsoX=-.3,l.headX=-.3,l.aL=.9,l.aR=-.9;break;case"aim":{l.aRx=-Math.PI/2-this.aimAngle,l.fR=0,l.aR=-.1,l.aLx=-1.1,l.fL=-.9,l.headX=-this.aimAngle*.4,l.torsoX=.05,l.hipY+=Math.sin(r*2.2)*.006,c=this.facingSmooth*Math.PI/2*.85;break}case"swim":l.aL=2+Math.sin(r*5)*.8,l.aR=-2-Math.sin(r*5+1.5)*.8,l.lL=Math.sin(r*6)*.5,l.lR=-Math.sin(r*6)*.5;break;case"drown":l.aL=2.8+Math.sin(r*15)*.4,l.aR=-2.8-Math.sin(r*15)*.4,l.headX=-.4;break;case"dead":l.hipY=.2,l.bodyRotX=-1.5,l.aL=1.6,l.aR=-1.6;break;case"victory":this.victoryPose(l,r,o),c=Math.sin(r*.8)*.3;break;case"defeat":this.defeatPose(l,r,o),c=.2;break}this.root.rotation.y=c,this.body.position.y=l.hipY,this.body.rotation.x=l.bodyRotX,this.body.rotation.z=l.bodyRotZ,this.torso.rotation.x=l.torsoX,this.torso.rotation.z=l.torsoZ,this.head.rotation.x=l.headX,this.head.rotation.z=l.headZ,this.head.rotation.y=l.headY,this.armL.rotation.set(l.aLx,0,-l.aL),this.armR.rotation.set(l.aRx,0,-l.aR),this.foreL.rotation.x=l.fL,this.foreR.rotation.x=l.fR,this.legL.rotation.x=-l.lL,this.legR.rotation.x=-l.lR,this.legL.rotation.z=-l.legSpread,this.legR.rotation.z=l.legSpread,this.shinL.rotation.x=l.sL,this.shinR.rotation.x=l.sR,this.blink-=t;let d=this._lid||0;this.blink<0&&(d=1,this.blink<-.12&&(this.blink=2+Math.random()*3));const f=s.head,v=s.eyes==="big"?.26:s.eyes==="squint"?.19:.22;for(const p of[this.lidL,this.lidR])p.position.y=f*.1+f*v*(1.25-d*1.05);for(const p of this.flames)p.visible=this.jetpack.visible&&this.thrusting,p.scale.y=.4+Math.random()*.35}victoryPose(t,e,i){switch(this.def.victory){case"laugh":t.aLx=-.5,t.fL=-1.3,t.aRx=-.5,t.fR=-1.3,t.torsoX=-.2+Math.abs(Math.sin(e*9))*.15,t.headX=-.3,t.hipY+=Math.abs(Math.sin(e*9))*.03;break;case"fingerGuns":t.aRx=-1.5,t.aLx=-1.5,t.aL=.3,t.aR=-.3,t.torsoZ=Math.sin(e*4)*.1,t.hipY+=Math.sin(e*8)*.02;break;case"flex":t.aL=1.5,t.aR=-1.5,t.fL=-1.9-Math.sin(e*5)*.2,t.fR=-1.9-Math.sin(e*5)*.2,t.aLx=-.3,t.aRx=-.3,t.legSpread=.2;break;case"hairFlip":t.aR=-2.6,t.fR=-1.6,t.headZ=Math.sin(e*3)*.3,t.torsoZ=.15,t.aLx=.4;break;case"spin":this.root.rotation.y=e*9,t.aL=1.6,t.aR=-1.6,t.hipY+=Math.abs(Math.sin(e*9))*.1;break;case"rubHands":t.aLx=-1.2,t.aRx=-1.2,t.fL=-1+Math.sin(e*16)*.2,t.fR=-1-Math.sin(e*16)*.2,t.aL=-.35,t.aR=.35,t.torsoX=.2;break;case"dance":t.aL=1.4+Math.sin(e*8)*.8,t.aR=-1.4+Math.sin(e*8)*.8,t.lL=Math.sin(e*8)*.6,t.lR=-Math.sin(e*8)*.6,t.torsoZ=Math.sin(e*8)*.25,t.hipY+=Math.abs(Math.sin(e*8))*.08;break;case"vanish":t.aL=.3,t.aR=-.3,this.setOpacity(.35+.65*Math.abs(Math.cos(e*2)));break;case"tesbih":t.aLx=-1.3,t.fL=-.6+Math.sin(e*10)*.6,t.aRx=.5,t.fR=-.6,t.headX=-.15;break;case"money":t.aR=-2.4+Math.sin(e*10)*.5,t.aL=2.4-Math.sin(e*10+1)*.5,t.headX=-.2;break;case"thumbs":t.aRx=-1.4,t.aLx=-1.4,t.fR=-.2,t.fL=-.2,t.hipY+=Math.abs(Math.sin(e*6))*.12;break;default:t.aL=2.6,t.aR=-2.6;break}}defeatPose(t,e,i){switch(this.def.defeat){case"cry":t.aLx=-2.2,t.aRx=-2.2,t.fL=-1.4,t.fR=-1.4,t.headX=.4,t.torsoX=.3+Math.sin(e*12)*.04;break;case"facepalm":t.aRx=-2.4,t.fR=-1.9,t.headX=.45,t.torsoX=.2;break;case"kneel":t.hipY=this.hipH*.55,t.lL=-1.5,t.sL=1.6,t.lR=.3,t.sR=1.6,t.torsoX=.5,t.headX=.5,t.aL=.2,t.aR=-.2;break;case"collapse":t.hipY=.22,t.bodyRotX=1.45,t.aL=2.6,t.aR=-2.6;break;case"tantrum":t.aL=2.2+Math.sin(e*20)*.5,t.aR=-2.2-Math.sin(e*20)*.5,t.hipY+=Math.abs(Math.sin(e*10))*.08,t.lL=Math.sin(e*10)*.4;break}}dispose(){for(const t of this.allMats)t.dispose();this.root.traverse(t=>{const e=t;e.isMesh&&e.geometry&&!Object.values(vt).includes(e.geometry)&&e.geometry.dispose()})}}const lv=4.2,cv=7.2,_c=5,Oa=class Oa{constructor(t,e,i,s=0){this.def=t,this.team=e,this.hp=100,this.alive=!0,this.x=0,this.y=0,this.vx=0,this.vy=0,this.w=.7,this.h=1.55,this.onGround=!1,this.facing=1,this.state="normal",this.stateT=0,this.jetOn=!1,this.thrusting=!1,this.fuel=_c,this.chute=!1,this.chuteArmed=!1,this.shield=0,this.fallProtect=!1,this.superJump=!1,this.invisible=0,this.aiming=!1,this.ride=null,this.rope=null,this.hangY=0,this.hangDir=1,this.airT=0,this.flipT=0,this.highJumpAvail=!1,this.hurtT=0,this.stepT=0,this.inWater=!1,this.lastDamageBy=-1,this.turnDamage=0,this.lastHitTime=-10,this.crouch=!1,this.climbLad=null,this.climbCd=0,this.dropT=0,this.id=Oa.nextId++,this.model=new Th(t,s,i),this.shieldMesh=new dt(new si(1.15,24,16),new Ne({transparent:!0,depthWrite:!1,blending:Qi,uniforms:{uT:{value:0},uC:{value:new Et(.3,.9,1.6)}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vV=normalize(-mv.xyz); vP=position; gl_Position=projectionMatrix*mv; }",fragmentShader:`varying vec3 vN; varying vec3 vV; varying vec3 vP; uniform float uT; uniform vec3 uC;
        void main(){ float f = pow(1.0-abs(dot(vN,vV)), 2.2); float hex = step(0.92, fract(vP.y*6.0+uT)) * 0.3; gl_FragColor = vec4(uC*(f+hex+0.05), f*0.9+0.08); }`})),this.shieldMesh.position.y=.8,this.shieldMesh.visible=!1,this.model.root.add(this.shieldMesh)}get cx(){return this.x}get cy(){return this.y+this.h*.5}get headY(){return this.y+this.h}get busy(){return this.state==="tumble"||this.state==="down"||this.state==="getup"}collides(t,e,i,s=this.h,a=this.y){return this.dropT>0&&(a=-1),t.terrain.boxSolidChar(e-this.w/2,i,e+this.w/2,i+s,a)}exitLadderTop(t){for(const e of[this.facing,-this.facing])for(let i=.4;i<=1.8;i+=.1){const s=this.x+e*i;for(let a=-.6;a<=1.4;a+=.05){const r=this.y-a,o=this.climbLad;if(!(o&&s>o.x0-.05&&s<o.x1+.05)&&!this.collides(t,s,r)&&this.collides(t,s,r-.08)&&t.terrain.solidAt(s,r-.1)){if(this.collides(t,(this.x+s)/2,Math.max(r,this.y)+.05))break;this.x=s,this.y=r,this.vy=0,this.vx=0,this.facing=e,this.onGround=!0,this.climbCd=.35;return}}}}resetTurn(t){this.fuel=_c,this.jetOn=!1,this.superJump=!1,t&&(this.fuel=999)}knock(t,e){if(!this.alive)return;const i=this.shield>0?.45:1;this.vx+=t*i,this.vy+=e*i,this.rope=null,this.chute=!1,Math.hypot(t,e)*i>4&&(this.state="tumble",this.stateT=0,this.onGround=!1,this.model.flipDir=t*this.facing>0?-1:1,this.ride=null)}inLadder(t){for(const e of t.map.ladders)if(this.x>e.x0&&this.x<e.x1&&this.y+.2>=e.y0&&this.y<e.y1)return e;return null}update(t,e,i){this.stateT+=t,this.hurtT-=t,this.flipT-=t,this.dropT>0&&(this.dropT-=t),this.climbCd>0&&(this.climbCd-=t);const s=i.terrain,a=qi*i.gravityMul;if(!this.alive){this.state==="drowned"?(this.vy=-1.2,this.y+=this.vy*t):(this.vy-=a*t,this.moveY(i,this.vy*t),this.vx*=.9,this.moveX(i,this.vx*t));return}if(this.state==="victory"||this.state==="defeat"){this.vx=0,this.vy-=a*t,this.moveY(i,this.vy*t);return}const r=i.waterLevel;if(r>this.y+this.h*.9){this.drown(i);return}const o=r>this.y+.3;if(o&&!this.inWater&&Math.abs(this.vy)>3&&(i.particles.splash(this.x,r,18),q.play("splash",.6)),this.inWater=o,(this.x<-6||this.x>$t+6)&&this.y<r+3){this.drown(i);return}if(this.ride){const m=this.ride,g=m.y+m.h/2;Math.abs(this.x-m.x)<m.w/2+this.w*.3&&Math.abs(this.y-g)<.3&&this.vy<=.5?(this.moveX(i,m.vx*t),this.y=g,m.vy>0&&this.collides(i,this.x,this.y)&&(this.y=g)):this.ride=null}const c=this.onGround;switch(this.onGround=this.ride!==null||this.collides(i,this.x,this.y-.06),this.onGround?(this.airT=0,this.chute=!1):this.airT+=t,this.state){case"climb":{const m=this.inLadder(i);if(!m){this.state="normal",e.my>0&&(this.vy=4,this.exitLadderTop(i));break}this.climbLad=m;const g=(m.x0+m.x1)/2;if(this.vx=e.mx!==0?e.mx*2.5:Ie((g-this.x)*8,-3,3),this.vy=e.my*4.2,e.mx!==0&&(this.facing=e.mx>0?1:-1),e.jump&&(this.state="normal",this.vy=7,this.vx=this.facing*4,q.play("jump")),this.moveX(i,this.vx*t),this.state==="climb"&&(this.x=Ie(this.x,m.x0,m.x1)),this.moveY(i,this.vy*t)&&this.vy>0&&this.state==="climb"){let b=!1;for(const y of[this.x,g]){for(let A=.1;A<=1.05&&!b;A+=.05)!this.collides(i,y,this.y+A)&&this.y+A<m.y1&&(this.x=y,this.y+=A,b=!0);if(b)break}}if(this.state==="climb"&&e.my>0&&this.y>m.y1-.45){const b=this.x,y=this.y;this.exitLadderTop(i),(this.x!==b||this.y!==y)&&(this.state="normal")}return this.onGround&&e.my<0&&(this.state="normal"),this.post(t,i)}case"hang":{if(this.vx=0,this.vy=0,e.my>.5||e.jump){const m=this.x+this.hangDir*(this.w+.15);this.collides(i,m,this.hangY+.02)?this.state="normal":(this.x=m,this.y=this.hangY+.02,this.state="normal",q.play("jump",.6))}else(e.my<-.5||this.stateT>8)&&(this.state="normal",this.y-=.1);return this.post(t,i)}case"rope":{const m=this.rope;this.vy-=a*t,this.vx+=e.mx*13*t,e.my!==0&&(m.len=Ie(m.len-e.my*6*t,1.5,28)),this.vx*=Math.exp(-.25*t),this.vy*=Math.exp(-.25*t);let g=this.x+this.vx*t,_=this.cy+this.vy*t;const b=g-m.ax,y=_-m.ay,A=Math.hypot(b,y);if(A>m.len){g=m.ax+b/A*m.len,_=m.ay+y/A*m.len;const T=b/A,x=y/A,M=this.vx*T+this.vy*x;M>0&&(this.vx-=M*T,this.vy-=M*x)}const R=g-this.x,S=_-this.cy;return this.moveX(i,R),this.moveY(i,S),this.vx!==0&&(this.facing=this.vx>0?1:-1),e.jump&&(this.rope=null,this.state="normal",this.vy+=4,q.play("jump")),this.post(t,i)}case"tumble":{this.vy-=a*t,this.vx*=Math.exp(-.3*t),this.moveX(i,this.vx*t)&&(this.vx*=-.45,i.particles.puff(this.x,this.cy,3,{size:.4,speed:1}));const g=-this.vy;return this.moveY(i,this.vy*t)&&g>0&&(this.fallDamage(i,g),g>7?(this.vy=g*.32,this.vx*=.65,q.play("land",.8),i.particles.puff(this.x,this.y,4,{size:.5,speed:1.5})):(this.vy=0,this.vx*=.5)),this.onGround&&Math.abs(this.vx)<1.2&&Math.abs(this.vy)<1.2&&this.stateT>.25&&(this.state="down",this.stateT=0,this.vx=0),this.stateT>6&&(this.state="normal"),this.post(t,i)}case"down":return this.vx*=.8,this.vy-=a*t,this.moveY(i,this.vy*t)&&(this.vy=0),this.stateT>.7&&(this.state="getup",this.stateT=0),this.post(t,i);case"getup":return this.vy-=a*t,this.moveY(i,this.vy*t)&&(this.vy=0),this.stateT>.5&&(this.state="normal",this.stateT=0),this.post(t,i);case"slide":return this.vx*=Math.exp(-2.2*t),this.vy-=a*t,this.moveX(i,this.vx*t)&&(this.vx=0),this.moveY(i,this.vy*t)&&(this.vy=0),(this.stateT>.6||Math.abs(this.vx)<1.5)&&(this.state="normal",this.h=1.55,this.collides(i,this.x,this.y)&&(this.h=1)),this.post(t,i)}const l=this.def.gait.speed,h=this.onGround&&e.my<-.5&&Math.abs(e.mx)<.3;if(h&&this.ride===null&&this.state==="normal"){const m=Math.floor((this.y-.05)/j);[this.x-this.w*.3,this.x,this.x+this.w*.3].some(_=>s.getCell(Math.floor(_/j),m)===ot.Stair)&&!this.inLadder(i)&&(this.dropT=.22,this.onGround=!1)}this.crouch=h;const u=h?1.05:1.55;u>this.h&&this.collides(i,this.x,this.y,u)||(this.h=u);const d=this.inLadder(i);if(d&&this.climbCd<=0&&Math.abs(e.my)>.5&&!(this.onGround&&e.my<0&&this.y<=d.y0+.1)&&!this.jetOn)return this.state="climb",this.vx=0,this.vy=0,this.chute=!1,this.post(t,i);this.chuteArmed&&!this.onGround&&this.vy<-7&&(this.chute=!0,this.chuteArmed=!1,q.play("flip",.6));const f=this.onGround&&s.getCell(Math.floor(this.x/j),Math.floor((this.y-.1)/j))===11;if(this.onGround){const m=e.mx*(e.run?cv:lv)*l*(o?.55:1)*(this.crouch?0:1);if(Math.abs(e.mx)>.1?(this.vx+=Ie(m-this.vx,-(f?6:45)*t,(f?6:45)*t),this.facing=e.mx>0?1:-1):this.vx*=Math.exp(-(f?.8:14)*t),e.run&&e.my<-.5&&Math.abs(this.vx)>4.5&&(this.state="slide",this.stateT=0,this.h=1,this.vx*=1.3,q.play("flip",.5)),e.jump){const g=this.superJump?1.45:1;Math.abs(this.vx)>5.5?(this.vy=11.5*g,this.vx=this.facing*8,this.flipT=.55,this.model.flipDir=1,q.play("flip")):(this.vy=11*g,this.vx=this.facing*5.2),this.onGround=!1,this.ride=null,this.highJumpAvail=!0,q.play("jump",1,this.def.voice)}else if(e.flip){const g=this.superJump?1.4:1;this.vy=14.5*g,this.vx=-this.facing*2.6,this.flipT=.6,this.model.flipDir=-1,this.onGround=!1,this.ride=null,this.highJumpAvail=!1,q.play("flip")}}else Math.abs(e.mx)>.1&&(this.vx=Ie(this.vx+e.mx*9*t,-7.5,7.5),this.facing=e.mx>0?1:-1),e.jump&&this.highJumpAvail&&this.airT<.3&&this.vy>0&&(this.vy=15*(this.superJump?1.3:1),this.highJumpAvail=!1,this.flipT=.5,this.model.flipDir=-1,q.play("flip"));if(this.thrusting=!1,this.jetOn&&e.jet&&this.fuel>0?(this.thrusting=!0,this.vy+=a*2.05*t,this.vy>9.5&&(this.vy=9.5),this.vx=Ie(this.vx+e.mx*18*t,-9,9),Math.abs(e.mx)<.1&&(this.vx*=Math.exp(-1.5*t)),this.fuel=Math.max(0,this.fuel-t),this.onGround=!1,this.ride=null,i.particles.flame(this.x-this.facing*.32,this.y+.75,-this.facing*.5,-7,.45),Math.random()<.5&&i.particles.puff(this.x-this.facing*.3,this.y+.5,1,{size:.35,speed:.8,life:1.2,up:-2,color:[.85,.82,.86],a:.5})):this.jetOn&&!this.onGround&&(this.vx=Ie(this.vx+e.mx*10*t,-9,9)),this.chute&&!this.onGround?(this.vy-=a*t,this.vy<-2.4&&(this.vy+=(-2.4-this.vy)*Math.min(1,t*8)),this.vx+=(i.wind*.9+e.mx*4-this.vx)*Math.min(1,t*2)):this.vy-=a*t,o&&(this.vy*=Math.exp(-3*t),(e.jump||e.my>.5)&&(this.vy=Math.max(this.vy,3.5))),this.vy=Math.max(this.vy,-42),!this.onGround&&this.vy<1.5&&!this.jetOn&&!this.chute&&e.mx*this.facing>.3){const m=this.x+this.facing*(this.w/2+.14);if(s.solidAt(m,this.y+1.2)&&!s.solidAt(m,this.y+1.95)&&!s.solidAt(m,this.y+2.6)){let g=this.y+1.95;for(;g>this.y+.9&&!s.solidAt(m,g-.01);)g-=j*.5;if(g=Math.ceil(g/j)*j,!this.collides(i,this.x,g-1.45))return this.state="hang",this.stateT=0,this.hangY=g,this.hangDir=this.facing,this.y=g-1.45,this.vx=0,this.vy=0,q.play("land",.4),this.post(t,i)}}const v=-this.vy;this.moveX(i,this.vx*t)&&(this.onGround?this.vx=0:this.vx*=.2),this.moveY(i,this.vy*t)&&(v>0&&(this.fallDamage(i,v),v>6&&(q.play("land",Math.min(1,v/20)),i.particles.puff(this.x,this.y,3,{size:.35,speed:1,color:[.7,.65,.6]})),v>24&&this.alive&&(this.state="down",this.stateT=0)),this.vy=0);for(const m of i.map.platforms){const g=m.y+m.h/2;this.vy<=0&&Math.abs(this.x-m.x)<m.w/2+this.w*.3&&this.y<=g&&this.y-this.vy*t>=g-.35&&(v>0&&this.fallDamage(i,v),this.y=g,this.vy=0,this.ride=m,this.onGround=!0)}if(c&&!this.onGround&&this.vy<=0&&!this.thrusting){for(let m=.05;m<=.55;m+=.05)if(this.collides(i,this.x,this.y-m-.02)){this.y-=m,this.onGround=!0;break}}for(const m of i.map.pads)m.cooldown-=t,m.alive&&m.cooldown<=0&&Math.abs(this.x-m.x)<1&&this.y>=m.y-.1&&this.y<m.y+.4&&this.vy<=.1&&(this.vy=m.power,this.onGround=!1,this.flipT=.55,this.model.flipDir=this.facing,m.cooldown=.4,this.ride=null,q.play("boing"),i.particles.sparks(m.x,m.y+.2,10,{color:[.4,2,2.5],speed:6}));this.onGround&&Math.abs(this.vx)>1&&(this.stepT-=t*Math.abs(this.vx),this.stepT<0&&(this.stepT=2.2,q.play("step",.6,.8+Math.random()*.4))),this.post(t,i)}fallDamage(t,e){if(e>18.5&&!this.fallProtect&&!this.inWater){const i=Math.round((e-18.5)*2.6);i>0&&t.damage(this,{amount:i,kind:"fall"})}}drown(t){this.alive&&(this.alive=!1,this.state="drowned",this.hp=0,this.jetOn=!1,this.rope=null,t.particles.splash(this.x,t.waterLevel,30,1.2),q.play("splash"),q.play("drown"),t.onDrown(this))}moveX(t,e){if(e===0)return!1;const i=Math.ceil(Math.abs(e)/.08),s=e/i;for(let a=0;a<i;a++){const r=this.x+s,o=this.y+(this.onGround?.5:0);if(!this.collides(t,r,this.y,this.h,o)){this.x=r;continue}let c=!1;if(this.onGround||this.state==="climb"||this.state==="normal")for(const l of[.25,.5,.6]){if(!this.onGround&&l>.25)break;if(!this.collides(t,r,this.y+l,this.h,this.y+l)){this.x=r,this.y+=l,c=!0;break}}if(!c)return!0}return!1}moveY(t,e){if(e===0)return!1;const i=Math.ceil(Math.abs(e)/.08),s=e/i;for(let a=0;a<i;a++){const r=this.y+s;if(!this.collides(t,this.x,r)){this.y=r;continue}if(s<0){const o=(Math.floor(r/j)+1)*j;o<=this.y+.001&&!this.collides(t,this.x,o)&&(this.y=o),this.onGround=!0}else this.vy=Math.min(0,this.vy);return!0}return!1}post(t,e){if(this.collides(e,this.x,this.y)){for(let i=1;i<24;i++)if(!this.collides(e,this.x,this.y+i*j)){this.y+=i*j;break}}}hurtFlash(){this.hurtT=.6}syncModel(t,e){const i=this.model;i.root.position.set(this.x,this.y,0),i.facing=this.facing,i.jetpack.visible=this.jetOn&&this.alive,i.thrusting=this.thrusting,i.chute.visible=this.chute&&this.alive&&!this.onGround,this.shieldMesh.visible=this.shield>0&&this.alive,this.shieldMesh.material.uniforms.uT.value=e,i.setOpacity(this.invisible>0&&this.alive?.28:1);let s="idle",a=this.hp<30?"sad":"idle";const r=Math.abs(this.vx);if(!this.alive)s=this.state==="drowned"?"drown":"dead",a="dizzy";else switch(this.state){case"victory":s="victory",a="happy";break;case"defeat":s="defeat",a="sad";break;case"climb":s="climb";break;case"hang":s="hang",a="scared";break;case"rope":s="swing",a="happy";break;case"tumble":s="tumble",a="dizzy";break;case"down":s="down",a="dizzy";break;case"getup":s="getup",a="hurt";break;case"slide":s="slide",a="happy";break;default:this.inWater&&!this.onGround?(s="swim",a="scared"):this.onGround?this.crouch?s="crouch":this.aiming&&r<.6?(s="aim",a="focus"):r>5.5?s="run":r>.4&&(s="walk"):this.thrusting?(s="fly",a="happy"):this.chute?(s="chute",a="smug"):this.flipT>0?(s="flip",a="happy"):this.vy<-10?(s="fall",a="scared"):(s="jump",a="surprised")}this.hurtT>0&&this.alive&&this.state==="normal"&&(a="hurt"),i.setAnim(s),i.face!==a&&i.setFace(a),i.update(t,r,this.vy)}};Oa.nextId=0;let xo=Oa;const _i=n=>({start:["Mahalle bizim kardeşim!"],hit:["Ahh!"],kill:["Bu iş burada bitmez!"],water:["Dayı, su geliyor!"],win:["Yanlış mahalleye geldiniz!"],lose:["Ben sana güvenmiştim!"],friendly:["Ulan bizimkini düşürdün!"],...n}),bi=[{id:"riza",name:"Baba Rıza",title:"Ailenin Babası",head:.46,bodyW:.42,bodyH:.5,belly:.36,leg:.36,arm:.42,shoulder:.4,skin:"#e0a882",hair:"sides",hairColor:"#3a3030",hat:"fedora",hatColor:"#1c1c24",mustache:"thick",beard:"none",brows:1.4,eyes:"normal",costumes:[{jacket:"#1d2233",shirt:"#f2efe8",pants:"#1d2233",tie:"#8a1a22",stripes:!0,shoes:"#111",accent:"#d4a83a"},{jacket:"#3a1a1e",shirt:"#111",pants:"#2a1416",tie:"#d4a83a",stripes:!0,shoes:"#2a1a10",accent:"#d4a83a"}],acc:["chain","cigar","rings"],gait:{speed:.85,bounce:.6,swing:.6,sway:.12,lean:-.08,jitter:0},victory:"laugh",defeat:"facepalm",voice:.7,lines:_i({start:["Sen benim kim olduğumu biliyor musun?","Çocuklar, iş başına!"],kill:["Saygısızlığın bedeli bu!"],win:["Taht benim, şehir benim!"],lose:["Bu iş burada bitmez!"]})},{id:"cemal",name:"Jilet Cemal",title:"Karizma Abidesi",head:.42,bodyW:.32,bodyH:.5,belly:0,leg:.48,arm:.44,shoulder:.36,skin:"#d9a07a",hair:"slick",hairColor:"#101014",hat:"none",mustache:"none",beard:"stubble",brows:1.1,eyes:"normal",glasses:"none",costumes:[{jacket:"#151518",shirt:"#7a1a20",pants:"#22252c",shoes:"#0a0a0a",accent:"#c0c0c0",leather:!0},{jacket:"#5a3420",shirt:"#eee",pants:"#1a1a1a",shoes:"#3a2010",accent:"#d4a83a",leather:!0}],acc:["chain","rings"],gait:{speed:1.05,bounce:.4,swing:.9,sway:.18,lean:.05,jitter:0},victory:"fingerGuns",defeat:"kneel",voice:1,lines:_i({start:["Saçım bozulmasın yeter.","Jilet gibi keserim!"],kill:["Karizmayı çizdirmem."],win:["Stil sonsuzdur, kardeşim."]})},{id:"vedat",name:"Ayı Vedat",title:"Koruma",head:.4,bodyW:.55,bodyH:.58,belly:.1,leg:.4,arm:.52,shoulder:.58,skin:"#c98d6a",hair:"bald",hairColor:"#222",hat:"none",mustache:"none",beard:"full",brows:1.8,eyes:"normal",glasses:"dark",costumes:[{jacket:"#101012",shirt:"#fff",pants:"#101012",tie:"#101012",shoes:"#000",accent:"#888"},{jacket:"#2a2f38",shirt:"#000",pants:"#2a2f38",tie:"#c0392b",shoes:"#000",accent:"#888"}],acc:["earpiece"],gait:{speed:.8,bounce:.9,swing:.5,sway:.2,lean:.12,jitter:0},victory:"flex",defeat:"collapse",voice:.55,lines:_i({start:["Patron emretti.","Ezerim!"],kill:["Sıradaki!"],win:["Kimse geçemez."]})},{id:"asya",name:"Kraliçe Asya",title:"Soğukkanlı Lider",female:!0,lips:"#b0102a",head:.42,bodyW:.3,bodyH:.5,belly:0,leg:.5,arm:.42,shoulder:.33,skin:"#f0c4a4",hair:"bob",hairColor:"#2a0e10",hat:"none",mustache:"none",beard:"none",brows:.8,eyes:"big",costumes:[{jacket:"#b3121f",shirt:"#111",pants:"#b3121f",shoes:"#111",accent:"#e0b84a"},{jacket:"#f2f2f2",shirt:"#b3121f",pants:"#f2f2f2",shoes:"#b3121f",accent:"#e0b84a"}],acc:["earrings","rings"],gait:{speed:1,bounce:.3,swing:.6,sway:.3,lean:0,jitter:0},victory:"hairFlip",defeat:"tantrum",voice:1.5,lines:_i({start:["Taht benimdir.","Bekletmeyi sevmem."],kill:["Elveda tatlım."],win:["Kraliçe her zaman kazanır."],friendly:["Kimin tarafındasın sen?"]})},{id:"sahin",name:"Deli Şahin",title:"Kontrolsüz Güç",head:.44,bodyW:.33,bodyH:.48,belly:0,leg:.44,arm:.45,shoulder:.36,skin:"#e3a985",hair:"spiky",hairColor:"#3a2416",hat:"none",mustache:"thin",beard:"stubble",brows:1.6,eyes:"big",costumes:[{jacket:"#c46a1a",shirt:"#f0e6c8",pants:"#3a3a42",shoes:"#5a3a1a",accent:"#d4a83a"},{jacket:"#2a6a3a",shirt:"#111",pants:"#2a2a2a",shoes:"#111",accent:"#c0392b"}],acc:["chain"],gait:{speed:1.15,bounce:1,swing:1.2,sway:.1,lean:.15,jitter:1},victory:"spin",defeat:"tantrum",voice:1.25,lines:_i({start:["Kim lan o?!","Deli derler bana!"],kill:["HAHAHA! Sıradaki!"],win:["Delilik kazandı!"],lose:["Bu oyun hileli!"]})},{id:"sefa",name:"Çakal Sefa",title:"Kurnaz Tilki",head:.4,bodyW:.26,bodyH:.54,belly:0,leg:.52,arm:.46,shoulder:.3,skin:"#d6a47c",hair:"short",hairColor:"#2a2018",hat:"flatcap",hatColor:"#5a4a3a",mustache:"thin",beard:"none",brows:.9,eyes:"squint",costumes:[{jacket:"#6a4a2a",shirt:"#e8dcc0",pants:"#3a3028",shoes:"#2a1a10",accent:"#e0b84a"},{jacket:"#3a3a52",shirt:"#c0392b",pants:"#2a2a3a",shoes:"#111",accent:"#e0b84a"}],acc:["goldTooth","rings"],gait:{speed:1.05,bounce:.3,swing:.5,sway:.25,lean:.2,jitter:0},victory:"rubHands",defeat:"kneel",voice:1.15,lines:_i({start:["Hehe, plan hazır.","Arkandan dolaşırım."],kill:["Çakal hiç uyumaz!"],win:["Akıl her zaman kazanır."]})},{id:"bilo",name:"Keko Bilo",title:"Mahallenin Neşesi",head:.45,bodyW:.34,bodyH:.46,belly:.08,leg:.42,arm:.42,shoulder:.35,skin:"#e6b08a",hair:"short",hairColor:"#111",hat:"capBack",hatColor:"#e0e0e0",mustache:"thin",beard:"none",brows:1,eyes:"normal",glasses:"color",costumes:[{jacket:"#1fb5b0",shirt:"#fff",pants:"#1fb5b0",shoes:"#fff",accent:"#fff",track:!0},{jacket:"#8a1ab0",shirt:"#ffe03a",pants:"#8a1ab0",shoes:"#ffe03a",accent:"#ffe03a",track:!0}],acc:["chain"],gait:{speed:1.1,bounce:1.3,swing:1.1,sway:.35,lean:-.05,jitter:0},victory:"dance",defeat:"cry",voice:1.3,lines:_i({start:["Naber kanka!","Bu iş bende moruk!"],kill:["Oha! Gitti!"],win:["Mahalle bizim kardeşim!"],lose:["Kanka niye böyle oldu?"]})},{id:"hayalet",name:"Hayalet",title:"Gölgelerin Adamı",head:.42,bodyW:.3,bodyH:.52,belly:0,leg:.48,arm:.44,shoulder:.33,skin:"#b08870",hair:"hood",hairColor:"#0c0c10",hat:"none",mustache:"none",beard:"none",brows:1,eyes:"glow",costumes:[{jacket:"#121218",shirt:"#121218",pants:"#18181e",shoes:"#0a0a0a",accent:"#40e0ff",hoodie:!0},{jacket:"#2a1240",shirt:"#2a1240",pants:"#18101e",shoes:"#0a0a0a",accent:"#ff40a0",hoodie:!0}],acc:["gloves"],gait:{speed:1,bounce:.1,swing:.3,sway:.05,lean:.1,jitter:0},victory:"vanish",defeat:"collapse",voice:.85,lines:_i({start:["...","Beni göremezsin."],kill:["Sessizce."],win:["Gölgeler kazandı."],hit:["Hıh."]})},{id:"kemal",name:"Dayı Kemal",title:"Mahalle Büyüğü",head:.44,bodyW:.36,bodyH:.48,belly:.2,leg:.38,arm:.42,shoulder:.36,skin:"#d8a888",hair:"sides",hairColor:"#e8e8e8",hat:"none",mustache:"white",beard:"none",brows:1.5,eyes:"squint",costumes:[{jacket:"#4a4a40",shirt:"#e8e0d0",pants:"#3a3a34",shoes:"#2a1a10",accent:"#8a6a3a",vest:!0},{jacket:"#3a2a1a",shirt:"#fff",pants:"#2a2a2a",shoes:"#111",accent:"#8a6a3a",vest:!0}],acc:["tesbih"],gait:{speed:.8,bounce:.3,swing:.3,sway:.15,lean:.12,jitter:0},victory:"tesbih",defeat:"facepalm",voice:.75,lines:_i({start:["Çayı koy, geliyorum!","Gençler, sakin olun."],kill:["Büyüğe saygı!"],win:["Mahallenin büyüğü belli."],water:["Evlat, su geliyor!"]})},{id:"baron",name:"Baron",title:"Para Babası",head:.43,bodyW:.38,bodyH:.5,belly:.18,leg:.42,arm:.43,shoulder:.38,skin:"#e4b090",hair:"slick",hairColor:"#c8c0b0",hat:"none",mustache:"thin",beard:"none",brows:1,eyes:"normal",glasses:"gold",costumes:[{jacket:"#f4f2ec",shirt:"#1a1a1a",pants:"#f4f2ec",tie:"#d4a83a",shoes:"#f4f2ec",accent:"#e0b84a"},{jacket:"#d4a83a",shirt:"#111",pants:"#111",tie:"#111",shoes:"#111",accent:"#fff"}],acc:["watch","rings","chain"],gait:{speed:.9,bounce:.4,swing:.4,sway:.2,lean:-.12,jitter:0},victory:"money",defeat:"cry",voice:.9,lines:_i({start:["Para her kapıyı açar.","Fiyatını söyle."],kill:["Bahşişini aldın."],win:["Şehir satılıktı, ben aldım."]})},{id:"zumrut",name:"Zümrüt",title:"Yeşil Tehlike",female:!0,lips:"#a0204a",head:.42,bodyW:.3,bodyH:.5,belly:0,leg:.5,arm:.42,shoulder:.33,skin:"#e8b898",hair:"pony",hairColor:"#4a2a14",hat:"none",mustache:"none",beard:"none",brows:.8,eyes:"big",costumes:[{jacket:"#127a4a",shirt:"#0a2a1a",pants:"#0e5a38",shoes:"#0a2a1a",accent:"#40e090"},{jacket:"#0a2a1a",shirt:"#40e090",pants:"#0a2a1a",shoes:"#40e090",accent:"#d4a83a"}],acc:["earrings","watch"],gait:{speed:1.05,bounce:.4,swing:.7,sway:.25,lean:.05,jitter:0},victory:"hairFlip",defeat:"kneel",voice:1.4,lines:_i({start:["Hazırım.","Yeşil ışık yandı."],kill:["Zümrüt parlar, sen sönersin."],win:["Kazanmak yakışıyor bana."]})},{id:"ali",name:"Turbo Ali",title:"Modifiye Kralı",head:.44,bodyW:.33,bodyH:.47,belly:0,leg:.45,arm:.44,shoulder:.36,skin:"#dca07a",hair:"short",hairColor:"#1a1a1a",hat:"cap",hatColor:"#c0392b",mustache:"none",beard:"stubble",brows:1.1,eyes:"big",costumes:[{jacket:"#c0182a",shirt:"#111",pants:"#1a1a1a",shoes:"#fff",accent:"#ffe03a"},{jacket:"#1a3aaa",shirt:"#fff",pants:"#1a1a1a",shoes:"#fff",accent:"#ffe03a"}],acc:["gloves","watch"],gait:{speed:1.25,bounce:.8,swing:1,sway:.1,lean:.2,jitter:0},victory:"thumbs",defeat:"tantrum",voice:1.2,lines:_i({start:["Gaza basıyorum!","Vınnn!"],kill:["Sollayıp geçtim!"],win:["Turbo devrede!"]})}],Ga=n=>bi.find(t=>t.id===n)||bi[0],gn=[{name:"Turkuaz Aile",color:"#2fd0c8",colorHex:3133640,emblem:"T"},{name:"Bordo Aile",color:"#e0304a",colorHex:14692426,emblem:"B"},{name:"Altın Aile",color:"#f0c040",colorHex:15777856,emblem:"A"},{name:"Mor Aile",color:"#a070ff",colorHex:10514687,emblem:"M"}],Ln={mx:0,my:0,run:!1,jump:!1,flip:!1,jet:!1},Mc=n=>new Se({color:new Et(...n),toneMapped:!1}),Ci=(n={})=>new _e({vertexColors:!0,roughness:.6,...n});function $e(n){const t=new ve;switch(t.userData.fx=n,n){case"energy":{t.add(new dt(new si(.28,14,10),Mc([1.5,3.2,3.6])));const e=new dt(new si(.45,14,10),new Se({color:new Et(.3,1.4,1.8),transparent:!0,opacity:.35,toneMapped:!1,depthWrite:!1,blending:Qi}));t.add(e);break}case"ball":{const e=new dt(new si(.42,18,12),new _e({color:15220778,roughness:.35}));e.castShadow=!0,t.add(e);const i=new dt(new In(.42,.06,6,20),new _e({color:16769120,roughness:.4}));t.add(i);break}case"meteor":{const e=new dt(new Ho(.6,1),new _e({color:4861984,roughness:.9,emissive:16728080,emissiveIntensity:.6}));e.castShadow=!0,t.add(e);break}case"blackhole":{t.add(new dt(new si(.35,16,12),new Se({color:0})));const e=new dt(new In(.6,.1,8,28),Mc([2.2,.6,3]));e.name="ring",t.add(e);break}case"bag":{t.add(new dt(Bt([[Ee(.38,10),"#c8a050",[0,0,0]],[kt(.12,.18,.2,8),"#a08030",[0,.38,0]],[K(.26,.04,.02),"#2a8a3a",[0,0,.38]]]),Ci()));break}case"cash":{const e=new dt(Bt([[K(.5,.25,.25),"#3aa04a"],[K(.14,.27,.27),"#e8e0a0"]]),Ci());e.castShadow=!0,t.add(e);break}case"gull":{const e=Bt([[K(.9,.3,.3),"#f4f4f4"],[Ee(.2,8),"#f4f4f4",[.5,.08,0]],[K(.22,.07,.07),"#f0a020",[.72,.05,0]],[K(.4,.05,1.5),"#e0e0e8",[0,.15,0]],[K(.2,.06,.3),"#333",[-.05,.16,.78]],[K(.2,.06,.3),"#333",[-.05,.16,-.78]],[Ee(.12,6),"#222",[-.2,-.25,0]]]),i=new dt(e,Ci());i.castShadow=!0,t.add(i);break}case"minibus":{const e=Bt([[K(2.2,1,1.2),"#111216",[0,.75,0]],[K(1.5,.5,1.15),"#14161c",[-.2,1.45,0]],[K(1.4,.38,1.22),"#5a7090",[-.2,1.45,0]],[K(.05,.3,.9),"#ffe080",[1.11,.85,0]],[kt(.25,.25,.2,10),"#222",[-.7,.25,.55],[Math.PI/2,0,0]],[kt(.25,.25,.2,10),"#222",[.7,.25,.55],[Math.PI/2,0,0]],[kt(.25,.25,.2,10),"#222",[-.7,.25,-.55],[Math.PI/2,0,0]],[kt(.25,.25,.2,10),"#222",[.7,.25,-.55],[Math.PI/2,0,0]],[K(2.25,.08,1.25),"#d4a83a",[0,1,0]]]),i=new dt(e,Ci({metalness:.4,roughness:.35}));i.castShadow=!0,t.add(i);break}case"glove":{const e=new dt(Bt([[Ee(.42,12),"#d01818",[0,0,0]],[Ee(.2,8),"#d01818",[.1,.25,.25]],[kt(.2,.22,.3,10),"#f4f0e8",[-.4,0,0],[0,0,Math.PI/2]]]),Ci({roughness:.3}));e.castShadow=!0,t.add(e);break}case"hand":{const e=new dt(Bt([[K(.7,.9,.2),"#e0a882"],[K(.18,.5,.18),"#e0a882",[.45,.1,0]],[K(.7,.25,.25),"#1d2233",[-.1,-.55,0]]]),Ci());e.castShadow=!0,t.add(e);break}case"crate":{const e=new dt(Bt([[K(1,1,1),"#2a1a12",[0,.5,0]],[K(1.04,.14,1.04),"#d4a83a",[0,.95,0]],[K(1.04,.14,1.04),"#d4a83a",[0,.05,0]],[K(.14,1,1.04),"#d4a83a",[.45,.5,0]],[K(.14,1,1.04),"#d4a83a",[-.45,.5,0]],[K(.4,.4,.02),"#e0e0e0",[0,.5,.52]]]),Ci({metalness:.3,roughness:.4}));e.castShadow=!0,t.add(e);break}case"healthCrate":{const e=new dt(Bt([[K(1,.9,.8),"#f4f4f4",[0,.45,0]],[K(.6,.18,.02),"#e02020",[0,.45,.41]],[K(.18,.6,.02),"#e02020",[0,.45,.41]],[K(.5,.1,.1),"#888",[0,.95,0]]]),Ci());e.castShadow=!0,t.add(e);break}case"chute":{const e=new dt(new si(1,12,5,0,Math.PI*2,0,Math.PI/2.5),new _e({color:15788248,side:ni}));e.scale.y=.6,e.position.y=2.2,t.add(e);break}case"tombstone":{const e=new dt(Bt([[K(.7,.9,.25),"#8a8a90",[0,.45,0]],[kt(.35,.35,.25,12),"#8a8a90",[0,.9,0],[Math.PI/2,0,0]],[K(.3,.06,.02),"#333",[0,.7,.13]],[K(.06,.35,.02),"#333",[0,.72,.13]]]),Ci());e.castShadow=!0,t.add(e);break}case"pad":{t.add(new dt(Bt([[kt(.9,1,.25,16),"#2a2a32",[0,.12,0]],[kt(.75,.75,.08,16),"#30e0d8",[0,.28,0]]]),Ci({emissive:1073248})));break}case"tornado":{for(let e=0;e<6;e++){const i=.3+e*.35,s=new dt(new In(i,.12+e*.03,6,18),new Se({color:13156536,transparent:!0,opacity:.45,depthWrite:!1}));s.rotation.x=Math.PI/2,s.position.y=e*.9,t.add(s)}break}case"magnet":{const e=new dt(Bt([[K(.5,1.6,.5),"#d02020",[-.75,0,0]],[K(.5,1.6,.5),"#d02020",[.75,0,0]],[K(2,.5,.5),"#d02020",[0,.8,0]],[K(.52,.4,.52),"#e0e0e0",[-.75,-.8,0]],[K(.52,.4,.52),"#e0e0e0",[.75,-.8,0]]]),Ci({metalness:.5}));e.rotation.z=Math.PI,t.add(e);break}}return t}class hv{constructor(t=48){this.m=new fe,this.mesh=new Ws(new si(.09,6,4),new Se({color:new Et(1.6,1.4,.8),toneMapped:!1,transparent:!0,opacity:.85}),t),this.mesh.count=0,this.mesh.frustumCulled=!1}set(t){const e=Math.min(this.mesh.instanceMatrix.count,t.length/2);for(let i=0;i<e;i++){const s=1-i/e*.6;this.m.makeScale(s,s,s).setPosition(t[i*2],t[i*2+1],.2),this.mesh.setMatrixAt(i,this.m)}this.mesh.count=e,this.mesh.instanceMatrix.needsUpdate=!0}}const Eh={move:"Hareket",defense:"Savunma",fantastic:"Fantastik Saldırı",mafia:"Mafya",strategy:"Strateji",legend:"Efsanevi"},_o=(n,t)=>[Math.cos(t)*n.facing,Math.sin(t)];function Sa(n,t,e,i,s,a={}){const[r,o]=_o(t,i.angle),c=s.speed*Ie(i.power,.08,1),l={kind:e,x:t.x+r*.9,y:t.y+1+o*.9,vx:r*c,vy:o*c,r:s.r,owner:t,age:0,fuse:s.fuse??-1,bounce:s.bounce??0,windK:s.windK,gravK:s.gravK,hitFighters:!s.bounce,obj:$e(e),dead:!1,onExplode:h=>n.explode(h.x,h.y,s.blast,s.dmg,t),...a};return n.addProjectile(l),l}const ys=[{no:1,key:"jetpack",name:"Jetpack",cat:"move",desc:"Basılı tut: yüksel. Yön ver, yakıtı idareli kullan. Ana aksiyonu harcamaz.",ammo:1/0,action:!1,mode:"toggle",implemented:!0,use:(n,t)=>(t.jetOn=!t.jetOn,t.jetOn&&(t.chute=!1,t.rope=null,(t.state==="rope"||t.state==="climb"||t.state==="hang")&&(t.state="normal")),q.play("ui"),!0)},{no:2,key:"chute",name:"Paraşüt",cat:"move",desc:"Havada açılır, rüzgârla süzülürsün. Yerdeyken kurulur ve düşerken kendiliğinden açılır.",ammo:3,action:!1,mode:"instant",implemented:!0,use:(n,t)=>(t.onGround?t.chuteArmed=!0:(t.chute=!0,t.jetOn=!1),q.play("flip"),!0)},{no:3,key:"hook",name:"Kanca",cat:"move",desc:"Nişan al ve fırlat. Tutunduğunda sallan (←/→), ipi kısalt/uzat (↑/↓), zıplayarak bırak.",ammo:5,action:!1,mode:"aim",implemented:!0,range:24,use:(n,t,e)=>{const[i,s]=_o(t,e.angle),a=t.x,r=t.y+1.2,o=n.terrain.raycast(a,r,i,s,24,j*.5);return q.play("hook"),o<0?(n.toast("Kanca tutunamadı"),!0):(t.rope={ax:a+i*o,ay:r+s*o,len:Math.max(1.5,o*.92)},t.state="rope",t.jetOn=!1,t.chute=!1,t.stateT=0,n.particles.sparks(t.rope.ax,t.rope.ay,8,{speed:5}),!0)}},{no:4,key:"teleport",name:"Işınlanma",cat:"move",desc:"Haritada boş bir noktaya dokun ve ışınlan. Ana aksiyonu harcar.",ammo:2,action:!0,mode:"target",implemented:!0,use:(n,t,e)=>n.terrain.boxSolid(e.tx-.35,e.ty,e.tx+.35,e.ty+1.6)||e.ty<n.waterLevel+.5?(n.toast("Oraya ışınlanamazsın"),!1):(n.particles.sparks(t.x,t.y+.8,30,{color:[1.5,.6,3],speed:6}),t.x=e.tx,t.y=e.ty,t.vx=t.vy=0,t.state="normal",t.rope=null,t.ride=null,n.particles.sparks(t.x,t.y+.8,30,{color:[1.5,.6,3],speed:6}),q.play("teleport"),!0)},{no:5,key:"hoverboard",name:"Uçan Kaykay",cat:"move",desc:"Aşama 3",ammo:0,action:!1,mode:"instant",implemented:!1},{no:6,key:"boots",name:"Süper Zıplama Botları",cat:"move",desc:"Bu tur zıplamaların çok daha yüksek olur.",ammo:2,action:!1,mode:"instant",implemented:!0,use:(n,t)=>(t.superJump=!0,q.play("boing"),n.particles.sparks(t.x,t.y,14,{color:[.4,2.5,1],speed:4}),!0)},{no:7,key:"gloves",name:"Tırmanma Eldiveni",cat:"move",desc:"Aşama 3",ammo:0,action:!1,mode:"instant",implemented:!1},{no:8,key:"gravbelt",name:"Yer Çekimi Kemeri",cat:"move",desc:"Aşama 3",ammo:0,action:!1,mode:"instant",implemented:!1},{no:9,key:"pad",name:"Zıplama Platformu",cat:"move",desc:"Yakındaki bir zemine zıplama platformu kur (en fazla 8 birim).",ammo:2,action:!1,mode:"target",implemented:!0,range:8,use:(n,t,e)=>{if(Math.hypot(e.tx-t.x,e.ty-t.y)>8.5)return n.toast("Çok uzak"),!1;const i=n.terrain.groundBelow(e.tx,e.ty+.5,6);return isFinite(i)?(n.addPad(e.tx,i),!0):(n.toast("Zemin bulunamadı"),!1)}},{no:10,key:"umbrella",name:"Uçan Şemsiye",cat:"move",desc:"Aşama 3",ammo:0,action:!1,mode:"instant",implemented:!1},{no:11,key:"shield",name:"Enerji Kalkanı",cat:"defense",desc:"Bir sonraki turuna kadar hasarın %70'ini emer ve savrulmayı azaltır.",ammo:2,action:!0,mode:"instant",implemented:!0,use:(n,t)=>(t.shield=1,q.play("shield"),n.particles.sparks(t.x,t.y+.8,20,{color:[.4,1.8,2.5],speed:4}),!0)},{no:12,key:"reflect",name:"Yansıtıcı Kalkan",cat:"defense",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:13,key:"dome",name:"Takım Koruma Kubbesi",cat:"defense",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:14,key:"invis",name:"Görünmezlik",cat:"defense",desc:"İki tur boyunca botlar seni hedef alamaz. Aksiyonu harcamaz.",ammo:1,action:!1,mode:"instant",implemented:!0,use:(n,t)=>(t.invisible=2,q.play("teleport",.6),n.particles.puff(t.x,t.y+.8,10,{color:[.4,.3,.6],size:.6}),!0)},{no:15,key:"cocoon",name:"Buz Kozası",cat:"defense",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:16,key:"wall",name:"Geçici Duvar",cat:"defense",desc:"Dokunduğun yere 3 tur dayanan beton bir duvar ör. Aksiyonu harcamaz.",ammo:2,action:!1,mode:"target",implemented:!0,range:14,use:(n,t,e)=>{if(Math.hypot(e.tx-t.x,e.ty-t.y)>14)return n.toast("Çok uzak"),!1;for(const i of n.fighters)if(i.alive&&Math.abs(i.x-e.tx)<.9&&i.y<e.ty+3.2&&i.y+i.h>e.ty-.2)return n.toast("Birinin üstüne duvar örülmez"),!1;return n.addTempWall(e.tx-.5,e.ty,e.tx+.5,e.ty+3.2),!0}},{no:17,key:"aura",name:"Hasar Emici Aura",cat:"defense",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:18,key:"heal",name:"Can Yenileme",cat:"defense",desc:"+35 can (en fazla 100).",ammo:1,action:!0,mode:"instant",implemented:!0,use:(n,t)=>(n.heal(t,35),!0)},{no:19,key:"fallguard",name:"Düşme Koruması",cat:"defense",desc:"Bir sonraki turuna kadar düşme hasarı almazsın. Aksiyonu harcamaz.",ammo:2,action:!1,mode:"instant",implemented:!0,use:(n,t)=>(t.fallProtect=!0,q.play("shield",.5),!0)},{no:20,key:"decoy",name:"Sahte Karakter",cat:"defense",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:21,key:"blackhole",name:"Kara Delik",cat:"fantastic",desc:"Fırlat: durduğu yerde kara delik açılır, karakterleri çeker ve araziyi yutar.",ammo:1,action:!0,mode:"aimPower",implemented:!0,ballistic:{speed:22,windK:.6,gravK:1,r:.35,dmg:30,blast:2.2,bounce:.3,fuse:1.6},use:(n,t,e)=>(Sa(n,t,"blackhole",e,li("blackhole").ballistic,{onExplode:i=>n.blackHole(i.x,i.y,t)}),q.play("energy",1,.5),!0)},{no:22,key:"glove",name:"Dev Boks Eldiveni",cat:"fantastic",desc:"Yakın mesafe: yaylı eldiven rakibi uçurur.",ammo:2,action:!0,mode:"melee",implemented:!0,range:2.2,use:(n,t,e)=>(n.melee(t,e.angle,2.2,16,22,"glove"),!0)},{no:23,key:"meteor",name:"Meteor Yağmuru",cat:"fantastic",desc:"Hedefe gökten 5 meteor düşer. Rüzgârdan etkilenir.",ammo:1,action:!0,mode:"target",implemented:!0,use:(n,t,e)=>(n.meteorShower(e.tx,t),!0)},{no:24,key:"storm",name:"Elektrik Fırtınası",cat:"fantastic",desc:"Hedef bölgeye 3 yıldırım düşer, yakındakilere zincirlenir.",ammo:1,action:!0,mode:"target",implemented:!0,use:(n,t,e)=>(n.lightningStorm(e.tx,t),!0)},{no:25,key:"icestorm",name:"Buz Fırtınası",cat:"fantastic",desc:"Aşama 3",ammo:0,action:!0,mode:"target",implemented:!1},{no:26,key:"magnet",name:"Dev Mıknatıs",cat:"fantastic",desc:"Hedef noktaya 2.5 sn boyunca diğer herkesi çeker.",ammo:1,action:!0,mode:"target",implemented:!0,use:(n,t,e)=>(n.magnet(e.tx,e.ty,t),!0)},{no:27,key:"tornado",name:"Hortum",cat:"fantastic",desc:"Baktığın yöne ilerleyen hortum, yoluna çıkanı havaya savurur.",ammo:1,action:!0,mode:"instant",implemented:!0,use:(n,t)=>(n.tornado(t),!0)},{no:28,key:"antigrav",name:"Ters Yer Çekimi",cat:"fantastic",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:29,key:"energy",name:"Enerji Dalgası",cat:"fantastic",desc:"Temel saldırı. Nişan al, basılı tutarak güç topla. Rüzgârdan etkilenir.",ammo:1/0,action:!0,mode:"aimPower",implemented:!0,ballistic:{speed:30,windK:1,gravK:1,r:.25,dmg:45,blast:2.5},use:(n,t,e)=>(Sa(n,t,"energy",e,li("energy").ballistic,{trail:"energy"}),q.play("energy"),!0)},{no:30,key:"ball",name:"Dev Lastik Top",cat:"fantastic",desc:"Seker seker gider, 3.5 saniye sonra patlar.",ammo:3,action:!0,mode:"aimPower",implemented:!0,ballistic:{speed:24,windK:.25,gravK:1,r:.42,dmg:50,blast:2.8,bounce:.62,fuse:3.5},use:(n,t,e)=>(Sa(n,t,"ball",e,li("ball").ballistic,{spin:6}),q.play("shoot"),!0)},{no:31,key:"slap",name:"Baba'nın Tokadı",cat:"mafia",desc:"Efsanevi tokat: yakındaki rakibi binanın öbür ucuna gönderir.",ammo:3,action:!0,mode:"melee",implemented:!0,range:1.8,use:(n,t,e)=>(n.melee(t,e.angle*.4+.25,1.9,25,26,"slap"),!0)},{no:32,key:"minibus",name:"Kara Minibüs",cat:"mafia",desc:"Önündeki engelleri tırmanarak ilerler. 6 sn sonra ya da tekrar basınca patlar.",ammo:1,action:!0,mode:"instant",implemented:!0,use:(n,t)=>(n.minibus(t),!0)},{no:33,key:"money",name:"Para Yağmuru",cat:"mafia",desc:"Para çantası patlar ve etrafa patlayan deste deste para saçar.",ammo:1,action:!0,mode:"aimPower",implemented:!0,ballistic:{speed:22,windK:.7,gravK:1,r:.38,dmg:20,blast:1.7},use:(n,t,e)=>(Sa(n,t,"bag",e,li("money").ballistic,{onExplode:i=>n.moneyRain(i.x,i.y,t),trail:"cash"}),q.play("shoot"),!0)},{no:34,key:"guards",name:"Korumalar",cat:"mafia",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:35,key:"gulls",name:"Martı Ordusu",cat:"mafia",desc:"Üç martı hedefe dalış yapar. Simit kokusu alırlarsa durdurulamazlar.",ammo:1,action:!0,mode:"target",implemented:!0,use:(n,t,e)=>(n.gulls(e.tx,e.ty,t),!0)},{no:36,key:"tea",name:"Çay Molası",cat:"mafia",desc:"Bütün aile çay içer: yaşayan herkes +15 can.",ammo:1,action:!0,mode:"instant",implemented:!0,use:(n,t)=>{for(const e of n.fighters)e.alive&&e.team===t.team&&n.heal(e,15);return q.play("tea"),!0}},{no:37,key:"bailiff",name:"İcra Memuru",cat:"mafia",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:38,key:"builder",name:"Müteahhit",cat:"mafia",desc:"Hedefe bir gecede kaçak kat çıkar: beton döşeme + korkuluk duvarı.",ammo:1,action:!0,mode:"target",implemented:!0,use:(n,t,e)=>(n.terrain.addRect(e.tx-3,e.ty-.5,e.tx+3,e.ty,ot.Concrete,0),n.terrain.addRect(e.tx-3,e.ty,e.tx-2.5,e.ty+1.2,ot.Concrete,0),n.terrain.addRect(e.tx+2.5,e.ty,e.tx+3,e.ty+1.2,ot.Concrete,0),n.particles.puff(e.tx,e.ty,20,{size:.8,color:[.7,.68,.62]}),q.play("build"),n.unstickAll(),!0)},{no:39,key:"urban",name:"Kentsel Dönüşüm",cat:"mafia",desc:"Hedefteki bölge 1 sn sonra yerle bir edilir. Büyük yıkım, az hasar.",ammo:1,action:!0,mode:"target",implemented:!0,use:(n,t,e)=>(n.urbanRenewal(e.tx,e.ty,t),!0)},{no:40,key:"babacar",name:"Baba Arabası",cat:"mafia",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:41,key:"timestop",name:"Zaman Durdurma",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:42,key:"undo",name:"Son Hamleyi Geri Alma",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:43,key:"swap",name:"Yer Değiştirme",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:44,key:"clone",name:"Klon Oluşturma",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:45,key:"double",name:"Çift Hamle",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:46,key:"portal",name:"Portal Oluşturma",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:47,key:"wind",name:"Rüzgâr Değiştirme",cat:"strategy",desc:"Rüzgârın yönünü tersine çevirir ve güçlendirir. Aksiyonu harcamaz.",ammo:1,action:!1,mode:"instant",implemented:!0,use:n=>(n.setWind(-n.wind*1.3||6),q.play("tornado",.4),!0)},{no:48,key:"freeze",name:"Zemini Dondurma",cat:"strategy",desc:"Hedef bölgedeki zemini buza çevirir: herkes kayar.",ammo:1,action:!0,mode:"target",implemented:!0,use:(n,t,e)=>(n.terrain.convertCircle(e.tx,e.ty,4,ot.Ice),n.particles.sparks(e.tx,e.ty,40,{color:[1.5,2.5,3],speed:6}),q.play("freeze"),!0)},{no:49,key:"bridge",name:"Köprü Oluşturma",cat:"strategy",desc:"Nişan aldığın yöne 8 birimlik ahşap köprü kurar. Aksiyonu harcamaz.",ammo:2,action:!1,mode:"aim",implemented:!0,range:8,use:(n,t,e)=>{const[i,s]=_o(t,e.angle),a=t.x+i*.8,r=t.y-.15;return n.terrain.addLine(a,r,a+i*8,r+s*8,.5,ot.Wood),q.play("build"),n.unstickAll(),!0}},{no:50,key:"copy",name:"Yetenek Kopyalama",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},...["Boğaz'ın Gazabı","Mahallenin Kralı","Karanlık Boyut","Dev Mafya Babası","Zaman Kırılması","Hayalet Aile","Gökyüzü Adası","Sonsuz Portal","Kıyamet Saati","Son Emir"].map((n,t)=>({no:51+t,key:"legend"+(51+t),name:n,cat:"legend",desc:"Aşama 3 — efsanevi, nadir yetenek.",ammo:0,action:!0,mode:"instant",implemented:!1}))],li=n=>ys.find(t=>t.key===n),bc=ys.filter(n=>n.implemented);function Ah(n,t,e,i,s,a,r,o=4,c=1/60,l,h){let u=0;const d=qi*n.gravityMul;let f=0;for(;u<o;){s-=d*a.gravK*c,i+=r*a.windK*c;const v=t+i*c,p=e+s*c;if(n.terrain.circleSolid(v,p,a.r))if(a.bounce&&f<6){const[m,g]=n.terrain.normalAt(v,p),_=i*m+s*g;_<0&&(i-=(1+a.bounce)*_*m,s-=(1+a.bounce)*_*g,i*=.92),f++,h&&h.push(t,e)}else return{x:v,y:p,t:u,hit:"terrain"};else t=v,e=p;if(!a.bounce){for(const m of n.fighters)if(!(!m.alive||m===l&&u<.35)&&Math.abs(m.x-t)<.45+a.r&&e>m.y-a.r&&e<m.y+m.h+a.r)return{x:t,y:e,t:u,hit:"fighter",fighter:m}}if(e<n.waterLevel)return{x:t,y:e,t:u,hit:"water"};if(e<-5||t<-40||t>340)return{x:t,y:e,t:u,hit:"out"};if(h&&Math.round(u/c)%3===0&&h.push(t,e),u+=c,a.fuse&&u>=a.fuse)return{x:t,y:e,t:u,hit:"time"}}return{x:t,y:e,t:u,hit:"time"}}const uv=[{samplesA:9,samplesP:5,noiseA:.14,noiseP:.14,spots:2,items:.15,think:1.4},{samplesA:14,samplesP:7,noiseA:.06,noiseP:.07,spots:5,items:.45,think:1},{samplesA:20,samplesP:9,noiseA:.025,noiseP:.03,spots:8,items:.8,think:.8},{samplesA:28,samplesP:12,noiseA:.004,noiseP:.008,spots:12,items:1,think:.6}];class qo{constructor(t,e,i){this.g=t,this.team=e,this.stage="done",this.t=0,this.plan=null,this.path=[],this.wp=0,this.moveT=0,this.rng=new yn(Math.random()*1e9),this.aiming=!1,this.retreatDir=0,this.stuckT=0,this.lastX=0,this.lastY=0,this.replanned=!1,this.freeCache=null,this.freeVer=-1,this.d=uv[Ie(i,0,3)]}startTurn(t){this.f=t,this.stage="think",this.t=0,this.plan=null,this.path=[],this.wp=0,this.aiming=!1,this.replanned=!1}update(t){const e=this.g,i=this.f;if(!i||!i.alive)return Ln;this.t+=t;const s={mx:0,my:0,run:!1,jump:!1,flip:!1,jet:!1};switch(this.stage){case"think":return this.t<this.d.think?s:i.state==="climb"||i.state==="hang"||i.state==="rope"?(s.my=1,s):(this.decide(),this.t=0,s);case"move":return this.followPath(t,s);case"aim":{const a=this.plan;this.aiming=a.kind==="shot"||a.kind==="melee",i.facing!==a.facing&&(s.mx=a.facing*.2);const r=Math.min(1,this.t/.7);return e.aimAngle+=(a.angle-e.aimAngle)*Math.min(1,t*6),a.kind==="target"&&(e.target=[a.tx,a.ty]),r>=1&&i.onGround!==void 0&&(a.kind==="shot"?(e.selected=li(a.item),e.charging=!1,e.power=0,this.stage="charge",this.t=0):(e.selected=li(a.item),e.useItem(a.item,{angle:a.angle,power:a.power,tx:a.tx,ty:a.ty})||e.useItem("energy",{angle:.6,power:.6}),this.afterAction())),s}case"charge":{const a=this.plan;return e.power=Math.min(1,this.t/1.5),e.charging=!1,e.power>=a.power-.005&&(e.useItem(a.item,{angle:a.angle,power:a.power}),this.afterAction()),s}case"retreat":return e.phase!=="retreat"?(this.stage="done",s):(this.retreatDir!==0&&i.onGround&&this.safeStep(this.retreatDir)&&(s.mx=this.retreatDir),s);default:return s}}afterAction(){this.aiming=!1,this.stage="retreat",this.t=0;const t=this.plan;this.retreatDir=t.kind==="self"?0:-Math.sign(t.tx-this.f.x||this.f.facing)}safeStep(t){const e=this.f,i=this.g.terrain,s=e.x+t*1.2;if(i.boxSolid(s-.35,e.y+.6,s+.35,e.y+1.5))return!1;const a=i.groundBelow(s,e.y+.5,4);return isFinite(a)&&a>this.g.waterLevel+3}enemies(){return this.g.fighters.filter(t=>t.alive&&t.team!==this.f.team&&t.invisible<=0)}decide(){const t=this.g,e=this.f;if(t.suddenDeath&&e.y<t.waterLevel+9){const l=this.findSpot(h=>h.y>t.waterLevel+14,h=>-Math.abs(h.x-e.x)*.5+h.y);if(l&&this.planPath(l.x,l.y)){this.stage="move";return}}if(e.hp<35&&t.ammoOf("heal")>0&&this.rng.chance(this.d.items)){this.plan={kind:"self",item:"heal",angle:0,power:0,tx:e.x,ty:e.y,score:1,facing:e.facing},this.stage="aim",this.t=0;return}if(e.hp<30&&t.ammoOf("tea")>0&&this.team.fighters.filter(l=>l.alive).length>=2&&this.rng.chance(this.d.items)){this.plan={kind:"self",item:"tea",angle:0,power:0,tx:e.x,ty:e.y,score:1,facing:e.facing},this.stage="aim",this.t=0;return}const s=this.bestAttack(e.x,e.y,!0);if(s.score>=18||this.replanned){s.score<6&&e.hp<60&&t.ammoOf("shield")>0&&e.shield<=0?this.plan={kind:"self",item:"shield",angle:0,power:0,tx:e.x,ty:e.y,score:1,facing:e.facing}:this.plan=s.score>0?s:this.fallbackShot(),this.stage="aim",this.t=0;return}const a=t.crates.find(l=>!l.dead&&l.landed&&Math.hypot(l.x-e.x,l.y-e.y)<20);if(a&&this.rng.chance(this.d.items)&&this.planPath(a.x,a.y)){this.stage="move",this.replanned=!0;return}let r=s,o=null;const c=t.map.spawns.filter(l=>Math.hypot(l.x-e.x,l.y-e.y)<26&&l.y>t.waterLevel+(t.suddenDeath?12:3)&&Math.hypot(l.x-e.x,l.y-e.y)>3);for(let l=0;l<this.d.spots&&c.length;l++){const h=c.splice(this.rng.int(0,c.length-1),1)[0],u=this.bestAttack(h.x,h.y,!1);u.score-Math.hypot(h.x-e.x,h.y-e.y)*.2+(h.y>e.y?2:0)>r.score+4&&(r=u,o=h)}if(o&&this.planPath(o.x,o.y)){this.stage="move",this.replanned=!0;return}this.plan=s.score>0?s:this.fallbackShot(),this.stage="aim",this.t=0}fallbackShot(){const t=this.enemies().sort((i,s)=>Math.abs(i.x-this.f.x)-Math.abs(s.x-this.f.x))[0],e=t?Math.sign(t.x-this.f.x)||1:this.f.facing;return{kind:"shot",item:"energy",angle:.75,power:.7,tx:t?.x??this.f.x,ty:t?.y??this.f.y,score:0,facing:e}}findSpot(t,e){let i=null,s=-1/0;for(const a of this.g.map.spawns){if(!t(a)||Math.hypot(a.x-this.f.x,a.y-this.f.y)>34||this.g.terrain.boxSolid(a.x-.4,a.y+.05,a.x+.4,a.y+1.6))continue;const r=e(a);r>s&&(s=r,i=a)}return i}scoreBlast(t,e,i,s,a,r){let o=0;const c=i*1.65;for(const l of this.g.fighters){if(!l.alive)continue;const h=l===this.f?a:l.x,u=l===this.f?r:l.y,d=Math.hypot(h-t,u+.8-e);if(d>c)continue;const f=1-d/c;let v=s*(.35+.65*f);if(l.team!==this.f.team){if(l.invisible>0)continue;l.shield>0&&(v*=.3),v>=l.hp&&(v+=40),(u<this.g.waterLevel+6||h<12||h>$t-12)&&(v+=10*f),o+=v}else o-=v*(l===this.f?2.5:1.6)}return o}bestAttack(t,e,i){const s=this.g;let a={kind:"none",item:"energy",angle:0,power:0,tx:t,ty:e,score:-1/0,facing:1};const r=this.enemies();if(!r.length)return{...a,score:0};const o=["energy"];s.ammoOf("ball")>0&&o.push("ball"),i&&s.ammoOf("money")>0&&this.rng.chance(this.d.items)&&o.push("money");for(const c of o){const l=li(c),h=l.ballistic;for(const u of[-1,1])if(r.some(d=>Math.sign(d.x-t)===u||Math.abs(d.x-t)<3))for(let d=0;d<this.d.samplesA;d++){const f=-.9+d/(this.d.samplesA-1)*2.25;for(let v=0;v<this.d.samplesP;v++){const p=.3+v/(this.d.samplesP-1)*.7,m=Math.cos(f)*u,g=Math.sin(f),_=t+m*.9,b=e+1+g*.9;if(s.terrain.circleSolid(_,b,h.r))continue;const y=Ah(s,_,b,m*h.speed*p,g*h.speed*p,h,s.wind,4,1/30,this.f);if(y.hit==="water"||y.hit==="out")continue;let A=this.scoreBlast(y.x,y.y,h.blast,h.dmg,t,e);c==="money"&&(A*=1.25),c!=="energy"&&(A-=3),A>a.score&&(a={kind:"shot",item:c,angle:f,power:p,tx:y.x,ty:y.y,score:A,facing:u})}}}if(i){for(const c of r)if(Math.abs(c.x-t)<1.7&&Math.abs(c.y-e)<1.2){const l=s.ammoOf("slap")>0?"slap":s.ammoOf("glove")>0?"glove":"";if(l){const u=25+(c.y<s.waterLevel+8||c.x<15||c.x>$t-15?25:0)+(c.hp<=25?40:0);u>a.score&&(a={kind:"melee",item:l,angle:.2,power:1,tx:c.x,ty:c.y,score:u,facing:Math.sign(c.x-t)||1})}}if(this.rng.chance(this.d.items)){for(const c of["meteor","storm","gulls","urban"])if(!(s.ammoOf(c)<=0))for(const l of r){const h=s.terrain.raycast(l.x,l.y+l.h+.2,0,1,40)<0;if((c==="meteor"||c==="storm")&&!h)continue;const u=c==="urban"?this.scoreBlast(l.x,l.y+.5,5.5,20,t,e)*.9:(c==="gulls"?50:c==="meteor"?55:48)*(l.hp<40?1.3:1)-(Math.hypot(l.x-t,l.y-e)<6?60:0);u>a.score&&(a={kind:"target",item:c,angle:0,power:0,tx:l.x,ty:l.y+.6,score:u,facing:Math.sign(l.x-t)||1})}}}return a.kind==="shot"&&(a.angle+=(this.rng.next()*2-1)*this.d.noiseA,a.power=Ie(a.power+(this.rng.next()*2-1)*this.d.noiseP,.15,1)),a}free(t,e){const i=Math.ceil($t),s=Math.ceil(Pi);if(t<1||e<1||t>=i-1||e>=s-1)return!1;const a=this.g.terrain;(!this.freeCache||this.freeVer!==a.version)&&(this.freeCache=new Uint8Array(i*s),this.freeVer=a.version);const r=e*i+t;let o=this.freeCache[r];return o===0&&(o=a.boxSolid(t+.5-.42,e+.05,t+.5+.42,e+1.75)?2:1,this.freeCache[r]=o),o===1}planPath(t,e){const i=this.f,s=Math.floor(i.x),a=Math.max(1,Math.round(i.y)),r=Math.floor(t),o=Math.max(1,Math.round(e)),c=Math.ceil($t),l=(y,A)=>A*c+y,h=[[s,a,0]],u=new Map([[l(s,a),0]]),d=new Map;let f=!1,v=0;for(;h.length&&v++<9e3;){let y=0;for(let T=1;T<h.length;T++)h[T][2]<h[y][2]&&(y=T);const[A,R]=h.splice(y,1)[0];if(Math.abs(A-r)<=1&&Math.abs(R-o)<=1){d.set(l(r,o),l(A,R)),f=!0;break}const S=u.get(l(A,R));for(const[T,x]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const M=A+T,C=R+x;if(!this.free(M,C)||T&&x&&(!this.free(A+T,R)||!this.free(A,R+x))||C<this.g.waterLevel+1)continue;const I=S+(T&&x?1.414:1),k=l(M,C);I<(u.get(k)??1/0)&&(u.set(k,I),d.set(k,l(A,R)),h.push([M,C,I+Math.hypot(r-M,o-C)*1.2]))}}if(!f)return!1;const p=[];let m=l(r,o),g=0;for(;m!==l(s,a)&&g++<2e3;){p.push([m%c+.5,Math.floor(m/c)]);const y=d.get(m);if(y===void 0)break;m=y}p.reverse(),this.path=p.filter((y,A)=>A%3===2||A===p.length-1),this.path.push([t,e]);const _=p.length,b=Math.abs(e-i.y)>1.2||_>12;return b&&_*.16>i.fuel*.95&&!this.g.unlimitedJet?(this.path=[],!1):(this.wp=0,this.moveT=0,this.stuckT=0,b&&!i.jetOn&&this.g.useItem("jetpack"),!0)}followPath(t,e){const i=this.f,s=this.g;if(this.moveT+=t,this.wp>=this.path.length||this.moveT>11||s.phase==="turn"&&s.turnLeft<9)return this.arrive(e);const[a,r]=this.path[this.wp],o=a-i.x,c=r-i.y,l=this.wp===this.path.length-1;return Math.abs(o)<(l?.4:.9)&&Math.abs(c)<(l?.6:1.1)?(this.wp++,e):(i.jetOn?(e.jet=c>-.3||i.vy<(l?-2.5:-5),i.fuel<=0&&(e.jet=!1),e.mx=Math.abs(o)>.25?Math.sign(o):0,Math.abs(o)<1.5&&Math.abs(i.vx)>2.5&&(e.mx=-Math.sign(i.vx))):(e.mx=Math.sign(o),i.onGround&&(c>.7||s.terrain.boxSolid(i.x+Math.sign(o)*.6-.3,i.y+.7,i.x+Math.sign(o)*.6+.3,i.y+1.4))&&(e.jump=!0),s.terrain.groundBelow(i.x+Math.sign(o)*1,i.y+.3,3)===-1/0&&i.onGround&&!i.jetOn&&s.useItem("jetpack")),Math.hypot(i.x-this.lastX,i.y-this.lastY)<.02?this.stuckT+=t:this.stuckT=0,this.lastX=i.x,this.lastY=i.y,this.stuckT>1.2&&(this.wp++,this.stuckT=0,i.jetOn||(e.flip=!0)),e)}arrive(t){const e=this.f;if(e.jetOn){if(!e.onGround)return t.jet=e.vy<-4&&e.fuel>0,t;this.g.useItem("jetpack")}return e.onGround&&(this.stage="think",this.t=this.d.think-.2,this.replanned=!0),t}}const Pa={teams:[],turnTime:30,matchTime:600,waterTime:300,hp:100,gravity:1,wind:!0,items:!0,unlimitedJet:!1,mode:"bot"};class dv{constructor(t,e){this.config=t,this.events=e,this.scene=new hh,this.fighters=[],this.teams=[],this.projectiles=[],this.effects=[],this.crates=[],this.tempWalls=[],this.padObjs=[],this.platObjs=[],this.tombs=[],this.traj=new hv(60),this.waterLevel=Xs,this.wind=0,this.gravityMul=1,this.time=0,this.unlimitedJet=!1,this.phase="intro",this.phaseT=0,this.turnLeft=30,this.retreatLeft=0,this.elapsed=0,this.suddenDeath=!1,this.timeScale=1,this.slowT=0,this.paused=!1,this.activeTeam=0,this.active=null,this.actionUsed=!1,this.turnNo=0,this.result=null,this.selected=li("energy"),this.aimAngle=.35,this.power=0,this.charging=!1,this.target=null,this.input={...Ln},this.lastDeathThisTurn=[],this.accum=0,this.devScale=1,this.role="local",this.controlTeams=null,this.netInputs=new Map,this.cmdTeam=null,this.net=null,this.teamDamage=[],this.lastSay=0,this.aimTouched=-10,this.netCam=null,this.rng=new yn(t.seed!==void 0?t.seed>>>0:Math.random()*1e9|0),this.scene.fog=new Ha(5913210,80,900),this.lights=new Sg(this.scene),this.world=new av(this.scene,at.quality),this.particles=new rv(this.world.terrain,at.quality),this.scene.add(this.particles.group),this.rig=new ov(window.innerWidth/window.innerHeight),this.gravityMul=t.gravity,this.unlimitedJet=t.unlimitedJet,this.scene.add(this.traj.mesh),this.ropeLine=new dt(new Si(.035,.035,1,5),new _e({color:13150328})),this.ropeLine.visible=!1,this.scene.add(this.ropeLine),this.targetMarker=new ve;const i=new Se({color:new Et(2.5,.5,.4),toneMapped:!1,transparent:!0,opacity:.9,depthTest:!1});this.targetMarker.add(new dt(new In(.8,.07,6,28),i));for(let a=0;a<4;a++){const r=new dt(new Je(.5,.08,.08),i);r.position.set(Math.cos(a*Math.PI/2)*1.1,Math.sin(a*Math.PI/2)*1.1,0),r.rotation.z=a*Math.PI/2,this.targetMarker.add(r)}this.targetMarker.renderOrder=20,this.targetMarker.visible=!1,this.scene.add(this.targetMarker),this.aimArrow=new dt(new gs(.16,.45,8),new Se({color:new Et(2,1.7,.6),toneMapped:!1})),this.aimArrow.visible=!1,this.scene.add(this.aimArrow),at.devMode&&(this.devScale=1);for(const a of this.map.platforms){const r=new ve,o=new dt(new Je(a.w,a.h,2.4),new _e({color:a.kind==="crane"?9071162:15249440,roughness:.6,metalness:.3}));if(o.castShadow=!0,o.receiveShadow=!0,r.add(o),a.kind==="crane"){const c=new dt(new Si(.04,.04,1,4),new _e({color:2236962}));c.name="cable",r.add(c);for(let l=0;l<3;l++){const h=new dt(new Je(a.w*.9,.18,.5),new _e({color:10517064}));h.position.set(0,.35,-.6+l*.6),h.castShadow=!0,r.add(h)}}else{const c=new dt(new Je(a.w,.08,.08),new _e({color:3355443}));c.position.set(0,1,-1.1),r.add(c)}this.scene.add(r),this.platObjs.push({p:a,obj:r})}for(const a of this.map.pads)this.addPadVisual(a);t.teams.forEach((a,r)=>{const o=gn[r%gn.length],c={index:r,name:a.name||o.name,color:o.color,colorHex:o.colorHex,fighters:[],bot:null,difficulty:a.difficulty,ammo:new Map,next:0,hpSnapshot:0};for(const l of bc)(t.items||l.key==="energy"||l.key==="jetpack")&&c.ammo.set(l.key,l.ammo);for(const l of a.charIds){const h=new xo(Ga(l),r,o.color,a.costume??r%2);h.hp=t.hp,this.fighters.push(h),c.fighters.push(h),this.scene.add(h.model.root)}a.bot&&(c.bot=new qo(this,c,a.difficulty)),this.teams.push(c)}),this.placeFighters(),this.activeTeam=this.rng.int(0,this.teams.length-1),this.turnLeft=t.turnTime,this.newWind(),this.world.props.onBreak=(a,r)=>this.particles.puff(a,r,3,{size:.4,speed:1.5,color:[.6,.55,.5]}),this.startTurn(!0)}get terrain(){return this.world.terrain}get map(){return this.world.data}kills(t){return this.fighters.filter(e=>!e.alive&&e.team!==t&&e.lastDamageBy===t).length}placeFighters(){const t=this.map.spawns.filter(c=>c.y>Xs+9),e=this.fighters.length,i=[],s=[...t].sort((c,l)=>c.x-l.x);for(let c=0;c<e;c++){const l=Math.floor(c/e*s.length),h=Math.floor((c+1)/e*s.length),u=s.slice(l,Math.max(l+1,h));let d=u[0],f=-1;for(let v=0;v<24;v++){const p=u[this.rng.int(0,u.length-1)],m=Math.min(99,...i.map(g=>Math.hypot(g.x-p.x,(g.y-p.y)*1.5)));m>f&&(f=m,d=p)}i.push(d)}const a=this.teams.length,r=[],o=this.teams.map(c=>[...c.fighters]);for(let c=0;r.length<e;c++)for(let l=0;l<a;l++){const h=(l+c)%a,u=o[h].shift();u&&r.push(u)}r.forEach((c,l)=>{c.x=i[l].x,c.y=i[l].y+.05,c.facing=c.x<$t/2?1:-1})}newWind(){if(!this.config.wind){this.wind=0;return}(this.turnNo===0||this.rng.chance(.7))&&this.setWind((this.rng.next()*2-1)*10*Math.pow(this.rng.next(),.6))}setWind(t){this.wind=Ie(t,-14,14),this.particles.wind=this.wind,q.wind(this.wind/10)}aliveTeams(){return this.teams.filter(t=>t.fighters.some(e=>e.alive))}startTurn(t=!1){if(!t)for(let s=0;s<this.teams.length&&(this.activeTeam=(this.activeTeam+1)%this.teams.length,!this.teams[this.activeTeam].fighters.some(a=>a.alive));s++);const e=this.teams[this.activeTeam];let i=null;for(let s=0;s<e.fighters.length;s++){const a=e.fighters[(e.next+s)%e.fighters.length];if(a.alive){i=a,e.next=(e.next+s+1)%e.fighters.length;break}}this.active=i,this.turnNo++;for(const s of this.teams)s.hpSnapshot=s.fighters.reduce((a,r)=>a+(r.alive?r.hp:0),0);for(const s of e.fighters)s.shield>0&&s.shield--,s.fallProtect=!1,s.invisible>0&&s.invisible--;for(const s of this.fighters)s.turnDamage=0;for(const s of this.tempWalls)--s.turns<=0&&this.removeWall(s);this.tempWalls=this.tempWalls.filter(s=>s.turns>0),t||this.newWind(),this.actionUsed=!1,this.turnLeft=this.config.turnTime,this.selected=li("energy"),this.aimAngle=.35,this.power=0,this.charging=!1,this.target=null,this.lastDeathThisTurn=[],i&&(i.resetTurn(this.unlimitedJet),i.aiming=!1),this.phase="intro",this.phaseT=0,this.rig.recenter(),i&&(this.events.banner(`${i.def.name}`,`${e.name}${e.bot?" · BOT":""}`,e.color),q.play("turn",.7),this.rng.chance(.55)&&this.say(i,"start")),!t&&this.config.items&&this.rng.chance(.4)&&this.dropCrate(),e.bot?.startTurn(i)}endTurnNow(){(this.phase==="turn"||this.phase==="retreat"||this.phase==="intro")&&(this.phase="resolve",this.phaseT=0),this.active&&(this.active.jetOn=!1,this.active.aiming=!1,this.active.thrusting=!1),this.charging=!1,this.traj.set([]),q.jetpack(!1)}actionDone(){this.actionUsed=!0,this.phase="retreat",this.phaseT=0,this.retreatLeft=3,this.charging=!1,this.power=0,this.target=null,this.active&&(this.active.aiming=!1)}skipTurn(){this.fwd("skip")||this.controlsTeam(this.activeTeam)&&(this.phase==="turn"||this.phase==="retreat")&&this.endTurnNow()}canAct(){return this.phase==="turn"&&!!this.active&&this.active.alive&&!this.active.busy&&!this.isBotTurn()&&this.controlsTeam(this.activeTeam)}controlsTeam(t){return this.cmdTeam!==null?this.cmdTeam===t:this.controlTeams===null||this.controlTeams.has(t)}fwd(t,e=[]){return this.role!=="client"?!1:(this.controlsTeam(this.activeTeam)&&!this.isBotTurn()&&this.net?.forward(t,e),!0)}remoteCommand(t,e,i){if(!(t!==this.activeTeam||this.isBotTurn())){this.cmdTeam=t;try{switch(e){case"select":this.selectItem(String(i[0]));break;case"use":this.useItem(String(i[0]),i[1]);break;case"press":typeof i[0]=="number"&&(this.aimAngle=Ie(i[0],-Math.PI/2+.05,Math.PI/2-.05)),this.pressAction();break;case"release":typeof i[0]=="number"&&(this.aimAngle=Ie(i[0],-Math.PI/2+.05,Math.PI/2-.05)),this.releaseAction();break;case"aim":typeof i[0]=="number"&&(this.aimAngle=Ie(i[0],-Math.PI/2+.05,Math.PI/2-.05)),this.active&&(i[1]===1||i[1]===-1)&&(this.active.facing=i[1]);break;case"target":this.setTarget(+i[0],+i[1]);break;case"jet":this.toggleJet();break;case"skip":this.skipTurn();break}}finally{this.cmdTeam=null}}}isBotTurn(){return!!this.teams[this.activeTeam]?.bot}ammoOf(t,e=this.activeTeam){return this.teams[e]?.ammo.get(t)??0}selectItem(t){const e=li(t);return this.role==="client"?!this.canAct()||!e.implemented||this.ammoOf(t)<=0?!1:(this.fwd("select",[t]),!0):!e.implemented||this.ammoOf(t)<=0?!1:e.mode==="toggle"||e.mode==="instant"&&!e.action?this.useItem(t):(this.selected=e,this.target=null,this.power=0,this.charging=!1,q.play("ui"),!0)}useItem(t=this.selected.key,e){if(this.role==="client")return this.fwd("use",[t,e??null]),!0;const i=this.active;if(!i||!i.alive||!this.controlsTeam(this.activeTeam)&&!this.isBotTurn()||this.phase!=="turn"&&!(this.phase==="retreat"&&!li(t).action))return!1;const s=li(t);if(!s.use||this.ammoOf(t)<=0||s.action&&this.actionUsed)return!1;if(s.mode==="target"&&!this.target&&!e?.tx)return this.events.toast("Haritada bir hedef seç"),!1;const a={angle:e?.angle??this.aimAngle,power:e?.power??this.power,tx:e?.tx??this.target?.[0]??0,ty:e?.ty??this.target?.[1]??0};if(s.use(this,i,a)===!1)return!1;const o=this.teams[this.activeTeam];return isFinite(s.ammo)&&o.ammo.set(t,this.ammoOf(t)-1),s.action&&this.actionDone(),s.key!=="jetpack"&&(this.selected=li("energy"),this.target=null),!0}damage(t,e){if(!t.alive||e.amount<=0)return;let i=e.amount;if(t.shield>0&&e.kind!=="water"&&(i*=.3),i=Math.max(1,Math.round(i)),t.hp-=i,t.turnDamage+=i,t.lastHitTime=this.time,t.hurtFlash(),t.lastDamageBy=e.source?e.source.team:-1,e.source&&e.source.team!==t.team&&(this.teamDamage[e.source.team]=(this.teamDamage[e.source.team]||0)+i),this.events.damage(t.x,t.y+t.h+.6,0,`-${i}`,e.kind==="fall"?"#ffd0a0":"#ff4a4a"),q.play("hurt",.8,t.def.voice),t.hp<=0)t.hp=0,t.alive=!1,t.state="dead",t.jetOn=!1,t.rope=null,this.lastDeathThisTurn.push(t),this.particles.puff(t.x,t.y+.8,14,{color:[.4,.4,.45],size:.7}),this.slowmo(.7),e.source&&e.source!==t?this.say(e.source,e.source.team===t.team?"friendly":"kill",!0):this.say(t,"lose",!0),setTimeout(()=>this.placeTomb(t),1200);else if(i>=10&&this.rng.chance(.5)){const s=e.source;s&&s.team===t.team&&s!==t?this.say(t,"friendly"):this.say(t,"hit")}}onDrown(t){this.lastDeathThisTurn.push(t),this.events.damage(t.x,this.waterLevel+1,0,"BOĞULDU!","#7ff5e8"),this.rng.chance(.8)&&this.say(t,"water",!0),this.slowmo(.5)}shake(t){at.shake&&this.rig.shake(t)}say(t,e,i=!1){if(!i&&this.time-this.lastSay<4)return;this.lastSay=this.time;const s=t.def.lines[e],a=s[this.rng.int(0,s.length-1)];this.events.say(t,a),q.speak(a,t.def.voice)}toast(t){this.events.toast(t)}slowmo(t){this.slowT=Math.max(this.slowT,t)}heal(t,e){const i=t.hp;t.hp=Math.min(Math.max(100,this.config.hp),t.hp+e),this.events.damage(t.x,t.y+t.h+.6,0,`+${t.hp-i}`,"#5aff8a"),this.particles.sparks(t.x,t.y+.8,20,{color:[.5,2.5,.8],speed:3,grav:-.3}),q.play("heal")}unstickAll(){for(const t of this.fighters)if(t.alive&&this.terrain.boxSolid(t.x-.35,t.y,t.x+.35,t.y+t.h)){for(let e=1;e<40;e++)if(!this.terrain.boxSolid(t.x-.35,t.y+e*j,t.x+.35,t.y+e*j+t.h)){t.y+=e*j;break}}}addProjectile(t){this.projectiles.push(t),t.obj.position.set(t.x,t.y,0),this.scene.add(t.obj)}addEffect(t){this.effects.push(t),t.obj&&this.scene.add(t.obj)}explode(t,e,i,s,a,r={}){const o=r.carve??i,c=this.terrain.carveCircle(t,e,o),l=Math.min(26,Math.floor(c.removed/6)),h=new Et,u={1:5915700,2:2762288,3:10111538,4:14733496,5:10127988,6:10131604,7:8014378,8:5923948,9:10502698,10:4867652,11:10543359},d=c.byMat.map((v,p)=>[p,v]).filter(v=>v[1]>0).map(v=>v[0]);for(let v=0;v<l&&d.length;v++){const p=d[v%d.length];h.setHex(u[p]??8947848);const m=Math.random()*Math.PI*2,g=4+Math.random()*8;this.particles.addDebris(t+Math.cos(m)*i*.6,e+Math.sin(m)*i*.6,h.clone(),Math.cos(m)*g,Math.sin(m)*g+4)}this.spawnFalling(c.falling),r.silent||(this.particles.explosion(t,e,i),q.play(i>3.5?"bigExplosion":"explosion",Math.min(1,.5+i/5),1),this.shake(Math.min(1.4,i*.28)));const f=i*1.65;for(const v of this.fighters){if(!v.alive)continue;const p=Ie(t,v.x-v.w/2,v.x+v.w/2),m=Ie(e,v.y,v.y+v.h),g=Math.hypot(p-t,m-e);if(g>f)continue;const _=1-g/f,b=v.cx-t,y=v.cy-e+.6,A=Math.hypot(b,y)||1,R=(r.knock??1)*(6+i*4.5)*_;v.knock(b/A*R,y/A*R+3*_),s>0&&this.damage(v,{amount:s*(.35+.65*_),source:a,kind:"explosion"})}for(const v of this.crates)!v.dead&&Math.hypot(v.x-t,v.y+.5-e)<i+.6&&(v.dead=!0,this.scene.remove(v.obj,v.chute),this.particles.puff(v.x,v.y,8));for(const v of this.padObjs)v.pad.alive&&!this.terrain.solidAt(v.pad.x,v.pad.y-.15)&&(v.pad.alive=!1,this.scene.remove(v.obj))}spawnFalling(t){if(!t.length)return;const e=new Et,i=t.length/3,s=Math.max(1,Math.floor(i/70));let a=0,r=0;for(let c=0;c<i;c+=s){const l=t[c*3],h=t[c*3+1],u=t[c*3+2],d=Ns[0];e.setRGB(.55*d[0],.5*d[1],.45*d[2]),u===ot.Wood?e.setHex(8014378):u===ot.Brick?e.setHex(10111538):u===ot.Plaster?e.setHex(13678752):u===ot.Tile&&e.setHex(10502698),this.particles.addDebris((l+.5)*j,(h+.5)*j,e.clone(),(Math.random()-.5)*2,-Math.random()*2,j*Math.sqrt(s)*1.6),a+=l,r+=h}const o=Math.ceil(i/s);if(this.particles.puff((a/o+.5)*j,r/o*j,Math.min(30,6+i/40),{size:1.2,color:[.7,.64,.58],speed:1.5,life:2.5}),i>40&&(q.play("crate",.8),this.shake(Math.min(.8,i/400))),i>30){const c=(a/o+.5)*j,l=r/o*j;for(const h of this.fighters)h.alive&&Math.abs(h.x-c)<2.5&&h.y<l&&l-h.y<12&&this.damage(h,{amount:Math.min(25,i/12),kind:"other"})}}melee(t,e,i,s,a,r){const o=Math.cos(e)*t.facing,c=Math.sin(e),l=t.x+o*i*.6,h=t.y+.9+c*i*.6,u=$e(r==="slap"?"hand":"glove");u.position.set(t.x+o*.5,t.y+.95,.4),u.scale.set(t.facing,1,1),this.addEffect({t:0,dur:.35,obj:u,blocking:!0,update:f=>{const v=Math.sin(Math.min(1,f.t/f.dur)*Math.PI);u.position.set(t.x+o*(.5+v*i),t.y+.95+c*v*i,.4)},end:()=>this.scene.remove(u)}),q.play(r==="slap"?"slap":"punch");let d=!1;for(const f of this.fighters)f===t||!f.alive||Math.abs(f.cx-l)<i*.75+.3&&Math.abs(f.cy-h)<1.3&&(d=!0,f.facing=-t.facing,f.knock(o*a,c*a*.5+a*.42),this.damage(f,{amount:s,source:t,kind:"melee"}),this.particles.sparks(f.cx,f.cy,18,{color:[3,2.5,1],speed:8}),this.events.damage(f.x,f.y+2.6,0,r==="slap"?"ŞAAAK!":"GÜM!","#ffe060"),this.shake(.7),this.slowmo(.45));d||this.terrain.carveCircle(l,h,.6)}meteorShower(t,e){for(let i=0;i<5;i++){const s=i*.35,r={kind:"meteor",x:t+(this.rng.next()-.5)*7-this.wind*1.3,y:98+i*3,vx:this.rng.range(-1,1),vy:-22,r:.5,owner:e,age:-s,fuse:-1,bounce:0,windK:.35,gravK:.6,hitFighters:!0,obj:$e("meteor"),dead:!1,trail:"fire",spin:4,onExplode:o=>this.explode(o.x,o.y,2.3,24,e)};this.addProjectile(r)}q.play("tornado",.5)}lightningStorm(t,e){let i=0;const s=()=>{const a=t+(i-1)*2.6+this.rng.range(-.6,.6);i++;let r=95,o=null;for(;r>0&&!(this.terrain.solidAt(a,r)||(o=this.fighters.find(h=>h.alive&&Math.abs(h.x-a)<.6&&r>h.y&&r<h.y+h.h)||null,o));r-=.25);this.boltVisual(a,96,a,r),q.play("lightning"),this.particles.sparks(a,r,30,{color:[1.5,2,3.5],speed:10}),this.terrain.carveCircle(a,r,1),this.shake(.6);const c=this.fighters.filter(h=>h.alive&&Math.hypot(h.cx-a,h.cy-r)<2.6);for(const h of c)this.damage(h,{amount:22,source:e,kind:"lightning"}),h.knock((h.x-a)*3,5);const l=c[0];if(l){const h=this.fighters.filter(u=>u.alive&&!c.includes(u)&&Math.hypot(u.cx-l.cx,u.cy-l.cy)<6).sort((u,d)=>Math.hypot(u.cx-l.cx,u.cy-l.cy)-Math.hypot(d.cx-l.cx,d.cy-l.cy))[0];h&&(this.boltVisual(l.cx,l.cy,h.cx,h.cy),this.damage(h,{amount:12,source:e,kind:"lightning"}))}};this.addEffect({t:0,dur:1.4,blocking:!0,focus:()=>[t,this.terrain.groundBelow(t,90)+2],data:{k:0},update:a=>{a.t>a.data.k*.45&&a.data.k<3&&(a.data.k++,s())}})}boltVisual(t,e,i,s){const a=[];for(let l=0;l<=14;l++){const h=l/14;a.push(new L(ss(t,i,h)+(l&&l<14?(Math.random()-.5)*1.6:0),ss(e,s,h),.6))}const o=new Vo(new dh(a,!1,"catmullrom",.1),40,.09,4),c=new dt(o,new Se({color:new Et(2.5,3,4),toneMapped:!1,transparent:!0}));this.addEffect({t:0,dur:.35,obj:c,update:l=>{c.material.opacity=1-l.t/l.dur},end:()=>{this.scene.remove(c),o.dispose()}})}magnet(t,e,i){const s=$e("magnet");s.position.set(t,e+1,.5),q.play("magnet"),this.addEffect({t:0,dur:2.5,obj:s,blocking:!0,focus:()=>[t,e],update:(a,r)=>{s.rotation.z=Math.sin(a.t*30)*.05;for(const o of this.fighters){if(!o.alive||o===i)continue;const c=t-o.cx,l=e-o.cy,h=Math.hypot(c,l);if(h>20||h<.6)continue;const u=(1-h/20)*32*r;o.vx+=c/h*u,o.vy+=l/h*u+qi*.35*r,o.state==="normal"&&Math.hypot(o.vx,o.vy)>4&&(o.state="tumble",o.stateT=0)}Math.random()<.4&&this.particles.sparks(t+(Math.random()-.5)*8,e+(Math.random()-.5)*6,1,{color:[2.5,.5,.5],speed:2,grav:0})},end:()=>this.scene.remove(s)})}tornado(t){const e=$e("tornado"),i={x:t.x+t.facing*2.5,dir:t.facing};q.play("tornado");const s=new Set;this.addEffect({t:0,dur:4.2,obj:e,blocking:!0,focus:()=>[i.x,t.y+3],update:(a,r)=>{i.x+=i.dir*6*r;const o=this.terrain.groundBelow(i.x,t.y+6,12),c=isFinite(o)?o:t.y;e.position.set(i.x,c,.3),e.children.forEach((l,h)=>{l.rotation.z=a.t*(6+h),l.position.x=Math.sin(a.t*5+h)*.3*h*.3}),Math.random()<.6&&this.particles.puff(i.x,c+.4,1,{size:.6,speed:2,color:[.75,.7,.65],up:3}),Math.floor(a.t*5)!==Math.floor((a.t-r)*5)&&this.terrain.carveCircle(i.x,c+.4,.7,.2);for(const l of this.fighters)!l.alive||l===t||Math.abs(l.x-i.x)<1.6&&l.y>c-1&&l.y<c+6&&(l.vy=Math.max(l.vy,13),l.vx=i.dir*8+Math.sin(a.t*12)*3,l.state==="normal"&&(l.state="tumble",l.stateT=0),s.has(l)||(s.add(l),this.damage(l,{amount:12,source:t,kind:"other"})))},end:()=>this.scene.remove(e)})}minibus(t){const e=$e("minibus"),i=t.facing,s={kind:"minibus",x:t.x+i*1.4,y:t.y+.1,vx:i*5,vy:0,r:.6,owner:t,age:0,fuse:6,bounce:0,windK:0,gravK:1,hitFighters:!1,obj:e,dead:!1,onExplode:a=>this.explode(a.x,a.y+.6,3.2,55,t),data:{dir:i,stuck:0},onTick:(a,r)=>{const o=this.terrain;a.vy-=qi*this.gravityMul*r;const c=a.x+a.data.dir*5*r;if(o.boxSolid(c-1,a.y+.05,c+1,a.y+1.5)){let u=!1;for(const d of[.25,.5,.75,1])if(!o.boxSolid(c-1,a.y+d,c+1,a.y+d+1.45)){a.x=c,a.y+=d,u=!0;break}u||(a.data.stuck+=r,a.data.stuck>.4&&a.vy<=0&&o.boxSolid(a.x-1,a.y-.1,a.x+1,a.y)&&(a.vy=10,a.data.stuck=0,q.play("horn",.4)))}else a.x=c;const h=a.y+a.vy*r;o.boxSolid(a.x-.9,h,a.x+.9,h+1.4)?(a.vy<0&&(a.y=Math.ceil(h/j)*j),a.vy=0):a.y=h,a.obj.position.set(a.x,a.y,0),a.obj.rotation.y=a.data.dir>0?0:Math.PI,a.obj.rotation.z=Math.sin(a.age*20)*.03,Math.random()<.3&&this.particles.puff(a.x-a.data.dir*1.1,a.y+.3,1,{size:.3,speed:.5,color:[.3,.3,.32]});for(const u of this.fighters)u.alive&&u!==t&&Math.abs(u.x-a.x)<1.2&&Math.abs(u.y-a.y)<1.4&&(a.fuse=0);return a.y<this.waterLevel&&(a.fuse=0),!0}};this.addProjectile(s),q.play("horn"),this._detonatable=s}detonate(){const t=this._detonatable;t&&!t.dead&&(t.fuse=0)}moneyRain(t,e,i){this.explode(t,e,1.7,20,i),q.play("money");for(let s=0;s<6;s++){const a=Math.PI*(.15+.7*(s/5)),r=7+this.rng.next()*5;this.addProjectile({kind:"cash",x:t,y:e+.4,vx:Math.cos(a)*r,vy:Math.sin(a)*r,r:.22,owner:i,age:0,fuse:1.6+this.rng.next()*1.2,bounce:.45,windK:.4,gravK:1,hitFighters:!1,obj:$e("cash"),dead:!1,trail:"cash",spin:8,onExplode:o=>this.explode(o.x,o.y,1.4,16,i)})}}gulls(t,e,i){q.play("gull");for(let s=0;s<3;s++){const a=i.x<t?-1:1,r=t+a*(26+s*4),o=e+18+s*2;this.addProjectile({kind:"gull",x:r,y:o,vx:-a*9,vy:0,r:.4,owner:i,age:-s*.4,fuse:7,bounce:0,windK:0,gravK:0,hitFighters:!0,obj:$e("gull"),dead:!1,data:{tx:t+(s-1)*1.8,ty:e,dive:!1},onExplode:c=>this.explode(c.x,c.y,1.9,25,i),onTick:(c,l)=>{if(c.age<0)return c.obj.visible=!1,!0;c.obj.visible=!0;const h=c.data.tx-c.x,u=c.data.ty-c.y,d=Math.hypot(h,u);!c.data.dive&&Math.abs(h)<6&&(c.data.dive=!0,q.play("gull",.7));const f=c.data.dive?18:10,v=c.data.dive?h/d*f:Math.sign(h)*f,p=c.data.dive?u/d*f:(c.data.ty+10-c.y)*.8;c.vx+=(v-c.vx)*Math.min(1,l*4),c.vy+=(p-c.vy)*Math.min(1,l*4),c.x+=c.vx*l,c.y+=c.vy*l,c.obj.position.set(c.x,c.y,.3),c.obj.rotation.z=Math.atan2(c.vy,Math.abs(c.vx))*(c.vx<0?-1:1),c.obj.rotation.y=c.vx<0?Math.PI:0,c.obj.scale.y=1+Math.sin(c.age*20)*.25,this.terrain.circleSolid(c.x,c.y,c.r)&&(c.fuse=0);for(const m of this.fighters)m.alive&&m!==i&&Math.abs(m.x-c.x)<.7&&c.y>m.y&&c.y<m.y+m.h&&(c.fuse=0);return!0}})}}urbanRenewal(t,e,i){const s=new dt(new Go(5.2,5.6,40),new Se({color:new Et(3,2,.3),toneMapped:!1,transparent:!0,side:ni}));s.position.set(t,e,1.7),q.play("siren",.4),this.addEffect({t:0,dur:1.1,obj:s,blocking:!0,focus:()=>[t,e],update:a=>{s.scale.setScalar(1+Math.sin(a.t*20)*.04),s.material.opacity=.5+.5*Math.sin(a.t*25)},end:()=>{this.scene.remove(s),this.explode(t,e,5.5,20,i,{knock:.6}),this.slowmo(.6)}})}blackHole(t,e,i){const s=$e("blackhole");s.position.set(t,e,.5),q.play("blackhole");const a=new Map;this.addEffect({t:0,dur:2.6,obj:s,blocking:!0,focus:()=>[t,e],update:(r,o)=>{const c=Math.min(1,r.t/.6);s.scale.setScalar(1+c*2.2+Math.sin(r.t*30)*.1);const l=s.getObjectByName("ring");l&&(l.rotation.z+=o*8),Math.floor(r.t*6)!==Math.floor((r.t-o)*6)&&this.terrain.carveCircle(t,e,.8+c*2.4,.9);for(let h=0;h<3;h++){const u=Math.random()*6.28,d=3+Math.random()*4;this.particles.fire.spawn({x:t+Math.cos(u)*d,y:e+Math.sin(u)*d,z:.6,vx:-Math.cos(u)*d*1.5,vy:-Math.sin(u)*d*1.5,vz:0,max:.6,size:.25,grow:-.3,r:1.6,g:.4,b:2.5,a:1,drag:0,grav:0,rot:0,vr:0})}for(const h of this.fighters){if(!h.alive)continue;const u=t-h.cx,d=e-h.cy,f=Math.hypot(u,d);if(f>10)continue;const v=(1-f/10)*40*o;if(h.vx+=u/(f||1)*v,h.vy+=d/(f||1)*v+qi*.5*o*(1-f/10),h.state==="normal"&&f<7&&(h.state="tumble",h.stateT=0),f<2.5){const p=(a.get(h)??0)+o;a.set(h,p),p>.4&&(a.set(h,0),this.damage(h,{amount:7,source:i,kind:"other"}))}}},end:()=>{this.scene.remove(s),this.explode(t,e,2.2,15,i,{knock:1.6})}})}addPad(t,e){const i={x:t,y:e,power:24,anchor:[t,e-.2],alive:!0,cooldown:0};this.map.pads.push(i),this.addPadVisual(i),q.play("build")}addPadVisual(t){const e=$e("pad");e.position.set(t.x,t.y,-.2),this.scene.add(e),this.padObjs.push({pad:t,obj:e})}addTempWall(t,e,i,s){this.terrain.addRect(t,e,i,s,ot.Concrete,8),this.tempWalls.push({x0:t,y0:e,x1:i,y1:s,turns:this.teams.length*3}),this.particles.puff((t+i)/2,e,12,{size:.7,color:[.7,.68,.62]}),q.play("build")}removeWall(t){const e=this.terrain,i=Math.floor(t.x0/j),s=Math.ceil(t.x1/j),a=Math.floor(t.y0/j),r=Math.ceil(t.y1/j);for(let o=a;o<r;o++)for(let c=i;c<s;c++)if(e.inside(c,o)){const l=e.idx(c,o);e.mat[l]===ot.Concrete&&e.tint[l]===8&&(e.mat[l]=0)}e.markDirty(i,a,s,r),this.particles.puff((t.x0+t.x1)/2,(t.y0+t.y1)/2,14,{size:.8,color:[.7,.68,.62]})}dropCrate(){const t=this.map.crates.length&&this.rng.chance(.5)?this.map.crates[this.rng.int(0,this.map.crates.length-1)]:null,e=t?t.x:this.rng.range(20,$t-20);if(t&&this.terrain.boxSolid(t.x-.5,t.y+.05,t.x+.5,t.y+1))return;const i=this.rng.chance(.45)?"health":"item",s=$e(i==="health"?"healthCrate":"crate"),a=$e("chute"),r=t&&t.y<70&&this.rng.chance(.5)?t.y+.05:92,o={x:e,y:r,vy:0,kind:i,obj:s,chute:a,landed:r<90,dead:!1};s.position.set(e,o.y,-.4),a.position.set(e,o.y,-.4),a.visible=!o.landed,this.scene.add(s,a),this.crates.push(o),this.events.toast(i==="health"?"Sağlık kutusu düştü!":"Ekipman kutusu düştü!")}updateCrates(t){for(const e of this.crates)if(!e.dead){if(this.terrain.boxSolid(e.x-.45,e.y-.05,e.x+.45,e.y)?(e.vy=0,e.landed=!0,e.chute.visible=!1):(e.landed=!1,e.vy=Math.max(e.vy-qi*t,e.chute.visible?-3:-30),e.y+=e.vy*t,this.terrain.boxSolid(e.x-.45,e.y,e.x+.45,e.y+.9)&&(e.y=(Math.floor(e.y/j)+1)*j,e.vy=0,e.landed=!0,e.chute.visible=!1),e.x+=this.wind*.08*t*(e.chute.visible?1:0)),e.obj.position.set(e.x,e.y,-.4),e.chute.position.set(e.x,e.y,-.4),e.y<this.waterLevel-.6){e.dead=!0,this.scene.remove(e.obj,e.chute);continue}for(const i of this.fighters)if(!(!i.alive||Math.abs(i.x-e.x)>.9||i.y>e.y+1||i.y+i.h<e.y)){if(e.dead=!0,this.scene.remove(e.obj,e.chute),q.play("pickup"),e.kind==="health")this.heal(i,25);else{const s=bc.filter(o=>isFinite(o.ammo)&&o.key!=="chute"),a=s[this.rng.int(0,s.length-1)],r=this.teams[i.team];r.ammo.set(a.key,(r.ammo.get(a.key)??0)+1),this.events.damage(i.x,i.y+i.h+.8,0,`+1 ${a.name}`,"#ffe060")}break}}}placeTomb(t){if(t.state==="drowned"){this.scene.remove(t.model.root);return}this.scene.remove(t.model.root);const e=$e("tombstone");e.position.set(t.x,t.y,-.3),this.scene.add(e),this.tombs.push(e),e._f=t}setInput(t){this.input=t}pressAction(){if(this.fwd("press",[this.aimAngle]))return;if(!this.canAct()){(this.phase==="retreat"||this.phase==="turn")&&this._detonatable&&!this._detonatable.dead&&this.detonate();return}const t=this.selected;t.mode==="aimPower"?!this.actionUsed&&this.ammoOf(t.key)>0&&(this.charging=!0,this.power=0):this.useItem()}releaseAction(){this.fwd("release",[this.aimAngle])||this.charging&&(this.charging=!1,this.canAct()&&this.useItem())}aimBy(t){this.aimAngle=Ie(this.aimAngle+t,-Math.PI/2+.05,Math.PI/2-.05),this.aimTouched=this.time,this.fwd("aim",[this.aimAngle,this.active?.facing??0])}aimAt(t,e){const i=this.active;if(!i)return;const s=t-i.x,a=e-(i.y+1);Math.abs(s)>.15&&(i.facing=s>0?1:-1),this.aimAngle=Ie(Math.atan2(a,Math.abs(s)),-Math.PI/2+.05,Math.PI/2-.05),this.aimTouched=this.time,this.fwd("aim",[this.aimAngle,i.facing])}setTarget(t,e){if(this.fwd("target",[t,e])){this.target=[t,e],q.play("click");return}this.target=[t,e],q.play("click")}toggleJet(){this.fwd("jet")||(this.canAct()||this.phase==="retreat"&&this.controlsTeam(this.activeTeam))&&this.useItem("jetpack")}update(t){if(this.paused)return;if(this.role==="client"){this.timeScale=this.slowT>0?.35:1,this.slowT-=t,this.time+=Math.min(.1,t),this.input.jump=!1,this.input.flip=!1;return}this.slowT>0?(this.slowT-=t,this.timeScale=.35):this.timeScale=1,this.accum+=Math.min(.1,t)*this.timeScale;let e=0;for(;this.accum>=Er&&e<5;)this.step(Er),this.accum-=Er,e++;e>=5&&(this.accum=0)}setDevScale(t){this.devScale=t}jumpToSuddenDeath(){this.elapsed=Math.max(this.elapsed,this.config.matchTime)}step(t){if(this.time+=t,this.phase!=="over"){if(this.elapsed+=t*this.devScale,!this.suddenDeath&&this.elapsed>=this.config.matchTime){this.suddenDeath=!0,q.play("siren"),q.setMusic("tense"),q.setSuddenDeathAmbience(!0),this.world.water.setTense(1),this.events.suddenDeath();for(const r of this.fighters)if(r.alive&&this.rng.chance(.4)){this.say(r,"water",!0);break}}this.suddenDeath&&(this.waterLevel=this.waterAt(this.elapsed-this.config.matchTime)),this.world.water.level=this.waterLevel}this.phaseT+=t;const e=this.active,i=this.teams[this.activeTeam]?.bot;let s=Ln;switch(this.phase){case"intro":this.phaseT>1.1&&(this.phase="turn",this.phaseT=0);break;case"turn":if(this.turnLeft-=t,this.turnLeft<=0){this.events.toast("Süre doldu!"),this.endTurnNow();break}s=i?i.update(t):this.inputOf(this.activeTeam),this.charging&&(this.power=Math.min(1,this.power+t/1.5),this.power>=1&&this.releaseAction());break;case"retreat":this.retreatLeft-=t,s=i?i.update(t):this.inputOf(this.activeTeam),this.retreatLeft<=0&&this.endTurnNow();break;case"resolve":{(!(this.projectiles.length>0||this.effects.some(o=>o.blocking)||this.fighters.some(o=>o.alive&&(o.busy||!o.onGround&&o.state!=="climb"&&o.state!=="hang"&&o.state!=="rope"&&Math.abs(o.vy)>.5)))&&this.phaseT>.8||this.phaseT>9)&&this.finishTurn();break}}e&&e.alive&&(this.phase==="turn"||this.phase==="retreat")?(e.jetOn&&s.jet&&e.fuel>0?q.jetpack(!0,1):q.jetpack(!1),e.aiming=this.phase==="turn"&&!this.actionUsed&&["aimPower","aim","melee"].includes(this.selected.mode),e.model.aimAngle=this.aimAngle,this.phase==="turn"&&s.mx!==0&&this.charging):e&&!e.alive&&(this.phase==="turn"||this.phase==="retreat")&&this.endTurnNow();const a=t;for(const r of this.map.platforms)this.updatePlatform(r,a);for(const r of this.fighters){const c=r===e&&(this.phase==="turn"||this.phase==="retreat")?this.charging?{...s,mx:0,jump:!1,flip:!1}:s:Ln;r.update(a,c,this)}this.pushApart(),this.updateProjectiles(a);for(const r of this.effects)r.t+=a,r.update(r,a);for(let r=this.effects.length-1;r>=0;r--){const o=this.effects[r];o.t>=o.dur&&(o.end?.(o),this.effects.splice(r,1))}this.updateCrates(a);for(const r of this.tombs){const o=this.terrain.groundBelow(r.position.x,r.position.y+.3,100);isFinite(o)&&o<r.position.y-.01&&(r.position.y=Math.max(o,r.position.y-15*t)),r.position.y<this.waterLevel-1&&(r.visible=!1)}this.phase!=="over"&&this.phase!=="resolve"&&this.aliveTeams().length<=1&&this.endTurnNow(),this.input.jump=!1,this.input.flip=!1;for(const r of this.netInputs.values())r.jump=!1,r.flip=!1}inputOf(t){const e=this.netInputs.get(t);return e||(this.controlsTeam(t)?this.input:Ln)}waterAt(t){const e=300/Math.max(10,this.config.waterTime),i=t*e,s=this.map.waterKeys;if(i>=s[s.length-1][0])return yo;for(let a=1;a<s.length;a++)if(i<=s[a][0]){const[r,o]=s[a-1],[c,l]=s[a];return ss(o,l,(i-r)/(c-r))}return yo}updatePlatform(t,e){t.phase=(t.phase+e/t.period)%1;const i=.5-.5*Math.cos(t.phase*Math.PI*2),s=ss(t.ax,t.bx,i),a=ss(t.ay,t.by,i);t.x===0&&t.y===0&&(t.x=s,t.y=a),t.vx=(s-t.x)/e,t.vy=(a-t.y)/e,t.x=s,t.y=a;const r=this.platObjs.find(o=>o.p===t);if(r){r.obj.position.set(t.x,t.y,-.3);const o=r.obj.getObjectByName("cable");o&&(o.scale.y=84-t.y,o.position.y=(84-t.y)/2)}}pushApart(){const t=this.fighters;for(let e=0;e<t.length;e++)for(let i=e+1;i<t.length;i++){const s=t[e],a=t[i];if(!s.alive||!a.alive)continue;const r=a.x-s.x,o=a.y+a.h/2-(s.y+s.h/2);if(Math.abs(r)<.62&&Math.abs(o)<1.4){const c=(.62-Math.abs(r))*.5*(r>=0?1:-1);s.moveX(this,-c),a.moveX(this,c);const l=s.vx-a.vx;if(Math.abs(l)>6){const h=l*.45;a.vx+=h,s.vx-=h,Math.abs(h)>4&&(a.knock(0,2),this.damage(a,{amount:Math.round(Math.abs(h)),kind:"other",source:s}))}}}}updateProjectiles(t){const e=qi*this.gravityMul;for(const i of this.projectiles){if(i.dead)continue;if(i.age+=t,i.age<0){i.obj.visible=!1;continue}if(i.obj.visible=!0,i.fuse>=0&&i.age>=i.fuse){this.detonateProj(i);continue}if(i.onTick&&i.onTick(i,t)){i.fuse>=0&&i.age>=i.fuse&&this.detonateProj(i);continue}i.vy-=e*i.gravK*t,i.vx+=this.wind*i.windK*t;const s=Math.hypot(i.vx,i.vy),a=Math.max(1,Math.ceil(s*t/.12));for(let r=0;r<a&&!i.dead;r++){const o=i.x+i.vx*t/a,c=i.y+i.vy*t/a;if(this.terrain.circleSolid(o,c,i.r))if(i.bounce>0){const[l,h]=this.terrain.normalAt(o,c),u=i.vx*l+i.vy*h;u<0&&(i.vx-=(1+i.bounce)*u*l,i.vy-=(1+i.bounce)*u*h,i.vx*=.92,Math.abs(u)>2&&q.play("bounce",Math.min(1,Math.abs(u)/12))),this.terrain.circleSolid(i.x,i.y,i.r)&&(i.y+=.1);break}else{i.x=o,i.y=c,this.detonateProj(i);break}if(i.x=o,i.y=c,i.hitFighters){for(const l of this.fighters)if(!(!l.alive||l===i.owner&&i.age<.35)&&Math.abs(l.x-i.x)<.45+i.r&&i.y>l.y-i.r&&i.y<l.y+l.h+i.r){this.detonateProj(i);break}}}if(!i.dead){if(i.y<this.waterLevel){this.particles.splash(i.x,this.waterLevel,14,.7),q.play("splash",.5),this.removeProj(i);continue}if(i.y<-10||i.x<-60||i.x>$t+60){this.removeProj(i);continue}i.obj.position.set(i.x,i.y,0),i.spin&&(i.obj.rotation.z-=i.spin*t*Math.sign(i.vx||1)),i.trail==="energy"&&this.particles.glow(i.x,i.y,.7,[.4,1.6,2],.25,0),i.trail==="fire"&&(this.particles.flame(i.x,i.y,-i.vx*.1,-i.vy*.1,.9),Math.random()<.5&&this.particles.puff(i.x,i.y,1,{size:.6,color:[.3,.25,.25],speed:.5})),i.trail==="cash"&&Math.random()<.3&&this.particles.puff(i.x,i.y,1,{size:.2,color:[.3,.75,.35],speed:1,grav:.3,life:1})}}for(let i=this.projectiles.length-1;i>=0;i--)this.projectiles[i].dead&&this.projectiles.splice(i,1)}detonateProj(t){t.dead||(t.dead=!0,this.scene.remove(t.obj),t.onExplode(t))}removeProj(t){t.dead=!0,this.scene.remove(t.obj)}finishTurn(){const t=this.aliveTeams();if(t.length<=1){let e;if(t.length===1)e={winner:t[0].index,draw:!1,reason:"Son hayatta kalan aile"};else{const i=Math.max(...this.teams.map(a=>a.hpSnapshot)),s=this.teams.filter(a=>a.hpSnapshot===i);e=s.length===1?{winner:s[0].index,draw:!1,reason:"Aynı anda elendiler — önceki toplam can üstünlüğü"}:{winner:null,draw:!0,reason:"Aynı anda elendiler, canlar eşit"}}this.gameOver(e);return}this.startTurn()}gameOver(t){this.phase="over",this.result=t,q.jetpack(!1);for(const a of this.fighters)a.alive&&(a.state=t.winner===a.team?"victory":"defeat",a.jetOn=!1,a.rope=null,a.chute=!1);const e=t.winner!==null?this.teams[t.winner]:null,i=this.teams.filter(a=>!a.bot),s=e?!e.bot:!1;if(q.setSuddenDeathAmbience(!1),q.setMusic(i.length===1?s?"victory":"defeat":"victory"),e){const a=e.fighters.find(r=>r.alive);a&&(this.say(a,"win",!0),this.active=a)}this.events.over(t)}focusPoint(){const t=this.active;if(this.role==="client"&&this.netCam){const r=this.projectiles.find(o=>!o.dead);return r?[r.obj.position.x,r.obj.position.y]:t&&(this.phase==="turn"||this.phase==="retreat"||this.phase==="intro")?[t.x,t.y+1]:[this.netCam[0],this.netCam[1]]}let e=t?t.x:$t/2,i=t?t.y+1:30;const s=this.projectiles.find(r=>!r.dead&&r.age>=0),a=this.effects.find(r=>r.focus);if(s)e=s.x,i=s.y;else if(a&&a.focus)[e,i]=a.focus();else if(this.phase==="resolve"){const r=this.fighters.find(o=>o.alive&&(o.busy||Math.abs(o.vy)>4));r&&(e=r.x,i=r.y+1)}return[e,i]}frame(t){const e=this.active,[i,s]=this.focusPoint();this.rig.follow(i,s),this.rig.update(t);const[a,r]=this.rig.halfExtents();this.lights.follow(this.rig.x,this.rig.y,a,r);const o=this.scene.fog;o.near=this.rig.dist+60,o.far=this.rig.dist+900,this.world.update(t*this.timeScale,this.rig.cam,this.rig.x,this.rig.y),this.particles.update(t*this.timeScale);for(const u of this.fighters)u.model.root.parent&&u.syncModel(t*this.timeScale,this.time);if(e&&e.rope&&e.state==="rope"){const u=e.rope.ax,d=e.rope.ay,f=e.x,v=e.y+1,p=Math.hypot(f-u,v-d);this.ropeLine.visible=!0,this.ropeLine.scale.set(1,p,1),this.ropeLine.position.set((u+f)/2,(d+v)/2,.1),this.ropeLine.rotation.z=Math.atan2(v-d,f-u)-Math.PI/2}else this.ropeLine.visible=!1;const c=!this.isBotTurn()&&this.controlsTeam(this.activeTeam),l=!!e&&e.alive&&this.phase==="turn"&&!this.actionUsed&&(this.selected.mode==="aimPower"||this.selected.mode==="aim"||this.selected.mode==="melee"),h=!!e&&e.alive&&this.phase==="turn"&&this.isBotTurn()&&this.teams[this.activeTeam].bot.aiming;if(l&&c||h){const u=this.aimAngle,d=Math.cos(u)*e.facing,f=Math.sin(u);this.aimArrow.visible=!0,this.aimArrow.position.set(e.x+d*2.2,e.y+1+f*2.2,.4),this.aimArrow.rotation.z=Math.atan2(f,d)-Math.PI/2;const v=this.selected.ballistic;if(v&&c){const p=[],m=v.speed*Math.max(.15,this.charging?this.power:.55);Ah(this,e.x+d*.9,e.y+1+f*.9,d*m,f*m,v,this.wind,1.1,1/60,e,p),this.traj.set(p)}else this.traj.set([])}else this.aimArrow.visible=!1,this.traj.set([]);this.target&&this.phase==="turn"&&this.selected.mode==="target"?(this.targetMarker.visible=!0,this.targetMarker.position.set(this.target[0],this.target[1],1.8),this.targetMarker.rotation.z+=t*2):this.targetMarker.visible=!1}dispose(){q.jetpack(!1),this.world.dispose();for(const t of this.fighters)t.model.dispose();this.scene.traverse(t=>{const e=t;e.isMesh&&e.geometry?.dispose()})}}const fv={move:["#1fb5b0","#0a4a5a"],defense:["#3a7ad8","#0c2050"],fantastic:["#9a4ae0","#2a0c50"],mafia:["#b0202e","#3a0810"],strategy:["#3aa04a","#0c3a14"],legend:["#e0b040","#5a3a08"]},Ot=(n,t,e="#1a1010",i=3)=>{n.fillStyle=t,n.fill(),n.strokeStyle=e,n.lineWidth=i,n.stroke()},pi=(n,t,e,i)=>{n.beginPath(),n.arc(t,e,i,0,Math.PI*2)},de=(n,t,e,i,s,a)=>{n.beginPath(),n.roundRect(t,e,i,s,a)},pv={jetpack:n=>{de(n,30,26,18,44,8),Ot(n,"#e0b040"),de(n,52,26,18,44,8),Ot(n,"#e0b040"),n.beginPath(),n.moveTo(32,72),n.lineTo(39,92),n.lineTo(46,72),Ot(n,"#ff8a20","#ffd060",2),n.beginPath(),n.moveTo(54,72),n.lineTo(61,92),n.lineTo(68,72),Ot(n,"#ff8a20","#ffd060",2),de(n,44,34,12,10,3),Ot(n,"#555")},chute:n=>{n.beginPath(),n.moveTo(16,50),n.quadraticCurveTo(50,4,84,50),n.closePath(),Ot(n,"#f4f0e6");for(const t of[33,50,67])n.beginPath(),n.moveTo(t,50),n.quadraticCurveTo(t,30,t-2,22),n.strokeStyle="#c0392b",n.lineWidth=4,n.stroke();n.strokeStyle="#ddd",n.lineWidth=2;for(const t of[16,40,60,84])n.beginPath(),n.moveTo(t,50),n.lineTo(50,78),n.stroke();de(n,42,74,16,16,4),Ot(n,"#7a4a2a")},hook:n=>{n.strokeStyle="#c8a878",n.lineWidth=5,n.beginPath(),n.moveTo(18,88),n.bezierCurveTo(30,60,40,50,55,38),n.stroke(),n.beginPath(),n.moveTo(55,38),n.lineTo(72,20),n.strokeStyle="#ccc",n.lineWidth=7,n.stroke(),n.beginPath(),n.arc(66,34,13,-2.2,1.2),n.strokeStyle="#ddd",n.lineWidth=6,n.stroke(),n.beginPath(),n.arc(78,22,10,1.6,4.4),n.stroke()},teleport:n=>{for(let t=0;t<3;t++)n.beginPath(),n.ellipse(50,50,34-t*10,14-t*4,0,0,Math.PI*2),n.strokeStyle=["#c070ff","#e0a0ff","#fff"][t],n.lineWidth=5,n.stroke();for(let t=0;t<6;t++){const e=t*1.05;pi(n,50+Math.cos(e)*30,50+Math.sin(e)*30-10,3),Ot(n,"#fff","#fff",1)}},boots:n=>{n.beginPath(),n.moveTo(30,20),n.lineTo(52,20),n.lineTo(54,56),n.lineTo(80,64),n.lineTo(80,76),n.lineTo(26,76),n.closePath(),Ot(n,"#e04040"),de(n,24,76,58,8,3),Ot(n,"#fff"),n.strokeStyle="#ffe060",n.lineWidth=4;for(const t of[32,50,68])n.beginPath(),n.moveTo(t,88),n.lineTo(t-4,96),n.stroke();n.beginPath(),n.moveTo(34,34),n.lineTo(48,30),n.moveTo(34,44),n.lineTo(48,40),n.strokeStyle="#fff",n.lineWidth=3,n.stroke()},pad:n=>{n.beginPath(),n.ellipse(50,74,34,10,0,0,Math.PI*2),Ot(n,"#2a2a32"),n.beginPath(),n.ellipse(50,70,26,7,0,0,Math.PI*2),Ot(n,"#30e0d8","#fff",2);for(const[t,e]of[[52,1],[36,.8],[20,.6]])n.beginPath(),n.moveTo(50-16*e,t+8),n.lineTo(50,t-4),n.lineTo(50+16*e,t+8),n.strokeStyle="#7ff5e8",n.lineWidth=6,n.stroke()},shield:n=>{n.beginPath(),n.moveTo(50,12),n.lineTo(82,24),n.quadraticCurveTo(82,70,50,90),n.quadraticCurveTo(18,70,18,24),n.closePath(),Ot(n,"#3aa0ff","#d0f0ff",4),n.beginPath(),n.moveTo(50,22),n.lineTo(72,30),n.quadraticCurveTo(72,64,50,80),n.closePath(),n.fillStyle="rgba(255,255,255,0.3)",n.fill()},invis:n=>{n.globalAlpha=.55,pi(n,50,32,16),Ot(n,"#ddd","#fff",3),de(n,30,48,40,38,14),Ot(n,"#ddd","#fff",3),n.globalAlpha=1,n.setLineDash([6,5]),pi(n,50,50,40),n.strokeStyle="#fff",n.lineWidth=3,n.stroke(),n.setLineDash([])},wall:n=>{for(let t=0;t<4;t++)for(let e=0;e<3;e++)de(n,18+e*22+t%2*11-6,20+t*16,20,14,2),Ot(n,"#a0a0a0","#444",2)},heal:n=>{de(n,40,16,20,68,4),Ot(n,"#ff4a4a","#fff",4),de(n,16,40,68,20,4),Ot(n,"#ff4a4a","#fff",4),de(n,41,41,18,18,0),n.fillStyle="#ff4a4a",n.fill()},fallguard:n=>{n.beginPath(),n.moveTo(50,14),n.lineTo(50,60),n.strokeStyle="#fff",n.lineWidth=8,n.stroke(),n.beginPath(),n.moveTo(36,48),n.lineTo(50,64),n.lineTo(64,48),n.stroke(),n.beginPath(),n.ellipse(50,80,32,9,0,0,Math.PI*2),Ot(n,"#ffa040","#fff",3)},blackhole:n=>{const t=n.createRadialGradient(50,50,4,50,50,40);t.addColorStop(0,"#000"),t.addColorStop(.45,"#000"),t.addColorStop(.55,"#c060ff"),t.addColorStop(1,"rgba(80,0,140,0)"),n.fillStyle=t,pi(n,50,50,40),n.fill(),n.strokeStyle="#f0c0ff",n.lineWidth=3;for(let e=0;e<3;e++)n.beginPath(),n.arc(50,50,22+e*7,e,e+2.4),n.stroke()},glove:n=>{n.strokeStyle="#aaa",n.lineWidth=4,n.beginPath();for(let t=0;t<6;t++)n.lineTo(14+t*5,t%2?60:44);n.stroke(),pi(n,60,50,24),Ot(n,"#e02020","#fff",3),pi(n,50,36,9),Ot(n,"#e02020","#fff",2),de(n,34,42,10,18,3),Ot(n,"#f4f0e8")},meteor:n=>{for(let t=0;t<3;t++)n.beginPath(),n.moveTo(80-t*10,14+t*4),n.lineTo(46-t*6,50+t*6),n.strokeStyle=["#ffd060","#ff8a20","#ff4010"][t],n.lineWidth=10-t*2,n.lineCap="round",n.stroke();pi(n,38,64,18),Ot(n,"#5a3a2a","#ff6020",4)},storm:n=>{n.beginPath(),n.ellipse(50,30,32,16,0,0,Math.PI*2),Ot(n,"#5a6070","#aab",3),n.beginPath(),n.moveTo(52,40),n.lineTo(38,64),n.lineTo(52,62),n.lineTo(42,92),n.lineTo(66,56),n.lineTo(52,58),n.lineTo(62,40),n.closePath(),Ot(n,"#ffe060","#fff",2)},magnet:n=>{n.beginPath(),n.arc(50,46,26,Math.PI,0),n.lineTo(76,76),n.lineTo(62,76),n.lineTo(62,46),n.arc(50,46,12,0,Math.PI,!0),n.lineTo(38,76),n.lineTo(24,76),n.closePath(),Ot(n,"#e02020","#fff",3),de(n,24,70,14,12,2),Ot(n,"#ddd"),de(n,62,70,14,12,2),Ot(n,"#ddd")},tornado:n=>{for(let t=0;t<6;t++)n.beginPath(),n.ellipse(50+Math.sin(t)*4,18+t*13,34-t*5,6,0,0,Math.PI*2),n.strokeStyle="#e0e0f0",n.lineWidth=5,n.stroke()},energy:n=>{const t=n.createRadialGradient(56,50,2,56,50,26);t.addColorStop(0,"#fff"),t.addColorStop(.5,"#60f0ff"),t.addColorStop(1,"rgba(0,160,255,0)"),n.fillStyle=t,pi(n,56,50,26),n.fill(),n.strokeStyle="#a0f8ff",n.lineWidth=4;for(let e=0;e<3;e++)n.beginPath(),n.moveTo(10,36+e*14),n.lineTo(34,40+e*10),n.stroke()},ball:n=>{pi(n,50,52,30),Ot(n,"#e8402a","#fff",3),n.beginPath(),n.ellipse(50,52,30,9,-.4,0,Math.PI*2),n.strokeStyle="#ffe060",n.lineWidth=6,n.stroke(),n.beginPath(),n.arc(40,40,8,3.5,5),n.strokeStyle="rgba(255,255,255,0.7)",n.lineWidth=4,n.stroke()},slap:n=>{n.beginPath(),n.moveTo(30,84),n.lineTo(28,46),n.quadraticCurveTo(26,36,34,36),n.lineTo(36,22),n.quadraticCurveTo(42,14,46,22),n.lineTo(48,16),n.quadraticCurveTo(54,10,58,18),n.lineTo(60,20),n.quadraticCurveTo(66,16,68,24),n.lineTo(68,50),n.lineTo(80,40),n.quadraticCurveTo(88,42,82,52),n.lineTo(66,84),n.closePath(),Ot(n,"#f0b088","#5a2a10",3),n.strokeStyle="#ffe060",n.lineWidth=4;for(const t of[-.6,0,.6])n.beginPath(),n.moveTo(88+Math.cos(t)*2,20+Math.sin(t)*2),n.lineTo(88+Math.cos(t)*10,20+Math.sin(t)*10),n.stroke();pi(n,54,64,6),Ot(n,"#e0b040","#8a6010",2)},minibus:n=>{de(n,12,34,76,38,8),Ot(n,"#15161a","#e0b040",3),de(n,18,40,46,14,3),Ot(n,"#5a7090","#333",2),pi(n,28,74,9),Ot(n,"#333","#999",3),pi(n,72,74,9),Ot(n,"#333","#999",3),de(n,80,50,8,8,2),Ot(n,"#ffe080")},money:n=>{n.beginPath(),n.moveTo(30,40),n.quadraticCurveTo(18,88,50,88),n.quadraticCurveTo(82,88,70,40),n.closePath(),Ot(n,"#c8a050","#5a3a10",3),de(n,38,28,24,12,4),Ot(n,"#a08030","#5a3a10",3),n.fillStyle="#2a7a2a",n.font="900 32px Georgia",n.textAlign="center",n.fillText("₺",50,76);for(const[t,e,i]of[[18,22,-.4],[80,18,.5],[86,50,.2]])n.save(),n.translate(t,e),n.rotate(i),de(n,-10,-5,20,10,1),Ot(n,"#5ac05a","#1a5a1a",2),n.restore()},gulls:n=>{for(const[t,e,i]of[[34,40,1],[64,30,.8],[62,64,.9]])n.save(),n.translate(t,e),n.scale(i,i),n.beginPath(),n.moveTo(-22,-4),n.quadraticCurveTo(-10,-16,0,0),n.quadraticCurveTo(10,-16,22,-4),n.strokeStyle="#fff",n.lineWidth=6,n.lineCap="round",n.stroke(),pi(n,0,2,4),Ot(n,"#fff","#fff",1),n.restore()},tea:n=>{n.beginPath(),n.moveTo(36,26),n.quadraticCurveTo(30,50,40,60),n.quadraticCurveTo(30,70,36,84),n.lineTo(64,84),n.quadraticCurveTo(70,70,60,60),n.quadraticCurveTo(70,50,64,26),n.closePath(),Ot(n,"rgba(255,255,255,0.35)","#fff",3),n.beginPath(),n.moveTo(34,40),n.quadraticCurveTo(32,52,40,60),n.quadraticCurveTo(32,70,37,82),n.lineTo(63,82),n.quadraticCurveTo(68,70,60,60),n.quadraticCurveTo(68,52,66,40),n.closePath(),n.fillStyle="#c0301a",n.fill(),n.beginPath(),n.ellipse(50,88,26,6,0,0,Math.PI*2),Ot(n,"#ddd","#888",2),n.strokeStyle="rgba(255,255,255,0.8)",n.lineWidth=3;for(const t of[44,56])n.beginPath(),n.moveTo(t,20),n.quadraticCurveTo(t+6,12,t,6),n.stroke()},builder:n=>{n.beginPath(),n.moveTo(18,56),n.quadraticCurveTo(50,10,82,56),n.closePath(),Ot(n,"#ffd020","#5a4a0a",3),de(n,12,54,76,10,3),Ot(n,"#ffd020","#5a4a0a",3),de(n,44,22,12,30,3),Ot(n,"#ffe060","#5a4a0a",2),de(n,22,70,56,14,2),Ot(n,"#a0a0a0","#444",2)},urban:n=>{de(n,22,30,24,56,2),Ot(n,"#c8a080","#333",3),de(n,54,46,24,40,2),Ot(n,"#a0a0b0","#333",3);for(let t=0;t<3;t++)de(n,27,36+t*15,6,8,1),Ot(n,"#ffe080","#333",1),de(n,35,36+t*15,6,8,1),Ot(n,"#ffe080","#333",1);n.beginPath(),n.moveTo(10,20),n.lineTo(90,90),n.moveTo(90,20),n.lineTo(10,90),n.strokeStyle="#ff3030",n.lineWidth=8,n.stroke()},wind:n=>{n.strokeStyle="#fff",n.lineWidth=6,n.lineCap="round",n.beginPath(),n.moveTo(14,36),n.lineTo(62,36),n.arc(62,26,10,Math.PI/2,-Math.PI*.9,!0),n.stroke(),n.beginPath(),n.moveTo(14,56),n.lineTo(76,56),n.arc(76,66,10,-Math.PI/2,Math.PI*.9),n.stroke(),n.beginPath(),n.moveTo(14,76),n.lineTo(50,76),n.stroke(),n.beginPath(),n.moveTo(84,80),n.lineTo(70,88),n.lineTo(84,96),n.strokeStyle="#ffe060",n.stroke()},freeze:n=>{n.strokeStyle="#d0f4ff",n.lineWidth=6,n.lineCap="round";for(let t=0;t<3;t++){const e=t*Math.PI/3;n.beginPath(),n.moveTo(50-Math.cos(e)*34,50-Math.sin(e)*34),n.lineTo(50+Math.cos(e)*34,50+Math.sin(e)*34),n.stroke()}for(let t=0;t<6;t++){const e=t*Math.PI/3,i=50+Math.cos(e)*22,s=50+Math.sin(e)*22;n.beginPath(),n.moveTo(i+Math.cos(e+.8)*8,s+Math.sin(e+.8)*8),n.lineTo(i,s),n.lineTo(i+Math.cos(e-.8)*8,s+Math.sin(e-.8)*8),n.lineWidth=4,n.stroke()}},bridge:n=>{for(let t=0;t<6;t++)de(n,12+t*13,52-t*4,12,10,2),Ot(n,"#a0703a","#4a2a10",2);n.strokeStyle="#c8a878",n.lineWidth=3,n.beginPath(),n.moveTo(12,40),n.quadraticCurveTo(50,46,88,18),n.stroke(),de(n,8,56,8,34,2),Ot(n,"#7a4a2a"),de(n,84,34,8,54,2),Ot(n,"#7a4a2a")}},Sc=n=>{n.globalAlpha=.6,de(n,30,46,40,34,6),Ot(n,"#888","#222",3),n.beginPath(),n.arc(50,46,13,Math.PI,0),n.strokeStyle="#888",n.lineWidth=7,n.stroke(),n.globalAlpha=1},wc=new Map;function Mo(n,t=96){const e=n+t,i=wc.get(e);if(i)return i;const s=ys.find(d=>d.key===n),a=document.createElement("canvas");a.width=a.height=t;const r=a.getContext("2d");r.scale(t/100,t/100);const[o,c]=fv[s?.cat??"move"],l=r.createLinearGradient(0,0,0,100);l.addColorStop(0,o),l.addColorStop(1,c),de(r,3,3,94,94,20),r.fillStyle=l,r.fill();const h=r.createLinearGradient(0,0,0,50);h.addColorStop(0,"rgba(255,255,255,0.35)"),h.addColorStop(1,"rgba(255,255,255,0)"),de(r,6,6,88,44,16),r.fillStyle=h,r.fill(),r.save(),r.translate(5,5),r.scale(.9,.9),r.lineJoin="round",r.lineCap="round",(s&&s.implemented?pv[n]??Sc:Sc)(r),r.restore(),de(r,3,3,94,94,20),r.strokeStyle="#e8c060",r.lineWidth=5,r.stroke(),de(r,8,8,84,84,16),r.strokeStyle="rgba(0,0,0,0.35)",r.lineWidth=2,r.stroke();const u=a.toDataURL();return wc.set(e,u),u}const Mi={pause:'<svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',zoomIn:'<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="none" stroke-width="2.5"/><path d="M15 15l5.5 5.5" stroke-width="3" stroke-linecap="round"/><path d="M7 10h6M10 7v6" stroke-width="2.2"/></svg>',zoomOut:'<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="none" stroke-width="2.5"/><path d="M15 15l5.5 5.5" stroke-width="3" stroke-linecap="round"/><path d="M7 10h6" stroke-width="2.2"/></svg>',map:'<svg viewBox="0 0 24 24"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="none" stroke-width="2" stroke-linejoin="round"/><path d="M9 4v14M15 6v14" stroke-width="1.6"/></svg>',center:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="none" stroke-width="2"/><circle cx="12" cy="12" r="2.5"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4" stroke-width="2"/></svg>',bag:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2z" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 016 0v2" fill="none" stroke-width="2"/><path d="M8 12h8" stroke-width="1.6"/></svg>',jump:'<svg viewBox="0 0 24 24"><path d="M12 3l7 8h-4v9H9v-9H5z" stroke-linejoin="round" stroke-width="1.5"/></svg>',flip:'<svg viewBox="0 0 24 24"><path d="M19 15a7 7 0 11-2-8" fill="none" stroke-width="2.8" stroke-linecap="round"/><path d="M19 2v6h-6" fill="none" stroke-width="2.8" stroke-linejoin="round"/></svg>',jet:'<svg viewBox="0 0 24 24"><rect x="6" y="3" width="5" height="12" rx="2.5"/><rect x="13" y="3" width="5" height="12" rx="2.5"/><path d="M7 16l1.5 5 1.5-5M14 16l1.5 5 1.5-5" stroke-width="1.4" fill="#ffb040" stroke="#ffd070"/></svg>',close:'<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke-width="3" stroke-linecap="round"/></svg>',water:'<svg viewBox="0 0 24 24"><path d="M2 9c3-3 5 3 8 0s5 3 8 0 3 0 4 0M2 15c3-3 5 3 8 0s5 3 8 0 3 0 4 0" fill="none" stroke-width="2.4" stroke-linecap="round"/></svg>'},Ht=(n,t="",e="")=>{const i=document.createElement(n);return t&&(i.className=t),e&&(i.innerHTML=e),i},Tc=n=>(n=Math.max(0,Math.ceil(n)),`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`);class mv{constructor(t,e){this.game=t,this.cb=e,this.root=Ht("div",""),this.teamsEl=Ht("div","teams"),this.timerEl=Ht("div","timer"),this.clockEl=Ht("div","clock"),this.windEl=Ht("div","wind"),this.minimap=document.createElement("canvas"),this.mmDirty=!0,this.actionBtn=Ht("div","action ui"),this.jetBtn=Ht("div","cbtn ui"),this.bagBtn=Ht("div","cbtn ui"),this.jumpBtn=Ht("div","cbtn ui"),this.flipBtn=Ht("div","cbtn ui"),this.joy=Ht("div","joy ui"),this.knob=Ht("div","knob"),this.powerEl=Ht("div","power"),this.hintEl=Ht("div","hint"),this.fuelEl=Ht("div","fuel"),this.labels=new Map,this.bubbles=new Map,this.invEl=null,this.invCat="all",this.keys=new Set,this.joyVec={x:0,y:0},this.joyId=-1,this.joyRun=!1,this.jetHeld=!1,this.jumpQ=!1,this.flipQ=!1,this.touches=new Map,this.pinch=null,this.mouse={down:!1,x:0,y:0,sx:0,sy:0,mode:"pan"},this.disposers=[],this.mmVer=-1,this.mmT=0,this.root.id="hud";const i=t;this.root.appendChild(this.teamsEl);const s=Ht("div","topc");s.append(this.clockEl,this.timerEl,this.windEl),this.root.appendChild(s);const a=Ht("div","topr");this.minimap.id="minimap",this.minimap.className="ui",this.minimap.width=460,this.minimap.height=148,this.mmCtx=this.minimap.getContext("2d"),this.terrainImg=this.mmCtx.createImageData(ae/4,Ke/4);const r=Ht("div","iconrow"),o=(d,f,v)=>{const p=Ht("div","ibtn ui",d);return p.title=f,p.addEventListener("pointerdown",m=>{m.stopPropagation(),q.play("ui"),v()}),p};r.append(o(Mi.zoomIn,"Yakınlaştır",()=>i.rig.zoomBy(.75)),o(Mi.zoomOut,"Uzaklaştır",()=>i.rig.zoomBy(1.33)),o(Mi.map,"Tüm harita",()=>i.rig.setOverview(!i.rig.overview)),o(Mi.center,"Karaktere dön",()=>i.rig.recenter()),o(Mi.pause,"Duraklat",()=>this.cb.pause())),a.append(this.minimap,r),this.root.appendChild(a),this.minimap.addEventListener("pointerdown",d=>{d.stopPropagation();const f=this.minimap.getBoundingClientRect(),v=(d.clientX-f.left)/f.width*$t,p=(1-(d.clientY-f.top)/f.height)*Pi;i.rig.overview=!1,i.rig.manual=!0,i.rig.tx=v,i.rig.ty=p});const c=Ht("div","botl");this.joy.append(Ht("div","run"),this.knob),this.jumpBtn.innerHTML=Mi.jump+"<small>ZIPLA</small>",this.flipBtn.innerHTML=Mi.flip+"<small>TAKLA</small>";const l=Ht("div","colr");l.append(this.flipBtn,this.jumpBtn),c.append(this.joy,l),this.root.appendChild(c);const h=Ht("div","botr"),u=Ht("div","colr");this.jetBtn.innerHTML=Mi.jet+"<small>JETPACK</small>",this.bagBtn.innerHTML=Mi.bag+"<small>ÇANTA</small>",u.append(this.fuelEl,this.jetBtn,this.bagBtn),this.fuelEl.innerHTML="<i></i>",this.actionBtn.innerHTML='<svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="6"/><circle class="pr" cx="50" cy="50" r="46" fill="none" stroke="#ffe060" stroke-width="6" stroke-dasharray="289" stroke-dashoffset="289" stroke-linecap="round"/></svg><img alt=""><small></small><div class="ammo"></div>',h.append(u,this.actionBtn),this.root.appendChild(h),this.powerEl.innerHTML="<i></i>",this.root.appendChild(this.powerEl),this.root.appendChild(this.hintEl),wr()||(this.joy.style.display="none",l.style.display="none"),this.bindControls()}on(t,e,i,s){t.addEventListener(e,i,s),this.disposers.push(()=>t.removeEventListener(e,i,s))}hold(t,e,i){const s=new Set;this.on(t,"pointerdown",r=>{r.preventDefault(),r.stopPropagation(),s.add(r.pointerId);try{t.setPointerCapture(r.pointerId)}catch{}t.classList.add("pressed"),q.unlock(),e()});const a=r=>{s.has(r.pointerId)&&(s.delete(r.pointerId),t.classList.remove("pressed"),i?.())};this.on(t,"pointerup",a),this.on(t,"pointercancel",a)}bindControls(){const t=this.game;this.hold(this.actionBtn,()=>t.pressAction(),()=>t.releaseAction()),this.hold(this.jumpBtn,()=>{this.jumpQ=!0}),this.hold(this.flipBtn,()=>{this.flipQ=!0}),this.hold(this.jetBtn,()=>{t.active&&!t.active.jetOn&&t.toggleJet(),this.jetHeld=!0},()=>{this.jetHeld=!1}),this.hold(this.bagBtn,()=>this.toggleInventory());const e=l=>{const h=this.joy.getBoundingClientRect(),u=h.left+h.width/2,d=h.top+h.height/2;let f=(l.clientX-u)/(h.width/2),v=(l.clientY-d)/(h.height/2);const p=Math.hypot(f,v);this.joyRun=p>1.05,p>1&&(f/=p,v/=p),this.joyVec={x:f,y:-v},this.knob.style.transform=`translate(${f*h.width*.32}px,${v*h.height*.32}px)`,this.joy.classList.toggle("running",this.joyRun)};this.on(this.joy,"pointerdown",l=>{l.preventDefault(),l.stopPropagation(),q.unlock(),this.joyId=l.pointerId;try{this.joy.setPointerCapture(l.pointerId)}catch{}e(l)}),this.on(this.joy,"pointermove",l=>{l.pointerId===this.joyId&&e(l)});const i=l=>{l.pointerId===this.joyId&&(this.joyId=-1,this.joyVec={x:0,y:0},this.joyRun=!1,this.knob.style.transform="",this.joy.classList.remove("running"))};this.on(this.joy,"pointerup",i),this.on(this.joy,"pointercancel",i),this.on(window,"keydown",l=>{if(this.invEl&&l.code!=="KeyB"&&l.code!=="Tab"&&l.code!=="Escape")return;q.unlock();const h=l.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab","Backspace"].includes(h)&&l.preventDefault(),l.repeat){this.keys.add(h);return}switch(this.keys.add(h),h){case"Space":t.pressAction();break;case"Enter":case"KeyK":this.jumpQ=!0;break;case"Backspace":case"KeyL":this.flipQ=!0;break;case"KeyJ":case"KeyE":t.active&&!t.active.jetOn&&t.toggleJet();break;case"KeyB":case"Tab":this.toggleInventory();break;case"KeyP":case"Escape":this.invEl?this.toggleInventory():this.cb.pause();break;case"KeyC":t.rig.recenter();break;case"KeyM":t.rig.setOverview(!t.rig.overview);break;case"Equal":case"NumpadAdd":t.rig.zoomBy(.8);break;case"Minus":case"NumpadSubtract":t.rig.zoomBy(1.25);break;case"KeyG":t.useItem("chute");break;case"KeyH":t.selectItem("hook");break;case"KeyT":t.skipTurn();break;default:if(h.startsWith("Digit")){const d=["energy","ball","slap","meteor","shield","teleport","hook","blackhole","minibus"][+h.slice(5)-1];d&&t.selectItem(d)}}}),this.on(window,"keyup",l=>{this.keys.delete(l.code),l.code==="Space"&&t.releaseAction()}),this.on(window,"blur",()=>{this.keys.clear(),t.releaseAction()});const s=document.getElementById("gl"),a=(l,h)=>{const u=t.active;if(!u)return!1;const[d,f]=t.rig.worldToScreen(u.x,u.y+1,0,innerWidth,innerHeight);return Math.hypot(d-l,f-h)<Math.max(90,innerHeight*.16)},r=()=>["aimPower","aim","melee"].includes(t.selected.mode)&&t.canAct()&&!t.actionUsed,o=()=>t.selected.mode==="target"&&t.canAct();this.on(s,"pointerdown",l=>{if(q.unlock(),l.pointerType==="mouse"){if(l.button===2&&o()){const[u,d]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.setTarget(u,d);return}if(this.mouse={down:!0,x:l.clientX,y:l.clientY,sx:l.clientX,sy:l.clientY,mode:r()&&a(l.clientX,l.clientY)?"aim":o()?"tap":"pan"},this.mouse.mode==="aim"){const[u,d]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.aimAt(u,d)}return}const h=r()&&a(l.clientX,l.clientY)?"aim":o()?"tap":"pan";if(this.touches.set(l.pointerId,{x:l.clientX,y:l.clientY,sx:l.clientX,sy:l.clientY,mode:h,t:performance.now()}),this.touches.size===2){const[u,d]=[...this.touches.values()];this.pinch={d:Math.hypot(u.x-d.x,u.y-d.y)}}}),this.on(window,"pointermove",l=>{if(l.pointerType==="mouse"){if(!this.mouse.down)return;const f=l.clientX-this.mouse.x,v=l.clientY-this.mouse.y;if(this.mouse.x=l.clientX,this.mouse.y=l.clientY,this.mouse.mode==="aim"){const[p,m]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.aimAt(p,m)}else(this.mouse.mode==="pan"||Math.hypot(l.clientX-this.mouse.sx,l.clientY-this.mouse.sy)>10)&&(this.mouse.mode=this.mouse.mode==="tap"?"pan":this.mouse.mode,this.mouse.mode==="pan"&&t.rig.pan(f,v,innerHeight));return}const h=this.touches.get(l.pointerId);if(!h)return;const u=l.clientX-h.x,d=l.clientY-h.y;if(h.x=l.clientX,h.y=l.clientY,this.touches.size>=2&&this.pinch){const[f,v]=[...this.touches.values()],p=Math.hypot(f.x-v.x,f.y-v.y);p>10&&(t.rig.zoomBy(this.pinch.d/p),this.pinch.d=p);return}if(h.mode==="aim"){const[f,v]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.aimAt(f,v)}else h.mode==="tap"&&Math.hypot(l.clientX-h.sx,l.clientY-h.sy)>14&&(h.mode="pan"),h.mode==="pan"&&t.rig.pan(u,d,innerHeight)});const c=l=>{if(l.pointerType==="mouse"){if(this.mouse.down&&this.mouse.mode==="tap"){const[u,d]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.setTarget(u,d)}this.mouse.down=!1;return}const h=this.touches.get(l.pointerId);if(h&&h.mode==="tap"&&this.touches.size===1){const[u,d]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.setTarget(u,d)}this.touches.delete(l.pointerId),this.touches.size<2&&(this.pinch=null)};this.on(window,"pointerup",c),this.on(window,"pointercancel",c),this.on(s,"wheel",l=>{l.preventDefault(),t.rig.zoomBy(l.deltaY>0?1.12:.89)},{passive:!1}),this.on(s,"contextmenu",l=>l.preventDefault())}controls(){const t=this.keys,e=this.game;let i=this.joyVec.x,s=this.joyVec.y;(t.has("KeyA")||t.has("ArrowLeft"))&&(i=-1),(t.has("KeyD")||t.has("ArrowRight"))&&(i=1);let a=t.has("KeyW")||t.has("ArrowUp"),r=t.has("KeyS")||t.has("ArrowDown");Math.abs(this.joyVec.x)<.25&&(i=i===this.joyVec.x?0:i);const o=e.active;o&&o.aiming&&o.state==="normal"&&!o.inLadder(e)&&!o.jetOn&&(a||r)&&(e.aimBy((a?1:-1)*.025),a=r=!1),a&&(s=1),r&&(s=-1),Math.abs(s)<.45&&(s=0);const l={mx:Math.abs(i)<.2?0:Math.sign(i)*Math.min(1,Math.abs(i)*1.3),my:s,run:t.has("ShiftLeft")||t.has("ShiftRight")||this.joyRun,jump:this.jumpQ,flip:this.flipQ,jet:this.jetHeld||t.has("KeyJ")||t.has("KeyE")};return this.jumpQ=!1,this.flipQ=!1,l}toggleInventory(){if(this.invEl){this.invEl.remove(),this.invEl=null;return}q.play("ui");const t=Ht("div","overlay"),e=Ht("div","panel inv"),i=Ht("header");i.append(Ht("h2","goldtext","Ekipman Çantası"));const s=Ht("div","ibtn",Mi.close);s.addEventListener("pointerdown",l=>{l.stopPropagation(),this.toggleInventory()}),i.append(s);const a=Ht("div","tabs"),r=Ht("div","grid"),o=["all","move","defense","fantastic","mafia","strategy","legend"],c=()=>{a.innerHTML="",r.innerHTML="";for(const h of o){const u=Ht("div","tab"+(h===this.invCat?" on":""),h==="all"?"Tümü":Eh[h]);u.addEventListener("pointerup",()=>{this.invCat=h,c()}),a.append(u)}const l=this.game;for(const h of ys){if(this.invCat!=="all"&&h.cat!==this.invCat)continue;const u=l.ammoOf(h.key),d=h.implemented&&u>0&&(!h.action||!l.actionUsed),f=Ht("div","card"+(d?"":" off")+(l.selected.key===h.key?" sel":"")),v=document.createElement("img");v.src=Mo(h.key,104),v.alt=h.name;const p=Ht("div");p.append(Ht("div","t",`${String(h.no).padStart(2,"0")}. ${h.name}`),Ht("div","d",h.implemented?h.desc:"Bu ekipman henüz geliştirilmedi (Aşama 3).")),h.implemented&&!h.action&&p.append(Ht("div","tag","Aksiyon harcamaz")),f.append(v,p,Ht("div","q",h.implemented?isFinite(u)?"×"+u:"∞":"")),d&&f.addEventListener("pointerup",g=>{Math.abs(g.clientY-m)>8||l.selectItem(h.key)&&this.toggleInventory()});let m=0;f.addEventListener("pointerdown",g=>{m=g.clientY}),r.append(f)}};c(),e.append(i,a,r),t.append(e),t.addEventListener("pointerdown",l=>{l.target===t&&this.toggleInventory()}),document.body.appendChild(t),this.invEl=t}get inventoryOpen(){return!!this.invEl}toast(t){const e=Ht("div","toast",t);this.root.appendChild(e),setTimeout(()=>e.remove(),2300)}banner(t,e="",i="#e8c060"){this.root.querySelectorAll(".banner").forEach(a=>a.remove());const s=Ht("div","banner",`<h1 class="goldtext">${t}</h1><p style="color:${i}">${e}</p>`);this.root.appendChild(s),setTimeout(()=>s.remove(),1900)}suddenDeath(){const t=Ht("div","sd","<h1>BOĞAZ TAŞIYOR!</h1><p>SU YÜKSELİYOR — YUKARI KAÇ!</p>");this.root.appendChild(t),setTimeout(()=>t.remove(),3700)}damage(t,e,i,s,a){const[r,o,c]=this.game.rig.worldToScreen(t,e,i,innerWidth,innerHeight);if(!c)return;const l=Ht("div","dmg",s);l.style.left=r+"px",l.style.top=o+"px",l.style.color=a,this.root.appendChild(l),setTimeout(()=>l.remove(),1450)}say(t,e){this.bubbles.get(t)?.e.remove();const s=Ht("div","bubble",e);this.root.appendChild(s),this.bubbles.set(t,{e:s,t:2.8})}over(t){}update(t){const e=this.game,i=innerWidth,s=innerHeight,a=e.teams.map(_=>_.fighters.map(b=>b.hp+(b.alive?"a":"d")).join(",")).join("|")+e.activeTeam+(e.active?.id??-1);if(this.teamsEl._sig!==a){this.teamsEl._sig=a,this.teamsEl.innerHTML="";for(const _ of e.teams){const b=Ht("div","team"+(_.index===e.activeTeam?" active":"")),y=Ht("div","emblem",_.name[0]);y.style.background=_.color,b.append(y);for(const A of _.fighters){const R=Ht("div","mem"+(A.alive?"":" dead")+(A===e.active?" cur":""));R.append(Ht("div","nm",A.def.name+(_.bot,"")));const S=Ht("div","hpbar"+(A.hp<30?" low":""),`<i style="width:${Math.max(0,A.hp)}%"></i>`);R.append(S),b.append(R)}this.teamsEl.append(b)}}const r=e.phase==="turn"?e.turnLeft:e.phase==="retreat"?e.retreatLeft:e.phase==="intro"?e.config.turnTime:0;this.timerEl.className="timer"+(e.phase==="turn"?e.turnLeft<=5?" danger":e.turnLeft<=10?" warn":"":""),this.timerEl.innerHTML=`<b>${Math.ceil(r)}</b><small>${e.phase==="retreat"?"KAÇ!":"HAMLE"}</small>`;const o=e.config.matchTime-e.elapsed,c=e.suddenDeath?`<span class="water rising">${Mi.water} YÜKSELİYOR</span>`:`<span class="water">${Mi.water} ${Tc(o)}</span>`;this.clockEl.innerHTML=`<div class="row"><span>MAÇ</span><b>${Tc(e.elapsed)}</b></div><div class="row">${c}</div>`;const l=Math.round(Math.abs(e.wind)/14*6);let h="";for(let _=0;_<6;_++)h+=`<i class="${(e.wind<0?5-_<l:_<l)?"on"+(e.wind<0?" l":""):""}"></i>`;this.windEl.innerHTML=`<small>RÜZGÂR ${e.wind<-.3?"◀":e.wind>.3?"▶":"•"} ${Math.abs(e.wind).toFixed(1)}</small><div class="windbar">${h}</div>`;const u=e.selected,d=this.actionBtn.querySelector("img"),f=Mo(u.key,112);d.src!==f&&(d.src=f),this.actionBtn.querySelector("small").textContent=u.name.length>13?u.name.slice(0,12)+"…":u.name;const v=e.ammoOf(u.key);this.actionBtn.querySelector(".ammo").textContent=isFinite(v)?String(v):"∞";const p=e.canAct()&&(!u.action||!e.actionUsed);this.actionBtn.classList.toggle("disabled",!p),this.actionBtn.querySelector(".pr").setAttribute("stroke-dashoffset",String(289*(1-(e.charging?e.power:0)))),this.powerEl.style.display=e.charging?"flex":"none",this.powerEl.firstChild.style.height=(e.power*100).toFixed(0)+"%";const m=e.active;this.jetBtn.classList.toggle("on",!!m?.jetOn),this.fuelEl.firstChild.style.width=m?Math.min(100,m.fuel/5*100).toFixed(0)+"%":"0%";let g="";e.isBotTurn()&&e.phase!=="over"?g=`${e.teams[e.activeTeam].name} düşünüyor…`:!e.controlsTeam(e.activeTeam)&&e.phase!=="over"?g=`Sıra: ${e.teams[e.activeTeam].name} — izle ve bekle`:e.phase==="retreat"?g="Kaçış süresi! Güvenli bir yere geç.":e.phase==="turn"&&(u.mode==="target"?g=e.target?"Hedef seçildi — aksiyon butonuna bas":"Haritada hedefe dokun":u.mode==="aimPower"?g=wr()?"Karakterin yanından sürükle: nişan · Butonu basılı tut: güç":"W/S veya fareyle nişan · SPACE basılı tut: güç":u.mode==="aim"?g="Nişan al ve aksiyona bas":u.mode==="melee"&&(g="Rakibe yaklaş ve vur"),m?.jetOn&&(g=wr()?"Jetpack: butonu basılı tut, joystick ile yön ver":"Jetpack: J basılı tut · A/D yön"),m?.state==="rope"&&(g="←/→ sallan · ↑/↓ ip · Zıpla: bırak")),this.hintEl.textContent=g,this.hintEl.style.display=g?"":"none";for(const _ of e.fighters){let b=this.labels.get(_);if(b||(b=Ht("div","flabel"),this.root.appendChild(b),this.labels.set(_,b)),!((_.alive||_.state==="victory")&&_.model.root.parent&&!(_.invisible>0&&e.teams[_.team].bot===null&&e.isBotTurn()===!1&&_.team!==e.activeTeam&&!1))){b.style.display="none";continue}const[A,R,S]=e.rig.worldToScreen(_.x,_.y+_.h+.35,0,i,s);if(!S||A<-50||A>i+50||R<-50||R>s+50){b.style.display="none";continue}b.style.display="",b.style.left=A+"px",b.style.top=R+"px";const T=e.teams[_.team].color,x=`${_.hp}|${_===e.active}|${e.phase==="over"}`;b._k!==x&&(b._k=x,b.innerHTML=`${_===e.active&&e.phase!=="over"?'<div class="arrow"></div>':""}<div class="n" style="color:${T}">${_.def.name}</div><div class="hp" style="color:${T}">${_.hp}</div>`),b.style.opacity=e.rig.dist>70?"0.0":"1"}for(const[_,b]of this.bubbles){if(b.t-=t,b.t<=0){b.e.remove(),this.bubbles.delete(_);continue}const[y,A]=e.rig.worldToScreen(_.x,_.y+_.h+1.6,0,i,s);b.e.style.left=y+"px",b.e.style.top=A+"px"}this.drawMinimap()}drawMinimap(){const t=this.game,e=t.terrain,i=this.mmCtx,s=this.minimap.width,a=this.minimap.height;if(this.mmT++,e.version!==this.mmVer&&this.mmT%10===0){this.mmVer=e.version;const u=this.terrainImg,d=u.width,f=u.height,v={1:[90,66,50],2:[40,36,48],3:[160,80,60],4:[210,170,150],5:[150,135,115],6:[150,150,150],7:[130,85,50],8:[90,100,110],9:[170,70,45],10:[80,76,72],11:[170,230,255]};for(let p=0;p<f;p++)for(let m=0;m<d;m++){const g=e.mat[(p*4+2)*e.w+m*4+2],_=((f-1-p)*d+m)*4;if(g){const b=v[g]||[120,120,120];u.data[_]=b[0],u.data[_+1]=b[1],u.data[_+2]=b[2],u.data[_+3]=255}else u.data[_]=0,u.data[_+1]=0,u.data[_+2]=0,u.data[_+3]=0}this._mmBitmap=null,createImageBitmap(u).then(p=>{this._mmBitmap=p})}const r=i.createLinearGradient(0,0,0,a);r.addColorStop(0,"#2a1a4a"),r.addColorStop(1,"#b0607a"),i.fillStyle=r,i.fillRect(0,0,s,a);const o=this._mmBitmap;o&&(i.imageSmoothingEnabled=!1,i.drawImage(o,0,0,s,a));const c=a-t.waterLevel/Pi*a;i.fillStyle="rgba(40,200,200,0.55)",i.fillRect(0,c,s,a-c);for(const u of t.fighters){if(!u.alive)continue;const d=u.x/$t*s,f=a-(u.y+.8)/Pi*a;i.fillStyle=t.teams[u.team].color,i.beginPath(),i.arc(d,f,u===t.active?5:3.5,0,7),i.fill(),u===t.active&&(i.strokeStyle="#fff",i.lineWidth=1.5,i.stroke())}for(const u of t.crates)u.dead||(i.fillStyle="#ffe060",i.fillRect(u.x/$t*s-2,a-u.y/Pi*a-4,4,4));const[l,h]=t.rig.halfExtents();i.strokeStyle="rgba(255,240,180,0.9)",i.lineWidth=1.5,i.strokeRect((t.rig.x-l)/$t*s,a-(t.rig.y+h)/Pi*a,l*2/$t*s,h*2/Pi*a)}dispose(){for(const t of this.disposers)t();this.invEl?.remove(),this.root.remove()}}const Rt=(n,t="",e="")=>{const i=document.createElement(n);return t&&(i.className=t),e&&(i.innerHTML=e),i};function gv(){let n=localStorage.getItem("taht-player-id");return n||(n="TI-"+Math.random().toString(36).slice(2,6).toUpperCase()+"-"+Math.floor(1e3+Math.random()*9e3),localStorage.setItem("taht-player-id",n)),n}class vv{constructor(t){this.cb=t,this.root=Rt("div",""),this.screen=null,this.root.id="menu",this.build()}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden"),this.closeScreen()}refresh(){this.build()}btn(t,e,i,s){const a=Rt("button","btn ui "+e,t);return s&&a.append(Rt("span","badge",s)),i?a.addEventListener("click",()=>{q.unlock(),q.play("ui"),i()}):(a.classList.add("disabled"),a.setAttribute("aria-disabled","true"),a.title="Bu özellik henüz geliştirilmedi"),a}build(){const t=this.root;t.innerHTML="",t.append(Rt("div","logo",'<h1 class="goldtext">TAHT<br>İSTANBUL</h1><p>AİLE SAVAŞLARI</p>'));const e=Rt("div","profile panel ui"),i=this.cb.onlineName();e.innerHTML=`<div><div style="font-weight:900">${i??(at.username||"Misafir")}</div><div style="font-size:10px;opacity:.7">${i?"Online hesap · LAST SOUL ile ortak":"ID: "+gv()}</div></div>`;const s=this.btn(i?"Hesap":"Giriş","turq",()=>this.cb.online("account"));s.style.padding="6px 10px",s.style.fontSize="11px",e.append(s);const a=this.btn("Ad","bordo",()=>{const f=Rt("div"),v=document.createElement("input");v.maxLength=16,v.value=at.username||"",v.placeholder="3-16 karakter",v.style.cssText="width:100%;font-size:16px;padding:10px 12px;border-radius:10px;border:2px solid #e8c060;background:#0c0a24;color:#fff",f.append(Rt("p","","Kullanıcı adın (3-16 karakter):"),v);const p=this.btn("Kaydet","primary",()=>{const m=v.value.trim();if(m.length<3){v.style.borderColor="#e0304a";return}at.username=m.slice(0,16),is(),this.closeScreen(),this.build()});this.openScreen("Profil",f,[p]),setTimeout(()=>v.focus(),50)});a.style.padding="6px 10px",a.style.fontSize="11px",e.append(a),t.append(e);const r=Rt("div","mainbtns");r.append(this.btn("▶  Hemen Oyna","primary",()=>this.quickPlay()),this.btn("Arkadaşlarla Oyna (Aynı Cihaz)","",()=>this.setupScreen("local")),this.btn("Botlara Karşı / Özel Maç","turq",()=>this.setupScreen("bot")));const o=Rt("div","subgrid");o.append(this.btn(this.cb.inRoom()?"Odama Dön":"Oda Kur","online",()=>this.cb.online("create"),"Online"),this.btn("Odaya Katıl","online",()=>this.cb.online("join"),"Online"),this.btn("Karakterler","",()=>this.charScreen()),this.btn("Ekipmanlar","",()=>this.itemScreen()),this.btn("Antrenman","",()=>this.training()),this.btn("Ayarlar","",()=>this.settingsScreen()),this.btn("Ailem","",void 0,"Aşama 5"),this.btn("Bölge Savaşları","",void 0,"Aşama 5"),this.btn("Mağaza","",void 0,"Aşama 5"),this.btn("Sezon Bileti","",void 0,"Aşama 5"),this.btn("Liderlik Tablosu","",()=>this.cb.online("leaderboard"),"Online"),this.btn("Nasıl Oynanır","",()=>this.helpScreen())),r.append(o),t.append(r);const c=Rt("div","charcard panel ui"),l=Ga(at.selectedChar);c.innerHTML=`<h3 class="goldtext">${l.name}</h3><p>${l.title} — “${l.lines.start[0]}”</p>`;const h=Rt("div","row"),u=bi.findIndex(f=>f.id===l.id),d=f=>{at.selectedChar=bi[(u+f+bi.length)%bi.length].id,is(),this.cb.charChanged(at.selectedChar,at.costume),this.build()};h.append(this.btn("◀","",()=>d(-1)),this.btn("Kostüm "+(at.costume+1),"bordo",()=>{at.costume=(at.costume+1)%2,is(),this.cb.charChanged(at.selectedChar,at.costume),this.build()}),this.btn("▶","",()=>d(1))),c.append(h),t.append(c)}closeScreen(){this.screen?.remove(),this.screen=null}openScreen(t,e,i=[]){this.closeScreen();const s=Rt("div","screen"),a=Rt("div","panel");a.append(Rt("h2","goldtext",t));const r=Rt("div","scroll");r.append(e),a.append(r);const o=Rt("div","footer");o.append(...i,this.btn("Kapat","bordo",()=>this.closeScreen())),a.append(o),s.append(a),s.addEventListener("pointerdown",c=>{c.target===s&&this.closeScreen()}),document.body.append(s),this.screen=s}randomChars(t,e=[]){const i=bi.map(a=>a.id).filter(a=>!e.includes(a)),s=[];for(;s.length<t&&i.length;)s.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);return s}quickPlay(){const t=[at.selectedChar,...this.randomChars(2,[at.selectedChar])],e=this.randomChars(3,t);this.cb.start({...Pa,...this.devTimes(),mode:"bot",teams:[{charIds:t,bot:!1,difficulty:1,costume:at.costume},{charIds:e,bot:!0,difficulty:1}]})}training(){const t=[at.selectedChar,...this.randomChars(2,[at.selectedChar])];this.cb.start({...Pa,...this.devTimes(),unlimitedJet:!0,mode:"training",teams:[{charIds:t,bot:!1,difficulty:1,costume:at.costume},{charIds:this.randomChars(3,t),bot:!0,difficulty:0}]})}devTimes(){return at.devMode?{matchTime:60,waterTime:60}:{}}setupScreen(t){const e={n:2,teams:[0,1,2,3].map(r=>({bot:t==="bot"?r>0:!1,diff:1,chars:[]})),turn:30,match:at.devMode?1:10,water:at.devMode?1:5,hp:100,grav:1,wind:!0,items:!0,jet:!1},i=new Set;e.teams.forEach((r,o)=>{r.chars=o===0?[at.selectedChar,...this.randomChars(2,[at.selectedChar,...i])]:this.randomChars(3,[...i]),r.chars.forEach(c=>i.add(c))});const s=Rt("div"),a=()=>{s.innerHTML="";const r=Rt("div","opt");r.append(Rt("b","","Aile sayısı"));const o=Rt("div","seg");for(const d of[2,3,4]){const f=Rt("button",d===e.n?"on":"",String(d));f.onclick=()=>{e.n=d,a()},o.append(f)}r.append(o),s.append(r);const c=Rt("div","setup");c.style.marginTop="10px";for(let d=0;d<e.n;d++){const f=e.teams[d],v=gn[d],p=Rt("div","fam");p.style.borderColor=v.color;const m=Rt("h4","",`<span style="color:${v.color}">${v.name}</span>`),g=Rt("div","seg");for(const[b,y]of[["Oyuncu",!1],["Bot",!0]]){const A=Rt("button",f.bot===y?"on":"",b);A.onclick=()=>{f.bot=y,a()},g.append(A)}if(m.append(g),p.append(m),f.bot){const b=Rt("div","seg");["Kolay","Normal","Zor","Efsanevi"].forEach((y,A)=>{const R=Rt("button",f.diff===A?"on":"",y);R.onclick=()=>{f.diff=A,a()},b.append(R)}),p.append(b)}const _=Rt("div","chips");for(const b of bi){const y=f.chars.includes(b.id),A=Rt("div","chip"+(y?" on":""),b.name);A.onclick=()=>{y?f.chars.length>1&&(f.chars=f.chars.filter(R=>R!==b.id)):(f.chars.length>=3&&f.chars.shift(),f.chars.push(b.id)),a()},_.append(A)}p.append(Rt("div","",`<small style="opacity:.7">Karakterler (${f.chars.length}/3)</small>`),_),c.append(p)}s.append(c);const l=Rt("div","opts"),h=(d,f,v,p)=>{const m=Rt("div","opt");m.append(Rt("span","",d));const g=Rt("div","seg");for(const[_,b]of f){const y=Rt("button",v()===b?"on":"",_);y.onclick=()=>{p(b),a()},g.append(y)}return m.append(g),m},u=(d,f,v)=>h(d,[["Açık",1],["Kapalı",0]],()=>f()?1:0,p=>v(!!p));l.append(h("Hamle süresi",[["15",15],["30",30],["45",45],["60",60]],()=>e.turn,d=>e.turn=d),h("Maç süresi (dk)",[["1",1],["5",5],["10",10],["15",15]],()=>e.match,d=>e.match=d),h("Su yükselme (dk)",[["1",1],["3",3],["5",5]],()=>e.water,d=>e.water=d),h("Başlangıç canı",[["50",50],["100",100],["150",150],["200",200]],()=>e.hp,d=>e.hp=d),h("Yer çekimi",[["Az",.65],["Normal",1],["Ağır",1.35]],()=>e.grav,d=>e.grav=d),u("Rüzgâr",()=>e.wind,d=>e.wind=d),u("Ekipmanlar",()=>e.items,d=>e.items=d),u("Sınırsız jetpack",()=>e.jet,d=>e.jet=d)),s.append(Rt("div","",'<small style="opacity:.7">Harita: Galata Çatıları (diğer 11 harita Aşama 3’te)</small>'),l)};a(),this.openScreen(t==="local"?"Aynı Cihazda Maç":"Özel Maç",s,[this.btn("Başlat","primary",()=>{const r=e.teams.slice(0,e.n).map((o,c)=>({charIds:o.chars,bot:o.bot,difficulty:o.diff,costume:c===0?at.costume:c%2}));r.some(o=>!o.bot)||(r[0].bot=!1),this.closeScreen(),this.cb.start({...Pa,mode:t==="local"?"local":"bot",teams:r,turnTime:e.turn,matchTime:e.match*60,waterTime:e.water*60,hp:e.hp,gravity:e.grav,wind:e.wind,items:e.items,unlimitedJet:e.jet})})])}charScreen(){const t=Rt("div","gallery");for(const e of bi){const i=Rt("div","gcard"+(e.id===at.selectedChar?" on":""),`<b>${e.name}</b><small>${e.title}</small><div style="font-size:10px;margin-top:4px;opacity:.85;font-style:italic">“${e.lines.start[0]}”</div>`);i.onclick=()=>{at.selectedChar=e.id,is(),this.cb.charChanged(e.id,at.costume),this.build(),this.charScreen()},t.append(i)}this.openScreen("Karakterler",t)}itemScreen(){const t=Rt("div"),e=["move","defense","fantastic","mafia","strategy","legend"],i=ys.filter(s=>s.implemented).length;t.append(Rt("p","",`<small>${i} / 60 ekipman oynanabilir durumda. Gri olanlar sonraki aşamada eklenecek.</small>`));for(const s of e){t.append(Rt("h3","goldtext",Eh[s]));const a=Rt("div","grid");a.style.overflow="visible";for(const r of ys.filter(o=>o.cat===s)){const o=Rt("div","card"+(r.implemented?"":" off")),c=document.createElement("img");c.src=Mo(r.key,104);const l=Rt("div");l.append(Rt("div","t",`${String(r.no).padStart(2,"0")}. ${r.name}`),Rt("div","d",r.implemented?r.desc:"Henüz geliştirilmedi.")),o.append(c,l,Rt("div","q",r.implemented?isFinite(r.ammo)?"×"+r.ammo:"∞":"")),a.append(o)}t.append(a)}this.openScreen("Ekipmanlar",t)}settingsScreen(t){const e=Rt("div","opts"),i=(c,l)=>{const h=Rt("div","opt");h.append(Rt("span","",c),l),e.append(h)},s=(c,l,h)=>{const u=Rt("div","seg"),d=()=>{u.innerHTML="";for(const[f,v]of c){const p=Rt("button",l()===v?"on":"",f);p.onclick=()=>{h(v),is(),this.cb.applySettings(),d()},u.append(p)}};return d(),u},a=(c,l)=>{const h=Rt("div","vol"),u=document.createElement("input"),d=Rt("b","","");u.type="range",u.min="0",u.max="1",u.step="0.05",u.value=String(c());const f=()=>{d.textContent=`%${Math.round(+u.value*100)}`};return u.oninput=()=>{l(+u.value),is(),q.applyVolumes(),f()},f(),h.append(u,d),h};i("Grafik kalitesi",s(Mg.map((c,l)=>[c,l]),()=>at.quality,c=>at.quality=c)),i("FPS hedefi",s([["30",30],["60",60]],()=>at.fps,c=>at.fps=c)),i("Dinamik çözünürlük",s([["Açık",1],["Kapalı",0]],()=>at.dynamicRes?1:0,c=>at.dynamicRes=!!c)),i("Kamera sarsıntısı",s([["Açık",1],["Kapalı",0]],()=>at.shake?1:0,c=>at.shake=!!c));const r=c=>{const l=Rt("div","pick"),h=document.createElement("input");h.type="file",h.accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg",h.style.display="none";const u=Rt("small","",""),d=this.btn("Dosya seç","",()=>h.click()),f=this.btn("Varsayılan","bordo",async()=>{await q.resetCustomTrack(c),v()}),v=()=>{const p=q.trackInfo(c);u.textContent=p.custom?p.custom:"Oyunun müziği",f.style.display=p.custom?"":"none"};return h.onchange=async()=>{const p=h.files&&h.files[0];if(!p)return;u.textContent="Yükleniyor…",await q.setCustomTrack(c,p)?v():u.textContent="Bu dosya çalınamadı",h.value=""},v(),l.append(u,d,f,h),l};i("Menü müziği",r("menu")),i("Maç müziği",r("match")),i("Arka plan müziği",a(()=>at.music,c=>at.music=c)),i("Saat sesi",a(()=>at.clock,c=>at.clock=c)),i("Kalp atışı",a(()=>at.heart,c=>at.heart=c)),i("Karakter konuşmaları",a(()=>at.voiceVol,c=>at.voiceVol=c)),i("Oyun efektleri",a(()=>at.sfx,c=>at.sfx=c)),i("Karakter sesleri (cihaz TTS)",s([["Açık",1],["Kapalı",0]],()=>at.voices?1:0,c=>at.voices=!!c)),i("Geliştirici modu",s([["Açık",1],["Kapalı",0]],()=>at.devMode?1:0,c=>at.devMode=!!c));const o=Rt("p","",'<small style="opacity:.75">Geliştirici modu: Hemen Oyna maç süresini 1 dk, su yükselmesini 1 dk yapar; duraklatma menüsüne test düğmeleri ekler. Grafik kalitesi değişikliği bir sonraki maçta tam uygulanır.</small>');if(e.append(o),this.openScreen("Ayarlar",e),t){const c=this.screen,l=new MutationObserver(()=>{document.body.contains(c)||(l.disconnect(),t())});l.observe(document.body,{childList:!0})}}helpScreen(){const t=Rt("div","keys");t.innerHTML=`
      <p><b style="border:0">Amaç:</b> Ailenin son hayatta kalan üyeleri olmak. Her tur 30 sn; bir ana aksiyon yaptıktan sonra 3 sn kaçış süren var. 10. dakikada BOĞAZ TAŞAR: su 5 dakika boyunca yükselir.</p>
      <p><b>A</b><b>D</b> / <b>←</b><b>→</b> yürü · <b>Shift</b> koş · <b>Enter</b> zıpla (havadayken tekrar: yüksek zıplama, koşarken: öne takla) · <b>Backspace</b> geri takla · <b>S</b> eğil / koşarken kay</p>
      <p><b>W</b><b>S</b> nişan veya merdiven · <b>Space</b> basılı tut: güç topla, bırak: ateş · Fareyle karakterin yanından sürükle: nişan</p>
      <p><b>J</b> jetpack (basılı tut: yüksel) · <b>G</b> paraşüt · <b>H</b> kanca · <b>B</b> çanta · <b>1-9</b> hızlı ekipman · <b>T</b> turu bitir</p>
      <p>Fare tekerleği / iki parmak: zoom · Boş alanı sürükle: kamera · <b>M</b> tüm harita · <b>C</b> karaktere dön · <b>P</b> duraklat</p>
      <p>Hedefli ekipmanlarda (meteor, ışınlanma…) haritaya dokun/sağ tıkla, sonra aksiyona bas.</p>`,this.openScreen("Nasıl Oynanır",t)}}class yv{constructor(){this.scene=new hh,this.camera=new oi(34,innerWidth/innerHeight,.3,3e3),this.model=null,this.t=0,this.bulbs=[],this.frameT=0,this.scene.fog=new Ha(5913210,120,1100),this.bg=new Sh({centerX:0,width:900,quality:at.quality,menu:!0}),this.bg.group.position.y=-9.6,this.scene.add(this.bg.group),this.water=new wh(-5,30),this.water.group.position.x=-150,this.scene.add(this.water.group);const t=new yh(9074896,3811384,1.2);this.scene.add(t);const e=new Da(16758928,2.2);e.position.set(-6,10,8),e.castShadow=at.quality>=1,e.shadow.mapSize.set(1024,1024);const i=e.shadow.camera;i.left=-6,i.right=6,i.top=6,i.bottom=-6,this.scene.add(e);const s=new Da(16740512,1.4);s.position.set(6,4,-6),this.scene.add(s);const a=new _h(16756832,6,9);a.position.set(2.5,2.6,2),this.scene.add(a);const r=new _e({map:Dn("tile"),roughness:.7});r.map.repeat.set(3,1);const o=new dt(new Je(9,.6,5),new _e({map:Dn("concrete"),roughness:.9}));o.position.set(1.8,-.3,0),o.receiveShadow=!0,this.scene.add(o);const c=new dt(new Je(9,4,4.6),new _e({map:Dn("plaster"),color:15634329,roughness:.9}));c.position.set(1.8,-2.6,0),this.scene.add(c);const l=new dt(new Je(9.4,.3,1),r);l.position.set(1.8,-.1,-2.6),l.rotation.x=.5,this.scene.add(l);const h=new dt(Bt([[kt(.9,.9,1.6,14),"#7a8590",[4.6,1.6,-1.4]],[kt(.95,.95,.1,14),"#4a5058",[4.6,2.45,-1.4]],[kt(.07,.07,1,5),"#333",[4,.5,-1]],[kt(.07,.07,1,5),"#333",[5.2,.5,-1]],[K(.7,1.3,.7),"#8a4a3a",[-1.6,.65,-1.6]],[K(.85,.15,.85),"#5a3a30",[-1.6,1.35,-1.6]],[K(1.2,.25,.3),"#8a4a2a",[-1.4,.12,1.6]],[Ee(.18,6),"#e0303a",[-1.75,.35,1.6]],[Ee(.18,6),"#ff5060",[-1.4,.4,1.65]],[Ee(.18,6),"#e0303a",[-1.05,.35,1.6]],[kt(.03,.03,2.2,4),"#555",[3,1.1,-2]],[Ee(.4,10),"#ddd",[3.3,1.9,-1.8]]]),new _e({vertexColors:!0,roughness:.6}));h.castShadow=!0,this.scene.add(h);const u=new Se({color:new Et(1,.8,.45).multiplyScalar(4),toneMapped:!1});for(let d=0;d<18;d++){const f=d/17,v=-2.6+f*9,p=3.2-Math.sin(f*Math.PI)*.8,m=new dt(new si(.07,6,4),u);m.position.set(v,p,-1.8),this.scene.add(m),this.bulbs.push(m)}this.camera.position.set(2.2,1.7,7.6),this.camera.lookAt(1.2,1.1,0)}setCharacter(t,e){this.model&&(this.scene.remove(this.model.root),this.model.dispose()),this.model=new Th(Ga(t),e,gn[0].color),this.model.root.position.set(1.2,0,.6),this.model.root.scale.setScalar(1.55),this.model.root.traverse(i=>{i.castShadow=!0}),this.scene.add(this.model.root),this.model.setAnim("victory")}update(t){if(this.frameT-=t,this.frameT<=0&&(this.frameT=.5,this.frameCharacter()),this.t+=t,this.bg.update(t),this.water.update(t,this.camera),this.model){const e=this.model,i=Math.floor(this.t/5)%3;e.setAnim(i===1?"victory":i===2?"walk":"idle"),e.setFace(i===1?"happy":i===2?"smug":"idle"),e.facing=Math.sin(this.t*.35)>0?.25:-.25,e.update(t,i===2?2:0,0),i!==1&&(e.root.rotation.y=Math.sin(this.t*.4)*.5)}this.camera.position.x=2.2+Math.sin(this.t*.12)*.5,this.camera.position.y=1.7+Math.sin(this.t*.17)*.12,this.camera.lookAt(1.2,1.15,0),this.bulbs.forEach((e,i)=>e.scale.setScalar(.8+.3*Math.sin(this.t*3+i)))}frameCharacter(){const t=innerWidth,e=innerHeight,i=document.querySelector(".mainbtns"),a=i&&!i.closest(".hidden")&&i.offsetParent!==null?i.getBoundingClientRect().right:0,r=Math.max(0,(a+t)/2-t/2);this.camera.aspect=t/e,this.camera.zoom=e<500?.86:1;const o=e<500?e*.07:0;r>1||o>0?this.camera.setViewOffset(t,e,-r,o,t,e):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix()}resize(){this.frameCharacter()}}const Na=Object.assign({url:"https://ympaamthckifjoirexcw.supabase.co",key:"sb_publishable_MtKAqLefmD4UFuidhUsgdg_tB7hdTPt"},window.__SB||{}),Cr="lastsoul_auth_v1";class Pr extends Error{constructor(t,e=0){super(t),this.status=e}}class xv{constructor(){this.sess=null,this.me=null,this.listeners=[];try{this.sess=JSON.parse(localStorage.getItem(Cr)||"null")}catch{this.sess=null}}onAuth(t){this.listeners.push(t)}emit(){for(const t of this.listeners)t()}save(){try{localStorage.setItem(Cr,JSON.stringify(this.sess))}catch{}}get signedIn(){return!!this.sess}get uid(){return this.sess?.user?.id??this.me?.id??""}async fetch(t,e={}){const i={apikey:Na.key,"Content-Type":"application/json"};this.sess?.access_token&&!e.noAuth&&(i.Authorization="Bearer "+this.sess.access_token);let s;try{s=await fetch(Na.url+t,{method:e.method||"GET",headers:i,body:e.body!==void 0?JSON.stringify(e.body):void 0})}catch{throw new Pr("Sunucuya bağlanılamadı. İnternet bağlantını kontrol et.",0)}const a=await s.text();let r=null;try{r=a?JSON.parse(a):null}catch{r=null}if(!s.ok)throw new Pr(_v(r&&(r.message||r.msg||r.error_description||r.error)||"HTTP "+s.status),s.status);return r}token(t){this.sess={access_token:t.access_token,refresh_token:t.refresh_token,expires_at:Math.floor(Date.now()/1e3)+(t.expires_in||3600),user:t.user||this.sess?.user},this.save(),cs.updateToken()}async auth(){if(!(this.sess&&this.sess.expires_at>Date.now()/1e3+60)){if(this.sess?.refresh_token)try{this.token(await this.fetch("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:{refresh_token:this.sess.refresh_token},noAuth:!0}));return}catch(t){let e=null;try{e=JSON.parse(localStorage.getItem(Cr)||"null")}catch{}if(e?.refresh_token&&e.refresh_token!==this.sess.refresh_token)return this.sess=e,this.auth();throw(t.status===400||t.status===401||t.status===403)&&(this.sess=null,this.me=null,this.save(),this.emit()),t}throw new Pr("Giriş gerekli",401)}}async rpc(t,e={}){await this.auth();try{return await this.fetch("/rest/v1/rpc/"+t,{method:"POST",body:e})}catch(i){if(i.status===401&&this.sess)return this.sess.expires_at=0,await this.auth(),await this.fetch("/rest/v1/rpc/"+t,{method:"POST",body:e});throw i}}async signIn(t,e){this.token(await this.fetch("/auth/v1/token?grant_type=password",{method:"POST",body:{email:t,password:e},noAuth:!0})),await this.loadProfile()}async signUp(t,e,i){const s=await this.fetch("/auth/v1/signup",{method:"POST",body:{email:t,password:e,data:{username:i}},noAuth:!0});return s?.access_token?(this.token(s),await this.rpc("claim_username",{p_name:i}),await this.loadProfile(),"ok"):"confirm"}async claimUsername(t){await this.rpc("claim_username",{p_name:t}),await this.loadProfile()}async recover(t){await this.fetch("/auth/v1/recover",{method:"POST",body:{email:t},noAuth:!0})}async loadProfile(){return this.sess?(this.me=await this.rpc("my_profile"),this.emit(),this.me):(this.me=null,null)}async signOut(){try{await this.fetch("/auth/v1/logout",{method:"POST"})}catch{}this.sess=null,this.me=null,this.save(),cs.close(),this.emit()}}function _v(n){const t=String(n);return/invalid login credentials/i.test(t)?"E-posta ya da şifre hatalı":/email not confirmed/i.test(t)?"E-postanı onaylaman gerekiyor (gelen kutunu kontrol et)":/already registered|already exists/i.test(t)?"Bu e-posta zaten kayıtlı — giriş yap":/password should be at least/i.test(t)?"Şifre en az 6 karakter olmalı":/rate limit/i.test(t)?"Çok fazla deneme, biraz bekle":/could not find the function/i.test(t)?"Sunucu kurulumu eksik (server/taht.sql çalıştırılmamış)":t}const le=new xv;class Mv{constructor(){this.ws=null,this.ref=1,this.ch={},this.open=!1,this.retry=0,this.rtt=0,this.hbAt=0}url(){return Na.url.replace(/^http/,"ws")+"/realtime/v1/websocket?apikey="+encodeURIComponent(Na.key)+"&vsn=1.0.0"}get connected(){return this.open}connect(){if(this.ws||!le.sess)return;let t;try{t=new WebSocket(this.url())}catch{return}this.ws=t,t.onopen=()=>{this.open=!0,this.retry=0,clearInterval(this.hb),this.hb=window.setInterval(()=>{this.hbAt=performance.now(),this.send("phoenix","heartbeat",{},"hb"+this.ref++)},2e4);for(const e of Object.values(this.ch))this.join(e)},t.onmessage=e=>{let i;try{i=JSON.parse(e.data)}catch{return}this.onMsg(i)},t.onclose=()=>{if(this.ws===t){this.ws=null,this.open=!1,clearInterval(this.hb);for(const e of Object.values(this.ch))e.joined=!1,e.on("down",{});Object.keys(this.ch).length&&setTimeout(()=>this.connect(),Math.min(2e4,1e3*++this.retry))}},t.onerror=()=>{}}send(t,e,i,s,a){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify({topic:t,event:e,payload:i,ref:s||String(this.ref++),join_ref:a}))}sub(t,e,i={}){const s="realtime:"+t,a=this.ch[s]||{topic:s,cfg:i,on:e,joined:!1,jr:null};a.cfg=i,a.on=e,this.ch[s]=a,this.connect(),this.open&&this.join(a)}join(t){t.jr=String(this.ref++),this.send(t.topic,"phx_join",{config:Object.assign({broadcast:{self:!1,ack:!1},presence:{key:""},postgres_changes:[],private:!1},t.cfg),access_token:le.sess?.access_token},t.jr,t.jr)}leave(t){const e="realtime:"+t,i=this.ch[e];i&&(this.send(e,"phx_leave",{},null,i.jr),delete this.ch[e])}bcast(t,e,i){const s=this.ch["realtime:"+t];return s&&s.joined?(this.send(s.topic,"broadcast",{type:"broadcast",event:e,payload:i},null,s.jr),!0):!1}isJoined(t){return!!this.ch["realtime:"+t]?.joined}updateToken(){for(const t of Object.values(this.ch))t.joined&&this.send(t.topic,"access_token",{access_token:le.sess?.access_token},null,t.jr)}close(){this.ch={};const t=this.ws;this.ws=null,this.open=!1,clearInterval(this.hb);try{t?.close()}catch{}}onMsg(t){if(t.topic==="phoenix"){t.ref&&String(t.ref).startsWith("hb")&&(this.rtt=Math.round(performance.now()-this.hbAt));return}const e=this.ch[t.topic];if(e){if(t.event==="phx_reply"&&t.ref===e.jr){t.payload?.status==="ok"?(e.joined=!0,e.on("joined",{})):e.on("error",t.payload);return}t.event==="broadcast"?e.on("broadcast",t.payload):t.event==="system"&&t.payload?.status==="error"?e.on("error",t.payload):(t.event==="phx_error"||t.event==="phx_close")&&(e.joined=!1,e.on("down",{}))}}}const cs=new Mv;class bv{constructor(t,e){this.name=t,this.self=e,this.fns=[],this.queue=[],this.ready=!1,cs.sub(t,(i,s)=>{if(i==="joined"){this.ready=!0,this.onState?.(!0);const a=this.queue;this.queue=[];for(const[r,o]of a)this.send(r,o)}else if(i==="down"||i==="error")this.ready=!1,this.onState?.(!1);else if(i==="broadcast"&&s)for(const a of this.fns)a(s.event,s.payload)})}send(t,e){cs.bcast(this.name,t,e)||this.queue.length<200&&this.queue.push([t,e])}on(t){this.fns.push(t)}close(){cs.leave(this.name),this.fns=[]}}class Sv{constructor(t,e){this.self=e,this.fns=[],this.ready=!0,this.bc=new BroadcastChannel("taht-net-"+t),this.bc.onmessage=i=>{const s=i.data;if(s&&s.from!==e)for(const a of this.fns)a(s.e,s.p)}}send(t,e){this.bc.postMessage({from:this.self,e:t,p:e})}on(t){this.fns.push(t)}close(){this.bc.close(),this.fns=[]}}const Tt=(n,t="",e="")=>{const i=document.createElement(n);return t&&(i.className=t),e&&(i.innerHTML=e),i},Qe=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),wv=["Selam!","İyi oyunlar","Hazır mısınız?","Bekle biraz","Harika atış!","Rövanş?"];class Tv{constructor(t){this.host=t,this.room=null,this.ch=null,this.chat=[],this.screen=null,this.lobbyEl=null,this.startedMatch=0,this.plan=null,this.askT=0,this.myChars="",this.lastResultSent=0,le.onAuth(()=>this.host.onProfile()),le.signedIn&&le.loadProfile().then(()=>this.resume()).catch(()=>{});const e=new URLSearchParams(location.search).get("oda");e&&setTimeout(()=>this.open("join",e),300)}get me(){return le.me}get uid(){return le.uid}close(){this.screen?.remove(),this.screen=null}btn(t,e,i){const s=Tt("button","btn ui "+e,t);return s.addEventListener("click",()=>{q.unlock(),q.play("ui"),i()}),s}open_(t,e,i=[],s=!0){this.close();const a=Tt("div","screen online"),r=Tt("div","panel");r.append(Tt("h2","goldtext",t));const o=Tt("div","scroll");o.append(e),r.append(o);const c=Tt("div","footer");return c.append(...i),s&&c.append(this.btn("Kapat","bordo",()=>this.close())),r.append(c),a.append(r),document.body.append(a),this.screen=a,r}msg(t,e,i=!1){t.textContent=e,t.className="netmsg "+(i?"ok":"bad")}input(t,e="text",i=""){const s=document.createElement("input");return s.type=e,s.placeholder=t,s.value=i,s.className="netin",s.autocomplete=e==="password"?"current-password":e==="email"?"email":"off",s}async open(t,e){if(this.room&&t!=="leaderboard"&&t!=="account"){this.showLobby();return}if(!le.signedIn)return this.accountScreen(()=>this.open(t,e));if(!this.me){try{await le.loadProfile()}catch(i){return this.errorScreen(i.message)}if(!this.me)return this.usernameScreen(()=>this.open(t,e))}t==="create"?this.createScreen():t==="join"?this.joinScreen(e):t==="browse"?this.browseScreen():t==="leaderboard"?this.leaderboardScreen():this.accountScreen()}errorScreen(t){const e=Tt("div","",`<p>${Qe(t)}</p><p><small>Online özellikler için oyunun internette yayınlanmış olması ve <b>server/taht.sql</b> dosyasının Supabase’de çalıştırılmış olması gerekir.</small></p>`);this.open_("Bağlantı sorunu",e)}accountScreen(t){const e=Tt("div","netform");if(le.signedIn&&this.me){e.append(Tt("p","",`Giriş yapıldı: <b class="goldtext">@${Qe(this.me.username)}</b><br><small>Oyuncu kodu: ${Qe(this.me.code)} · LAST SOUL hesabınla aynı hesap.</small>`)),this.open_("Hesap",e,[this.btn("Çıkış yap","",async()=>{await this.leave(),await le.signOut(),this.close()})]);return}let i="in";const s=Tt("div","nettabs"),a=this.btn("Giriş Yap","primary",()=>{i="in",v()}),r=this.btn("Kayıt Ol","",()=>{i="up",v()});s.append(a,r);const o=this.input("E-posta","email"),c=this.input("Şifre (en az 6 karakter)","password"),l=this.input("Kullanıcı adı (3-20 harf/rakam)");l.maxLength=20;const h=Tt("div","netmsg"),u=Tt("button","btn primary","Devam"),d=Tt("button","btn ui","Şifremi unuttum");d.style.fontSize="12px";const f=Tt("div","netfields"),v=()=>{a.className="btn ui "+(i==="in"?"primary":""),r.className="btn ui "+(i==="up"?"primary":""),f.innerHTML="",f.append(o,c),i==="up"&&f.append(l),u.textContent=i==="in"?"Giriş Yap":"Hesap Oluştur",d.style.display=i==="in"?"":"none"};u.onclick=async()=>{q.unlock();const p=o.value.trim(),m=c.value;if(!/^\S+@\S+\.\S+$/.test(p))return this.msg(h,"Geçerli bir e-posta yaz");if(m.length<6)return this.msg(h,"Şifre en az 6 karakter olmalı");u.setAttribute("disabled","");try{if(i==="in")await le.signIn(p,m);else{const g=l.value.trim();if(!/^[A-Za-z0-9]{3,20}$/.test(g))return u.removeAttribute("disabled"),this.msg(h,"Kullanıcı adı 3-20 karakter, sadece harf ve rakam");if(await le.signUp(p,m,g)==="confirm")return u.removeAttribute("disabled"),this.msg(h,"Kayıt alındı. E-postana gelen bağlantıyla hesabını onayla, sonra giriş yap.",!0)}if(this.close(),!this.me)return this.usernameScreen(t);await this.resume(),t?.()}catch(g){this.msg(h,g.message||"Hata")}u.removeAttribute("disabled")},d.onclick=async()=>{const p=o.value.trim();if(!/^\S+@\S+\.\S+$/.test(p))return this.msg(h,"Önce e-postanı yaz");try{await le.recover(p),this.msg(h,"Şifre sıfırlama bağlantısı gönderildi",!0)}catch(m){this.msg(h,m.message)}},e.append(Tt("p","","<small>Online oynamak için hesap gerekir. LAST SOUL hesabın varsa aynı e-posta ve şifreyle giriş yapabilirsin.</small>"),s,f,h,d),v(),this.open_("Online Hesap",e,[u])}usernameScreen(t){const e=Tt("div","netform"),i=this.input("Kullanıcı adı (3-20 harf/rakam)","text",(at.username||"").replace(/[^A-Za-z0-9]/g,"").slice(0,20)),s=Tt("div","netmsg");e.append(Tt("p","","Diğer oyuncuların göreceği kullanıcı adını seç:"),i,s);const a=this.btn("Kaydet","primary",async()=>{try{await le.claimUsername(i.value.trim()),this.close(),t?.()}catch(r){this.msg(s,r.message)}});this.open_("Kullanıcı Adı",e,[a])}createScreen(){const t=Tt("div","netform"),e={max:2,vis:"private",turn:30,team:3},i=this.input("Oda adı","text",`${this.me?.username??""} odası`);i.maxLength=24;const s=(r,o,c,l)=>{const h=Tt("div","netopt");h.append(Tt("span","",r));const u=Tt("div","seg"),d=()=>{u.innerHTML="";for(const[f,v]of o){const p=Tt("button","btn ui"+(c()===v?" primary":""),f);p.onclick=()=>{l(v),d()},u.append(p)}};return d(),h.append(u),h};t.append(i,s("Oyuncu",[["2",2],["3",3],["4",4]],()=>e.max,r=>e.max=r),s("Görünürlük",[["Kodla","private"],["Arkadaşlar","friends"],["Herkese açık","public"]],()=>e.vis,r=>e.vis=r),s("Hamle süresi",[["20 sn",20],["30 sn",30],["45 sn",45]],()=>e.turn,r=>e.turn=r),s("Aile başına",[["1",1],["2",2],["3",3]],()=>e.team,r=>e.team=r),Tt("p","","<small>Harita: Galata Çatıları. Odayı kuran kişinin cihazı maçı yönetir (ev sahibi); bağlantısı iyi olan kurmalı.</small>"));const a=Tt("div","netmsg");t.append(a),this.open_("Oda Kur",t,[this.btn("Odayı Kur","primary",async()=>{try{const r=await le.rpc("taht_create_room",{p_name:i.value,p_max:e.max,p_visibility:e.vis,p_turn:e.turn,p_team:e.team});this.enter(r)}catch(r){this.msg(a,r.message)}})])}joinScreen(t){const e=Tt("div","netform"),i=this.input("Oda kodu (6 karakter)","text",t||"");i.maxLength=6,i.style.textTransform="uppercase",i.style.letterSpacing="4px";const s=Tt("div","netmsg");e.append(Tt("p","","Arkadaşının paylaştığı oda kodunu yaz:"),i,s);const a=async()=>{const r=i.value.trim().toUpperCase();if(!/^[A-Z0-9]{6}$/.test(r))return this.msg(s,"Kod 6 karakter olmalı");try{const o=await le.rpc("taht_join_room",{p_room:null,p_code:r});this.enter(o)}catch(o){this.msg(s,o.message)}};i.addEventListener("keydown",r=>{r.key==="Enter"&&a()}),this.open_("Odaya Katıl",e,[this.btn("Katıl","primary",a),this.btn("Açık Odalar","",()=>this.browseScreen())]),t?a():setTimeout(()=>i.focus(),60)}async browseScreen(){const t=Tt("div","netlist","<p><small>Yükleniyor…</small></p>");this.open_("Açık Odalar",t,[this.btn("Yenile","",()=>this.browseScreen()),this.btn("Oda Kur","primary",()=>this.createScreen())]);try{const e=await le.rpc("taht_list_rooms");t.innerHTML="",e.length||t.append(Tt("p","","Şu an katılabileceğin açık oda yok. Bir oda kurup kodunu arkadaşlarınla paylaşabilirsin."));for(const i of e){const s=Tt("div","netrow",`<div><b>${Qe(i.name)}</b><small>@${Qe(i.leader)} · ${i.n}/${i.max} oyuncu · ${i.turn} sn · aile başına ${i.team}${i.vis==="friends"?" · arkadaş odası":""}</small></div>`);s.append(this.btn("Katıl","primary",async()=>{try{this.enter(await le.rpc("taht_join_room",{p_room:i.id}))}catch(a){this.errorScreen(a.message)}})),t.append(s)}}catch(e){t.innerHTML=`<p class="netmsg bad">${Qe(e.message)}</p>`}}async leaderboardScreen(){const t=Tt("div","netlist","<p><small>Yükleniyor…</small></p>");this.open_("Liderlik Tablosu",t);try{const[e,i]=await Promise.all([le.rpc("taht_leaderboard"),le.rpc("taht_my_stats")]);t.innerHTML="",t.append(Tt("p","",`<small>Sadece online maçlar sayılır (bot maçları sayılmaz). Senin: ${i.games} maç · ${i.wins} galibiyet · ${i.kills} eleme · ${i.xp} XP</small>`)),e.length||t.append(Tt("p","","Henüz kimse online maç bitirmedi. İlk sen ol!"));const s=Tt("table","lb");s.innerHTML="<tr><th>#</th><th>Oyuncu</th><th>Maç</th><th>Galibiyet</th><th>Eleme</th><th>XP</th></tr>"+e.map((a,r)=>`<tr${a.username===this.me?.username?' class="me"':""}><td>${r+1}</td><td>@${Qe(a.username)}</td><td>${a.games}</td><td>${a.wins}</td><td>${a.kills}</td><td>${a.xp}</td></tr>`).join(""),t.append(s)}catch(e){t.innerHTML=`<p class="netmsg bad">${Qe(e.message)}</p>`}}async resume(){if(!this.room)try{const t=await le.rpc("taht_my_room");t&&this.enter(t,!0)}catch{}}enter(t,e=!1){const i=!this.room||this.room.id!==t.id;i&&(this.ch?.close(),this.chat=[],this.ch=new bv("taht-room-"+t.id,this.uid),this.ch.on((s,a)=>this.onBroadcast(s,a)),this.ch.onState=()=>this.renderLobby(),clearInterval(this.hb),this.hb=window.setInterval(()=>this.heartbeat(),6e3),le.rpc("taht_room_chat",{p_room:t.id}).then(s=>{this.chat=s||[],this.renderLobby()}).catch(()=>{}),this.myChars=this.pickChars(t.team_size)),this.room=t,i&&this.pushReady(!1),(!e||!this.host.inMatch())&&(this.close(),this.showLobby()),this.checkStart()}pickChars(t){const e=[at.selectedChar],i=bi.map(s=>s.id).filter(s=>s!==at.selectedChar);for(;e.length<4&&i.length;)e.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);return e.slice(0,Math.max(1,Math.max(t,3))).join(",")}async heartbeat(){if(this.room)try{const t=await le.rpc("taht_heartbeat",{p_room:this.room.id});if(!t){this.leftRoom("Odadan çıkarıldın");return}this.room=t,this.renderLobby(),this.checkStart()}catch{}}async refresh(){if(this.room)try{const t=await le.rpc("taht_get_room",{p_room:this.room.id});if(!t){this.leftRoom("Odadan çıkarıldın");return}this.room=t,this.renderLobby(),this.checkStart()}catch{}}poke(){this.ch?.send("lobby",{u:this.uid})}onBroadcast(t,e){!this.room||!e||(t==="lobby"?this.refresh():t==="chat"&&e.msg&&this.room.members.some(i=>i.id===e.msg.user_id)?(this.chat.push(e.msg),this.chat=this.chat.slice(-40),this.renderLobby(),q.play("ui",.5)):t==="start"&&e.plan&&e.plan.roomId===this.room.id?this.begin(e.plan):t==="plan?"&&this.plan&&this.plan.matchNo===this.room.match_no&&this.room.leader_id===this.uid&&this.ch?.send("start",{plan:this.plan}))}async pushReady(t){if(this.room)try{await le.rpc("taht_set_ready",{p_room:this.room.id,p_ready:t,p_family:-1,p_chars:this.myChars}),this.poke(),await this.refresh()}catch(e){this.toastLobby(e.message)}}toastLobby(t){const e=this.lobbyEl?.querySelector(".lobbymsg");e&&(e.textContent=t,e.classList.add("show"),setTimeout(()=>e.classList.remove("show"),3500))}showLobby(){if(this.room){if(!this.lobbyEl){const t=Tt("div","screen online lobby");t.append(Tt("div","panel")),document.body.append(t),this.lobbyEl=t}this.lobbyEl.classList.remove("hidden"),this.renderLobby(!0)}}hideLobby(){this.lobbyEl?.classList.add("hidden")}renderLobby(t=!1){const e=this.room,i=this.lobbyEl;if(!e||!i||i.classList.contains("hidden")&&!t)return;const s=i.firstElementChild,a=document.activeElement,r=a&&a.classList.contains("chatin")?a.value:null,o=e.leader_id===this.uid,c=e.members.find(A=>A.id===this.uid);s.innerHTML="";const l=Tt("div","lobbyhead");l.append(Tt("h2","goldtext",Qe(e.name)));const h=Tt("button","btn ui code",`KOD <b>${Qe(e.code)}</b>`);h.title="Kopyala",h.onclick=()=>{const A=`${location.origin}${location.pathname}?oda=${e.code}`,R=navigator;R.share?R.share({title:"TAHT İSTANBUL",text:`Odama gel! Kod: ${e.code}`,url:A}).catch(()=>{}):navigator.clipboard?.writeText(A).then(()=>this.toastLobby("Davet bağlantısı kopyalandı")).catch(()=>this.toastLobby("Kod: "+e.code))},l.append(h),s.append(l);const u=cs.connected&&this.ch?.ready;s.append(Tt("div","lobbysub",`${e.members.length}/${e.max_players} oyuncu · ${e.turn_time} sn hamle · aile başına ${e.team_size} · ${e.visibility==="public"?"herkese açık":e.visibility==="friends"?"arkadaşlar":"sadece kodla"} · <span class="${u?"ok":"bad"}">${u?"canlı bağlantı":"bağlanıyor…"}</span>${e.status==="playing"?" · <b>maç sürüyor</b>":""}`));const d=Tt("div","lobbygrid"),f=Tt("div","members");e.members.forEach((A,R)=>{const S=gn[R%gn.length],T=(A.chars||"").split(",").filter(Boolean).slice(0,e.team_size).map(M=>Ga(M).name).join(", "),x=Tt("div","member"+(A.stale?" stale":""),`<i style="background:${S.color}"></i><div><b>@${Qe(A.username)}</b>${A.id===e.leader_id?' <span class="tag">LİDER</span>':""}<small style="color:${S.color}">${S.name}</small><small>${Qe(T)}</small></div><span class="rd ${A.ready||A.id===e.leader_id?"on":""}">${A.id===e.leader_id?"Ev sahibi":A.ready?"Hazır":"Bekliyor"}${A.stale?" · bağlantı yok":""}</span>`);if(o&&A.id!==this.uid&&e.status==="lobby"){const M=this.btn("Çıkar","",async()=>{try{await le.rpc("taht_kick",{p_room:e.id,p_user:A.id}),this.poke(),this.refresh()}catch(C){this.toastLobby(C.message)}});M.classList.add("mini"),x.append(M)}f.append(x)});for(let A=e.members.length;A<e.max_players;A++)f.append(Tt("div","member empty",`<i></i><div><b>Boş koltuk</b><small>Kodu paylaş: ${Qe(e.code)}</small></div>`));d.append(f);const v=Tt("div","chat"),p=Tt("div","log");for(const A of this.chat.slice(-30))p.append(Tt("div","cm",`<b>@${Qe(A.u)}</b> ${Qe(A.body)}`));this.chat.length||p.append(Tt("div","cm muted","Sohbet — kibar ol, küfür filtrelenir.")),v.append(p);const m=Tt("div","quick");for(const A of wv){const R=Tt("button","btn ui mini",A);R.onclick=()=>this.say("quick",A),m.append(R)}const g=Tt("div","chatrow"),_=document.createElement("input");_.className="netin chatin",_.maxLength=80,_.placeholder="Mesaj yaz…",r!==null&&(_.value=r),_.addEventListener("keydown",A=>{A.key==="Enter"&&_.value.trim()&&(this.say("text",_.value.trim()),_.value="")});const b=Tt("button","btn ui mini","Gönder");b.onclick=()=>{_.value.trim()&&(this.say("text",_.value.trim()),_.value="")},g.append(_,b),v.append(m,g),d.append(v),s.append(d),s.append(Tt("div","lobbymsg"));const y=Tt("div","footer");if(e.status==="playing")y.append(Tt("span","","<small>Maç sürüyor… Bitince buradan yeni maça geçebilirsin.</small>")),o&&y.append(this.btn("Maçı sonlandır","",async()=>{try{await le.rpc("taht_end_match",{p_room:e.id}),this.poke(),this.refresh()}catch(A){this.toastLobby(A.message)}}));else if(o){const A=e.members.length>=2&&e.members.every(S=>S.ready||S.id===e.leader_id)&&e.members.every(S=>!S.stale),R=this.btn(A?"▶  Maçı Başlat":e.members.length<2?"Oyuncu bekleniyor…":"Herkes hazır olmalı",A?"primary":"",()=>this.start());A||R.classList.add("disabled"),y.append(R),y.append(this.btn("Ayarlar","",()=>this.roomSettings()))}else y.append(this.btn(c?.ready?"Hazır değilim":"✔  Hazırım",c?.ready?"":"primary",()=>this.pushReady(!c?.ready)));y.append(this.btn("Menüye dön","",()=>this.hideLobby())),y.append(this.btn("Odadan Çık","bordo",()=>this.leave())),s.append(y),p.scrollTop=p.scrollHeight,r!==null&&_.focus()}roomSettings(){const t=this.room;if(!t)return;const e={max:t.max_players,vis:t.visibility,turn:t.turn_time,team:t.team_size},i=Tt("div","netform"),s=(a,r,o,c)=>{const l=Tt("div","netopt");l.append(Tt("span","",a));const h=Tt("div","seg"),u=()=>{h.innerHTML="";for(const[d,f]of r){const v=Tt("button","btn ui"+(o()===f?" primary":""),d);v.onclick=()=>{c(f),u()},h.append(v)}};return u(),l.append(h),l};i.append(s("Oyuncu",[["2",2],["3",3],["4",4]],()=>e.max,a=>e.max=a),s("Görünürlük",[["Kodla","private"],["Arkadaşlar","friends"],["Herkese açık","public"]],()=>e.vis,a=>e.vis=a),s("Hamle süresi",[["20 sn",20],["30 sn",30],["45 sn",45]],()=>e.turn,a=>e.turn=a),s("Aile başına",[["1",1],["2",2],["3",3]],()=>e.team,a=>e.team=a)),this.open_("Oda Ayarları",i,[this.btn("Kaydet","primary",async()=>{try{this.room=await le.rpc("taht_update_room",{p_room:t.id,p:{max:e.max,visibility:e.vis,turn:e.turn,team:e.team}}),this.poke(),this.close(),this.renderLobby()}catch(a){this.toastLobby(a.message)}})])}async say(t,e){if(this.room)try{const i=await le.rpc("taht_send_chat",{p_room:this.room.id,p_kind:t,p_body:e});this.chat.push(i),this.chat=this.chat.slice(-40),this.ch?.send("chat",{msg:i}),this.renderLobby()}catch(i){this.toastLobby(i.message)}}async leave(){const t=this.room;if(t){try{await le.rpc("taht_leave_room",{p_room:t.id})}catch{}this.ch?.send("lobby",{u:this.uid}),this.leftRoom()}}leftRoom(t){clearInterval(this.hb),this.ch?.close(),this.ch=null,this.room=null,this.lobbyEl?.remove(),this.lobbyEl=null,t&&this.errorScreen(t)}async start(){const t=this.room;if(t)try{const e=await le.rpc("taht_start_match",{p_room:t.id});this.room=e,this.plan=Ev(e),this.ch?.send("start",{plan:this.plan}),this.begin(this.plan)}catch(e){this.toastLobby(e.message)}}checkStart(){const t=this.room;!t||t.status!=="playing"||this.startedMatch===t.match_no||this.host.inMatch()||!this.ch||performance.now()-this.askT<3e3||(this.askT=performance.now(),this.ch.send("plan?",{u:this.uid}))}begin(t){!this.ch||this.startedMatch===t.matchNo||this.host.inMatch()||t.seats.some(e=>e.uid===this.uid)&&(this.startedMatch=t.matchNo,t.hostUid===this.uid&&(this.plan=t),this.hideLobby(),this.close(),this.host.startNet(t,this.ch,this.uid))}async report(t,e,i,s){const a=this.room;if(!(!a||this.lastResultSent===a.match_no)){this.lastResultSent=a.match_no;try{this.room=await le.rpc("taht_submit_result",{p_room:a.id,p_match:a.match_no,p_winner:t,p_draw:e,p_kills:i,p_damage:s}),this.poke()}catch{}}}backToLobby(){this.room&&(this.refresh(),this.showLobby())}}function Ev(n){const t=new yn(n.seed>>>0||1),e=n.members.map((a,r)=>({uid:a.id,name:a.username,team:r})),i=new Set,s=n.members.map((a,r)=>{const o=(a.chars||"").split(",").filter(h=>bi.some(u=>u.id===h)),c=[];for(const h of o)c.length<n.team_size&&!c.includes(h)&&!i.has(h)&&c.push(h);const l=bi.map(h=>h.id).filter(h=>!c.includes(h)&&!i.has(h));for(;c.length<n.team_size&&l.length;)c.push(l.splice(t.int(0,l.length-1),1)[0]);return c.forEach(h=>i.add(h)),{charIds:c,bot:!1,difficulty:1,costume:r%2,name:`${gn[r%gn.length].name} · @${a.username}`}});return{roomId:n.id,matchNo:n.match_no,seed:n.seed>>>0,hostUid:n.leader_id,seats:e,config:{...Pa,mode:"online",seed:n.seed>>>0,teams:s,turnTime:n.turn_time}}}const Rh=1/15,mi=n=>Math.round(n*1e3)/1e3,oe=n=>Math.round(n*100)/100,Ch=["normal","climb","hang","rope","tumble","down","getup","slide","dead","drowned","victory","defeat"];function Av(n){let t="";for(let e=0;e<n.length;e+=32768)t+=String.fromCharCode.apply(null,Array.from(n.subarray(e,e+32768)));return btoa(t)}function Rv(n){const t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e}function Ec(n,t,e,i,s){const a=n.terrain,r=[];for(const o of[a.mat,a.tint,a.bg]){let c=-1,l=0;for(let h=e;h<=s;h++)for(let u=t;u<=i;u++){const d=o[h*ae+u];d===c&&l<255?l++:(l&&r.push(c,l),c=d,l=1)}l&&r.push(c,l)}return Av(Uint8Array.from(r))}function Ac(n,t,e,i,s,a){const r=n.terrain,o=Rv(a);let c=0;for(const l of[r.mat,r.tint,r.bg]){let h=0,u=0;for(let d=e;d<=s;d++)for(let f=t;f<=i;f++)u||(h=o[c++],u=o[c++]),l[d*ae+f]=h,u--}r.markDirty(t,e,i,s)}const js=48,La=Math.ceil(Ke/js);function Ph(n){const t=n.terrain.mat,e=n.terrain.tint,i=[];for(let s=0;s<La;s++){let a=2166136261;const r=s*js*ae,o=Math.min(Ke,(s+1)*js)*ae;for(let c=r;c<o;c++)a^=t[c]|e[c]<<8,a=Math.imul(a,16777619);i.push(a>>>0)}return i}function Lh(n){const t=[];for(const e of n){let i=!1;for(const s of t)if(e[0]<=s[2]+2&&e[2]>=s[0]-2&&e[1]<=s[3]+2&&e[3]>=s[1]-2){s[0]=Math.min(s[0],e[0]),s[1]=Math.min(s[1],e[1]),s[2]=Math.max(s[2],e[2]),s[3]=Math.max(s[3],e[3]),i=!0;break}i||t.push([...e])}return t.length<n.length?Lh(t):t}const Cv=n=>[Math.max(0,n[0]),Math.max(0,n[1]),Math.min(ae-1,n[2]),Math.min(Ke-1,n[3])];function Pv(n,t){return n.seats.find(e=>e.uid===t)||null}const Lv=n=>n&&n.isColor?[mi(n.r),mi(n.g),mi(n.b)]:n;class Is{constructor(t,e,i){this.game=t,this.ch=e,this.plan=i,this.t=0,this.sendT=0,this.events=[],this.dirty=[],this.ids=new WeakMap,this.nextId=1,this.restore=[],this.depth=0,this.lastSeen=new Map,this.lostTeams=new Set,this.lastAmmo="",this.lastPads="",this.hashT=0,this.seq=0,this.jetWas=!1,this.closed=!1;const s=t;s.role="host";const a=i.seats.filter(d=>d.uid===i.hostUid).map(d=>d.team);s.controlTeams=new Set(a);for(const d of i.seats)d.uid!==i.hostUid&&(s.netInputs.set(d.team,{...Ln}),this.lastSeen.set(d.uid,performance.now()));const r=d=>{this.closed||this.events.push(d)},o=(d,f,v)=>{const p=d[f];d[f]=v(p.bind?p.bind(d):p),this.restore.push(()=>{d[f]=p})},c=(d,f)=>{const v=this.depth===0;this.depth++;try{return v&&d(),f()}finally{this.depth--}};o(q,"play",d=>(f,v=1,p=1)=>(f!=="ui"&&f!=="click"&&r(["snd",f,oe(v),oe(p)]),d(f,v,p))),o(q,"speak",d=>(f,v)=>(r(["spk",f,v]),d(f,v))),o(q,"jetpack",d=>(f,v=1)=>(f!==this.jetWas&&(this.jetWas=f,r(["jet",f?1:0])),d(f,v)));const l=s.particles;for(const d of["explosion","puff","sparks","splash","bubbles","addDebris"])o(l,d,f=>(...v)=>c(()=>r(["px",d,...v.map(p=>typeof p=="number"?oe(p):p&&typeof p=="object"?p.isColor?Lv(p):{...p}:p)]),()=>f(...v)));o(s,"shake",d=>f=>(r(["shk",oe(f)]),d(f))),o(s,"slowmo",d=>f=>(r(["slo",oe(f)]),d(f))),o(s,"boltVisual",d=>(f,v,p,m)=>(r(["bolt",oe(f),oe(v),oe(p),oe(m)]),d(f,v,p,m)));const h=s.events;o(h,"toast",d=>f=>(r(["toast",f]),d(f))),o(h,"banner",d=>(f,v,p)=>(r(["ban",f,v??"",p??""]),d(f,v,p))),o(h,"say",d=>(f,v)=>(r(["say",s.fighters.indexOf(f),v]),d(f,v))),o(h,"damage",d=>(f,v,p,m,g)=>(r(["dmg",oe(f),oe(v),m,g]),d(f,v,p,m,g))),o(h,"suddenDeath",d=>()=>(r(["sd"]),d())),o(h,"over",d=>f=>(r(["over",f]),this.flush(),d(f)));const u=(d,f,v,p)=>{this.closed||this.dirty.push(Cv([d,f,v,p]))};s.terrain.onChange(u),e.on((d,f)=>this.onMsg(d,f))}onMsg(t,e){if(this.closed||!e||e.m!==this.plan.matchNo)return;const i=Pv(this.plan,e.u);if(!i||i.uid===this.plan.hostUid)return;this.lastSeen.set(i.uid,performance.now()),this.lostTeams.has(i.team)&&this.reclaim(i);const s=this.game;if(t==="in"){const a=s.netInputs.get(i.team);if(!a)return;const r=e.c;a.mx=Math.max(-1,Math.min(1,+r.mx||0)),a.my=Math.max(-1,Math.min(1,+r.my||0)),a.run=!!r.run,a.jet=!!r.jet,r.jump&&(a.jump=!0),r.flip&&(a.flip=!0)}else t==="cmd"?typeof e.op=="string"&&Array.isArray(e.a)&&s.remoteCommand(i.team,e.op,e.a.slice(0,3)):t==="hello"?this.sendFull():t==="need"&&Array.isArray(e.b)&&this.sendBands(e.b.filter(a=>Number.isInteger(a)&&a>=0&&a<La))}dropSeat(t){const e=this.game,i=e.teams[t.team];!i||this.lostTeams.has(t.team)||(this.lostTeams.add(t.team),i.bot=new qo(e,i,1),e.netInputs.delete(t.team),e.activeTeam===t.team&&e.active&&i.bot.startTurn(e.active),e.events.toast(`${t.name} bağlantısı koptu — yerine BOT oynuyor`))}reclaim(t){const e=this.game,i=e.teams[t.team];this.lostTeams.delete(t.team),i.bot=null,e.netInputs.set(t.team,{...Ln}),e.events.toast(`${t.name} geri döndü`)}tick(t){if(this.closed)return;this.t+=t;const e=performance.now();for(const i of this.plan.seats)i.uid!==this.plan.hostUid&&e-(this.lastSeen.get(i.uid)??e)>12e3&&this.dropSeat(i);this.sendT-=t,this.hashT-=t,this.sendT<=0&&(this.sendT=Rh,this.flush())}flush(){const t=this.game,e=Lh(this.dirty);this.dirty=[];const i=[];let s=0;for(const r of e){const o=Ec(t,r[0],r[1],r[2],r[3]);i.push([r[0],r[1],r[2],r[3],o]),s+=o.length,s>6e4&&(this.ch.send("tp",{m:this.plan.matchNo,q:this.seq++,p:i.splice(0)}),s=0)}const a=this.snapshot();a.tp=i,a.ev=this.events,this.events=[],this.ch.send("s",a)}idOf(t){let e=this.ids.get(t);return e||(e=this.nextId++,this.ids.set(t,e)),e}snapshot(){const t=this.game,e={m:this.plan.matchNo,q:this.seq++};e.g=[t.phase,oe(t.turnLeft),oe(t.retreatLeft),oe(t.elapsed),t.suddenDeath?1:0,mi(t.waterLevel),oe(t.wind),t.activeTeam,t.active?t.fighters.indexOf(t.active):-1,t.turnNo,t.actionUsed?1:0,mi(t.aimAngle),oe(t.power),t.charging?1:0,t.selected.key,t.target?[oe(t.target[0]),oe(t.target[1])]:0,oe(t.time)],e.f=t.fighters.map(o=>{const c=o,l=(o.alive?1:0)|(o.onGround?2:0)|(o.jetOn?4:0)|(o.thrusting?8:0)|(o.chute?16:0)|(o.aiming?32:0)|(o.crouch?64:0)|(c.inWater?128:0)|(o.model.root.parent?256:0);return[mi(o.x),mi(o.y),oe(o.vx),oe(o.vy),o.facing,Ch.indexOf(o.state),o.hp,l,oe(o.fuel),o.shield,o.invisible,oe(c.flipT||0),oe(c.hurtT||0),mi(o.model.aimAngle||0),o.rope?[oe(o.rope.ax),oe(o.rope.ay)]:0,o.lastDamageBy]});const i=[],s=(o,c)=>{!o||!o.userData.fx||!o.parent||i.push([this.idOf(o),o.userData.fx,mi(o.position.x),mi(o.position.y),oe(o.position.z),oe(o.rotation.z),oe(o.rotation.y),oe(o.scale.x),oe(o.scale.y),o.visible?1:0,c||0])};for(const o of t.projectiles)o.dead||s(o.obj,o.trail);for(const o of t.effects)s(o.obj);e.v=i,e.cr=t.crates.filter(o=>!o.dead).map(o=>[this.idOf(o),o.kind==="health"?1:0,mi(o.x),mi(o.y),o.chute.visible?1:0]),e.pl=t.map.platforms.map(o=>mi(o.phase)),e.cam=t.focusPoint().map(oe);const a=t.map.pads.map(o=>`${oe(o.x)},${oe(o.y)},${o.alive?1:0}`).join(";");a!==this.lastPads&&(this.lastPads=a,e.pd=a);const r=t.teams.map(o=>[...o.ammo.entries()].map(([c,l])=>`${c}:${isFinite(l)?l:-1}`).join(",")).join("|");return(r!==this.lastAmmo||this.seq%30===0)&&(this.lastAmmo=r,e.am=r),e.bt=t.teams.map(o=>o.bot?1:0),e.dd=t.teams.map((o,c)=>Math.round(t.teamDamage[c]||0)),this.hashT<=0&&(this.hashT=3,e.th=Ph(t)),t.result&&(e.res=t.result),e}sendFull(){this.sendBands(Array.from({length:La},(t,e)=>e)),this.lastAmmo="",this.lastPads="",this.hashT=0,this.flush()}sendBands(t){const e=this.game;for(const i of t.slice(0,La)){const s=i*js,a=Math.min(Ke-1,s+js-1);this.ch.send("tp",{m:this.plan.matchNo,q:this.seq++,p:[[0,s,ae-1,a,Ec(e,0,s,ae-1,a)]]})}}close(){if(!this.closed){this.closed=!0;for(const t of this.restore.reverse())t();this.restore=[]}}}class Rc{constructor(t,e,i,s){this.game=t,this.ch=e,this.plan=i,this.uid=s,this.targets=[],this.snapAt=0,this.visObjs=new Map,this.crateObjs=new Map,this.lastHeard=performance.now(),this.pingT=0,this.inT=0,this.lastIn="",this.edge={jump:!1,flip:!1},this.wasAlive=[],this.sdWas=!1,this.overDone=!1,this.needSent=0,this.drift=0,this.lastSeq=-1,this.closed=!1,this.hostLost=!1;const a=t;a.role="client",a.controlTeams=new Set(i.seats.filter(o=>o.uid===s).map(o=>o.team)),a.net={forward:(o,c)=>this.send("cmd",{op:o,a:c})},a.world.props.onBreak=()=>{},this.targets=a.fighters.map(o=>({x:o.x,y:o.y,vx:0,vy:0})),this.wasAlive=a.fighters.map(()=>!0);const r=a.setInput.bind(a);a.setInput=o=>{o.jump&&(this.edge.jump=!0),o.flip&&(this.edge.flip=!0),r(o)},e.on((o,c)=>this.onMsg(o,c)),this.send("hello",{})}send(t,e){this.closed||this.ch.send(t,{...e,u:this.uid,m:this.plan.matchNo})}onMsg(t,e){if(!(this.closed||!e||e.m!==this.plan.matchNo)){if(this.lastHeard=performance.now(),this.hostLost&&(this.hostLost=!1),t==="tp"){for(const i of e.p)Ac(this.game,i[0],i[1],i[2],i[3],i[4]);return}t==="s"&&this.apply(e)}}apply(t){const e=this.game;if(typeof t.q=="number"){if(t.q<this.lastSeq)return;this.lastSeq=t.q}for(const l of t.tp||[])Ac(e,l[0],l[1],l[2],l[3],l[4]);this.snapAt=performance.now();const i=t.g;e.phase=i[0],e.turnLeft=i[1],e.retreatLeft=i[2],e.elapsed=i[3];const s=!!i[4];e.waterLevel=i[5],e.world.water.level=i[5],e.wind!==i[6]&&e.setWind(i[6]),e.activeTeam=i[7],e.active=i[8]>=0?e.fighters[i[8]]:null,e.turnNo=i[9],e.actionUsed=!!i[10],(!(e.controlsTeam(e.activeTeam)&&!e.isBotTurn())||e.time-e.aimTouched>.6)&&(e.aimAngle=i[11]),e.power=i[12],e.charging=!!i[13],e.selected.key!==i[14]&&(e.selected=li(i[14])),e.target=i[15]?[i[15][0],i[15][1]]:null,s&&!this.sdWas&&(q.setMusic("tense"),q.setSuddenDeathAmbience(!0),e.world.water.setTense(1)),this.sdWas=s,e.suddenDeath=s,t.f.forEach((l,h)=>{const u=e.fighters[h];if(!u)return;const d=this.targets[h];d.x=l[0],d.y=l[1],d.vx=l[2],d.vy=l[3],Math.hypot(u.x-d.x,u.y-d.y)>4&&(u.x=d.x,u.y=d.y),u.vx=l[2],u.vy=l[3],u.facing=l[4],u.state=Ch[l[5]]??"normal",u.hp=l[6];const f=l[7];if(u.alive=!!(f&1),u.onGround=!!(f&2),u.jetOn=!!(f&4),u.thrusting=!!(f&8),u.chute=!!(f&16),u.aiming=!!(f&32),u.crouch=!!(f&64),u.inWater=!!(f&128),u.fuel=l[8],u.shield=l[9],u.invisible=l[10],u.flipT=l[11],u.hurtT=l[12],u.model.aimAngle=l[13],u.rope=l[14]?{ax:l[14][0],ay:l[14][1],len:0}:null,u.lastDamageBy=l[15]??-1,this.wasAlive[h]&&!u.alive){const v=u;setTimeout(()=>{!this.closed&&v.model.root.parent&&e.placeTomb(v)},v.state==="drowned"?600:1200)}!(f&256)&&u.model.root.parent&&u.alive,this.wasAlive[h]=u.alive});const r=new Set,o=[];for(const l of t.v){const[h,u,d,f,v,p,m,g,_,b,y]=l;r.add(h);let A=this.visObjs.get(h);if(A){const R=Math.max(.016666666666666666,Rh);A.t.vx=(d-A.t.x)/R,A.t.vy=(f-A.t.y)/R,A.t.x=d,A.t.y=f}else{const R=$e(u);R.position.set(d,f,v),e.scene.add(R),A={o:R,t:{x:d,y:f,vx:0,vy:0},trail:y},this.visObjs.set(h,A)}A.o.position.z=v,A.o.rotation.z=p,A.o.rotation.y=m,A.o.scale.x=g,A.o.scale.y=_,A.o.visible=!!b,A.trail=y,y&&o.push({x:A.o.position.x,y:A.o.position.y,dead:!1,age:1,obj:A.o})}for(const[l,h]of this.visObjs)r.has(l)||(e.scene.remove(h.o),this.visObjs.delete(l));e.projectiles.length=0,e.projectiles.push(...o);const c=new Set;for(const[l,h,u,d,f]of t.cr){c.add(l);let v=this.crateObjs.get(l);if(!v){const p=$e(h?"healthCrate":"crate"),m=$e("chute");p.position.set(u,d,-.4),m.position.set(u,d,-.4),e.scene.add(p,m),v={o:p,chute:m,t:{x:u,y:d,vx:0,vy:0}},this.crateObjs.set(l,v)}v.t.x=u,v.t.y=d,v.chute.visible=!!f}for(const[l,h]of this.crateObjs)c.has(l)||(e.scene.remove(h.o,h.chute),this.crateObjs.delete(l));e.crates.length=0;for(const l of this.crateObjs.values())e.crates.push({x:l.t.x,y:l.t.y,dead:!1});t.pl.forEach((l,h)=>{const u=e.map.platforms[h];u&&(u.phase=l)}),this.placePlatforms(),t.pd!==void 0&&this.applyPads(t.pd),t.am&&t.am.split("|").forEach((l,h)=>{const u=e.teams[h];if(u&&(u.ammo.clear(),l))for(const d of l.split(",")){const[f,v]=d.split(":");u.ammo.set(f,+v<0?1/0:+v)}}),t.bt&&t.bt.forEach((l,h)=>{const u=e.teams[h];u&&(l&&!u.bot&&(u.bot=new qo(e,u,1)),!l&&u.bot&&(u.bot=null))}),e.netCam=t.cam,t.dd&&(e.teamDamage=t.dd);for(const l of t.ev||[])this.event(l);if(Array.isArray(t.th)){const h=Ph(e).map((u,d)=>u!==t.th[d]?d:-1).filter(u=>u>=0);h.length&&(this.needSent=performance.now(),this.send("need",{b:h}),this.drift++)}t.res&&!this.overDone&&this.finish(t.res)}placePlatforms(){const t=this.game;for(const{p:e,obj:i}of t.platObjs){const s=.5-.5*Math.cos(e.phase*Math.PI*2);e.x=e.ax+(e.bx-e.ax)*s,e.y=e.ay+(e.by-e.ay)*s,i.position.set(e.x,e.y,-.3);const a=i.getObjectByName("cable");a&&(a.scale.y=84-e.y,a.position.y=(84-e.y)/2)}}applyPads(t){const e=this.game,i=t?t.split(";").map(s=>s.split(",").map(Number)):[];for(;e.map.pads.length<i.length;){const[s,a]=i[e.map.pads.length],r={x:s,y:a,power:24,anchor:[s,a-.2],alive:!0,cooldown:0};e.map.pads.push(r),e.addPadVisual(r)}i.forEach((s,a)=>{const r=e.map.pads[a];if(r&&r.alive&&!s[2]){r.alive=!1;const o=e.padObjs.find(c=>c.pad===r);o&&e.scene.remove(o.obj)}})}event(t){const e=this.game;switch(t[0]){case"snd":q.play(t[1],t[2],t[3]);break;case"spk":q.speak(t[1],t[2]);break;case"jet":q.jetpack(!!t[1],1);break;case"px":{const[,i,...s]=t;i==="addDebris"&&(s[2]=new Et(s[2][0],s[2][1],s[2][2]));const a=e.particles[i];typeof a=="function"&&a.apply(e.particles,s);break}case"shk":e.rig.shake(t[1]);break;case"slo":e.slowmo(t[1]);break;case"bolt":e.boltVisual(t[1],t[2],t[3],t[4]);break;case"toast":e.events.toast(t[1]);break;case"ban":e.events.banner(t[1],t[2]||void 0,t[3]||void 0);break;case"say":{const i=e.fighters[t[1]];i&&e.events.say(i,t[2]);break}case"dmg":e.events.damage(t[1],t[2],0,t[3],t[4]);break;case"sd":e.events.suddenDeath();break;case"over":this.finish(t[1]);break}}finish(t){if(this.overDone)return;this.overDone=!0;const e=this.game;e.phase="over",e.result=t,q.jetpack(!1),q.setSuddenDeathAmbience(!1);const i=e.controlTeams;q.setMusic(t.winner!==null&&i.has(t.winner)||t.draw?"victory":"defeat"),e.events.over(t)}tick(t){if(this.closed)return;const e=this.game,i=Math.min(.15,(performance.now()-this.snapAt)/1e3),s=Math.min(1,t*16);e.fighters.forEach((r,o)=>{const c=this.targets[o];if(!c)return;const l=c.x+c.vx*i*.8,h=c.y+c.vy*i*.8;r.x+=(l-r.x)*s,r.y+=(h-r.y)*s});for(const r of this.visObjs.values()){const o=r.t.x+r.t.vx*i,c=r.t.y+r.t.vy*i;r.o.position.x+=(o-r.o.position.x)*Math.min(1,t*20),r.o.position.y+=(c-r.o.position.y)*Math.min(1,t*20),r.trail==="energy"?e.particles.glow(r.o.position.x,r.o.position.y,.7,[.4,1.6,2],.25,0):r.trail==="fire"&&e.particles.flame(r.o.position.x,r.o.position.y,-r.t.vx*.1,-r.t.vy*.1,.9)}for(const r of this.crateObjs.values())r.o.position.set(r.t.x,r.t.y,-.4),r.chute.position.set(r.t.x,r.t.y,-.4);if(this.inT-=t,e.controlsTeam(e.activeTeam)&&!e.isBotTurn()&&(e.phase==="turn"||e.phase==="retreat")&&this.inT<=0){const r=e.input,o={mx:Math.round(r.mx*100)/100,my:Math.round(r.my*100)/100,run:r.run,jet:r.jet,jump:this.edge.jump,flip:this.edge.flip},c=JSON.stringify(o);(c!==this.lastIn||o.jump||o.flip||this.inT<-.5)&&(this.send("in",{c:o}),this.lastIn=c,this.inT=.05,this.edge.jump=!1,this.edge.flip=!1)}this.pingT-=t,this.pingT<=0&&(this.pingT=1,this.send("ping",{})),!this.hostLost&&!this.overDone&&performance.now()-this.lastHeard>1e4&&(this.hostLost=!0,this.onHostLost?.())}close(){this.closed=!0,this.game.net=null}}const Te=(n,t="",e="")=>{const i=document.createElement(n);return t&&(i.className=t),e&&(i.innerHTML=e),i};class kv{constructor(){this.canvas=document.createElement("canvas"),this.game=null,this.hud=null,this.lastCfg=null,this.last=performance.now(),this.frameAcc=0,this.pauseEl=null,this.resultEl=null,this.state="menu",this.net=null,this.plan=null,this.myUid="",this.lostEl=null,this.canvas.id="gl",document.body.append(this.canvas),this.renderer=new bg(this.canvas),this.menuScene=new yv,this.menuScene.setCharacter(at.selectedChar,at.costume),this.renderer.setupComposer(this.menuScene.scene,this.menuScene.camera),this.menu=new vv({start:a=>this.startMatch(a),charChanged:(a,r)=>this.menuScene.setCharacter(a,r),applySettings:()=>{q.applyVolumes()},online:a=>this.online.open(a),onlineName:()=>this.online?.me?"@"+this.online.me.username:null,inRoom:()=>!!this.online?.room}),this.online=new Tv({startNet:(a,r,o)=>this.startNet(a,r,o),inMatch:()=>this.state==="game"&&!!this.net,onProfile:()=>this.menu.refresh()}),document.body.append(this.menu.root);const t=Te("div","",'<div class="phone"></div><h2 class="goldtext serif">Telefonu yatay çevir</h2><p>TAHT İSTANBUL yatay ekranda oynanır.</p>');t.id="rotate",document.body.append(t),window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.onResize(),300)),document.addEventListener("visibilitychange",()=>{document.hidden&&this.game&&!this.net&&!this.game.paused&&this.game.phase!=="over"&&this.togglePause(!0),clearInterval(this.bgTimer),document.hidden&&this.net instanceof Is&&(this.bgTimer=window.setInterval(()=>{const a=this.game;a&&this.net instanceof Is&&(a.update(.1),this.net.tick(.1))},100))});const e=()=>{if(q.unlock(),q.running)for(const a of i)window.removeEventListener(a,e,!0)},i=["pointerdown","touchstart","touchend","click","keydown"];for(const a of i)window.addEventListener(a,e,!0);document.addEventListener("visibilitychange",()=>{if(!document.hidden&&q.ctx&&q.ctx.state!=="running"&&!q.paused)for(const a of i)window.addEventListener(a,e,!0)}),q.setMusic("menu"),document.getElementById("boot")?.remove(),requestAnimationFrame(a=>this.loop(a)),window.__taht=this,window.__audio={audio:q,turnClock:_a};const s=new URLSearchParams(location.search).get("nettest");(s==="host"||s==="client")&&setTimeout(()=>this.netSelfTest(s),200)}netSelfTest(t){const e=t==="host"?"test-host":"test-client",i=+(new URLSearchParams(location.search).get("seed")||4242),s={roomId:"selftest",matchNo:1,seed:i,hostUid:"test-host",seats:[{uid:"test-host",name:"Ev",team:0},{uid:"test-client",name:"Misafir",team:1}],config:{mode:"online",seed:i,turnTime:30,matchTime:600,waterTime:300,hp:100,gravity:1,wind:!0,items:!0,unlimitedJet:!1,teams:[{charIds:["reis","bacanak","sosyetik"],bot:!1,difficulty:1,name:"Turkuaz Aile · @Ev"},{charIds:["kuzen","teyze","gelin"],bot:!1,difficulty:1,costume:1,name:"Bordo Aile · @Misafir"}]}};this.startNet(s,new Sv("selftest",e),e)}startNet(t,e,i){this.plan=t,this.myUid=i,this.startMatch(t.config,()=>{const s=this.game;if(t.hostUid===i)this.net=new Is(s,e,t);else{const a=new Rc(s,e,t,i);a.onHostLost=()=>this.showHostLost(),this.net=a}})}showHostLost(){if(this.lostEl||!this.game)return;const t=Te("div","netlost","<b>Ev sahibinin bağlantısı koptu</b><small>Yeniden bağlanması bekleniyor…</small>"),e=Te("button","btn bordo","Maçtan çık");e.onclick=()=>this.leaveOnline(),t.append(e),document.body.append(t),this.lostEl=t}leaveOnline(){this.toMenu(),this.online.room&&this.online.backToLobby()}onResize(){this.renderer.resize(),this.menuScene.resize(),this.game&&(this.game.rig.cam.aspect=innerWidth/innerHeight,this.game.rig.cam.updateProjectionMatrix())}startMatch(t,e){this.endMatch(),this.lastCfg=t,this.menu.hide();const i=Te("div","loading",'<h2 class="goldtext serif">Galata Çatıları hazırlanıyor…</h2><div class="bar"><i></i></div>');document.body.append(i),setTimeout(()=>{this.renderer.applyQuality();const s={toast:a=>this.hud?.toast(a),banner:(a,r,o)=>this.hud?.banner(a,r,o),say:(a,r)=>this.hud?.say(a,r),damage:(a,r,o,c,l)=>this.hud?.damage(a,r,o,c,l),over:a=>setTimeout(()=>this.showResult(a),2600),suddenDeath:()=>this.hud?.suddenDeath()};this.game=new dv(t,s),e?.(),this.hud=new mv(this.game,{pause:()=>this.togglePause()}),t.mode==="online"&&this.hud.root.classList.add("online"),document.body.append(this.hud.root),this.renderer.setupComposer(this.game.scene,this.game.rig.cam),this.onResize(),this.state="game",q.setMusic("battle"),i.remove()},60)}endMatch(){_a.stop(),q.setSuddenDeathAmbience(!1),clearInterval(this.bgTimer),this.net?.close(),this.net=null,this.lostEl?.remove(),this.lostEl=null,this.pauseEl?.remove(),this.pauseEl=null,this.resultEl?.remove(),this.resultEl=null,this.hud?.dispose(),this.hud=null,this.game?.dispose(),this.game=null}toMenu(){this.endMatch(),this.state="menu",this.renderer.applyQuality(),this.renderer.setupComposer(this.menuScene.scene,this.menuScene.camera),this.menu.show(),q.setMusic("menu")}togglePause(t){const e=this.game;if(!e||e.phase==="over")return;if(this.net){this.onlineMenu();return}const i=t??!e.paused;if(e.paused=i,q.setPaused(i),!i){this.pauseEl?.remove(),this.pauseEl=null;return}const s=Te("div","screen"),a=Te("div","panel");a.style.width="min(460px,92vw)",a.append(Te("h2","goldtext","Duraklatıldı"),Te("p","","<small>Bütün zamanlayıcılar ve su durduruldu.</small>"));const r=Te("div","");r.style.display="flex",r.style.flexDirection="column",r.style.gap="10px";const o=(c,l,h)=>{const u=Te("button","btn "+l,c);return u.onclick=()=>{q.unlock(),h()},u};if(r.append(o("Devam Et","primary",()=>this.togglePause(!1)),o("Ayarlar","",()=>this.menu.settingsScreen()),o("Yeniden Başlat","",()=>{const c=this.lastCfg;q.setPaused(!1),this.startMatch(c)}),o("Ana Menü","bordo",()=>{q.setPaused(!1),this.toMenu()})),at.devMode){r.append(Te("div","",'<small class="goldtext">GELİŞTİRİCİ</small>'));const c=Te("div","subgrid");c.append(o("Ani ölüme atla","",()=>{e.jumpToSuddenDeath(),this.togglePause(!1)}),o("Saat ×20","",()=>{e.setDevScale(20),this.togglePause(!1)}),o("Saat ×1","",()=>{e.setDevScale(1),this.togglePause(!1)}),o("Turu bitir","",()=>{this.togglePause(!1),e.skipTurn()})),r.append(c)}a.append(r),s.append(a),document.body.append(s),this.pauseEl=s}onlineMenu(){if(this.pauseEl){this.pauseEl.remove(),this.pauseEl=null;return}const t=Te("div","screen"),e=Te("div","panel");e.style.width="min(440px,92vw)";const i=this.net instanceof Is;e.append(Te("h2","goldtext","Online Maç"),Te("p","",`<small>Online maç duraklatılamaz; diğer oyuncular oynamaya devam eder.${i?" Bu cihaz ev sahibi: çıkarsan maç herkes için biter.":""}</small>`));const s=Te("div","");s.style.cssText="display:flex;flex-direction:column;gap:10px";const a=(r,o,c)=>{const l=Te("button","btn "+o,r);return l.onclick=()=>{q.unlock(),c()},l};s.append(a("Oyuna Dön","primary",()=>{this.pauseEl?.remove(),this.pauseEl=null}),a("Ayarlar","",()=>this.menu.settingsScreen()),a("Maçtan Ayrıl","bordo",()=>this.leaveOnline())),e.append(s),t.append(e),document.body.append(t),this.pauseEl=t}showResult(t){const e=this.game;if(!e)return;const i=Te("div","screen"),s=Te("div","panel result");s.style.width="min(640px,94vw)";const a=t.winner!==null?e.teams[t.winner]:null;s.append(Te("h1","goldtext",a?`${a.name.toUpperCase()} KAZANDI!`:"BERABERE!")),s.append(Te("p","",`<span style="color:${a?.color??"#fff"}">${t.reason}</span>`));const r=Te("div","stats");for(const l of e.teams){const h=l.fighters.filter(u=>u.alive);r.append(Te("div","fam",`<h4 style="color:${l.color}">${l.name}${l.bot?" (Bot)":""}</h4><small>Hayatta: ${h.length}/${l.fighters.length} · Toplam can: ${h.reduce((u,d)=>u+d.hp,0)}</small><br><small>${l.fighters.map(u=>`${u.def.name}${u.alive?"":" ✝"}`).join(", ")}</small>`))}s.append(r,Te("p","",`<small>Süre: ${Math.floor(e.elapsed/60)}:${String(Math.floor(e.elapsed%60)).padStart(2,"0")} · Tur: ${e.turnNo}</small>`));const o=Te("div","footer"),c=(l,h,u)=>{const d=Te("button","btn "+h,l);return d.onclick=()=>{q.unlock(),q.play("ui"),u()},d};if(this.net&&this.plan){const l=this.plan.seats.find(u=>u.uid===this.myUid),h=t.winner!==null?this.plan.seats.find(u=>u.team===t.winner)?.uid??null:null;l&&this.plan.roomId!=="selftest"&&this.online.report(h,t.draw,e.kills(l.team),e.teamDamage[l.team]||0),o.append(c("Lobiye Dön","primary",()=>this.leaveOnline()))}else o.append(c("Rövanş","primary",()=>this.startMatch(this.lastCfg)),c("Ana Menü","bordo",()=>this.toMenu()));s.append(o),i.append(s),document.body.append(i),this.resultEl=i}loop(t){requestAnimationFrame(s=>this.loop(s));let e=(t-this.last)/1e3;if(at.fps===30){if(this.frameAcc+=e,this.frameAcc<1/31)return;e=this.frameAcc,this.frameAcc=0}this.last=t,e=Math.min(e,.1);const i=performance.now();if(this.state==="game"&&this.game&&this.hud){const s=this.game;this.hud.inventoryOpen?s.setInput({mx:0,my:0,run:!1,jump:!1,flip:!1,jet:!1}):s.setInput(this.hud.controls()),s.update(e),this.net instanceof Is?this.net.tick(e):this.net instanceof Rc&&(this.net.tick(e),!this.net.hostLost&&this.lostEl&&(this.lostEl.remove(),this.lostEl=null)),s.phase==="over"?_a.stop():_a.update({counting:s.phase==="turn"&&!s.paused,turnLeft:s.turnLeft,turnId:s.turnNo});const a=s.active;s.role!=="client"&&a&&a.jetOn&&a.onGround&&!a.thrusting?(a._landT=(a._landT||0)+e,a._landT>.6&&(a.jetOn=!1,a._landT=0)):a&&(a._landT=0),s.frame(s.paused?0:e),this.hud.update(e),this.renderer.render(s.scene,s.rig.cam)}else this.menuScene.update(e),this.renderer.render(this.menuScene.scene,this.menuScene.camera);this.renderer.trackFrame(performance.now()-i+.1,t)}}try{new kv}catch(n){const t=document.getElementById("boot");throw t&&(t.innerHTML=`<div style="padding:30px;color:#fff;font-family:sans-serif">Oyun başlatılamadı: ${n.message}<br><small>WebGL destekleyen güncel bir tarayıcı gerekir.</small></div>`),n}
