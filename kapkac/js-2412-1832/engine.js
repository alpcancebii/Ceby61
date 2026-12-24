'use strict';
// KAPKAÇ render motoru — WebGL2: HDR, gölge haritası, düzlemsel yansıma, bloom, ışık huzmesi.
const $ = id => document.getElementById(id);
const clamp = (x,a,b) => Math.max(a, Math.min(b, x));
const lerp = (a,b,t) => a + (b-a)*t;
const smooth = (a,b,x) => { x = clamp((x-a)/(b-a),0,1); return x*x*(3-2*x); };
const damp = (a,b,k,dt) => lerp(a, b, 1-Math.exp(-k*dt));
const rand = (a,b) => a + Math.random()*(b-a);
const pick = a => a[(Math.random()*a.length)|0];

const M4 = {
  mul(a,b){ const o=new Float32Array(16); for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s;} return o; },
  persp(fy,asp,n,f){ const t=1/Math.tan(fy/2),m=new Float32Array(16); m[0]=t/asp;m[5]=t;m[10]=(f+n)/(n-f);m[11]=-1;m[14]=2*f*n/(n-f); return m; },
  ortho(l,r,b,t,n,f){ const m=new Float32Array(16); m[0]=2/(r-l);m[5]=2/(t-b);m[10]=-2/(f-n);m[12]=-(r+l)/(r-l);m[13]=-(t+b)/(t-b);m[14]=-(f+n)/(f-n);m[15]=1; return m; },
  look(e,c,up){ let z=[e[0]-c[0],e[1]-c[1],e[2]-c[2]],l=Math.hypot(...z); z=z.map(v=>v/l);
    let x=[up[1]*z[2]-up[2]*z[1],up[2]*z[0]-up[0]*z[2],up[0]*z[1]-up[1]*z[0]]; l=Math.hypot(...x); x=x.map(v=>v/l);
    const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]],d=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
    return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-d(x,e),-d(y,e),-d(z,e),1]); },
};
// 3x4 affine rows: translate * Ry * Rx * Rz * scale(sx,sy,sz)
function trs(x,y,z,yaw=0,s=1,pitch=0,roll=0,sy=s,sz=s){
  const cy=Math.cos(yaw),Y=Math.sin(yaw),cp=Math.cos(pitch),p=Math.sin(pitch),cr=Math.cos(roll),r=Math.sin(roll);
  return [(cy*cr+Y*p*r)*s,(-cy*r+Y*p*cr)*sy,Y*cp*sz,x, cp*r*s,cp*cr*sy,-p*sz,y, (-Y*cr+cy*p*r)*s,(Y*r+cy*p*cr)*sy,cy*cp*sz,z];
}
const xf = (m,p) => [m[0]*p[0]+m[1]*p[1]+m[2]*p[2]+m[3], m[4]*p[0]+m[5]*p[1]+m[6]*p[2]+m[7], m[8]*p[0]+m[9]*p[1]+m[10]*p[2]+m[11]];

// ------------------------------------------------------------------ GLSL
const GL_ENV = `
uniform vec3 uSun,uSunCol,uSunV,uZen,uHor,uGlow,uGnd,uFog,uCam; uniform float uFogD,uWet,uNight,uT,uScroll,uPas,uLamp;
uniform vec4 uPL[3]; uniform vec3 uPC[3]; uniform sampler2D uNoise;
vec3 skyBase(vec3 d){ float h=max(d.y,0.); vec3 c=mix(uHor,uZen,1.-exp(-h*3.2)); float s=max(dot(d,uSunV),0.);
  return c+uGlow*(pow(s,5.)*.35+pow(s,28.)*.55+pow(s,300.)*1.2); }
vec3 envRefl(vec3 d,float r){
  vec3 dd=normalize(vec3(d.x,abs(d.y)*.9+.04,d.z)); vec3 c=mix(uHor,uZen,1.-exp(-dd.y*3.2)); float s=max(dot(dd,uSunV),0.);
  c+=uGlow*(pow(s,mix(14.,4.,r))*.6+pow(s,mix(240.,20.,r))*mix(2.2,.2,r));
  float sl=dd.y/(abs(dd.x)+.06); float can=smoothstep(1.9+r,1.2-r*.6,sl)*smoothstep(.05,.35,abs(dd.x));
  vec3 wall=uGnd*1.3+uHor*.16; float w=step(.45,fract(sl*3.))*step(.4,fract(dd.z*5.)); wall+=vec3(1.,.62,.28)*uNight*w*(1.-r)*1.2;
  c=mix(c,wall,can*.85); c=mix(c,vec3(1.,.8,.55)*1.1,uPas*.8); return mix(c,uGnd,smoothstep(.05,-.25,d.y)*.75); }
vec3 fogIt(vec3 c,vec3 wp,out float f){ vec3 v=wp-uCam; float D=length(v); v/=D; f=1.-exp(-pow(D*uFogD,1.55)); f=min(f,1.);
  float s=max(dot(v,uSunV),0.); return mix(c,uFog+uGlow*(pow(s,6.)*.32+pow(s,40.)*.3),f); }`;
const GL_LIGHT = `
uniform highp sampler2DShadow uSh; uniform mat4 uSVP; uniform float uShOn;
const float uShine=24.; float shadow(vec3 wp,vec3 n){ vec4 q=uSVP*vec4(wp+n*.07,1.); vec3 p=q.xyz*.5+.5; if(uShOn<.5||p.x<.005||p.x>.995||p.y<.005||p.y>.995||p.z>1.) return 1.;
  p.z-=.0009; float a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)*6.283; vec2 r=vec2(cos(a),sin(a))*${'uShT'}; vec2 q2=vec2(-r.y,r.x); float s=0.; if(wp.z<-24.){ s=(texture(uSh,p+vec3(r*.6,0))+texture(uSh,p-vec3(r*.6,0)))*.5; return mix(s,1.,smoothstep(.42,.5,max(abs(p.x-.5),abs(p.y-.5)))); }
  s+=texture(uSh,p+vec3(r*.5,0)); s+=texture(uSh,p-vec3(r*1.1,0)); s+=texture(uSh,p+vec3(q2*.8,0)); s+=texture(uSh,p-vec3(q2*1.4,0)); s+=texture(uSh,p+vec3((r+q2)*1.1,0)); s+=texture(uSh,p-vec3((r-q2)*.9,0));
  s/=6.; return mix(s,1.,smoothstep(.42,.5,max(abs(p.x-.5),abs(p.y-.5)))); }
vec3 spot(vec3 L,vec3 col,float rad,vec3 n,vec3 v,vec3 alb,float rough,float spec){ float d=length(L); if(d>rad) return vec3(0.); L/=d; float at=pow(1.-d/rad,2.);
  float nl=max(dot(n,L),0.); vec3 h=normalize(L+v); float e=mix(220.,6.,rough); spec*=mix(1.,.15,smoothstep(.45,.72,rough)); return col*at*(alb*nl+spec*nl*pow(max(dot(n,h),0.),e)*(e+2.)*.06); }
vec3 lamps(vec3 wp,vec3 n,vec3 v,vec3 alb,float rough,float spec){ vec3 c=vec3(0.); if(uLamp>.01&&wp.z>-70.){ float wz=uScroll-wp.z; float k=(floor(wz/24.)+.5)*24.; float zz=uScroll-k;
    for(int i=0;i<2;i++){ float sd=i==0?-1.:1.; c+=spot(vec3(sd*5.45,5.6,zz)-wp,vec3(1.,.62,.3)*5.*uLamp,15.,n,v,alb,rough,spec); } }
  for(int i=0;i<3;i++) if(uPL[i].w>0.) c+=spot(uPL[i].xyz-wp,uPC[i],uPL[i].w,n,v,alb,rough,spec); return c; }
vec3 shade(vec3 alb,float rough,float metal,float coat,vec3 n,vec3 wp,vec3 v,float ao,float sh){
  float nl=max(dot(n,uSun),0.); sh*=smoothstep(0.,.16,nl); float nv=max(dot(n,v),.02); vec3 h=normalize(uSun+v); float nh=max(dot(n,h),0.),vh=max(dot(v,h),0.);
  vec3 f0=mix(vec3(.04),alb,metal); float a=max(rough*rough,.03),a2=a*a; float dd=nh*nh*(a2-1.)+1.; float D=a2/(3.1416*dd*dd); float k=a*.5; float G=.25/((nl*(1.-k)+k)*(nv*(1.-k)+k));
  vec3 F=f0+(1.-f0)*pow(1.-vh,5.); vec3 dif=alb*(1.-metal);
  vec3 c=(dif*.95+min(D,uShine)*G*F)*uSunCol*nl*sh;
  float up=n.y*.5+.5; float can=mix(.55,1.,smoothstep(0.,14.,wp.y)); vec3 amb=mix(uGnd,mix(uHor,uZen*1.25,.55)*can,up)*1.3;
  amb+=uHor*.35*max(n.z,0.); c+=dif*amb*ao;
  vec3 r=reflect(-v,n); vec3 Fe=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-nv,5.); c+=envRefl(r,rough)*Fe*mix(ao,1.,.25);
  if(coat>0.){ float fc=.04+.96*pow(1.-nv,5.); c=mix(c,envRefl(r,.03),fc*coat*ao); float cd=pow(nh,700.); c+=uSunCol*cd*sh*coat*1.5; }
  float rim=pow(1.-nv,3.)*max(dot(-v,uSunV),0.); c+=dif*uGlow*rim*1.1*ao+uGlow*rim*.05*ao;
  c+=lamps(wp,n,v,dif+metal*alb*.3,rough,mix(.25,1.,metal)); return c; }`;
