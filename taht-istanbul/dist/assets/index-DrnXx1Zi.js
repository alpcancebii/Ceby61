(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lo="170",mh=0,Wo=1,gh=2,co=1,dc=2,Gn=3,hi=0,nn=1,Je=2,jn=0,wi=1,Kn=2,Xo=3,jo=4,vh=5,Mi=100,xh=101,yh=102,_h=103,Mh=104,bh=200,Sh=201,wh=202,Th=203,xr=204,yr=205,Eh=206,Ah=207,Rh=208,Ch=209,Ph=210,Lh=211,Dh=212,Ih=213,kh=214,_r=0,Mr=1,br=2,ns=3,Sr=4,wr=5,Tr=6,Er=7,pc=0,Uh=1,Nh=2,li=0,mc=1,gc=2,vc=3,ho=4,Fh=5,xc=6,yc=7,_c=300,is=301,ss=302,Ar=303,Rr=304,Aa=306,ci=1e3,Si=1001,Cr=1002,un=1003,Oh=1004,Hs=1005,Dn=1006,Da=1007,oi=1008,$n=1009,Mc=1010,bc=1011,Ds=1012,uo=1013,Ai=1014,In=1015,Yn=1016,fo=1017,po=1018,as=1020,Sc=35902,wc=1021,Tc=1022,An=1023,Ec=1024,Ac=1025,Qi=1026,rs=1027,mo=1028,go=1029,Rc=1030,vo=1031,xo=1033,pa=33776,ma=33777,ga=33778,va=33779,Pr=35840,Lr=35841,Dr=35842,Ir=35843,kr=36196,Ur=37492,Nr=37496,Fr=37808,Or=37809,Br=37810,zr=37811,Hr=37812,Gr=37813,Vr=37814,Wr=37815,Xr=37816,jr=37817,Yr=37818,qr=37819,Kr=37820,$r=37821,xa=36492,Jr=36494,Zr=36495,Cc=36283,Qr=36284,to=36285,eo=36286,Bh=3200,zh=3201,Pc=0,Hh=1,ri="",$e="srgb",us="srgb-linear",Ra="linear",xe="srgb",ki=7680,Yo=519,Gh=512,Vh=513,Wh=514,Lc=515,Xh=516,jh=517,Yh=518,qh=519,qo=35044,Ia=35048,Ko="300 es",Xn=2e3,Ma=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $o=1234567;const Rs=Math.PI/180,Is=180/Math.PI;function ds(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function yo(i,t){return(i%t+t)%t}function Kh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function $h(i,t,e){return i!==t?(e-i)/(t-i):0}function Cs(i,t,e){return(1-e)*i+e*t}function Jh(i,t,e,n){return Cs(i,t,1-Math.exp(-e*n))}function Zh(i,t=1){return t-Math.abs(yo(i,t*2)-t)}function Qh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function tu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function eu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function nu(i,t){return i+Math.random()*(t-i)}function iu(i){return i*(.5-Math.random())}function su(i){i!==void 0&&($o=i);let t=$o+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function au(i){return i*Rs}function ru(i){return i*Is}function ou(i){return(i&i-1)===0&&i!==0}function lu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hu(i,t,e,n,s){const a=Math.cos,r=Math.sin,o=a(e/2),c=r(e/2),l=a((t+n)/2),h=r((t+n)/2),u=a((t-n)/2),f=r((t-n)/2),p=a((n-t)/2),v=r((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*v,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*v,o*l);break;case"ZYZ":i.set(c*v,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $i(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Jo={DEG2RAD:Rs,RAD2DEG:Is,generateUUID:ds,clamp:Be,euclideanModulo:yo,mapLinear:Kh,inverseLerp:$h,lerp:Cs,damp:Jh,pingpong:Zh,smoothstep:Qh,smootherstep:tu,randInt:eu,randFloat:nu,randFloatSpread:iu,seededRandom:su,degToRad:au,radToDeg:ru,isPowerOfTwo:ou,ceilPowerOfTwo:lu,floorPowerOfTwo:cu,setQuaternionFromProperEuler:hu,normalize:qe,denormalize:$i};class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,n,s,a,r,o,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l)}set(t,e,n,s,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],v=n[8],d=s[0],m=s[3],g=s[6],M=s[1],b=s[4],y=s[7],C=s[2],A=s[5],S=s[8];return a[0]=r*d+o*M+c*C,a[3]=r*m+o*b+c*A,a[6]=r*g+o*y+c*S,a[1]=l*d+h*M+u*C,a[4]=l*m+h*b+u*A,a[7]=l*g+h*y+u*S,a[2]=f*d+p*M+v*C,a[5]=f*m+p*b+v*A,a[8]=f*g+p*y+v*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-n*a*h+n*o*c+s*a*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*r-o*l,f=o*c-h*a,p=l*a-r*c,v=e*u+n*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const d=1/v;return t[0]=u*d,t[1]=(s*l-h*n)*d,t[2]=(o*n-s*r)*d,t[3]=f*d,t[4]=(h*e-s*c)*d,t[5]=(s*a-o*e)*d,t[6]=p*d,t[7]=(n*c-l*e)*d,t[8]=(r*e-n*a)*d,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+t,-s*l,s*c,-s*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ka.makeScale(t,e)),this}rotate(t){return this.premultiply(ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ka=new Zt;function Dc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uu(){const i=ba("canvas");return i.style.display="block",i}const Zo={};function Ts(i){i in Zo||(Zo[i]=!0,console.warn(i))}function fu(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function du(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ae={enabled:!0,workingColorSpace:us,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ri?Ra:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Qo=[.64,.33,.3,.6,.15,.06],tl=[.2126,.7152,.0722],el=[.3127,.329],nl=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),il=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[us]:{primaries:Qo,whitePoint:el,transfer:Ra,toXYZ:nl,fromXYZ:il,luminanceCoefficients:tl,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:Qo,whitePoint:el,transfer:xe,toXYZ:nl,fromXYZ:il,luminanceCoefficients:tl,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}});let Ui;class mu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ui===void 0&&(Ui=ba("canvas")),Ui.width=t.width,Ui.height=t.height;const n=Ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ba("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=qn(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gu=0;class Ic{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Ua(s[r].image)):a.push(Ua(s[r]))}else a=Ua(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vu=0;class Ye extends fs{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=Si,s=Si,a=Dn,r=oi,o=An,c=$n,l=Ye.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=ds(),this.name="",this.source=new Ic(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ci:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Cr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ci:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Cr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=_c;Ye.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,s=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],v=c[9],d=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-d)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+d)<.1&&Math.abs(v+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,y=(p+1)/2,C=(g+1)/2,A=(h+f)/4,S=(u+d)/4,T=(v+m)/4;return b>y&&b>C?b<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(b),s=A/n,a=S/n):y>C?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=A/s,a=T/s):C<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(C),n=S/a,s=T/a),this.set(n,s,a,e),this}let M=Math.sqrt((m-v)*(m-v)+(u-d)*(u-d)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-v)/M,this.y=(u-d)/M,this.z=(f-h)/M,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xu extends fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Ye(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ic(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends xu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class kc extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yu extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ui{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=a[r+0],p=a[r+1],v=a[r+2],d=a[r+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=v,t[e+3]=d;return}if(u!==d||c!==f||l!==p||h!==v){let m=1-o;const g=c*f+l*p+h*v+u*d,M=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){const C=Math.sqrt(b),A=Math.atan2(C,g*M);m=Math.sin(m*A)/C,o=Math.sin(o*A)/C}const y=o*M;if(c=c*m+f*y,l=l*m+p*y,h=h*m+v*y,u=u*m+d*y,m===1-o){const C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=a[r],f=a[r+1],p=a[r+2],v=a[r+3];return t[e]=o*v+h*u+c*p-l*f,t[e+1]=c*v+h*f+l*u-o*p,t[e+2]=l*v+h*p+o*f-c*u,t[e+3]=h*v-o*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(a/2),f=c(n/2),p=c(s/2),v=c(a/2);switch(r){case"XYZ":this._x=f*h*u+l*p*v,this._y=l*p*u-f*h*v,this._z=l*h*v+f*p*u,this._w=l*h*u-f*p*v;break;case"YXZ":this._x=f*h*u+l*p*v,this._y=l*p*u-f*h*v,this._z=l*h*v-f*p*u,this._w=l*h*u+f*p*v;break;case"ZXY":this._x=f*h*u-l*p*v,this._y=l*p*u+f*h*v,this._z=l*h*v+f*p*u,this._w=l*h*u-f*p*v;break;case"ZYX":this._x=f*h*u-l*p*v,this._y=l*p*u+f*h*v,this._z=l*h*v-f*p*u,this._w=l*h*u+f*p*v;break;case"YZX":this._x=f*h*u+l*p*v,this._y=l*p*u+f*h*v,this._z=l*h*v-f*p*u,this._w=l*h*u-f*p*v;break;case"XZY":this._x=f*h*u-l*p*v,this._y=l*p*u-f*h*v,this._z=l*h*v+f*p*u,this._w=l*h*u+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(a-l)*p,this._z=(r-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(a-l)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(r-s)/p,this._x=(a+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-s*o,this._w=r*h-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*a+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*s-o*n),h=2*(o*e-a*s),u=2*(a*n-r*e);return this.x=e+c*l+r*u-o*h,this.y=n+c*h+o*l-a*u,this.z=s+c*u+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Na.copy(this).projectOnVector(t),this.sub(Na)}reflect(t){return this.sub(Na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Na=new L,sl=new ui;class Li{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Mn):Mn.fromBufferAttribute(a,r),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(t.matrixWorld),this.union(Gs)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),Vs.subVectors(this.max,xs),Ni.subVectors(t.a,xs),Fi.subVectors(t.b,xs),Oi.subVectors(t.c,xs),ti.subVectors(Fi,Ni),ei.subVectors(Oi,Fi),di.subVectors(Ni,Oi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-di.z,di.y,ti.z,0,-ti.x,ei.z,0,-ei.x,di.z,0,-di.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-di.y,di.x,0];return!Fa(e,Ni,Fi,Oi,Vs)||(e=[1,0,0,0,1,0,0,0,1],!Fa(e,Ni,Fi,Oi,Vs))?!1:(Ws.crossVectors(ti,ei),e=[Ws.x,Ws.y,Ws.z],Fa(e,Ni,Fi,Oi,Vs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Fn=[new L,new L,new L,new L,new L,new L,new L,new L],Mn=new L,Gs=new Li,Ni=new L,Fi=new L,Oi=new L,ti=new L,ei=new L,di=new L,xs=new L,Vs=new L,Ws=new L,pi=new L;function Fa(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){pi.fromArray(i,a);const o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),c=t.dot(pi),l=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const _u=new Li,ys=new L,Oa=new L;class Fs{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):_u.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);const e=ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(Oa)),this.expandByPoint(ys.copy(t.center).sub(Oa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const On=new L,Ba=new L,Xs=new L,ni=new L,za=new L,js=new L,Ha=new L;class Mu{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ba.copy(t).add(e).multiplyScalar(.5),Xs.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(Ba);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Xs),o=ni.dot(this.direction),c=-ni.dot(Xs),l=ni.lengthSq(),h=Math.abs(1-r*r);let u,f,p,v;if(h>0)if(u=r*c-o,f=r*o-c,v=a*h,u>=0)if(f>=-v)if(f<=v){const d=1/h;u*=d,f*=d,p=u*(u+r*f+2*o)+f*(r*u+f+2*c)+l}else f=a,u=Math.max(0,-(r*f+o)),p=-u*u+f*(f+2*c)+l;else f=-a,u=Math.max(0,-(r*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-v?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-c),a),p=-u*u+f*(f+2*c)+l):f<=v?(u=0,f=Math.min(Math.max(-a,-c),a),p=f*(f+2*c)+l):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-c),a),p=-u*u+f*(f+2*c)+l);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ba).addScaledVector(Xs,f),p}intersectSphere(t,e){On.subVectors(t.center,this.origin);const n=On.dot(this.direction),s=On.dot(On)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,a){za.subVectors(e,t),js.subVectors(n,t),Ha.crossVectors(za,js);let r=this.direction.dot(Ha),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ni.subVectors(this.origin,t);const c=o*this.direction.dot(js.crossVectors(ni,js));if(c<0)return null;const l=o*this.direction.dot(za.cross(ni));if(l<0||c+l>r)return null;const h=-o*ni.dot(Ha);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,s,a,r,o,c,l,h,u,f,p,v,d,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l,h,u,f,p,v,d,m)}set(t,e,n,s,a,r,o,c,l,h,u,f,p,v,d,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=v,g[11]=d,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),a=1/Bi.setFromMatrixColumn(t,1).length(),r=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=r*h,p=r*u,v=o*h,d=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+v*l,e[5]=f-d*l,e[9]=-o*c,e[2]=d-f*l,e[6]=v+p*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*h,p=c*u,v=l*h,d=l*u;e[0]=f+d*o,e[4]=v*o-p,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=p*o-v,e[6]=d+f*o,e[10]=r*c}else if(t.order==="ZXY"){const f=c*h,p=c*u,v=l*h,d=l*u;e[0]=f-d*o,e[4]=-r*u,e[8]=v+p*o,e[1]=p+v*o,e[5]=r*h,e[9]=d-f*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const f=r*h,p=r*u,v=o*h,d=o*u;e[0]=c*h,e[4]=v*l-p,e[8]=f*l+d,e[1]=c*u,e[5]=d*l+f,e[9]=p*l-v,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,p=r*l,v=o*c,d=o*l;e[0]=c*h,e[4]=d-f*u,e[8]=v*u+p,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+v,e[10]=f-d*u}else if(t.order==="XZY"){const f=r*c,p=r*l,v=o*c,d=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+d,e[5]=r*h,e[9]=p*u-v,e[2]=v*u-p,e[6]=o*h,e[10]=d*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bu,t,Su)}lookAt(t,e,n){const s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ii.crossVectors(n,rn),ii.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ii.crossVectors(n,rn)),ii.normalize(),Ys.crossVectors(rn,ii),s[0]=ii.x,s[4]=Ys.x,s[8]=rn.x,s[1]=ii.y,s[5]=Ys.y,s[9]=rn.y,s[2]=ii.z,s[6]=Ys.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],v=n[2],d=n[6],m=n[10],g=n[14],M=n[3],b=n[7],y=n[11],C=n[15],A=s[0],S=s[4],T=s[8],x=s[12],_=s[1],R=s[5],I=s[9],D=s[13],V=s[2],H=s[6],U=s[10],F=s[14],k=s[3],Q=s[7],Z=s[11],pt=s[15];return a[0]=r*A+o*_+c*V+l*k,a[4]=r*S+o*R+c*H+l*Q,a[8]=r*T+o*I+c*U+l*Z,a[12]=r*x+o*D+c*F+l*pt,a[1]=h*A+u*_+f*V+p*k,a[5]=h*S+u*R+f*H+p*Q,a[9]=h*T+u*I+f*U+p*Z,a[13]=h*x+u*D+f*F+p*pt,a[2]=v*A+d*_+m*V+g*k,a[6]=v*S+d*R+m*H+g*Q,a[10]=v*T+d*I+m*U+g*Z,a[14]=v*x+d*D+m*F+g*pt,a[3]=M*A+b*_+y*V+C*k,a[7]=M*S+b*R+y*H+C*Q,a[11]=M*T+b*I+y*U+C*Z,a[15]=M*x+b*D+y*F+C*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],v=t[3],d=t[7],m=t[11],g=t[15];return v*(+a*c*u-s*l*u-a*o*f+n*l*f+s*o*p-n*c*p)+d*(+e*c*p-e*l*f+a*r*f-s*r*p+s*l*h-a*c*h)+m*(+e*l*u-e*o*p-a*r*u+n*r*p+a*o*h-n*l*h)+g*(-s*o*h-e*c*u+e*o*f+s*r*u-n*r*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],v=t[12],d=t[13],m=t[14],g=t[15],M=u*m*l-d*f*l+d*c*p-o*m*p-u*c*g+o*f*g,b=v*f*l-h*m*l-v*c*p+r*m*p+h*c*g-r*f*g,y=h*d*l-v*u*l+v*o*p-r*d*p-h*o*g+r*u*g,C=v*u*c-h*d*c-v*o*f+r*d*f+h*o*m-r*u*m,A=e*M+n*b+s*y+a*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/A;return t[0]=M*S,t[1]=(d*f*a-u*m*a-d*s*p+n*m*p+u*s*g-n*f*g)*S,t[2]=(o*m*a-d*c*a+d*s*l-n*m*l-o*s*g+n*c*g)*S,t[3]=(u*c*a-o*f*a-u*s*l+n*f*l+o*s*p-n*c*p)*S,t[4]=b*S,t[5]=(h*m*a-v*f*a+v*s*p-e*m*p-h*s*g+e*f*g)*S,t[6]=(v*c*a-r*m*a-v*s*l+e*m*l+r*s*g-e*c*g)*S,t[7]=(r*f*a-h*c*a+h*s*l-e*f*l-r*s*p+e*c*p)*S,t[8]=y*S,t[9]=(v*u*a-h*d*a-v*n*p+e*d*p+h*n*g-e*u*g)*S,t[10]=(r*d*a-v*o*a+v*n*l-e*d*l-r*n*g+e*o*g)*S,t[11]=(h*o*a-r*u*a-h*n*l+e*u*l+r*n*p-e*o*p)*S,t[12]=C*S,t[13]=(h*d*s-v*u*s+v*n*f-e*d*f-h*n*m+e*u*m)*S,t[14]=(v*o*s-r*d*s-v*n*c+e*d*c+r*n*m-e*o*m)*S,t[15]=(r*u*s-h*o*s+h*n*c-e*u*c-r*n*f+e*o*f)*S,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,u=o+o,f=a*l,p=a*h,v=a*u,d=r*h,m=r*u,g=o*u,M=c*l,b=c*h,y=c*u,C=n.x,A=n.y,S=n.z;return s[0]=(1-(d+g))*C,s[1]=(p+y)*C,s[2]=(v-b)*C,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(f+g))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(v+b)*S,s[9]=(m-M)*S,s[10]=(1-(f+d))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=Bi.set(s[0],s[1],s[2]).length();const r=Bi.set(s[4],s[5],s[6]).length(),o=Bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);const l=1/a,h=1/r,u=1/o;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,s,a,r,o=Xn){const c=this.elements,l=2*a/(e-t),h=2*a/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let p,v;if(o===Xn)p=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Ma)p=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Xn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(r-a),f=(e+t)*l,p=(n+s)*h;let v,d;if(o===Xn)v=(r+a)*u,d=-2*u;else if(o===Ma)v=a*u,d=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=d,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Bi=new L,bn=new ce,bu=new L(0,0,0),Su=new L(1,1,1),ii=new L,Ys=new L,rn=new L,al=new ce,rl=new ui;class fn{constructor(t=0,e=0,n=0,s=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Be(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return al.makeRotationFromQuaternion(t),this.setFromRotationMatrix(al,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rl.setFromEuler(this),this.setFromQuaternion(rl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class Uc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wu=0;const ol=new L,zi=new ui,Bn=new ce,qs=new L,_s=new L,Tu=new L,Eu=new ui,ll=new L(1,0,0),cl=new L(0,1,0),hl=new L(0,0,1),ul={type:"added"},Au={type:"removed"},Hi={type:"childadded",child:null},Ga={type:"childremoved",child:null};class He extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new L,e=new fn,n=new ui,s=new L(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Zt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(ll,t)}rotateY(t){return this.rotateOnAxis(cl,t)}rotateZ(t){return this.rotateOnAxis(hl,t)}translateOnAxis(t,e){return ol.copy(t).applyQuaternion(this.quaternion),this.position.add(ol.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ll,t)}translateY(t){return this.translateOnAxis(cl,t)}translateZ(t){return this.translateOnAxis(hl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qs.copy(t):qs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(_s,qs,this.up):Bn.lookAt(qs,_s,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Bn),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ul),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Au),Ga.child=t,this.dispatchEvent(Ga),Ga.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ul),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,Tu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,Eu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];a(t.shapes,u)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),p=r(t.animations),v=r(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}He.DEFAULT_UP=new L(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new L,zn=new L,Va=new L,Hn=new L,Gi=new L,Vi=new L,fl=new L,Wa=new L,Xa=new L,ja=new L,Ya=new Me,qa=new Me,Ka=new Me;class En{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){Sn.subVectors(s,e),zn.subVectors(n,e),Va.subVectors(t,e);const r=Sn.dot(Sn),o=Sn.dot(zn),c=Sn.dot(Va),l=zn.dot(zn),h=zn.dot(Va),u=r*l-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,p=(l*c-o*h)*f,v=(r*h-o*c)*f;return a.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,a,r,o,c){return this.getBarycoord(t,e,n,s,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Hn.x),c.addScaledVector(r,Hn.y),c.addScaledVector(o,Hn.z),c)}static getInterpolatedAttribute(t,e,n,s,a,r){return Ya.setScalar(0),qa.setScalar(0),Ka.setScalar(0),Ya.fromBufferAttribute(t,e),qa.fromBufferAttribute(t,n),Ka.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ya,a.x),r.addScaledVector(qa,a.y),r.addScaledVector(Ka,a.z),r}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),zn.subVectors(t,e),Sn.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Sn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return En.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return En.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return En.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return En.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return En.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;Gi.subVectors(s,n),Vi.subVectors(a,n),Wa.subVectors(t,n);const c=Gi.dot(Wa),l=Vi.dot(Wa);if(c<=0&&l<=0)return e.copy(n);Xa.subVectors(t,s);const h=Gi.dot(Xa),u=Vi.dot(Xa);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Gi,r);ja.subVectors(t,a);const p=Gi.dot(ja),v=Vi.dot(ja);if(v>=0&&p<=v)return e.copy(a);const d=p*l-c*v;if(d<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(n).addScaledVector(Vi,o);const m=h*v-p*u;if(m<=0&&u-h>=0&&p-v>=0)return fl.subVectors(a,s),o=(u-h)/(u-h+(p-v)),e.copy(s).addScaledVector(fl,o);const g=1/(m+d+f);return r=d*g,o=f*g,e.copy(n).addScaledVector(Gi,r).addScaledVector(Vi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Ks={h:0,s:0,l:0};function $a(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class At{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=yo(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=$a(r,a,t+1/3),this.g=$a(r,a,t),this.b=$a(r,a,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=Nc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return ae.fromWorkingColorSpace(Xe.copy(this),t),Math.round(Be(Xe.r*255,0,255))*65536+Math.round(Be(Xe.g*255,0,255))*256+Math.round(Be(Xe.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Xe.copy(this),e);const n=Xe.r,s=Xe.g,a=Xe.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const u=r-o;switch(l=h<=.5?u/(r+o):u/(2-r-o),r){case n:c=(s-a)/u+(s<a?6:0);break;case s:c=(a-n)/u+2;break;case a:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=$e){ae.fromWorkingColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,s=Xe.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Ks);const n=Cs(si.h,Ks.h,e),s=Cs(si.s,Ks.s,e),a=Cs(si.l,Ks.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new At;At.NAMES=Nc;let Ru=0;class Os extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=ds(),this.name="",this.blending=wi,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xr,this.blendDst=yr,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xr&&(n.blendSrc=this.blendSrc),this.blendDst!==yr&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _e extends Os{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new L,$s=new lt;class sn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qo,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$s.fromBufferAttribute(this,e),$s.applyMatrix3(t),this.setXY(e,$s.x,$s.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$i(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$i(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$i(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),a=qe(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qo&&(t.usage=this.usage),t}}class Fc extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Oc extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Cu=0;const pn=new ce,Ja=new He,Wi=new L,on=new Li,Ms=new Li,Oe=new L;class ze extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dc(t)?Oc:Fc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Zt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Ja.lookAt(t),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new re(n,3))}else{for(let n=0,s=e.count;n<s;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];on.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(on.min,Ms.min),on.expandByPoint(Oe),Oe.addVectors(on.max,Ms.max),on.expandByPoint(Oe)):(on.expandByPoint(Ms.min),on.expandByPoint(Ms.max))}on.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)Oe.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Oe.fromBufferAttribute(o,l),c&&(Wi.fromBufferAttribute(t,l),Oe.add(Wi)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<n.count;T++)o[T]=new L,c[T]=new L;const l=new L,h=new L,u=new L,f=new lt,p=new lt,v=new lt,d=new L,m=new L;function g(T,x,_){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,_),f.fromBufferAttribute(a,T),p.fromBufferAttribute(a,x),v.fromBufferAttribute(a,_),h.sub(l),u.sub(l),p.sub(f),v.sub(f);const R=1/(p.x*v.y-v.x*p.y);isFinite(R)&&(d.copy(h).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(R),o[T].add(d),o[x].add(d),o[_].add(d),c[T].add(m),c[x].add(m),c[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,x=M.length;T<x;++T){const _=M[T],R=_.start,I=_.count;for(let D=R,V=R+I;D<V;D+=3)g(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const b=new L,y=new L,C=new L,A=new L;function S(T){C.fromBufferAttribute(s,T),A.copy(C);const x=o[T];b.copy(x),b.sub(C.multiplyScalar(C.dot(x))).normalize(),y.crossVectors(A,x);const R=y.dot(c[T])<0?-1:1;r.setXYZW(T,b.x,b.y,b.z,R)}for(let T=0,x=M.length;T<x;++T){const _=M[T],R=_.start,I=_.count;for(let D=R,V=R+I;D<V;D+=3)S(t.getX(D+0)),S(t.getX(D+1)),S(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new L,a=new L,r=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,p=t.count;f<p;f+=3){const v=t.getX(f+0),d=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(d,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let p=0,v=0;for(let d=0,m=c.length;d<m;d++){o.isInterleavedBufferAttribute?p=c[d]*o.data.stride+o.offset:p=c[d]*h;for(let g=0;g<h;g++)f[v++]=l[p++]}return new sn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],u=a[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dl=new ce,mi=new Mu,Js=new Fs,pl=new L,Zs=new L,Qs=new L,ta=new L,Za=new L,ea=new L,ml=new L,na=new L;class ft extends He{constructor(t=new ze,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){ea.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],u=a[c];h!==0&&(Za.fromBufferAttribute(u,t),r?ea.addScaledVector(Za,h):ea.addScaledVector(Za.sub(e),h))}e.add(ea)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(a),mi.copy(t.ray).recast(t.near),!(Js.containsPoint(mi.origin)===!1&&(mi.intersectSphere(Js,pl)===null||mi.origin.distanceToSquared(pl)>(t.far-t.near)**2))&&(dl.copy(a).invert(),mi.copy(t.ray).applyMatrix4(dl),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,d=f.length;v<d;v++){const m=f[v],g=r[m.materialIndex],M=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,C=b;y<C;y+=3){const A=o.getX(y),S=o.getX(y+1),T=o.getX(y+2);s=ia(this,g,t,n,l,h,u,A,S,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),d=Math.min(o.count,p.start+p.count);for(let m=v,g=d;m<g;m+=3){const M=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=ia(this,r,t,n,l,h,u,M,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let v=0,d=f.length;v<d;v++){const m=f[v],g=r[m.materialIndex],M=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,C=b;y<C;y+=3){const A=y,S=y+1,T=y+2;s=ia(this,g,t,n,l,h,u,A,S,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),d=Math.min(c.count,p.start+p.count);for(let m=v,g=d;m<g;m+=3){const M=m,b=m+1,y=m+2;s=ia(this,r,t,n,l,h,u,M,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Pu(i,t,e,n,s,a,r,o){let c;if(t.side===nn?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,t.side===hi,o),c===null)return null;na.copy(o),na.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(na);return l<e.near||l>e.far?null:{distance:l,point:na.clone(),object:i}}function ia(i,t,e,n,s,a,r,o,c,l){i.getVertexPosition(o,Zs),i.getVertexPosition(c,Qs),i.getVertexPosition(l,ta);const h=Pu(i,t,e,n,Zs,Qs,ta,ml);if(h){const u=new L;En.getBarycoord(ml,Zs,Qs,ta,u),s&&(h.uv=En.getInterpolatedAttribute(s,o,c,l,u,new lt)),a&&(h.uv1=En.getInterpolatedAttribute(a,o,c,l,u,new lt)),r&&(h.normal=En.getInterpolatedAttribute(r,o,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new L,materialIndex:0};En.getNormal(Zs,Qs,ta,f.normal),h.face=f,h.barycoord=u}return h}class je extends ze{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],u=[];let f=0,p=0;v("z","y","x",-1,-1,n,e,t,r,a,0),v("z","y","x",1,-1,n,e,-t,r,a,1),v("x","z","y",1,1,t,n,e,s,r,2),v("x","z","y",1,-1,t,n,-e,s,r,3),v("x","y","z",1,-1,t,e,n,s,a,4),v("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function v(d,m,g,M,b,y,C,A,S,T,x){const _=y/S,R=C/T,I=y/2,D=C/2,V=A/2,H=S+1,U=T+1;let F=0,k=0;const Q=new L;for(let Z=0;Z<U;Z++){const pt=Z*R-D;for(let Mt=0;Mt<H;Mt++){const ne=Mt*_-I;Q[d]=ne*M,Q[m]=pt*b,Q[g]=V,l.push(Q.x,Q.y,Q.z),Q[d]=0,Q[m]=0,Q[g]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Mt/S),u.push(1-Z/T),F+=1}}for(let Z=0;Z<T;Z++)for(let pt=0;pt<S;pt++){const Mt=f+pt+H*Z,ne=f+pt+H*(Z+1),Y=f+(pt+1)+H*(Z+1),it=f+(pt+1)+H*Z;c.push(Mt,ne,it),c.push(ne,Y,it),k+=6}o.addGroup(p,k,x),p+=k,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function os(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){const t={};for(let e=0;e<i.length;e++){const n=os(i[e]);for(const s in n)t[s]=n[s]}return t}function Lu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const ks={clone:os,merge:Ke};var Du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class De extends Os{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Du,this.fragmentShader=Iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Lu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class zc extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new L,gl=new lt,vl=new lt;class en extends zc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,gl,vl),e.subVectors(vl,gl)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Xi=-90,ji=1;class ku extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new en(Xi,ji,t,e);s.layers=this.layers,this.add(s);const a=new en(Xi,ji,t,e);a.layers=this.layers,this.add(a);const r=new en(Xi,ji,t,e);r.layers=this.layers,this.add(r);const o=new en(Xi,ji,t,e);o.layers=this.layers,this.add(o);const c=new en(Xi,ji,t,e);c.layers=this.layers,this.add(c);const l=new en(Xi,ji,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=d,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Hc extends Ye{constructor(t,e,n,s,a,r,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:is,super(t,e,n,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Uu extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),a=new De({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:jn});a.uniforms.tEquirect.value=e;const r=new ft(s,a),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=Dn),new ku(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}const Qa=new L,Nu=new L,Fu=new Zt;class yi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Qa.subVectors(n,e).cross(Nu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Qa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Fu.getNormalMatrix(t),s=this.coplanarPoint(Qa).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new Fs,sa=new L;class _o{constructor(t=new yi,e=new yi,n=new yi,s=new yi,a=new yi,r=new yi){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){const n=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],v=s[9],d=s[10],m=s[11],g=s[12],M=s[13],b=s[14],y=s[15];if(n[0].setComponents(c-a,f-l,m-p,y-g).normalize(),n[1].setComponents(c+a,f+l,m+p,y+g).normalize(),n[2].setComponents(c+r,f+h,m+v,y+M).normalize(),n[3].setComponents(c-r,f-h,m-v,y-M).normalize(),n[4].setComponents(c-o,f-u,m-d,y-b).normalize(),e===Xn)n[5].setComponents(c+o,f+u,m+d,y+b).normalize();else if(e===Ma)n[5].setComponents(o,u,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gc(){let i=null,t=!1,e=null,n=null;function s(a,r){e(a,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Ou(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<u.length;p++){const v=u[f],d=u[p];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++f,u[f]=d)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){const d=u[p];i.bufferSubData(l,d.start*h.BYTES_PER_ELEMENT,h,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}class Re extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,p=[],v=[],d=[],m=[];for(let g=0;g<h;g++){const M=g*f-r;for(let b=0;b<l;b++){const y=b*u-a;v.push(y,-M,0),d.push(0,0,1),m.push(b/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let M=0;M<o;M++){const b=M+l*g,y=M+l*(g+1),C=M+1+l*(g+1),A=M+1+l*g;p.push(b,y,A),p.push(y,C,A)}this.setIndex(p),this.setAttribute("position",new re(v,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.width,t.height,t.widthSegments,t.heightSegments)}}var Bu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zu=`#ifdef USE_ALPHAHASH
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
#endif`,Hu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xu=`#ifdef USE_AOMAP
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
#endif`,ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yu=`#ifdef USE_BATCHING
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
#endif`,qu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ku=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$u=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ju=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zu=`#ifdef USE_IRIDESCENCE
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
#endif`,Qu=`#ifdef USE_BUMPMAP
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
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cf=`#define PI 3.141592653589793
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
} // validated`,hf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uf=`vec3 transformedNormal = objectNormal;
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
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Af=`#ifdef USE_GRADIENTMAP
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
}`,Rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lf=`uniform bool receiveShadow;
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
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,If=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ff=`PhysicalMaterial material;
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
#endif`,Of=`struct PhysicalMaterial {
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
}`,Bf=`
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
#endif`,zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kf=`#if defined( USE_POINTS_UV )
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
#endif`,$f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,td=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ed=`#ifdef USE_MORPHTARGETS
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
#endif`,nd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,id=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,od=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ld=`#ifdef USE_NORMALMAP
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
#endif`,cd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ud=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,md=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_d=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Md=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wd=`float getShadowMask() {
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
}`,Td=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ed=`#ifdef USE_SKINNING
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
#endif`,Ad=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rd=`#ifdef USE_SKINNING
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
#endif`,Cd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ld=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Id=`#ifdef USE_TRANSMISSION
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
#endif`,kd=`#ifdef USE_TRANSMISSION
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
#endif`,Ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Od=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zd=`uniform sampler2D t2D;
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
}`,Hd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xd=`#include <common>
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
}`,jd=`#if DEPTH_PACKING == 3200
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
}`,Yd=`#define DISTANCE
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
}`,qd=`#define DISTANCE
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
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$d=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jd=`uniform float scale;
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
}`,Zd=`uniform vec3 diffuse;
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
}`,Qd=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define MATCAP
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
}`,s0=`#define MATCAP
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
}`,a0=`#define NORMAL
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
}`,r0=`#define NORMAL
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
}`,o0=`#define PHONG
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
}`,l0=`#define PHONG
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
}`,c0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,u0=`#define TOON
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
}`,f0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,v0=`uniform float rotation;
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
}`,x0=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Bu,alphahash_pars_fragment:zu,alphamap_fragment:Hu,alphamap_pars_fragment:Gu,alphatest_fragment:Vu,alphatest_pars_fragment:Wu,aomap_fragment:Xu,aomap_pars_fragment:ju,batching_pars_vertex:Yu,batching_vertex:qu,begin_vertex:Ku,beginnormal_vertex:$u,bsdfs:Ju,iridescence_fragment:Zu,bumpmap_pars_fragment:Qu,clipping_planes_fragment:tf,clipping_planes_pars_fragment:ef,clipping_planes_pars_vertex:nf,clipping_planes_vertex:sf,color_fragment:af,color_pars_fragment:rf,color_pars_vertex:of,color_vertex:lf,common:cf,cube_uv_reflection_fragment:hf,defaultnormal_vertex:uf,displacementmap_pars_vertex:ff,displacementmap_vertex:df,emissivemap_fragment:pf,emissivemap_pars_fragment:mf,colorspace_fragment:gf,colorspace_pars_fragment:vf,envmap_fragment:xf,envmap_common_pars_fragment:yf,envmap_pars_fragment:_f,envmap_pars_vertex:Mf,envmap_physical_pars_fragment:Df,envmap_vertex:bf,fog_vertex:Sf,fog_pars_vertex:wf,fog_fragment:Tf,fog_pars_fragment:Ef,gradientmap_pars_fragment:Af,lightmap_pars_fragment:Rf,lights_lambert_fragment:Cf,lights_lambert_pars_fragment:Pf,lights_pars_begin:Lf,lights_toon_fragment:If,lights_toon_pars_fragment:kf,lights_phong_fragment:Uf,lights_phong_pars_fragment:Nf,lights_physical_fragment:Ff,lights_physical_pars_fragment:Of,lights_fragment_begin:Bf,lights_fragment_maps:zf,lights_fragment_end:Hf,logdepthbuf_fragment:Gf,logdepthbuf_pars_fragment:Vf,logdepthbuf_pars_vertex:Wf,logdepthbuf_vertex:Xf,map_fragment:jf,map_pars_fragment:Yf,map_particle_fragment:qf,map_particle_pars_fragment:Kf,metalnessmap_fragment:$f,metalnessmap_pars_fragment:Jf,morphinstance_vertex:Zf,morphcolor_vertex:Qf,morphnormal_vertex:td,morphtarget_pars_vertex:ed,morphtarget_vertex:nd,normal_fragment_begin:id,normal_fragment_maps:sd,normal_pars_fragment:ad,normal_pars_vertex:rd,normal_vertex:od,normalmap_pars_fragment:ld,clearcoat_normal_fragment_begin:cd,clearcoat_normal_fragment_maps:hd,clearcoat_pars_fragment:ud,iridescence_pars_fragment:fd,opaque_fragment:dd,packing:pd,premultiplied_alpha_fragment:md,project_vertex:gd,dithering_fragment:vd,dithering_pars_fragment:xd,roughnessmap_fragment:yd,roughnessmap_pars_fragment:_d,shadowmap_pars_fragment:Md,shadowmap_pars_vertex:bd,shadowmap_vertex:Sd,shadowmask_pars_fragment:wd,skinbase_vertex:Td,skinning_pars_vertex:Ed,skinning_vertex:Ad,skinnormal_vertex:Rd,specularmap_fragment:Cd,specularmap_pars_fragment:Pd,tonemapping_fragment:Ld,tonemapping_pars_fragment:Dd,transmission_fragment:Id,transmission_pars_fragment:kd,uv_pars_fragment:Ud,uv_pars_vertex:Nd,uv_vertex:Fd,worldpos_vertex:Od,background_vert:Bd,background_frag:zd,backgroundCube_vert:Hd,backgroundCube_frag:Gd,cube_vert:Vd,cube_frag:Wd,depth_vert:Xd,depth_frag:jd,distanceRGBA_vert:Yd,distanceRGBA_frag:qd,equirect_vert:Kd,equirect_frag:$d,linedashed_vert:Jd,linedashed_frag:Zd,meshbasic_vert:Qd,meshbasic_frag:t0,meshlambert_vert:e0,meshlambert_frag:n0,meshmatcap_vert:i0,meshmatcap_frag:s0,meshnormal_vert:a0,meshnormal_frag:r0,meshphong_vert:o0,meshphong_frag:l0,meshphysical_vert:c0,meshphysical_frag:h0,meshtoon_vert:u0,meshtoon_frag:f0,points_vert:d0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:v0,sprite_frag:x0},ht={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Pn={basic:{uniforms:Ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new At(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ke([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ke([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new At(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ke([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ke([ht.points,ht.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ke([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ke([ht.common,ht.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ke([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ke([ht.sprite,ht.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Ke([ht.common,ht.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Ke([ht.lights,ht.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Pn.physical={uniforms:Ke([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const aa={r:0,b:0,g:0},vi=new fn,y0=new ce;function _0(i,t,e,n,s,a,r){const o=new At(0);let c=a===!0?0:1,l,h,u=null,f=0,p=null;function v(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function d(M){let b=!1;const y=v(M);y===null?g(o,c):y&&y.isColor&&(g(y,1),b=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,b){const y=v(b);y&&(y.isCubeTexture||y.mapping===Aa)?(h===void 0&&(h=new ft(new je(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:os(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vi.copy(b.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(y0.makeRotationFromEuler(vi)),h.material.toneMapped=ae.getTransfer(y.colorSpace)!==xe,(u!==y||f!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ft(new Re(2,2),new De({name:"BackgroundMaterial",uniforms:os(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ae.getTransfer(y.colorSpace)!==xe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,b){M.getRGB(aa,Bc(i)),n.buffers.color.setClear(aa.r,aa.g,aa.b,b,r)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),c=b,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,g(o,c)},render:d,addToRenderList:m}}function M0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let a=s,r=!1;function o(_,R,I,D,V){let H=!1;const U=u(D,I,R);a!==U&&(a=U,l(a.object)),H=p(_,D,I,V),H&&v(_,D,I,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,y(_,R,I,D),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,R,I){const D=I.wireframe===!0;let V=n[_.id];V===void 0&&(V={},n[_.id]=V);let H=V[R.id];H===void 0&&(H={},V[R.id]=H);let U=H[D];return U===void 0&&(U=f(c()),H[D]=U),U}function f(_){const R=[],I=[],D=[];for(let V=0;V<e;V++)R[V]=0,I[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:D,object:_,attributes:{},index:null}}function p(_,R,I,D){const V=a.attributes,H=R.attributes;let U=0;const F=I.getAttributes();for(const k in F)if(F[k].location>=0){const Z=V[k];let pt=H[k];if(pt===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(pt=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(pt=_.instanceColor)),Z===void 0||Z.attribute!==pt||pt&&Z.data!==pt.data)return!0;U++}return a.attributesNum!==U||a.index!==D}function v(_,R,I,D){const V={},H=R.attributes;let U=0;const F=I.getAttributes();for(const k in F)if(F[k].location>=0){let Z=H[k];Z===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor));const pt={};pt.attribute=Z,Z&&Z.data&&(pt.data=Z.data),V[k]=pt,U++}a.attributes=V,a.attributesNum=U,a.index=D}function d(){const _=a.newAttributes;for(let R=0,I=_.length;R<I;R++)_[R]=0}function m(_){g(_,0)}function g(_,R){const I=a.newAttributes,D=a.enabledAttributes,V=a.attributeDivisors;I[_]=1,D[_]===0&&(i.enableVertexAttribArray(_),D[_]=1),V[_]!==R&&(i.vertexAttribDivisor(_,R),V[_]=R)}function M(){const _=a.newAttributes,R=a.enabledAttributes;for(let I=0,D=R.length;I<D;I++)R[I]!==_[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function b(_,R,I,D,V,H,U){U===!0?i.vertexAttribIPointer(_,R,I,V,H):i.vertexAttribPointer(_,R,I,D,V,H)}function y(_,R,I,D){d();const V=D.attributes,H=I.getAttributes(),U=R.defaultAttributeValues;for(const F in H){const k=H[F];if(k.location>=0){let Q=V[F];if(Q===void 0&&(F==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),F==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Q!==void 0){const Z=Q.normalized,pt=Q.itemSize,Mt=t.get(Q);if(Mt===void 0)continue;const ne=Mt.buffer,Y=Mt.type,it=Mt.bytesPerElement,Tt=Y===i.INT||Y===i.UNSIGNED_INT||Q.gpuType===uo;if(Q.isInterleavedBufferAttribute){const ct=Q.data,Ft=ct.stride,Ht=Q.offset;if(ct.isInstancedInterleavedBuffer){for(let Yt=0;Yt<k.locationSize;Yt++)g(k.location+Yt,ct.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Yt=0;Yt<k.locationSize;Yt++)m(k.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Yt=0;Yt<k.locationSize;Yt++)b(k.location+Yt,pt/k.locationSize,Y,Z,Ft*it,(Ht+pt/k.locationSize*Yt)*it,Tt)}else{if(Q.isInstancedBufferAttribute){for(let ct=0;ct<k.locationSize;ct++)g(k.location+ct,Q.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ct=0;ct<k.locationSize;ct++)m(k.location+ct);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let ct=0;ct<k.locationSize;ct++)b(k.location+ct,pt/k.locationSize,Y,Z,pt*it,pt/k.locationSize*ct*it,Tt)}}else if(U!==void 0){const Z=U[F];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(k.location,Z);break;case 3:i.vertexAttrib3fv(k.location,Z);break;case 4:i.vertexAttrib4fv(k.location,Z);break;default:i.vertexAttrib1fv(k.location,Z)}}}}M()}function C(){T();for(const _ in n){const R=n[_];for(const I in R){const D=R[I];for(const V in D)h(D[V].object),delete D[V];delete R[I]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;const R=n[_.id];for(const I in R){const D=R[I];for(const V in D)h(D[V].object),delete D[V];delete R[I]}delete n[_.id]}function S(_){for(const R in n){const I=n[R];if(I[_.id]===void 0)continue;const D=I[_.id];for(const V in D)h(D[V].object),delete D[V];delete I[_.id]}}function T(){x(),r=!0,a!==s&&(a=s,l(a.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:x,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:S,initAttributes:d,enableAttribute:m,disableUnusedAttributes:M}}function b0(i,t,e){let n;function s(l){n=l}function a(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v];e.update(p,n,1)}function c(l,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<l.length;v++)r(l[v],h[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let v=0;for(let d=0;d<u;d++)v+=h[d]*f[d];e.update(v,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function S0(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(S){return!(S!==An&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const T=S===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==$n&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==In&&!T)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:d,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:C,maxSamples:A}}function w0(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new yi,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const v=u.clippingPlanes,d=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||v===null||v.length===0||a&&!m)a?h(null):l();else{const M=a?0:n,b=M*4;let y=g.clippingState||null;c.value=y,y=h(v,f,b,p);for(let C=0;C!==b;++C)y[C]=e[C];g.clippingState=y,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,v){const d=u!==null?u.length:0;let m=null;if(d!==0){if(m=c.value,v!==!0||m===null){const g=p+d*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=p;b!==d;++b,y+=4)r.copy(u[b]).applyMatrix4(M,o),r.normal.toArray(m,y),m[y+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=d,t.numIntersection=0,m}}function T0(i){let t=new WeakMap;function e(r,o){return o===Ar?r.mapping=is:o===Rr&&(r.mapping=ss),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Ar||o===Rr)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Uu(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class Mo extends zc{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Zi=4,xl=[.125,.215,.35,.446,.526,.582],bi=20,tr=new Mo,yl=new At;let er=null,nr=0,ir=0,sr=!1;const _i=(1+Math.sqrt(5))/2,Yi=1/_i,_l=[new L(-_i,Yi,0),new L(_i,Yi,0),new L(-Yi,0,_i),new L(Yi,0,_i),new L(0,_i,-Yi),new L(0,_i,Yi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Ml{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){er=this._renderer.getRenderTarget(),nr=this._renderer.getActiveCubeFace(),ir=this._renderer.getActiveMipmapLevel(),sr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(er,nr,ir),this._renderer.xr.enabled=sr,t.scissorTest=!1,ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===is||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),er=this._renderer.getRenderTarget(),nr=this._renderer.getActiveCubeFace(),ir=this._renderer.getActiveMipmapLevel(),sr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Yn,format:An,colorSpace:us,depthBuffer:!1},s=bl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bl(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E0(a)),this._blurMaterial=A0(a,t,e)}return s}_compileMaterial(t){const e=new ft(this._lodPlanes[0],t);this._renderer.compile(e,tr)}_sceneToCubeUV(t,e,n,s){const o=new en(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(yl),h.toneMapping=li,h.autoClear=!1;const p=new _e({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),v=new ft(new je,p);let d=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,d=!0):(p.color.copy(yl),d=!0);for(let g=0;g<6;g++){const M=g%3;M===0?(o.up.set(0,c[g],0),o.lookAt(l[g],0,0)):M===1?(o.up.set(0,0,c[g]),o.lookAt(0,l[g],0)):(o.up.set(0,c[g],0),o.lookAt(0,0,l[g]));const b=this._cubeSize;ra(s,M*b,g>2?b:0,b,b),h.setRenderTarget(s),d&&h.render(v,o),h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===is||t.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sl());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new ft(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const c=this._cubeSize;ra(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,tr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=_l[(s-a-1)%_l.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",a),this._halfBlur(r,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ft(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,v=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*bi-1),d=a/v,m=isFinite(a)?1+Math.floor(h*d):bi;m>bi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const g=[];let M=0;for(let S=0;S<bi;++S){const T=S/d,x=Math.exp(-T*T/2);g.push(x),S===0?M+=x:S<m&&(M+=2*x)}for(let S=0;S<g.length;S++)g[S]=g[S]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=v,f.mipInt.value=b-n;const y=this._sizeLods[s],C=3*y*(s>b-Zi?s-b+Zi:0),A=4*(this._cubeSize-y);ra(e,C,A,3*y,2*y),c.setRenderTarget(e),c.render(u,tr)}}function E0(i){const t=[],e=[],n=[];let s=i;const a=i-Zi+1+xl.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let c=1/o;r>i-Zi?c=xl[r-i+Zi-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,v=6,d=3,m=2,g=1,M=new Float32Array(d*v*p),b=new Float32Array(m*v*p),y=new Float32Array(g*v*p);for(let A=0;A<p;A++){const S=A%3*2/3-1,T=A>2?0:-1,x=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];M.set(x,d*v*A),b.set(f,m*v*A);const _=[A,A,A,A,A,A];y.set(_,g*v*A)}const C=new ze;C.setAttribute("position",new sn(M,d)),C.setAttribute("uv",new sn(b,m)),C.setAttribute("faceIndex",new sn(y,g)),t.push(C),s>Zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bl(i,t,e){const n=new Rn(i,t,e);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ra(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function A0(i,t,e){const n=new Float32Array(bi),s=new L(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bo(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Sl(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bo(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function wl(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function bo(){return`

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
	`}function R0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Ar||c===Rr,h=c===is||c===ss;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Ml(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Ml(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function C0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ts("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function P0(i,t,e,n){const s={},a=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const v in f.attributes)t.remove(f.attributes[v]);for(const v in f.morphAttributes){const d=f.morphAttributes[v];for(let m=0,g=d.length;m<g;m++)t.remove(d[m])}f.removeEventListener("dispose",r),delete s[f.id];const p=a.get(f);p&&(t.remove(p),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const v in f)t.update(f[v],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const v in p){const d=p[v];for(let m=0,g=d.length;m<g;m++)t.update(d[m],i.ARRAY_BUFFER)}}function l(u){const f=[],p=u.index,v=u.attributes.position;let d=0;if(p!==null){const M=p.array;d=p.version;for(let b=0,y=M.length;b<y;b+=3){const C=M[b+0],A=M[b+1],S=M[b+2];f.push(C,A,A,S,S,C)}}else if(v!==void 0){const M=v.array;d=v.version;for(let b=0,y=M.length/3-1;b<y;b+=3){const C=b+0,A=b+1,S=b+2;f.push(C,A,A,S,S,C)}}else return;const m=new(Dc(f)?Oc:Fc)(f,1);m.version=d;const g=a.get(u);g&&t.remove(g),a.set(u,m)}function h(u){const f=a.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function L0(i,t,e){let n;function s(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function c(f,p){i.drawElements(n,p,a,f*r),e.update(p,n,1)}function l(f,p,v){v!==0&&(i.drawElementsInstanced(n,p,a,f*r,v),e.update(p,n,v))}function h(f,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,f,0,v);let m=0;for(let g=0;g<v;g++)m+=p[g];e.update(m,n,1)}function u(f,p,v,d){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)l(f[g]/r,p[g],d[g]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,a,f,0,d,0,v);let g=0;for(let M=0;M<v;M++)g+=p[M]*d[M];e.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function D0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function I0(i,t,e){const n=new WeakMap,s=new Me;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let _=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var p=_;f!==void 0&&f.texture.dispose();const v=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let y=0;v===!0&&(y=1),d===!0&&(y=2),m===!0&&(y=3);let C=o.attributes.position.count*y,A=1;C>t.maxTextureSize&&(A=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const S=new Float32Array(C*A*4*u),T=new kc(S,C,A,u);T.type=In,T.needsUpdate=!0;const x=y*4;for(let R=0;R<u;R++){const I=g[R],D=M[R],V=b[R],H=C*A*4*R;for(let U=0;U<I.count;U++){const F=U*x;v===!0&&(s.fromBufferAttribute(I,U),S[H+F+0]=s.x,S[H+F+1]=s.y,S[H+F+2]=s.z,S[H+F+3]=0),d===!0&&(s.fromBufferAttribute(D,U),S[H+F+4]=s.x,S[H+F+5]=s.y,S[H+F+6]=s.z,S[H+F+7]=0),m===!0&&(s.fromBufferAttribute(V,U),S[H+F+8]=s.x,S[H+F+9]=s.y,S[H+F+10]=s.z,S[H+F+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new lt(C,A)},n.set(o,f),o.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let v=0;for(let m=0;m<l.length;m++)v+=l[m];const d=o.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:a}}function k0(i,t,e,n){let s=new WeakMap;function a(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function r(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:r}}class Vc extends Ye{constructor(t,e,n,s,a,r,o,c,l,h=Qi){if(h!==Qi&&h!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Qi&&(n=Ai),n===void 0&&h===rs&&(n=as),super(null,s,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:un,this.minFilter=c!==void 0?c:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Wc=new Ye,Tl=new Vc(1,1),Xc=new kc,jc=new yu,Yc=new Hc,El=[],Al=[],Rl=new Float32Array(16),Cl=new Float32Array(9),Pl=new Float32Array(4);function ps(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=El[s];if(a===void 0&&(a=new Float32Array(s),El[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ca(i,t){let e=Al[t];e===void 0&&(e=new Int32Array(t),Al[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function U0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function N0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function F0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function O0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function B0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Pl.set(n),i.uniformMatrix2fv(this.addr,!1,Pl),Fe(e,n)}}function z0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Cl.set(n),i.uniformMatrix3fv(this.addr,!1,Cl),Fe(e,n)}}function H0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Rl.set(n),i.uniformMatrix4fv(this.addr,!1,Rl),Fe(e,n)}}function G0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function V0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function W0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function X0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function j0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function K0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function $0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Tl.compareFunction=Lc,a=Tl):a=Wc,e.setTexture2D(t||a,s)}function J0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jc,s)}function Z0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Yc,s)}function Q0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xc,s)}function tp(i){switch(i){case 5126:return U0;case 35664:return N0;case 35665:return F0;case 35666:return O0;case 35674:return B0;case 35675:return z0;case 35676:return H0;case 5124:case 35670:return G0;case 35667:case 35671:return V0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return j0;case 36294:return Y0;case 36295:return q0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return Q0}}function ep(i,t){i.uniform1fv(this.addr,t)}function np(i,t){const e=ps(t,this.size,2);i.uniform2fv(this.addr,e)}function ip(i,t){const e=ps(t,this.size,3);i.uniform3fv(this.addr,e)}function sp(i,t){const e=ps(t,this.size,4);i.uniform4fv(this.addr,e)}function ap(i,t){const e=ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rp(i,t){const e=ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function op(i,t){const e=ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lp(i,t){i.uniform1iv(this.addr,t)}function cp(i,t){i.uniform2iv(this.addr,t)}function hp(i,t){i.uniform3iv(this.addr,t)}function up(i,t){i.uniform4iv(this.addr,t)}function fp(i,t){i.uniform1uiv(this.addr,t)}function dp(i,t){i.uniform2uiv(this.addr,t)}function pp(i,t){i.uniform3uiv(this.addr,t)}function mp(i,t){i.uniform4uiv(this.addr,t)}function gp(i,t,e){const n=this.cache,s=t.length,a=Ca(e,s);Ne(n,a)||(i.uniform1iv(this.addr,a),Fe(n,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Wc,a[r])}function vp(i,t,e){const n=this.cache,s=t.length,a=Ca(e,s);Ne(n,a)||(i.uniform1iv(this.addr,a),Fe(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||jc,a[r])}function xp(i,t,e){const n=this.cache,s=t.length,a=Ca(e,s);Ne(n,a)||(i.uniform1iv(this.addr,a),Fe(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Yc,a[r])}function yp(i,t,e){const n=this.cache,s=t.length,a=Ca(e,s);Ne(n,a)||(i.uniform1iv(this.addr,a),Fe(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Xc,a[r])}function _p(i){switch(i){case 5126:return ep;case 35664:return np;case 35665:return ip;case 35666:return sp;case 35674:return ap;case 35675:return rp;case 35676:return op;case 5124:case 35670:return lp;case 35667:case 35671:return cp;case 35668:case 35672:return hp;case 35669:case 35673:return up;case 5125:return fp;case 36294:return dp;case 36295:return pp;case 36296:return mp;case 35678:case 36198:case 36298:case 36306:case 35682:return gp;case 35679:case 36299:case 36307:return vp;case 35680:case 36300:case 36308:case 36293:return xp;case 36289:case 36303:case 36311:case 36292:return yp}}class Mp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tp(e.type)}}class bp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_p(e.type)}}class Sp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const ar=/(\w+)(\])?(\[|\.)?/g;function Ll(i,t){i.seq.push(t),i.map[t.id]=t}function wp(i,t,e){const n=i.name,s=n.length;for(ar.lastIndex=0;;){const a=ar.exec(n),r=ar.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){Ll(e,l===void 0?new Mp(o,i,t):new bp(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Sp(o),Ll(e,u)),e=u}}}class ya{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);wp(a,r,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Dl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Tp=37297;let Ep=0;function Ap(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Il=new Zt;function Rp(i){ae._getMatrix(Il,ae.workingColorSpace,i);const t=`mat3( ${Il.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Ra:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Ap(i.getShaderSource(t),r)}else return s}function Cp(i,t){const e=Rp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Pp(i,t){let e;switch(t){case mc:e="Linear";break;case gc:e="Reinhard";break;case vc:e="Cineon";break;case ho:e="ACESFilmic";break;case xc:e="AgX";break;case yc:e="Neutral";break;case Fh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const oa=new L;function Lp(){ae.getLuminanceCoefficients(oa);const i=oa.x.toFixed(4),t=oa.y.toFixed(4),e=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function Ip(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Es(i){return i!==""}function Ul(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Up=/^[ \t]*#include +<([\w\d./]+)>/gm;function no(i){return i.replace(Up,Fp)}const Np=new Map;function Fp(i,t){let e=te[t];if(e===void 0){const n=Np.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return no(e)}const Op=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fl(i){return i.replace(Op,Bp)}function Bp(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Ol(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function zp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===co?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function Hp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case is:case ss:t="ENVMAP_TYPE_CUBE";break;case Aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ss:t="ENVMAP_MODE_REFRACTION";break}return t}function Vp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pc:t="ENVMAP_BLENDING_MULTIPLY";break;case Uh:t="ENVMAP_BLENDING_MIX";break;case Nh:t="ENVMAP_BLENDING_ADD";break}return t}function Wp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Xp(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=zp(e),l=Hp(e),h=Gp(e),u=Vp(e),f=Wp(e),p=Dp(e),v=Ip(a),d=s.createProgram();let m,g,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Es).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Es).join(`
`),g.length>0&&(g+=`
`)):(m=[Ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),g=[Ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?te.tonemapping_pars_fragment:"",e.toneMapping!==li?Pp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Cp("linearToOutputTexel",e.outputColorSpace),Lp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),r=no(r),r=Ul(r,e),r=Nl(r,e),o=no(o),o=Ul(o,e),o=Nl(o,e),r=Fl(r),o=Fl(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const b=M+m+r,y=M+g+o,C=Dl(s,s.VERTEX_SHADER,b),A=Dl(s,s.FRAGMENT_SHADER,y);s.attachShader(d,C),s.attachShader(d,A),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function S(R){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(d).trim(),D=s.getShaderInfoLog(C).trim(),V=s.getShaderInfoLog(A).trim();let H=!0,U=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,C,A);else{const F=kl(s,C,"vertex"),k=kl(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+F+`
`+k)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||V==="")&&(U=!1);U&&(R.diagnostics={runnable:H,programLog:I,vertexShader:{log:D,prefix:m},fragmentShader:{log:V,prefix:g}})}s.deleteShader(C),s.deleteShader(A),T=new ya(s,d),x=kp(s,d)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(d,Tp)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ep++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=C,this.fragmentShader=A,this}let jp=0;class Yp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new qp(t),e.set(t,n)),n}}class qp{constructor(t){this.id=jp++,this.code=t,this.usedTimes=0}}function Kp(i,t,e,n,s,a,r){const o=new Uc,c=new Yp,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,_,R,I,D){const V=I.fog,H=D.geometry,U=x.isMeshStandardMaterial?I.environment:null,F=(x.isMeshStandardMaterial?e:t).get(x.envMap||U),k=F&&F.mapping===Aa?F.image.height:null,Q=v[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const Z=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pt=Z!==void 0?Z.length:0;let Mt=0;H.morphAttributes.position!==void 0&&(Mt=1),H.morphAttributes.normal!==void 0&&(Mt=2),H.morphAttributes.color!==void 0&&(Mt=3);let ne,Y,it,Tt;if(Q){const ve=Pn[Q];ne=ve.vertexShader,Y=ve.fragmentShader}else ne=x.vertexShader,Y=x.fragmentShader,c.update(x),it=c.getVertexShaderID(x),Tt=c.getFragmentShaderID(x);const ct=i.getRenderTarget(),Ft=i.state.buffers.depth.getReversed(),Ht=D.isInstancedMesh===!0,Yt=D.isBatchedMesh===!0,he=!!x.map,Xt=!!x.matcap,Ae=!!F,O=!!x.aoMap,Ge=!!x.lightMap,ie=!!x.bumpMap,Kt=!!x.normalMap,Dt=!!x.displacementMap,ue=!!x.emissiveMap,Bt=!!x.metalnessMap,P=!!x.roughnessMap,w=x.anisotropy>0,G=x.clearcoat>0,tt=x.dispersion>0,nt=x.iridescence>0,$=x.sheen>0,It=x.transmission>0,dt=w&&!!x.anisotropyMap,bt=G&&!!x.clearcoatMap,oe=G&&!!x.clearcoatNormalMap,st=G&&!!x.clearcoatRoughnessMap,St=nt&&!!x.iridescenceMap,Gt=nt&&!!x.iridescenceThicknessMap,Wt=$&&!!x.sheenColorMap,wt=$&&!!x.sheenRoughnessMap,se=!!x.specularMap,Qt=!!x.specularColorMap,Se=!!x.specularIntensityMap,N=It&&!!x.transmissionMap,ut=It&&!!x.thicknessMap,q=!!x.gradientMap,et=!!x.alphaMap,xt=x.alphaTest>0,mt=!!x.alphaHash,$t=!!x.extensions;let Ce=li;x.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ce=i.toneMapping);const Ve={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:ne,fragmentShader:Y,defines:x.defines,customVertexShaderID:it,customFragmentShaderID:Tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:Yt,batchingColor:Yt&&D._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&D.instanceColor!==null,instancingMorph:Ht&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:us,alphaToCoverage:!!x.alphaToCoverage,map:he,matcap:Xt,envMap:Ae,envMapMode:Ae&&F.mapping,envMapCubeUVHeight:k,aoMap:O,lightMap:Ge,bumpMap:ie,normalMap:Kt,displacementMap:f&&Dt,emissiveMap:ue,normalMapObjectSpace:Kt&&x.normalMapType===Hh,normalMapTangentSpace:Kt&&x.normalMapType===Pc,metalnessMap:Bt,roughnessMap:P,anisotropy:w,anisotropyMap:dt,clearcoat:G,clearcoatMap:bt,clearcoatNormalMap:oe,clearcoatRoughnessMap:st,dispersion:tt,iridescence:nt,iridescenceMap:St,iridescenceThicknessMap:Gt,sheen:$,sheenColorMap:Wt,sheenRoughnessMap:wt,specularMap:se,specularColorMap:Qt,specularIntensityMap:Se,transmission:It,transmissionMap:N,thicknessMap:ut,gradientMap:q,opaque:x.transparent===!1&&x.blending===wi&&x.alphaToCoverage===!1,alphaMap:et,alphaTest:xt,alphaHash:mt,combine:x.combine,mapUv:he&&d(x.map.channel),aoMapUv:O&&d(x.aoMap.channel),lightMapUv:Ge&&d(x.lightMap.channel),bumpMapUv:ie&&d(x.bumpMap.channel),normalMapUv:Kt&&d(x.normalMap.channel),displacementMapUv:Dt&&d(x.displacementMap.channel),emissiveMapUv:ue&&d(x.emissiveMap.channel),metalnessMapUv:Bt&&d(x.metalnessMap.channel),roughnessMapUv:P&&d(x.roughnessMap.channel),anisotropyMapUv:dt&&d(x.anisotropyMap.channel),clearcoatMapUv:bt&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:oe&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&d(x.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:wt&&d(x.sheenRoughnessMap.channel),specularMapUv:se&&d(x.specularMap.channel),specularColorMapUv:Qt&&d(x.specularColorMap.channel),specularIntensityMapUv:Se&&d(x.specularIntensityMap.channel),transmissionMapUv:N&&d(x.transmissionMap.channel),thicknessMapUv:ut&&d(x.thicknessMap.channel),alphaMapUv:et&&d(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Kt||w),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(he||et),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ft,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Mt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:he&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===xe,decodeVideoTextureEmissive:ue&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===xe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Je,flipSided:x.side===nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||Yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function g(x){const _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)_.push(R),_.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(M(_,x),b(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function M(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function b(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)}function y(x){const _=v[x.type];let R;if(_){const I=Pn[_];R=ks.clone(I.uniforms)}else R=x.uniforms;return R}function C(x,_){let R;for(let I=0,D=h.length;I<D;I++){const V=h[I];if(V.cacheKey===_){R=V,++R.usedTimes;break}}return R===void 0&&(R=new Xp(i,_,x,a),h.push(R)),R}function A(x){if(--x.usedTimes===0){const _=h.indexOf(x);h[_]=h[h.length-1],h.pop(),x.destroy()}}function S(x){c.remove(x)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:C,releaseProgram:A,releaseShaderCache:S,programs:h,dispose:T}}function $p(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Jp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zl(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(u,f,p,v,d,m){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:p,groupOrder:v,renderOrder:u.renderOrder,z:d,group:m},i[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=p,g.groupOrder=v,g.renderOrder=u.renderOrder,g.z=d,g.group=m),t++,g}function o(u,f,p,v,d,m){const g=r(u,f,p,v,d,m);p.transmission>0?n.push(g):p.transparent===!0?s.push(g):e.push(g)}function c(u,f,p,v,d,m){const g=r(u,f,p,v,d,m);p.transmission>0?n.unshift(g):p.transparent===!0?s.unshift(g):e.unshift(g)}function l(u,f){e.length>1&&e.sort(u||Jp),n.length>1&&n.sort(f||Bl),s.length>1&&s.sort(f||Bl)}function h(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:o,unshift:c,finish:h,sort:l}}function Zp(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new zl,i.set(n,[r])):s>=a.length?(r=new zl,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new At};break;case"SpotLight":e={position:new L,direction:new L,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function tm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let em=0;function nm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function im(i){const t=new Qp,e=tm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,a=new ce,r=new ce;function o(l){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let p=0,v=0,d=0,m=0,g=0,M=0,b=0,y=0,C=0,A=0,S=0;l.sort(nm);for(let x=0,_=l.length;x<_;x++){const R=l[x],I=R.color,D=R.intensity,V=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=I.r*D,u+=I.g*D,f+=I.b*D;else if(R.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(R.sh.coefficients[U],D);S++}else if(R.isDirectionalLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const F=R.shadow,k=e.get(R);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=R.shadow.matrix,M++}n.directional[p]=U,p++}else if(R.isSpotLight){const U=t.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(I).multiplyScalar(D),U.distance=V,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,n.spot[d]=U;const F=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,F.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[d]=F.matrix,R.castShadow){const k=e.get(R);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,n.spotShadow[d]=k,n.spotShadowMap[d]=H,y++}d++}else if(R.isRectAreaLight){const U=t.get(R);U.color.copy(I).multiplyScalar(D),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=U,m++}else if(R.isPointLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){const F=R.shadow,k=e.get(R);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,k.shadowCameraNear=F.camera.near,k.shadowCameraFar=F.camera.far,n.pointShadow[v]=k,n.pointShadowMap[v]=H,n.pointShadowMatrix[v]=R.shadow.matrix,b++}n.point[v]=U,v++}else if(R.isHemisphereLight){const U=t.get(R);U.skyColor.copy(R.color).multiplyScalar(D),U.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[g]=U,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const T=n.hash;(T.directionalLength!==p||T.pointLength!==v||T.spotLength!==d||T.rectAreaLength!==m||T.hemiLength!==g||T.numDirectionalShadows!==M||T.numPointShadows!==b||T.numSpotShadows!==y||T.numSpotMaps!==C||T.numLightProbes!==S)&&(n.directional.length=p,n.spot.length=d,n.rectArea.length=m,n.point.length=v,n.hemi.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=S,T.directionalLength=p,T.pointLength=v,T.spotLength=d,T.rectAreaLength=m,T.hemiLength=g,T.numDirectionalShadows=M,T.numPointShadows=b,T.numSpotShadows=y,T.numSpotMaps=C,T.numLightProbes=S,n.version=em++)}function c(l,h){let u=0,f=0,p=0,v=0,d=0;const m=h.matrixWorldInverse;for(let g=0,M=l.length;g<M;g++){const b=l[g];if(b.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(b.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const y=n.rectArea[v];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),r.identity(),a.copy(b.matrixWorld),a.premultiply(m),r.extractRotation(a),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),v++}else if(b.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const y=n.hemi[d];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),d++}}}return{setup:o,setupView:c,state:n}}function Hl(i){const t=new im(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function sm(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Hl(i),t.set(s,[o])):a>=r.length?(o=new Hl(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class am extends Os{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rm extends Os{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const om=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lm=`uniform sampler2D shadow_pass;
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
}`;function cm(i,t,e){let n=new _o;const s=new lt,a=new lt,r=new Me,o=new am({depthPacking:zh}),c=new rm,l={},h=e.maxTextureSize,u={[hi]:nn,[nn]:hi,[Je]:Je},f=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:om,fragmentShader:lm}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const v=new ze;v.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const d=new ft(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=co;let g=this.type;this.render=function(A,S,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const x=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(jn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=g!==Gn&&this.type===Gn,V=g===Gn&&this.type!==Gn;for(let H=0,U=A.length;H<U;H++){const F=A[H],k=F.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const Q=k.getFrameExtents();if(s.multiply(Q),a.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/Q.x),s.x=a.x*Q.x,k.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/Q.y),s.y=a.y*Q.y,k.mapSize.y=a.y)),k.map===null||D===!0||V===!0){const pt=this.type!==Gn?{minFilter:un,magFilter:un}:{};k.map!==null&&k.map.dispose(),k.map=new Rn(s.x,s.y,pt),k.map.texture.name=F.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const Z=k.getViewportCount();for(let pt=0;pt<Z;pt++){const Mt=k.getViewport(pt);r.set(a.x*Mt.x,a.y*Mt.y,a.x*Mt.z,a.y*Mt.w),I.viewport(r),k.updateMatrices(F,pt),n=k.getFrustum(),y(S,T,k.camera,F,this.type)}k.isPointLightShadow!==!0&&this.type===Gn&&M(k,T),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(x,_,R)};function M(A,S){const T=t.update(d);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Rn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(S,null,T,f,d,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(S,null,T,p,d,null)}function b(A,S,T,x){let _=null;const R=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)_=R;else if(_=T.isPointLight===!0?c:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const I=_.uuid,D=S.uuid;let V=l[I];V===void 0&&(V={},l[I]=V);let H=V[D];H===void 0&&(H=_.clone(),V[D]=H,S.addEventListener("dispose",C)),_=H}if(_.visible=S.visible,_.wireframe=S.wireframe,x===Gn?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:u[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const I=i.properties.get(_);I.light=T}return _}function y(A,S,T,x,_){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Gn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);const D=t.update(A),V=A.material;if(Array.isArray(V)){const H=D.groups;for(let U=0,F=H.length;U<F;U++){const k=H[U],Q=V[k.materialIndex];if(Q&&Q.visible){const Z=b(A,Q,x,_);A.onBeforeShadow(i,A,S,T,D,Z,k),i.renderBufferDirect(T,null,D,Z,A,k),A.onAfterShadow(i,A,S,T,D,Z,k)}}}else if(V.visible){const H=b(A,V,x,_);A.onBeforeShadow(i,A,S,T,D,H,null),i.renderBufferDirect(T,null,D,H,A,null),A.onAfterShadow(i,A,S,T,D,H,null)}}const I=A.children;for(let D=0,V=I.length;D<V;D++)y(I[D],S,T,x,_)}function C(A){A.target.removeEventListener("dispose",C);for(const T in l){const x=l[T],_=A.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}const hm={[_r]:Mr,[br]:Tr,[Sr]:Er,[ns]:wr,[Mr]:_r,[Tr]:br,[Er]:Sr,[wr]:ns};function um(i,t){function e(){let N=!1;const ut=new Me;let q=null;const et=new Me(0,0,0,0);return{setMask:function(xt){q!==xt&&!N&&(i.colorMask(xt,xt,xt,xt),q=xt)},setLocked:function(xt){N=xt},setClear:function(xt,mt,$t,Ce,Ve){Ve===!0&&(xt*=Ce,mt*=Ce,$t*=Ce),ut.set(xt,mt,$t,Ce),et.equals(ut)===!1&&(i.clearColor(xt,mt,$t,Ce),et.copy(ut))},reset:function(){N=!1,q=null,et.set(-1,0,0,0)}}}function n(){let N=!1,ut=!1,q=null,et=null,xt=null;return{setReversed:function(mt){if(ut!==mt){const $t=t.get("EXT_clip_control");ut?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const Ce=xt;xt=null,this.setClear(Ce)}ut=mt},getReversed:function(){return ut},setTest:function(mt){mt?ct(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(mt){q!==mt&&!N&&(i.depthMask(mt),q=mt)},setFunc:function(mt){if(ut&&(mt=hm[mt]),et!==mt){switch(mt){case _r:i.depthFunc(i.NEVER);break;case Mr:i.depthFunc(i.ALWAYS);break;case br:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case Sr:i.depthFunc(i.EQUAL);break;case wr:i.depthFunc(i.GEQUAL);break;case Tr:i.depthFunc(i.GREATER);break;case Er:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=mt}},setLocked:function(mt){N=mt},setClear:function(mt){xt!==mt&&(ut&&(mt=1-mt),i.clearDepth(mt),xt=mt)},reset:function(){N=!1,q=null,et=null,xt=null,ut=!1}}}function s(){let N=!1,ut=null,q=null,et=null,xt=null,mt=null,$t=null,Ce=null,Ve=null;return{setTest:function(ve){N||(ve?ct(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(ve){ut!==ve&&!N&&(i.stencilMask(ve),ut=ve)},setFunc:function(ve,yn,Un){(q!==ve||et!==yn||xt!==Un)&&(i.stencilFunc(ve,yn,Un),q=ve,et=yn,xt=Un)},setOp:function(ve,yn,Un){(mt!==ve||$t!==yn||Ce!==Un)&&(i.stencilOp(ve,yn,Un),mt=ve,$t=yn,Ce=Un)},setLocked:function(ve){N=ve},setClear:function(ve){Ve!==ve&&(i.clearStencil(ve),Ve=ve)},reset:function(){N=!1,ut=null,q=null,et=null,xt=null,mt=null,$t=null,Ce=null,Ve=null}}}const a=new e,r=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,p=[],v=null,d=!1,m=null,g=null,M=null,b=null,y=null,C=null,A=null,S=new At(0,0,0),T=0,x=!1,_=null,R=null,I=null,D=null,V=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,F=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=F>=1):k.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=F>=2);let Q=null,Z={};const pt=i.getParameter(i.SCISSOR_BOX),Mt=i.getParameter(i.VIEWPORT),ne=new Me().fromArray(pt),Y=new Me().fromArray(Mt);function it(N,ut,q,et){const xt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(N,mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<q;$t++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(ut+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return mt}const Tt={};Tt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),r.setFunc(ns),ie(!1),Kt(Wo),ct(i.CULL_FACE),O(jn);function ct(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ft(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ht(N,ut){return u[N]!==ut?(i.bindFramebuffer(N,ut),u[N]=ut,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Yt(N,ut){let q=p,et=!1;if(N){q=f.get(ut),q===void 0&&(q=[],f.set(ut,q));const xt=N.textures;if(q.length!==xt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,$t=xt.length;mt<$t;mt++)q[mt]=i.COLOR_ATTACHMENT0+mt;q.length=xt.length,et=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,et=!0);et&&i.drawBuffers(q)}function he(N){return v!==N?(i.useProgram(N),v=N,!0):!1}const Xt={[Mi]:i.FUNC_ADD,[xh]:i.FUNC_SUBTRACT,[yh]:i.FUNC_REVERSE_SUBTRACT};Xt[_h]=i.MIN,Xt[Mh]=i.MAX;const Ae={[bh]:i.ZERO,[Sh]:i.ONE,[wh]:i.SRC_COLOR,[xr]:i.SRC_ALPHA,[Ph]:i.SRC_ALPHA_SATURATE,[Rh]:i.DST_COLOR,[Eh]:i.DST_ALPHA,[Th]:i.ONE_MINUS_SRC_COLOR,[yr]:i.ONE_MINUS_SRC_ALPHA,[Ch]:i.ONE_MINUS_DST_COLOR,[Ah]:i.ONE_MINUS_DST_ALPHA,[Lh]:i.CONSTANT_COLOR,[Dh]:i.ONE_MINUS_CONSTANT_COLOR,[Ih]:i.CONSTANT_ALPHA,[kh]:i.ONE_MINUS_CONSTANT_ALPHA};function O(N,ut,q,et,xt,mt,$t,Ce,Ve,ve){if(N===jn){d===!0&&(Ft(i.BLEND),d=!1);return}if(d===!1&&(ct(i.BLEND),d=!0),N!==vh){if(N!==m||ve!==x){if((g!==Mi||y!==Mi)&&(i.blendEquation(i.FUNC_ADD),g=Mi,y=Mi),ve)switch(N){case wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kn:i.blendFunc(i.ONE,i.ONE);break;case Xo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,b=null,C=null,A=null,S.set(0,0,0),T=0,m=N,x=ve}return}xt=xt||ut,mt=mt||q,$t=$t||et,(ut!==g||xt!==y)&&(i.blendEquationSeparate(Xt[ut],Xt[xt]),g=ut,y=xt),(q!==M||et!==b||mt!==C||$t!==A)&&(i.blendFuncSeparate(Ae[q],Ae[et],Ae[mt],Ae[$t]),M=q,b=et,C=mt,A=$t),(Ce.equals(S)===!1||Ve!==T)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Ve),S.copy(Ce),T=Ve),m=N,x=!1}function Ge(N,ut){N.side===Je?Ft(i.CULL_FACE):ct(i.CULL_FACE);let q=N.side===nn;ut&&(q=!q),ie(q),N.blending===wi&&N.transparent===!1?O(jn):O(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);const et=N.stencilWrite;o.setTest(et),et&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ue(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(N){_!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),_=N)}function Kt(N){N!==mh?(ct(i.CULL_FACE),N!==R&&(N===Wo?i.cullFace(i.BACK):N===gh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),R=N}function Dt(N){N!==I&&(U&&i.lineWidth(N),I=N)}function ue(N,ut,q){N?(ct(i.POLYGON_OFFSET_FILL),(D!==ut||V!==q)&&(i.polygonOffset(ut,q),D=ut,V=q)):Ft(i.POLYGON_OFFSET_FILL)}function Bt(N){N?ct(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function P(N){N===void 0&&(N=i.TEXTURE0+H-1),Q!==N&&(i.activeTexture(N),Q=N)}function w(N,ut,q){q===void 0&&(Q===null?q=i.TEXTURE0+H-1:q=Q);let et=Z[q];et===void 0&&(et={type:void 0,texture:void 0},Z[q]=et),(et.type!==N||et.texture!==ut)&&(Q!==q&&(i.activeTexture(q),Q=q),i.bindTexture(N,ut||Tt[N]),et.type=N,et.texture=ut)}function G(){const N=Z[Q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(N){ne.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ne.copy(N))}function wt(N){Y.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Y.copy(N))}function se(N,ut){let q=l.get(ut);q===void 0&&(q=new WeakMap,l.set(ut,q));let et=q.get(N);et===void 0&&(et=i.getUniformBlockIndex(ut,N.name),q.set(N,et))}function Qt(N,ut){const et=l.get(ut).get(N);c.get(ut)!==et&&(i.uniformBlockBinding(ut,et,N.__bindingPointIndex),c.set(ut,et))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,Z={},u={},f=new WeakMap,p=[],v=null,d=!1,m=null,g=null,M=null,b=null,y=null,C=null,A=null,S=new At(0,0,0),T=0,x=!1,_=null,R=null,I=null,D=null,V=null,ne.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ct,disable:Ft,bindFramebuffer:Ht,drawBuffers:Yt,useProgram:he,setBlending:O,setMaterial:Ge,setFlipSided:ie,setCullFace:Kt,setLineWidth:Dt,setPolygonOffset:ue,setScissorTest:Bt,activeTexture:P,bindTexture:w,unbindTexture:G,compressedTexImage2D:tt,compressedTexImage3D:nt,texImage2D:St,texImage3D:Gt,updateUBOMapping:se,uniformBlockBinding:Qt,texStorage2D:oe,texStorage3D:st,texSubImage2D:$,texSubImage3D:It,compressedTexSubImage2D:dt,compressedTexSubImage3D:bt,scissor:Wt,viewport:wt,reset:Se}}function Gl(i,t,e,n){const s=fm(n);switch(e){case wc:return i*t;case Ec:return i*t;case Ac:return i*t*2;case mo:return i*t/s.components*s.byteLength;case go:return i*t/s.components*s.byteLength;case Rc:return i*t*2/s.components*s.byteLength;case vo:return i*t*2/s.components*s.byteLength;case Tc:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case xo:return i*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lr:case Ir:return Math.max(i,16)*Math.max(t,8)/4;case Pr:case Dr:return Math.max(i,8)*Math.max(t,8)/2;case kr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Or:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Br:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case zr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Hr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Gr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Kr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $r:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xa:case Jr:case Zr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cc:case Qr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case to:case eo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fm(i){switch(i){case $n:case Mc:return{byteLength:1,components:1};case Ds:case bc:case Yn:return{byteLength:2,components:1};case fo:case po:return{byteLength:2,components:4};case Ai:case uo:case In:return{byteLength:4,components:1};case Sc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function dm(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,w){return p?new OffscreenCanvas(P,w):ba("canvas")}function d(P,w,G){let tt=1;const nt=Bt(P);if((nt.width>G||nt.height>G)&&(tt=G/Math.max(nt.width,nt.height)),tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const $=Math.floor(tt*nt.width),It=Math.floor(tt*nt.height);u===void 0&&(u=v($,It));const dt=w?v($,It):u;return dt.width=$,dt.height=It,dt.getContext("2d").drawImage(P,0,0,$,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+$+"x"+It+")."),dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function m(P){return P.generateMipmaps}function g(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,w,G,tt,nt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=w;if(w===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),w===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),w===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),w===i.RGBA){const It=nt?Ra:ae.getTransfer(tt);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=It===xe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function y(P,w){let G;return P?w===null||w===Ai||w===as?G=i.DEPTH24_STENCIL8:w===In?G=i.DEPTH32F_STENCIL8:w===Ds&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ai||w===as?G=i.DEPTH_COMPONENT24:w===In?G=i.DEPTH_COMPONENT32F:w===Ds&&(G=i.DEPTH_COMPONENT16),G}function C(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==un&&P.minFilter!==Dn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function A(P){const w=P.target;w.removeEventListener("dispose",A),T(w),w.isVideoTexture&&h.delete(w)}function S(P){const w=P.target;w.removeEventListener("dispose",S),_(w)}function T(P){const w=n.get(P);if(w.__webglInit===void 0)return;const G=P.source,tt=f.get(G);if(tt){const nt=tt[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&x(P),Object.keys(tt).length===0&&f.delete(G)}n.remove(P)}function x(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const G=P.source,tt=f.get(G);delete tt[w.__cacheKey],r.memory.textures--}function _(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(w.__webglFramebuffer[tt]))for(let nt=0;nt<w.__webglFramebuffer[tt].length;nt++)i.deleteFramebuffer(w.__webglFramebuffer[tt][nt]);else i.deleteFramebuffer(w.__webglFramebuffer[tt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let tt=0;tt<w.__webglFramebuffer.length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[tt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let tt=0;tt<w.__webglColorRenderbuffer.length;tt++)w.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[tt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=P.textures;for(let tt=0,nt=G.length;tt<nt;tt++){const $=n.get(G[tt]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),r.memory.textures--),n.remove(G[tt])}n.remove(P)}let R=0;function I(){R=0}function D(){const P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function V(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function H(P,w){const G=n.get(P);if(P.isVideoTexture&&Dt(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const tt=P.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,P,w);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function U(P,w){const G=n.get(P);if(P.version>0&&G.__version!==P.version){Y(G,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function F(P,w){const G=n.get(P);if(P.version>0&&G.__version!==P.version){Y(G,P,w);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function k(P,w){const G=n.get(P);if(P.version>0&&G.__version!==P.version){it(G,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}const Q={[ci]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[Cr]:i.MIRRORED_REPEAT},Z={[un]:i.NEAREST,[Oh]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[Da]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},pt={[Gh]:i.NEVER,[qh]:i.ALWAYS,[Vh]:i.LESS,[Lc]:i.LEQUAL,[Wh]:i.EQUAL,[Yh]:i.GEQUAL,[Xh]:i.GREATER,[jh]:i.NOTEQUAL};function Mt(P,w){if(w.type===In&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Dn||w.magFilter===Da||w.magFilter===Hs||w.magFilter===oi||w.minFilter===Dn||w.minFilter===Da||w.minFilter===Hs||w.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Q[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Q[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Q[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Z[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Z[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===un||w.minFilter!==Hs&&w.minFilter!==oi||w.type===In&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ne(P,w){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",A));const tt=w.source;let nt=f.get(tt);nt===void 0&&(nt={},f.set(tt,nt));const $=V(w);if($!==P.__cacheKey){nt[$]===void 0&&(nt[$]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,G=!0),nt[$].usedTimes++;const It=nt[P.__cacheKey];It!==void 0&&(nt[P.__cacheKey].usedTimes--,It.usedTimes===0&&x(w)),P.__cacheKey=$,P.__webglTexture=nt[$].texture}return G}function Y(P,w,G){let tt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=i.TEXTURE_3D);const nt=ne(P,w),$=w.source;e.bindTexture(tt,P.__webglTexture,i.TEXTURE0+G);const It=n.get($);if($.version!==It.__version||nt===!0){e.activeTexture(i.TEXTURE0+G);const dt=ae.getPrimaries(ae.workingColorSpace),bt=w.colorSpace===ri?null:ae.getPrimaries(w.colorSpace),oe=w.colorSpace===ri||dt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let st=d(w.image,!1,s.maxTextureSize);st=ue(w,st);const St=a.convert(w.format,w.colorSpace),Gt=a.convert(w.type);let Wt=b(w.internalFormat,St,Gt,w.colorSpace,w.isVideoTexture);Mt(tt,w);let wt;const se=w.mipmaps,Qt=w.isVideoTexture!==!0,Se=It.__version===void 0||nt===!0,N=$.dataReady,ut=C(w,st);if(w.isDepthTexture)Wt=y(w.format===rs,w.type),Se&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,Wt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Wt,st.width,st.height,0,St,Gt,null));else if(w.isDataTexture)if(se.length>0){Qt&&Se&&e.texStorage2D(i.TEXTURE_2D,ut,Wt,se[0].width,se[0].height);for(let q=0,et=se.length;q<et;q++)wt=se[q],Qt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,wt.width,wt.height,St,Gt,wt.data):e.texImage2D(i.TEXTURE_2D,q,Wt,wt.width,wt.height,0,St,Gt,wt.data);w.generateMipmaps=!1}else Qt?(Se&&e.texStorage2D(i.TEXTURE_2D,ut,Wt,st.width,st.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,St,Gt,st.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,st.width,st.height,0,St,Gt,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Qt&&Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Wt,se[0].width,se[0].height,st.depth);for(let q=0,et=se.length;q<et;q++)if(wt=se[q],w.format!==An)if(St!==null)if(Qt){if(N)if(w.layerUpdates.size>0){const xt=Gl(wt.width,wt.height,w.format,w.type);for(const mt of w.layerUpdates){const $t=wt.data.subarray(mt*xt/wt.data.BYTES_PER_ELEMENT,(mt+1)*xt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,mt,wt.width,wt.height,1,St,$t)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,wt.width,wt.height,st.depth,St,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Wt,wt.width,wt.height,st.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,wt.width,wt.height,st.depth,St,Gt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Wt,wt.width,wt.height,st.depth,0,St,Gt,wt.data)}else{Qt&&Se&&e.texStorage2D(i.TEXTURE_2D,ut,Wt,se[0].width,se[0].height);for(let q=0,et=se.length;q<et;q++)wt=se[q],w.format!==An?St!==null?Qt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,wt.width,wt.height,St,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Wt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,wt.width,wt.height,St,Gt,wt.data):e.texImage2D(i.TEXTURE_2D,q,Wt,wt.width,wt.height,0,St,Gt,wt.data)}else if(w.isDataArrayTexture)if(Qt){if(Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Wt,st.width,st.height,st.depth),N)if(w.layerUpdates.size>0){const q=Gl(st.width,st.height,w.format,w.type);for(const et of w.layerUpdates){const xt=st.data.subarray(et*q/st.data.BYTES_PER_ELEMENT,(et+1)*q/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,st.width,st.height,1,St,Gt,xt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,St,Gt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,st.width,st.height,st.depth,0,St,Gt,st.data);else if(w.isData3DTexture)Qt?(Se&&e.texStorage3D(i.TEXTURE_3D,ut,Wt,st.width,st.height,st.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,St,Gt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,st.width,st.height,st.depth,0,St,Gt,st.data);else if(w.isFramebufferTexture){if(Se)if(Qt)e.texStorage2D(i.TEXTURE_2D,ut,Wt,st.width,st.height);else{let q=st.width,et=st.height;for(let xt=0;xt<ut;xt++)e.texImage2D(i.TEXTURE_2D,xt,Wt,q,et,0,St,Gt,null),q>>=1,et>>=1}}else if(se.length>0){if(Qt&&Se){const q=Bt(se[0]);e.texStorage2D(i.TEXTURE_2D,ut,Wt,q.width,q.height)}for(let q=0,et=se.length;q<et;q++)wt=se[q],Qt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,St,Gt,wt):e.texImage2D(i.TEXTURE_2D,q,Wt,St,Gt,wt);w.generateMipmaps=!1}else if(Qt){if(Se){const q=Bt(st);e.texStorage2D(i.TEXTURE_2D,ut,Wt,q.width,q.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Gt,st)}else e.texImage2D(i.TEXTURE_2D,0,Wt,St,Gt,st);m(w)&&g(tt),It.__version=$.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function it(P,w,G){if(w.image.length!==6)return;const tt=ne(P,w),nt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);const $=n.get(nt);if(nt.version!==$.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);const It=ae.getPrimaries(ae.workingColorSpace),dt=w.colorSpace===ri?null:ae.getPrimaries(w.colorSpace),bt=w.colorSpace===ri||It===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const oe=w.isCompressedTexture||w.image[0].isCompressedTexture,st=w.image[0]&&w.image[0].isDataTexture,St=[];for(let et=0;et<6;et++)!oe&&!st?St[et]=d(w.image[et],!0,s.maxCubemapSize):St[et]=st?w.image[et].image:w.image[et],St[et]=ue(w,St[et]);const Gt=St[0],Wt=a.convert(w.format,w.colorSpace),wt=a.convert(w.type),se=b(w.internalFormat,Wt,wt,w.colorSpace),Qt=w.isVideoTexture!==!0,Se=$.__version===void 0||tt===!0,N=nt.dataReady;let ut=C(w,Gt);Mt(i.TEXTURE_CUBE_MAP,w);let q;if(oe){Qt&&Se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,se,Gt.width,Gt.height);for(let et=0;et<6;et++){q=St[et].mipmaps;for(let xt=0;xt<q.length;xt++){const mt=q[xt];w.format!==An?Wt!==null?Qt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,0,0,mt.width,mt.height,Wt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,se,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,0,0,mt.width,mt.height,Wt,wt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,se,mt.width,mt.height,0,Wt,wt,mt.data)}}}else{if(q=w.mipmaps,Qt&&Se){q.length>0&&ut++;const et=Bt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,se,et.width,et.height)}for(let et=0;et<6;et++)if(st){Qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,St[et].width,St[et].height,Wt,wt,St[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,se,St[et].width,St[et].height,0,Wt,wt,St[et].data);for(let xt=0;xt<q.length;xt++){const $t=q[xt].image[et].image;Qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,0,0,$t.width,$t.height,Wt,wt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,se,$t.width,$t.height,0,Wt,wt,$t.data)}}else{Qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Wt,wt,St[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,se,Wt,wt,St[et]);for(let xt=0;xt<q.length;xt++){const mt=q[xt];Qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,0,0,Wt,wt,mt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,se,Wt,wt,mt.image[et])}}}m(w)&&g(i.TEXTURE_CUBE_MAP),$.__version=nt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Tt(P,w,G,tt,nt,$){const It=a.convert(G.format,G.colorSpace),dt=a.convert(G.type),bt=b(G.internalFormat,It,dt,G.colorSpace),oe=n.get(w),st=n.get(G);if(st.__renderTarget=w,!oe.__hasExternalTextures){const St=Math.max(1,w.width>>$),Gt=Math.max(1,w.height>>$);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,$,bt,St,Gt,w.depth,0,It,dt,null):e.texImage2D(nt,$,bt,St,Gt,0,It,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Kt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,nt,st.__webglTexture,0,ie(w)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,nt,st.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(P,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const tt=w.depthTexture,nt=tt&&tt.isDepthTexture?tt.type:null,$=y(w.stencilBuffer,nt),It=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=ie(w);Kt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,$,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,$,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,P)}else{const tt=w.textures;for(let nt=0;nt<tt.length;nt++){const $=tt[nt],It=a.convert($.format,$.colorSpace),dt=a.convert($.type),bt=b($.internalFormat,It,dt,$.colorSpace),oe=ie(w);G&&Kt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,bt,w.width,w.height):Kt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,bt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,bt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(w.depthTexture);tt.__renderTarget=w,(!tt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);const nt=tt.__webglTexture,$=ie(w);if(w.depthTexture.format===Qi)Kt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(w.depthTexture.format===rs)Kt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Ht(P){const w=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const tt=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){const nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",nt)};tt.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=tt}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ft(w.__webglFramebuffer,P)}else if(G){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=i.createRenderbuffer(),ct(w.__webglDepthbuffer[tt],P,!1);else{const nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ct(w.__webglDepthbuffer,P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(P,w,G){const tt=n.get(P);w!==void 0&&Tt(tt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ht(P)}function he(P){const w=P.texture,G=n.get(P),tt=n.get(w);P.addEventListener("dispose",S);const nt=P.textures,$=P.isWebGLCubeRenderTarget===!0,It=nt.length>1;if(It||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=w.version,r.memory.textures++),$){G.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[dt]=[];for(let bt=0;bt<w.mipmaps.length;bt++)G.__webglFramebuffer[dt][bt]=i.createFramebuffer()}else G.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let dt=0;dt<w.mipmaps.length;dt++)G.__webglFramebuffer[dt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(It)for(let dt=0,bt=nt.length;dt<bt;dt++){const oe=n.get(nt[dt]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),r.memory.textures++)}if(P.samples>0&&Kt(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let dt=0;dt<nt.length;dt++){const bt=nt[dt];G.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[dt]);const oe=a.convert(bt.format,bt.colorSpace),st=a.convert(bt.type),St=b(bt.internalFormat,oe,st,bt.colorSpace,P.isXRRenderTarget===!0),Gt=ie(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,St,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,G.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,w);for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)Tt(G.__webglFramebuffer[dt][bt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,bt);else Tt(G.__webglFramebuffer[dt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(w)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let dt=0,bt=nt.length;dt<bt;dt++){const oe=nt[dt],st=n.get(oe);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),Mt(i.TEXTURE_2D,oe),Tt(G.__webglFramebuffer,P,oe,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(oe)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,tt.__webglTexture),Mt(dt,w),w.mipmaps&&w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)Tt(G.__webglFramebuffer[bt],P,w,i.COLOR_ATTACHMENT0,dt,bt);else Tt(G.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,dt,0);m(w)&&g(dt),e.unbindTexture()}P.depthBuffer&&Ht(P)}function Xt(P){const w=P.textures;for(let G=0,tt=w.length;G<tt;G++){const nt=w[G];if(m(nt)){const $=M(P),It=n.get(nt).__webglTexture;e.bindTexture($,It),g($),e.unbindTexture()}}}const Ae=[],O=[];function Ge(P){if(P.samples>0){if(Kt(P)===!1){const w=P.textures,G=P.width,tt=P.height;let nt=i.COLOR_BUFFER_BIT;const $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(P),dt=w.length>1;if(dt)for(let bt=0;bt<w.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let bt=0;bt<w.length;bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[bt]);const oe=n.get(w[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,G,tt,0,0,G,tt,nt,i.NEAREST),c===!0&&(Ae.length=0,O.length=0,Ae.push(i.COLOR_ATTACHMENT0+bt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ae.push($),O.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let bt=0;bt<w.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,It.__webglColorRenderbuffer[bt]);const oe=n.get(w[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ie(P){return Math.min(s.maxSamples,P.samples)}function Kt(P){const w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Dt(P){const w=r.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function ue(P,w){const G=P.colorSpace,tt=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==us&&G!==ri&&(ae.getTransfer(G)===xe?(tt!==An||nt!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function Bt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=H,this.setTexture2DArray=U,this.setTexture3D=F,this.setTextureCube=k,this.rebindTextures=Yt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Kt}function pm(i,t){function e(n,s=ri){let a;const r=ae.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===fo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mc)return i.BYTE;if(n===bc)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===uo)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===wc)return i.ALPHA;if(n===Tc)return i.RGB;if(n===An)return i.RGBA;if(n===Ec)return i.LUMINANCE;if(n===Ac)return i.LUMINANCE_ALPHA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===mo)return i.RED;if(n===go)return i.RED_INTEGER;if(n===Rc)return i.RG;if(n===vo)return i.RG_INTEGER;if(n===xo)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===va)if(r===xe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===pa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===pa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pr||n===Lr||n===Dr||n===Ir)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Pr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ir)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kr||n===Ur||n===Nr)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===kr||n===Ur)return r===xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Nr)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fr||n===Or||n===Br||n===zr||n===Hr||n===Gr||n===Vr||n===Wr||n===Xr||n===jr||n===Yr||n===qr||n===Kr||n===$r)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Fr)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Or)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Br)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zr)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hr)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gr)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vr)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wr)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xr)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jr)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yr)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qr)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kr)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$r)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xa||n===Jr||n===Zr)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===xa)return r===xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Qr||n===to||n===eo)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===xa)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Qr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class mm extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class de extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gm={type:"move"};class rr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const d of t.hand.values()){const m=e.getJointPose(d,n),g=this._getHandJoint(l,d);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,v=.005;l.inputState.pinching&&f>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const vm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xm=`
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

}`;class ym{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ye,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new De({vertexShader:vm,fragmentShader:xm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ft(new Re(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _m extends fs{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,v=null;const d=new ym,m=e.getContextAttributes();let g=null,M=null;const b=[],y=[],C=new lt;let A=null;const S=new en;S.viewport=new Me;const T=new en;T.viewport=new Me;const x=[S,T],_=new mm;let R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let it=b[Y];return it===void 0&&(it=new rr,b[Y]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Y){let it=b[Y];return it===void 0&&(it=new rr,b[Y]=it),it.getGripSpace()},this.getHand=function(Y){let it=b[Y];return it===void 0&&(it=new rr,b[Y]=it),it.getHandSpace()};function D(Y){const it=y.indexOf(Y.inputSource);if(it===-1)return;const Tt=b[it];Tt!==void 0&&(Tt.update(Y.inputSource,Y.frame,l||r),Tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",H);for(let Y=0;Y<b.length;Y++){const it=y[Y];it!==null&&(y[Y]=null,b[Y].disconnect(it))}R=null,I=null,d.reset(),t.setRenderTarget(g),p=null,f=null,u=null,s=null,M=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",V),s.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Rn(p.framebufferWidth,p.framebufferHeight,{format:An,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,Tt=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?rs:Qi,Tt=m.stencil?as:Ai);const Ft={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:a};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Rn(f.textureWidth,f.textureHeight,{format:An,type:$n,depthTexture:new Vc(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function H(Y){for(let it=0;it<Y.removed.length;it++){const Tt=Y.removed[it],ct=y.indexOf(Tt);ct>=0&&(y[ct]=null,b[ct].disconnect(Tt))}for(let it=0;it<Y.added.length;it++){const Tt=Y.added[it];let ct=y.indexOf(Tt);if(ct===-1){for(let Ht=0;Ht<b.length;Ht++)if(Ht>=y.length){y.push(Tt),ct=Ht;break}else if(y[Ht]===null){y[Ht]=Tt,ct=Ht;break}if(ct===-1)break}const Ft=b[ct];Ft&&Ft.connect(Tt)}}const U=new L,F=new L;function k(Y,it,Tt){U.setFromMatrixPosition(it.matrixWorld),F.setFromMatrixPosition(Tt.matrixWorld);const ct=U.distanceTo(F),Ft=it.projectionMatrix.elements,Ht=Tt.projectionMatrix.elements,Yt=Ft[14]/(Ft[10]-1),he=Ft[14]/(Ft[10]+1),Xt=(Ft[9]+1)/Ft[5],Ae=(Ft[9]-1)/Ft[5],O=(Ft[8]-1)/Ft[0],Ge=(Ht[8]+1)/Ht[0],ie=Yt*O,Kt=Yt*Ge,Dt=ct/(-O+Ge),ue=Dt*-O;if(it.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ue),Y.translateZ(Dt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ft[10]===-1)Y.projectionMatrix.copy(it.projectionMatrix),Y.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Bt=Yt+Dt,P=he+Dt,w=ie-ue,G=Kt+(ct-ue),tt=Xt*he/P*Bt,nt=Ae*he/P*Bt;Y.projectionMatrix.makePerspective(w,G,tt,nt,Bt,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Q(Y,it){it===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(it.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let it=Y.near,Tt=Y.far;d.texture!==null&&(d.depthNear>0&&(it=d.depthNear),d.depthFar>0&&(Tt=d.depthFar)),_.near=T.near=S.near=it,_.far=T.far=S.far=Tt,(R!==_.near||I!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,I=_.far),S.layers.mask=Y.layers.mask|2,T.layers.mask=Y.layers.mask|4,_.layers.mask=S.layers.mask|T.layers.mask;const ct=Y.parent,Ft=_.cameras;Q(_,ct);for(let Ht=0;Ht<Ft.length;Ht++)Q(Ft[Ht],ct);Ft.length===2?k(_,S,T):_.projectionMatrix.copy(S.projectionMatrix),Z(Y,_,ct)};function Z(Y,it,Tt){Tt===null?Y.matrix.copy(it.matrixWorld):(Y.matrix.copy(Tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(it.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(it.projectionMatrix),Y.projectionMatrixInverse.copy(it.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Is*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(_)};let pt=null;function Mt(Y,it){if(h=it.getViewerPose(l||r),v=it,h!==null){const Tt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let ct=!1;Tt.length!==_.cameras.length&&(_.cameras.length=0,ct=!0);for(let Ht=0;Ht<Tt.length;Ht++){const Yt=Tt[Ht];let he=null;if(p!==null)he=p.getViewport(Yt);else{const Ae=u.getViewSubImage(f,Yt);he=Ae.viewport,Ht===0&&(t.setRenderTargetTextures(M,Ae.colorTexture,f.ignoreDepthValues?void 0:Ae.depthStencilTexture),t.setRenderTarget(M))}let Xt=x[Ht];Xt===void 0&&(Xt=new en,Xt.layers.enable(Ht),Xt.viewport=new Me,x[Ht]=Xt),Xt.matrix.fromArray(Yt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Yt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(he.x,he.y,he.width,he.height),Ht===0&&(_.matrix.copy(Xt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ct===!0&&_.cameras.push(Xt)}const Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){const Ht=u.getDepthInformation(Tt[0]);Ht&&Ht.isValid&&Ht.texture&&d.init(t,Ht,s.renderState)}}for(let Tt=0;Tt<b.length;Tt++){const ct=y[Tt],Ft=b[Tt];ct!==null&&Ft!==void 0&&Ft.update(ct,it,l||r)}pt&&pt(Y,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),v=null}const ne=new Gc;ne.setAnimationLoop(Mt),this.setAnimationLoop=function(Y){pt=Y},this.dispose=function(){}}}const xi=new fn,Mm=new ce;function bm(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Bc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,b,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?a(m,g):g.isMeshToonMaterial?(a(m,g),u(m,g)):g.isMeshPhongMaterial?(a(m,g),h(m,g)):g.isMeshStandardMaterial?(a(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(a(m,g),v(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),d(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,M,b):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=t.get(g),b=M.envMap,y=M.envMapRotation;b&&(m.envMap.value=b,xi.copy(y),xi.x*=-1,xi.y*=-1,xi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(xi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,M,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,M){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function d(m,g){const M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sm(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){const y=b.program;n.uniformBlockBinding(M,y)}function l(M,b){let y=s[M.id];y===void 0&&(v(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",m));const C=b.program;n.updateUBOMapping(M,C);const A=t.render.frame;a[M.id]!==A&&(f(M),a[M.id]=A)}function h(M){const b=u();M.__bindingPointIndex=b;const y=i.createBuffer(),C=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function u(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const b=s[M.id],y=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,S=y.length;A<S;A++){const T=Array.isArray(y[A])?y[A]:[y[A]];for(let x=0,_=T.length;x<_;x++){const R=T[x];if(p(R,A,x,C)===!0){const I=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let V=0;for(let H=0;H<D.length;H++){const U=D[H],F=d(U);typeof U=="number"||typeof U=="boolean"?(R.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,I+V,R.__data)):U.isMatrix3?(R.__data[0]=U.elements[0],R.__data[1]=U.elements[1],R.__data[2]=U.elements[2],R.__data[3]=0,R.__data[4]=U.elements[3],R.__data[5]=U.elements[4],R.__data[6]=U.elements[5],R.__data[7]=0,R.__data[8]=U.elements[6],R.__data[9]=U.elements[7],R.__data[10]=U.elements[8],R.__data[11]=0):(U.toArray(R.__data,V),V+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,b,y,C){const A=M.value,S=b+"_"+y;if(C[S]===void 0)return typeof A=="number"||typeof A=="boolean"?C[S]=A:C[S]=A.clone(),!0;{const T=C[S];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return C[S]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function v(M){const b=M.uniforms;let y=0;const C=16;for(let S=0,T=b.length;S<T;S++){const x=Array.isArray(b[S])?b[S]:[b[S]];for(let _=0,R=x.length;_<R;_++){const I=x[_],D=Array.isArray(I.value)?I.value:[I.value];for(let V=0,H=D.length;V<H;V++){const U=D[V],F=d(U),k=y%C,Q=k%F.boundary,Z=k+Q;y+=Q,Z!==0&&C-Z<F.storage&&(y+=C-Z),I.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=F.storage}}}const A=y%C;return A>0&&(y+=C-A),M.__size=y,M.__cache={},this}function d(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){const b=M.target;b.removeEventListener("dispose",m);const y=r.indexOf(b.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function g(){for(const M in s)i.deleteBuffer(s[M]);r=[],s={},a={}}return{bind:c,update:l,dispose:g}}class wm{constructor(t={}){const{canvas:e=uu(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const v=new Uint32Array(4),d=new Int32Array(4);let m=null,g=null;const M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=li,this.toneMappingExposure=1;const y=this;let C=!1,A=0,S=0,T=null,x=-1,_=null;const R=new Me,I=new Me;let D=null;const V=new At(0);let H=0,U=e.width,F=e.height,k=1,Q=null,Z=null;const pt=new Me(0,0,U,F),Mt=new Me(0,0,U,F);let ne=!1;const Y=new _o;let it=!1,Tt=!1;const ct=new ce,Ft=new ce,Ht=new L,Yt=new Me,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function Ae(){return T===null?k:1}let O=n;function Ge(E,B){return e.getContext(E,B)}try{const E={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${lo}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),O===null){const B="webgl2";if(O=Ge(B,E),O===null)throw Ge(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ie,Kt,Dt,ue,Bt,P,w,G,tt,nt,$,It,dt,bt,oe,st,St,Gt,Wt,wt,se,Qt,Se,N;function ut(){ie=new C0(O),ie.init(),Qt=new pm(O,ie),Kt=new S0(O,ie,t,Qt),Dt=new um(O,ie),Kt.reverseDepthBuffer&&f&&Dt.buffers.depth.setReversed(!0),ue=new D0(O),Bt=new $p,P=new dm(O,ie,Dt,Bt,Kt,Qt,ue),w=new T0(y),G=new R0(y),tt=new Ou(O),Se=new M0(O,tt),nt=new P0(O,tt,ue,Se),$=new k0(O,nt,tt,ue),Wt=new I0(O,Kt,P),st=new w0(Bt),It=new Kp(y,w,G,ie,Kt,Se,st),dt=new bm(y,Bt),bt=new Zp,oe=new sm(ie),Gt=new _0(y,w,G,Dt,$,p,c),St=new cm(y,$,Kt),N=new Sm(O,ue,Kt,Dt),wt=new b0(O,ie,ue),se=new L0(O,ie,ue),ue.programs=It.programs,y.capabilities=Kt,y.extensions=ie,y.properties=Bt,y.renderLists=bt,y.shadowMap=St,y.state=Dt,y.info=ue}ut();const q=new _m(y,O);this.xr=q,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const E=ie.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ie.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(U,F,!1))},this.getSize=function(E){return E.set(U,F)},this.setSize=function(E,B,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=E,F=B,e.width=Math.floor(E*k),e.height=Math.floor(B*k),W===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(U*k,F*k).floor()},this.setDrawingBufferSize=function(E,B,W){U=E,F=B,k=W,e.width=Math.floor(E*W),e.height=Math.floor(B*W),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(pt)},this.setViewport=function(E,B,W,X){E.isVector4?pt.set(E.x,E.y,E.z,E.w):pt.set(E,B,W,X),Dt.viewport(R.copy(pt).multiplyScalar(k).round())},this.getScissor=function(E){return E.copy(Mt)},this.setScissor=function(E,B,W,X){E.isVector4?Mt.set(E.x,E.y,E.z,E.w):Mt.set(E,B,W,X),Dt.scissor(I.copy(Mt).multiplyScalar(k).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(E){Dt.setScissorTest(ne=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){Z=E},this.getClearColor=function(E){return E.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(E=!0,B=!0,W=!0){let X=0;if(E){let z=!1;if(T!==null){const at=T.texture.format;z=at===xo||at===vo||at===go}if(z){const at=T.texture.type,gt=at===$n||at===Ai||at===Ds||at===as||at===fo||at===po,Rt=Gt.getClearColor(),Ct=Gt.getClearAlpha(),jt=Rt.r,Jt=Rt.g,Pt=Rt.b;gt?(v[0]=jt,v[1]=Jt,v[2]=Pt,v[3]=Ct,O.clearBufferuiv(O.COLOR,0,v)):(d[0]=jt,d[1]=Jt,d[2]=Pt,d[3]=Ct,O.clearBufferiv(O.COLOR,0,d))}else X|=O.COLOR_BUFFER_BIT}B&&(X|=O.DEPTH_BUFFER_BIT),W&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),bt.dispose(),oe.dispose(),Bt.dispose(),w.dispose(),G.dispose(),$.dispose(),Se.dispose(),N.dispose(),It.dispose(),q.dispose(),q.removeEventListener("sessionstart",No),q.removeEventListener("sessionend",Fo),fi.stop()};function et(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const E=ue.autoReset,B=St.enabled,W=St.autoUpdate,X=St.needsUpdate,z=St.type;ut(),ue.autoReset=E,St.enabled=B,St.autoUpdate=W,St.needsUpdate=X,St.type=z}function mt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $t(E){const B=E.target;B.removeEventListener("dispose",$t),Ce(B)}function Ce(E){Ve(E),Bt.remove(E)}function Ve(E){const B=Bt.get(E).programs;B!==void 0&&(B.forEach(function(W){It.releaseProgram(W)}),E.isShaderMaterial&&It.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,W,X,z,at){B===null&&(B=he);const gt=z.isMesh&&z.matrixWorld.determinant()<0,Rt=fh(E,B,W,X,z);Dt.setMaterial(X,gt);let Ct=W.index,jt=1;if(X.wireframe===!0){if(Ct=nt.getWireframeAttribute(W),Ct===void 0)return;jt=2}const Jt=W.drawRange,Pt=W.attributes.position;let fe=Jt.start*jt,we=(Jt.start+Jt.count)*jt;at!==null&&(fe=Math.max(fe,at.start*jt),we=Math.min(we,(at.start+at.count)*jt)),Ct!==null?(fe=Math.max(fe,0),we=Math.min(we,Ct.count)):Pt!=null&&(fe=Math.max(fe,0),we=Math.min(we,Pt.count));const Te=we-fe;if(Te<0||Te===1/0)return;Se.setup(z,X,Rt,W,Ct);let Qe,pe=wt;if(Ct!==null&&(Qe=tt.get(Ct),pe=se,pe.setIndex(Qe)),z.isMesh)X.wireframe===!0?(Dt.setLineWidth(X.wireframeLinewidth*Ae()),pe.setMode(O.LINES)):pe.setMode(O.TRIANGLES);else if(z.isLine){let kt=X.linewidth;kt===void 0&&(kt=1),Dt.setLineWidth(kt*Ae()),z.isLineSegments?pe.setMode(O.LINES):z.isLineLoop?pe.setMode(O.LINE_LOOP):pe.setMode(O.LINE_STRIP)}else z.isPoints?pe.setMode(O.POINTS):z.isSprite&&pe.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)pe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))pe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const kt=z._multiDrawStarts,Nn=z._multiDrawCounts,me=z._multiDrawCount,_n=Ct?tt.get(Ct).bytesPerElement:1,Ii=Bt.get(X).currentProgram.getUniforms();for(let an=0;an<me;an++)Ii.setValue(O,"_gl_DrawID",an),pe.render(kt[an]/_n,Nn[an])}else if(z.isInstancedMesh)pe.renderInstances(fe,Te,z.count);else if(W.isInstancedBufferGeometry){const kt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Nn=Math.min(W.instanceCount,kt);pe.renderInstances(fe,Te,Nn)}else pe.render(fe,Te)};function ve(E,B,W){E.transparent===!0&&E.side===Je&&E.forceSinglePass===!1?(E.side=nn,E.needsUpdate=!0,zs(E,B,W),E.side=hi,E.needsUpdate=!0,zs(E,B,W),E.side=Je):zs(E,B,W)}this.compile=function(E,B,W=null){W===null&&(W=E),g=oe.get(W),g.init(B),b.push(g),W.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),E!==W&&E.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),g.setupLights();const X=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const at=z.material;if(at)if(Array.isArray(at))for(let gt=0;gt<at.length;gt++){const Rt=at[gt];ve(Rt,W,z),X.add(Rt)}else ve(at,W,z),X.add(at)}),b.pop(),g=null,X},this.compileAsync=function(E,B,W=null){const X=this.compile(E,B,W);return new Promise(z=>{function at(){if(X.forEach(function(gt){Bt.get(gt).currentProgram.isReady()&&X.delete(gt)}),X.size===0){z(E);return}setTimeout(at,10)}ie.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let yn=null;function Un(E){yn&&yn(E)}function No(){fi.stop()}function Fo(){fi.start()}const fi=new Gc;fi.setAnimationLoop(Un),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(E){yn=E,q.setAnimationLoop(E),E===null?fi.stop():fi.start()},q.addEventListener("sessionstart",No),q.addEventListener("sessionend",Fo),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,B,T),g=oe.get(E,b.length),g.init(B),b.push(g),Ft.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(Ft),Tt=this.localClippingEnabled,it=st.init(this.clippingPlanes,Tt),m=bt.get(E,M.length),m.init(),M.push(m),q.enabled===!0&&q.isPresenting===!0){const at=y.xr.getDepthSensingMesh();at!==null&&La(at,B,-1/0,y.sortObjects)}La(E,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Q,Z),Xt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Xt&&Gt.addToRenderList(m,E),this.info.render.frame++,it===!0&&st.beginShadows();const W=g.state.shadowsArray;St.render(W,E,B),it===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,z=m.transmissive;if(g.setupLights(),B.isArrayCamera){const at=B.cameras;if(z.length>0)for(let gt=0,Rt=at.length;gt<Rt;gt++){const Ct=at[gt];Bo(X,z,E,Ct)}Xt&&Gt.render(E);for(let gt=0,Rt=at.length;gt<Rt;gt++){const Ct=at[gt];Oo(m,E,Ct,Ct.viewport)}}else z.length>0&&Bo(X,z,E,B),Xt&&Gt.render(E),Oo(m,E,B);T!==null&&(P.updateMultisampleRenderTarget(T),P.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(y,E,B),Se.resetDefaultState(),x=-1,_=null,b.pop(),b.length>0?(g=b[b.length-1],it===!0&&st.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function La(E,B,W,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){X&&Yt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ft);const gt=$.update(E),Rt=E.material;Rt.visible&&m.push(E,gt,Rt,W,Yt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){const gt=$.update(E),Rt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Yt.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Yt.copy(gt.boundingSphere.center)),Yt.applyMatrix4(E.matrixWorld).applyMatrix4(Ft)),Array.isArray(Rt)){const Ct=gt.groups;for(let jt=0,Jt=Ct.length;jt<Jt;jt++){const Pt=Ct[jt],fe=Rt[Pt.materialIndex];fe&&fe.visible&&m.push(E,gt,fe,W,Yt.z,Pt)}}else Rt.visible&&m.push(E,gt,Rt,W,Yt.z,null)}}const at=E.children;for(let gt=0,Rt=at.length;gt<Rt;gt++)La(at[gt],B,W,X)}function Oo(E,B,W,X){const z=E.opaque,at=E.transmissive,gt=E.transparent;g.setupLightsView(W),it===!0&&st.setGlobalState(y.clippingPlanes,W),X&&Dt.viewport(R.copy(X)),z.length>0&&Bs(z,B,W),at.length>0&&Bs(at,B,W),gt.length>0&&Bs(gt,B,W),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Bo(E,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[X.id]===void 0&&(g.state.transmissionRenderTarget[X.id]=new Rn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?Yn:$n,minFilter:oi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const at=g.state.transmissionRenderTarget[X.id],gt=X.viewport||R;at.setSize(gt.z,gt.w);const Rt=y.getRenderTarget();y.setRenderTarget(at),y.getClearColor(V),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),Xt&&Gt.render(W);const Ct=y.toneMapping;y.toneMapping=li;const jt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),g.setupLightsView(X),it===!0&&st.setGlobalState(y.clippingPlanes,X),Bs(E,W,X),P.updateMultisampleRenderTarget(at),P.updateRenderTargetMipmap(at),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Pt=0,fe=B.length;Pt<fe;Pt++){const we=B[Pt],Te=we.object,Qe=we.geometry,pe=we.material,kt=we.group;if(pe.side===Je&&Te.layers.test(X.layers)){const Nn=pe.side;pe.side=nn,pe.needsUpdate=!0,zo(Te,W,X,Qe,pe,kt),pe.side=Nn,pe.needsUpdate=!0,Jt=!0}}Jt===!0&&(P.updateMultisampleRenderTarget(at),P.updateRenderTargetMipmap(at))}y.setRenderTarget(Rt),y.setClearColor(V,H),jt!==void 0&&(X.viewport=jt),y.toneMapping=Ct}function Bs(E,B,W){const X=B.isScene===!0?B.overrideMaterial:null;for(let z=0,at=E.length;z<at;z++){const gt=E[z],Rt=gt.object,Ct=gt.geometry,jt=X===null?gt.material:X,Jt=gt.group;Rt.layers.test(W.layers)&&zo(Rt,B,W,Ct,jt,Jt)}}function zo(E,B,W,X,z,at){E.onBeforeRender(y,B,W,X,z,at),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(y,B,W,X,E,at),z.transparent===!0&&z.side===Je&&z.forceSinglePass===!1?(z.side=nn,z.needsUpdate=!0,y.renderBufferDirect(W,B,X,z,E,at),z.side=hi,z.needsUpdate=!0,y.renderBufferDirect(W,B,X,z,E,at),z.side=Je):y.renderBufferDirect(W,B,X,z,E,at),E.onAfterRender(y,B,W,X,z,at)}function zs(E,B,W){B.isScene!==!0&&(B=he);const X=Bt.get(E),z=g.state.lights,at=g.state.shadowsArray,gt=z.state.version,Rt=It.getParameters(E,z.state,at,B,W),Ct=It.getProgramCacheKey(Rt);let jt=X.programs;X.environment=E.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(E.isMeshStandardMaterial?G:w).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,jt===void 0&&(E.addEventListener("dispose",$t),jt=new Map,X.programs=jt);let Jt=jt.get(Ct);if(Jt!==void 0){if(X.currentProgram===Jt&&X.lightsStateVersion===gt)return Go(E,Rt),Jt}else Rt.uniforms=It.getUniforms(E),E.onBeforeCompile(Rt,y),Jt=It.acquireProgram(Rt,Ct),jt.set(Ct,Jt),X.uniforms=Rt.uniforms;const Pt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pt.clippingPlanes=st.uniform),Go(E,Rt),X.needsLights=ph(E),X.lightsStateVersion=gt,X.needsLights&&(Pt.ambientLightColor.value=z.state.ambient,Pt.lightProbe.value=z.state.probe,Pt.directionalLights.value=z.state.directional,Pt.directionalLightShadows.value=z.state.directionalShadow,Pt.spotLights.value=z.state.spot,Pt.spotLightShadows.value=z.state.spotShadow,Pt.rectAreaLights.value=z.state.rectArea,Pt.ltc_1.value=z.state.rectAreaLTC1,Pt.ltc_2.value=z.state.rectAreaLTC2,Pt.pointLights.value=z.state.point,Pt.pointLightShadows.value=z.state.pointShadow,Pt.hemisphereLights.value=z.state.hemi,Pt.directionalShadowMap.value=z.state.directionalShadowMap,Pt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pt.spotShadowMap.value=z.state.spotShadowMap,Pt.spotLightMatrix.value=z.state.spotLightMatrix,Pt.spotLightMap.value=z.state.spotLightMap,Pt.pointShadowMap.value=z.state.pointShadowMap,Pt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Jt,X.uniformsList=null,Jt}function Ho(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=ya.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Go(E,B){const W=Bt.get(E);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function fh(E,B,W,X,z){B.isScene!==!0&&(B=he),P.resetTextureUnits();const at=B.fog,gt=X.isMeshStandardMaterial?B.environment:null,Rt=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:us,Ct=(X.isMeshStandardMaterial?G:w).get(X.envMap||gt),jt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Jt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pt=!!W.morphAttributes.position,fe=!!W.morphAttributes.normal,we=!!W.morphAttributes.color;let Te=li;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Te=y.toneMapping);const Qe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pe=Qe!==void 0?Qe.length:0,kt=Bt.get(X),Nn=g.state.lights;if(it===!0&&(Tt===!0||E!==_)){const dn=E===_&&X.id===x;st.setState(X,E,dn)}let me=!1;X.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Nn.state.version||kt.outputColorSpace!==Rt||z.isBatchedMesh&&kt.batching===!1||!z.isBatchedMesh&&kt.batching===!0||z.isBatchedMesh&&kt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&kt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&kt.instancing===!1||!z.isInstancedMesh&&kt.instancing===!0||z.isSkinnedMesh&&kt.skinning===!1||!z.isSkinnedMesh&&kt.skinning===!0||z.isInstancedMesh&&kt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&kt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&kt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&kt.instancingMorph===!1&&z.morphTexture!==null||kt.envMap!==Ct||X.fog===!0&&kt.fog!==at||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==st.numPlanes||kt.numIntersection!==st.numIntersection)||kt.vertexAlphas!==jt||kt.vertexTangents!==Jt||kt.morphTargets!==Pt||kt.morphNormals!==fe||kt.morphColors!==we||kt.toneMapping!==Te||kt.morphTargetsCount!==pe)&&(me=!0):(me=!0,kt.__version=X.version);let _n=kt.currentProgram;me===!0&&(_n=zs(X,B,z));let Ii=!1,an=!1,gs=!1;const Ee=_n.getUniforms(),Cn=kt.uniforms;if(Dt.useProgram(_n.program)&&(Ii=!0,an=!0,gs=!0),X.id!==x&&(x=X.id,an=!0),Ii||_!==E){Dt.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),du(ct),pu(ct),Ee.setValue(O,"projectionMatrix",ct)):Ee.setValue(O,"projectionMatrix",E.projectionMatrix),Ee.setValue(O,"viewMatrix",E.matrixWorldInverse);const Zn=Ee.map.cameraPosition;Zn!==void 0&&Zn.setValue(O,Ht.setFromMatrixPosition(E.matrixWorld)),Kt.logarithmicDepthBuffer&&Ee.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ee.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,an=!0,gs=!0)}if(z.isSkinnedMesh){Ee.setOptional(O,z,"bindMatrix"),Ee.setOptional(O,z,"bindMatrixInverse");const dn=z.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ee.setValue(O,"boneTexture",dn.boneTexture,P))}z.isBatchedMesh&&(Ee.setOptional(O,z,"batchingTexture"),Ee.setValue(O,"batchingTexture",z._matricesTexture,P),Ee.setOptional(O,z,"batchingIdTexture"),Ee.setValue(O,"batchingIdTexture",z._indirectTexture,P),Ee.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null&&Ee.setValue(O,"batchingColorTexture",z._colorsTexture,P));const vs=W.morphAttributes;if((vs.position!==void 0||vs.normal!==void 0||vs.color!==void 0)&&Wt.update(z,W,_n),(an||kt.receiveShadow!==z.receiveShadow)&&(kt.receiveShadow=z.receiveShadow,Ee.setValue(O,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Cn.envMap.value=Ct,Cn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(Cn.envMapIntensity.value=B.environmentIntensity),an&&(Ee.setValue(O,"toneMappingExposure",y.toneMappingExposure),kt.needsLights&&dh(Cn,gs),at&&X.fog===!0&&dt.refreshFogUniforms(Cn,at),dt.refreshMaterialUniforms(Cn,X,k,F,g.state.transmissionRenderTarget[E.id]),ya.upload(O,Ho(kt),Cn,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ya.upload(O,Ho(kt),Cn,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ee.setValue(O,"center",z.center),Ee.setValue(O,"modelViewMatrix",z.modelViewMatrix),Ee.setValue(O,"normalMatrix",z.normalMatrix),Ee.setValue(O,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const dn=X.uniformsGroups;for(let Zn=0,Qn=dn.length;Zn<Qn;Zn++){const Vo=dn[Zn];N.update(Vo,_n),N.bind(Vo,_n)}}return _n}function dh(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function ph(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,B,W){Bt.get(E.texture).__webglTexture=B,Bt.get(E.depthTexture).__webglTexture=W;const X=Bt.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const W=Bt.get(E);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,W=0){T=E,A=B,S=W;let X=!0,z=null,at=!1,gt=!1;if(E){const Ct=Bt.get(E);if(Ct.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(O.FRAMEBUFFER,null),X=!1;else if(Ct.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Ct.__hasExternalTextures)P.rebindTextures(E,Bt.get(E.texture).__webglTexture,Bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Pt=E.depthTexture;if(Ct.__boundDepthTexture!==Pt){if(Pt!==null&&Bt.has(Pt)&&(E.width!==Pt.image.width||E.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}const jt=E.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(gt=!0);const Jt=Bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Jt[B])?z=Jt[B][W]:z=Jt[B],at=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?z=Bt.get(E).__webglMultisampledFramebuffer:Array.isArray(Jt)?z=Jt[W]:z=Jt,R.copy(E.viewport),I.copy(E.scissor),D=E.scissorTest}else R.copy(pt).multiplyScalar(k).floor(),I.copy(Mt).multiplyScalar(k).floor(),D=ne;if(Dt.bindFramebuffer(O.FRAMEBUFFER,z)&&X&&Dt.drawBuffers(E,z),Dt.viewport(R),Dt.scissor(I),Dt.setScissorTest(D),at){const Ct=Bt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ct.__webglTexture,W)}else if(gt){const Ct=Bt.get(E.texture),jt=B||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.__webglTexture,W||0,jt)}x=-1},this.readRenderTargetPixels=function(E,B,W,X,z,at,gt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(Rt=Rt[gt]),Rt){Dt.bindFramebuffer(O.FRAMEBUFFER,Rt);try{const Ct=E.texture,jt=Ct.format,Jt=Ct.type;if(!Kt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&W>=0&&W<=E.height-z&&O.readPixels(B,W,X,z,Qt.convert(jt),Qt.convert(Jt),at)}finally{const Ct=T!==null?Bt.get(T).__webglFramebuffer:null;Dt.bindFramebuffer(O.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,B,W,X,z,at,gt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(Rt=Rt[gt]),Rt){const Ct=E.texture,jt=Ct.format,Jt=Ct.type;if(!Kt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-X&&W>=0&&W<=E.height-z){Dt.bindFramebuffer(O.FRAMEBUFFER,Rt);const Pt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Pt),O.bufferData(O.PIXEL_PACK_BUFFER,at.byteLength,O.STREAM_READ),O.readPixels(B,W,X,z,Qt.convert(jt),Qt.convert(Jt),0);const fe=T!==null?Bt.get(T).__webglFramebuffer:null;Dt.bindFramebuffer(O.FRAMEBUFFER,fe);const we=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await fu(O,we,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Pt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,at),O.deleteBuffer(Pt),O.deleteSync(we),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,W=0){E.isTexture!==!0&&(Ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-W),z=Math.floor(E.image.width*X),at=Math.floor(E.image.height*X),gt=B!==null?B.x:0,Rt=B!==null?B.y:0;P.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,gt,Rt,z,at),Dt.unbindTexture()},this.copyTextureToTexture=function(E,B,W=null,X=null,z=0){E.isTexture!==!0&&(Ts("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],B=arguments[2],z=arguments[3]||0,W=null);let at,gt,Rt,Ct,jt,Jt,Pt,fe,we;const Te=E.isCompressedTexture?E.mipmaps[z]:E.image;W!==null?(at=W.max.x-W.min.x,gt=W.max.y-W.min.y,Rt=W.isBox3?W.max.z-W.min.z:1,Ct=W.min.x,jt=W.min.y,Jt=W.isBox3?W.min.z:0):(at=Te.width,gt=Te.height,Rt=Te.depth||1,Ct=0,jt=0,Jt=0),X!==null?(Pt=X.x,fe=X.y,we=X.z):(Pt=0,fe=0,we=0);const Qe=Qt.convert(B.format),pe=Qt.convert(B.type);let kt;B.isData3DTexture?(P.setTexture3D(B,0),kt=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),kt=O.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),kt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);const Nn=O.getParameter(O.UNPACK_ROW_LENGTH),me=O.getParameter(O.UNPACK_IMAGE_HEIGHT),_n=O.getParameter(O.UNPACK_SKIP_PIXELS),Ii=O.getParameter(O.UNPACK_SKIP_ROWS),an=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Te.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Te.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ct),O.pixelStorei(O.UNPACK_SKIP_ROWS,jt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Jt);const gs=E.isDataArrayTexture||E.isData3DTexture,Ee=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Cn=Bt.get(E),vs=Bt.get(B),dn=Bt.get(Cn.__renderTarget),Zn=Bt.get(vs.__renderTarget);Dt.bindFramebuffer(O.READ_FRAMEBUFFER,dn.__webglFramebuffer),Dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Qn=0;Qn<Rt;Qn++)gs&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(E).__webglTexture,z,Jt+Qn),E.isDepthTexture?(Ee&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(B).__webglTexture,z,we+Qn),O.blitFramebuffer(Ct,jt,at,gt,Pt,fe,at,gt,O.DEPTH_BUFFER_BIT,O.NEAREST)):Ee?O.copyTexSubImage3D(kt,z,Pt,fe,we+Qn,Ct,jt,at,gt):O.copyTexSubImage2D(kt,z,Pt,fe,we+Qn,Ct,jt,at,gt);Dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ee?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(kt,z,Pt,fe,we,at,gt,Rt,Qe,pe,Te.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(kt,z,Pt,fe,we,at,gt,Rt,Qe,Te.data):O.texSubImage3D(kt,z,Pt,fe,we,at,gt,Rt,Qe,pe,Te):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,z,Pt,fe,at,gt,Qe,pe,Te.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,z,Pt,fe,Te.width,Te.height,Qe,Te.data):O.texSubImage2D(O.TEXTURE_2D,z,Pt,fe,at,gt,Qe,pe,Te);O.pixelStorei(O.UNPACK_ROW_LENGTH,Nn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me),O.pixelStorei(O.UNPACK_SKIP_PIXELS,_n),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ii),O.pixelStorei(O.UNPACK_SKIP_IMAGES,an),z===0&&B.generateMipmaps&&O.generateMipmap(kt),Dt.unbindTexture()},this.copyTextureToTexture3D=function(E,B,W=null,X=null,z=0){return E.isTexture!==!0&&(Ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],B=arguments[3],z=arguments[4]||0),Ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,W,X,z)},this.initRenderTarget=function(E){Bt.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),Dt.unbindTexture()},this.resetState=function(){A=0,S=0,T=null,Dt.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}class Pa{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new At(t),this.near=e,this.far=n}clone(){return new Pa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class qc extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Tm extends Ye{constructor(t=null,e=1,n=1,s,a,r,o,c,l=un,h=un,u,f){super(null,r,o,c,l,h,s,a,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class es extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const qi=new ce,Vl=new ce,la=[],Wl=new Li,Em=new ce,bs=new ft,Ss=new Fs;class Us extends ft{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Em)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),Wl.copy(t.boundingBox).applyMatrix4(qi),this.boundingBox.union(Wl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),Ss.copy(t.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,qi),Vl.multiplyMatrices(n,qi),bs.matrixWorld=Vl,bs.raycast(t,la);for(let r=0,o=la.length;r<o;r++){const c=la[r];c.instanceId=a,c.object=this,e.push(c)}la.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tm(new Float32Array(s*this.count),s,this.count,mo,In));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=s*t;a[c]=o,a.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Kc extends Ye{constructor(t,e,n,s,a,r,o,c,l){super(t,e,n,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(s),e.push(a),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(a-1);const h=n[s],f=n[s+1]-h,p=(r-h)/f;return(s+p)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),c=e||(r.isVector2?new lt:new L);return c.copy(o).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],a=[],r=[],o=new L,c=new ce;for(let p=0;p<=t;p++){const v=p/t;s[p]=this.getTangentAt(v,new L)}a[0]=new L,r[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let p=1;p<=t;p++){if(a[p]=a[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Be(s[p-1].dot(s[p]),-1,1));a[p].applyMatrix4(c.makeRotationAxis(o,v))}r[p].crossVectors(s[p],a[p])}if(e===!0){let p=Math.acos(Be(a[0].dot(a[t]),-1,1));p/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(p=-p);for(let v=1;v<=t;v++)a[v].applyMatrix4(c.makeRotationAxis(s[v],p*v)),r[v].crossVectors(s[v],a[v])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class So extends kn{constructor(t=0,e=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new lt){const n=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+t*a;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Am extends So{constructor(t,e,n,s,a,r){super(t,e,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function wo(){let i=0,t=0,e=0,n=0;function s(a,r,o,c){i=a,t=o,e=-3*a+3*r-2*o-c,n=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,h,u){let f=(r-a)/l-(o-a)/(l+h)+(o-r)/h,p=(o-r)/h-(c-r)/(h+u)+(c-o)/u;f*=h,p*=h,s(r,o,f,p)},calc:function(a){const r=a*a,o=r*a;return i+t*a+e*r+n*o}}}const ca=new L,or=new wo,lr=new wo,cr=new wo;class $c extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%a]:(ca.subVectors(s[0],s[1]).add(s[0]),l=ca);const u=s[o%a],f=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(ca.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=ca),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(u),p),d=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);d<1e-4&&(d=1),v<1e-4&&(v=d),m<1e-4&&(m=d),or.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,v,d,m),lr.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,v,d,m),cr.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,v,d,m)}else this.curveType==="catmullrom"&&(or.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),lr.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),cr.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(or.calc(c),lr.calc(c),cr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Xl(i,t,e,n,s){const a=(n-t)*.5,r=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+a+r)*c+(-3*e+3*n-2*a-r)*o+a*i+e}function Rm(i,t){const e=1-i;return e*e*t}function Cm(i,t){return 2*(1-i)*i*t}function Pm(i,t){return i*i*t}function Ps(i,t,e,n){return Rm(i,t)+Cm(i,e)+Pm(i,n)}function Lm(i,t){const e=1-i;return e*e*e*t}function Dm(i,t){const e=1-i;return 3*e*e*i*t}function Im(i,t){return 3*(1-i)*i*i*t}function km(i,t){return i*i*i*t}function Ls(i,t,e,n,s){return Lm(i,t)+Dm(i,e)+Im(i,n)+km(i,s)}class Jc extends kn{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Ls(t,s.x,a.x,r.x,o.x),Ls(t,s.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Um extends kn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Ls(t,s.x,a.x,r.x,o.x),Ls(t,s.y,a.y,r.y,o.y),Ls(t,s.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zc extends kn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nm extends kn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qc extends kn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(Ps(t,s.x,a.x,r.x),Ps(t,s.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class th extends kn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(Ps(t,s.x,a.x,r.x),Ps(t,s.y,a.y,r.y),Ps(t,s.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eh extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const n=e,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(Xl(o,c.x,l.x,h.x,u.x),Xl(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new lt().fromArray(s))}return this}}var io=Object.freeze({__proto__:null,ArcCurve:Am,CatmullRomCurve3:$c,CubicBezierCurve:Jc,CubicBezierCurve3:Um,EllipseCurve:So,LineCurve:Zc,LineCurve3:Nm,QuadraticBezierCurve:Qc,QuadraticBezierCurve3:th,SplineCurve:eh});class Fm extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new io[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=n){const r=s[a]-n,o=this.curves[a],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new io[s.type]().fromJSON(s))}return this}}class Om extends Fm{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Zc(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const a=new Qc(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,a,r){const o=new Jc(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new eh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,a,r){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,a,r),this}absarc(t,e,n,s,a,r){return this.absellipse(t,e,n,n,s,a,r),this}ellipse(t,e,n,s,a,r,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,a,r,o,c),this}absellipse(t,e,n,s,a,r,o,c){const l=new So(t,e,n,s,a,r,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class To extends ze{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Be(s,0,Math.PI*2);const a=[],r=[],o=[],c=[],l=[],h=1/e,u=new L,f=new lt,p=new L,v=new L,d=new L;let m=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(d.x,d.y,d.z);break;default:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,p.x=g*1,p.y=-m,p.z=g*0,v.copy(p),p.x+=d.x,p.y+=d.y,p.z+=d.z,p.normalize(),c.push(p.x,p.y,p.z),d.copy(v)}for(let M=0;M<=e;M++){const b=n+M*h*s,y=Math.sin(b),C=Math.cos(b);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*y,u.y=t[A].y,u.z=t[A].x*C,r.push(u.x,u.y,u.z),f.x=M/e,f.y=A/(t.length-1),o.push(f.x,f.y);const S=c[3*A+0]*y,T=c[3*A+1],x=c[3*A+0]*C;l.push(S,T,x)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){const y=b+M*t.length,C=y,A=y+t.length,S=y+t.length+1,T=y+1;a.push(C,A,T),a.push(S,T,A)}this.setIndex(a),this.setAttribute("position",new re(r,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new To(t.points,t.segments,t.phiStart,t.phiLength)}}class Eo extends To{constructor(t=1,e=1,n=4,s=8){const a=new Om;a.absarc(0,-e/2,t,Math.PI*1.5,0),a.absarc(0,e/2,t,0,Math.PI*.5),super(a.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Eo(t.radius,t.length,t.capSegments,t.radialSegments)}}class xn extends ze{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],f=[],p=[];let v=0;const d=[],m=n/2;let g=0;M(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(p,2));function M(){const y=new L,C=new L;let A=0;const S=(e-t)/n;for(let T=0;T<=a;T++){const x=[],_=T/a,R=_*(e-t)+t;for(let I=0;I<=s;I++){const D=I/s,V=D*c+o,H=Math.sin(V),U=Math.cos(V);C.x=R*H,C.y=-_*n+m,C.z=R*U,u.push(C.x,C.y,C.z),y.set(H,S,U).normalize(),f.push(y.x,y.y,y.z),p.push(D,1-_),x.push(v++)}d.push(x)}for(let T=0;T<s;T++)for(let x=0;x<a;x++){const _=d[x][T],R=d[x+1][T],I=d[x+1][T+1],D=d[x][T+1];(t>0||x!==0)&&(h.push(_,R,D),A+=3),(e>0||x!==a-1)&&(h.push(R,I,D),A+=3)}l.addGroup(g,A,0),g+=A}function b(y){const C=v,A=new lt,S=new L;let T=0;const x=y===!0?t:e,_=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*_,0),f.push(0,_,0),p.push(.5,.5),v++;const R=v;for(let I=0;I<=s;I++){const V=I/s*c+o,H=Math.cos(V),U=Math.sin(V);S.x=x*U,S.y=m*_,S.z=x*H,u.push(S.x,S.y,S.z),f.push(0,_,0),A.x=H*.5+.5,A.y=U*.5*_+.5,p.push(A.x,A.y),v++}for(let I=0;I<s;I++){const D=C+I,V=R+I;y===!0?h.push(V,V+1,D):h.push(V+1,V,D),T+=3}l.addGroup(g,T,y===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ls extends xn{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new ls(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ao extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],r=[];o(s),l(n),h(),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(a.slice(),3)),this.setAttribute("uv",new re(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const b=new L,y=new L,C=new L;for(let A=0;A<e.length;A+=3)p(e[A+0],b),p(e[A+1],y),p(e[A+2],C),c(b,y,C,M)}function c(M,b,y,C){const A=C+1,S=[];for(let T=0;T<=A;T++){S[T]=[];const x=M.clone().lerp(y,T/A),_=b.clone().lerp(y,T/A),R=A-T;for(let I=0;I<=R;I++)I===0&&T===A?S[T][I]=x:S[T][I]=x.clone().lerp(_,I/R)}for(let T=0;T<A;T++)for(let x=0;x<2*(A-T)-1;x++){const _=Math.floor(x/2);x%2===0?(f(S[T][_+1]),f(S[T+1][_]),f(S[T][_])):(f(S[T][_+1]),f(S[T+1][_+1]),f(S[T+1][_]))}}function l(M){const b=new L;for(let y=0;y<a.length;y+=3)b.x=a[y+0],b.y=a[y+1],b.z=a[y+2],b.normalize().multiplyScalar(M),a[y+0]=b.x,a[y+1]=b.y,a[y+2]=b.z}function h(){const M=new L;for(let b=0;b<a.length;b+=3){M.x=a[b+0],M.y=a[b+1],M.z=a[b+2];const y=m(M)/2/Math.PI+.5,C=g(M)/Math.PI+.5;r.push(y,1-C)}v(),u()}function u(){for(let M=0;M<r.length;M+=6){const b=r[M+0],y=r[M+2],C=r[M+4],A=Math.max(b,y,C),S=Math.min(b,y,C);A>.9&&S<.1&&(b<.2&&(r[M+0]+=1),y<.2&&(r[M+2]+=1),C<.2&&(r[M+4]+=1))}}function f(M){a.push(M.x,M.y,M.z)}function p(M,b){const y=M*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function v(){const M=new L,b=new L,y=new L,C=new L,A=new lt,S=new lt,T=new lt;for(let x=0,_=0;x<a.length;x+=9,_+=6){M.set(a[x+0],a[x+1],a[x+2]),b.set(a[x+3],a[x+4],a[x+5]),y.set(a[x+6],a[x+7],a[x+8]),A.set(r[_+0],r[_+1]),S.set(r[_+2],r[_+3]),T.set(r[_+4],r[_+5]),C.copy(M).add(b).add(y).divideScalar(3);const R=m(C);d(A,_+0,M,R),d(S,_+2,b,R),d(T,_+4,y,R)}}function d(M,b,y,C){C<0&&M.x===1&&(r[b]=M.x-1),y.x===0&&y.z===0&&(r[b]=C/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ao(t.vertices,t.indices,t.radius,t.details)}}class Ro extends Ao{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ro(t.radius,t.detail)}}class Co extends ze{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,p=new L,v=new lt;for(let d=0;d<=s;d++){for(let m=0;m<=n;m++){const g=a+m/n*r;p.x=u*Math.cos(g),p.y=u*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),v.x=(p.x/e+1)/2,v.y=(p.y/e+1)/2,h.push(v.x,v.y)}u+=f}for(let d=0;d<s;d++){const m=d*(n+1);for(let g=0;g<n;g++){const M=g+m,b=M,y=M+n+1,C=M+n+2,A=M+1;o.push(b,y,A),o.push(y,C,A)}}this.setIndex(o),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ze extends ze{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],u=new L,f=new L,p=[],v=[],d=[],m=[];for(let g=0;g<=n;g++){const M=[],b=g/n;let y=0;g===0&&r===0?y=.5/e:g===n&&c===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){const A=C/e;u.x=-t*Math.cos(s+A*a)*Math.sin(r+b*o),u.y=t*Math.cos(r+b*o),u.z=t*Math.sin(s+A*a)*Math.sin(r+b*o),v.push(u.x,u.y,u.z),f.copy(u).normalize(),d.push(f.x,f.y,f.z),m.push(A+y,1-b),M.push(l++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){const b=h[g][M+1],y=h[g][M],C=h[g+1][M],A=h[g+1][M+1];(g!==0||r>0)&&p.push(b,y,A),(g!==n-1||c<Math.PI)&&p.push(y,C,A)}this.setIndex(p),this.setAttribute("position",new re(v,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ti extends ze{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const r=[],o=[],c=[],l=[],h=new L,u=new L,f=new L;for(let p=0;p<=n;p++)for(let v=0;v<=s;v++){const d=v/s*a,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(d),u.y=(t+e*Math.cos(m))*Math.sin(d),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(d),h.y=t*Math.sin(d),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(v/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=s;v++){const d=(s+1)*p+v-1,m=(s+1)*(p-1)+v-1,g=(s+1)*(p-1)+v,M=(s+1)*p+v;r.push(d,m,M),r.push(m,g,M)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Po extends ze{constructor(t=new th(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new L,c=new L,l=new lt;let h=new L;const u=[],f=[],p=[],v=[];d(),this.setIndex(v),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(p,2));function d(){for(let b=0;b<e;b++)m(b);m(a===!1?e:0),M(),g()}function m(b){h=t.getPointAt(b/e,h);const y=r.normals[b],C=r.binormals[b];for(let A=0;A<=s;A++){const S=A/s*Math.PI*2,T=Math.sin(S),x=-Math.cos(S);c.x=x*y.x+T*C.x,c.y=x*y.y+T*C.y,c.z=x*y.z+T*C.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){const C=(s+1)*(b-1)+(y-1),A=(s+1)*b+(y-1),S=(s+1)*b+y,T=(s+1)*(b-1)+y;v.push(C,A,T),v.push(A,S,T)}}function M(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)l.x=b/e,l.y=y/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Po(new io[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Bm extends De{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class ge extends Os{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Lo extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class nh extends Lo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const hr=new ce,jl=new L,Yl=new L;class ih{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(jl),Yl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yl),e.updateMatrixWorld(),hr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ql=new ce,ws=new L,ur=new L;class zm extends ih{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),ws.setFromMatrixPosition(t.matrixWorld),n.position.copy(ws),ur.copy(n.position),ur.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ur),n.updateMatrixWorld(),s.makeTranslation(-ws.x,-ws.y,-ws.z),ql.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql)}}class sh extends Lo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Hm extends ih{constructor(){super(new Mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sa extends Lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Hm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Gm extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Vm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Kl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Kl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Kl(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lo);const ah={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ms{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Wm=new Mo(-1,1,1,-1,0,1);class Xm extends ze{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}}const jm=new Xm;class Do{constructor(t){this._mesh=new ft(jm,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Wm)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Ym extends ms{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof De?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ks.clone(t.uniforms),this.material=new De({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Do(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class $l extends ms{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class qm extends ms{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Km{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new lt);this._width=n.width,this._height=n.height,e=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ym(ah),this.copyPass.material.blending=jn,this.clock=new Vm}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,a=this.passes.length;s<a;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}$l!==void 0&&(r instanceof $l?n=!0:r instanceof qm&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $m extends ms{constructor(t,e,n=null,s=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new At}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const Jm={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new At(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class cs extends ms{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new lt(t.x,t.y):new lt(256,256),this.clearColor=new At(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(a,r,{type:Yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Rn(a,r,{type:Yn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new Rn(a,r,{type:Yn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),a=Math.round(a/2),r=Math.round(r/2)}const o=Jm;this.highPassUniforms=ks.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new De({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new lt(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=ah;this.copyUniforms=ks.clone(h.uniforms),this.blendMaterial=new De({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Kn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new At,this.oldClearAlpha=1,this.basic=new _e,this.fsQuad=new Do(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,s),this.renderTargetsVertical[a].setSize(n,s),this.separableBlurMaterials[a].uniforms.invSize.value=new lt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=cs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=cs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new De({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new De({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}cs.BlurDirectionX=new lt(1,0);cs.BlurDirectionY=new lt(0,1);const Zm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Qm extends ms{constructor(){super();const t=Zm;this.uniforms=ks.clone(t.uniforms),this.material=new Bm({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Do(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const rh="taht-istanbul-settings-v1";function tg(){return/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&window.innerWidth<1400?1:2}const rt={quality:tg(),fps:60,dynamicRes:!0,music:.15,sfx:1,voices:!0,clock:.3,heart:.2,voiceVol:.85,audioV:2,devMode:new URLSearchParams(location.search).has("dev"),shake:!0,username:"",selectedChar:"riza",costume:0};try{const i=JSON.parse(localStorage.getItem(rh)||"{}");i.audioV!==2&&(delete i.music,delete i.sfx),Object.assign(rt,i),rt.audioV=2}catch{}new URLSearchParams(location.search).has("dev")&&(rt.devMode=!0);const Jl=new URLSearchParams(location.search).get("q");Jl!==null&&(rt.quality=Math.max(0,Math.min(3,+Jl)));function Ki(){try{localStorage.setItem(rh,JSON.stringify(rt))}catch{}}const eg=["Düşük","Orta","Yüksek","Ultra"],fr=()=>"ontouchstart"in window||navigator.maxTouchPoints>0;class ng{constructor(t){this.canvas=t,this.composer=null,this.bloom=null,this.renderPass=null,this.scale=1,this.maxScale=1,this.frameTimes=[],this.lastAdjust=0,this.gl=new wm({canvas:t,antialias:rt.quality>=2,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.gl.outputColorSpace=$e,this.gl.toneMapping=ho,this.gl.toneMappingExposure=.95,this.gl.shadowMap.enabled=rt.quality>=1,this.gl.shadowMap.type=rt.quality>=2?dc:co,this.applyQuality()}applyQuality(){const t=window.devicePixelRatio||1,e=[1,1.5,2,2.5];this.maxScale=Math.min(t,e[rt.quality]),rt.quality===0&&(this.maxScale=Math.min(t,.85)),this.scale=this.maxScale,this.gl.shadowMap.enabled=rt.quality>=1,this.resize()}setupComposer(t,e){if(this.composer?.dispose(),this.composer=null,this.bloom=null,rt.quality<2)return;const n=this.gl.getSize(new lt);this.composer=new Km(this.gl),this.renderPass=new $m(t,e),this.composer.addPass(this.renderPass),this.bloom=new cs(new lt(n.x/2,n.y/2),rt.quality>=3?.55:.45,.45,.92),this.composer.addPass(this.bloom),this.composer.addPass(new Qm),this.composer.setPixelRatio(this.scale),this.composer.setSize(n.x,n.y)}resize(){const t=window.innerWidth,e=window.innerHeight;this.gl.setPixelRatio(this.scale),this.gl.setSize(t,e,!1),this.composer&&(this.composer.setPixelRatio(this.scale),this.composer.setSize(t,e))}trackFrame(t,e){if(!rt.dynamicRes||(this.frameTimes.push(t),this.frameTimes.length>40&&this.frameTimes.shift(),e-this.lastAdjust<1500||this.frameTimes.length<40))return;const n=this.frameTimes.reduce((r,o)=>r+o,0)/this.frameTimes.length,s=1e3/rt.fps;let a=this.scale;n>s*1.25?a=Math.max(.5,this.scale*.85):n<s*.8&&this.scale<this.maxScale&&(a=Math.min(this.maxScale,this.scale*1.1)),Math.abs(a-this.scale)>.02&&(this.scale=a,this.resize(),this.lastAdjust=e,this.frameTimes.length=0)}render(t,e){this.composer?(this.renderPass&&(this.renderPass.scene=t,this.renderPass.camera=e),this.composer.render()):this.gl.render(t,e)}}class ig{constructor(t){this.hemi=new nh(9074896,3811384,1.1),t.add(this.hemi),this.sun=new Sa(16758928,2),this.sun.position.set(-30,60,50),this.sun.castShadow=rt.quality>=1;const e=[512,1024,2048,4096][rt.quality];this.sun.shadow.mapSize.set(e,e),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,t.add(this.sun,this.sun.target),this.rim=new Sa(16740512,.9),this.rim.position.set(40,20,-40),t.add(this.rim)}follow(t,e,n,s){const a=this.sun;a.target.position.set(t,e,0),a.position.set(t-30,e+55,55);const r=a.shadow.camera,o=Math.max(n,s)*1.25+4;r.left=-o,r.right=o,r.top=o,r.bottom=-o,r.near=1,r.far=200,r.updateProjectionMatrix()}}class Di{constructor(t=12345){this.s=t>>>0||1}next(){let t=this.s+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)]}chance(t){return this.next()<t}}const Le=(i,t,e)=>i<t?t:i>e?e:i,Ji=(i,t,e)=>i+(t-i)*e,dr=(i,t,e,n)=>Ji(i,t,1-Math.exp(-e*n)),sg="taht-istanbul-audio",Ri="tracks";function Io(){return new Promise((i,t)=>{if(!("indexedDB"in window)){t(new Error("no idb"));return}const e=indexedDB.open(sg,1);e.onupgradeneeded=()=>e.result.createObjectStore(Ri),e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)})}async function ag(i){try{const t=await Io();return await new Promise(e=>{const n=t.transaction(Ri,"readonly").objectStore(Ri).get(i);n.onsuccess=()=>e(n.result&&n.result.data?n.result:null),n.onerror=()=>e(null)})}catch{return null}}async function rg(i,t,e){try{const n=await Io();return await new Promise(s=>{const a=n.transaction(Ri,"readwrite");a.objectStore(Ri).put({data:t,name:e},i),a.oncomplete=()=>s(!0),a.onerror=()=>s(!1),a.onabort=()=>s(!1)})}catch{return!1}}async function og(i){try{const t=await Io();await new Promise(e=>{const n=t.transaction(Ri,"readwrite");n.objectStore(Ri).delete(i),n.oncomplete=()=>e(),n.onerror=()=>e()})}catch{}}class lg{constructor(){this.ctx=null,this.jet=null,this.windBed=null,this.mode="off",this.nextNote=0,this.step=0,this.bar=0,this.timer=null,this.rng=new Di(99),this.melody=[],this.paused=!1,this.tracks={menu:{url:"audio/menu.mp3",buf:null,state:"idle",custom:null},match:{url:"audio/match-ambient.mp3",buf:null,state:"idle",custom:null}},this.filePlayer=null,this.amb=null,this.voices=[]}trackInfo(t){const e=this.tracks[t];return{custom:e.custom,state:e.state}}decode(t){const e=this.ctx;return new Promise((n,s)=>{const a=e.decodeAudioData(t,n,s);a&&typeof a.then=="function"&&a.then(n,s)})}async setCustomTrack(t,e){if(this.unlock(),!this.ctx)return!1;const n=await e.arrayBuffer();let s;try{s=await this.decode(n.slice(0))}catch{return!1}await rg(t,n,e.name);const a=this.tracks[t];return a.buf=s,a.state="ready",a.custom=e.name,this.restartFileMusic(),!0}async resetCustomTrack(t){await og(t);const e=this.tracks[t];e.custom=null,e.buf=null,e.state="idle",this.loadTrack(t),this.restartFileMusic()}restartFileMusic(){if(this.filePlayer){const t=this.filePlayer.key;this.filePlayer.key="_"+t}this.refreshFileMusic()}unlock(){if(this.ctx){this.ctx.state!=="running"&&!this.paused&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.connect(e.destination);const n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,n.connect(this.master);const s=()=>{const o=e.createGain();return o.connect(n),o};this.sfxBus=s(),this.musicBus=s(),this.clockBus=s(),this.heartBus=s(),this.voiceBus=s(),this.synthBus=e.createGain(),this.synthBus.gain.value=2.2,this.synthBus.connect(this.musicBus),this.noiseBuf=e.createBuffer(1,e.sampleRate*2,e.sampleRate);const a=this.noiseBuf.getChannelData(0);for(let o=0;o<a.length;o++)a[o]=Math.random()*2-1;try{const o=e.createBufferSource();o.buffer=e.createBuffer(1,1,22050),o.connect(e.destination),o.start(0)}catch{}e.state!=="running"&&e.resume().catch(()=>{}),this.applyVolumes(),this.timer=window.setInterval(()=>this.schedule(),50);for(const o of Object.keys(this.tracks))this.loadTrack(o);const r=this.mode;this.mode="off",this.setMusic(r)}get running(){return!!this.ctx&&this.ctx.state==="running"}applyVolumes(){if(!this.ctx)return;const t=this.ctx.currentTime;this.sfxBus.gain.setTargetAtTime(rt.sfx,t,.02),this.musicBus.gain.setTargetAtTime(rt.music,t,.02),this.clockBus.gain.setTargetAtTime(rt.clock,t,.02),this.heartBus.gain.setTargetAtTime(rt.heart,t,.02),this.voiceBus.gain.setTargetAtTime(rt.voiceVol,t,.02)}setPaused(t){if(this.paused=t,!!this.ctx&&(t?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}),t))try{window.speechSynthesis?.cancel()}catch{}}loadTrack(t){const e=this.tracks[t];!this.ctx||e.state!=="idle"||(e.state="loading",ag(t).then(async n=>{if(n)try{const a=await this.decode(n.data.slice(0));return e.custom=n.name,a}catch{}const s=await fetch(e.url);if(!s.ok)throw new Error(String(s.status));return this.decode(await s.arrayBuffer())}).then(n=>{e.state==="loading"&&(e.buf=n,e.state="ready",this.refreshFileMusic())}).catch(()=>{e.state==="loading"&&(e.state="failed",this.refreshFileMusic())}))}wantedTrack(){const t=this.mode;return t==="menu"?"menu":t==="battle"||t==="tense"?"match":null}synthActive(){const t=this.wantedTrack();return t?this.tracks[t].state==="failed":this.mode!=="off"}refreshFileMusic(){const t=this.ctx;if(!t)return;const e=this.wantedTrack(),n=e?this.tracks[e]:null;if(this.filePlayer&&this.filePlayer.key===e)return;const s=t.currentTime;if(this.filePlayer){const o=this.filePlayer;this.filePlayer=null,o.g.gain.cancelScheduledValues(s),o.g.gain.setValueAtTime(o.g.gain.value,s),o.g.gain.linearRampToValueAtTime(0,s+1.2);try{o.src.stop(s+1.3)}catch{}}if(!e||!n||n.state!=="ready"||!n.buf)return;const a=t.createBufferSource();a.buffer=n.buf,a.loop=!0;const r=t.createGain();r.gain.setValueAtTime(0,s),r.gain.linearRampToValueAtTime(1,s+1.5),a.connect(r).connect(this.musicBus),a.start(s),this.filePlayer={key:e,src:a,g:r}}setSuddenDeathAmbience(t){const e=this.ctx;if(!e)return;const n=e.currentTime;if(!t){if(!this.amb)return;const r=this.amb;this.amb=null,r.g.gain.cancelScheduledValues(n),r.g.gain.setValueAtTime(r.g.gain.value,n),r.g.gain.linearRampToValueAtTime(0,n+1.5);for(const o of r.nodes)try{o.stop(n+1.6)}catch{}return}if(this.amb)return;const s=e.createGain();s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(1,n+4),s.connect(this.sfxBus);const a=[];for(const[r,o,c,l]of[["lowpass",420,.16,.07],["bandpass",1400,.035,.11]]){const h=e.createBufferSource();h.buffer=this.noiseBuf,h.loop=!0,h.playbackRate.value=.7+Math.random()*.2;const u=e.createBiquadFilter();u.type=r,u.frequency.value=o,u.Q.value=.7;const f=e.createGain();f.gain.value=c;const p=e.createOscillator();p.frequency.value=l;const v=e.createGain();v.gain.value=c*.6,p.connect(v).connect(f.gain),h.connect(u).connect(f).connect(s),h.start(n),p.start(n),a.push(h,p)}for(const[r,o]of[[36.7,.05],[55.3,.035],[73.6,.02]]){const c=e.createOscillator();c.type="sawtooth",c.frequency.value=r,c.detune.value=Math.random()*8-4;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=160;const h=e.createGain();h.gain.value=o,c.connect(l).connect(h).connect(s),c.start(n),a.push(c)}this.amb={nodes:a,g:s,nextSiren:n+6}}distantSiren(t){const e=this.ctx,n=this.amb,s=7,a=e.createOscillator();a.type="triangle";const r=e.createOscillator();r.type="sine",a.frequency.setValueAtTime(480,t),r.frequency.setValueAtTime(482*1.5,t);for(let v=0;v<3;v++){const d=t+v*(s/3);a.frequency.linearRampToValueAtTime(760,d+s/6),a.frequency.linearRampToValueAtTime(480,d+s/3),r.frequency.linearRampToValueAtTime(1140,d+s/6),r.frequency.linearRampToValueAtTime(723,d+s/3)}const o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=1300;const c=e.createGain();c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(.045,t+1.6),c.gain.setValueAtTime(.045,t+s-2),c.gain.linearRampToValueAtTime(0,t+s);const l=e.createGain();l.gain.value=.35;const h=e.createDelay(1);h.delayTime.value=.42;const u=e.createGain();u.gain.value=.35;const f=e.createStereoPanner?e.createStereoPanner():null;a.connect(o),r.connect(l).connect(o),o.connect(c);const p=f??n.g;f&&(f.pan.value=Math.random()<.5?-.7:.7,f.connect(n.g)),c.connect(p),c.connect(h),h.connect(u).connect(h),h.connect(p),a.start(t),r.start(t),a.stop(t+s+.1),r.stop(t+s+.1)}env(t,e,n,s,a){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(s,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+a)}noise(t,e,n,s,a,r,o,c){const l=this.ctx,h=l.createBufferSource();h.buffer=this.noiseBuf,h.loop=!0;const u=l.createBiquadFilter();u.type=n,u.frequency.setValueAtTime(s,t),u.Q.value=a,c&&u.frequency.exponentialRampToValueAtTime(c,t+e);const f=l.createGain();this.env(f,t,.005,r,e),h.connect(u).connect(f).connect(o||this.sfxBus),h.start(t,Math.random()),h.stop(t+e+.1)}tone(t,e,n,s,a,r,o,c=.005){const l=this.ctx,h=l.createOscillator();h.type=e,h.frequency.setValueAtTime(n,t),h.frequency.exponentialRampToValueAtTime(Math.max(1,s),t+a);const u=l.createGain();this.env(u,t,c,r,a),h.connect(u).connect(o||this.sfxBus),h.start(t),h.stop(t+a+c+.05)}play(t,e=1,n=1){const s=this.ctx;if(!s||this.paused)return;const a=s.currentTime,r=e;switch(t){case"explosion":this.noise(a,1.1*n,"lowpass",1800,.7,.9*r,void 0,90),this.tone(a,"sine",120/n,30,.7,.9*r),this.noise(a,.08,"highpass",3e3,.5,.4*r);break;case"bigExplosion":this.noise(a,2.2,"lowpass",1400,.7,1*r,void 0,50),this.tone(a,"sine",90,22,1.4,1*r),this.tone(a+.05,"triangle",60,20,1.2,.6*r);break;case"shoot":this.noise(a,.25,"bandpass",900,1.2,.5*r,void 0,300),this.tone(a,"square",220*n,80,.15,.15*r);break;case"energy":this.tone(a,"sawtooth",300*n,1200,.25,.18*r),this.tone(a,"sine",600*n,2e3,.3,.2*r);break;case"bounce":this.tone(a,"sine",300*n,140,.12,.35*r);break;case"punch":this.noise(a,.12,"lowpass",900,1,.8*r),this.tone(a,"sine",160,50,.15,.7*r);break;case"slap":this.noise(a,.09,"highpass",1500,.8,1*r),this.noise(a,.2,"bandpass",2400,3,.4*r);break;case"jump":this.tone(a,"sine",260*n,520*n,.12,.18*r);break;case"flip":this.noise(a,.35,"bandpass",600,2,.25*r,void 0,2e3);break;case"land":this.noise(a,.08,"lowpass",500,1,.35*r);break;case"step":this.noise(a,.04,"bandpass",1200*n,2,.08*r);break;case"splash":this.noise(a,.7,"bandpass",1200,.6,.7*r,void 0,400),this.noise(a+.05,.5,"highpass",3e3,.5,.3*r);break;case"pickup":[0,.07,.14].forEach((o,c)=>this.tone(a+o,"triangle",[660,880,1320][c],[660,880,1320][c],.12,.25*r));break;case"click":this.tone(a,"square",1200,900,.03,.08*r);break;case"ui":this.tone(a,"triangle",700,1e3,.07,.15*r);break;case"tick":this.tone(a,"square",1500,1500,.025,.08*r);break;case"turn":this.tone(a,"sine",220,218,1.4,.35*r),this.tone(a,"sine",330,328,1.2,.18*r),this.tone(a,"sine",440*1.02,436,.9,.1*r);break;case"teleport":this.tone(a,"sine",200,2400,.4,.3*r),this.tone(a+.1,"triangle",2400,300,.35,.2*r);break;case"shield":this.tone(a,"sine",300,900,.5,.3*r),this.tone(a,"triangle",450,1350,.5,.15*r);break;case"heal":[0,.1,.2,.3].forEach((o,c)=>this.tone(a+o,"sine",[523,659,784,1046][c],[523,659,784,1046][c],.3,.2*r));break;case"lightning":this.noise(a,.6,"highpass",800,.3,1*r),this.tone(a,"sawtooth",80,40,.5,.4*r);break;case"gull":this.tone(a,"triangle",1800,1200,.18,.2*r),this.tone(a+.2,"triangle",1900,1100,.22,.18*r);break;case"horn":this.tone(a,"sawtooth",330,330,.5,.18*r,void 0,.02),this.tone(a,"sawtooth",415,415,.5,.15*r,void 0,.02);break;case"ferry":this.tone(a,"sawtooth",98,96,1.6,.1*r,void 0,.2),this.tone(a,"sawtooth",147,145,1.6,.07*r,void 0,.2);break;case"money":for(let o=0;o<5;o++)this.tone(a+o*.05,"triangle",1800+o*200,2400,.08,.12*r);break;case"drown":for(let o=0;o<6;o++)this.tone(a+o*.09,"sine",300+Math.random()*500,900,.07,.2*r);break;case"build":this.noise(a,.3,"lowpass",400,1,.5*r),this.tone(a,"square",110,100,.2,.15*r);break;case"freeze":this.noise(a,.6,"highpass",4e3,2,.4*r,void 0,8e3),this.tone(a,"sine",2e3,3e3,.4,.1*r);break;case"magnet":this.tone(a,"sawtooth",60,70,1.5,.15*r,void 0,.2),this.tone(a,"sine",120,140,1.5,.2*r,void 0,.2);break;case"tornado":this.noise(a,2.5,"bandpass",300,1,.6*r,void 0,900);break;case"blackhole":this.tone(a,"sine",400,30,2.5,.5*r),this.noise(a,2.5,"lowpass",300,2,.4*r,void 0,60);break;case"hurt":this.tone(a,"square",400*n,200*n,.12,.08*r);break;case"win":[0,.15,.3,.45,.7].forEach((o,c)=>this.tone(a+o,"triangle",[293,349,440,587,698][c],[293,349,440,587,698][c],.5,.25*r));break;case"lose":[0,.3,.6].forEach((o,c)=>this.tone(a+o,"sawtooth",[293,277,233][c],[293,277,220][c],.5,.12*r));break;case"siren":for(let o=0;o<6;o++)this.tone(a+o*.6,"sawtooth",600,900,.3,.25*r,void 0,.02),this.tone(a+o*.6+.3,"sawtooth",900,600,.3,.25*r,void 0,.02);break;case"chain":this.noise(a,.4,"bandpass",2e3,4,.3*r);break;case"hook":this.tone(a,"square",800,200,.12,.1*r),this.noise(a+.1,.05,"highpass",3e3,1,.5*r);break;case"crate":this.noise(a,.2,"lowpass",600,1,.6*r),this.tone(a,"sine",90,60,.2,.5*r);break;case"boing":this.tone(a,"sine",180,600,.3,.35*r),this.tone(a+.05,"sine",600,300,.2,.2*r);break;case"tea":this.tone(a,"sine",1400,1500,.15,.15*r),this.tone(a+.12,"sine",1800,1900,.2,.12*r);break}}babble(t,e=5){const n=this.ctx;if(n)for(let s=0;s<e;s++)this.tone(n.currentTime+s*.08,"triangle",(180+Math.random()*120)*t,(150+Math.random()*100)*t,.07,.14,this.voiceBus)}speak(t,e){if(!rt.voices||this.paused)return;const n=window.speechSynthesis;if(!n){this.babble(e);return}this.voices.length||(this.voices=n.getVoices());const s=this.voices.find(a=>a.lang&&a.lang.toLowerCase().startsWith("tr"));if(!s){this.babble(e);return}try{n.cancel();const a=new SpeechSynthesisUtterance(t);a.voice=s,a.lang="tr-TR",a.pitch=Math.max(.1,Math.min(2,e)),a.rate=1.08,a.volume=Math.max(0,Math.min(1,rt.voiceVol)),n.speak(a)}catch{this.babble(e)}}jetpack(t,e=1){const n=this.ctx;if(n){if(t&&!this.jet){const s=n.createBufferSource();s.buffer=this.noiseBuf,s.loop=!0;const a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=900;const r=n.createGain();r.gain.value=0,s.connect(a).connect(r).connect(this.sfxBus),s.start(),this.jet={src:s,g:r,f:a}}if(this.jet){const s=n.currentTime;if(this.jet.g.gain.setTargetAtTime(t?.35*e:0,s,.05),this.jet.f.frequency.setTargetAtTime(t?700+e*900:300,s,.05),!t){const a=this.jet;this.jet=null,setTimeout(()=>{try{a.src.stop()}catch{}},300)}}}}wind(t){const e=this.ctx;if(e){if(!this.windBed){const n=e.createBufferSource();n.buffer=this.noiseBuf,n.loop=!0;const s=e.createBiquadFilter();s.type="bandpass",s.frequency.value=400,s.Q.value=.6;const a=e.createGain();a.gain.value=0,n.connect(s).connect(a).connect(this.sfxBus),n.start(),this.windBed={g:a,f:s}}this.windBed.g.gain.setTargetAtTime(.02+Math.abs(t)*.05,e.currentTime,.8),this.windBed.f.frequency.setTargetAtTime(300+Math.abs(t)*120,e.currentTime,.8)}}setMusic(t){t!==this.mode&&(this.mode=t,this.step=0,this.bar=0,this.ctx&&(this.nextNote=this.ctx.currentTime+.1),this.melody=[],t==="victory"&&this.ctx&&this.play("win"),t==="defeat"&&this.ctx&&this.play("lose"),this.refreshFileMusic())}schedule(){const t=this.ctx;if(!t||this.paused)return;if(this.amb&&t.currentTime>=this.amb.nextSiren&&(this.distantSiren(t.currentTime+.05),this.amb.nextSiren=t.currentTime+16+Math.random()*18),this.mode==="off"||!this.synthActive()){this.nextNote=t.currentTime+.1;return}const n=60/(this.mode==="tense"?132:this.mode==="menu"?84:this.mode==="battle"?104:90)/2;for(;this.nextNote<t.currentTime+.25;)this.playStep(this.nextNote,this.step,n),this.nextNote+=n,this.step++,this.step%16===0&&this.bar++}playStep(t,e,n){const s=this.synthBus,a=[0,1,4,5,7,8,10,12,13,16,17,19],r=146.83,o=(v,d=0)=>r*Math.pow(2,(a[(v%7+7)%7]+12*(Math.floor(v/7)+d))/12),c=e%16,l=this.mode;if(l==="victory"||l==="defeat"){if(c===0&&this.bar<4){const d=(l==="victory"?[0,3,4,0]:[0,5,3,0])[this.bar%4];for(const m of[0,2,4])this.pad(t,o(d+m,0),n*15,.06,s)}return}const h=l==="tense",u=[0,6,8].includes(c)||h&&c===12,f=[2,4,10,12,14].includes(c)||h&&c%2===1&&this.rng.chance(.3);if((l!=="menu"||c%4===0)&&(u&&this.tone(t,"sine",150,55,.25,l==="menu"?.18:.35,s),f&&this.noise(t,.06,"bandpass",3200,3,l==="menu"?.06:.16,s),h&&c%2===0&&this.noise(t,.03,"highpass",7e3,1,.05,s)),c%4===0){const d=(h?[0,1,0,6]:[0,0,3,4])[this.bar%4];if(this.bass(t,o(d,-1),n*(h?1.5:3.5),s),c===0)for(const m of[0,2,4])this.pad(t,o(d+m,0),n*15,l==="menu"?.035:.025,s)}if(this.melody.length===0||e%128===0&&c===0){this.melody=[];let v=7;for(let d=0;d<32;d++)v+=this.rng.pick([-1,-1,1,1,0,-2,2]),v=Math.max(3,Math.min(12,v)),this.melody.push(this.rng.chance(l==="menu"?.45:h?.75:.6)?v:-1)}const p=this.melody[e%32];p>=0&&this.pluck(t,o(p,0),h?.09:.11,s),l==="menu"&&c===0&&this.bar%2===0&&this.ney(t,o(this.rng.pick([7,8,9,11]),0),n*7,s)}pluck(t,e,n,s){const a=this.ctx,r=a.createOscillator();r.type="sawtooth",r.frequency.value=e;const o=a.createOscillator();o.type="square",o.frequency.value=e*2.002;const c=a.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(e*8,t),c.frequency.exponentialRampToValueAtTime(e*1.5,t+.25),c.Q.value=6;const l=a.createGain();this.env(l,t,.003,n,.45);const h=a.createGain();h.gain.value=.25,r.connect(c),o.connect(h).connect(c),c.connect(l).connect(s),r.start(t),o.start(t),r.stop(t+.6),o.stop(t+.6)}bass(t,e,n,s){const a=this.ctx,r=a.createOscillator();r.type="triangle",r.frequency.value=e;const o=a.createBiquadFilter();o.type="lowpass",o.frequency.value=400;const c=a.createGain();this.env(c,t,.01,.22,n),r.connect(o).connect(c).connect(s),r.start(t),r.stop(t+n+.1)}pad(t,e,n,s,a){const r=this.ctx;for(const o of[-6,6]){const c=r.createOscillator();c.type="sawtooth",c.frequency.value=e,c.detune.value=o;const l=r.createBiquadFilter();l.type="lowpass",l.frequency.value=900;const h=r.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.linearRampToValueAtTime(s,t+n*.3),h.gain.linearRampToValueAtTime(1e-4,t+n),c.connect(l).connect(h).connect(a),c.start(t),c.stop(t+n+.1)}}ney(t,e,n,s){const a=this.ctx,r=a.createOscillator();r.type="sine",r.frequency.value=e*2;const o=a.createOscillator();o.frequency.value=5;const c=a.createGain();c.gain.value=e*.02,o.connect(c).connect(r.frequency);const l=a.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.07,t+.3),l.gain.linearRampToValueAtTime(1e-4,t+n),r.connect(l).connect(s),r.start(t),o.start(t),r.stop(t+n+.1),o.stop(t+n+.1),this.noise(t,n*.6,"bandpass",e*2,8,.02,s)}}const J=new lg,cg=[[1900,.011,.55],[2950,.007,.32],[4400,.0045,.2],[1010,.022,.35],[540,.038,.24],[265,.05,.16],[150,.03,.2]],hg=[[1430,.013,.55],[2330,.008,.3],[3650,.005,.18],[790,.028,.42],[430,.048,.3],[228,.06,.2],[128,.035,.24]];function ko(i,t,e){const s=J.ctx.createBuffer(1,Math.ceil(i*t),i),a=s.getChannelData(0);e(a,i);let r=0;for(let o=0;o<a.length;o++)r=Math.max(r,Math.abs(a[o]));if(r>0)for(let o=0;o<a.length;o++)a[o]*=.9/r;return s}function Zl(i,t){let e=t;const n=()=>(e=e*16807%2147483647)/2147483647,s=i.map(([o,c,l])=>[o*(.97+n()*.06),c*(.9+n()*.2),l*(.85+n()*.3),n()*Math.PI*2]),a=.0055+n()*.004,r=.35+n()*.2;return ko(J.ctx.sampleRate,.16,(o,c)=>{let l=0,h=0;for(let u=0;u<o.length;u++){const f=u/c;let p=0;for(const[v,d]of[[0,1],[a,r]]){const m=f-v;if(m<0)continue;const g=Math.min(1,m/3e-4);for(const[b,y,C,A]of s)p+=d*C*g*Math.exp(-m/y)*Math.sin(2*Math.PI*b*m+A);const M=Math.random()*2-1;l=.75*(l+M-h),h=M,p+=d*.35*g*Math.exp(-m/.0016)*l}o[u]=p}})}function ug(){const i=[[95,.09,.6],[210,.07,.45],[480,.04,.35],[920,.02,.25],[1650,.01,.2]],t=196,e=[[t,1.5,.5],[t*2.32,1,.28],[t*3.97,.6,.16],[t*5.44,.35,.08],[t*1.003,1.6,.25]];return ko(J.ctx.sampleRate,2.6,(n,s)=>{for(let a=0;a<n.length;a++){const r=a/s,o=Math.min(1,r/6e-4);let c=0;for(const[l,h,u]of i)c+=u*o*Math.exp(-r/h)*Math.sin(2*Math.PI*l*r);for(const[l,h,u]of e)c+=.55*u*o*Math.exp(-r/h)*Math.sin(2*Math.PI*l*r);c+=.25*o*Math.exp(-r/.003)*(Math.random()*2-1),n[a]=c}})}function fg(){const i=(t,e,n,s)=>{if(t<0)return 0;const a=n+(e-n)*Math.exp(-t/.05),r=Math.min(1,t/.006)*Math.exp(-t/.075),o=2*Math.PI*a*t;return s*r*(Math.sin(o)+.45*Math.sin(2*o)+.2*Math.sin(3*o))};return ko(J.ctx.sampleRate,.6,(t,e)=>{let n=0;for(let s=0;s<t.length;s++){const a=s/e,r=i(a,72,46,1)+i(a-.19,82,54,.7);n+=(r-n)*.25,t[s]=n}})}class dg{constructor(){this.ticks=[],this.tocks=[],this.strike=null,this.heart=null,this.live=[],this.drone=null,this.turnId=-1,this.nextB=1/0,this.beat=0,this.struck=!1,this.stats={ticks:0,hearts:0,strikes:0}}ensure(){if(this.ticks.length||!J.ctx)return!!this.ticks.length;for(let t=0;t<4;t++)this.ticks.push(Zl(cg,11+t*7)),this.tocks.push(Zl(hg,101+t*13));return this.strike=ug(),this.heart=fg(),!0}below(t){return t>10+1e-6?Math.ceil(t-1-1e-6):t>5+1e-6?Math.ceil((t-.5-1e-6)*2)/2:Math.ceil((t-1/3-1e-6)*3)/3}levelAt(t){return t>15?1:t>10?1.3:t>5?1.45:1.6}play(t,e,n,s,a=1){const r=J.ctx,o=r.createBufferSource();o.buffer=t,o.playbackRate.value=a;const c=r.createGain();c.gain.value=s,o.connect(c).connect(e),o.start(Math.max(n,r.currentTime)),this.live.push(o),o.onended=()=>{const l=this.live.indexOf(o);l>=0&&this.live.splice(l,1)}}setDrone(t){const e=J.ctx,n=e.currentTime;if(t<=0){if(!this.drone)return;const s=this.drone;this.drone=null,s.g.gain.cancelScheduledValues(n),s.g.gain.setValueAtTime(s.g.gain.value,n),s.g.gain.linearRampToValueAtTime(0,n+.4);for(const a of s.oscs)try{a.stop(n+.45)}catch{}return}if(!this.drone){const s=e.createGain();s.gain.value=0;const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=220,a.connect(s).connect(J.clockBus);const r=[55,82.4,110.3].map((o,c)=>{const l=e.createOscillator();return l.type=c?"triangle":"sawtooth",l.frequency.value=o,l.detune.value=c*3,l.connect(a),l.start(n),l});this.drone={oscs:r,g:s}}this.drone.g.gain.setTargetAtTime(t,n,.6)}stop(){for(const t of this.live)try{t.onended=null,t.stop()}catch{}this.live=[],J.ctx&&this.setDrone(0),this.nextB=1/0}update(t){const e=J.ctx;if(!e||e.state!=="running"||!this.ensure())return;if(t.turnId!==this.turnId&&(this.stop(),this.turnId=t.turnId,this.beat=0,this.struck=!1,this.nextB=Math.min(this.below(t.turnLeft+.001),10)),!t.counting){(this.live.length||this.drone)&&(this.struck?this.setDrone(0):this.stop());return}const n=t.turnLeft,s=.12;for(;this.nextB!==1/0&&this.nextB>=0&&n-s<=this.nextB+1e-6;){const a=this.nextB;if(a>1e-6&&n<a-.25){this.nextB=Math.max(0,this.below(a)),this.beat++;continue}const r=e.currentTime+Math.max(0,n-a);if(a<=1e-6){this.play(this.strike,J.clockBus,r,1.5),this.stats.strikes++,this.struck=!0,this.nextB=1/0;break}const c=this.beat%2===1?this.tocks:this.ticks,l=c[Math.random()*c.length|0];this.play(l,J.clockBus,r,this.levelAt(a)*(.92+Math.random()*.12),.985+Math.random()*.03),this.stats.ticks++,this.beat++,a<=5+1e-6&&Math.abs(a-Math.round(a))<1e-4&&(this.play(this.heart,J.heartBus,r+.02,.8+(5-a)*.08),this.stats.hearts++),this.nextB=this.below(a),this.nextB<0&&(this.nextB=0)}this.setDrone(n<=10?n>5?.07:.11:0)}}const ha=new dg,j=.25,ye=1200,vn=380,qt=ye*j,Tn=vn*j,Ci=3.2,Ln=32,Wn=26,pr=1/60,Ns=5.5,so=74;var ot=(i=>(i[i.Empty=0]="Empty",i[i.Rock=1]="Rock",i[i.Bedrock=2]="Bedrock",i[i.Brick=3]="Brick",i[i.Plaster=4]="Plaster",i[i.Stone=5]="Stone",i[i.Concrete=6]="Concrete",i[i.Wood=7]="Wood",i[i.Metal=8]="Metal",i[i.Tile=9]="Tile",i[i.Asphalt=10]="Asphalt",i[i.Ice=11]="Ice",i[i.Stair=12]="Stair",i))(ot||{});const pg=13,mg=[0,.15,1,.2,.1,.3,.35,.05,.55,.1,.25,.05,.05],As=[[1,1,1],[.95,.74,.32],[.93,.56,.6],[.86,.36,.33],[.52,.72,.48],[.66,.58,.82],[.55,.7,.86],[.92,.86,.74],[.75,.75,.78]];class gg{constructor(){this.w=ye,this.h=vn,this.mat=new Uint8Array(ye*vn),this.tint=new Uint8Array(ye*vn),this.bg=new Uint8Array(ye*vn),this.chunksX=Math.ceil(ye/Ln),this.chunksY=Math.ceil(vn/Ln),this.dirty=new Set,this.version=0,this.listeners=[]}onChange(t){this.listeners.push(t)}idx(t,e){return e*ye+t}inside(t,e){return t>=0&&e>=0&&t<ye&&e<vn}getCell(t,e){return t<0||t>=ye?ot.Empty:e<0?ot.Bedrock:e>=vn?ot.Empty:this.mat[e*ye+t]}solidCell(t,e){return this.getCell(t,e)!==ot.Empty}solidAt(t,e){return this.solidCell(Math.floor(t/j),Math.floor(e/j))}boxSolid(t,e,n,s){const a=Math.floor(t/j),r=Math.floor((n-1e-6)/j),o=Math.floor(e/j),c=Math.floor((s-1e-6)/j);for(let l=o;l<=c;l++)for(let h=a;h<=r;h++)if(this.solidCell(h,l))return!0;return!1}boxSolidChar(t,e,n,s,a){const r=Math.floor(t/j),o=Math.floor((n-1e-6)/j),c=Math.floor(e/j),l=Math.floor((s-1e-6)/j);for(let h=c;h<=l;h++)for(let u=r;u<=o;u++){const f=this.getCell(u,h);if(f!==ot.Empty&&!(f===ot.Stair&&(h+1)*j>a+1e-4))return!0}return!1}circleSolid(t,e,n){const s=Math.floor((t-n)/j),a=Math.floor((t+n)/j),r=Math.floor((e-n)/j),o=Math.floor((e+n)/j),c=n*n;for(let l=r;l<=o;l++)for(let h=s;h<=a;h++){if(!this.solidCell(h,l))continue;const u=Math.max(h*j,Math.min(t,(h+1)*j)),f=Math.max(l*j,Math.min(e,(l+1)*j));if((u-t)**2+(f-e)**2<c)return!0}return!1}normalAt(t,e,n=.75){let s=0,a=0;const r=Math.floor((t-n)/j),o=Math.floor((t+n)/j),c=Math.floor((e-n)/j),l=Math.floor((e+n)/j);for(let u=c;u<=l;u++)for(let f=r;f<=o;f++){if(!this.solidCell(f,u))continue;const p=(f+.5)*j-t,v=(u+.5)*j-e,d=Math.hypot(p,v);d>n||d<1e-5||(s-=p/d,a-=v/d)}const h=Math.hypot(s,a);return h<1e-5?[0,1]:[s/h,a/h]}raycast(t,e,n,s,a,r=j*.5){const o=Math.hypot(n,s)||1;n/=o,s/=o;for(let c=0;c<=a;c+=r)if(this.solidAt(t+n*c,e+s*c))return c;return-1}groundBelow(t,e,n=200){const s=Math.floor(t/j);let a=Math.floor(e/j);const r=Math.max(-1,a-Math.ceil(n/j));for(;a>r;a--)if(this.solidCell(s,a))return(a+1)*j;return-1/0}markDirty(t,e,n,s){const a=Math.max(0,Math.floor((t-1)/Ln)),r=Math.min(this.chunksX-1,Math.floor((n+1)/Ln)),o=Math.max(0,Math.floor((e-1)/Ln)),c=Math.min(this.chunksY-1,Math.floor((s+1)/Ln));for(let l=o;l<=c;l++)for(let h=a;h<=r;h++)this.dirty.add(l*this.chunksX+h);this.version++;for(const l of this.listeners)l(t,e,n,s)}setCell(t,e,n,s=0){if(!this.inside(t,e))return;const a=e*ye+t;this.mat[a]=n,this.tint[a]=s}fillRect(t,e,n,s,a,r=0){const o=Math.round(t/j),c=Math.round(n/j),l=Math.round(e/j),h=Math.round(s/j);for(let u=l;u<h;u++)for(let f=o;f<c;f++)this.setCell(f,u,a,r)}fillCircle(t,e,n,s,a=0){const r=Math.floor((t-n)/j),o=Math.ceil((t+n)/j),c=Math.floor((e-n)/j),l=Math.ceil((e+n)/j);for(let h=c;h<=l;h++)for(let u=r;u<=o;u++)((u+.5)*j-t)**2+((h+.5)*j-e)**2<=n*n&&this.setCell(u,h,s,a)}fillPoly(t,e,n=0){let s=1/0,a=-1/0,r=1/0,o=-1/0;for(const[c,l]of t)s=Math.min(s,c),a=Math.max(a,c),r=Math.min(r,l),o=Math.max(o,l);for(let c=Math.floor(r/j);c<=Math.ceil(o/j);c++)for(let l=Math.floor(s/j);l<=Math.ceil(a/j);l++){const h=(l+.5)*j,u=(c+.5)*j;let f=!1;for(let p=0,v=t.length-1;p<t.length;v=p++){const[d,m]=t[p],[g,M]=t[v];m>u!=M>u&&h<(g-d)*(u-m)/(M-m)+d&&(f=!f)}f&&this.setCell(l,c,e,n)}}clearRect(t,e,n,s){this.fillRect(t,e,n,s,ot.Empty)}bgRect(t,e,n,s,a){const r=Math.round(t/j),o=Math.round(n/j),c=Math.round(e/j),l=Math.round(s/j);for(let h=c;h<l;h++)for(let u=r;u<o;u++)this.inside(u,h)&&(this.bg[h*ye+u]=a+1)}carveCircle(t,e,n,s=.55){const a={removed:0,byMat:new Array(16).fill(0),falling:[]};if(n<=0)return a;const r=Math.max(0,Math.floor((t-n)/j)),o=Math.min(ye-1,Math.ceil((t+n)/j)),c=Math.max(0,Math.floor((e-n)/j)),l=Math.min(vn-1,Math.ceil((e+n)/j)),h=n*s;for(let u=c;u<=l;u++)for(let f=r;f<=o;f++){const p=u*ye+f,v=Math.hypot((f+.5)*j-t,(u+.5)*j-e),d=this.mat[p];if(d!==ot.Empty){const m=mg[d];m<1&&v<=n*(1-m*.6)&&(this.mat[p]=0,a.removed++,a.byMat[d]++)}v<=h&&this.bg[p]&&(this.bg[p]=0)}return a.removed>0?(this.detachFloating(t,e,n,a),this.markDirty(r,c,o,l)):h>0&&this.markDirty(r,c,o,l),a}detachFloating(t,e,n,s){const a=Math.ceil(n*2.5/j)+14,r=Math.max(0,Math.floor(t/j)-a),o=Math.min(ye-1,Math.floor(t/j)+a),c=Math.max(0,Math.floor(e/j)-a),l=Math.min(vn-1,Math.floor(e/j)+a),h=o-r+1,u=l-c+1,f=new Int32Array(h*u),p=[];let v=1,d=ye,m=vn,g=0,M=0;for(let b=0;b<u;b++)for(let y=0;y<h;y++){const C=b*h+y;if(f[C]||this.mat[(b+c)*ye+y+r]===0)continue;const A=v++;f[C]=A,p.length=0,p.push(C);const S=[];let T=!1;for(;p.length;){const x=p.pop();S.push(x);const _=x%h,R=x/h|0;(_===0||R===0||_===h-1||R===u-1)&&(T=!0);const I=this.mat[(R+c)*ye+_+r];if((I===ot.Bedrock||I===ot.Metal)&&(T=!0),S.length>5e3&&(T=!0),_>0){const D=x-1;!f[D]&&this.mat[(R+c)*ye+_-1+r]&&(f[D]=A,p.push(D))}if(_<h-1){const D=x+1;!f[D]&&this.mat[(R+c)*ye+_+1+r]&&(f[D]=A,p.push(D))}if(R>0){const D=x-h;!f[D]&&this.mat[(R-1+c)*ye+_+r]&&(f[D]=A,p.push(D))}if(R<u-1){const D=x+h;!f[D]&&this.mat[(R+1+c)*ye+_+r]&&(f[D]=A,p.push(D))}}if(!T)for(const x of S){const _=x%h+r,R=(x/h|0)+c,I=R*ye+_;s.falling.push(_,R,this.mat[I]),this.mat[I]=0,d=Math.min(d,_),g=Math.max(g,_),m=Math.min(m,R),M=Math.max(M,R)}}s.falling.length&&this.markDirty(d,m,g,M)}addCircle(t,e,n,s,a=0){const r=Math.floor((t-n)/j),o=Math.ceil((t+n)/j),c=Math.floor((e-n)/j),l=Math.ceil((e+n)/j);for(let h=c;h<=l;h++)for(let u=r;u<=o;u++){if(!this.inside(u,h)||((u+.5)*j-t)**2+((h+.5)*j-e)**2>n*n)continue;const f=h*ye+u;this.mat[f]===0&&(this.mat[f]=s,this.tint[f]=a)}this.markDirty(r,c,o,l)}addRect(t,e,n,s,a,r=0){const o=Math.floor(t/j),c=Math.ceil(n/j),l=Math.floor(e/j),h=Math.ceil(s/j);for(let u=l;u<h;u++)for(let f=o;f<c;f++){if(!this.inside(f,u))continue;const p=u*ye+f;this.mat[p]===0&&(this.mat[p]=a,this.tint[p]=r)}this.markDirty(o,l,c,h)}addLine(t,e,n,s,a,r){const o=Math.hypot(n-t,s-e),c=Math.max(1,Math.ceil(o/(j*.5)));let l=1/0,h=1/0,u=-1/0,f=-1/0;for(let p=0;p<=c;p++){const v=p/c,d=t+(n-t)*v,m=e+(s-e)*v,g=a/2;for(let M=Math.floor((m-g)/j);M<=Math.floor((m+g)/j);M++)for(let b=Math.floor((d-g)/j);b<=Math.floor((d+g)/j);b++){if(!this.inside(b,M))continue;const y=M*ye+b;this.mat[y]===0&&(this.mat[y]=r,this.tint[y]=0),l=Math.min(l,b),u=Math.max(u,b),h=Math.min(h,M),f=Math.max(f,M)}}l<=u&&this.markDirty(l,h,u,f)}convertCircle(t,e,n,s){const a=Math.floor((t-n)/j),r=Math.ceil((t+n)/j),o=Math.floor((e-n)/j),c=Math.ceil((e+n)/j);for(let l=o;l<=c;l++)for(let h=a;h<=r;h++){if(!this.inside(h,l)||((h+.5)*j-t)**2+((l+.5)*j-e)**2>n*n)continue;const u=l*ye+h;this.mat[u]!==0&&this.mat[u]!==ot.Bedrock&&(this.mat[u]=s)}this.markDirty(a,o,r,c)}}function vg(i,t,e=1){const n=document.createElement("canvas");n.width=n.height=i;const s=n.getContext("2d");return t(s,i,new Di(e)),n}function Jn(i,t,e,n,s=t*t*.25,a=2){for(let r=0;r<s;r++){const o=e.next();i.fillStyle=o>.5?`rgba(255,255,255,${n*e.next()})`:`rgba(0,0,0,${n*e.next()})`,i.fillRect(e.next()*t,e.next()*t,a*e.next()+.5,a*e.next()+.5)}}const xg=(i,t,e)=>{i.fillStyle="#8a7260",i.fillRect(0,0,t,t);const n=8,s=t/n,a=t/4;for(let r=0;r<n;r++)for(let o=-1;o<5;o++){const c=r%2*a*.5,l=8+e.next()*14,h=38+e.next()*14;i.fillStyle=`hsl(${l},${45+e.next()*20}%,${h}%)`,i.fillRect(o*a+c+2,r*s+2,a-4,s-4),i.fillStyle="rgba(255,255,255,0.08)",i.fillRect(o*a+c+2,r*s+2,a-4,3)}Jn(i,t,e,.15)},yg=(i,t,e)=>{i.fillStyle="#e8e2d6",i.fillRect(0,0,t,t);for(let n=0;n<60;n++){const s=e.next()*t,a=e.next()*t,r=10+e.next()*40,o=i.createRadialGradient(s,a,0,s,a,r),c=e.next()>.5;o.addColorStop(0,c?"rgba(120,100,80,0.10)":"rgba(255,255,255,0.12)"),o.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=o,i.fillRect(s-r,a-r,r*2,r*2)}for(let n=0;n<2;n++){const s=e.next()*t*.7,a=e.next()*t*.7;for(let r=0;r<3;r++)for(let o=0;o<3-r;o++)i.fillStyle=`hsl(${10+e.next()*10},50%,${40+e.next()*10}%)`,i.fillRect(s+o*18+r%2*9,a+r*9,16,7)}i.strokeStyle="rgba(60,45,35,0.35)",i.lineWidth=1;for(let n=0;n<5;n++){let s=e.next()*t,a=e.next()*t;i.beginPath(),i.moveTo(s,a);for(let r=0;r<6;r++)s+=(e.next()-.5)*22,a+=e.next()*14,i.lineTo(s,a);i.stroke()}Jn(i,t,e,.1)},_g=(i,t,e)=>{i.fillStyle="#6d655b",i.fillRect(0,0,t,t);const n=5,s=t/n;for(let a=0;a<n;a++){let r=-e.next()*40;for(;r<t;){const o=40+e.next()*50,c=52+e.next()*16;i.fillStyle=`hsl(${30+e.next()*12},${14+e.next()*10}%,${c}%)`,i.fillRect(r+2,a*s+2,o-4,s-4),i.fillStyle="rgba(0,0,0,0.15)",i.fillRect(r+2,a*s+s-7,o-4,5),r+=o}}Jn(i,t,e,.18)},Mg=(i,t,e)=>{i.fillStyle="#9a9894",i.fillRect(0,0,t,t),Jn(i,t,e,.12,t*t*.6,2),i.strokeStyle="rgba(0,0,0,0.25)",i.lineWidth=2,i.strokeRect(1,1,t-2,t-2),i.fillStyle="rgba(0,0,0,0.25)";for(const[n,s]of[[20,20],[t-20,20],[20,t-20],[t-20,t-20]])i.beginPath(),i.arc(n,s,4,0,7),i.fill()},bg=(i,t,e)=>{const s=t/6;for(let a=0;a<6;a++){i.fillStyle=`hsl(${24+e.next()*8},${45+e.next()*15}%,${30+e.next()*12}%)`,i.fillRect(0,a*s,t,s),i.strokeStyle="rgba(0,0,0,0.18)";for(let r=0;r<6;r++){i.beginPath();const o=a*s+e.next()*s;i.moveTo(0,o),i.bezierCurveTo(t*.3,o+4,t*.6,o-4,t,o+2),i.stroke()}i.fillStyle="rgba(0,0,0,0.45)",i.fillRect(0,a*s,t,2),i.fillStyle="#222",i.fillRect(10,a*s+s/2-2,4,4),i.fillRect(t-14,a*s+s/2-2,4,4)}},Sg=(i,t,e)=>{const n=i.createLinearGradient(0,0,t,t);n.addColorStop(0,"#5f6a73"),n.addColorStop(1,"#3f474e"),i.fillStyle=n,i.fillRect(0,0,t,t);for(let s=0;s<40;s++){const a=e.next()*t,r=e.next()*t,o=4+e.next()*18,c=i.createRadialGradient(a,r,0,a,r,o);c.addColorStop(0,"rgba(150,70,30,0.5)"),c.addColorStop(1,"rgba(150,70,30,0)"),i.fillStyle=c,i.fillRect(a-o,r-o,o*2,o*2)}i.strokeStyle="rgba(0,0,0,0.5)",i.lineWidth=3,i.strokeRect(2,2,t/2-4,t-4),i.strokeRect(t/2+2,2,t/2-4,t-4),i.fillStyle="rgba(220,220,220,0.6)";for(let s=12;s<t;s+=32)i.fillRect(8,s,4,4),i.fillRect(t/2-12,s,4,4),i.fillRect(t/2+8,s,4,4),i.fillRect(t-12,s,4,4)},wg=(i,t,e)=>{i.fillStyle="#7a2e1c",i.fillRect(0,0,t,t);const n=6,s=t/n,a=6,r=t/a;for(let o=0;o<n;o++)for(let c=-1;c<a+1;c++){const l=o%2*r/2,h=i.createLinearGradient(0,o*s,0,o*s+s),u=40+e.next()*12;h.addColorStop(0,`hsl(${12+e.next()*8},62%,${u+10}%)`),h.addColorStop(1,`hsl(12,62%,${u-12}%)`),i.fillStyle=h,i.beginPath(),i.ellipse(c*r+l+r/2,o*s+s/2,r/2-1,s/2+2,0,0,Math.PI*2),i.fill()}Jn(i,t,e,.12)},Tg=(i,t,e)=>{i.fillStyle="#3c3a38",i.fillRect(0,0,t,t);for(let n=0;n<90;n++){const s=e.next()*t,a=e.next()*t,r=14+e.next()*14;i.fillStyle=`hsl(30,6%,${30+e.next()*22}%)`,i.beginPath(),i.ellipse(s,a,r/2,r/2.6,e.next()*3,0,Math.PI*2),i.fill()}Jn(i,t,e,.15)},Eg=(i,t,e)=>{i.fillStyle="#4a3a2e",i.fillRect(0,0,t,t);for(let n=0;n<70;n++){const s=e.next()*t,a=e.next()*t,r=6+e.next()*30;i.fillStyle=`hsl(${22+e.next()*14},${18+e.next()*14}%,${20+e.next()*20}%)`,i.beginPath(),i.ellipse(s,a,r,r*.6,e.next()*3,0,Math.PI*2),i.fill()}Jn(i,t,e,.2)},Ag=(i,t,e)=>{i.fillStyle="#26222a",i.fillRect(0,0,t,t);for(let n=0;n<50;n++){const s=e.next()*t,a=e.next()*t,r=10+e.next()*40;i.fillStyle=`hsl(260,8%,${10+e.next()*14}%)`,i.beginPath(),i.moveTo(s,a),i.lineTo(s+r,a+r*.3),i.lineTo(s+r*.4,a+r*.8),i.fill()}Jn(i,t,e,.2)},Rg=(i,t,e)=>{const n=i.createLinearGradient(0,0,t,t);n.addColorStop(0,"#bfefff"),n.addColorStop(1,"#6ac3e8"),i.fillStyle=n,i.fillRect(0,0,t,t),i.strokeStyle="rgba(255,255,255,0.7)";for(let s=0;s<14;s++)i.beginPath(),i.moveTo(e.next()*t,e.next()*t),i.lineTo(e.next()*t,e.next()*t),i.stroke()},Cg=(i,t,e)=>{i.fillStyle="#d9cdb8",i.fillRect(0,0,t,t);for(let n=0;n<t;n+=32)i.fillStyle="rgba(120,80,50,0.10)",i.fillRect(n,0,12,t);i.fillStyle="rgba(130,70,40,0.16)";for(let n=16;n<t;n+=48)for(let s=22;s<t;s+=32)i.beginPath(),i.moveTo(s,n-8),i.lineTo(s+6,n),i.lineTo(s,n+8),i.lineTo(s-6,n),i.fill();i.fillStyle="rgba(90,50,30,0.35)",i.fillRect(0,t*.82,t,t*.18),i.fillStyle="rgba(255,230,180,0.3)",i.fillRect(0,t*.82,t,3),Jn(i,t,e,.06)},Pg={brick:xg,plaster:yg,stone:_g,concrete:Mg,wood:bg,metal:Sg,tile:wg,asphalt:Tg,rock:Eg,bedrock:Ag,ice:Rg,wallpaper:Cg},Ql=new Map;function Ei(i,t=256,e=4){const n=i+t;let s=Ql.get(n);return s||(s=new Kc(vg(t,Pg[i],i.length*97+7)),s.wrapS=s.wrapT=ci,s.colorSpace=$e,s.anisotropy=e,s.generateMipmaps=!0,s.minFilter=oi,Ql.set(n,s)),s}function Pi(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new Kc(n);return s.colorSpace=$e,s.anisotropy=4,s}const ua=[[0,0],[1,0],[1,1],[0,1],[.5,0],[1,.5],[.5,1],[0,.5]],tc=[[],[0,4,7],[4,1,5],[0,1,5,7],[5,2,6],[0,4,5,2,6,7],[4,1,2,6],[0,1,2,6,7],[7,6,3],[0,4,6,3],[4,1,5,6,3,7],[0,1,5,6,3],[7,5,2,3],[0,4,5,2,3],[4,1,2,3,7],[0,1,2,3]],mr={[ot.Rock]:{tex:"rock",scale:.25,rough:.95,metal:0},[ot.Bedrock]:{tex:"bedrock",scale:.25,rough:.9,metal:0},[ot.Brick]:{tex:"brick",scale:.4,rough:.85,metal:0},[ot.Plaster]:{tex:"plaster",scale:.18,rough:.9,metal:0},[ot.Stone]:{tex:"stone",scale:.3,rough:.85,metal:0},[ot.Concrete]:{tex:"concrete",scale:.35,rough:.9,metal:0},[ot.Wood]:{tex:"wood",scale:.5,rough:.8,metal:0},[ot.Metal]:{tex:"metal",scale:.4,rough:.5,metal:.6},[ot.Tile]:{tex:"tile",scale:.5,rough:.7,metal:0},[ot.Asphalt]:{tex:"asphalt",scale:.4,rough:.9,metal:0},[ot.Stair]:{tex:"wood",scale:.5,rough:.8,metal:0},[ot.Ice]:{tex:"ice",scale:.3,rough:.15,metal:.1}};class ec{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}push(t,e,n,s,a,r,o,c,l,h,u){this.pos.push(t,e,n),this.nor.push(s,a,r),this.uv.push(o,c),this.col.push(l,h,u)}geometry(){if(!this.pos.length)return null;const t=new ze;return t.setAttribute("position",new re(this.pos,3)),t.setAttribute("normal",new re(this.nor,3)),t.setAttribute("uv",new re(this.uv,2)),t.setAttribute("color",new re(this.col,3)),t.computeBoundingSphere(),t}}class Lg{constructor(t,e){this.terrain=t,this.group=new de,this.chunkMeshes=[],this.materials=[];const n=e>=2?512:256;for(let a=1;a<pg;a++){const r=mr[a];if(!r)continue;const o=Ei(r.tex,n);this.materials[a]=new ge({map:o,vertexColors:!0,roughness:r.rough,metalness:r.metal,bumpMap:e>=2?o:null,bumpScale:1.6})}const s=Ei("wallpaper",n);this.bgMaterial=new ge({map:s,vertexColors:!0,roughness:.95,emissiveMap:s,emissive:new At(.42,.26,.13)});for(let a=0;a<t.chunksX*t.chunksY;a++)t.dirty.add(a)}update(t=12){let e=0;for(const n of this.terrain.dirty)if(this.build(n),this.terrain.dirty.delete(n),t>=0&&++e>=t)break}build(t){const e=this.terrain,n=this.chunkMeshes[t];if(n)for(const b of n)this.group.remove(b),b.geometry.dispose();const s=t%e.chunksX,a=Math.floor(t/e.chunksX),r=[],o=new ec,c=Ci/2,l=-Ci/2,h=s*Ln-(s===0?1:0),u=(s+1)*Ln,f=a*Ln-(a===0?1:0),p=(a+1)*Ln,v=[[0,0],[1,0],[1,1],[0,1]],d=[],m=[];for(let b=f;b<p;b++)for(let y=h;y<u;y++){let C=0;const A=[0,0,0,0];for(let R=0;R<4;R++){const I=e.getCell(y+v[R][0],b+v[R][1]);A[R]=I,I&&(C|=1<<R)}if(C){const R=[3,2,0,1];let I=0;for(;!A[R[I]];)I++;const D=R[I],V=A[D],H=y+v[D][0],U=b+v[D][1],F=e.inside(H,U)?e.tint[e.idx(H,U)]:0,k=As[F]||As[0],Q=mr[V]||mr[ot.Rock],Z=r[V]||(r[V]=new ec),pt=tc[C];d.length=0,m.length=0;for(const Y of pt)d.push((y+.5+ua[Y][0])*j),m.push((b+.5+ua[Y][1])*j);const Mt=Q.scale,ne=.92+((y*73856093^b*19349663)&7)/70;for(let Y=1;Y<pt.length-1;Y++)for(const it of[0,Y,Y+1])Z.push(d[it],m[it],c,0,0,1,d[it]*Mt,m[it]*Mt,k[0]*ne,k[1]*ne,k[2]*ne);for(let Y=0;Y<pt.length;Y++){const it=pt[Y],Tt=pt[(Y+1)%pt.length];if(it<4||Tt<4)continue;const ct=d[Y],Ft=m[Y],Ht=d[(Y+1)%pt.length],Yt=m[(Y+1)%pt.length];let he=Yt-Ft,Xt=-(Ht-ct);const Ae=Math.hypot(he,Xt);he/=Ae,Xt/=Ae;const O=(ct+Ft)*Mt,Ge=(Ht+Yt)*Mt,ie=Xt>.5?1.05:Xt<-.5?.7:.88,Kt=k[0]*ie,Dt=k[1]*ie,ue=k[2]*ie;Z.push(ct,Ft,c,he,Xt,0,O,c*Mt,Kt,Dt,ue),Z.push(Ht,Yt,c,he,Xt,0,Ge,c*Mt,Kt,Dt,ue),Z.push(Ht,Yt,l,he,Xt,0,Ge,l*Mt,Kt,Dt,ue),Z.push(ct,Ft,c,he,Xt,0,O,c*Mt,Kt,Dt,ue),Z.push(Ht,Yt,l,he,Xt,0,Ge,l*Mt,Kt,Dt,ue),Z.push(ct,Ft,l,he,Xt,0,O,l*Mt,Kt,Dt,ue)}}if(C===15)continue;let S=0,T=0;for(let R=0;R<4;R++){const I=y+v[R][0],D=b+v[R][1],V=e.inside(I,D)?e.bg[e.idx(I,D)]:0;V&&(S|=1<<R,T=V-1)}if(!S)continue;const x=tc[S],_=As[T]||As[0];for(let R=1;R<x.length-1;R++)for(const I of[0,R,R+1]){const D=(y+.5+ua[x[I]][0])*j,V=(b+.5+ua[x[I]][1])*j,U=.9*this.ao(D,V);o.push(D,V,l+.04,0,0,1,D*.33,V*.33,(_[0]*.7+.3)*U,(_[1]*.7+.3)*U,(_[2]*.7+.3)*U)}}const g=[];for(let b=1;b<r.length;b++){const y=r[b];if(!y)continue;const C=y.geometry();if(!C)continue;const A=new ft(C,this.materials[b]);A.castShadow=!0,A.receiveShadow=!0,A.matrixAutoUpdate=!1,this.group.add(A),g.push(A)}const M=o.geometry();if(M){const b=new ft(M,this.bgMaterial);b.receiveShadow=!0,b.matrixAutoUpdate=!1,this.group.add(b),g.push(b)}this.chunkMeshes[t]=g}ao(t,e){const n=this.terrain,s=Math.floor(t/j),a=Math.floor(e/j);let r=0,o=0;for(let c=-3;c<=3;c++)for(let l=-3;l<=3;l++){const h=1/(1+l*l+c*c);n.solidCell(s+l,a+c)&&(r+=h),o+=h}return 1-Math.min(.75,r/o*1.1)}dispose(){for(const t of this.chunkMeshes)if(t)for(const e of t)e.geometry.dispose();for(const t of this.materials)t?.dispose();this.bgMaterial.dispose()}}function Dg(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},o=i[0].morphTargetsRelative,c=new ze;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const p=i[f].index;for(let v=0;v<p.count;++v)u.push(p.getX(v)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in a){const u=nc(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const p=[];for(let d=0;d<r[h].length;++d)p.push(r[h][d][f]);const v=nc(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(v)}}return c}function nc(i){let t,e,n,s=-1,a=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new sn(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,p=h.count;f<p;f++)for(let v=0;v<e;v++){const d=h.getComponent(f,v);o.setComponent(f+u,v,d)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function Ot(i){const t=[],e=new At;for(const[n,s,a,r]of i){let o=n.index?n.toNonIndexed():n.clone();r&&o.rotateX(r[0]).rotateY(r[1]).rotateZ(r[2]),a&&o.translate(a[0],a[1],a[2]),e.set(s);const c=o.attributes.position.count,l=new Float32Array(c*3);for(let h=0;h<c;h++)l[h*3]=e.r,l[h*3+1]=e.g,l[h*3+2]=e.b;o.setAttribute("color",new sn(l,3));for(const h of Object.keys(o.attributes))["position","normal","color","uv"].includes(h)||o.deleteAttribute(h);o.attributes.uv||o.setAttribute("uv",new sn(new Float32Array(c*2),2)),t.push(o)}return Dg(t)}const K=(i,t,e)=>new je(i,t,e),Lt=(i,t,e,n=10)=>new xn(i,t,e,n),be=(i,t=10)=>new Ze(i,t,Math.max(6,t-2));class Ig{constructor(t){this.terrain=t,this.group=new de,this.protos=new Map,this.byAnchor=new Map,this.lights=[],this.tmp=new ce,this.zero=new ce().makeScale(0,0,0),t.onChange((e,n,s,a)=>this.check(e-1,n-1,s+1,a+1))}define(t,e,n,s=!0){this.protos.set(t,{geo:e,mat:n,shadow:s,items:[]})}has(t){return this.protos.has(t)}add(t,e,n,s,a={}){const r=this.protos.get(t);if(!r)throw new Error("prop "+t);const o=a.s??1,c=typeof o=="number"?new L(o,o,o):new L(...o),l=new ui().setFromEuler(new fn(0,a.ry??0,a.rz??0)),h=new ce().compose(new L(e,n,s),l,c);let u=-1;const f=a.anchor===void 0?[e,n-.2]:a.anchor;if(f){u=this.terrain.idx(Math.floor(f[0]/j),Math.floor(f[1]/j));const p=this.byAnchor.get(u)||[];p.push({p:r,i:r.items.length}),this.byAnchor.set(u,p)}r.items.push({m:h,a:u})}light(t,e,n,s,a,r,o){const c=this.terrain.idx(Math.floor(o[0]/j),Math.floor(o[1]/j));this.lights.push({x:t,y:e,z:n,color:s,intensity:a,dist:r,a:c,alive:!0})}finalize(){for(const t of this.protos.values()){if(!t.items.length)continue;const e=new Us(t.geo,t.mat,t.items.length);t.items.forEach((n,s)=>e.setMatrixAt(s,n.m)),e.castShadow=t.shadow,e.receiveShadow=!0,e.instanceMatrix.needsUpdate=!0,e.computeBoundingSphere(),e.frustumCulled=!1,t.mesh=e,this.group.add(e)}}check(t,e,n,s){const a=this.terrain;for(let r=Math.max(0,e);r<=Math.min(a.h-1,s);r++)for(let o=Math.max(0,t);o<=Math.min(a.w-1,n);o++){const c=a.idx(o,r);if(a.mat[c]!==0)continue;const l=this.byAnchor.get(c);if(l){for(const{p:h,i:u}of l){if(!h.mesh)continue;h.mesh.getMatrixAt(u,this.tmp);const f=this.tmp.elements;this.onBreak&&(f[0]!==0||f[5]!==0)&&this.onBreak(f[12],f[13]),h.mesh.setMatrixAt(u,this.zero),h.mesh.instanceMatrix.needsUpdate=!0}this.byAnchor.delete(c)}}for(const r of this.lights)if(r.alive&&a.mat[r.a]===0){const o=r.a%a.w,c=Math.floor(r.a/a.w);o>=t&&o<=n&&c>=e&&c<=s&&(r.alive=!1)}}dispose(){for(const t of this.protos.values())t.geo.dispose(),t.mesh?.dispose()}}class kg{constructor(t,e,n){this.props=e,this.pool=[],this.timer=0;for(let s=0;s<n;s++){const a=new sh(16760944,0,8,1.6);a.castShadow=!1,t.add(a),this.pool.push(a)}}update(t,e,n){if(this.timer-=t,this.timer>0)return;this.timer=.3;const s=this.props.lights.filter(a=>a.alive).map(a=>({l:a,d:(a.x-e)**2+(a.y-n)**2})).sort((a,r)=>a.d-r.d);this.pool.forEach((a,r)=>{const o=s[r];if(!o||o.d>2500){a.intensity=0;return}a.position.set(o.l.x,o.l.y,o.l.z),a.color.setHex(o.l.color),a.intensity=o.l.intensity,a.distance=o.l.dist})}}const ee=(i={})=>new ge({vertexColors:!0,roughness:.75,...i}),gr=(i,t=3)=>new _e({color:new At(i).multiplyScalar(t),toneMapped:!1});function fa(i,t,e,n=512,s=128){return Pi(n,s,a=>{const r=a.createLinearGradient(0,0,0,s);r.addColorStop(0,t),r.addColorStop(1,"#000"),a.fillStyle=r,a.fillRect(0,0,n,s),a.strokeStyle="#d9a640",a.lineWidth=8,a.strokeRect(6,6,n-12,s-12),a.fillStyle=e,a.font=`900 ${s*.5}px Georgia, serif`,a.textAlign="center",a.textBaseline="middle",a.shadowColor=e,a.shadowBlur=12,a.fillText(i,n/2,s/2+4)})}function Ug(i){i.define("windowFrame",Ot([[K(1.3,1.9,.12),"#f1e6d0"],[K(.08,1.7,.16),"#7a5a3a",[0,0,.04]],[K(1.15,.08,.16),"#7a5a3a",[0,.1,.04]],[K(.45,1.8,.08),"#3d6b4a",[-.9,0,.02]],[K(.45,1.8,.08),"#3d6b4a",[.9,0,.02]],[K(1.5,.14,.3),"#e8dcc6",[0,-1,.1]]]),ee()),i.define("windowGlass",new Re(1.1,1.65),new _e({map:Pi(64,128,t=>{const e=t.createLinearGradient(0,0,0,128);e.addColorStop(0,"#5a3d8a"),e.addColorStop(.55,"#e0708a"),e.addColorStop(1,"#ffb070"),t.fillStyle=e,t.fillRect(0,0,64,128)}),toneMapped:!1}),!1),i.define("lampCord",Lt(.02,.02,.8,4),ee({color:2236962})),i.define("lampShade",Ot([[Lt(.12,.35,.3,12),"#c9822e"]]),ee({metalness:.5,roughness:.4})),i.define("bulb",be(.13,8),gr(16760944,4),!1),i.define("streetLamp",Ot([[Lt(.07,.11,4,8),"#1f2d26",[0,2,0]],[Lt(.18,.22,.25,8),"#1f2d26",[0,.12,0]],[K(.9,.06,.06),"#1f2d26",[.35,3.9,0]],[Lt(.14,.24,.35,6),"#1f2d26",[.75,3.75,0]]]),ee({metalness:.6,roughness:.4})),i.define("table",Ot([[K(1.4,.08,.8),"#7a4a2a",[0,.78,0]],[Lt(.05,.05,.78,6),"#4a2c18",[0,.39,0]],[Lt(.3,.3,.04,10),"#4a2c18",[0,.02,0]],[Lt(.05,.04,.12,8),"#c0392b",[-.3,.88,.1]],[Lt(.05,.04,.12,8),"#c0392b",[.35,.88,-.1]]]),ee()),i.define("chair",Ot([[K(.45,.06,.45),"#5a3418",[0,.45,0]],[K(.45,.6,.06),"#5a3418",[0,.75,-.2]],[K(.05,.45,.05),"#3a2010",[-.18,.22,.18]],[K(.05,.45,.05),"#3a2010",[.18,.22,.18]],[K(.05,.45,.05),"#3a2010",[-.18,.22,-.18]],[K(.05,.45,.05),"#3a2010",[.18,.22,-.18]]]),ee()),i.define("shelf",Ot([[K(1.6,2.2,.4),"#5a3820",[0,1.1,0]],[K(1.45,.05,.42),"#3a2410",[0,.6,.02]],[K(1.45,.05,.42),"#3a2410",[0,1.2,.02]],[K(1.45,.05,.42),"#3a2410",[0,1.8,.02]],[K(.2,.4,.3),"#8e2a2a",[-.5,.85,.05]],[K(.18,.35,.3),"#2a5a8e",[-.25,.83,.05]],[K(.3,.3,.3),"#d4a24a",[.3,1.4,.05]],[K(.22,.42,.3),"#2e7a3a",[.5,2,.05]]]),ee()),i.define("sofa",Ot([[K(2,.45,.8),"#7a1f2b",[0,.35,0]],[K(2,.6,.2),"#6a1a24",[0,.8,-.32]],[K(.2,.45,.8),"#6a1a24",[-1,.6,0]],[K(.2,.45,.8),"#6a1a24",[1,.6,0]]]),ee()),i.define("frame",Ot([[K(.9,.7,.06),"#c9a040"],[K(.75,.55,.07),"#4a6a8a",[0,0,.01]]]),ee({metalness:.3})),i.define("carpet",Ot([[K(2.2,1.5,.05),"#9a2030"],[K(1.9,1.2,.06),"#c8a050",[0,0,.005]],[K(1.6,.9,.07),"#7a1828",[0,0,.01]]]),ee()),i.define("plant",Ot([[Lt(.25,.18,.4,8),"#a0522d",[0,.2,0]],[be(.38,7),"#3d8a3a",[0,.7,0]],[be(.25,6),"#4fa04a",[.2,.9,.05]]]),ee()),i.define("flowerBox",Ot([[K(1.2,.25,.3),"#8a4a2a",[0,.12,0]],[be(.16,6),"#e0303a",[-.35,.35,0]],[be(.16,6),"#ff5060",[0,.38,.05]],[be(.16,6),"#e0303a",[.35,.35,0]],[be(.13,5),"#3a8a3a",[-.18,.3,.08]],[be(.13,5),"#3a8a3a",[.18,.3,.08]]]),ee()),i.define("railing",Ot([[K(2.2,.06,.06),"#1d1d22",[0,.95,0]],...[-1,-.6,-.2,.2,.6,1].map(t=>[K(.04,.95,.04),"#1d1d22",[t,.47,0]])]),ee({metalness:.6,roughness:.4})),i.define("awning",Ot([...[0,1,2,3,4,5,6,7].map(t=>[K(.5,.06,1.6),t%2?"#f4efe6":"#c0222e",[-1.75+t*.5,0,0],[.35,0,0]])]),ee({side:Je})),i.define("chimney",Ot([[K(.7,1.4,.7),"#8a4a3a",[0,.7,0]],[K(.85,.15,.85),"#5a3a30",[0,1.45,0]]]),ee()),i.define("tankDecor",Ot([[Lt(1.3,1.3,2.2,14),"#7a8590",[0,2.6,0]],[Lt(1.35,1.35,.12,14),"#4a5058",[0,3.7,0]],[Lt(.1,.1,1.5,5),"#3a3f45",[-.9,.75,.6]],[Lt(.1,.1,1.5,5),"#3a3f45",[.9,.75,.6]],[Lt(.1,.1,1.5,5),"#3a3f45",[-.9,.75,-.6]],[Lt(.1,.1,1.5,5),"#3a3f45",[.9,.75,-.6]]]),ee({metalness:.5,roughness:.5})),i.define("antenna",Ot([[Lt(.03,.03,2,4),"#555",[0,1,0]],[K(1.2,.03,.03),"#555",[0,1.7,0]],[K(.8,.03,.03),"#555",[0,1.4,0]],[be(.4,10),"#ddd",[.6,.8,.2]]]),ee({metalness:.5})),i.define("dish",Ot([[Lt(.5,.1,.18,14),"#e6e6e6",[0,0,0],[Math.PI/2,0,0]],[Lt(.03,.03,.6,4),"#888",[0,-.4,0]]]),ee({metalness:.3})),i.define("crate",Ot([[K(1,1,1),"#9a6a3a",[0,.5,0]],[K(1.02,.1,1.02),"#6a4424",[0,.95,0]],[K(1.02,.1,1.02),"#6a4424",[0,.05,0]]]),ee()),i.define("barrel",Ot([[Lt(.4,.4,1,10),"#6a3a1a",[0,.5,0]],[Lt(.42,.42,.06,10),"#333",[0,.2,0]],[Lt(.42,.42,.06,10),"#333",[0,.8,0]]]),ee()),i.define("bench",Ot([[K(2,.08,.5),"#6a4020",[0,.5,0]],[K(2,.4,.06),"#6a4020",[0,.8,-.22]],[K(.08,.5,.45),"#222",[-.85,.25,0]],[K(.08,.5,.45),"#222",[.85,.25,0]]]),ee()),i.define("rail",Ot([[K(1,.12,.12),"#777",[0,.06,.4]],[K(1,.12,.12),"#777",[0,.06,-.4]],[K(.25,.08,1.2),"#4a3424",[0,.02,0]]]),ee({metalness:.7,roughness:.3})),i.define("clock",Ot([[Lt(.5,.5,.1,18),"#2a2a2a",[0,0,0],[Math.PI/2,0,0]],[Lt(.42,.42,.12,18),"#f4f0e0",[0,0,.01],[Math.PI/2,0,0]],[K(.04,.3,.02),"#111",[0,.12,.08]],[K(.22,.04,.02),"#111",[.1,0,.08]]]),ee()),i.define("grate",Ot([...[-.9,-.6,-.3,0,.3,.6,.9].map(t=>[K(.06,3,.06),"#2a2a2a",[t,0,0]])]),ee({metalness:.7})),i.define("pillarCap",Ot([[K(2.4,.3,1.2),"#c8b898"],[K(2,.2,1),"#b8a888",[0,-.25,0]]]),ee()),i.define("scaffold",Ot([[Lt(.06,.06,3.6,5),"#c0c4c8",[-1.4,1.8,.8]],[Lt(.06,.06,3.6,5),"#c0c4c8",[1.4,1.8,.8]],[Lt(.06,.06,3.6,5),"#c0c4c8",[-1.4,1.8,-.8]],[Lt(.06,.06,3.6,5),"#c0c4c8",[1.4,1.8,-.8]],[Lt(.04,.04,4,4),"#a0a4a8",[0,1.8,-.8],[0,0,.9]],[Lt(.04,.04,4,4),"#a0a4a8",[0,1.8,.8],[0,0,-.9]]]),ee({metalness:.7,roughness:.4})),i.define("ladder",Ot([[K(.07,1,.07),"#8a6a40",[-.4,.5,0]],[K(.07,1,.07),"#8a6a40",[.4,.5,0]],[K(.8,.06,.06),"#8a6a40",[0,.25,0]],[K(.8,.06,.06),"#8a6a40",[0,.75,0]]]),ee()),i.define("ropePost",Ot([[Lt(.08,.1,1.4,6),"#5a3a20",[0,.7,0]]]),ee()),i.define("rope",Lt(.035,.035,1,4),ee({color:13150328})),i.define("stringBulb",be(.09,6),gr(16765056,5),!1),i.define("flag",Ot([[K(2.2,3.2,.04),"#e30a17"]]),ee({side:Je,roughness:.9})),i.define("flagMark",new Re(2,3),new ge({transparent:!0,roughness:.9,map:Pi(128,192,t=>{t.fillStyle="#fff",t.beginPath(),t.arc(64,82,34,0,7),t.fill(),t.fillStyle="#e30a17",t.beginPath(),t.arc(73,82,27,0,7),t.fill(),t.fillStyle="#fff",t.save(),t.translate(98,82),t.beginPath();for(let e=0;e<10;e++){const n=-Math.PI/2+e*Math.PI/5,s=e%2?6:15;t.lineTo(Math.cos(n)*s,Math.sin(n)*s)}t.fill(),t.restore()})}),!1),i.define("signKahve",new Re(4,1),new _e({map:fa("KAHVEHANE","#3a1410","#ffcf6a"),toneMapped:!1}),!1),i.define("signLokanta",new Re(4,1),new _e({map:fa("LOKANTA","#102a2a","#7ff5e8"),toneMapped:!1}),!1),i.define("signMetro",new Re(5,1),new _e({map:fa("M  KARAKÖY","#0a2a5a","#ffffff"),toneMapped:!1}),!1),i.define("signInsaat",new Re(4,1),new _e({map:fa("İNŞAAT ALANI","#5a4a0a","#ffe060"),toneMapped:!1}),!1),i.define("teaGlass",Ot([[Lt(.06,.045,.14,8),"#c0392b",[0,.07,0]],[Lt(.08,.08,.015,8),"#ddd",[0,0,0]]]),ee({roughness:.2})),i.define("laundry",Ot([[K(.6,.8,.02),"#e8e8f0",[-.8,-.4,0]],[K(.5,.6,.02),"#d04050",[0,-.3,0]],[K(.55,.9,.02),"#4060c0",[.8,-.45,0]]]),ee({side:Je})),i.define("vine",Ot([[be(.35,5),"#2f6e2a",[0,0,0]],[be(.3,5),"#3d8a35",[.25,-.4,.05]],[be(.28,5),"#2a6025",[-.15,-.8,0]],[be(.25,5),"#3d8a35",[.1,-1.2,.05]],[be(.08,4),"#e04060",[.2,-.2,.3]]]),ee()),i.define("train",Ot([[K(10,3,2.2),"#d8dde4",[0,1.9,0]],[K(10,.6,2.25),"#2a4a8a",[0,1,0]],[K(10.05,.25,2.25),"#c0392b",[0,2.2,0]],[K(9.6,.9,2.3),"#1a2230",[0,2.65,0]],[K(10,.3,2),"#333",[0,.35,0]],[Lt(.35,.35,.3,10),"#222",[-3.5,.35,.9],[Math.PI/2,0,0]],[Lt(.35,.35,.3,10),"#222",[3.5,.35,.9],[Math.PI/2,0,0]]]),ee({metalness:.4,roughness:.45})),i.define("trainWin",new Re(9.4,.8),gr(16769184,1.6),!1),i.define("craneSeg",Ot([[K(.12,2,.12),"#e8b020",[-.6,0,-.6]],[K(.12,2,.12),"#e8b020",[.6,0,-.6]],[K(.12,2,.12),"#e8b020",[-.6,0,.6]],[K(.12,2,.12),"#e8b020",[.6,0,.6]],[K(.08,1.75,.08),"#d8a018",[0,0,-.6],[0,0,.6]],[K(.08,1.75,.08),"#d8a018",[0,0,.6],[0,0,-.6]],[K(1.3,.08,.08),"#d8a018",[0,.95,-.6]],[K(1.3,.08,.08),"#d8a018",[0,.95,.6]]]),ee({metalness:.5,roughness:.5})),i.define("cable",Lt(.03,.03,1,4),ee({color:2236962})),i.define("lantern",Ot([[K(.3,.45,.3),"#2a2a2a",[0,0,0]]]),ee()),i.define("cone",Ot([[Lt(.04,.25,.6,8),"#ff6a10",[0,.3,0]],[Lt(.2,.2,.08,8),"#eee",[0,.32,0]],[K(.55,.05,.55),"#222",[0,.025,0]]]),ee()),i.define("pipe",Ot([[Lt(.5,.5,2.5,12),"#5a5a5a",[0,0,0],[0,0,Math.PI/2]]]),ee({metalness:.4})),i.define("waterfall",new Re(2.2,6),new _e({color:9431280,transparent:!0,opacity:.55,toneMapped:!1}),!1)}const Ut=16,yt=3.6,tn=.5,Ie=.75,ke=-Ci/2,Ng=Ci/2;function Fg(i,t){const e=new Di(1453),n={name:"Galata Çatıları",ladders:[],pads:[],platforms:[],crates:[],spawns:[],waterKeys:[[0,Ns],[60,17.5],[120,24.5],[180,36],[240,52],[300,so]]},s=[],a=(S,T,x,_,R=!0)=>{if(n.ladders.push({x0:S,x1:T,y0:x,y1:_}),s.push([S,T,x,_]),R)for(let I=x;I<_-.2;I+=1)t.add("ladder",(S+T)/2,I,ke+.35,{anchor:null})},r=(S,T)=>{t.add("lampCord",S,T-.4,-.6,{anchor:[S,T+.1]}),t.add("lampShade",S,T-.9,-.6,{anchor:[S,T+.1]}),t.add("bulb",S,T-1.05,-.6,{anchor:[S,T+.1]}),t.light(S,T-1.2,.2,16758880,5,9,[S,T+.1])},o=(S,T)=>{t.add("streetLamp",S,T,-.9,{anchor:[S,T-.2]}),t.add("bulb",S+.75,T+3.55,-.9,{anchor:[S,T-.2],s:1.3}),t.light(S+.75,T+3.3,.3,16760944,7,12,[S,T-.2])};i.fillRect(0,0,qt,2.5,ot.Bedrock),i.fillRect(6,2.5,qt-6,Ut-.5,ot.Rock),i.fillRect(6,Ut-.5,qt-6,Ut,ot.Asphalt),i.fillRect(4,2.5,9,Ut,ot.Stone),i.fillRect(qt-9,2.5,qt-4,Ut,ot.Stone);const c=(S,T,x,_,R=8)=>{const I=T-S;i.clearRect(S,x,T,x+_-I/2),i.fillCircle((S+T)/2,x+_-I/2,I/2,ot.Empty),i.bgRect(S,x,T,x+_,R)};for(let S=11;S<104;S+=12)c(S,S+10,6,7.5,8),i.clearRect(S+9.5,6,S+12.5,8.6),t.add("pillarCap",S+11,6+7.5-4.6,ke+.8,{anchor:[S+11,11]}),e.chance(.5)?t.add("bench",S+5,6,-1,{anchor:[S+5,5.8]}):t.add("barrel",S+3,6,-.8,{anchor:[S+3,5.8]}),r(S+5,6+7.5-.1);t.add("clock",41,10.5,ke+.12,{anchor:[41,14]}),i.clearRect(4,6,12,9.5),i.bgRect(4,6,12,9.5,8),t.add("grate",6.2,7.8,.6,{anchor:[6.2,10]}),t.add("waterfall",4.6,4.5,1.2,{anchor:[5,10]}),c(108,204,6,8.5,6);for(const S of[130,156,182])i.fillRect(S-1,6,S+1,14.5,ot.Stone),t.add("pillarCap",S,10.8,ke+.8,{anchor:[S,12]});i.fillRect(108,6,204,6.5,ot.Concrete);for(let S=109;S<204;S+=1)t.add("rail",S,6.5,-.2,{anchor:[S,6.3]});t.add("train",143,6.5,-.1,{anchor:[143,6.3]}),t.add("trainWin",143,9.1,1.06,{anchor:[143,6.3]}),t.add("train",168.6,6.5,-.1,{anchor:[168.6,6.3]}),t.add("trainWin",168.6,9.1,1.06,{anchor:[168.6,6.3]}),t.add("signMetro",118,12,ke+.1,{anchor:[118,15]}),t.add("signMetro",194,12,ke+.1,{anchor:[194,15]});for(const S of[116,122,190,198])t.add("bench",S,6.5,-1,{anchor:[S,6.3]});for(const S of[118,143,169,194])r(S,14.4);c(206,qt-4,6,4.5,8),i.clearRect(qt-9,6,qt-4,9.5),t.add("grate",qt-6.2,7.8,.6,{anchor:[qt-6.2,10]}),t.add("waterfall",qt-4.6,4.5,1.2,{anchor:[qt-5,10]});for(let S=214;S<qt-12;S+=14)t.add("pipe",S,9.5,ke+.6,{anchor:[S,10.7]}),r(S+7,10.4);i.clearRect(206,11.5,214,14.5),i.bgRect(206,11.5,214,14.5,3),n.crates.push({x:210,y:11.6});const l=(S,T,x)=>{i.clearRect(S,x,T,Ut),i.bgRect(S,x,T,Ut,8),a(S+.3,T-.3,x,Ut+1.2)};l(62,65,9),i.fillRect(62,8.5,65,9,ot.Stone),l(105,108,6),l(204,207,6),i.clearRect(103,6,109,8.6);const h=(S,T,x,_,R)=>{const I=T-S,D=Math.max(1,Math.floor(I/5));for(let U=0;U<D;U++){const F=S+I/D*(U+.5);t.add("windowFrame",F,x+1.75,ke+.1,{anchor:[F,x+1.75]}),t.add("windowGlass",F,x+1.85,ke+.11,{anchor:[F,x+1.75]})}r(S+I*(.3+e.next()*.4),x+yt-tn);const V=-1.05,H=e.next();H<.25?(t.add("sofa",S+I*.3,x,V,{anchor:[S+I*.3,x-.2]}),t.add("frame",S+I*.3,x+2,ke+.1,{anchor:[S+I*.3,x+2]})):H<.5?(t.add("shelf",S+I*.75,x,ke+.35,{anchor:[S+I*.75,x-.2]}),t.add("table",S+I*.35,x,V,{anchor:[S+I*.35,x-.2]})):H<.75?(t.add("carpet",S+I*.5,x+1.9,ke+.08,{anchor:[S+I*.5,x+2]}),t.add("plant",S+I*.2,x,V,{anchor:[S+I*.2,x-.2]})):(t.add("crate",S+I*.7,x,V,{anchor:[S+I*.7,x-.2]}),t.add("barrel",S+I*.6,x,V,{anchor:[S+I*.6,x-.2]}))},u=S=>{const T=S.gy??Ut,{x0:x,x1:_,floors:R,tint:I}=S,D=T+R*yt,V=[7,1,2,6,7,5,4,7];for(let H=0;H<R;H++){const U=T+H*yt;if(i.bgRect(x+Ie,U,_-Ie,U+yt,V[(H+I)%V.length]),i.fillRect(x,U,x+Ie,U+yt,ot.Plaster,I),i.fillRect(_-Ie,U,_,U+yt,ot.Plaster,I),i.fillRect(x,U+yt-tn,_,U+yt,ot.Plaster,I),i.fillRect(x-.25,U+yt-tn,x,U+yt,ot.Brick),i.fillRect(_,U+yt-tn,_+.25,U+yt,ot.Brick),H<R-1){const F=H%2===0;if(S.stairs&&_-x>17){const k=F?1:-1,Q=F?x+Ie+.9:_-Ie-.9,Z=Q+k*.8,pt=Q+k*6.05;i.clearRect(Math.min(Z,pt),U+yt-tn,Math.max(Z,pt),U+yt);for(let Mt=0;Mt<12;Mt++){const ne=Q+k*Mt*.55,Y=ne+k*.55,it=U+(Mt+1)*.3;i.fillRect(Math.min(ne,Y),Math.max(U,it-.6),Math.max(ne,Y),it,Mt===11?ot.Plaster:ot.Stair,Mt===11?I:0)}}else{const k=F?x+Ie+.6:_-Ie-2.6;i.clearRect(k,U+yt-tn,k+2,U+yt),a(k+.2,k+1.8,U,U+yt+1.1)}}h(x+Ie,_-Ie,U);for(const F of[-1,1]){const k=F<0?S.balconyL:S.balconyR;if(!k||!k.includes(H))continue;const Q=F<0?x:_-Ie;i.clearRect(Q,U,Q+Ie,U+2.5);const Z=F<0?x-2.4:_,pt=F<0?x:_+2.4;i.fillRect(Z,U-.4,pt,U,ot.Concrete);const Mt=(Z+pt)/2;t.add("railing",Mt,U,-1.2,{anchor:[Mt,U-.2]}),t.add("flowerBox",Mt,U+.95,-1.2,{anchor:[Mt,U-.2]})}}if(S.doorL!==!1&&i.clearRect(x,T,x+Ie,T+2.6),S.doorR!==!1&&i.clearRect(_-Ie,T,_,T+2.6),S.roof==="flat")i.fillRect(x,D,x+.5,D+1,ot.Concrete),i.fillRect(_-.5,D,_,D+1,ot.Concrete);else{const U=Math.min(3,(_-x)*.14);i.fillPoly([[x-.9,D],[_+.9,D],[_+.9,D+.5],[(x+_)/2,D+U],[x-.9,D+.5]],ot.Tile),t.add("chimney",x+(_-x)*.25,D+U*.45,-.6,{anchor:[x+(_-x)*.25,D+.3]})}if(S.tank){const H=x+(_-x)*.72,U=D+(S.roof==="flat"?0:Math.min(3,(_-x)*.14)*.45);t.add("tankDecor",H,U-.2,ke+1.4,{anchor:[H,D-.2]}),i.fillRect(H-1.3,U+1.5,H+1.3,U+3.8,ot.Metal),n.crates.push({x:H,y:U+3.9})}else S.roof==="flat"&&t.add("antenna",x+3,D,-.8,{anchor:[x+3,D-.2]});if(S.shop==="kahve"){t.add("signKahve",(x+_)/2,T+yt-tn-.7,ke+.12,{anchor:[(x+_)/2,T+yt-.2]});for(let H=x+3;H<_-3;H+=3.5)t.add("table",H,T,-.9,{anchor:[H,T-.2]}),t.add("chair",H-.8,T,-.9,{ry:1.2,anchor:[H,T-.2]}),t.add("chair",H+.8,T,-.9,{ry:-1.2,anchor:[H,T-.2]}),t.add("teaGlass",H+.1,T+.82,-.7,{anchor:[H,T-.2]})}if(S.shop==="lokanta"){t.add("signLokanta",(x+_)/2,T+yt-tn-.7,ke+.12,{anchor:[(x+_)/2,T+yt-.2]}),t.add("awning",x-1.4,T+2.9,.2,{ry:Math.PI/2,anchor:[x,T+yt-.2]});for(let H=x+2.5;H<_-2;H+=3.2)t.add("table",H,T,-.9,{anchor:[H,T-.2]}),t.add("chair",H+.8,T,-.9,{ry:-1.2,anchor:[H,T-.2]})}if(S.hidden!==void 0){const H=S.hidden,U=T+H*yt,F=_-Ie-6,k=_-Ie;i.fillRect(F,U,F+Ie,U+yt,ot.Brick),i.fillRect(k,U,k+Ie,U+yt,ot.Plaster,I),i.fillRect(F,U+yt-tn,k+Ie,U+yt,ot.Plaster,I),n.crates.push({x:(F+k)/2+.4,y:U+.05})}S.flag&&(t.add("flag",x+(_-x)*.62,D-yt*1.6,ke+.3,{anchor:[x+(_-x)*.62,D-.2]}),t.add("flagMark",x+(_-x)*.62,D-yt*1.6,ke+.33,{anchor:[x+(_-x)*.62,D-.2]}));for(let H=0;H<2;H++){const U=H?_+.1:x-.1,F=T+yt*(1+e.next()*(R-1));t.add("vine",U,F,Ng-.2,{anchor:[H?_-.3:x+.3,F]})}return D};u({x0:9,x1:29,floors:7,tint:1,tank:!0,stairs:!0,balconyR:[1,3,5],doorL:!1}),i.fillRect(29,Ut+yt*2-.4,33.5,Ut+yt*2,ot.Wood),i.fillRect(29,Ut+yt*4-.4,33.5,Ut+yt*4,ot.Wood),a(30,31.5,Ut,Ut+yt*4+1.1),u({x0:34,x1:51,floors:5,tint:2,shop:"lokanta",balconyL:[2,4],roof:"tile"}),u({x0:52,x1:61,floors:9,tint:6,roof:"flat",balconyR:[3,6]}),i.fillRect(61,Ut+yt*3-.4,68,Ut+yt*3,ot.Wood),u({x0:68,x1:93,floors:12,tint:3,shop:"kahve",stairs:!0,flag:!0,tank:!0,balconyL:[3,5,9],balconyR:[2,6,10]}),u({x0:95,x1:112,floors:8,tint:4,tank:!1,roof:"flat",balconyR:[2,4,6],hidden:7});const f=112,p=122,v=Ut+8*yt,d=Ut+7*yt;for(let S=f;S<p;S+=.5){const T=(S-f)/(p-f),x=v+(d-v)*T-Math.sin(T*Math.PI)*1.2;i.fillRect(S,x-.25,S+.5,x+0,ot.Wood)}t.add("ropePost",f+.3,v,-1.3,{anchor:[f-.5,v-.2]}),t.add("ropePost",p+.3,d,-1.3,{anchor:[p+1,d-.2]});for(let S=0;S<10;S++){const T=(S+.5)/10,x=f+(p-f)*T,_=v+(d-v)*T-Math.sin(T*Math.PI)*1.2+1.2;t.add("rope",x,_,-1.3,{rz:Math.PI/2+(d-v)/(p-f),s:[1,1.05,1],anchor:[x,_-1.35]})}u({x0:122,x1:149,floors:7,tint:5,stairs:!0,tank:!0,balconyR:[1,3,5]}),n.pads.push({x:153.5,y:Ut,power:25,anchor:[153.5,Ut-.2],alive:!0,cooldown:0}),n.pads.push({x:114.5,y:Ut,power:23,anchor:[114.5,Ut-.2],alive:!0,cooldown:0});for(const S of[151,157])t.add("table",S,Ut,-.9,{anchor:[S,Ut-.2]}),t.add("chair",S+.8,Ut,-.9,{ry:-1,anchor:[S,Ut-.2]});u({x0:159,x1:178,floors:10,tint:7,roof:"tile",balconyL:[2,4,7],hidden:9,tank:!1});const m=184,g=212,M=13;i.fillRect(m-1,Ut-.5,g+10,Ut+.5,ot.Concrete);for(let S=0;S<M;S++){const T=Ut+S*yt;for(const x of[m,m+9,m+18,g-.8])i.fillRect(x,T,x+.8,T+yt,ot.Concrete);{const x=S%2?m+2:g-5;i.fillRect(m,T+yt-tn,x,T+yt,ot.Concrete),i.fillRect(x+3,T+yt-tn,g+.4,T+yt,ot.Concrete),a(x+.4,x+2.6,T,T+yt+1.1),i.fillRect(m+.8,T+yt-tn-.25,g-.8,T+yt-tn,ot.Metal)}S%3===1&&i.bgRect(m+.8,T,m+9,T+yt,8),S%2===0&&t.add("crate",m+5+S%3*4,T,-.9,{anchor:[m+5+S%3*4,T-.2]}),S%3===0&&t.add("cone",m+12,T,-.4,{anchor:[m+12,T-.2]}),r(m+14,T+yt-tn)}t.add("signInsaat",m+5,Ut+2,ke+.12,{anchor:null});for(let S=1;S<10;S++){const T=Ut+S*yt;i.fillRect(g+.4,T-.3,g+6,T,ot.Wood),t.add("scaffold",g+3.2,T-yt,-.3,{anchor:[g+3.2,T-.1]})}n.platforms.push({kind:"elevator",ax:g+8,ay:Ut+.5,bx:g+8,by:Ut+9*yt,period:16,phase:0,w:3.2,h:.4,x:0,y:0,vx:0,vy:0});const b=g+12.5,y=84;i.fillRect(b-.75,Ut,b+.75,y,ot.Metal),i.fillRect(m+2,y,b+8,y+.8,ot.Metal);for(let S=Ut+1;S<y;S+=2)t.add("craneSeg",b,S,-.9,{anchor:null,s:[1.4,1,1]});for(let S=m+3;S<b+8;S+=2)t.add("craneSeg",S,y+.4,-.9,{anchor:null,rz:Math.PI/2,s:[1,1,1]});a(b+.78,b+1.9,Ut,y+1.2,!1),n.platforms.push({kind:"crane",ax:m+4,ay:70,bx:b-4,by:70,period:18,phase:.3,w:4.2,h:.6,x:0,y:0,vx:0,vy:0}),n.crates.push({x:b+6,y:y+.9}),u({x0:238,x1:260,floors:9,tint:2,stairs:!0,tank:!0,balconyL:[2,6],balconyR:[1,4,7]});const C=u({x0:263,x1:281,floors:4,tint:4,roof:"flat",shop:"kahve"});i.fillRect(266,C,267,C+9,ot.Metal),i.fillRect(277,C,278,C+9,ot.Metal),i.fillRect(264.5,C+9,279.5,C+9.6,ot.Metal),i.fillRect(265.5,C+9.6,278.5,C+15,ot.Metal),t.add("tankDecor",272,C+9.6-2.4,ke+1.4,{anchor:null,s:[4.6,2.2,1]}),a(279.55,280.45,C,C+9.6+1.1),n.crates.push({x:272,y:C+15.1});for(const S of[32,58.5,94,117,151,158,181,236,262,285])o(S,Ut);const A=(S,T,x,_)=>{const R=Math.floor(Math.hypot(x-S,_-T)/.9);for(let I=1;I<R;I++){const D=I/R,V=S+(x-S)*D,H=T+(_-T)*D-Math.sin(D*Math.PI)*1.4;t.add("stringBulb",V,H,-1.25,{anchor:[I<R/2?S-.6:x+.6,(I<R/2?T:_)-.3]})}};A(29,Ut+yt*3-.2,34,Ut+yt*3-.2),A(51,Ut+yt*2.6,52,Ut+yt*2.6),A(61,Ut+yt*4.5,68,Ut+yt*4.5),A(149,Ut+yt*2.5,159,Ut+yt*2.5),A(93,Ut+yt*3.3,95,Ut+yt*3.3),A(260,Ut+yt*2.5,263,Ut+yt*2.5),t.add("laundry",31.5,Ut+yt*3.5,-1.1,{anchor:[29.3,Ut+yt*3.5]}),t.add("laundry",64.5,Ut+yt*5.3,-1.1,{anchor:[61.3,Ut+yt*5.3]}),i.fillRect(140,64,147,64.6,ot.Metal),n.crates.push({x:143.5,y:64.7});for(let S=10;S<qt-10;S+=1.5)for(let T=i.h-2;T>2;T--){const x=Math.floor(S/j);if(!i.solidCell(x,T)||i.solidCell(x,T+1))continue;const _=(T+1)*j;_<Ns+2||i.boxSolid(S-.4,_+.05,S+.4,_+2.1)||!i.solidAt(S-.4,_-.1)||!i.solidAt(S+.4,_-.1)||n.spawns.push({x:S,y:_,zone:Math.floor(S/50)})}for(const[S,T,x,_]of s){const R=Math.floor(S/j),I=Math.ceil(T/j);for(let D=R;D<I;D++){let V=Math.floor((x+.3)/j);const H=Math.floor((_-.9)/j);for(;V<=H;){if(!i.solidCell(D,V)){V++;continue}let U=V;for(;U<V+6&&i.solidCell(D,U);)U++;!i.solidCell(D,U)&&(U-V)*j<=1.05&&i.clearRect(D*j,V*j,(D+1)*j,U*j),V=U+1}}}return n}class oh{constructor(t={quality:2}){this.group=new de,this.ferries=[],this.gullData=[],this.tmpM=new ce,this.time=0;const e=this.centerX=t.centerX??qt/2,n=t.width??qt+600,s=new Di(7),a=new De({depthWrite:!1,uniforms:{uTime:{value:0},uSun:{value:new lt(.62,.36)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} ",fragmentShader:`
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
        }`});this.sky=new ft(new Re(n*3.2,1400),a),this.sky.position.set(e,380,-900),this.sky.renderOrder=-10,this.group.add(this.sky);const r=this.skyline(s,n*1.8,3811932,5913200,2.4,1);r.position.set(e,0,-520),this.group.add(r);const o=this.skyline(s,n*1.3,4928614,6965888,1.6,.7);o.position.set(e+60,0,-330),this.group.add(o);const c=this.galataTower();c.position.set(e+30,18,-330),c.scale.setScalar(2.4),this.group.add(c);const l=new Re(.9,.9),h=new _e({color:new At(1,.75,.4).multiplyScalar(2.2),toneMapped:!1,fog:!0}),u=t.quality>=2?1400:600,f=new Us(l,h,u);for(let d=0;d<u;d++){const m=s.chance(.5)?-515:-325,g=e+(s.next()-.5)*n*(m<-400?1.7:1.25),M=6+Math.pow(s.next(),1.6)*(m<-400?34:22),b=.6+s.next()*1.4;this.tmpM.makeScale(b,b,b).setPosition(g,M,m),f.setMatrixAt(d,this.tmpM)}f.frustumCulled=!1,this.group.add(f);for(let d=0;d<4;d++){const m=this.ferry(),g=-60-d*45,M=e-n*.6,b=e+n*.6;m.position.set(M+s.next()*(b-M),4.6,g);const y=(3+s.next()*3)*(d%2?-1:1);y<0&&(m.rotation.y=Math.PI),m.scale.setScalar(1.6+d*.25),this.group.add(m),this.ferries.push({g:m,speed:y,x0:M,x1:b})}const p=Ot([[K(.5,.12,.16),"#f4f4f4"],[K(.9,.04,.3),"#e8e8ee",[-.55,.12,0],[0,0,.45]],[K(.9,.04,.3),"#e8e8ee",[.55,.12,0],[0,0,-.45]],[K(.2,.05,.31),"#333",[-.98,.33,0],[0,0,.45]],[K(.2,.05,.31),"#333",[.98,.33,0],[0,0,-.45]]]),v=26;this.gulls=new Us(p,new ge({vertexColors:!0,roughness:.8}),v);for(let d=0;d<v;d++)this.gullData.push({x:e+(s.next()-.5)*n,y:40+s.next()*50,z:-10-s.next()*60,vx:(4+s.next()*4)*(s.chance(.5)?1:-1),ph:s.next()*6,s:.9+s.next()*.6});this.gulls.frustumCulled=!1,this.group.add(this.gulls)}skyline(t,e,n,s,a,r){const o=[],c=new At(n),l=new At(s);let h=-e/2;for(;h<e/2;){const p=(6+t.next()*12)*a,v=(4+t.next()*10)*a,d=c.clone().lerp(l,t.next());if(o.push([K(p,v,4),"#"+d.getHexString(),[h+p/2,4+v/2+Math.sin(h*.004)*6*a+6,0]]),t.next()<.12*r){const m=h+p/2,g=4+v+Math.sin(h*.004)*6*a+6,M=(5+t.next()*3)*a;o.push([K(M*3,M*1.2,6),"#"+d.getHexString(),[m,g+M*.6,0]]),o.push([be(M,14),"#"+d.clone().multiplyScalar(1.1).getHexString(),[m,g+M*1.2,0]]),o.push([be(M*.55,10),"#"+d.getHexString(),[m-M*1.2,g+M*1,0]]),o.push([be(M*.55,10),"#"+d.getHexString(),[m+M*1.2,g+M*1,0]]);const b=t.chance(.5)?4:2;for(let y=0;y<b;y++){const C=(y<2?1:1.6)*(y%2?1:-1)*M*1.9,A=M*(2.4+(y<2?.3:0));o.push([Lt(.35*a,.45*a,A,6),"#"+d.clone().multiplyScalar(1.15).getHexString(),[m+C,g+A/2,0]]),o.push([new ls(.6*a,2.6*a,6),"#"+d.getHexString(),[m+C,g+A+1.3*a,0]])}}h+=p*(.6+t.next()*.5)}const u=Ot(o);return new ft(u,new _e({vertexColors:!0,fog:!0}))}galataTower(){const t=new de,e=new ge({color:10128026,roughness:.9}),n=new ge({color:4864602,roughness:.9}),s=new ge({color:3813456,roughness:.6,metalness:.3}),a=new ft(new xn(3.4,3.8,22,20),e);a.position.y=11,t.add(a);const r=new ft(new xn(4.2,4.2,.6,20),n);r.position.y=22.3,t.add(r);const o=new ft(new xn(3.2,3.3,3.6,20),e);o.position.y=24.2,t.add(o);const c=new ft(new ls(3.6,7.5,20),s);c.position.y=29.8,t.add(c);const l=new ft(new xn(.05,.12,2.2,6),s);l.position.y=34.6,t.add(l);const h=new _e({color:new At(1,.75,.45).multiplyScalar(2.5),toneMapped:!1});for(let u=0;u<9;u++){const f=-Math.PI/2+(u-4)*.33,p=new ft(new Re(.55,1.3),h);if(p.position.set(Math.cos(f)*3.25,24.2,-Math.sin(f)*3.25),p.lookAt(Math.cos(f)*10,24.2,-Math.sin(f)*10),t.add(p),u%2===0)for(const v of[8,15]){const d=p.clone();d.position.y=v,d.position.multiplyScalar(1),d.position.set(Math.cos(f)*3.65,v,-Math.sin(f)*3.65),t.add(d)}}return new _e({color:16756848,transparent:!0,opacity:.25,depthWrite:!1,toneMapped:!1,blending:Kn}),new ft(new Ze(30,20,10,0,Math.PI*2,0,Math.PI/2),new _e({color:4206682,fog:!0})),t}ferry(){const t=new de,e=Ot([[K(14,1.6,3.2),"#f2f2f2",[0,.8,0]],[K(14.2,.5,3.3),"#2a2a2a",[0,.1,0]],[K(11,1.3,2.9),"#f6f6f6",[0,2.25,0]],[K(8,1.1,2.6),"#ececec",[0,3.45,0]],[Lt(.55,.6,2,10),"#e8e8e8",[.5,5,0]],[Lt(.58,.58,.5,10),"#222",[.5,6,0]],[K(14.3,.18,3.32),"#c0392b",[0,1.55,0]]]);t.add(new ft(e,new ge({vertexColors:!0,roughness:.5})));const n=new _e({color:new At(1,.85,.55).multiplyScalar(2.4),toneMapped:!1}),s=new ft(new Re(10.4,.5),n);s.position.set(0,2.3,1.47),t.add(s);const a=new ft(new Re(7.4,.45),n);a.position.set(0,3.5,1.32),t.add(a);const r=new _e({color:16760944,transparent:!0,opacity:.35,blending:Kn,depthWrite:!1,toneMapped:!1}),o=new ft(new Re(11,5),r);return o.rotation.x=-Math.PI/2,o.position.set(0,.05,3.5),t.add(o),t}update(t){this.time+=t,this.sky.material.uniforms.uTime.value=this.time;for(const r of this.ferries)r.g.position.x+=r.speed*t,r.speed>0&&r.g.position.x>r.x1&&(r.g.position.x=r.x0),r.speed<0&&r.g.position.x<r.x0&&(r.g.position.x=r.x1),r.g.position.y=4.6+Math.sin(this.time*.8+r.x0)*.08;const e=new ui,n=new fn,s=new L,a=new L;this.gullData.forEach((r,o)=>{r.x+=r.vx*t,r.x>this.centerX+400&&(r.x=this.centerX-400),r.x<this.centerX-400&&(r.x=this.centerX+400);const c=Math.sin(this.time*9+r.ph);n.set(0,r.vx>0?0:Math.PI,Math.sin(this.time*.7+r.ph)*.15),e.setFromEuler(n),s.set(r.s,r.s*(.6+c*.5),r.s),a.set(r.x,r.y+Math.sin(this.time*.9+r.ph)*1.5,r.z),this.tmpM.compose(a,e,s),this.gulls.setMatrixAt(o,this.tmpM)}),this.gulls.instanceMatrix.needsUpdate=!0}}class lh{constructor(t,e=7){this.frontZ=e,this.group=new de,this.uniforms={uTime:{value:0},uLevel:{value:0},uCam:{value:new L},uSky:{value:new At(.85,.45,.6)},uTense:{value:0}},this.level=t;const n=qt+1600,s=new Re(n,900,220,60);s.rotateX(-Math.PI/2),s.translate(qt/2,0,-450+e);const a=`
      uniform float uTime; uniform float uLevel; uniform vec3 uCam; uniform vec3 uSky; uniform float uTense;
      float wave(vec2 p){
        return sin(p.x*0.35+uTime*1.6)*0.22 + sin(p.x*0.9-uTime*2.3+p.y*0.4)*0.09 + sin((p.x+p.y)*0.18+uTime*0.9)*0.3;
      }`,r=new De({transparent:!0,depthWrite:!0,uniforms:this.uniforms,vertexShader:a+`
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
        }`});this.surf=new ft(s,r),this.surf.frustumCulled=!1,this.surf.renderOrder=5,this.group.add(this.surf);const o=new Re(n,1,300,1);o.translate(qt/2,-.5,e);const c=new De({transparent:!0,depthWrite:!1,uniforms:this.uniforms,vertexShader:a+`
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
        }`});this.front=new ft(o,c),this.front.frustumCulled=!1,this.front.renderOrder=6,this.group.add(this.front)}setTense(t){this.uniforms.uTense.value=t}update(t,e){this.uniforms.uTime.value+=t,this.uniforms.uLevel.value=this.level,this.uniforms.uCam.value.copy(e.position)}}function Og(i,t=4,e=qt-4){const n=new de,s=new Di(77),a=-Ci/2-.02,r=-46,o=Ei("asphalt",256).clone();o.needsUpdate=!0,o.wrapS=o.wrapT=ci,o.repeat.set((e-t)/4,(a-r)/4);const c=new ft(new Re(e-t,a-r),new ge({map:o,color:10128026,roughness:.95}));c.rotation.x=-Math.PI/2,c.position.set((t+e)/2,i-.01,(a+r)/2),c.receiveShadow=!0,n.add(c);const l=Ei("stone",256).clone();l.needsUpdate=!0,l.wrapS=l.wrapT=ci,l.repeat.set(10,4);const h=new ge({map:l,color:9075328,roughness:.9});for(const v of[t,e]){const d=new ft(new Re(a-r,i+20),h);d.rotation.y=v===t?-Math.PI/2:Math.PI/2,d.position.set(v,i-(i+20)/2,(a+r)/2),n.add(d)}const u=Pi(128,256,v=>{v.fillStyle="#000",v.fillRect(0,0,128,256);for(let d=10;d<256;d+=32)for(let m=12;m<128;m+=32){const g=Math.random()<.45;v.fillStyle=g?Math.random()<.5?"#ffc070":"#ffe0a0":"#120c18",v.fillRect(m,d,14,18)}});u.wrapS=u.wrapT=ci;const f=[9071226,8022666,10123882,6974086,9075312,8018538],p=new ge({color:6957610,roughness:.8});for(const v of[{z:-9,hMin:4,hMax:13,dim:.85},{z:-24,hMin:8,hMax:22,dim:.6}]){let d=t+1;for(;d<e-4;){const m=5+s.next()*9,g=v.hMin+s.next()*(v.hMax-v.hMin),M=5+s.next()*4;if(d+m>e-1)break;const b=new At(f[s.int(0,f.length-1)]).multiplyScalar(v.dim),y=u.clone();y.needsUpdate=!0,y.repeat.set(m/4,g/8),y.offset.set(s.next(),s.next());const C=new ge({color:b,roughness:.9,emissive:16777215,emissiveMap:y,emissiveIntensity:.55*v.dim}),A=new ft(new je(m,g,M),C);if(A.position.set(d+m/2,i+g/2,v.z-M/2+s.range(-1.5,1.5)),n.add(A),s.chance(.6)){const S=new ft(new xn(.01,m*.62,Math.min(3,m*.3),4,1),p);S.rotation.y=Math.PI/4,S.scale.set(1,1,M/m),S.position.set(A.position.x,i+g+Math.min(3,m*.3)/2,A.position.z),n.add(S)}d+=m+s.range(.3,2.5)}}return n}class Bg{constructor(t,e){this.scene=t,this.terrain=new gg,this.group=new de,this.props=new Ig(this.terrain),Ug(this.props),this.data=Fg(this.terrain,this.props),this.props.finalize(),this.terrain.dirty.clear(),this.terrainRenderer=new Lg(this.terrain,e),this.terrainRenderer.update(-1),this.background=new oh({quality:e}),this.water=new lh(Ns),this.lightPool=new kg(t,this.props,[2,4,6,8][e]),this.group.add(Og(16),this.background.group,this.terrainRenderer.group,this.props.group,this.water.group),t.add(this.group)}update(t,e,n,s){this.terrainRenderer.update(16),this.background.update(t),this.water.update(t,e),this.lightPool.update(t,n,s)}dispose(){this.scene.remove(this.group),this.terrainRenderer.dispose(),this.props.dispose(),this.group.traverse(t=>{const e=t;e.isMesh&&e.geometry?.dispose()})}}class ic{constructor(t,e,n){this.max=t,this.ps=[],this.free=[];const s=new Re(1,1),a=this.geo=new Gm;a.index=s.index,a.setAttribute("position",s.attributes.position),a.setAttribute("uv",s.attributes.uv),this.aOff=new es(new Float32Array(t*3),3),this.aCol=new es(new Float32Array(t*4),4),this.aSz=new es(new Float32Array(t*2),2),this.aOff.setUsage(Ia),this.aCol.setUsage(Ia),this.aSz.setUsage(Ia),a.setAttribute("iOff",this.aOff),a.setAttribute("iCol",this.aCol),a.setAttribute("iSz",this.aSz),a.instanceCount=0;const r=new De({transparent:!0,depthWrite:!1,blending:e?Kn:wi,vertexShader:`
        attribute vec3 iOff; attribute vec4 iCol; attribute vec2 iSz; varying vec2 vUv; varying vec4 vCol;
        void main(){
          vUv = uv; vCol = iCol;
          float c = cos(iSz.y), s = sin(iSz.y);
          vec2 p = mat2(c, -s, s, c) * position.xy * iSz.x;
          vec4 mv = modelViewMatrix * vec4(iOff, 1.0);
          mv.xy += p;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:n?`
        varying vec2 vUv; varying vec4 vCol;
        void main(){ vec2 d = vUv - 0.5; float r = dot(d,d)*4.0; float a = smoothstep(1.0, 0.0, r);
          float n = fract(sin(dot(floor(vUv*6.0), vec2(12.9,78.2)))*437.5);
          gl_FragColor = vec4(vCol.rgb * (0.85 + n*0.15), vCol.a * a); }`:`
        varying vec2 vUv; varying vec4 vCol;
        void main(){ vec2 d = vUv - 0.5; float r = length(d)*2.0; float a = pow(max(0.0, 1.0 - r), 1.6);
          gl_FragColor = vec4(vCol.rgb, vCol.a * a); }`});r.toneMapped=!1,this.mesh=new ft(a,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=e?9:8;for(let o=t-1;o>=0;o--)this.free.push(o),this.ps.push({alive:!1})}spawn(t){const e=this.free.pop();e!==void 0&&Object.assign(this.ps[e],t,{alive:!0,life:t.max})}update(t,e){let n=0;for(let s=0;s<this.max;s++){const a=this.ps[s];if(!a.alive)continue;if(a.life-=t,a.life<=0){a.alive=!1,this.free.push(s);continue}a.vy-=Wn*a.grav*t,a.vx+=e*.6*t*(a.grav<.1?1:.2);const r=Math.exp(-a.drag*t);a.vx*=r,a.vy*=r,a.vz*=r,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.size+=a.grow*t,a.rot+=a.vr*t;const o=a.life/a.max;this.aOff.setXYZ(n,a.x,a.y,a.z),this.aCol.setXYZW(n,a.r,a.g,a.b,a.a*Math.min(1,o*2.2)*Math.min(1,(1-o)*12+.2)),this.aSz.setXY(n,Math.max(.01,a.size),a.rot),n++}this.geo.instanceCount=n,this.aOff.needsUpdate=!0,this.aCol.needsUpdate=!0,this.aSz.needsUpdate=!0}}class zg{constructor(t,e){this.terrain=t,this.group=new de,this.debris=[],this.m=new ce,this.q=new ui,this.e=new fn,this.v=new L,this.sc=new L,this.wind=0;const n=[.4,.7,1,1.3][e];this.smoke=new ic(Math.floor(1400*n),!1,!0),this.fire=new ic(Math.floor(1e3*n),!0,!1),this.group.add(this.smoke.mesh,this.fire.mesh),this.maxDebris=Math.floor(260*n),this.debrisMesh=new Us(new je(1,1,1),new ge({roughness:.9}),this.maxDebris),this.debrisMesh.castShadow=e>=2,this.debrisMesh.frustumCulled=!1,this.debrisMesh.count=0,this.debrisMesh.instanceColor=new es(new Float32Array(this.maxDebris*3),3),this.group.add(this.debrisMesh)}puff(t,e,n,s={}){const a=s.color??[.55,.5,.52];for(let r=0;r<n;r++){const o=Math.random()*Math.PI*2,c=(s.speed??3)*(.3+Math.random()),l=.8+Math.random()*.4;this.smoke.spawn({x:t+(Math.random()-.5)*.4,y:e+(Math.random()-.5)*.4,z:(s.z??.6)+(Math.random()-.5)*1.2,vx:Math.cos(o)*c,vy:Math.sin(o)*c+(s.up??1),vz:(Math.random()-.5)*c*.5,max:(s.life??1.6)*(.6+Math.random()*.8),size:(s.size??1)*(.6+Math.random()*.6),grow:(s.size??1)*1.2,r:a[0]*l,g:a[1]*l,b:a[2]*l,a:s.a??.75,drag:2.2,grav:s.grav??-.04,rot:Math.random()*6,vr:(Math.random()-.5)*2})}}sparks(t,e,n,s={}){const a=s.color??[3,1.6,.5];for(let r=0;r<n;r++){const o=Math.random()*Math.PI*2,c=(s.speed??10)*(.3+Math.random());this.fire.spawn({x:t,y:e,z:(s.z??.8)+(Math.random()-.5),vx:Math.cos(o)*c,vy:Math.sin(o)*c,vz:(Math.random()-.5)*3,max:(s.life??.6)*(.5+Math.random()),size:(s.size??.25)*(.5+Math.random()),grow:-.1,r:a[0],g:a[1],b:a[2],a:1,drag:1.5,grav:s.grav??.6,rot:0,vr:0})}}flame(t,e,n,s,a=.5){this.fire.spawn({x:t+(Math.random()-.5)*.1,y:e,z:.1+(Math.random()-.5)*.2,vx:n+(Math.random()-.5),vy:s,vz:0,max:.25+Math.random()*.15,size:a,grow:-a*1.5,r:3,g:1.4+Math.random()*.6,b:.4,a:1,drag:3,grav:0,rot:0,vr:0})}glow(t,e,n,s,a=.25,r=.9){this.fire.spawn({x:t,y:e,z:r,vx:0,vy:0,vz:0,max:a,size:n,grow:n*2,r:s[0],g:s[1],b:s[2],a:1,drag:0,grav:0,rot:0,vr:0})}explosion(t,e,n){this.glow(t,e,n*3.2,[3,1.8,.8],.22),this.glow(t,e,n*1.6,[4,3.4,2.4],.12);for(let s=0;s<14+n*6;s++){const a=Math.random()*Math.PI*2,r=n*(2+Math.random()*5);this.fire.spawn({x:t,y:e,z:.8+(Math.random()-.5)*1.5,vx:Math.cos(a)*r,vy:Math.sin(a)*r+2,vz:(Math.random()-.5)*2,max:.35+Math.random()*.35,size:n*(.5+Math.random()*.6),grow:n*.8,r:3,g:1.2+Math.random(),b:.3,a:1,drag:4,grav:-.1,rot:0,vr:0})}this.sparks(t,e,10+n*6,{speed:n*9}),this.puff(t,e,10+n*6,{size:n*.9,speed:n*2.5,life:2.4,color:[.32,.28,.3],up:1.5}),this.puff(t,e,6+n*3,{size:n*.6,speed:n*4,life:1.2,color:[.7,.62,.55],up:.5,grav:.2})}splash(t,e,n=24,s=1){for(let a=0;a<n;a++){const r=Math.PI*(.2+Math.random()*.6),o=(6+Math.random()*8)*s;this.smoke.spawn({x:t+(Math.random()-.5)*.8,y:e,z:1+(Math.random()-.5)*2,vx:Math.cos(r)*o*.5,vy:Math.sin(r)*o,vz:(Math.random()-.5)*2,max:.8+Math.random()*.5,size:.25+Math.random()*.35,grow:.2,r:.85,g:.97,b:1,a:.95,drag:.6,grav:1,rot:0,vr:0})}}bubbles(t,e,n=6){for(let s=0;s<n;s++)this.smoke.spawn({x:t+(Math.random()-.5),y:e,z:1.5,vx:0,vy:2+Math.random()*2,vz:0,max:1.2,size:.15+Math.random()*.2,grow:0,r:.8,g:1,b:1,a:.7,drag:1,grav:-.05,rot:0,vr:0})}addDebris(t,e,n,s,a,r=.22){let o=this.debris.find(c=>!c.alive);o||(this.debris.length>=this.maxDebris?o=this.debris.reduce((c,l)=>c.life<l.life?c:l):(o={},this.debris.push(o))),Object.assign(o,{x:t,y:e,z:(Math.random()-.5)*2.4,vx:s,vy:a,vz:(Math.random()-.5)*2,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,vr:(Math.random()-.5)*14,s:r*(.6+Math.random()*.9),life:4+Math.random()*3,color:n,alive:!0,rest:0})}update(t){this.smoke.update(t,this.wind),this.fire.update(t,this.wind);let e=0;for(const n of this.debris){if(!n.alive)continue;if(n.life-=t,n.life<=0){n.alive=!1;continue}if(n.rest<1){n.vy-=Wn*t;const a=n.x+n.vx*t,r=n.y+n.vy*t;this.terrain&&this.terrain.solidAt(a,r)?(this.terrain.solidAt(a,n.y)?this.terrain.solidAt(n.x,r)?(n.vx*=-.3,n.vy*=-.3):(n.y=r,n.vx*=-.4):(n.x=a,n.vy*=-.3,n.vx*=.6),n.vr*=.6,Math.abs(n.vy)<1&&Math.abs(n.vx)<1&&(n.rest+=t*4)):(n.x=a,n.y=r),n.z+=n.vz*t,n.rx+=n.vr*t,n.rz+=n.vr*.7*t}const s=Math.min(1,n.life);this.e.set(n.rx,n.ry,n.rz),this.q.setFromEuler(this.e),this.v.set(n.x,n.y,n.z),this.sc.setScalar(n.s*s),this.m.compose(this.v,this.q,this.sc),this.debrisMesh.setMatrixAt(e,this.m),this.debrisMesh.setColorAt(e,n.color),e++}this.debrisMesh.count=e,this.debrisMesh.instanceMatrix.needsUpdate=!0,this.debrisMesh.instanceColor&&(this.debrisMesh.instanceColor.needsUpdate=!0)}}class Hg{constructor(t){this.x=qt/2,this.y=30,this.dist=34,this.tx=this.x,this.ty=this.y,this.tdist=34,this.minDist=12,this.maxDist=160,this.manualUntil=0,this.manual=!1,this.overview=!1,this.shakeAmt=0,this.shakeT=0,this.time=0,this.followX=0,this.followY=0,this.followActive=!1,this.cam=new en(36,t,.5,2e3)}halfExtents(t=this.dist){const e=Math.tan(Jo.degToRad(this.cam.fov/2))*t;return[e*this.cam.aspect,e]}follow(t,e){this.followX=t,this.followY=e,this.followActive=!0}pan(t,e,n){const[,s]=this.halfExtents(),a=s*2/n;this.tx-=t*a,this.ty+=e*a,this.x=this.tx,this.y=this.ty,this.manual=!0,this.overview=!1}zoomBy(t){this.tdist=Le(this.tdist*t,this.minDist,this.maxDist),this.overview=!1}setOverview(t){this.overview=t,t&&(this.manual=!1)}recenter(){this.manual=!1,this.overview=!1,this.tdist=Math.min(this.tdist,40)}shake(t){this.shakeAmt=Math.min(1.6,this.shakeAmt+t)}overviewDist(){const t=Math.tan(Jo.degToRad(this.cam.fov/2));return Math.max(qt*.52/(t*this.cam.aspect),Tn*.52/t)}update(t,e=!0){this.time+=t,this.overview?(this.tx=qt/2,this.ty=Tn*.48,this.tdist=this.overviewDist()):!this.manual&&this.followActive&&(this.tx=this.followX,this.ty=this.followY+1.5);const n=this.overview?3:this.manual?30:5;this.x=dr(this.x,this.tx,n,t),this.y=dr(this.y,this.ty,n,t),this.dist=dr(this.dist,this.tdist,6,t);const[s,a]=this.halfExtents(),r=Math.max(0,qt/2-s+20),o=Math.min(a-4,Tn/2),c=Math.max(o,Tn+6-a);this.x=Le(this.x,qt/2-r,qt/2+r),this.y=Le(this.y,o,c),this.manual&&(this.tx=Le(this.tx,qt/2-r,qt/2+r),this.ty=Le(this.ty,o,c));let l=0,h=0;this.shakeAmt>.001&&e&&(this.shakeT+=t*40,l=(Math.sin(this.shakeT*1.3)+Math.sin(this.shakeT*2.7))*.25*this.shakeAmt,h=(Math.cos(this.shakeT*1.7)+Math.sin(this.shakeT*3.1))*.25*this.shakeAmt),this.shakeAmt*=Math.exp(-t*5);const u=Math.max(this.dist,Ci/2+4),f=u*.13;this.cam.position.set(this.x+l,this.y+f+h,u+Ci/2),this.cam.lookAt(this.x+l*.5,this.y+h*.5,0),this.cam.far=u+1500,this.cam.updateProjectionMatrix()}screenToWorld(t,e,n,s){const r=new L(t/n*2-1,-(e/s)*2+1,.5).unproject(this.cam).sub(this.cam.position).normalize(),o=-this.cam.position.z/r.z;return[this.cam.position.x+r.x*o,this.cam.position.y+r.y*o]}worldToScreen(t,e,n,s,a){const r=new L(t,e,n).project(this.cam);return[(r.x*.5+.5)*s,(-r.y*.5+.5)*a,r.z<1]}}const sc=new Map;function Vt(i,t=.7,e=0,n={}){const s=i+t+e+(n.map?n.map.uuid:"")+(n.emissive??"");let a=sc.get(s);return a||(a=new ge({color:i,roughness:t,metalness:e,...n}),sc.set(s,a)),a}const wa=new Map;function ac(i,t){const e=i+t;let n=wa.get(e);return n||(n=Pi(64,64,s=>{s.fillStyle=i,s.fillRect(0,0,64,64),s.fillStyle=t;for(let a=4;a<64;a+=12)s.fillRect(a,0,2,64)}),n.wrapS=n.wrapT=ci,n.repeat.set(3,1),wa.set(e,n)),n}function rc(i,t){const e="tr"+i+t;let n=wa.get(e);return n||(n=Pi(64,64,s=>{s.fillStyle=i,s.fillRect(0,0,64,64),s.fillStyle=t,s.fillRect(0,0,6,64),s.fillRect(12,0,6,64)}),wa.set(e,n)),n}const vt={sph:new Ze(1,20,16),sphLo:new Ze(1,10,8),cyl:new xn(1,1,1,12),cap:new Eo(1,1,6,12),box:new je(1,1,1),torus:new Ti(1,.28,8,16,Math.PI),cone:new ls(1,1,12)};function _t(i,t,e,n=[0,0,0],s){const a=new ft(i,t);return a.scale.set(...e),a.position.set(...n),a.castShadow=!0,s?.add(a),a}class ch{constructor(t,e=0,n="#ffffff"){this.def=t,this.familyColor=n,this.root=new de,this.body=new de,this.hips=new de,this.torso=new de,this.head=new de,this.armL=new de,this.armR=new de,this.foreL=new de,this.foreR=new de,this.legL=new de,this.legR=new de,this.shinL=new de,this.shinR=new de,this.hand=new de,this.jetpack=new de,this.chute=new de,this.flames=[],this.t=Math.random()*10,this.blink=2,this.anim="idle",this.face="idle",this.facing=1,this.facingSmooth=1,this.aimAngle=0,this.animT=0,this.thrusting=!1,this.opacity=1,this.allMats=[],this.flipDir=1;const s=t,a=s.costumes[e%s.costumes.length];this.hipH=s.leg+.08,this.root.add(this.body),this.body.position.y=this.hipH,this.body.add(this.hips);const r=Vt(s.skin,.6),o=a.stripes?Vt("#ffffff",.75,0,{map:ac(a.jacket,"rgba(255,255,255,0.28)")}):a.track?Vt("#ffffff",.6,0,{map:rc(a.jacket,a.accent)}):Vt(a.jacket,a.leather?.35:.75,a.leather?.15:0),c=a.stripes?Vt("#ffffff",.75,0,{map:ac(a.pants,"rgba(255,255,255,0.22)")}):a.track?Vt("#ffffff",.6,0,{map:rc(a.pants,a.accent)}):Vt(a.pants,.8),l=Vt(a.shirt,.7),h=Vt(a.shoes,.35,.1),u=Vt("#e8b84a",.25,.9);for(const[F,k,Q]of[[this.legL,this.shinL,-1],[this.legR,this.shinR,1]]){F.position.set(Q*s.bodyW*.45,0,0),this.hips.add(F);const Z=s.leg*.5;_t(vt.cap,c,[.1+s.bodyW*.12,Z*.5,.1+s.bodyW*.12],[0,-Z*.5,0],F),k.position.y=-Z,F.add(k),_t(vt.cap,c,[.09+s.bodyW*.1,Z*.45,.09+s.bodyW*.1],[0,-Z*.5,0],k),_t(vt.sph,h,[.12,.08,.2],[0,-Z-.02,.06],k)}this.hips.add(this.torso);const f=s.bodyW,p=s.bodyH;_t(vt.cap,o,[f*.62,p*.38,f*.5],[0,p*.45,0],this.torso),s.belly>0&&_t(vt.sph,a.vest?Vt(a.jacket,.8):l,[f*.55+s.belly*.35,p*.4+s.belly*.2,f*.45+s.belly*.55],[0,p*.32,.05+s.belly*.1],this.torso),_t(vt.box,l,[f*.38,p*.45,.02],[0,p*.68,f*.48+s.belly*.15],this.torso).rotation.x=-.15,a.tie&&(_t(vt.box,Vt(a.tie,.5),[.06,p*.5,.025],[0,p*.6,f*.5+s.belly*.18],this.torso).rotation.x=-.18),a.vest&&_t(vt.cap,Vt(a.jacket,.85),[f*.64,p*.3,f*.52],[0,p*.5,0],this.torso),a.hoodie&&_t(vt.box,Vt(a.accent,.5,0,{emissive:a.accent,emissiveIntensity:.8}),[f*.5,.04,.02],[0,p*.4,f*.52],this.torso),_t(vt.cyl,Vt(this.familyColor,.4,0,{emissive:this.familyColor,emissiveIntensity:.25}),[f*.66,.05,f*.54],[0,p*.08,0],this.torso),s.acc.includes("chain")&&_t(vt.torus,u,[f*.38,f*.38,f*.3],[0,p*.8,f*.42+s.belly*.1],this.torso).rotation.set(Math.PI,0,0);const v=p*.82;for(const[F,k,Q]of[[this.armL,this.foreL,-1],[this.armR,this.foreR,1]]){F.position.set(Q*(s.shoulder*.62+.04),v,0),this.torso.add(F);const Z=s.arm*.5;_t(vt.sph,o,[.11+f*.08,.12,.11+f*.08],[0,0,0],F),_t(vt.cap,o,[.07+f*.08,Z*.42,.07+f*.08],[0,-Z*.5,0],F),k.position.y=-Z,F.add(k),_t(vt.cap,o,[.065+f*.07,Z*.4,.065+f*.07],[0,-Z*.45,0],k);const pt=s.acc.includes("gloves")?Vt("#1a1a1a",.5):r;if(_t(vt.sph,pt,[.085,.09,.085],[0,-Z-.02,0],k),Q>0&&(this.hand.position.set(0,-Z-.05,.05),k.add(this.hand)),Q<0&&s.acc.includes("watch")&&_t(vt.cyl,u,[.08,.04,.08],[0,-Z+.06,0],k),Q>0&&s.acc.includes("rings")&&_t(vt.cyl,u,[.05,.03,.05],[.04,-Z-.04,.05],k),Q<0&&s.acc.includes("tesbih"))for(let Mt=0;Mt<9;Mt++){const ne=Mt/9*Math.PI*2;_t(vt.sphLo,Vt("#7a1a1a",.3),[.025,.025,.025],[Math.cos(ne)*.07,-Z-.12+Math.sin(ne)*.07,.05],k)}}const d=s.head;this.head.position.y=p+d*.82,this.torso.add(this.head),_t(vt.cyl,r,[.1,.12,.1],[0,-d*.85,0],this.head);const m=_t(vt.sph,r,[d,d*(s.female?1.02:.98),d*.95],[0,0,0],this.head);m.castShadow=!0;for(const F of[-1,1])_t(vt.sph,r,[d*.16,d*.22,d*.1],[F*d*.95,-d*.02,0],this.head);const g=d*.1,M=d*.36,b=d*.8,y=s.eyes==="big"?.26:s.eyes==="squint"?.19:.22,C=s.eyes==="glow"?Vt("#000",1,0,{emissive:a.accent,emissiveIntensity:3}):Vt("#ffffff",.25),A=s.eyes==="glow"?Vt("#fff",1,0,{emissive:"#ffffff",emissiveIntensity:4}):Vt("#1a1410",.2);for(const F of[-1,1]){_t(vt.sph,C,[d*y,d*y*(s.eyes==="squint"?.75:1.1),d*y*.6],[F*M,g,b],this.head);const k=_t(vt.sph,A,[d*y*.48,d*y*.55,d*y*.3],[F*M,g,b+d*y*.5],this.head),Q=_t(vt.sph,r,[d*y*1.12,d*y*1.2,d*y*.7],[F*M,g+d*y*1.1,b+.005],this.head),Z=_t(vt.box,Vt(s.hairColor==="#e8e8e8"?"#d8d8d8":s.hair==="bald"?"#2a2020":s.hairColor,.8),[d*.36,d*.06*s.brows,d*.08],[F*M,g+d*.34,b+.02],this.head);F<0?(this.pupilL=k,this.lidL=Q,this.browL=Z):(this.pupilR=k,this.lidR=Q,this.browR=Z)}if(s.eyes==="glow"){_t(vt.sph,Vt("#050508",1),[d*.86,d*.7,d*.5],[0,0,d*.5],this.head).renderOrder=-1;for(const F of[this.pupilL,this.pupilR,this.lidL,this.lidR,this.browL,this.browR])F.visible=F===this.pupilL||F===this.pupilR;this.pupilL.position.z+=d*.15,this.pupilR.position.z+=d*.15}_t(vt.sph,Vt(s.skin,.55),[d*.16,d*.15,d*.18],[0,-d*.08,d*.95],this.head);const S=Vt(s.lips??"#5a1a1a",.5),T=-d*.4,x=d*.85;this.mouthSmile=_t(vt.torus,S,[d*.2,d*.15,d*.15],[0,T+d*.08,x],this.head),this.mouthSmile.rotation.z=Math.PI,this.mouthFrown=_t(vt.torus,S,[d*.18,d*.12,d*.15],[0,T-d*.06,x],this.head),this.mouthO=_t(vt.sph,Vt("#3a0a0a",.6),[d*.14,d*.17,d*.08],[0,T,x+.01],this.head),this.mouthFlat=_t(vt.box,S,[d*.3,d*.05,d*.06],[0,T,x+.02],this.head),s.acc.includes("goldTooth")&&_t(vt.box,u,[d*.06,d*.06,d*.03],[d*.06,T+d*.02,x+.03],this.head);const _=Vt(s.hairColor,.85);if(s.mustache==="thick"||s.mustache==="white"){const F=s.mustache==="white"?Vt("#f0f0f0",.9):Vt("#2a1a14",.9);for(const k of[-1,1]){const Q=_t(vt.cap,F,[d*.09,d*.17,d*.09],[k*d*.17,-d*.24,d*.92],this.head);Q.rotation.z=k*1.25,Q.rotation.x=.2}}else if(s.mustache==="thin")for(const F of[-1,1]){const k=_t(vt.box,Vt("#2a1a14",.9),[d*.22,d*.04,d*.05],[F*d*.12,-d*.26,d*.94],this.head);k.rotation.z=F*.2}switch(s.beard==="full"&&_t(vt.sph,Vt("#1a1414",.95),[d*.62,d*.42,d*.5],[0,-d*.52,d*.38],this.head),s.beard==="stubble"&&_t(vt.sph,Vt("#3a2e28",1,0,{transparent:!0,opacity:.35}),[d*.86,d*.55,d*.85],[0,-d*.38,d*.08],this.head),s.hair){case"slick":_t(vt.sph,Vt(s.hairColor,.25,.2),[d*1.03,d*.7,d*1.02],[0,d*.32,-d*.08],this.head);break;case"bald":_t(vt.sph,Vt(s.skin,.25,.1),[d*1.005,d*.98,d*.955],[0,.002,0],this.head);break;case"sides":for(const F of[-1,1])_t(vt.sph,_,[d*.3,d*.45,d*.6],[F*d*.82,d*.05,-d*.15],this.head);_t(vt.sph,_,[d*.85,d*.5,d*.4],[0,d*0,-d*.6],this.head);break;case"short":_t(vt.sph,_,[d*1.03,d*.62,d*1],[0,d*.42,-d*.05],this.head);break;case"spiky":_t(vt.sph,_,[d*1.02,d*.6,d*1],[0,d*.42,-d*.05],this.head);for(let F=0;F<9;F++){const k=F/9*Math.PI*2;_t(vt.cone,_,[d*.18,d*.5,d*.18],[Math.cos(k)*d*.5,d*.85,Math.sin(k)*d*.45-d*.05],this.head).rotation.set(Math.sin(k)*.6,0,-Math.cos(k)*.6)}break;case"bob":_t(vt.sph,_,[d*1.1,d*1,d*1.05],[0,d*.12,-d*.1],this.head),_t(vt.box,_,[d*1.6,d*.3,d*.4],[0,d*.62,d*.62],this.head).rotation.x=.4;break;case"pony":_t(vt.sph,_,[d*1.05,d*.8,d*1.02],[0,d*.25,-d*.08],this.head),_t(vt.cap,_,[d*.2,d*.5,d*.2],[0,-d*.1,-d*1.1],this.head).rotation.x=.5;break;case"hood":{const F=Vt(a.jacket,.85);_t(vt.sph,F,[d*1.18,d*1.18,d*1.12],[0,d*.06,-d*.12],this.head),_t(vt.torus,F,[d*.95,d*1.05,d*.6],[0,-d*.05,d*.62],this.head).rotation.z=0;break}}if(s.acc.includes("earrings"))for(const F of[-1,1])_t(vt.sph,u,[.03,.05,.03],[F*d*.96,-d*.25,.02],this.head);if(s.acc.includes("earpiece")&&_t(vt.sph,Vt("#111",.3),[.04,.05,.04],[d*.98,-d*.02,.02],this.head),s.acc.includes("cigar")&&(_t(vt.cyl,Vt("#5a3418",.8),[.025,.2,.025],[d*.25,-d*.42,d*.98],this.head).rotation.set(1.3,0,.5),_t(vt.sph,Vt("#ff6020",1,0,{emissive:"#ff4010",emissiveIntensity:3}),[.03,.03,.03],[d*.36,-d*.44,d*1.12],this.head)),s.glasses&&s.glasses!=="none"){const F=s.glasses==="dark"?Vt("#050505",.1,.5):s.glasses==="gold"?Vt("#3a2a10",.1,.6):Vt("#ff3aa0",.15,.3,{emissive:"#ff3aa0",emissiveIntensity:.4}),k=s.glasses==="color"?Vt("#30e0ff",.3):u;for(const Q of[-1,1])_t(vt.sph,F,[d*.27,d*.2,d*.08],[Q*M,g,b+d*.14],this.head);_t(vt.box,k,[d*1.5,d*.04,d*.04],[0,g+d*.12,b+d*.12],this.head)}if(s.hat!=="none"){const F=Vt(s.hatColor||"#222",.7);if(s.hat==="fedora")_t(vt.cyl,F,[d*1.45,d*.06,d*1.35],[0,d*.62,0],this.head),_t(vt.cyl,F,[d*.78,d*.55,d*.74],[0,d*.9,0],this.head),_t(vt.cyl,Vt("#8a1a22",.6),[d*.8,d*.12,d*.76],[0,d*.72,0],this.head);else if(s.hat==="flatcap")_t(vt.sph,F,[d*1.05,d*.4,d*1.05],[0,d*.6,0],this.head),_t(vt.box,F,[d*.9,d*.06,d*.5],[0,d*.56,d*.9],this.head).rotation.x=.15;else{_t(vt.sph,F,[d*1.04,d*.55,d*1.04],[0,d*.48,0],this.head);const k=_t(vt.box,F,[d*.95,d*.06,d*.7],[0,d*.5,s.hat==="capBack"?-d*1.1:d*1.1],this.head);k.rotation.x=s.hat==="capBack"?-.15:.15}}const R=this.jetpack,I=Vt("#c8a040",.3,.8),D=Vt("#2a2a30",.5,.6);_t(vt.cap,I,[.11,.18,.11],[-.12,0,0],R),_t(vt.cap,I,[.11,.18,.11],[.12,0,0],R),_t(vt.box,D,[.36,.2,.08],[0,.05,.08],R),_t(vt.cone,D,[.09,.12,.09],[-.12,-.28,0],R).rotation.x=Math.PI,_t(vt.cone,D,[.09,.12,.09],[.12,-.28,0],R).rotation.x=Math.PI;const V=new _e({color:new At(1,.6,.2).multiplyScalar(3),transparent:!0,opacity:.9,toneMapped:!1,depthWrite:!1,blending:Kn});for(const F of[-.12,.12]){const k=_t(vt.cone,V,[.08,.5,.08],[F,-.58,0],R);k.rotation.x=Math.PI,k.castShadow=!1,this.flames.push(k)}R.position.set(0,p*.55,-f*.5-.12),R.visible=!1,this.torso.add(R);const H=new ft(new Ze(1.2,16,6,0,Math.PI*2,0,Math.PI/2.4),new ge({side:Je,roughness:.8,map:Pi(128,32,F=>{for(let k=0;k<8;k++)F.fillStyle=k%2?"#f4f0e6":this.familyColor,F.fillRect(k*16,0,16,32)})}));H.position.y=2.4,H.scale.y=.6,H.castShadow=!0,this.chute.add(H);for(const F of[-1,1])for(const k of[-1,1]){const Q=_t(vt.cyl,Vt("#ddd",.8),[.008,1.3,.008],[F*.55,1.75,k*.3],this.chute);Q.rotation.z=-F*.4,Q.castShadow=!1}this.chute.visible=!1,this.root.add(this.chute);const U=new Map;this.root.traverse(F=>{const k=F;if(!k.isMesh)return;const Q=k.material;let Z=U.get(Q);Z||(Z=Q.clone(),Z._wasTransparent=Q.transparent,Z._baseOp=Q.opacity,U.set(Q,Z),this.allMats.push(Z)),k.material=Z}),this.setFace("idle")}setFace(t){this.face=t;const e=h=>{for(const u of[this.mouthSmile,this.mouthO,this.mouthFlat,this.mouthFrown])u.visible=u===h},n=this.def.head;let s=0,a=0,r=0,o=1;switch(t){case"happy":e(this.mouthSmile),s=-.1,a=.03;break;case"smug":e(this.mouthSmile),s=.15,r=.45;break;case"angry":e(this.mouthFrown),s=.45,a=-.04,r=.25;break;case"focus":e(this.mouthFlat),s=.2,r=.3;break;case"scared":e(this.mouthO),s=-.4,a=.06,o=.6;break;case"surprised":e(this.mouthO),s=-.2,a=.08,o=.8;break;case"hurt":e(this.mouthFrown),s=-.35,r=.6;break;case"dizzy":e(this.mouthO),r=.4,o=.5;break;case"sad":e(this.mouthFrown),s=-.45,r=.3;break;default:e(this.def.female?this.mouthSmile:this.mouthFlat);break}this.browL.rotation.z=-s,this.browR.rotation.z=s;const c=n*.1+n*.34+a*n*2;this.browL.position.y=c,this.browR.position.y=c,this._lid=r,this.pupilL.scale.setScalar(1),this.pupilR.scale.setScalar(1);const l=this.def.eyes==="big"?.26:this.def.eyes==="squint"?.19:.22;for(const h of[this.pupilL,this.pupilR])h.scale.set(n*l*.48*o,n*l*.55*o,n*l*.3)}setAnim(t){t!==this.anim&&(this.anim=t,this.animT=0)}setOpacity(t){if(!(Math.abs(t-this.opacity)<.01)){this.opacity=t;for(const e of this.allMats){const n=e.transparent;e.transparent=t<1||e._wasTransparent,e.opacity=e._baseOp*t,n!==e.transparent&&(e.needsUpdate=!0)}}}update(t,e,n){const s=this.def,a=s.gait;this.t+=t,this.animT+=t;const r=this.t,o=this.animT;this.facingSmooth+=(this.facing-this.facingSmooth)*Math.min(1,t*12);let c=this.facingSmooth*.95;const l={hipY:this.hipH,bodyRotZ:0,bodyRotX:0,torsoX:a.lean*.5,torsoZ:0,headX:0,headZ:0,headY:0,aL:.08,aR:-.08,aLx:0,aRx:0,fL:0,fR:0,lL:0,lR:0,sL:0,sR:0,legSpread:0},h=r*(this.anim==="run"?13:8.5)*a.speed;switch(this.anim){case"idle":{const d=Math.sin(r*2.2);l.hipY+=d*.008,l.torsoX+=d*.02,l.aL=.12+d*.03,l.aR=-.12-d*.03,l.headX=Math.sin(r*.7)*.05,l.headZ=Math.sin(r*.5)*.06,a.jitter&&(l.headZ+=Math.sin(r*17)*.05,l.torsoZ=Math.sin(r*13)*.04),s.id==="riza"&&(l.aLx=-.4,l.fL=-1.2,l.aRx=-.4,l.fR=-1.2),s.id==="kemal"&&(l.aLx=.6,l.fL=-.8,l.fR=-.5,l.aRx=-.3);break}case"walk":case"run":{const d=this.anim==="run",m=(d?.95:.6)*(.6+a.swing*.4),g=Math.sin(h),M=Math.cos(h);l.lL=g*m,l.lR=-g*m,l.sL=Math.max(0,-M)*m*1.2,l.sR=Math.max(0,M)*m*1.2,l.aLx=-g*m*.9*a.swing,l.aRx=g*m*.9*a.swing,l.fL=-.3-(d?.9:.2),l.fR=-.3-(d?.9:.2),l.hipY+=Math.abs(Math.sin(h))*.05*a.bounce*(d?1.6:1),l.torsoZ=Math.sin(h)*a.sway*.4,l.torsoX=a.lean+(d?.25:.05),l.headZ=-l.torsoZ*.6,a.jitter&&(l.headZ+=Math.sin(r*23)*.08);break}case"crouch":l.hipY=this.hipH*.6,l.lL=-1.1,l.lR=-.9,l.sL=2,l.sR=1.8,l.torsoX=.4,l.aLx=-.6,l.aRx=-.6,l.fL=-1.2,l.fR=-1.2;break;case"slide":l.hipY=this.hipH*.45,l.lL=-1.4,l.lR=-1.2,l.sL=.2,l.sR=.3,l.torsoX=-.7,l.aL=1.2,l.aR=-1.2;break;case"jump":l.lL=-.9,l.lR=-.4,l.sL=1.4,l.sR=.8,l.aL=1.8,l.aR=-1.8,l.torsoX=-.1;break;case"flip":{l.lL=-1.3,l.lR=-1.3,l.sL=2.1,l.sR=2.1,l.aLx=-1.2,l.aRx=-1.2,l.fL=-1.5,l.fR=-1.5,l.bodyRotX=-Math.min(1,o/.55)*Math.PI*2*(this.flipDir||1);break}case"fall":{l.aL=2.4+Math.sin(r*22)*.6,l.aR=-2.4-Math.sin(r*22+1)*.6,l.lL=Math.sin(r*18)*.8,l.lR=-Math.sin(r*18)*.8,l.sL=.6,l.sR=.6,l.headX=-.2;break}case"fly":l.lL=.2+Math.sin(r*6)*.15,l.lR=.1-Math.sin(r*6)*.15,l.sL=.5,l.sR=.6,l.aLx=-.9,l.aRx=-.9,l.fL=-.4,l.fR=-.4,l.torsoX=.25,l.headX=-.15;break;case"chute":l.aL=2.6,l.aR=-2.6,l.fL=.3,l.fR=-.3,l.lL=Math.sin(r*2)*.3,l.lR=-Math.sin(r*2)*.3,l.sL=.3,l.sR=.3;break;case"hang":l.aL=2.9,l.aR=-2.9,l.lL=Math.sin(r*3)*.2,l.lR=-Math.sin(r*3)*.2,l.torsoX=-.1,l.headX=.2,c=this.facingSmooth*1.4;break;case"climb":{const d=Math.sin(r*7*Math.max(.2,Math.min(1,Math.abs(n)/3+(e>.1?.5:0))));l.aL=2.6+d*.4,l.aR=-2.6+d*.4,l.lL=-.6-d*.5,l.lR=-.6+d*.5,l.sL=1,l.sR=1,c=3.14;break}case"swing":l.aL=2.8,l.aR=-2.8,l.lL=-.3,l.lR=.3,l.sL=.8,l.sR=.4;break;case"tumble":l.bodyRotX=r*14*(this.flipDir||1),l.aL=1.5,l.aR=-1.5,l.lL=.6,l.lR=-.6;break;case"down":l.hipY=.25,l.bodyRotX=-1.45,l.aL=1.4,l.aR=-1.4,l.lL=.2,l.lR=-.2,l.headX=-.2;break;case"getup":{const d=Math.min(1,o/.5);l.hipY=.25+(this.hipH-.25)*d,l.bodyRotX=-1.45*(1-d),l.lL=-.9*(1-d),l.sL=1.5*(1-d);break}case"hurt":l.torsoX=-.3,l.headX=-.3,l.aL=.9,l.aR=-.9;break;case"aim":{l.aRx=-Math.PI/2-this.aimAngle,l.fR=0,l.aR=-.1,l.aLx=-1.1,l.fL=-.9,l.headX=-this.aimAngle*.4,l.torsoX=.05,l.hipY+=Math.sin(r*2.2)*.006,c=this.facingSmooth*Math.PI/2*.85;break}case"swim":l.aL=2+Math.sin(r*5)*.8,l.aR=-2-Math.sin(r*5+1.5)*.8,l.lL=Math.sin(r*6)*.5,l.lR=-Math.sin(r*6)*.5;break;case"drown":l.aL=2.8+Math.sin(r*15)*.4,l.aR=-2.8-Math.sin(r*15)*.4,l.headX=-.4;break;case"dead":l.hipY=.2,l.bodyRotX=-1.5,l.aL=1.6,l.aR=-1.6;break;case"victory":this.victoryPose(l,r,o),c=Math.sin(r*.8)*.3;break;case"defeat":this.defeatPose(l,r,o),c=.2;break}this.root.rotation.y=c,this.body.position.y=l.hipY,this.body.rotation.x=l.bodyRotX,this.body.rotation.z=l.bodyRotZ,this.torso.rotation.x=l.torsoX,this.torso.rotation.z=l.torsoZ,this.head.rotation.x=l.headX,this.head.rotation.z=l.headZ,this.head.rotation.y=l.headY,this.armL.rotation.set(l.aLx,0,-l.aL),this.armR.rotation.set(l.aRx,0,-l.aR),this.foreL.rotation.x=l.fL,this.foreR.rotation.x=l.fR,this.legL.rotation.x=-l.lL,this.legR.rotation.x=-l.lR,this.legL.rotation.z=-l.legSpread,this.legR.rotation.z=l.legSpread,this.shinL.rotation.x=l.sL,this.shinR.rotation.x=l.sR,this.blink-=t;let f=this._lid||0;this.blink<0&&(f=1,this.blink<-.12&&(this.blink=2+Math.random()*3));const p=s.head,v=s.eyes==="big"?.26:s.eyes==="squint"?.19:.22;for(const d of[this.lidL,this.lidR])d.position.y=p*.1+p*v*(1.25-f*1.05);for(const d of this.flames)d.visible=this.jetpack.visible&&this.thrusting,d.scale.y=.4+Math.random()*.35}victoryPose(t,e,n){switch(this.def.victory){case"laugh":t.aLx=-.5,t.fL=-1.3,t.aRx=-.5,t.fR=-1.3,t.torsoX=-.2+Math.abs(Math.sin(e*9))*.15,t.headX=-.3,t.hipY+=Math.abs(Math.sin(e*9))*.03;break;case"fingerGuns":t.aRx=-1.5,t.aLx=-1.5,t.aL=.3,t.aR=-.3,t.torsoZ=Math.sin(e*4)*.1,t.hipY+=Math.sin(e*8)*.02;break;case"flex":t.aL=1.5,t.aR=-1.5,t.fL=-1.9-Math.sin(e*5)*.2,t.fR=-1.9-Math.sin(e*5)*.2,t.aLx=-.3,t.aRx=-.3,t.legSpread=.2;break;case"hairFlip":t.aR=-2.6,t.fR=-1.6,t.headZ=Math.sin(e*3)*.3,t.torsoZ=.15,t.aLx=.4;break;case"spin":this.root.rotation.y=e*9,t.aL=1.6,t.aR=-1.6,t.hipY+=Math.abs(Math.sin(e*9))*.1;break;case"rubHands":t.aLx=-1.2,t.aRx=-1.2,t.fL=-1+Math.sin(e*16)*.2,t.fR=-1-Math.sin(e*16)*.2,t.aL=-.35,t.aR=.35,t.torsoX=.2;break;case"dance":t.aL=1.4+Math.sin(e*8)*.8,t.aR=-1.4+Math.sin(e*8)*.8,t.lL=Math.sin(e*8)*.6,t.lR=-Math.sin(e*8)*.6,t.torsoZ=Math.sin(e*8)*.25,t.hipY+=Math.abs(Math.sin(e*8))*.08;break;case"vanish":t.aL=.3,t.aR=-.3,this.setOpacity(.35+.65*Math.abs(Math.cos(e*2)));break;case"tesbih":t.aLx=-1.3,t.fL=-.6+Math.sin(e*10)*.6,t.aRx=.5,t.fR=-.6,t.headX=-.15;break;case"money":t.aR=-2.4+Math.sin(e*10)*.5,t.aL=2.4-Math.sin(e*10+1)*.5,t.headX=-.2;break;case"thumbs":t.aRx=-1.4,t.aLx=-1.4,t.fR=-.2,t.fL=-.2,t.hipY+=Math.abs(Math.sin(e*6))*.12;break;default:t.aL=2.6,t.aR=-2.6;break}}defeatPose(t,e,n){switch(this.def.defeat){case"cry":t.aLx=-2.2,t.aRx=-2.2,t.fL=-1.4,t.fR=-1.4,t.headX=.4,t.torsoX=.3+Math.sin(e*12)*.04;break;case"facepalm":t.aRx=-2.4,t.fR=-1.9,t.headX=.45,t.torsoX=.2;break;case"kneel":t.hipY=this.hipH*.55,t.lL=-1.5,t.sL=1.6,t.lR=.3,t.sR=1.6,t.torsoX=.5,t.headX=.5,t.aL=.2,t.aR=-.2;break;case"collapse":t.hipY=.22,t.bodyRotX=1.45,t.aL=2.6,t.aR=-2.6;break;case"tantrum":t.aL=2.2+Math.sin(e*20)*.5,t.aR=-2.2-Math.sin(e*20)*.5,t.hipY+=Math.abs(Math.sin(e*10))*.08,t.lL=Math.sin(e*10)*.4;break}}dispose(){for(const t of this.allMats)t.dispose();this.root.traverse(t=>{const e=t;e.isMesh&&e.geometry&&!Object.values(vt).includes(e.geometry)&&e.geometry.dispose()})}}const Gg=4.2,Vg=7.2,oc=5,Ea=class Ea{constructor(t,e,n,s=0){this.def=t,this.team=e,this.hp=100,this.alive=!0,this.x=0,this.y=0,this.vx=0,this.vy=0,this.w=.7,this.h=1.55,this.onGround=!1,this.facing=1,this.state="normal",this.stateT=0,this.jetOn=!1,this.thrusting=!1,this.fuel=oc,this.chute=!1,this.chuteArmed=!1,this.shield=0,this.fallProtect=!1,this.superJump=!1,this.invisible=0,this.aiming=!1,this.ride=null,this.rope=null,this.hangY=0,this.hangDir=1,this.airT=0,this.flipT=0,this.highJumpAvail=!1,this.hurtT=0,this.stepT=0,this.inWater=!1,this.lastDamageBy=-1,this.turnDamage=0,this.lastHitTime=-10,this.crouch=!1,this.climbLad=null,this.climbCd=0,this.dropT=0,this.id=Ea.nextId++,this.model=new ch(t,s,n),this.shieldMesh=new ft(new Ze(1.15,24,16),new De({transparent:!0,depthWrite:!1,blending:Kn,uniforms:{uT:{value:0},uC:{value:new At(.3,.9,1.6)}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vV=normalize(-mv.xyz); vP=position; gl_Position=projectionMatrix*mv; }",fragmentShader:`varying vec3 vN; varying vec3 vV; varying vec3 vP; uniform float uT; uniform vec3 uC;
        void main(){ float f = pow(1.0-abs(dot(vN,vV)), 2.2); float hex = step(0.92, fract(vP.y*6.0+uT)) * 0.3; gl_FragColor = vec4(uC*(f+hex+0.05), f*0.9+0.08); }`})),this.shieldMesh.position.y=.8,this.shieldMesh.visible=!1,this.model.root.add(this.shieldMesh)}get cx(){return this.x}get cy(){return this.y+this.h*.5}get headY(){return this.y+this.h}get busy(){return this.state==="tumble"||this.state==="down"||this.state==="getup"}collides(t,e,n,s=this.h,a=this.y){return this.dropT>0&&(a=-1),t.terrain.boxSolidChar(e-this.w/2,n,e+this.w/2,n+s,a)}exitLadderTop(t){for(const e of[this.facing,-this.facing])for(let n=.4;n<=1.8;n+=.1){const s=this.x+e*n;for(let a=-.6;a<=1.4;a+=.05){const r=this.y-a,o=this.climbLad;if(!(o&&s>o.x0-.05&&s<o.x1+.05)&&!this.collides(t,s,r)&&this.collides(t,s,r-.08)&&t.terrain.solidAt(s,r-.1)){if(this.collides(t,(this.x+s)/2,Math.max(r,this.y)+.05))break;this.x=s,this.y=r,this.vy=0,this.vx=0,this.facing=e,this.onGround=!0,this.climbCd=.35;return}}}}resetTurn(t){this.fuel=oc,this.jetOn=!1,this.superJump=!1,t&&(this.fuel=999)}knock(t,e){if(!this.alive)return;const n=this.shield>0?.45:1;this.vx+=t*n,this.vy+=e*n,this.rope=null,this.chute=!1,Math.hypot(t,e)*n>4&&(this.state="tumble",this.stateT=0,this.onGround=!1,this.model.flipDir=t*this.facing>0?-1:1,this.ride=null)}inLadder(t){for(const e of t.map.ladders)if(this.x>e.x0&&this.x<e.x1&&this.y+.2>=e.y0&&this.y<e.y1)return e;return null}update(t,e,n){this.stateT+=t,this.hurtT-=t,this.flipT-=t,this.dropT>0&&(this.dropT-=t),this.climbCd>0&&(this.climbCd-=t);const s=n.terrain,a=Wn*n.gravityMul;if(!this.alive){this.state==="drowned"?(this.vy=-1.2,this.y+=this.vy*t):(this.vy-=a*t,this.moveY(n,this.vy*t),this.vx*=.9,this.moveX(n,this.vx*t));return}if(this.state==="victory"||this.state==="defeat"){this.vx=0,this.vy-=a*t,this.moveY(n,this.vy*t);return}const r=n.waterLevel;if(r>this.y+this.h*.9){this.drown(n);return}const o=r>this.y+.3;if(o&&!this.inWater&&Math.abs(this.vy)>3&&(n.particles.splash(this.x,r,18),J.play("splash",.6)),this.inWater=o,(this.x<-6||this.x>qt+6)&&this.y<r+3){this.drown(n);return}if(this.ride){const m=this.ride,g=m.y+m.h/2;Math.abs(this.x-m.x)<m.w/2+this.w*.3&&Math.abs(this.y-g)<.3&&this.vy<=.5?(this.moveX(n,m.vx*t),this.y=g,m.vy>0&&this.collides(n,this.x,this.y)&&(this.y=g)):this.ride=null}const c=this.onGround;switch(this.onGround=this.ride!==null||this.collides(n,this.x,this.y-.06),this.onGround?(this.airT=0,this.chute=!1):this.airT+=t,this.state){case"climb":{const m=this.inLadder(n);if(!m){this.state="normal",e.my>0&&(this.vy=4,this.exitLadderTop(n));break}this.climbLad=m;const g=(m.x0+m.x1)/2;if(this.vx=e.mx!==0?e.mx*2.5:Le((g-this.x)*8,-3,3),this.vy=e.my*4.2,e.mx!==0&&(this.facing=e.mx>0?1:-1),e.jump&&(this.state="normal",this.vy=7,this.vx=this.facing*4,J.play("jump")),this.moveX(n,this.vx*t),this.state==="climb"&&(this.x=Le(this.x,m.x0,m.x1)),this.moveY(n,this.vy*t)&&this.vy>0&&this.state==="climb"){let b=!1;for(const y of[this.x,g]){for(let C=.1;C<=1.05&&!b;C+=.05)!this.collides(n,y,this.y+C)&&this.y+C<m.y1&&(this.x=y,this.y+=C,b=!0);if(b)break}}if(this.state==="climb"&&e.my>0&&this.y>m.y1-.45){const b=this.x,y=this.y;this.exitLadderTop(n),(this.x!==b||this.y!==y)&&(this.state="normal")}return this.onGround&&e.my<0&&(this.state="normal"),this.post(t,n)}case"hang":{if(this.vx=0,this.vy=0,e.my>.5||e.jump){const m=this.x+this.hangDir*(this.w+.15);this.collides(n,m,this.hangY+.02)?this.state="normal":(this.x=m,this.y=this.hangY+.02,this.state="normal",J.play("jump",.6))}else(e.my<-.5||this.stateT>8)&&(this.state="normal",this.y-=.1);return this.post(t,n)}case"rope":{const m=this.rope;this.vy-=a*t,this.vx+=e.mx*13*t,e.my!==0&&(m.len=Le(m.len-e.my*6*t,1.5,28)),this.vx*=Math.exp(-.25*t),this.vy*=Math.exp(-.25*t);let g=this.x+this.vx*t,M=this.cy+this.vy*t;const b=g-m.ax,y=M-m.ay,C=Math.hypot(b,y);if(C>m.len){g=m.ax+b/C*m.len,M=m.ay+y/C*m.len;const T=b/C,x=y/C,_=this.vx*T+this.vy*x;_>0&&(this.vx-=_*T,this.vy-=_*x)}const A=g-this.x,S=M-this.cy;return this.moveX(n,A),this.moveY(n,S),this.vx!==0&&(this.facing=this.vx>0?1:-1),e.jump&&(this.rope=null,this.state="normal",this.vy+=4,J.play("jump")),this.post(t,n)}case"tumble":{this.vy-=a*t,this.vx*=Math.exp(-.3*t),this.moveX(n,this.vx*t)&&(this.vx*=-.45,n.particles.puff(this.x,this.cy,3,{size:.4,speed:1}));const g=-this.vy;return this.moveY(n,this.vy*t)&&g>0&&(this.fallDamage(n,g),g>7?(this.vy=g*.32,this.vx*=.65,J.play("land",.8),n.particles.puff(this.x,this.y,4,{size:.5,speed:1.5})):(this.vy=0,this.vx*=.5)),this.onGround&&Math.abs(this.vx)<1.2&&Math.abs(this.vy)<1.2&&this.stateT>.25&&(this.state="down",this.stateT=0,this.vx=0),this.stateT>6&&(this.state="normal"),this.post(t,n)}case"down":return this.vx*=.8,this.vy-=a*t,this.moveY(n,this.vy*t)&&(this.vy=0),this.stateT>.7&&(this.state="getup",this.stateT=0),this.post(t,n);case"getup":return this.vy-=a*t,this.moveY(n,this.vy*t)&&(this.vy=0),this.stateT>.5&&(this.state="normal",this.stateT=0),this.post(t,n);case"slide":return this.vx*=Math.exp(-2.2*t),this.vy-=a*t,this.moveX(n,this.vx*t)&&(this.vx=0),this.moveY(n,this.vy*t)&&(this.vy=0),(this.stateT>.6||Math.abs(this.vx)<1.5)&&(this.state="normal",this.h=1.55,this.collides(n,this.x,this.y)&&(this.h=1)),this.post(t,n)}const l=this.def.gait.speed,h=this.onGround&&e.my<-.5&&Math.abs(e.mx)<.3;if(h&&this.ride===null&&this.state==="normal"){const m=Math.floor((this.y-.05)/j);[this.x-this.w*.3,this.x,this.x+this.w*.3].some(M=>s.getCell(Math.floor(M/j),m)===ot.Stair)&&!this.inLadder(n)&&(this.dropT=.22,this.onGround=!1)}this.crouch=h;const u=h?1.05:1.55;u>this.h&&this.collides(n,this.x,this.y,u)||(this.h=u);const f=this.inLadder(n);if(f&&this.climbCd<=0&&Math.abs(e.my)>.5&&!(this.onGround&&e.my<0&&this.y<=f.y0+.1)&&!this.jetOn)return this.state="climb",this.vx=0,this.vy=0,this.chute=!1,this.post(t,n);this.chuteArmed&&!this.onGround&&this.vy<-7&&(this.chute=!0,this.chuteArmed=!1,J.play("flip",.6));const p=this.onGround&&s.getCell(Math.floor(this.x/j),Math.floor((this.y-.1)/j))===11;if(this.onGround){const m=e.mx*(e.run?Vg:Gg)*l*(o?.55:1)*(this.crouch?0:1);if(Math.abs(e.mx)>.1?(this.vx+=Le(m-this.vx,-(p?6:45)*t,(p?6:45)*t),this.facing=e.mx>0?1:-1):this.vx*=Math.exp(-(p?.8:14)*t),e.run&&e.my<-.5&&Math.abs(this.vx)>4.5&&(this.state="slide",this.stateT=0,this.h=1,this.vx*=1.3,J.play("flip",.5)),e.jump){const g=this.superJump?1.45:1;Math.abs(this.vx)>5.5?(this.vy=11.5*g,this.vx=this.facing*8,this.flipT=.55,this.model.flipDir=1,J.play("flip")):(this.vy=11*g,this.vx=this.facing*5.2),this.onGround=!1,this.ride=null,this.highJumpAvail=!0,J.play("jump",1,this.def.voice)}else if(e.flip){const g=this.superJump?1.4:1;this.vy=14.5*g,this.vx=-this.facing*2.6,this.flipT=.6,this.model.flipDir=-1,this.onGround=!1,this.ride=null,this.highJumpAvail=!1,J.play("flip")}}else Math.abs(e.mx)>.1&&(this.vx=Le(this.vx+e.mx*9*t,-7.5,7.5),this.facing=e.mx>0?1:-1),e.jump&&this.highJumpAvail&&this.airT<.3&&this.vy>0&&(this.vy=15*(this.superJump?1.3:1),this.highJumpAvail=!1,this.flipT=.5,this.model.flipDir=-1,J.play("flip"));if(this.thrusting=!1,this.jetOn&&e.jet&&this.fuel>0?(this.thrusting=!0,this.vy+=a*2.05*t,this.vy>9.5&&(this.vy=9.5),this.vx=Le(this.vx+e.mx*18*t,-9,9),Math.abs(e.mx)<.1&&(this.vx*=Math.exp(-1.5*t)),this.fuel=Math.max(0,this.fuel-t),this.onGround=!1,this.ride=null,n.particles.flame(this.x-this.facing*.32,this.y+.75,-this.facing*.5,-7,.45),Math.random()<.5&&n.particles.puff(this.x-this.facing*.3,this.y+.5,1,{size:.35,speed:.8,life:1.2,up:-2,color:[.85,.82,.86],a:.5})):this.jetOn&&!this.onGround&&(this.vx=Le(this.vx+e.mx*10*t,-9,9)),this.chute&&!this.onGround?(this.vy-=a*t,this.vy<-2.4&&(this.vy+=(-2.4-this.vy)*Math.min(1,t*8)),this.vx+=(n.wind*.9+e.mx*4-this.vx)*Math.min(1,t*2)):this.vy-=a*t,o&&(this.vy*=Math.exp(-3*t),(e.jump||e.my>.5)&&(this.vy=Math.max(this.vy,3.5))),this.vy=Math.max(this.vy,-42),!this.onGround&&this.vy<1.5&&!this.jetOn&&!this.chute&&e.mx*this.facing>.3){const m=this.x+this.facing*(this.w/2+.14);if(s.solidAt(m,this.y+1.2)&&!s.solidAt(m,this.y+1.95)&&!s.solidAt(m,this.y+2.6)){let g=this.y+1.95;for(;g>this.y+.9&&!s.solidAt(m,g-.01);)g-=j*.5;if(g=Math.ceil(g/j)*j,!this.collides(n,this.x,g-1.45))return this.state="hang",this.stateT=0,this.hangY=g,this.hangDir=this.facing,this.y=g-1.45,this.vx=0,this.vy=0,J.play("land",.4),this.post(t,n)}}const v=-this.vy;this.moveX(n,this.vx*t)&&(this.onGround?this.vx=0:this.vx*=.2),this.moveY(n,this.vy*t)&&(v>0&&(this.fallDamage(n,v),v>6&&(J.play("land",Math.min(1,v/20)),n.particles.puff(this.x,this.y,3,{size:.35,speed:1,color:[.7,.65,.6]})),v>24&&this.alive&&(this.state="down",this.stateT=0)),this.vy=0);for(const m of n.map.platforms){const g=m.y+m.h/2;this.vy<=0&&Math.abs(this.x-m.x)<m.w/2+this.w*.3&&this.y<=g&&this.y-this.vy*t>=g-.35&&(v>0&&this.fallDamage(n,v),this.y=g,this.vy=0,this.ride=m,this.onGround=!0)}if(c&&!this.onGround&&this.vy<=0&&!this.thrusting){for(let m=.05;m<=.55;m+=.05)if(this.collides(n,this.x,this.y-m-.02)){this.y-=m,this.onGround=!0;break}}for(const m of n.map.pads)m.cooldown-=t,m.alive&&m.cooldown<=0&&Math.abs(this.x-m.x)<1&&this.y>=m.y-.1&&this.y<m.y+.4&&this.vy<=.1&&(this.vy=m.power,this.onGround=!1,this.flipT=.55,this.model.flipDir=this.facing,m.cooldown=.4,this.ride=null,J.play("boing"),n.particles.sparks(m.x,m.y+.2,10,{color:[.4,2,2.5],speed:6}));this.onGround&&Math.abs(this.vx)>1&&(this.stepT-=t*Math.abs(this.vx),this.stepT<0&&(this.stepT=2.2,J.play("step",.6,.8+Math.random()*.4))),this.post(t,n)}fallDamage(t,e){if(e>18.5&&!this.fallProtect&&!this.inWater){const n=Math.round((e-18.5)*2.6);n>0&&t.damage(this,{amount:n,kind:"fall"})}}drown(t){this.alive&&(this.alive=!1,this.state="drowned",this.hp=0,this.jetOn=!1,this.rope=null,t.particles.splash(this.x,t.waterLevel,30,1.2),J.play("splash"),J.play("drown"),t.onDrown(this))}moveX(t,e){if(e===0)return!1;const n=Math.ceil(Math.abs(e)/.08),s=e/n;for(let a=0;a<n;a++){const r=this.x+s,o=this.y+(this.onGround?.5:0);if(!this.collides(t,r,this.y,this.h,o)){this.x=r;continue}let c=!1;if(this.onGround||this.state==="climb"||this.state==="normal")for(const l of[.25,.5,.6]){if(!this.onGround&&l>.25)break;if(!this.collides(t,r,this.y+l,this.h,this.y+l)){this.x=r,this.y+=l,c=!0;break}}if(!c)return!0}return!1}moveY(t,e){if(e===0)return!1;const n=Math.ceil(Math.abs(e)/.08),s=e/n;for(let a=0;a<n;a++){const r=this.y+s;if(!this.collides(t,this.x,r)){this.y=r;continue}if(s<0){const o=(Math.floor(r/j)+1)*j;o<=this.y+.001&&!this.collides(t,this.x,o)&&(this.y=o),this.onGround=!0}else this.vy=Math.min(0,this.vy);return!0}return!1}post(t,e){if(this.collides(e,this.x,this.y)){for(let n=1;n<24;n++)if(!this.collides(e,this.x,this.y+n*j)){this.y+=n*j;break}}}hurtFlash(){this.hurtT=.6}syncModel(t,e){const n=this.model;n.root.position.set(this.x,this.y,0),n.facing=this.facing,n.jetpack.visible=this.jetOn&&this.alive,n.thrusting=this.thrusting,n.chute.visible=this.chute&&this.alive&&!this.onGround,this.shieldMesh.visible=this.shield>0&&this.alive,this.shieldMesh.material.uniforms.uT.value=e,n.setOpacity(this.invisible>0&&this.alive?.28:1);let s="idle",a=this.hp<30?"sad":"idle";const r=Math.abs(this.vx);if(!this.alive)s=this.state==="drowned"?"drown":"dead",a="dizzy";else switch(this.state){case"victory":s="victory",a="happy";break;case"defeat":s="defeat",a="sad";break;case"climb":s="climb";break;case"hang":s="hang",a="scared";break;case"rope":s="swing",a="happy";break;case"tumble":s="tumble",a="dizzy";break;case"down":s="down",a="dizzy";break;case"getup":s="getup",a="hurt";break;case"slide":s="slide",a="happy";break;default:this.inWater&&!this.onGround?(s="swim",a="scared"):this.onGround?this.crouch?s="crouch":this.aiming&&r<.6?(s="aim",a="focus"):r>5.5?s="run":r>.4&&(s="walk"):this.thrusting?(s="fly",a="happy"):this.chute?(s="chute",a="smug"):this.flipT>0?(s="flip",a="happy"):this.vy<-10?(s="fall",a="scared"):(s="jump",a="surprised")}this.hurtT>0&&this.alive&&this.state==="normal"&&(a="hurt"),n.setAnim(s),n.face!==a&&n.setFace(a),n.update(t,r,this.vy)}};Ea.nextId=0;let ao=Ea;const mn=i=>({start:["Mahalle bizim kardeşim!"],hit:["Ahh!"],kill:["Bu iş burada bitmez!"],water:["Dayı, su geliyor!"],win:["Yanlış mahalleye geldiniz!"],lose:["Ben sana güvenmiştim!"],friendly:["Ulan bizimkini düşürdün!"],...i}),Vn=[{id:"riza",name:"Baba Rıza",title:"Ailenin Babası",head:.46,bodyW:.42,bodyH:.5,belly:.36,leg:.36,arm:.42,shoulder:.4,skin:"#e0a882",hair:"sides",hairColor:"#3a3030",hat:"fedora",hatColor:"#1c1c24",mustache:"thick",beard:"none",brows:1.4,eyes:"normal",costumes:[{jacket:"#1d2233",shirt:"#f2efe8",pants:"#1d2233",tie:"#8a1a22",stripes:!0,shoes:"#111",accent:"#d4a83a"},{jacket:"#3a1a1e",shirt:"#111",pants:"#2a1416",tie:"#d4a83a",stripes:!0,shoes:"#2a1a10",accent:"#d4a83a"}],acc:["chain","cigar","rings"],gait:{speed:.85,bounce:.6,swing:.6,sway:.12,lean:-.08,jitter:0},victory:"laugh",defeat:"facepalm",voice:.7,lines:mn({start:["Sen benim kim olduğumu biliyor musun?","Çocuklar, iş başına!"],kill:["Saygısızlığın bedeli bu!"],win:["Taht benim, şehir benim!"],lose:["Bu iş burada bitmez!"]})},{id:"cemal",name:"Jilet Cemal",title:"Karizma Abidesi",head:.42,bodyW:.32,bodyH:.5,belly:0,leg:.48,arm:.44,shoulder:.36,skin:"#d9a07a",hair:"slick",hairColor:"#101014",hat:"none",mustache:"none",beard:"stubble",brows:1.1,eyes:"normal",glasses:"none",costumes:[{jacket:"#151518",shirt:"#7a1a20",pants:"#22252c",shoes:"#0a0a0a",accent:"#c0c0c0",leather:!0},{jacket:"#5a3420",shirt:"#eee",pants:"#1a1a1a",shoes:"#3a2010",accent:"#d4a83a",leather:!0}],acc:["chain","rings"],gait:{speed:1.05,bounce:.4,swing:.9,sway:.18,lean:.05,jitter:0},victory:"fingerGuns",defeat:"kneel",voice:1,lines:mn({start:["Saçım bozulmasın yeter.","Jilet gibi keserim!"],kill:["Karizmayı çizdirmem."],win:["Stil sonsuzdur, kardeşim."]})},{id:"vedat",name:"Ayı Vedat",title:"Koruma",head:.4,bodyW:.55,bodyH:.58,belly:.1,leg:.4,arm:.52,shoulder:.58,skin:"#c98d6a",hair:"bald",hairColor:"#222",hat:"none",mustache:"none",beard:"full",brows:1.8,eyes:"normal",glasses:"dark",costumes:[{jacket:"#101012",shirt:"#fff",pants:"#101012",tie:"#101012",shoes:"#000",accent:"#888"},{jacket:"#2a2f38",shirt:"#000",pants:"#2a2f38",tie:"#c0392b",shoes:"#000",accent:"#888"}],acc:["earpiece"],gait:{speed:.8,bounce:.9,swing:.5,sway:.2,lean:.12,jitter:0},victory:"flex",defeat:"collapse",voice:.55,lines:mn({start:["Patron emretti.","Ezerim!"],kill:["Sıradaki!"],win:["Kimse geçemez."]})},{id:"asya",name:"Kraliçe Asya",title:"Soğukkanlı Lider",female:!0,lips:"#b0102a",head:.42,bodyW:.3,bodyH:.5,belly:0,leg:.5,arm:.42,shoulder:.33,skin:"#f0c4a4",hair:"bob",hairColor:"#2a0e10",hat:"none",mustache:"none",beard:"none",brows:.8,eyes:"big",costumes:[{jacket:"#b3121f",shirt:"#111",pants:"#b3121f",shoes:"#111",accent:"#e0b84a"},{jacket:"#f2f2f2",shirt:"#b3121f",pants:"#f2f2f2",shoes:"#b3121f",accent:"#e0b84a"}],acc:["earrings","rings"],gait:{speed:1,bounce:.3,swing:.6,sway:.3,lean:0,jitter:0},victory:"hairFlip",defeat:"tantrum",voice:1.5,lines:mn({start:["Taht benimdir.","Bekletmeyi sevmem."],kill:["Elveda tatlım."],win:["Kraliçe her zaman kazanır."],friendly:["Kimin tarafındasın sen?"]})},{id:"sahin",name:"Deli Şahin",title:"Kontrolsüz Güç",head:.44,bodyW:.33,bodyH:.48,belly:0,leg:.44,arm:.45,shoulder:.36,skin:"#e3a985",hair:"spiky",hairColor:"#3a2416",hat:"none",mustache:"thin",beard:"stubble",brows:1.6,eyes:"big",costumes:[{jacket:"#c46a1a",shirt:"#f0e6c8",pants:"#3a3a42",shoes:"#5a3a1a",accent:"#d4a83a"},{jacket:"#2a6a3a",shirt:"#111",pants:"#2a2a2a",shoes:"#111",accent:"#c0392b"}],acc:["chain"],gait:{speed:1.15,bounce:1,swing:1.2,sway:.1,lean:.15,jitter:1},victory:"spin",defeat:"tantrum",voice:1.25,lines:mn({start:["Kim lan o?!","Deli derler bana!"],kill:["HAHAHA! Sıradaki!"],win:["Delilik kazandı!"],lose:["Bu oyun hileli!"]})},{id:"sefa",name:"Çakal Sefa",title:"Kurnaz Tilki",head:.4,bodyW:.26,bodyH:.54,belly:0,leg:.52,arm:.46,shoulder:.3,skin:"#d6a47c",hair:"short",hairColor:"#2a2018",hat:"flatcap",hatColor:"#5a4a3a",mustache:"thin",beard:"none",brows:.9,eyes:"squint",costumes:[{jacket:"#6a4a2a",shirt:"#e8dcc0",pants:"#3a3028",shoes:"#2a1a10",accent:"#e0b84a"},{jacket:"#3a3a52",shirt:"#c0392b",pants:"#2a2a3a",shoes:"#111",accent:"#e0b84a"}],acc:["goldTooth","rings"],gait:{speed:1.05,bounce:.3,swing:.5,sway:.25,lean:.2,jitter:0},victory:"rubHands",defeat:"kneel",voice:1.15,lines:mn({start:["Hehe, plan hazır.","Arkandan dolaşırım."],kill:["Çakal hiç uyumaz!"],win:["Akıl her zaman kazanır."]})},{id:"bilo",name:"Keko Bilo",title:"Mahallenin Neşesi",head:.45,bodyW:.34,bodyH:.46,belly:.08,leg:.42,arm:.42,shoulder:.35,skin:"#e6b08a",hair:"short",hairColor:"#111",hat:"capBack",hatColor:"#e0e0e0",mustache:"thin",beard:"none",brows:1,eyes:"normal",glasses:"color",costumes:[{jacket:"#1fb5b0",shirt:"#fff",pants:"#1fb5b0",shoes:"#fff",accent:"#fff",track:!0},{jacket:"#8a1ab0",shirt:"#ffe03a",pants:"#8a1ab0",shoes:"#ffe03a",accent:"#ffe03a",track:!0}],acc:["chain"],gait:{speed:1.1,bounce:1.3,swing:1.1,sway:.35,lean:-.05,jitter:0},victory:"dance",defeat:"cry",voice:1.3,lines:mn({start:["Naber kanka!","Bu iş bende moruk!"],kill:["Oha! Gitti!"],win:["Mahalle bizim kardeşim!"],lose:["Kanka niye böyle oldu?"]})},{id:"hayalet",name:"Hayalet",title:"Gölgelerin Adamı",head:.42,bodyW:.3,bodyH:.52,belly:0,leg:.48,arm:.44,shoulder:.33,skin:"#b08870",hair:"hood",hairColor:"#0c0c10",hat:"none",mustache:"none",beard:"none",brows:1,eyes:"glow",costumes:[{jacket:"#121218",shirt:"#121218",pants:"#18181e",shoes:"#0a0a0a",accent:"#40e0ff",hoodie:!0},{jacket:"#2a1240",shirt:"#2a1240",pants:"#18101e",shoes:"#0a0a0a",accent:"#ff40a0",hoodie:!0}],acc:["gloves"],gait:{speed:1,bounce:.1,swing:.3,sway:.05,lean:.1,jitter:0},victory:"vanish",defeat:"collapse",voice:.85,lines:mn({start:["...","Beni göremezsin."],kill:["Sessizce."],win:["Gölgeler kazandı."],hit:["Hıh."]})},{id:"kemal",name:"Dayı Kemal",title:"Mahalle Büyüğü",head:.44,bodyW:.36,bodyH:.48,belly:.2,leg:.38,arm:.42,shoulder:.36,skin:"#d8a888",hair:"sides",hairColor:"#e8e8e8",hat:"none",mustache:"white",beard:"none",brows:1.5,eyes:"squint",costumes:[{jacket:"#4a4a40",shirt:"#e8e0d0",pants:"#3a3a34",shoes:"#2a1a10",accent:"#8a6a3a",vest:!0},{jacket:"#3a2a1a",shirt:"#fff",pants:"#2a2a2a",shoes:"#111",accent:"#8a6a3a",vest:!0}],acc:["tesbih"],gait:{speed:.8,bounce:.3,swing:.3,sway:.15,lean:.12,jitter:0},victory:"tesbih",defeat:"facepalm",voice:.75,lines:mn({start:["Çayı koy, geliyorum!","Gençler, sakin olun."],kill:["Büyüğe saygı!"],win:["Mahallenin büyüğü belli."],water:["Evlat, su geliyor!"]})},{id:"baron",name:"Baron",title:"Para Babası",head:.43,bodyW:.38,bodyH:.5,belly:.18,leg:.42,arm:.43,shoulder:.38,skin:"#e4b090",hair:"slick",hairColor:"#c8c0b0",hat:"none",mustache:"thin",beard:"none",brows:1,eyes:"normal",glasses:"gold",costumes:[{jacket:"#f4f2ec",shirt:"#1a1a1a",pants:"#f4f2ec",tie:"#d4a83a",shoes:"#f4f2ec",accent:"#e0b84a"},{jacket:"#d4a83a",shirt:"#111",pants:"#111",tie:"#111",shoes:"#111",accent:"#fff"}],acc:["watch","rings","chain"],gait:{speed:.9,bounce:.4,swing:.4,sway:.2,lean:-.12,jitter:0},victory:"money",defeat:"cry",voice:.9,lines:mn({start:["Para her kapıyı açar.","Fiyatını söyle."],kill:["Bahşişini aldın."],win:["Şehir satılıktı, ben aldım."]})},{id:"zumrut",name:"Zümrüt",title:"Yeşil Tehlike",female:!0,lips:"#a0204a",head:.42,bodyW:.3,bodyH:.5,belly:0,leg:.5,arm:.42,shoulder:.33,skin:"#e8b898",hair:"pony",hairColor:"#4a2a14",hat:"none",mustache:"none",beard:"none",brows:.8,eyes:"big",costumes:[{jacket:"#127a4a",shirt:"#0a2a1a",pants:"#0e5a38",shoes:"#0a2a1a",accent:"#40e090"},{jacket:"#0a2a1a",shirt:"#40e090",pants:"#0a2a1a",shoes:"#40e090",accent:"#d4a83a"}],acc:["earrings","watch"],gait:{speed:1.05,bounce:.4,swing:.7,sway:.25,lean:.05,jitter:0},victory:"hairFlip",defeat:"kneel",voice:1.4,lines:mn({start:["Hazırım.","Yeşil ışık yandı."],kill:["Zümrüt parlar, sen sönersin."],win:["Kazanmak yakışıyor bana."]})},{id:"ali",name:"Turbo Ali",title:"Modifiye Kralı",head:.44,bodyW:.33,bodyH:.47,belly:0,leg:.45,arm:.44,shoulder:.36,skin:"#dca07a",hair:"short",hairColor:"#1a1a1a",hat:"cap",hatColor:"#c0392b",mustache:"none",beard:"stubble",brows:1.1,eyes:"big",costumes:[{jacket:"#c0182a",shirt:"#111",pants:"#1a1a1a",shoes:"#fff",accent:"#ffe03a"},{jacket:"#1a3aaa",shirt:"#fff",pants:"#1a1a1a",shoes:"#fff",accent:"#ffe03a"}],acc:["gloves","watch"],gait:{speed:1.25,bounce:.8,swing:1,sway:.1,lean:.2,jitter:0},victory:"thumbs",defeat:"tantrum",voice:1.2,lines:mn({start:["Gaza basıyorum!","Vınnn!"],kill:["Sollayıp geçtim!"],win:["Turbo devrede!"]})}],Uo=i=>Vn.find(t=>t.id===i)||Vn[0],Ta=[{name:"Turkuaz Aile",color:"#2fd0c8",colorHex:3133640,emblem:"T"},{name:"Bordo Aile",color:"#e0304a",colorHex:14692426,emblem:"B"},{name:"Altın Aile",color:"#f0c040",colorHex:15777856,emblem:"A"},{name:"Mor Aile",color:"#a070ff",colorHex:10514687,emblem:"M"}],_a={mx:0,my:0,run:!1,jump:!1,flip:!1,jet:!1},lc=i=>new _e({color:new At(...i),toneMapped:!1}),wn=(i={})=>new ge({vertexColors:!0,roughness:.6,...i});function cn(i){const t=new de;switch(i){case"energy":{t.add(new ft(new Ze(.28,14,10),lc([1.5,3.2,3.6])));const e=new ft(new Ze(.45,14,10),new _e({color:new At(.3,1.4,1.8),transparent:!0,opacity:.35,toneMapped:!1,depthWrite:!1,blending:Kn}));t.add(e);break}case"ball":{const e=new ft(new Ze(.42,18,12),new ge({color:15220778,roughness:.35}));e.castShadow=!0,t.add(e);const n=new ft(new Ti(.42,.06,6,20),new ge({color:16769120,roughness:.4}));t.add(n);break}case"meteor":{const e=new ft(new Ro(.6,1),new ge({color:4861984,roughness:.9,emissive:16728080,emissiveIntensity:.6}));e.castShadow=!0,t.add(e);break}case"blackhole":{t.add(new ft(new Ze(.35,16,12),new _e({color:0})));const e=new ft(new Ti(.6,.1,8,28),lc([2.2,.6,3]));e.name="ring",t.add(e);break}case"bag":{t.add(new ft(Ot([[be(.38,10),"#c8a050",[0,0,0]],[Lt(.12,.18,.2,8),"#a08030",[0,.38,0]],[K(.26,.04,.02),"#2a8a3a",[0,0,.38]]]),wn()));break}case"cash":{const e=new ft(Ot([[K(.5,.25,.25),"#3aa04a"],[K(.14,.27,.27),"#e8e0a0"]]),wn());e.castShadow=!0,t.add(e);break}case"gull":{const e=Ot([[K(.9,.3,.3),"#f4f4f4"],[be(.2,8),"#f4f4f4",[.5,.08,0]],[K(.22,.07,.07),"#f0a020",[.72,.05,0]],[K(.4,.05,1.5),"#e0e0e8",[0,.15,0]],[K(.2,.06,.3),"#333",[-.05,.16,.78]],[K(.2,.06,.3),"#333",[-.05,.16,-.78]],[be(.12,6),"#222",[-.2,-.25,0]]]),n=new ft(e,wn());n.castShadow=!0,t.add(n);break}case"minibus":{const e=Ot([[K(2.2,1,1.2),"#111216",[0,.75,0]],[K(1.5,.5,1.15),"#14161c",[-.2,1.45,0]],[K(1.4,.38,1.22),"#5a7090",[-.2,1.45,0]],[K(.05,.3,.9),"#ffe080",[1.11,.85,0]],[Lt(.25,.25,.2,10),"#222",[-.7,.25,.55],[Math.PI/2,0,0]],[Lt(.25,.25,.2,10),"#222",[.7,.25,.55],[Math.PI/2,0,0]],[Lt(.25,.25,.2,10),"#222",[-.7,.25,-.55],[Math.PI/2,0,0]],[Lt(.25,.25,.2,10),"#222",[.7,.25,-.55],[Math.PI/2,0,0]],[K(2.25,.08,1.25),"#d4a83a",[0,1,0]]]),n=new ft(e,wn({metalness:.4,roughness:.35}));n.castShadow=!0,t.add(n);break}case"glove":{const e=new ft(Ot([[be(.42,12),"#d01818",[0,0,0]],[be(.2,8),"#d01818",[.1,.25,.25]],[Lt(.2,.22,.3,10),"#f4f0e8",[-.4,0,0],[0,0,Math.PI/2]]]),wn({roughness:.3}));e.castShadow=!0,t.add(e);break}case"hand":{const e=new ft(Ot([[K(.7,.9,.2),"#e0a882"],[K(.18,.5,.18),"#e0a882",[.45,.1,0]],[K(.7,.25,.25),"#1d2233",[-.1,-.55,0]]]),wn());e.castShadow=!0,t.add(e);break}case"crate":{const e=new ft(Ot([[K(1,1,1),"#2a1a12",[0,.5,0]],[K(1.04,.14,1.04),"#d4a83a",[0,.95,0]],[K(1.04,.14,1.04),"#d4a83a",[0,.05,0]],[K(.14,1,1.04),"#d4a83a",[.45,.5,0]],[K(.14,1,1.04),"#d4a83a",[-.45,.5,0]],[K(.4,.4,.02),"#e0e0e0",[0,.5,.52]]]),wn({metalness:.3,roughness:.4}));e.castShadow=!0,t.add(e);break}case"healthCrate":{const e=new ft(Ot([[K(1,.9,.8),"#f4f4f4",[0,.45,0]],[K(.6,.18,.02),"#e02020",[0,.45,.41]],[K(.18,.6,.02),"#e02020",[0,.45,.41]],[K(.5,.1,.1),"#888",[0,.95,0]]]),wn());e.castShadow=!0,t.add(e);break}case"chute":{const e=new ft(new Ze(1,12,5,0,Math.PI*2,0,Math.PI/2.5),new ge({color:15788248,side:Je}));e.scale.y=.6,e.position.y=2.2,t.add(e);break}case"tombstone":{const e=new ft(Ot([[K(.7,.9,.25),"#8a8a90",[0,.45,0]],[Lt(.35,.35,.25,12),"#8a8a90",[0,.9,0],[Math.PI/2,0,0]],[K(.3,.06,.02),"#333",[0,.7,.13]],[K(.06,.35,.02),"#333",[0,.72,.13]]]),wn());e.castShadow=!0,t.add(e);break}case"pad":{t.add(new ft(Ot([[Lt(.9,1,.25,16),"#2a2a32",[0,.12,0]],[Lt(.75,.75,.08,16),"#30e0d8",[0,.28,0]]]),wn({emissive:1073248})));break}case"tornado":{for(let e=0;e<6;e++){const n=.3+e*.35,s=new ft(new Ti(n,.12+e*.03,6,18),new _e({color:13156536,transparent:!0,opacity:.45,depthWrite:!1}));s.rotation.x=Math.PI/2,s.position.y=e*.9,t.add(s)}break}case"magnet":{const e=new ft(Ot([[K(.5,1.6,.5),"#d02020",[-.75,0,0]],[K(.5,1.6,.5),"#d02020",[.75,0,0]],[K(2,.5,.5),"#d02020",[0,.8,0]],[K(.52,.4,.52),"#e0e0e0",[-.75,-.8,0]],[K(.52,.4,.52),"#e0e0e0",[.75,-.8,0]]]),wn({metalness:.5}));e.rotation.z=Math.PI,t.add(e);break}}return t}class Wg{constructor(t=48){this.m=new ce,this.mesh=new Us(new Ze(.09,6,4),new _e({color:new At(1.6,1.4,.8),toneMapped:!1,transparent:!0,opacity:.85}),t),this.mesh.count=0,this.mesh.frustumCulled=!1}set(t){const e=Math.min(this.mesh.instanceMatrix.count,t.length/2);for(let n=0;n<e;n++){const s=1-n/e*.6;this.m.makeScale(s,s,s).setPosition(t[n*2],t[n*2+1],.2),this.mesh.setMatrixAt(n,this.m)}this.mesh.count=e,this.mesh.instanceMatrix.needsUpdate=!0}}const hh={move:"Hareket",defense:"Savunma",fantastic:"Fantastik Saldırı",mafia:"Mafya",strategy:"Strateji",legend:"Efsanevi"},ro=(i,t)=>[Math.cos(t)*i.facing,Math.sin(t)];function da(i,t,e,n,s,a={}){const[r,o]=ro(t,n.angle),c=s.speed*Le(n.power,.08,1),l={kind:e,x:t.x+r*.9,y:t.y+1+o*.9,vx:r*c,vy:o*c,r:s.r,owner:t,age:0,fuse:s.fuse??-1,bounce:s.bounce??0,windK:s.windK,gravK:s.gravK,hitFighters:!s.bounce,obj:cn(e),dead:!1,onExplode:h=>i.explode(h.x,h.y,s.blast,s.dmg,t),...a};return i.addProjectile(l),l}const hs=[{no:1,key:"jetpack",name:"Jetpack",cat:"move",desc:"Basılı tut: yüksel. Yön ver, yakıtı idareli kullan. Ana aksiyonu harcamaz.",ammo:1/0,action:!1,mode:"toggle",implemented:!0,use:(i,t)=>(t.jetOn=!t.jetOn,t.jetOn&&(t.chute=!1,t.rope=null,(t.state==="rope"||t.state==="climb"||t.state==="hang")&&(t.state="normal")),J.play("ui"),!0)},{no:2,key:"chute",name:"Paraşüt",cat:"move",desc:"Havada açılır, rüzgârla süzülürsün. Yerdeyken kurulur ve düşerken kendiliğinden açılır.",ammo:3,action:!1,mode:"instant",implemented:!0,use:(i,t)=>(t.onGround?t.chuteArmed=!0:(t.chute=!0,t.jetOn=!1),J.play("flip"),!0)},{no:3,key:"hook",name:"Kanca",cat:"move",desc:"Nişan al ve fırlat. Tutunduğunda sallan (←/→), ipi kısalt/uzat (↑/↓), zıplayarak bırak.",ammo:5,action:!1,mode:"aim",implemented:!0,range:24,use:(i,t,e)=>{const[n,s]=ro(t,e.angle),a=t.x,r=t.y+1.2,o=i.terrain.raycast(a,r,n,s,24,j*.5);return J.play("hook"),o<0?(i.toast("Kanca tutunamadı"),!0):(t.rope={ax:a+n*o,ay:r+s*o,len:Math.max(1.5,o*.92)},t.state="rope",t.jetOn=!1,t.chute=!1,t.stateT=0,i.particles.sparks(t.rope.ax,t.rope.ay,8,{speed:5}),!0)}},{no:4,key:"teleport",name:"Işınlanma",cat:"move",desc:"Haritada boş bir noktaya dokun ve ışınlan. Ana aksiyonu harcar.",ammo:2,action:!0,mode:"target",implemented:!0,use:(i,t,e)=>i.terrain.boxSolid(e.tx-.35,e.ty,e.tx+.35,e.ty+1.6)||e.ty<i.waterLevel+.5?(i.toast("Oraya ışınlanamazsın"),!1):(i.particles.sparks(t.x,t.y+.8,30,{color:[1.5,.6,3],speed:6}),t.x=e.tx,t.y=e.ty,t.vx=t.vy=0,t.state="normal",t.rope=null,t.ride=null,i.particles.sparks(t.x,t.y+.8,30,{color:[1.5,.6,3],speed:6}),J.play("teleport"),!0)},{no:5,key:"hoverboard",name:"Uçan Kaykay",cat:"move",desc:"Aşama 3",ammo:0,action:!1,mode:"instant",implemented:!1},{no:6,key:"boots",name:"Süper Zıplama Botları",cat:"move",desc:"Bu tur zıplamaların çok daha yüksek olur.",ammo:2,action:!1,mode:"instant",implemented:!0,use:(i,t)=>(t.superJump=!0,J.play("boing"),i.particles.sparks(t.x,t.y,14,{color:[.4,2.5,1],speed:4}),!0)},{no:7,key:"gloves",name:"Tırmanma Eldiveni",cat:"move",desc:"Aşama 3",ammo:0,action:!1,mode:"instant",implemented:!1},{no:8,key:"gravbelt",name:"Yer Çekimi Kemeri",cat:"move",desc:"Aşama 3",ammo:0,action:!1,mode:"instant",implemented:!1},{no:9,key:"pad",name:"Zıplama Platformu",cat:"move",desc:"Yakındaki bir zemine zıplama platformu kur (en fazla 8 birim).",ammo:2,action:!1,mode:"target",implemented:!0,range:8,use:(i,t,e)=>{if(Math.hypot(e.tx-t.x,e.ty-t.y)>8.5)return i.toast("Çok uzak"),!1;const n=i.terrain.groundBelow(e.tx,e.ty+.5,6);return isFinite(n)?(i.addPad(e.tx,n),!0):(i.toast("Zemin bulunamadı"),!1)}},{no:10,key:"umbrella",name:"Uçan Şemsiye",cat:"move",desc:"Aşama 3",ammo:0,action:!1,mode:"instant",implemented:!1},{no:11,key:"shield",name:"Enerji Kalkanı",cat:"defense",desc:"Bir sonraki turuna kadar hasarın %70'ini emer ve savrulmayı azaltır.",ammo:2,action:!0,mode:"instant",implemented:!0,use:(i,t)=>(t.shield=1,J.play("shield"),i.particles.sparks(t.x,t.y+.8,20,{color:[.4,1.8,2.5],speed:4}),!0)},{no:12,key:"reflect",name:"Yansıtıcı Kalkan",cat:"defense",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:13,key:"dome",name:"Takım Koruma Kubbesi",cat:"defense",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:14,key:"invis",name:"Görünmezlik",cat:"defense",desc:"İki tur boyunca botlar seni hedef alamaz. Aksiyonu harcamaz.",ammo:1,action:!1,mode:"instant",implemented:!0,use:(i,t)=>(t.invisible=2,J.play("teleport",.6),i.particles.puff(t.x,t.y+.8,10,{color:[.4,.3,.6],size:.6}),!0)},{no:15,key:"cocoon",name:"Buz Kozası",cat:"defense",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:16,key:"wall",name:"Geçici Duvar",cat:"defense",desc:"Dokunduğun yere 3 tur dayanan beton bir duvar ör. Aksiyonu harcamaz.",ammo:2,action:!1,mode:"target",implemented:!0,range:14,use:(i,t,e)=>{if(Math.hypot(e.tx-t.x,e.ty-t.y)>14)return i.toast("Çok uzak"),!1;for(const n of i.fighters)if(n.alive&&Math.abs(n.x-e.tx)<.9&&n.y<e.ty+3.2&&n.y+n.h>e.ty-.2)return i.toast("Birinin üstüne duvar örülmez"),!1;return i.addTempWall(e.tx-.5,e.ty,e.tx+.5,e.ty+3.2),!0}},{no:17,key:"aura",name:"Hasar Emici Aura",cat:"defense",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:18,key:"heal",name:"Can Yenileme",cat:"defense",desc:"+35 can (en fazla 100).",ammo:1,action:!0,mode:"instant",implemented:!0,use:(i,t)=>(i.heal(t,35),!0)},{no:19,key:"fallguard",name:"Düşme Koruması",cat:"defense",desc:"Bir sonraki turuna kadar düşme hasarı almazsın. Aksiyonu harcamaz.",ammo:2,action:!1,mode:"instant",implemented:!0,use:(i,t)=>(t.fallProtect=!0,J.play("shield",.5),!0)},{no:20,key:"decoy",name:"Sahte Karakter",cat:"defense",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:21,key:"blackhole",name:"Kara Delik",cat:"fantastic",desc:"Fırlat: durduğu yerde kara delik açılır, karakterleri çeker ve araziyi yutar.",ammo:1,action:!0,mode:"aimPower",implemented:!0,ballistic:{speed:22,windK:.6,gravK:1,r:.35,dmg:30,blast:2.2,bounce:.3,fuse:1.6},use:(i,t,e)=>(da(i,t,"blackhole",e,hn("blackhole").ballistic,{onExplode:n=>i.blackHole(n.x,n.y,t)}),J.play("energy",1,.5),!0)},{no:22,key:"glove",name:"Dev Boks Eldiveni",cat:"fantastic",desc:"Yakın mesafe: yaylı eldiven rakibi uçurur.",ammo:2,action:!0,mode:"melee",implemented:!0,range:2.2,use:(i,t,e)=>(i.melee(t,e.angle,2.2,16,22,"glove"),!0)},{no:23,key:"meteor",name:"Meteor Yağmuru",cat:"fantastic",desc:"Hedefe gökten 5 meteor düşer. Rüzgârdan etkilenir.",ammo:1,action:!0,mode:"target",implemented:!0,use:(i,t,e)=>(i.meteorShower(e.tx,t),!0)},{no:24,key:"storm",name:"Elektrik Fırtınası",cat:"fantastic",desc:"Hedef bölgeye 3 yıldırım düşer, yakındakilere zincirlenir.",ammo:1,action:!0,mode:"target",implemented:!0,use:(i,t,e)=>(i.lightningStorm(e.tx,t),!0)},{no:25,key:"icestorm",name:"Buz Fırtınası",cat:"fantastic",desc:"Aşama 3",ammo:0,action:!0,mode:"target",implemented:!1},{no:26,key:"magnet",name:"Dev Mıknatıs",cat:"fantastic",desc:"Hedef noktaya 2.5 sn boyunca diğer herkesi çeker.",ammo:1,action:!0,mode:"target",implemented:!0,use:(i,t,e)=>(i.magnet(e.tx,e.ty,t),!0)},{no:27,key:"tornado",name:"Hortum",cat:"fantastic",desc:"Baktığın yöne ilerleyen hortum, yoluna çıkanı havaya savurur.",ammo:1,action:!0,mode:"instant",implemented:!0,use:(i,t)=>(i.tornado(t),!0)},{no:28,key:"antigrav",name:"Ters Yer Çekimi",cat:"fantastic",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:29,key:"energy",name:"Enerji Dalgası",cat:"fantastic",desc:"Temel saldırı. Nişan al, basılı tutarak güç topla. Rüzgârdan etkilenir.",ammo:1/0,action:!0,mode:"aimPower",implemented:!0,ballistic:{speed:30,windK:1,gravK:1,r:.25,dmg:45,blast:2.5},use:(i,t,e)=>(da(i,t,"energy",e,hn("energy").ballistic,{trail:"energy"}),J.play("energy"),!0)},{no:30,key:"ball",name:"Dev Lastik Top",cat:"fantastic",desc:"Seker seker gider, 3.5 saniye sonra patlar.",ammo:3,action:!0,mode:"aimPower",implemented:!0,ballistic:{speed:24,windK:.25,gravK:1,r:.42,dmg:50,blast:2.8,bounce:.62,fuse:3.5},use:(i,t,e)=>(da(i,t,"ball",e,hn("ball").ballistic,{spin:6}),J.play("shoot"),!0)},{no:31,key:"slap",name:"Baba'nın Tokadı",cat:"mafia",desc:"Efsanevi tokat: yakındaki rakibi binanın öbür ucuna gönderir.",ammo:3,action:!0,mode:"melee",implemented:!0,range:1.8,use:(i,t,e)=>(i.melee(t,e.angle*.4+.25,1.9,25,26,"slap"),!0)},{no:32,key:"minibus",name:"Kara Minibüs",cat:"mafia",desc:"Önündeki engelleri tırmanarak ilerler. 6 sn sonra ya da tekrar basınca patlar.",ammo:1,action:!0,mode:"instant",implemented:!0,use:(i,t)=>(i.minibus(t),!0)},{no:33,key:"money",name:"Para Yağmuru",cat:"mafia",desc:"Para çantası patlar ve etrafa patlayan deste deste para saçar.",ammo:1,action:!0,mode:"aimPower",implemented:!0,ballistic:{speed:22,windK:.7,gravK:1,r:.38,dmg:20,blast:1.7},use:(i,t,e)=>(da(i,t,"bag",e,hn("money").ballistic,{onExplode:n=>i.moneyRain(n.x,n.y,t),trail:"cash"}),J.play("shoot"),!0)},{no:34,key:"guards",name:"Korumalar",cat:"mafia",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:35,key:"gulls",name:"Martı Ordusu",cat:"mafia",desc:"Üç martı hedefe dalış yapar. Simit kokusu alırlarsa durdurulamazlar.",ammo:1,action:!0,mode:"target",implemented:!0,use:(i,t,e)=>(i.gulls(e.tx,e.ty,t),!0)},{no:36,key:"tea",name:"Çay Molası",cat:"mafia",desc:"Bütün aile çay içer: yaşayan herkes +15 can.",ammo:1,action:!0,mode:"instant",implemented:!0,use:(i,t)=>{for(const e of i.fighters)e.alive&&e.team===t.team&&i.heal(e,15);return J.play("tea"),!0}},{no:37,key:"bailiff",name:"İcra Memuru",cat:"mafia",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:38,key:"builder",name:"Müteahhit",cat:"mafia",desc:"Hedefe bir gecede kaçak kat çıkar: beton döşeme + korkuluk duvarı.",ammo:1,action:!0,mode:"target",implemented:!0,use:(i,t,e)=>(i.terrain.addRect(e.tx-3,e.ty-.5,e.tx+3,e.ty,ot.Concrete,0),i.terrain.addRect(e.tx-3,e.ty,e.tx-2.5,e.ty+1.2,ot.Concrete,0),i.terrain.addRect(e.tx+2.5,e.ty,e.tx+3,e.ty+1.2,ot.Concrete,0),i.particles.puff(e.tx,e.ty,20,{size:.8,color:[.7,.68,.62]}),J.play("build"),i.unstickAll(),!0)},{no:39,key:"urban",name:"Kentsel Dönüşüm",cat:"mafia",desc:"Hedefteki bölge 1 sn sonra yerle bir edilir. Büyük yıkım, az hasar.",ammo:1,action:!0,mode:"target",implemented:!0,use:(i,t,e)=>(i.urbanRenewal(e.tx,e.ty,t),!0)},{no:40,key:"babacar",name:"Baba Arabası",cat:"mafia",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:41,key:"timestop",name:"Zaman Durdurma",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:42,key:"undo",name:"Son Hamleyi Geri Alma",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:43,key:"swap",name:"Yer Değiştirme",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:44,key:"clone",name:"Klon Oluşturma",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:45,key:"double",name:"Çift Hamle",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:46,key:"portal",name:"Portal Oluşturma",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:47,key:"wind",name:"Rüzgâr Değiştirme",cat:"strategy",desc:"Rüzgârın yönünü tersine çevirir ve güçlendirir. Aksiyonu harcamaz.",ammo:1,action:!1,mode:"instant",implemented:!0,use:i=>(i.setWind(-i.wind*1.3||6),J.play("tornado",.4),!0)},{no:48,key:"freeze",name:"Zemini Dondurma",cat:"strategy",desc:"Hedef bölgedeki zemini buza çevirir: herkes kayar.",ammo:1,action:!0,mode:"target",implemented:!0,use:(i,t,e)=>(i.terrain.convertCircle(e.tx,e.ty,4,ot.Ice),i.particles.sparks(e.tx,e.ty,40,{color:[1.5,2.5,3],speed:6}),J.play("freeze"),!0)},{no:49,key:"bridge",name:"Köprü Oluşturma",cat:"strategy",desc:"Nişan aldığın yöne 8 birimlik ahşap köprü kurar. Aksiyonu harcamaz.",ammo:2,action:!1,mode:"aim",implemented:!0,range:8,use:(i,t,e)=>{const[n,s]=ro(t,e.angle),a=t.x+n*.8,r=t.y-.15;return i.terrain.addLine(a,r,a+n*8,r+s*8,.5,ot.Wood),J.play("build"),i.unstickAll(),!0}},{no:50,key:"copy",name:"Yetenek Kopyalama",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},...["Boğaz'ın Gazabı","Mahallenin Kralı","Karanlık Boyut","Dev Mafya Babası","Zaman Kırılması","Hayalet Aile","Gökyüzü Adası","Sonsuz Portal","Kıyamet Saati","Son Emir"].map((i,t)=>({no:51+t,key:"legend"+(51+t),name:i,cat:"legend",desc:"Aşama 3 — efsanevi, nadir yetenek.",ammo:0,action:!0,mode:"instant",implemented:!1}))],hn=i=>hs.find(t=>t.key===i),cc=hs.filter(i=>i.implemented);function uh(i,t,e,n,s,a,r,o=4,c=1/60,l,h){let u=0;const f=Wn*i.gravityMul;let p=0;for(;u<o;){s-=f*a.gravK*c,n+=r*a.windK*c;const v=t+n*c,d=e+s*c;if(i.terrain.circleSolid(v,d,a.r))if(a.bounce&&p<6){const[m,g]=i.terrain.normalAt(v,d),M=n*m+s*g;M<0&&(n-=(1+a.bounce)*M*m,s-=(1+a.bounce)*M*g,n*=.92),p++,h&&h.push(t,e)}else return{x:v,y:d,t:u,hit:"terrain"};else t=v,e=d;if(!a.bounce){for(const m of i.fighters)if(!(!m.alive||m===l&&u<.35)&&Math.abs(m.x-t)<.45+a.r&&e>m.y-a.r&&e<m.y+m.h+a.r)return{x:t,y:e,t:u,hit:"fighter",fighter:m}}if(e<i.waterLevel)return{x:t,y:e,t:u,hit:"water"};if(e<-5||t<-40||t>340)return{x:t,y:e,t:u,hit:"out"};if(h&&Math.round(u/c)%3===0&&h.push(t,e),u+=c,a.fuse&&u>=a.fuse)return{x:t,y:e,t:u,hit:"time"}}return{x:t,y:e,t:u,hit:"time"}}const Xg=[{samplesA:9,samplesP:5,noiseA:.14,noiseP:.14,spots:2,items:.15,think:1.4},{samplesA:14,samplesP:7,noiseA:.06,noiseP:.07,spots:5,items:.45,think:1},{samplesA:20,samplesP:9,noiseA:.025,noiseP:.03,spots:8,items:.8,think:.8},{samplesA:28,samplesP:12,noiseA:.004,noiseP:.008,spots:12,items:1,think:.6}];class jg{constructor(t,e,n){this.g=t,this.team=e,this.stage="done",this.t=0,this.plan=null,this.path=[],this.wp=0,this.moveT=0,this.rng=new Di(Math.random()*1e9),this.aiming=!1,this.retreatDir=0,this.stuckT=0,this.lastX=0,this.lastY=0,this.replanned=!1,this.freeCache=null,this.freeVer=-1,this.d=Xg[Le(n,0,3)]}startTurn(t){this.f=t,this.stage="think",this.t=0,this.plan=null,this.path=[],this.wp=0,this.aiming=!1,this.replanned=!1}update(t){const e=this.g,n=this.f;if(!n||!n.alive)return _a;this.t+=t;const s={mx:0,my:0,run:!1,jump:!1,flip:!1,jet:!1};switch(this.stage){case"think":return this.t<this.d.think?s:n.state==="climb"||n.state==="hang"||n.state==="rope"?(s.my=1,s):(this.decide(),this.t=0,s);case"move":return this.followPath(t,s);case"aim":{const a=this.plan;this.aiming=a.kind==="shot"||a.kind==="melee",n.facing!==a.facing&&(s.mx=a.facing*.2);const r=Math.min(1,this.t/.7);return e.aimAngle+=(a.angle-e.aimAngle)*Math.min(1,t*6),a.kind==="target"&&(e.target=[a.tx,a.ty]),r>=1&&n.onGround!==void 0&&(a.kind==="shot"?(e.selected=hn(a.item),e.charging=!1,e.power=0,this.stage="charge",this.t=0):(e.selected=hn(a.item),e.useItem(a.item,{angle:a.angle,power:a.power,tx:a.tx,ty:a.ty})||e.useItem("energy",{angle:.6,power:.6}),this.afterAction())),s}case"charge":{const a=this.plan;return e.power=Math.min(1,this.t/1.5),e.charging=!1,e.power>=a.power-.005&&(e.useItem(a.item,{angle:a.angle,power:a.power}),this.afterAction()),s}case"retreat":return e.phase!=="retreat"?(this.stage="done",s):(this.retreatDir!==0&&n.onGround&&this.safeStep(this.retreatDir)&&(s.mx=this.retreatDir),s);default:return s}}afterAction(){this.aiming=!1,this.stage="retreat",this.t=0;const t=this.plan;this.retreatDir=t.kind==="self"?0:-Math.sign(t.tx-this.f.x||this.f.facing)}safeStep(t){const e=this.f,n=this.g.terrain,s=e.x+t*1.2;if(n.boxSolid(s-.35,e.y+.6,s+.35,e.y+1.5))return!1;const a=n.groundBelow(s,e.y+.5,4);return isFinite(a)&&a>this.g.waterLevel+3}enemies(){return this.g.fighters.filter(t=>t.alive&&t.team!==this.f.team&&t.invisible<=0)}decide(){const t=this.g,e=this.f;if(t.suddenDeath&&e.y<t.waterLevel+9){const l=this.findSpot(h=>h.y>t.waterLevel+14,h=>-Math.abs(h.x-e.x)*.5+h.y);if(l&&this.planPath(l.x,l.y)){this.stage="move";return}}if(e.hp<35&&t.ammoOf("heal")>0&&this.rng.chance(this.d.items)){this.plan={kind:"self",item:"heal",angle:0,power:0,tx:e.x,ty:e.y,score:1,facing:e.facing},this.stage="aim",this.t=0;return}if(e.hp<30&&t.ammoOf("tea")>0&&this.team.fighters.filter(l=>l.alive).length>=2&&this.rng.chance(this.d.items)){this.plan={kind:"self",item:"tea",angle:0,power:0,tx:e.x,ty:e.y,score:1,facing:e.facing},this.stage="aim",this.t=0;return}const s=this.bestAttack(e.x,e.y,!0);if(s.score>=18||this.replanned){s.score<6&&e.hp<60&&t.ammoOf("shield")>0&&e.shield<=0?this.plan={kind:"self",item:"shield",angle:0,power:0,tx:e.x,ty:e.y,score:1,facing:e.facing}:this.plan=s.score>0?s:this.fallbackShot(),this.stage="aim",this.t=0;return}const a=t.crates.find(l=>!l.dead&&l.landed&&Math.hypot(l.x-e.x,l.y-e.y)<20);if(a&&this.rng.chance(this.d.items)&&this.planPath(a.x,a.y)){this.stage="move",this.replanned=!0;return}let r=s,o=null;const c=t.map.spawns.filter(l=>Math.hypot(l.x-e.x,l.y-e.y)<26&&l.y>t.waterLevel+(t.suddenDeath?12:3)&&Math.hypot(l.x-e.x,l.y-e.y)>3);for(let l=0;l<this.d.spots&&c.length;l++){const h=c.splice(this.rng.int(0,c.length-1),1)[0],u=this.bestAttack(h.x,h.y,!1);u.score-Math.hypot(h.x-e.x,h.y-e.y)*.2+(h.y>e.y?2:0)>r.score+4&&(r=u,o=h)}if(o&&this.planPath(o.x,o.y)){this.stage="move",this.replanned=!0;return}this.plan=s.score>0?s:this.fallbackShot(),this.stage="aim",this.t=0}fallbackShot(){const t=this.enemies().sort((n,s)=>Math.abs(n.x-this.f.x)-Math.abs(s.x-this.f.x))[0],e=t?Math.sign(t.x-this.f.x)||1:this.f.facing;return{kind:"shot",item:"energy",angle:.75,power:.7,tx:t?.x??this.f.x,ty:t?.y??this.f.y,score:0,facing:e}}findSpot(t,e){let n=null,s=-1/0;for(const a of this.g.map.spawns){if(!t(a)||Math.hypot(a.x-this.f.x,a.y-this.f.y)>34||this.g.terrain.boxSolid(a.x-.4,a.y+.05,a.x+.4,a.y+1.6))continue;const r=e(a);r>s&&(s=r,n=a)}return n}scoreBlast(t,e,n,s,a,r){let o=0;const c=n*1.65;for(const l of this.g.fighters){if(!l.alive)continue;const h=l===this.f?a:l.x,u=l===this.f?r:l.y,f=Math.hypot(h-t,u+.8-e);if(f>c)continue;const p=1-f/c;let v=s*(.35+.65*p);if(l.team!==this.f.team){if(l.invisible>0)continue;l.shield>0&&(v*=.3),v>=l.hp&&(v+=40),(u<this.g.waterLevel+6||h<12||h>qt-12)&&(v+=10*p),o+=v}else o-=v*(l===this.f?2.5:1.6)}return o}bestAttack(t,e,n){const s=this.g;let a={kind:"none",item:"energy",angle:0,power:0,tx:t,ty:e,score:-1/0,facing:1};const r=this.enemies();if(!r.length)return{...a,score:0};const o=["energy"];s.ammoOf("ball")>0&&o.push("ball"),n&&s.ammoOf("money")>0&&this.rng.chance(this.d.items)&&o.push("money");for(const c of o){const l=hn(c),h=l.ballistic;for(const u of[-1,1])if(r.some(f=>Math.sign(f.x-t)===u||Math.abs(f.x-t)<3))for(let f=0;f<this.d.samplesA;f++){const p=-.9+f/(this.d.samplesA-1)*2.25;for(let v=0;v<this.d.samplesP;v++){const d=.3+v/(this.d.samplesP-1)*.7,m=Math.cos(p)*u,g=Math.sin(p),M=t+m*.9,b=e+1+g*.9;if(s.terrain.circleSolid(M,b,h.r))continue;const y=uh(s,M,b,m*h.speed*d,g*h.speed*d,h,s.wind,4,1/30,this.f);if(y.hit==="water"||y.hit==="out")continue;let C=this.scoreBlast(y.x,y.y,h.blast,h.dmg,t,e);c==="money"&&(C*=1.25),c!=="energy"&&(C-=3),C>a.score&&(a={kind:"shot",item:c,angle:p,power:d,tx:y.x,ty:y.y,score:C,facing:u})}}}if(n){for(const c of r)if(Math.abs(c.x-t)<1.7&&Math.abs(c.y-e)<1.2){const l=s.ammoOf("slap")>0?"slap":s.ammoOf("glove")>0?"glove":"";if(l){const u=25+(c.y<s.waterLevel+8||c.x<15||c.x>qt-15?25:0)+(c.hp<=25?40:0);u>a.score&&(a={kind:"melee",item:l,angle:.2,power:1,tx:c.x,ty:c.y,score:u,facing:Math.sign(c.x-t)||1})}}if(this.rng.chance(this.d.items)){for(const c of["meteor","storm","gulls","urban"])if(!(s.ammoOf(c)<=0))for(const l of r){const h=s.terrain.raycast(l.x,l.y+l.h+.2,0,1,40)<0;if((c==="meteor"||c==="storm")&&!h)continue;const u=c==="urban"?this.scoreBlast(l.x,l.y+.5,5.5,20,t,e)*.9:(c==="gulls"?50:c==="meteor"?55:48)*(l.hp<40?1.3:1)-(Math.hypot(l.x-t,l.y-e)<6?60:0);u>a.score&&(a={kind:"target",item:c,angle:0,power:0,tx:l.x,ty:l.y+.6,score:u,facing:Math.sign(l.x-t)||1})}}}return a.kind==="shot"&&(a.angle+=(this.rng.next()*2-1)*this.d.noiseA,a.power=Le(a.power+(this.rng.next()*2-1)*this.d.noiseP,.15,1)),a}free(t,e){const n=Math.ceil(qt),s=Math.ceil(Tn);if(t<1||e<1||t>=n-1||e>=s-1)return!1;const a=this.g.terrain;(!this.freeCache||this.freeVer!==a.version)&&(this.freeCache=new Uint8Array(n*s),this.freeVer=a.version);const r=e*n+t;let o=this.freeCache[r];return o===0&&(o=a.boxSolid(t+.5-.42,e+.05,t+.5+.42,e+1.75)?2:1,this.freeCache[r]=o),o===1}planPath(t,e){const n=this.f,s=Math.floor(n.x),a=Math.max(1,Math.round(n.y)),r=Math.floor(t),o=Math.max(1,Math.round(e)),c=Math.ceil(qt),l=(y,C)=>C*c+y,h=[[s,a,0]],u=new Map([[l(s,a),0]]),f=new Map;let p=!1,v=0;for(;h.length&&v++<9e3;){let y=0;for(let T=1;T<h.length;T++)h[T][2]<h[y][2]&&(y=T);const[C,A]=h.splice(y,1)[0];if(Math.abs(C-r)<=1&&Math.abs(A-o)<=1){f.set(l(r,o),l(C,A)),p=!0;break}const S=u.get(l(C,A));for(const[T,x]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const _=C+T,R=A+x;if(!this.free(_,R)||T&&x&&(!this.free(C+T,A)||!this.free(C,A+x))||R<this.g.waterLevel+1)continue;const I=S+(T&&x?1.414:1),D=l(_,R);I<(u.get(D)??1/0)&&(u.set(D,I),f.set(D,l(C,A)),h.push([_,R,I+Math.hypot(r-_,o-R)*1.2]))}}if(!p)return!1;const d=[];let m=l(r,o),g=0;for(;m!==l(s,a)&&g++<2e3;){d.push([m%c+.5,Math.floor(m/c)]);const y=f.get(m);if(y===void 0)break;m=y}d.reverse(),this.path=d.filter((y,C)=>C%3===2||C===d.length-1),this.path.push([t,e]);const M=d.length,b=Math.abs(e-n.y)>1.2||M>12;return b&&M*.16>n.fuel*.95&&!this.g.unlimitedJet?(this.path=[],!1):(this.wp=0,this.moveT=0,this.stuckT=0,b&&!n.jetOn&&this.g.useItem("jetpack"),!0)}followPath(t,e){const n=this.f,s=this.g;if(this.moveT+=t,this.wp>=this.path.length||this.moveT>11||s.phase==="turn"&&s.turnLeft<9)return this.arrive(e);const[a,r]=this.path[this.wp],o=a-n.x,c=r-n.y,l=this.wp===this.path.length-1;return Math.abs(o)<(l?.4:.9)&&Math.abs(c)<(l?.6:1.1)?(this.wp++,e):(n.jetOn?(e.jet=c>-.3||n.vy<(l?-2.5:-5),n.fuel<=0&&(e.jet=!1),e.mx=Math.abs(o)>.25?Math.sign(o):0,Math.abs(o)<1.5&&Math.abs(n.vx)>2.5&&(e.mx=-Math.sign(n.vx))):(e.mx=Math.sign(o),n.onGround&&(c>.7||s.terrain.boxSolid(n.x+Math.sign(o)*.6-.3,n.y+.7,n.x+Math.sign(o)*.6+.3,n.y+1.4))&&(e.jump=!0),s.terrain.groundBelow(n.x+Math.sign(o)*1,n.y+.3,3)===-1/0&&n.onGround&&!n.jetOn&&s.useItem("jetpack")),Math.hypot(n.x-this.lastX,n.y-this.lastY)<.02?this.stuckT+=t:this.stuckT=0,this.lastX=n.x,this.lastY=n.y,this.stuckT>1.2&&(this.wp++,this.stuckT=0,n.jetOn||(e.flip=!0)),e)}arrive(t){const e=this.f;if(e.jetOn){if(!e.onGround)return t.jet=e.vy<-4&&e.fuel>0,t;this.g.useItem("jetpack")}return e.onGround&&(this.stage="think",this.t=this.d.think-.2,this.replanned=!0),t}}const vr={teams:[],turnTime:30,matchTime:600,waterTime:300,hp:100,gravity:1,wind:!0,items:!0,unlimitedJet:!1,mode:"bot"};class Yg{constructor(t,e){this.config=t,this.events=e,this.scene=new qc,this.fighters=[],this.teams=[],this.projectiles=[],this.effects=[],this.crates=[],this.tempWalls=[],this.padObjs=[],this.platObjs=[],this.tombs=[],this.rng=new Di(Math.random()*1e9|0),this.traj=new Wg(60),this.waterLevel=Ns,this.wind=0,this.gravityMul=1,this.time=0,this.unlimitedJet=!1,this.phase="intro",this.phaseT=0,this.turnLeft=30,this.retreatLeft=0,this.elapsed=0,this.suddenDeath=!1,this.timeScale=1,this.slowT=0,this.paused=!1,this.activeTeam=0,this.active=null,this.actionUsed=!1,this.turnNo=0,this.result=null,this.selected=hn("energy"),this.aimAngle=.35,this.power=0,this.charging=!1,this.target=null,this.input={..._a},this.lastDeathThisTurn=[],this.accum=0,this.devScale=1,this.lastSay=0,this.scene.fog=new Pa(5913210,80,900),this.lights=new ig(this.scene),this.world=new Bg(this.scene,rt.quality),this.particles=new zg(this.world.terrain,rt.quality),this.scene.add(this.particles.group),this.rig=new Hg(window.innerWidth/window.innerHeight),this.gravityMul=t.gravity,this.unlimitedJet=t.unlimitedJet,this.scene.add(this.traj.mesh),this.ropeLine=new ft(new xn(.035,.035,1,5),new ge({color:13150328})),this.ropeLine.visible=!1,this.scene.add(this.ropeLine),this.targetMarker=new de;const n=new _e({color:new At(2.5,.5,.4),toneMapped:!1,transparent:!0,opacity:.9,depthTest:!1});this.targetMarker.add(new ft(new Ti(.8,.07,6,28),n));for(let a=0;a<4;a++){const r=new ft(new je(.5,.08,.08),n);r.position.set(Math.cos(a*Math.PI/2)*1.1,Math.sin(a*Math.PI/2)*1.1,0),r.rotation.z=a*Math.PI/2,this.targetMarker.add(r)}this.targetMarker.renderOrder=20,this.targetMarker.visible=!1,this.scene.add(this.targetMarker),this.aimArrow=new ft(new ls(.16,.45,8),new _e({color:new At(2,1.7,.6),toneMapped:!1})),this.aimArrow.visible=!1,this.scene.add(this.aimArrow),rt.devMode&&(this.devScale=1);for(const a of this.map.platforms){const r=new de,o=new ft(new je(a.w,a.h,2.4),new ge({color:a.kind==="crane"?9071162:15249440,roughness:.6,metalness:.3}));if(o.castShadow=!0,o.receiveShadow=!0,r.add(o),a.kind==="crane"){const c=new ft(new xn(.04,.04,1,4),new ge({color:2236962}));c.name="cable",r.add(c);for(let l=0;l<3;l++){const h=new ft(new je(a.w*.9,.18,.5),new ge({color:10517064}));h.position.set(0,.35,-.6+l*.6),h.castShadow=!0,r.add(h)}}else{const c=new ft(new je(a.w,.08,.08),new ge({color:3355443}));c.position.set(0,1,-1.1),r.add(c)}this.scene.add(r),this.platObjs.push({p:a,obj:r})}for(const a of this.map.pads)this.addPadVisual(a);t.teams.forEach((a,r)=>{const o=Ta[r%Ta.length],c={index:r,name:a.name||o.name,color:o.color,colorHex:o.colorHex,fighters:[],bot:null,difficulty:a.difficulty,ammo:new Map,next:0,hpSnapshot:0};for(const l of cc)(t.items||l.key==="energy"||l.key==="jetpack")&&c.ammo.set(l.key,l.ammo);for(const l of a.charIds){const h=new ao(Uo(l),r,o.color,a.costume??r%2);h.hp=t.hp,this.fighters.push(h),c.fighters.push(h),this.scene.add(h.model.root)}a.bot&&(c.bot=new jg(this,c,a.difficulty)),this.teams.push(c)}),this.placeFighters(),this.activeTeam=this.rng.int(0,this.teams.length-1),this.turnLeft=t.turnTime,this.newWind(),this.world.props.onBreak=(a,r)=>this.particles.puff(a,r,3,{size:.4,speed:1.5,color:[.6,.55,.5]}),this.startTurn(!0)}get terrain(){return this.world.terrain}get map(){return this.world.data}placeFighters(){const t=this.map.spawns.filter(c=>c.y>Ns+9),e=this.fighters.length,n=[],s=[...t].sort((c,l)=>c.x-l.x);for(let c=0;c<e;c++){const l=Math.floor(c/e*s.length),h=Math.floor((c+1)/e*s.length),u=s.slice(l,Math.max(l+1,h));let f=u[0],p=-1;for(let v=0;v<24;v++){const d=u[this.rng.int(0,u.length-1)],m=Math.min(99,...n.map(g=>Math.hypot(g.x-d.x,(g.y-d.y)*1.5)));m>p&&(p=m,f=d)}n.push(f)}const a=this.teams.length,r=[],o=this.teams.map(c=>[...c.fighters]);for(let c=0;r.length<e;c++)for(let l=0;l<a;l++){const h=(l+c)%a,u=o[h].shift();u&&r.push(u)}r.forEach((c,l)=>{c.x=n[l].x,c.y=n[l].y+.05,c.facing=c.x<qt/2?1:-1})}newWind(){if(!this.config.wind){this.wind=0;return}(this.turnNo===0||this.rng.chance(.7))&&this.setWind((this.rng.next()*2-1)*10*Math.pow(this.rng.next(),.6))}setWind(t){this.wind=Le(t,-14,14),this.particles.wind=this.wind,J.wind(this.wind/10)}aliveTeams(){return this.teams.filter(t=>t.fighters.some(e=>e.alive))}startTurn(t=!1){if(!t)for(let s=0;s<this.teams.length&&(this.activeTeam=(this.activeTeam+1)%this.teams.length,!this.teams[this.activeTeam].fighters.some(a=>a.alive));s++);const e=this.teams[this.activeTeam];let n=null;for(let s=0;s<e.fighters.length;s++){const a=e.fighters[(e.next+s)%e.fighters.length];if(a.alive){n=a,e.next=(e.next+s+1)%e.fighters.length;break}}this.active=n,this.turnNo++;for(const s of this.teams)s.hpSnapshot=s.fighters.reduce((a,r)=>a+(r.alive?r.hp:0),0);for(const s of e.fighters)s.shield>0&&s.shield--,s.fallProtect=!1,s.invisible>0&&s.invisible--;for(const s of this.fighters)s.turnDamage=0;for(const s of this.tempWalls)--s.turns<=0&&this.removeWall(s);this.tempWalls=this.tempWalls.filter(s=>s.turns>0),t||this.newWind(),this.actionUsed=!1,this.turnLeft=this.config.turnTime,this.selected=hn("energy"),this.aimAngle=.35,this.power=0,this.charging=!1,this.target=null,this.lastDeathThisTurn=[],n&&(n.resetTurn(this.unlimitedJet),n.aiming=!1),this.phase="intro",this.phaseT=0,this.rig.recenter(),n&&(this.events.banner(`${n.def.name}`,`${e.name}${e.bot?" · BOT":""}`,e.color),J.play("turn",.7),this.rng.chance(.55)&&this.say(n,"start")),!t&&this.config.items&&this.rng.chance(.4)&&this.dropCrate(),e.bot?.startTurn(n)}endTurnNow(){(this.phase==="turn"||this.phase==="retreat"||this.phase==="intro")&&(this.phase="resolve",this.phaseT=0),this.active&&(this.active.jetOn=!1,this.active.aiming=!1,this.active.thrusting=!1),this.charging=!1,this.traj.set([]),J.jetpack(!1)}actionDone(){this.actionUsed=!0,this.phase="retreat",this.phaseT=0,this.retreatLeft=3,this.charging=!1,this.power=0,this.target=null,this.active&&(this.active.aiming=!1)}skipTurn(){(this.phase==="turn"||this.phase==="retreat")&&this.endTurnNow()}canAct(){return this.phase==="turn"&&!!this.active&&this.active.alive&&!this.active.busy&&!this.isBotTurn()}isBotTurn(){return!!this.teams[this.activeTeam]?.bot}ammoOf(t,e=this.activeTeam){return this.teams[e]?.ammo.get(t)??0}selectItem(t){const e=hn(t);return!e.implemented||this.ammoOf(t)<=0?!1:e.mode==="toggle"||e.mode==="instant"&&!e.action?this.useItem(t):(this.selected=e,this.target=null,this.power=0,this.charging=!1,J.play("ui"),!0)}useItem(t=this.selected.key,e){const n=this.active;if(!n||!n.alive||this.phase!=="turn"&&!(this.phase==="retreat"&&!hn(t).action))return!1;const s=hn(t);if(!s.use||this.ammoOf(t)<=0||s.action&&this.actionUsed)return!1;if(s.mode==="target"&&!this.target&&!e?.tx)return this.events.toast("Haritada bir hedef seç"),!1;const a={angle:e?.angle??this.aimAngle,power:e?.power??this.power,tx:e?.tx??this.target?.[0]??0,ty:e?.ty??this.target?.[1]??0};if(s.use(this,n,a)===!1)return!1;const o=this.teams[this.activeTeam];return isFinite(s.ammo)&&o.ammo.set(t,this.ammoOf(t)-1),s.action&&this.actionDone(),s.key!=="jetpack"&&(this.selected=hn("energy"),this.target=null),!0}damage(t,e){if(!t.alive||e.amount<=0)return;let n=e.amount;if(t.shield>0&&e.kind!=="water"&&(n*=.3),n=Math.max(1,Math.round(n)),t.hp-=n,t.turnDamage+=n,t.lastHitTime=this.time,t.hurtFlash(),t.lastDamageBy=e.source?e.source.team:-1,this.events.damage(t.x,t.y+t.h+.6,0,`-${n}`,e.kind==="fall"?"#ffd0a0":"#ff4a4a"),J.play("hurt",.8,t.def.voice),t.hp<=0)t.hp=0,t.alive=!1,t.state="dead",t.jetOn=!1,t.rope=null,this.lastDeathThisTurn.push(t),this.particles.puff(t.x,t.y+.8,14,{color:[.4,.4,.45],size:.7}),this.slowmo(.7),e.source&&e.source!==t?this.say(e.source,e.source.team===t.team?"friendly":"kill",!0):this.say(t,"lose",!0),setTimeout(()=>this.placeTomb(t),1200);else if(n>=10&&this.rng.chance(.5)){const s=e.source;s&&s.team===t.team&&s!==t?this.say(t,"friendly"):this.say(t,"hit")}}onDrown(t){this.lastDeathThisTurn.push(t),this.events.damage(t.x,this.waterLevel+1,0,"BOĞULDU!","#7ff5e8"),this.rng.chance(.8)&&this.say(t,"water",!0),this.slowmo(.5)}shake(t){rt.shake&&this.rig.shake(t)}say(t,e,n=!1){if(!n&&this.time-this.lastSay<4)return;this.lastSay=this.time;const s=t.def.lines[e],a=s[this.rng.int(0,s.length-1)];this.events.say(t,a),J.speak(a,t.def.voice)}toast(t){this.events.toast(t)}slowmo(t){this.slowT=Math.max(this.slowT,t)}heal(t,e){const n=t.hp;t.hp=Math.min(Math.max(100,this.config.hp),t.hp+e),this.events.damage(t.x,t.y+t.h+.6,0,`+${t.hp-n}`,"#5aff8a"),this.particles.sparks(t.x,t.y+.8,20,{color:[.5,2.5,.8],speed:3,grav:-.3}),J.play("heal")}unstickAll(){for(const t of this.fighters)if(t.alive&&this.terrain.boxSolid(t.x-.35,t.y,t.x+.35,t.y+t.h)){for(let e=1;e<40;e++)if(!this.terrain.boxSolid(t.x-.35,t.y+e*j,t.x+.35,t.y+e*j+t.h)){t.y+=e*j;break}}}addProjectile(t){this.projectiles.push(t),t.obj.position.set(t.x,t.y,0),this.scene.add(t.obj)}addEffect(t){this.effects.push(t),t.obj&&this.scene.add(t.obj)}explode(t,e,n,s,a,r={}){const o=r.carve??n,c=this.terrain.carveCircle(t,e,o),l=Math.min(26,Math.floor(c.removed/6)),h=new At,u={1:5915700,2:2762288,3:10111538,4:14733496,5:10127988,6:10131604,7:8014378,8:5923948,9:10502698,10:4867652,11:10543359},f=c.byMat.map((v,d)=>[d,v]).filter(v=>v[1]>0).map(v=>v[0]);for(let v=0;v<l&&f.length;v++){const d=f[v%f.length];h.setHex(u[d]??8947848);const m=Math.random()*Math.PI*2,g=4+Math.random()*8;this.particles.addDebris(t+Math.cos(m)*n*.6,e+Math.sin(m)*n*.6,h.clone(),Math.cos(m)*g,Math.sin(m)*g+4)}this.spawnFalling(c.falling),r.silent||(this.particles.explosion(t,e,n),J.play(n>3.5?"bigExplosion":"explosion",Math.min(1,.5+n/5),1),this.shake(Math.min(1.4,n*.28)));const p=n*1.65;for(const v of this.fighters){if(!v.alive)continue;const d=Le(t,v.x-v.w/2,v.x+v.w/2),m=Le(e,v.y,v.y+v.h),g=Math.hypot(d-t,m-e);if(g>p)continue;const M=1-g/p,b=v.cx-t,y=v.cy-e+.6,C=Math.hypot(b,y)||1,A=(r.knock??1)*(6+n*4.5)*M;v.knock(b/C*A,y/C*A+3*M),s>0&&this.damage(v,{amount:s*(.35+.65*M),source:a,kind:"explosion"})}for(const v of this.crates)!v.dead&&Math.hypot(v.x-t,v.y+.5-e)<n+.6&&(v.dead=!0,this.scene.remove(v.obj,v.chute),this.particles.puff(v.x,v.y,8));for(const v of this.padObjs)v.pad.alive&&!this.terrain.solidAt(v.pad.x,v.pad.y-.15)&&(v.pad.alive=!1,this.scene.remove(v.obj))}spawnFalling(t){if(!t.length)return;const e=new At,n=t.length/3,s=Math.max(1,Math.floor(n/70));let a=0,r=0;for(let c=0;c<n;c+=s){const l=t[c*3],h=t[c*3+1],u=t[c*3+2],f=As[0];e.setRGB(.55*f[0],.5*f[1],.45*f[2]),u===ot.Wood?e.setHex(8014378):u===ot.Brick?e.setHex(10111538):u===ot.Plaster?e.setHex(13678752):u===ot.Tile&&e.setHex(10502698),this.particles.addDebris((l+.5)*j,(h+.5)*j,e.clone(),(Math.random()-.5)*2,-Math.random()*2,j*Math.sqrt(s)*1.6),a+=l,r+=h}const o=Math.ceil(n/s);if(this.particles.puff((a/o+.5)*j,r/o*j,Math.min(30,6+n/40),{size:1.2,color:[.7,.64,.58],speed:1.5,life:2.5}),n>40&&(J.play("crate",.8),this.shake(Math.min(.8,n/400))),n>30){const c=(a/o+.5)*j,l=r/o*j;for(const h of this.fighters)h.alive&&Math.abs(h.x-c)<2.5&&h.y<l&&l-h.y<12&&this.damage(h,{amount:Math.min(25,n/12),kind:"other"})}}melee(t,e,n,s,a,r){const o=Math.cos(e)*t.facing,c=Math.sin(e),l=t.x+o*n*.6,h=t.y+.9+c*n*.6,u=cn(r==="slap"?"hand":"glove");u.position.set(t.x+o*.5,t.y+.95,.4),u.scale.set(t.facing,1,1),this.addEffect({t:0,dur:.35,obj:u,blocking:!0,update:p=>{const v=Math.sin(Math.min(1,p.t/p.dur)*Math.PI);u.position.set(t.x+o*(.5+v*n),t.y+.95+c*v*n,.4)},end:()=>this.scene.remove(u)}),J.play(r==="slap"?"slap":"punch");let f=!1;for(const p of this.fighters)p===t||!p.alive||Math.abs(p.cx-l)<n*.75+.3&&Math.abs(p.cy-h)<1.3&&(f=!0,p.facing=-t.facing,p.knock(o*a,c*a*.5+a*.42),this.damage(p,{amount:s,source:t,kind:"melee"}),this.particles.sparks(p.cx,p.cy,18,{color:[3,2.5,1],speed:8}),this.events.damage(p.x,p.y+2.6,0,r==="slap"?"ŞAAAK!":"GÜM!","#ffe060"),this.shake(.7),this.slowmo(.45));f||this.terrain.carveCircle(l,h,.6)}meteorShower(t,e){for(let n=0;n<5;n++){const s=n*.35,r={kind:"meteor",x:t+(this.rng.next()-.5)*7-this.wind*1.3,y:98+n*3,vx:this.rng.range(-1,1),vy:-22,r:.5,owner:e,age:-s,fuse:-1,bounce:0,windK:.35,gravK:.6,hitFighters:!0,obj:cn("meteor"),dead:!1,trail:"fire",spin:4,onExplode:o=>this.explode(o.x,o.y,2.3,24,e)};this.addProjectile(r)}J.play("tornado",.5)}lightningStorm(t,e){let n=0;const s=()=>{const a=t+(n-1)*2.6+this.rng.range(-.6,.6);n++;let r=95,o=null;for(;r>0&&!(this.terrain.solidAt(a,r)||(o=this.fighters.find(h=>h.alive&&Math.abs(h.x-a)<.6&&r>h.y&&r<h.y+h.h)||null,o));r-=.25);this.boltVisual(a,96,a,r),J.play("lightning"),this.particles.sparks(a,r,30,{color:[1.5,2,3.5],speed:10}),this.terrain.carveCircle(a,r,1),this.shake(.6);const c=this.fighters.filter(h=>h.alive&&Math.hypot(h.cx-a,h.cy-r)<2.6);for(const h of c)this.damage(h,{amount:22,source:e,kind:"lightning"}),h.knock((h.x-a)*3,5);const l=c[0];if(l){const h=this.fighters.filter(u=>u.alive&&!c.includes(u)&&Math.hypot(u.cx-l.cx,u.cy-l.cy)<6).sort((u,f)=>Math.hypot(u.cx-l.cx,u.cy-l.cy)-Math.hypot(f.cx-l.cx,f.cy-l.cy))[0];h&&(this.boltVisual(l.cx,l.cy,h.cx,h.cy),this.damage(h,{amount:12,source:e,kind:"lightning"}))}};this.addEffect({t:0,dur:1.4,blocking:!0,focus:()=>[t,this.terrain.groundBelow(t,90)+2],data:{k:0},update:a=>{a.t>a.data.k*.45&&a.data.k<3&&(a.data.k++,s())}})}boltVisual(t,e,n,s){const a=[];for(let l=0;l<=14;l++){const h=l/14;a.push(new L(Ji(t,n,h)+(l&&l<14?(Math.random()-.5)*1.6:0),Ji(e,s,h),.6))}const o=new Po(new $c(a,!1,"catmullrom",.1),40,.09,4),c=new ft(o,new _e({color:new At(2.5,3,4),toneMapped:!1,transparent:!0}));this.addEffect({t:0,dur:.35,obj:c,update:l=>{c.material.opacity=1-l.t/l.dur},end:()=>{this.scene.remove(c),o.dispose()}})}magnet(t,e,n){const s=cn("magnet");s.position.set(t,e+1,.5),J.play("magnet"),this.addEffect({t:0,dur:2.5,obj:s,blocking:!0,focus:()=>[t,e],update:(a,r)=>{s.rotation.z=Math.sin(a.t*30)*.05;for(const o of this.fighters){if(!o.alive||o===n)continue;const c=t-o.cx,l=e-o.cy,h=Math.hypot(c,l);if(h>20||h<.6)continue;const u=(1-h/20)*32*r;o.vx+=c/h*u,o.vy+=l/h*u+Wn*.35*r,o.state==="normal"&&Math.hypot(o.vx,o.vy)>4&&(o.state="tumble",o.stateT=0)}Math.random()<.4&&this.particles.sparks(t+(Math.random()-.5)*8,e+(Math.random()-.5)*6,1,{color:[2.5,.5,.5],speed:2,grav:0})},end:()=>this.scene.remove(s)})}tornado(t){const e=cn("tornado"),n={x:t.x+t.facing*2.5,dir:t.facing};J.play("tornado");const s=new Set;this.addEffect({t:0,dur:4.2,obj:e,blocking:!0,focus:()=>[n.x,t.y+3],update:(a,r)=>{n.x+=n.dir*6*r;const o=this.terrain.groundBelow(n.x,t.y+6,12),c=isFinite(o)?o:t.y;e.position.set(n.x,c,.3),e.children.forEach((l,h)=>{l.rotation.z=a.t*(6+h),l.position.x=Math.sin(a.t*5+h)*.3*h*.3}),Math.random()<.6&&this.particles.puff(n.x,c+.4,1,{size:.6,speed:2,color:[.75,.7,.65],up:3}),Math.floor(a.t*5)!==Math.floor((a.t-r)*5)&&this.terrain.carveCircle(n.x,c+.4,.7,.2);for(const l of this.fighters)!l.alive||l===t||Math.abs(l.x-n.x)<1.6&&l.y>c-1&&l.y<c+6&&(l.vy=Math.max(l.vy,13),l.vx=n.dir*8+Math.sin(a.t*12)*3,l.state==="normal"&&(l.state="tumble",l.stateT=0),s.has(l)||(s.add(l),this.damage(l,{amount:12,source:t,kind:"other"})))},end:()=>this.scene.remove(e)})}minibus(t){const e=cn("minibus"),n=t.facing,s={kind:"minibus",x:t.x+n*1.4,y:t.y+.1,vx:n*5,vy:0,r:.6,owner:t,age:0,fuse:6,bounce:0,windK:0,gravK:1,hitFighters:!1,obj:e,dead:!1,onExplode:a=>this.explode(a.x,a.y+.6,3.2,55,t),data:{dir:n,stuck:0},onTick:(a,r)=>{const o=this.terrain;a.vy-=Wn*this.gravityMul*r;const c=a.x+a.data.dir*5*r;if(o.boxSolid(c-1,a.y+.05,c+1,a.y+1.5)){let u=!1;for(const f of[.25,.5,.75,1])if(!o.boxSolid(c-1,a.y+f,c+1,a.y+f+1.45)){a.x=c,a.y+=f,u=!0;break}u||(a.data.stuck+=r,a.data.stuck>.4&&a.vy<=0&&o.boxSolid(a.x-1,a.y-.1,a.x+1,a.y)&&(a.vy=10,a.data.stuck=0,J.play("horn",.4)))}else a.x=c;const h=a.y+a.vy*r;o.boxSolid(a.x-.9,h,a.x+.9,h+1.4)?(a.vy<0&&(a.y=Math.ceil(h/j)*j),a.vy=0):a.y=h,a.obj.position.set(a.x,a.y,0),a.obj.rotation.y=a.data.dir>0?0:Math.PI,a.obj.rotation.z=Math.sin(a.age*20)*.03,Math.random()<.3&&this.particles.puff(a.x-a.data.dir*1.1,a.y+.3,1,{size:.3,speed:.5,color:[.3,.3,.32]});for(const u of this.fighters)u.alive&&u!==t&&Math.abs(u.x-a.x)<1.2&&Math.abs(u.y-a.y)<1.4&&(a.fuse=0);return a.y<this.waterLevel&&(a.fuse=0),!0}};this.addProjectile(s),J.play("horn"),this._detonatable=s}detonate(){const t=this._detonatable;t&&!t.dead&&(t.fuse=0)}moneyRain(t,e,n){this.explode(t,e,1.7,20,n),J.play("money");for(let s=0;s<6;s++){const a=Math.PI*(.15+.7*(s/5)),r=7+this.rng.next()*5;this.addProjectile({kind:"cash",x:t,y:e+.4,vx:Math.cos(a)*r,vy:Math.sin(a)*r,r:.22,owner:n,age:0,fuse:1.6+this.rng.next()*1.2,bounce:.45,windK:.4,gravK:1,hitFighters:!1,obj:cn("cash"),dead:!1,trail:"cash",spin:8,onExplode:o=>this.explode(o.x,o.y,1.4,16,n)})}}gulls(t,e,n){J.play("gull");for(let s=0;s<3;s++){const a=n.x<t?-1:1,r=t+a*(26+s*4),o=e+18+s*2;this.addProjectile({kind:"gull",x:r,y:o,vx:-a*9,vy:0,r:.4,owner:n,age:-s*.4,fuse:7,bounce:0,windK:0,gravK:0,hitFighters:!0,obj:cn("gull"),dead:!1,data:{tx:t+(s-1)*1.8,ty:e,dive:!1},onExplode:c=>this.explode(c.x,c.y,1.9,25,n),onTick:(c,l)=>{if(c.age<0)return c.obj.visible=!1,!0;c.obj.visible=!0;const h=c.data.tx-c.x,u=c.data.ty-c.y,f=Math.hypot(h,u);!c.data.dive&&Math.abs(h)<6&&(c.data.dive=!0,J.play("gull",.7));const p=c.data.dive?18:10,v=c.data.dive?h/f*p:Math.sign(h)*p,d=c.data.dive?u/f*p:(c.data.ty+10-c.y)*.8;c.vx+=(v-c.vx)*Math.min(1,l*4),c.vy+=(d-c.vy)*Math.min(1,l*4),c.x+=c.vx*l,c.y+=c.vy*l,c.obj.position.set(c.x,c.y,.3),c.obj.rotation.z=Math.atan2(c.vy,Math.abs(c.vx))*(c.vx<0?-1:1),c.obj.rotation.y=c.vx<0?Math.PI:0,c.obj.scale.y=1+Math.sin(c.age*20)*.25,this.terrain.circleSolid(c.x,c.y,c.r)&&(c.fuse=0);for(const m of this.fighters)m.alive&&m!==n&&Math.abs(m.x-c.x)<.7&&c.y>m.y&&c.y<m.y+m.h&&(c.fuse=0);return!0}})}}urbanRenewal(t,e,n){const s=new ft(new Co(5.2,5.6,40),new _e({color:new At(3,2,.3),toneMapped:!1,transparent:!0,side:Je}));s.position.set(t,e,1.7),J.play("siren",.4),this.addEffect({t:0,dur:1.1,obj:s,blocking:!0,focus:()=>[t,e],update:a=>{s.scale.setScalar(1+Math.sin(a.t*20)*.04),s.material.opacity=.5+.5*Math.sin(a.t*25)},end:()=>{this.scene.remove(s),this.explode(t,e,5.5,20,n,{knock:.6}),this.slowmo(.6)}})}blackHole(t,e,n){const s=cn("blackhole");s.position.set(t,e,.5),J.play("blackhole");const a=new Map;this.addEffect({t:0,dur:2.6,obj:s,blocking:!0,focus:()=>[t,e],update:(r,o)=>{const c=Math.min(1,r.t/.6);s.scale.setScalar(1+c*2.2+Math.sin(r.t*30)*.1);const l=s.getObjectByName("ring");l&&(l.rotation.z+=o*8),Math.floor(r.t*6)!==Math.floor((r.t-o)*6)&&this.terrain.carveCircle(t,e,.8+c*2.4,.9);for(let h=0;h<3;h++){const u=Math.random()*6.28,f=3+Math.random()*4;this.particles.fire.spawn({x:t+Math.cos(u)*f,y:e+Math.sin(u)*f,z:.6,vx:-Math.cos(u)*f*1.5,vy:-Math.sin(u)*f*1.5,vz:0,max:.6,size:.25,grow:-.3,r:1.6,g:.4,b:2.5,a:1,drag:0,grav:0,rot:0,vr:0})}for(const h of this.fighters){if(!h.alive)continue;const u=t-h.cx,f=e-h.cy,p=Math.hypot(u,f);if(p>10)continue;const v=(1-p/10)*40*o;if(h.vx+=u/(p||1)*v,h.vy+=f/(p||1)*v+Wn*.5*o*(1-p/10),h.state==="normal"&&p<7&&(h.state="tumble",h.stateT=0),p<2.5){const d=(a.get(h)??0)+o;a.set(h,d),d>.4&&(a.set(h,0),this.damage(h,{amount:7,source:n,kind:"other"}))}}},end:()=>{this.scene.remove(s),this.explode(t,e,2.2,15,n,{knock:1.6})}})}addPad(t,e){const n={x:t,y:e,power:24,anchor:[t,e-.2],alive:!0,cooldown:0};this.map.pads.push(n),this.addPadVisual(n),J.play("build")}addPadVisual(t){const e=cn("pad");e.position.set(t.x,t.y,-.2),this.scene.add(e),this.padObjs.push({pad:t,obj:e})}addTempWall(t,e,n,s){this.terrain.addRect(t,e,n,s,ot.Concrete,8),this.tempWalls.push({x0:t,y0:e,x1:n,y1:s,turns:this.teams.length*3}),this.particles.puff((t+n)/2,e,12,{size:.7,color:[.7,.68,.62]}),J.play("build")}removeWall(t){const e=this.terrain,n=Math.floor(t.x0/j),s=Math.ceil(t.x1/j),a=Math.floor(t.y0/j),r=Math.ceil(t.y1/j);for(let o=a;o<r;o++)for(let c=n;c<s;c++)if(e.inside(c,o)){const l=e.idx(c,o);e.mat[l]===ot.Concrete&&e.tint[l]===8&&(e.mat[l]=0)}e.markDirty(n,a,s,r),this.particles.puff((t.x0+t.x1)/2,(t.y0+t.y1)/2,14,{size:.8,color:[.7,.68,.62]})}dropCrate(){const t=this.map.crates.length&&this.rng.chance(.5)?this.map.crates[this.rng.int(0,this.map.crates.length-1)]:null,e=t?t.x:this.rng.range(20,qt-20);if(t&&this.terrain.boxSolid(t.x-.5,t.y+.05,t.x+.5,t.y+1))return;const n=this.rng.chance(.45)?"health":"item",s=cn(n==="health"?"healthCrate":"crate"),a=cn("chute"),r=t&&t.y<70&&this.rng.chance(.5)?t.y+.05:92,o={x:e,y:r,vy:0,kind:n,obj:s,chute:a,landed:r<90,dead:!1};s.position.set(e,o.y,-.4),a.position.set(e,o.y,-.4),a.visible=!o.landed,this.scene.add(s,a),this.crates.push(o),this.events.toast(n==="health"?"Sağlık kutusu düştü!":"Ekipman kutusu düştü!")}updateCrates(t){for(const e of this.crates)if(!e.dead){if(this.terrain.boxSolid(e.x-.45,e.y-.05,e.x+.45,e.y)?(e.vy=0,e.landed=!0,e.chute.visible=!1):(e.landed=!1,e.vy=Math.max(e.vy-Wn*t,e.chute.visible?-3:-30),e.y+=e.vy*t,this.terrain.boxSolid(e.x-.45,e.y,e.x+.45,e.y+.9)&&(e.y=(Math.floor(e.y/j)+1)*j,e.vy=0,e.landed=!0,e.chute.visible=!1),e.x+=this.wind*.08*t*(e.chute.visible?1:0)),e.obj.position.set(e.x,e.y,-.4),e.chute.position.set(e.x,e.y,-.4),e.y<this.waterLevel-.6){e.dead=!0,this.scene.remove(e.obj,e.chute);continue}for(const n of this.fighters)if(!(!n.alive||Math.abs(n.x-e.x)>.9||n.y>e.y+1||n.y+n.h<e.y)){if(e.dead=!0,this.scene.remove(e.obj,e.chute),J.play("pickup"),e.kind==="health")this.heal(n,25);else{const s=cc.filter(o=>isFinite(o.ammo)&&o.key!=="chute"),a=s[this.rng.int(0,s.length-1)],r=this.teams[n.team];r.ammo.set(a.key,(r.ammo.get(a.key)??0)+1),this.events.damage(n.x,n.y+n.h+.8,0,`+1 ${a.name}`,"#ffe060")}break}}}placeTomb(t){if(t.state==="drowned"){this.scene.remove(t.model.root);return}this.scene.remove(t.model.root);const e=cn("tombstone");e.position.set(t.x,t.y,-.3),this.scene.add(e),this.tombs.push(e),e._f=t}setInput(t){this.input=t}pressAction(){if(!this.canAct()){(this.phase==="retreat"||this.phase==="turn")&&this._detonatable&&!this._detonatable.dead&&this.detonate();return}const t=this.selected;t.mode==="aimPower"?!this.actionUsed&&this.ammoOf(t.key)>0&&(this.charging=!0,this.power=0):this.useItem()}releaseAction(){this.charging&&(this.charging=!1,this.canAct()&&this.useItem())}aimBy(t){this.aimAngle=Le(this.aimAngle+t,-Math.PI/2+.05,Math.PI/2-.05)}aimAt(t,e){const n=this.active;if(!n)return;const s=t-n.x,a=e-(n.y+1);Math.abs(s)>.15&&(n.facing=s>0?1:-1),this.aimAngle=Le(Math.atan2(a,Math.abs(s)),-Math.PI/2+.05,Math.PI/2-.05)}setTarget(t,e){this.target=[t,e],J.play("click")}toggleJet(){(this.canAct()||this.phase==="retreat")&&this.useItem("jetpack")}update(t){if(this.paused)return;this.slowT>0?(this.slowT-=t,this.timeScale=.35):this.timeScale=1,this.accum+=Math.min(.1,t)*this.timeScale;let e=0;for(;this.accum>=pr&&e<5;)this.step(pr),this.accum-=pr,e++;e>=5&&(this.accum=0)}setDevScale(t){this.devScale=t}jumpToSuddenDeath(){this.elapsed=Math.max(this.elapsed,this.config.matchTime)}step(t){if(this.time+=t,this.phase!=="over"){if(this.elapsed+=t*this.devScale,!this.suddenDeath&&this.elapsed>=this.config.matchTime){this.suddenDeath=!0,J.play("siren"),J.setMusic("tense"),J.setSuddenDeathAmbience(!0),this.world.water.setTense(1),this.events.suddenDeath();for(const r of this.fighters)if(r.alive&&this.rng.chance(.4)){this.say(r,"water",!0);break}}this.suddenDeath&&(this.waterLevel=this.waterAt(this.elapsed-this.config.matchTime)),this.world.water.level=this.waterLevel}this.phaseT+=t;const e=this.active,n=this.teams[this.activeTeam]?.bot;let s=_a;switch(this.phase){case"intro":this.phaseT>1.1&&(this.phase="turn",this.phaseT=0);break;case"turn":if(this.turnLeft-=t,this.turnLeft<=0){this.events.toast("Süre doldu!"),this.endTurnNow();break}s=n?n.update(t):this.input,this.charging&&(this.power=Math.min(1,this.power+t/1.5),this.power>=1&&this.releaseAction());break;case"retreat":this.retreatLeft-=t,s=n?n.update(t):this.input,this.retreatLeft<=0&&this.endTurnNow();break;case"resolve":{(!(this.projectiles.length>0||this.effects.some(o=>o.blocking)||this.fighters.some(o=>o.alive&&(o.busy||!o.onGround&&o.state!=="climb"&&o.state!=="hang"&&o.state!=="rope"&&Math.abs(o.vy)>.5)))&&this.phaseT>.8||this.phaseT>9)&&this.finishTurn();break}}e&&e.alive&&(this.phase==="turn"||this.phase==="retreat")?(e.jetOn&&s.jet&&e.fuel>0?J.jetpack(!0,1):J.jetpack(!1),e.aiming=this.phase==="turn"&&!this.actionUsed&&["aimPower","aim","melee"].includes(this.selected.mode),e.model.aimAngle=this.aimAngle,this.phase==="turn"&&s.mx!==0&&this.charging):e&&!e.alive&&(this.phase==="turn"||this.phase==="retreat")&&this.endTurnNow();const a=t;for(const r of this.map.platforms)this.updatePlatform(r,a);for(const r of this.fighters){const c=r===e&&(this.phase==="turn"||this.phase==="retreat")?this.charging?{...s,mx:0,jump:!1,flip:!1}:s:_a;r.update(a,c,this)}this.pushApart(),this.updateProjectiles(a);for(const r of this.effects)r.t+=a,r.update(r,a);for(let r=this.effects.length-1;r>=0;r--){const o=this.effects[r];o.t>=o.dur&&(o.end?.(o),this.effects.splice(r,1))}this.updateCrates(a);for(const r of this.tombs){const o=this.terrain.groundBelow(r.position.x,r.position.y+.3,100);isFinite(o)&&o<r.position.y-.01&&(r.position.y=Math.max(o,r.position.y-15*t)),r.position.y<this.waterLevel-1&&(r.visible=!1)}this.phase!=="over"&&this.phase!=="resolve"&&this.aliveTeams().length<=1&&this.endTurnNow(),this.input.jump=!1,this.input.flip=!1}waterAt(t){const e=300/Math.max(10,this.config.waterTime),n=t*e,s=this.map.waterKeys;if(n>=s[s.length-1][0])return so;for(let a=1;a<s.length;a++)if(n<=s[a][0]){const[r,o]=s[a-1],[c,l]=s[a];return Ji(o,l,(n-r)/(c-r))}return so}updatePlatform(t,e){t.phase=(t.phase+e/t.period)%1;const n=.5-.5*Math.cos(t.phase*Math.PI*2),s=Ji(t.ax,t.bx,n),a=Ji(t.ay,t.by,n);t.x===0&&t.y===0&&(t.x=s,t.y=a),t.vx=(s-t.x)/e,t.vy=(a-t.y)/e,t.x=s,t.y=a;const r=this.platObjs.find(o=>o.p===t);if(r){r.obj.position.set(t.x,t.y,-.3);const o=r.obj.getObjectByName("cable");o&&(o.scale.y=84-t.y,o.position.y=(84-t.y)/2)}}pushApart(){const t=this.fighters;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){const s=t[e],a=t[n];if(!s.alive||!a.alive)continue;const r=a.x-s.x,o=a.y+a.h/2-(s.y+s.h/2);if(Math.abs(r)<.62&&Math.abs(o)<1.4){const c=(.62-Math.abs(r))*.5*(r>=0?1:-1);s.moveX(this,-c),a.moveX(this,c);const l=s.vx-a.vx;if(Math.abs(l)>6){const h=l*.45;a.vx+=h,s.vx-=h,Math.abs(h)>4&&(a.knock(0,2),this.damage(a,{amount:Math.round(Math.abs(h)),kind:"other",source:s}))}}}}updateProjectiles(t){const e=Wn*this.gravityMul;for(const n of this.projectiles){if(n.dead)continue;if(n.age+=t,n.age<0){n.obj.visible=!1;continue}if(n.obj.visible=!0,n.fuse>=0&&n.age>=n.fuse){this.detonateProj(n);continue}if(n.onTick&&n.onTick(n,t)){n.fuse>=0&&n.age>=n.fuse&&this.detonateProj(n);continue}n.vy-=e*n.gravK*t,n.vx+=this.wind*n.windK*t;const s=Math.hypot(n.vx,n.vy),a=Math.max(1,Math.ceil(s*t/.12));for(let r=0;r<a&&!n.dead;r++){const o=n.x+n.vx*t/a,c=n.y+n.vy*t/a;if(this.terrain.circleSolid(o,c,n.r))if(n.bounce>0){const[l,h]=this.terrain.normalAt(o,c),u=n.vx*l+n.vy*h;u<0&&(n.vx-=(1+n.bounce)*u*l,n.vy-=(1+n.bounce)*u*h,n.vx*=.92,Math.abs(u)>2&&J.play("bounce",Math.min(1,Math.abs(u)/12))),this.terrain.circleSolid(n.x,n.y,n.r)&&(n.y+=.1);break}else{n.x=o,n.y=c,this.detonateProj(n);break}if(n.x=o,n.y=c,n.hitFighters){for(const l of this.fighters)if(!(!l.alive||l===n.owner&&n.age<.35)&&Math.abs(l.x-n.x)<.45+n.r&&n.y>l.y-n.r&&n.y<l.y+l.h+n.r){this.detonateProj(n);break}}}if(!n.dead){if(n.y<this.waterLevel){this.particles.splash(n.x,this.waterLevel,14,.7),J.play("splash",.5),this.removeProj(n);continue}if(n.y<-10||n.x<-60||n.x>qt+60){this.removeProj(n);continue}n.obj.position.set(n.x,n.y,0),n.spin&&(n.obj.rotation.z-=n.spin*t*Math.sign(n.vx||1)),n.trail==="energy"&&this.particles.glow(n.x,n.y,.7,[.4,1.6,2],.25,0),n.trail==="fire"&&(this.particles.flame(n.x,n.y,-n.vx*.1,-n.vy*.1,.9),Math.random()<.5&&this.particles.puff(n.x,n.y,1,{size:.6,color:[.3,.25,.25],speed:.5})),n.trail==="cash"&&Math.random()<.3&&this.particles.puff(n.x,n.y,1,{size:.2,color:[.3,.75,.35],speed:1,grav:.3,life:1})}}for(let n=this.projectiles.length-1;n>=0;n--)this.projectiles[n].dead&&this.projectiles.splice(n,1)}detonateProj(t){t.dead||(t.dead=!0,this.scene.remove(t.obj),t.onExplode(t))}removeProj(t){t.dead=!0,this.scene.remove(t.obj)}finishTurn(){const t=this.aliveTeams();if(t.length<=1){let e;if(t.length===1)e={winner:t[0].index,draw:!1,reason:"Son hayatta kalan aile"};else{const n=Math.max(...this.teams.map(a=>a.hpSnapshot)),s=this.teams.filter(a=>a.hpSnapshot===n);e=s.length===1?{winner:s[0].index,draw:!1,reason:"Aynı anda elendiler — önceki toplam can üstünlüğü"}:{winner:null,draw:!0,reason:"Aynı anda elendiler, canlar eşit"}}this.gameOver(e);return}this.startTurn()}gameOver(t){this.phase="over",this.result=t,J.jetpack(!1);for(const a of this.fighters)a.alive&&(a.state=t.winner===a.team?"victory":"defeat",a.jetOn=!1,a.rope=null,a.chute=!1);const e=t.winner!==null?this.teams[t.winner]:null,n=this.teams.filter(a=>!a.bot),s=e?!e.bot:!1;if(J.setSuddenDeathAmbience(!1),J.setMusic(n.length===1?s?"victory":"defeat":"victory"),e){const a=e.fighters.find(r=>r.alive);a&&(this.say(a,"win",!0),this.active=a)}this.events.over(t)}frame(t){const e=this.active;let n=e?e.x:qt/2,s=e?e.y+1:30;const a=this.projectiles.find(p=>!p.dead&&p.age>=0),r=this.effects.find(p=>p.focus);if(a)n=a.x,s=a.y;else if(r&&r.focus)[n,s]=r.focus();else if(this.phase==="resolve"){const p=this.fighters.find(v=>v.alive&&(v.busy||Math.abs(v.vy)>4));p&&(n=p.x,s=p.y+1)}this.rig.follow(n,s),this.rig.update(t);const[o,c]=this.rig.halfExtents();this.lights.follow(this.rig.x,this.rig.y,o,c);const l=this.scene.fog;l.near=this.rig.dist+60,l.far=this.rig.dist+900,this.world.update(t*this.timeScale,this.rig.cam,this.rig.x,this.rig.y),this.particles.update(t*this.timeScale);for(const p of this.fighters)p.model.root.parent&&p.syncModel(t*this.timeScale,this.time);if(e&&e.rope&&e.state==="rope"){const p=e.rope.ax,v=e.rope.ay,d=e.x,m=e.y+1,g=Math.hypot(d-p,m-v);this.ropeLine.visible=!0,this.ropeLine.scale.set(1,g,1),this.ropeLine.position.set((p+d)/2,(v+m)/2,.1),this.ropeLine.rotation.z=Math.atan2(m-v,d-p)-Math.PI/2}else this.ropeLine.visible=!1;const h=!this.isBotTurn(),u=!!e&&e.alive&&this.phase==="turn"&&!this.actionUsed&&(this.selected.mode==="aimPower"||this.selected.mode==="aim"||this.selected.mode==="melee"),f=!!e&&e.alive&&this.phase==="turn"&&this.isBotTurn()&&this.teams[this.activeTeam].bot.aiming;if(u&&h||f){const p=this.aimAngle,v=Math.cos(p)*e.facing,d=Math.sin(p);this.aimArrow.visible=!0,this.aimArrow.position.set(e.x+v*2.2,e.y+1+d*2.2,.4),this.aimArrow.rotation.z=Math.atan2(d,v)-Math.PI/2;const m=this.selected.ballistic;if(m&&h){const g=[],M=m.speed*Math.max(.15,this.charging?this.power:.55);uh(this,e.x+v*.9,e.y+1+d*.9,v*M,d*M,m,this.wind,1.1,1/60,e,g),this.traj.set(g)}else this.traj.set([])}else this.aimArrow.visible=!1,this.traj.set([]);this.target&&this.phase==="turn"&&this.selected.mode==="target"?(this.targetMarker.visible=!0,this.targetMarker.position.set(this.target[0],this.target[1],1.8),this.targetMarker.rotation.z+=t*2):this.targetMarker.visible=!1}dispose(){J.jetpack(!1),this.world.dispose();for(const t of this.fighters)t.model.dispose();this.scene.traverse(t=>{const e=t;e.isMesh&&e.geometry?.dispose()})}}const qg={move:["#1fb5b0","#0a4a5a"],defense:["#3a7ad8","#0c2050"],fantastic:["#9a4ae0","#2a0c50"],mafia:["#b0202e","#3a0810"],strategy:["#3aa04a","#0c3a14"],legend:["#e0b040","#5a3a08"]},Nt=(i,t,e="#1a1010",n=3)=>{i.fillStyle=t,i.fill(),i.strokeStyle=e,i.lineWidth=n,i.stroke()},ln=(i,t,e,n)=>{i.beginPath(),i.arc(t,e,n,0,Math.PI*2)},le=(i,t,e,n,s,a)=>{i.beginPath(),i.roundRect(t,e,n,s,a)},Kg={jetpack:i=>{le(i,30,26,18,44,8),Nt(i,"#e0b040"),le(i,52,26,18,44,8),Nt(i,"#e0b040"),i.beginPath(),i.moveTo(32,72),i.lineTo(39,92),i.lineTo(46,72),Nt(i,"#ff8a20","#ffd060",2),i.beginPath(),i.moveTo(54,72),i.lineTo(61,92),i.lineTo(68,72),Nt(i,"#ff8a20","#ffd060",2),le(i,44,34,12,10,3),Nt(i,"#555")},chute:i=>{i.beginPath(),i.moveTo(16,50),i.quadraticCurveTo(50,4,84,50),i.closePath(),Nt(i,"#f4f0e6");for(const t of[33,50,67])i.beginPath(),i.moveTo(t,50),i.quadraticCurveTo(t,30,t-2,22),i.strokeStyle="#c0392b",i.lineWidth=4,i.stroke();i.strokeStyle="#ddd",i.lineWidth=2;for(const t of[16,40,60,84])i.beginPath(),i.moveTo(t,50),i.lineTo(50,78),i.stroke();le(i,42,74,16,16,4),Nt(i,"#7a4a2a")},hook:i=>{i.strokeStyle="#c8a878",i.lineWidth=5,i.beginPath(),i.moveTo(18,88),i.bezierCurveTo(30,60,40,50,55,38),i.stroke(),i.beginPath(),i.moveTo(55,38),i.lineTo(72,20),i.strokeStyle="#ccc",i.lineWidth=7,i.stroke(),i.beginPath(),i.arc(66,34,13,-2.2,1.2),i.strokeStyle="#ddd",i.lineWidth=6,i.stroke(),i.beginPath(),i.arc(78,22,10,1.6,4.4),i.stroke()},teleport:i=>{for(let t=0;t<3;t++)i.beginPath(),i.ellipse(50,50,34-t*10,14-t*4,0,0,Math.PI*2),i.strokeStyle=["#c070ff","#e0a0ff","#fff"][t],i.lineWidth=5,i.stroke();for(let t=0;t<6;t++){const e=t*1.05;ln(i,50+Math.cos(e)*30,50+Math.sin(e)*30-10,3),Nt(i,"#fff","#fff",1)}},boots:i=>{i.beginPath(),i.moveTo(30,20),i.lineTo(52,20),i.lineTo(54,56),i.lineTo(80,64),i.lineTo(80,76),i.lineTo(26,76),i.closePath(),Nt(i,"#e04040"),le(i,24,76,58,8,3),Nt(i,"#fff"),i.strokeStyle="#ffe060",i.lineWidth=4;for(const t of[32,50,68])i.beginPath(),i.moveTo(t,88),i.lineTo(t-4,96),i.stroke();i.beginPath(),i.moveTo(34,34),i.lineTo(48,30),i.moveTo(34,44),i.lineTo(48,40),i.strokeStyle="#fff",i.lineWidth=3,i.stroke()},pad:i=>{i.beginPath(),i.ellipse(50,74,34,10,0,0,Math.PI*2),Nt(i,"#2a2a32"),i.beginPath(),i.ellipse(50,70,26,7,0,0,Math.PI*2),Nt(i,"#30e0d8","#fff",2);for(const[t,e]of[[52,1],[36,.8],[20,.6]])i.beginPath(),i.moveTo(50-16*e,t+8),i.lineTo(50,t-4),i.lineTo(50+16*e,t+8),i.strokeStyle="#7ff5e8",i.lineWidth=6,i.stroke()},shield:i=>{i.beginPath(),i.moveTo(50,12),i.lineTo(82,24),i.quadraticCurveTo(82,70,50,90),i.quadraticCurveTo(18,70,18,24),i.closePath(),Nt(i,"#3aa0ff","#d0f0ff",4),i.beginPath(),i.moveTo(50,22),i.lineTo(72,30),i.quadraticCurveTo(72,64,50,80),i.closePath(),i.fillStyle="rgba(255,255,255,0.3)",i.fill()},invis:i=>{i.globalAlpha=.55,ln(i,50,32,16),Nt(i,"#ddd","#fff",3),le(i,30,48,40,38,14),Nt(i,"#ddd","#fff",3),i.globalAlpha=1,i.setLineDash([6,5]),ln(i,50,50,40),i.strokeStyle="#fff",i.lineWidth=3,i.stroke(),i.setLineDash([])},wall:i=>{for(let t=0;t<4;t++)for(let e=0;e<3;e++)le(i,18+e*22+t%2*11-6,20+t*16,20,14,2),Nt(i,"#a0a0a0","#444",2)},heal:i=>{le(i,40,16,20,68,4),Nt(i,"#ff4a4a","#fff",4),le(i,16,40,68,20,4),Nt(i,"#ff4a4a","#fff",4),le(i,41,41,18,18,0),i.fillStyle="#ff4a4a",i.fill()},fallguard:i=>{i.beginPath(),i.moveTo(50,14),i.lineTo(50,60),i.strokeStyle="#fff",i.lineWidth=8,i.stroke(),i.beginPath(),i.moveTo(36,48),i.lineTo(50,64),i.lineTo(64,48),i.stroke(),i.beginPath(),i.ellipse(50,80,32,9,0,0,Math.PI*2),Nt(i,"#ffa040","#fff",3)},blackhole:i=>{const t=i.createRadialGradient(50,50,4,50,50,40);t.addColorStop(0,"#000"),t.addColorStop(.45,"#000"),t.addColorStop(.55,"#c060ff"),t.addColorStop(1,"rgba(80,0,140,0)"),i.fillStyle=t,ln(i,50,50,40),i.fill(),i.strokeStyle="#f0c0ff",i.lineWidth=3;for(let e=0;e<3;e++)i.beginPath(),i.arc(50,50,22+e*7,e,e+2.4),i.stroke()},glove:i=>{i.strokeStyle="#aaa",i.lineWidth=4,i.beginPath();for(let t=0;t<6;t++)i.lineTo(14+t*5,t%2?60:44);i.stroke(),ln(i,60,50,24),Nt(i,"#e02020","#fff",3),ln(i,50,36,9),Nt(i,"#e02020","#fff",2),le(i,34,42,10,18,3),Nt(i,"#f4f0e8")},meteor:i=>{for(let t=0;t<3;t++)i.beginPath(),i.moveTo(80-t*10,14+t*4),i.lineTo(46-t*6,50+t*6),i.strokeStyle=["#ffd060","#ff8a20","#ff4010"][t],i.lineWidth=10-t*2,i.lineCap="round",i.stroke();ln(i,38,64,18),Nt(i,"#5a3a2a","#ff6020",4)},storm:i=>{i.beginPath(),i.ellipse(50,30,32,16,0,0,Math.PI*2),Nt(i,"#5a6070","#aab",3),i.beginPath(),i.moveTo(52,40),i.lineTo(38,64),i.lineTo(52,62),i.lineTo(42,92),i.lineTo(66,56),i.lineTo(52,58),i.lineTo(62,40),i.closePath(),Nt(i,"#ffe060","#fff",2)},magnet:i=>{i.beginPath(),i.arc(50,46,26,Math.PI,0),i.lineTo(76,76),i.lineTo(62,76),i.lineTo(62,46),i.arc(50,46,12,0,Math.PI,!0),i.lineTo(38,76),i.lineTo(24,76),i.closePath(),Nt(i,"#e02020","#fff",3),le(i,24,70,14,12,2),Nt(i,"#ddd"),le(i,62,70,14,12,2),Nt(i,"#ddd")},tornado:i=>{for(let t=0;t<6;t++)i.beginPath(),i.ellipse(50+Math.sin(t)*4,18+t*13,34-t*5,6,0,0,Math.PI*2),i.strokeStyle="#e0e0f0",i.lineWidth=5,i.stroke()},energy:i=>{const t=i.createRadialGradient(56,50,2,56,50,26);t.addColorStop(0,"#fff"),t.addColorStop(.5,"#60f0ff"),t.addColorStop(1,"rgba(0,160,255,0)"),i.fillStyle=t,ln(i,56,50,26),i.fill(),i.strokeStyle="#a0f8ff",i.lineWidth=4;for(let e=0;e<3;e++)i.beginPath(),i.moveTo(10,36+e*14),i.lineTo(34,40+e*10),i.stroke()},ball:i=>{ln(i,50,52,30),Nt(i,"#e8402a","#fff",3),i.beginPath(),i.ellipse(50,52,30,9,-.4,0,Math.PI*2),i.strokeStyle="#ffe060",i.lineWidth=6,i.stroke(),i.beginPath(),i.arc(40,40,8,3.5,5),i.strokeStyle="rgba(255,255,255,0.7)",i.lineWidth=4,i.stroke()},slap:i=>{i.beginPath(),i.moveTo(30,84),i.lineTo(28,46),i.quadraticCurveTo(26,36,34,36),i.lineTo(36,22),i.quadraticCurveTo(42,14,46,22),i.lineTo(48,16),i.quadraticCurveTo(54,10,58,18),i.lineTo(60,20),i.quadraticCurveTo(66,16,68,24),i.lineTo(68,50),i.lineTo(80,40),i.quadraticCurveTo(88,42,82,52),i.lineTo(66,84),i.closePath(),Nt(i,"#f0b088","#5a2a10",3),i.strokeStyle="#ffe060",i.lineWidth=4;for(const t of[-.6,0,.6])i.beginPath(),i.moveTo(88+Math.cos(t)*2,20+Math.sin(t)*2),i.lineTo(88+Math.cos(t)*10,20+Math.sin(t)*10),i.stroke();ln(i,54,64,6),Nt(i,"#e0b040","#8a6010",2)},minibus:i=>{le(i,12,34,76,38,8),Nt(i,"#15161a","#e0b040",3),le(i,18,40,46,14,3),Nt(i,"#5a7090","#333",2),ln(i,28,74,9),Nt(i,"#333","#999",3),ln(i,72,74,9),Nt(i,"#333","#999",3),le(i,80,50,8,8,2),Nt(i,"#ffe080")},money:i=>{i.beginPath(),i.moveTo(30,40),i.quadraticCurveTo(18,88,50,88),i.quadraticCurveTo(82,88,70,40),i.closePath(),Nt(i,"#c8a050","#5a3a10",3),le(i,38,28,24,12,4),Nt(i,"#a08030","#5a3a10",3),i.fillStyle="#2a7a2a",i.font="900 32px Georgia",i.textAlign="center",i.fillText("₺",50,76);for(const[t,e,n]of[[18,22,-.4],[80,18,.5],[86,50,.2]])i.save(),i.translate(t,e),i.rotate(n),le(i,-10,-5,20,10,1),Nt(i,"#5ac05a","#1a5a1a",2),i.restore()},gulls:i=>{for(const[t,e,n]of[[34,40,1],[64,30,.8],[62,64,.9]])i.save(),i.translate(t,e),i.scale(n,n),i.beginPath(),i.moveTo(-22,-4),i.quadraticCurveTo(-10,-16,0,0),i.quadraticCurveTo(10,-16,22,-4),i.strokeStyle="#fff",i.lineWidth=6,i.lineCap="round",i.stroke(),ln(i,0,2,4),Nt(i,"#fff","#fff",1),i.restore()},tea:i=>{i.beginPath(),i.moveTo(36,26),i.quadraticCurveTo(30,50,40,60),i.quadraticCurveTo(30,70,36,84),i.lineTo(64,84),i.quadraticCurveTo(70,70,60,60),i.quadraticCurveTo(70,50,64,26),i.closePath(),Nt(i,"rgba(255,255,255,0.35)","#fff",3),i.beginPath(),i.moveTo(34,40),i.quadraticCurveTo(32,52,40,60),i.quadraticCurveTo(32,70,37,82),i.lineTo(63,82),i.quadraticCurveTo(68,70,60,60),i.quadraticCurveTo(68,52,66,40),i.closePath(),i.fillStyle="#c0301a",i.fill(),i.beginPath(),i.ellipse(50,88,26,6,0,0,Math.PI*2),Nt(i,"#ddd","#888",2),i.strokeStyle="rgba(255,255,255,0.8)",i.lineWidth=3;for(const t of[44,56])i.beginPath(),i.moveTo(t,20),i.quadraticCurveTo(t+6,12,t,6),i.stroke()},builder:i=>{i.beginPath(),i.moveTo(18,56),i.quadraticCurveTo(50,10,82,56),i.closePath(),Nt(i,"#ffd020","#5a4a0a",3),le(i,12,54,76,10,3),Nt(i,"#ffd020","#5a4a0a",3),le(i,44,22,12,30,3),Nt(i,"#ffe060","#5a4a0a",2),le(i,22,70,56,14,2),Nt(i,"#a0a0a0","#444",2)},urban:i=>{le(i,22,30,24,56,2),Nt(i,"#c8a080","#333",3),le(i,54,46,24,40,2),Nt(i,"#a0a0b0","#333",3);for(let t=0;t<3;t++)le(i,27,36+t*15,6,8,1),Nt(i,"#ffe080","#333",1),le(i,35,36+t*15,6,8,1),Nt(i,"#ffe080","#333",1);i.beginPath(),i.moveTo(10,20),i.lineTo(90,90),i.moveTo(90,20),i.lineTo(10,90),i.strokeStyle="#ff3030",i.lineWidth=8,i.stroke()},wind:i=>{i.strokeStyle="#fff",i.lineWidth=6,i.lineCap="round",i.beginPath(),i.moveTo(14,36),i.lineTo(62,36),i.arc(62,26,10,Math.PI/2,-Math.PI*.9,!0),i.stroke(),i.beginPath(),i.moveTo(14,56),i.lineTo(76,56),i.arc(76,66,10,-Math.PI/2,Math.PI*.9),i.stroke(),i.beginPath(),i.moveTo(14,76),i.lineTo(50,76),i.stroke(),i.beginPath(),i.moveTo(84,80),i.lineTo(70,88),i.lineTo(84,96),i.strokeStyle="#ffe060",i.stroke()},freeze:i=>{i.strokeStyle="#d0f4ff",i.lineWidth=6,i.lineCap="round";for(let t=0;t<3;t++){const e=t*Math.PI/3;i.beginPath(),i.moveTo(50-Math.cos(e)*34,50-Math.sin(e)*34),i.lineTo(50+Math.cos(e)*34,50+Math.sin(e)*34),i.stroke()}for(let t=0;t<6;t++){const e=t*Math.PI/3,n=50+Math.cos(e)*22,s=50+Math.sin(e)*22;i.beginPath(),i.moveTo(n+Math.cos(e+.8)*8,s+Math.sin(e+.8)*8),i.lineTo(n,s),i.lineTo(n+Math.cos(e-.8)*8,s+Math.sin(e-.8)*8),i.lineWidth=4,i.stroke()}},bridge:i=>{for(let t=0;t<6;t++)le(i,12+t*13,52-t*4,12,10,2),Nt(i,"#a0703a","#4a2a10",2);i.strokeStyle="#c8a878",i.lineWidth=3,i.beginPath(),i.moveTo(12,40),i.quadraticCurveTo(50,46,88,18),i.stroke(),le(i,8,56,8,34,2),Nt(i,"#7a4a2a"),le(i,84,34,8,54,2),Nt(i,"#7a4a2a")}},hc=i=>{i.globalAlpha=.6,le(i,30,46,40,34,6),Nt(i,"#888","#222",3),i.beginPath(),i.arc(50,46,13,Math.PI,0),i.strokeStyle="#888",i.lineWidth=7,i.stroke(),i.globalAlpha=1},uc=new Map;function oo(i,t=96){const e=i+t,n=uc.get(e);if(n)return n;const s=hs.find(f=>f.key===i),a=document.createElement("canvas");a.width=a.height=t;const r=a.getContext("2d");r.scale(t/100,t/100);const[o,c]=qg[s?.cat??"move"],l=r.createLinearGradient(0,0,0,100);l.addColorStop(0,o),l.addColorStop(1,c),le(r,3,3,94,94,20),r.fillStyle=l,r.fill();const h=r.createLinearGradient(0,0,0,50);h.addColorStop(0,"rgba(255,255,255,0.35)"),h.addColorStop(1,"rgba(255,255,255,0)"),le(r,6,6,88,44,16),r.fillStyle=h,r.fill(),r.save(),r.translate(5,5),r.scale(.9,.9),r.lineJoin="round",r.lineCap="round",(s&&s.implemented?Kg[i]??hc:hc)(r),r.restore(),le(r,3,3,94,94,20),r.strokeStyle="#e8c060",r.lineWidth=5,r.stroke(),le(r,8,8,84,84,16),r.strokeStyle="rgba(0,0,0,0.35)",r.lineWidth=2,r.stroke();const u=a.toDataURL();return uc.set(e,u),u}const gn={pause:'<svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',zoomIn:'<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="none" stroke-width="2.5"/><path d="M15 15l5.5 5.5" stroke-width="3" stroke-linecap="round"/><path d="M7 10h6M10 7v6" stroke-width="2.2"/></svg>',zoomOut:'<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="none" stroke-width="2.5"/><path d="M15 15l5.5 5.5" stroke-width="3" stroke-linecap="round"/><path d="M7 10h6" stroke-width="2.2"/></svg>',map:'<svg viewBox="0 0 24 24"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="none" stroke-width="2" stroke-linejoin="round"/><path d="M9 4v14M15 6v14" stroke-width="1.6"/></svg>',center:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="none" stroke-width="2"/><circle cx="12" cy="12" r="2.5"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4" stroke-width="2"/></svg>',bag:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2z" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 016 0v2" fill="none" stroke-width="2"/><path d="M8 12h8" stroke-width="1.6"/></svg>',jump:'<svg viewBox="0 0 24 24"><path d="M12 3l7 8h-4v9H9v-9H5z" stroke-linejoin="round" stroke-width="1.5"/></svg>',flip:'<svg viewBox="0 0 24 24"><path d="M19 15a7 7 0 11-2-8" fill="none" stroke-width="2.8" stroke-linecap="round"/><path d="M19 2v6h-6" fill="none" stroke-width="2.8" stroke-linejoin="round"/></svg>',jet:'<svg viewBox="0 0 24 24"><rect x="6" y="3" width="5" height="12" rx="2.5"/><rect x="13" y="3" width="5" height="12" rx="2.5"/><path d="M7 16l1.5 5 1.5-5M14 16l1.5 5 1.5-5" stroke-width="1.4" fill="#ffb040" stroke="#ffd070"/></svg>',close:'<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke-width="3" stroke-linecap="round"/></svg>',water:'<svg viewBox="0 0 24 24"><path d="M2 9c3-3 5 3 8 0s5 3 8 0 3 0 4 0M2 15c3-3 5 3 8 0s5 3 8 0 3 0 4 0" fill="none" stroke-width="2.4" stroke-linecap="round"/></svg>'},zt=(i,t="",e="")=>{const n=document.createElement(i);return t&&(n.className=t),e&&(n.innerHTML=e),n},fc=i=>(i=Math.max(0,Math.ceil(i)),`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`);class $g{constructor(t,e){this.game=t,this.cb=e,this.root=zt("div",""),this.teamsEl=zt("div","teams"),this.timerEl=zt("div","timer"),this.clockEl=zt("div","clock"),this.windEl=zt("div","wind"),this.minimap=document.createElement("canvas"),this.mmDirty=!0,this.actionBtn=zt("div","action ui"),this.jetBtn=zt("div","cbtn ui"),this.bagBtn=zt("div","cbtn ui"),this.jumpBtn=zt("div","cbtn ui"),this.flipBtn=zt("div","cbtn ui"),this.joy=zt("div","joy ui"),this.knob=zt("div","knob"),this.powerEl=zt("div","power"),this.hintEl=zt("div","hint"),this.fuelEl=zt("div","fuel"),this.labels=new Map,this.bubbles=new Map,this.invEl=null,this.invCat="all",this.keys=new Set,this.joyVec={x:0,y:0},this.joyId=-1,this.joyRun=!1,this.jetHeld=!1,this.jumpQ=!1,this.flipQ=!1,this.touches=new Map,this.pinch=null,this.mouse={down:!1,x:0,y:0,sx:0,sy:0,mode:"pan"},this.disposers=[],this.mmVer=-1,this.mmT=0,this.root.id="hud";const n=t;this.root.appendChild(this.teamsEl);const s=zt("div","topc");s.append(this.clockEl,this.timerEl,this.windEl),this.root.appendChild(s);const a=zt("div","topr");this.minimap.id="minimap",this.minimap.className="ui",this.minimap.width=460,this.minimap.height=148,this.mmCtx=this.minimap.getContext("2d"),this.terrainImg=this.mmCtx.createImageData(ye/4,vn/4);const r=zt("div","iconrow"),o=(f,p,v)=>{const d=zt("div","ibtn ui",f);return d.title=p,d.addEventListener("pointerdown",m=>{m.stopPropagation(),J.play("ui"),v()}),d};r.append(o(gn.zoomIn,"Yakınlaştır",()=>n.rig.zoomBy(.75)),o(gn.zoomOut,"Uzaklaştır",()=>n.rig.zoomBy(1.33)),o(gn.map,"Tüm harita",()=>n.rig.setOverview(!n.rig.overview)),o(gn.center,"Karaktere dön",()=>n.rig.recenter()),o(gn.pause,"Duraklat",()=>this.cb.pause())),a.append(this.minimap,r),this.root.appendChild(a),this.minimap.addEventListener("pointerdown",f=>{f.stopPropagation();const p=this.minimap.getBoundingClientRect(),v=(f.clientX-p.left)/p.width*qt,d=(1-(f.clientY-p.top)/p.height)*Tn;n.rig.overview=!1,n.rig.manual=!0,n.rig.tx=v,n.rig.ty=d});const c=zt("div","botl");this.joy.append(zt("div","run"),this.knob),this.jumpBtn.innerHTML=gn.jump+"<small>ZIPLA</small>",this.flipBtn.innerHTML=gn.flip+"<small>TAKLA</small>";const l=zt("div","colr");l.append(this.flipBtn,this.jumpBtn),c.append(this.joy,l),this.root.appendChild(c);const h=zt("div","botr"),u=zt("div","colr");this.jetBtn.innerHTML=gn.jet+"<small>JETPACK</small>",this.bagBtn.innerHTML=gn.bag+"<small>ÇANTA</small>",u.append(this.fuelEl,this.jetBtn,this.bagBtn),this.fuelEl.innerHTML="<i></i>",this.actionBtn.innerHTML='<svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="6"/><circle class="pr" cx="50" cy="50" r="46" fill="none" stroke="#ffe060" stroke-width="6" stroke-dasharray="289" stroke-dashoffset="289" stroke-linecap="round"/></svg><img alt=""><small></small><div class="ammo"></div>',h.append(u,this.actionBtn),this.root.appendChild(h),this.powerEl.innerHTML="<i></i>",this.root.appendChild(this.powerEl),this.root.appendChild(this.hintEl),fr()||(this.joy.style.display="none",l.style.display="none"),this.bindControls()}on(t,e,n,s){t.addEventListener(e,n,s),this.disposers.push(()=>t.removeEventListener(e,n,s))}hold(t,e,n){const s=new Set;this.on(t,"pointerdown",r=>{r.preventDefault(),r.stopPropagation(),s.add(r.pointerId);try{t.setPointerCapture(r.pointerId)}catch{}t.classList.add("pressed"),J.unlock(),e()});const a=r=>{s.has(r.pointerId)&&(s.delete(r.pointerId),t.classList.remove("pressed"),n?.())};this.on(t,"pointerup",a),this.on(t,"pointercancel",a)}bindControls(){const t=this.game;this.hold(this.actionBtn,()=>t.pressAction(),()=>t.releaseAction()),this.hold(this.jumpBtn,()=>{this.jumpQ=!0}),this.hold(this.flipBtn,()=>{this.flipQ=!0}),this.hold(this.jetBtn,()=>{t.active&&!t.active.jetOn&&t.toggleJet(),this.jetHeld=!0},()=>{this.jetHeld=!1}),this.hold(this.bagBtn,()=>this.toggleInventory());const e=l=>{const h=this.joy.getBoundingClientRect(),u=h.left+h.width/2,f=h.top+h.height/2;let p=(l.clientX-u)/(h.width/2),v=(l.clientY-f)/(h.height/2);const d=Math.hypot(p,v);this.joyRun=d>1.05,d>1&&(p/=d,v/=d),this.joyVec={x:p,y:-v},this.knob.style.transform=`translate(${p*h.width*.32}px,${v*h.height*.32}px)`,this.joy.classList.toggle("running",this.joyRun)};this.on(this.joy,"pointerdown",l=>{l.preventDefault(),l.stopPropagation(),J.unlock(),this.joyId=l.pointerId;try{this.joy.setPointerCapture(l.pointerId)}catch{}e(l)}),this.on(this.joy,"pointermove",l=>{l.pointerId===this.joyId&&e(l)});const n=l=>{l.pointerId===this.joyId&&(this.joyId=-1,this.joyVec={x:0,y:0},this.joyRun=!1,this.knob.style.transform="",this.joy.classList.remove("running"))};this.on(this.joy,"pointerup",n),this.on(this.joy,"pointercancel",n),this.on(window,"keydown",l=>{if(this.invEl&&l.code!=="KeyB"&&l.code!=="Tab"&&l.code!=="Escape")return;J.unlock();const h=l.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab","Backspace"].includes(h)&&l.preventDefault(),l.repeat){this.keys.add(h);return}switch(this.keys.add(h),h){case"Space":t.pressAction();break;case"Enter":case"KeyK":this.jumpQ=!0;break;case"Backspace":case"KeyL":this.flipQ=!0;break;case"KeyJ":case"KeyE":t.active&&!t.active.jetOn&&t.toggleJet();break;case"KeyB":case"Tab":this.toggleInventory();break;case"KeyP":case"Escape":this.invEl?this.toggleInventory():this.cb.pause();break;case"KeyC":t.rig.recenter();break;case"KeyM":t.rig.setOverview(!t.rig.overview);break;case"Equal":case"NumpadAdd":t.rig.zoomBy(.8);break;case"Minus":case"NumpadSubtract":t.rig.zoomBy(1.25);break;case"KeyG":t.useItem("chute");break;case"KeyH":t.selectItem("hook");break;case"KeyT":t.skipTurn();break;default:if(h.startsWith("Digit")){const f=["energy","ball","slap","meteor","shield","teleport","hook","blackhole","minibus"][+h.slice(5)-1];f&&t.selectItem(f)}}}),this.on(window,"keyup",l=>{this.keys.delete(l.code),l.code==="Space"&&t.releaseAction()}),this.on(window,"blur",()=>{this.keys.clear(),t.releaseAction()});const s=document.getElementById("gl"),a=(l,h)=>{const u=t.active;if(!u)return!1;const[f,p]=t.rig.worldToScreen(u.x,u.y+1,0,innerWidth,innerHeight);return Math.hypot(f-l,p-h)<Math.max(90,innerHeight*.16)},r=()=>["aimPower","aim","melee"].includes(t.selected.mode)&&t.canAct()&&!t.actionUsed,o=()=>t.selected.mode==="target"&&t.canAct();this.on(s,"pointerdown",l=>{if(J.unlock(),l.pointerType==="mouse"){if(l.button===2&&o()){const[u,f]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.setTarget(u,f);return}if(this.mouse={down:!0,x:l.clientX,y:l.clientY,sx:l.clientX,sy:l.clientY,mode:r()&&a(l.clientX,l.clientY)?"aim":o()?"tap":"pan"},this.mouse.mode==="aim"){const[u,f]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.aimAt(u,f)}return}const h=r()&&a(l.clientX,l.clientY)?"aim":o()?"tap":"pan";if(this.touches.set(l.pointerId,{x:l.clientX,y:l.clientY,sx:l.clientX,sy:l.clientY,mode:h,t:performance.now()}),this.touches.size===2){const[u,f]=[...this.touches.values()];this.pinch={d:Math.hypot(u.x-f.x,u.y-f.y)}}}),this.on(window,"pointermove",l=>{if(l.pointerType==="mouse"){if(!this.mouse.down)return;const p=l.clientX-this.mouse.x,v=l.clientY-this.mouse.y;if(this.mouse.x=l.clientX,this.mouse.y=l.clientY,this.mouse.mode==="aim"){const[d,m]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.aimAt(d,m)}else(this.mouse.mode==="pan"||Math.hypot(l.clientX-this.mouse.sx,l.clientY-this.mouse.sy)>10)&&(this.mouse.mode=this.mouse.mode==="tap"?"pan":this.mouse.mode,this.mouse.mode==="pan"&&t.rig.pan(p,v,innerHeight));return}const h=this.touches.get(l.pointerId);if(!h)return;const u=l.clientX-h.x,f=l.clientY-h.y;if(h.x=l.clientX,h.y=l.clientY,this.touches.size>=2&&this.pinch){const[p,v]=[...this.touches.values()],d=Math.hypot(p.x-v.x,p.y-v.y);d>10&&(t.rig.zoomBy(this.pinch.d/d),this.pinch.d=d);return}if(h.mode==="aim"){const[p,v]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.aimAt(p,v)}else h.mode==="tap"&&Math.hypot(l.clientX-h.sx,l.clientY-h.sy)>14&&(h.mode="pan"),h.mode==="pan"&&t.rig.pan(u,f,innerHeight)});const c=l=>{if(l.pointerType==="mouse"){if(this.mouse.down&&this.mouse.mode==="tap"){const[u,f]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.setTarget(u,f)}this.mouse.down=!1;return}const h=this.touches.get(l.pointerId);if(h&&h.mode==="tap"&&this.touches.size===1){const[u,f]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.setTarget(u,f)}this.touches.delete(l.pointerId),this.touches.size<2&&(this.pinch=null)};this.on(window,"pointerup",c),this.on(window,"pointercancel",c),this.on(s,"wheel",l=>{l.preventDefault(),t.rig.zoomBy(l.deltaY>0?1.12:.89)},{passive:!1}),this.on(s,"contextmenu",l=>l.preventDefault())}controls(){const t=this.keys,e=this.game;let n=this.joyVec.x,s=this.joyVec.y;(t.has("KeyA")||t.has("ArrowLeft"))&&(n=-1),(t.has("KeyD")||t.has("ArrowRight"))&&(n=1);let a=t.has("KeyW")||t.has("ArrowUp"),r=t.has("KeyS")||t.has("ArrowDown");Math.abs(this.joyVec.x)<.25&&(n=n===this.joyVec.x?0:n);const o=e.active;o&&o.aiming&&o.state==="normal"&&!o.inLadder(e)&&!o.jetOn&&(a||r)&&(e.aimBy((a?1:-1)*.025),a=r=!1),a&&(s=1),r&&(s=-1),Math.abs(s)<.45&&(s=0);const l={mx:Math.abs(n)<.2?0:Math.sign(n)*Math.min(1,Math.abs(n)*1.3),my:s,run:t.has("ShiftLeft")||t.has("ShiftRight")||this.joyRun,jump:this.jumpQ,flip:this.flipQ,jet:this.jetHeld||t.has("KeyJ")||t.has("KeyE")};return this.jumpQ=!1,this.flipQ=!1,l}toggleInventory(){if(this.invEl){this.invEl.remove(),this.invEl=null;return}J.play("ui");const t=zt("div","overlay"),e=zt("div","panel inv"),n=zt("header");n.append(zt("h2","goldtext","Ekipman Çantası"));const s=zt("div","ibtn",gn.close);s.addEventListener("pointerdown",l=>{l.stopPropagation(),this.toggleInventory()}),n.append(s);const a=zt("div","tabs"),r=zt("div","grid"),o=["all","move","defense","fantastic","mafia","strategy","legend"],c=()=>{a.innerHTML="",r.innerHTML="";for(const h of o){const u=zt("div","tab"+(h===this.invCat?" on":""),h==="all"?"Tümü":hh[h]);u.addEventListener("pointerup",()=>{this.invCat=h,c()}),a.append(u)}const l=this.game;for(const h of hs){if(this.invCat!=="all"&&h.cat!==this.invCat)continue;const u=l.ammoOf(h.key),f=h.implemented&&u>0&&(!h.action||!l.actionUsed),p=zt("div","card"+(f?"":" off")+(l.selected.key===h.key?" sel":"")),v=document.createElement("img");v.src=oo(h.key,104),v.alt=h.name;const d=zt("div");d.append(zt("div","t",`${String(h.no).padStart(2,"0")}. ${h.name}`),zt("div","d",h.implemented?h.desc:"Bu ekipman henüz geliştirilmedi (Aşama 3).")),h.implemented&&!h.action&&d.append(zt("div","tag","Aksiyon harcamaz")),p.append(v,d,zt("div","q",h.implemented?isFinite(u)?"×"+u:"∞":"")),f&&p.addEventListener("pointerup",g=>{Math.abs(g.clientY-m)>8||l.selectItem(h.key)&&this.toggleInventory()});let m=0;p.addEventListener("pointerdown",g=>{m=g.clientY}),r.append(p)}};c(),e.append(n,a,r),t.append(e),t.addEventListener("pointerdown",l=>{l.target===t&&this.toggleInventory()}),document.body.appendChild(t),this.invEl=t}get inventoryOpen(){return!!this.invEl}toast(t){const e=zt("div","toast",t);this.root.appendChild(e),setTimeout(()=>e.remove(),2300)}banner(t,e="",n="#e8c060"){this.root.querySelectorAll(".banner").forEach(a=>a.remove());const s=zt("div","banner",`<h1 class="goldtext">${t}</h1><p style="color:${n}">${e}</p>`);this.root.appendChild(s),setTimeout(()=>s.remove(),1900)}suddenDeath(){const t=zt("div","sd","<h1>BOĞAZ TAŞIYOR!</h1><p>SU YÜKSELİYOR — YUKARI KAÇ!</p>");this.root.appendChild(t),setTimeout(()=>t.remove(),3700)}damage(t,e,n,s,a){const[r,o,c]=this.game.rig.worldToScreen(t,e,n,innerWidth,innerHeight);if(!c)return;const l=zt("div","dmg",s);l.style.left=r+"px",l.style.top=o+"px",l.style.color=a,this.root.appendChild(l),setTimeout(()=>l.remove(),1450)}say(t,e){this.bubbles.get(t)?.e.remove();const s=zt("div","bubble",e);this.root.appendChild(s),this.bubbles.set(t,{e:s,t:2.8})}over(t){}update(t){const e=this.game,n=innerWidth,s=innerHeight,a=e.teams.map(M=>M.fighters.map(b=>b.hp+(b.alive?"a":"d")).join(",")).join("|")+e.activeTeam+(e.active?.id??-1);if(this.teamsEl._sig!==a){this.teamsEl._sig=a,this.teamsEl.innerHTML="";for(const M of e.teams){const b=zt("div","team"+(M.index===e.activeTeam?" active":"")),y=zt("div","emblem",M.name[0]);y.style.background=M.color,b.append(y);for(const C of M.fighters){const A=zt("div","mem"+(C.alive?"":" dead")+(C===e.active?" cur":""));A.append(zt("div","nm",C.def.name+(M.bot,"")));const S=zt("div","hpbar"+(C.hp<30?" low":""),`<i style="width:${Math.max(0,C.hp)}%"></i>`);A.append(S),b.append(A)}this.teamsEl.append(b)}}const r=e.phase==="turn"?e.turnLeft:e.phase==="retreat"?e.retreatLeft:e.phase==="intro"?e.config.turnTime:0;this.timerEl.className="timer"+(e.phase==="turn"?e.turnLeft<=5?" danger":e.turnLeft<=10?" warn":"":""),this.timerEl.innerHTML=`<b>${Math.ceil(r)}</b><small>${e.phase==="retreat"?"KAÇ!":"HAMLE"}</small>`;const o=e.config.matchTime-e.elapsed,c=e.suddenDeath?`<span class="water rising">${gn.water} YÜKSELİYOR</span>`:`<span class="water">${gn.water} ${fc(o)}</span>`;this.clockEl.innerHTML=`<div class="row"><span>MAÇ</span><b>${fc(e.elapsed)}</b></div><div class="row">${c}</div>`;const l=Math.round(Math.abs(e.wind)/14*6);let h="";for(let M=0;M<6;M++)h+=`<i class="${(e.wind<0?5-M<l:M<l)?"on"+(e.wind<0?" l":""):""}"></i>`;this.windEl.innerHTML=`<small>RÜZGÂR ${e.wind<-.3?"◀":e.wind>.3?"▶":"•"} ${Math.abs(e.wind).toFixed(1)}</small><div class="windbar">${h}</div>`;const u=e.selected,f=this.actionBtn.querySelector("img"),p=oo(u.key,112);f.src!==p&&(f.src=p),this.actionBtn.querySelector("small").textContent=u.name.length>13?u.name.slice(0,12)+"…":u.name;const v=e.ammoOf(u.key);this.actionBtn.querySelector(".ammo").textContent=isFinite(v)?String(v):"∞";const d=e.canAct()&&(!u.action||!e.actionUsed);this.actionBtn.classList.toggle("disabled",!d),this.actionBtn.querySelector(".pr").setAttribute("stroke-dashoffset",String(289*(1-(e.charging?e.power:0)))),this.powerEl.style.display=e.charging?"flex":"none",this.powerEl.firstChild.style.height=(e.power*100).toFixed(0)+"%";const m=e.active;this.jetBtn.classList.toggle("on",!!m?.jetOn),this.fuelEl.firstChild.style.width=m?Math.min(100,m.fuel/5*100).toFixed(0)+"%":"0%";let g="";e.isBotTurn()&&e.phase!=="over"?g=`${e.teams[e.activeTeam].name} düşünüyor…`:e.phase==="retreat"?g="Kaçış süresi! Güvenli bir yere geç.":e.phase==="turn"&&(u.mode==="target"?g=e.target?"Hedef seçildi — aksiyon butonuna bas":"Haritada hedefe dokun":u.mode==="aimPower"?g=fr()?"Karakterin yanından sürükle: nişan · Butonu basılı tut: güç":"W/S veya fareyle nişan · SPACE basılı tut: güç":u.mode==="aim"?g="Nişan al ve aksiyona bas":u.mode==="melee"&&(g="Rakibe yaklaş ve vur"),m?.jetOn&&(g=fr()?"Jetpack: butonu basılı tut, joystick ile yön ver":"Jetpack: J basılı tut · A/D yön"),m?.state==="rope"&&(g="←/→ sallan · ↑/↓ ip · Zıpla: bırak")),this.hintEl.textContent=g,this.hintEl.style.display=g?"":"none";for(const M of e.fighters){let b=this.labels.get(M);if(b||(b=zt("div","flabel"),this.root.appendChild(b),this.labels.set(M,b)),!((M.alive||M.state==="victory")&&M.model.root.parent&&!(M.invisible>0&&e.teams[M.team].bot===null&&e.isBotTurn()===!1&&M.team!==e.activeTeam&&!1))){b.style.display="none";continue}const[C,A,S]=e.rig.worldToScreen(M.x,M.y+M.h+.35,0,n,s);if(!S||C<-50||C>n+50||A<-50||A>s+50){b.style.display="none";continue}b.style.display="",b.style.left=C+"px",b.style.top=A+"px";const T=e.teams[M.team].color,x=`${M.hp}|${M===e.active}|${e.phase==="over"}`;b._k!==x&&(b._k=x,b.innerHTML=`${M===e.active&&e.phase!=="over"?'<div class="arrow"></div>':""}<div class="n" style="color:${T}">${M.def.name}</div><div class="hp" style="color:${T}">${M.hp}</div>`),b.style.opacity=e.rig.dist>70?"0.0":"1"}for(const[M,b]of this.bubbles){if(b.t-=t,b.t<=0){b.e.remove(),this.bubbles.delete(M);continue}const[y,C]=e.rig.worldToScreen(M.x,M.y+M.h+1.6,0,n,s);b.e.style.left=y+"px",b.e.style.top=C+"px"}this.drawMinimap()}drawMinimap(){const t=this.game,e=t.terrain,n=this.mmCtx,s=this.minimap.width,a=this.minimap.height;if(this.mmT++,e.version!==this.mmVer&&this.mmT%10===0){this.mmVer=e.version;const u=this.terrainImg,f=u.width,p=u.height,v={1:[90,66,50],2:[40,36,48],3:[160,80,60],4:[210,170,150],5:[150,135,115],6:[150,150,150],7:[130,85,50],8:[90,100,110],9:[170,70,45],10:[80,76,72],11:[170,230,255]};for(let d=0;d<p;d++)for(let m=0;m<f;m++){const g=e.mat[(d*4+2)*e.w+m*4+2],M=((p-1-d)*f+m)*4;if(g){const b=v[g]||[120,120,120];u.data[M]=b[0],u.data[M+1]=b[1],u.data[M+2]=b[2],u.data[M+3]=255}else u.data[M]=0,u.data[M+1]=0,u.data[M+2]=0,u.data[M+3]=0}this._mmBitmap=null,createImageBitmap(u).then(d=>{this._mmBitmap=d})}const r=n.createLinearGradient(0,0,0,a);r.addColorStop(0,"#2a1a4a"),r.addColorStop(1,"#b0607a"),n.fillStyle=r,n.fillRect(0,0,s,a);const o=this._mmBitmap;o&&(n.imageSmoothingEnabled=!1,n.drawImage(o,0,0,s,a));const c=a-t.waterLevel/Tn*a;n.fillStyle="rgba(40,200,200,0.55)",n.fillRect(0,c,s,a-c);for(const u of t.fighters){if(!u.alive)continue;const f=u.x/qt*s,p=a-(u.y+.8)/Tn*a;n.fillStyle=t.teams[u.team].color,n.beginPath(),n.arc(f,p,u===t.active?5:3.5,0,7),n.fill(),u===t.active&&(n.strokeStyle="#fff",n.lineWidth=1.5,n.stroke())}for(const u of t.crates)u.dead||(n.fillStyle="#ffe060",n.fillRect(u.x/qt*s-2,a-u.y/Tn*a-4,4,4));const[l,h]=t.rig.halfExtents();n.strokeStyle="rgba(255,240,180,0.9)",n.lineWidth=1.5,n.strokeRect((t.rig.x-l)/qt*s,a-(t.rig.y+h)/Tn*a,l*2/qt*s,h*2/Tn*a)}dispose(){for(const t of this.disposers)t();this.invEl?.remove(),this.root.remove()}}const Et=(i,t="",e="")=>{const n=document.createElement(i);return t&&(n.className=t),e&&(n.innerHTML=e),n};function Jg(){let i=localStorage.getItem("taht-player-id");return i||(i="TI-"+Math.random().toString(36).slice(2,6).toUpperCase()+"-"+Math.floor(1e3+Math.random()*9e3),localStorage.setItem("taht-player-id",i)),i}class Zg{constructor(t){this.cb=t,this.root=Et("div",""),this.screen=null,this.root.id="menu",this.build()}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden"),this.closeScreen()}btn(t,e,n,s){const a=Et("button","btn ui "+e,t);return s&&a.append(Et("span","badge",s)),n?a.addEventListener("click",()=>{J.unlock(),J.play("ui"),n()}):(a.classList.add("disabled"),a.setAttribute("aria-disabled","true"),a.title="Bu özellik henüz geliştirilmedi"),a}build(){const t=this.root;t.innerHTML="",t.append(Et("div","logo",'<h1 class="goldtext">TAHT<br>İSTANBUL</h1><p>AİLE SAVAŞLARI</p>'));const e=Et("div","profile panel ui");e.innerHTML=`<div><div style="font-weight:900">${rt.username||"Misafir"}</div><div style="font-size:10px;opacity:.7">ID: ${Jg()}</div></div>`;const n=this.btn("Ad","bordo",()=>{const u=Et("div"),f=document.createElement("input");f.maxLength=16,f.value=rt.username||"",f.placeholder="3-16 karakter",f.style.cssText="width:100%;font-size:16px;padding:10px 12px;border-radius:10px;border:2px solid #e8c060;background:#0c0a24;color:#fff",u.append(Et("p","","Kullanıcı adın (3-16 karakter):"),f);const p=this.btn("Kaydet","primary",()=>{const v=f.value.trim();if(v.length<3){f.style.borderColor="#e0304a";return}rt.username=v.slice(0,16),Ki(),this.closeScreen(),this.build()});this.openScreen("Profil",u,[p]),setTimeout(()=>f.focus(),50)});n.style.padding="6px 10px",n.style.fontSize="11px",e.append(n),t.append(e);const s=Et("div","mainbtns");s.append(this.btn("▶  Hemen Oyna","primary",()=>this.quickPlay()),this.btn("Arkadaşlarla Oyna (Aynı Cihaz)","",()=>this.setupScreen("local")),this.btn("Botlara Karşı / Özel Maç","turq",()=>this.setupScreen("bot")));const a=Et("div","subgrid");a.append(this.btn("Oda Kur","",void 0,"Aşama 4"),this.btn("Odaya Katıl","",void 0,"Aşama 4"),this.btn("Karakterler","",()=>this.charScreen()),this.btn("Ekipmanlar","",()=>this.itemScreen()),this.btn("Antrenman","",()=>this.training()),this.btn("Ayarlar","",()=>this.settingsScreen()),this.btn("Ailem","",void 0,"Aşama 5"),this.btn("Bölge Savaşları","",void 0,"Aşama 5"),this.btn("Mağaza","",void 0,"Aşama 5"),this.btn("Sezon Bileti","",void 0,"Aşama 5"),this.btn("Liderlik Tablosu","",void 0,"Aşama 4"),this.btn("Nasıl Oynanır","",()=>this.helpScreen())),s.append(a),t.append(s);const r=Et("div","charcard panel ui"),o=Uo(rt.selectedChar);r.innerHTML=`<h3 class="goldtext">${o.name}</h3><p>${o.title} — “${o.lines.start[0]}”</p>`;const c=Et("div","row"),l=Vn.findIndex(u=>u.id===o.id),h=u=>{rt.selectedChar=Vn[(l+u+Vn.length)%Vn.length].id,Ki(),this.cb.charChanged(rt.selectedChar,rt.costume),this.build()};c.append(this.btn("◀","",()=>h(-1)),this.btn("Kostüm "+(rt.costume+1),"bordo",()=>{rt.costume=(rt.costume+1)%2,Ki(),this.cb.charChanged(rt.selectedChar,rt.costume),this.build()}),this.btn("▶","",()=>h(1))),r.append(c),t.append(r)}closeScreen(){this.screen?.remove(),this.screen=null}openScreen(t,e,n=[]){this.closeScreen();const s=Et("div","screen"),a=Et("div","panel");a.append(Et("h2","goldtext",t));const r=Et("div","scroll");r.append(e),a.append(r);const o=Et("div","footer");o.append(...n,this.btn("Kapat","bordo",()=>this.closeScreen())),a.append(o),s.append(a),s.addEventListener("pointerdown",c=>{c.target===s&&this.closeScreen()}),document.body.append(s),this.screen=s}randomChars(t,e=[]){const n=Vn.map(a=>a.id).filter(a=>!e.includes(a)),s=[];for(;s.length<t&&n.length;)s.push(n.splice(Math.floor(Math.random()*n.length),1)[0]);return s}quickPlay(){const t=[rt.selectedChar,...this.randomChars(2,[rt.selectedChar])],e=this.randomChars(3,t);this.cb.start({...vr,...this.devTimes(),mode:"bot",teams:[{charIds:t,bot:!1,difficulty:1,costume:rt.costume},{charIds:e,bot:!0,difficulty:1}]})}training(){const t=[rt.selectedChar,...this.randomChars(2,[rt.selectedChar])];this.cb.start({...vr,...this.devTimes(),unlimitedJet:!0,mode:"training",teams:[{charIds:t,bot:!1,difficulty:1,costume:rt.costume},{charIds:this.randomChars(3,t),bot:!0,difficulty:0}]})}devTimes(){return rt.devMode?{matchTime:60,waterTime:60}:{}}setupScreen(t){const e={n:2,teams:[0,1,2,3].map(r=>({bot:t==="bot"?r>0:!1,diff:1,chars:[]})),turn:30,match:rt.devMode?1:10,water:rt.devMode?1:5,hp:100,grav:1,wind:!0,items:!0,jet:!1},n=new Set;e.teams.forEach((r,o)=>{r.chars=o===0?[rt.selectedChar,...this.randomChars(2,[rt.selectedChar,...n])]:this.randomChars(3,[...n]),r.chars.forEach(c=>n.add(c))});const s=Et("div"),a=()=>{s.innerHTML="";const r=Et("div","opt");r.append(Et("b","","Aile sayısı"));const o=Et("div","seg");for(const f of[2,3,4]){const p=Et("button",f===e.n?"on":"",String(f));p.onclick=()=>{e.n=f,a()},o.append(p)}r.append(o),s.append(r);const c=Et("div","setup");c.style.marginTop="10px";for(let f=0;f<e.n;f++){const p=e.teams[f],v=Ta[f],d=Et("div","fam");d.style.borderColor=v.color;const m=Et("h4","",`<span style="color:${v.color}">${v.name}</span>`),g=Et("div","seg");for(const[b,y]of[["Oyuncu",!1],["Bot",!0]]){const C=Et("button",p.bot===y?"on":"",b);C.onclick=()=>{p.bot=y,a()},g.append(C)}if(m.append(g),d.append(m),p.bot){const b=Et("div","seg");["Kolay","Normal","Zor","Efsanevi"].forEach((y,C)=>{const A=Et("button",p.diff===C?"on":"",y);A.onclick=()=>{p.diff=C,a()},b.append(A)}),d.append(b)}const M=Et("div","chips");for(const b of Vn){const y=p.chars.includes(b.id),C=Et("div","chip"+(y?" on":""),b.name);C.onclick=()=>{y?p.chars.length>1&&(p.chars=p.chars.filter(A=>A!==b.id)):(p.chars.length>=3&&p.chars.shift(),p.chars.push(b.id)),a()},M.append(C)}d.append(Et("div","",`<small style="opacity:.7">Karakterler (${p.chars.length}/3)</small>`),M),c.append(d)}s.append(c);const l=Et("div","opts"),h=(f,p,v,d)=>{const m=Et("div","opt");m.append(Et("span","",f));const g=Et("div","seg");for(const[M,b]of p){const y=Et("button",v()===b?"on":"",M);y.onclick=()=>{d(b),a()},g.append(y)}return m.append(g),m},u=(f,p,v)=>h(f,[["Açık",1],["Kapalı",0]],()=>p()?1:0,d=>v(!!d));l.append(h("Hamle süresi",[["15",15],["30",30],["45",45],["60",60]],()=>e.turn,f=>e.turn=f),h("Maç süresi (dk)",[["1",1],["5",5],["10",10],["15",15]],()=>e.match,f=>e.match=f),h("Su yükselme (dk)",[["1",1],["3",3],["5",5]],()=>e.water,f=>e.water=f),h("Başlangıç canı",[["50",50],["100",100],["150",150],["200",200]],()=>e.hp,f=>e.hp=f),h("Yer çekimi",[["Az",.65],["Normal",1],["Ağır",1.35]],()=>e.grav,f=>e.grav=f),u("Rüzgâr",()=>e.wind,f=>e.wind=f),u("Ekipmanlar",()=>e.items,f=>e.items=f),u("Sınırsız jetpack",()=>e.jet,f=>e.jet=f)),s.append(Et("div","",'<small style="opacity:.7">Harita: Galata Çatıları (diğer 11 harita Aşama 3’te)</small>'),l)};a(),this.openScreen(t==="local"?"Aynı Cihazda Maç":"Özel Maç",s,[this.btn("Başlat","primary",()=>{const r=e.teams.slice(0,e.n).map((o,c)=>({charIds:o.chars,bot:o.bot,difficulty:o.diff,costume:c===0?rt.costume:c%2}));r.some(o=>!o.bot)||(r[0].bot=!1),this.closeScreen(),this.cb.start({...vr,mode:t==="local"?"local":"bot",teams:r,turnTime:e.turn,matchTime:e.match*60,waterTime:e.water*60,hp:e.hp,gravity:e.grav,wind:e.wind,items:e.items,unlimitedJet:e.jet})})])}charScreen(){const t=Et("div","gallery");for(const e of Vn){const n=Et("div","gcard"+(e.id===rt.selectedChar?" on":""),`<b>${e.name}</b><small>${e.title}</small><div style="font-size:10px;margin-top:4px;opacity:.85;font-style:italic">“${e.lines.start[0]}”</div>`);n.onclick=()=>{rt.selectedChar=e.id,Ki(),this.cb.charChanged(e.id,rt.costume),this.build(),this.charScreen()},t.append(n)}this.openScreen("Karakterler",t)}itemScreen(){const t=Et("div"),e=["move","defense","fantastic","mafia","strategy","legend"],n=hs.filter(s=>s.implemented).length;t.append(Et("p","",`<small>${n} / 60 ekipman oynanabilir durumda. Gri olanlar sonraki aşamada eklenecek.</small>`));for(const s of e){t.append(Et("h3","goldtext",hh[s]));const a=Et("div","grid");a.style.overflow="visible";for(const r of hs.filter(o=>o.cat===s)){const o=Et("div","card"+(r.implemented?"":" off")),c=document.createElement("img");c.src=oo(r.key,104);const l=Et("div");l.append(Et("div","t",`${String(r.no).padStart(2,"0")}. ${r.name}`),Et("div","d",r.implemented?r.desc:"Henüz geliştirilmedi.")),o.append(c,l,Et("div","q",r.implemented?isFinite(r.ammo)?"×"+r.ammo:"∞":"")),a.append(o)}t.append(a)}this.openScreen("Ekipmanlar",t)}settingsScreen(t){const e=Et("div","opts"),n=(c,l)=>{const h=Et("div","opt");h.append(Et("span","",c),l),e.append(h)},s=(c,l,h)=>{const u=Et("div","seg"),f=()=>{u.innerHTML="";for(const[p,v]of c){const d=Et("button",l()===v?"on":"",p);d.onclick=()=>{h(v),Ki(),this.cb.applySettings(),f()},u.append(d)}};return f(),u},a=(c,l)=>{const h=Et("div","vol"),u=document.createElement("input"),f=Et("b","","");u.type="range",u.min="0",u.max="1",u.step="0.05",u.value=String(c());const p=()=>{f.textContent=`%${Math.round(+u.value*100)}`};return u.oninput=()=>{l(+u.value),Ki(),J.applyVolumes(),p()},p(),h.append(u,f),h};n("Grafik kalitesi",s(eg.map((c,l)=>[c,l]),()=>rt.quality,c=>rt.quality=c)),n("FPS hedefi",s([["30",30],["60",60]],()=>rt.fps,c=>rt.fps=c)),n("Dinamik çözünürlük",s([["Açık",1],["Kapalı",0]],()=>rt.dynamicRes?1:0,c=>rt.dynamicRes=!!c)),n("Kamera sarsıntısı",s([["Açık",1],["Kapalı",0]],()=>rt.shake?1:0,c=>rt.shake=!!c));const r=c=>{const l=Et("div","pick"),h=document.createElement("input");h.type="file",h.accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg",h.style.display="none";const u=Et("small","",""),f=this.btn("Dosya seç","",()=>h.click()),p=this.btn("Varsayılan","bordo",async()=>{await J.resetCustomTrack(c),v()}),v=()=>{const d=J.trackInfo(c);u.textContent=d.custom?d.custom:"Oyunun müziği",p.style.display=d.custom?"":"none"};return h.onchange=async()=>{const d=h.files&&h.files[0];if(!d)return;u.textContent="Yükleniyor…",await J.setCustomTrack(c,d)?v():u.textContent="Bu dosya çalınamadı",h.value=""},v(),l.append(u,f,p,h),l};n("Menü müziği",r("menu")),n("Maç müziği",r("match")),n("Arka plan müziği",a(()=>rt.music,c=>rt.music=c)),n("Saat sesi",a(()=>rt.clock,c=>rt.clock=c)),n("Kalp atışı",a(()=>rt.heart,c=>rt.heart=c)),n("Karakter konuşmaları",a(()=>rt.voiceVol,c=>rt.voiceVol=c)),n("Oyun efektleri",a(()=>rt.sfx,c=>rt.sfx=c)),n("Karakter sesleri (cihaz TTS)",s([["Açık",1],["Kapalı",0]],()=>rt.voices?1:0,c=>rt.voices=!!c)),n("Geliştirici modu",s([["Açık",1],["Kapalı",0]],()=>rt.devMode?1:0,c=>rt.devMode=!!c));const o=Et("p","",'<small style="opacity:.75">Geliştirici modu: Hemen Oyna maç süresini 1 dk, su yükselmesini 1 dk yapar; duraklatma menüsüne test düğmeleri ekler. Grafik kalitesi değişikliği bir sonraki maçta tam uygulanır.</small>');if(e.append(o),this.openScreen("Ayarlar",e),t){const c=this.screen,l=new MutationObserver(()=>{document.body.contains(c)||(l.disconnect(),t())});l.observe(document.body,{childList:!0})}}helpScreen(){const t=Et("div","keys");t.innerHTML=`
      <p><b style="border:0">Amaç:</b> Ailenin son hayatta kalan üyeleri olmak. Her tur 30 sn; bir ana aksiyon yaptıktan sonra 3 sn kaçış süren var. 10. dakikada BOĞAZ TAŞAR: su 5 dakika boyunca yükselir.</p>
      <p><b>A</b><b>D</b> / <b>←</b><b>→</b> yürü · <b>Shift</b> koş · <b>Enter</b> zıpla (havadayken tekrar: yüksek zıplama, koşarken: öne takla) · <b>Backspace</b> geri takla · <b>S</b> eğil / koşarken kay</p>
      <p><b>W</b><b>S</b> nişan veya merdiven · <b>Space</b> basılı tut: güç topla, bırak: ateş · Fareyle karakterin yanından sürükle: nişan</p>
      <p><b>J</b> jetpack (basılı tut: yüksel) · <b>G</b> paraşüt · <b>H</b> kanca · <b>B</b> çanta · <b>1-9</b> hızlı ekipman · <b>T</b> turu bitir</p>
      <p>Fare tekerleği / iki parmak: zoom · Boş alanı sürükle: kamera · <b>M</b> tüm harita · <b>C</b> karaktere dön · <b>P</b> duraklat</p>
      <p>Hedefli ekipmanlarda (meteor, ışınlanma…) haritaya dokun/sağ tıkla, sonra aksiyona bas.</p>`,this.openScreen("Nasıl Oynanır",t)}}class Qg{constructor(){this.scene=new qc,this.camera=new en(34,innerWidth/innerHeight,.3,3e3),this.model=null,this.t=0,this.bulbs=[],this.frameT=0,this.scene.fog=new Pa(5913210,120,1100),this.bg=new oh({centerX:0,width:900,quality:rt.quality,menu:!0}),this.bg.group.position.y=-9.6,this.scene.add(this.bg.group),this.water=new lh(-5,30),this.water.group.position.x=-150,this.scene.add(this.water.group);const t=new nh(9074896,3811384,1.2);this.scene.add(t);const e=new Sa(16758928,2.2);e.position.set(-6,10,8),e.castShadow=rt.quality>=1,e.shadow.mapSize.set(1024,1024);const n=e.shadow.camera;n.left=-6,n.right=6,n.top=6,n.bottom=-6,this.scene.add(e);const s=new Sa(16740512,1.4);s.position.set(6,4,-6),this.scene.add(s);const a=new sh(16756832,6,9);a.position.set(2.5,2.6,2),this.scene.add(a);const r=new ge({map:Ei("tile"),roughness:.7});r.map.repeat.set(3,1);const o=new ft(new je(9,.6,5),new ge({map:Ei("concrete"),roughness:.9}));o.position.set(1.8,-.3,0),o.receiveShadow=!0,this.scene.add(o);const c=new ft(new je(9,4,4.6),new ge({map:Ei("plaster"),color:15634329,roughness:.9}));c.position.set(1.8,-2.6,0),this.scene.add(c);const l=new ft(new je(9.4,.3,1),r);l.position.set(1.8,-.1,-2.6),l.rotation.x=.5,this.scene.add(l);const h=new ft(Ot([[Lt(.9,.9,1.6,14),"#7a8590",[4.6,1.6,-1.4]],[Lt(.95,.95,.1,14),"#4a5058",[4.6,2.45,-1.4]],[Lt(.07,.07,1,5),"#333",[4,.5,-1]],[Lt(.07,.07,1,5),"#333",[5.2,.5,-1]],[K(.7,1.3,.7),"#8a4a3a",[-1.6,.65,-1.6]],[K(.85,.15,.85),"#5a3a30",[-1.6,1.35,-1.6]],[K(1.2,.25,.3),"#8a4a2a",[-1.4,.12,1.6]],[be(.18,6),"#e0303a",[-1.75,.35,1.6]],[be(.18,6),"#ff5060",[-1.4,.4,1.65]],[be(.18,6),"#e0303a",[-1.05,.35,1.6]],[Lt(.03,.03,2.2,4),"#555",[3,1.1,-2]],[be(.4,10),"#ddd",[3.3,1.9,-1.8]]]),new ge({vertexColors:!0,roughness:.6}));h.castShadow=!0,this.scene.add(h);const u=new _e({color:new At(1,.8,.45).multiplyScalar(4),toneMapped:!1});for(let f=0;f<18;f++){const p=f/17,v=-2.6+p*9,d=3.2-Math.sin(p*Math.PI)*.8,m=new ft(new Ze(.07,6,4),u);m.position.set(v,d,-1.8),this.scene.add(m),this.bulbs.push(m)}this.camera.position.set(2.2,1.7,7.6),this.camera.lookAt(1.2,1.1,0)}setCharacter(t,e){this.model&&(this.scene.remove(this.model.root),this.model.dispose()),this.model=new ch(Uo(t),e,Ta[0].color),this.model.root.position.set(1.2,0,.6),this.model.root.scale.setScalar(1.55),this.model.root.traverse(n=>{n.castShadow=!0}),this.scene.add(this.model.root),this.model.setAnim("victory")}update(t){if(this.frameT-=t,this.frameT<=0&&(this.frameT=.5,this.frameCharacter()),this.t+=t,this.bg.update(t),this.water.update(t,this.camera),this.model){const e=this.model,n=Math.floor(this.t/5)%3;e.setAnim(n===1?"victory":n===2?"walk":"idle"),e.setFace(n===1?"happy":n===2?"smug":"idle"),e.facing=Math.sin(this.t*.35)>0?.25:-.25,e.update(t,n===2?2:0,0),n!==1&&(e.root.rotation.y=Math.sin(this.t*.4)*.5)}this.camera.position.x=2.2+Math.sin(this.t*.12)*.5,this.camera.position.y=1.7+Math.sin(this.t*.17)*.12,this.camera.lookAt(1.2,1.15,0),this.bulbs.forEach((e,n)=>e.scale.setScalar(.8+.3*Math.sin(this.t*3+n)))}frameCharacter(){const t=innerWidth,e=innerHeight,n=document.querySelector(".mainbtns"),a=n&&!n.closest(".hidden")&&n.offsetParent!==null?n.getBoundingClientRect().right:0,r=Math.max(0,(a+t)/2-t/2);this.camera.aspect=t/e,this.camera.zoom=e<500?.86:1;const o=e<500?e*.07:0;r>1||o>0?this.camera.setViewOffset(t,e,-r,o,t,e):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix()}resize(){this.frameCharacter()}}const Ue=(i,t="",e="")=>{const n=document.createElement(i);return t&&(n.className=t),e&&(n.innerHTML=e),n};class tv{constructor(){this.canvas=document.createElement("canvas"),this.game=null,this.hud=null,this.lastCfg=null,this.last=performance.now(),this.frameAcc=0,this.pauseEl=null,this.resultEl=null,this.state="menu",this.canvas.id="gl",document.body.append(this.canvas),this.renderer=new ng(this.canvas),this.menuScene=new Qg,this.menuScene.setCharacter(rt.selectedChar,rt.costume),this.renderer.setupComposer(this.menuScene.scene,this.menuScene.camera),this.menu=new Zg({start:s=>this.startMatch(s),charChanged:(s,a)=>this.menuScene.setCharacter(s,a),applySettings:()=>{J.applyVolumes()}}),document.body.append(this.menu.root);const t=Ue("div","",'<div class="phone"></div><h2 class="goldtext serif">Telefonu yatay çevir</h2><p>TAHT İSTANBUL yatay ekranda oynanır.</p>');t.id="rotate",document.body.append(t),window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.onResize(),300)),document.addEventListener("visibilitychange",()=>{document.hidden&&this.game&&!this.game.paused&&this.game.phase!=="over"&&this.togglePause(!0)});const e=()=>{if(J.unlock(),J.running)for(const s of n)window.removeEventListener(s,e,!0)},n=["pointerdown","touchstart","touchend","click","keydown"];for(const s of n)window.addEventListener(s,e,!0);document.addEventListener("visibilitychange",()=>{if(!document.hidden&&J.ctx&&J.ctx.state!=="running"&&!J.paused)for(const s of n)window.addEventListener(s,e,!0)}),J.setMusic("menu"),document.getElementById("boot")?.remove(),requestAnimationFrame(s=>this.loop(s)),window.__taht=this,window.__audio={audio:J,turnClock:ha}}onResize(){this.renderer.resize(),this.menuScene.resize(),this.game&&(this.game.rig.cam.aspect=innerWidth/innerHeight,this.game.rig.cam.updateProjectionMatrix())}startMatch(t){this.endMatch(),this.lastCfg=t,this.menu.hide();const e=Ue("div","loading",'<h2 class="goldtext serif">Galata Çatıları hazırlanıyor…</h2><div class="bar"><i></i></div>');document.body.append(e),setTimeout(()=>{this.renderer.applyQuality();const n={toast:s=>this.hud?.toast(s),banner:(s,a,r)=>this.hud?.banner(s,a,r),say:(s,a)=>this.hud?.say(s,a),damage:(s,a,r,o,c)=>this.hud?.damage(s,a,r,o,c),over:s=>setTimeout(()=>this.showResult(s),2600),suddenDeath:()=>this.hud?.suddenDeath()};this.game=new Yg(t,n),this.hud=new $g(this.game,{pause:()=>this.togglePause()}),document.body.append(this.hud.root),this.renderer.setupComposer(this.game.scene,this.game.rig.cam),this.onResize(),this.state="game",J.setMusic("battle"),e.remove()},60)}endMatch(){ha.stop(),J.setSuddenDeathAmbience(!1),this.pauseEl?.remove(),this.pauseEl=null,this.resultEl?.remove(),this.resultEl=null,this.hud?.dispose(),this.hud=null,this.game?.dispose(),this.game=null}toMenu(){this.endMatch(),this.state="menu",this.renderer.applyQuality(),this.renderer.setupComposer(this.menuScene.scene,this.menuScene.camera),this.menu.show(),J.setMusic("menu")}togglePause(t){const e=this.game;if(!e||e.phase==="over")return;const n=t??!e.paused;if(e.paused=n,J.setPaused(n),!n){this.pauseEl?.remove(),this.pauseEl=null;return}const s=Ue("div","screen"),a=Ue("div","panel");a.style.width="min(460px,92vw)",a.append(Ue("h2","goldtext","Duraklatıldı"),Ue("p","","<small>Bütün zamanlayıcılar ve su durduruldu.</small>"));const r=Ue("div","");r.style.display="flex",r.style.flexDirection="column",r.style.gap="10px";const o=(c,l,h)=>{const u=Ue("button","btn "+l,c);return u.onclick=()=>{J.unlock(),h()},u};if(r.append(o("Devam Et","primary",()=>this.togglePause(!1)),o("Ayarlar","",()=>this.menu.settingsScreen()),o("Yeniden Başlat","",()=>{const c=this.lastCfg;J.setPaused(!1),this.startMatch(c)}),o("Ana Menü","bordo",()=>{J.setPaused(!1),this.toMenu()})),rt.devMode){r.append(Ue("div","",'<small class="goldtext">GELİŞTİRİCİ</small>'));const c=Ue("div","subgrid");c.append(o("Ani ölüme atla","",()=>{e.jumpToSuddenDeath(),this.togglePause(!1)}),o("Saat ×20","",()=>{e.setDevScale(20),this.togglePause(!1)}),o("Saat ×1","",()=>{e.setDevScale(1),this.togglePause(!1)}),o("Turu bitir","",()=>{this.togglePause(!1),e.skipTurn()})),r.append(c)}a.append(r),s.append(a),document.body.append(s),this.pauseEl=s}showResult(t){const e=this.game;if(!e)return;const n=Ue("div","screen"),s=Ue("div","panel result");s.style.width="min(640px,94vw)";const a=t.winner!==null?e.teams[t.winner]:null;s.append(Ue("h1","goldtext",a?`${a.name.toUpperCase()} KAZANDI!`:"BERABERE!")),s.append(Ue("p","",`<span style="color:${a?.color??"#fff"}">${t.reason}</span>`));const r=Ue("div","stats");for(const l of e.teams){const h=l.fighters.filter(u=>u.alive);r.append(Ue("div","fam",`<h4 style="color:${l.color}">${l.name}${l.bot?" (Bot)":""}</h4><small>Hayatta: ${h.length}/3 · Toplam can: ${h.reduce((u,f)=>u+f.hp,0)}</small><br><small>${l.fighters.map(u=>`${u.def.name}${u.alive?"":" ✝"}`).join(", ")}</small>`))}s.append(r,Ue("p","",`<small>Süre: ${Math.floor(e.elapsed/60)}:${String(Math.floor(e.elapsed%60)).padStart(2,"0")} · Tur: ${e.turnNo}</small>`));const o=Ue("div","footer"),c=(l,h,u)=>{const f=Ue("button","btn "+h,l);return f.onclick=()=>{J.unlock(),J.play("ui"),u()},f};o.append(c("Rövanş","primary",()=>this.startMatch(this.lastCfg)),c("Ana Menü","bordo",()=>this.toMenu())),s.append(o),n.append(s),document.body.append(n),this.resultEl=n}loop(t){requestAnimationFrame(s=>this.loop(s));let e=(t-this.last)/1e3;if(rt.fps===30){if(this.frameAcc+=e,this.frameAcc<1/31)return;e=this.frameAcc,this.frameAcc=0}this.last=t,e=Math.min(e,.1);const n=performance.now();if(this.state==="game"&&this.game&&this.hud){const s=this.game;this.hud.inventoryOpen?s.setInput({mx:0,my:0,run:!1,jump:!1,flip:!1,jet:!1}):s.setInput(this.hud.controls()),s.update(e),s.phase==="over"?ha.stop():ha.update({counting:s.phase==="turn"&&!s.paused,turnLeft:s.turnLeft,turnId:s.turnNo});const a=s.active;a&&a.jetOn&&a.onGround&&!a.thrusting?(a._landT=(a._landT||0)+e,a._landT>.6&&(a.jetOn=!1,a._landT=0)):a&&(a._landT=0),s.frame(s.paused?0:e),this.hud.update(e),this.renderer.render(s.scene,s.rig.cam)}else this.menuScene.update(e),this.renderer.render(this.menuScene.scene,this.menuScene.camera);this.renderer.trackFrame(performance.now()-n+.1,t)}}try{new tv}catch(i){const t=document.getElementById("boot");throw t&&(t.innerHTML=`<div style="padding:30px;color:#fff;font-family:sans-serif">Oyun başlatılamadı: ${i.message}<br><small>WebGL destekleyen güncel bir tarayıcı gerekir.</small></div>`),i}
