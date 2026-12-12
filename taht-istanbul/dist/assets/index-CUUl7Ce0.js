(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ro="170",hh=0,zo=1,uh=2,oo=1,lc=2,Gn=3,ci=0,nn=1,$e=2,jn=0,Si=1,Kn=2,Ho=3,Go=4,dh=5,yi=100,fh=101,ph=102,mh=103,gh=104,vh=200,xh=201,_h=202,yh=203,gr=204,vr=205,Mh=206,bh=207,Sh=208,wh=209,Th=210,Eh=211,Ah=212,Rh=213,Ch=214,xr=0,_r=1,yr=2,$i=3,Mr=4,br=5,Sr=6,wr=7,cc=0,Ph=1,Lh=2,li=0,hc=1,uc=2,dc=3,lo=4,Dh=5,fc=6,pc=7,mc=300,Ji=301,Zi=302,Tr=303,Er=304,Ta=306,Ps=1e3,bi=1001,Ar=1002,un=1003,Ih=1004,zs=1005,Dn=1006,Pa=1007,oi=1008,$n=1009,gc=1010,vc=1011,Ls=1012,co=1013,Ti=1014,In=1015,Yn=1016,ho=1017,uo=1018,Qi=1020,xc=35902,_c=1021,yc=1022,En=1023,Mc=1024,bc=1025,Yi=1026,ts=1027,fo=1028,po=1029,Sc=1030,mo=1031,go=1033,da=33776,fa=33777,pa=33778,ma=33779,Rr=35840,Cr=35841,Pr=35842,Lr=35843,Dr=36196,Ir=37492,Ur=37496,kr=37808,Nr=37809,Fr=37810,Or=37811,Br=37812,zr=37813,Hr=37814,Gr=37815,Vr=37816,Wr=37817,Xr=37818,jr=37819,Yr=37820,qr=37821,ga=36492,Kr=36494,$r=36495,wc=36283,Jr=36284,Zr=36285,Qr=36286,Uh=3200,kh=3201,Tc=0,Nh=1,ri="",Ke="srgb",os="srgb-linear",Ea="linear",ve="srgb",Ri=7680,Vo=519,Fh=512,Oh=513,Bh=514,Ec=515,zh=516,Hh=517,Gh=518,Vh=519,Wo=35044,La=35048,Xo="300 es",Xn=2e3,_a=2001;class ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let jo=1234567;const Ts=Math.PI/180,Ds=180/Math.PI;function cs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Oe(i,t,e){return Math.max(t,Math.min(e,i))}function vo(i,t){return(i%t+t)%t}function Wh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xh(i,t,e){return i!==t?(e-i)/(t-i):0}function Es(i,t,e){return(1-e)*i+e*t}function jh(i,t,e,n){return Es(i,t,1-Math.exp(-e*n))}function Yh(i,t=1){return t-Math.abs(vo(i,t*2)-t)}function qh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Kh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $h(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Jh(i,t){return i+Math.random()*(t-i)}function Zh(i){return i*(.5-Math.random())}function Qh(i){i!==void 0&&(jo=i);let t=jo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tu(i){return i*Ts}function eu(i){return i*Ds}function nu(i){return(i&i-1)===0&&i!==0}function iu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function su(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function au(i,t,e,n,s){const a=Math.cos,r=Math.sin,o=a(e/2),c=r(e/2),l=a((t+n)/2),h=r((t+n)/2),u=a((t-n)/2),d=r((t-n)/2),p=a((n-t)/2),v=r((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*v,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*v,o*l);break;case"ZYZ":i.set(c*v,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Yo={DEG2RAD:Ts,RAD2DEG:Ds,generateUUID:cs,clamp:Oe,euclideanModulo:vo,mapLinear:Wh,inverseLerp:Xh,lerp:Es,damp:jh,pingpong:Yh,smoothstep:qh,smootherstep:Kh,randInt:$h,randFloat:Jh,randFloatSpread:Zh,seededRandom:Qh,degToRad:tu,radToDeg:eu,isPowerOfTwo:nu,ceilPowerOfTwo:iu,floorPowerOfTwo:su,setQuaternionFromProperEuler:au,normalize:Ye,denormalize:Wi};class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,s,a,r,o,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l)}set(t,e,n,s,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],v=n[8],f=s[0],m=s[3],g=s[6],y=s[1],M=s[4],_=s[7],P=s[2],x=s[5],w=s[8];return a[0]=r*f+o*y+c*P,a[3]=r*m+o*M+c*x,a[6]=r*g+o*_+c*w,a[1]=l*f+h*y+u*P,a[4]=l*m+h*M+u*x,a[7]=l*g+h*_+u*w,a[2]=d*f+p*y+v*P,a[5]=d*m+p*M+v*x,a[8]=d*g+p*_+v*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-n*a*h+n*o*c+s*a*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*r-o*l,d=o*c-h*a,p=l*a-r*c,v=e*u+n*d+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const f=1/v;return t[0]=u*f,t[1]=(s*l-h*n)*f,t[2]=(o*n-s*r)*f,t[3]=d*f,t[4]=(h*e-s*c)*f,t[5]=(s*a-o*e)*f,t[6]=p*f,t[7]=(n*c-l*e)*f,t[8]=(r*e-n*a)*f,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+t,-s*l,s*c,-s*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Da.makeScale(t,e)),this}rotate(t){return this.premultiply(Da.makeRotation(-t)),this}translate(t,e){return this.premultiply(Da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Da=new Jt;function Ac(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ru(){const i=ya("canvas");return i.style.display="block",i}const qo={};function bs(i){i in qo||(qo[i]=!0,console.warn(i))}function ou(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function lu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function cu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ae={enabled:!0,workingColorSpace:os,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ri?Ea:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ko=[.64,.33,.3,.6,.15,.06],$o=[.2126,.7152,.0722],Jo=[.3127,.329],Zo=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qo=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[os]:{primaries:Ko,whitePoint:Jo,transfer:Ea,toXYZ:Zo,fromXYZ:Qo,luminanceCoefficients:$o,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:Ko,whitePoint:Jo,transfer:ve,toXYZ:Zo,fromXYZ:Qo,luminanceCoefficients:$o,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}});let Ci;class hu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ci===void 0&&(Ci=ya("canvas")),Ci.width=t.width,Ci.height=t.height;const n=Ci.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ci}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ya("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=qn(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let uu=0;class Rc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Ia(s[r].image)):a.push(Ia(s[r]))}else a=Ia(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let du=0;class je extends ls{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=bi,s=bi,a=Dn,r=oi,o=En,c=$n,l=je.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=cs(),this.name="",this.source=new Rc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ps:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Ar:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ps:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Ar:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=mc;je.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],v=c[9],f=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-f)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+f)<.1&&Math.abs(v+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(p+1)/2,P=(g+1)/2,x=(h+d)/4,w=(u+f)/4,E=(v+m)/4;return M>_&&M>P?M<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(M),s=x/n,a=w/n):_>P?_<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),n=x/s,a=E/s):P<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(P),n=w/a,s=E/a),this.set(n,s,a,e),this}let y=Math.sqrt((m-v)*(m-v)+(u-f)*(u-f)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(u-f)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fu extends ls{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new je(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Rc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends fu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Cc extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pu extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=a[r+0],p=a[r+1],v=a[r+2],f=a[r+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=v,t[e+3]=f;return}if(u!==f||c!==d||l!==p||h!==v){let m=1-o;const g=c*d+l*p+h*v+u*f,y=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){const P=Math.sqrt(M),x=Math.atan2(P,g*y);m=Math.sin(m*x)/P,o=Math.sin(o*x)/P}const _=o*y;if(c=c*m+d*_,l=l*m+p*_,h=h*m+v*_,u=u*m+f*_,m===1-o){const P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=a[r],d=a[r+1],p=a[r+2],v=a[r+3];return t[e]=o*v+h*u+c*p-l*d,t[e+1]=c*v+h*d+l*u-o*p,t[e+2]=l*v+h*p+o*d-c*u,t[e+3]=h*v-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(a/2),d=c(n/2),p=c(s/2),v=c(a/2);switch(r){case"XYZ":this._x=d*h*u+l*p*v,this._y=l*p*u-d*h*v,this._z=l*h*v+d*p*u,this._w=l*h*u-d*p*v;break;case"YXZ":this._x=d*h*u+l*p*v,this._y=l*p*u-d*h*v,this._z=l*h*v-d*p*u,this._w=l*h*u+d*p*v;break;case"ZXY":this._x=d*h*u-l*p*v,this._y=l*p*u+d*h*v,this._z=l*h*v+d*p*u,this._w=l*h*u-d*p*v;break;case"ZYX":this._x=d*h*u-l*p*v,this._y=l*p*u+d*h*v,this._z=l*h*v-d*p*u,this._w=l*h*u+d*p*v;break;case"YZX":this._x=d*h*u+l*p*v,this._y=l*p*u+d*h*v,this._z=l*h*v-d*p*u,this._w=l*h*u-d*p*v;break;case"XZY":this._x=d*h*u-l*p*v,this._y=l*p*u-d*h*v,this._z=l*h*v+d*p*u,this._w=l*h*u+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(a-l)*p,this._z=(r-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(a-l)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(r-s)/p,this._x=(a+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-s*o,this._w=r*h-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*a+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*s-o*n),h=2*(o*e-a*s),u=2*(a*n-r*e);return this.x=e+c*l+r*u-o*h,this.y=n+c*h+o*l-a*u,this.z=s+c*u+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ua=new L,tl=new hi;class Ei{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,yn):yn.fromBufferAttribute(a,r),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(t.matrixWorld),this.union(Hs)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ms),Gs.subVectors(this.max,ms),Pi.subVectors(t.a,ms),Li.subVectors(t.b,ms),Di.subVectors(t.c,ms),ti.subVectors(Li,Pi),ei.subVectors(Di,Li),di.subVectors(Pi,Di);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-di.z,di.y,ti.z,0,-ti.x,ei.z,0,-ei.x,di.z,0,-di.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-di.y,di.x,0];return!ka(e,Pi,Li,Di,Gs)||(e=[1,0,0,0,1,0,0,0,1],!ka(e,Pi,Li,Di,Gs))?!1:(Vs.crossVectors(ti,ei),e=[Vs.x,Vs.y,Vs.z],ka(e,Pi,Li,Di,Gs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Fn=[new L,new L,new L,new L,new L,new L,new L,new L],yn=new L,Hs=new Ei,Pi=new L,Li=new L,Di=new L,ti=new L,ei=new L,di=new L,ms=new L,Gs=new L,Vs=new L,fi=new L;function ka(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){fi.fromArray(i,a);const o=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),c=t.dot(fi),l=e.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const mu=new Ei,gs=new L,Na=new L;class Ns{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):mu.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gs.subVectors(t,this.center);const e=gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Na.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gs.copy(t.center).add(Na)),this.expandByPoint(gs.copy(t.center).sub(Na))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const On=new L,Fa=new L,Ws=new L,ni=new L,Oa=new L,Xs=new L,Ba=new L;class gu{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fa.copy(t).add(e).multiplyScalar(.5),Ws.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(Fa);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Ws),o=ni.dot(this.direction),c=-ni.dot(Ws),l=ni.lengthSq(),h=Math.abs(1-r*r);let u,d,p,v;if(h>0)if(u=r*c-o,d=r*o-c,v=a*h,u>=0)if(d>=-v)if(d<=v){const f=1/h;u*=f,d*=f,p=u*(u+r*d+2*o)+d*(r*u+d+2*c)+l}else d=a,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*c)+l;else d=-a,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-v?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-c),a),p=-u*u+d*(d+2*c)+l):d<=v?(u=0,d=Math.min(Math.max(-a,-c),a),p=d*(d+2*c)+l):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-c),a),p=-u*u+d*(d+2*c)+l);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fa).addScaledVector(Ws,d),p}intersectSphere(t,e){On.subVectors(t.center,this.origin);const n=On.dot(this.direction),s=On.dot(On)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(a=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,a){Oa.subVectors(e,t),Xs.subVectors(n,t),Ba.crossVectors(Oa,Xs);let r=this.direction.dot(Ba),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ni.subVectors(this.origin,t);const c=o*this.direction.dot(Xs.crossVectors(ni,Xs));if(c<0)return null;const l=o*this.direction.dot(Oa.cross(ni));if(l<0||c+l>r)return null;const h=-o*ni.dot(Ba);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,s,a,r,o,c,l,h,u,d,p,v,f,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l,h,u,d,p,v,f,m)}set(t,e,n,s,a,r,o,c,l,h,u,d,p,v,f,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=v,g[11]=f,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ii.setFromMatrixColumn(t,0).length(),a=1/Ii.setFromMatrixColumn(t,1).length(),r=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const d=r*h,p=r*u,v=o*h,f=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+v*l,e[5]=d-f*l,e[9]=-o*c,e[2]=f-d*l,e[6]=v+p*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,p=c*u,v=l*h,f=l*u;e[0]=d+f*o,e[4]=v*o-p,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=p*o-v,e[6]=f+d*o,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,p=c*u,v=l*h,f=l*u;e[0]=d-f*o,e[4]=-r*u,e[8]=v+p*o,e[1]=p+v*o,e[5]=r*h,e[9]=f-d*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,p=r*u,v=o*h,f=o*u;e[0]=c*h,e[4]=v*l-p,e[8]=d*l+f,e[1]=c*u,e[5]=f*l+d,e[9]=p*l-v,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,p=r*l,v=o*c,f=o*l;e[0]=c*h,e[4]=f-d*u,e[8]=v*u+p,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+v,e[10]=d-f*u}else if(t.order==="XZY"){const d=r*c,p=r*l,v=o*c,f=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+f,e[5]=r*h,e[9]=p*u-v,e[2]=v*u-p,e[6]=o*h,e[10]=f*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vu,t,xu)}lookAt(t,e,n){const s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ii.crossVectors(n,rn),ii.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ii.crossVectors(n,rn)),ii.normalize(),js.crossVectors(rn,ii),s[0]=ii.x,s[4]=js.x,s[8]=rn.x,s[1]=ii.y,s[5]=js.y,s[9]=rn.y,s[2]=ii.z,s[6]=js.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],v=n[2],f=n[6],m=n[10],g=n[14],y=n[3],M=n[7],_=n[11],P=n[15],x=s[0],w=s[4],E=s[8],b=s[12],S=s[1],R=s[5],D=s[9],I=s[13],z=s[2],H=s[6],V=s[10],B=s[14],U=s[3],tt=s[7],J=s[11],lt=s[15];return a[0]=r*x+o*S+c*z+l*U,a[4]=r*w+o*R+c*H+l*tt,a[8]=r*E+o*D+c*V+l*J,a[12]=r*b+o*I+c*B+l*lt,a[1]=h*x+u*S+d*z+p*U,a[5]=h*w+u*R+d*H+p*tt,a[9]=h*E+u*D+d*V+p*J,a[13]=h*b+u*I+d*B+p*lt,a[2]=v*x+f*S+m*z+g*U,a[6]=v*w+f*R+m*H+g*tt,a[10]=v*E+f*D+m*V+g*J,a[14]=v*b+f*I+m*B+g*lt,a[3]=y*x+M*S+_*z+P*U,a[7]=y*w+M*R+_*H+P*tt,a[11]=y*E+M*D+_*V+P*J,a[15]=y*b+M*I+_*B+P*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],v=t[3],f=t[7],m=t[11],g=t[15];return v*(+a*c*u-s*l*u-a*o*d+n*l*d+s*o*p-n*c*p)+f*(+e*c*p-e*l*d+a*r*d-s*r*p+s*l*h-a*c*h)+m*(+e*l*u-e*o*p-a*r*u+n*r*p+a*o*h-n*l*h)+g*(-s*o*h-e*c*u+e*o*d+s*r*u-n*r*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],v=t[12],f=t[13],m=t[14],g=t[15],y=u*m*l-f*d*l+f*c*p-o*m*p-u*c*g+o*d*g,M=v*d*l-h*m*l-v*c*p+r*m*p+h*c*g-r*d*g,_=h*f*l-v*u*l+v*o*p-r*f*p-h*o*g+r*u*g,P=v*u*c-h*f*c-v*o*d+r*f*d+h*o*m-r*u*m,x=e*y+n*M+s*_+a*P;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/x;return t[0]=y*w,t[1]=(f*d*a-u*m*a-f*s*p+n*m*p+u*s*g-n*d*g)*w,t[2]=(o*m*a-f*c*a+f*s*l-n*m*l-o*s*g+n*c*g)*w,t[3]=(u*c*a-o*d*a-u*s*l+n*d*l+o*s*p-n*c*p)*w,t[4]=M*w,t[5]=(h*m*a-v*d*a+v*s*p-e*m*p-h*s*g+e*d*g)*w,t[6]=(v*c*a-r*m*a-v*s*l+e*m*l+r*s*g-e*c*g)*w,t[7]=(r*d*a-h*c*a+h*s*l-e*d*l-r*s*p+e*c*p)*w,t[8]=_*w,t[9]=(v*u*a-h*f*a-v*n*p+e*f*p+h*n*g-e*u*g)*w,t[10]=(r*f*a-v*o*a+v*n*l-e*f*l-r*n*g+e*o*g)*w,t[11]=(h*o*a-r*u*a-h*n*l+e*u*l+r*n*p-e*o*p)*w,t[12]=P*w,t[13]=(h*f*s-v*u*s+v*n*d-e*f*d-h*n*m+e*u*m)*w,t[14]=(v*o*s-r*f*s-v*n*c+e*f*c+r*n*m-e*o*m)*w,t[15]=(r*u*s-h*o*s+h*n*c-e*u*c-r*n*d+e*o*d)*w,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,u=o+o,d=a*l,p=a*h,v=a*u,f=r*h,m=r*u,g=o*u,y=c*l,M=c*h,_=c*u,P=n.x,x=n.y,w=n.z;return s[0]=(1-(f+g))*P,s[1]=(p+_)*P,s[2]=(v-M)*P,s[3]=0,s[4]=(p-_)*x,s[5]=(1-(d+g))*x,s[6]=(m+y)*x,s[7]=0,s[8]=(v+M)*w,s[9]=(m-y)*w,s[10]=(1-(d+f))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=Ii.set(s[0],s[1],s[2]).length();const r=Ii.set(s[4],s[5],s[6]).length(),o=Ii.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);const l=1/a,h=1/r,u=1/o;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,e.setFromRotationMatrix(Mn),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,s,a,r,o=Xn){const c=this.elements,l=2*a/(e-t),h=2*a/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,v;if(o===Xn)p=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===_a)p=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Xn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(r-a),d=(e+t)*l,p=(n+s)*h;let v,f;if(o===Xn)v=(r+a)*u,f=-2*u;else if(o===_a)v=a*u,f=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=f,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ii=new L,Mn=new ce,vu=new L(0,0,0),xu=new L(1,1,1),ii=new L,js=new L,rn=new L,el=new ce,nl=new hi;class dn{constructor(t=0,e=0,n=0,s=dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Oe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return el.makeRotationFromQuaternion(t),this.setFromRotationMatrix(el,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nl.setFromEuler(this),this.setFromQuaternion(nl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dn.DEFAULT_ORDER="XYZ";class Pc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _u=0;const il=new L,Ui=new hi,Bn=new ce,Ys=new L,vs=new L,yu=new L,Mu=new hi,sl=new L(1,0,0),al=new L(0,1,0),rl=new L(0,0,1),ol={type:"added"},bu={type:"removed"},ki={type:"childadded",child:null},za={type:"childremoved",child:null};class He extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new L,e=new dn,n=new hi,s=new L(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Jt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(sl,t)}rotateY(t){return this.rotateOnAxis(al,t)}rotateZ(t){return this.rotateOnAxis(rl,t)}translateOnAxis(t,e){return il.copy(t).applyQuaternion(this.quaternion),this.position.add(il.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sl,t)}translateY(t){return this.translateOnAxis(al,t)}translateZ(t){return this.translateOnAxis(rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ys.copy(t):Ys.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(vs,Ys,this.up):Bn.lookAt(Ys,vs,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(Bn),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ol),ki.child=t,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bu),za.child=t,this.dispatchEvent(za),za.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ol),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,yu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Mu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];a(t.shapes,u)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),p=r(t.animations),v=r(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}He.DEFAULT_UP=new L(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new L,zn=new L,Ha=new L,Hn=new L,Ni=new L,Fi=new L,ll=new L,Ga=new L,Va=new L,Wa=new L,Xa=new ye,ja=new ye,Ya=new ye;class Tn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){bn.subVectors(s,e),zn.subVectors(n,e),Ha.subVectors(t,e);const r=bn.dot(bn),o=bn.dot(zn),c=bn.dot(Ha),l=zn.dot(zn),h=zn.dot(Ha),u=r*l-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,p=(l*c-o*h)*d,v=(r*h-o*c)*d;return a.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,a,r,o,c){return this.getBarycoord(t,e,n,s,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Hn.x),c.addScaledVector(r,Hn.y),c.addScaledVector(o,Hn.z),c)}static getInterpolatedAttribute(t,e,n,s,a,r){return Xa.setScalar(0),ja.setScalar(0),Ya.setScalar(0),Xa.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,n),Ya.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Xa,a.x),r.addScaledVector(ja,a.y),r.addScaledVector(Ya,a.z),r}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),zn.subVectors(t,e),bn.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),bn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return Tn.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;Ni.subVectors(s,n),Fi.subVectors(a,n),Ga.subVectors(t,n);const c=Ni.dot(Ga),l=Fi.dot(Ga);if(c<=0&&l<=0)return e.copy(n);Va.subVectors(t,s);const h=Ni.dot(Va),u=Fi.dot(Va);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Ni,r);Wa.subVectors(t,a);const p=Ni.dot(Wa),v=Fi.dot(Wa);if(v>=0&&p<=v)return e.copy(a);const f=p*l-c*v;if(f<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(n).addScaledVector(Fi,o);const m=h*v-p*u;if(m<=0&&u-h>=0&&p-v>=0)return ll.subVectors(a,s),o=(u-h)/(u-h+(p-v)),e.copy(s).addScaledVector(ll,o);const g=1/(m+f+d);return r=f*g,o=d*g,e.copy(n).addScaledVector(Ni,r).addScaledVector(Fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Lc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},qs={h:0,s:0,l:0};function qa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Rt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=vo(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=qa(r,a,t+1/3),this.g=qa(r,a,t),this.b=qa(r,a,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Ke){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){const n=Lc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return ae.fromWorkingColorSpace(Xe.copy(this),t),Math.round(Oe(Xe.r*255,0,255))*65536+Math.round(Oe(Xe.g*255,0,255))*256+Math.round(Oe(Xe.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Xe.copy(this),e);const n=Xe.r,s=Xe.g,a=Xe.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const u=r-o;switch(l=h<=.5?u/(r+o):u/(2-r-o),r){case n:c=(s-a)/u+(s<a?6:0);break;case s:c=(a-n)/u+2;break;case a:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Ke){ae.fromWorkingColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,s=Xe.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(qs);const n=Es(si.h,qs.h,e),s=Es(si.s,qs.s,e),a=Es(si.l,qs.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new Rt;Rt.NAMES=Lc;let Su=0;class Fs extends ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=cs(),this.name="",this.blending=Si,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gr,this.blendDst=vr,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gr&&(n.blendSrc=this.blendSrc),this.blendDst!==vr&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _e extends Fs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new L,Ks=new rt;class sn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wo,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ks.fromBufferAttribute(this,e),Ks.applyMatrix3(t),this.setXY(e,Ks.x,Ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),a=Ye(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wo&&(t.usage=this.usage),t}}class Dc extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ic extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let wu=0;const pn=new ce,Ka=new He,Oi=new L,on=new Ei,xs=new Ei,Fe=new L;class ze extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ac(t)?Ic:Dc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Jt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Ka.lookAt(t),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new re(n,3))}else{for(let n=0,s=e.count;n<s;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];on.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(on.min,xs.min),on.expandByPoint(Fe),Fe.addVectors(on.max,xs.max),on.expandByPoint(Fe)):(on.expandByPoint(xs.min),on.expandByPoint(xs.max))}on.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)Fe.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Fe.fromBufferAttribute(o,l),c&&(Oi.fromBufferAttribute(t,l),Fe.add(Oi)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<n.count;E++)o[E]=new L,c[E]=new L;const l=new L,h=new L,u=new L,d=new rt,p=new rt,v=new rt,f=new L,m=new L;function g(E,b,S){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),d.fromBufferAttribute(a,E),p.fromBufferAttribute(a,b),v.fromBufferAttribute(a,S),h.sub(l),u.sub(l),p.sub(d),v.sub(d);const R=1/(p.x*v.y-v.x*p.y);isFinite(R)&&(f.copy(h).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(R),o[E].add(f),o[b].add(f),o[S].add(f),c[E].add(m),c[b].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,b=y.length;E<b;++E){const S=y[E],R=S.start,D=S.count;for(let I=R,z=R+D;I<z;I+=3)g(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const M=new L,_=new L,P=new L,x=new L;function w(E){P.fromBufferAttribute(s,E),x.copy(P);const b=o[E];M.copy(b),M.sub(P.multiplyScalar(P.dot(b))).normalize(),_.crossVectors(x,b);const R=_.dot(c[E])<0?-1:1;r.setXYZW(E,M.x,M.y,M.z,R)}for(let E=0,b=y.length;E<b;++E){const S=y[E],R=S.start,D=S.count;for(let I=R,z=R+D;I<z;I+=3)w(t.getX(I+0)),w(t.getX(I+1)),w(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new L,a=new L,r=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,p=t.count;d<p;d+=3){const v=t.getX(d+0),f=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,f),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,f),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(f,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let p=0,v=0;for(let f=0,m=c.length;f<m;f++){o.isInterleavedBufferAttribute?p=c[f]*o.data.stride+o.offset:p=c[f]*h;for(let g=0;g<h;g++)d[v++]=l[p++]}return new sn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],u=a[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cl=new ce,pi=new gu,$s=new Ns,hl=new L,Js=new L,Zs=new L,Qs=new L,$a=new L,ta=new L,ul=new L,ea=new L;class yt extends He{constructor(t=new ze,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){ta.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],u=a[c];h!==0&&($a.fromBufferAttribute(u,t),r?ta.addScaledVector($a,h):ta.addScaledVector($a.sub(e),h))}e.add(ta)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(a),pi.copy(t.ray).recast(t.near),!($s.containsPoint(pi.origin)===!1&&(pi.intersectSphere($s,hl)===null||pi.origin.distanceToSquared(hl)>(t.far-t.near)**2))&&(cl.copy(a).invert(),pi.copy(t.ray).applyMatrix4(cl),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,f=d.length;v<f;v++){const m=d[v],g=r[m.materialIndex],y=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,P=M;_<P;_+=3){const x=o.getX(_),w=o.getX(_+1),E=o.getX(_+2);s=na(this,g,t,n,l,h,u,x,w,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),f=Math.min(o.count,p.start+p.count);for(let m=v,g=f;m<g;m+=3){const y=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=na(this,r,t,n,l,h,u,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let v=0,f=d.length;v<f;v++){const m=d[v],g=r[m.materialIndex],y=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,P=M;_<P;_+=3){const x=_,w=_+1,E=_+2;s=na(this,g,t,n,l,h,u,x,w,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),f=Math.min(c.count,p.start+p.count);for(let m=v,g=f;m<g;m+=3){const y=m,M=m+1,_=m+2;s=na(this,r,t,n,l,h,u,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Tu(i,t,e,n,s,a,r,o){let c;if(t.side===nn?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,t.side===ci,o),c===null)return null;ea.copy(o),ea.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ea);return l<e.near||l>e.far?null:{distance:l,point:ea.clone(),object:i}}function na(i,t,e,n,s,a,r,o,c,l){i.getVertexPosition(o,Js),i.getVertexPosition(c,Zs),i.getVertexPosition(l,Qs);const h=Tu(i,t,e,n,Js,Zs,Qs,ul);if(h){const u=new L;Tn.getBarycoord(ul,Js,Zs,Qs,u),s&&(h.uv=Tn.getInterpolatedAttribute(s,o,c,l,u,new rt)),a&&(h.uv1=Tn.getInterpolatedAttribute(a,o,c,l,u,new rt)),r&&(h.normal=Tn.getInterpolatedAttribute(r,o,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new L,materialIndex:0};Tn.getNormal(Js,Zs,Qs,d.normal),h.face=d,h.barycoord=u}return h}class Ze extends ze{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,p=0;v("z","y","x",-1,-1,n,e,t,r,a,0),v("z","y","x",1,-1,n,e,-t,r,a,1),v("x","z","y",1,1,t,n,e,s,r,2),v("x","z","y",1,-1,t,n,-e,s,r,3),v("x","y","z",1,-1,t,e,n,s,a,4),v("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function v(f,m,g,y,M,_,P,x,w,E,b){const S=_/w,R=P/E,D=_/2,I=P/2,z=x/2,H=w+1,V=E+1;let B=0,U=0;const tt=new L;for(let J=0;J<V;J++){const lt=J*R-I;for(let Pt=0;Pt<H;Pt++){const ie=Pt*S-D;tt[f]=ie*y,tt[m]=lt*M,tt[g]=z,l.push(tt.x,tt.y,tt.z),tt[f]=0,tt[m]=0,tt[g]=x>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(Pt/w),u.push(1-J/E),B+=1}}for(let J=0;J<E;J++)for(let lt=0;lt<w;lt++){const Pt=d+lt+H*J,ie=d+lt+H*(J+1),j=d+(lt+1)+H*(J+1),it=d+(lt+1)+H*J;c.push(Pt,ie,it),c.push(ie,j,it),U+=6}o.addGroup(p,U,b),p+=U,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function es(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function qe(i){const t={};for(let e=0;e<i.length;e++){const n=es(i[e]);for(const s in n)t[s]=n[s]}return t}function Eu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const Is={clone:es,merge:qe};var Au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Le extends Fs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Au,this.fragmentShader=Ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Eu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class kc extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new L,dl=new rt,fl=new rt;class en extends kc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,dl,fl),e.subVectors(fl,dl)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bi=-90,zi=1;class Cu extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new en(Bi,zi,t,e);s.layers=this.layers,this.add(s);const a=new en(Bi,zi,t,e);a.layers=this.layers,this.add(a);const r=new en(Bi,zi,t,e);r.layers=this.layers,this.add(r);const o=new en(Bi,zi,t,e);o.layers=this.layers,this.add(o);const c=new en(Bi,zi,t,e);c.layers=this.layers,this.add(c);const l=new en(Bi,zi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_a)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const f=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=f,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Nc extends je{constructor(t,e,n,s,a,r,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ji,super(t,e,n,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Pu extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Nc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),a=new Le({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:jn});a.uniforms.tEquirect.value=e;const r=new yt(s,a),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=Dn),new Cu(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}const Ja=new L,Lu=new L,Du=new Jt;class xi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ja.subVectors(n,e).cross(Lu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Du.getNormalMatrix(t),s=this.coplanarPoint(Ja).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mi=new Ns,ia=new L;class xo{constructor(t=new xi,e=new xi,n=new xi,s=new xi,a=new xi,r=new xi){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){const n=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],v=s[9],f=s[10],m=s[11],g=s[12],y=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-a,d-l,m-p,_-g).normalize(),n[1].setComponents(c+a,d+l,m+p,_+g).normalize(),n[2].setComponents(c+r,d+h,m+v,_+y).normalize(),n[3].setComponents(c-r,d-h,m-v,_-y).normalize(),n[4].setComponents(c-o,d-u,m-f,_-M).normalize(),e===Xn)n[5].setComponents(c+o,d+u,m+f,_+M).normalize();else if(e===_a)n[5].setComponents(o,u,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ia.x=s.normal.x>0?t.max.x:t.min.x,ia.y=s.normal.y>0?t.max.y:t.min.y,ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Fc(){let i=null,t=!1,e=null,n=null;function s(a,r){e(a,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Iu(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<u.length;p++){const v=u[d],f=u[p];f.start<=v.start+v.count+1?v.count=Math.max(v.count,f.start+f.count-v.start):(++d,u[d]=f)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){const f=u[p];i.bufferSubData(l,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}class Ce extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,p=[],v=[],f=[],m=[];for(let g=0;g<h;g++){const y=g*d-r;for(let M=0;M<l;M++){const _=M*u-a;v.push(_,-y,0),f.push(0,0,1),m.push(M/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){const M=y+l*g,_=y+l*(g+1),P=y+1+l*(g+1),x=y+1+l*g;p.push(M,_,x),p.push(_,P,x)}this.setIndex(p),this.setAttribute("position",new re(v,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ce(t.width,t.height,t.widthSegments,t.heightSegments)}}var Uu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ku=`#ifdef USE_ALPHAHASH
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
#endif`,Nu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ou=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zu=`#ifdef USE_AOMAP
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
#endif`,Hu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gu=`#ifdef USE_BATCHING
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
#endif`,Vu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ju=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yu=`#ifdef USE_IRIDESCENCE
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
#endif`,qu=`#ifdef USE_BUMPMAP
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
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,id=`#define PI 3.141592653589793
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
} // validated`,sd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ad=`vec3 transformedNormal = objectNormal;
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
#endif`,rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",ud=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dd=`#ifdef USE_ENVMAP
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
#endif`,fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Md=`#ifdef USE_GRADIENTMAP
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
}`,bd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Td=`uniform bool receiveShadow;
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
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,Ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ld=`PhysicalMaterial material;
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
#endif`,Dd=`struct PhysicalMaterial {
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
}`,Id=`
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
#endif`,Ud=`#if defined( RE_IndirectDiffuse )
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
#endif`,kd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vd=`#if defined( USE_POINTS_UV )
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
#endif`,Wd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kd=`#ifdef USE_MORPHTARGETS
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
#endif`,$d=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ef=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nf=`#ifdef USE_NORMALMAP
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
#endif`,sf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,af=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,of=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,df=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ff=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_f=`float getShadowMask() {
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
}`,yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mf=`#ifdef USE_SKINNING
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
#endif`,bf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sf=`#ifdef USE_SKINNING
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
#endif`,wf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ef=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Af=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rf=`#ifdef USE_TRANSMISSION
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
#endif`,Cf=`#ifdef USE_TRANSMISSION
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
#endif`,Pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Uf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kf=`uniform sampler2D t2D;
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
}`,Nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ff=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zf=`#include <common>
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
}`,Hf=`#if DEPTH_PACKING == 3200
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
}`,Gf=`#define DISTANCE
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
}`,Vf=`#define DISTANCE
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
}`,Wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`uniform float scale;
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
}`,Yf=`uniform vec3 diffuse;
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
}`,qf=`#include <common>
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
}`,Kf=`uniform vec3 diffuse;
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
}`,$f=`#define LAMBERT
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
}`,Jf=`#define LAMBERT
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
}`,Zf=`#define MATCAP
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
}`,Qf=`#define MATCAP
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
}`,tp=`#define NORMAL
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
}`,ep=`#define NORMAL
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
}`,np=`#define PHONG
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
}`,ip=`#define PHONG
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
}`,sp=`#define STANDARD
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
}`,ap=`#define STANDARD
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
}`,rp=`#define TOON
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
}`,op=`#define TOON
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
}`,lp=`uniform float size;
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
}`,cp=`uniform vec3 diffuse;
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
}`,hp=`#include <common>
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
}`,up=`uniform vec3 color;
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
}`,dp=`uniform float rotation;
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
}`,fp=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Uu,alphahash_pars_fragment:ku,alphamap_fragment:Nu,alphamap_pars_fragment:Fu,alphatest_fragment:Ou,alphatest_pars_fragment:Bu,aomap_fragment:zu,aomap_pars_fragment:Hu,batching_pars_vertex:Gu,batching_vertex:Vu,begin_vertex:Wu,beginnormal_vertex:Xu,bsdfs:ju,iridescence_fragment:Yu,bumpmap_pars_fragment:qu,clipping_planes_fragment:Ku,clipping_planes_pars_fragment:$u,clipping_planes_pars_vertex:Ju,clipping_planes_vertex:Zu,color_fragment:Qu,color_pars_fragment:td,color_pars_vertex:ed,color_vertex:nd,common:id,cube_uv_reflection_fragment:sd,defaultnormal_vertex:ad,displacementmap_pars_vertex:rd,displacementmap_vertex:od,emissivemap_fragment:ld,emissivemap_pars_fragment:cd,colorspace_fragment:hd,colorspace_pars_fragment:ud,envmap_fragment:dd,envmap_common_pars_fragment:fd,envmap_pars_fragment:pd,envmap_pars_vertex:md,envmap_physical_pars_fragment:Ed,envmap_vertex:gd,fog_vertex:vd,fog_pars_vertex:xd,fog_fragment:_d,fog_pars_fragment:yd,gradientmap_pars_fragment:Md,lightmap_pars_fragment:bd,lights_lambert_fragment:Sd,lights_lambert_pars_fragment:wd,lights_pars_begin:Td,lights_toon_fragment:Ad,lights_toon_pars_fragment:Rd,lights_phong_fragment:Cd,lights_phong_pars_fragment:Pd,lights_physical_fragment:Ld,lights_physical_pars_fragment:Dd,lights_fragment_begin:Id,lights_fragment_maps:Ud,lights_fragment_end:kd,logdepthbuf_fragment:Nd,logdepthbuf_pars_fragment:Fd,logdepthbuf_pars_vertex:Od,logdepthbuf_vertex:Bd,map_fragment:zd,map_pars_fragment:Hd,map_particle_fragment:Gd,map_particle_pars_fragment:Vd,metalnessmap_fragment:Wd,metalnessmap_pars_fragment:Xd,morphinstance_vertex:jd,morphcolor_vertex:Yd,morphnormal_vertex:qd,morphtarget_pars_vertex:Kd,morphtarget_vertex:$d,normal_fragment_begin:Jd,normal_fragment_maps:Zd,normal_pars_fragment:Qd,normal_pars_vertex:tf,normal_vertex:ef,normalmap_pars_fragment:nf,clearcoat_normal_fragment_begin:sf,clearcoat_normal_fragment_maps:af,clearcoat_pars_fragment:rf,iridescence_pars_fragment:of,opaque_fragment:lf,packing:cf,premultiplied_alpha_fragment:hf,project_vertex:uf,dithering_fragment:df,dithering_pars_fragment:ff,roughnessmap_fragment:pf,roughnessmap_pars_fragment:mf,shadowmap_pars_fragment:gf,shadowmap_pars_vertex:vf,shadowmap_vertex:xf,shadowmask_pars_fragment:_f,skinbase_vertex:yf,skinning_pars_vertex:Mf,skinning_vertex:bf,skinnormal_vertex:Sf,specularmap_fragment:wf,specularmap_pars_fragment:Tf,tonemapping_fragment:Ef,tonemapping_pars_fragment:Af,transmission_fragment:Rf,transmission_pars_fragment:Cf,uv_pars_fragment:Pf,uv_pars_vertex:Lf,uv_vertex:Df,worldpos_vertex:If,background_vert:Uf,background_frag:kf,backgroundCube_vert:Nf,backgroundCube_frag:Ff,cube_vert:Of,cube_frag:Bf,depth_vert:zf,depth_frag:Hf,distanceRGBA_vert:Gf,distanceRGBA_frag:Vf,equirect_vert:Wf,equirect_frag:Xf,linedashed_vert:jf,linedashed_frag:Yf,meshbasic_vert:qf,meshbasic_frag:Kf,meshlambert_vert:$f,meshlambert_frag:Jf,meshmatcap_vert:Zf,meshmatcap_frag:Qf,meshnormal_vert:tp,meshnormal_frag:ep,meshphong_vert:np,meshphong_frag:ip,meshphysical_vert:sp,meshphysical_frag:ap,meshtoon_vert:rp,meshtoon_frag:op,points_vert:lp,points_frag:cp,shadow_vert:hp,shadow_frag:up,sprite_vert:dp,sprite_frag:fp},ct={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Pn={basic:{uniforms:qe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:qe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Rt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:qe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:qe([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:qe([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Rt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:qe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:qe([ct.points,ct.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:qe([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:qe([ct.common,ct.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:qe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:qe([ct.sprite,ct.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:qe([ct.common,ct.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:qe([ct.lights,ct.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Pn.physical={uniforms:qe([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const sa={r:0,b:0,g:0},gi=new dn,pp=new ce;function mp(i,t,e,n,s,a,r){const o=new Rt(0);let c=a===!0?0:1,l,h,u=null,d=0,p=null;function v(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function f(y){let M=!1;const _=v(y);_===null?g(o,c):_&&_.isColor&&(g(_,1),M=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,M){const _=v(M);_&&(_.isCubeTexture||_.mapping===Ta)?(h===void 0&&(h=new yt(new Ze(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:es(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,x,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),gi.copy(M.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pp.makeRotationFromEuler(gi)),h.material.toneMapped=ae.getTransfer(_.colorSpace)!==ve,(u!==_||d!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new yt(new Ce(2,2),new Le({name:"BackgroundMaterial",uniforms:es(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ae.getTransfer(_.colorSpace)!==ve,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,M){y.getRGB(sa,Uc(i)),n.buffers.color.setClear(sa.r,sa.g,sa.b,M,r)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),c=M,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,g(o,c)},render:f,addToRenderList:m}}function gp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,r=!1;function o(S,R,D,I,z){let H=!1;const V=u(I,D,R);a!==V&&(a=V,l(a.object)),H=p(S,I,D,z),H&&v(S,I,D,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,_(S,R,D,I),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,R,D){const I=D.wireframe===!0;let z=n[S.id];z===void 0&&(z={},n[S.id]=z);let H=z[R.id];H===void 0&&(H={},z[R.id]=H);let V=H[I];return V===void 0&&(V=d(c()),H[I]=V),V}function d(S){const R=[],D=[],I=[];for(let z=0;z<e;z++)R[z]=0,D[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:I,object:S,attributes:{},index:null}}function p(S,R,D,I){const z=a.attributes,H=R.attributes;let V=0;const B=D.getAttributes();for(const U in B)if(B[U].location>=0){const J=z[U];let lt=H[U];if(lt===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor)),J===void 0||J.attribute!==lt||lt&&J.data!==lt.data)return!0;V++}return a.attributesNum!==V||a.index!==I}function v(S,R,D,I){const z={},H=R.attributes;let V=0;const B=D.getAttributes();for(const U in B)if(B[U].location>=0){let J=H[U];J===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(J=S.instanceColor));const lt={};lt.attribute=J,J&&J.data&&(lt.data=J.data),z[U]=lt,V++}a.attributes=z,a.attributesNum=V,a.index=I}function f(){const S=a.newAttributes;for(let R=0,D=S.length;R<D;R++)S[R]=0}function m(S){g(S,0)}function g(S,R){const D=a.newAttributes,I=a.enabledAttributes,z=a.attributeDivisors;D[S]=1,I[S]===0&&(i.enableVertexAttribArray(S),I[S]=1),z[S]!==R&&(i.vertexAttribDivisor(S,R),z[S]=R)}function y(){const S=a.newAttributes,R=a.enabledAttributes;for(let D=0,I=R.length;D<I;D++)R[D]!==S[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function M(S,R,D,I,z,H,V){V===!0?i.vertexAttribIPointer(S,R,D,z,H):i.vertexAttribPointer(S,R,D,I,z,H)}function _(S,R,D,I){f();const z=I.attributes,H=D.getAttributes(),V=R.defaultAttributeValues;for(const B in H){const U=H[B];if(U.location>=0){let tt=z[B];if(tt===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(tt=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(tt=S.instanceColor)),tt!==void 0){const J=tt.normalized,lt=tt.itemSize,Pt=t.get(tt);if(Pt===void 0)continue;const ie=Pt.buffer,j=Pt.type,it=Pt.bytesPerElement,wt=j===i.INT||j===i.UNSIGNED_INT||tt.gpuType===co;if(tt.isInterleavedBufferAttribute){const ot=tt.data,Ft=ot.stride,Ht=tt.offset;if(ot.isInstancedInterleavedBuffer){for(let Yt=0;Yt<U.locationSize;Yt++)g(U.location+Yt,ot.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Yt=0;Yt<U.locationSize;Yt++)m(U.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Yt=0;Yt<U.locationSize;Yt++)M(U.location+Yt,lt/U.locationSize,j,J,Ft*it,(Ht+lt/U.locationSize*Yt)*it,wt)}else{if(tt.isInstancedBufferAttribute){for(let ot=0;ot<U.locationSize;ot++)g(U.location+ot,tt.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ot=0;ot<U.locationSize;ot++)m(U.location+ot);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let ot=0;ot<U.locationSize;ot++)M(U.location+ot,lt/U.locationSize,j,J,lt*it,lt/U.locationSize*ot*it,wt)}}else if(V!==void 0){const J=V[B];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(U.location,J);break;case 3:i.vertexAttrib3fv(U.location,J);break;case 4:i.vertexAttrib4fv(U.location,J);break;default:i.vertexAttrib1fv(U.location,J)}}}}y()}function P(){E();for(const S in n){const R=n[S];for(const D in R){const I=R[D];for(const z in I)h(I[z].object),delete I[z];delete R[D]}delete n[S]}}function x(S){if(n[S.id]===void 0)return;const R=n[S.id];for(const D in R){const I=R[D];for(const z in I)h(I[z].object),delete I[z];delete R[D]}delete n[S.id]}function w(S){for(const R in n){const D=n[R];if(D[S.id]===void 0)continue;const I=D[S.id];for(const z in I)h(I[z].object),delete I[z];delete D[S.id]}}function E(){b(),r=!0,a!==s&&(a=s,l(a.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:x,releaseStatesOfProgram:w,initAttributes:f,enableAttribute:m,disableUnusedAttributes:y}}function vp(i,t,e){let n;function s(l){n=l}function a(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<l.length;v++)r(l[v],h[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let v=0;for(let f=0;f<u;f++)v+=h[f]*d[f];e.update(v,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function xp(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(w){return!(w!==En&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const E=w===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==$n&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==In&&!E)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,x=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:f,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:P,maxSamples:x}}function _p(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new xi,o=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const v=u.clippingPlanes,f=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||v===null||v.length===0||a&&!m)a?h(null):l();else{const y=a?0:n,M=y*4;let _=g.clippingState||null;c.value=_,_=h(v,d,M,p);for(let P=0;P!==M;++P)_[P]=e[P];g.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,v){const f=u!==null?u.length:0;let m=null;if(f!==0){if(m=c.value,v!==!0||m===null){const g=p+f*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=p;M!==f;++M,_+=4)r.copy(u[M]).applyMatrix4(y,o),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=f,t.numIntersection=0,m}}function yp(i){let t=new WeakMap;function e(r,o){return o===Tr?r.mapping=Ji:o===Er&&(r.mapping=Zi),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Tr||o===Er)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Pu(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class _o extends kc{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ji=4,pl=[.125,.215,.35,.446,.526,.582],Mi=20,Za=new _o,ml=new Rt;let Qa=null,tr=0,er=0,nr=!1;const _i=(1+Math.sqrt(5))/2,Hi=1/_i,gl=[new L(-_i,Hi,0),new L(_i,Hi,0),new L(-Hi,0,_i),new L(Hi,0,_i),new L(0,_i,-Hi),new L(0,_i,Hi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class vl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Qa=this._renderer.getRenderTarget(),tr=this._renderer.getActiveCubeFace(),er=this._renderer.getActiveMipmapLevel(),nr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qa,tr,er),this._renderer.xr.enabled=nr,t.scissorTest=!1,aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===Zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qa=this._renderer.getRenderTarget(),tr=this._renderer.getActiveCubeFace(),er=this._renderer.getActiveMipmapLevel(),nr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Yn,format:En,colorSpace:os,depthBuffer:!1},s=xl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xl(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mp(a)),this._blurMaterial=bp(a,t,e)}return s}_compileMaterial(t){const e=new yt(this._lodPlanes[0],t);this._renderer.compile(e,Za)}_sceneToCubeUV(t,e,n,s){const o=new en(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ml),h.toneMapping=li,h.autoClear=!1;const p=new _e({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),v=new yt(new Ze,p);let f=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,f=!0):(p.color.copy(ml),f=!0);for(let g=0;g<6;g++){const y=g%3;y===0?(o.up.set(0,c[g],0),o.lookAt(l[g],0,0)):y===1?(o.up.set(0,0,c[g]),o.lookAt(0,l[g],0)):(o.up.set(0,c[g],0),o.lookAt(0,0,l[g]));const M=this._cubeSize;aa(s,y*M,g>2?M:0,M,M),h.setRenderTarget(s),f&&h.render(v,o),h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ji||t.mapping===Zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_l());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new yt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const c=this._cubeSize;aa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Za)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=gl[(s-a-1)%gl.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",a),this._halfBlur(r,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new yt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,v=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Mi-1),f=a/v,m=isFinite(a)?1+Math.floor(h*f):Mi;m>Mi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mi}`);const g=[];let y=0;for(let w=0;w<Mi;++w){const E=w/f,b=Math.exp(-E*E/2);g.push(b),w===0?y+=b:w<m&&(y+=2*b)}for(let w=0;w<g.length;w++)g[w]=g[w]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=v,d.mipInt.value=M-n;const _=this._sizeLods[s],P=3*_*(s>M-ji?s-M+ji:0),x=4*(this._cubeSize-_);aa(e,P,x,3*_,2*_),c.setRenderTarget(e),c.render(u,Za)}}function Mp(i){const t=[],e=[],n=[];let s=i;const a=i-ji+1+pl.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let c=1/o;r>i-ji?c=pl[r-i+ji-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,v=6,f=3,m=2,g=1,y=new Float32Array(f*v*p),M=new Float32Array(m*v*p),_=new Float32Array(g*v*p);for(let x=0;x<p;x++){const w=x%3*2/3-1,E=x>2?0:-1,b=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];y.set(b,f*v*x),M.set(d,m*v*x);const S=[x,x,x,x,x,x];_.set(S,g*v*x)}const P=new ze;P.setAttribute("position",new sn(y,f)),P.setAttribute("uv",new sn(M,m)),P.setAttribute("faceIndex",new sn(_,g)),t.push(P),s>ji&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xl(i,t,e){const n=new Rn(i,t,e);return n.texture.mapping=Ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function bp(i,t,e){const n=new Float32Array(Mi),s=new L(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yo(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function _l(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yo(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function yl(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function yo(){return`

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
	`}function Sp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Tr||c===Er,h=c===Ji||c===Zi;if(l||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new vl(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new vl(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function wp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&bs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tp(i,t,e,n){const s={},a=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);for(const v in d.morphAttributes){const f=d.morphAttributes[v];for(let m=0,g=f.length;m<g;m++)t.remove(f[m])}d.removeEventListener("dispose",r),delete s[d.id];const p=a.get(d);p&&(t.remove(p),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const v in d)t.update(d[v],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const v in p){const f=p[v];for(let m=0,g=f.length;m<g;m++)t.update(f[m],i.ARRAY_BUFFER)}}function l(u){const d=[],p=u.index,v=u.attributes.position;let f=0;if(p!==null){const y=p.array;f=p.version;for(let M=0,_=y.length;M<_;M+=3){const P=y[M+0],x=y[M+1],w=y[M+2];d.push(P,x,x,w,w,P)}}else if(v!==void 0){const y=v.array;f=v.version;for(let M=0,_=y.length/3-1;M<_;M+=3){const P=M+0,x=M+1,w=M+2;d.push(P,x,x,w,w,P)}}else return;const m=new(Ac(d)?Ic:Dc)(d,1);m.version=f;const g=a.get(u);g&&t.remove(g),a.set(u,m)}function h(u){const d=a.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Ep(i,t,e){let n;function s(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function c(d,p){i.drawElements(n,p,a,d*r),e.update(p,n,1)}function l(d,p,v){v!==0&&(i.drawElementsInstanced(n,p,a,d*r,v),e.update(p,n,v))}function h(d,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,d,0,v);let m=0;for(let g=0;g<v;g++)m+=p[g];e.update(m,n,1)}function u(d,p,v,f){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d.length;g++)l(d[g]/r,p[g],f[g]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,a,d,0,f,0,v);let g=0;for(let y=0;y<v;y++)g+=p[y]*f[y];e.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ap(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Rp(i,t,e){const n=new WeakMap,s=new ye;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let S=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var p=S;d!==void 0&&d.texture.dispose();const v=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;v===!0&&(_=1),f===!0&&(_=2),m===!0&&(_=3);let P=o.attributes.position.count*_,x=1;P>t.maxTextureSize&&(x=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const w=new Float32Array(P*x*4*u),E=new Cc(w,P,x,u);E.type=In,E.needsUpdate=!0;const b=_*4;for(let R=0;R<u;R++){const D=g[R],I=y[R],z=M[R],H=P*x*4*R;for(let V=0;V<D.count;V++){const B=V*b;v===!0&&(s.fromBufferAttribute(D,V),w[H+B+0]=s.x,w[H+B+1]=s.y,w[H+B+2]=s.z,w[H+B+3]=0),f===!0&&(s.fromBufferAttribute(I,V),w[H+B+4]=s.x,w[H+B+5]=s.y,w[H+B+6]=s.z,w[H+B+7]=0),m===!0&&(s.fromBufferAttribute(z,V),w[H+B+8]=s.x,w[H+B+9]=s.y,w[H+B+10]=s.z,w[H+B+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new rt(P,x)},n.set(o,d),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let v=0;for(let m=0;m<l.length;m++)v+=l[m];const f=o.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",f),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function Cp(i,t,e,n){let s=new WeakMap;function a(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function r(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:r}}class Oc extends je{constructor(t,e,n,s,a,r,o,c,l,h=Yi){if(h!==Yi&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Yi&&(n=Ti),n===void 0&&h===ts&&(n=Qi),super(null,s,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:un,this.minFilter=c!==void 0?c:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Bc=new je,Ml=new Oc(1,1),zc=new Cc,Hc=new pu,Gc=new Nc,bl=[],Sl=[],wl=new Float32Array(16),Tl=new Float32Array(9),El=new Float32Array(4);function hs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=bl[s];if(a===void 0&&(a=new Float32Array(s),bl[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Aa(i,t){let e=Sl[t];e===void 0&&(e=new Int32Array(t),Sl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Pp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function Dp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function Ip(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function Up(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(ke(e,n))return;El.set(n),i.uniformMatrix2fv(this.addr,!1,El),Ne(e,n)}}function kp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(ke(e,n))return;Tl.set(n),i.uniformMatrix3fv(this.addr,!1,Tl),Ne(e,n)}}function Np(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(ke(e,n))return;wl.set(n),i.uniformMatrix4fv(this.addr,!1,wl),Ne(e,n)}}function Fp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function Bp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function Hp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function Vp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function Wp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function Xp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Ml.compareFunction=Ec,a=Ml):a=Bc,e.setTexture2D(t||a,s)}function jp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hc,s)}function Yp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Gc,s)}function qp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zc,s)}function Kp(i){switch(i){case 5126:return Pp;case 35664:return Lp;case 35665:return Dp;case 35666:return Ip;case 35674:return Up;case 35675:return kp;case 35676:return Np;case 5124:case 35670:return Fp;case 35667:case 35671:return Op;case 35668:case 35672:return Bp;case 35669:case 35673:return zp;case 5125:return Hp;case 36294:return Gp;case 36295:return Vp;case 36296:return Wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Xp;case 35679:case 36299:case 36307:return jp;case 35680:case 36300:case 36308:case 36293:return Yp;case 36289:case 36303:case 36311:case 36292:return qp}}function $p(i,t){i.uniform1fv(this.addr,t)}function Jp(i,t){const e=hs(t,this.size,2);i.uniform2fv(this.addr,e)}function Zp(i,t){const e=hs(t,this.size,3);i.uniform3fv(this.addr,e)}function Qp(i,t){const e=hs(t,this.size,4);i.uniform4fv(this.addr,e)}function t0(i,t){const e=hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function e0(i,t){const e=hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function n0(i,t){const e=hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function i0(i,t){i.uniform1iv(this.addr,t)}function s0(i,t){i.uniform2iv(this.addr,t)}function a0(i,t){i.uniform3iv(this.addr,t)}function r0(i,t){i.uniform4iv(this.addr,t)}function o0(i,t){i.uniform1uiv(this.addr,t)}function l0(i,t){i.uniform2uiv(this.addr,t)}function c0(i,t){i.uniform3uiv(this.addr,t)}function h0(i,t){i.uniform4uiv(this.addr,t)}function u0(i,t,e){const n=this.cache,s=t.length,a=Aa(e,s);ke(n,a)||(i.uniform1iv(this.addr,a),Ne(n,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Bc,a[r])}function d0(i,t,e){const n=this.cache,s=t.length,a=Aa(e,s);ke(n,a)||(i.uniform1iv(this.addr,a),Ne(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Hc,a[r])}function f0(i,t,e){const n=this.cache,s=t.length,a=Aa(e,s);ke(n,a)||(i.uniform1iv(this.addr,a),Ne(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Gc,a[r])}function p0(i,t,e){const n=this.cache,s=t.length,a=Aa(e,s);ke(n,a)||(i.uniform1iv(this.addr,a),Ne(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||zc,a[r])}function m0(i){switch(i){case 5126:return $p;case 35664:return Jp;case 35665:return Zp;case 35666:return Qp;case 35674:return t0;case 35675:return e0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return a0;case 35669:case 35673:return r0;case 5125:return o0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return p0}}class g0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kp(e.type)}}class v0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m0(e.type)}}class x0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const ir=/(\w+)(\])?(\[|\.)?/g;function Al(i,t){i.seq.push(t),i.map[t.id]=t}function _0(i,t,e){const n=i.name,s=n.length;for(ir.lastIndex=0;;){const a=ir.exec(n),r=ir.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){Al(e,l===void 0?new g0(o,i,t):new v0(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new x0(o),Al(e,u)),e=u}}}class va{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);_0(a,r,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Rl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const y0=37297;let M0=0;function b0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Cl=new Jt;function S0(i){ae._getMatrix(Cl,ae.workingColorSpace,i);const t=`mat3( ${Cl.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Ea:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+b0(i.getShaderSource(t),r)}else return s}function w0(i,t){const e=S0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function T0(i,t){let e;switch(t){case hc:e="Linear";break;case uc:e="Reinhard";break;case dc:e="Cineon";break;case lo:e="ACESFilmic";break;case fc:e="AgX";break;case pc:e="Neutral";break;case Dh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ra=new L;function E0(){ae.getLuminanceCoefficients(ra);const i=ra.x.toFixed(4),t=ra.y.toFixed(4),e=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function R0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Ss(i){return i!==""}function Ll(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const P0=/^[ \t]*#include +<([\w\d./]+)>/gm;function to(i){return i.replace(P0,D0)}const L0=new Map;function D0(i,t){let e=te[t];if(e===void 0){const n=L0.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return to(e)}const I0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Il(i){return i.replace(I0,U0)}function U0(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Ul(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function k0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===lc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function N0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ji:case Zi:t="ENVMAP_TYPE_CUBE";break;case Ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function F0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zi:t="ENVMAP_MODE_REFRACTION";break}return t}function O0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cc:t="ENVMAP_BLENDING_MULTIPLY";break;case Ph:t="ENVMAP_BLENDING_MIX";break;case Lh:t="ENVMAP_BLENDING_ADD";break}return t}function B0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function z0(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=k0(e),l=N0(e),h=F0(e),u=O0(e),d=B0(e),p=A0(e),v=R0(a),f=s.createProgram();let m,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ss).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ss).join(`
`),g.length>0&&(g+=`
`)):(m=[Ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),g=[Ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?te.tonemapping_pars_fragment:"",e.toneMapping!==li?T0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,w0("linearToOutputTexel",e.outputColorSpace),E0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ss).join(`
`)),r=to(r),r=Ll(r,e),r=Dl(r,e),o=to(o),o=Ll(o,e),o=Dl(o,e),r=Il(r),o=Il(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Xo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=y+m+r,_=y+g+o,P=Rl(s,s.VERTEX_SHADER,M),x=Rl(s,s.FRAGMENT_SHADER,_);s.attachShader(f,P),s.attachShader(f,x),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function w(R){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(f).trim(),I=s.getShaderInfoLog(P).trim(),z=s.getShaderInfoLog(x).trim();let H=!0,V=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,P,x);else{const B=Pl(s,P,"vertex"),U=Pl(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+B+`
`+U)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(I===""||z==="")&&(V=!1);V&&(R.diagnostics={runnable:H,programLog:D,vertexShader:{log:I,prefix:m},fragmentShader:{log:z,prefix:g}})}s.deleteShader(P),s.deleteShader(x),E=new va(s,f),b=C0(s,f)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(f,y0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M0++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=P,this.fragmentShader=x,this}let H0=0;class G0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new V0(t),e.set(t,n)),n}}class V0{constructor(t){this.id=H0++,this.code=t,this.usedTimes=0}}function W0(i,t,e,n,s,a,r){const o=new Pc,c=new G0,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,R,D,I){const z=D.fog,H=I.geometry,V=b.isMeshStandardMaterial?D.environment:null,B=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),U=B&&B.mapping===Ta?B.image.height:null,tt=v[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const J=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,lt=J!==void 0?J.length:0;let Pt=0;H.morphAttributes.position!==void 0&&(Pt=1),H.morphAttributes.normal!==void 0&&(Pt=2),H.morphAttributes.color!==void 0&&(Pt=3);let ie,j,it,wt;if(tt){const ge=Pn[tt];ie=ge.vertexShader,j=ge.fragmentShader}else ie=b.vertexShader,j=b.fragmentShader,c.update(b),it=c.getVertexShaderID(b),wt=c.getFragmentShaderID(b);const ot=i.getRenderTarget(),Ft=i.state.buffers.depth.getReversed(),Ht=I.isInstancedMesh===!0,Yt=I.isBatchedMesh===!0,he=!!b.map,Xt=!!b.matcap,Ae=!!B,N=!!b.aoMap,Ge=!!b.lightMap,ne=!!b.bumpMap,qt=!!b.normalMap,Lt=!!b.displacementMap,ue=!!b.emissiveMap,Bt=!!b.metalnessMap,C=!!b.roughnessMap,T=b.anisotropy>0,G=b.clearcoat>0,Z=b.dispersion>0,et=b.iridescence>0,$=b.sheen>0,Dt=b.transmission>0,ft=T&&!!b.anisotropyMap,Mt=G&&!!b.clearcoatMap,oe=G&&!!b.clearcoatNormalMap,st=G&&!!b.clearcoatRoughnessMap,bt=et&&!!b.iridescenceMap,Gt=et&&!!b.iridescenceThicknessMap,Wt=$&&!!b.sheenColorMap,St=$&&!!b.sheenRoughnessMap,se=!!b.specularMap,Qt=!!b.specularColorMap,be=!!b.specularIntensityMap,k=Dt&&!!b.transmissionMap,ut=Dt&&!!b.thicknessMap,Y=!!b.gradientMap,Q=!!b.alphaMap,vt=b.alphaTest>0,pt=!!b.alphaHash,Kt=!!b.extensions;let Re=li;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Re=i.toneMapping);const Ve={shaderID:tt,shaderType:b.type,shaderName:b.name,vertexShader:ie,fragmentShader:j,defines:b.defines,customVertexShaderID:it,customFragmentShaderID:wt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Yt,batchingColor:Yt&&I._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&I.instanceColor!==null,instancingMorph:Ht&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:os,alphaToCoverage:!!b.alphaToCoverage,map:he,matcap:Xt,envMap:Ae,envMapMode:Ae&&B.mapping,envMapCubeUVHeight:U,aoMap:N,lightMap:Ge,bumpMap:ne,normalMap:qt,displacementMap:d&&Lt,emissiveMap:ue,normalMapObjectSpace:qt&&b.normalMapType===Nh,normalMapTangentSpace:qt&&b.normalMapType===Tc,metalnessMap:Bt,roughnessMap:C,anisotropy:T,anisotropyMap:ft,clearcoat:G,clearcoatMap:Mt,clearcoatNormalMap:oe,clearcoatRoughnessMap:st,dispersion:Z,iridescence:et,iridescenceMap:bt,iridescenceThicknessMap:Gt,sheen:$,sheenColorMap:Wt,sheenRoughnessMap:St,specularMap:se,specularColorMap:Qt,specularIntensityMap:be,transmission:Dt,transmissionMap:k,thicknessMap:ut,gradientMap:Y,opaque:b.transparent===!1&&b.blending===Si&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:vt,alphaHash:pt,combine:b.combine,mapUv:he&&f(b.map.channel),aoMapUv:N&&f(b.aoMap.channel),lightMapUv:Ge&&f(b.lightMap.channel),bumpMapUv:ne&&f(b.bumpMap.channel),normalMapUv:qt&&f(b.normalMap.channel),displacementMapUv:Lt&&f(b.displacementMap.channel),emissiveMapUv:ue&&f(b.emissiveMap.channel),metalnessMapUv:Bt&&f(b.metalnessMap.channel),roughnessMapUv:C&&f(b.roughnessMap.channel),anisotropyMapUv:ft&&f(b.anisotropyMap.channel),clearcoatMapUv:Mt&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:oe&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&f(b.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:St&&f(b.sheenRoughnessMap.channel),specularMapUv:se&&f(b.specularMap.channel),specularColorMapUv:Qt&&f(b.specularColorMap.channel),specularIntensityMapUv:be&&f(b.specularIntensityMap.channel),transmissionMapUv:k&&f(b.transmissionMap.channel),thicknessMapUv:ut&&f(b.thicknessMap.channel),alphaMapUv:Q&&f(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(qt||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(he||Q),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ft,skinning:I.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Pt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:he&&b.map.isVideoTexture===!0&&ae.getTransfer(b.map.colorSpace)===ve,decodeVideoTextureEmissive:ue&&b.emissiveMap.isVideoTexture===!0&&ae.getTransfer(b.emissiveMap.colorSpace)===ve,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===$e,flipSided:b.side===nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Kt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&b.extensions.multiDraw===!0||Yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function g(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(y(S,b),M(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const S=v[b.type];let R;if(S){const D=Pn[S];R=Is.clone(D.uniforms)}else R=b.uniforms;return R}function P(b,S){let R;for(let D=0,I=h.length;D<I;D++){const z=h[D];if(z.cacheKey===S){R=z,++R.usedTimes;break}}return R===void 0&&(R=new z0(i,S,b,a),h.push(R)),R}function x(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function w(b){c.remove(b)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:P,releaseProgram:x,releaseShaderCache:w,programs:h,dispose:E}}function X0(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function j0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function kl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nl(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(u,d,p,v,f,m){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:p,groupOrder:v,renderOrder:u.renderOrder,z:f,group:m},i[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=p,g.groupOrder=v,g.renderOrder=u.renderOrder,g.z=f,g.group=m),t++,g}function o(u,d,p,v,f,m){const g=r(u,d,p,v,f,m);p.transmission>0?n.push(g):p.transparent===!0?s.push(g):e.push(g)}function c(u,d,p,v,f,m){const g=r(u,d,p,v,f,m);p.transmission>0?n.unshift(g):p.transparent===!0?s.unshift(g):e.unshift(g)}function l(u,d){e.length>1&&e.sort(u||j0),n.length>1&&n.sort(d||kl),s.length>1&&s.sort(d||kl)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:o,unshift:c,finish:h,sort:l}}function Y0(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new Nl,i.set(n,[r])):s>=a.length?(r=new Nl,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function q0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Rt};break;case"SpotLight":e={position:new L,direction:new L,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function K0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let $0=0;function J0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Z0(i){const t=new q0,e=K0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,a=new ce,r=new ce;function o(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,v=0,f=0,m=0,g=0,y=0,M=0,_=0,P=0,x=0,w=0;l.sort(J0);for(let b=0,S=l.length;b<S;b++){const R=l[b],D=R.color,I=R.intensity,z=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*I,u+=D.g*I,d+=D.b*I;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],I);w++}else if(R.isDirectionalLight){const V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const B=R.shadow,U=e.get(R);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.directionalShadow[p]=U,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=R.shadow.matrix,y++}n.directional[p]=V,p++}else if(R.isSpotLight){const V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(D).multiplyScalar(I),V.distance=z,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[f]=V;const B=R.shadow;if(R.map&&(n.spotLightMap[P]=R.map,P++,B.updateMatrices(R),R.castShadow&&x++),n.spotLightMatrix[f]=B.matrix,R.castShadow){const U=e.get(R);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.spotShadow[f]=U,n.spotShadowMap[f]=H,_++}f++}else if(R.isRectAreaLight){const V=t.get(R);V.color.copy(D).multiplyScalar(I),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=V,m++}else if(R.isPointLight){const V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){const B=R.shadow,U=e.get(R);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,U.shadowCameraNear=B.camera.near,U.shadowCameraFar=B.camera.far,n.pointShadow[v]=U,n.pointShadowMap[v]=H,n.pointShadowMatrix[v]=R.shadow.matrix,M++}n.point[v]=V,v++}else if(R.isHemisphereLight){const V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(I),V.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[g]=V,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const E=n.hash;(E.directionalLength!==p||E.pointLength!==v||E.spotLength!==f||E.rectAreaLength!==m||E.hemiLength!==g||E.numDirectionalShadows!==y||E.numPointShadows!==M||E.numSpotShadows!==_||E.numSpotMaps!==P||E.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=f,n.rectArea.length=m,n.point.length=v,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+P-x,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=w,E.directionalLength=p,E.pointLength=v,E.spotLength=f,E.rectAreaLength=m,E.hemiLength=g,E.numDirectionalShadows=y,E.numPointShadows=M,E.numSpotShadows=_,E.numSpotMaps=P,E.numLightProbes=w,n.version=$0++)}function c(l,h){let u=0,d=0,p=0,v=0,f=0;const m=h.matrixWorldInverse;for(let g=0,y=l.length;g<y;g++){const M=l[g];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const _=n.rectArea[v];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),r.identity(),a.copy(M.matrixWorld),a.premultiply(m),r.extractRotation(a),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const _=n.hemi[f];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),f++}}}return{setup:o,setupView:c,state:n}}function Fl(i){const t=new Z0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function Q0(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Fl(i),t.set(s,[o])):a>=r.length?(o=new Fl(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class tm extends Fs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class em extends Fs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const nm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,im=`uniform sampler2D shadow_pass;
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
}`;function sm(i,t,e){let n=new xo;const s=new rt,a=new rt,r=new ye,o=new tm({depthPacking:kh}),c=new em,l={},h=e.maxTextureSize,u={[ci]:nn,[nn]:ci,[$e]:$e},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:nm,fragmentShader:im}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const v=new ze;v.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const f=new yt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oo;let g=this.type;this.render=function(x,w,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;const b=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(jn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const I=g!==Gn&&this.type===Gn,z=g===Gn&&this.type!==Gn;for(let H=0,V=x.length;H<V;H++){const B=x[H],U=B.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const tt=U.getFrameExtents();if(s.multiply(tt),a.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/tt.x),s.x=a.x*tt.x,U.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/tt.y),s.y=a.y*tt.y,U.mapSize.y=a.y)),U.map===null||I===!0||z===!0){const lt=this.type!==Gn?{minFilter:un,magFilter:un}:{};U.map!==null&&U.map.dispose(),U.map=new Rn(s.x,s.y,lt),U.map.texture.name=B.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const J=U.getViewportCount();for(let lt=0;lt<J;lt++){const Pt=U.getViewport(lt);r.set(a.x*Pt.x,a.y*Pt.y,a.x*Pt.z,a.y*Pt.w),D.viewport(r),U.updateMatrices(B,lt),n=U.getFrustum(),_(w,E,U.camera,B,this.type)}U.isPointLightShadow!==!0&&this.type===Gn&&y(U,E),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,R)};function y(x,w){const E=t.update(f);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,p.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new Rn(s.x,s.y)),d.uniforms.shadow_pass.value=x.map.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(w,null,E,d,f,null),p.uniforms.shadow_pass.value=x.mapPass.texture,p.uniforms.resolution.value=x.mapSize,p.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(w,null,E,p,f,null)}function M(x,w,E,b){let S=null;const R=E.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(R!==void 0)S=R;else if(S=E.isPointLight===!0?c:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const D=S.uuid,I=w.uuid;let z=l[D];z===void 0&&(z={},l[D]=z);let H=z[I];H===void 0&&(H=S.clone(),z[I]=H,w.addEventListener("dispose",P)),S=H}if(S.visible=w.visible,S.wireframe=w.wireframe,b===Gn?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:u[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=i.properties.get(S);D.light=E}return S}function _(x,w,E,b,S){if(x.visible===!1)return;if(x.layers.test(w.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&S===Gn)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,x.matrixWorld);const I=t.update(x),z=x.material;if(Array.isArray(z)){const H=I.groups;for(let V=0,B=H.length;V<B;V++){const U=H[V],tt=z[U.materialIndex];if(tt&&tt.visible){const J=M(x,tt,b,S);x.onBeforeShadow(i,x,w,E,I,J,U),i.renderBufferDirect(E,null,I,J,x,U),x.onAfterShadow(i,x,w,E,I,J,U)}}}else if(z.visible){const H=M(x,z,b,S);x.onBeforeShadow(i,x,w,E,I,H,null),i.renderBufferDirect(E,null,I,H,x,null),x.onAfterShadow(i,x,w,E,I,H,null)}}const D=x.children;for(let I=0,z=D.length;I<z;I++)_(D[I],w,E,b,S)}function P(x){x.target.removeEventListener("dispose",P);for(const E in l){const b=l[E],S=x.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const am={[xr]:_r,[yr]:Sr,[Mr]:wr,[$i]:br,[_r]:xr,[Sr]:yr,[wr]:Mr,[br]:$i};function rm(i,t){function e(){let k=!1;const ut=new ye;let Y=null;const Q=new ye(0,0,0,0);return{setMask:function(vt){Y!==vt&&!k&&(i.colorMask(vt,vt,vt,vt),Y=vt)},setLocked:function(vt){k=vt},setClear:function(vt,pt,Kt,Re,Ve){Ve===!0&&(vt*=Re,pt*=Re,Kt*=Re),ut.set(vt,pt,Kt,Re),Q.equals(ut)===!1&&(i.clearColor(vt,pt,Kt,Re),Q.copy(ut))},reset:function(){k=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let k=!1,ut=!1,Y=null,Q=null,vt=null;return{setReversed:function(pt){if(ut!==pt){const Kt=t.get("EXT_clip_control");ut?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);const Re=vt;vt=null,this.setClear(Re)}ut=pt},getReversed:function(){return ut},setTest:function(pt){pt?ot(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(pt){Y!==pt&&!k&&(i.depthMask(pt),Y=pt)},setFunc:function(pt){if(ut&&(pt=am[pt]),Q!==pt){switch(pt){case xr:i.depthFunc(i.NEVER);break;case _r:i.depthFunc(i.ALWAYS);break;case yr:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case Mr:i.depthFunc(i.EQUAL);break;case br:i.depthFunc(i.GEQUAL);break;case Sr:i.depthFunc(i.GREATER);break;case wr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=pt}},setLocked:function(pt){k=pt},setClear:function(pt){vt!==pt&&(ut&&(pt=1-pt),i.clearDepth(pt),vt=pt)},reset:function(){k=!1,Y=null,Q=null,vt=null,ut=!1}}}function s(){let k=!1,ut=null,Y=null,Q=null,vt=null,pt=null,Kt=null,Re=null,Ve=null;return{setTest:function(ge){k||(ge?ot(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(ge){ut!==ge&&!k&&(i.stencilMask(ge),ut=ge)},setFunc:function(ge,xn,kn){(Y!==ge||Q!==xn||vt!==kn)&&(i.stencilFunc(ge,xn,kn),Y=ge,Q=xn,vt=kn)},setOp:function(ge,xn,kn){(pt!==ge||Kt!==xn||Re!==kn)&&(i.stencilOp(ge,xn,kn),pt=ge,Kt=xn,Re=kn)},setLocked:function(ge){k=ge},setClear:function(ge){Ve!==ge&&(i.clearStencil(ge),Ve=ge)},reset:function(){k=!1,ut=null,Y=null,Q=null,vt=null,pt=null,Kt=null,Re=null,Ve=null}}}const a=new e,r=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,p=[],v=null,f=!1,m=null,g=null,y=null,M=null,_=null,P=null,x=null,w=new Rt(0,0,0),E=0,b=!1,S=null,R=null,D=null,I=null,z=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,B=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(U)[1]),V=B>=1):U.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),V=B>=2);let tt=null,J={};const lt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),ie=new ye().fromArray(lt),j=new ye().fromArray(Pt);function it(k,ut,Y,Q){const vt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(k,pt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<Y;Kt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(ut+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return pt}const wt={};wt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),r.setFunc($i),ne(!1),qt(zo),ot(i.CULL_FACE),N(jn);function ot(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Ft(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Ht(k,ut){return u[k]!==ut?(i.bindFramebuffer(k,ut),u[k]=ut,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Yt(k,ut){let Y=p,Q=!1;if(k){Y=d.get(ut),Y===void 0&&(Y=[],d.set(ut,Y));const vt=k.textures;if(Y.length!==vt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Kt=vt.length;pt<Kt;pt++)Y[pt]=i.COLOR_ATTACHMENT0+pt;Y.length=vt.length,Q=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Y)}function he(k){return v!==k?(i.useProgram(k),v=k,!0):!1}const Xt={[yi]:i.FUNC_ADD,[fh]:i.FUNC_SUBTRACT,[ph]:i.FUNC_REVERSE_SUBTRACT};Xt[mh]=i.MIN,Xt[gh]=i.MAX;const Ae={[vh]:i.ZERO,[xh]:i.ONE,[_h]:i.SRC_COLOR,[gr]:i.SRC_ALPHA,[Th]:i.SRC_ALPHA_SATURATE,[Sh]:i.DST_COLOR,[Mh]:i.DST_ALPHA,[yh]:i.ONE_MINUS_SRC_COLOR,[vr]:i.ONE_MINUS_SRC_ALPHA,[wh]:i.ONE_MINUS_DST_COLOR,[bh]:i.ONE_MINUS_DST_ALPHA,[Eh]:i.CONSTANT_COLOR,[Ah]:i.ONE_MINUS_CONSTANT_COLOR,[Rh]:i.CONSTANT_ALPHA,[Ch]:i.ONE_MINUS_CONSTANT_ALPHA};function N(k,ut,Y,Q,vt,pt,Kt,Re,Ve,ge){if(k===jn){f===!0&&(Ft(i.BLEND),f=!1);return}if(f===!1&&(ot(i.BLEND),f=!0),k!==dh){if(k!==m||ge!==b){if((g!==yi||_!==yi)&&(i.blendEquation(i.FUNC_ADD),g=yi,_=yi),ge)switch(k){case Si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kn:i.blendFunc(i.ONE,i.ONE);break;case Ho:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Go:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ho:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Go:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,M=null,P=null,x=null,w.set(0,0,0),E=0,m=k,b=ge}return}vt=vt||ut,pt=pt||Y,Kt=Kt||Q,(ut!==g||vt!==_)&&(i.blendEquationSeparate(Xt[ut],Xt[vt]),g=ut,_=vt),(Y!==y||Q!==M||pt!==P||Kt!==x)&&(i.blendFuncSeparate(Ae[Y],Ae[Q],Ae[pt],Ae[Kt]),y=Y,M=Q,P=pt,x=Kt),(Re.equals(w)===!1||Ve!==E)&&(i.blendColor(Re.r,Re.g,Re.b,Ve),w.copy(Re),E=Ve),m=k,b=!1}function Ge(k,ut){k.side===$e?Ft(i.CULL_FACE):ot(i.CULL_FACE);let Y=k.side===nn;ut&&(Y=!Y),ne(Y),k.blending===Si&&k.transparent===!1?N(jn):N(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),a.setMask(k.colorWrite);const Q=k.stencilWrite;o.setTest(Q),Q&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ue(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(k){S!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),S=k)}function qt(k){k!==hh?(ot(i.CULL_FACE),k!==R&&(k===zo?i.cullFace(i.BACK):k===uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),R=k}function Lt(k){k!==D&&(V&&i.lineWidth(k),D=k)}function ue(k,ut,Y){k?(ot(i.POLYGON_OFFSET_FILL),(I!==ut||z!==Y)&&(i.polygonOffset(ut,Y),I=ut,z=Y)):Ft(i.POLYGON_OFFSET_FILL)}function Bt(k){k?ot(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function C(k){k===void 0&&(k=i.TEXTURE0+H-1),tt!==k&&(i.activeTexture(k),tt=k)}function T(k,ut,Y){Y===void 0&&(tt===null?Y=i.TEXTURE0+H-1:Y=tt);let Q=J[Y];Q===void 0&&(Q={type:void 0,texture:void 0},J[Y]=Q),(Q.type!==k||Q.texture!==ut)&&(tt!==Y&&(i.activeTexture(Y),tt=Y),i.bindTexture(k,ut||wt[k]),Q.type=k,Q.texture=ut)}function G(){const k=J[tt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Wt(k){ie.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ie.copy(k))}function St(k){j.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),j.copy(k))}function se(k,ut){let Y=l.get(ut);Y===void 0&&(Y=new WeakMap,l.set(ut,Y));let Q=Y.get(k);Q===void 0&&(Q=i.getUniformBlockIndex(ut,k.name),Y.set(k,Q))}function Qt(k,ut){const Q=l.get(ut).get(k);c.get(ut)!==Q&&(i.uniformBlockBinding(ut,Q,k.__bindingPointIndex),c.set(ut,Q))}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,J={},u={},d=new WeakMap,p=[],v=null,f=!1,m=null,g=null,y=null,M=null,_=null,P=null,x=null,w=new Rt(0,0,0),E=0,b=!1,S=null,R=null,D=null,I=null,z=null,ie.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ot,disable:Ft,bindFramebuffer:Ht,drawBuffers:Yt,useProgram:he,setBlending:N,setMaterial:Ge,setFlipSided:ne,setCullFace:qt,setLineWidth:Lt,setPolygonOffset:ue,setScissorTest:Bt,activeTexture:C,bindTexture:T,unbindTexture:G,compressedTexImage2D:Z,compressedTexImage3D:et,texImage2D:bt,texImage3D:Gt,updateUBOMapping:se,uniformBlockBinding:Qt,texStorage2D:oe,texStorage3D:st,texSubImage2D:$,texSubImage3D:Dt,compressedTexSubImage2D:ft,compressedTexSubImage3D:Mt,scissor:Wt,viewport:St,reset:be}}function Ol(i,t,e,n){const s=om(n);switch(e){case _c:return i*t;case Mc:return i*t;case bc:return i*t*2;case fo:return i*t/s.components*s.byteLength;case po:return i*t/s.components*s.byteLength;case Sc:return i*t*2/s.components*s.byteLength;case mo:return i*t*2/s.components*s.byteLength;case yc:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case go:return i*t*4/s.components*s.byteLength;case da:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cr:case Lr:return Math.max(i,16)*Math.max(t,8)/4;case Rr:case Pr:return Math.max(i,8)*Math.max(t,8)/2;case Dr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Or:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Br:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ga:case Kr:case $r:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wc:case Jr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zr:case Qr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function om(i){switch(i){case $n:case gc:return{byteLength:1,components:1};case Ls:case vc:case Yn:return{byteLength:2,components:1};case ho:case uo:return{byteLength:2,components:4};case Ti:case co:case In:return{byteLength:4,components:1};case xc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function lm(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,T){return p?new OffscreenCanvas(C,T):ya("canvas")}function f(C,T,G){let Z=1;const et=Bt(C);if((et.width>G||et.height>G)&&(Z=G/Math.max(et.width,et.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const $=Math.floor(Z*et.width),Dt=Math.floor(Z*et.height);u===void 0&&(u=v($,Dt));const ft=T?v($,Dt):u;return ft.width=$,ft.height=Dt,ft.getContext("2d").drawImage(C,0,0,$,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+$+"x"+Dt+")."),ft}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function m(C){return C.generateMipmaps}function g(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,T,G,Z,et=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=T;if(T===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),T===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),T===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),T===i.RGBA){const Dt=et?Ea:ae.getTransfer(Z);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=Dt===ve?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(C,T){let G;return C?T===null||T===Ti||T===Qi?G=i.DEPTH24_STENCIL8:T===In?G=i.DEPTH32F_STENCIL8:T===Ls&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ti||T===Qi?G=i.DEPTH_COMPONENT24:T===In?G=i.DEPTH_COMPONENT32F:T===Ls&&(G=i.DEPTH_COMPONENT16),G}function P(C,T){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==Dn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function x(C){const T=C.target;T.removeEventListener("dispose",x),E(T),T.isVideoTexture&&h.delete(T)}function w(C){const T=C.target;T.removeEventListener("dispose",w),S(T)}function E(C){const T=n.get(C);if(T.__webglInit===void 0)return;const G=C.source,Z=d.get(G);if(Z){const et=Z[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(C),Object.keys(Z).length===0&&d.delete(G)}n.remove(C)}function b(C){const T=n.get(C);i.deleteTexture(T.__webglTexture);const G=C.source,Z=d.get(G);delete Z[T.__cacheKey],r.memory.textures--}function S(C){const T=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let et=0;et<T.__webglFramebuffer[Z].length;et++)i.deleteFramebuffer(T.__webglFramebuffer[Z][et]);else i.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)i.deleteFramebuffer(T.__webglFramebuffer[Z]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=C.textures;for(let Z=0,et=G.length;Z<et;Z++){const $=n.get(G[Z]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),r.memory.textures--),n.remove(G[Z])}n.remove(C)}let R=0;function D(){R=0}function I(){const C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function z(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function H(C,T){const G=n.get(C);if(C.isVideoTexture&&Lt(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){const Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,C,T);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function V(C,T){const G=n.get(C);if(C.version>0&&G.__version!==C.version){j(G,C,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function B(C,T){const G=n.get(C);if(C.version>0&&G.__version!==C.version){j(G,C,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function U(C,T){const G=n.get(C);if(C.version>0&&G.__version!==C.version){it(G,C,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}const tt={[Ps]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Ar]:i.MIRRORED_REPEAT},J={[un]:i.NEAREST,[Ih]:i.NEAREST_MIPMAP_NEAREST,[zs]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},lt={[Fh]:i.NEVER,[Vh]:i.ALWAYS,[Oh]:i.LESS,[Ec]:i.LEQUAL,[Bh]:i.EQUAL,[Gh]:i.GEQUAL,[zh]:i.GREATER,[Hh]:i.NOTEQUAL};function Pt(C,T){if(T.type===In&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Dn||T.magFilter===Pa||T.magFilter===zs||T.magFilter===oi||T.minFilter===Dn||T.minFilter===Pa||T.minFilter===zs||T.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,tt[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,tt[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,tt[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,J[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,J[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===un||T.minFilter!==zs&&T.minFilter!==oi||T.type===In&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ie(C,T){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",x));const Z=T.source;let et=d.get(Z);et===void 0&&(et={},d.set(Z,et));const $=z(T);if($!==C.__cacheKey){et[$]===void 0&&(et[$]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,G=!0),et[$].usedTimes++;const Dt=et[C.__cacheKey];Dt!==void 0&&(et[C.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(T)),C.__cacheKey=$,C.__webglTexture=et[$].texture}return G}function j(C,T,G){let Z=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=i.TEXTURE_3D);const et=ie(C,T),$=T.source;e.bindTexture(Z,C.__webglTexture,i.TEXTURE0+G);const Dt=n.get($);if($.version!==Dt.__version||et===!0){e.activeTexture(i.TEXTURE0+G);const ft=ae.getPrimaries(ae.workingColorSpace),Mt=T.colorSpace===ri?null:ae.getPrimaries(T.colorSpace),oe=T.colorSpace===ri||ft===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let st=f(T.image,!1,s.maxTextureSize);st=ue(T,st);const bt=a.convert(T.format,T.colorSpace),Gt=a.convert(T.type);let Wt=M(T.internalFormat,bt,Gt,T.colorSpace,T.isVideoTexture);Pt(Z,T);let St;const se=T.mipmaps,Qt=T.isVideoTexture!==!0,be=Dt.__version===void 0||et===!0,k=$.dataReady,ut=P(T,st);if(T.isDepthTexture)Wt=_(T.format===ts,T.type),be&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,Wt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Wt,st.width,st.height,0,bt,Gt,null));else if(T.isDataTexture)if(se.length>0){Qt&&be&&e.texStorage2D(i.TEXTURE_2D,ut,Wt,se[0].width,se[0].height);for(let Y=0,Q=se.length;Y<Q;Y++)St=se[Y],Qt?k&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,St.width,St.height,bt,Gt,St.data):e.texImage2D(i.TEXTURE_2D,Y,Wt,St.width,St.height,0,bt,Gt,St.data);T.generateMipmaps=!1}else Qt?(be&&e.texStorage2D(i.TEXTURE_2D,ut,Wt,st.width,st.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,bt,Gt,st.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,st.width,st.height,0,bt,Gt,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Qt&&be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Wt,se[0].width,se[0].height,st.depth);for(let Y=0,Q=se.length;Y<Q;Y++)if(St=se[Y],T.format!==En)if(bt!==null)if(Qt){if(k)if(T.layerUpdates.size>0){const vt=Ol(St.width,St.height,T.format,T.type);for(const pt of T.layerUpdates){const Kt=St.data.subarray(pt*vt/St.data.BYTES_PER_ELEMENT,(pt+1)*vt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,pt,St.width,St.height,1,bt,Kt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,St.width,St.height,st.depth,bt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Wt,St.width,St.height,st.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,St.width,St.height,st.depth,bt,Gt,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Wt,St.width,St.height,st.depth,0,bt,Gt,St.data)}else{Qt&&be&&e.texStorage2D(i.TEXTURE_2D,ut,Wt,se[0].width,se[0].height);for(let Y=0,Q=se.length;Y<Q;Y++)St=se[Y],T.format!==En?bt!==null?Qt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,St.width,St.height,bt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Wt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?k&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,St.width,St.height,bt,Gt,St.data):e.texImage2D(i.TEXTURE_2D,Y,Wt,St.width,St.height,0,bt,Gt,St.data)}else if(T.isDataArrayTexture)if(Qt){if(be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Wt,st.width,st.height,st.depth),k)if(T.layerUpdates.size>0){const Y=Ol(st.width,st.height,T.format,T.type);for(const Q of T.layerUpdates){const vt=st.data.subarray(Q*Y/st.data.BYTES_PER_ELEMENT,(Q+1)*Y/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,st.width,st.height,1,bt,Gt,vt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,bt,Gt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,st.width,st.height,st.depth,0,bt,Gt,st.data);else if(T.isData3DTexture)Qt?(be&&e.texStorage3D(i.TEXTURE_3D,ut,Wt,st.width,st.height,st.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,bt,Gt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,st.width,st.height,st.depth,0,bt,Gt,st.data);else if(T.isFramebufferTexture){if(be)if(Qt)e.texStorage2D(i.TEXTURE_2D,ut,Wt,st.width,st.height);else{let Y=st.width,Q=st.height;for(let vt=0;vt<ut;vt++)e.texImage2D(i.TEXTURE_2D,vt,Wt,Y,Q,0,bt,Gt,null),Y>>=1,Q>>=1}}else if(se.length>0){if(Qt&&be){const Y=Bt(se[0]);e.texStorage2D(i.TEXTURE_2D,ut,Wt,Y.width,Y.height)}for(let Y=0,Q=se.length;Y<Q;Y++)St=se[Y],Qt?k&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,bt,Gt,St):e.texImage2D(i.TEXTURE_2D,Y,Wt,bt,Gt,St);T.generateMipmaps=!1}else if(Qt){if(be){const Y=Bt(st);e.texStorage2D(i.TEXTURE_2D,ut,Wt,Y.width,Y.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Gt,st)}else e.texImage2D(i.TEXTURE_2D,0,Wt,bt,Gt,st);m(T)&&g(Z),Dt.__version=$.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function it(C,T,G){if(T.image.length!==6)return;const Z=ie(C,T),et=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);const $=n.get(et);if(et.version!==$.__version||Z===!0){e.activeTexture(i.TEXTURE0+G);const Dt=ae.getPrimaries(ae.workingColorSpace),ft=T.colorSpace===ri?null:ae.getPrimaries(T.colorSpace),Mt=T.colorSpace===ri||Dt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const oe=T.isCompressedTexture||T.image[0].isCompressedTexture,st=T.image[0]&&T.image[0].isDataTexture,bt=[];for(let Q=0;Q<6;Q++)!oe&&!st?bt[Q]=f(T.image[Q],!0,s.maxCubemapSize):bt[Q]=st?T.image[Q].image:T.image[Q],bt[Q]=ue(T,bt[Q]);const Gt=bt[0],Wt=a.convert(T.format,T.colorSpace),St=a.convert(T.type),se=M(T.internalFormat,Wt,St,T.colorSpace),Qt=T.isVideoTexture!==!0,be=$.__version===void 0||Z===!0,k=et.dataReady;let ut=P(T,Gt);Pt(i.TEXTURE_CUBE_MAP,T);let Y;if(oe){Qt&&be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,se,Gt.width,Gt.height);for(let Q=0;Q<6;Q++){Y=bt[Q].mipmaps;for(let vt=0;vt<Y.length;vt++){const pt=Y[vt];T.format!==En?Wt!==null?Qt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,0,0,pt.width,pt.height,Wt,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,se,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,0,0,pt.width,pt.height,Wt,St,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,se,pt.width,pt.height,0,Wt,St,pt.data)}}}else{if(Y=T.mipmaps,Qt&&be){Y.length>0&&ut++;const Q=Bt(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,se,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(st){Qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,bt[Q].width,bt[Q].height,Wt,St,bt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,se,bt[Q].width,bt[Q].height,0,Wt,St,bt[Q].data);for(let vt=0;vt<Y.length;vt++){const Kt=Y[vt].image[Q].image;Qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,0,0,Kt.width,Kt.height,Wt,St,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,se,Kt.width,Kt.height,0,Wt,St,Kt.data)}}else{Qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Wt,St,bt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,se,Wt,St,bt[Q]);for(let vt=0;vt<Y.length;vt++){const pt=Y[vt];Qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,0,0,Wt,St,pt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,se,Wt,St,pt.image[Q])}}}m(T)&&g(i.TEXTURE_CUBE_MAP),$.__version=et.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function wt(C,T,G,Z,et,$){const Dt=a.convert(G.format,G.colorSpace),ft=a.convert(G.type),Mt=M(G.internalFormat,Dt,ft,G.colorSpace),oe=n.get(T),st=n.get(G);if(st.__renderTarget=T,!oe.__hasExternalTextures){const bt=Math.max(1,T.width>>$),Gt=Math.max(1,T.height>>$);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,$,Mt,bt,Gt,T.depth,0,Dt,ft,null):e.texImage2D(et,$,Mt,bt,Gt,0,Dt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),qt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,et,st.__webglTexture,0,ne(T)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,et,st.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(C,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){const Z=T.depthTexture,et=Z&&Z.isDepthTexture?Z.type:null,$=_(T.stencilBuffer,et),Dt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=ne(T);qt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,$,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,$,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,$,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,C)}else{const Z=T.textures;for(let et=0;et<Z.length;et++){const $=Z[et],Dt=a.convert($.format,$.colorSpace),ft=a.convert($.type),Mt=M($.internalFormat,Dt,ft,$.colorSpace),oe=ne(T);G&&qt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Mt,T.width,T.height):qt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(T.depthTexture);Z.__renderTarget=T,(!Z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);const et=Z.__webglTexture,$=ne(T);if(T.depthTexture.format===Yi)qt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(T.depthTexture.format===ts)qt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ht(C){const T=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const Z=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){const et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",et)};Z.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=Z}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ft(T.__webglFramebuffer,C)}else if(G){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=i.createRenderbuffer(),ot(T.__webglDepthbuffer[Z],C,!1);else{const et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ot(T.__webglDepthbuffer,C,!1);else{const Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(C,T,G){const Z=n.get(C);T!==void 0&&wt(Z.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ht(C)}function he(C){const T=C.texture,G=n.get(C),Z=n.get(T);C.addEventListener("dispose",w);const et=C.textures,$=C.isWebGLCubeRenderTarget===!0,Dt=et.length>1;if(Dt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=T.version,r.memory.textures++),$){G.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[ft]=[];for(let Mt=0;Mt<T.mipmaps.length;Mt++)G.__webglFramebuffer[ft][Mt]=i.createFramebuffer()}else G.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let ft=0;ft<T.mipmaps.length;ft++)G.__webglFramebuffer[ft]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let ft=0,Mt=et.length;ft<Mt;ft++){const oe=n.get(et[ft]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&qt(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ft=0;ft<et.length;ft++){const Mt=et[ft];G.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ft]);const oe=a.convert(Mt.format,Mt.colorSpace),st=a.convert(Mt.type),bt=M(Mt.internalFormat,oe,st,Mt.colorSpace,C.isXRRenderTarget===!0),Gt=ne(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,bt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,G.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,T);for(let ft=0;ft<6;ft++)if(T.mipmaps&&T.mipmaps.length>0)for(let Mt=0;Mt<T.mipmaps.length;Mt++)wt(G.__webglFramebuffer[ft][Mt],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Mt);else wt(G.__webglFramebuffer[ft],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(T)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let ft=0,Mt=et.length;ft<Mt;ft++){const oe=et[ft],st=n.get(oe);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),Pt(i.TEXTURE_2D,oe),wt(G.__webglFramebuffer,C,oe,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),m(oe)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Z.__webglTexture),Pt(ft,T),T.mipmaps&&T.mipmaps.length>0)for(let Mt=0;Mt<T.mipmaps.length;Mt++)wt(G.__webglFramebuffer[Mt],C,T,i.COLOR_ATTACHMENT0,ft,Mt);else wt(G.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,ft,0);m(T)&&g(ft),e.unbindTexture()}C.depthBuffer&&Ht(C)}function Xt(C){const T=C.textures;for(let G=0,Z=T.length;G<Z;G++){const et=T[G];if(m(et)){const $=y(C),Dt=n.get(et).__webglTexture;e.bindTexture($,Dt),g($),e.unbindTexture()}}}const Ae=[],N=[];function Ge(C){if(C.samples>0){if(qt(C)===!1){const T=C.textures,G=C.width,Z=C.height;let et=i.COLOR_BUFFER_BIT;const $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(C),ft=T.length>1;if(ft)for(let Mt=0;Mt<T.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Mt=0;Mt<T.length;Mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Mt]);const oe=n.get(T[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,G,Z,0,0,G,Z,et,i.NEAREST),c===!0&&(Ae.length=0,N.length=0,Ae.push(i.COLOR_ATTACHMENT0+Mt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ae.push($),N.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Mt=0;Mt<T.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Mt]);const oe=n.get(T[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ne(C){return Math.min(s.maxSamples,C.samples)}function qt(C){const T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Lt(C){const T=r.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function ue(C,T){const G=C.colorSpace,Z=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==os&&G!==ri&&(ae.getTransfer(G)===ve?(Z!==En||et!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function Bt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=B,this.setTextureCube=U,this.rebindTextures=Yt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=qt}function cm(i,t){function e(n,s=ri){let a;const r=ae.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return i.BYTE;if(n===vc)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===co)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===_c)return i.ALPHA;if(n===yc)return i.RGB;if(n===En)return i.RGBA;if(n===Mc)return i.LUMINANCE;if(n===bc)return i.LUMINANCE_ALPHA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===fo)return i.RED;if(n===po)return i.RED_INTEGER;if(n===Sc)return i.RG;if(n===mo)return i.RG_INTEGER;if(n===go)return i.RGBA_INTEGER;if(n===da||n===fa||n===pa||n===ma)if(r===ve)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===da)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===da)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rr||n===Cr||n===Pr||n===Lr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Rr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dr||n===Ir||n===Ur)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Dr||n===Ir)return r===ve?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ur)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kr||n===Nr||n===Fr||n===Or||n===Br||n===zr||n===Hr||n===Gr||n===Vr||n===Wr||n===Xr||n===jr||n===Yr||n===qr)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===kr)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nr)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fr)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Or)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Br)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zr)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hr)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gr)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vr)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wr)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xr)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jr)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yr)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qr)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ga||n===Kr||n===$r)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===ga)return r===ve?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$r)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Jr||n===Zr||n===Qr)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===ga)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Jr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class hm extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class fe extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const um={type:"move"};class sr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const f of t.hand.values()){const m=e.getJointPose(f,n),g=this._getHandJoint(l,f);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,v=.005;l.inputState.pinching&&d>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(um)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const dm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fm=`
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

}`;class pm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new je,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Le({vertexShader:dm,fragmentShader:fm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new yt(new Ce(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mm extends ls{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,v=null;const f=new pm,m=e.getContextAttributes();let g=null,y=null;const M=[],_=[],P=new rt;let x=null;const w=new en;w.viewport=new ye;const E=new en;E.viewport=new ye;const b=[w,E],S=new hm;let R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let it=M[j];return it===void 0&&(it=new sr,M[j]=it),it.getTargetRaySpace()},this.getControllerGrip=function(j){let it=M[j];return it===void 0&&(it=new sr,M[j]=it),it.getGripSpace()},this.getHand=function(j){let it=M[j];return it===void 0&&(it=new sr,M[j]=it),it.getHandSpace()};function I(j){const it=_.indexOf(j.inputSource);if(it===-1)return;const wt=M[it];wt!==void 0&&(wt.update(j.inputSource,j.frame,l||r),wt.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",H);for(let j=0;j<M.length;j++){const it=_[j];it!==null&&(_[j]=null,M[j].disconnect(it))}R=null,D=null,f.reset(),t.setRenderTarget(g),p=null,d=null,u=null,s=null,y=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",z),s.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Rn(p.framebufferWidth,p.framebufferHeight,{format:En,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,wt=null,ot=null;m.depth&&(ot=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?ts:Yi,wt=m.stencil?Qi:Ti);const Ft={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:a};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Rn(d.textureWidth,d.textureHeight,{format:En,type:$n,depthTexture:new Oc(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function H(j){for(let it=0;it<j.removed.length;it++){const wt=j.removed[it],ot=_.indexOf(wt);ot>=0&&(_[ot]=null,M[ot].disconnect(wt))}for(let it=0;it<j.added.length;it++){const wt=j.added[it];let ot=_.indexOf(wt);if(ot===-1){for(let Ht=0;Ht<M.length;Ht++)if(Ht>=_.length){_.push(wt),ot=Ht;break}else if(_[Ht]===null){_[Ht]=wt,ot=Ht;break}if(ot===-1)break}const Ft=M[ot];Ft&&Ft.connect(wt)}}const V=new L,B=new L;function U(j,it,wt){V.setFromMatrixPosition(it.matrixWorld),B.setFromMatrixPosition(wt.matrixWorld);const ot=V.distanceTo(B),Ft=it.projectionMatrix.elements,Ht=wt.projectionMatrix.elements,Yt=Ft[14]/(Ft[10]-1),he=Ft[14]/(Ft[10]+1),Xt=(Ft[9]+1)/Ft[5],Ae=(Ft[9]-1)/Ft[5],N=(Ft[8]-1)/Ft[0],Ge=(Ht[8]+1)/Ht[0],ne=Yt*N,qt=Yt*Ge,Lt=ot/(-N+Ge),ue=Lt*-N;if(it.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ue),j.translateZ(Lt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ft[10]===-1)j.projectionMatrix.copy(it.projectionMatrix),j.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Bt=Yt+Lt,C=he+Lt,T=ne-ue,G=qt+(ot-ue),Z=Xt*he/C*Bt,et=Ae*he/C*Bt;j.projectionMatrix.makePerspective(T,G,Z,et,Bt,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function tt(j,it){it===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(it.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let it=j.near,wt=j.far;f.texture!==null&&(f.depthNear>0&&(it=f.depthNear),f.depthFar>0&&(wt=f.depthFar)),S.near=E.near=w.near=it,S.far=E.far=w.far=wt,(R!==S.near||D!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,D=S.far),w.layers.mask=j.layers.mask|2,E.layers.mask=j.layers.mask|4,S.layers.mask=w.layers.mask|E.layers.mask;const ot=j.parent,Ft=S.cameras;tt(S,ot);for(let Ht=0;Ht<Ft.length;Ht++)tt(Ft[Ht],ot);Ft.length===2?U(S,w,E):S.projectionMatrix.copy(w.projectionMatrix),J(j,S,ot)};function J(j,it,wt){wt===null?j.matrix.copy(it.matrixWorld):(j.matrix.copy(wt.matrixWorld),j.matrix.invert(),j.matrix.multiply(it.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(it.projectionMatrix),j.projectionMatrixInverse.copy(it.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ds*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(S)};let lt=null;function Pt(j,it){if(h=it.getViewerPose(l||r),v=it,h!==null){const wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let ot=!1;wt.length!==S.cameras.length&&(S.cameras.length=0,ot=!0);for(let Ht=0;Ht<wt.length;Ht++){const Yt=wt[Ht];let he=null;if(p!==null)he=p.getViewport(Yt);else{const Ae=u.getViewSubImage(d,Yt);he=Ae.viewport,Ht===0&&(t.setRenderTargetTextures(y,Ae.colorTexture,d.ignoreDepthValues?void 0:Ae.depthStencilTexture),t.setRenderTarget(y))}let Xt=b[Ht];Xt===void 0&&(Xt=new en,Xt.layers.enable(Ht),Xt.viewport=new ye,b[Ht]=Xt),Xt.matrix.fromArray(Yt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Yt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(he.x,he.y,he.width,he.height),Ht===0&&(S.matrix.copy(Xt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ot===!0&&S.cameras.push(Xt)}const Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){const Ht=u.getDepthInformation(wt[0]);Ht&&Ht.isValid&&Ht.texture&&f.init(t,Ht,s.renderState)}}for(let wt=0;wt<M.length;wt++){const ot=_[wt],Ft=M[wt];ot!==null&&Ft!==void 0&&Ft.update(ot,it,l||r)}lt&&lt(j,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),v=null}const ie=new Fc;ie.setAnimationLoop(Pt),this.setAnimationLoop=function(j){lt=j},this.dispose=function(){}}}const vi=new dn,gm=new ce;function vm(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Uc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?a(m,g):g.isMeshToonMaterial?(a(m,g),u(m,g)):g.isMeshPhongMaterial?(a(m,g),h(m,g)):g.isMeshStandardMaterial?(a(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,_)):g.isMeshMatcapMaterial?(a(m,g),v(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),f(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,y,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,vi.copy(_),vi.x*=-1,vi.y*=-1,vi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),m.envMapRotation.value.setFromMatrix4(gm.makeRotationFromEuler(vi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function f(m,g){const y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xm(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const _=M.program;n.uniformBlockBinding(y,_)}function l(y,M){let _=s[y.id];_===void 0&&(v(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));const P=M.program;n.updateUBOMapping(y,P);const x=t.render.frame;a[y.id]!==x&&(d(y),a[y.id]=x)}function h(y){const M=u();y.__bindingPointIndex=M;const _=i.createBuffer(),P=y.__size,x=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=s[y.id],_=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let x=0,w=_.length;x<w;x++){const E=Array.isArray(_[x])?_[x]:[_[x]];for(let b=0,S=E.length;b<S;b++){const R=E[b];if(p(R,x,b,P)===!0){const D=R.__offset,I=Array.isArray(R.value)?R.value:[R.value];let z=0;for(let H=0;H<I.length;H++){const V=I[H],B=f(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,D+z,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,z),z+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,M,_,P){const x=y.value,w=M+"_"+_;if(P[w]===void 0)return typeof x=="number"||typeof x=="boolean"?P[w]=x:P[w]=x.clone(),!0;{const E=P[w];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return P[w]=x,!0}else if(E.equals(x)===!1)return E.copy(x),!0}return!1}function v(y){const M=y.uniforms;let _=0;const P=16;for(let w=0,E=M.length;w<E;w++){const b=Array.isArray(M[w])?M[w]:[M[w]];for(let S=0,R=b.length;S<R;S++){const D=b[S],I=Array.isArray(D.value)?D.value:[D.value];for(let z=0,H=I.length;z<H;z++){const V=I[z],B=f(V),U=_%P,tt=U%B.boundary,J=U+tt;_+=tt,J!==0&&P-J<B.storage&&(_+=P-J),D.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=B.storage}}}const x=_%P;return x>0&&(_+=P-x),y.__size=_,y.__cache={},this}function f(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function g(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},a={}}return{bind:c,update:l,dispose:g}}class _m{constructor(t={}){const{canvas:e=ru(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const v=new Uint32Array(4),f=new Int32Array(4);let m=null,g=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this.toneMapping=li,this.toneMappingExposure=1;const _=this;let P=!1,x=0,w=0,E=null,b=-1,S=null;const R=new ye,D=new ye;let I=null;const z=new Rt(0);let H=0,V=e.width,B=e.height,U=1,tt=null,J=null;const lt=new ye(0,0,V,B),Pt=new ye(0,0,V,B);let ie=!1;const j=new xo;let it=!1,wt=!1;const ot=new ce,Ft=new ce,Ht=new L,Yt=new ye,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function Ae(){return E===null?U:1}let N=n;function Ge(A,F){return e.getContext(A,F)}try{const A={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ro}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),N===null){const F="webgl2";if(N=Ge(F,A),N===null)throw Ge(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ne,qt,Lt,ue,Bt,C,T,G,Z,et,$,Dt,ft,Mt,oe,st,bt,Gt,Wt,St,se,Qt,be,k;function ut(){ne=new wp(N),ne.init(),Qt=new cm(N,ne),qt=new xp(N,ne,t,Qt),Lt=new rm(N,ne),qt.reverseDepthBuffer&&d&&Lt.buffers.depth.setReversed(!0),ue=new Ap(N),Bt=new X0,C=new lm(N,ne,Lt,Bt,qt,Qt,ue),T=new yp(_),G=new Sp(_),Z=new Iu(N),be=new gp(N,Z),et=new Tp(N,Z,ue,be),$=new Cp(N,et,Z,ue),Wt=new Rp(N,qt,C),st=new _p(Bt),Dt=new W0(_,T,G,ne,qt,be,st),ft=new vm(_,Bt),Mt=new Y0,oe=new Q0(ne),Gt=new mp(_,T,G,Lt,$,p,c),bt=new sm(_,$,qt),k=new xm(N,ue,qt,Lt),St=new vp(N,ne,ue),se=new Ep(N,ne,ue),ue.programs=Dt.programs,_.capabilities=qt,_.extensions=ne,_.properties=Bt,_.renderLists=Mt,_.shadowMap=bt,_.state=Lt,_.info=ue}ut();const Y=new mm(_,N);this.xr=Y,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const A=ne.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ne.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(A){A!==void 0&&(U=A,this.setSize(V,B,!1))},this.getSize=function(A){return A.set(V,B)},this.setSize=function(A,F,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,B=F,e.width=Math.floor(A*U),e.height=Math.floor(F*U),W===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(V*U,B*U).floor()},this.setDrawingBufferSize=function(A,F,W){V=A,B=F,U=W,e.width=Math.floor(A*W),e.height=Math.floor(F*W),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(lt)},this.setViewport=function(A,F,W,X){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,F,W,X),Lt.viewport(R.copy(lt).multiplyScalar(U).round())},this.getScissor=function(A){return A.copy(Pt)},this.setScissor=function(A,F,W,X){A.isVector4?Pt.set(A.x,A.y,A.z,A.w):Pt.set(A,F,W,X),Lt.scissor(D.copy(Pt).multiplyScalar(U).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(A){Lt.setScissorTest(ie=A)},this.setOpaqueSort=function(A){tt=A},this.setTransparentSort=function(A){J=A},this.getClearColor=function(A){return A.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(A=!0,F=!0,W=!0){let X=0;if(A){let O=!1;if(E!==null){const at=E.texture.format;O=at===go||at===mo||at===po}if(O){const at=E.texture.type,mt=at===$n||at===Ti||at===Ls||at===Qi||at===ho||at===uo,Tt=Gt.getClearColor(),Et=Gt.getClearAlpha(),jt=Tt.r,$t=Tt.g,At=Tt.b;mt?(v[0]=jt,v[1]=$t,v[2]=At,v[3]=Et,N.clearBufferuiv(N.COLOR,0,v)):(f[0]=jt,f[1]=$t,f[2]=At,f[3]=Et,N.clearBufferiv(N.COLOR,0,f))}else X|=N.COLOR_BUFFER_BIT}F&&(X|=N.DEPTH_BUFFER_BIT),W&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Mt.dispose(),oe.dispose(),Bt.dispose(),T.dispose(),G.dispose(),$.dispose(),be.dispose(),k.dispose(),Dt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Do),Y.removeEventListener("sessionend",Io),ui.stop()};function Q(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const A=ue.autoReset,F=bt.enabled,W=bt.autoUpdate,X=bt.needsUpdate,O=bt.type;ut(),ue.autoReset=A,bt.enabled=F,bt.autoUpdate=W,bt.needsUpdate=X,bt.type=O}function pt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Kt(A){const F=A.target;F.removeEventListener("dispose",Kt),Re(F)}function Re(A){Ve(A),Bt.remove(A)}function Ve(A){const F=Bt.get(A).programs;F!==void 0&&(F.forEach(function(W){Dt.releaseProgram(W)}),A.isShaderMaterial&&Dt.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,W,X,O,at){F===null&&(F=he);const mt=O.isMesh&&O.matrixWorld.determinant()<0,Tt=oh(A,F,W,X,O);Lt.setMaterial(X,mt);let Et=W.index,jt=1;if(X.wireframe===!0){if(Et=et.getWireframeAttribute(W),Et===void 0)return;jt=2}const $t=W.drawRange,At=W.attributes.position;let de=$t.start*jt,Se=($t.start+$t.count)*jt;at!==null&&(de=Math.max(de,at.start*jt),Se=Math.min(Se,(at.start+at.count)*jt)),Et!==null?(de=Math.max(de,0),Se=Math.min(Se,Et.count)):At!=null&&(de=Math.max(de,0),Se=Math.min(Se,At.count));const Te=Se-de;if(Te<0||Te===1/0)return;be.setup(O,X,Tt,W,Et);let Qe,pe=St;if(Et!==null&&(Qe=Z.get(Et),pe=se,pe.setIndex(Qe)),O.isMesh)X.wireframe===!0?(Lt.setLineWidth(X.wireframeLinewidth*Ae()),pe.setMode(N.LINES)):pe.setMode(N.TRIANGLES);else if(O.isLine){let It=X.linewidth;It===void 0&&(It=1),Lt.setLineWidth(It*Ae()),O.isLineSegments?pe.setMode(N.LINES):O.isLineLoop?pe.setMode(N.LINE_LOOP):pe.setMode(N.LINE_STRIP)}else O.isPoints?pe.setMode(N.POINTS):O.isSprite&&pe.setMode(N.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)pe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))pe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const It=O._multiDrawStarts,Nn=O._multiDrawCounts,me=O._multiDrawCount,_n=Et?Z.get(Et).bytesPerElement:1,Ai=Bt.get(X).currentProgram.getUniforms();for(let an=0;an<me;an++)Ai.setValue(N,"_gl_DrawID",an),pe.render(It[an]/_n,Nn[an])}else if(O.isInstancedMesh)pe.renderInstances(de,Te,O.count);else if(W.isInstancedBufferGeometry){const It=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Nn=Math.min(W.instanceCount,It);pe.renderInstances(de,Te,Nn)}else pe.render(de,Te)};function ge(A,F,W){A.transparent===!0&&A.side===$e&&A.forceSinglePass===!1?(A.side=nn,A.needsUpdate=!0,Bs(A,F,W),A.side=ci,A.needsUpdate=!0,Bs(A,F,W),A.side=$e):Bs(A,F,W)}this.compile=function(A,F,W=null){W===null&&(W=A),g=oe.get(W),g.init(F),M.push(g),W.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(g.pushLight(O),O.castShadow&&g.pushShadow(O))}),A!==W&&A.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(g.pushLight(O),O.castShadow&&g.pushShadow(O))}),g.setupLights();const X=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const at=O.material;if(at)if(Array.isArray(at))for(let mt=0;mt<at.length;mt++){const Tt=at[mt];ge(Tt,W,O),X.add(Tt)}else ge(at,W,O),X.add(at)}),M.pop(),g=null,X},this.compileAsync=function(A,F,W=null){const X=this.compile(A,F,W);return new Promise(O=>{function at(){if(X.forEach(function(mt){Bt.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){O(A);return}setTimeout(at,10)}ne.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let xn=null;function kn(A){xn&&xn(A)}function Do(){ui.stop()}function Io(){ui.start()}const ui=new Fc;ui.setAnimationLoop(kn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(A){xn=A,Y.setAnimationLoop(A),A===null?ui.stop():ui.start()},Y.addEventListener("sessionstart",Do),Y.addEventListener("sessionend",Io),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,F,E),g=oe.get(A,M.length),g.init(F),M.push(g),Ft.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),j.setFromProjectionMatrix(Ft),wt=this.localClippingEnabled,it=st.init(this.clippingPlanes,wt),m=Mt.get(A,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){const at=_.xr.getDepthSensingMesh();at!==null&&Ca(at,F,-1/0,_.sortObjects)}Ca(A,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(tt,J),Xt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Xt&&Gt.addToRenderList(m,A),this.info.render.frame++,it===!0&&st.beginShadows();const W=g.state.shadowsArray;bt.render(W,A,F),it===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,O=m.transmissive;if(g.setupLights(),F.isArrayCamera){const at=F.cameras;if(O.length>0)for(let mt=0,Tt=at.length;mt<Tt;mt++){const Et=at[mt];ko(X,O,A,Et)}Xt&&Gt.render(A);for(let mt=0,Tt=at.length;mt<Tt;mt++){const Et=at[mt];Uo(m,A,Et,Et.viewport)}}else O.length>0&&ko(X,O,A,F),Xt&&Gt.render(A),Uo(m,A,F);E!==null&&(C.updateMultisampleRenderTarget(E),C.updateRenderTargetMipmap(E)),A.isScene===!0&&A.onAfterRender(_,A,F),be.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(g=M[M.length-1],it===!0&&st.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ca(A,F,W,X){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||j.intersectsSprite(A)){X&&Yt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ft);const mt=$.update(A),Tt=A.material;Tt.visible&&m.push(A,mt,Tt,W,Yt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||j.intersectsObject(A))){const mt=$.update(A),Tt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Yt.copy(A.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Yt.copy(mt.boundingSphere.center)),Yt.applyMatrix4(A.matrixWorld).applyMatrix4(Ft)),Array.isArray(Tt)){const Et=mt.groups;for(let jt=0,$t=Et.length;jt<$t;jt++){const At=Et[jt],de=Tt[At.materialIndex];de&&de.visible&&m.push(A,mt,de,W,Yt.z,At)}}else Tt.visible&&m.push(A,mt,Tt,W,Yt.z,null)}}const at=A.children;for(let mt=0,Tt=at.length;mt<Tt;mt++)Ca(at[mt],F,W,X)}function Uo(A,F,W,X){const O=A.opaque,at=A.transmissive,mt=A.transparent;g.setupLightsView(W),it===!0&&st.setGlobalState(_.clippingPlanes,W),X&&Lt.viewport(R.copy(X)),O.length>0&&Os(O,F,W),at.length>0&&Os(at,F,W),mt.length>0&&Os(mt,F,W),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function ko(A,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[X.id]===void 0&&(g.state.transmissionRenderTarget[X.id]=new Rn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Yn:$n,minFilter:oi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const at=g.state.transmissionRenderTarget[X.id],mt=X.viewport||R;at.setSize(mt.z,mt.w);const Tt=_.getRenderTarget();_.setRenderTarget(at),_.getClearColor(z),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),Xt&&Gt.render(W);const Et=_.toneMapping;_.toneMapping=li;const jt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),g.setupLightsView(X),it===!0&&st.setGlobalState(_.clippingPlanes,X),Os(A,W,X),C.updateMultisampleRenderTarget(at),C.updateRenderTargetMipmap(at),ne.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let At=0,de=F.length;At<de;At++){const Se=F[At],Te=Se.object,Qe=Se.geometry,pe=Se.material,It=Se.group;if(pe.side===$e&&Te.layers.test(X.layers)){const Nn=pe.side;pe.side=nn,pe.needsUpdate=!0,No(Te,W,X,Qe,pe,It),pe.side=Nn,pe.needsUpdate=!0,$t=!0}}$t===!0&&(C.updateMultisampleRenderTarget(at),C.updateRenderTargetMipmap(at))}_.setRenderTarget(Tt),_.setClearColor(z,H),jt!==void 0&&(X.viewport=jt),_.toneMapping=Et}function Os(A,F,W){const X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,at=A.length;O<at;O++){const mt=A[O],Tt=mt.object,Et=mt.geometry,jt=X===null?mt.material:X,$t=mt.group;Tt.layers.test(W.layers)&&No(Tt,F,W,Et,jt,$t)}}function No(A,F,W,X,O,at){A.onBeforeRender(_,F,W,X,O,at),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(_,F,W,X,A,at),O.transparent===!0&&O.side===$e&&O.forceSinglePass===!1?(O.side=nn,O.needsUpdate=!0,_.renderBufferDirect(W,F,X,O,A,at),O.side=ci,O.needsUpdate=!0,_.renderBufferDirect(W,F,X,O,A,at),O.side=$e):_.renderBufferDirect(W,F,X,O,A,at),A.onAfterRender(_,F,W,X,O,at)}function Bs(A,F,W){F.isScene!==!0&&(F=he);const X=Bt.get(A),O=g.state.lights,at=g.state.shadowsArray,mt=O.state.version,Tt=Dt.getParameters(A,O.state,at,F,W),Et=Dt.getProgramCacheKey(Tt);let jt=X.programs;X.environment=A.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(A.isMeshStandardMaterial?G:T).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,jt===void 0&&(A.addEventListener("dispose",Kt),jt=new Map,X.programs=jt);let $t=jt.get(Et);if($t!==void 0){if(X.currentProgram===$t&&X.lightsStateVersion===mt)return Oo(A,Tt),$t}else Tt.uniforms=Dt.getUniforms(A),A.onBeforeCompile(Tt,_),$t=Dt.acquireProgram(Tt,Et),jt.set(Et,$t),X.uniforms=Tt.uniforms;const At=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(At.clippingPlanes=st.uniform),Oo(A,Tt),X.needsLights=ch(A),X.lightsStateVersion=mt,X.needsLights&&(At.ambientLightColor.value=O.state.ambient,At.lightProbe.value=O.state.probe,At.directionalLights.value=O.state.directional,At.directionalLightShadows.value=O.state.directionalShadow,At.spotLights.value=O.state.spot,At.spotLightShadows.value=O.state.spotShadow,At.rectAreaLights.value=O.state.rectArea,At.ltc_1.value=O.state.rectAreaLTC1,At.ltc_2.value=O.state.rectAreaLTC2,At.pointLights.value=O.state.point,At.pointLightShadows.value=O.state.pointShadow,At.hemisphereLights.value=O.state.hemi,At.directionalShadowMap.value=O.state.directionalShadowMap,At.directionalShadowMatrix.value=O.state.directionalShadowMatrix,At.spotShadowMap.value=O.state.spotShadowMap,At.spotLightMatrix.value=O.state.spotLightMatrix,At.spotLightMap.value=O.state.spotLightMap,At.pointShadowMap.value=O.state.pointShadowMap,At.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=$t,X.uniformsList=null,$t}function Fo(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=va.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Oo(A,F){const W=Bt.get(A);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function oh(A,F,W,X,O){F.isScene!==!0&&(F=he),C.resetTextureUnits();const at=F.fog,mt=X.isMeshStandardMaterial?F.environment:null,Tt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:os,Et=(X.isMeshStandardMaterial?G:T).get(X.envMap||mt),jt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$t=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),At=!!W.morphAttributes.position,de=!!W.morphAttributes.normal,Se=!!W.morphAttributes.color;let Te=li;X.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Te=_.toneMapping);const Qe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pe=Qe!==void 0?Qe.length:0,It=Bt.get(X),Nn=g.state.lights;if(it===!0&&(wt===!0||A!==S)){const fn=A===S&&X.id===b;st.setState(X,A,fn)}let me=!1;X.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Nn.state.version||It.outputColorSpace!==Tt||O.isBatchedMesh&&It.batching===!1||!O.isBatchedMesh&&It.batching===!0||O.isBatchedMesh&&It.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&It.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&It.instancing===!1||!O.isInstancedMesh&&It.instancing===!0||O.isSkinnedMesh&&It.skinning===!1||!O.isSkinnedMesh&&It.skinning===!0||O.isInstancedMesh&&It.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&It.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&It.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&It.instancingMorph===!1&&O.morphTexture!==null||It.envMap!==Et||X.fog===!0&&It.fog!==at||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==st.numPlanes||It.numIntersection!==st.numIntersection)||It.vertexAlphas!==jt||It.vertexTangents!==$t||It.morphTargets!==At||It.morphNormals!==de||It.morphColors!==Se||It.toneMapping!==Te||It.morphTargetsCount!==pe)&&(me=!0):(me=!0,It.__version=X.version);let _n=It.currentProgram;me===!0&&(_n=Bs(X,F,O));let Ai=!1,an=!1,fs=!1;const Ee=_n.getUniforms(),Cn=It.uniforms;if(Lt.useProgram(_n.program)&&(Ai=!0,an=!0,fs=!0),X.id!==b&&(b=X.id,an=!0),Ai||S!==A){Lt.buffers.depth.getReversed()?(ot.copy(A.projectionMatrix),lu(ot),cu(ot),Ee.setValue(N,"projectionMatrix",ot)):Ee.setValue(N,"projectionMatrix",A.projectionMatrix),Ee.setValue(N,"viewMatrix",A.matrixWorldInverse);const Zn=Ee.map.cameraPosition;Zn!==void 0&&Zn.setValue(N,Ht.setFromMatrixPosition(A.matrixWorld)),qt.logarithmicDepthBuffer&&Ee.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ee.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,an=!0,fs=!0)}if(O.isSkinnedMesh){Ee.setOptional(N,O,"bindMatrix"),Ee.setOptional(N,O,"bindMatrixInverse");const fn=O.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ee.setValue(N,"boneTexture",fn.boneTexture,C))}O.isBatchedMesh&&(Ee.setOptional(N,O,"batchingTexture"),Ee.setValue(N,"batchingTexture",O._matricesTexture,C),Ee.setOptional(N,O,"batchingIdTexture"),Ee.setValue(N,"batchingIdTexture",O._indirectTexture,C),Ee.setOptional(N,O,"batchingColorTexture"),O._colorsTexture!==null&&Ee.setValue(N,"batchingColorTexture",O._colorsTexture,C));const ps=W.morphAttributes;if((ps.position!==void 0||ps.normal!==void 0||ps.color!==void 0)&&Wt.update(O,W,_n),(an||It.receiveShadow!==O.receiveShadow)&&(It.receiveShadow=O.receiveShadow,Ee.setValue(N,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Cn.envMap.value=Et,Cn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Cn.envMapIntensity.value=F.environmentIntensity),an&&(Ee.setValue(N,"toneMappingExposure",_.toneMappingExposure),It.needsLights&&lh(Cn,fs),at&&X.fog===!0&&ft.refreshFogUniforms(Cn,at),ft.refreshMaterialUniforms(Cn,X,U,B,g.state.transmissionRenderTarget[A.id]),va.upload(N,Fo(It),Cn,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(va.upload(N,Fo(It),Cn,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ee.setValue(N,"center",O.center),Ee.setValue(N,"modelViewMatrix",O.modelViewMatrix),Ee.setValue(N,"normalMatrix",O.normalMatrix),Ee.setValue(N,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const fn=X.uniformsGroups;for(let Zn=0,Qn=fn.length;Zn<Qn;Zn++){const Bo=fn[Zn];k.update(Bo,_n),k.bind(Bo,_n)}}return _n}function lh(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function ch(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(A,F,W){Bt.get(A.texture).__webglTexture=F,Bt.get(A.depthTexture).__webglTexture=W;const X=Bt.get(A);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){const W=Bt.get(A);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,W=0){E=A,x=F,w=W;let X=!0,O=null,at=!1,mt=!1;if(A){const Et=Bt.get(A);if(Et.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(Et.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(Et.__hasExternalTextures)C.rebindTextures(A,Bt.get(A.texture).__webglTexture,Bt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const At=A.depthTexture;if(Et.__boundDepthTexture!==At){if(At!==null&&Bt.has(At)&&(A.width!==At.image.width||A.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const jt=A.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(mt=!0);const $t=Bt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($t[F])?O=$t[F][W]:O=$t[F],at=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?O=Bt.get(A).__webglMultisampledFramebuffer:Array.isArray($t)?O=$t[W]:O=$t,R.copy(A.viewport),D.copy(A.scissor),I=A.scissorTest}else R.copy(lt).multiplyScalar(U).floor(),D.copy(Pt).multiplyScalar(U).floor(),I=ie;if(Lt.bindFramebuffer(N.FRAMEBUFFER,O)&&X&&Lt.drawBuffers(A,O),Lt.viewport(R),Lt.scissor(D),Lt.setScissorTest(I),at){const Et=Bt.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,Et.__webglTexture,W)}else if(mt){const Et=Bt.get(A.texture),jt=F||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Et.__webglTexture,W||0,jt)}b=-1},this.readRenderTargetPixels=function(A,F,W,X,O,at,mt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&mt!==void 0&&(Tt=Tt[mt]),Tt){Lt.bindFramebuffer(N.FRAMEBUFFER,Tt);try{const Et=A.texture,jt=Et.format,$t=Et.type;if(!qt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-X&&W>=0&&W<=A.height-O&&N.readPixels(F,W,X,O,Qt.convert(jt),Qt.convert($t),at)}finally{const Et=E!==null?Bt.get(E).__webglFramebuffer:null;Lt.bindFramebuffer(N.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(A,F,W,X,O,at,mt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&mt!==void 0&&(Tt=Tt[mt]),Tt){const Et=A.texture,jt=Et.format,$t=Et.type;if(!qt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-X&&W>=0&&W<=A.height-O){Lt.bindFramebuffer(N.FRAMEBUFFER,Tt);const At=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,At),N.bufferData(N.PIXEL_PACK_BUFFER,at.byteLength,N.STREAM_READ),N.readPixels(F,W,X,O,Qt.convert(jt),Qt.convert($t),0);const de=E!==null?Bt.get(E).__webglFramebuffer:null;Lt.bindFramebuffer(N.FRAMEBUFFER,de);const Se=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ou(N,Se,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,At),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,at),N.deleteBuffer(At),N.deleteSync(Se),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,F=null,W=0){A.isTexture!==!0&&(bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);const X=Math.pow(2,-W),O=Math.floor(A.image.width*X),at=Math.floor(A.image.height*X),mt=F!==null?F.x:0,Tt=F!==null?F.y:0;C.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,mt,Tt,O,at),Lt.unbindTexture()},this.copyTextureToTexture=function(A,F,W=null,X=null,O=0){A.isTexture!==!0&&(bs("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1],F=arguments[2],O=arguments[3]||0,W=null);let at,mt,Tt,Et,jt,$t,At,de,Se;const Te=A.isCompressedTexture?A.mipmaps[O]:A.image;W!==null?(at=W.max.x-W.min.x,mt=W.max.y-W.min.y,Tt=W.isBox3?W.max.z-W.min.z:1,Et=W.min.x,jt=W.min.y,$t=W.isBox3?W.min.z:0):(at=Te.width,mt=Te.height,Tt=Te.depth||1,Et=0,jt=0,$t=0),X!==null?(At=X.x,de=X.y,Se=X.z):(At=0,de=0,Se=0);const Qe=Qt.convert(F.format),pe=Qt.convert(F.type);let It;F.isData3DTexture?(C.setTexture3D(F,0),It=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),It=N.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),It=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);const Nn=N.getParameter(N.UNPACK_ROW_LENGTH),me=N.getParameter(N.UNPACK_IMAGE_HEIGHT),_n=N.getParameter(N.UNPACK_SKIP_PIXELS),Ai=N.getParameter(N.UNPACK_SKIP_ROWS),an=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Te.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Te.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Et),N.pixelStorei(N.UNPACK_SKIP_ROWS,jt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,$t);const fs=A.isDataArrayTexture||A.isData3DTexture,Ee=F.isDataArrayTexture||F.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Cn=Bt.get(A),ps=Bt.get(F),fn=Bt.get(Cn.__renderTarget),Zn=Bt.get(ps.__renderTarget);Lt.bindFramebuffer(N.READ_FRAMEBUFFER,fn.__webglFramebuffer),Lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Qn=0;Qn<Tt;Qn++)fs&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bt.get(A).__webglTexture,O,$t+Qn),A.isDepthTexture?(Ee&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bt.get(F).__webglTexture,O,Se+Qn),N.blitFramebuffer(Et,jt,at,mt,At,de,at,mt,N.DEPTH_BUFFER_BIT,N.NEAREST)):Ee?N.copyTexSubImage3D(It,O,At,de,Se+Qn,Et,jt,at,mt):N.copyTexSubImage2D(It,O,At,de,Se+Qn,Et,jt,at,mt);Lt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ee?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(It,O,At,de,Se,at,mt,Tt,Qe,pe,Te.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(It,O,At,de,Se,at,mt,Tt,Qe,Te.data):N.texSubImage3D(It,O,At,de,Se,at,mt,Tt,Qe,pe,Te):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,O,At,de,at,mt,Qe,pe,Te.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,O,At,de,Te.width,Te.height,Qe,Te.data):N.texSubImage2D(N.TEXTURE_2D,O,At,de,at,mt,Qe,pe,Te);N.pixelStorei(N.UNPACK_ROW_LENGTH,Nn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,me),N.pixelStorei(N.UNPACK_SKIP_PIXELS,_n),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ai),N.pixelStorei(N.UNPACK_SKIP_IMAGES,an),O===0&&F.generateMipmaps&&N.generateMipmap(It),Lt.unbindTexture()},this.copyTextureToTexture3D=function(A,F,W=null,X=null,O=0){return A.isTexture!==!0&&(bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,A=arguments[2],F=arguments[3],O=arguments[4]||0),bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,F,W,X,O)},this.initRenderTarget=function(A){Bt.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),Lt.unbindTexture()},this.resetState=function(){x=0,w=0,E=null,Lt.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}class Ra{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new Ra(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Vc extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ym extends je{constructor(t=null,e=1,n=1,s,a,r,o,c,l=un,h=un,u,d){super(null,r,o,c,l,h,s,a,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ki extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Gi=new ce,Bl=new ce,oa=[],zl=new Ei,Mm=new ce,_s=new yt,ys=new Ns;class Us extends yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gi),zl.copy(t.boundingBox).applyMatrix4(Gi),this.boundingBox.union(zl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gi),ys.copy(t.boundingSphere).applyMatrix4(Gi),this.boundingSphere.union(ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(n),t.ray.intersectsSphere(ys)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Gi),Bl.multiplyMatrices(n,Gi),_s.matrixWorld=Bl,_s.raycast(t,oa);for(let r=0,o=oa.length;r<o;r++){const c=oa[r];c.instanceId=a,c.object=this,e.push(c)}oa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ym(new Float32Array(s*this.count),s,this.count,fo,In));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=s*t;a[c]=o,a.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Wc extends je{constructor(t,e,n,s,a,r,o,c,l){super(t,e,n,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(s),e.push(a),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(a-1);const h=n[s],d=n[s+1]-h,p=(r-h)/d;return(s+p)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),c=e||(r.isVector2?new rt:new L);return c.copy(o).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],a=[],r=[],o=new L,c=new ce;for(let p=0;p<=t;p++){const v=p/t;s[p]=this.getTangentAt(v,new L)}a[0]=new L,r[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let p=1;p<=t;p++){if(a[p]=a[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Oe(s[p-1].dot(s[p]),-1,1));a[p].applyMatrix4(c.makeRotationAxis(o,v))}r[p].crossVectors(s[p],a[p])}if(e===!0){let p=Math.acos(Oe(a[0].dot(a[t]),-1,1));p/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(p=-p);for(let v=1;v<=t;v++)a[v].applyMatrix4(c.makeRotationAxis(s[v],p*v)),r[v].crossVectors(s[v],a[v])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Mo extends Un{constructor(t=0,e=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new rt){const n=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+t*a;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class bm extends Mo{constructor(t,e,n,s,a,r){super(t,e,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function bo(){let i=0,t=0,e=0,n=0;function s(a,r,o,c){i=a,t=o,e=-3*a+3*r-2*o-c,n=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,h,u){let d=(r-a)/l-(o-a)/(l+h)+(o-r)/h,p=(o-r)/h-(c-r)/(h+u)+(c-o)/u;d*=h,p*=h,s(r,o,d,p)},calc:function(a){const r=a*a,o=r*a;return i+t*a+e*r+n*o}}}const la=new L,ar=new bo,rr=new bo,or=new bo;class Xc extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%a]:(la.subVectors(s[0],s[1]).add(s[0]),l=la);const u=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(la.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=la),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);f<1e-4&&(f=1),v<1e-4&&(v=f),m<1e-4&&(m=f),ar.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,v,f,m),rr.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,v,f,m),or.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,v,f,m)}else this.curveType==="catmullrom"&&(ar.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),rr.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),or.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(ar.calc(c),rr.calc(c),or.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hl(i,t,e,n,s){const a=(n-t)*.5,r=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+a+r)*c+(-3*e+3*n-2*a-r)*o+a*i+e}function Sm(i,t){const e=1-i;return e*e*t}function wm(i,t){return 2*(1-i)*i*t}function Tm(i,t){return i*i*t}function As(i,t,e,n){return Sm(i,t)+wm(i,e)+Tm(i,n)}function Em(i,t){const e=1-i;return e*e*e*t}function Am(i,t){const e=1-i;return 3*e*e*i*t}function Rm(i,t){return 3*(1-i)*i*i*t}function Cm(i,t){return i*i*i*t}function Rs(i,t,e,n,s){return Em(i,t)+Am(i,e)+Rm(i,n)+Cm(i,s)}class jc extends Un{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Rs(t,s.x,a.x,r.x,o.x),Rs(t,s.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pm extends Un{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Rs(t,s.x,a.x,r.x,o.x),Rs(t,s.y,a.y,r.y,o.y),Rs(t,s.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yc extends Un{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lm extends Un{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qc extends Un{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(As(t,s.x,a.x,r.x),As(t,s.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kc extends Un{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(As(t,s.x,a.x,r.x),As(t,s.y,a.y,r.y),As(t,s.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $c extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(Hl(o,c.x,l.x,h.x,u.x),Hl(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new rt().fromArray(s))}return this}}var eo=Object.freeze({__proto__:null,ArcCurve:bm,CatmullRomCurve3:Xc,CubicBezierCurve:jc,CubicBezierCurve3:Pm,EllipseCurve:Mo,LineCurve:Yc,LineCurve3:Lm,QuadraticBezierCurve:qc,QuadraticBezierCurve3:Kc,SplineCurve:$c});class Dm extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=n){const r=s[a]-n,o=this.curves[a],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new eo[s.type]().fromJSON(s))}return this}}class Im extends Dm{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Yc(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const a=new qc(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,a,r){const o=new jc(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new $c(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,a,r){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,a,r),this}absarc(t,e,n,s,a,r){return this.absellipse(t,e,n,n,s,a,r),this}ellipse(t,e,n,s,a,r,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,a,r,o,c),this}absellipse(t,e,n,s,a,r,o,c){const l=new Mo(t,e,n,s,a,r,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class So extends ze{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Oe(s,0,Math.PI*2);const a=[],r=[],o=[],c=[],l=[],h=1/e,u=new L,d=new rt,p=new L,v=new L,f=new L;let m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,p.x=g*1,p.y=-m,p.z=g*0,f.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(f.x,f.y,f.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,p.x=g*1,p.y=-m,p.z=g*0,v.copy(p),p.x+=f.x,p.y+=f.y,p.z+=f.z,p.normalize(),c.push(p.x,p.y,p.z),f.copy(v)}for(let y=0;y<=e;y++){const M=n+y*h*s,_=Math.sin(M),P=Math.cos(M);for(let x=0;x<=t.length-1;x++){u.x=t[x].x*_,u.y=t[x].y,u.z=t[x].x*P,r.push(u.x,u.y,u.z),d.x=y/e,d.y=x/(t.length-1),o.push(d.x,d.y);const w=c[3*x+0]*_,E=c[3*x+1],b=c[3*x+0]*P;l.push(w,E,b)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const _=M+y*t.length,P=_,x=_+t.length,w=_+t.length+1,E=_+1;a.push(P,x,E),a.push(w,E,x)}this.setIndex(a),this.setAttribute("position",new re(r,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new So(t.points,t.segments,t.phiStart,t.phiLength)}}class wo extends So{constructor(t=1,e=1,n=4,s=8){const a=new Im;a.absarc(0,-e/2,t,Math.PI*1.5,0),a.absarc(0,e/2,t,0,Math.PI*.5),super(a.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new wo(t.radius,t.length,t.capSegments,t.radialSegments)}}class An extends ze{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],d=[],p=[];let v=0;const f=[],m=n/2;let g=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(p,2));function y(){const _=new L,P=new L;let x=0;const w=(e-t)/n;for(let E=0;E<=a;E++){const b=[],S=E/a,R=S*(e-t)+t;for(let D=0;D<=s;D++){const I=D/s,z=I*c+o,H=Math.sin(z),V=Math.cos(z);P.x=R*H,P.y=-S*n+m,P.z=R*V,u.push(P.x,P.y,P.z),_.set(H,w,V).normalize(),d.push(_.x,_.y,_.z),p.push(I,1-S),b.push(v++)}f.push(b)}for(let E=0;E<s;E++)for(let b=0;b<a;b++){const S=f[b][E],R=f[b+1][E],D=f[b+1][E+1],I=f[b][E+1];(t>0||b!==0)&&(h.push(S,R,I),x+=3),(e>0||b!==a-1)&&(h.push(R,D,I),x+=3)}l.addGroup(g,x,0),g+=x}function M(_){const P=v,x=new rt,w=new L;let E=0;const b=_===!0?t:e,S=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),v++;const R=v;for(let D=0;D<=s;D++){const z=D/s*c+o,H=Math.cos(z),V=Math.sin(z);w.x=b*V,w.y=m*S,w.z=b*H,u.push(w.x,w.y,w.z),d.push(0,S,0),x.x=H*.5+.5,x.y=V*.5*S+.5,p.push(x.x,x.y),v++}for(let D=0;D<s;D++){const I=P+D,z=R+D;_===!0?h.push(z,z+1,I):h.push(z+1,z,I),E+=3}l.addGroup(g,E,_===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ns extends An{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new ns(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class To extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],r=[];o(s),l(n),h(),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(a.slice(),3)),this.setAttribute("uv",new re(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new L,_=new L,P=new L;for(let x=0;x<e.length;x+=3)p(e[x+0],M),p(e[x+1],_),p(e[x+2],P),c(M,_,P,y)}function c(y,M,_,P){const x=P+1,w=[];for(let E=0;E<=x;E++){w[E]=[];const b=y.clone().lerp(_,E/x),S=M.clone().lerp(_,E/x),R=x-E;for(let D=0;D<=R;D++)D===0&&E===x?w[E][D]=b:w[E][D]=b.clone().lerp(S,D/R)}for(let E=0;E<x;E++)for(let b=0;b<2*(x-E)-1;b++){const S=Math.floor(b/2);b%2===0?(d(w[E][S+1]),d(w[E+1][S]),d(w[E][S])):(d(w[E][S+1]),d(w[E+1][S+1]),d(w[E+1][S]))}}function l(y){const M=new L;for(let _=0;_<a.length;_+=3)M.x=a[_+0],M.y=a[_+1],M.z=a[_+2],M.normalize().multiplyScalar(y),a[_+0]=M.x,a[_+1]=M.y,a[_+2]=M.z}function h(){const y=new L;for(let M=0;M<a.length;M+=3){y.x=a[M+0],y.y=a[M+1],y.z=a[M+2];const _=m(y)/2/Math.PI+.5,P=g(y)/Math.PI+.5;r.push(_,1-P)}v(),u()}function u(){for(let y=0;y<r.length;y+=6){const M=r[y+0],_=r[y+2],P=r[y+4],x=Math.max(M,_,P),w=Math.min(M,_,P);x>.9&&w<.1&&(M<.2&&(r[y+0]+=1),_<.2&&(r[y+2]+=1),P<.2&&(r[y+4]+=1))}}function d(y){a.push(y.x,y.y,y.z)}function p(y,M){const _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function v(){const y=new L,M=new L,_=new L,P=new L,x=new rt,w=new rt,E=new rt;for(let b=0,S=0;b<a.length;b+=9,S+=6){y.set(a[b+0],a[b+1],a[b+2]),M.set(a[b+3],a[b+4],a[b+5]),_.set(a[b+6],a[b+7],a[b+8]),x.set(r[S+0],r[S+1]),w.set(r[S+2],r[S+3]),E.set(r[S+4],r[S+5]),P.copy(y).add(M).add(_).divideScalar(3);const R=m(P);f(x,S+0,y,R),f(w,S+2,M,R),f(E,S+4,_,R)}}function f(y,M,_,P){P<0&&y.x===1&&(r[M]=y.x-1),_.x===0&&_.z===0&&(r[M]=P/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new To(t.vertices,t.indices,t.radius,t.details)}}class Eo extends To{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Eo(t.radius,t.detail)}}class Ao extends ze{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,p=new L,v=new rt;for(let f=0;f<=s;f++){for(let m=0;m<=n;m++){const g=a+m/n*r;p.x=u*Math.cos(g),p.y=u*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),v.x=(p.x/e+1)/2,v.y=(p.y/e+1)/2,h.push(v.x,v.y)}u+=d}for(let f=0;f<s;f++){const m=f*(n+1);for(let g=0;g<n;g++){const y=g+m,M=y,_=y+n+1,P=y+n+2,x=y+1;o.push(M,_,x),o.push(_,P,x)}}this.setIndex(o),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ao(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Je extends ze{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],u=new L,d=new L,p=[],v=[],f=[],m=[];for(let g=0;g<=n;g++){const y=[],M=g/n;let _=0;g===0&&r===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){const x=P/e;u.x=-t*Math.cos(s+x*a)*Math.sin(r+M*o),u.y=t*Math.cos(r+M*o),u.z=t*Math.sin(s+x*a)*Math.sin(r+M*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),f.push(d.x,d.y,d.z),m.push(x+_,1-M),y.push(l++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){const M=h[g][y+1],_=h[g][y],P=h[g+1][y],x=h[g+1][y+1];(g!==0||r>0)&&p.push(M,_,x),(g!==n-1||c<Math.PI)&&p.push(_,P,x)}this.setIndex(p),this.setAttribute("position",new re(v,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wi extends ze{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const r=[],o=[],c=[],l=[],h=new L,u=new L,d=new L;for(let p=0;p<=n;p++)for(let v=0;v<=s;v++){const f=v/s*a,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(f),u.y=(t+e*Math.cos(m))*Math.sin(f),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(f),h.y=t*Math.sin(f),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(v/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=s;v++){const f=(s+1)*p+v-1,m=(s+1)*(p-1)+v-1,g=(s+1)*(p-1)+v,y=(s+1)*p+v;r.push(f,m,y),r.push(m,g,y)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ro extends ze{constructor(t=new Kc(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new L,c=new L,l=new rt;let h=new L;const u=[],d=[],p=[],v=[];f(),this.setIndex(v),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(p,2));function f(){for(let M=0;M<e;M++)m(M);m(a===!1?e:0),y(),g()}function m(M){h=t.getPointAt(M/e,h);const _=r.normals[M],P=r.binormals[M];for(let x=0;x<=s;x++){const w=x/s*Math.PI*2,E=Math.sin(w),b=-Math.cos(w);c.x=b*_.x+E*P.x,c.y=b*_.y+E*P.y,c.z=b*_.z+E*P.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){const P=(s+1)*(M-1)+(_-1),x=(s+1)*M+(_-1),w=(s+1)*M+_,E=(s+1)*(M-1)+_;v.push(P,x,E),v.push(x,w,E)}}function y(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)l.x=M/e,l.y=_/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ro(new eo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Um extends Le{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class we extends Fs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Co extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Jc extends Co{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const lr=new ce,Gl=new L,Vl=new L;class Zc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xo,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gl),Vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vl),e.updateMatrixWorld(),lr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Wl=new ce,Ms=new L,cr=new L;class km extends Zc{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Ms.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ms),cr.copy(n.position),cr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(cr),n.updateMatrixWorld(),s.makeTranslation(-Ms.x,-Ms.y,-Ms.z),Wl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wl)}}class Qc extends Co{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new km}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Nm extends Zc{constructor(){super(new _o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ma extends Co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Nm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Fm extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Om{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Xl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Xl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Xl(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ro}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ro);const th={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class us{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Bm=new _o(-1,1,1,-1,0,1);class zm extends ze{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}}const Hm=new zm;class Po{constructor(t){this._mesh=new yt(Hm,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Bm)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Gm extends us{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Is.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Po(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class jl extends us{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class Vm extends us{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Wm{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gm(th),this.copyPass.material.blending=jn,this.clock=new Om}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,a=this.passes.length;s<a;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}jl!==void 0&&(r instanceof jl?n=!0:r instanceof Vm&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Xm extends us{constructor(t,e,n=null,s=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Rt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const jm={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Rt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class is extends us{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new Rt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(a,r,{type:Yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Rn(a,r,{type:Yn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new Rn(a,r,{type:Yn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),a=Math.round(a/2),r=Math.round(r/2)}const o=jm;this.highPassUniforms=Is.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new rt(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=th;this.copyUniforms=Is.clone(h.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Kn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Rt,this.oldClearAlpha=1,this.basic=new _e,this.fsQuad=new Po(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,s),this.renderTargetsVertical[a].setSize(n,s),this.separableBlurMaterials[a].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=is.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=is.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}is.BlurDirectionX=new rt(1,0);is.BlurDirectionY=new rt(0,1);const Ym={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class qm extends us{constructor(){super();const t=Ym;this.uniforms=Is.clone(t.uniforms),this.material=new Um({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Po(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===uc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===lo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const eh="taht-istanbul-settings-v1";function Km(){return/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&window.innerWidth<1400?1:2}const ht={quality:Km(),fps:60,dynamicRes:!0,music:.55,sfx:.8,voices:!0,devMode:new URLSearchParams(location.search).has("dev"),shake:!0,username:"",selectedChar:"riza",costume:0};try{Object.assign(ht,JSON.parse(localStorage.getItem(eh)||"{}"))}catch{}new URLSearchParams(location.search).has("dev")&&(ht.devMode=!0);const Yl=new URLSearchParams(location.search).get("q");Yl!==null&&(ht.quality=Math.max(0,Math.min(3,+Yl)));function Vi(){try{localStorage.setItem(eh,JSON.stringify(ht))}catch{}}const $m=["Düşük","Orta","Yüksek","Ultra"],hr=()=>"ontouchstart"in window||navigator.maxTouchPoints>0;class Jm{constructor(t){this.canvas=t,this.composer=null,this.bloom=null,this.renderPass=null,this.scale=1,this.maxScale=1,this.frameTimes=[],this.lastAdjust=0,this.gl=new _m({canvas:t,antialias:ht.quality>=2,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.gl.outputColorSpace=Ke,this.gl.toneMapping=lo,this.gl.toneMappingExposure=.95,this.gl.shadowMap.enabled=ht.quality>=1,this.gl.shadowMap.type=ht.quality>=2?lc:oo,this.applyQuality()}applyQuality(){const t=window.devicePixelRatio||1,e=[1,1.5,2,2.5];this.maxScale=Math.min(t,e[ht.quality]),ht.quality===0&&(this.maxScale=Math.min(t,.85)),this.scale=this.maxScale,this.gl.shadowMap.enabled=ht.quality>=1,this.resize()}setupComposer(t,e){if(this.composer?.dispose(),this.composer=null,this.bloom=null,ht.quality<2)return;const n=this.gl.getSize(new rt);this.composer=new Wm(this.gl),this.renderPass=new Xm(t,e),this.composer.addPass(this.renderPass),this.bloom=new is(new rt(n.x/2,n.y/2),ht.quality>=3?.55:.45,.45,.92),this.composer.addPass(this.bloom),this.composer.addPass(new qm),this.composer.setPixelRatio(this.scale),this.composer.setSize(n.x,n.y)}resize(){const t=window.innerWidth,e=window.innerHeight;this.gl.setPixelRatio(this.scale),this.gl.setSize(t,e,!1),this.composer&&(this.composer.setPixelRatio(this.scale),this.composer.setSize(t,e))}trackFrame(t,e){if(!ht.dynamicRes||(this.frameTimes.push(t),this.frameTimes.length>40&&this.frameTimes.shift(),e-this.lastAdjust<1500||this.frameTimes.length<40))return;const n=this.frameTimes.reduce((r,o)=>r+o,0)/this.frameTimes.length,s=1e3/ht.fps;let a=this.scale;n>s*1.25?a=Math.max(.5,this.scale*.85):n<s*.8&&this.scale<this.maxScale&&(a=Math.min(this.maxScale,this.scale*1.1)),Math.abs(a-this.scale)>.02&&(this.scale=a,this.resize(),this.lastAdjust=e,this.frameTimes.length=0)}render(t,e){this.composer?(this.renderPass&&(this.renderPass.scene=t,this.renderPass.camera=e),this.composer.render()):this.gl.render(t,e)}}class Zm{constructor(t){this.hemi=new Jc(9074896,3811384,1.1),t.add(this.hemi),this.sun=new Ma(16758928,2),this.sun.position.set(-30,60,50),this.sun.castShadow=ht.quality>=1;const e=[512,1024,2048,4096][ht.quality];this.sun.shadow.mapSize.set(e,e),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,t.add(this.sun,this.sun.target),this.rim=new Ma(16740512,.9),this.rim.position.set(40,20,-40),t.add(this.rim)}follow(t,e,n,s){const a=this.sun;a.target.position.set(t,e,0),a.position.set(t-30,e+55,55);const r=a.shadow.camera,o=Math.max(n,s)*1.25+4;r.left=-o,r.right=o,r.top=o,r.bottom=-o,r.near=1,r.far=200,r.updateProjectionMatrix()}}class ds{constructor(t=12345){this.s=t>>>0||1}next(){let t=this.s+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)]}chance(t){return this.next()<t}}const Be=(i,t,e)=>i<t?t:i>e?e:i,Xi=(i,t,e)=>i+(t-i)*e,ur=(i,t,e,n)=>Xi(i,t,1-Math.exp(-e*n));class Qm{constructor(){this.ctx=null,this.jet=null,this.windBed=null,this.mode="off",this.nextNote=0,this.step=0,this.bar=0,this.timer=null,this.rng=new ds(99),this.melody=[],this.paused=!1,this.voices=[]}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.connect(e.destination);const n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,n.connect(this.master),this.sfxBus=e.createGain(),this.sfxBus.connect(n),this.musicBus=e.createGain(),this.musicBus.connect(n),this.noiseBuf=e.createBuffer(1,e.sampleRate*2,e.sampleRate);const s=this.noiseBuf.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;this.applyVolumes(),this.timer=window.setInterval(()=>this.schedule(),50)}applyVolumes(){this.ctx&&(this.sfxBus.gain.value=ht.sfx,this.musicBus.gain.value=ht.music*.55)}setPaused(t){this.paused=t,this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}env(t,e,n,s,a){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(s,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+a)}noise(t,e,n,s,a,r,o,c){const l=this.ctx,h=l.createBufferSource();h.buffer=this.noiseBuf,h.loop=!0;const u=l.createBiquadFilter();u.type=n,u.frequency.setValueAtTime(s,t),u.Q.value=a,c&&u.frequency.exponentialRampToValueAtTime(c,t+e);const d=l.createGain();this.env(d,t,.005,r,e),h.connect(u).connect(d).connect(o||this.sfxBus),h.start(t,Math.random()),h.stop(t+e+.1)}tone(t,e,n,s,a,r,o,c=.005){const l=this.ctx,h=l.createOscillator();h.type=e,h.frequency.setValueAtTime(n,t),h.frequency.exponentialRampToValueAtTime(Math.max(1,s),t+a);const u=l.createGain();this.env(u,t,c,r,a),h.connect(u).connect(o||this.sfxBus),h.start(t),h.stop(t+a+c+.05)}play(t,e=1,n=1){const s=this.ctx;if(!s||this.paused)return;const a=s.currentTime,r=e;switch(t){case"explosion":this.noise(a,1.1*n,"lowpass",1800,.7,.9*r,void 0,90),this.tone(a,"sine",120/n,30,.7,.9*r),this.noise(a,.08,"highpass",3e3,.5,.4*r);break;case"bigExplosion":this.noise(a,2.2,"lowpass",1400,.7,1*r,void 0,50),this.tone(a,"sine",90,22,1.4,1*r),this.tone(a+.05,"triangle",60,20,1.2,.6*r);break;case"shoot":this.noise(a,.25,"bandpass",900,1.2,.5*r,void 0,300),this.tone(a,"square",220*n,80,.15,.15*r);break;case"energy":this.tone(a,"sawtooth",300*n,1200,.25,.18*r),this.tone(a,"sine",600*n,2e3,.3,.2*r);break;case"bounce":this.tone(a,"sine",300*n,140,.12,.35*r);break;case"punch":this.noise(a,.12,"lowpass",900,1,.8*r),this.tone(a,"sine",160,50,.15,.7*r);break;case"slap":this.noise(a,.09,"highpass",1500,.8,1*r),this.noise(a,.2,"bandpass",2400,3,.4*r);break;case"jump":this.tone(a,"sine",260*n,520*n,.12,.18*r);break;case"flip":this.noise(a,.35,"bandpass",600,2,.25*r,void 0,2e3);break;case"land":this.noise(a,.08,"lowpass",500,1,.35*r);break;case"step":this.noise(a,.04,"bandpass",1200*n,2,.08*r);break;case"splash":this.noise(a,.7,"bandpass",1200,.6,.7*r,void 0,400),this.noise(a+.05,.5,"highpass",3e3,.5,.3*r);break;case"pickup":[0,.07,.14].forEach((o,c)=>this.tone(a+o,"triangle",[660,880,1320][c],[660,880,1320][c],.12,.25*r));break;case"click":this.tone(a,"square",1200,900,.03,.08*r);break;case"ui":this.tone(a,"triangle",700,1e3,.07,.15*r);break;case"tick":this.tone(a,"square",1500,1500,.025,.08*r);break;case"turn":this.tone(a,"sine",220,218,1.4,.35*r),this.tone(a,"sine",330,328,1.2,.18*r),this.tone(a,"sine",440*1.02,436,.9,.1*r);break;case"teleport":this.tone(a,"sine",200,2400,.4,.3*r),this.tone(a+.1,"triangle",2400,300,.35,.2*r);break;case"shield":this.tone(a,"sine",300,900,.5,.3*r),this.tone(a,"triangle",450,1350,.5,.15*r);break;case"heal":[0,.1,.2,.3].forEach((o,c)=>this.tone(a+o,"sine",[523,659,784,1046][c],[523,659,784,1046][c],.3,.2*r));break;case"lightning":this.noise(a,.6,"highpass",800,.3,1*r),this.tone(a,"sawtooth",80,40,.5,.4*r);break;case"gull":this.tone(a,"triangle",1800,1200,.18,.2*r),this.tone(a+.2,"triangle",1900,1100,.22,.18*r);break;case"horn":this.tone(a,"sawtooth",330,330,.5,.18*r,void 0,.02),this.tone(a,"sawtooth",415,415,.5,.15*r,void 0,.02);break;case"ferry":this.tone(a,"sawtooth",98,96,1.6,.1*r,void 0,.2),this.tone(a,"sawtooth",147,145,1.6,.07*r,void 0,.2);break;case"money":for(let o=0;o<5;o++)this.tone(a+o*.05,"triangle",1800+o*200,2400,.08,.12*r);break;case"drown":for(let o=0;o<6;o++)this.tone(a+o*.09,"sine",300+Math.random()*500,900,.07,.2*r);break;case"build":this.noise(a,.3,"lowpass",400,1,.5*r),this.tone(a,"square",110,100,.2,.15*r);break;case"freeze":this.noise(a,.6,"highpass",4e3,2,.4*r,void 0,8e3),this.tone(a,"sine",2e3,3e3,.4,.1*r);break;case"magnet":this.tone(a,"sawtooth",60,70,1.5,.15*r,void 0,.2),this.tone(a,"sine",120,140,1.5,.2*r,void 0,.2);break;case"tornado":this.noise(a,2.5,"bandpass",300,1,.6*r,void 0,900);break;case"blackhole":this.tone(a,"sine",400,30,2.5,.5*r),this.noise(a,2.5,"lowpass",300,2,.4*r,void 0,60);break;case"hurt":this.tone(a,"square",400*n,200*n,.12,.08*r);break;case"win":[0,.15,.3,.45,.7].forEach((o,c)=>this.tone(a+o,"triangle",[293,349,440,587,698][c],[293,349,440,587,698][c],.5,.25*r));break;case"lose":[0,.3,.6].forEach((o,c)=>this.tone(a+o,"sawtooth",[293,277,233][c],[293,277,220][c],.5,.12*r));break;case"siren":for(let o=0;o<6;o++)this.tone(a+o*.6,"sawtooth",600,900,.3,.25*r,void 0,.02),this.tone(a+o*.6+.3,"sawtooth",900,600,.3,.25*r,void 0,.02);break;case"chain":this.noise(a,.4,"bandpass",2e3,4,.3*r);break;case"hook":this.tone(a,"square",800,200,.12,.1*r),this.noise(a+.1,.05,"highpass",3e3,1,.5*r);break;case"crate":this.noise(a,.2,"lowpass",600,1,.6*r),this.tone(a,"sine",90,60,.2,.5*r);break;case"boing":this.tone(a,"sine",180,600,.3,.35*r),this.tone(a+.05,"sine",600,300,.2,.2*r);break;case"tea":this.tone(a,"sine",1400,1500,.15,.15*r),this.tone(a+.12,"sine",1800,1900,.2,.12*r);break}}babble(t,e=5){const n=this.ctx;if(n)for(let s=0;s<e;s++)this.tone(n.currentTime+s*.08,"triangle",(180+Math.random()*120)*t,(150+Math.random()*100)*t,.07,.12)}speak(t,e){if(!ht.voices||this.paused)return;const n=window.speechSynthesis;if(!n){this.babble(e);return}this.voices.length||(this.voices=n.getVoices());const s=this.voices.find(a=>a.lang&&a.lang.toLowerCase().startsWith("tr"));if(!s){this.babble(e);return}try{n.cancel();const a=new SpeechSynthesisUtterance(t);a.voice=s,a.lang="tr-TR",a.pitch=Math.max(.1,Math.min(2,e)),a.rate=1.08,a.volume=ht.sfx,n.speak(a)}catch{this.babble(e)}}jetpack(t,e=1){const n=this.ctx;if(n){if(t&&!this.jet){const s=n.createBufferSource();s.buffer=this.noiseBuf,s.loop=!0;const a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=900;const r=n.createGain();r.gain.value=0,s.connect(a).connect(r).connect(this.sfxBus),s.start(),this.jet={src:s,g:r,f:a}}if(this.jet){const s=n.currentTime;if(this.jet.g.gain.setTargetAtTime(t?.35*e:0,s,.05),this.jet.f.frequency.setTargetAtTime(t?700+e*900:300,s,.05),!t){const a=this.jet;this.jet=null,setTimeout(()=>{try{a.src.stop()}catch{}},300)}}}}wind(t){const e=this.ctx;if(e){if(!this.windBed){const n=e.createBufferSource();n.buffer=this.noiseBuf,n.loop=!0;const s=e.createBiquadFilter();s.type="bandpass",s.frequency.value=400,s.Q.value=.6;const a=e.createGain();a.gain.value=0,n.connect(s).connect(a).connect(this.sfxBus),n.start(),this.windBed={g:a,f:s}}this.windBed.g.gain.setTargetAtTime(.02+Math.abs(t)*.05,e.currentTime,.8),this.windBed.f.frequency.setTargetAtTime(300+Math.abs(t)*120,e.currentTime,.8)}}setMusic(t){t!==this.mode&&(this.mode=t,this.step=0,this.bar=0,this.ctx&&(this.nextNote=this.ctx.currentTime+.1),this.melody=[],t==="victory"&&this.ctx&&this.play("win"),t==="defeat"&&this.ctx&&this.play("lose"))}schedule(){const t=this.ctx;if(!t||this.mode==="off"||this.paused)return;const n=60/(this.mode==="tense"?132:this.mode==="menu"?84:this.mode==="battle"?104:90)/2;for(;this.nextNote<t.currentTime+.25;)this.playStep(this.nextNote,this.step,n),this.nextNote+=n,this.step++,this.step%16===0&&this.bar++}playStep(t,e,n){const s=this.musicBus,a=[0,1,4,5,7,8,10,12,13,16,17,19],r=146.83,o=(v,f=0)=>r*Math.pow(2,(a[(v%7+7)%7]+12*(Math.floor(v/7)+f))/12),c=e%16,l=this.mode;if(l==="victory"||l==="defeat"){if(c===0&&this.bar<4){const f=(l==="victory"?[0,3,4,0]:[0,5,3,0])[this.bar%4];for(const m of[0,2,4])this.pad(t,o(f+m,0),n*15,.06,s)}return}const h=l==="tense",u=[0,6,8].includes(c)||h&&c===12,d=[2,4,10,12,14].includes(c)||h&&c%2===1&&this.rng.chance(.3);if((l!=="menu"||c%4===0)&&(u&&this.tone(t,"sine",150,55,.25,l==="menu"?.18:.35,s),d&&this.noise(t,.06,"bandpass",3200,3,l==="menu"?.06:.16,s),h&&c%2===0&&this.noise(t,.03,"highpass",7e3,1,.05,s)),c%4===0){const f=(h?[0,1,0,6]:[0,0,3,4])[this.bar%4];if(this.bass(t,o(f,-1),n*(h?1.5:3.5),s),c===0)for(const m of[0,2,4])this.pad(t,o(f+m,0),n*15,l==="menu"?.035:.025,s)}if(this.melody.length===0||e%128===0&&c===0){this.melody=[];let v=7;for(let f=0;f<32;f++)v+=this.rng.pick([-1,-1,1,1,0,-2,2]),v=Math.max(3,Math.min(12,v)),this.melody.push(this.rng.chance(l==="menu"?.45:h?.75:.6)?v:-1)}const p=this.melody[e%32];p>=0&&this.pluck(t,o(p,0),h?.09:.11,s),l==="menu"&&c===0&&this.bar%2===0&&this.ney(t,o(this.rng.pick([7,8,9,11]),0),n*7,s)}pluck(t,e,n,s){const a=this.ctx,r=a.createOscillator();r.type="sawtooth",r.frequency.value=e;const o=a.createOscillator();o.type="square",o.frequency.value=e*2.002;const c=a.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(e*8,t),c.frequency.exponentialRampToValueAtTime(e*1.5,t+.25),c.Q.value=6;const l=a.createGain();this.env(l,t,.003,n,.45);const h=a.createGain();h.gain.value=.25,r.connect(c),o.connect(h).connect(c),c.connect(l).connect(s),r.start(t),o.start(t),r.stop(t+.6),o.stop(t+.6)}bass(t,e,n,s){const a=this.ctx,r=a.createOscillator();r.type="triangle",r.frequency.value=e;const o=a.createBiquadFilter();o.type="lowpass",o.frequency.value=400;const c=a.createGain();this.env(c,t,.01,.22,n),r.connect(o).connect(c).connect(s),r.start(t),r.stop(t+n+.1)}pad(t,e,n,s,a){const r=this.ctx;for(const o of[-6,6]){const c=r.createOscillator();c.type="sawtooth",c.frequency.value=e,c.detune.value=o;const l=r.createBiquadFilter();l.type="lowpass",l.frequency.value=900;const h=r.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.linearRampToValueAtTime(s,t+n*.3),h.gain.linearRampToValueAtTime(1e-4,t+n),c.connect(l).connect(h).connect(a),c.start(t),c.stop(t+n+.1)}}ney(t,e,n,s){const a=this.ctx,r=a.createOscillator();r.type="sine",r.frequency.value=e*2;const o=a.createOscillator();o.frequency.value=5;const c=a.createGain();c.gain.value=e*.02,o.connect(c).connect(r.frequency);const l=a.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.07,t+.3),l.gain.linearRampToValueAtTime(1e-4,t+n),r.connect(l).connect(s),r.start(t),o.start(t),r.stop(t+n+.1),o.stop(t+n+.1),this.noise(t,n*.6,"bandpass",e*2,8,.02,s)}}const nt=new Qm,K=.25,xe=1200,vn=380,Zt=xe*K,wn=vn*K,ss=3.2,Ln=32,Wn=26,dr=1/60,ks=5.5,no=74;var dt=(i=>(i[i.Empty=0]="Empty",i[i.Rock=1]="Rock",i[i.Bedrock=2]="Bedrock",i[i.Brick=3]="Brick",i[i.Plaster=4]="Plaster",i[i.Stone=5]="Stone",i[i.Concrete=6]="Concrete",i[i.Wood=7]="Wood",i[i.Metal=8]="Metal",i[i.Tile=9]="Tile",i[i.Asphalt=10]="Asphalt",i[i.Ice=11]="Ice",i))(dt||{});const tg=12,eg=[0,.15,1,.2,.1,.3,.35,.05,.55,.1,.25,.05],ws=[[1,1,1],[.95,.74,.32],[.93,.56,.6],[.86,.36,.33],[.52,.72,.48],[.66,.58,.82],[.55,.7,.86],[.92,.86,.74],[.75,.75,.78]];class ng{constructor(){this.w=xe,this.h=vn,this.mat=new Uint8Array(xe*vn),this.tint=new Uint8Array(xe*vn),this.bg=new Uint8Array(xe*vn),this.chunksX=Math.ceil(xe/Ln),this.chunksY=Math.ceil(vn/Ln),this.dirty=new Set,this.version=0,this.listeners=[]}onChange(t){this.listeners.push(t)}idx(t,e){return e*xe+t}inside(t,e){return t>=0&&e>=0&&t<xe&&e<vn}getCell(t,e){return t<0||t>=xe?dt.Empty:e<0?dt.Bedrock:e>=vn?dt.Empty:this.mat[e*xe+t]}solidCell(t,e){return this.getCell(t,e)!==dt.Empty}solidAt(t,e){return this.solidCell(Math.floor(t/K),Math.floor(e/K))}boxSolid(t,e,n,s){const a=Math.floor(t/K),r=Math.floor((n-1e-6)/K),o=Math.floor(e/K),c=Math.floor((s-1e-6)/K);for(let l=o;l<=c;l++)for(let h=a;h<=r;h++)if(this.solidCell(h,l))return!0;return!1}circleSolid(t,e,n){const s=Math.floor((t-n)/K),a=Math.floor((t+n)/K),r=Math.floor((e-n)/K),o=Math.floor((e+n)/K),c=n*n;for(let l=r;l<=o;l++)for(let h=s;h<=a;h++){if(!this.solidCell(h,l))continue;const u=Math.max(h*K,Math.min(t,(h+1)*K)),d=Math.max(l*K,Math.min(e,(l+1)*K));if((u-t)**2+(d-e)**2<c)return!0}return!1}normalAt(t,e,n=.75){let s=0,a=0;const r=Math.floor((t-n)/K),o=Math.floor((t+n)/K),c=Math.floor((e-n)/K),l=Math.floor((e+n)/K);for(let u=c;u<=l;u++)for(let d=r;d<=o;d++){if(!this.solidCell(d,u))continue;const p=(d+.5)*K-t,v=(u+.5)*K-e,f=Math.hypot(p,v);f>n||f<1e-5||(s-=p/f,a-=v/f)}const h=Math.hypot(s,a);return h<1e-5?[0,1]:[s/h,a/h]}raycast(t,e,n,s,a,r=K*.5){const o=Math.hypot(n,s)||1;n/=o,s/=o;for(let c=0;c<=a;c+=r)if(this.solidAt(t+n*c,e+s*c))return c;return-1}groundBelow(t,e,n=200){const s=Math.floor(t/K);let a=Math.floor(e/K);const r=Math.max(-1,a-Math.ceil(n/K));for(;a>r;a--)if(this.solidCell(s,a))return(a+1)*K;return-1/0}markDirty(t,e,n,s){const a=Math.max(0,Math.floor((t-1)/Ln)),r=Math.min(this.chunksX-1,Math.floor((n+1)/Ln)),o=Math.max(0,Math.floor((e-1)/Ln)),c=Math.min(this.chunksY-1,Math.floor((s+1)/Ln));for(let l=o;l<=c;l++)for(let h=a;h<=r;h++)this.dirty.add(l*this.chunksX+h);this.version++;for(const l of this.listeners)l(t,e,n,s)}setCell(t,e,n,s=0){if(!this.inside(t,e))return;const a=e*xe+t;this.mat[a]=n,this.tint[a]=s}fillRect(t,e,n,s,a,r=0){const o=Math.round(t/K),c=Math.round(n/K),l=Math.round(e/K),h=Math.round(s/K);for(let u=l;u<h;u++)for(let d=o;d<c;d++)this.setCell(d,u,a,r)}fillCircle(t,e,n,s,a=0){const r=Math.floor((t-n)/K),o=Math.ceil((t+n)/K),c=Math.floor((e-n)/K),l=Math.ceil((e+n)/K);for(let h=c;h<=l;h++)for(let u=r;u<=o;u++)((u+.5)*K-t)**2+((h+.5)*K-e)**2<=n*n&&this.setCell(u,h,s,a)}fillPoly(t,e,n=0){let s=1/0,a=-1/0,r=1/0,o=-1/0;for(const[c,l]of t)s=Math.min(s,c),a=Math.max(a,c),r=Math.min(r,l),o=Math.max(o,l);for(let c=Math.floor(r/K);c<=Math.ceil(o/K);c++)for(let l=Math.floor(s/K);l<=Math.ceil(a/K);l++){const h=(l+.5)*K,u=(c+.5)*K;let d=!1;for(let p=0,v=t.length-1;p<t.length;v=p++){const[f,m]=t[p],[g,y]=t[v];m>u!=y>u&&h<(g-f)*(u-m)/(y-m)+f&&(d=!d)}d&&this.setCell(l,c,e,n)}}clearRect(t,e,n,s){this.fillRect(t,e,n,s,dt.Empty)}bgRect(t,e,n,s,a){const r=Math.round(t/K),o=Math.round(n/K),c=Math.round(e/K),l=Math.round(s/K);for(let h=c;h<l;h++)for(let u=r;u<o;u++)this.inside(u,h)&&(this.bg[h*xe+u]=a+1)}carveCircle(t,e,n,s=.55){const a={removed:0,byMat:new Array(16).fill(0),falling:[]};if(n<=0)return a;const r=Math.max(0,Math.floor((t-n)/K)),o=Math.min(xe-1,Math.ceil((t+n)/K)),c=Math.max(0,Math.floor((e-n)/K)),l=Math.min(vn-1,Math.ceil((e+n)/K)),h=n*s;for(let u=c;u<=l;u++)for(let d=r;d<=o;d++){const p=u*xe+d,v=Math.hypot((d+.5)*K-t,(u+.5)*K-e),f=this.mat[p];if(f!==dt.Empty){const m=eg[f];m<1&&v<=n*(1-m*.6)&&(this.mat[p]=0,a.removed++,a.byMat[f]++)}v<=h&&this.bg[p]&&(this.bg[p]=0)}return a.removed>0?(this.detachFloating(t,e,n,a),this.markDirty(r,c,o,l)):h>0&&this.markDirty(r,c,o,l),a}detachFloating(t,e,n,s){const a=Math.ceil(n*2.5/K)+14,r=Math.max(0,Math.floor(t/K)-a),o=Math.min(xe-1,Math.floor(t/K)+a),c=Math.max(0,Math.floor(e/K)-a),l=Math.min(vn-1,Math.floor(e/K)+a),h=o-r+1,u=l-c+1,d=new Int32Array(h*u),p=[];let v=1,f=xe,m=vn,g=0,y=0;for(let M=0;M<u;M++)for(let _=0;_<h;_++){const P=M*h+_;if(d[P]||this.mat[(M+c)*xe+_+r]===0)continue;const x=v++;d[P]=x,p.length=0,p.push(P);const w=[];let E=!1;for(;p.length;){const b=p.pop();w.push(b);const S=b%h,R=b/h|0;(S===0||R===0||S===h-1||R===u-1)&&(E=!0);const D=this.mat[(R+c)*xe+S+r];if((D===dt.Bedrock||D===dt.Metal)&&(E=!0),w.length>5e3&&(E=!0),S>0){const I=b-1;!d[I]&&this.mat[(R+c)*xe+S-1+r]&&(d[I]=x,p.push(I))}if(S<h-1){const I=b+1;!d[I]&&this.mat[(R+c)*xe+S+1+r]&&(d[I]=x,p.push(I))}if(R>0){const I=b-h;!d[I]&&this.mat[(R-1+c)*xe+S+r]&&(d[I]=x,p.push(I))}if(R<u-1){const I=b+h;!d[I]&&this.mat[(R+1+c)*xe+S+r]&&(d[I]=x,p.push(I))}}if(!E)for(const b of w){const S=b%h+r,R=(b/h|0)+c,D=R*xe+S;s.falling.push(S,R,this.mat[D]),this.mat[D]=0,f=Math.min(f,S),g=Math.max(g,S),m=Math.min(m,R),y=Math.max(y,R)}}s.falling.length&&this.markDirty(f,m,g,y)}addCircle(t,e,n,s,a=0){const r=Math.floor((t-n)/K),o=Math.ceil((t+n)/K),c=Math.floor((e-n)/K),l=Math.ceil((e+n)/K);for(let h=c;h<=l;h++)for(let u=r;u<=o;u++){if(!this.inside(u,h)||((u+.5)*K-t)**2+((h+.5)*K-e)**2>n*n)continue;const d=h*xe+u;this.mat[d]===0&&(this.mat[d]=s,this.tint[d]=a)}this.markDirty(r,c,o,l)}addRect(t,e,n,s,a,r=0){const o=Math.floor(t/K),c=Math.ceil(n/K),l=Math.floor(e/K),h=Math.ceil(s/K);for(let u=l;u<h;u++)for(let d=o;d<c;d++){if(!this.inside(d,u))continue;const p=u*xe+d;this.mat[p]===0&&(this.mat[p]=a,this.tint[p]=r)}this.markDirty(o,l,c,h)}addLine(t,e,n,s,a,r){const o=Math.hypot(n-t,s-e),c=Math.max(1,Math.ceil(o/(K*.5)));let l=1/0,h=1/0,u=-1/0,d=-1/0;for(let p=0;p<=c;p++){const v=p/c,f=t+(n-t)*v,m=e+(s-e)*v,g=a/2;for(let y=Math.floor((m-g)/K);y<=Math.floor((m+g)/K);y++)for(let M=Math.floor((f-g)/K);M<=Math.floor((f+g)/K);M++){if(!this.inside(M,y))continue;const _=y*xe+M;this.mat[_]===0&&(this.mat[_]=r,this.tint[_]=0),l=Math.min(l,M),u=Math.max(u,M),h=Math.min(h,y),d=Math.max(d,y)}}l<=u&&this.markDirty(l,h,u,d)}convertCircle(t,e,n,s){const a=Math.floor((t-n)/K),r=Math.ceil((t+n)/K),o=Math.floor((e-n)/K),c=Math.ceil((e+n)/K);for(let l=o;l<=c;l++)for(let h=a;h<=r;h++){if(!this.inside(h,l)||((h+.5)*K-t)**2+((l+.5)*K-e)**2>n*n)continue;const u=l*xe+h;this.mat[u]!==0&&this.mat[u]!==dt.Bedrock&&(this.mat[u]=s)}this.markDirty(a,o,r,c)}}function ig(i,t,e=1){const n=document.createElement("canvas");n.width=n.height=i;const s=n.getContext("2d");return t(s,i,new ds(e)),n}function Jn(i,t,e,n,s=t*t*.25,a=2){for(let r=0;r<s;r++){const o=e.next();i.fillStyle=o>.5?`rgba(255,255,255,${n*e.next()})`:`rgba(0,0,0,${n*e.next()})`,i.fillRect(e.next()*t,e.next()*t,a*e.next()+.5,a*e.next()+.5)}}const sg=(i,t,e)=>{i.fillStyle="#8a7260",i.fillRect(0,0,t,t);const n=8,s=t/n,a=t/4;for(let r=0;r<n;r++)for(let o=-1;o<5;o++){const c=r%2*a*.5,l=8+e.next()*14,h=38+e.next()*14;i.fillStyle=`hsl(${l},${45+e.next()*20}%,${h}%)`,i.fillRect(o*a+c+2,r*s+2,a-4,s-4),i.fillStyle="rgba(255,255,255,0.08)",i.fillRect(o*a+c+2,r*s+2,a-4,3)}Jn(i,t,e,.15)},ag=(i,t,e)=>{i.fillStyle="#e8e2d6",i.fillRect(0,0,t,t);for(let n=0;n<60;n++){const s=e.next()*t,a=e.next()*t,r=10+e.next()*40,o=i.createRadialGradient(s,a,0,s,a,r),c=e.next()>.5;o.addColorStop(0,c?"rgba(120,100,80,0.10)":"rgba(255,255,255,0.12)"),o.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=o,i.fillRect(s-r,a-r,r*2,r*2)}for(let n=0;n<2;n++){const s=e.next()*t*.7,a=e.next()*t*.7;for(let r=0;r<3;r++)for(let o=0;o<3-r;o++)i.fillStyle=`hsl(${10+e.next()*10},50%,${40+e.next()*10}%)`,i.fillRect(s+o*18+r%2*9,a+r*9,16,7)}i.strokeStyle="rgba(60,45,35,0.35)",i.lineWidth=1;for(let n=0;n<5;n++){let s=e.next()*t,a=e.next()*t;i.beginPath(),i.moveTo(s,a);for(let r=0;r<6;r++)s+=(e.next()-.5)*22,a+=e.next()*14,i.lineTo(s,a);i.stroke()}Jn(i,t,e,.1)},rg=(i,t,e)=>{i.fillStyle="#6d655b",i.fillRect(0,0,t,t);const n=5,s=t/n;for(let a=0;a<n;a++){let r=-e.next()*40;for(;r<t;){const o=40+e.next()*50,c=52+e.next()*16;i.fillStyle=`hsl(${30+e.next()*12},${14+e.next()*10}%,${c}%)`,i.fillRect(r+2,a*s+2,o-4,s-4),i.fillStyle="rgba(0,0,0,0.15)",i.fillRect(r+2,a*s+s-7,o-4,5),r+=o}}Jn(i,t,e,.18)},og=(i,t,e)=>{i.fillStyle="#9a9894",i.fillRect(0,0,t,t),Jn(i,t,e,.12,t*t*.6,2),i.strokeStyle="rgba(0,0,0,0.25)",i.lineWidth=2,i.strokeRect(1,1,t-2,t-2),i.fillStyle="rgba(0,0,0,0.25)";for(const[n,s]of[[20,20],[t-20,20],[20,t-20],[t-20,t-20]])i.beginPath(),i.arc(n,s,4,0,7),i.fill()},lg=(i,t,e)=>{const s=t/6;for(let a=0;a<6;a++){i.fillStyle=`hsl(${24+e.next()*8},${45+e.next()*15}%,${30+e.next()*12}%)`,i.fillRect(0,a*s,t,s),i.strokeStyle="rgba(0,0,0,0.18)";for(let r=0;r<6;r++){i.beginPath();const o=a*s+e.next()*s;i.moveTo(0,o),i.bezierCurveTo(t*.3,o+4,t*.6,o-4,t,o+2),i.stroke()}i.fillStyle="rgba(0,0,0,0.45)",i.fillRect(0,a*s,t,2),i.fillStyle="#222",i.fillRect(10,a*s+s/2-2,4,4),i.fillRect(t-14,a*s+s/2-2,4,4)}},cg=(i,t,e)=>{const n=i.createLinearGradient(0,0,t,t);n.addColorStop(0,"#5f6a73"),n.addColorStop(1,"#3f474e"),i.fillStyle=n,i.fillRect(0,0,t,t);for(let s=0;s<40;s++){const a=e.next()*t,r=e.next()*t,o=4+e.next()*18,c=i.createRadialGradient(a,r,0,a,r,o);c.addColorStop(0,"rgba(150,70,30,0.5)"),c.addColorStop(1,"rgba(150,70,30,0)"),i.fillStyle=c,i.fillRect(a-o,r-o,o*2,o*2)}i.strokeStyle="rgba(0,0,0,0.5)",i.lineWidth=3,i.strokeRect(2,2,t/2-4,t-4),i.strokeRect(t/2+2,2,t/2-4,t-4),i.fillStyle="rgba(220,220,220,0.6)";for(let s=12;s<t;s+=32)i.fillRect(8,s,4,4),i.fillRect(t/2-12,s,4,4),i.fillRect(t/2+8,s,4,4),i.fillRect(t-12,s,4,4)},hg=(i,t,e)=>{i.fillStyle="#7a2e1c",i.fillRect(0,0,t,t);const n=6,s=t/n,a=6,r=t/a;for(let o=0;o<n;o++)for(let c=-1;c<a+1;c++){const l=o%2*r/2,h=i.createLinearGradient(0,o*s,0,o*s+s),u=40+e.next()*12;h.addColorStop(0,`hsl(${12+e.next()*8},62%,${u+10}%)`),h.addColorStop(1,`hsl(12,62%,${u-12}%)`),i.fillStyle=h,i.beginPath(),i.ellipse(c*r+l+r/2,o*s+s/2,r/2-1,s/2+2,0,0,Math.PI*2),i.fill()}Jn(i,t,e,.12)},ug=(i,t,e)=>{i.fillStyle="#3c3a38",i.fillRect(0,0,t,t);for(let n=0;n<90;n++){const s=e.next()*t,a=e.next()*t,r=14+e.next()*14;i.fillStyle=`hsl(30,6%,${30+e.next()*22}%)`,i.beginPath(),i.ellipse(s,a,r/2,r/2.6,e.next()*3,0,Math.PI*2),i.fill()}Jn(i,t,e,.15)},dg=(i,t,e)=>{i.fillStyle="#4a3a2e",i.fillRect(0,0,t,t);for(let n=0;n<70;n++){const s=e.next()*t,a=e.next()*t,r=6+e.next()*30;i.fillStyle=`hsl(${22+e.next()*14},${18+e.next()*14}%,${20+e.next()*20}%)`,i.beginPath(),i.ellipse(s,a,r,r*.6,e.next()*3,0,Math.PI*2),i.fill()}Jn(i,t,e,.2)},fg=(i,t,e)=>{i.fillStyle="#26222a",i.fillRect(0,0,t,t);for(let n=0;n<50;n++){const s=e.next()*t,a=e.next()*t,r=10+e.next()*40;i.fillStyle=`hsl(260,8%,${10+e.next()*14}%)`,i.beginPath(),i.moveTo(s,a),i.lineTo(s+r,a+r*.3),i.lineTo(s+r*.4,a+r*.8),i.fill()}Jn(i,t,e,.2)},pg=(i,t,e)=>{const n=i.createLinearGradient(0,0,t,t);n.addColorStop(0,"#bfefff"),n.addColorStop(1,"#6ac3e8"),i.fillStyle=n,i.fillRect(0,0,t,t),i.strokeStyle="rgba(255,255,255,0.7)";for(let s=0;s<14;s++)i.beginPath(),i.moveTo(e.next()*t,e.next()*t),i.lineTo(e.next()*t,e.next()*t),i.stroke()},mg=(i,t,e)=>{i.fillStyle="#d9cdb8",i.fillRect(0,0,t,t);for(let n=0;n<t;n+=32)i.fillStyle="rgba(120,80,50,0.10)",i.fillRect(n,0,12,t);i.fillStyle="rgba(130,70,40,0.16)";for(let n=16;n<t;n+=48)for(let s=22;s<t;s+=32)i.beginPath(),i.moveTo(s,n-8),i.lineTo(s+6,n),i.lineTo(s,n+8),i.lineTo(s-6,n),i.fill();i.fillStyle="rgba(90,50,30,0.35)",i.fillRect(0,t*.82,t,t*.18),i.fillStyle="rgba(255,230,180,0.3)",i.fillRect(0,t*.82,t,3),Jn(i,t,e,.06)},gg={brick:sg,plaster:ag,stone:rg,concrete:og,wood:lg,metal:cg,tile:hg,asphalt:ug,rock:dg,bedrock:fg,ice:pg,wallpaper:mg},ql=new Map;function Cs(i,t=256,e=4){const n=i+t;let s=ql.get(n);return s||(s=new Wc(ig(t,gg[i],i.length*97+7)),s.wrapS=s.wrapT=Ps,s.colorSpace=Ke,s.anisotropy=e,s.generateMipmaps=!0,s.minFilter=oi,ql.set(n,s)),s}function as(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new Wc(n);return s.colorSpace=Ke,s.anisotropy=4,s}const ca=[[0,0],[1,0],[1,1],[0,1],[.5,0],[1,.5],[.5,1],[0,.5]],Kl=[[],[0,4,7],[4,1,5],[0,1,5,7],[5,2,6],[0,4,5,2,6,7],[4,1,2,6],[0,1,2,6,7],[7,6,3],[0,4,6,3],[4,1,5,6,3,7],[0,1,5,6,3],[7,5,2,3],[0,4,5,2,3],[4,1,2,3,7],[0,1,2,3]],fr={[dt.Rock]:{tex:"rock",scale:.25,rough:.95,metal:0},[dt.Bedrock]:{tex:"bedrock",scale:.25,rough:.9,metal:0},[dt.Brick]:{tex:"brick",scale:.4,rough:.85,metal:0},[dt.Plaster]:{tex:"plaster",scale:.18,rough:.9,metal:0},[dt.Stone]:{tex:"stone",scale:.3,rough:.85,metal:0},[dt.Concrete]:{tex:"concrete",scale:.35,rough:.9,metal:0},[dt.Wood]:{tex:"wood",scale:.5,rough:.8,metal:0},[dt.Metal]:{tex:"metal",scale:.4,rough:.5,metal:.6},[dt.Tile]:{tex:"tile",scale:.5,rough:.7,metal:0},[dt.Asphalt]:{tex:"asphalt",scale:.4,rough:.9,metal:0},[dt.Ice]:{tex:"ice",scale:.3,rough:.15,metal:.1}};class $l{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}push(t,e,n,s,a,r,o,c,l,h,u){this.pos.push(t,e,n),this.nor.push(s,a,r),this.uv.push(o,c),this.col.push(l,h,u)}geometry(){if(!this.pos.length)return null;const t=new ze;return t.setAttribute("position",new re(this.pos,3)),t.setAttribute("normal",new re(this.nor,3)),t.setAttribute("uv",new re(this.uv,2)),t.setAttribute("color",new re(this.col,3)),t.computeBoundingSphere(),t}}class vg{constructor(t,e){this.terrain=t,this.group=new fe,this.chunkMeshes=[],this.materials=[];const n=e>=2?512:256;for(let a=1;a<tg;a++){const r=fr[a];if(!r)continue;const o=Cs(r.tex,n);this.materials[a]=new we({map:o,vertexColors:!0,roughness:r.rough,metalness:r.metal,bumpMap:e>=2?o:null,bumpScale:1.6})}const s=Cs("wallpaper",n);this.bgMaterial=new we({map:s,vertexColors:!0,roughness:.95,emissiveMap:s,emissive:new Rt(.42,.26,.13)});for(let a=0;a<t.chunksX*t.chunksY;a++)t.dirty.add(a)}update(t=12){let e=0;for(const n of this.terrain.dirty)if(this.build(n),this.terrain.dirty.delete(n),t>=0&&++e>=t)break}build(t){const e=this.terrain,n=this.chunkMeshes[t];if(n)for(const M of n)this.group.remove(M),M.geometry.dispose();const s=t%e.chunksX,a=Math.floor(t/e.chunksX),r=[],o=new $l,c=ss/2,l=-ss/2,h=s*Ln-(s===0?1:0),u=(s+1)*Ln,d=a*Ln-(a===0?1:0),p=(a+1)*Ln,v=[[0,0],[1,0],[1,1],[0,1]],f=[],m=[];for(let M=d;M<p;M++)for(let _=h;_<u;_++){let P=0;const x=[0,0,0,0];for(let R=0;R<4;R++){const D=e.getCell(_+v[R][0],M+v[R][1]);x[R]=D,D&&(P|=1<<R)}if(P){const R=[3,2,0,1];let D=0;for(;!x[R[D]];)D++;const I=R[D],z=x[I],H=_+v[I][0],V=M+v[I][1],B=e.inside(H,V)?e.tint[e.idx(H,V)]:0,U=ws[B]||ws[0],tt=fr[z]||fr[dt.Rock],J=r[z]||(r[z]=new $l),lt=Kl[P];f.length=0,m.length=0;for(const j of lt)f.push((_+.5+ca[j][0])*K),m.push((M+.5+ca[j][1])*K);const Pt=tt.scale,ie=.92+((_*73856093^M*19349663)&7)/70;for(let j=1;j<lt.length-1;j++)for(const it of[0,j,j+1])J.push(f[it],m[it],c,0,0,1,f[it]*Pt,m[it]*Pt,U[0]*ie,U[1]*ie,U[2]*ie);for(let j=0;j<lt.length;j++){const it=lt[j],wt=lt[(j+1)%lt.length];if(it<4||wt<4)continue;const ot=f[j],Ft=m[j],Ht=f[(j+1)%lt.length],Yt=m[(j+1)%lt.length];let he=Yt-Ft,Xt=-(Ht-ot);const Ae=Math.hypot(he,Xt);he/=Ae,Xt/=Ae;const N=(ot+Ft)*Pt,Ge=(Ht+Yt)*Pt,ne=Xt>.5?1.05:Xt<-.5?.7:.88,qt=U[0]*ne,Lt=U[1]*ne,ue=U[2]*ne;J.push(ot,Ft,c,he,Xt,0,N,c*Pt,qt,Lt,ue),J.push(Ht,Yt,c,he,Xt,0,Ge,c*Pt,qt,Lt,ue),J.push(Ht,Yt,l,he,Xt,0,Ge,l*Pt,qt,Lt,ue),J.push(ot,Ft,c,he,Xt,0,N,c*Pt,qt,Lt,ue),J.push(Ht,Yt,l,he,Xt,0,Ge,l*Pt,qt,Lt,ue),J.push(ot,Ft,l,he,Xt,0,N,l*Pt,qt,Lt,ue)}}if(P===15)continue;let w=0,E=0;for(let R=0;R<4;R++){const D=_+v[R][0],I=M+v[R][1],z=e.inside(D,I)?e.bg[e.idx(D,I)]:0;z&&(w|=1<<R,E=z-1)}if(!w)continue;const b=Kl[w],S=ws[E]||ws[0];for(let R=1;R<b.length-1;R++)for(const D of[0,R,R+1]){const I=(_+.5+ca[b[D]][0])*K,z=(M+.5+ca[b[D]][1])*K,V=.9*this.ao(I,z);o.push(I,z,l+.04,0,0,1,I*.33,z*.33,(S[0]*.7+.3)*V,(S[1]*.7+.3)*V,(S[2]*.7+.3)*V)}}const g=[];for(let M=1;M<r.length;M++){const _=r[M];if(!_)continue;const P=_.geometry();if(!P)continue;const x=new yt(P,this.materials[M]);x.castShadow=!0,x.receiveShadow=!0,x.matrixAutoUpdate=!1,this.group.add(x),g.push(x)}const y=o.geometry();if(y){const M=new yt(y,this.bgMaterial);M.receiveShadow=!0,M.matrixAutoUpdate=!1,this.group.add(M),g.push(M)}this.chunkMeshes[t]=g}ao(t,e){const n=this.terrain,s=Math.floor(t/K),a=Math.floor(e/K);let r=0,o=0;for(let c=-3;c<=3;c++)for(let l=-3;l<=3;l++){const h=1/(1+l*l+c*c);n.solidCell(s+l,a+c)&&(r+=h),o+=h}return 1-Math.min(.75,r/o*1.1)}dispose(){for(const t of this.chunkMeshes)if(t)for(const e of t)e.geometry.dispose();for(const t of this.materials)t?.dispose();this.bgMaterial.dispose()}}function xg(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},o=i[0].morphTargetsRelative,c=new ze;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const p=i[d].index;for(let v=0;v<p.count;++v)u.push(p.getX(v)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in a){const u=Jl(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const p=[];for(let f=0;f<r[h].length;++f)p.push(r[h][f][d]);const v=Jl(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(v)}}return c}function Jl(i){let t,e,n,s=-1,a=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new sn(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,p=h.count;d<p;d++)for(let v=0;v<e;v++){const f=h.getComponent(d,v);o.setComponent(d+u,v,f)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function Ot(i){const t=[],e=new Rt;for(const[n,s,a,r]of i){let o=n.index?n.toNonIndexed():n.clone();r&&o.rotateX(r[0]).rotateY(r[1]).rotateZ(r[2]),a&&o.translate(a[0],a[1],a[2]),e.set(s);const c=o.attributes.position.count,l=new Float32Array(c*3);for(let h=0;h<c;h++)l[h*3]=e.r,l[h*3+1]=e.g,l[h*3+2]=e.b;o.setAttribute("color",new sn(l,3));for(const h of Object.keys(o.attributes))["position","normal","color","uv"].includes(h)||o.deleteAttribute(h);o.attributes.uv||o.setAttribute("uv",new sn(new Float32Array(c*2),2)),t.push(o)}return xg(t)}const q=(i,t,e)=>new Ze(i,t,e),Ct=(i,t,e,n=10)=>new An(i,t,e,n),Me=(i,t=10)=>new Je(i,t,Math.max(6,t-2));class _g{constructor(t){this.terrain=t,this.group=new fe,this.protos=new Map,this.byAnchor=new Map,this.lights=[],this.tmp=new ce,this.zero=new ce().makeScale(0,0,0),t.onChange((e,n,s,a)=>this.check(e-1,n-1,s+1,a+1))}define(t,e,n,s=!0){this.protos.set(t,{geo:e,mat:n,shadow:s,items:[]})}has(t){return this.protos.has(t)}add(t,e,n,s,a={}){const r=this.protos.get(t);if(!r)throw new Error("prop "+t);const o=a.s??1,c=typeof o=="number"?new L(o,o,o):new L(...o),l=new hi().setFromEuler(new dn(0,a.ry??0,a.rz??0)),h=new ce().compose(new L(e,n,s),l,c);let u=-1;const d=a.anchor===void 0?[e,n-.2]:a.anchor;if(d){u=this.terrain.idx(Math.floor(d[0]/K),Math.floor(d[1]/K));const p=this.byAnchor.get(u)||[];p.push({p:r,i:r.items.length}),this.byAnchor.set(u,p)}r.items.push({m:h,a:u})}light(t,e,n,s,a,r,o){const c=this.terrain.idx(Math.floor(o[0]/K),Math.floor(o[1]/K));this.lights.push({x:t,y:e,z:n,color:s,intensity:a,dist:r,a:c,alive:!0})}finalize(){for(const t of this.protos.values()){if(!t.items.length)continue;const e=new Us(t.geo,t.mat,t.items.length);t.items.forEach((n,s)=>e.setMatrixAt(s,n.m)),e.castShadow=t.shadow,e.receiveShadow=!0,e.instanceMatrix.needsUpdate=!0,e.computeBoundingSphere(),e.frustumCulled=!1,t.mesh=e,this.group.add(e)}}check(t,e,n,s){const a=this.terrain;for(let r=Math.max(0,e);r<=Math.min(a.h-1,s);r++)for(let o=Math.max(0,t);o<=Math.min(a.w-1,n);o++){const c=a.idx(o,r);if(a.mat[c]!==0)continue;const l=this.byAnchor.get(c);if(l){for(const{p:h,i:u}of l){if(!h.mesh)continue;h.mesh.getMatrixAt(u,this.tmp);const d=this.tmp.elements;this.onBreak&&(d[0]!==0||d[5]!==0)&&this.onBreak(d[12],d[13]),h.mesh.setMatrixAt(u,this.zero),h.mesh.instanceMatrix.needsUpdate=!0}this.byAnchor.delete(c)}}for(const r of this.lights)if(r.alive&&a.mat[r.a]===0){const o=r.a%a.w,c=Math.floor(r.a/a.w);o>=t&&o<=n&&c>=e&&c<=s&&(r.alive=!1)}}dispose(){for(const t of this.protos.values())t.geo.dispose(),t.mesh?.dispose()}}class yg{constructor(t,e,n){this.props=e,this.pool=[],this.timer=0;for(let s=0;s<n;s++){const a=new Qc(16760944,0,8,1.6);a.castShadow=!1,t.add(a),this.pool.push(a)}}update(t,e,n){if(this.timer-=t,this.timer>0)return;this.timer=.3;const s=this.props.lights.filter(a=>a.alive).map(a=>({l:a,d:(a.x-e)**2+(a.y-n)**2})).sort((a,r)=>a.d-r.d);this.pool.forEach((a,r)=>{const o=s[r];if(!o||o.d>2500){a.intensity=0;return}a.position.set(o.l.x,o.l.y,o.l.z),a.color.setHex(o.l.color),a.intensity=o.l.intensity,a.distance=o.l.dist})}}const ee=(i={})=>new we({vertexColors:!0,roughness:.75,...i}),pr=(i,t=3)=>new _e({color:new Rt(i).multiplyScalar(t),toneMapped:!1});function ha(i,t,e,n=512,s=128){return as(n,s,a=>{const r=a.createLinearGradient(0,0,0,s);r.addColorStop(0,t),r.addColorStop(1,"#000"),a.fillStyle=r,a.fillRect(0,0,n,s),a.strokeStyle="#d9a640",a.lineWidth=8,a.strokeRect(6,6,n-12,s-12),a.fillStyle=e,a.font=`900 ${s*.5}px Georgia, serif`,a.textAlign="center",a.textBaseline="middle",a.shadowColor=e,a.shadowBlur=12,a.fillText(i,n/2,s/2+4)})}function Mg(i){i.define("windowFrame",Ot([[q(1.3,1.9,.12),"#f1e6d0"],[q(.08,1.7,.16),"#7a5a3a",[0,0,.04]],[q(1.15,.08,.16),"#7a5a3a",[0,.1,.04]],[q(.45,1.8,.08),"#3d6b4a",[-.9,0,.02]],[q(.45,1.8,.08),"#3d6b4a",[.9,0,.02]],[q(1.5,.14,.3),"#e8dcc6",[0,-1,.1]]]),ee()),i.define("windowGlass",new Ce(1.1,1.65),new _e({map:as(64,128,t=>{const e=t.createLinearGradient(0,0,0,128);e.addColorStop(0,"#5a3d8a"),e.addColorStop(.55,"#e0708a"),e.addColorStop(1,"#ffb070"),t.fillStyle=e,t.fillRect(0,0,64,128)}),toneMapped:!1}),!1),i.define("lampCord",Ct(.02,.02,.8,4),ee({color:2236962})),i.define("lampShade",Ot([[Ct(.12,.35,.3,12),"#c9822e"]]),ee({metalness:.5,roughness:.4})),i.define("bulb",Me(.13,8),pr(16760944,4),!1),i.define("streetLamp",Ot([[Ct(.07,.11,4,8),"#1f2d26",[0,2,0]],[Ct(.18,.22,.25,8),"#1f2d26",[0,.12,0]],[q(.9,.06,.06),"#1f2d26",[.35,3.9,0]],[Ct(.14,.24,.35,6),"#1f2d26",[.75,3.75,0]]]),ee({metalness:.6,roughness:.4})),i.define("table",Ot([[q(1.4,.08,.8),"#7a4a2a",[0,.78,0]],[Ct(.05,.05,.78,6),"#4a2c18",[0,.39,0]],[Ct(.3,.3,.04,10),"#4a2c18",[0,.02,0]],[Ct(.05,.04,.12,8),"#c0392b",[-.3,.88,.1]],[Ct(.05,.04,.12,8),"#c0392b",[.35,.88,-.1]]]),ee()),i.define("chair",Ot([[q(.45,.06,.45),"#5a3418",[0,.45,0]],[q(.45,.6,.06),"#5a3418",[0,.75,-.2]],[q(.05,.45,.05),"#3a2010",[-.18,.22,.18]],[q(.05,.45,.05),"#3a2010",[.18,.22,.18]],[q(.05,.45,.05),"#3a2010",[-.18,.22,-.18]],[q(.05,.45,.05),"#3a2010",[.18,.22,-.18]]]),ee()),i.define("shelf",Ot([[q(1.6,2.2,.4),"#5a3820",[0,1.1,0]],[q(1.45,.05,.42),"#3a2410",[0,.6,.02]],[q(1.45,.05,.42),"#3a2410",[0,1.2,.02]],[q(1.45,.05,.42),"#3a2410",[0,1.8,.02]],[q(.2,.4,.3),"#8e2a2a",[-.5,.85,.05]],[q(.18,.35,.3),"#2a5a8e",[-.25,.83,.05]],[q(.3,.3,.3),"#d4a24a",[.3,1.4,.05]],[q(.22,.42,.3),"#2e7a3a",[.5,2,.05]]]),ee()),i.define("sofa",Ot([[q(2,.45,.8),"#7a1f2b",[0,.35,0]],[q(2,.6,.2),"#6a1a24",[0,.8,-.32]],[q(.2,.45,.8),"#6a1a24",[-1,.6,0]],[q(.2,.45,.8),"#6a1a24",[1,.6,0]]]),ee()),i.define("frame",Ot([[q(.9,.7,.06),"#c9a040"],[q(.75,.55,.07),"#4a6a8a",[0,0,.01]]]),ee({metalness:.3})),i.define("carpet",Ot([[q(2.2,1.5,.05),"#9a2030"],[q(1.9,1.2,.06),"#c8a050",[0,0,.005]],[q(1.6,.9,.07),"#7a1828",[0,0,.01]]]),ee()),i.define("plant",Ot([[Ct(.25,.18,.4,8),"#a0522d",[0,.2,0]],[Me(.38,7),"#3d8a3a",[0,.7,0]],[Me(.25,6),"#4fa04a",[.2,.9,.05]]]),ee()),i.define("flowerBox",Ot([[q(1.2,.25,.3),"#8a4a2a",[0,.12,0]],[Me(.16,6),"#e0303a",[-.35,.35,0]],[Me(.16,6),"#ff5060",[0,.38,.05]],[Me(.16,6),"#e0303a",[.35,.35,0]],[Me(.13,5),"#3a8a3a",[-.18,.3,.08]],[Me(.13,5),"#3a8a3a",[.18,.3,.08]]]),ee()),i.define("railing",Ot([[q(2.2,.06,.06),"#1d1d22",[0,.95,0]],...[-1,-.6,-.2,.2,.6,1].map(t=>[q(.04,.95,.04),"#1d1d22",[t,.47,0]])]),ee({metalness:.6,roughness:.4})),i.define("awning",Ot([...[0,1,2,3,4,5,6,7].map(t=>[q(.5,.06,1.6),t%2?"#f4efe6":"#c0222e",[-1.75+t*.5,0,0],[.35,0,0]])]),ee({side:$e})),i.define("chimney",Ot([[q(.7,1.4,.7),"#8a4a3a",[0,.7,0]],[q(.85,.15,.85),"#5a3a30",[0,1.45,0]]]),ee()),i.define("tankDecor",Ot([[Ct(1.3,1.3,2.2,14),"#7a8590",[0,2.6,0]],[Ct(1.35,1.35,.12,14),"#4a5058",[0,3.7,0]],[Ct(.1,.1,1.5,5),"#3a3f45",[-.9,.75,.6]],[Ct(.1,.1,1.5,5),"#3a3f45",[.9,.75,.6]],[Ct(.1,.1,1.5,5),"#3a3f45",[-.9,.75,-.6]],[Ct(.1,.1,1.5,5),"#3a3f45",[.9,.75,-.6]]]),ee({metalness:.5,roughness:.5})),i.define("antenna",Ot([[Ct(.03,.03,2,4),"#555",[0,1,0]],[q(1.2,.03,.03),"#555",[0,1.7,0]],[q(.8,.03,.03),"#555",[0,1.4,0]],[Me(.4,10),"#ddd",[.6,.8,.2]]]),ee({metalness:.5})),i.define("dish",Ot([[Ct(.5,.1,.18,14),"#e6e6e6",[0,0,0],[Math.PI/2,0,0]],[Ct(.03,.03,.6,4),"#888",[0,-.4,0]]]),ee({metalness:.3})),i.define("crate",Ot([[q(1,1,1),"#9a6a3a",[0,.5,0]],[q(1.02,.1,1.02),"#6a4424",[0,.95,0]],[q(1.02,.1,1.02),"#6a4424",[0,.05,0]]]),ee()),i.define("barrel",Ot([[Ct(.4,.4,1,10),"#6a3a1a",[0,.5,0]],[Ct(.42,.42,.06,10),"#333",[0,.2,0]],[Ct(.42,.42,.06,10),"#333",[0,.8,0]]]),ee()),i.define("bench",Ot([[q(2,.08,.5),"#6a4020",[0,.5,0]],[q(2,.4,.06),"#6a4020",[0,.8,-.22]],[q(.08,.5,.45),"#222",[-.85,.25,0]],[q(.08,.5,.45),"#222",[.85,.25,0]]]),ee()),i.define("rail",Ot([[q(1,.12,.12),"#777",[0,.06,.4]],[q(1,.12,.12),"#777",[0,.06,-.4]],[q(.25,.08,1.2),"#4a3424",[0,.02,0]]]),ee({metalness:.7,roughness:.3})),i.define("clock",Ot([[Ct(.5,.5,.1,18),"#2a2a2a",[0,0,0],[Math.PI/2,0,0]],[Ct(.42,.42,.12,18),"#f4f0e0",[0,0,.01],[Math.PI/2,0,0]],[q(.04,.3,.02),"#111",[0,.12,.08]],[q(.22,.04,.02),"#111",[.1,0,.08]]]),ee()),i.define("grate",Ot([...[-.9,-.6,-.3,0,.3,.6,.9].map(t=>[q(.06,3,.06),"#2a2a2a",[t,0,0]])]),ee({metalness:.7})),i.define("pillarCap",Ot([[q(2.4,.3,1.2),"#c8b898"],[q(2,.2,1),"#b8a888",[0,-.25,0]]]),ee()),i.define("scaffold",Ot([[Ct(.06,.06,3.6,5),"#c0c4c8",[-1.4,1.8,.8]],[Ct(.06,.06,3.6,5),"#c0c4c8",[1.4,1.8,.8]],[Ct(.06,.06,3.6,5),"#c0c4c8",[-1.4,1.8,-.8]],[Ct(.06,.06,3.6,5),"#c0c4c8",[1.4,1.8,-.8]],[Ct(.04,.04,4,4),"#a0a4a8",[0,1.8,-.8],[0,0,.9]],[Ct(.04,.04,4,4),"#a0a4a8",[0,1.8,.8],[0,0,-.9]]]),ee({metalness:.7,roughness:.4})),i.define("ladder",Ot([[q(.07,1,.07),"#8a6a40",[-.4,.5,0]],[q(.07,1,.07),"#8a6a40",[.4,.5,0]],[q(.8,.06,.06),"#8a6a40",[0,.25,0]],[q(.8,.06,.06),"#8a6a40",[0,.75,0]]]),ee()),i.define("ropePost",Ot([[Ct(.08,.1,1.4,6),"#5a3a20",[0,.7,0]]]),ee()),i.define("rope",Ct(.035,.035,1,4),ee({color:13150328})),i.define("stringBulb",Me(.09,6),pr(16765056,5),!1),i.define("flag",Ot([[q(2.2,3.2,.04),"#e30a17"]]),ee({side:$e,roughness:.9})),i.define("flagMark",new Ce(2,3),new we({transparent:!0,roughness:.9,map:as(128,192,t=>{t.fillStyle="#fff",t.beginPath(),t.arc(64,82,34,0,7),t.fill(),t.fillStyle="#e30a17",t.beginPath(),t.arc(73,82,27,0,7),t.fill(),t.fillStyle="#fff",t.save(),t.translate(98,82),t.beginPath();for(let e=0;e<10;e++){const n=-Math.PI/2+e*Math.PI/5,s=e%2?6:15;t.lineTo(Math.cos(n)*s,Math.sin(n)*s)}t.fill(),t.restore()})}),!1),i.define("signKahve",new Ce(4,1),new _e({map:ha("KAHVEHANE","#3a1410","#ffcf6a"),toneMapped:!1}),!1),i.define("signLokanta",new Ce(4,1),new _e({map:ha("LOKANTA","#102a2a","#7ff5e8"),toneMapped:!1}),!1),i.define("signMetro",new Ce(5,1),new _e({map:ha("M  KARAKÖY","#0a2a5a","#ffffff"),toneMapped:!1}),!1),i.define("signInsaat",new Ce(4,1),new _e({map:ha("İNŞAAT ALANI","#5a4a0a","#ffe060"),toneMapped:!1}),!1),i.define("teaGlass",Ot([[Ct(.06,.045,.14,8),"#c0392b",[0,.07,0]],[Ct(.08,.08,.015,8),"#ddd",[0,0,0]]]),ee({roughness:.2})),i.define("laundry",Ot([[q(.6,.8,.02),"#e8e8f0",[-.8,-.4,0]],[q(.5,.6,.02),"#d04050",[0,-.3,0]],[q(.55,.9,.02),"#4060c0",[.8,-.45,0]]]),ee({side:$e})),i.define("vine",Ot([[Me(.35,5),"#2f6e2a",[0,0,0]],[Me(.3,5),"#3d8a35",[.25,-.4,.05]],[Me(.28,5),"#2a6025",[-.15,-.8,0]],[Me(.25,5),"#3d8a35",[.1,-1.2,.05]],[Me(.08,4),"#e04060",[.2,-.2,.3]]]),ee()),i.define("train",Ot([[q(10,3,2.2),"#d8dde4",[0,1.9,0]],[q(10,.6,2.25),"#2a4a8a",[0,1,0]],[q(10.05,.25,2.25),"#c0392b",[0,2.2,0]],[q(9.6,.9,2.3),"#1a2230",[0,2.65,0]],[q(10,.3,2),"#333",[0,.35,0]],[Ct(.35,.35,.3,10),"#222",[-3.5,.35,.9],[Math.PI/2,0,0]],[Ct(.35,.35,.3,10),"#222",[3.5,.35,.9],[Math.PI/2,0,0]]]),ee({metalness:.4,roughness:.45})),i.define("trainWin",new Ce(9.4,.8),pr(16769184,1.6),!1),i.define("craneSeg",Ot([[q(.12,2,.12),"#e8b020",[-.6,0,-.6]],[q(.12,2,.12),"#e8b020",[.6,0,-.6]],[q(.12,2,.12),"#e8b020",[-.6,0,.6]],[q(.12,2,.12),"#e8b020",[.6,0,.6]],[q(.08,1.75,.08),"#d8a018",[0,0,-.6],[0,0,.6]],[q(.08,1.75,.08),"#d8a018",[0,0,.6],[0,0,-.6]],[q(1.3,.08,.08),"#d8a018",[0,.95,-.6]],[q(1.3,.08,.08),"#d8a018",[0,.95,.6]]]),ee({metalness:.5,roughness:.5})),i.define("cable",Ct(.03,.03,1,4),ee({color:2236962})),i.define("lantern",Ot([[q(.3,.45,.3),"#2a2a2a",[0,0,0]]]),ee()),i.define("cone",Ot([[Ct(.04,.25,.6,8),"#ff6a10",[0,.3,0]],[Ct(.2,.2,.08,8),"#eee",[0,.32,0]],[q(.55,.05,.55),"#222",[0,.025,0]]]),ee()),i.define("pipe",Ot([[Ct(.5,.5,2.5,12),"#5a5a5a",[0,0,0],[0,0,Math.PI/2]]]),ee({metalness:.4})),i.define("waterfall",new Ce(2.2,6),new _e({color:9431280,transparent:!0,opacity:.55,toneMapped:!1}),!1)}const kt=16,xt=3.6,tn=.5,De=.75,Ie=-ss/2,bg=ss/2;function Sg(i,t){const e=new ds(1453),n={name:"Galata Çatıları",ladders:[],pads:[],platforms:[],crates:[],spawns:[],waterKeys:[[0,ks],[60,17.5],[120,24.5],[180,36],[240,52],[300,no]]},s=(x,w,E,b,S=!0)=>{if(n.ladders.push({x0:x,x1:w,y0:E,y1:b}),S)for(let R=E;R<b-.2;R+=1)t.add("ladder",(x+w)/2,R,Ie+.35,{anchor:null})},a=(x,w)=>{t.add("lampCord",x,w-.4,-.6,{anchor:[x,w+.1]}),t.add("lampShade",x,w-.9,-.6,{anchor:[x,w+.1]}),t.add("bulb",x,w-1.05,-.6,{anchor:[x,w+.1]}),t.light(x,w-1.2,.2,16758880,5,9,[x,w+.1])},r=(x,w)=>{t.add("streetLamp",x,w,-.9,{anchor:[x,w-.2]}),t.add("bulb",x+.75,w+3.55,-.9,{anchor:[x,w-.2],s:1.3}),t.light(x+.75,w+3.3,.3,16760944,7,12,[x,w-.2])};i.fillRect(0,0,Zt,2.5,dt.Bedrock),i.fillRect(6,2.5,Zt-6,kt-.5,dt.Rock),i.fillRect(6,kt-.5,Zt-6,kt,dt.Asphalt),i.fillRect(4,2.5,9,kt,dt.Stone),i.fillRect(Zt-9,2.5,Zt-4,kt,dt.Stone);const o=(x,w,E,b,S=8)=>{const R=w-x;i.clearRect(x,E,w,E+b-R/2),i.fillCircle((x+w)/2,E+b-R/2,R/2,dt.Empty),i.bgRect(x,E,w,E+b,S)};for(let x=11;x<104;x+=12)o(x,x+10,6,7.5,8),i.clearRect(x+9.5,6,x+12.5,8.6),t.add("pillarCap",x+11,6+7.5-4.6,Ie+.8,{anchor:[x+11,11]}),e.chance(.5)?t.add("bench",x+5,6,-1,{anchor:[x+5,5.8]}):t.add("barrel",x+3,6,-.8,{anchor:[x+3,5.8]}),a(x+5,6+7.5-.1);t.add("clock",41,10.5,Ie+.12,{anchor:[41,14]}),i.clearRect(4,6,12,9.5),i.bgRect(4,6,12,9.5,8),t.add("grate",6.2,7.8,.6,{anchor:[6.2,10]}),t.add("waterfall",4.6,4.5,1.2,{anchor:[5,10]}),o(108,204,6,8.5,6);for(const x of[130,156,182])i.fillRect(x-1,6,x+1,14.5,dt.Stone),t.add("pillarCap",x,10.8,Ie+.8,{anchor:[x,12]});i.fillRect(108,6,204,6.5,dt.Concrete);for(let x=109;x<204;x+=1)t.add("rail",x,6.5,-.2,{anchor:[x,6.3]});t.add("train",143,6.5,-.1,{anchor:[143,6.3]}),t.add("trainWin",143,9.1,1.06,{anchor:[143,6.3]}),t.add("train",168.6,6.5,-.1,{anchor:[168.6,6.3]}),t.add("trainWin",168.6,9.1,1.06,{anchor:[168.6,6.3]}),t.add("signMetro",118,12,Ie+.1,{anchor:[118,15]}),t.add("signMetro",194,12,Ie+.1,{anchor:[194,15]});for(const x of[116,122,190,198])t.add("bench",x,6.5,-1,{anchor:[x,6.3]});for(const x of[118,143,169,194])a(x,14.4);o(206,Zt-4,6,4.5,8),i.clearRect(Zt-9,6,Zt-4,9.5),t.add("grate",Zt-6.2,7.8,.6,{anchor:[Zt-6.2,10]}),t.add("waterfall",Zt-4.6,4.5,1.2,{anchor:[Zt-5,10]});for(let x=214;x<Zt-12;x+=14)t.add("pipe",x,9.5,Ie+.6,{anchor:[x,10.7]}),a(x+7,10.4);i.clearRect(206,11.5,214,14.5),i.bgRect(206,11.5,214,14.5,3),n.crates.push({x:210,y:11.6});const c=(x,w,E)=>{i.clearRect(x,E,w,kt),i.bgRect(x,E,w,kt,8),s(x+.3,w-.3,E,kt+1.2)};c(62,65,9),c(105,108,6),c(204,207,6),i.clearRect(103,6,109,8.6);const l=(x,w,E,b,S)=>{const R=w-x,D=Math.max(1,Math.floor(R/5));for(let H=0;H<D;H++){const V=x+R/D*(H+.5);t.add("windowFrame",V,E+1.75,Ie+.1,{anchor:[V,E+1.75]}),t.add("windowGlass",V,E+1.85,Ie+.11,{anchor:[V,E+1.75]})}a(x+R*(.3+e.next()*.4),E+xt-tn);const I=-1.05,z=e.next();z<.25?(t.add("sofa",x+R*.3,E,I,{anchor:[x+R*.3,E-.2]}),t.add("frame",x+R*.3,E+2,Ie+.1,{anchor:[x+R*.3,E+2]})):z<.5?(t.add("shelf",x+R*.75,E,Ie+.35,{anchor:[x+R*.75,E-.2]}),t.add("table",x+R*.35,E,I,{anchor:[x+R*.35,E-.2]})):z<.75?(t.add("carpet",x+R*.5,E+1.9,Ie+.08,{anchor:[x+R*.5,E+2]}),t.add("plant",x+R*.2,E,I,{anchor:[x+R*.2,E-.2]})):(t.add("crate",x+R*.7,E,I,{anchor:[x+R*.7,E-.2]}),t.add("barrel",x+R*.6,E,I,{anchor:[x+R*.6,E-.2]}))},h=x=>{const w=x.gy??kt,{x0:E,x1:b,floors:S,tint:R}=x,D=w+S*xt,I=[7,1,2,6,7,5,4,7];for(let z=0;z<S;z++){const H=w+z*xt;if(i.bgRect(E+De,H,b-De,H+xt,I[(z+R)%I.length]),i.fillRect(E,H,E+De,H+xt,dt.Plaster,R),i.fillRect(b-De,H,b,H+xt,dt.Plaster,R),i.fillRect(E,H+xt-tn,b,H+xt,dt.Plaster,R),i.fillRect(E-.25,H+xt-tn,E,H+xt,dt.Brick),i.fillRect(b,H+xt-tn,b+.25,H+xt,dt.Brick),z<S-1){const V=z%2===0;if(x.stairs&&b-E>17){const B=V?1:-1,U=V?E+De+1.2:b-De-1.2;for(let lt=0;lt<8;lt++){const Pt=U+B*lt*.7,ie=Pt+B*.7;i.fillRect(Math.min(Pt,ie),Math.max(H,H+(lt+1)*.45-.75),Math.max(Pt,ie),H+(lt+1)*.45,dt.Wood)}const tt=U+B*2,J=U+B*5.8;i.clearRect(Math.min(tt,J),H+xt-tn,Math.max(tt,J),H+xt)}else{const B=V?E+De+.6:b-De-2.6;i.clearRect(B,H+xt-tn,B+2,H+xt),s(B+.2,B+1.8,H,H+xt+1.1)}}l(E+De,b-De,H);for(const V of[-1,1]){const B=V<0?x.balconyL:x.balconyR;if(!B||!B.includes(z))continue;const U=V<0?E:b-De;i.clearRect(U,H,U+De,H+2.5);const tt=V<0?E-2.4:b,J=V<0?E:b+2.4;i.fillRect(tt,H-.4,J,H,dt.Concrete);const lt=(tt+J)/2;t.add("railing",lt,H,-1.2,{anchor:[lt,H-.2]}),t.add("flowerBox",lt,H+.95,-1.2,{anchor:[lt,H-.2]})}}if(x.doorL!==!1&&i.clearRect(E,w,E+De,w+2.6),x.doorR!==!1&&i.clearRect(b-De,w,b,w+2.6),x.roof==="flat")i.fillRect(E,D,E+.5,D+1,dt.Concrete),i.fillRect(b-.5,D,b,D+1,dt.Concrete);else{const H=Math.min(3,(b-E)*.14);i.fillPoly([[E-.9,D],[b+.9,D],[b+.9,D+.5],[(E+b)/2,D+H],[E-.9,D+.5]],dt.Tile),t.add("chimney",E+(b-E)*.25,D+H*.45,-.6,{anchor:[E+(b-E)*.25,D+.3]})}if(x.tank){const z=E+(b-E)*.72,H=D+(x.roof==="flat"?0:Math.min(3,(b-E)*.14)*.45);t.add("tankDecor",z,H-.2,Ie+1.4,{anchor:[z,D-.2]}),i.fillRect(z-1.3,H+1.5,z+1.3,H+3.8,dt.Metal),n.crates.push({x:z,y:H+3.9})}else x.roof==="flat"&&t.add("antenna",E+3,D,-.8,{anchor:[E+3,D-.2]});if(x.shop==="kahve"){t.add("signKahve",(E+b)/2,w+xt-tn-.7,Ie+.12,{anchor:[(E+b)/2,w+xt-.2]});for(let z=E+3;z<b-3;z+=3.5)t.add("table",z,w,-.9,{anchor:[z,w-.2]}),t.add("chair",z-.8,w,-.9,{ry:1.2,anchor:[z,w-.2]}),t.add("chair",z+.8,w,-.9,{ry:-1.2,anchor:[z,w-.2]}),t.add("teaGlass",z+.1,w+.82,-.7,{anchor:[z,w-.2]})}if(x.shop==="lokanta"){t.add("signLokanta",(E+b)/2,w+xt-tn-.7,Ie+.12,{anchor:[(E+b)/2,w+xt-.2]}),t.add("awning",E-1.4,w+2.9,.2,{ry:Math.PI/2,anchor:[E,w+xt-.2]});for(let z=E+2.5;z<b-2;z+=3.2)t.add("table",z,w,-.9,{anchor:[z,w-.2]}),t.add("chair",z+.8,w,-.9,{ry:-1.2,anchor:[z,w-.2]})}if(x.hidden!==void 0){const z=x.hidden,H=w+z*xt,V=b-De-6,B=b-De;i.fillRect(V,H,V+De,H+xt,dt.Brick),i.fillRect(B,H,B+De,H+xt,dt.Plaster,R),i.fillRect(V,H+xt-tn,B+De,H+xt,dt.Plaster,R),n.crates.push({x:(V+B)/2+.4,y:H+.05})}x.flag&&(t.add("flag",E+(b-E)*.62,D-xt*1.6,Ie+.3,{anchor:[E+(b-E)*.62,D-.2]}),t.add("flagMark",E+(b-E)*.62,D-xt*1.6,Ie+.33,{anchor:[E+(b-E)*.62,D-.2]}));for(let z=0;z<2;z++){const H=z?b+.1:E-.1,V=w+xt*(1+e.next()*(S-1));t.add("vine",H,V,bg-.2,{anchor:[z?b-.3:E+.3,V]})}return D};h({x0:9,x1:29,floors:7,tint:1,tank:!0,stairs:!0,balconyR:[1,3,5],doorL:!1}),i.fillRect(29,kt+xt*2-.4,33.5,kt+xt*2,dt.Wood),i.fillRect(29,kt+xt*4-.4,33.5,kt+xt*4,dt.Wood),s(30,31.5,kt,kt+xt*4+1.1),h({x0:34,x1:51,floors:5,tint:2,shop:"lokanta",balconyL:[2,4],roof:"tile"}),h({x0:52,x1:61,floors:9,tint:6,roof:"flat",balconyR:[3,6]}),i.fillRect(61,kt+xt*3-.4,68,kt+xt*3,dt.Wood),h({x0:68,x1:93,floors:12,tint:3,shop:"kahve",stairs:!0,flag:!0,tank:!0,balconyL:[3,5,9],balconyR:[2,6,10]}),h({x0:95,x1:112,floors:8,tint:4,tank:!1,roof:"flat",balconyR:[2,4,6],hidden:7});const u=112,d=122,p=kt+8*xt,v=kt+7*xt;for(let x=u;x<d;x+=.5){const w=(x-u)/(d-u),E=p+(v-p)*w-Math.sin(w*Math.PI)*1.2;i.fillRect(x,E-.25,x+.5,E+0,dt.Wood)}t.add("ropePost",u+.3,p,-1.3,{anchor:[u-.5,p-.2]}),t.add("ropePost",d+.3,v,-1.3,{anchor:[d+1,v-.2]});for(let x=0;x<10;x++){const w=(x+.5)/10,E=u+(d-u)*w,b=p+(v-p)*w-Math.sin(w*Math.PI)*1.2+1.2;t.add("rope",E,b,-1.3,{rz:Math.PI/2+(v-p)/(d-u),s:[1,1.05,1],anchor:[E,b-1.35]})}h({x0:122,x1:149,floors:7,tint:5,stairs:!0,tank:!0,balconyR:[1,3,5]}),n.pads.push({x:153.5,y:kt,power:25,anchor:[153.5,kt-.2],alive:!0,cooldown:0}),n.pads.push({x:114.5,y:kt,power:23,anchor:[114.5,kt-.2],alive:!0,cooldown:0});for(const x of[151,157])t.add("table",x,kt,-.9,{anchor:[x,kt-.2]}),t.add("chair",x+.8,kt,-.9,{ry:-1,anchor:[x,kt-.2]});h({x0:159,x1:178,floors:10,tint:7,roof:"tile",balconyL:[2,4,7],hidden:9,tank:!1});const f=184,m=212,g=13;i.fillRect(f-1,kt-.5,m+10,kt+.5,dt.Concrete);for(let x=0;x<g;x++){const w=kt+x*xt;for(const E of[f,f+9,f+18,m-.8])i.fillRect(E,w,E+.8,w+xt,dt.Concrete);{const E=x%2?f+2:m-5;i.fillRect(f,w+xt-tn,E,w+xt,dt.Concrete),i.fillRect(E+3,w+xt-tn,m+.4,w+xt,dt.Concrete),s(E+.4,E+2.6,w,w+xt+1.1),i.fillRect(f+.8,w+xt-tn-.25,m-.8,w+xt-tn,dt.Metal)}x%3===1&&i.bgRect(f+.8,w,f+9,w+xt,8),x%2===0&&t.add("crate",f+5+x%3*4,w,-.9,{anchor:[f+5+x%3*4,w-.2]}),x%3===0&&t.add("cone",f+12,w,-.4,{anchor:[f+12,w-.2]}),a(f+14,w+xt-tn)}t.add("signInsaat",f+5,kt+2,Ie+.12,{anchor:null});for(let x=1;x<10;x++){const w=kt+x*xt;i.fillRect(m+.4,w-.3,m+6,w,dt.Wood),t.add("scaffold",m+3.2,w-xt,-.3,{anchor:[m+3.2,w-.1]})}n.platforms.push({kind:"elevator",ax:m+8,ay:kt+.5,bx:m+8,by:kt+9*xt,period:16,phase:0,w:3.2,h:.4,x:0,y:0,vx:0,vy:0});const y=m+12.5,M=84;i.fillRect(y-.75,kt,y+.75,M,dt.Metal),i.fillRect(f+2,M,y+8,M+.8,dt.Metal);for(let x=kt+1;x<M;x+=2)t.add("craneSeg",y,x,-.9,{anchor:null,s:[1.4,1,1]});for(let x=f+3;x<y+8;x+=2)t.add("craneSeg",x,M+.4,-.9,{anchor:null,rz:Math.PI/2,s:[1,1,1]});s(y-.2,y+1.6,kt,M+1.2,!1),n.platforms.push({kind:"crane",ax:f+4,ay:70,bx:y-4,by:70,period:18,phase:.3,w:4.2,h:.6,x:0,y:0,vx:0,vy:0}),n.crates.push({x:y+6,y:M+.9}),h({x0:238,x1:260,floors:9,tint:2,stairs:!0,tank:!0,balconyL:[2,6],balconyR:[1,4,7]});const _=h({x0:263,x1:281,floors:4,tint:4,roof:"flat",shop:"kahve"});i.fillRect(266,_,267,_+9,dt.Metal),i.fillRect(277,_,278,_+9,dt.Metal),i.fillRect(264.5,_+9,279.5,_+9.6,dt.Metal),i.fillRect(265.5,_+9.6,278.5,_+15,dt.Metal),t.add("tankDecor",272,_+9.6-2.4,Ie+1.4,{anchor:null,s:[4.6,2.2,1]}),s(270.5,272.5,_,_+9.8),n.crates.push({x:272,y:_+15.1});for(const x of[32,58.5,94,117,151,158,181,236,262,285])r(x,kt);const P=(x,w,E,b)=>{const S=Math.floor(Math.hypot(E-x,b-w)/.9);for(let R=1;R<S;R++){const D=R/S,I=x+(E-x)*D,z=w+(b-w)*D-Math.sin(D*Math.PI)*1.4;t.add("stringBulb",I,z,-1.25,{anchor:[R<S/2?x-.6:E+.6,(R<S/2?w:b)-.3]})}};P(29,kt+xt*3-.2,34,kt+xt*3-.2),P(51,kt+xt*2.6,52,kt+xt*2.6),P(61,kt+xt*4.5,68,kt+xt*4.5),P(149,kt+xt*2.5,159,kt+xt*2.5),P(93,kt+xt*3.3,95,kt+xt*3.3),P(260,kt+xt*2.5,263,kt+xt*2.5),t.add("laundry",31.5,kt+xt*3.5,-1.1,{anchor:[29.3,kt+xt*3.5]}),t.add("laundry",64.5,kt+xt*5.3,-1.1,{anchor:[61.3,kt+xt*5.3]}),i.fillRect(140,64,147,64.6,dt.Metal),n.crates.push({x:143.5,y:64.7});for(let x=10;x<Zt-10;x+=1.5)for(let w=i.h-2;w>2;w--){const E=Math.floor(x/K);if(!i.solidCell(E,w)||i.solidCell(E,w+1))continue;const b=(w+1)*K;b<ks+2||i.boxSolid(x-.4,b+.05,x+.4,b+2.1)||!i.solidAt(x-.4,b-.1)||!i.solidAt(x+.4,b-.1)||n.spawns.push({x,y:b,zone:Math.floor(x/50)})}return n}class nh{constructor(t={quality:2}){this.group=new fe,this.ferries=[],this.gullData=[],this.tmpM=new ce,this.time=0;const e=this.centerX=t.centerX??Zt/2,n=t.width??Zt+600,s=new ds(7),a=new Le({depthWrite:!1,uniforms:{uTime:{value:0},uSun:{value:new rt(.62,.36)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} ",fragmentShader:`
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
        }`});this.sky=new yt(new Ce(n*3.2,1400),a),this.sky.position.set(e,380,-900),this.sky.renderOrder=-10,this.group.add(this.sky);const r=this.skyline(s,n*1.8,3811932,5913200,2.4,1);r.position.set(e,0,-520),this.group.add(r);const o=this.skyline(s,n*1.3,4928614,6965888,1.6,.7);o.position.set(e+60,0,-330),this.group.add(o);const c=this.galataTower();c.position.set(e+30,18,-330),c.scale.setScalar(2.4),this.group.add(c);const l=new Ce(.9,.9),h=new _e({color:new Rt(1,.75,.4).multiplyScalar(2.2),toneMapped:!1,fog:!0}),u=t.quality>=2?1400:600,d=new Us(l,h,u);for(let f=0;f<u;f++){const m=s.chance(.5)?-515:-325,g=e+(s.next()-.5)*n*(m<-400?1.7:1.25),y=6+Math.pow(s.next(),1.6)*(m<-400?34:22),M=.6+s.next()*1.4;this.tmpM.makeScale(M,M,M).setPosition(g,y,m),d.setMatrixAt(f,this.tmpM)}d.frustumCulled=!1,this.group.add(d);for(let f=0;f<4;f++){const m=this.ferry(),g=-60-f*45,y=e-n*.6,M=e+n*.6;m.position.set(y+s.next()*(M-y),4.6,g);const _=(3+s.next()*3)*(f%2?-1:1);_<0&&(m.rotation.y=Math.PI),m.scale.setScalar(1.6+f*.25),this.group.add(m),this.ferries.push({g:m,speed:_,x0:y,x1:M})}const p=Ot([[q(.5,.12,.16),"#f4f4f4"],[q(.9,.04,.3),"#e8e8ee",[-.55,.12,0],[0,0,.45]],[q(.9,.04,.3),"#e8e8ee",[.55,.12,0],[0,0,-.45]],[q(.2,.05,.31),"#333",[-.98,.33,0],[0,0,.45]],[q(.2,.05,.31),"#333",[.98,.33,0],[0,0,-.45]]]),v=26;this.gulls=new Us(p,new we({vertexColors:!0,roughness:.8}),v);for(let f=0;f<v;f++)this.gullData.push({x:e+(s.next()-.5)*n,y:40+s.next()*50,z:-10-s.next()*60,vx:(4+s.next()*4)*(s.chance(.5)?1:-1),ph:s.next()*6,s:.9+s.next()*.6});this.gulls.frustumCulled=!1,this.group.add(this.gulls)}skyline(t,e,n,s,a,r){const o=[],c=new Rt(n),l=new Rt(s);let h=-e/2;for(;h<e/2;){const p=(6+t.next()*12)*a,v=(4+t.next()*10)*a,f=c.clone().lerp(l,t.next());if(o.push([q(p,v,4),"#"+f.getHexString(),[h+p/2,4+v/2+Math.sin(h*.004)*6*a+6,0]]),t.next()<.12*r){const m=h+p/2,g=4+v+Math.sin(h*.004)*6*a+6,y=(5+t.next()*3)*a;o.push([q(y*3,y*1.2,6),"#"+f.getHexString(),[m,g+y*.6,0]]),o.push([Me(y,14),"#"+f.clone().multiplyScalar(1.1).getHexString(),[m,g+y*1.2,0]]),o.push([Me(y*.55,10),"#"+f.getHexString(),[m-y*1.2,g+y*1,0]]),o.push([Me(y*.55,10),"#"+f.getHexString(),[m+y*1.2,g+y*1,0]]);const M=t.chance(.5)?4:2;for(let _=0;_<M;_++){const P=(_<2?1:1.6)*(_%2?1:-1)*y*1.9,x=y*(2.4+(_<2?.3:0));o.push([Ct(.35*a,.45*a,x,6),"#"+f.clone().multiplyScalar(1.15).getHexString(),[m+P,g+x/2,0]]),o.push([new ns(.6*a,2.6*a,6),"#"+f.getHexString(),[m+P,g+x+1.3*a,0]])}}h+=p*(.6+t.next()*.5)}const u=Ot(o);return new yt(u,new _e({vertexColors:!0,fog:!0}))}galataTower(){const t=new fe,e=new we({color:10128026,roughness:.9}),n=new we({color:4864602,roughness:.9}),s=new we({color:3813456,roughness:.6,metalness:.3}),a=new yt(new An(3.4,3.8,22,20),e);a.position.y=11,t.add(a);const r=new yt(new An(4.2,4.2,.6,20),n);r.position.y=22.3,t.add(r);const o=new yt(new An(3.2,3.3,3.6,20),e);o.position.y=24.2,t.add(o);const c=new yt(new ns(3.6,7.5,20),s);c.position.y=29.8,t.add(c);const l=new yt(new An(.05,.12,2.2,6),s);l.position.y=34.6,t.add(l);const h=new _e({color:new Rt(1,.75,.45).multiplyScalar(2.5),toneMapped:!1});for(let u=0;u<9;u++){const d=-Math.PI/2+(u-4)*.33,p=new yt(new Ce(.55,1.3),h);if(p.position.set(Math.cos(d)*3.25,24.2,-Math.sin(d)*3.25),p.lookAt(Math.cos(d)*10,24.2,-Math.sin(d)*10),t.add(p),u%2===0)for(const v of[8,15]){const f=p.clone();f.position.y=v,f.position.multiplyScalar(1),f.position.set(Math.cos(d)*3.65,v,-Math.sin(d)*3.65),t.add(f)}}return new _e({color:16756848,transparent:!0,opacity:.25,depthWrite:!1,toneMapped:!1,blending:Kn}),new yt(new Je(30,20,10,0,Math.PI*2,0,Math.PI/2),new _e({color:4206682,fog:!0})),t}ferry(){const t=new fe,e=Ot([[q(14,1.6,3.2),"#f2f2f2",[0,.8,0]],[q(14.2,.5,3.3),"#2a2a2a",[0,.1,0]],[q(11,1.3,2.9),"#f6f6f6",[0,2.25,0]],[q(8,1.1,2.6),"#ececec",[0,3.45,0]],[Ct(.55,.6,2,10),"#e8e8e8",[.5,5,0]],[Ct(.58,.58,.5,10),"#222",[.5,6,0]],[q(14.3,.18,3.32),"#c0392b",[0,1.55,0]]]);t.add(new yt(e,new we({vertexColors:!0,roughness:.5})));const n=new _e({color:new Rt(1,.85,.55).multiplyScalar(2.4),toneMapped:!1}),s=new yt(new Ce(10.4,.5),n);s.position.set(0,2.3,1.47),t.add(s);const a=new yt(new Ce(7.4,.45),n);a.position.set(0,3.5,1.32),t.add(a);const r=new _e({color:16760944,transparent:!0,opacity:.35,blending:Kn,depthWrite:!1,toneMapped:!1}),o=new yt(new Ce(11,5),r);return o.rotation.x=-Math.PI/2,o.position.set(0,.05,3.5),t.add(o),t}update(t){this.time+=t,this.sky.material.uniforms.uTime.value=this.time;for(const r of this.ferries)r.g.position.x+=r.speed*t,r.speed>0&&r.g.position.x>r.x1&&(r.g.position.x=r.x0),r.speed<0&&r.g.position.x<r.x0&&(r.g.position.x=r.x1),r.g.position.y=4.6+Math.sin(this.time*.8+r.x0)*.08;const e=new hi,n=new dn,s=new L,a=new L;this.gullData.forEach((r,o)=>{r.x+=r.vx*t,r.x>this.centerX+400&&(r.x=this.centerX-400),r.x<this.centerX-400&&(r.x=this.centerX+400);const c=Math.sin(this.time*9+r.ph);n.set(0,r.vx>0?0:Math.PI,Math.sin(this.time*.7+r.ph)*.15),e.setFromEuler(n),s.set(r.s,r.s*(.6+c*.5),r.s),a.set(r.x,r.y+Math.sin(this.time*.9+r.ph)*1.5,r.z),this.tmpM.compose(a,e,s),this.gulls.setMatrixAt(o,this.tmpM)}),this.gulls.instanceMatrix.needsUpdate=!0}}class ih{constructor(t,e=7){this.frontZ=e,this.group=new fe,this.uniforms={uTime:{value:0},uLevel:{value:0},uCam:{value:new L},uSky:{value:new Rt(.85,.45,.6)},uTense:{value:0}},this.level=t;const n=Zt+1600,s=new Ce(n,900,220,60);s.rotateX(-Math.PI/2),s.translate(Zt/2,0,-450+e);const a=`
      uniform float uTime; uniform float uLevel; uniform vec3 uCam; uniform vec3 uSky; uniform float uTense;
      float wave(vec2 p){
        return sin(p.x*0.35+uTime*1.6)*0.22 + sin(p.x*0.9-uTime*2.3+p.y*0.4)*0.09 + sin((p.x+p.y)*0.18+uTime*0.9)*0.3;
      }`,r=new Le({transparent:!0,depthWrite:!0,uniforms:this.uniforms,vertexShader:a+`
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
        }`});this.surf=new yt(s,r),this.surf.frustumCulled=!1,this.surf.renderOrder=5,this.group.add(this.surf);const o=new Ce(n,1,300,1);o.translate(Zt/2,-.5,e);const c=new Le({transparent:!0,depthWrite:!1,uniforms:this.uniforms,vertexShader:a+`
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
        }`});this.front=new yt(o,c),this.front.frustumCulled=!1,this.front.renderOrder=6,this.group.add(this.front)}setTense(t){this.uniforms.uTense.value=t}update(t,e){this.uniforms.uTime.value+=t,this.uniforms.uLevel.value=this.level,this.uniforms.uCam.value.copy(e.position)}}class wg{constructor(t,e){this.scene=t,this.terrain=new ng,this.group=new fe,this.props=new _g(this.terrain),Mg(this.props),this.data=Sg(this.terrain,this.props),this.props.finalize(),this.terrain.dirty.clear(),this.terrainRenderer=new vg(this.terrain,e),this.terrainRenderer.update(-1),this.background=new nh({quality:e}),this.water=new ih(ks),this.lightPool=new yg(t,this.props,[2,4,6,8][e]),this.group.add(this.background.group,this.terrainRenderer.group,this.props.group,this.water.group),t.add(this.group)}update(t,e,n,s){this.terrainRenderer.update(16),this.background.update(t),this.water.update(t,e),this.lightPool.update(t,n,s)}dispose(){this.scene.remove(this.group),this.terrainRenderer.dispose(),this.props.dispose(),this.group.traverse(t=>{const e=t;e.isMesh&&e.geometry?.dispose()})}}class Zl{constructor(t,e,n){this.max=t,this.ps=[],this.free=[];const s=new Ce(1,1),a=this.geo=new Fm;a.index=s.index,a.setAttribute("position",s.attributes.position),a.setAttribute("uv",s.attributes.uv),this.aOff=new Ki(new Float32Array(t*3),3),this.aCol=new Ki(new Float32Array(t*4),4),this.aSz=new Ki(new Float32Array(t*2),2),this.aOff.setUsage(La),this.aCol.setUsage(La),this.aSz.setUsage(La),a.setAttribute("iOff",this.aOff),a.setAttribute("iCol",this.aCol),a.setAttribute("iSz",this.aSz),a.instanceCount=0;const r=new Le({transparent:!0,depthWrite:!1,blending:e?Kn:Si,vertexShader:`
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
          gl_FragColor = vec4(vCol.rgb, vCol.a * a); }`});r.toneMapped=!1,this.mesh=new yt(a,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=e?9:8;for(let o=t-1;o>=0;o--)this.free.push(o),this.ps.push({alive:!1})}spawn(t){const e=this.free.pop();e!==void 0&&Object.assign(this.ps[e],t,{alive:!0,life:t.max})}update(t,e){let n=0;for(let s=0;s<this.max;s++){const a=this.ps[s];if(!a.alive)continue;if(a.life-=t,a.life<=0){a.alive=!1,this.free.push(s);continue}a.vy-=Wn*a.grav*t,a.vx+=e*.6*t*(a.grav<.1?1:.2);const r=Math.exp(-a.drag*t);a.vx*=r,a.vy*=r,a.vz*=r,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.size+=a.grow*t,a.rot+=a.vr*t;const o=a.life/a.max;this.aOff.setXYZ(n,a.x,a.y,a.z),this.aCol.setXYZW(n,a.r,a.g,a.b,a.a*Math.min(1,o*2.2)*Math.min(1,(1-o)*12+.2)),this.aSz.setXY(n,Math.max(.01,a.size),a.rot),n++}this.geo.instanceCount=n,this.aOff.needsUpdate=!0,this.aCol.needsUpdate=!0,this.aSz.needsUpdate=!0}}class Tg{constructor(t,e){this.terrain=t,this.group=new fe,this.debris=[],this.m=new ce,this.q=new hi,this.e=new dn,this.v=new L,this.sc=new L,this.wind=0;const n=[.4,.7,1,1.3][e];this.smoke=new Zl(Math.floor(1400*n),!1,!0),this.fire=new Zl(Math.floor(1e3*n),!0,!1),this.group.add(this.smoke.mesh,this.fire.mesh),this.maxDebris=Math.floor(260*n),this.debrisMesh=new Us(new Ze(1,1,1),new we({roughness:.9}),this.maxDebris),this.debrisMesh.castShadow=e>=2,this.debrisMesh.frustumCulled=!1,this.debrisMesh.count=0,this.debrisMesh.instanceColor=new Ki(new Float32Array(this.maxDebris*3),3),this.group.add(this.debrisMesh)}puff(t,e,n,s={}){const a=s.color??[.55,.5,.52];for(let r=0;r<n;r++){const o=Math.random()*Math.PI*2,c=(s.speed??3)*(.3+Math.random()),l=.8+Math.random()*.4;this.smoke.spawn({x:t+(Math.random()-.5)*.4,y:e+(Math.random()-.5)*.4,z:(s.z??.6)+(Math.random()-.5)*1.2,vx:Math.cos(o)*c,vy:Math.sin(o)*c+(s.up??1),vz:(Math.random()-.5)*c*.5,max:(s.life??1.6)*(.6+Math.random()*.8),size:(s.size??1)*(.6+Math.random()*.6),grow:(s.size??1)*1.2,r:a[0]*l,g:a[1]*l,b:a[2]*l,a:s.a??.75,drag:2.2,grav:s.grav??-.04,rot:Math.random()*6,vr:(Math.random()-.5)*2})}}sparks(t,e,n,s={}){const a=s.color??[3,1.6,.5];for(let r=0;r<n;r++){const o=Math.random()*Math.PI*2,c=(s.speed??10)*(.3+Math.random());this.fire.spawn({x:t,y:e,z:(s.z??.8)+(Math.random()-.5),vx:Math.cos(o)*c,vy:Math.sin(o)*c,vz:(Math.random()-.5)*3,max:(s.life??.6)*(.5+Math.random()),size:(s.size??.25)*(.5+Math.random()),grow:-.1,r:a[0],g:a[1],b:a[2],a:1,drag:1.5,grav:s.grav??.6,rot:0,vr:0})}}flame(t,e,n,s,a=.5){this.fire.spawn({x:t+(Math.random()-.5)*.1,y:e,z:.1+(Math.random()-.5)*.2,vx:n+(Math.random()-.5),vy:s,vz:0,max:.25+Math.random()*.15,size:a,grow:-a*1.5,r:3,g:1.4+Math.random()*.6,b:.4,a:1,drag:3,grav:0,rot:0,vr:0})}glow(t,e,n,s,a=.25,r=.9){this.fire.spawn({x:t,y:e,z:r,vx:0,vy:0,vz:0,max:a,size:n,grow:n*2,r:s[0],g:s[1],b:s[2],a:1,drag:0,grav:0,rot:0,vr:0})}explosion(t,e,n){this.glow(t,e,n*3.2,[3,1.8,.8],.22),this.glow(t,e,n*1.6,[4,3.4,2.4],.12);for(let s=0;s<14+n*6;s++){const a=Math.random()*Math.PI*2,r=n*(2+Math.random()*5);this.fire.spawn({x:t,y:e,z:.8+(Math.random()-.5)*1.5,vx:Math.cos(a)*r,vy:Math.sin(a)*r+2,vz:(Math.random()-.5)*2,max:.35+Math.random()*.35,size:n*(.5+Math.random()*.6),grow:n*.8,r:3,g:1.2+Math.random(),b:.3,a:1,drag:4,grav:-.1,rot:0,vr:0})}this.sparks(t,e,10+n*6,{speed:n*9}),this.puff(t,e,10+n*6,{size:n*.9,speed:n*2.5,life:2.4,color:[.32,.28,.3],up:1.5}),this.puff(t,e,6+n*3,{size:n*.6,speed:n*4,life:1.2,color:[.7,.62,.55],up:.5,grav:.2})}splash(t,e,n=24,s=1){for(let a=0;a<n;a++){const r=Math.PI*(.2+Math.random()*.6),o=(6+Math.random()*8)*s;this.smoke.spawn({x:t+(Math.random()-.5)*.8,y:e,z:1+(Math.random()-.5)*2,vx:Math.cos(r)*o*.5,vy:Math.sin(r)*o,vz:(Math.random()-.5)*2,max:.8+Math.random()*.5,size:.25+Math.random()*.35,grow:.2,r:.85,g:.97,b:1,a:.95,drag:.6,grav:1,rot:0,vr:0})}}bubbles(t,e,n=6){for(let s=0;s<n;s++)this.smoke.spawn({x:t+(Math.random()-.5),y:e,z:1.5,vx:0,vy:2+Math.random()*2,vz:0,max:1.2,size:.15+Math.random()*.2,grow:0,r:.8,g:1,b:1,a:.7,drag:1,grav:-.05,rot:0,vr:0})}addDebris(t,e,n,s,a,r=.22){let o=this.debris.find(c=>!c.alive);o||(this.debris.length>=this.maxDebris?o=this.debris.reduce((c,l)=>c.life<l.life?c:l):(o={},this.debris.push(o))),Object.assign(o,{x:t,y:e,z:(Math.random()-.5)*2.4,vx:s,vy:a,vz:(Math.random()-.5)*2,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,vr:(Math.random()-.5)*14,s:r*(.6+Math.random()*.9),life:4+Math.random()*3,color:n,alive:!0,rest:0})}update(t){this.smoke.update(t,this.wind),this.fire.update(t,this.wind);let e=0;for(const n of this.debris){if(!n.alive)continue;if(n.life-=t,n.life<=0){n.alive=!1;continue}if(n.rest<1){n.vy-=Wn*t;const a=n.x+n.vx*t,r=n.y+n.vy*t;this.terrain&&this.terrain.solidAt(a,r)?(this.terrain.solidAt(a,n.y)?this.terrain.solidAt(n.x,r)?(n.vx*=-.3,n.vy*=-.3):(n.y=r,n.vx*=-.4):(n.x=a,n.vy*=-.3,n.vx*=.6),n.vr*=.6,Math.abs(n.vy)<1&&Math.abs(n.vx)<1&&(n.rest+=t*4)):(n.x=a,n.y=r),n.z+=n.vz*t,n.rx+=n.vr*t,n.rz+=n.vr*.7*t}const s=Math.min(1,n.life);this.e.set(n.rx,n.ry,n.rz),this.q.setFromEuler(this.e),this.v.set(n.x,n.y,n.z),this.sc.setScalar(n.s*s),this.m.compose(this.v,this.q,this.sc),this.debrisMesh.setMatrixAt(e,this.m),this.debrisMesh.setColorAt(e,n.color),e++}this.debrisMesh.count=e,this.debrisMesh.instanceMatrix.needsUpdate=!0,this.debrisMesh.instanceColor&&(this.debrisMesh.instanceColor.needsUpdate=!0)}}class Eg{constructor(t){this.x=Zt/2,this.y=30,this.dist=34,this.tx=this.x,this.ty=this.y,this.tdist=34,this.minDist=12,this.maxDist=160,this.manualUntil=0,this.manual=!1,this.overview=!1,this.shakeAmt=0,this.shakeT=0,this.time=0,this.followX=0,this.followY=0,this.followActive=!1,this.cam=new en(36,t,.5,2e3)}halfExtents(t=this.dist){const e=Math.tan(Yo.degToRad(this.cam.fov/2))*t;return[e*this.cam.aspect,e]}follow(t,e){this.followX=t,this.followY=e,this.followActive=!0}pan(t,e,n){const[,s]=this.halfExtents(),a=s*2/n;this.tx-=t*a,this.ty+=e*a,this.x=this.tx,this.y=this.ty,this.manual=!0,this.overview=!1}zoomBy(t){this.tdist=Be(this.tdist*t,this.minDist,this.maxDist),this.overview=!1}setOverview(t){this.overview=t,t&&(this.manual=!1)}recenter(){this.manual=!1,this.overview=!1,this.tdist=Math.min(this.tdist,40)}shake(t){this.shakeAmt=Math.min(1.6,this.shakeAmt+t)}overviewDist(){const t=Math.tan(Yo.degToRad(this.cam.fov/2));return Math.max(Zt*.52/(t*this.cam.aspect),wn*.52/t)}update(t,e=!0){this.time+=t,this.overview?(this.tx=Zt/2,this.ty=wn*.48,this.tdist=this.overviewDist()):!this.manual&&this.followActive&&(this.tx=this.followX,this.ty=this.followY+1.5);const n=this.overview?3:this.manual?30:5;this.x=ur(this.x,this.tx,n,t),this.y=ur(this.y,this.ty,n,t),this.dist=ur(this.dist,this.tdist,6,t);const[s,a]=this.halfExtents(),r=Math.max(0,Zt/2-s+20),o=Math.min(a-4,wn/2),c=Math.max(o,wn+6-a);this.x=Be(this.x,Zt/2-r,Zt/2+r),this.y=Be(this.y,o,c),this.manual&&(this.tx=Be(this.tx,Zt/2-r,Zt/2+r),this.ty=Be(this.ty,o,c));let l=0,h=0;this.shakeAmt>.001&&e&&(this.shakeT+=t*40,l=(Math.sin(this.shakeT*1.3)+Math.sin(this.shakeT*2.7))*.25*this.shakeAmt,h=(Math.cos(this.shakeT*1.7)+Math.sin(this.shakeT*3.1))*.25*this.shakeAmt),this.shakeAmt*=Math.exp(-t*5);const u=Math.max(this.dist,ss/2+4),d=u*.13;this.cam.position.set(this.x+l,this.y+d+h,u+ss/2),this.cam.lookAt(this.x+l*.5,this.y+h*.5,0),this.cam.far=u+1500,this.cam.updateProjectionMatrix()}screenToWorld(t,e,n,s){const r=new L(t/n*2-1,-(e/s)*2+1,.5).unproject(this.cam).sub(this.cam.position).normalize(),o=-this.cam.position.z/r.z;return[this.cam.position.x+r.x*o,this.cam.position.y+r.y*o]}worldToScreen(t,e,n,s,a){const r=new L(t,e,n).project(this.cam);return[(r.x*.5+.5)*s,(-r.y*.5+.5)*a,r.z<1]}}const Ql=new Map;function Vt(i,t=.7,e=0,n={}){const s=i+t+e+(n.map?n.map.uuid:"")+(n.emissive??"");let a=Ql.get(s);return a||(a=new we({color:i,roughness:t,metalness:e,...n}),Ql.set(s,a)),a}const ba=new Map;function tc(i,t){const e=i+t;let n=ba.get(e);return n||(n=as(64,64,s=>{s.fillStyle=i,s.fillRect(0,0,64,64),s.fillStyle=t;for(let a=4;a<64;a+=12)s.fillRect(a,0,2,64)}),n.wrapS=n.wrapT=Ps,n.repeat.set(3,1),ba.set(e,n)),n}function ec(i,t){const e="tr"+i+t;let n=ba.get(e);return n||(n=as(64,64,s=>{s.fillStyle=i,s.fillRect(0,0,64,64),s.fillStyle=t,s.fillRect(0,0,6,64),s.fillRect(12,0,6,64)}),ba.set(e,n)),n}const gt={sph:new Je(1,20,16),sphLo:new Je(1,10,8),cyl:new An(1,1,1,12),cap:new wo(1,1,6,12),box:new Ze(1,1,1),torus:new wi(1,.28,8,16,Math.PI),cone:new ns(1,1,12)};function _t(i,t,e,n=[0,0,0],s){const a=new yt(i,t);return a.scale.set(...e),a.position.set(...n),a.castShadow=!0,s?.add(a),a}class sh{constructor(t,e=0,n="#ffffff"){this.def=t,this.familyColor=n,this.root=new fe,this.body=new fe,this.hips=new fe,this.torso=new fe,this.head=new fe,this.armL=new fe,this.armR=new fe,this.foreL=new fe,this.foreR=new fe,this.legL=new fe,this.legR=new fe,this.shinL=new fe,this.shinR=new fe,this.hand=new fe,this.jetpack=new fe,this.chute=new fe,this.flames=[],this.t=Math.random()*10,this.blink=2,this.anim="idle",this.face="idle",this.facing=1,this.facingSmooth=1,this.aimAngle=0,this.animT=0,this.thrusting=!1,this.opacity=1,this.allMats=[],this.flipDir=1;const s=t,a=s.costumes[e%s.costumes.length];this.hipH=s.leg+.08,this.root.add(this.body),this.body.position.y=this.hipH,this.body.add(this.hips);const r=Vt(s.skin,.6),o=a.stripes?Vt("#ffffff",.75,0,{map:tc(a.jacket,"rgba(255,255,255,0.28)")}):a.track?Vt("#ffffff",.6,0,{map:ec(a.jacket,a.accent)}):Vt(a.jacket,a.leather?.35:.75,a.leather?.15:0),c=a.stripes?Vt("#ffffff",.75,0,{map:tc(a.pants,"rgba(255,255,255,0.22)")}):a.track?Vt("#ffffff",.6,0,{map:ec(a.pants,a.accent)}):Vt(a.pants,.8),l=Vt(a.shirt,.7),h=Vt(a.shoes,.35,.1),u=Vt("#e8b84a",.25,.9);for(const[B,U,tt]of[[this.legL,this.shinL,-1],[this.legR,this.shinR,1]]){B.position.set(tt*s.bodyW*.45,0,0),this.hips.add(B);const J=s.leg*.5;_t(gt.cap,c,[.1+s.bodyW*.12,J*.5,.1+s.bodyW*.12],[0,-J*.5,0],B),U.position.y=-J,B.add(U),_t(gt.cap,c,[.09+s.bodyW*.1,J*.45,.09+s.bodyW*.1],[0,-J*.5,0],U),_t(gt.sph,h,[.12,.08,.2],[0,-J-.02,.06],U)}this.hips.add(this.torso);const d=s.bodyW,p=s.bodyH;_t(gt.cap,o,[d*.62,p*.38,d*.5],[0,p*.45,0],this.torso),s.belly>0&&_t(gt.sph,a.vest?Vt(a.jacket,.8):l,[d*.55+s.belly*.35,p*.4+s.belly*.2,d*.45+s.belly*.55],[0,p*.32,.05+s.belly*.1],this.torso),_t(gt.box,l,[d*.38,p*.45,.02],[0,p*.68,d*.48+s.belly*.15],this.torso).rotation.x=-.15,a.tie&&(_t(gt.box,Vt(a.tie,.5),[.06,p*.5,.025],[0,p*.6,d*.5+s.belly*.18],this.torso).rotation.x=-.18),a.vest&&_t(gt.cap,Vt(a.jacket,.85),[d*.64,p*.3,d*.52],[0,p*.5,0],this.torso),a.hoodie&&_t(gt.box,Vt(a.accent,.5,0,{emissive:a.accent,emissiveIntensity:.8}),[d*.5,.04,.02],[0,p*.4,d*.52],this.torso),_t(gt.cyl,Vt(this.familyColor,.4,0,{emissive:this.familyColor,emissiveIntensity:.25}),[d*.66,.05,d*.54],[0,p*.08,0],this.torso),s.acc.includes("chain")&&_t(gt.torus,u,[d*.38,d*.38,d*.3],[0,p*.8,d*.42+s.belly*.1],this.torso).rotation.set(Math.PI,0,0);const v=p*.82;for(const[B,U,tt]of[[this.armL,this.foreL,-1],[this.armR,this.foreR,1]]){B.position.set(tt*(s.shoulder*.62+.04),v,0),this.torso.add(B);const J=s.arm*.5;_t(gt.sph,o,[.11+d*.08,.12,.11+d*.08],[0,0,0],B),_t(gt.cap,o,[.07+d*.08,J*.42,.07+d*.08],[0,-J*.5,0],B),U.position.y=-J,B.add(U),_t(gt.cap,o,[.065+d*.07,J*.4,.065+d*.07],[0,-J*.45,0],U);const lt=s.acc.includes("gloves")?Vt("#1a1a1a",.5):r;if(_t(gt.sph,lt,[.085,.09,.085],[0,-J-.02,0],U),tt>0&&(this.hand.position.set(0,-J-.05,.05),U.add(this.hand)),tt<0&&s.acc.includes("watch")&&_t(gt.cyl,u,[.08,.04,.08],[0,-J+.06,0],U),tt>0&&s.acc.includes("rings")&&_t(gt.cyl,u,[.05,.03,.05],[.04,-J-.04,.05],U),tt<0&&s.acc.includes("tesbih"))for(let Pt=0;Pt<9;Pt++){const ie=Pt/9*Math.PI*2;_t(gt.sphLo,Vt("#7a1a1a",.3),[.025,.025,.025],[Math.cos(ie)*.07,-J-.12+Math.sin(ie)*.07,.05],U)}}const f=s.head;this.head.position.y=p+f*.82,this.torso.add(this.head),_t(gt.cyl,r,[.1,.12,.1],[0,-f*.85,0],this.head);const m=_t(gt.sph,r,[f,f*(s.female?1.02:.98),f*.95],[0,0,0],this.head);m.castShadow=!0;for(const B of[-1,1])_t(gt.sph,r,[f*.16,f*.22,f*.1],[B*f*.95,-f*.02,0],this.head);const g=f*.1,y=f*.36,M=f*.8,_=s.eyes==="big"?.26:s.eyes==="squint"?.19:.22,P=s.eyes==="glow"?Vt("#000",1,0,{emissive:a.accent,emissiveIntensity:3}):Vt("#ffffff",.25),x=s.eyes==="glow"?Vt("#fff",1,0,{emissive:"#ffffff",emissiveIntensity:4}):Vt("#1a1410",.2);for(const B of[-1,1]){_t(gt.sph,P,[f*_,f*_*(s.eyes==="squint"?.75:1.1),f*_*.6],[B*y,g,M],this.head);const U=_t(gt.sph,x,[f*_*.48,f*_*.55,f*_*.3],[B*y,g,M+f*_*.5],this.head),tt=_t(gt.sph,r,[f*_*1.12,f*_*1.2,f*_*.7],[B*y,g+f*_*1.1,M+.005],this.head),J=_t(gt.box,Vt(s.hairColor==="#e8e8e8"?"#d8d8d8":s.hair==="bald"?"#2a2020":s.hairColor,.8),[f*.36,f*.06*s.brows,f*.08],[B*y,g+f*.34,M+.02],this.head);B<0?(this.pupilL=U,this.lidL=tt,this.browL=J):(this.pupilR=U,this.lidR=tt,this.browR=J)}if(s.eyes==="glow"){_t(gt.sph,Vt("#050508",1),[f*.86,f*.7,f*.5],[0,0,f*.5],this.head).renderOrder=-1;for(const B of[this.pupilL,this.pupilR,this.lidL,this.lidR,this.browL,this.browR])B.visible=B===this.pupilL||B===this.pupilR;this.pupilL.position.z+=f*.15,this.pupilR.position.z+=f*.15}_t(gt.sph,Vt(s.skin,.55),[f*.16,f*.15,f*.18],[0,-f*.08,f*.95],this.head);const w=Vt(s.lips??"#5a1a1a",.5),E=-f*.4,b=f*.85;this.mouthSmile=_t(gt.torus,w,[f*.2,f*.15,f*.15],[0,E+f*.08,b],this.head),this.mouthSmile.rotation.z=Math.PI,this.mouthFrown=_t(gt.torus,w,[f*.18,f*.12,f*.15],[0,E-f*.06,b],this.head),this.mouthO=_t(gt.sph,Vt("#3a0a0a",.6),[f*.14,f*.17,f*.08],[0,E,b+.01],this.head),this.mouthFlat=_t(gt.box,w,[f*.3,f*.05,f*.06],[0,E,b+.02],this.head),s.acc.includes("goldTooth")&&_t(gt.box,u,[f*.06,f*.06,f*.03],[f*.06,E+f*.02,b+.03],this.head);const S=Vt(s.hairColor,.85);if(s.mustache==="thick"||s.mustache==="white"){const B=s.mustache==="white"?Vt("#f0f0f0",.9):Vt("#2a1a14",.9);for(const U of[-1,1]){const tt=_t(gt.cap,B,[f*.09,f*.17,f*.09],[U*f*.17,-f*.24,f*.92],this.head);tt.rotation.z=U*1.25,tt.rotation.x=.2}}else if(s.mustache==="thin")for(const B of[-1,1]){const U=_t(gt.box,Vt("#2a1a14",.9),[f*.22,f*.04,f*.05],[B*f*.12,-f*.26,f*.94],this.head);U.rotation.z=B*.2}switch(s.beard==="full"&&_t(gt.sph,Vt("#1a1414",.95),[f*.62,f*.42,f*.5],[0,-f*.52,f*.38],this.head),s.beard==="stubble"&&_t(gt.sph,Vt("#3a2e28",1,0,{transparent:!0,opacity:.35}),[f*.86,f*.55,f*.85],[0,-f*.38,f*.08],this.head),s.hair){case"slick":_t(gt.sph,Vt(s.hairColor,.25,.2),[f*1.03,f*.7,f*1.02],[0,f*.32,-f*.08],this.head);break;case"bald":_t(gt.sph,Vt(s.skin,.25,.1),[f*1.005,f*.98,f*.955],[0,.002,0],this.head);break;case"sides":for(const B of[-1,1])_t(gt.sph,S,[f*.3,f*.45,f*.6],[B*f*.82,f*.05,-f*.15],this.head);_t(gt.sph,S,[f*.85,f*.5,f*.4],[0,f*0,-f*.6],this.head);break;case"short":_t(gt.sph,S,[f*1.03,f*.62,f*1],[0,f*.42,-f*.05],this.head);break;case"spiky":_t(gt.sph,S,[f*1.02,f*.6,f*1],[0,f*.42,-f*.05],this.head);for(let B=0;B<9;B++){const U=B/9*Math.PI*2;_t(gt.cone,S,[f*.18,f*.5,f*.18],[Math.cos(U)*f*.5,f*.85,Math.sin(U)*f*.45-f*.05],this.head).rotation.set(Math.sin(U)*.6,0,-Math.cos(U)*.6)}break;case"bob":_t(gt.sph,S,[f*1.1,f*1,f*1.05],[0,f*.12,-f*.1],this.head),_t(gt.box,S,[f*1.6,f*.3,f*.4],[0,f*.62,f*.62],this.head).rotation.x=.4;break;case"pony":_t(gt.sph,S,[f*1.05,f*.8,f*1.02],[0,f*.25,-f*.08],this.head),_t(gt.cap,S,[f*.2,f*.5,f*.2],[0,-f*.1,-f*1.1],this.head).rotation.x=.5;break;case"hood":{const B=Vt(a.jacket,.85);_t(gt.sph,B,[f*1.18,f*1.18,f*1.12],[0,f*.06,-f*.12],this.head),_t(gt.torus,B,[f*.95,f*1.05,f*.6],[0,-f*.05,f*.62],this.head).rotation.z=0;break}}if(s.acc.includes("earrings"))for(const B of[-1,1])_t(gt.sph,u,[.03,.05,.03],[B*f*.96,-f*.25,.02],this.head);if(s.acc.includes("earpiece")&&_t(gt.sph,Vt("#111",.3),[.04,.05,.04],[f*.98,-f*.02,.02],this.head),s.acc.includes("cigar")&&(_t(gt.cyl,Vt("#5a3418",.8),[.025,.2,.025],[f*.25,-f*.42,f*.98],this.head).rotation.set(1.3,0,.5),_t(gt.sph,Vt("#ff6020",1,0,{emissive:"#ff4010",emissiveIntensity:3}),[.03,.03,.03],[f*.36,-f*.44,f*1.12],this.head)),s.glasses&&s.glasses!=="none"){const B=s.glasses==="dark"?Vt("#050505",.1,.5):s.glasses==="gold"?Vt("#3a2a10",.1,.6):Vt("#ff3aa0",.15,.3,{emissive:"#ff3aa0",emissiveIntensity:.4}),U=s.glasses==="color"?Vt("#30e0ff",.3):u;for(const tt of[-1,1])_t(gt.sph,B,[f*.27,f*.2,f*.08],[tt*y,g,M+f*.14],this.head);_t(gt.box,U,[f*1.5,f*.04,f*.04],[0,g+f*.12,M+f*.12],this.head)}if(s.hat!=="none"){const B=Vt(s.hatColor||"#222",.7);if(s.hat==="fedora")_t(gt.cyl,B,[f*1.45,f*.06,f*1.35],[0,f*.62,0],this.head),_t(gt.cyl,B,[f*.78,f*.55,f*.74],[0,f*.9,0],this.head),_t(gt.cyl,Vt("#8a1a22",.6),[f*.8,f*.12,f*.76],[0,f*.72,0],this.head);else if(s.hat==="flatcap")_t(gt.sph,B,[f*1.05,f*.4,f*1.05],[0,f*.6,0],this.head),_t(gt.box,B,[f*.9,f*.06,f*.5],[0,f*.56,f*.9],this.head).rotation.x=.15;else{_t(gt.sph,B,[f*1.04,f*.55,f*1.04],[0,f*.48,0],this.head);const U=_t(gt.box,B,[f*.95,f*.06,f*.7],[0,f*.5,s.hat==="capBack"?-f*1.1:f*1.1],this.head);U.rotation.x=s.hat==="capBack"?-.15:.15}}const R=this.jetpack,D=Vt("#c8a040",.3,.8),I=Vt("#2a2a30",.5,.6);_t(gt.cap,D,[.11,.18,.11],[-.12,0,0],R),_t(gt.cap,D,[.11,.18,.11],[.12,0,0],R),_t(gt.box,I,[.36,.2,.08],[0,.05,.08],R),_t(gt.cone,I,[.09,.12,.09],[-.12,-.28,0],R).rotation.x=Math.PI,_t(gt.cone,I,[.09,.12,.09],[.12,-.28,0],R).rotation.x=Math.PI;const z=new _e({color:new Rt(1,.6,.2).multiplyScalar(3),transparent:!0,opacity:.9,toneMapped:!1,depthWrite:!1,blending:Kn});for(const B of[-.12,.12]){const U=_t(gt.cone,z,[.08,.5,.08],[B,-.58,0],R);U.rotation.x=Math.PI,U.castShadow=!1,this.flames.push(U)}R.position.set(0,p*.55,-d*.5-.12),R.visible=!1,this.torso.add(R);const H=new yt(new Je(1.2,16,6,0,Math.PI*2,0,Math.PI/2.4),new we({side:$e,roughness:.8,map:as(128,32,B=>{for(let U=0;U<8;U++)B.fillStyle=U%2?"#f4f0e6":this.familyColor,B.fillRect(U*16,0,16,32)})}));H.position.y=2.4,H.scale.y=.6,H.castShadow=!0,this.chute.add(H);for(const B of[-1,1])for(const U of[-1,1]){const tt=_t(gt.cyl,Vt("#ddd",.8),[.008,1.3,.008],[B*.55,1.75,U*.3],this.chute);tt.rotation.z=-B*.4,tt.castShadow=!1}this.chute.visible=!1,this.root.add(this.chute);const V=new Map;this.root.traverse(B=>{const U=B;if(!U.isMesh)return;const tt=U.material;let J=V.get(tt);J||(J=tt.clone(),J._wasTransparent=tt.transparent,J._baseOp=tt.opacity,V.set(tt,J),this.allMats.push(J)),U.material=J}),this.setFace("idle")}setFace(t){this.face=t;const e=h=>{for(const u of[this.mouthSmile,this.mouthO,this.mouthFlat,this.mouthFrown])u.visible=u===h},n=this.def.head;let s=0,a=0,r=0,o=1;switch(t){case"happy":e(this.mouthSmile),s=-.1,a=.03;break;case"smug":e(this.mouthSmile),s=.15,r=.45;break;case"angry":e(this.mouthFrown),s=.45,a=-.04,r=.25;break;case"focus":e(this.mouthFlat),s=.2,r=.3;break;case"scared":e(this.mouthO),s=-.4,a=.06,o=.6;break;case"surprised":e(this.mouthO),s=-.2,a=.08,o=.8;break;case"hurt":e(this.mouthFrown),s=-.35,r=.6;break;case"dizzy":e(this.mouthO),r=.4,o=.5;break;case"sad":e(this.mouthFrown),s=-.45,r=.3;break;default:e(this.def.female?this.mouthSmile:this.mouthFlat);break}this.browL.rotation.z=-s,this.browR.rotation.z=s;const c=n*.1+n*.34+a*n*2;this.browL.position.y=c,this.browR.position.y=c,this._lid=r,this.pupilL.scale.setScalar(1),this.pupilR.scale.setScalar(1);const l=this.def.eyes==="big"?.26:this.def.eyes==="squint"?.19:.22;for(const h of[this.pupilL,this.pupilR])h.scale.set(n*l*.48*o,n*l*.55*o,n*l*.3)}setAnim(t){t!==this.anim&&(this.anim=t,this.animT=0)}setOpacity(t){if(!(Math.abs(t-this.opacity)<.01)){this.opacity=t;for(const e of this.allMats){const n=e.transparent;e.transparent=t<1||e._wasTransparent,e.opacity=e._baseOp*t,n!==e.transparent&&(e.needsUpdate=!0)}}}update(t,e,n){const s=this.def,a=s.gait;this.t+=t,this.animT+=t;const r=this.t,o=this.animT;this.facingSmooth+=(this.facing-this.facingSmooth)*Math.min(1,t*12);let c=this.facingSmooth*.95;const l={hipY:this.hipH,bodyRotZ:0,bodyRotX:0,torsoX:a.lean*.5,torsoZ:0,headX:0,headZ:0,headY:0,aL:.08,aR:-.08,aLx:0,aRx:0,fL:0,fR:0,lL:0,lR:0,sL:0,sR:0,legSpread:0},h=r*(this.anim==="run"?13:8.5)*a.speed;switch(this.anim){case"idle":{const f=Math.sin(r*2.2);l.hipY+=f*.008,l.torsoX+=f*.02,l.aL=.12+f*.03,l.aR=-.12-f*.03,l.headX=Math.sin(r*.7)*.05,l.headZ=Math.sin(r*.5)*.06,a.jitter&&(l.headZ+=Math.sin(r*17)*.05,l.torsoZ=Math.sin(r*13)*.04),s.id==="riza"&&(l.aLx=-.4,l.fL=-1.2,l.aRx=-.4,l.fR=-1.2),s.id==="kemal"&&(l.aLx=.6,l.fL=-.8,l.fR=-.5,l.aRx=-.3);break}case"walk":case"run":{const f=this.anim==="run",m=(f?.95:.6)*(.6+a.swing*.4),g=Math.sin(h),y=Math.cos(h);l.lL=g*m,l.lR=-g*m,l.sL=Math.max(0,-y)*m*1.2,l.sR=Math.max(0,y)*m*1.2,l.aLx=-g*m*.9*a.swing,l.aRx=g*m*.9*a.swing,l.fL=-.3-(f?.9:.2),l.fR=-.3-(f?.9:.2),l.hipY+=Math.abs(Math.sin(h))*.05*a.bounce*(f?1.6:1),l.torsoZ=Math.sin(h)*a.sway*.4,l.torsoX=a.lean+(f?.25:.05),l.headZ=-l.torsoZ*.6,a.jitter&&(l.headZ+=Math.sin(r*23)*.08);break}case"crouch":l.hipY=this.hipH*.6,l.lL=-1.1,l.lR=-.9,l.sL=2,l.sR=1.8,l.torsoX=.4,l.aLx=-.6,l.aRx=-.6,l.fL=-1.2,l.fR=-1.2;break;case"slide":l.hipY=this.hipH*.45,l.lL=-1.4,l.lR=-1.2,l.sL=.2,l.sR=.3,l.torsoX=-.7,l.aL=1.2,l.aR=-1.2;break;case"jump":l.lL=-.9,l.lR=-.4,l.sL=1.4,l.sR=.8,l.aL=1.8,l.aR=-1.8,l.torsoX=-.1;break;case"flip":{l.lL=-1.3,l.lR=-1.3,l.sL=2.1,l.sR=2.1,l.aLx=-1.2,l.aRx=-1.2,l.fL=-1.5,l.fR=-1.5,l.bodyRotX=-Math.min(1,o/.55)*Math.PI*2*(this.flipDir||1);break}case"fall":{l.aL=2.4+Math.sin(r*22)*.6,l.aR=-2.4-Math.sin(r*22+1)*.6,l.lL=Math.sin(r*18)*.8,l.lR=-Math.sin(r*18)*.8,l.sL=.6,l.sR=.6,l.headX=-.2;break}case"fly":l.lL=.2+Math.sin(r*6)*.15,l.lR=.1-Math.sin(r*6)*.15,l.sL=.5,l.sR=.6,l.aLx=-.9,l.aRx=-.9,l.fL=-.4,l.fR=-.4,l.torsoX=.25,l.headX=-.15;break;case"chute":l.aL=2.6,l.aR=-2.6,l.fL=.3,l.fR=-.3,l.lL=Math.sin(r*2)*.3,l.lR=-Math.sin(r*2)*.3,l.sL=.3,l.sR=.3;break;case"hang":l.aL=2.9,l.aR=-2.9,l.lL=Math.sin(r*3)*.2,l.lR=-Math.sin(r*3)*.2,l.torsoX=-.1,l.headX=.2,c=this.facingSmooth*1.4;break;case"climb":{const f=Math.sin(r*7*Math.max(.2,Math.min(1,Math.abs(n)/3+(e>.1?.5:0))));l.aL=2.6+f*.4,l.aR=-2.6+f*.4,l.lL=-.6-f*.5,l.lR=-.6+f*.5,l.sL=1,l.sR=1,c=3.14;break}case"swing":l.aL=2.8,l.aR=-2.8,l.lL=-.3,l.lR=.3,l.sL=.8,l.sR=.4;break;case"tumble":l.bodyRotX=r*14*(this.flipDir||1),l.aL=1.5,l.aR=-1.5,l.lL=.6,l.lR=-.6;break;case"down":l.hipY=.25,l.bodyRotX=-1.45,l.aL=1.4,l.aR=-1.4,l.lL=.2,l.lR=-.2,l.headX=-.2;break;case"getup":{const f=Math.min(1,o/.5);l.hipY=.25+(this.hipH-.25)*f,l.bodyRotX=-1.45*(1-f),l.lL=-.9*(1-f),l.sL=1.5*(1-f);break}case"hurt":l.torsoX=-.3,l.headX=-.3,l.aL=.9,l.aR=-.9;break;case"aim":{l.aRx=-Math.PI/2-this.aimAngle,l.fR=0,l.aR=-.1,l.aLx=-1.1,l.fL=-.9,l.headX=-this.aimAngle*.4,l.torsoX=.05,l.hipY+=Math.sin(r*2.2)*.006,c=this.facingSmooth*Math.PI/2*.85;break}case"swim":l.aL=2+Math.sin(r*5)*.8,l.aR=-2-Math.sin(r*5+1.5)*.8,l.lL=Math.sin(r*6)*.5,l.lR=-Math.sin(r*6)*.5;break;case"drown":l.aL=2.8+Math.sin(r*15)*.4,l.aR=-2.8-Math.sin(r*15)*.4,l.headX=-.4;break;case"dead":l.hipY=.2,l.bodyRotX=-1.5,l.aL=1.6,l.aR=-1.6;break;case"victory":this.victoryPose(l,r,o),c=Math.sin(r*.8)*.3;break;case"defeat":this.defeatPose(l,r,o),c=.2;break}this.root.rotation.y=c,this.body.position.y=l.hipY,this.body.rotation.x=l.bodyRotX,this.body.rotation.z=l.bodyRotZ,this.torso.rotation.x=l.torsoX,this.torso.rotation.z=l.torsoZ,this.head.rotation.x=l.headX,this.head.rotation.z=l.headZ,this.head.rotation.y=l.headY,this.armL.rotation.set(l.aLx,0,-l.aL),this.armR.rotation.set(l.aRx,0,-l.aR),this.foreL.rotation.x=l.fL,this.foreR.rotation.x=l.fR,this.legL.rotation.x=-l.lL,this.legR.rotation.x=-l.lR,this.legL.rotation.z=-l.legSpread,this.legR.rotation.z=l.legSpread,this.shinL.rotation.x=l.sL,this.shinR.rotation.x=l.sR,this.blink-=t;let d=this._lid||0;this.blink<0&&(d=1,this.blink<-.12&&(this.blink=2+Math.random()*3));const p=s.head,v=s.eyes==="big"?.26:s.eyes==="squint"?.19:.22;for(const f of[this.lidL,this.lidR])f.position.y=p*.1+p*v*(1.25-d*1.05);for(const f of this.flames)f.visible=this.jetpack.visible&&this.thrusting,f.scale.y=.4+Math.random()*.35}victoryPose(t,e,n){switch(this.def.victory){case"laugh":t.aLx=-.5,t.fL=-1.3,t.aRx=-.5,t.fR=-1.3,t.torsoX=-.2+Math.abs(Math.sin(e*9))*.15,t.headX=-.3,t.hipY+=Math.abs(Math.sin(e*9))*.03;break;case"fingerGuns":t.aRx=-1.5,t.aLx=-1.5,t.aL=.3,t.aR=-.3,t.torsoZ=Math.sin(e*4)*.1,t.hipY+=Math.sin(e*8)*.02;break;case"flex":t.aL=1.5,t.aR=-1.5,t.fL=-1.9-Math.sin(e*5)*.2,t.fR=-1.9-Math.sin(e*5)*.2,t.aLx=-.3,t.aRx=-.3,t.legSpread=.2;break;case"hairFlip":t.aR=-2.6,t.fR=-1.6,t.headZ=Math.sin(e*3)*.3,t.torsoZ=.15,t.aLx=.4;break;case"spin":this.root.rotation.y=e*9,t.aL=1.6,t.aR=-1.6,t.hipY+=Math.abs(Math.sin(e*9))*.1;break;case"rubHands":t.aLx=-1.2,t.aRx=-1.2,t.fL=-1+Math.sin(e*16)*.2,t.fR=-1-Math.sin(e*16)*.2,t.aL=-.35,t.aR=.35,t.torsoX=.2;break;case"dance":t.aL=1.4+Math.sin(e*8)*.8,t.aR=-1.4+Math.sin(e*8)*.8,t.lL=Math.sin(e*8)*.6,t.lR=-Math.sin(e*8)*.6,t.torsoZ=Math.sin(e*8)*.25,t.hipY+=Math.abs(Math.sin(e*8))*.08;break;case"vanish":t.aL=.3,t.aR=-.3,this.setOpacity(.35+.65*Math.abs(Math.cos(e*2)));break;case"tesbih":t.aLx=-1.3,t.fL=-.6+Math.sin(e*10)*.6,t.aRx=.5,t.fR=-.6,t.headX=-.15;break;case"money":t.aR=-2.4+Math.sin(e*10)*.5,t.aL=2.4-Math.sin(e*10+1)*.5,t.headX=-.2;break;case"thumbs":t.aRx=-1.4,t.aLx=-1.4,t.fR=-.2,t.fL=-.2,t.hipY+=Math.abs(Math.sin(e*6))*.12;break;default:t.aL=2.6,t.aR=-2.6;break}}defeatPose(t,e,n){switch(this.def.defeat){case"cry":t.aLx=-2.2,t.aRx=-2.2,t.fL=-1.4,t.fR=-1.4,t.headX=.4,t.torsoX=.3+Math.sin(e*12)*.04;break;case"facepalm":t.aRx=-2.4,t.fR=-1.9,t.headX=.45,t.torsoX=.2;break;case"kneel":t.hipY=this.hipH*.55,t.lL=-1.5,t.sL=1.6,t.lR=.3,t.sR=1.6,t.torsoX=.5,t.headX=.5,t.aL=.2,t.aR=-.2;break;case"collapse":t.hipY=.22,t.bodyRotX=1.45,t.aL=2.6,t.aR=-2.6;break;case"tantrum":t.aL=2.2+Math.sin(e*20)*.5,t.aR=-2.2-Math.sin(e*20)*.5,t.hipY+=Math.abs(Math.sin(e*10))*.08,t.lL=Math.sin(e*10)*.4;break}}dispose(){for(const t of this.allMats)t.dispose();this.root.traverse(t=>{const e=t;e.isMesh&&e.geometry&&!Object.values(gt).includes(e.geometry)&&e.geometry.dispose()})}}const Ag=4.2,Rg=7.2,nc=5,wa=class wa{constructor(t,e,n,s=0){this.def=t,this.team=e,this.hp=100,this.alive=!0,this.x=0,this.y=0,this.vx=0,this.vy=0,this.w=.7,this.h=1.55,this.onGround=!1,this.facing=1,this.state="normal",this.stateT=0,this.jetOn=!1,this.thrusting=!1,this.fuel=nc,this.chute=!1,this.chuteArmed=!1,this.shield=0,this.fallProtect=!1,this.superJump=!1,this.invisible=0,this.aiming=!1,this.ride=null,this.rope=null,this.hangY=0,this.hangDir=1,this.airT=0,this.flipT=0,this.highJumpAvail=!1,this.hurtT=0,this.stepT=0,this.inWater=!1,this.lastDamageBy=-1,this.turnDamage=0,this.lastHitTime=-10,this.crouch=!1,this.id=wa.nextId++,this.model=new sh(t,s,n),this.shieldMesh=new yt(new Je(1.15,24,16),new Le({transparent:!0,depthWrite:!1,blending:Kn,uniforms:{uT:{value:0},uC:{value:new Rt(.3,.9,1.6)}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vV=normalize(-mv.xyz); vP=position; gl_Position=projectionMatrix*mv; }",fragmentShader:`varying vec3 vN; varying vec3 vV; varying vec3 vP; uniform float uT; uniform vec3 uC;
        void main(){ float f = pow(1.0-abs(dot(vN,vV)), 2.2); float hex = step(0.92, fract(vP.y*6.0+uT)) * 0.3; gl_FragColor = vec4(uC*(f+hex+0.05), f*0.9+0.08); }`})),this.shieldMesh.position.y=.8,this.shieldMesh.visible=!1,this.model.root.add(this.shieldMesh)}get cx(){return this.x}get cy(){return this.y+this.h*.5}get headY(){return this.y+this.h}get busy(){return this.state==="tumble"||this.state==="down"||this.state==="getup"}collides(t,e,n,s=this.h){return t.terrain.boxSolid(e-this.w/2,n,e+this.w/2,n+s)}resetTurn(t){this.fuel=nc,this.jetOn=!1,this.superJump=!1,t&&(this.fuel=999)}knock(t,e){if(!this.alive)return;const n=this.shield>0?.45:1;this.vx+=t*n,this.vy+=e*n,this.rope=null,this.chute=!1,Math.hypot(t,e)*n>4&&(this.state="tumble",this.stateT=0,this.onGround=!1,this.model.flipDir=t*this.facing>0?-1:1,this.ride=null)}inLadder(t){for(const e of t.map.ladders)if(this.x>e.x0&&this.x<e.x1&&this.y+.2>=e.y0&&this.y<e.y1)return e;return null}update(t,e,n){this.stateT+=t,this.hurtT-=t,this.flipT-=t;const s=n.terrain,a=Wn*n.gravityMul;if(!this.alive){this.state==="drowned"?(this.vy=-1.2,this.y+=this.vy*t):(this.vy-=a*t,this.moveY(n,this.vy*t),this.vx*=.9,this.moveX(n,this.vx*t));return}if(this.state==="victory"||this.state==="defeat"){this.vx=0,this.vy-=a*t,this.moveY(n,this.vy*t);return}const r=n.waterLevel;if(r>this.y+this.h*.9){this.drown(n);return}const o=r>this.y+.3;if(o&&!this.inWater&&Math.abs(this.vy)>3&&(n.particles.splash(this.x,r,18),nt.play("splash",.6)),this.inWater=o,(this.x<-6||this.x>Zt+6)&&this.y<r+3){this.drown(n);return}if(this.ride){const m=this.ride,g=m.y+m.h/2;Math.abs(this.x-m.x)<m.w/2+this.w*.3&&Math.abs(this.y-g)<.3&&this.vy<=.5?(this.moveX(n,m.vx*t),this.y=g,m.vy>0&&this.collides(n,this.x,this.y)&&(this.y=g)):this.ride=null}const c=this.onGround;switch(this.onGround=this.ride!==null||this.collides(n,this.x,this.y-.06),this.onGround?(this.airT=0,this.chute=!1):this.airT+=t,this.state){case"climb":{if(!this.inLadder(n)){this.state="normal",e.my>0&&(this.vy=4);break}return this.vx=e.mx*2.5,this.vy=e.my*4.2,e.mx!==0&&(this.facing=e.mx>0?1:-1),e.jump&&(this.state="normal",this.vy=7,this.vx=this.facing*4,nt.play("jump")),this.moveX(n,this.vx*t),this.moveY(n,this.vy*t),this.onGround&&e.my<0&&(this.state="normal"),this.post(t,n)}case"hang":{if(this.vx=0,this.vy=0,e.my>.5||e.jump){const m=this.x+this.hangDir*(this.w+.15);this.collides(n,m,this.hangY+.02)?this.state="normal":(this.x=m,this.y=this.hangY+.02,this.state="normal",nt.play("jump",.6))}else(e.my<-.5||this.stateT>8)&&(this.state="normal",this.y-=.1);return this.post(t,n)}case"rope":{const m=this.rope;this.vy-=a*t,this.vx+=e.mx*13*t,e.my!==0&&(m.len=Be(m.len-e.my*6*t,1.5,28)),this.vx*=Math.exp(-.25*t),this.vy*=Math.exp(-.25*t);let g=this.x+this.vx*t,y=this.cy+this.vy*t;const M=g-m.ax,_=y-m.ay,P=Math.hypot(M,_);if(P>m.len){g=m.ax+M/P*m.len,y=m.ay+_/P*m.len;const E=M/P,b=_/P,S=this.vx*E+this.vy*b;S>0&&(this.vx-=S*E,this.vy-=S*b)}const x=g-this.x,w=y-this.cy;return this.moveX(n,x),this.moveY(n,w),this.vx!==0&&(this.facing=this.vx>0?1:-1),e.jump&&(this.rope=null,this.state="normal",this.vy+=4,nt.play("jump")),this.post(t,n)}case"tumble":{this.vy-=a*t,this.vx*=Math.exp(-.3*t),this.moveX(n,this.vx*t)&&(this.vx*=-.45,n.particles.puff(this.x,this.cy,3,{size:.4,speed:1}));const g=-this.vy;return this.moveY(n,this.vy*t)&&g>0&&(this.fallDamage(n,g),g>7?(this.vy=g*.32,this.vx*=.65,nt.play("land",.8),n.particles.puff(this.x,this.y,4,{size:.5,speed:1.5})):(this.vy=0,this.vx*=.5)),this.onGround&&Math.abs(this.vx)<1.2&&Math.abs(this.vy)<1.2&&this.stateT>.25&&(this.state="down",this.stateT=0,this.vx=0),this.stateT>6&&(this.state="normal"),this.post(t,n)}case"down":return this.vx*=.8,this.vy-=a*t,this.moveY(n,this.vy*t)&&(this.vy=0),this.stateT>.7&&(this.state="getup",this.stateT=0),this.post(t,n);case"getup":return this.vy-=a*t,this.moveY(n,this.vy*t)&&(this.vy=0),this.stateT>.5&&(this.state="normal",this.stateT=0),this.post(t,n);case"slide":return this.vx*=Math.exp(-2.2*t),this.vy-=a*t,this.moveX(n,this.vx*t)&&(this.vx=0),this.moveY(n,this.vy*t)&&(this.vy=0),(this.stateT>.6||Math.abs(this.vx)<1.5)&&(this.state="normal",this.h=1.55,this.collides(n,this.x,this.y)&&(this.h=1)),this.post(t,n)}const l=this.def.gait.speed,h=this.onGround&&e.my<-.5&&Math.abs(e.mx)<.3;this.crouch=h;const u=h?1.05:1.55;u>this.h&&this.collides(n,this.x,this.y,u)||(this.h=u);const d=this.inLadder(n);if(d&&Math.abs(e.my)>.5&&!(this.onGround&&e.my<0&&this.y<=d.y0+.1)&&!this.jetOn)return this.state="climb",this.vx=0,this.vy=0,this.chute=!1,this.post(t,n);this.chuteArmed&&!this.onGround&&this.vy<-7&&(this.chute=!0,this.chuteArmed=!1,nt.play("flip",.6));const p=this.onGround&&s.getCell(Math.floor(this.x/K),Math.floor((this.y-.1)/K))===11;if(this.onGround){const m=e.mx*(e.run?Rg:Ag)*l*(o?.55:1)*(this.crouch?0:1);if(Math.abs(e.mx)>.1?(this.vx+=Be(m-this.vx,-(p?6:45)*t,(p?6:45)*t),this.facing=e.mx>0?1:-1):this.vx*=Math.exp(-(p?.8:14)*t),e.run&&e.my<-.5&&Math.abs(this.vx)>4.5&&(this.state="slide",this.stateT=0,this.h=1,this.vx*=1.3,nt.play("flip",.5)),e.jump){const g=this.superJump?1.45:1;Math.abs(this.vx)>5.5?(this.vy=11.5*g,this.vx=this.facing*8,this.flipT=.55,this.model.flipDir=1,nt.play("flip")):(this.vy=11*g,this.vx=this.facing*5.2),this.onGround=!1,this.ride=null,this.highJumpAvail=!0,nt.play("jump",1,this.def.voice)}else if(e.flip){const g=this.superJump?1.4:1;this.vy=14.5*g,this.vx=-this.facing*2.6,this.flipT=.6,this.model.flipDir=-1,this.onGround=!1,this.ride=null,this.highJumpAvail=!1,nt.play("flip")}}else Math.abs(e.mx)>.1&&(this.vx=Be(this.vx+e.mx*9*t,-7.5,7.5),this.facing=e.mx>0?1:-1),e.jump&&this.highJumpAvail&&this.airT<.3&&this.vy>0&&(this.vy=15*(this.superJump?1.3:1),this.highJumpAvail=!1,this.flipT=.5,this.model.flipDir=-1,nt.play("flip"));if(this.thrusting=!1,this.jetOn&&e.jet&&this.fuel>0?(this.thrusting=!0,this.vy+=a*2.05*t,this.vy>9.5&&(this.vy=9.5),this.vx=Be(this.vx+e.mx*18*t,-9,9),Math.abs(e.mx)<.1&&(this.vx*=Math.exp(-1.5*t)),this.fuel=Math.max(0,this.fuel-t),this.onGround=!1,this.ride=null,n.particles.flame(this.x-this.facing*.32,this.y+.75,-this.facing*.5,-7,.45),Math.random()<.5&&n.particles.puff(this.x-this.facing*.3,this.y+.5,1,{size:.35,speed:.8,life:1.2,up:-2,color:[.85,.82,.86],a:.5})):this.jetOn&&!this.onGround&&(this.vx=Be(this.vx+e.mx*10*t,-9,9)),this.chute&&!this.onGround?(this.vy-=a*t,this.vy<-2.4&&(this.vy+=(-2.4-this.vy)*Math.min(1,t*8)),this.vx+=(n.wind*.9+e.mx*4-this.vx)*Math.min(1,t*2)):this.vy-=a*t,o&&(this.vy*=Math.exp(-3*t),(e.jump||e.my>.5)&&(this.vy=Math.max(this.vy,3.5))),this.vy=Math.max(this.vy,-42),!this.onGround&&this.vy<1.5&&!this.jetOn&&!this.chute&&e.mx*this.facing>.3){const m=this.x+this.facing*(this.w/2+.14);if(s.solidAt(m,this.y+1.2)&&!s.solidAt(m,this.y+1.95)&&!s.solidAt(m,this.y+2.6)){let g=this.y+1.95;for(;g>this.y+.9&&!s.solidAt(m,g-.01);)g-=K*.5;if(g=Math.ceil(g/K)*K,!this.collides(n,this.x,g-1.45))return this.state="hang",this.stateT=0,this.hangY=g,this.hangDir=this.facing,this.y=g-1.45,this.vx=0,this.vy=0,nt.play("land",.4),this.post(t,n)}}const v=-this.vy;this.moveX(n,this.vx*t)&&(this.onGround?this.vx=0:this.vx*=.2),this.moveY(n,this.vy*t)&&(v>0&&(this.fallDamage(n,v),v>6&&(nt.play("land",Math.min(1,v/20)),n.particles.puff(this.x,this.y,3,{size:.35,speed:1,color:[.7,.65,.6]})),v>24&&this.alive&&(this.state="down",this.stateT=0)),this.vy=0);for(const m of n.map.platforms){const g=m.y+m.h/2;this.vy<=0&&Math.abs(this.x-m.x)<m.w/2+this.w*.3&&this.y<=g&&this.y-this.vy*t>=g-.35&&(v>0&&this.fallDamage(n,v),this.y=g,this.vy=0,this.ride=m,this.onGround=!0)}if(c&&!this.onGround&&this.vy<=0&&!this.thrusting){for(let m=.05;m<=.55;m+=.05)if(this.collides(n,this.x,this.y-m-.02)){this.y-=m,this.onGround=!0;break}}for(const m of n.map.pads)m.cooldown-=t,m.alive&&m.cooldown<=0&&Math.abs(this.x-m.x)<1&&this.y>=m.y-.1&&this.y<m.y+.4&&this.vy<=.1&&(this.vy=m.power,this.onGround=!1,this.flipT=.55,this.model.flipDir=this.facing,m.cooldown=.4,this.ride=null,nt.play("boing"),n.particles.sparks(m.x,m.y+.2,10,{color:[.4,2,2.5],speed:6}));this.onGround&&Math.abs(this.vx)>1&&(this.stepT-=t*Math.abs(this.vx),this.stepT<0&&(this.stepT=2.2,nt.play("step",.6,.8+Math.random()*.4))),this.post(t,n)}fallDamage(t,e){if(e>18.5&&!this.fallProtect&&!this.inWater){const n=Math.round((e-18.5)*2.6);n>0&&t.damage(this,{amount:n,kind:"fall"})}}drown(t){this.alive&&(this.alive=!1,this.state="drowned",this.hp=0,this.jetOn=!1,this.rope=null,t.particles.splash(this.x,t.waterLevel,30,1.2),nt.play("splash"),nt.play("drown"),t.onDrown(this))}moveX(t,e){if(e===0)return!1;const n=Math.ceil(Math.abs(e)/.08),s=e/n;for(let a=0;a<n;a++){const r=this.x+s;if(!this.collides(t,r,this.y)){this.x=r;continue}let o=!1;if(this.onGround||this.state==="climb"||this.state==="normal")for(const c of[.25,.5,.6]){if(!this.onGround&&c>.25)break;if(!this.collides(t,r,this.y+c)){this.x=r,this.y+=c,o=!0;break}}if(!o)return!0}return!1}moveY(t,e){if(e===0)return!1;const n=Math.ceil(Math.abs(e)/.08),s=e/n;for(let a=0;a<n;a++){const r=this.y+s;if(!this.collides(t,this.x,r)){this.y=r;continue}if(s<0){const o=(Math.floor(r/K)+1)*K;o<=this.y+.001&&!this.collides(t,this.x,o)&&(this.y=o),this.onGround=!0}else this.vy=Math.min(0,this.vy);return!0}return!1}post(t,e){if(this.collides(e,this.x,this.y)){for(let n=1;n<24;n++)if(!this.collides(e,this.x,this.y+n*K)){this.y+=n*K;break}}}hurtFlash(){this.hurtT=.6}syncModel(t,e){const n=this.model;n.root.position.set(this.x,this.y,0),n.facing=this.facing,n.jetpack.visible=this.jetOn&&this.alive,n.thrusting=this.thrusting,n.chute.visible=this.chute&&this.alive&&!this.onGround,this.shieldMesh.visible=this.shield>0&&this.alive,this.shieldMesh.material.uniforms.uT.value=e,n.setOpacity(this.invisible>0&&this.alive?.28:1);let s="idle",a=this.hp<30?"sad":"idle";const r=Math.abs(this.vx);if(!this.alive)s=this.state==="drowned"?"drown":"dead",a="dizzy";else switch(this.state){case"victory":s="victory",a="happy";break;case"defeat":s="defeat",a="sad";break;case"climb":s="climb";break;case"hang":s="hang",a="scared";break;case"rope":s="swing",a="happy";break;case"tumble":s="tumble",a="dizzy";break;case"down":s="down",a="dizzy";break;case"getup":s="getup",a="hurt";break;case"slide":s="slide",a="happy";break;default:this.inWater&&!this.onGround?(s="swim",a="scared"):this.onGround?this.crouch?s="crouch":this.aiming&&r<.6?(s="aim",a="focus"):r>5.5?s="run":r>.4&&(s="walk"):this.thrusting?(s="fly",a="happy"):this.chute?(s="chute",a="smug"):this.flipT>0?(s="flip",a="happy"):this.vy<-10?(s="fall",a="scared"):(s="jump",a="surprised")}this.hurtT>0&&this.alive&&this.state==="normal"&&(a="hurt"),n.setAnim(s),n.face!==a&&n.setFace(a),n.update(t,r,this.vy)}};wa.nextId=0;let io=wa;const mn=i=>({start:["Mahalle bizim kardeşim!"],hit:["Ahh!"],kill:["Bu iş burada bitmez!"],water:["Dayı, su geliyor!"],win:["Yanlış mahalleye geldiniz!"],lose:["Ben sana güvenmiştim!"],friendly:["Ulan bizimkini düşürdün!"],...i}),Vn=[{id:"riza",name:"Baba Rıza",title:"Ailenin Babası",head:.46,bodyW:.42,bodyH:.5,belly:.36,leg:.36,arm:.42,shoulder:.4,skin:"#e0a882",hair:"sides",hairColor:"#3a3030",hat:"fedora",hatColor:"#1c1c24",mustache:"thick",beard:"none",brows:1.4,eyes:"normal",costumes:[{jacket:"#1d2233",shirt:"#f2efe8",pants:"#1d2233",tie:"#8a1a22",stripes:!0,shoes:"#111",accent:"#d4a83a"},{jacket:"#3a1a1e",shirt:"#111",pants:"#2a1416",tie:"#d4a83a",stripes:!0,shoes:"#2a1a10",accent:"#d4a83a"}],acc:["chain","cigar","rings"],gait:{speed:.85,bounce:.6,swing:.6,sway:.12,lean:-.08,jitter:0},victory:"laugh",defeat:"facepalm",voice:.7,lines:mn({start:["Sen benim kim olduğumu biliyor musun?","Çocuklar, iş başına!"],kill:["Saygısızlığın bedeli bu!"],win:["Taht benim, şehir benim!"],lose:["Bu iş burada bitmez!"]})},{id:"cemal",name:"Jilet Cemal",title:"Karizma Abidesi",head:.42,bodyW:.32,bodyH:.5,belly:0,leg:.48,arm:.44,shoulder:.36,skin:"#d9a07a",hair:"slick",hairColor:"#101014",hat:"none",mustache:"none",beard:"stubble",brows:1.1,eyes:"normal",glasses:"none",costumes:[{jacket:"#151518",shirt:"#7a1a20",pants:"#22252c",shoes:"#0a0a0a",accent:"#c0c0c0",leather:!0},{jacket:"#5a3420",shirt:"#eee",pants:"#1a1a1a",shoes:"#3a2010",accent:"#d4a83a",leather:!0}],acc:["chain","rings"],gait:{speed:1.05,bounce:.4,swing:.9,sway:.18,lean:.05,jitter:0},victory:"fingerGuns",defeat:"kneel",voice:1,lines:mn({start:["Saçım bozulmasın yeter.","Jilet gibi keserim!"],kill:["Karizmayı çizdirmem."],win:["Stil sonsuzdur, kardeşim."]})},{id:"vedat",name:"Ayı Vedat",title:"Koruma",head:.4,bodyW:.55,bodyH:.58,belly:.1,leg:.4,arm:.52,shoulder:.58,skin:"#c98d6a",hair:"bald",hairColor:"#222",hat:"none",mustache:"none",beard:"full",brows:1.8,eyes:"normal",glasses:"dark",costumes:[{jacket:"#101012",shirt:"#fff",pants:"#101012",tie:"#101012",shoes:"#000",accent:"#888"},{jacket:"#2a2f38",shirt:"#000",pants:"#2a2f38",tie:"#c0392b",shoes:"#000",accent:"#888"}],acc:["earpiece"],gait:{speed:.8,bounce:.9,swing:.5,sway:.2,lean:.12,jitter:0},victory:"flex",defeat:"collapse",voice:.55,lines:mn({start:["Patron emretti.","Ezerim!"],kill:["Sıradaki!"],win:["Kimse geçemez."]})},{id:"asya",name:"Kraliçe Asya",title:"Soğukkanlı Lider",female:!0,lips:"#b0102a",head:.42,bodyW:.3,bodyH:.5,belly:0,leg:.5,arm:.42,shoulder:.33,skin:"#f0c4a4",hair:"bob",hairColor:"#2a0e10",hat:"none",mustache:"none",beard:"none",brows:.8,eyes:"big",costumes:[{jacket:"#b3121f",shirt:"#111",pants:"#b3121f",shoes:"#111",accent:"#e0b84a"},{jacket:"#f2f2f2",shirt:"#b3121f",pants:"#f2f2f2",shoes:"#b3121f",accent:"#e0b84a"}],acc:["earrings","rings"],gait:{speed:1,bounce:.3,swing:.6,sway:.3,lean:0,jitter:0},victory:"hairFlip",defeat:"tantrum",voice:1.5,lines:mn({start:["Taht benimdir.","Bekletmeyi sevmem."],kill:["Elveda tatlım."],win:["Kraliçe her zaman kazanır."],friendly:["Kimin tarafındasın sen?"]})},{id:"sahin",name:"Deli Şahin",title:"Kontrolsüz Güç",head:.44,bodyW:.33,bodyH:.48,belly:0,leg:.44,arm:.45,shoulder:.36,skin:"#e3a985",hair:"spiky",hairColor:"#3a2416",hat:"none",mustache:"thin",beard:"stubble",brows:1.6,eyes:"big",costumes:[{jacket:"#c46a1a",shirt:"#f0e6c8",pants:"#3a3a42",shoes:"#5a3a1a",accent:"#d4a83a"},{jacket:"#2a6a3a",shirt:"#111",pants:"#2a2a2a",shoes:"#111",accent:"#c0392b"}],acc:["chain"],gait:{speed:1.15,bounce:1,swing:1.2,sway:.1,lean:.15,jitter:1},victory:"spin",defeat:"tantrum",voice:1.25,lines:mn({start:["Kim lan o?!","Deli derler bana!"],kill:["HAHAHA! Sıradaki!"],win:["Delilik kazandı!"],lose:["Bu oyun hileli!"]})},{id:"sefa",name:"Çakal Sefa",title:"Kurnaz Tilki",head:.4,bodyW:.26,bodyH:.54,belly:0,leg:.52,arm:.46,shoulder:.3,skin:"#d6a47c",hair:"short",hairColor:"#2a2018",hat:"flatcap",hatColor:"#5a4a3a",mustache:"thin",beard:"none",brows:.9,eyes:"squint",costumes:[{jacket:"#6a4a2a",shirt:"#e8dcc0",pants:"#3a3028",shoes:"#2a1a10",accent:"#e0b84a"},{jacket:"#3a3a52",shirt:"#c0392b",pants:"#2a2a3a",shoes:"#111",accent:"#e0b84a"}],acc:["goldTooth","rings"],gait:{speed:1.05,bounce:.3,swing:.5,sway:.25,lean:.2,jitter:0},victory:"rubHands",defeat:"kneel",voice:1.15,lines:mn({start:["Hehe, plan hazır.","Arkandan dolaşırım."],kill:["Çakal hiç uyumaz!"],win:["Akıl her zaman kazanır."]})},{id:"bilo",name:"Keko Bilo",title:"Mahallenin Neşesi",head:.45,bodyW:.34,bodyH:.46,belly:.08,leg:.42,arm:.42,shoulder:.35,skin:"#e6b08a",hair:"short",hairColor:"#111",hat:"capBack",hatColor:"#e0e0e0",mustache:"thin",beard:"none",brows:1,eyes:"normal",glasses:"color",costumes:[{jacket:"#1fb5b0",shirt:"#fff",pants:"#1fb5b0",shoes:"#fff",accent:"#fff",track:!0},{jacket:"#8a1ab0",shirt:"#ffe03a",pants:"#8a1ab0",shoes:"#ffe03a",accent:"#ffe03a",track:!0}],acc:["chain"],gait:{speed:1.1,bounce:1.3,swing:1.1,sway:.35,lean:-.05,jitter:0},victory:"dance",defeat:"cry",voice:1.3,lines:mn({start:["Naber kanka!","Bu iş bende moruk!"],kill:["Oha! Gitti!"],win:["Mahalle bizim kardeşim!"],lose:["Kanka niye böyle oldu?"]})},{id:"hayalet",name:"Hayalet",title:"Gölgelerin Adamı",head:.42,bodyW:.3,bodyH:.52,belly:0,leg:.48,arm:.44,shoulder:.33,skin:"#b08870",hair:"hood",hairColor:"#0c0c10",hat:"none",mustache:"none",beard:"none",brows:1,eyes:"glow",costumes:[{jacket:"#121218",shirt:"#121218",pants:"#18181e",shoes:"#0a0a0a",accent:"#40e0ff",hoodie:!0},{jacket:"#2a1240",shirt:"#2a1240",pants:"#18101e",shoes:"#0a0a0a",accent:"#ff40a0",hoodie:!0}],acc:["gloves"],gait:{speed:1,bounce:.1,swing:.3,sway:.05,lean:.1,jitter:0},victory:"vanish",defeat:"collapse",voice:.85,lines:mn({start:["...","Beni göremezsin."],kill:["Sessizce."],win:["Gölgeler kazandı."],hit:["Hıh."]})},{id:"kemal",name:"Dayı Kemal",title:"Mahalle Büyüğü",head:.44,bodyW:.36,bodyH:.48,belly:.2,leg:.38,arm:.42,shoulder:.36,skin:"#d8a888",hair:"sides",hairColor:"#e8e8e8",hat:"none",mustache:"white",beard:"none",brows:1.5,eyes:"squint",costumes:[{jacket:"#4a4a40",shirt:"#e8e0d0",pants:"#3a3a34",shoes:"#2a1a10",accent:"#8a6a3a",vest:!0},{jacket:"#3a2a1a",shirt:"#fff",pants:"#2a2a2a",shoes:"#111",accent:"#8a6a3a",vest:!0}],acc:["tesbih"],gait:{speed:.8,bounce:.3,swing:.3,sway:.15,lean:.12,jitter:0},victory:"tesbih",defeat:"facepalm",voice:.75,lines:mn({start:["Çayı koy, geliyorum!","Gençler, sakin olun."],kill:["Büyüğe saygı!"],win:["Mahallenin büyüğü belli."],water:["Evlat, su geliyor!"]})},{id:"baron",name:"Baron",title:"Para Babası",head:.43,bodyW:.38,bodyH:.5,belly:.18,leg:.42,arm:.43,shoulder:.38,skin:"#e4b090",hair:"slick",hairColor:"#c8c0b0",hat:"none",mustache:"thin",beard:"none",brows:1,eyes:"normal",glasses:"gold",costumes:[{jacket:"#f4f2ec",shirt:"#1a1a1a",pants:"#f4f2ec",tie:"#d4a83a",shoes:"#f4f2ec",accent:"#e0b84a"},{jacket:"#d4a83a",shirt:"#111",pants:"#111",tie:"#111",shoes:"#111",accent:"#fff"}],acc:["watch","rings","chain"],gait:{speed:.9,bounce:.4,swing:.4,sway:.2,lean:-.12,jitter:0},victory:"money",defeat:"cry",voice:.9,lines:mn({start:["Para her kapıyı açar.","Fiyatını söyle."],kill:["Bahşişini aldın."],win:["Şehir satılıktı, ben aldım."]})},{id:"zumrut",name:"Zümrüt",title:"Yeşil Tehlike",female:!0,lips:"#a0204a",head:.42,bodyW:.3,bodyH:.5,belly:0,leg:.5,arm:.42,shoulder:.33,skin:"#e8b898",hair:"pony",hairColor:"#4a2a14",hat:"none",mustache:"none",beard:"none",brows:.8,eyes:"big",costumes:[{jacket:"#127a4a",shirt:"#0a2a1a",pants:"#0e5a38",shoes:"#0a2a1a",accent:"#40e090"},{jacket:"#0a2a1a",shirt:"#40e090",pants:"#0a2a1a",shoes:"#40e090",accent:"#d4a83a"}],acc:["earrings","watch"],gait:{speed:1.05,bounce:.4,swing:.7,sway:.25,lean:.05,jitter:0},victory:"hairFlip",defeat:"kneel",voice:1.4,lines:mn({start:["Hazırım.","Yeşil ışık yandı."],kill:["Zümrüt parlar, sen sönersin."],win:["Kazanmak yakışıyor bana."]})},{id:"ali",name:"Turbo Ali",title:"Modifiye Kralı",head:.44,bodyW:.33,bodyH:.47,belly:0,leg:.45,arm:.44,shoulder:.36,skin:"#dca07a",hair:"short",hairColor:"#1a1a1a",hat:"cap",hatColor:"#c0392b",mustache:"none",beard:"stubble",brows:1.1,eyes:"big",costumes:[{jacket:"#c0182a",shirt:"#111",pants:"#1a1a1a",shoes:"#fff",accent:"#ffe03a"},{jacket:"#1a3aaa",shirt:"#fff",pants:"#1a1a1a",shoes:"#fff",accent:"#ffe03a"}],acc:["gloves","watch"],gait:{speed:1.25,bounce:.8,swing:1,sway:.1,lean:.2,jitter:0},victory:"thumbs",defeat:"tantrum",voice:1.2,lines:mn({start:["Gaza basıyorum!","Vınnn!"],kill:["Sollayıp geçtim!"],win:["Turbo devrede!"]})}],Lo=i=>Vn.find(t=>t.id===i)||Vn[0],Sa=[{name:"Turkuaz Aile",color:"#2fd0c8",colorHex:3133640,emblem:"T"},{name:"Bordo Aile",color:"#e0304a",colorHex:14692426,emblem:"B"},{name:"Altın Aile",color:"#f0c040",colorHex:15777856,emblem:"A"},{name:"Mor Aile",color:"#a070ff",colorHex:10514687,emblem:"M"}],xa={mx:0,my:0,run:!1,jump:!1,flip:!1,jet:!1},ic=i=>new _e({color:new Rt(...i),toneMapped:!1}),Sn=(i={})=>new we({vertexColors:!0,roughness:.6,...i});function cn(i){const t=new fe;switch(i){case"energy":{t.add(new yt(new Je(.28,14,10),ic([1.5,3.2,3.6])));const e=new yt(new Je(.45,14,10),new _e({color:new Rt(.3,1.4,1.8),transparent:!0,opacity:.35,toneMapped:!1,depthWrite:!1,blending:Kn}));t.add(e);break}case"ball":{const e=new yt(new Je(.42,18,12),new we({color:15220778,roughness:.35}));e.castShadow=!0,t.add(e);const n=new yt(new wi(.42,.06,6,20),new we({color:16769120,roughness:.4}));t.add(n);break}case"meteor":{const e=new yt(new Eo(.6,1),new we({color:4861984,roughness:.9,emissive:16728080,emissiveIntensity:.6}));e.castShadow=!0,t.add(e);break}case"blackhole":{t.add(new yt(new Je(.35,16,12),new _e({color:0})));const e=new yt(new wi(.6,.1,8,28),ic([2.2,.6,3]));e.name="ring",t.add(e);break}case"bag":{t.add(new yt(Ot([[Me(.38,10),"#c8a050",[0,0,0]],[Ct(.12,.18,.2,8),"#a08030",[0,.38,0]],[q(.26,.04,.02),"#2a8a3a",[0,0,.38]]]),Sn()));break}case"cash":{const e=new yt(Ot([[q(.5,.25,.25),"#3aa04a"],[q(.14,.27,.27),"#e8e0a0"]]),Sn());e.castShadow=!0,t.add(e);break}case"gull":{const e=Ot([[q(.9,.3,.3),"#f4f4f4"],[Me(.2,8),"#f4f4f4",[.5,.08,0]],[q(.22,.07,.07),"#f0a020",[.72,.05,0]],[q(.4,.05,1.5),"#e0e0e8",[0,.15,0]],[q(.2,.06,.3),"#333",[-.05,.16,.78]],[q(.2,.06,.3),"#333",[-.05,.16,-.78]],[Me(.12,6),"#222",[-.2,-.25,0]]]),n=new yt(e,Sn());n.castShadow=!0,t.add(n);break}case"minibus":{const e=Ot([[q(2.2,1,1.2),"#111216",[0,.75,0]],[q(1.5,.5,1.15),"#14161c",[-.2,1.45,0]],[q(1.4,.38,1.22),"#5a7090",[-.2,1.45,0]],[q(.05,.3,.9),"#ffe080",[1.11,.85,0]],[Ct(.25,.25,.2,10),"#222",[-.7,.25,.55],[Math.PI/2,0,0]],[Ct(.25,.25,.2,10),"#222",[.7,.25,.55],[Math.PI/2,0,0]],[Ct(.25,.25,.2,10),"#222",[-.7,.25,-.55],[Math.PI/2,0,0]],[Ct(.25,.25,.2,10),"#222",[.7,.25,-.55],[Math.PI/2,0,0]],[q(2.25,.08,1.25),"#d4a83a",[0,1,0]]]),n=new yt(e,Sn({metalness:.4,roughness:.35}));n.castShadow=!0,t.add(n);break}case"glove":{const e=new yt(Ot([[Me(.42,12),"#d01818",[0,0,0]],[Me(.2,8),"#d01818",[.1,.25,.25]],[Ct(.2,.22,.3,10),"#f4f0e8",[-.4,0,0],[0,0,Math.PI/2]]]),Sn({roughness:.3}));e.castShadow=!0,t.add(e);break}case"hand":{const e=new yt(Ot([[q(.7,.9,.2),"#e0a882"],[q(.18,.5,.18),"#e0a882",[.45,.1,0]],[q(.7,.25,.25),"#1d2233",[-.1,-.55,0]]]),Sn());e.castShadow=!0,t.add(e);break}case"crate":{const e=new yt(Ot([[q(1,1,1),"#2a1a12",[0,.5,0]],[q(1.04,.14,1.04),"#d4a83a",[0,.95,0]],[q(1.04,.14,1.04),"#d4a83a",[0,.05,0]],[q(.14,1,1.04),"#d4a83a",[.45,.5,0]],[q(.14,1,1.04),"#d4a83a",[-.45,.5,0]],[q(.4,.4,.02),"#e0e0e0",[0,.5,.52]]]),Sn({metalness:.3,roughness:.4}));e.castShadow=!0,t.add(e);break}case"healthCrate":{const e=new yt(Ot([[q(1,.9,.8),"#f4f4f4",[0,.45,0]],[q(.6,.18,.02),"#e02020",[0,.45,.41]],[q(.18,.6,.02),"#e02020",[0,.45,.41]],[q(.5,.1,.1),"#888",[0,.95,0]]]),Sn());e.castShadow=!0,t.add(e);break}case"chute":{const e=new yt(new Je(1,12,5,0,Math.PI*2,0,Math.PI/2.5),new we({color:15788248,side:$e}));e.scale.y=.6,e.position.y=2.2,t.add(e);break}case"tombstone":{const e=new yt(Ot([[q(.7,.9,.25),"#8a8a90",[0,.45,0]],[Ct(.35,.35,.25,12),"#8a8a90",[0,.9,0],[Math.PI/2,0,0]],[q(.3,.06,.02),"#333",[0,.7,.13]],[q(.06,.35,.02),"#333",[0,.72,.13]]]),Sn());e.castShadow=!0,t.add(e);break}case"pad":{t.add(new yt(Ot([[Ct(.9,1,.25,16),"#2a2a32",[0,.12,0]],[Ct(.75,.75,.08,16),"#30e0d8",[0,.28,0]]]),Sn({emissive:1073248})));break}case"tornado":{for(let e=0;e<6;e++){const n=.3+e*.35,s=new yt(new wi(n,.12+e*.03,6,18),new _e({color:13156536,transparent:!0,opacity:.45,depthWrite:!1}));s.rotation.x=Math.PI/2,s.position.y=e*.9,t.add(s)}break}case"magnet":{const e=new yt(Ot([[q(.5,1.6,.5),"#d02020",[-.75,0,0]],[q(.5,1.6,.5),"#d02020",[.75,0,0]],[q(2,.5,.5),"#d02020",[0,.8,0]],[q(.52,.4,.52),"#e0e0e0",[-.75,-.8,0]],[q(.52,.4,.52),"#e0e0e0",[.75,-.8,0]]]),Sn({metalness:.5}));e.rotation.z=Math.PI,t.add(e);break}}return t}class Cg{constructor(t=48){this.m=new ce,this.mesh=new Us(new Je(.09,6,4),new _e({color:new Rt(1.6,1.4,.8),toneMapped:!1,transparent:!0,opacity:.85}),t),this.mesh.count=0,this.mesh.frustumCulled=!1}set(t){const e=Math.min(this.mesh.instanceMatrix.count,t.length/2);for(let n=0;n<e;n++){const s=1-n/e*.6;this.m.makeScale(s,s,s).setPosition(t[n*2],t[n*2+1],.2),this.mesh.setMatrixAt(n,this.m)}this.mesh.count=e,this.mesh.instanceMatrix.needsUpdate=!0}}const ah={move:"Hareket",defense:"Savunma",fantastic:"Fantastik Saldırı",mafia:"Mafya",strategy:"Strateji",legend:"Efsanevi"},so=(i,t)=>[Math.cos(t)*i.facing,Math.sin(t)];function ua(i,t,e,n,s,a={}){const[r,o]=so(t,n.angle),c=s.speed*Be(n.power,.08,1),l={kind:e,x:t.x+r*.9,y:t.y+1+o*.9,vx:r*c,vy:o*c,r:s.r,owner:t,age:0,fuse:s.fuse??-1,bounce:s.bounce??0,windK:s.windK,gravK:s.gravK,hitFighters:!s.bounce,obj:cn(e),dead:!1,onExplode:h=>i.explode(h.x,h.y,s.blast,s.dmg,t),...a};return i.addProjectile(l),l}const rs=[{no:1,key:"jetpack",name:"Jetpack",cat:"move",desc:"Basılı tut: yüksel. Yön ver, yakıtı idareli kullan. Ana aksiyonu harcamaz.",ammo:1/0,action:!1,mode:"toggle",implemented:!0,use:(i,t)=>(t.jetOn=!t.jetOn,t.jetOn&&(t.chute=!1,t.rope=null,(t.state==="rope"||t.state==="climb"||t.state==="hang")&&(t.state="normal")),nt.play("ui"),!0)},{no:2,key:"chute",name:"Paraşüt",cat:"move",desc:"Havada açılır, rüzgârla süzülürsün. Yerdeyken kurulur ve düşerken kendiliğinden açılır.",ammo:3,action:!1,mode:"instant",implemented:!0,use:(i,t)=>(t.onGround?t.chuteArmed=!0:(t.chute=!0,t.jetOn=!1),nt.play("flip"),!0)},{no:3,key:"hook",name:"Kanca",cat:"move",desc:"Nişan al ve fırlat. Tutunduğunda sallan (←/→), ipi kısalt/uzat (↑/↓), zıplayarak bırak.",ammo:5,action:!1,mode:"aim",implemented:!0,range:24,use:(i,t,e)=>{const[n,s]=so(t,e.angle),a=t.x,r=t.y+1.2,o=i.terrain.raycast(a,r,n,s,24,K*.5);return nt.play("hook"),o<0?(i.toast("Kanca tutunamadı"),!0):(t.rope={ax:a+n*o,ay:r+s*o,len:Math.max(1.5,o*.92)},t.state="rope",t.jetOn=!1,t.chute=!1,t.stateT=0,i.particles.sparks(t.rope.ax,t.rope.ay,8,{speed:5}),!0)}},{no:4,key:"teleport",name:"Işınlanma",cat:"move",desc:"Haritada boş bir noktaya dokun ve ışınlan. Ana aksiyonu harcar.",ammo:2,action:!0,mode:"target",implemented:!0,use:(i,t,e)=>i.terrain.boxSolid(e.tx-.35,e.ty,e.tx+.35,e.ty+1.6)||e.ty<i.waterLevel+.5?(i.toast("Oraya ışınlanamazsın"),!1):(i.particles.sparks(t.x,t.y+.8,30,{color:[1.5,.6,3],speed:6}),t.x=e.tx,t.y=e.ty,t.vx=t.vy=0,t.state="normal",t.rope=null,t.ride=null,i.particles.sparks(t.x,t.y+.8,30,{color:[1.5,.6,3],speed:6}),nt.play("teleport"),!0)},{no:5,key:"hoverboard",name:"Uçan Kaykay",cat:"move",desc:"Aşama 3",ammo:0,action:!1,mode:"instant",implemented:!1},{no:6,key:"boots",name:"Süper Zıplama Botları",cat:"move",desc:"Bu tur zıplamaların çok daha yüksek olur.",ammo:2,action:!1,mode:"instant",implemented:!0,use:(i,t)=>(t.superJump=!0,nt.play("boing"),i.particles.sparks(t.x,t.y,14,{color:[.4,2.5,1],speed:4}),!0)},{no:7,key:"gloves",name:"Tırmanma Eldiveni",cat:"move",desc:"Aşama 3",ammo:0,action:!1,mode:"instant",implemented:!1},{no:8,key:"gravbelt",name:"Yer Çekimi Kemeri",cat:"move",desc:"Aşama 3",ammo:0,action:!1,mode:"instant",implemented:!1},{no:9,key:"pad",name:"Zıplama Platformu",cat:"move",desc:"Yakındaki bir zemine zıplama platformu kur (en fazla 8 birim).",ammo:2,action:!1,mode:"target",implemented:!0,range:8,use:(i,t,e)=>{if(Math.hypot(e.tx-t.x,e.ty-t.y)>8.5)return i.toast("Çok uzak"),!1;const n=i.terrain.groundBelow(e.tx,e.ty+.5,6);return isFinite(n)?(i.addPad(e.tx,n),!0):(i.toast("Zemin bulunamadı"),!1)}},{no:10,key:"umbrella",name:"Uçan Şemsiye",cat:"move",desc:"Aşama 3",ammo:0,action:!1,mode:"instant",implemented:!1},{no:11,key:"shield",name:"Enerji Kalkanı",cat:"defense",desc:"Bir sonraki turuna kadar hasarın %70'ini emer ve savrulmayı azaltır.",ammo:2,action:!0,mode:"instant",implemented:!0,use:(i,t)=>(t.shield=1,nt.play("shield"),i.particles.sparks(t.x,t.y+.8,20,{color:[.4,1.8,2.5],speed:4}),!0)},{no:12,key:"reflect",name:"Yansıtıcı Kalkan",cat:"defense",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:13,key:"dome",name:"Takım Koruma Kubbesi",cat:"defense",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:14,key:"invis",name:"Görünmezlik",cat:"defense",desc:"İki tur boyunca botlar seni hedef alamaz. Aksiyonu harcamaz.",ammo:1,action:!1,mode:"instant",implemented:!0,use:(i,t)=>(t.invisible=2,nt.play("teleport",.6),i.particles.puff(t.x,t.y+.8,10,{color:[.4,.3,.6],size:.6}),!0)},{no:15,key:"cocoon",name:"Buz Kozası",cat:"defense",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:16,key:"wall",name:"Geçici Duvar",cat:"defense",desc:"Dokunduğun yere 3 tur dayanan beton bir duvar ör. Aksiyonu harcamaz.",ammo:2,action:!1,mode:"target",implemented:!0,range:14,use:(i,t,e)=>{if(Math.hypot(e.tx-t.x,e.ty-t.y)>14)return i.toast("Çok uzak"),!1;for(const n of i.fighters)if(n.alive&&Math.abs(n.x-e.tx)<.9&&n.y<e.ty+3.2&&n.y+n.h>e.ty-.2)return i.toast("Birinin üstüne duvar örülmez"),!1;return i.addTempWall(e.tx-.5,e.ty,e.tx+.5,e.ty+3.2),!0}},{no:17,key:"aura",name:"Hasar Emici Aura",cat:"defense",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:18,key:"heal",name:"Can Yenileme",cat:"defense",desc:"+35 can (en fazla 100).",ammo:1,action:!0,mode:"instant",implemented:!0,use:(i,t)=>(i.heal(t,35),!0)},{no:19,key:"fallguard",name:"Düşme Koruması",cat:"defense",desc:"Bir sonraki turuna kadar düşme hasarı almazsın. Aksiyonu harcamaz.",ammo:2,action:!1,mode:"instant",implemented:!0,use:(i,t)=>(t.fallProtect=!0,nt.play("shield",.5),!0)},{no:20,key:"decoy",name:"Sahte Karakter",cat:"defense",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:21,key:"blackhole",name:"Kara Delik",cat:"fantastic",desc:"Fırlat: durduğu yerde kara delik açılır, karakterleri çeker ve araziyi yutar.",ammo:1,action:!0,mode:"aimPower",implemented:!0,ballistic:{speed:22,windK:.6,gravK:1,r:.35,dmg:30,blast:2.2,bounce:.3,fuse:1.6},use:(i,t,e)=>(ua(i,t,"blackhole",e,hn("blackhole").ballistic,{onExplode:n=>i.blackHole(n.x,n.y,t)}),nt.play("energy",1,.5),!0)},{no:22,key:"glove",name:"Dev Boks Eldiveni",cat:"fantastic",desc:"Yakın mesafe: yaylı eldiven rakibi uçurur.",ammo:2,action:!0,mode:"melee",implemented:!0,range:2.2,use:(i,t,e)=>(i.melee(t,e.angle,2.2,16,22,"glove"),!0)},{no:23,key:"meteor",name:"Meteor Yağmuru",cat:"fantastic",desc:"Hedefe gökten 5 meteor düşer. Rüzgârdan etkilenir.",ammo:1,action:!0,mode:"target",implemented:!0,use:(i,t,e)=>(i.meteorShower(e.tx,t),!0)},{no:24,key:"storm",name:"Elektrik Fırtınası",cat:"fantastic",desc:"Hedef bölgeye 3 yıldırım düşer, yakındakilere zincirlenir.",ammo:1,action:!0,mode:"target",implemented:!0,use:(i,t,e)=>(i.lightningStorm(e.tx,t),!0)},{no:25,key:"icestorm",name:"Buz Fırtınası",cat:"fantastic",desc:"Aşama 3",ammo:0,action:!0,mode:"target",implemented:!1},{no:26,key:"magnet",name:"Dev Mıknatıs",cat:"fantastic",desc:"Hedef noktaya 2.5 sn boyunca diğer herkesi çeker.",ammo:1,action:!0,mode:"target",implemented:!0,use:(i,t,e)=>(i.magnet(e.tx,e.ty,t),!0)},{no:27,key:"tornado",name:"Hortum",cat:"fantastic",desc:"Baktığın yöne ilerleyen hortum, yoluna çıkanı havaya savurur.",ammo:1,action:!0,mode:"instant",implemented:!0,use:(i,t)=>(i.tornado(t),!0)},{no:28,key:"antigrav",name:"Ters Yer Çekimi",cat:"fantastic",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:29,key:"energy",name:"Enerji Dalgası",cat:"fantastic",desc:"Temel saldırı. Nişan al, basılı tutarak güç topla. Rüzgârdan etkilenir.",ammo:1/0,action:!0,mode:"aimPower",implemented:!0,ballistic:{speed:30,windK:1,gravK:1,r:.25,dmg:45,blast:2.5},use:(i,t,e)=>(ua(i,t,"energy",e,hn("energy").ballistic,{trail:"energy"}),nt.play("energy"),!0)},{no:30,key:"ball",name:"Dev Lastik Top",cat:"fantastic",desc:"Seker seker gider, 3.5 saniye sonra patlar.",ammo:3,action:!0,mode:"aimPower",implemented:!0,ballistic:{speed:24,windK:.25,gravK:1,r:.42,dmg:50,blast:2.8,bounce:.62,fuse:3.5},use:(i,t,e)=>(ua(i,t,"ball",e,hn("ball").ballistic,{spin:6}),nt.play("shoot"),!0)},{no:31,key:"slap",name:"Baba'nın Tokadı",cat:"mafia",desc:"Efsanevi tokat: yakındaki rakibi binanın öbür ucuna gönderir.",ammo:3,action:!0,mode:"melee",implemented:!0,range:1.8,use:(i,t,e)=>(i.melee(t,e.angle*.4+.25,1.9,25,26,"slap"),!0)},{no:32,key:"minibus",name:"Kara Minibüs",cat:"mafia",desc:"Önündeki engelleri tırmanarak ilerler. 6 sn sonra ya da tekrar basınca patlar.",ammo:1,action:!0,mode:"instant",implemented:!0,use:(i,t)=>(i.minibus(t),!0)},{no:33,key:"money",name:"Para Yağmuru",cat:"mafia",desc:"Para çantası patlar ve etrafa patlayan deste deste para saçar.",ammo:1,action:!0,mode:"aimPower",implemented:!0,ballistic:{speed:22,windK:.7,gravK:1,r:.38,dmg:20,blast:1.7},use:(i,t,e)=>(ua(i,t,"bag",e,hn("money").ballistic,{onExplode:n=>i.moneyRain(n.x,n.y,t),trail:"cash"}),nt.play("shoot"),!0)},{no:34,key:"guards",name:"Korumalar",cat:"mafia",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:35,key:"gulls",name:"Martı Ordusu",cat:"mafia",desc:"Üç martı hedefe dalış yapar. Simit kokusu alırlarsa durdurulamazlar.",ammo:1,action:!0,mode:"target",implemented:!0,use:(i,t,e)=>(i.gulls(e.tx,e.ty,t),!0)},{no:36,key:"tea",name:"Çay Molası",cat:"mafia",desc:"Bütün aile çay içer: yaşayan herkes +15 can.",ammo:1,action:!0,mode:"instant",implemented:!0,use:(i,t)=>{for(const e of i.fighters)e.alive&&e.team===t.team&&i.heal(e,15);return nt.play("tea"),!0}},{no:37,key:"bailiff",name:"İcra Memuru",cat:"mafia",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:38,key:"builder",name:"Müteahhit",cat:"mafia",desc:"Hedefe bir gecede kaçak kat çıkar: beton döşeme + korkuluk duvarı.",ammo:1,action:!0,mode:"target",implemented:!0,use:(i,t,e)=>(i.terrain.addRect(e.tx-3,e.ty-.5,e.tx+3,e.ty,dt.Concrete,0),i.terrain.addRect(e.tx-3,e.ty,e.tx-2.5,e.ty+1.2,dt.Concrete,0),i.terrain.addRect(e.tx+2.5,e.ty,e.tx+3,e.ty+1.2,dt.Concrete,0),i.particles.puff(e.tx,e.ty,20,{size:.8,color:[.7,.68,.62]}),nt.play("build"),i.unstickAll(),!0)},{no:39,key:"urban",name:"Kentsel Dönüşüm",cat:"mafia",desc:"Hedefteki bölge 1 sn sonra yerle bir edilir. Büyük yıkım, az hasar.",ammo:1,action:!0,mode:"target",implemented:!0,use:(i,t,e)=>(i.urbanRenewal(e.tx,e.ty,t),!0)},{no:40,key:"babacar",name:"Baba Arabası",cat:"mafia",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:41,key:"timestop",name:"Zaman Durdurma",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:42,key:"undo",name:"Son Hamleyi Geri Alma",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:43,key:"swap",name:"Yer Değiştirme",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:44,key:"clone",name:"Klon Oluşturma",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:45,key:"double",name:"Çift Hamle",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:46,key:"portal",name:"Portal Oluşturma",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},{no:47,key:"wind",name:"Rüzgâr Değiştirme",cat:"strategy",desc:"Rüzgârın yönünü tersine çevirir ve güçlendirir. Aksiyonu harcamaz.",ammo:1,action:!1,mode:"instant",implemented:!0,use:i=>(i.setWind(-i.wind*1.3||6),nt.play("tornado",.4),!0)},{no:48,key:"freeze",name:"Zemini Dondurma",cat:"strategy",desc:"Hedef bölgedeki zemini buza çevirir: herkes kayar.",ammo:1,action:!0,mode:"target",implemented:!0,use:(i,t,e)=>(i.terrain.convertCircle(e.tx,e.ty,4,dt.Ice),i.particles.sparks(e.tx,e.ty,40,{color:[1.5,2.5,3],speed:6}),nt.play("freeze"),!0)},{no:49,key:"bridge",name:"Köprü Oluşturma",cat:"strategy",desc:"Nişan aldığın yöne 8 birimlik ahşap köprü kurar. Aksiyonu harcamaz.",ammo:2,action:!1,mode:"aim",implemented:!0,range:8,use:(i,t,e)=>{const[n,s]=so(t,e.angle),a=t.x+n*.8,r=t.y-.15;return i.terrain.addLine(a,r,a+n*8,r+s*8,.5,dt.Wood),nt.play("build"),i.unstickAll(),!0}},{no:50,key:"copy",name:"Yetenek Kopyalama",cat:"strategy",desc:"Aşama 3",ammo:0,action:!0,mode:"instant",implemented:!1},...["Boğaz'ın Gazabı","Mahallenin Kralı","Karanlık Boyut","Dev Mafya Babası","Zaman Kırılması","Hayalet Aile","Gökyüzü Adası","Sonsuz Portal","Kıyamet Saati","Son Emir"].map((i,t)=>({no:51+t,key:"legend"+(51+t),name:i,cat:"legend",desc:"Aşama 3 — efsanevi, nadir yetenek.",ammo:0,action:!0,mode:"instant",implemented:!1}))],hn=i=>rs.find(t=>t.key===i),sc=rs.filter(i=>i.implemented);function rh(i,t,e,n,s,a,r,o=4,c=1/60,l,h){let u=0;const d=Wn*i.gravityMul;let p=0;for(;u<o;){s-=d*a.gravK*c,n+=r*a.windK*c;const v=t+n*c,f=e+s*c;if(i.terrain.circleSolid(v,f,a.r))if(a.bounce&&p<6){const[m,g]=i.terrain.normalAt(v,f),y=n*m+s*g;y<0&&(n-=(1+a.bounce)*y*m,s-=(1+a.bounce)*y*g,n*=.92),p++,h&&h.push(t,e)}else return{x:v,y:f,t:u,hit:"terrain"};else t=v,e=f;if(!a.bounce){for(const m of i.fighters)if(!(!m.alive||m===l&&u<.35)&&Math.abs(m.x-t)<.45+a.r&&e>m.y-a.r&&e<m.y+m.h+a.r)return{x:t,y:e,t:u,hit:"fighter",fighter:m}}if(e<i.waterLevel)return{x:t,y:e,t:u,hit:"water"};if(e<-5||t<-40||t>340)return{x:t,y:e,t:u,hit:"out"};if(h&&Math.round(u/c)%3===0&&h.push(t,e),u+=c,a.fuse&&u>=a.fuse)return{x:t,y:e,t:u,hit:"time"}}return{x:t,y:e,t:u,hit:"time"}}const Pg=[{samplesA:9,samplesP:5,noiseA:.14,noiseP:.14,spots:2,items:.15,think:1.4},{samplesA:14,samplesP:7,noiseA:.06,noiseP:.07,spots:5,items:.45,think:1},{samplesA:20,samplesP:9,noiseA:.025,noiseP:.03,spots:8,items:.8,think:.8},{samplesA:28,samplesP:12,noiseA:.004,noiseP:.008,spots:12,items:1,think:.6}];class Lg{constructor(t,e,n){this.g=t,this.team=e,this.stage="done",this.t=0,this.plan=null,this.path=[],this.wp=0,this.moveT=0,this.rng=new ds(Math.random()*1e9),this.aiming=!1,this.retreatDir=0,this.stuckT=0,this.lastX=0,this.lastY=0,this.replanned=!1,this.freeCache=null,this.freeVer=-1,this.d=Pg[Be(n,0,3)]}startTurn(t){this.f=t,this.stage="think",this.t=0,this.plan=null,this.path=[],this.wp=0,this.aiming=!1,this.replanned=!1}update(t){const e=this.g,n=this.f;if(!n||!n.alive)return xa;this.t+=t;const s={mx:0,my:0,run:!1,jump:!1,flip:!1,jet:!1};switch(this.stage){case"think":return this.t<this.d.think?s:n.state==="climb"||n.state==="hang"||n.state==="rope"?(s.my=1,s):(this.decide(),this.t=0,s);case"move":return this.followPath(t,s);case"aim":{const a=this.plan;this.aiming=a.kind==="shot"||a.kind==="melee",n.facing!==a.facing&&(s.mx=a.facing*.2);const r=Math.min(1,this.t/.7);return e.aimAngle+=(a.angle-e.aimAngle)*Math.min(1,t*6),a.kind==="target"&&(e.target=[a.tx,a.ty]),r>=1&&n.onGround!==void 0&&(a.kind==="shot"?(e.selected=hn(a.item),e.charging=!1,e.power=0,this.stage="charge",this.t=0):(e.selected=hn(a.item),e.useItem(a.item,{angle:a.angle,power:a.power,tx:a.tx,ty:a.ty})||e.useItem("energy",{angle:.6,power:.6}),this.afterAction())),s}case"charge":{const a=this.plan;return e.power=Math.min(1,this.t/1.5),e.charging=!1,e.power>=a.power-.005&&(e.useItem(a.item,{angle:a.angle,power:a.power}),this.afterAction()),s}case"retreat":return e.phase!=="retreat"?(this.stage="done",s):(this.retreatDir!==0&&n.onGround&&this.safeStep(this.retreatDir)&&(s.mx=this.retreatDir),s);default:return s}}afterAction(){this.aiming=!1,this.stage="retreat",this.t=0;const t=this.plan;this.retreatDir=t.kind==="self"?0:-Math.sign(t.tx-this.f.x||this.f.facing)}safeStep(t){const e=this.f,n=this.g.terrain,s=e.x+t*1.2;if(n.boxSolid(s-.35,e.y+.6,s+.35,e.y+1.5))return!1;const a=n.groundBelow(s,e.y+.5,4);return isFinite(a)&&a>this.g.waterLevel+3}enemies(){return this.g.fighters.filter(t=>t.alive&&t.team!==this.f.team&&t.invisible<=0)}decide(){const t=this.g,e=this.f;if(t.suddenDeath&&e.y<t.waterLevel+9){const l=this.findSpot(h=>h.y>t.waterLevel+14,h=>-Math.abs(h.x-e.x)*.5+h.y);if(l&&this.planPath(l.x,l.y)){this.stage="move";return}}if(e.hp<35&&t.ammoOf("heal")>0&&this.rng.chance(this.d.items)){this.plan={kind:"self",item:"heal",angle:0,power:0,tx:e.x,ty:e.y,score:1,facing:e.facing},this.stage="aim",this.t=0;return}if(e.hp<30&&t.ammoOf("tea")>0&&this.team.fighters.filter(l=>l.alive).length>=2&&this.rng.chance(this.d.items)){this.plan={kind:"self",item:"tea",angle:0,power:0,tx:e.x,ty:e.y,score:1,facing:e.facing},this.stage="aim",this.t=0;return}const s=this.bestAttack(e.x,e.y,!0);if(s.score>=18||this.replanned){s.score<6&&e.hp<60&&t.ammoOf("shield")>0&&e.shield<=0?this.plan={kind:"self",item:"shield",angle:0,power:0,tx:e.x,ty:e.y,score:1,facing:e.facing}:this.plan=s.score>0?s:this.fallbackShot(),this.stage="aim",this.t=0;return}const a=t.crates.find(l=>!l.dead&&l.landed&&Math.hypot(l.x-e.x,l.y-e.y)<20);if(a&&this.rng.chance(this.d.items)&&this.planPath(a.x,a.y)){this.stage="move",this.replanned=!0;return}let r=s,o=null;const c=t.map.spawns.filter(l=>Math.hypot(l.x-e.x,l.y-e.y)<26&&l.y>t.waterLevel+(t.suddenDeath?12:3)&&Math.hypot(l.x-e.x,l.y-e.y)>3);for(let l=0;l<this.d.spots&&c.length;l++){const h=c.splice(this.rng.int(0,c.length-1),1)[0],u=this.bestAttack(h.x,h.y,!1);u.score-Math.hypot(h.x-e.x,h.y-e.y)*.2+(h.y>e.y?2:0)>r.score+4&&(r=u,o=h)}if(o&&this.planPath(o.x,o.y)){this.stage="move",this.replanned=!0;return}this.plan=s.score>0?s:this.fallbackShot(),this.stage="aim",this.t=0}fallbackShot(){const t=this.enemies().sort((n,s)=>Math.abs(n.x-this.f.x)-Math.abs(s.x-this.f.x))[0],e=t?Math.sign(t.x-this.f.x)||1:this.f.facing;return{kind:"shot",item:"energy",angle:.75,power:.7,tx:t?.x??this.f.x,ty:t?.y??this.f.y,score:0,facing:e}}findSpot(t,e){let n=null,s=-1/0;for(const a of this.g.map.spawns){if(!t(a)||Math.hypot(a.x-this.f.x,a.y-this.f.y)>34||this.g.terrain.boxSolid(a.x-.4,a.y+.05,a.x+.4,a.y+1.6))continue;const r=e(a);r>s&&(s=r,n=a)}return n}scoreBlast(t,e,n,s,a,r){let o=0;const c=n*1.65;for(const l of this.g.fighters){if(!l.alive)continue;const h=l===this.f?a:l.x,u=l===this.f?r:l.y,d=Math.hypot(h-t,u+.8-e);if(d>c)continue;const p=1-d/c;let v=s*(.35+.65*p);if(l.team!==this.f.team){if(l.invisible>0)continue;l.shield>0&&(v*=.3),v>=l.hp&&(v+=40),(u<this.g.waterLevel+6||h<12||h>Zt-12)&&(v+=10*p),o+=v}else o-=v*(l===this.f?2.5:1.6)}return o}bestAttack(t,e,n){const s=this.g;let a={kind:"none",item:"energy",angle:0,power:0,tx:t,ty:e,score:-1/0,facing:1};const r=this.enemies();if(!r.length)return{...a,score:0};const o=["energy"];s.ammoOf("ball")>0&&o.push("ball"),n&&s.ammoOf("money")>0&&this.rng.chance(this.d.items)&&o.push("money");for(const c of o){const l=hn(c),h=l.ballistic;for(const u of[-1,1])if(r.some(d=>Math.sign(d.x-t)===u||Math.abs(d.x-t)<3))for(let d=0;d<this.d.samplesA;d++){const p=-.9+d/(this.d.samplesA-1)*2.25;for(let v=0;v<this.d.samplesP;v++){const f=.3+v/(this.d.samplesP-1)*.7,m=Math.cos(p)*u,g=Math.sin(p),y=t+m*.9,M=e+1+g*.9;if(s.terrain.circleSolid(y,M,h.r))continue;const _=rh(s,y,M,m*h.speed*f,g*h.speed*f,h,s.wind,4,1/30,this.f);if(_.hit==="water"||_.hit==="out")continue;let P=this.scoreBlast(_.x,_.y,h.blast,h.dmg,t,e);c==="money"&&(P*=1.25),c!=="energy"&&(P-=3),P>a.score&&(a={kind:"shot",item:c,angle:p,power:f,tx:_.x,ty:_.y,score:P,facing:u})}}}if(n){for(const c of r)if(Math.abs(c.x-t)<1.7&&Math.abs(c.y-e)<1.2){const l=s.ammoOf("slap")>0?"slap":s.ammoOf("glove")>0?"glove":"";if(l){const u=25+(c.y<s.waterLevel+8||c.x<15||c.x>Zt-15?25:0)+(c.hp<=25?40:0);u>a.score&&(a={kind:"melee",item:l,angle:.2,power:1,tx:c.x,ty:c.y,score:u,facing:Math.sign(c.x-t)||1})}}if(this.rng.chance(this.d.items)){for(const c of["meteor","storm","gulls","urban"])if(!(s.ammoOf(c)<=0))for(const l of r){const h=s.terrain.raycast(l.x,l.y+l.h+.2,0,1,40)<0;if((c==="meteor"||c==="storm")&&!h)continue;const u=c==="urban"?this.scoreBlast(l.x,l.y+.5,5.5,20,t,e)*.9:(c==="gulls"?50:c==="meteor"?55:48)*(l.hp<40?1.3:1)-(Math.hypot(l.x-t,l.y-e)<6?60:0);u>a.score&&(a={kind:"target",item:c,angle:0,power:0,tx:l.x,ty:l.y+.6,score:u,facing:Math.sign(l.x-t)||1})}}}return a.kind==="shot"&&(a.angle+=(this.rng.next()*2-1)*this.d.noiseA,a.power=Be(a.power+(this.rng.next()*2-1)*this.d.noiseP,.15,1)),a}free(t,e){const n=Math.ceil(Zt),s=Math.ceil(wn);if(t<1||e<1||t>=n-1||e>=s-1)return!1;const a=this.g.terrain;(!this.freeCache||this.freeVer!==a.version)&&(this.freeCache=new Uint8Array(n*s),this.freeVer=a.version);const r=e*n+t;let o=this.freeCache[r];return o===0&&(o=a.boxSolid(t+.5-.42,e+.05,t+.5+.42,e+1.75)?2:1,this.freeCache[r]=o),o===1}planPath(t,e){const n=this.f,s=Math.floor(n.x),a=Math.max(1,Math.round(n.y)),r=Math.floor(t),o=Math.max(1,Math.round(e)),c=Math.ceil(Zt),l=(_,P)=>P*c+_,h=[[s,a,0]],u=new Map([[l(s,a),0]]),d=new Map;let p=!1,v=0;for(;h.length&&v++<9e3;){let _=0;for(let E=1;E<h.length;E++)h[E][2]<h[_][2]&&(_=E);const[P,x]=h.splice(_,1)[0];if(Math.abs(P-r)<=1&&Math.abs(x-o)<=1){d.set(l(r,o),l(P,x)),p=!0;break}const w=u.get(l(P,x));for(const[E,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const S=P+E,R=x+b;if(!this.free(S,R)||E&&b&&(!this.free(P+E,x)||!this.free(P,x+b))||R<this.g.waterLevel+1)continue;const D=w+(E&&b?1.414:1),I=l(S,R);D<(u.get(I)??1/0)&&(u.set(I,D),d.set(I,l(P,x)),h.push([S,R,D+Math.hypot(r-S,o-R)*1.2]))}}if(!p)return!1;const f=[];let m=l(r,o),g=0;for(;m!==l(s,a)&&g++<2e3;){f.push([m%c+.5,Math.floor(m/c)]);const _=d.get(m);if(_===void 0)break;m=_}f.reverse(),this.path=f.filter((_,P)=>P%3===2||P===f.length-1),this.path.push([t,e]);const y=f.length,M=Math.abs(e-n.y)>1.2||y>12;return M&&y*.16>n.fuel*.95&&!this.g.unlimitedJet?(this.path=[],!1):(this.wp=0,this.moveT=0,this.stuckT=0,M&&!n.jetOn&&this.g.useItem("jetpack"),!0)}followPath(t,e){const n=this.f,s=this.g;if(this.moveT+=t,this.wp>=this.path.length||this.moveT>11||s.phase==="turn"&&s.turnLeft<9)return this.arrive(e);const[a,r]=this.path[this.wp],o=a-n.x,c=r-n.y,l=this.wp===this.path.length-1;return Math.abs(o)<(l?.4:.9)&&Math.abs(c)<(l?.6:1.1)?(this.wp++,e):(n.jetOn?(e.jet=c>-.3||n.vy<(l?-2.5:-5),n.fuel<=0&&(e.jet=!1),e.mx=Math.abs(o)>.25?Math.sign(o):0,Math.abs(o)<1.5&&Math.abs(n.vx)>2.5&&(e.mx=-Math.sign(n.vx))):(e.mx=Math.sign(o),n.onGround&&(c>.7||s.terrain.boxSolid(n.x+Math.sign(o)*.6-.3,n.y+.7,n.x+Math.sign(o)*.6+.3,n.y+1.4))&&(e.jump=!0),s.terrain.groundBelow(n.x+Math.sign(o)*1,n.y+.3,3)===-1/0&&n.onGround&&!n.jetOn&&s.useItem("jetpack")),Math.hypot(n.x-this.lastX,n.y-this.lastY)<.02?this.stuckT+=t:this.stuckT=0,this.lastX=n.x,this.lastY=n.y,this.stuckT>1.2&&(this.wp++,this.stuckT=0,n.jetOn||(e.flip=!0)),e)}arrive(t){const e=this.f;if(e.jetOn){if(!e.onGround)return t.jet=e.vy<-4&&e.fuel>0,t;this.g.useItem("jetpack")}return e.onGround&&(this.stage="think",this.t=this.d.think-.2,this.replanned=!0),t}}const mr={teams:[],turnTime:30,matchTime:600,waterTime:300,hp:100,gravity:1,wind:!0,items:!0,unlimitedJet:!1,mode:"bot"};class Dg{constructor(t,e){this.config=t,this.events=e,this.scene=new Vc,this.fighters=[],this.teams=[],this.projectiles=[],this.effects=[],this.crates=[],this.tempWalls=[],this.padObjs=[],this.platObjs=[],this.tombs=[],this.rng=new ds(Math.random()*1e9|0),this.traj=new Cg(60),this.waterLevel=ks,this.wind=0,this.gravityMul=1,this.time=0,this.unlimitedJet=!1,this.phase="intro",this.phaseT=0,this.turnLeft=30,this.retreatLeft=0,this.elapsed=0,this.suddenDeath=!1,this.timeScale=1,this.slowT=0,this.paused=!1,this.activeTeam=0,this.active=null,this.actionUsed=!1,this.turnNo=0,this.result=null,this.selected=hn("energy"),this.aimAngle=.35,this.power=0,this.charging=!1,this.target=null,this.input={...xa},this.lastDeathThisTurn=[],this.accum=0,this.devScale=1,this.lastSay=0,this.scene.fog=new Ra(5913210,80,900),this.lights=new Zm(this.scene),this.world=new wg(this.scene,ht.quality),this.particles=new Tg(this.world.terrain,ht.quality),this.scene.add(this.particles.group),this.rig=new Eg(window.innerWidth/window.innerHeight),this.gravityMul=t.gravity,this.unlimitedJet=t.unlimitedJet,this.scene.add(this.traj.mesh),this.ropeLine=new yt(new An(.035,.035,1,5),new we({color:13150328})),this.ropeLine.visible=!1,this.scene.add(this.ropeLine),this.targetMarker=new fe;const n=new _e({color:new Rt(2.5,.5,.4),toneMapped:!1,transparent:!0,opacity:.9,depthTest:!1});this.targetMarker.add(new yt(new wi(.8,.07,6,28),n));for(let a=0;a<4;a++){const r=new yt(new Ze(.5,.08,.08),n);r.position.set(Math.cos(a*Math.PI/2)*1.1,Math.sin(a*Math.PI/2)*1.1,0),r.rotation.z=a*Math.PI/2,this.targetMarker.add(r)}this.targetMarker.renderOrder=20,this.targetMarker.visible=!1,this.scene.add(this.targetMarker),this.aimArrow=new yt(new ns(.16,.45,8),new _e({color:new Rt(2,1.7,.6),toneMapped:!1})),this.aimArrow.visible=!1,this.scene.add(this.aimArrow),ht.devMode&&(this.devScale=1);for(const a of this.map.platforms){const r=new fe,o=new yt(new Ze(a.w,a.h,2.4),new we({color:a.kind==="crane"?9071162:15249440,roughness:.6,metalness:.3}));if(o.castShadow=!0,o.receiveShadow=!0,r.add(o),a.kind==="crane"){const c=new yt(new An(.04,.04,1,4),new we({color:2236962}));c.name="cable",r.add(c);for(let l=0;l<3;l++){const h=new yt(new Ze(a.w*.9,.18,.5),new we({color:10517064}));h.position.set(0,.35,-.6+l*.6),h.castShadow=!0,r.add(h)}}else{const c=new yt(new Ze(a.w,.08,.08),new we({color:3355443}));c.position.set(0,1,-1.1),r.add(c)}this.scene.add(r),this.platObjs.push({p:a,obj:r})}for(const a of this.map.pads)this.addPadVisual(a);t.teams.forEach((a,r)=>{const o=Sa[r%Sa.length],c={index:r,name:a.name||o.name,color:o.color,colorHex:o.colorHex,fighters:[],bot:null,difficulty:a.difficulty,ammo:new Map,next:0,hpSnapshot:0};for(const l of sc)(t.items||l.key==="energy"||l.key==="jetpack")&&c.ammo.set(l.key,l.ammo);for(const l of a.charIds){const h=new io(Lo(l),r,o.color,a.costume??r%2);h.hp=t.hp,this.fighters.push(h),c.fighters.push(h),this.scene.add(h.model.root)}a.bot&&(c.bot=new Lg(this,c,a.difficulty)),this.teams.push(c)}),this.placeFighters(),this.activeTeam=this.rng.int(0,this.teams.length-1),this.turnLeft=t.turnTime,this.newWind(),this.world.props.onBreak=(a,r)=>this.particles.puff(a,r,3,{size:.4,speed:1.5,color:[.6,.55,.5]}),this.startTurn(!0)}get terrain(){return this.world.terrain}get map(){return this.world.data}placeFighters(){const t=this.map.spawns.filter(c=>c.y>ks+9),e=this.fighters.length,n=[],s=[...t].sort((c,l)=>c.x-l.x);for(let c=0;c<e;c++){const l=Math.floor(c/e*s.length),h=Math.floor((c+1)/e*s.length),u=s.slice(l,Math.max(l+1,h));let d=u[0],p=-1;for(let v=0;v<24;v++){const f=u[this.rng.int(0,u.length-1)],m=Math.min(99,...n.map(g=>Math.hypot(g.x-f.x,(g.y-f.y)*1.5)));m>p&&(p=m,d=f)}n.push(d)}const a=this.teams.length,r=[],o=this.teams.map(c=>[...c.fighters]);for(let c=0;r.length<e;c++)for(let l=0;l<a;l++){const h=(l+c)%a,u=o[h].shift();u&&r.push(u)}r.forEach((c,l)=>{c.x=n[l].x,c.y=n[l].y+.05,c.facing=c.x<Zt/2?1:-1})}newWind(){if(!this.config.wind){this.wind=0;return}(this.turnNo===0||this.rng.chance(.7))&&this.setWind((this.rng.next()*2-1)*10*Math.pow(this.rng.next(),.6))}setWind(t){this.wind=Be(t,-14,14),this.particles.wind=this.wind,nt.wind(this.wind/10)}aliveTeams(){return this.teams.filter(t=>t.fighters.some(e=>e.alive))}startTurn(t=!1){if(!t)for(let s=0;s<this.teams.length&&(this.activeTeam=(this.activeTeam+1)%this.teams.length,!this.teams[this.activeTeam].fighters.some(a=>a.alive));s++);const e=this.teams[this.activeTeam];let n=null;for(let s=0;s<e.fighters.length;s++){const a=e.fighters[(e.next+s)%e.fighters.length];if(a.alive){n=a,e.next=(e.next+s+1)%e.fighters.length;break}}this.active=n,this.turnNo++;for(const s of this.teams)s.hpSnapshot=s.fighters.reduce((a,r)=>a+(r.alive?r.hp:0),0);for(const s of e.fighters)s.shield>0&&s.shield--,s.fallProtect=!1,s.invisible>0&&s.invisible--;for(const s of this.fighters)s.turnDamage=0;for(const s of this.tempWalls)--s.turns<=0&&this.removeWall(s);this.tempWalls=this.tempWalls.filter(s=>s.turns>0),t||this.newWind(),this.actionUsed=!1,this.turnLeft=this.config.turnTime,this.selected=hn("energy"),this.aimAngle=.35,this.power=0,this.charging=!1,this.target=null,this.lastDeathThisTurn=[],n&&(n.resetTurn(this.unlimitedJet),n.aiming=!1),this.phase="intro",this.phaseT=0,this.rig.recenter(),n&&(this.events.banner(`${n.def.name}`,`${e.name}${e.bot?" · BOT":""}`,e.color),nt.play("turn",.7),this.rng.chance(.55)&&this.say(n,"start")),!t&&this.config.items&&this.rng.chance(.4)&&this.dropCrate(),e.bot?.startTurn(n)}endTurnNow(){(this.phase==="turn"||this.phase==="retreat"||this.phase==="intro")&&(this.phase="resolve",this.phaseT=0),this.active&&(this.active.jetOn=!1,this.active.aiming=!1,this.active.thrusting=!1),this.charging=!1,this.traj.set([]),nt.jetpack(!1)}actionDone(){this.actionUsed=!0,this.phase="retreat",this.phaseT=0,this.retreatLeft=3,this.charging=!1,this.power=0,this.target=null,this.active&&(this.active.aiming=!1)}skipTurn(){(this.phase==="turn"||this.phase==="retreat")&&this.endTurnNow()}canAct(){return this.phase==="turn"&&!!this.active&&this.active.alive&&!this.active.busy&&!this.isBotTurn()}isBotTurn(){return!!this.teams[this.activeTeam]?.bot}ammoOf(t,e=this.activeTeam){return this.teams[e]?.ammo.get(t)??0}selectItem(t){const e=hn(t);return!e.implemented||this.ammoOf(t)<=0?!1:e.mode==="toggle"||e.mode==="instant"&&!e.action?this.useItem(t):(this.selected=e,this.target=null,this.power=0,this.charging=!1,nt.play("ui"),!0)}useItem(t=this.selected.key,e){const n=this.active;if(!n||!n.alive||this.phase!=="turn"&&!(this.phase==="retreat"&&!hn(t).action))return!1;const s=hn(t);if(!s.use||this.ammoOf(t)<=0||s.action&&this.actionUsed)return!1;if(s.mode==="target"&&!this.target&&!e?.tx)return this.events.toast("Haritada bir hedef seç"),!1;const a={angle:e?.angle??this.aimAngle,power:e?.power??this.power,tx:e?.tx??this.target?.[0]??0,ty:e?.ty??this.target?.[1]??0};if(s.use(this,n,a)===!1)return!1;const o=this.teams[this.activeTeam];return isFinite(s.ammo)&&o.ammo.set(t,this.ammoOf(t)-1),s.action&&this.actionDone(),s.key!=="jetpack"&&(this.selected=hn("energy"),this.target=null),!0}damage(t,e){if(!t.alive||e.amount<=0)return;let n=e.amount;if(t.shield>0&&e.kind!=="water"&&(n*=.3),n=Math.max(1,Math.round(n)),t.hp-=n,t.turnDamage+=n,t.lastHitTime=this.time,t.hurtFlash(),t.lastDamageBy=e.source?e.source.team:-1,this.events.damage(t.x,t.y+t.h+.6,0,`-${n}`,e.kind==="fall"?"#ffd0a0":"#ff4a4a"),nt.play("hurt",.8,t.def.voice),t.hp<=0)t.hp=0,t.alive=!1,t.state="dead",t.jetOn=!1,t.rope=null,this.lastDeathThisTurn.push(t),this.particles.puff(t.x,t.y+.8,14,{color:[.4,.4,.45],size:.7}),this.slowmo(.7),e.source&&e.source!==t?this.say(e.source,e.source.team===t.team?"friendly":"kill",!0):this.say(t,"lose",!0),setTimeout(()=>this.placeTomb(t),1200);else if(n>=10&&this.rng.chance(.5)){const s=e.source;s&&s.team===t.team&&s!==t?this.say(t,"friendly"):this.say(t,"hit")}}onDrown(t){this.lastDeathThisTurn.push(t),this.events.damage(t.x,this.waterLevel+1,0,"BOĞULDU!","#7ff5e8"),this.rng.chance(.8)&&this.say(t,"water",!0),this.slowmo(.5)}shake(t){ht.shake&&this.rig.shake(t)}say(t,e,n=!1){if(!n&&this.time-this.lastSay<4)return;this.lastSay=this.time;const s=t.def.lines[e],a=s[this.rng.int(0,s.length-1)];this.events.say(t,a),nt.speak(a,t.def.voice)}toast(t){this.events.toast(t)}slowmo(t){this.slowT=Math.max(this.slowT,t)}heal(t,e){const n=t.hp;t.hp=Math.min(Math.max(100,this.config.hp),t.hp+e),this.events.damage(t.x,t.y+t.h+.6,0,`+${t.hp-n}`,"#5aff8a"),this.particles.sparks(t.x,t.y+.8,20,{color:[.5,2.5,.8],speed:3,grav:-.3}),nt.play("heal")}unstickAll(){for(const t of this.fighters)if(t.alive&&this.terrain.boxSolid(t.x-.35,t.y,t.x+.35,t.y+t.h)){for(let e=1;e<40;e++)if(!this.terrain.boxSolid(t.x-.35,t.y+e*K,t.x+.35,t.y+e*K+t.h)){t.y+=e*K;break}}}addProjectile(t){this.projectiles.push(t),t.obj.position.set(t.x,t.y,0),this.scene.add(t.obj)}addEffect(t){this.effects.push(t),t.obj&&this.scene.add(t.obj)}explode(t,e,n,s,a,r={}){const o=r.carve??n,c=this.terrain.carveCircle(t,e,o),l=Math.min(26,Math.floor(c.removed/6)),h=new Rt,u={1:5915700,2:2762288,3:10111538,4:14733496,5:10127988,6:10131604,7:8014378,8:5923948,9:10502698,10:4867652,11:10543359},d=c.byMat.map((v,f)=>[f,v]).filter(v=>v[1]>0).map(v=>v[0]);for(let v=0;v<l&&d.length;v++){const f=d[v%d.length];h.setHex(u[f]??8947848);const m=Math.random()*Math.PI*2,g=4+Math.random()*8;this.particles.addDebris(t+Math.cos(m)*n*.6,e+Math.sin(m)*n*.6,h.clone(),Math.cos(m)*g,Math.sin(m)*g+4)}this.spawnFalling(c.falling),r.silent||(this.particles.explosion(t,e,n),nt.play(n>3.5?"bigExplosion":"explosion",Math.min(1,.5+n/5),1),this.shake(Math.min(1.4,n*.28)));const p=n*1.65;for(const v of this.fighters){if(!v.alive)continue;const f=Be(t,v.x-v.w/2,v.x+v.w/2),m=Be(e,v.y,v.y+v.h),g=Math.hypot(f-t,m-e);if(g>p)continue;const y=1-g/p,M=v.cx-t,_=v.cy-e+.6,P=Math.hypot(M,_)||1,x=(r.knock??1)*(6+n*4.5)*y;v.knock(M/P*x,_/P*x+3*y),s>0&&this.damage(v,{amount:s*(.35+.65*y),source:a,kind:"explosion"})}for(const v of this.crates)!v.dead&&Math.hypot(v.x-t,v.y+.5-e)<n+.6&&(v.dead=!0,this.scene.remove(v.obj,v.chute),this.particles.puff(v.x,v.y,8));for(const v of this.padObjs)v.pad.alive&&!this.terrain.solidAt(v.pad.x,v.pad.y-.15)&&(v.pad.alive=!1,this.scene.remove(v.obj))}spawnFalling(t){if(!t.length)return;const e=new Rt,n=t.length/3,s=Math.max(1,Math.floor(n/70));let a=0,r=0;for(let c=0;c<n;c+=s){const l=t[c*3],h=t[c*3+1],u=t[c*3+2],d=ws[0];e.setRGB(.55*d[0],.5*d[1],.45*d[2]),u===dt.Wood?e.setHex(8014378):u===dt.Brick?e.setHex(10111538):u===dt.Plaster?e.setHex(13678752):u===dt.Tile&&e.setHex(10502698),this.particles.addDebris((l+.5)*K,(h+.5)*K,e.clone(),(Math.random()-.5)*2,-Math.random()*2,K*Math.sqrt(s)*1.6),a+=l,r+=h}const o=Math.ceil(n/s);if(this.particles.puff((a/o+.5)*K,r/o*K,Math.min(30,6+n/40),{size:1.2,color:[.7,.64,.58],speed:1.5,life:2.5}),n>40&&(nt.play("crate",.8),this.shake(Math.min(.8,n/400))),n>30){const c=(a/o+.5)*K,l=r/o*K;for(const h of this.fighters)h.alive&&Math.abs(h.x-c)<2.5&&h.y<l&&l-h.y<12&&this.damage(h,{amount:Math.min(25,n/12),kind:"other"})}}melee(t,e,n,s,a,r){const o=Math.cos(e)*t.facing,c=Math.sin(e),l=t.x+o*n*.6,h=t.y+.9+c*n*.6,u=cn(r==="slap"?"hand":"glove");u.position.set(t.x+o*.5,t.y+.95,.4),u.scale.set(t.facing,1,1),this.addEffect({t:0,dur:.35,obj:u,blocking:!0,update:p=>{const v=Math.sin(Math.min(1,p.t/p.dur)*Math.PI);u.position.set(t.x+o*(.5+v*n),t.y+.95+c*v*n,.4)},end:()=>this.scene.remove(u)}),nt.play(r==="slap"?"slap":"punch");let d=!1;for(const p of this.fighters)p===t||!p.alive||Math.abs(p.cx-l)<n*.75+.3&&Math.abs(p.cy-h)<1.3&&(d=!0,p.facing=-t.facing,p.knock(o*a,c*a*.5+a*.42),this.damage(p,{amount:s,source:t,kind:"melee"}),this.particles.sparks(p.cx,p.cy,18,{color:[3,2.5,1],speed:8}),this.events.damage(p.x,p.y+2.6,0,r==="slap"?"ŞAAAK!":"GÜM!","#ffe060"),this.shake(.7),this.slowmo(.45));d||this.terrain.carveCircle(l,h,.6)}meteorShower(t,e){for(let n=0;n<5;n++){const s=n*.35,r={kind:"meteor",x:t+(this.rng.next()-.5)*7-this.wind*1.3,y:98+n*3,vx:this.rng.range(-1,1),vy:-22,r:.5,owner:e,age:-s,fuse:-1,bounce:0,windK:.35,gravK:.6,hitFighters:!0,obj:cn("meteor"),dead:!1,trail:"fire",spin:4,onExplode:o=>this.explode(o.x,o.y,2.3,24,e)};this.addProjectile(r)}nt.play("tornado",.5)}lightningStorm(t,e){let n=0;const s=()=>{const a=t+(n-1)*2.6+this.rng.range(-.6,.6);n++;let r=95,o=null;for(;r>0&&!(this.terrain.solidAt(a,r)||(o=this.fighters.find(h=>h.alive&&Math.abs(h.x-a)<.6&&r>h.y&&r<h.y+h.h)||null,o));r-=.25);this.boltVisual(a,96,a,r),nt.play("lightning"),this.particles.sparks(a,r,30,{color:[1.5,2,3.5],speed:10}),this.terrain.carveCircle(a,r,1),this.shake(.6);const c=this.fighters.filter(h=>h.alive&&Math.hypot(h.cx-a,h.cy-r)<2.6);for(const h of c)this.damage(h,{amount:22,source:e,kind:"lightning"}),h.knock((h.x-a)*3,5);const l=c[0];if(l){const h=this.fighters.filter(u=>u.alive&&!c.includes(u)&&Math.hypot(u.cx-l.cx,u.cy-l.cy)<6).sort((u,d)=>Math.hypot(u.cx-l.cx,u.cy-l.cy)-Math.hypot(d.cx-l.cx,d.cy-l.cy))[0];h&&(this.boltVisual(l.cx,l.cy,h.cx,h.cy),this.damage(h,{amount:12,source:e,kind:"lightning"}))}};this.addEffect({t:0,dur:1.4,blocking:!0,focus:()=>[t,this.terrain.groundBelow(t,90)+2],data:{k:0},update:a=>{a.t>a.data.k*.45&&a.data.k<3&&(a.data.k++,s())}})}boltVisual(t,e,n,s){const a=[];for(let l=0;l<=14;l++){const h=l/14;a.push(new L(Xi(t,n,h)+(l&&l<14?(Math.random()-.5)*1.6:0),Xi(e,s,h),.6))}const o=new Ro(new Xc(a,!1,"catmullrom",.1),40,.09,4),c=new yt(o,new _e({color:new Rt(2.5,3,4),toneMapped:!1,transparent:!0}));this.addEffect({t:0,dur:.35,obj:c,update:l=>{c.material.opacity=1-l.t/l.dur},end:()=>{this.scene.remove(c),o.dispose()}})}magnet(t,e,n){const s=cn("magnet");s.position.set(t,e+1,.5),nt.play("magnet"),this.addEffect({t:0,dur:2.5,obj:s,blocking:!0,focus:()=>[t,e],update:(a,r)=>{s.rotation.z=Math.sin(a.t*30)*.05;for(const o of this.fighters){if(!o.alive||o===n)continue;const c=t-o.cx,l=e-o.cy,h=Math.hypot(c,l);if(h>20||h<.6)continue;const u=(1-h/20)*32*r;o.vx+=c/h*u,o.vy+=l/h*u+Wn*.35*r,o.state==="normal"&&Math.hypot(o.vx,o.vy)>4&&(o.state="tumble",o.stateT=0)}Math.random()<.4&&this.particles.sparks(t+(Math.random()-.5)*8,e+(Math.random()-.5)*6,1,{color:[2.5,.5,.5],speed:2,grav:0})},end:()=>this.scene.remove(s)})}tornado(t){const e=cn("tornado"),n={x:t.x+t.facing*2.5,dir:t.facing};nt.play("tornado");const s=new Set;this.addEffect({t:0,dur:4.2,obj:e,blocking:!0,focus:()=>[n.x,t.y+3],update:(a,r)=>{n.x+=n.dir*6*r;const o=this.terrain.groundBelow(n.x,t.y+6,12),c=isFinite(o)?o:t.y;e.position.set(n.x,c,.3),e.children.forEach((l,h)=>{l.rotation.z=a.t*(6+h),l.position.x=Math.sin(a.t*5+h)*.3*h*.3}),Math.random()<.6&&this.particles.puff(n.x,c+.4,1,{size:.6,speed:2,color:[.75,.7,.65],up:3}),Math.floor(a.t*5)!==Math.floor((a.t-r)*5)&&this.terrain.carveCircle(n.x,c+.4,.7,.2);for(const l of this.fighters)!l.alive||l===t||Math.abs(l.x-n.x)<1.6&&l.y>c-1&&l.y<c+6&&(l.vy=Math.max(l.vy,13),l.vx=n.dir*8+Math.sin(a.t*12)*3,l.state==="normal"&&(l.state="tumble",l.stateT=0),s.has(l)||(s.add(l),this.damage(l,{amount:12,source:t,kind:"other"})))},end:()=>this.scene.remove(e)})}minibus(t){const e=cn("minibus"),n=t.facing,s={kind:"minibus",x:t.x+n*1.4,y:t.y+.1,vx:n*5,vy:0,r:.6,owner:t,age:0,fuse:6,bounce:0,windK:0,gravK:1,hitFighters:!1,obj:e,dead:!1,onExplode:a=>this.explode(a.x,a.y+.6,3.2,55,t),data:{dir:n,stuck:0},onTick:(a,r)=>{const o=this.terrain;a.vy-=Wn*this.gravityMul*r;const c=a.x+a.data.dir*5*r;if(o.boxSolid(c-1,a.y+.05,c+1,a.y+1.5)){let u=!1;for(const d of[.25,.5,.75,1])if(!o.boxSolid(c-1,a.y+d,c+1,a.y+d+1.45)){a.x=c,a.y+=d,u=!0;break}u||(a.data.stuck+=r,a.data.stuck>.4&&a.vy<=0&&o.boxSolid(a.x-1,a.y-.1,a.x+1,a.y)&&(a.vy=10,a.data.stuck=0,nt.play("horn",.4)))}else a.x=c;const h=a.y+a.vy*r;o.boxSolid(a.x-.9,h,a.x+.9,h+1.4)?(a.vy<0&&(a.y=Math.ceil(h/K)*K),a.vy=0):a.y=h,a.obj.position.set(a.x,a.y,0),a.obj.rotation.y=a.data.dir>0?0:Math.PI,a.obj.rotation.z=Math.sin(a.age*20)*.03,Math.random()<.3&&this.particles.puff(a.x-a.data.dir*1.1,a.y+.3,1,{size:.3,speed:.5,color:[.3,.3,.32]});for(const u of this.fighters)u.alive&&u!==t&&Math.abs(u.x-a.x)<1.2&&Math.abs(u.y-a.y)<1.4&&(a.fuse=0);return a.y<this.waterLevel&&(a.fuse=0),!0}};this.addProjectile(s),nt.play("horn"),this._detonatable=s}detonate(){const t=this._detonatable;t&&!t.dead&&(t.fuse=0)}moneyRain(t,e,n){this.explode(t,e,1.7,20,n),nt.play("money");for(let s=0;s<6;s++){const a=Math.PI*(.15+.7*(s/5)),r=7+this.rng.next()*5;this.addProjectile({kind:"cash",x:t,y:e+.4,vx:Math.cos(a)*r,vy:Math.sin(a)*r,r:.22,owner:n,age:0,fuse:1.6+this.rng.next()*1.2,bounce:.45,windK:.4,gravK:1,hitFighters:!1,obj:cn("cash"),dead:!1,trail:"cash",spin:8,onExplode:o=>this.explode(o.x,o.y,1.4,16,n)})}}gulls(t,e,n){nt.play("gull");for(let s=0;s<3;s++){const a=n.x<t?-1:1,r=t+a*(26+s*4),o=e+18+s*2;this.addProjectile({kind:"gull",x:r,y:o,vx:-a*9,vy:0,r:.4,owner:n,age:-s*.4,fuse:7,bounce:0,windK:0,gravK:0,hitFighters:!0,obj:cn("gull"),dead:!1,data:{tx:t+(s-1)*1.8,ty:e,dive:!1},onExplode:c=>this.explode(c.x,c.y,1.9,25,n),onTick:(c,l)=>{if(c.age<0)return c.obj.visible=!1,!0;c.obj.visible=!0;const h=c.data.tx-c.x,u=c.data.ty-c.y,d=Math.hypot(h,u);!c.data.dive&&Math.abs(h)<6&&(c.data.dive=!0,nt.play("gull",.7));const p=c.data.dive?18:10,v=c.data.dive?h/d*p:Math.sign(h)*p,f=c.data.dive?u/d*p:(c.data.ty+10-c.y)*.8;c.vx+=(v-c.vx)*Math.min(1,l*4),c.vy+=(f-c.vy)*Math.min(1,l*4),c.x+=c.vx*l,c.y+=c.vy*l,c.obj.position.set(c.x,c.y,.3),c.obj.rotation.z=Math.atan2(c.vy,Math.abs(c.vx))*(c.vx<0?-1:1),c.obj.rotation.y=c.vx<0?Math.PI:0,c.obj.scale.y=1+Math.sin(c.age*20)*.25,this.terrain.circleSolid(c.x,c.y,c.r)&&(c.fuse=0);for(const m of this.fighters)m.alive&&m!==n&&Math.abs(m.x-c.x)<.7&&c.y>m.y&&c.y<m.y+m.h&&(c.fuse=0);return!0}})}}urbanRenewal(t,e,n){const s=new yt(new Ao(5.2,5.6,40),new _e({color:new Rt(3,2,.3),toneMapped:!1,transparent:!0,side:$e}));s.position.set(t,e,1.7),nt.play("siren",.4),this.addEffect({t:0,dur:1.1,obj:s,blocking:!0,focus:()=>[t,e],update:a=>{s.scale.setScalar(1+Math.sin(a.t*20)*.04),s.material.opacity=.5+.5*Math.sin(a.t*25)},end:()=>{this.scene.remove(s),this.explode(t,e,5.5,20,n,{knock:.6}),this.slowmo(.6)}})}blackHole(t,e,n){const s=cn("blackhole");s.position.set(t,e,.5),nt.play("blackhole");const a=new Map;this.addEffect({t:0,dur:2.6,obj:s,blocking:!0,focus:()=>[t,e],update:(r,o)=>{const c=Math.min(1,r.t/.6);s.scale.setScalar(1+c*2.2+Math.sin(r.t*30)*.1);const l=s.getObjectByName("ring");l&&(l.rotation.z+=o*8),Math.floor(r.t*6)!==Math.floor((r.t-o)*6)&&this.terrain.carveCircle(t,e,.8+c*2.4,.9);for(let h=0;h<3;h++){const u=Math.random()*6.28,d=3+Math.random()*4;this.particles.fire.spawn({x:t+Math.cos(u)*d,y:e+Math.sin(u)*d,z:.6,vx:-Math.cos(u)*d*1.5,vy:-Math.sin(u)*d*1.5,vz:0,max:.6,size:.25,grow:-.3,r:1.6,g:.4,b:2.5,a:1,drag:0,grav:0,rot:0,vr:0})}for(const h of this.fighters){if(!h.alive)continue;const u=t-h.cx,d=e-h.cy,p=Math.hypot(u,d);if(p>10)continue;const v=(1-p/10)*40*o;if(h.vx+=u/(p||1)*v,h.vy+=d/(p||1)*v+Wn*.5*o*(1-p/10),h.state==="normal"&&p<7&&(h.state="tumble",h.stateT=0),p<2.5){const f=(a.get(h)??0)+o;a.set(h,f),f>.4&&(a.set(h,0),this.damage(h,{amount:7,source:n,kind:"other"}))}}},end:()=>{this.scene.remove(s),this.explode(t,e,2.2,15,n,{knock:1.6})}})}addPad(t,e){const n={x:t,y:e,power:24,anchor:[t,e-.2],alive:!0,cooldown:0};this.map.pads.push(n),this.addPadVisual(n),nt.play("build")}addPadVisual(t){const e=cn("pad");e.position.set(t.x,t.y,-.2),this.scene.add(e),this.padObjs.push({pad:t,obj:e})}addTempWall(t,e,n,s){this.terrain.addRect(t,e,n,s,dt.Concrete,8),this.tempWalls.push({x0:t,y0:e,x1:n,y1:s,turns:this.teams.length*3}),this.particles.puff((t+n)/2,e,12,{size:.7,color:[.7,.68,.62]}),nt.play("build")}removeWall(t){const e=this.terrain,n=Math.floor(t.x0/K),s=Math.ceil(t.x1/K),a=Math.floor(t.y0/K),r=Math.ceil(t.y1/K);for(let o=a;o<r;o++)for(let c=n;c<s;c++)if(e.inside(c,o)){const l=e.idx(c,o);e.mat[l]===dt.Concrete&&e.tint[l]===8&&(e.mat[l]=0)}e.markDirty(n,a,s,r),this.particles.puff((t.x0+t.x1)/2,(t.y0+t.y1)/2,14,{size:.8,color:[.7,.68,.62]})}dropCrate(){const t=this.map.crates.length&&this.rng.chance(.5)?this.map.crates[this.rng.int(0,this.map.crates.length-1)]:null,e=t?t.x:this.rng.range(20,Zt-20);if(t&&this.terrain.boxSolid(t.x-.5,t.y+.05,t.x+.5,t.y+1))return;const n=this.rng.chance(.45)?"health":"item",s=cn(n==="health"?"healthCrate":"crate"),a=cn("chute"),r=t&&t.y<70&&this.rng.chance(.5)?t.y+.05:92,o={x:e,y:r,vy:0,kind:n,obj:s,chute:a,landed:r<90,dead:!1};s.position.set(e,o.y,-.4),a.position.set(e,o.y,-.4),a.visible=!o.landed,this.scene.add(s,a),this.crates.push(o),this.events.toast(n==="health"?"Sağlık kutusu düştü!":"Ekipman kutusu düştü!")}updateCrates(t){for(const e of this.crates)if(!e.dead){if(this.terrain.boxSolid(e.x-.45,e.y-.05,e.x+.45,e.y)?(e.vy=0,e.landed=!0,e.chute.visible=!1):(e.landed=!1,e.vy=Math.max(e.vy-Wn*t,e.chute.visible?-3:-30),e.y+=e.vy*t,this.terrain.boxSolid(e.x-.45,e.y,e.x+.45,e.y+.9)&&(e.y=(Math.floor(e.y/K)+1)*K,e.vy=0,e.landed=!0,e.chute.visible=!1),e.x+=this.wind*.08*t*(e.chute.visible?1:0)),e.obj.position.set(e.x,e.y,-.4),e.chute.position.set(e.x,e.y,-.4),e.y<this.waterLevel-.6){e.dead=!0,this.scene.remove(e.obj,e.chute);continue}for(const n of this.fighters)if(!(!n.alive||Math.abs(n.x-e.x)>.9||n.y>e.y+1||n.y+n.h<e.y)){if(e.dead=!0,this.scene.remove(e.obj,e.chute),nt.play("pickup"),e.kind==="health")this.heal(n,25);else{const s=sc.filter(o=>isFinite(o.ammo)&&o.key!=="chute"),a=s[this.rng.int(0,s.length-1)],r=this.teams[n.team];r.ammo.set(a.key,(r.ammo.get(a.key)??0)+1),this.events.damage(n.x,n.y+n.h+.8,0,`+1 ${a.name}`,"#ffe060")}break}}}placeTomb(t){if(t.state==="drowned"){this.scene.remove(t.model.root);return}this.scene.remove(t.model.root);const e=cn("tombstone");e.position.set(t.x,t.y,-.3),this.scene.add(e),this.tombs.push(e),e._f=t}setInput(t){this.input=t}pressAction(){if(!this.canAct()){(this.phase==="retreat"||this.phase==="turn")&&this._detonatable&&!this._detonatable.dead&&this.detonate();return}const t=this.selected;t.mode==="aimPower"?!this.actionUsed&&this.ammoOf(t.key)>0&&(this.charging=!0,this.power=0):this.useItem()}releaseAction(){this.charging&&(this.charging=!1,this.canAct()&&this.useItem())}aimBy(t){this.aimAngle=Be(this.aimAngle+t,-Math.PI/2+.05,Math.PI/2-.05)}aimAt(t,e){const n=this.active;if(!n)return;const s=t-n.x,a=e-(n.y+1);Math.abs(s)>.15&&(n.facing=s>0?1:-1),this.aimAngle=Be(Math.atan2(a,Math.abs(s)),-Math.PI/2+.05,Math.PI/2-.05)}setTarget(t,e){this.target=[t,e],nt.play("click")}toggleJet(){(this.canAct()||this.phase==="retreat")&&this.useItem("jetpack")}update(t){if(this.paused)return;this.slowT>0?(this.slowT-=t,this.timeScale=.35):this.timeScale=1,this.accum+=Math.min(.1,t)*this.timeScale;let e=0;for(;this.accum>=dr&&e<5;)this.step(dr),this.accum-=dr,e++;e>=5&&(this.accum=0)}setDevScale(t){this.devScale=t}jumpToSuddenDeath(){this.elapsed=Math.max(this.elapsed,this.config.matchTime)}step(t){if(this.time+=t,this.phase!=="over"){if(this.elapsed+=t*this.devScale,!this.suddenDeath&&this.elapsed>=this.config.matchTime){this.suddenDeath=!0,nt.play("siren"),nt.setMusic("tense"),this.world.water.setTense(1),this.events.suddenDeath();for(const r of this.fighters)if(r.alive&&this.rng.chance(.4)){this.say(r,"water",!0);break}}this.suddenDeath&&(this.waterLevel=this.waterAt(this.elapsed-this.config.matchTime)),this.world.water.level=this.waterLevel}this.phaseT+=t;const e=this.active,n=this.teams[this.activeTeam]?.bot;let s=xa;switch(this.phase){case"intro":this.phaseT>1.1&&(this.phase="turn",this.phaseT=0);break;case"turn":if(this.turnLeft-=t,this.turnLeft<=5&&Math.floor(this.turnLeft)!==Math.floor(this.turnLeft+t)&&this.turnLeft>0&&nt.play("tick"),this.turnLeft<=0){this.events.toast("Süre doldu!"),this.endTurnNow();break}s=n?n.update(t):this.input,this.charging&&(this.power=Math.min(1,this.power+t/1.5),this.power>=1&&this.releaseAction());break;case"retreat":this.retreatLeft-=t,s=n?n.update(t):this.input,this.retreatLeft<=0&&this.endTurnNow();break;case"resolve":{(!(this.projectiles.length>0||this.effects.some(o=>o.blocking)||this.fighters.some(o=>o.alive&&(o.busy||!o.onGround&&o.state!=="climb"&&o.state!=="hang"&&o.state!=="rope"&&Math.abs(o.vy)>.5)))&&this.phaseT>.8||this.phaseT>9)&&this.finishTurn();break}}e&&e.alive&&(this.phase==="turn"||this.phase==="retreat")?(e.jetOn&&s.jet&&e.fuel>0?nt.jetpack(!0,1):nt.jetpack(!1),e.aiming=this.phase==="turn"&&!this.actionUsed&&["aimPower","aim","melee"].includes(this.selected.mode),e.model.aimAngle=this.aimAngle,this.phase==="turn"&&s.mx!==0&&this.charging):e&&!e.alive&&(this.phase==="turn"||this.phase==="retreat")&&this.endTurnNow();const a=t;for(const r of this.map.platforms)this.updatePlatform(r,a);for(const r of this.fighters){const c=r===e&&(this.phase==="turn"||this.phase==="retreat")?this.charging?{...s,mx:0,jump:!1,flip:!1}:s:xa;r.update(a,c,this)}this.pushApart(),this.updateProjectiles(a);for(const r of this.effects)r.t+=a,r.update(r,a);for(let r=this.effects.length-1;r>=0;r--){const o=this.effects[r];o.t>=o.dur&&(o.end?.(o),this.effects.splice(r,1))}this.updateCrates(a);for(const r of this.tombs){const o=this.terrain.groundBelow(r.position.x,r.position.y+.3,100);isFinite(o)&&o<r.position.y-.01&&(r.position.y=Math.max(o,r.position.y-15*t)),r.position.y<this.waterLevel-1&&(r.visible=!1)}this.phase!=="over"&&this.phase!=="resolve"&&this.aliveTeams().length<=1&&this.endTurnNow(),this.input.jump=!1,this.input.flip=!1}waterAt(t){const e=300/Math.max(10,this.config.waterTime),n=t*e,s=this.map.waterKeys;if(n>=s[s.length-1][0])return no;for(let a=1;a<s.length;a++)if(n<=s[a][0]){const[r,o]=s[a-1],[c,l]=s[a];return Xi(o,l,(n-r)/(c-r))}return no}updatePlatform(t,e){t.phase=(t.phase+e/t.period)%1;const n=.5-.5*Math.cos(t.phase*Math.PI*2),s=Xi(t.ax,t.bx,n),a=Xi(t.ay,t.by,n);t.x===0&&t.y===0&&(t.x=s,t.y=a),t.vx=(s-t.x)/e,t.vy=(a-t.y)/e,t.x=s,t.y=a;const r=this.platObjs.find(o=>o.p===t);if(r){r.obj.position.set(t.x,t.y,-.3);const o=r.obj.getObjectByName("cable");o&&(o.scale.y=84-t.y,o.position.y=(84-t.y)/2)}}pushApart(){const t=this.fighters;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){const s=t[e],a=t[n];if(!s.alive||!a.alive)continue;const r=a.x-s.x,o=a.y+a.h/2-(s.y+s.h/2);if(Math.abs(r)<.62&&Math.abs(o)<1.4){const c=(.62-Math.abs(r))*.5*(r>=0?1:-1);s.moveX(this,-c),a.moveX(this,c);const l=s.vx-a.vx;if(Math.abs(l)>6){const h=l*.45;a.vx+=h,s.vx-=h,Math.abs(h)>4&&(a.knock(0,2),this.damage(a,{amount:Math.round(Math.abs(h)),kind:"other",source:s}))}}}}updateProjectiles(t){const e=Wn*this.gravityMul;for(const n of this.projectiles){if(n.dead)continue;if(n.age+=t,n.age<0){n.obj.visible=!1;continue}if(n.obj.visible=!0,n.fuse>=0&&n.age>=n.fuse){this.detonateProj(n);continue}if(n.onTick&&n.onTick(n,t)){n.fuse>=0&&n.age>=n.fuse&&this.detonateProj(n);continue}n.vy-=e*n.gravK*t,n.vx+=this.wind*n.windK*t;const s=Math.hypot(n.vx,n.vy),a=Math.max(1,Math.ceil(s*t/.12));for(let r=0;r<a&&!n.dead;r++){const o=n.x+n.vx*t/a,c=n.y+n.vy*t/a;if(this.terrain.circleSolid(o,c,n.r))if(n.bounce>0){const[l,h]=this.terrain.normalAt(o,c),u=n.vx*l+n.vy*h;u<0&&(n.vx-=(1+n.bounce)*u*l,n.vy-=(1+n.bounce)*u*h,n.vx*=.92,Math.abs(u)>2&&nt.play("bounce",Math.min(1,Math.abs(u)/12))),this.terrain.circleSolid(n.x,n.y,n.r)&&(n.y+=.1);break}else{n.x=o,n.y=c,this.detonateProj(n);break}if(n.x=o,n.y=c,n.hitFighters){for(const l of this.fighters)if(!(!l.alive||l===n.owner&&n.age<.35)&&Math.abs(l.x-n.x)<.45+n.r&&n.y>l.y-n.r&&n.y<l.y+l.h+n.r){this.detonateProj(n);break}}}if(!n.dead){if(n.y<this.waterLevel){this.particles.splash(n.x,this.waterLevel,14,.7),nt.play("splash",.5),this.removeProj(n);continue}if(n.y<-10||n.x<-60||n.x>Zt+60){this.removeProj(n);continue}n.obj.position.set(n.x,n.y,0),n.spin&&(n.obj.rotation.z-=n.spin*t*Math.sign(n.vx||1)),n.trail==="energy"&&this.particles.glow(n.x,n.y,.7,[.4,1.6,2],.25,0),n.trail==="fire"&&(this.particles.flame(n.x,n.y,-n.vx*.1,-n.vy*.1,.9),Math.random()<.5&&this.particles.puff(n.x,n.y,1,{size:.6,color:[.3,.25,.25],speed:.5})),n.trail==="cash"&&Math.random()<.3&&this.particles.puff(n.x,n.y,1,{size:.2,color:[.3,.75,.35],speed:1,grav:.3,life:1})}}for(let n=this.projectiles.length-1;n>=0;n--)this.projectiles[n].dead&&this.projectiles.splice(n,1)}detonateProj(t){t.dead||(t.dead=!0,this.scene.remove(t.obj),t.onExplode(t))}removeProj(t){t.dead=!0,this.scene.remove(t.obj)}finishTurn(){const t=this.aliveTeams();if(t.length<=1){let e;if(t.length===1)e={winner:t[0].index,draw:!1,reason:"Son hayatta kalan aile"};else{const n=Math.max(...this.teams.map(a=>a.hpSnapshot)),s=this.teams.filter(a=>a.hpSnapshot===n);e=s.length===1?{winner:s[0].index,draw:!1,reason:"Aynı anda elendiler — önceki toplam can üstünlüğü"}:{winner:null,draw:!0,reason:"Aynı anda elendiler, canlar eşit"}}this.gameOver(e);return}this.startTurn()}gameOver(t){this.phase="over",this.result=t,nt.jetpack(!1);for(const a of this.fighters)a.alive&&(a.state=t.winner===a.team?"victory":"defeat",a.jetOn=!1,a.rope=null,a.chute=!1);const e=t.winner!==null?this.teams[t.winner]:null,n=this.teams.filter(a=>!a.bot),s=e?!e.bot:!1;if(nt.setMusic(n.length===1?s?"victory":"defeat":"victory"),e){const a=e.fighters.find(r=>r.alive);a&&(this.say(a,"win",!0),this.active=a)}this.events.over(t)}frame(t){const e=this.active;let n=e?e.x:Zt/2,s=e?e.y+1:30;const a=this.projectiles.find(p=>!p.dead&&p.age>=0),r=this.effects.find(p=>p.focus);if(a)n=a.x,s=a.y;else if(r&&r.focus)[n,s]=r.focus();else if(this.phase==="resolve"){const p=this.fighters.find(v=>v.alive&&(v.busy||Math.abs(v.vy)>4));p&&(n=p.x,s=p.y+1)}this.rig.follow(n,s),this.rig.update(t);const[o,c]=this.rig.halfExtents();this.lights.follow(this.rig.x,this.rig.y,o,c);const l=this.scene.fog;l.near=this.rig.dist+60,l.far=this.rig.dist+900,this.world.update(t*this.timeScale,this.rig.cam,this.rig.x,this.rig.y),this.particles.update(t*this.timeScale);for(const p of this.fighters)p.model.root.parent&&p.syncModel(t*this.timeScale,this.time);if(e&&e.rope&&e.state==="rope"){const p=e.rope.ax,v=e.rope.ay,f=e.x,m=e.y+1,g=Math.hypot(f-p,m-v);this.ropeLine.visible=!0,this.ropeLine.scale.set(1,g,1),this.ropeLine.position.set((p+f)/2,(v+m)/2,.1),this.ropeLine.rotation.z=Math.atan2(m-v,f-p)-Math.PI/2}else this.ropeLine.visible=!1;const h=!this.isBotTurn(),u=!!e&&e.alive&&this.phase==="turn"&&!this.actionUsed&&(this.selected.mode==="aimPower"||this.selected.mode==="aim"||this.selected.mode==="melee"),d=!!e&&e.alive&&this.phase==="turn"&&this.isBotTurn()&&this.teams[this.activeTeam].bot.aiming;if(u&&h||d){const p=this.aimAngle,v=Math.cos(p)*e.facing,f=Math.sin(p);this.aimArrow.visible=!0,this.aimArrow.position.set(e.x+v*2.2,e.y+1+f*2.2,.4),this.aimArrow.rotation.z=Math.atan2(f,v)-Math.PI/2;const m=this.selected.ballistic;if(m&&h){const g=[],y=m.speed*Math.max(.15,this.charging?this.power:.55);rh(this,e.x+v*.9,e.y+1+f*.9,v*y,f*y,m,this.wind,1.1,1/60,e,g),this.traj.set(g)}else this.traj.set([])}else this.aimArrow.visible=!1,this.traj.set([]);this.target&&this.phase==="turn"&&this.selected.mode==="target"?(this.targetMarker.visible=!0,this.targetMarker.position.set(this.target[0],this.target[1],1.8),this.targetMarker.rotation.z+=t*2):this.targetMarker.visible=!1}dispose(){nt.jetpack(!1),this.world.dispose();for(const t of this.fighters)t.model.dispose();this.scene.traverse(t=>{const e=t;e.isMesh&&e.geometry?.dispose()})}}const Ig={move:["#1fb5b0","#0a4a5a"],defense:["#3a7ad8","#0c2050"],fantastic:["#9a4ae0","#2a0c50"],mafia:["#b0202e","#3a0810"],strategy:["#3aa04a","#0c3a14"],legend:["#e0b040","#5a3a08"]},Nt=(i,t,e="#1a1010",n=3)=>{i.fillStyle=t,i.fill(),i.strokeStyle=e,i.lineWidth=n,i.stroke()},ln=(i,t,e,n)=>{i.beginPath(),i.arc(t,e,n,0,Math.PI*2)},le=(i,t,e,n,s,a)=>{i.beginPath(),i.roundRect(t,e,n,s,a)},Ug={jetpack:i=>{le(i,30,26,18,44,8),Nt(i,"#e0b040"),le(i,52,26,18,44,8),Nt(i,"#e0b040"),i.beginPath(),i.moveTo(32,72),i.lineTo(39,92),i.lineTo(46,72),Nt(i,"#ff8a20","#ffd060",2),i.beginPath(),i.moveTo(54,72),i.lineTo(61,92),i.lineTo(68,72),Nt(i,"#ff8a20","#ffd060",2),le(i,44,34,12,10,3),Nt(i,"#555")},chute:i=>{i.beginPath(),i.moveTo(16,50),i.quadraticCurveTo(50,4,84,50),i.closePath(),Nt(i,"#f4f0e6");for(const t of[33,50,67])i.beginPath(),i.moveTo(t,50),i.quadraticCurveTo(t,30,t-2,22),i.strokeStyle="#c0392b",i.lineWidth=4,i.stroke();i.strokeStyle="#ddd",i.lineWidth=2;for(const t of[16,40,60,84])i.beginPath(),i.moveTo(t,50),i.lineTo(50,78),i.stroke();le(i,42,74,16,16,4),Nt(i,"#7a4a2a")},hook:i=>{i.strokeStyle="#c8a878",i.lineWidth=5,i.beginPath(),i.moveTo(18,88),i.bezierCurveTo(30,60,40,50,55,38),i.stroke(),i.beginPath(),i.moveTo(55,38),i.lineTo(72,20),i.strokeStyle="#ccc",i.lineWidth=7,i.stroke(),i.beginPath(),i.arc(66,34,13,-2.2,1.2),i.strokeStyle="#ddd",i.lineWidth=6,i.stroke(),i.beginPath(),i.arc(78,22,10,1.6,4.4),i.stroke()},teleport:i=>{for(let t=0;t<3;t++)i.beginPath(),i.ellipse(50,50,34-t*10,14-t*4,0,0,Math.PI*2),i.strokeStyle=["#c070ff","#e0a0ff","#fff"][t],i.lineWidth=5,i.stroke();for(let t=0;t<6;t++){const e=t*1.05;ln(i,50+Math.cos(e)*30,50+Math.sin(e)*30-10,3),Nt(i,"#fff","#fff",1)}},boots:i=>{i.beginPath(),i.moveTo(30,20),i.lineTo(52,20),i.lineTo(54,56),i.lineTo(80,64),i.lineTo(80,76),i.lineTo(26,76),i.closePath(),Nt(i,"#e04040"),le(i,24,76,58,8,3),Nt(i,"#fff"),i.strokeStyle="#ffe060",i.lineWidth=4;for(const t of[32,50,68])i.beginPath(),i.moveTo(t,88),i.lineTo(t-4,96),i.stroke();i.beginPath(),i.moveTo(34,34),i.lineTo(48,30),i.moveTo(34,44),i.lineTo(48,40),i.strokeStyle="#fff",i.lineWidth=3,i.stroke()},pad:i=>{i.beginPath(),i.ellipse(50,74,34,10,0,0,Math.PI*2),Nt(i,"#2a2a32"),i.beginPath(),i.ellipse(50,70,26,7,0,0,Math.PI*2),Nt(i,"#30e0d8","#fff",2);for(const[t,e]of[[52,1],[36,.8],[20,.6]])i.beginPath(),i.moveTo(50-16*e,t+8),i.lineTo(50,t-4),i.lineTo(50+16*e,t+8),i.strokeStyle="#7ff5e8",i.lineWidth=6,i.stroke()},shield:i=>{i.beginPath(),i.moveTo(50,12),i.lineTo(82,24),i.quadraticCurveTo(82,70,50,90),i.quadraticCurveTo(18,70,18,24),i.closePath(),Nt(i,"#3aa0ff","#d0f0ff",4),i.beginPath(),i.moveTo(50,22),i.lineTo(72,30),i.quadraticCurveTo(72,64,50,80),i.closePath(),i.fillStyle="rgba(255,255,255,0.3)",i.fill()},invis:i=>{i.globalAlpha=.55,ln(i,50,32,16),Nt(i,"#ddd","#fff",3),le(i,30,48,40,38,14),Nt(i,"#ddd","#fff",3),i.globalAlpha=1,i.setLineDash([6,5]),ln(i,50,50,40),i.strokeStyle="#fff",i.lineWidth=3,i.stroke(),i.setLineDash([])},wall:i=>{for(let t=0;t<4;t++)for(let e=0;e<3;e++)le(i,18+e*22+t%2*11-6,20+t*16,20,14,2),Nt(i,"#a0a0a0","#444",2)},heal:i=>{le(i,40,16,20,68,4),Nt(i,"#ff4a4a","#fff",4),le(i,16,40,68,20,4),Nt(i,"#ff4a4a","#fff",4),le(i,41,41,18,18,0),i.fillStyle="#ff4a4a",i.fill()},fallguard:i=>{i.beginPath(),i.moveTo(50,14),i.lineTo(50,60),i.strokeStyle="#fff",i.lineWidth=8,i.stroke(),i.beginPath(),i.moveTo(36,48),i.lineTo(50,64),i.lineTo(64,48),i.stroke(),i.beginPath(),i.ellipse(50,80,32,9,0,0,Math.PI*2),Nt(i,"#ffa040","#fff",3)},blackhole:i=>{const t=i.createRadialGradient(50,50,4,50,50,40);t.addColorStop(0,"#000"),t.addColorStop(.45,"#000"),t.addColorStop(.55,"#c060ff"),t.addColorStop(1,"rgba(80,0,140,0)"),i.fillStyle=t,ln(i,50,50,40),i.fill(),i.strokeStyle="#f0c0ff",i.lineWidth=3;for(let e=0;e<3;e++)i.beginPath(),i.arc(50,50,22+e*7,e,e+2.4),i.stroke()},glove:i=>{i.strokeStyle="#aaa",i.lineWidth=4,i.beginPath();for(let t=0;t<6;t++)i.lineTo(14+t*5,t%2?60:44);i.stroke(),ln(i,60,50,24),Nt(i,"#e02020","#fff",3),ln(i,50,36,9),Nt(i,"#e02020","#fff",2),le(i,34,42,10,18,3),Nt(i,"#f4f0e8")},meteor:i=>{for(let t=0;t<3;t++)i.beginPath(),i.moveTo(80-t*10,14+t*4),i.lineTo(46-t*6,50+t*6),i.strokeStyle=["#ffd060","#ff8a20","#ff4010"][t],i.lineWidth=10-t*2,i.lineCap="round",i.stroke();ln(i,38,64,18),Nt(i,"#5a3a2a","#ff6020",4)},storm:i=>{i.beginPath(),i.ellipse(50,30,32,16,0,0,Math.PI*2),Nt(i,"#5a6070","#aab",3),i.beginPath(),i.moveTo(52,40),i.lineTo(38,64),i.lineTo(52,62),i.lineTo(42,92),i.lineTo(66,56),i.lineTo(52,58),i.lineTo(62,40),i.closePath(),Nt(i,"#ffe060","#fff",2)},magnet:i=>{i.beginPath(),i.arc(50,46,26,Math.PI,0),i.lineTo(76,76),i.lineTo(62,76),i.lineTo(62,46),i.arc(50,46,12,0,Math.PI,!0),i.lineTo(38,76),i.lineTo(24,76),i.closePath(),Nt(i,"#e02020","#fff",3),le(i,24,70,14,12,2),Nt(i,"#ddd"),le(i,62,70,14,12,2),Nt(i,"#ddd")},tornado:i=>{for(let t=0;t<6;t++)i.beginPath(),i.ellipse(50+Math.sin(t)*4,18+t*13,34-t*5,6,0,0,Math.PI*2),i.strokeStyle="#e0e0f0",i.lineWidth=5,i.stroke()},energy:i=>{const t=i.createRadialGradient(56,50,2,56,50,26);t.addColorStop(0,"#fff"),t.addColorStop(.5,"#60f0ff"),t.addColorStop(1,"rgba(0,160,255,0)"),i.fillStyle=t,ln(i,56,50,26),i.fill(),i.strokeStyle="#a0f8ff",i.lineWidth=4;for(let e=0;e<3;e++)i.beginPath(),i.moveTo(10,36+e*14),i.lineTo(34,40+e*10),i.stroke()},ball:i=>{ln(i,50,52,30),Nt(i,"#e8402a","#fff",3),i.beginPath(),i.ellipse(50,52,30,9,-.4,0,Math.PI*2),i.strokeStyle="#ffe060",i.lineWidth=6,i.stroke(),i.beginPath(),i.arc(40,40,8,3.5,5),i.strokeStyle="rgba(255,255,255,0.7)",i.lineWidth=4,i.stroke()},slap:i=>{i.beginPath(),i.moveTo(30,84),i.lineTo(28,46),i.quadraticCurveTo(26,36,34,36),i.lineTo(36,22),i.quadraticCurveTo(42,14,46,22),i.lineTo(48,16),i.quadraticCurveTo(54,10,58,18),i.lineTo(60,20),i.quadraticCurveTo(66,16,68,24),i.lineTo(68,50),i.lineTo(80,40),i.quadraticCurveTo(88,42,82,52),i.lineTo(66,84),i.closePath(),Nt(i,"#f0b088","#5a2a10",3),i.strokeStyle="#ffe060",i.lineWidth=4;for(const t of[-.6,0,.6])i.beginPath(),i.moveTo(88+Math.cos(t)*2,20+Math.sin(t)*2),i.lineTo(88+Math.cos(t)*10,20+Math.sin(t)*10),i.stroke();ln(i,54,64,6),Nt(i,"#e0b040","#8a6010",2)},minibus:i=>{le(i,12,34,76,38,8),Nt(i,"#15161a","#e0b040",3),le(i,18,40,46,14,3),Nt(i,"#5a7090","#333",2),ln(i,28,74,9),Nt(i,"#333","#999",3),ln(i,72,74,9),Nt(i,"#333","#999",3),le(i,80,50,8,8,2),Nt(i,"#ffe080")},money:i=>{i.beginPath(),i.moveTo(30,40),i.quadraticCurveTo(18,88,50,88),i.quadraticCurveTo(82,88,70,40),i.closePath(),Nt(i,"#c8a050","#5a3a10",3),le(i,38,28,24,12,4),Nt(i,"#a08030","#5a3a10",3),i.fillStyle="#2a7a2a",i.font="900 32px Georgia",i.textAlign="center",i.fillText("₺",50,76);for(const[t,e,n]of[[18,22,-.4],[80,18,.5],[86,50,.2]])i.save(),i.translate(t,e),i.rotate(n),le(i,-10,-5,20,10,1),Nt(i,"#5ac05a","#1a5a1a",2),i.restore()},gulls:i=>{for(const[t,e,n]of[[34,40,1],[64,30,.8],[62,64,.9]])i.save(),i.translate(t,e),i.scale(n,n),i.beginPath(),i.moveTo(-22,-4),i.quadraticCurveTo(-10,-16,0,0),i.quadraticCurveTo(10,-16,22,-4),i.strokeStyle="#fff",i.lineWidth=6,i.lineCap="round",i.stroke(),ln(i,0,2,4),Nt(i,"#fff","#fff",1),i.restore()},tea:i=>{i.beginPath(),i.moveTo(36,26),i.quadraticCurveTo(30,50,40,60),i.quadraticCurveTo(30,70,36,84),i.lineTo(64,84),i.quadraticCurveTo(70,70,60,60),i.quadraticCurveTo(70,50,64,26),i.closePath(),Nt(i,"rgba(255,255,255,0.35)","#fff",3),i.beginPath(),i.moveTo(34,40),i.quadraticCurveTo(32,52,40,60),i.quadraticCurveTo(32,70,37,82),i.lineTo(63,82),i.quadraticCurveTo(68,70,60,60),i.quadraticCurveTo(68,52,66,40),i.closePath(),i.fillStyle="#c0301a",i.fill(),i.beginPath(),i.ellipse(50,88,26,6,0,0,Math.PI*2),Nt(i,"#ddd","#888",2),i.strokeStyle="rgba(255,255,255,0.8)",i.lineWidth=3;for(const t of[44,56])i.beginPath(),i.moveTo(t,20),i.quadraticCurveTo(t+6,12,t,6),i.stroke()},builder:i=>{i.beginPath(),i.moveTo(18,56),i.quadraticCurveTo(50,10,82,56),i.closePath(),Nt(i,"#ffd020","#5a4a0a",3),le(i,12,54,76,10,3),Nt(i,"#ffd020","#5a4a0a",3),le(i,44,22,12,30,3),Nt(i,"#ffe060","#5a4a0a",2),le(i,22,70,56,14,2),Nt(i,"#a0a0a0","#444",2)},urban:i=>{le(i,22,30,24,56,2),Nt(i,"#c8a080","#333",3),le(i,54,46,24,40,2),Nt(i,"#a0a0b0","#333",3);for(let t=0;t<3;t++)le(i,27,36+t*15,6,8,1),Nt(i,"#ffe080","#333",1),le(i,35,36+t*15,6,8,1),Nt(i,"#ffe080","#333",1);i.beginPath(),i.moveTo(10,20),i.lineTo(90,90),i.moveTo(90,20),i.lineTo(10,90),i.strokeStyle="#ff3030",i.lineWidth=8,i.stroke()},wind:i=>{i.strokeStyle="#fff",i.lineWidth=6,i.lineCap="round",i.beginPath(),i.moveTo(14,36),i.lineTo(62,36),i.arc(62,26,10,Math.PI/2,-Math.PI*.9,!0),i.stroke(),i.beginPath(),i.moveTo(14,56),i.lineTo(76,56),i.arc(76,66,10,-Math.PI/2,Math.PI*.9),i.stroke(),i.beginPath(),i.moveTo(14,76),i.lineTo(50,76),i.stroke(),i.beginPath(),i.moveTo(84,80),i.lineTo(70,88),i.lineTo(84,96),i.strokeStyle="#ffe060",i.stroke()},freeze:i=>{i.strokeStyle="#d0f4ff",i.lineWidth=6,i.lineCap="round";for(let t=0;t<3;t++){const e=t*Math.PI/3;i.beginPath(),i.moveTo(50-Math.cos(e)*34,50-Math.sin(e)*34),i.lineTo(50+Math.cos(e)*34,50+Math.sin(e)*34),i.stroke()}for(let t=0;t<6;t++){const e=t*Math.PI/3,n=50+Math.cos(e)*22,s=50+Math.sin(e)*22;i.beginPath(),i.moveTo(n+Math.cos(e+.8)*8,s+Math.sin(e+.8)*8),i.lineTo(n,s),i.lineTo(n+Math.cos(e-.8)*8,s+Math.sin(e-.8)*8),i.lineWidth=4,i.stroke()}},bridge:i=>{for(let t=0;t<6;t++)le(i,12+t*13,52-t*4,12,10,2),Nt(i,"#a0703a","#4a2a10",2);i.strokeStyle="#c8a878",i.lineWidth=3,i.beginPath(),i.moveTo(12,40),i.quadraticCurveTo(50,46,88,18),i.stroke(),le(i,8,56,8,34,2),Nt(i,"#7a4a2a"),le(i,84,34,8,54,2),Nt(i,"#7a4a2a")}},ac=i=>{i.globalAlpha=.6,le(i,30,46,40,34,6),Nt(i,"#888","#222",3),i.beginPath(),i.arc(50,46,13,Math.PI,0),i.strokeStyle="#888",i.lineWidth=7,i.stroke(),i.globalAlpha=1},rc=new Map;function ao(i,t=96){const e=i+t,n=rc.get(e);if(n)return n;const s=rs.find(d=>d.key===i),a=document.createElement("canvas");a.width=a.height=t;const r=a.getContext("2d");r.scale(t/100,t/100);const[o,c]=Ig[s?.cat??"move"],l=r.createLinearGradient(0,0,0,100);l.addColorStop(0,o),l.addColorStop(1,c),le(r,3,3,94,94,20),r.fillStyle=l,r.fill();const h=r.createLinearGradient(0,0,0,50);h.addColorStop(0,"rgba(255,255,255,0.35)"),h.addColorStop(1,"rgba(255,255,255,0)"),le(r,6,6,88,44,16),r.fillStyle=h,r.fill(),r.save(),r.translate(5,5),r.scale(.9,.9),r.lineJoin="round",r.lineCap="round",(s&&s.implemented?Ug[i]??ac:ac)(r),r.restore(),le(r,3,3,94,94,20),r.strokeStyle="#e8c060",r.lineWidth=5,r.stroke(),le(r,8,8,84,84,16),r.strokeStyle="rgba(0,0,0,0.35)",r.lineWidth=2,r.stroke();const u=a.toDataURL();return rc.set(e,u),u}const gn={pause:'<svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',zoomIn:'<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="none" stroke-width="2.5"/><path d="M15 15l5.5 5.5" stroke-width="3" stroke-linecap="round"/><path d="M7 10h6M10 7v6" stroke-width="2.2"/></svg>',zoomOut:'<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="none" stroke-width="2.5"/><path d="M15 15l5.5 5.5" stroke-width="3" stroke-linecap="round"/><path d="M7 10h6" stroke-width="2.2"/></svg>',map:'<svg viewBox="0 0 24 24"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="none" stroke-width="2" stroke-linejoin="round"/><path d="M9 4v14M15 6v14" stroke-width="1.6"/></svg>',center:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="none" stroke-width="2"/><circle cx="12" cy="12" r="2.5"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4" stroke-width="2"/></svg>',bag:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2z" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 016 0v2" fill="none" stroke-width="2"/><path d="M8 12h8" stroke-width="1.6"/></svg>',jump:'<svg viewBox="0 0 24 24"><path d="M12 3l7 8h-4v9H9v-9H5z" stroke-linejoin="round" stroke-width="1.5"/></svg>',flip:'<svg viewBox="0 0 24 24"><path d="M19 15a7 7 0 11-2-8" fill="none" stroke-width="2.8" stroke-linecap="round"/><path d="M19 2v6h-6" fill="none" stroke-width="2.8" stroke-linejoin="round"/></svg>',jet:'<svg viewBox="0 0 24 24"><rect x="6" y="3" width="5" height="12" rx="2.5"/><rect x="13" y="3" width="5" height="12" rx="2.5"/><path d="M7 16l1.5 5 1.5-5M14 16l1.5 5 1.5-5" stroke-width="1.4" fill="#ffb040" stroke="#ffd070"/></svg>',close:'<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke-width="3" stroke-linecap="round"/></svg>',water:'<svg viewBox="0 0 24 24"><path d="M2 9c3-3 5 3 8 0s5 3 8 0 3 0 4 0M2 15c3-3 5 3 8 0s5 3 8 0 3 0 4 0" fill="none" stroke-width="2.4" stroke-linecap="round"/></svg>'},zt=(i,t="",e="")=>{const n=document.createElement(i);return t&&(n.className=t),e&&(n.innerHTML=e),n},oc=i=>(i=Math.max(0,Math.ceil(i)),`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`);class kg{constructor(t,e){this.game=t,this.cb=e,this.root=zt("div",""),this.teamsEl=zt("div","teams"),this.timerEl=zt("div","timer"),this.clockEl=zt("div","clock"),this.windEl=zt("div","wind"),this.minimap=document.createElement("canvas"),this.mmDirty=!0,this.actionBtn=zt("div","action ui"),this.jetBtn=zt("div","cbtn ui"),this.bagBtn=zt("div","cbtn ui"),this.jumpBtn=zt("div","cbtn ui"),this.flipBtn=zt("div","cbtn ui"),this.joy=zt("div","joy ui"),this.knob=zt("div","knob"),this.powerEl=zt("div","power"),this.hintEl=zt("div","hint"),this.fuelEl=zt("div","fuel"),this.labels=new Map,this.bubbles=new Map,this.invEl=null,this.invCat="all",this.keys=new Set,this.joyVec={x:0,y:0},this.joyId=-1,this.joyRun=!1,this.jetHeld=!1,this.jumpQ=!1,this.flipQ=!1,this.touches=new Map,this.pinch=null,this.mouse={down:!1,x:0,y:0,sx:0,sy:0,mode:"pan"},this.disposers=[],this.mmVer=-1,this.mmT=0,this.root.id="hud";const n=t;this.root.appendChild(this.teamsEl);const s=zt("div","topc");s.append(this.clockEl,this.timerEl,this.windEl),this.root.appendChild(s);const a=zt("div","topr");this.minimap.id="minimap",this.minimap.className="ui",this.minimap.width=460,this.minimap.height=148,this.mmCtx=this.minimap.getContext("2d"),this.terrainImg=this.mmCtx.createImageData(xe/4,vn/4);const r=zt("div","iconrow"),o=(d,p,v)=>{const f=zt("div","ibtn ui",d);return f.title=p,f.addEventListener("pointerdown",m=>{m.stopPropagation(),nt.play("ui"),v()}),f};r.append(o(gn.zoomIn,"Yakınlaştır",()=>n.rig.zoomBy(.75)),o(gn.zoomOut,"Uzaklaştır",()=>n.rig.zoomBy(1.33)),o(gn.map,"Tüm harita",()=>n.rig.setOverview(!n.rig.overview)),o(gn.center,"Karaktere dön",()=>n.rig.recenter()),o(gn.pause,"Duraklat",()=>this.cb.pause())),a.append(this.minimap,r),this.root.appendChild(a),this.minimap.addEventListener("pointerdown",d=>{d.stopPropagation();const p=this.minimap.getBoundingClientRect(),v=(d.clientX-p.left)/p.width*Zt,f=(1-(d.clientY-p.top)/p.height)*wn;n.rig.overview=!1,n.rig.manual=!0,n.rig.tx=v,n.rig.ty=f});const c=zt("div","botl");this.joy.append(zt("div","run"),this.knob),this.jumpBtn.innerHTML=gn.jump+"<small>ZIPLA</small>",this.flipBtn.innerHTML=gn.flip+"<small>TAKLA</small>";const l=zt("div","colr");l.append(this.flipBtn,this.jumpBtn),c.append(this.joy,l),this.root.appendChild(c);const h=zt("div","botr"),u=zt("div","colr");this.jetBtn.innerHTML=gn.jet+"<small>JETPACK</small>",this.bagBtn.innerHTML=gn.bag+"<small>ÇANTA</small>",u.append(this.fuelEl,this.jetBtn,this.bagBtn),this.fuelEl.innerHTML="<i></i>",this.actionBtn.innerHTML='<svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="6"/><circle class="pr" cx="50" cy="50" r="46" fill="none" stroke="#ffe060" stroke-width="6" stroke-dasharray="289" stroke-dashoffset="289" stroke-linecap="round"/></svg><img alt=""><small></small><div class="ammo"></div>',h.append(u,this.actionBtn),this.root.appendChild(h),this.powerEl.innerHTML="<i></i>",this.root.appendChild(this.powerEl),this.root.appendChild(this.hintEl),hr()||(this.joy.style.display="none",l.style.display="none"),this.bindControls()}on(t,e,n,s){t.addEventListener(e,n,s),this.disposers.push(()=>t.removeEventListener(e,n,s))}hold(t,e,n){const s=new Set;this.on(t,"pointerdown",r=>{r.preventDefault(),r.stopPropagation(),s.add(r.pointerId);try{t.setPointerCapture(r.pointerId)}catch{}t.classList.add("pressed"),nt.unlock(),e()});const a=r=>{s.has(r.pointerId)&&(s.delete(r.pointerId),t.classList.remove("pressed"),n?.())};this.on(t,"pointerup",a),this.on(t,"pointercancel",a)}bindControls(){const t=this.game;this.hold(this.actionBtn,()=>t.pressAction(),()=>t.releaseAction()),this.hold(this.jumpBtn,()=>{this.jumpQ=!0}),this.hold(this.flipBtn,()=>{this.flipQ=!0}),this.hold(this.jetBtn,()=>{t.active&&!t.active.jetOn&&t.toggleJet(),this.jetHeld=!0},()=>{this.jetHeld=!1}),this.hold(this.bagBtn,()=>this.toggleInventory());const e=l=>{const h=this.joy.getBoundingClientRect(),u=h.left+h.width/2,d=h.top+h.height/2;let p=(l.clientX-u)/(h.width/2),v=(l.clientY-d)/(h.height/2);const f=Math.hypot(p,v);this.joyRun=f>1.05,f>1&&(p/=f,v/=f),this.joyVec={x:p,y:-v},this.knob.style.transform=`translate(${p*h.width*.32}px,${v*h.height*.32}px)`,this.joy.classList.toggle("running",this.joyRun)};this.on(this.joy,"pointerdown",l=>{l.preventDefault(),l.stopPropagation(),nt.unlock(),this.joyId=l.pointerId;try{this.joy.setPointerCapture(l.pointerId)}catch{}e(l)}),this.on(this.joy,"pointermove",l=>{l.pointerId===this.joyId&&e(l)});const n=l=>{l.pointerId===this.joyId&&(this.joyId=-1,this.joyVec={x:0,y:0},this.joyRun=!1,this.knob.style.transform="",this.joy.classList.remove("running"))};this.on(this.joy,"pointerup",n),this.on(this.joy,"pointercancel",n),this.on(window,"keydown",l=>{if(this.invEl&&l.code!=="KeyB"&&l.code!=="Tab"&&l.code!=="Escape")return;nt.unlock();const h=l.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab","Backspace"].includes(h)&&l.preventDefault(),l.repeat){this.keys.add(h);return}switch(this.keys.add(h),h){case"Space":t.pressAction();break;case"Enter":case"KeyK":this.jumpQ=!0;break;case"Backspace":case"KeyL":this.flipQ=!0;break;case"KeyJ":case"KeyE":t.active&&!t.active.jetOn&&t.toggleJet();break;case"KeyB":case"Tab":this.toggleInventory();break;case"KeyP":case"Escape":this.invEl?this.toggleInventory():this.cb.pause();break;case"KeyC":t.rig.recenter();break;case"KeyM":t.rig.setOverview(!t.rig.overview);break;case"Equal":case"NumpadAdd":t.rig.zoomBy(.8);break;case"Minus":case"NumpadSubtract":t.rig.zoomBy(1.25);break;case"KeyG":t.useItem("chute");break;case"KeyH":t.selectItem("hook");break;case"KeyT":t.skipTurn();break;default:if(h.startsWith("Digit")){const d=["energy","ball","slap","meteor","shield","teleport","hook","blackhole","minibus"][+h.slice(5)-1];d&&t.selectItem(d)}}}),this.on(window,"keyup",l=>{this.keys.delete(l.code),l.code==="Space"&&t.releaseAction()}),this.on(window,"blur",()=>{this.keys.clear(),t.releaseAction()});const s=document.getElementById("gl"),a=(l,h)=>{const u=t.active;if(!u)return!1;const[d,p]=t.rig.worldToScreen(u.x,u.y+1,0,innerWidth,innerHeight);return Math.hypot(d-l,p-h)<Math.max(90,innerHeight*.16)},r=()=>["aimPower","aim","melee"].includes(t.selected.mode)&&t.canAct()&&!t.actionUsed,o=()=>t.selected.mode==="target"&&t.canAct();this.on(s,"pointerdown",l=>{if(nt.unlock(),l.pointerType==="mouse"){if(l.button===2&&o()){const[u,d]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.setTarget(u,d);return}if(this.mouse={down:!0,x:l.clientX,y:l.clientY,sx:l.clientX,sy:l.clientY,mode:r()&&a(l.clientX,l.clientY)?"aim":o()?"tap":"pan"},this.mouse.mode==="aim"){const[u,d]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.aimAt(u,d)}return}const h=r()&&a(l.clientX,l.clientY)?"aim":o()?"tap":"pan";if(this.touches.set(l.pointerId,{x:l.clientX,y:l.clientY,sx:l.clientX,sy:l.clientY,mode:h,t:performance.now()}),this.touches.size===2){const[u,d]=[...this.touches.values()];this.pinch={d:Math.hypot(u.x-d.x,u.y-d.y)}}}),this.on(window,"pointermove",l=>{if(l.pointerType==="mouse"){if(!this.mouse.down)return;const p=l.clientX-this.mouse.x,v=l.clientY-this.mouse.y;if(this.mouse.x=l.clientX,this.mouse.y=l.clientY,this.mouse.mode==="aim"){const[f,m]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.aimAt(f,m)}else(this.mouse.mode==="pan"||Math.hypot(l.clientX-this.mouse.sx,l.clientY-this.mouse.sy)>10)&&(this.mouse.mode=this.mouse.mode==="tap"?"pan":this.mouse.mode,this.mouse.mode==="pan"&&t.rig.pan(p,v,innerHeight));return}const h=this.touches.get(l.pointerId);if(!h)return;const u=l.clientX-h.x,d=l.clientY-h.y;if(h.x=l.clientX,h.y=l.clientY,this.touches.size>=2&&this.pinch){const[p,v]=[...this.touches.values()],f=Math.hypot(p.x-v.x,p.y-v.y);f>10&&(t.rig.zoomBy(this.pinch.d/f),this.pinch.d=f);return}if(h.mode==="aim"){const[p,v]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.aimAt(p,v)}else h.mode==="tap"&&Math.hypot(l.clientX-h.sx,l.clientY-h.sy)>14&&(h.mode="pan"),h.mode==="pan"&&t.rig.pan(u,d,innerHeight)});const c=l=>{if(l.pointerType==="mouse"){if(this.mouse.down&&this.mouse.mode==="tap"){const[u,d]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.setTarget(u,d)}this.mouse.down=!1;return}const h=this.touches.get(l.pointerId);if(h&&h.mode==="tap"&&this.touches.size===1){const[u,d]=t.rig.screenToWorld(l.clientX,l.clientY,innerWidth,innerHeight);t.setTarget(u,d)}this.touches.delete(l.pointerId),this.touches.size<2&&(this.pinch=null)};this.on(window,"pointerup",c),this.on(window,"pointercancel",c),this.on(s,"wheel",l=>{l.preventDefault(),t.rig.zoomBy(l.deltaY>0?1.12:.89)},{passive:!1}),this.on(s,"contextmenu",l=>l.preventDefault())}controls(){const t=this.keys,e=this.game;let n=this.joyVec.x,s=this.joyVec.y;(t.has("KeyA")||t.has("ArrowLeft"))&&(n=-1),(t.has("KeyD")||t.has("ArrowRight"))&&(n=1);let a=t.has("KeyW")||t.has("ArrowUp"),r=t.has("KeyS")||t.has("ArrowDown");Math.abs(this.joyVec.x)<.25&&(n=n===this.joyVec.x?0:n);const o=e.active;o&&o.aiming&&o.state==="normal"&&!o.inLadder(e)&&!o.jetOn&&(a||r)&&(e.aimBy((a?1:-1)*.025),a=r=!1),a&&(s=1),r&&(s=-1),Math.abs(s)<.45&&(s=0);const l={mx:Math.abs(n)<.2?0:Math.sign(n)*Math.min(1,Math.abs(n)*1.3),my:s,run:t.has("ShiftLeft")||t.has("ShiftRight")||this.joyRun,jump:this.jumpQ,flip:this.flipQ,jet:this.jetHeld||t.has("KeyJ")||t.has("KeyE")};return this.jumpQ=!1,this.flipQ=!1,l}toggleInventory(){if(this.invEl){this.invEl.remove(),this.invEl=null;return}nt.play("ui");const t=zt("div","overlay"),e=zt("div","panel inv"),n=zt("header");n.append(zt("h2","goldtext","Ekipman Çantası"));const s=zt("div","ibtn",gn.close);s.addEventListener("pointerdown",l=>{l.stopPropagation(),this.toggleInventory()}),n.append(s);const a=zt("div","tabs"),r=zt("div","grid"),o=["all","move","defense","fantastic","mafia","strategy","legend"],c=()=>{a.innerHTML="",r.innerHTML="";for(const h of o){const u=zt("div","tab"+(h===this.invCat?" on":""),h==="all"?"Tümü":ah[h]);u.addEventListener("pointerup",()=>{this.invCat=h,c()}),a.append(u)}const l=this.game;for(const h of rs){if(this.invCat!=="all"&&h.cat!==this.invCat)continue;const u=l.ammoOf(h.key),d=h.implemented&&u>0&&(!h.action||!l.actionUsed),p=zt("div","card"+(d?"":" off")+(l.selected.key===h.key?" sel":"")),v=document.createElement("img");v.src=ao(h.key,104),v.alt=h.name;const f=zt("div");f.append(zt("div","t",`${String(h.no).padStart(2,"0")}. ${h.name}`),zt("div","d",h.implemented?h.desc:"Bu ekipman henüz geliştirilmedi (Aşama 3).")),h.implemented&&!h.action&&f.append(zt("div","tag","Aksiyon harcamaz")),p.append(v,f,zt("div","q",h.implemented?isFinite(u)?"×"+u:"∞":"")),d&&p.addEventListener("pointerup",g=>{Math.abs(g.clientY-m)>8||l.selectItem(h.key)&&this.toggleInventory()});let m=0;p.addEventListener("pointerdown",g=>{m=g.clientY}),r.append(p)}};c(),e.append(n,a,r),t.append(e),t.addEventListener("pointerdown",l=>{l.target===t&&this.toggleInventory()}),document.body.appendChild(t),this.invEl=t}get inventoryOpen(){return!!this.invEl}toast(t){const e=zt("div","toast",t);this.root.appendChild(e),setTimeout(()=>e.remove(),2300)}banner(t,e="",n="#e8c060"){this.root.querySelectorAll(".banner").forEach(a=>a.remove());const s=zt("div","banner",`<h1 class="goldtext">${t}</h1><p style="color:${n}">${e}</p>`);this.root.appendChild(s),setTimeout(()=>s.remove(),1900)}suddenDeath(){const t=zt("div","sd","<h1>BOĞAZ TAŞIYOR!</h1><p>SU YÜKSELİYOR — YUKARI KAÇ!</p>");this.root.appendChild(t),setTimeout(()=>t.remove(),3700)}damage(t,e,n,s,a){const[r,o,c]=this.game.rig.worldToScreen(t,e,n,innerWidth,innerHeight);if(!c)return;const l=zt("div","dmg",s);l.style.left=r+"px",l.style.top=o+"px",l.style.color=a,this.root.appendChild(l),setTimeout(()=>l.remove(),1450)}say(t,e){this.bubbles.get(t)?.e.remove();const s=zt("div","bubble",e);this.root.appendChild(s),this.bubbles.set(t,{e:s,t:2.8})}over(t){}update(t){const e=this.game,n=innerWidth,s=innerHeight,a=e.teams.map(y=>y.fighters.map(M=>M.hp+(M.alive?"a":"d")).join(",")).join("|")+e.activeTeam+(e.active?.id??-1);if(this.teamsEl._sig!==a){this.teamsEl._sig=a,this.teamsEl.innerHTML="";for(const y of e.teams){const M=zt("div","team"+(y.index===e.activeTeam?" active":"")),_=zt("div","emblem",y.name[0]);_.style.background=y.color,M.append(_);for(const P of y.fighters){const x=zt("div","mem"+(P.alive?"":" dead")+(P===e.active?" cur":""));x.append(zt("div","nm",P.def.name+(y.bot,"")));const w=zt("div","hpbar"+(P.hp<30?" low":""),`<i style="width:${Math.max(0,P.hp)}%"></i>`);x.append(w),M.append(x)}this.teamsEl.append(M)}}const r=e.phase==="turn"?e.turnLeft:e.phase==="retreat"?e.retreatLeft:e.phase==="intro"?e.config.turnTime:0;this.timerEl.className="timer"+(e.phase==="turn"&&e.turnLeft<6?" warn":""),this.timerEl.innerHTML=`<b>${Math.ceil(r)}</b><small>${e.phase==="retreat"?"KAÇ!":"HAMLE"}</small>`;const o=e.config.matchTime-e.elapsed,c=e.suddenDeath?`<span class="water rising">${gn.water} YÜKSELİYOR</span>`:`<span class="water">${gn.water} ${oc(o)}</span>`;this.clockEl.innerHTML=`<div class="row"><span>MAÇ</span><b>${oc(e.elapsed)}</b></div><div class="row">${c}</div>`;const l=Math.round(Math.abs(e.wind)/14*6);let h="";for(let y=0;y<6;y++)h+=`<i class="${(e.wind<0?5-y<l:y<l)?"on"+(e.wind<0?" l":""):""}"></i>`;this.windEl.innerHTML=`<small>RÜZGÂR ${e.wind<-.3?"◀":e.wind>.3?"▶":"•"} ${Math.abs(e.wind).toFixed(1)}</small><div class="windbar">${h}</div>`;const u=e.selected,d=this.actionBtn.querySelector("img"),p=ao(u.key,112);d.src!==p&&(d.src=p),this.actionBtn.querySelector("small").textContent=u.name.length>13?u.name.slice(0,12)+"…":u.name;const v=e.ammoOf(u.key);this.actionBtn.querySelector(".ammo").textContent=isFinite(v)?String(v):"∞";const f=e.canAct()&&(!u.action||!e.actionUsed);this.actionBtn.classList.toggle("disabled",!f),this.actionBtn.querySelector(".pr").setAttribute("stroke-dashoffset",String(289*(1-(e.charging?e.power:0)))),this.powerEl.style.display=e.charging?"flex":"none",this.powerEl.firstChild.style.height=(e.power*100).toFixed(0)+"%";const m=e.active;this.jetBtn.classList.toggle("on",!!m?.jetOn),this.fuelEl.firstChild.style.width=m?Math.min(100,m.fuel/5*100).toFixed(0)+"%":"0%";let g="";e.isBotTurn()&&e.phase!=="over"?g=`${e.teams[e.activeTeam].name} düşünüyor…`:e.phase==="retreat"?g="Kaçış süresi! Güvenli bir yere geç.":e.phase==="turn"&&(u.mode==="target"?g=e.target?"Hedef seçildi — aksiyon butonuna bas":"Haritada hedefe dokun":u.mode==="aimPower"?g=hr()?"Karakterin yanından sürükle: nişan · Butonu basılı tut: güç":"W/S veya fareyle nişan · SPACE basılı tut: güç":u.mode==="aim"?g="Nişan al ve aksiyona bas":u.mode==="melee"&&(g="Rakibe yaklaş ve vur"),m?.jetOn&&(g=hr()?"Jetpack: butonu basılı tut, joystick ile yön ver":"Jetpack: J basılı tut · A/D yön"),m?.state==="rope"&&(g="←/→ sallan · ↑/↓ ip · Zıpla: bırak")),this.hintEl.textContent=g,this.hintEl.style.display=g?"":"none";for(const y of e.fighters){let M=this.labels.get(y);if(M||(M=zt("div","flabel"),this.root.appendChild(M),this.labels.set(y,M)),!((y.alive||y.state==="victory")&&y.model.root.parent&&!(y.invisible>0&&e.teams[y.team].bot===null&&e.isBotTurn()===!1&&y.team!==e.activeTeam&&!1))){M.style.display="none";continue}const[P,x,w]=e.rig.worldToScreen(y.x,y.y+y.h+.35,0,n,s);if(!w||P<-50||P>n+50||x<-50||x>s+50){M.style.display="none";continue}M.style.display="",M.style.left=P+"px",M.style.top=x+"px";const E=e.teams[y.team].color,b=`${y.hp}|${y===e.active}|${e.phase==="over"}`;M._k!==b&&(M._k=b,M.innerHTML=`${y===e.active&&e.phase!=="over"?'<div class="arrow"></div>':""}<div class="n" style="color:${E}">${y.def.name}</div><div class="hp" style="color:${E}">${y.hp}</div>`),M.style.opacity=e.rig.dist>70?"0.0":"1"}for(const[y,M]of this.bubbles){if(M.t-=t,M.t<=0){M.e.remove(),this.bubbles.delete(y);continue}const[_,P]=e.rig.worldToScreen(y.x,y.y+y.h+1.6,0,n,s);M.e.style.left=_+"px",M.e.style.top=P+"px"}this.drawMinimap()}drawMinimap(){const t=this.game,e=t.terrain,n=this.mmCtx,s=this.minimap.width,a=this.minimap.height;if(this.mmT++,e.version!==this.mmVer&&this.mmT%10===0){this.mmVer=e.version;const u=this.terrainImg,d=u.width,p=u.height,v={1:[90,66,50],2:[40,36,48],3:[160,80,60],4:[210,170,150],5:[150,135,115],6:[150,150,150],7:[130,85,50],8:[90,100,110],9:[170,70,45],10:[80,76,72],11:[170,230,255]};for(let f=0;f<p;f++)for(let m=0;m<d;m++){const g=e.mat[(f*4+2)*e.w+m*4+2],y=((p-1-f)*d+m)*4;if(g){const M=v[g]||[120,120,120];u.data[y]=M[0],u.data[y+1]=M[1],u.data[y+2]=M[2],u.data[y+3]=255}else u.data[y]=0,u.data[y+1]=0,u.data[y+2]=0,u.data[y+3]=0}this._mmBitmap=null,createImageBitmap(u).then(f=>{this._mmBitmap=f})}const r=n.createLinearGradient(0,0,0,a);r.addColorStop(0,"#2a1a4a"),r.addColorStop(1,"#b0607a"),n.fillStyle=r,n.fillRect(0,0,s,a);const o=this._mmBitmap;o&&(n.imageSmoothingEnabled=!1,n.drawImage(o,0,0,s,a));const c=a-t.waterLevel/wn*a;n.fillStyle="rgba(40,200,200,0.55)",n.fillRect(0,c,s,a-c);for(const u of t.fighters){if(!u.alive)continue;const d=u.x/Zt*s,p=a-(u.y+.8)/wn*a;n.fillStyle=t.teams[u.team].color,n.beginPath(),n.arc(d,p,u===t.active?5:3.5,0,7),n.fill(),u===t.active&&(n.strokeStyle="#fff",n.lineWidth=1.5,n.stroke())}for(const u of t.crates)u.dead||(n.fillStyle="#ffe060",n.fillRect(u.x/Zt*s-2,a-u.y/wn*a-4,4,4));const[l,h]=t.rig.halfExtents();n.strokeStyle="rgba(255,240,180,0.9)",n.lineWidth=1.5,n.strokeRect((t.rig.x-l)/Zt*s,a-(t.rig.y+h)/wn*a,l*2/Zt*s,h*2/wn*a)}dispose(){for(const t of this.disposers)t();this.invEl?.remove(),this.root.remove()}}const Ut=(i,t="",e="")=>{const n=document.createElement(i);return t&&(n.className=t),e&&(n.innerHTML=e),n};function Ng(){let i=localStorage.getItem("taht-player-id");return i||(i="TI-"+Math.random().toString(36).slice(2,6).toUpperCase()+"-"+Math.floor(1e3+Math.random()*9e3),localStorage.setItem("taht-player-id",i)),i}class Fg{constructor(t){this.cb=t,this.root=Ut("div",""),this.screen=null,this.root.id="menu",this.build()}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden"),this.closeScreen()}btn(t,e,n,s){const a=Ut("button","btn ui "+e,t);return s&&a.append(Ut("span","badge",s)),n?a.addEventListener("click",()=>{nt.unlock(),nt.play("ui"),n()}):(a.classList.add("disabled"),a.setAttribute("aria-disabled","true"),a.title="Bu özellik henüz geliştirilmedi"),a}build(){const t=this.root;t.innerHTML="",t.append(Ut("div","logo",'<h1 class="goldtext">TAHT<br>İSTANBUL</h1><p>AİLE SAVAŞLARI</p>'));const e=Ut("div","profile panel ui");e.innerHTML=`<div><div style="font-weight:900">${ht.username||"Misafir"}</div><div style="font-size:10px;opacity:.7">ID: ${Ng()}</div></div>`;const n=this.btn("Ad","bordo",()=>{const u=Ut("div"),d=document.createElement("input");d.maxLength=16,d.value=ht.username||"",d.placeholder="3-16 karakter",d.style.cssText="width:100%;font-size:16px;padding:10px 12px;border-radius:10px;border:2px solid #e8c060;background:#0c0a24;color:#fff",u.append(Ut("p","","Kullanıcı adın (3-16 karakter):"),d);const p=this.btn("Kaydet","primary",()=>{const v=d.value.trim();if(v.length<3){d.style.borderColor="#e0304a";return}ht.username=v.slice(0,16),Vi(),this.closeScreen(),this.build()});this.openScreen("Profil",u,[p]),setTimeout(()=>d.focus(),50)});n.style.padding="6px 10px",n.style.fontSize="11px",e.append(n),t.append(e);const s=Ut("div","mainbtns");s.append(this.btn("▶  Hemen Oyna","primary",()=>this.quickPlay()),this.btn("Arkadaşlarla Oyna (Aynı Cihaz)","",()=>this.setupScreen("local")),this.btn("Botlara Karşı / Özel Maç","turq",()=>this.setupScreen("bot")));const a=Ut("div","subgrid");a.append(this.btn("Oda Kur","",void 0,"Aşama 4"),this.btn("Odaya Katıl","",void 0,"Aşama 4"),this.btn("Karakterler","",()=>this.charScreen()),this.btn("Ekipmanlar","",()=>this.itemScreen()),this.btn("Antrenman","",()=>this.training()),this.btn("Ayarlar","",()=>this.settingsScreen()),this.btn("Ailem","",void 0,"Aşama 5"),this.btn("Bölge Savaşları","",void 0,"Aşama 5"),this.btn("Mağaza","",void 0,"Aşama 5"),this.btn("Sezon Bileti","",void 0,"Aşama 5"),this.btn("Liderlik Tablosu","",void 0,"Aşama 4"),this.btn("Nasıl Oynanır","",()=>this.helpScreen())),s.append(a),t.append(s);const r=Ut("div","charcard panel ui"),o=Lo(ht.selectedChar);r.innerHTML=`<h3 class="goldtext">${o.name}</h3><p>${o.title} — “${o.lines.start[0]}”</p>`;const c=Ut("div","row"),l=Vn.findIndex(u=>u.id===o.id),h=u=>{ht.selectedChar=Vn[(l+u+Vn.length)%Vn.length].id,Vi(),this.cb.charChanged(ht.selectedChar,ht.costume),this.build()};c.append(this.btn("◀","",()=>h(-1)),this.btn("Kostüm "+(ht.costume+1),"bordo",()=>{ht.costume=(ht.costume+1)%2,Vi(),this.cb.charChanged(ht.selectedChar,ht.costume),this.build()}),this.btn("▶","",()=>h(1))),r.append(c),t.append(r)}closeScreen(){this.screen?.remove(),this.screen=null}openScreen(t,e,n=[]){this.closeScreen();const s=Ut("div","screen"),a=Ut("div","panel");a.append(Ut("h2","goldtext",t));const r=Ut("div","scroll");r.append(e),a.append(r);const o=Ut("div","footer");o.append(...n,this.btn("Kapat","bordo",()=>this.closeScreen())),a.append(o),s.append(a),s.addEventListener("pointerdown",c=>{c.target===s&&this.closeScreen()}),document.body.append(s),this.screen=s}randomChars(t,e=[]){const n=Vn.map(a=>a.id).filter(a=>!e.includes(a)),s=[];for(;s.length<t&&n.length;)s.push(n.splice(Math.floor(Math.random()*n.length),1)[0]);return s}quickPlay(){const t=[ht.selectedChar,...this.randomChars(2,[ht.selectedChar])],e=this.randomChars(3,t);this.cb.start({...mr,...this.devTimes(),mode:"bot",teams:[{charIds:t,bot:!1,difficulty:1,costume:ht.costume},{charIds:e,bot:!0,difficulty:1}]})}training(){const t=[ht.selectedChar,...this.randomChars(2,[ht.selectedChar])];this.cb.start({...mr,...this.devTimes(),unlimitedJet:!0,mode:"training",teams:[{charIds:t,bot:!1,difficulty:1,costume:ht.costume},{charIds:this.randomChars(3,t),bot:!0,difficulty:0}]})}devTimes(){return ht.devMode?{matchTime:60,waterTime:60}:{}}setupScreen(t){const e={n:2,teams:[0,1,2,3].map(r=>({bot:t==="bot"?r>0:!1,diff:1,chars:[]})),turn:30,match:ht.devMode?1:10,water:ht.devMode?1:5,hp:100,grav:1,wind:!0,items:!0,jet:!1},n=new Set;e.teams.forEach((r,o)=>{r.chars=o===0?[ht.selectedChar,...this.randomChars(2,[ht.selectedChar,...n])]:this.randomChars(3,[...n]),r.chars.forEach(c=>n.add(c))});const s=Ut("div"),a=()=>{s.innerHTML="";const r=Ut("div","opt");r.append(Ut("b","","Aile sayısı"));const o=Ut("div","seg");for(const d of[2,3,4]){const p=Ut("button",d===e.n?"on":"",String(d));p.onclick=()=>{e.n=d,a()},o.append(p)}r.append(o),s.append(r);const c=Ut("div","setup");c.style.marginTop="10px";for(let d=0;d<e.n;d++){const p=e.teams[d],v=Sa[d],f=Ut("div","fam");f.style.borderColor=v.color;const m=Ut("h4","",`<span style="color:${v.color}">${v.name}</span>`),g=Ut("div","seg");for(const[M,_]of[["Oyuncu",!1],["Bot",!0]]){const P=Ut("button",p.bot===_?"on":"",M);P.onclick=()=>{p.bot=_,a()},g.append(P)}if(m.append(g),f.append(m),p.bot){const M=Ut("div","seg");["Kolay","Normal","Zor","Efsanevi"].forEach((_,P)=>{const x=Ut("button",p.diff===P?"on":"",_);x.onclick=()=>{p.diff=P,a()},M.append(x)}),f.append(M)}const y=Ut("div","chips");for(const M of Vn){const _=p.chars.includes(M.id),P=Ut("div","chip"+(_?" on":""),M.name);P.onclick=()=>{_?p.chars.length>1&&(p.chars=p.chars.filter(x=>x!==M.id)):(p.chars.length>=3&&p.chars.shift(),p.chars.push(M.id)),a()},y.append(P)}f.append(Ut("div","",`<small style="opacity:.7">Karakterler (${p.chars.length}/3)</small>`),y),c.append(f)}s.append(c);const l=Ut("div","opts"),h=(d,p,v,f)=>{const m=Ut("div","opt");m.append(Ut("span","",d));const g=Ut("div","seg");for(const[y,M]of p){const _=Ut("button",v()===M?"on":"",y);_.onclick=()=>{f(M),a()},g.append(_)}return m.append(g),m},u=(d,p,v)=>h(d,[["Açık",1],["Kapalı",0]],()=>p()?1:0,f=>v(!!f));l.append(h("Hamle süresi",[["15",15],["30",30],["45",45],["60",60]],()=>e.turn,d=>e.turn=d),h("Maç süresi (dk)",[["1",1],["5",5],["10",10],["15",15]],()=>e.match,d=>e.match=d),h("Su yükselme (dk)",[["1",1],["3",3],["5",5]],()=>e.water,d=>e.water=d),h("Başlangıç canı",[["50",50],["100",100],["150",150],["200",200]],()=>e.hp,d=>e.hp=d),h("Yer çekimi",[["Az",.65],["Normal",1],["Ağır",1.35]],()=>e.grav,d=>e.grav=d),u("Rüzgâr",()=>e.wind,d=>e.wind=d),u("Ekipmanlar",()=>e.items,d=>e.items=d),u("Sınırsız jetpack",()=>e.jet,d=>e.jet=d)),s.append(Ut("div","",'<small style="opacity:.7">Harita: Galata Çatıları (diğer 11 harita Aşama 3’te)</small>'),l)};a(),this.openScreen(t==="local"?"Aynı Cihazda Maç":"Özel Maç",s,[this.btn("Başlat","primary",()=>{const r=e.teams.slice(0,e.n).map((o,c)=>({charIds:o.chars,bot:o.bot,difficulty:o.diff,costume:c===0?ht.costume:c%2}));r.some(o=>!o.bot)||(r[0].bot=!1),this.closeScreen(),this.cb.start({...mr,mode:t==="local"?"local":"bot",teams:r,turnTime:e.turn,matchTime:e.match*60,waterTime:e.water*60,hp:e.hp,gravity:e.grav,wind:e.wind,items:e.items,unlimitedJet:e.jet})})])}charScreen(){const t=Ut("div","gallery");for(const e of Vn){const n=Ut("div","gcard"+(e.id===ht.selectedChar?" on":""),`<b>${e.name}</b><small>${e.title}</small><div style="font-size:10px;margin-top:4px;opacity:.85;font-style:italic">“${e.lines.start[0]}”</div>`);n.onclick=()=>{ht.selectedChar=e.id,Vi(),this.cb.charChanged(e.id,ht.costume),this.build(),this.charScreen()},t.append(n)}this.openScreen("Karakterler",t)}itemScreen(){const t=Ut("div"),e=["move","defense","fantastic","mafia","strategy","legend"],n=rs.filter(s=>s.implemented).length;t.append(Ut("p","",`<small>${n} / 60 ekipman oynanabilir durumda. Gri olanlar sonraki aşamada eklenecek.</small>`));for(const s of e){t.append(Ut("h3","goldtext",ah[s]));const a=Ut("div","grid");a.style.overflow="visible";for(const r of rs.filter(o=>o.cat===s)){const o=Ut("div","card"+(r.implemented?"":" off")),c=document.createElement("img");c.src=ao(r.key,104);const l=Ut("div");l.append(Ut("div","t",`${String(r.no).padStart(2,"0")}. ${r.name}`),Ut("div","d",r.implemented?r.desc:"Henüz geliştirilmedi.")),o.append(c,l,Ut("div","q",r.implemented?isFinite(r.ammo)?"×"+r.ammo:"∞":"")),a.append(o)}t.append(a)}this.openScreen("Ekipmanlar",t)}settingsScreen(t){const e=Ut("div","opts"),n=(o,c)=>{const l=Ut("div","opt");l.append(Ut("span","",o),c),e.append(l)},s=(o,c,l)=>{const h=Ut("div","seg"),u=()=>{h.innerHTML="";for(const[d,p]of o){const v=Ut("button",c()===p?"on":"",d);v.onclick=()=>{l(p),Vi(),this.cb.applySettings(),u()},h.append(v)}};return u(),h},a=(o,c)=>{const l=document.createElement("input");return l.type="range",l.min="0",l.max="1",l.step="0.05",l.value=String(o()),l.oninput=()=>{c(+l.value),Vi(),nt.applyVolumes()},l};n("Grafik kalitesi",s($m.map((o,c)=>[o,c]),()=>ht.quality,o=>ht.quality=o)),n("FPS hedefi",s([["30",30],["60",60]],()=>ht.fps,o=>ht.fps=o)),n("Dinamik çözünürlük",s([["Açık",1],["Kapalı",0]],()=>ht.dynamicRes?1:0,o=>ht.dynamicRes=!!o)),n("Kamera sarsıntısı",s([["Açık",1],["Kapalı",0]],()=>ht.shake?1:0,o=>ht.shake=!!o)),n("Müzik",a(()=>ht.music,o=>ht.music=o)),n("Efektler",a(()=>ht.sfx,o=>ht.sfx=o)),n("Karakter sesleri (cihaz TTS)",s([["Açık",1],["Kapalı",0]],()=>ht.voices?1:0,o=>ht.voices=!!o)),n("Geliştirici modu",s([["Açık",1],["Kapalı",0]],()=>ht.devMode?1:0,o=>ht.devMode=!!o));const r=Ut("p","",'<small style="opacity:.75">Geliştirici modu: Hemen Oyna maç süresini 1 dk, su yükselmesini 1 dk yapar; duraklatma menüsüne test düğmeleri ekler. Grafik kalitesi değişikliği bir sonraki maçta tam uygulanır.</small>');if(e.append(r),this.openScreen("Ayarlar",e),t){const o=this.screen,c=new MutationObserver(()=>{document.body.contains(o)||(c.disconnect(),t())});c.observe(document.body,{childList:!0})}}helpScreen(){const t=Ut("div","keys");t.innerHTML=`
      <p><b style="border:0">Amaç:</b> Ailenin son hayatta kalan üyeleri olmak. Her tur 30 sn; bir ana aksiyon yaptıktan sonra 3 sn kaçış süren var. 10. dakikada BOĞAZ TAŞAR: su 5 dakika boyunca yükselir.</p>
      <p><b>A</b><b>D</b> / <b>←</b><b>→</b> yürü · <b>Shift</b> koş · <b>Enter</b> zıpla (havadayken tekrar: yüksek zıplama, koşarken: öne takla) · <b>Backspace</b> geri takla · <b>S</b> eğil / koşarken kay</p>
      <p><b>W</b><b>S</b> nişan veya merdiven · <b>Space</b> basılı tut: güç topla, bırak: ateş · Fareyle karakterin yanından sürükle: nişan</p>
      <p><b>J</b> jetpack (basılı tut: yüksel) · <b>G</b> paraşüt · <b>H</b> kanca · <b>B</b> çanta · <b>1-9</b> hızlı ekipman · <b>T</b> turu bitir</p>
      <p>Fare tekerleği / iki parmak: zoom · Boş alanı sürükle: kamera · <b>M</b> tüm harita · <b>C</b> karaktere dön · <b>P</b> duraklat</p>
      <p>Hedefli ekipmanlarda (meteor, ışınlanma…) haritaya dokun/sağ tıkla, sonra aksiyona bas.</p>`,this.openScreen("Nasıl Oynanır",t)}}class Og{constructor(){this.scene=new Vc,this.camera=new en(34,innerWidth/innerHeight,.3,3e3),this.model=null,this.t=0,this.bulbs=[],this.frameT=0,this.scene.fog=new Ra(5913210,120,1100),this.bg=new nh({centerX:0,width:900,quality:ht.quality,menu:!0}),this.bg.group.position.y=-9.6,this.scene.add(this.bg.group),this.water=new ih(-5,30),this.water.group.position.x=-150,this.scene.add(this.water.group);const t=new Jc(9074896,3811384,1.2);this.scene.add(t);const e=new Ma(16758928,2.2);e.position.set(-6,10,8),e.castShadow=ht.quality>=1,e.shadow.mapSize.set(1024,1024);const n=e.shadow.camera;n.left=-6,n.right=6,n.top=6,n.bottom=-6,this.scene.add(e);const s=new Ma(16740512,1.4);s.position.set(6,4,-6),this.scene.add(s);const a=new Qc(16756832,6,9);a.position.set(2.5,2.6,2),this.scene.add(a);const r=new we({map:Cs("tile"),roughness:.7});r.map.repeat.set(3,1);const o=new yt(new Ze(9,.6,5),new we({map:Cs("concrete"),roughness:.9}));o.position.set(1.8,-.3,0),o.receiveShadow=!0,this.scene.add(o);const c=new yt(new Ze(9,4,4.6),new we({map:Cs("plaster"),color:15634329,roughness:.9}));c.position.set(1.8,-2.6,0),this.scene.add(c);const l=new yt(new Ze(9.4,.3,1),r);l.position.set(1.8,-.1,-2.6),l.rotation.x=.5,this.scene.add(l);const h=new yt(Ot([[Ct(.9,.9,1.6,14),"#7a8590",[4.6,1.6,-1.4]],[Ct(.95,.95,.1,14),"#4a5058",[4.6,2.45,-1.4]],[Ct(.07,.07,1,5),"#333",[4,.5,-1]],[Ct(.07,.07,1,5),"#333",[5.2,.5,-1]],[q(.7,1.3,.7),"#8a4a3a",[-1.6,.65,-1.6]],[q(.85,.15,.85),"#5a3a30",[-1.6,1.35,-1.6]],[q(1.2,.25,.3),"#8a4a2a",[-1.4,.12,1.6]],[Me(.18,6),"#e0303a",[-1.75,.35,1.6]],[Me(.18,6),"#ff5060",[-1.4,.4,1.65]],[Me(.18,6),"#e0303a",[-1.05,.35,1.6]],[Ct(.03,.03,2.2,4),"#555",[3,1.1,-2]],[Me(.4,10),"#ddd",[3.3,1.9,-1.8]]]),new we({vertexColors:!0,roughness:.6}));h.castShadow=!0,this.scene.add(h);const u=new _e({color:new Rt(1,.8,.45).multiplyScalar(4),toneMapped:!1});for(let d=0;d<18;d++){const p=d/17,v=-2.6+p*9,f=3.2-Math.sin(p*Math.PI)*.8,m=new yt(new Je(.07,6,4),u);m.position.set(v,f,-1.8),this.scene.add(m),this.bulbs.push(m)}this.camera.position.set(2.2,1.7,7.6),this.camera.lookAt(1.2,1.1,0)}setCharacter(t,e){this.model&&(this.scene.remove(this.model.root),this.model.dispose()),this.model=new sh(Lo(t),e,Sa[0].color),this.model.root.position.set(1.2,0,.6),this.model.root.scale.setScalar(1.55),this.model.root.traverse(n=>{n.castShadow=!0}),this.scene.add(this.model.root),this.model.setAnim("victory")}update(t){if(this.frameT-=t,this.frameT<=0&&(this.frameT=.5,this.frameCharacter()),this.t+=t,this.bg.update(t),this.water.update(t,this.camera),this.model){const e=this.model,n=Math.floor(this.t/5)%3;e.setAnim(n===1?"victory":n===2?"walk":"idle"),e.setFace(n===1?"happy":n===2?"smug":"idle"),e.facing=Math.sin(this.t*.35)>0?.25:-.25,e.update(t,n===2?2:0,0),n!==1&&(e.root.rotation.y=Math.sin(this.t*.4)*.5)}this.camera.position.x=2.2+Math.sin(this.t*.12)*.5,this.camera.position.y=1.7+Math.sin(this.t*.17)*.12,this.camera.lookAt(1.2,1.15,0),this.bulbs.forEach((e,n)=>e.scale.setScalar(.8+.3*Math.sin(this.t*3+n)))}frameCharacter(){const t=innerWidth,e=innerHeight,n=document.querySelector(".mainbtns"),a=n&&!n.closest(".hidden")&&n.offsetParent!==null?n.getBoundingClientRect().right:0,r=Math.max(0,(a+t)/2-t/2);this.camera.aspect=t/e,this.camera.zoom=e<500?.86:1;const o=e<500?e*.07:0;r>1||o>0?this.camera.setViewOffset(t,e,-r,o,t,e):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix()}resize(){this.frameCharacter()}}const Ue=(i,t="",e="")=>{const n=document.createElement(i);return t&&(n.className=t),e&&(n.innerHTML=e),n};class Bg{constructor(){this.canvas=document.createElement("canvas"),this.game=null,this.hud=null,this.lastCfg=null,this.last=performance.now(),this.frameAcc=0,this.pauseEl=null,this.resultEl=null,this.state="menu",this.canvas.id="gl",document.body.append(this.canvas),this.renderer=new Jm(this.canvas),this.menuScene=new Og,this.menuScene.setCharacter(ht.selectedChar,ht.costume),this.renderer.setupComposer(this.menuScene.scene,this.menuScene.camera),this.menu=new Fg({start:n=>this.startMatch(n),charChanged:(n,s)=>this.menuScene.setCharacter(n,s),applySettings:()=>{nt.applyVolumes()}}),document.body.append(this.menu.root);const t=Ue("div","",'<div class="phone"></div><h2 class="goldtext serif">Telefonu yatay çevir</h2><p>TAHT İSTANBUL yatay ekranda oynanır.</p>');t.id="rotate",document.body.append(t),window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.onResize(),300)),document.addEventListener("visibilitychange",()=>{document.hidden&&this.game&&!this.game.paused&&this.game.phase!=="over"&&this.togglePause(!0)});const e=()=>{nt.unlock(),nt.setMusic(this.state==="menu"?"menu":nt.mode)};window.addEventListener("pointerdown",e,{once:!0}),window.addEventListener("keydown",e,{once:!0}),nt.setMusic("menu"),document.getElementById("boot")?.remove(),requestAnimationFrame(n=>this.loop(n)),window.__taht=this}onResize(){this.renderer.resize(),this.menuScene.resize(),this.game&&(this.game.rig.cam.aspect=innerWidth/innerHeight,this.game.rig.cam.updateProjectionMatrix())}startMatch(t){this.endMatch(),this.lastCfg=t,this.menu.hide();const e=Ue("div","loading",'<h2 class="goldtext serif">Galata Çatıları hazırlanıyor…</h2><div class="bar"><i></i></div>');document.body.append(e),setTimeout(()=>{this.renderer.applyQuality();const n={toast:s=>this.hud?.toast(s),banner:(s,a,r)=>this.hud?.banner(s,a,r),say:(s,a)=>this.hud?.say(s,a),damage:(s,a,r,o,c)=>this.hud?.damage(s,a,r,o,c),over:s=>setTimeout(()=>this.showResult(s),2600),suddenDeath:()=>this.hud?.suddenDeath()};this.game=new Dg(t,n),this.hud=new kg(this.game,{pause:()=>this.togglePause()}),document.body.append(this.hud.root),this.renderer.setupComposer(this.game.scene,this.game.rig.cam),this.onResize(),this.state="game",nt.setMusic("battle"),e.remove()},60)}endMatch(){this.pauseEl?.remove(),this.pauseEl=null,this.resultEl?.remove(),this.resultEl=null,this.hud?.dispose(),this.hud=null,this.game?.dispose(),this.game=null}toMenu(){this.endMatch(),this.state="menu",this.renderer.applyQuality(),this.renderer.setupComposer(this.menuScene.scene,this.menuScene.camera),this.menu.show(),nt.setMusic("menu")}togglePause(t){const e=this.game;if(!e||e.phase==="over")return;const n=t??!e.paused;if(e.paused=n,nt.setPaused(n),!n){this.pauseEl?.remove(),this.pauseEl=null;return}const s=Ue("div","screen"),a=Ue("div","panel");a.style.width="min(460px,92vw)",a.append(Ue("h2","goldtext","Duraklatıldı"),Ue("p","","<small>Bütün zamanlayıcılar ve su durduruldu.</small>"));const r=Ue("div","");r.style.display="flex",r.style.flexDirection="column",r.style.gap="10px";const o=(c,l,h)=>{const u=Ue("button","btn "+l,c);return u.onclick=()=>{nt.unlock(),h()},u};if(r.append(o("Devam Et","primary",()=>this.togglePause(!1)),o("Ayarlar","",()=>this.menu.settingsScreen()),o("Yeniden Başlat","",()=>{const c=this.lastCfg;nt.setPaused(!1),this.startMatch(c)}),o("Ana Menü","bordo",()=>{nt.setPaused(!1),this.toMenu()})),ht.devMode){r.append(Ue("div","",'<small class="goldtext">GELİŞTİRİCİ</small>'));const c=Ue("div","subgrid");c.append(o("Ani ölüme atla","",()=>{e.jumpToSuddenDeath(),this.togglePause(!1)}),o("Saat ×20","",()=>{e.setDevScale(20),this.togglePause(!1)}),o("Saat ×1","",()=>{e.setDevScale(1),this.togglePause(!1)}),o("Turu bitir","",()=>{this.togglePause(!1),e.skipTurn()})),r.append(c)}a.append(r),s.append(a),document.body.append(s),this.pauseEl=s}showResult(t){const e=this.game;if(!e)return;const n=Ue("div","screen"),s=Ue("div","panel result");s.style.width="min(640px,94vw)";const a=t.winner!==null?e.teams[t.winner]:null;s.append(Ue("h1","goldtext",a?`${a.name.toUpperCase()} KAZANDI!`:"BERABERE!")),s.append(Ue("p","",`<span style="color:${a?.color??"#fff"}">${t.reason}</span>`));const r=Ue("div","stats");for(const l of e.teams){const h=l.fighters.filter(u=>u.alive);r.append(Ue("div","fam",`<h4 style="color:${l.color}">${l.name}${l.bot?" (Bot)":""}</h4><small>Hayatta: ${h.length}/3 · Toplam can: ${h.reduce((u,d)=>u+d.hp,0)}</small><br><small>${l.fighters.map(u=>`${u.def.name}${u.alive?"":" ✝"}`).join(", ")}</small>`))}s.append(r,Ue("p","",`<small>Süre: ${Math.floor(e.elapsed/60)}:${String(Math.floor(e.elapsed%60)).padStart(2,"0")} · Tur: ${e.turnNo}</small>`));const o=Ue("div","footer"),c=(l,h,u)=>{const d=Ue("button","btn "+h,l);return d.onclick=()=>{nt.unlock(),nt.play("ui"),u()},d};o.append(c("Rövanş","primary",()=>this.startMatch(this.lastCfg)),c("Ana Menü","bordo",()=>this.toMenu())),s.append(o),n.append(s),document.body.append(n),this.resultEl=n}loop(t){requestAnimationFrame(s=>this.loop(s));let e=(t-this.last)/1e3;if(ht.fps===30){if(this.frameAcc+=e,this.frameAcc<1/31)return;e=this.frameAcc,this.frameAcc=0}this.last=t,e=Math.min(e,.1);const n=performance.now();if(this.state==="game"&&this.game&&this.hud){const s=this.game;this.hud.inventoryOpen?s.setInput({mx:0,my:0,run:!1,jump:!1,flip:!1,jet:!1}):s.setInput(this.hud.controls()),s.update(e);const a=s.active;a&&a.jetOn&&a.onGround&&!a.thrusting?(a._landT=(a._landT||0)+e,a._landT>.6&&(a.jetOn=!1,a._landT=0)):a&&(a._landT=0),s.frame(s.paused?0:e),this.hud.update(e),this.renderer.render(s.scene,s.rig.cam)}else this.menuScene.update(e),this.renderer.render(this.menuScene.scene,this.menuScene.camera);this.renderer.trackFrame(performance.now()-n+.1,t)}}try{new Bg}catch(i){const t=document.getElementById("boot");throw t&&(t.innerHTML=`<div style="padding:30px;color:#fff;font-family:sans-serif">Oyun başlatılamadı: ${i.message}<br><small>WebGL destekleyen güncel bir tarayıcı gerekir.</small></div>`),i}