const GL_BEND = `uniform vec2 uBend; vec3 bend(vec3 p){ float z=max(-p.z,0.); p.x+=uBend.x*z*z; p.y-=uBend.y*z*z; return p; }`;
const H = '#version 300 es\nprecision highp float; precision highp int;\n';
const VS_INST = `layout(location=0) in vec3 aP; layout(location=1) in vec2 aUV; layout(location=2) in vec3 aN; layout(location=3) in float aAO;
layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 iT; layout(location=8) in vec4 iP;
uniform mat4 uVP; uniform vec3 uLo,uHi; uniform float uMir; out vec2 vUV; out vec3 vW,vN,vL; out float vAO; out vec4 vT,vP;
${GL_BEND}
#ifdef CHAR
layout(location=9) in uint aMap; layout(location=10) in vec4 iA; layout(location=11) in vec4 iB; uniform highp usampler2D uAn; uniform int uNV;
void fr(float f,out vec3 p,out vec3 n){ int i=int(f)*uNV+int(aMap); uvec4 q=texelFetch(uAn,ivec2(i&2047,i>>11),0); p=uLo+vec3(q.xyz)/65535.*(uHi-uLo);
  vec2 e=vec2(float(q.w&255u),float(q.w>>8))/127.5-1.; n=vec3(e,1.-abs(e.x)-abs(e.y)); if(n.z<0.) n.xy=(1.-abs(n.yx))*vec2(n.x>=0.?1.:-1.,n.y>=0.?1.:-1.); n=normalize(n); }
void body(out vec3 p,out vec3 n){ vec3 a,b,na,nb; fr(iA.x,a,na); fr(iA.y,b,nb); p=mix(a,b,iA.z); n=mix(na,nb,iA.z); if(iA.w>.001){ fr(iB.x,a,na); fr(iB.y,b,nb); p=mix(p,mix(a,b,iB.z),iA.w); n=mix(n,mix(na,nb,iB.z),iA.w); } }
#else
void body(out vec3 p,out vec3 n){ p=uLo+(aP*.5+.5)*(uHi-uLo); n=aN; }
#endif
void main(){ vec3 p,n; body(p,n); vec4 q=vec4(p,1.); vL=p; vW=vec3(dot(i0,q),dot(i1,q),dot(i2,q)); vN=vec3(dot(i0.xyz,n),dot(i1.xyz,n),dot(i2.xyz,n)); vUV=aUV; vAO=aAO; vT=iT; vP=iP;
#ifdef SHADOW
  gl_Position=uVP*vec4(vW,1.);
#else
  vec3 b=bend(vec3(vW.x,vW.y*uMir,vW.z)); gl_Position=uVP*vec4(b,1.);
#endif
}`;
const FS_MODEL = `in vec2 vUV; in vec3 vW,vN,vL; in float vAO; in vec4 vT,vP; uniform sampler2D uTex; uniform vec4 uMat; uniform vec4 uMat2; uniform float uMir; out vec4 o;
uniform float uShT; ${GL_ENV}${GL_LIGHT}
float lum(vec3 c){ return dot(c,vec3(.3,.59,.11)); }
void main(){ if(uMir<0.&&vW.y<.0) discard;
  vec4 t=texture(uTex,vUV); vec3 alb=t.rgb; vec3 n=normalize(vN); vec3 v=normalize(uCam-vW); float rough=uMat.x,metal=uMat.y,coat=uMat.z,ao=vAO; vec3 em=vec3(0.);
  if(uMat2.y>.5&&dot(n,v)<0.) n=-n;
  float D=length(uCam-vW); vec3 cs=sqrt(alb); float L=lum(cs);
#ifdef BUMP
  { vec3 dx=dFdx(vW),dy=dFdy(vW); float k=uMat.w*(1.-smoothstep(18.,45.,D)); vec3 r1=cross(dy,n),r2=cross(n,dx); float det=dot(dx,r1); vec3 g=sign(det)*(dFdx(L)*r1+dFdy(L)*r2); vec3 m=abs(det)*n-g*k; if(dot(m,m)>1e-14) n=normalize(m); }
#endif
  float mx=max(cs.r,max(cs.g,cs.b)),mn=min(cs.r,min(cs.g,cs.b)),sat=(mx-mn)/(mx+.001);
#ifdef CHAR
  ao=.62+.38*smoothstep(-.6,.6,n.y+.35); float cloth=(1.-smoothstep(.22,.42,sat))*(1.-smoothstep(.34,.46,L))*step(vAO,.84); float shirt=smoothstep(.45,.53,vAO);
  vec3 tt=mix(vP.rgb,vT.rgb,shirt); float on=mix(vP.a,vT.a,shirt)*cloth; alb=mix(alb,tt*(.35+L*2.4),min(on,1.)); if(vT.a>1.5){ alb=vT.rgb*(.35+L*1.5); metal=.95; rough=.24; }
  float skin=smoothstep(.2,.35,sat)*step(cs.b,cs.r)*step(vT.a,1.5); rough=mix(rough,.48,skin); em+=alb*skin*uGlow*pow(1.-max(dot(n,v),0.),2.)*.12;
#else
  alb*=vT.rgb;
  if(vP.w>.5){ if(vP.w<1.5){ metal=.75; rough=.3; } else { coat=0.; rough=.72; } } // boya: 1 metalik, 2 mat
  if(uMat2.x==1.){ // araç: cam ve lastik
    float gl=(1.-smoothstep(.35,.6,sat))*step(cs.r,cs.b+.02)*smoothstep(.12,.25,L)*(1.-smoothstep(.55,.7,L)); float ty=(1.-smoothstep(.16,.26,L)); rough=mix(rough,.08,gl); alb*=mix(1.,.35,gl); coat=mix(coat,1.,gl); coat*=1.-ty; rough=mix(rough,.75,ty);
  } else if(uMat2.x==2.){ // bina: pencere ışıkları
    float w=(1.-smoothstep(.3,.45,sat))*smoothstep(-.02,.05,cs.b-cs.r*.93)*smoothstep(.2,.32,L)*(1.-smoothstep(.72,.85,L)); vec2 c=floor(vec2(vL.z*.115,vL.y*.0585)); float r=fract(sin(dot(c,vec2(12.98,78.23))+vP.y*37.)*43758.5);
    rough=mix(rough,.12,w); alb*=mix(1.,.6,w); em+=w*step(.42,r)*mix(vec3(1.,.55,.2),vec3(1.,.8,.55),fract(r*7.))*uNight*(1.1+r);
    float sf=smoothstep(26.,20.,vL.y); em+=alb*sf*vec3(1.,.72,.45)*uNight*1.1;
    alb*=mix(vec3(1.),vec3(.6,.62,.68),(1.-smoothstep(0.,2.5,vW.y))*.35);
  } else if(uMat2.x==3.){ em+=pow(alb,vec3(1.1))*step(.5,vUV.y)*vP.x*mix(.55,1.,uNight); if(vUV.y>.5) alb*=.4; if(vUV.x>.875&&vUV.y<.5){ rough=.25; metal=1.; } }
  else if(uMat2.x==4.) em+=alb*vP.x; else if(uMat2.x==6.){ float fr=pow(1.-max(dot(n,v),0.),1.6); em+=vT.rgb*(fr*2.6+.35)*vP.x; alb*=.4; }
  else if(uMat2.x==5.){ float tr=pow(max(dot(-v,uSunV),0.),3.); em+=alb*vec3(1.1,1.,.3)*uGlow*tr*.35*ao; ao=mix(ao,1.,.15); }
#endif
  float sh=shadow(vW,n); vec3 c=shade(alb,rough,metal,coat,n,vW,v,ao*mix(.45,1.,smoothstep(-.1,.5,vW.y)),sh)+em;
#ifndef CHAR
  c+=vec3(1.,.85,.6)*vP.z;
#endif
 
  float f; c=fogIt(c,vW,f); o=vec4(min(c,vec3(60.)),f*.6); }`;
const VS_GND = `layout(location=0) in vec3 aP; uniform mat4 uVP; ${GL_BEND} out vec3 vW; out vec4 vS; void main(){ vW=aP; vec3 b=bend(aP); vS=uVP*vec4(b,1.); gl_Position=vS; }`;
const FS_GND = `in vec3 vW; in vec4 vS; uniform sampler2D uRd,uRdN,uWk,uWkN,uRef; uniform float uRefOn; out vec4 o; uniform float uShT; ${GL_ENV}${GL_LIGHT}
void main(){ vec3 v=normalize(uCam-vW); float wz=uScroll-vW.z,x=vW.x,ax=abs(x),D=length(uCam-vW); vec3 alb,nm; float rough,h,pud=0.; vec3 n0=vec3(0.,1.,0.);
  vec3 ns=texture(uNoise,vec2(x,wz)*.021).rgb; vec3 n2=texture(uNoise,vec2(x*.9,wz)*.13).rgb;
  if(uPas>.5){ vec2 q=vec2(x,wz)/1.3; vec2 f=fract(q); vec2 e=min(f,1.-f); float g=smoothstep(.006,.016,min(e.x,e.y)); float ch=mod(floor(q.x)+floor(q.y),2.); float vein=smoothstep(.03,.0,abs(n2.g-.5))*.5; alb=mix(vec3(.62,.55,.45),vec3(.09,.07,.07),ch); alb=mix(alb,vec3(.45),vein*.35)*mix(.4,1.,g); rough=.16; nm=vec3(0,1,0); h=1.; pud=.75; }
  else if(ax<5.15&&vW.y<.003){ vec2 uv=vec2(x,wz)/3.9; alb=texture(uRd,uv).rgb*1.05; vec3 t=texture(uRdN,uv).rgb; nm=vec3(t.r*2.-1.,1.2,-(t.g*2.-1.)); h=t.b; rough=.86;
    float wear=smoothstep(.32,.5,n2.b+ns.g*.25-.05); vec3 pt=vec3(.72,.7,.64); float ln=0.; float d=fract(wz/7.); ln=max(ln,step(min(ax,abs(ax-2.4)),.065)*step(d,.48)); 
    float cw=mod(wz,132.); float inC=step(cw,4.); ln*=1.-inC; ln=max(ln,inC*step(fract((x+5.1)/1.02+.02),.5)); ln=max(ln,step(abs(cw+1.3-132.),.17)*step(ax,4.9));
    float yl=step(abs(ax-4.82),.05); alb=mix(alb,pt,ln*wear*.92); alb=mix(alb,vec3(.68,.42,.05),yl*wear*.9); rough=mix(rough,.6,ln*wear);
    vec2 mh=vec2(x+1.2,mod(wz+20.,57.)-28.); float mr=length(mh); if(mr<.36){ float p=step(.5,fract(mh.x*9.))*step(.5,fract(mh.y*9.)); alb=vec3(.06)+p*.05; rough=.45; nm=vec3(0,1,0);} 
    alb*=mix(.8,1.,smoothstep(5.1,4.4,ax)); float rut=smoothstep(.55,.1,abs(abs(mod(x+4.8,2.4)-1.2)-.72)); pud=smoothstep(.56,.66,ns.g+rut*.03+smoothstep(4.2,5.1,ax)*.06-h*.03+uWet*.13)*step(.02,uWet); }
  else if(ax<5.36){ if(vW.y>.17) n0=vec3(0,1,0); float s=fract(wz/1.1); alb=vec3(.47,.45,.42)*(.75+n2.g*.5)*mix(.35,1.,smoothstep(0.,.02,min(s,1.-s))); nm=vec3(0,1,0); rough=.8; h=.5; if(vW.y<.17){ n0=vec3(-sign(x),0.,0.); nm=n0; alb*=.72; } }
  else { vec2 uv=vec2(wz,x)/3.2; alb=texture(uWk,uv).rgb*1.02; vec3 t=texture(uWkN,uv).rgb; nm=vec3(-(t.g*2.-1.),1.2,-(t.r*2.-1.)); h=t.b; rough=.78; alb*=.72+ns.g*.5; pud=smoothstep(.6,.7,ns.g+uWet*.1)*step(.02,uWet)*.8;
    float gu=step(abs(ax-7.15),.22); alb=mix(alb,vec3(.62,.44,.08)*(.6+.4*step(.45,fract(wz*4.))),gu*.75); }
  float nf=1.-smoothstep(12.,55.,D); vec3 n=n0.y>.5?normalize(vec3(nm.x*nf,nm.y,nm.z*nf)):n0; float wet=uWet*(1.-smoothstep(11.2,17.2,ax)); if(uPas>.5) wet=.0;
  alb*=mix(1.,.52,max(wet*.8,pud*.9*step(uPas,.5))); rough=mix(rough,.34,wet*.7); rough=mix(rough,.1,pud); 
  vec2 rp=vec2(0.); if(uWet>.75&&uPas<.5){ vec2 g=vec2(x,wz)*1.6; vec2 id=floor(g); float r=fract(sin(dot(id,vec2(41.3,289.1)))*43758.5); vec2 c=g-id-.5-(vec2(r,fract(r*17.))-.5)*.5; float t=fract(uT*1.4+r); float dd=length(c)-t*.45; rp=normalize(c+1e-4)*sin(dd*50.)*exp(-dd*dd*300.)*(1.-t)*nf; }
  vec3 nw=normalize(mix(n,n0,pud*.96)+vec3(rp.x,0.,-rp.y)*.35*max(pud,wet*.5));
  float sh=shadow(vW,n0); float ao=mix(.6,1.,h)*mix(.55,1.,smoothstep(13.4,8.2,ax)); vec3 c=shade(alb,rough,0.,0.,nw,vW,v,ao,sh);
  float nv=max(dot(nw,v),0.); float F=.025+.975*pow(1.-nv,5.); float amt=F*max(pud,max(wet*.55,.05)); amt=max(amt,uPas*.16);
  if(uRefOn>.5&&n0.y>.5){ vec2 s=vS.xy/vS.w*.5+.5; s+=nw.xz*vec2(.05,.09)*(1.-pud*.5); float lod=mix(4.2,.3,max(pud,uPas)); vec3 r=textureLod(uRef,s,lod).rgb; if(pud<.9&&D<26.) r=(r+textureLod(uRef,s+vec2(0.,.02),lod+.6).rgb+textureLod(uRef,s-vec2(0.,.02),lod+.6).rgb)/3.; c=mix(c,r,clamp(amt*1.25,0.,.9)); }
  float f; c=fogIt(c,vW,f); o=vec4(min(c,vec3(60.)),f*.6); }`;
const VS_FULL = `out vec2 vQ; void main(){ vQ=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(vQ*2.-1.,1.,1.); }`;
const FS_SKY = `in vec2 vQ; uniform mat4 uInv; uniform float uMir; uniform sampler2D uLine; uniform float uStar; out vec4 o; ${GL_ENV}
void main(){ vec4 p=uInv*vec4(vQ*2.-1.,1.,1.); vec3 d=normalize(p.xyz/p.w-uCam); if(uMir<0.) d.y=-d.y; d.y+=.012; d=normalize(d); vec3 c=skyBase(d); float s=max(dot(d,uSunV),0.);
  c+=uGlow*smoothstep(mix(.99915,.9995,uNight),mix(.9995,.9997,uNight),s)*16.*(1.-uNight*.85);
  if(d.y>0.){ vec2 q=d.xz/(d.y+.16); float a=texture(uNoise,q*.075+vec2(uT*.0016,uScroll*.00004)).g,b=texture(uNoise,q*.21-vec2(uT*.0025,0.)).b; float m=smoothstep(.5,.78,a*.72+b*.34); m*=smoothstep(.0,.16,d.y); float e=smoothstep(.5,.78,texture(uNoise,(q+uSunV.xz*.5)*.075+vec2(uT*.0016,uScroll*.00004)).g*.72+b*.34);
    vec3 cc=mix(uHor*1.05+uGlow*(.16+pow(s,3.)*.9),uZen*.75+uHor*.18,clamp(m*.55+e*.35,0.,1.)); c=mix(c,cc,m*.85);
    if(uStar>0.){ vec2 g=q*46.; vec2 id=floor(g); float r=fract(sin(dot(id,vec2(127.1,311.7)))*43758.5); float st=step(.975,r)*smoothstep(.32,.0,length(fract(g)-.5))*(.6+.4*sin(uT*3.+r*90.)); c+=st*uStar*(1.-m)*smoothstep(.05,.4,d.y)*1.6; } }
  float an=atan(d.x,-d.z); float hy=d.y+.085; vec2 lu=vec2(an*1.1+.5,1.-hy/.15); if(lu.y>0.){ vec4 t=lu.y<.985?texture(uLine,lu):vec4(0.,1.,0.,1.); vec3 hz=uFog*.8+uGlow*pow(s,8.)*.3; vec3 bc=mix(hz,uZen*.5,.22*smoothstep(-.01,.05,hy)); bc+=t.r*vec3(1.,.65,.3)*uNight*1.4*smoothstep(.01,.05,hy); c=mix(c,bc,t.g*.92*(1.-uPas)); }
  o=vec4(min(c,vec3(60.)),1.); }`;
const VS_PART = `layout(location=0) in vec2 aQ; layout(location=1) in vec4 iP; layout(location=2) in vec4 iC; layout(location=3) in vec4 iS; uniform mat4 uVP; uniform vec3 uRt,uUp; ${GL_BEND} out vec2 vUV; out vec4 vC;
void main(){ float c=cos(iS.x),s=sin(iS.x); vec2 q=vec2(aQ.x*c-aQ.y*s,aQ.x*s+aQ.y*c)*iP.w*vec2(1.,iS.y); vec3 w=iS.w>.5?iP.xyz+vec3(aQ.x*iP.w,0.,aQ.y*iP.w*iS.y):iP.xyz; vec3 b=bend(w); if(iS.w<.5) b+=uRt*q.x+uUp*q.y; float k=iS.z; vUV=(vec2(mod(k,4.),floor(k/4.))+aQ*.48+.5)/4.; vC=iC; gl_Position=uVP*vec4(b,1.); }`;
const FS_PART = `in vec2 vUV; in vec4 vC; uniform sampler2D uTex; out vec4 o; void main(){ vec4 t=texture(uTex,vUV); float a=t.a*abs(vC.a); vec3 c=vC.rgb*a; o=vec4(c,vC.a<0.?0.:a); }`;
const FS_DOWN = `in vec2 vQ; uniform sampler2D uA; uniform vec2 uPx; uniform float uFirst; out vec4 o; vec4 T(vec2 d){ vec4 c=texture(uA,vQ+d*uPx); if(uFirst>.5){ float l=max(c.r,max(c.g,c.b)); c.a=smoothstep(2.2,5.,l); c.rgb*=smoothstep(.75,1.9,l)/(1.+l*.06); } return c; }
void main(){ vec4 c=T(vec2(0))*.125; c+=(T(vec2(-1,-1))+T(vec2(1,-1))+T(vec2(-1,1))+T(vec2(1,1)))*.125; c+=(T(vec2(-2,0))+T(vec2(2,0))+T(vec2(0,2))+T(vec2(0,-2)))*.0625+(T(vec2(-2,-2))+T(vec2(2,-2))+T(vec2(-2,2))+T(vec2(2,2)))*.03125; o=max(c,0.); }`;
const FS_UP = `in vec2 vQ; uniform sampler2D uA; uniform vec2 uPx; uniform float uK; out vec4 o; void main(){ vec4 c=texture(uA,vQ)*4.; c+=(texture(uA,vQ+uPx*vec2(1,0))+texture(uA,vQ-uPx*vec2(1,0))+texture(uA,vQ+uPx*vec2(0,1))+texture(uA,vQ-uPx*vec2(0,1)))*2.; c+=texture(uA,vQ+uPx)+texture(uA,vQ-uPx)+texture(uA,vQ+uPx*vec2(1,-1))+texture(uA,vQ+uPx*vec2(-1,1)); o=c/16.*uK; }`;
const FS_RAY = `in vec2 vQ; uniform sampler2D uA; uniform vec2 uSP; out vec4 o; void main(){ vec2 d=(uSP-vQ)/26.; float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5); vec2 p=vQ+d*j; vec3 c=vec3(0.); float w=1.; for(int i=0;i<24;i++){ vec4 t=texture(uA,p); c+=min(t.rgb,vec3(3.))*smoothstep(.1,.8,t.a)*w*1.3; w*=.95; p+=d; } o=vec4(c/24.,1.); }`;
const FS_POST = `in vec2 vQ; uniform sampler2D uA,uB,uC; uniform float uExp,uSpd,uT2,uRay,uHurt,uSat,uBl,uRah; uniform vec3 uLift,uGain; uniform vec2 uRes; out vec4 o;
vec3 aces(vec3 x){ x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x; vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.432951)+.238081; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.); }
void main(){ vec2 q=vQ-vec2(.5,.56); float r=dot(q,q); vec3 c; if(uSpd>.02){ c=vec3(0.); float k=uSpd*smoothstep(.03,.32,r)*.11; float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5); for(int i=0;i<7;i++){ float t=(float(i)+j)/7.; c+=min(texture(uA,vQ-q*k*t).rgb,vec3(12.)); } c/=7.; float ca=uSpd*r*.012; c.r=mix(c.r,texture(uA,vQ-q*ca*2.).r,.5); } else c=texture(uA,vQ).rgb;
  c+=texture(uB,vQ).rgb*uBl+texture(uC,vQ).rgb*uRay; c*=uExp; c=aces(c); c=pow(c,vec3(1./2.2)); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,uSat); c=c*uGain+uLift*(1.-l)*(1.-l); c=mix(c,c*c*(3.-2.*c),.35-.23*uRah);
  c*=1.-smoothstep(.12,.62,r)*(.42-.2*uRah); c=mix(c,vec3(.75,.02,.02)*(.3+l),uHurt*smoothstep(.06,.4,r)); c+=(fract(sin(dot(gl_FragCoord.xy+fract(uT2)*91.*(1.-uRah),vec2(12.9898,78.233)))*43758.5)-.5)*(.022-.014*uRah); o=vec4(c,1.); }`;

// ------------------------------------------------------------------ motor
const rahat=()=>typeof Set0==='undefined'||Set0.rahat!==false; // göz dostu görünüm
const R = { q:2, scale:1, batches:{}, mesh:{}, parts:[], decals:[], tris:0, calls:0 };
let gl, hdrOK;
function sh(type,src){ const s=gl.createShader(type); gl.shaderSource(s,H+src); gl.compileShader(s); if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){ const l=gl.getShaderInfoLog(s); throw new Error('Shader: '+l); } return s; }
function program(vs,fs){ const p=gl.createProgram(); gl.attachShader(p,sh(gl.VERTEX_SHADER,vs)); gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs)); gl.linkProgram(p); if(!gl.getProgramParameter(p,gl.LINK_STATUS)) throw new Error('Link: '+gl.getProgramInfoLog(p));
  const u={}; const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS); for(let i=0;i<n;i++){ const a=gl.getActiveUniform(p,i).name; u[a.replace('[0]','')]=gl.getUniformLocation(p,a); } return {p,u}; }
function texture(src,{srgb=true,wrap=true,mip=true}={}){ const t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  gl.texImage2D(gl.TEXTURE_2D,0,srgb?gl.SRGB8_ALPHA8:gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,src); if(mip) gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR); const w=wrap?gl.REPEAT:gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);
  if(R.aniso) gl.texParameterf(gl.TEXTURE_2D,R.aniso.TEXTURE_MAX_ANISOTROPY_EXT,8); return t; }
function canvasTex(w,h,draw,opt){ const c=document.createElement('canvas'); c.width=w; c.height=h; draw(c.getContext('2d'),w,h); return texture(c,opt); }
function rt(w,h,mip=false,fmt=0){ const t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); const f=fmt||(hdrOK?gl.RGBA16F:gl.RGBA8); const lv=mip?Math.min(6,1+Math.floor(Math.log2(Math.max(w,h)))):1; gl.texStorage2D(gl.TEXTURE_2D,lv,f,w,h);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const fb=gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,fb); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0); return {t,fb,w,h}; }
function freeRT(o){ if(!o) return; if(o.t) gl.deleteTexture(o.t); if(o.fb) gl.deleteFramebuffer(o.fb); for(const k of o.rb||[]) gl.deleteRenderbuffer(k); }

R.init = function(canvas){
  R.canvas=canvas; gl=R.gl=canvas.getContext('webgl2',{antialias:false,alpha:false,depth:false,powerPreference:'high-performance'})||canvas.getContext('webgl2',{antialias:false}); if(!gl){ const e=new Error('webgl2 yok'); e.tur='gl'; throw e; }
  hdrOK=!R.sade&&!!(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')); gl.getExtension('OES_texture_float_linear'); R.aniso=gl.getExtension('EXT_texture_filter_anisotropic');
  R.maxS=hdrOK?Math.max(0,...(gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES)||[0])):4;
  R.fmt=hdrOK?gl.RGBA16F:gl.RGBA8; if(hdrOK&&gl.getExtension('EXT_color_buffer_float')){ const t=gl.createTexture(),f=gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D,t); gl.texStorage2D(gl.TEXTURE_2D,1,gl.R11F_G11F_B10F,8,8); gl.bindFramebuffer(gl.FRAMEBUFFER,f); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0); if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE) R.fmt=gl.R11F_G11F_B10F; gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.deleteFramebuffer(f); gl.deleteTexture(t); }
  R.maxS=Math.max(0,...(gl.getInternalformatParameter(gl.RENDERBUFFER,R.fmt,gl.SAMPLES)||[0]));
  const P=R.P={}; const BM=R.sade?'':'#define BUMP\n'; P.model=program(VS_INST,BM+FS_MODEL); P.char=program('#define CHAR\n'+VS_INST,'#define CHAR\n'+BM+FS_MODEL);
  P.shM=program('#define SHADOW\n'+VS_INST,'void main(){}'); P.shC=program('#define SHADOW\n#define CHAR\n'+VS_INST,'void main(){}');
  P.gnd=program(VS_GND,FS_GND); P.sky=program(VS_FULL,FS_SKY); P.part=program(VS_PART,FS_PART); P.down=program(VS_FULL,FS_DOWN); P.up=program(VS_FULL,FS_UP); P.ray=program(VS_FULL,FS_RAY); P.post=program(VS_FULL,FS_POST);
  R.vao0=gl.createVertexArray(); buildGround(); buildParticles(); R.white=canvasTex(4,4,g=>{g.fillStyle='#fff';g.fillRect(0,0,4,4);});
  R.mkShadow(R.sade?1024:2048);
};
R.mkShadow = function(s){ if(R.sh){ gl.deleteTexture(R.sh.t); gl.deleteFramebuffer(R.sh.fb); } const t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,s,s);
  for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D,k,v);
  const fb=gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,fb); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); R.sh={t,fb,s}; };
R.resize = function(){
  const dpr=Math.min(window.devicePixelRatio||1,R.ultra?2.2:1.8)*R.scale, w=Math.max(8,Math.round(R.canvas.clientWidth*dpr)), h=Math.max(8,Math.round(R.canvas.clientHeight*dpr)); const key=w+'x'+h+'q'+R.q; if(key===R.key) return; R.key=key; R.canvas.width=w; R.canvas.height=h; R.w=w; R.h=h;
  for(const k of ['ms','scene','ref','ray']) { freeRT(R[k]); R[k]=null; } (R.bl||[]).forEach(freeRT); (R.bu||[]).forEach(freeRT);
  R.scene=rt(w,h,false,R.fmt); const S=R.q>0&&R.maxS>1?(R.ultra?Math.min(4,R.maxS):2):0; const fb=gl.createFramebuffer(), c=gl.createRenderbuffer(), d=gl.createRenderbuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
  gl.bindRenderbuffer(gl.RENDERBUFFER,d); S?gl.renderbufferStorageMultisample(gl.RENDERBUFFER,S,gl.DEPTH_COMPONENT24,w,h):gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);
  gl.bindRenderbuffer(gl.RENDERBUFFER,c); const f=R.fmt; S?gl.renderbufferStorageMultisample(gl.RENDERBUFFER,S,f,w,h):gl.renderbufferStorage(gl.RENDERBUFFER,f,w,h);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,c); gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d); R.ms={fb,rb:[c,d]}; if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE&&!gl.isContextLost()){ if(S){ R.maxS=0; R.key=''; return R.resize(); } if(hdrOK){ hdrOK=false; R.fmt=gl.RGBA8; R.key=''; return R.resize(); } }
  if(R.q>0){ const k=R.q>1?.42:.3, rw=Math.round(w*k), rh=Math.round(h*k); R.ref=rt(rw,rh,true); const rd=gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER,rd); gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,rw,rh); gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rd); R.ref.rb=[rd]; }
  R.bl=[]; R.bu=[]; let bw=w>>1,bh=h>>1; for(let i=0;i<6&&Math.min(bw,bh)>8;i++){ R.bl.push(rt(bw,bh)); R.bu.push(rt(bw,bh)); bw>>=1; bh>>=1; } R.ray=rt(Math.max(4,w>>2),Math.max(4,h>>2));
};

// ---- meshler
function attr(loc,n,type,norm,stride,off,div){ gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,n,type,norm,stride,off); if(div) gl.vertexAttribDivisor(loc,1); }
function vbuf(data){ const b=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,b); gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW); return b; }
function instAttrs(char){ const st=char?112:80; for(let i=0;i<5;i++) attr(4+i,4,gl.FLOAT,false,st,i*16,1); if(char){ attr(10,4,gl.FLOAT,false,st,80,1); attr(11,4,gl.FLOAT,false,st,96,1); } }
function mkVAO(m,idx){ const vao=gl.createVertexArray(); gl.bindVertexArray(vao); m.attrs(); const ib=gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW); return vao; }
R.addMesh = function(name,{pos,uv,uvF,nrm,idx,lidx,lo,hi},mat){ // mat: {tex, r,m,c,b, kind, two, shadow, refl}
  const pb=vbuf(pos),ub=vbuf(uv),nb=vbuf(nrm); const m={lo,hi,mat,name}; m.attrs=()=>{ gl.bindBuffer(gl.ARRAY_BUFFER,pb); attr(0,3,gl.SHORT,true,0,0); gl.bindBuffer(gl.ARRAY_BUFFER,ub); uvF?attr(1,2,gl.FLOAT,false,0,0):attr(1,2,gl.UNSIGNED_SHORT,true,0,0); gl.bindBuffer(gl.ARRAY_BUFFER,nb); attr(2,3,gl.BYTE,true,4,0); attr(3,1,gl.UNSIGNED_BYTE,true,4,3); };
  const mk=(ix,key)=>{ const b={m,n:ix.length,arr:new Float32Array(20*16),cnt:0,st:20,buf:gl.createBuffer()}; b.vao=mkVAO(m,ix); gl.bindBuffer(gl.ARRAY_BUFFER,b.buf); instAttrs(false); gl.bindVertexArray(null); R.batches[key]=b; return b; };
  m.near=mk(idx,name); m.far=lidx?mk(lidx,name+'~'):m.near; R.mesh[name]=m; };
R.addChar = function(name,{uv,idx,lidx,map,hgt,lo,hi,frames,nv,data},mat){
  const t=gl.createTexture(), h=Math.ceil(frames*nv/2048); const px=new Uint16Array(2048*h*4); px.set(data); gl.bindTexture(gl.TEXTURE_2D,t); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16UI,2048,h,0,gl.RGBA_INTEGER,gl.UNSIGNED_SHORT,px); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  const ub=vbuf(uv),mb=vbuf(map),hb=vbuf(hgt); const m={lo,hi,mat,name,nv,an:t}; m.attrs=()=>{ gl.bindBuffer(gl.ARRAY_BUFFER,ub); attr(1,2,gl.UNSIGNED_SHORT,true,0,0); gl.bindBuffer(gl.ARRAY_BUFFER,hb); attr(3,1,gl.UNSIGNED_BYTE,true,0,0); gl.bindBuffer(gl.ARRAY_BUFFER,mb); gl.enableVertexAttribArray(9); gl.vertexAttribIPointer(9,1,gl.UNSIGNED_SHORT,0,0); };
  const mk=(ix,key)=>{ const b={m,n:ix.length,arr:new Float32Array(28*8),cnt:0,st:28,buf:gl.createBuffer(),char:true}; b.vao=mkVAO(m,ix); gl.bindBuffer(gl.ARRAY_BUFFER,b.buf); instAttrs(true); gl.bindVertexArray(null); R.batches[key]=b; return b; }; m.near=mk(idx,name); m.far=mk(lidx,name+'~'); R.mesh[name]=m; };
R.begin = function(){ for(const k in R.batches) R.batches[k].cnt=0; R.decals.length=0; R.glows.length=0; };
const ONE=[1,1,1,1], ZERO=[0,0,0,0];
R.add = function(name,M,tint=ONE,par=ZERO,far=false,extra=null){ const m=R.mesh[name]; const b=far?m.far:m.near; const o=b.cnt*b.st; if(o+b.st>b.arr.length){ const n=new Float32Array(b.arr.length*2); n.set(b.arr); b.arr=n; } b.arr.set(M,o); b.arr.set(tint,o+12); b.arr.set(par,o+16); if(b.char) b.arr.set(extra,o+20); b.cnt++; };
R.decal = (x,z,sx,sz,a,y=.02,kind=0) => R.decals.push(x,y,z,sx,0,0,0,a,0,sz/sx,kind,1);
R.glow = (x,y,z,s,r,g,b,kind=0,rot=0,asp=1) => R.glows.push(x,y,z,s,r,g,b,-1,rot,asp,kind,0);

function buildGround(){ const xs=[-28,-13.2,-9.2,-7.2,-5.36,-5.1,-5.1,-2.5,0,2.5,5.1,5.1,5.36,7.2,9.2,13.2,28], ys=[.18,.18,.18,.18,.18,.18,0,0,0,0,0,.18,.18,.18,.18,.18,.18]; const P=[],I=[]; let z=30; const zs=[]; while(z>-210){ zs.push(z); z-=z>-60?2:5; }
  zs.forEach((z,j)=>xs.forEach((x,i)=>{ P.push(x,ys[i],z); if(j&&i){ const n=xs.length,a=j*n+i; I.push(a,a-1,a-n,a-1,a-n-1,a-n); } })); R.gvao=gl.createVertexArray(); gl.bindVertexArray(R.gvao); vbuf(new Float32Array(P)); attr(0,3,gl.FLOAT,false,0,0); const ib=gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW); R.gn=I.length; gl.bindVertexArray(null); }
function buildParticles(){ R.pvao=gl.createVertexArray(); gl.bindVertexArray(R.pvao); vbuf(new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1])); attr(0,2,gl.FLOAT,false,0,0); R.pbuf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,R.pbuf); for(let i=0;i<3;i++) attr(1+i,4,gl.FLOAT,false,48,i*16,1); gl.bindVertexArray(null);
  R.ptex=canvasTex(512,512,(g)=>{ const cell=(k,f)=>{ g.save(); g.beginPath(); g.rect((k%4)*128,(k>>2)*128,128,128); g.clip(); g.translate((k%4)*128+64,(k>>2)*128+64); f(); g.restore(); }; const rad=(s,r=62)=>{ const q=g.createRadialGradient(0,0,0,0,0,r); s.forEach(([o,a])=>q.addColorStop(o,`rgba(255,255,255,${a})`)); g.fillStyle=q; g.fillRect(-64,-64,128,128); };
    cell(0,()=>rad([[0,1],[.15,.62],[.4,.2],[.7,.05],[1,0]])); // ışık / gölge
    cell(1,()=>{ rad([[0,1],[.12,.5],[.3,.08],[1,0]]); g.fillStyle='#fff'; for(let i=0;i<4;i++){ g.rotate(Math.PI/2); g.beginPath(); g.moveTo(-3.5,0); g.lineTo(0,-60); g.lineTo(3.5,0); g.fill(); } }); // parıltı
    cell(2,()=>{ g.fillStyle='#fff'; for(const a of [-1.15,-.55,0,.55,1.15]){ g.save(); g.rotate(a); g.beginPath(); g.moveTo(0,20); g.quadraticCurveTo(-17,-12,0,-52+Math.abs(a)*14); g.quadraticCurveTo(17,-12,0,20); g.fill(); g.restore(); } g.fillRect(-2,10,4,38); }); // çınar yaprağı
    cell(3,()=>{ g.strokeStyle='#fff'; g.lineWidth=7; g.beginPath(); g.arc(0,0,50,0,7); g.stroke(); }); // halka
    cell(4,()=>{ for(let i=0;i<14;i++){ const a=i*2.4,r=i*2.3; const q=g.createRadialGradient(Math.cos(a)*r,Math.sin(a)*r,0,Math.cos(a)*r,Math.sin(a)*r,28); q.addColorStop(0,'rgba(255,255,255,.3)'); q.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=q; g.fillRect(-64,-64,128,128); } }); // toz
    cell(5,()=>{ const q=g.createLinearGradient(0,-60,0,60); q.addColorStop(0,'rgba(255,255,255,0)'); q.addColorStop(.7,'rgba(255,255,255,.8)'); q.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=q; g.fillRect(-2.5,-60,5,120); }); // yağmur / çizgi
    cell(6,()=>{ g.fillStyle='#fff'; g.fillRect(-34,-20,68,40); }); // konfeti
    cell(7,()=>{ g.strokeStyle='#fff'; g.lineWidth=9; g.lineCap='round'; g.beginPath(); g.moveTo(-54,-8); g.quadraticCurveTo(-26,-30,0,4); g.quadraticCurveTo(26,-30,54,-8); g.stroke(); }); // martı
    cell(8,()=>{ g.fillStyle='#fff'; g.beginPath(); g.ellipse(0,0,58,58,0,0,7); const q=g.createRadialGradient(0,0,20,0,0,62); q.addColorStop(0,'rgba(255,255,255,1)'); q.addColorStop(.55,'rgba(255,255,255,.75)'); q.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=q; g.fill(); }); // sert gölge
  },{srgb:false,wrap:false}); }

// ---- çizim
function setEnv(u,E){ gl.uniform3fv(u.uSun,E.sun); gl.uniform3fv(u.uSunCol,E.sunCol); gl.uniform3fv(u.uSunV,E.sunV); gl.uniform3fv(u.uZen,E.zen); gl.uniform3fv(u.uHor,E.hor); gl.uniform3fv(u.uGlow,E.glow); gl.uniform3fv(u.uGnd,E.gnd); gl.uniform3fv(u.uFog,E.fog); gl.uniform3fv(u.uCam,E.cam); gl.uniform1f(u.uFogD,E.fogD); gl.uniform1f(u.uWet,E.wet); gl.uniform1f(u.uNight,E.night); gl.uniform1f(u.uT,E.t%1000); gl.uniform1f(u.uScroll,E.scroll); gl.uniform1f(u.uPas,E.pas); gl.uniform1f(u.uLamp,E.lamp); gl.uniform4fv(u.uPL,E.pl); gl.uniform3fv(u.uPC,E.pc); if(u.uBend) gl.uniform2fv(u.uBend,E.bend); bindT(7,R.noise,u.uNoise); }
function bindT(i,t,loc){ if(loc===undefined) return; gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,t); gl.uniform1i(loc,i); }
function setLight(u){ gl.uniformMatrix4fv(u.uSVP,false,R.svp); gl.uniform1f(u.uShOn,1); gl.uniform1f(u.uShT,1.7/R.sh.s); bindT(6,R.sh.t,u.uSh); }
function drawBatches(pass,E,VP){ // pass: 0 ana, 1 yansıma, 2 gölge
  for(const ch of [false,true]){ const pr=pass===2?(ch?R.P.shC:R.P.shM):(ch?R.P.char:R.P.model),u=pr.u; let init=false;
    for(const k in R.batches){ const b=R.batches[k]; if(!b.cnt||!!b.char!==ch) continue; const m=b.m,mt=m.mat; if(pass===2&&mt.shadow===false) continue; if(pass===1&&mt.refl===false) continue;
      if(!init){ init=true; gl.useProgram(pr.p); gl.uniformMatrix4fv(u.uVP,false,VP); if(pass!==2){ setEnv(u,E); setLight(u); gl.uniform1f(u.uMir,pass===1?-1:1); } }
      gl.uniform3fv(u.uLo,m.lo); gl.uniform3fv(u.uHi,m.hi); if(ch){ bindT(5,m.an,u.uAn); gl.uniform1i(u.uNV,m.nv); }
      if(pass!==2){ bindT(0,mt.tex,u.uTex); gl.uniform4f(u.uMat,mt.r,mt.m||0,mt.c||0,mt.b||0); gl.uniform4f(u.uMat2,mt.kind||0,mt.two?1:0,0,0); }
      let bb=b; if(pass===1&&m.far!==b){ // yansımada hafif sürüm
        const fb=m.far; gl.bindVertexArray(fb.vao); gl.bindBuffer(gl.ARRAY_BUFFER,b.buf); instAttrs(ch); gl.drawElementsInstanced(gl.TRIANGLES,fb.n,gl.UNSIGNED_SHORT,0,b.cnt); gl.bindBuffer(gl.ARRAY_BUFFER,fb.buf); instAttrs(ch); R.calls++; R.tris+=fb.n/3*b.cnt; continue; }
      gl.bindVertexArray(bb.vao); gl.drawElementsInstanced(gl.TRIANGLES,b.n,gl.UNSIGNED_SHORT,0,b.cnt); R.calls++; R.tris+=b.n/3*b.cnt; } } }
function full(){ gl.bindVertexArray(R.vao0); gl.drawArrays(gl.TRIANGLES,0,3); }
function invert(m){ const a=m,o=new Float32Array(16); const b00=a[0]*a[5]-a[1]*a[4],b01=a[0]*a[6]-a[2]*a[4],b02=a[0]*a[7]-a[3]*a[4],b03=a[1]*a[6]-a[2]*a[5],b04=a[1]*a[7]-a[3]*a[5],b05=a[2]*a[7]-a[3]*a[6],b06=a[8]*a[13]-a[9]*a[12],b07=a[8]*a[14]-a[10]*a[12],b08=a[8]*a[15]-a[11]*a[12],b09=a[9]*a[14]-a[10]*a[13],b10=a[9]*a[15]-a[11]*a[13],b11=a[10]*a[15]-a[11]*a[14]; const d=1/(b00*b11-b01*b10+b02*b09+b03*b08-b04*b07+b05*b06);
  o[0]=(a[5]*b11-a[6]*b10+a[7]*b09)*d;o[1]=(a[2]*b10-a[1]*b11-a[3]*b09)*d;o[2]=(a[13]*b05-a[14]*b04+a[15]*b03)*d;o[3]=(a[10]*b04-a[9]*b05-a[11]*b03)*d;o[4]=(a[6]*b08-a[4]*b11-a[7]*b07)*d;o[5]=(a[0]*b11-a[2]*b08+a[3]*b07)*d;o[6]=(a[14]*b02-a[12]*b05-a[15]*b01)*d;o[7]=(a[8]*b05-a[10]*b02+a[11]*b01)*d;o[8]=(a[4]*b10-a[5]*b08+a[7]*b06)*d;o[9]=(a[1]*b08-a[0]*b10-a[3]*b06)*d;o[10]=(a[12]*b04-a[13]*b02+a[15]*b00)*d;o[11]=(a[9]*b02-a[8]*b04-a[11]*b00)*d;o[12]=(a[5]*b07-a[4]*b09-a[6]*b06)*d;o[13]=(a[0]*b09-a[1]*b07+a[2]*b06)*d;o[14]=(a[13]*b01-a[12]*b03-a[14]*b00)*d;o[15]=(a[8]*b03-a[9]*b01+a[10]*b00)*d; return o; }
function shadowMatrix(E){ const L=E.sun; const V=M4.look([L[0]*60,L[1]*60,L[2]*60-25],[0,0,-25],[0,1,0]); let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9]; for(const x of [-10,10]) for(const y of [0,8]) for(const z of [7,-62]){ const p=[V[0]*x+V[4]*y+V[8]*z+V[12],V[1]*x+V[5]*y+V[9]*z+V[13],V[2]*x+V[6]*y+V[10]*z+V[14]]; for(let i=0;i<3;i++){ a[i]=Math.min(a[i],p[i]); b[i]=Math.max(b[i],p[i]); } }
  // dünya kayarken gölge titremesin: doku ızgarasına oturt
  const sx=(b[0]-a[0])/R.sh.s, sy=(b[1]-a[1])/R.sh.s; const mx=V[8]*E.scroll, my=V[9]*E.scroll; const fx=((mx%sx)+sx)%sx, fy=((my%sy)+sy)%sy;
  return M4.mul(M4.ortho(a[0]+fx,b[0]+fx,a[1]+fy,b[1]+fy,-b[2]-60,-a[2]+20),V); }
R.render = function(E,view){ // view: eye,at,fov,roll
  R.resize(); R.tris=R.calls=0; const {w,h}=R; const V=M4.look(view.eye,view.at,[Math.sin(view.roll||0),Math.cos(view.roll||0),0]); const VP=M4.mul(M4.persp(view.fov,w/h,.25,320),V); E.cam=view.eye; R.VP=VP; const inv=invert(VP);
  for(const k in R.batches){ const b=R.batches[k]; if(b.cnt){ gl.bindBuffer(gl.ARRAY_BUFFER,b.buf); gl.bufferData(gl.ARRAY_BUFFER,b.arr.subarray(0,b.cnt*b.st),gl.DYNAMIC_DRAW); } }
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
  // gölge
  R.svp=shadowMatrix(E); gl.bindFramebuffer(gl.FRAMEBUFFER,R.sh.fb); gl.viewport(0,0,R.sh.s,R.sh.s); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5,3); gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D,null); drawBatches(2,E,R.svp); gl.disable(gl.POLYGON_OFFSET_FILL);
  const sky=mir=>{ const u=R.P.sky.u; gl.useProgram(R.P.sky.p); setEnv(u,E); gl.uniformMatrix4fv(u.uInv,false,inv); gl.uniform1f(u.uMir,mir); gl.uniform1f(u.uStar,E.star); bindT(0,R.line,u.uLine); full(); };
  // yansıma
  if(R.ref){ gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D,null); gl.bindFramebuffer(gl.FRAMEBUFFER,R.ref.fb); gl.viewport(0,0,R.ref.w,R.ref.h); gl.clear(gl.DEPTH_BUFFER_BIT); drawBatches(1,E,VP); sky(-1); drawParts(R.glows,VP,V,E,true); gl.invalidateFramebuffer(gl.FRAMEBUFFER,[gl.DEPTH_ATTACHMENT]); gl.bindTexture(gl.TEXTURE_2D,R.ref.t); gl.generateMipmap(gl.TEXTURE_2D); }
  // ana sahne
  gl.bindFramebuffer(gl.FRAMEBUFFER,R.ms.fb); gl.viewport(0,0,w,h); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT); drawBatches(0,E,VP);
  { const u=R.P.gnd.u; gl.useProgram(R.P.gnd.p); gl.uniformMatrix4fv(u.uVP,false,VP); setEnv(u,E); setLight(u); bindT(0,R.road,u.uRd); bindT(1,R.roadN,u.uRdN); bindT(2,R.walk,u.uWk); bindT(3,R.walkN,u.uWkN); bindT(4,R.ref?R.ref.t:R.white,u.uRef); gl.uniform1f(u.uRefOn,R.ref?1:0); gl.bindVertexArray(R.gvao); gl.drawElements(gl.TRIANGLES,R.gn,gl.UNSIGNED_SHORT,0); }
  sky(1); drawParts(R.decals,VP,V,E); drawParts(R.parts,VP,V,E); drawParts(R.glows,VP,V,E);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,R.ms.fb); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,R.scene.fb); gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT,gl.NEAREST); gl.bindFramebuffer(gl.FRAMEBUFFER,R.ms.fb); gl.invalidateFramebuffer(gl.FRAMEBUFFER,[gl.COLOR_ATTACHMENT0,gl.DEPTH_ATTACHMENT]);
  // bloom
  gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.BLEND); const n=R.bl.length; let src=R.scene; { const u=R.P.down.u; gl.useProgram(R.P.down.p); for(let i=0;i<n;i++){ const d=R.bl[i]; gl.bindFramebuffer(gl.FRAMEBUFFER,d.fb); gl.viewport(0,0,d.w,d.h); bindT(0,src.t,u.uA); gl.uniform2f(u.uPx,1/src.w,1/src.h); gl.uniform1f(u.uFirst,i?0:1); full(); src=d; } }
  { const u=R.P.up.u; gl.useProgram(R.P.up.p); let up=R.bl[n-1]; for(let i=n-2;i>=0;i--){ const d=R.bu[i]; gl.bindFramebuffer(gl.FRAMEBUFFER,d.fb); gl.viewport(0,0,d.w,d.h); gl.disable(gl.BLEND); bindT(0,R.bl[i].t,u.uA); gl.uniform2f(u.uPx,.5/d.w,.5/d.h); gl.uniform1f(u.uK,.5); full(); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE); bindT(0,up.t,u.uA); gl.uniform2f(u.uPx,1/up.w,1/up.h); gl.uniform1f(u.uK,.85); full(); up=d; } gl.disable(gl.BLEND); R.bout=up; }
  // güneş huzmeleri
  const S=[E.sunV[0]*200+view.eye[0],E.sunV[1]*200+view.eye[1]-2,E.sunV[2]*200+view.eye[2],1]; const cw=VP[3]*S[0]+VP[7]*S[1]+VP[11]*S[2]+VP[15]; const sp=[(VP[0]*S[0]+VP[4]*S[1]+VP[8]*S[2]+VP[12])/cw*.5+.5,(VP[1]*S[0]+VP[5]*S[1]+VP[9]*S[2]+VP[13])/cw*.5+.5]; const rayK=cw>0?E.ray*clamp(1.6-Math.max(Math.abs(sp[0]-.5),Math.abs(sp[1]-.5)),0,1):0;
  gl.bindFramebuffer(gl.FRAMEBUFFER,R.ray.fb); gl.viewport(0,0,R.ray.w,R.ray.h); if(rayK>.01){ const u=R.P.ray.u; gl.useProgram(R.P.ray.p); bindT(0,R.bl[1].t,u.uA); gl.uniform2fv(u.uSP,sp); full(); }
  // son işlem
  gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.viewport(0,0,w,h); { const u=R.P.post.u; gl.useProgram(R.P.post.p); bindT(0,R.scene.t,u.uA); bindT(1,R.bout.t,u.uB); bindT(2,R.ray.t,u.uC); gl.uniform1f(u.uExp,E.exp); gl.uniform1f(u.uSpd,E.speedFx||0); gl.uniform1f(u.uT2,E.t%10); gl.uniform1f(u.uRay,rayK); gl.uniform1f(u.uHurt,E.hurt||0); { const h=rahat()?1:0; gl.uniform1f(u.uRah,h); gl.uniform1f(u.uSat,E.sat*(1-.1*h)); gl.uniform1f(u.uBl,(E.bloom||.5)*(1-.4*h)); } gl.uniform3fv(u.uLift,E.lift); gl.uniform3fv(u.uGain,E.gain); gl.uniform2f(u.uRes,w,h); full(); }
  gl.bindVertexArray(null);
};
let PBUF=new Float32Array(8192); R.glows=[];
function drawParts(a,VP,V,E,mir){ if(!a.length) return; const u=R.P.part.u; gl.useProgram(R.P.part.p); gl.uniformMatrix4fv(u.uVP,false,VP); gl.uniform2fv(u.uBend,E.bend); gl.uniform3f(u.uRt,V[0],V[4],V[8]); gl.uniform3f(u.uUp,V[1],V[5],V[9]); bindT(0,R.ptex,u.uTex); const f=PBUF.length<a.length?(PBUF=new Float32Array(a.length*2)):PBUF; for(let i=0;i<a.length;i++) f[i]=a[i]; if(mir) for(let i=1;i<a.length;i+=12) f[i]=-f[i]; gl.bindVertexArray(R.pvao); gl.bindBuffer(gl.ARRAY_BUFFER,R.pbuf); gl.bufferData(gl.ARRAY_BUFFER,f.subarray(0,a.length),gl.DYNAMIC_DRAW); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2,-4); gl.drawArraysInstanced(gl.TRIANGLES,0,6,a.length/12); gl.disable(gl.POLYGON_OFFSET_FILL); gl.depthMask(true); gl.disable(gl.BLEND); }

// ilk kez görünen her model oyunda takılma yapmasın: açılışta hepsini bir kez çiz
R.warm = function(E){ const v={eye:[0,3,8],at:[0,1,-6],fov:1,roll:0}; R.begin(); for(const k in R.mesh){ const m=R.mesh[k], ch=m.near.char; for(const far of [false,true]) R.add(k,trs(0,1,-6,0,.02),ONE,ZERO,far,ch?[0,0,0,0,0,0,0,0]:null); } R.decal(0,-6,1,1,.5); R.glow(0,1,-6,1,1,1,1); R.parts.length=0; R.parts.push(0,1,-6,.1,1,1,1,1,0,1,0,0); for(let i=0;i<2;i++) R.render(E,v); R.begin(); };
