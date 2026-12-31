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
uniform vec3 uSun,uSunCol,uSunV,uZen,uHor,uGlow,uGnd,uFog,uCam; uniform vec2 uYon; uniform float uKan; uniform vec4 uLm[6]; float gH=1.; uniform float uFogD,uNem,uWet,uNight,uT,uScroll,uPas,uLamp;
uniform vec4 uPL[5]; uniform vec3 uPC[5]; uniform int uPn; uniform sampler2D uNoise;
vec3 skyBase(vec3 d){ float h=max(d.y,0.); vec3 c=mix(uHor,uZen,1.-exp(-h*3.2))+vec3(.050,.035,.026)*uNight*uLamp*exp(-h*6.5); float s=max(dot(d,uSunV),0.);
  return c+uGlow*(pow(s,5.)*.35+pow(s,28.)*.55+pow(s,300.)*1.2); }
float gYum=0.; // hazır PBR araçta sert pencere deseni yerine yumuşak yansıma
vec3 envRefl(vec3 d,float r){ r=max(r,gYum);
  vec3 dd=normalize(vec3(d.x,abs(d.y)*.9+.04,d.z)); vec3 c=mix(uHor,uZen,1.-exp(-dd.y*3.2)); float s=max(dot(dd,uSunV),0.);
  c+=uGlow*(pow(s,mix(14.,4.,r))*.6+pow(s,mix(240.,20.,r))*mix(2.2,.2,r));
  float dx=dd.x*uYon.y+dd.z*uYon.x; float sl=dd.y/(abs(dx)+.06); float can=uKan*smoothstep(1.9+r,1.2-r*.6,sl)*smoothstep(.05,.35,abs(dx));
  vec3 wall=uGnd*1.3+uHor*.16; float w=step(.45,fract(sl*3.))*step(.4,fract(dd.z*5.)); wall+=vec3(1.,.62,.28)*uNight*w*(1.-r)*1.2*step(gYum,.1);
  c=mix(c,wall,can*.85); c=mix(c,vec3(1.,.8,.55)*1.1,uPas*.8); return mix(c,uGnd,smoothstep(.05,-.25,d.y)*.75); }
vec3 fogIt(vec3 c,vec3 wp,out float f){ vec3 v=wp-uCam; float D=length(v); v/=D; f=1.-exp(-pow(D*uFogD,1.55)); f=min(f,1.);
  // hafif nem pusu: yere yakın, uzaklıkla artar, en çok yarı örtme; sokak ışığını taşır
  if(uNem>0.){ float ya=exp(-max(wp.y-uCam.y+2.,0.)*.040); c=mix(c,uFog*1.10+vec3(.060,.043,.030)*uLamp*uNight*(.35+.65*ya),min(1.-exp(-max(D-9.,0.)*uNem),.46)*(.35+.65*ya)); }
  float s=max(dot(v,uSunV),0.); return mix(c,uFog+uGlow*(pow(s,6.)*.32+pow(s,40.)*.3),f); }`;
const GL_LIGHT = `
uniform highp sampler2DShadow uSh,uSh2; uniform mat4 uSVP,uSVP2; uniform float uShOn,uShT2;
// uzak gölge: 150 m yarıçaplı ikinci harita. Yakın haritanın kenarında devralır, böylece gölgeler yolda sonradan belirmez.
float golgeUzak(vec3 wp){ vec3 p=(uSVP2*vec4(wp,1.)).xyz*.5+.5; if(p.x<.004||p.x>.996||p.y<.004||p.y>.996||p.z>1.) return 1.; p.z-=.0016; float a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)*6.283; vec2 r=vec2(cos(a),sin(a))*uShT2; float s=(texture(uSh2,p+vec3(r,0))+texture(uSh2,p-vec3(r,0)))*.5; return mix(s,1.,smoothstep(.3,.5,max(abs(p.x-.5),abs(p.y-.5)))); }
const float uShine=24.; float shadow(vec3 wp,vec3 n){ if(uShOn<.5) return 1.; vec4 q=uSVP*vec4(wp+n*.07,1.); vec3 p=q.xyz*.5+.5; float ek=smoothstep(.36,.49,max(abs(p.x-.5),abs(p.y-.5))), uz=1.; if(ek>0.) uz=golgeUzak(wp+n*.9); if(ek>=1.||p.z>1.) return uz;
  p.z-=.0009; float a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)*6.283; vec2 r=vec2(cos(a),sin(a))*${'uShT'}; vec2 q2=vec2(-r.y,r.x); float s=0.; if(dot(wp-uCam,wp-uCam)>800.){ s=(texture(uSh,p+vec3(r*.6,0))+texture(uSh,p-vec3(r*.6,0)))*.5; return mix(s,uz,ek); }
  s+=texture(uSh,p+vec3(r*.5,0)); s+=texture(uSh,p-vec3(r*1.1,0)); s+=texture(uSh,p+vec3(q2*.8,0)); s+=texture(uSh,p-vec3(q2*1.4,0)); s+=texture(uSh,p+vec3((r+q2)*1.1,0)); s+=texture(uSh,p-vec3((r-q2)*.9,0));
  s/=6.; return mix(s,uz,ek); }
vec3 spot(vec3 L,vec3 col,float rad,vec3 n,vec3 v,vec3 alb,float rough,float spec){ float d=length(L); if(d>rad) return vec3(0.); L/=d; float at=pow(1.-d/rad,2.);
  float nl=max(dot(n,L),0.); vec3 h=normalize(L+v); float e=mix(220.,6.,rough); spec*=mix(1.,.15,smoothstep(.45,.72,rough)); return col*at*(alb*nl+spec*nl*pow(max(dot(n,h),0.),e)*(e+2.)*.06); }
// oyuncunun iki farı: her lamba kendi yerinden, kendi yönünde aydınlatır. uFP: lamba yeri + güç, uFD: ileri yön + uzun far (0..1)
uniform vec4 uFP[2]; uniform vec4 uFD;
vec3 farlar(vec3 wp,vec3 n,vec3 alb){ if(uFP[0].w<=0.) return vec3(0.); vec3 f=uFD.xyz, r=normalize(vec3(-f.z,0.,f.x)); float t=0.; for(int i=0;i<2;i++){ vec3 d=wp-uFP[i].xyz; float a=dot(d,f); if(a<.10||a>130.) continue; float h=dot(d,r)/(a+.10)-(i==0?-.085:.085), c=(d.y-f.y*a)/(a+.10);
  float nl=dot(n,-d/length(d)); if(nl<=-.01) continue; nl=min(nl*1.4+.26,1.);
  float kis=(1.15*exp(-h*h*110.)+.30*exp(-h*h*12.))*smoothstep(.012,-.035,c)*smoothstep(60.,18.,a)/(1.+a*a*.0065);
  float uz=uFD.w>0.?uFD.w*(.72*exp(-h*h*70.)+.3*exp(-h*h*9.))*smoothstep(.17,.03,c)*smoothstep(130.,55.,a)/(1.+a*a*.0011):0.; t+=(kis+uz)*nl*smoothstep(.1,1.1,a); }
  return alb*vec3(1.,.93,.80)*uFP[0].w*t; }
vec3 lamps(vec3 wp,vec3 n,vec3 v,vec3 alb,float rough,float spec){ vec3 c=vec3(0.); if(uLamp>.01) for(int i=0;i<6;i++) if(uLm[i].w>0.) c+=spot(uLm[i].xyz-wp,vec3(1.,.62,.3)*5.*uLamp*uLm[i].w,15.5,n,v,alb,rough,spec);
  for(int i=0;i<uPn;i++) c+=spot(uPL[i].xyz-wp,uPC[i],uPL[i].w,n,v,alb,rough,spec); return c+farlar(wp,n,alb); }
// araçlara yansıyan sokak: ışın iki yandaki cephe hattına uzatılır; pencereler ve lambalar dünyaya bağlıdır, araç ilerledikçe kaporta üstünde kayar
float gKat=0.; float yh(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); }
vec3 sehirYan(vec3 d,vec3 wp,float ru){ if(uNight<.05) return vec3(0.); float L=d.x*uYon.y+d.z*uYon.x, A=d.x*uYon.x-d.z*uYon.y, sg=sign(L), al=max(abs(L),.05), wl=((wp.x-uCam.x)*uYon.y+(wp.z-uCam.z)*uYon.x)*sg, s0=wp.x*uYon.x-wp.z*uYon.y, y0=max(gH,.1);
  float t=(15.-wl)/al, y=y0+d.y*t, s=s0+A*t, bl=ru*.9+t*.006, k=smoothstep(.10,.55,bl); vec2 q=vec2(s/3.4,y/3.1), c=floor(q), f=fract(q); float o=.05+bl*.5; vec2 w=smoothstep(vec2(.16-o),vec2(.16+o),f)*smoothstep(vec2(.84+o),vec2(.84-o),f); float on=step(.66,yh(c+sg*7.));
  float u=mix(w.x*w.y*on,.20,k)*smoothstep(1.,4.,y)*smoothstep(26.,18.,y); vec3 r=mix(vec3(1.,.66,.34),vec3(.95,.86,.72),yh(c*1.7+3.))*u*1.5; r+=vec3(1.,.74,.46)*.75*smoothstep(.3,1.,y)*smoothstep(3.6,2.6,y)*mix(.35+.65*step(.4,yh(vec2(c.x,sg))),.6,k); r*=uKan*smoothstep(130.,40.,t);
  float t2=max(5.6-wl,.6)/al, y2=y0+d.y*t2, s2=s0+A*t2, ds=mod(s2+13.5,27.)-13.5, g=.42+ru*ru*7.+t2*t2*.0006; r+=vec3(1.,.68,.38)*uLamp*2.2*exp(-(ds*ds*.6+(y2-7.4)*(y2-7.4))/g)*(.20/(g+.04))*smoothstep(60.,25.,t2); return r*uNight; }
vec3 shade(vec3 alb,float rough,float metal,float coat,vec3 n,vec3 wp,vec3 v,float ao,float sh){
  float nl=max(dot(n,uSun),0.); sh*=smoothstep(0.,.16,nl); float nv=max(dot(n,v),.02); vec3 h=normalize(uSun+v); float nh=max(dot(n,h),0.),vh=max(dot(v,h),0.);
  vec3 f0=mix(vec3(.04),alb,metal); float a=max(rough*rough,.03),a2=a*a; float dd=nh*nh*(a2-1.)+1.; float D=a2/(3.1416*dd*dd); float k=a*.5; float G=.25/((nl*(1.-k)+k)*(nv*(1.-k)+k));
  vec3 F=f0+(1.-f0)*pow(1.-vh,5.); vec3 dif=alb*(1.-metal);
  vec3 c=(dif*.95+min(D,uShine)*G*F)*uSunCol*nl*sh;
  float up=n.y*.5+.5; float can=mix(.55,1.,smoothstep(0.,14.,gH)); vec3 amb=mix(uGnd,mix(uHor,uZen*1.25,.55)*can,up)*1.3;
  amb+=uHor*.35*max(n.z*uYon.y-n.x*uYon.x,0.); c+=dif*amb*ao;
  vec3 r=reflect(-v,n); vec3 Fe=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-nv,5.); c+=envRefl(r,rough)*Fe*mix(ao,1.,.25);
  if(gKat>0.){ // vernikli boya: altta metalik kat, üstte ince pürüzlü saydam kat. ior 1,5, yani dik bakışta 0,04 yansıtma
    float fc=.04+.96*pow(1.-nv,5.); fc=min(fc,.72)*coat; c=c*(1.-fc)+(envRefl(r,.12)*mix(ao,1.,.2)+sehirYan(r,wp,.17)*ao)*fc*(1.+gKat*.6); c+=sehirYan(r,wp,1.)*(f0*.5+.01)*ao; float a3=.0196, d3=nh*nh*(a3*a3-1.)+1.; c+=uSunCol*nl*sh*coat*min(a3*a3/(3.1416*d3*d3),9.)*.04*(1.+24.*pow(1.-vh,5.)); }
  else if(coat>0.){ float fc=.04+.96*pow(1.-nv,5.); c=mix(c,envRefl(r,.03),fc*coat*ao); float cd=pow(nh,700.); c+=uSunCol*cd*sh*coat*1.5; }
  float rim=pow(1.-nv,3.)*max(dot(-v,uSunV),0.); c+=dif*uGlow*rim*1.1*ao+uGlow*rim*.05*ao;
  c+=gKat>0.?lamps(wp,n,v,dif+metal*alb*.40,max(rough,.26),gKat>.01?.12+.07*coat:.03+.22*metal):lamps(wp,n,v,dif+metal*alb*.3,rough,mix(.25,1.,metal)); return c; }`;
const H = '#version 300 es\nprecision highp float; precision highp int;\n';
const VS_INST = `layout(location=0) in vec3 aP; layout(location=1) in vec2 aUV; layout(location=2) in vec3 aN; layout(location=3) in float aAO;
layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 iT; layout(location=8) in vec4 iP;
layout(location=12) in float iH; out float vH,vS2;
uniform mat4 uVP; uniform vec3 uLo,uHi; uniform float uMir,uRz,uT; out vec2 vUV; out vec3 vW,vN,vL; out float vAO; out vec4 vT,vP;
#ifdef CHAR
layout(location=9) in uint aMap; layout(location=10) in vec4 iA; layout(location=11) in vec4 iB; uniform highp usampler2D uAn; uniform int uNV;
void fr(float f,out vec3 p,out vec3 n){ int i=int(f)*uNV+int(aMap); uvec4 q=texelFetch(uAn,ivec2(i&2047,i>>11),0); p=uLo+vec3(q.xyz)/65535.*(uHi-uLo);
  vec2 e=vec2(float(q.w&255u),float(q.w>>8))/127.5-1.; n=vec3(e,1.-abs(e.x)-abs(e.y)); if(n.z<0.) n.xy=(1.-abs(n.yx))*vec2(n.x>=0.?1.:-1.,n.y>=0.?1.:-1.); n=normalize(n); }
void body(out vec3 p,out vec3 n){ vec3 a,b,na,nb; fr(iA.x,a,na); fr(iA.y,b,nb); p=mix(a,b,iA.z); n=mix(na,nb,iA.z); if(iA.w>.001){ fr(iB.x,a,na); fr(iB.y,b,nb); p=mix(p,mix(a,b,iB.z),iA.w); n=mix(n,mix(na,nb,iB.z),iA.w); } }
#else
void body(out vec3 p,out vec3 n){ p=uLo+(aP*.5+.5)*(uHi-uLo); n=aN; }
#endif
void main(){ vec3 p,n; body(p,n); vec4 q=vec4(p,1.); vL=p; vW=vec3(dot(i0,q),dot(i1,q),dot(i2,q)); vN=vec3(dot(i0.xyz,n),dot(i1.xyz,n),dot(i2.xyz,n));
#ifndef CHAR
 if(uRz>0.){ float hh=max(vW.y-iH,0.),f=uT*1.1+i0.w*.13+i2.w*.17; vec2 d=vec2(sin(f)+.45*sin(f*2.3+hh*.5),cos(f*.83)+.4*sin(f*2.9)); vW.xz+=d*uRz*min(hh*hh,90.)*.00085+uRz*.014*smoothstep(2.,4.,hh)*vec2(sin(uT*4.7+vW.x*2.1+vW.y*1.7),cos(uT*5.3+vW.z*2.3)); }
#endif
 vUV=aUV; vAO=aAO; vT=iT; vP=iP;
#ifdef SHADOW
  gl_Position=uVP*vec4(vW,1.);
#else
  gl_Position=uVP*vec4(vW.x,uMir<0.?2.*iH-vW.y:vW.y,vW.z,1.);
#endif
 vH=iH; vS2=0.;
#ifdef CHAR
 vS2=iB.w;
#endif
}`;
const FS_MODEL = `in vec2 vUV; in vec3 vW,vN,vL; in float vAO,vH,vS2; in vec4 vT,vP; uniform sampler2D uTex; uniform vec4 uMat; uniform vec4 uMat2; uniform float uMir; out vec4 o;
uniform float uShT; uniform sampler2D uNt,uMr,uSn,uKt; uniform vec4 uSs; uniform float uGeA; uniform vec4 uMat3; uniform vec3 uBc; ${GL_ENV}${GL_LIGHT}
float lum(vec3 c){ return dot(c,vec3(.3,.59,.11)); }
#ifndef CHAR
uniform vec3 uLo,uHi; uniform sampler2D uYp;
#endif
void main(){ gH=vW.y-vH; if(uMir<0.&&gH<.0) discard;
#ifndef CHAR
  if(vT.a<.999){ float dn=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); if(vT.a>=0.?dn>=vT.a:dn<-vT.a) discard; } // LOD geçişi: iki model aynı pikseli paylaşmaz
#else
  if(vS2>.001&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=1.-vS2) discard;
#endif

  vec4 t=texture(uTex,vUV); vec3 alb=t.rgb; vec3 n=normalize(vN); vec3 v=normalize(uCam-vW); float rough=uMat.x,metal=uMat.y,coat=uMat.z,ao=vAO; vec3 em=vec3(0.);
  if(uMat2.y>.5&&dot(n,v)<0.) n=-n;
  float D=length(uCam-vW);
#ifndef CHAR
  if(uMat2.x==5.&&alb.g>alb.r*1.04){ vec3 an=abs(normalize(vN)),lp=vL/(uHi.y-uLo.y)*4.4; vec2 yq=an.x>an.y&&an.x>an.z?lp.zy:an.y>an.z?lp.xz:lp.xy; vec3 yp=texture(uYp,yq).rgb; if(yp.r<mix(.74,.34,smoothstep(.08,.55,abs(dot(n,v))))) discard; // yaprak öbeği: kenarda seyrek, ortada dolu
    alb*=(.42+1.0*yp.g)*(1.-.22*yp.b); alb=mix(alb,alb*vec3(1.25,1.05,.55),smoothstep(.6,.95,yp.g)*.35); n=normalize(n+vec3(yp.g-.55,yp.b*.5,.5-yp.g)*.55*(1.-smoothstep(20.,60.,D))); }
#endif
  vec3 cs=sqrt(alb); float L=lum(cs);
#ifdef BUMP
  { vec3 dx=dFdx(vW),dy=dFdy(vW); float k=uMat.w*(1.-smoothstep(18.,45.,D)); vec3 r1=cross(dy,n),r2=cross(n,dx); float det=dot(dx,r1); vec3 g=sign(det)*(dFdx(L)*r1+dFdy(L)*r2); vec3 m=abs(det)*n-g*k; if(dot(m,m)>1e-14) n=normalize(m); }
#endif
  float mx=max(cs.r,max(cs.g,cs.b)),mn=min(cs.r,min(cs.g,cs.b)),sat=(mx-mn)/(mx+.001);
#ifdef CHAR
  ao=.62+.38*smoothstep(-.6,.6,n.y+.35); float cloth=(1.-smoothstep(.22,.42,sat))*(1.-smoothstep(.34,.46,L))*step(vAO,.84); float shirt=smoothstep(.45,.53,vAO);
  vec3 tt=mix(vP.rgb,vT.rgb,shirt); float on=mix(vP.a,vT.a,shirt)*cloth; alb=mix(alb,tt*(.35+L*2.4),min(on,1.)); if(vT.a>1.5){ alb=vT.rgb*(.35+L*1.5); metal=.95; rough=.24; }
  float skin=smoothstep(.2,.35,sat)*step(cs.b,cs.r)*step(vT.a,1.5); rough=mix(rough,.48,skin); em+=alb*skin*uGlow*pow(1.-max(dot(n,v),0.),2.)*.12;
#else
  if(uMat2.x<7.) alb*=vT.rgb;
  if(vP.w>.5&&uMat2.x<7.){ if(vP.w<1.5){ metal=.75; rough=.3; } else { coat=0.; rough=.72; } } // boya: 1 metalik, 2 mat
  if(uMat2.x==7.&&uMat3.z>.5){ // CADDE araç malzemesi: uMr = boya maskesi, pürüz, metal; uKt = temas gölgesi, vernik, lamba
    vec3 q=texture(uMr,vUV).rgb, kt=texture(uKt,vUV).rgb; rough=clamp(q.g,.05,1.); metal=q.b; ao*=kt.r; coat=kt.g; float mk=q.r, nv0=max(dot(n,v),0.); alb=t.rgb; vec3 dx=dFdx(vW),dy=dFdy(vW); vec2 ux=dFdx(vUV),uy=dFdy(vUV); vec3 p1=cross(dy,n),p2=cross(n,dx),tg=p1*ux.x+p2*uy.x,bt=p1*ux.y+p2*uy.y; float mm=max(dot(tg,tg),dot(bt,bt)), iv=mm>1e-20?inversesqrt(mm):0.; vec3 ng=n;
    if(uMat2.z>.5&&iv>0.){ vec3 m=texture(uNt,vUV).xyz*2.-1.; n=normalize(uMir*iv*(tg*m.x-bt*m.y)*(1.-smoothstep(12.,30.,D))+n*m.z); }
    if(uMat3.w>0.){ if(vP.y>.5){ float j=smoothstep(.45,.75,metal); alb=mix(alb,vT.rgb*.8,j); } gKat=.001; }
    else { float hi=max(alb.r,max(alb.g,alb.b)),lo=min(alb.r,min(alb.g,alb.b)); mk=max(mk,smoothstep(.004,.05,alb.b-alb.r)); if(vP.y>.5) alb=mix(alb,vT.rgb*clamp((hi-lo)/uMat3.x,.02,1.1)+lo*.15,mk); else alb*=vT.rgb; gKat=.001;
      if(mk>.02){ gKat=mk; if(vP.w>1.5){ rough=mix(rough,.62,mk); metal*=1.-mk*.8; coat*=1.-mk*.92; } else { float mt=vP.w>.5?1.:.0; metal=mix(metal,mix(.58,.78,mt),mk); rough=mix(rough,mix(rough,.24,mt),mk);
          vec3 hc=floor(vL*720.); float ta=(1.-smoothstep(1.6,6.5,D))*mk, h1=fract(sin(dot(hc,vec3(12.98,78.23,37.72)))*43758.5), h2=fract(h1*91.7); alb*=mix(1.,mix(.36,.86,nv0*nv0),mk)*(1.+(h1-.5)*.13*ta); alb+=alb*ta*step(.955,h1)*pow(max(dot(normalize(ng+.5*(vec3(h2,fract(h2*57.3),fract(h2*23.1))-.5)),v),0.),16.)*(.35+.7*mt); } }
      float ka=smoothstep(.34,.44,coat)*(1.-smoothstep(.56,.66,coat))*(1.-mk); if(ka>0.){ vec3 aL=abs(ng); vec2 kp=(aL.y>aL.x&&aL.y>aL.z?vL.xz:aL.x>aL.z?vL.zy:vL.xy)*95.; float fw=1.-smoothstep(.12,.55,fwidth(kp.x)+fwidth(kp.y)); vec2 kc=floor(kp), kf=fract(kp)-.5; float yn2=step(2.,mod(kc.x+kc.y,4.)); alb*=1.+ka*fw*mix(-.45,.75,yn2)*(1.-1.6*abs(yn2>.5?kf.y:kf.x)); rough=mix(rough,.30,ka); }
      float lb=kt.b; if(lb>.03){ // lamba: dış saydam lens, altta reflektör ve LED şeritleri (bakışa göre kayan derinlik)
        vec2 pv=vec2(dot(tg,v),-dot(bt,v))*iv*uMir/max(nv0,.35); vec2 u2=vUV-pv*.0016; float ic=texture(uKt,u2).b, sr=.62+.38*smoothstep(.25,.75,abs(fract(vL.x*36.)-.5)*2.); bool ark=vL.z>0.; float gc=smoothstep(.12,.45,uNight); vec3 ia=texture(uTex,u2).rgb*.30; if(ark) ia=vec3(max(ia.r,ia.b)*.6,.002,.002); alb=mix(alb,ia,lb); vec3 e=ark?vec3(1.15,.012,.008)*(.02+ic*ic*(mix(.10,.50,gc)*sr+vP.x*3.6))+vec3(.9,.16,.10)*pow(ic,8.)*sr*(.25*gc+vP.x*1.4):vec3(1.,.95,.86)*ic*ic*mix(.10,4.2,gc)*sr; em+=e*smoothstep(.03,.4,lb); coat=max(coat,lb); } }
    gYum=.12;
  } else if(uMat2.x==7.){ // GLB araç: normal, pürüz ve metal dokudan; boya maskesi aynı dokunun kırmızı kanalında
    vec3 q=texture(uMr,vUV).rgb, b0=t.rgb*uBc; rough=clamp(q.g,.12,1.); metal=q.b; float mk=uMat3.w>0.?0.:q.r, hi=max(b0.r,max(b0.g,b0.b)),lo=min(b0.r,min(b0.g,b0.b)); cs=sqrt(b0);
    if(vP.y<.5) alb=b0*vT.rgb; else if(uMat3.w>0.){ float j=smoothstep(.87,.83,length(vL.yz)/uMat3.w); alb=mix(b0,vT.rgb*(.1+lum(cs)*.75),j); metal=mix(metal,.8,j); rough=mix(rough,.32,j); }
    else alb=mix(b0,uMat3.x>0.?vT.rgb*clamp((hi-lo)/uMat3.x,.02,1.35)+lo*.22:vT.rgb*clamp(hi/-uMat3.x,.02,1.3),mk);
    if(vP.w>1.5){ rough=mix(rough,.68,mk); metal*=1.-mk*.7; } else if(vP.w>.5){ rough=mix(rough,.3,mk); metal=mix(metal,1.,mk); alb*=1.+mk*.35; }
    if(uMat2.z>.5){ vec3 m=texture(uNt,vUV).xyz*2.-1., dx=dFdx(vW),dy=dFdy(vW); vec2 ux=dFdx(vUV),uy=dFdy(vUV); vec3 p1=cross(dy,n),p2=cross(n,dx),tg=p1*ux.x+p2*uy.x,bt=p1*ux.y+p2*uy.y; float mm=max(dot(tg,tg),dot(bt,bt)); if(mm>1e-20){ float iv=inversesqrt(mm); n=normalize(uMir*iv*(tg*m.x-bt*m.y)+n*m.z); } }
    coat=max(coat,mk*(vP.w>1.5?0.:.9)); gYum=.3; if(uMat3.w<=0.){ float gc=smoothstep(.12,.45,uNight), kr=smoothstep(.3,.5,cs.r-max(cs.g,cs.b))*step(uMat3.y,vL.z)*(1.-mk); em+=b0*kr*(mix(.4,1.5,gc)+vP.x*6.)+vec3(2.2,.12,.05)*kr*vP.x; float ff=smoothstep(.72,.9,min(cs.r,min(cs.g,cs.b)))*step(vL.z,-uMat3.y)*(1.-mk); em+=b0*ff*mix(.12,5.,gc); }
  } else if(uMat2.x==8.){ // silah: PBR trim dokusu. t.a ışıma, uMr = (boya maskesi, pürüz, metal)
    vec3 q=texture(uMr,vUV).rgb; float gr=dot(vT.rgb,vec3(.3,.5,.2)); alb=mix(t.rgb,t.rgb*mix(vec3(.085,.09,.10),vT.rgb*.75+gr*.10,.62),q.r); rough=clamp(q.g,.12,1.); metal=q.b; coat=q.r*.55; gYum=.22; ao*=ao;
    if(uMat2.z>.5){ vec3 m=texture(uNt,vUV).xyz*2.-1., dx=dFdx(vW),dy=dFdy(vW); vec2 ux=dFdx(vUV),uy=dFdy(vUV); vec3 p1=cross(dy,n),p2=cross(n,dx),tg=p1*ux.x+p2*uy.x,bt=p1*ux.y+p2*uy.y; float mm=max(dot(tg,tg),dot(bt,bt)); if(mm>1e-20){ float iv=inversesqrt(mm); n=normalize(uMir*iv*(tg*m.x-bt*m.y)+n*max(m.z,.2)); } }
    float e=t.a*t.a; em+=(vT.rgb*(t.a*.9+e*2.4)+vec3(1.)*e*e*1.1)*vP.x;
  } else if(uMat2.x==1.){ gYum=.12; gKat=.6; // araç: cam ve lastik
    float gl=(1.-smoothstep(.35,.6,sat))*step(cs.r,cs.b+.02)*smoothstep(.12,.25,L)*(1.-smoothstep(.55,.7,L)); float ty=(1.-smoothstep(.16,.26,L)); rough=mix(rough,.08,gl); alb*=mix(1.,.35,gl); coat=mix(coat,1.,gl); coat*=1.-ty; rough=mix(rough,.75,ty);
  } else if(uMat2.x==2.){ // bina: pencere ışıkları
    float w=(1.-smoothstep(.3,.45,sat))*smoothstep(-.02,.05,cs.b-cs.r*.93)*smoothstep(.2,.32,L)*(1.-smoothstep(.72,.85,L)); vec2 c=floor(vec2(vL.z*.115,vL.y*.0585)); float r=fract(sin(dot(c,vec2(12.98,78.23))+vP.y*37.)*43758.5);
    rough=mix(rough,.12,w); alb*=mix(1.,.6,w); em+=w*step(.42,r)*mix(vec3(1.,.55,.2),vec3(1.,.8,.55),fract(r*7.))*uNight*(1.1+r);
    float sf=smoothstep(26.,20.,vL.y); em+=alb*sf*vec3(1.,.72,.45)*uNight*1.1;
    alb*=mix(vec3(1.),vec3(.6,.62,.68),(1.-smoothstep(0.,2.5,gH))*.35);
  } else if(uMat2.x==3.){ em+=pow(alb,vec3(1.1))*step(.5,vUV.y)*vP.x*mix(.55,1.,uNight); if(vUV.y>.5) alb*=.4; if(vUV.x>.875&&vUV.y<.5){ rough=.25; metal=1.; } }
  else if(uMat2.x==4.) em+=alb*vP.x; else if(uMat2.x==6.){ float fr=pow(1.-max(dot(n,v),0.),1.6); em+=vT.rgb*(fr*2.6+.35)*vP.x; alb*=.4; }
  else if(uMat2.x==5.){ float tr=pow(max(dot(-v,uSunV),0.),3.); em+=alb*vec3(1.1,1.,.3)*uGlow*tr*.35*ao; ao=mix(ao,1.,.15); }
#endif
  float sh=shadow(vW,n); vec3 c=shade(alb,rough,metal,coat,n,vW,v,ao*mix(.45,1.,smoothstep(-.1,.5,gH)),sh)+em;
#ifndef CHAR
  if(uMat2.w>.5&&uGeA>.5){ if(gKat>0.) coat=0.; float is=texture(uSn,(vW.xz-uSs.xy)*uSs.zw).a*1.1; vec3 tn=mix(vec3(1.,.66,.36),vec3(1.,.90,.74),smoothstep(.42,.62,texture(uNoise,vW.xz*.011).b)); { float ys=gKat>0.?.13+.70*pow(max(n.y*.5+.5,0.),2.6):.42+.58*max(n.y,0.)+.20*(1.-abs(n.y)); c+=alb*tn*(is*.62*ys+.03)*uLamp*(1.-metal*.5)*(gKat>0.?ao*ao:1.); } if(coat>0.){ float F=.04+.96*pow(1.-max(dot(n,v),0.),5.); vec3 rr=reflect(-v,n); float lb=smoothstep(.25,.8,rr.y)*smoothstep(.38,.62,texture(uNoise,vW.xz*.05+rr.xz*.35).r); c+=tn*is*F*coat*(.22+lb*.9)*uLamp*.55; } }
  if(vP.z>=0.) c+=vec3(1.,.85,.6)*vP.z; else { float nv=max(dot(n,v),0.); if(vP.z>-1.5){ float fr=pow(1.-nv,2.4); c=mix(c,c*.30+vec3(.40,.17,1.)*(fr*1.9+.035),-vP.z); } else { float fr=pow(1.-nv,2.6), a=fract(atan(vL.x,-vL.z)*.159155-uT*.62), b=exp(-a*9.)+exp(-(1.-a)*40.); c+=vec3(.05,.95,.38)*fr*(.22+2.4*b); } }
#endif
 
  float f; c=fogIt(c,vW,f); o=vec4(min(c,vec3(60.)),f*.6); }`;
const VS_GND = `layout(location=0) in vec3 aP; layout(location=1) in vec4 aT; layout(location=2) in vec4 aR; layout(location=3) in float aK; uniform mat4 uVP; out vec3 vW; out vec4 vS,vT,vR; out float vK; void main(){ vW=aP; vT=aT; vR=aR; vK=aK; vS=uVP*vec4(aP,1.); gl_Position=vS; }`;
// zemin: vT = (yanal m, yol boyunca m, yarım genişlik, yerel yükseklik), vR = (sağ yön x, z, sahil, yarış çizgisi), vK = eğrilik
const FS_GND = `in vec3 vW; in vec4 vS,vT,vR; in float vK; uniform sampler2D uRd,uRdN,uWk,uWkN,uRef,uYr; uniform float uRefOn; out vec4 o; uniform float uShT,uTur,uGe; uniform sampler2D uSn,uKy; uniform vec4 uSs; uniform highp sampler2D uSi,uSg; uniform vec3 uSrt; ${GL_ENV}${GL_LIGHT}
// asfalt yıpranması: r çatlak, g düz kesilmiş yama, b yağ ve lastik izi. 48 m'de bir ayna çevrilir, tekrar okunmaz
vec3 yipra(vec2 p){ vec2 q=vec2(p.x/12.+.5,p.y/48.),dx=dFdx(q),dy=dFdy(q); float t=floor(q.y),r=fract(sin(t*91.7)*4375.5); if(r>.5){ q.x=1.-q.x; dx.x=-dx.x; dy.x=-dy.x; } q.x+=floor(r*8.)*.25; vec3 y=textureGrad(uYr,q,dx,dy).rgb; return y*vec3(1.,1.,1.)*(.70+.55*fract(r*13.)); }
// gerçek harita zemini: sınıf haritasından yol, kaldırım, park, kumsal, saha, ray
void geZemin(vec4 S,float kd,vec3 ns,vec3 n2,inout vec3 alb,inout vec3 nm,inout float rough,inout float h,float bah){ vec2 p=vW.xz; float yol=(S.r*255.-128.)/8.,yes=(S.g*255.-128.)/8.,b=S.b*255.;
  vec2 uv=p/3.2; vec3 kl=texture(uWk,uv).rgb, kn=texture(uWkN,uv).rgb; float ton=smoothstep(.42,.6,ns.b); alb=mix(kl*(.62+ns.g*.5),vec3(.055,.085,.03)*(.6+n2.g),ton*step(yol,-2.6)*bah); nm=vec3(kn.r*2.-1.,1.4,kn.g*2.-1.)*.6; h=.8; rough=.85;
  if(b<96.&&b>42.){ alb=vec3(.42,.35,.23)*(.75+n2.g*.5); nm=vec3((n2.r-.5)*.8,1.,(n2.b-.5)*.8); rough=.97; }
  if(yes>0.){ vec3 g3=texture(uNoise,p*.7).rgb; alb=mix(vec3(.05,.11,.022),vec3(.11,.15,.035),ns.g*.8+g3.r*.35)*(.55+g3.g*.8); nm=vec3((g3.r-.5)*.9,1.,(g3.b-.5)*.9); rough=.95; float yp=abs(texture(uNoise,p*.0042).g-.5); if(yp<.012){ alb=vec3(.30,.27,.23)*(.8+n2.g*.4); rough=.9; } }
  if(b>=104.&&b<170.){ alb=vec3(.16,.145,.13)*(.55+n2.g*.9); nm=vec3((n2.r-.5)*1.6,1.,(n2.b-.5)*1.6); rough=.95; } if(b>200.){ alb=mix(vec3(.05,.17,.13),vec3(.13,.07,.045),step(.52,ns.r))*(.85+n2.g*.3); rough=.8; nm=vec3(0,1,0); }
  if(kd>-13.5&&kd<3.){ float r=-kd; if(r<3.2){ alb=vec3(.27,.25,.23)*(.5+n2.g); nm=vec3((n2.r-.5)*1.7,1.,(n2.b-.5)*1.7); } else if(r<8.2){ vec2 q=fract(p/1.2); alb=vec3(.36,.33,.29)*(.8+ns.g*.35)*mix(.6,1.,step(.03,min(q.x,q.y))); rough=.8; nm=vec3(0,1,0); } else if(r<10.8){ alb=vec3(.045,.10,.17)*(.8+n2.g*.4); alb=mix(alb,vec3(.6),step(abs(r-9.5),.05)); rough=.8; nm=vec3(0,1,0); } }
  if(yol>-2.2&&yes<1.){ alb=kl*(.8+ns.g*.4); nm=vec3(kn.r*2.-1.,1.3,kn.g*2.-1.); h=kn.b; if(yol>-.16){ alb=vec3(.42,.40,.37)*(.8+n2.g*.4); nm=vec3(0,1,0); } }
  // karşı şerit ve yan yollar: yarış yoluyla aynı asfalt, aynı aşınma, aynı çizgi boyası
  if(yol>-.34&&yes<1.){ float s=fract((p.x+p.y)/1.1); alb=vec3(.47,.45,.42)*(.75+n2.g*.5)*mix(.35,1.,smoothstep(0.,.02,min(s,1.-s))); nm=vec3(0,1,0); rough=.8; h=.8; }
  if(yol>0.){ float D=length(uCam-vW); vec2 u2=p/3.9; alb=texture(uRd,u2).rgb*1.02; vec3 t=texture(uRdN,u2).rgb; nm=vec3(t.r*2.-1.,1.9,-(t.g*2.-1.)); h=t.b; rough=.86;
    if(uRefOn>.5){ alb=mix(alb,texture(uRd,u2.yx*.71+vec2(.37,.13)).rgb*1.02,smoothstep(.40,.60,ns.b)); if(D<14.){ float in_=texture(uRd,u2*3.7+.21).g; alb*=mix(1.,.62+1.9*in_*in_*2.2,1.-smoothstep(5.,14.,D)); } alb*=.86+.30*texture(uNoise,p*.0063).g; }
    vec3 yr=yipra(p); float cr=yr.r; alb*=mix(1.,.78,yr.g)*(1.-cr*.62*(1.-smoothstep(30.,85.,D)))*(1.-yr.b*.42); nm.xz*=1.-.45*yr.g; h=mix(h,.15,cr*.8); rough=mix(rough,.58,max(yr.b*.7,yr.g*.25));
    float wear=smoothstep(.30,.52,n2.b+ns.g*.25-.05)*(1.-cr*.75)*(.72+.28*smoothstep(.35,.6,h)), ln=0.;
    if(uSrt.x>.5){ vec4 k=texelFetch(uSi,ivec2((p-uSs.xy)*uSs.zw*uSrt.yz),0)*255.; int j=int(k.r+k.g*256.+.5)-1; if(j>=0&&k.b<.5){ ivec2 q=ivec2((j%512)*2,j/512); vec4 s0=texelFetch(uSg,q,0),s1=texelFetch(uSg,q+ivec2(1,0),0); vec2 e=p-s0.xy; float u=s1.x+dot(e,s0.zw), la=dot(e,vec2(-s0.w,s0.z)), ds=step(fract(u/7.),.48); ln=s1.y>1.5?step(min(abs(la),s1.w>.5&&yol>1.15?abs(abs(la)-2.4):9.),.065)*ds:0.; ln=max(ln,step(abs(la-s1.z),.065)*(s1.y>1.5?1.:ds)*step(.9,yol)); } }
    alb=mix(alb,vec3(.72,.7,.64),ln*wear*.92); float yl2=step(abs(yol-.30),.055); alb=mix(alb,vec3(.68,.42,.05),yl2*wear*.9); rough=mix(rough,.6,max(ln,yl2)*wear); alb*=mix(.8,1.,smoothstep(0.,.8,yol)); } }
void main(){ vec3 v=normalize(uCam-vW); float wz=vT.y,tx=vT.x,hw=vT.z,yl=vT.w,sg=sign(tx),x=abs(tx)<hw?tx*5.1/hw:tx-sg*(hw-5.1),ax=abs(x),D=length(uCam-vW),sah=vR.z; gH=max(yl,0.); vec3 alb,nm; float rough,h,pud=0.; vec3 n0=vec3(0.,1.,0.); vec3 rg=vec3(vR.x,0.,vR.y),bk=vec3(-vR.y,0.,vR.x);
  vec3 ns=texture(uNoise,vec2(tx,wz)*.021).rgb; vec3 n2=texture(uNoise,vec2(tx*.9,wz)*.13).rgb; bool cim=false; vec4 S=vec4(0.); float kd=-60.; if(uGe>.5){ S=texture(uSn,(vW.xz-uSs.xy)*uSs.zw); kd=texture(uKy,(vW.xz-uSs.xy)*uSs.zw).r*90.-30.; }
  if(uPas>.5){ vec2 q=vec2(x,wz)/1.3; vec2 f=fract(q); vec2 e=min(f,1.-f); float g=smoothstep(.006,.016,min(e.x,e.y)); float ch=mod(floor(q.x)+floor(q.y),2.); float vein=smoothstep(.03,.0,abs(n2.g-.5))*.5; alb=mix(vec3(.62,.55,.45),vec3(.09,.07,.07),ch); alb=mix(alb,vec3(.45),vein*.35)*mix(.4,1.,g); rough=.16; nm=vec3(0,1,0); h=1.; pud=.75; }
  else if(sah>1.5){ // arazi
    vec3 a=vec3(.10,.15,.045)*(.7+ns.g*.8),b2=vec3(.21,.20,.185)*(.7+n2.g*.5); float c=smoothstep(.42,.6,ns.b+(sah-2.)*.4); alb=mix(b2,a,c); if(uGe>.5){ float e_=.9; geZemin(S,kd,ns,n2,alb,nm,rough,h,1.); if(kd>-1.) alb=vec3(.16,.14,.11)*(.6+n2.r); } else if(yl<-.5) alb=vec3(.16,.14,.11)*(.6+n2.r); if(uGe<.5){ rough=.93; nm=vec3((n2.r-.5)*.5,1.,(n2.g-.5)*.5); h=.6; } }
  else if(ax<5.1&&yl<.02){ vec2 uv=vec2(tx,wz)/3.9; alb=texture(uRd,uv).rgb*1.02; vec3 t=texture(uRdN,uv).rgb; nm=vec3(t.r*2.-1.,1.9,-(t.g*2.-1.)); h=t.b; rough=.86;
    // yama, çatlak, lastik izi: tekrar etmeyen gürültüden
    if(uRefOn>.5) alb=mix(alb,texture(uRd,uv.yx*.71+vec2(.37,.13)).rgb*1.02,smoothstep(.40,.60,ns.b)); if(D<14.&&uRefOn>.5){ float in_=texture(uRd,uv*3.7+.21).g; alb*=mix(1.,.62+1.9*in_*in_*2.2,1.-smoothstep(5.,14.,D)); } if(uRefOn>.5) alb*=.86+.30*texture(uNoise,vec2(tx*.6,wz)*.0063).g; vec3 yr=yipra(vec2(tx,wz)); alb*=mix(1.,.78,yr.g); nm.xz*=1.-.45*yr.g; float cr=yr.r; alb*=1.-cr*.62*(1.-smoothstep(30.,85.,D)); h=mix(h,.15,cr*.8); alb*=1.-yr.b*.42; rough=mix(rough,.58,max(yr.b*.7,yr.g*.25));
    float vj=clamp(abs(vK)*42.,0.,1.); float iz=(exp(-pow((tx-vR.w-.72)/.17,2.))+exp(-pow((tx-vR.w+.72)/.17,2.)))*(.12+vj*.75)*smoothstep(.3,.6,n2.g+vj*.25); alb*=1.-iz*.55; rough=mix(rough,.6,iz*.5);
    float wear=smoothstep(.30,.52,n2.b+ns.g*.25-.05)*(1.-cr*.75)*(.72+.28*smoothstep(.35,.6,h)); vec3 pt=vec3(.72,.7,.64); float ln=0.; float d=fract(wz/7.); ln=max(ln,step(min(ax,abs(ax-2.4)),.065)*step(d,.48));
    float cw=mod(wz,132.); float inC=step(cw,4.)*step(vj,.3); ln*=1.-inC; ln=max(ln,inC*step(fract((x+5.1)/1.02+.02),.5)); ln=max(ln,step(abs(cw+1.3-132.),.17)*step(ax,4.9)*step(vj,.3));
    float bs=mod(wz+3.,uTur); if(bs<5.4&&bs>4.4){ ln=max(ln,step(mod(floor(tx*1.6)+floor(bs*2.4),2.),.5)*step(ax,4.7)); }
    float yl2=step(abs(ax-4.82),.05); alb=mix(alb,pt,ln*wear*.92); alb=mix(alb,vec3(.68,.42,.05),yl2*wear*.9*(1.-step(.5,vj))); rough=mix(rough,.6,ln*wear);
    float kb=step(4.62,ax)*step(.5,vj); alb=mix(alb,mix(vec3(.62,.60,.56),vec3(.55,.03,.03),step(.5,fract(wz/2.6))),kb*(.6+.4*wear)); // viraj bordürü
    vec2 mh=vec2(tx+1.2,mod(wz+20.,57.)-28.); float mr=length(mh); if(mr<.36){ float p=step(.5,fract(mh.x*9.))*step(.5,fract(mh.y*9.)); alb=vec3(.06)+p*.05; rough=.45; nm=vec3(0,1,0);}
    alb*=mix(.8,1.,smoothstep(5.1,4.4,ax)); float rut=smoothstep(.55,.1,abs(abs(mod(x+4.8,2.4)-1.2)-.72)); pud=smoothstep(.56,.66,ns.g+rut*.03+smoothstep(4.2,5.1,ax)*.06-h*.03+uWet*.13)*step(.02,uWet); }
  else if(ax<5.36){ float s=fract(wz/1.1); alb=vec3(.47,.45,.42)*(.75+n2.g*.5)*mix(.35,1.,smoothstep(0.,.02,min(s,1.-s))); nm=vec3(0,1,0); rough=.8; h=.5; if(yl<.17){ n0=-sg*rg; nm=n0; alb*=.72; } }
  else { float sz=sah*step(0.,x); float bh=sah*step(.5,sah); // sahil tarafı: yürüyüş yolu, bisiklet yolu, çim, taş set, kayalık
    if(bh>.5&&ax>7.7){ if(x>0.&&ax<10.){ alb=vec3(.05,.13,.24)*(.8+n2.g*.5); float ly=step(abs(ax-8.85),.05)*step(fract(wz/3.),.5)+step(abs(ax-7.8),.06)+step(abs(ax-9.9),.06); alb=mix(alb,vec3(.7),min(ly,1.)*.85); nm=vec3(0,1,0); rough=.75; h=.8; }
      else if(x>0.&&ax>11.25){ alb=vec3(.40,.37,.33)*(.55+n2.g*.8); if(yl<-.05) alb*=.62; nm=normalize(vec3((n2.r-.5)*1.5,1.,(n2.b-.5)*1.5)); rough=.85; h=.7; }
      else { cim=true; vec3 g3=texture(uNoise,vec2(tx,wz)*.7).rgb; alb=mix(vec3(.085,.17,.03),vec3(.19,.24,.05),ns.g*.8+g3.r*.35)*(.55+g3.g*.8); nm=vec3((g3.r-.5)*.9,1.,(g3.b-.5)*.9); rough=.95; h=.75; } }
    else { vec2 uv=vec2(wz,tx)/3.2; alb=texture(uWk,uv).rgb*1.02; vec3 t=texture(uWkN,uv).rgb; nm=vec3(-(t.g*2.-1.),1.2,-(t.r*2.-1.)); h=t.b; rough=.78; alb*=.92+ns.g*.6; if(uRefOn>.5) alb*=.82+.36*texture(uNoise,vec2(tx,wz)*.0047).b; alb*=1.-.30*smoothstep(.52,.70,n2.r)*smoothstep(.42,.6,ns.r); rough=mix(.80,.62,smoothstep(.45,.65,n2.g)); pud=smoothstep(.6,.7,ns.g+uWet*.1)*step(.02,uWet)*.8;
      float gu=step(abs(ax-7.15),.22); alb=mix(alb,vec3(.62,.44,.08)*(.6+.4*step(.45,fract(wz*4.))),gu*.75); if(uGe>.5&&(ax>8.6||S.r*255.>132.)) geZemin(S,kd,ns,n2,alb,nm,rough,h,0.); } }
  float nf=1.-smoothstep(12.,55.,D); if(n0.y>.5){ nm.xz*=nf; nm=normalize(nm); } vec3 n=n0.y>.5?normalize(rg*nm.x+vec3(0.,nm.y,0.)+bk*nm.z):n0; float wet=uWet*(sah>1.5?.2:cim?.15:1.-smoothstep(11.2,17.2,ax)); if(uPas>.5) wet=.0;
  alb*=mix(1.,.52,max(wet*.8,pud*.9*step(uPas,.5))); rough=mix(rough,.34,wet*.7); rough=mix(rough,.1,pud);
  vec2 rp=vec2(0.); if(uWet>.75&&uPas<.5){ vec2 g=vec2(tx,wz)*1.6; vec2 id=floor(g); float r=fract(sin(dot(id,vec2(41.3,289.1)))*43758.5); vec2 c=g-id-.5-(vec2(r,fract(r*17.))-.5)*.5; float t=fract(uT*1.4+r); float dd=length(c)-t*.45; rp=normalize(c+1e-4)*sin(dd*50.)*exp(-dd*dd*300.)*(1.-t)*nf; }
  vec3 nw=normalize(mix(n,n0,pud*.96)+(rg*rp.x-bk*rp.y)*.35*max(pud,wet*.5));
  float sh=shadow(vW,n0); float ao=mix(.6,1.,h)*mix(mix(.55,1.,smoothstep(13.4,8.2,ax)),1.,max(min(sah,1.),uGe*step(128.5,S.r*255.))); vec3 c=shade(alb,rough,0.,0.,nw,vW,v,ao,sh);
  float nv=max(dot(nw,v),0.); float F=.025+.975*pow(1.-nv,5.); float amt=F*max(pud,max(wet*.55,.05)); amt=max(amt,uPas*.16);
  if(uRefOn>.5&&n0.y>.5&&!cim&&sah<1.5){ vec2 s=vS.xy/vS.w*.5+.5; s+=vec2(nw.x*uYon.y+nw.z*uYon.x,nw.z*uYon.y-nw.x*uYon.x)*vec2(.05,.09)*(1.-pud*.5); float lod=mix(4.2,.3,max(pud,uPas)); vec3 r=textureLod(uRef,s,lod).rgb; if(pud<.9&&D<26.) r=(r+textureLod(uRef,s+vec2(0.,.02),lod+.6).rgb+textureLod(uRef,s-vec2(0.,.02),lod+.6).rgb)/3.; c=mix(c,r,clamp(amt*1.25,0.,.9)); }
  if(uGe>.5){ float is=S.a*S.a*1.25; vec3 tn=mix(vec3(1.,.66,.36),vec3(1.,.90,.74),smoothstep(.42,.62,texture(uNoise,vW.xz*.011).b)); { float pk=max(alb.r,max(alb.g,alb.b)); c+=alb*tn*is*uLamp*1.7*mix(1.,.50,smoothstep(.34,.66,pk)); } if(n0.y>.5&&uRefOn>.5){ float F2=.03+.6*pow(1.-max(dot(n,v),0.),5.); c+=tn*is*F2*.10*max(step(ax,5.2),step(128.5,S.r*255.)); } }
  float f; c=fogIt(c,vW,f); o=vec4(min(c,vec3(60.)),f*.6); }`;
// ---- Marmara: Gerstner dalgası + kayan gürültü normalleri + Fresnel + güneş yolu + kıyı köpüğü (yaklaşım: three.js Water.js, MIT)
const VS_SU = `layout(location=0) in vec2 aP; uniform mat4 uVP; uniform vec4 uMrk; uniform float uT; out vec3 vW; out float vDk;
void main(){ vec2 p=uMrk.xy+aP; float D=length(aP); float k=1.-smoothstep(60.,170.,D); vec3 w=vec3(p.x,0.,p.y); vDk=0.;
  for(int i=0;i<3;i++){ float fi=float(i); vec2 d=i==0?vec2(-.92,.39):i==1?vec2(-.71,-.70):vec2(-.35,.94); float L=i==0?17.:i==1?9.5:5.2,A=i==0?.17:i==1?.10:.055; float q=6.2832/L,f=q*dot(d,p)+uT*sqrt(9.8*q); w.xz-=d*sin(f)*A*.8*k; w.y+=cos(f)*A*k; vDk+=cos(f)*A*k; }
  vW=w; gl_Position=uVP*vec4(w,1.); }`;
const FS_SU = `in vec3 vW; in float vDk; uniform sampler2D uKiyi; uniform vec4 uKs; uniform vec2 uKo; uniform float uSade,uAda; out vec4 o; ${GL_ENV}
vec2 dal(vec2 p,float s){ float e=.012; float a=texture(uNoise,p).g; return vec2(texture(uNoise,p+vec2(e,0.)).g-a,texture(uNoise,p+vec2(0.,e)).g-a)*s; }
void main(){ vec3 V=uCam-vW; float D=length(V); V/=D; vec2 p=vW.xz; float t=uT; float far=smoothstep(20.,320.,D);
  vec2 g=dal(p*.021+vec2(t*.009,t*.006),2.6)+dal(p*.053-vec2(t*.016,-t*.011),2.); if(uSade<.5) g+=dal(p*.17+vec2(-t*.03,t*.024),1.5)*(1.-far); g*=mix(1.,.42,far);
  vec3 n=normalize(vec3(-g.x,1.,-g.y)); float nv=max(dot(n,V),.02); float F=.02+.98*pow(1.-nv,5.); F=min(F,.86);
  vec3 r=reflect(-V,n); r.y=abs(r.y)+.02; r=normalize(r); vec3 sky=skyBase(r);
  float kd=texture(uKiyi,(p-uKs.xy)*uKs.zw).r*uKo.x-uKo.y; if(kd<.4) discard;
  vec3 dl=max(uZen*.5+uHor*.32+uSunCol*.035,vec3(.004)); vec3 sig=vec3(.05,.34,.36),der=vec3(.012,.075,.16); vec3 su=mix(sig,der,smoothstep(3.,34.,kd))*dl*1.5; su+=vec3(.03,.20,.18)*dl*max(vDk,0.)*2.4*(1.-far); // dalga sırtında ışık geçer
  vec3 c=mix(su,sky,F);
  vec3 L=normalize(vec3(uSunV.x,max(uSunV.y,.05),uSunV.z)); vec3 h=normalize(L+V); float nh=max(dot(n,h),0.); float par=pow(nh,mix(520.,150.,far))*mix(5.,2.4,far); float yol=pow(max(dot(normalize(vec3(r.x,r.y*.35,r.z)),normalize(vec3(L.x,L.y*.35,L.z))),0.),70.); float kir=.35+1.3*smoothstep(.5,.66,texture(uNoise,p*vec2(.11,.11)+t*.02).r);
  c+=uGlow*(par*2.6+yol*1.9*kir);
  float kv=texture(uNoise,p*.09+t*.013).g; float kof=smoothstep(5.5,.6,kd+sin(t*.9+p.y*.12+kv*5.)*1.5+(kv-.5)*4.)*smoothstep(.38,.62,kv+.16); kof+=smoothstep(.2,.3,vDk+(texture(uNoise,p*.31-t*.02).b-.5)*.3)*.32*(1.-far); c=mix(c,(uZen*.7+uHor+uSunCol*.1)*.8,clamp(kof,0.,.85));
  c+=vec3(1.,.62,.3)*uNight*pow(max(1.-nv,0.),3.)*.02*kir; // gece: ufka doğru su, karanlık kıyıdan ayrılacak kadar açılır; ada ışıklarının kısa ve kırık yansıması
  if(uNight>.5){ float gz=pow(max(1.-V.y,0.),14.); c+=(uHor*.42+vec3(.0,.004,.012))*uNight*far*gz; float an=atan(-V.x,V.z); if(uAda>.5&&an<0.) an+=6.28319; if(uAda>.5?an>2.63&&an<3.52&&!(an>3.02&&an<3.10)&&!(an>3.22&&an<3.36):an>.94&&an<2.0){ float cn=an*430.,hr=fract(sin(floor(cn)*127.1)*43758.5), ck=smoothstep(.46,.60,texture(uNoise,vec2(p.x*.020+t*.010,p.y*.055)).g); c+=mix(vec3(1.,.66,.36),vec3(1.,.88,.70),fract(hr*7.))*step(.80,hr)*smoothstep(.5,.15,abs(fract(cn)-.5))*exp(-V.y*42.)*ck*far*.20*uNight; } }
  float f; c=fogIt(c,vW,f); o=vec4(min(c,vec3(40.)),f*.35); }`;
// ---- LOD 3: açılışta 8 yönden çekilen uzak resim modeller (bina, ağaç). Renk + normal saklanır, ışığı ve sisi canlı hesaplanır.
const VS_CEK = `layout(location=0) in vec3 aP; layout(location=1) in vec2 aUV; layout(location=2) in vec3 aN; layout(location=3) in float aAO; uniform vec3 uLo,uHi; uniform vec4 uC; out vec2 vUV; out vec3 vN,vL; out float vAO; void main(){ vec3 p=uLo+(aP*.5+.5)*(uHi-uLo); vL=p; float c=uC.x,s=uC.y; vUV=aUV; vN=aN; vAO=aAO; gl_Position=vec4((p.x*c-p.z*s)/uC.z,(p.y-uLo.y)/uC.w*2.-1.,-(p.x*s+p.z*c)/(uC.z*1.05),1.); }`;
const FS_CEK = `in vec2 vUV; in vec3 vN,vL; in float vAO; uniform sampler2D uTex,uYp; uniform vec3 uLo,uHi; uniform float uYa; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; void main(){ vec3 c=texture(uTex,vUV).rgb; if(uYa>.5&&c.g>c.r*1.04){ vec3 an=abs(normalize(vN)),lp=vL/(uHi.y-uLo.y)*4.4; vec2 q=an.x>an.y&&an.x>an.z?lp.zy:an.y>an.z?lp.xz:lp.xy; vec3 y=texture(uYp,q).rgb; if(y.r<.42) discard; c*=(.42+y.g)*(1.-.22*y.b); } o0=vec4(sqrt(c),1.); o1=vec4(normalize(vN)*.5+.5,vAO); }`;
const VS_IMP = `layout(location=0) in vec2 aQ; layout(location=1) in vec4 i0; layout(location=2) in vec4 i1; layout(location=3) in vec4 i2; layout(location=4) in vec2 i3; uniform mat4 uVP; uniform vec3 uCam; out vec2 vA,vB; out float vM,vF; out vec3 vW,vL; out vec4 vT; out vec2 vY; flat out float vR,vG;
void main(){ vec2 d=uCam.xz-i0.xz; d/=max(length(d),.001); float c=cos(i0.w),s=sin(i0.w); vec2 dl=vec2(d.x*c-d.y*s,d.x*s+d.y*c); float a=atan(dl.x,dl.y)/6.2831853*8.; a=a<0.?a+8.:a; float f=floor(a); vM=smoothstep(.25,.75,a-f); vec2 q=vec2(aQ.x*.5+.5,aQ.y); vec2 u=vec2(.03+q.x*.94,.015+q.y*.97); vA=vec2((mod(f,8.)+u.x)/8.,(i1.z+u.y)/8.); vB=vec2((mod(f+1.,8.)+u.x)/8.,vA.y);
  vW=i0.xyz+vec3(d.y,0.,-d.x)*aQ.x*i1.x+vec3(0.,aQ.y*i1.y,0.); vL=vec3(aQ.x*i1.x,aQ.y,i1.y); vF=i1.w; vT=i2; vY=vec2(c,s); vR=i1.z; vG=i1.x; gl_Position=uVP*vec4(vW,1.); vL.z=i3.x; }`;
const FS_IMP = `in vec2 vA,vB; in float vM,vF; in vec3 vW,vL; in vec4 vT; in vec2 vY; flat in float vR,vG; uniform sampler2D uIc,uIn; uniform float uBin; out vec4 o; uniform float uShT; ${GL_ENV}${GL_LIGHT}
void main(){ float dn=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); if(vF<.999&&(vF>=0.?dn>=vF:dn<-vF)) discard; vec4 t=mix(texture(uIc,vA),texture(uIc,vB),vM); if(t.a<.45) discard; vec4 m=mix(texture(uIn,vA),texture(uIn,vB),vM); vec3 cs=t.rgb/t.a; m/=t.a; vec3 alb=cs*cs*vT.rgb; vec3 l=m.xyz*2.-1.; vec3 n=normalize(vec3(l.x*vY.x+l.z*vY.y,l.y,-l.x*vY.y+l.z*vY.x)); vec3 v=normalize(uCam-vW); gH=vL.y*vL.z; vec3 em=vec3(0.); float rough=.8;
  float mx=max(cs.r,max(cs.g,cs.b)),mn=min(cs.r,min(cs.g,cs.b)),sat=(mx-mn)/(mx+.001),L=dot(cs,vec3(.3,.59,.11));
  if(vR<uBin){ float w=(1.-smoothstep(.3,.45,sat))*smoothstep(-.02,.05,cs.b-cs.r*.93)*smoothstep(.2,.32,L)*(1.-smoothstep(.72,.85,L)); vec2 c=floor(vec2(vL.x*.62,gH*.31)); float r=fract(sin(dot(c,vec2(12.98,78.23))+vT.a*37.)*43758.5); alb*=mix(1.,.6,w); em+=w*step(.42,r)*mix(vec3(1.,.55,.2),vec3(1.,.8,.55),fract(r*7.))*uNight*(1.1+r); em+=alb*smoothstep(5.,3.8,gH)*vec3(1.,.72,.45)*uNight*1.1; }
  else if(vR<uBin+1.) em+=alb*vec3(1.1,1.,.3)*uGlow*pow(max(dot(-v,uSunV),0.),3.)*.35*m.a;
  vec3 c=shade(alb,rough,0.,0.,n,vW,v,m.a*mix(.45,1.,smoothstep(-.1,.5,gH)),golgeUzak(vW+uSun*vG*1.15))+em; float f; c=fogIt(c,vW,f); o=vec4(min(c,vec3(60.)),f*.6); }`;
const VS_FULL = `out vec2 vQ; void main(){ vQ=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(vQ*2.-1.,1.,1.); }`;
const FS_SKY = `in vec2 vQ; uniform mat4 uInv; uniform float uMir; uniform sampler2D uLine; uniform float uStar,uAda,uKara; out vec4 o; ${GL_ENV}
void main(){ vec4 p=uInv*vec4(vQ*2.-1.,1.,1.); vec3 d=normalize(p.xyz/p.w-uCam); if(uMir<0.) d.y=-d.y; d.y+=.012; d=normalize(d); vec3 c=skyBase(d); float s=max(dot(d,uSunV),0.);
  c+=uGlow*smoothstep(mix(.99915,.9995,uNight),mix(.9995,.9997,uNight),s)*16.*(1.-uNight*.85);
  if(d.y>0.){ vec2 q=d.xz/(d.y+.16); float a=texture(uNoise,q*.075+vec2(uT*.0016,uScroll*.00004)).g,b=texture(uNoise,q*.21-vec2(uT*.0025,0.)).b; float m=smoothstep(.5,.78,a*.72+b*.34); m*=smoothstep(.0,.16,d.y); float e=smoothstep(.5,.78,texture(uNoise,(q+uSunV.xz*.5)*.075+vec2(uT*.0016,uScroll*.00004)).g*.72+b*.34);
    vec3 cc=mix(uHor*1.05+uGlow*(.16+pow(s,3.)*.9),uZen*.75+uHor*.18,clamp(m*.55+e*.35,0.,1.)); c=mix(c,cc,m*.85); c+=vec3(.060,.044,.034)*uNight*uLamp*m*(.35+.65*e)*exp(-d.y*2.4); // bulutun altına vuran şehir ışığı
    if(uStar>0.){ vec2 g=q*58.; vec2 id=floor(g); float r=fract(sin(dot(id,vec2(127.1,311.7)))*43758.5); float st=step(.9925,r)*smoothstep(.24,.0,length(fract(g)-.5))*(.35+.65*fract(r*977.))*(.85+.15*sin(uT*2.+r*90.)); c+=st*uStar*(1.-min(m*1.6,1.))*smoothstep(.16,.6,d.y)*.8; } }
  float an=atan(d.x,-d.z), hy=d.y+.012; vec3 hz=uFog*.85+uGlow*pow(s,8.)*.35; float dz=smoothstep(.10,.22,an)*(1.-smoothstep(2.75,2.95,an)); float a2=an<0.?an+6.28319:an; if(uAda>.5) dz=smoothstep(2.05,2.25,a2)*(1.-smoothstep(4.9,5.2,a2)); dz*=1.-uKara;
  if(hy<.16&&hy>-.12){ float ks=1.-dz; vec2 lu=vec2(an*1.11408+.5,1.-(hy+.075)/.15); vec4 t=lu.y<.985?(lu.y>0.?texture(uLine,lu):vec4(0.)):vec4(0.,1.,0.,1.); // kara tarafı
    vec2 l2=vec2(an*2.22816+.13,1.-(hy+.001)/.05); vec4 t2=l2.y<.985?(l2.y>0.?texture(uLine,l2):vec4(0.)):vec4(0.,step(0.,hy)+0.,0.,1.); float yk=smoothstep(.12,.2,an)*(1.-smoothstep(.72,.84,an))*(1.-uAda); // Tarihi Yarımada
    float ad=0.; vec3 A[6]=vec3[6](vec3(1.02,.050,.020),vec3(1.21,.070,.030),vec3(1.40,.055,.034),vec3(1.50,.050,.029),vec3(1.74,.085,.044),vec3(1.90,.070,.038)); if(uAda>.5){ A=vec3[6](vec3(2.67,.034,.010),vec3(2.76,.085,.0175),vec3(2.84,.050,.0135),vec3(2.925,.066,.0148),vec3(3.16,.054,.0190),vec3(3.438,.072,.0185)); an=a2; } /* gerçek yönler: Sedef 153, Büyükada 160, Heybeli 167, Burgaz 181, Kınalı 197 derece; boylar yaklaşık */ for(int i=0;i<6;i++) ad=max(ad,A[i].z*exp(-pow(abs((an-A[i].x)/A[i].y),2.4))); ad+=(texture(uNoise,vec2(an*1.7,.3)).g-.5)*.006*step(.004,ad); float tb=0.; if(uAda>.5&&ad>.0014){ tb=.0215*smoothstep(.0010,.0065,ad); ad=tb+ad*1.3; } // Prens Adaları; tb: bu gölgelendiricideki ufuk çizgisi
    float adm=smoothstep(.0012,-.0012,hy-ad)*step(-.004,hy)*step(.003,ad)*(1.-uKara);
    { float ce=uNight*uNight; hz=mix(hz,hz*.42,ce); } vec3 hz0=hz; hz=uFog*.85+uGlow*pow(s,8.)*.35; vec3 bc=mix(hz,uZen*.5,.22*smoothstep(-.01,.05,hy)); c=mix(c,bc+t.r*vec3(1.,.65,.3)*uNight*1.4,t.g*.92*ks*(1.-uPas)); c=mix(c,mix(hz,uZen*.6,.34)+t2.r*vec3(1.,.65,.3)*uNight,t2.g*.8*yk*(1.-uPas)); { float cn=an*430.,ci=floor(cn),hr=fract(sin(ci*127.1)*43758.5),hy2=tb+(ad-tb)*(.14+.40*fract(hr*17.)); vec2 lp=vec2(fract(cn)-.5,(hy-hy2)*430.); float li=step(.80,hr)*smoothstep(.34,.10,length(lp*vec2(1.,.8)))*(.5+.5*fract(hr*41.)); c=mix(c,mix(hz0,uZen*.55+vec3(.0,.008,.016),.30)+mix(vec3(1.,.66,.36),vec3(1.,.88,.70),fract(hr*7.))*uNight*1.5*li,adm*mix(.85,.96,uNight)*(1.-uPas)); } }
  o=vec4(min(c,vec3(60.)),1.); }`;
const VS_PART = `layout(location=0) in vec2 aQ; layout(location=1) in vec4 iP; layout(location=2) in vec4 iC; layout(location=3) in vec4 iS; layout(location=4) in vec3 iG; uniform mat4 uVP; uniform vec3 uRt,uUp; out vec2 vUV; out vec4 vC;
void main(){ vec2 a=aQ*iP.w*vec2(1.,iS.y); vec3 b; if(iS.w>.5){ float c=cos(iG.x),s=sin(iG.x); b=iP.xyz+vec3(c*a.x-s*a.y,iG.z*a.x-iG.y*a.y,s*a.x+c*a.y); } else { float c=cos(iS.x),s=sin(iS.x); vec2 q=vec2(aQ.x*c-aQ.y*s,aQ.x*s+aQ.y*c)*iP.w*vec2(1.,iS.y); b=iP.xyz+uRt*q.x+uUp*q.y; } float k=iS.z; vUV=(vec2(mod(k,4.),floor(k/4.))+aQ*.48+.5)/4.; vC=iC; gl_Position=uVP*vec4(b,1.); }`;
const FS_PART = `in vec2 vUV; in vec4 vC; uniform sampler2D uTex; out vec4 o; void main(){ vec4 t=texture(uTex,vUV); float a=t.a*abs(vC.a); vec3 c=vC.rgb*a; o=vec4(c,vC.a<0.?0.:a); }`;
const FS_DOWN = `in vec2 vQ; uniform sampler2D uA; uniform vec2 uPx; uniform float uFirst; out vec4 o; vec4 T(vec2 d){ vec4 c=texture(uA,vQ+d*uPx); if(uFirst>.5){ float l=max(c.r,max(c.g,c.b)); c.a=smoothstep(2.2,5.,l); c.rgb*=smoothstep(.75,1.9,l)/(1.+l*.06); } return c; }
void main(){ vec4 c=T(vec2(0))*.125; c+=(T(vec2(-1,-1))+T(vec2(1,-1))+T(vec2(-1,1))+T(vec2(1,1)))*.125; c+=(T(vec2(-2,0))+T(vec2(2,0))+T(vec2(0,2))+T(vec2(0,-2)))*.0625+(T(vec2(-2,-2))+T(vec2(2,-2))+T(vec2(-2,2))+T(vec2(2,2)))*.03125; o=max(c,0.); }`;
const FS_UP = `in vec2 vQ; uniform sampler2D uA; uniform vec2 uPx; uniform float uK; out vec4 o; void main(){ vec4 c=texture(uA,vQ)*4.; c+=(texture(uA,vQ+uPx*vec2(1,0))+texture(uA,vQ-uPx*vec2(1,0))+texture(uA,vQ+uPx*vec2(0,1))+texture(uA,vQ-uPx*vec2(0,1)))*2.; c+=texture(uA,vQ+uPx)+texture(uA,vQ-uPx)+texture(uA,vQ+uPx*vec2(1,-1))+texture(uA,vQ+uPx*vec2(-1,1)); o=c/16.*uK; }`;
const FS_RAY = `in vec2 vQ; uniform sampler2D uA; uniform vec2 uSP; out vec4 o; void main(){ vec2 d=(uSP-vQ)/26.; float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5); vec2 p=vQ+d*j; vec3 c=vec3(0.); float w=1.; for(int i=0;i<24;i++){ vec4 t=texture(uA,p); c+=min(t.rgb,vec3(3.))*smoothstep(.1,.8,t.a)*w*1.3; w*=.95; p+=d; } o=vec4(c/24.,1.); }`;
const FS_POST = `in vec2 vQ; uniform sampler2D uA,uB,uC; uniform float uExp,uSpd,uT2,uRay,uHurt,uSat,uBl,uRah; uniform vec3 uLift,uGain; uniform vec2 uRes; uniform float uIsi; uniform vec4 uBz[3]; uniform int uBn; out vec4 o;
vec3 aces(vec3 x){ x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x; vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.432951)+.238081; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.); }
// silah bükülmesi: genişleyen şok halkası (+) ya da sıcak hava (-)
vec2 bukul(vec2 u){ float as=uRes.x/uRes.y; vec2 d=vec2(0.); for(int i=0;i<uBn;i++){ vec4 b=uBz[i]; vec2 p=(u-b.xy)*vec2(as,1.); float l=length(p)+1e-4, R=abs(b.z); if(b.z>0.){ float k=(l-R)/(R*.28+.012); d+=p/l*exp(-k*k*2.5)*b.w*vec2(1./as,1.)*(k<0.?1.:-.6); } else { float g=exp(-l*l/(R*R)*1.6); d+=vec2(sin(u.y*150.+uT2*37.),cos(u.x*120.-uT2*29.))*b.w*g; } } return u-d; }
void main(){ vec2 q=vQ-vec2(.5,.56); float r=dot(q,q); vec2 vQ_=uBn>0?bukul(vQ):vQ; vec3 c; if(uSpd>.02){ c=vec3(0.); float k=uSpd*smoothstep(.03,.32,r)*.11; float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5); for(int i=0;i<7;i++){ float t=(float(i)+j)/7.; c+=min(texture(uA,vQ_-q*k*t).rgb,vec3(12.)); } c/=7.; float ca=uSpd*r*.012; c.r=mix(c.r,texture(uA,vQ_-q*ca*2.).r,.5); } else { vec2 iq=vQ_; if(uIsi>.01){ vec2 m=(vQ-vec2(.5,.34))*vec2(3.2,4.6); float g=exp(-dot(m,m))*uIsi; iq+=vec2(sin(vQ.y*190.+uT2*31.),cos(vQ.x*140.+uT2*27.))*.0011*g; } c=texture(uA,iq).rgb; }
  c+=texture(uB,vQ).rgb*uBl+texture(uC,vQ).rgb*uRay; if(uRah<.5){ vec2 g=vec2(1.)-vQ; vec2 gv=(vec2(.5)-g)*.38; c+=(texture(uB,g+gv).rgb*vec3(.5,.8,1.)+texture(uB,g+gv*2.1).rgb*vec3(1.,.7,.4))*.045*smoothstep(.75,.2,length(g-.5)); } c*=uExp; c=aces(c); c=pow(c,vec3(1./2.2)); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,uSat); c=c*uGain+uLift*(1.-l)*(1.-l); c=mix(c,c*c*(3.-2.*c),.35-.23*uRah);
  c*=1.-smoothstep(.12,.62,r)*(.42-.2*uRah); c=mix(c,vec3(.75,.02,.02)*(.3+l),uHurt*smoothstep(.06,.4,r)); c+=(fract(sin(dot(gl_FragCoord.xy+fract(uT2)*91.*(1.-uRah),vec2(12.9898,78.233)))*43758.5)-.5)*(.022-.014*uRah); o=vec4(c,1.); }`;

// ------------------------------------------------------------------ motor
const rahat=()=>typeof Set0==='undefined'||Set0.rahat!==false; // göz dostu görünüm
const R = { ruzgar:1, q:2, scale:1, batches:{}, mesh:{}, parts:[], decals:[], tris:0, calls:0 };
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
  P.gnd=program(VS_GND,FS_GND); P.sh=program(VS_SH,FS_SH); P.su=program(VS_SU,FS_SU); P.imp=program(VS_IMP,FS_IMP); P.sky=program(VS_FULL,FS_SKY); P.part=program(VS_PART,FS_PART); P.down=program(VS_FULL,FS_DOWN); P.up=program(VS_FULL,FS_UP); P.ray=program(VS_FULL,FS_RAY); P.post=program(VS_FULL,FS_POST);
  R.vao0=gl.createVertexArray(); buildParticles(); buildSu(); R.white=canvasTex(4,4,g=>{g.fillStyle='#fff';g.fillRect(0,0,4,4);});
  R.mkShadow(R.sade?1024:2048); R.sh2=golgeHarita(1024);
};
R.mkShadow = function(s){ if(R.sh){ gl.deleteTexture(R.sh.t); gl.deleteFramebuffer(R.sh.fb); } R.sh=golgeHarita(s); };
function golgeHarita(s){ const t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,s,s);
  for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D,k,v);
  const fb=gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,fb); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); return {t,fb,s}; }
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
function instAttrs(char,of=0){ const st=char?116:84; for(let i=0;i<5;i++) attr(4+i,4,gl.FLOAT,false,st,of+i*16,1); if(char){ attr(10,4,gl.FLOAT,false,st,of+80,1); attr(11,4,gl.FLOAT,false,st,of+96,1); } attr(12,1,gl.FLOAT,false,st,of+(char?112:80),1); }
function mkVAO(m,idx){ const vao=gl.createVertexArray(); gl.bindVertexArray(vao); m.attrs(); const ib=gl.createBuffer(); (m.sil=m.sil||[]).push(vao,ib); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW); return vao; }
// sade sürümü olmayan ağır parçalara (300+ üçgen) açılışta sade üçgen listesi çıkarılır; köşe verisi ortaktır
function otoLod(pos,uv,nrm,lo,hi,idx,h){ const n=pos.length/3, g=new Map(), r=new Uint32Array(n), P=new Float32Array(pos.length), D=new DataView(nrm.buffer,nrm.byteOffset); for(let i=0;i<pos.length;i++){ const c=i%3; P[i]=lo[c]+(pos[i]/32767*.5+.5)*(hi[c]-lo[c]); } const q=(i,c)=>Math.round(P[i*3+c]/h); for(let i=0;i<n;i++){ let e=0,b=0; for(let c=0;c<3;c++){ const v=D.getInt8(i*4+c); if(Math.abs(v)>b){ b=Math.abs(v); e=c*2+(v>0?1:0); } } const k=q(i,0)+','+q(i,1)+','+q(i,2)+','+e+','+(uv[i*2]*32|0)+','+(uv[i*2+1]*32|0), o=g.get(k); if(o===undefined){ g.set(k,i); r[i]=i; } else r[i]=o; } const o=[], a=(i,j)=>q(i,0)===q(j,0)&&q(i,1)===q(j,1)&&q(i,2)===q(j,2); for(let i=0;i<idx.length;i+=3){ const x=r[idx[i]],y=r[idx[i+1]],z=r[idx[i+2]]; if(x!==y&&y!==z&&x!==z&&!a(x,y)&&!a(y,z)&&!a(x,z)) o.push(x,y,z); } return o.length>12&&o.length<idx.length*.8?Uint16Array.from(o):null; }
R.addMesh = function(name,{pos,uv,uvF,nrm,idx,lidx,uidx,kidx,lo,hi},mat){ if(!lidx&&uvF&&idx.length>900&&nrm.length===pos.length/3*4&&pos instanceof Int16Array){ const b=Math.max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2]); lidx=otoLod(pos,uv,nrm,lo,hi,idx,b/46); uidx=uidx||otoLod(pos,uv,nrm,lo,hi,idx,b/(b<3?13:20)); if(!lidx&&uidx) lidx=uidx; } // mat: {tex, r,m,c,b, kind, two, shadow, refl}
  const pb=vbuf(pos),ub=vbuf(uv),nb=vbuf(nrm); const m={lo,hi,mat,name,bf:[pb,ub,nb]}; m.attrs=()=>{ gl.bindBuffer(gl.ARRAY_BUFFER,pb); attr(0,3,gl.SHORT,true,0,0); gl.bindBuffer(gl.ARRAY_BUFFER,ub); uvF?attr(1,2,gl.FLOAT,false,0,0):attr(1,2,gl.UNSIGNED_SHORT,true,0,0); gl.bindBuffer(gl.ARRAY_BUFFER,nb); attr(2,3,gl.BYTE,true,4,0); attr(3,1,gl.UNSIGNED_BYTE,true,4,3); };
  const mk=(ix,key)=>{ const b={m,n:ix.length,arr:new Float32Array(21*16),cnt:0,st:21,buf:gl.createBuffer()}; b.vao=mkVAO(m,ix); gl.bindBuffer(gl.ARRAY_BUFFER,b.buf); instAttrs(false); gl.bindVertexArray(null); R.batches[key]=b; return b; };
  m.near=mk(idx,name); m.far=lidx?mk(lidx,name+'~'):m.near; if(uidx) m.uzak=mk(uidx,name+'~~'); if(kidx) m.kaba=mk(kidx,name+'~k'); /* kaba: yalnız gölge ve yansıma */ R.mesh[name]=m; };
// önbellekten çıkan aracın bütün tamponlarını bırakır
R.silMesh = function(name){ const m=R.mesh[name]; if(!m) return; for(const b of new Set([m.near,m.far,m.uzak,m.kaba])) if(b) gl.deleteBuffer(b.buf); if(m.gg) gl.deleteBuffer(m.gg.buf); (m.sil||[]).forEach((x,i)=>i%2?gl.deleteBuffer(x):gl.deleteVertexArray(x)); m.bf.forEach(x=>gl.deleteBuffer(x)); for(const e of ['','~','~~','~k']) delete R.batches[name+e]; delete R.mesh[name]; };
R.addChar = function(name,{uv,idx,lidx,map,hgt,lo,hi,frames,nv,data},mat){
  const t=gl.createTexture(), h=Math.ceil(frames*nv/2048); const px=new Uint16Array(2048*h*4); px.set(data); gl.bindTexture(gl.TEXTURE_2D,t); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16UI,2048,h,0,gl.RGBA_INTEGER,gl.UNSIGNED_SHORT,px); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  const ub=vbuf(uv),mb=vbuf(map),hb=vbuf(hgt); const m={lo,hi,mat,name,nv,an:t}; m.attrs=()=>{ gl.bindBuffer(gl.ARRAY_BUFFER,ub); attr(1,2,gl.UNSIGNED_SHORT,true,0,0); gl.bindBuffer(gl.ARRAY_BUFFER,hb); attr(3,1,gl.UNSIGNED_BYTE,true,0,0); gl.bindBuffer(gl.ARRAY_BUFFER,mb); gl.enableVertexAttribArray(9); gl.vertexAttribIPointer(9,1,gl.UNSIGNED_SHORT,0,0); };
  const mk=(ix,key)=>{ const b={m,n:ix.length,arr:new Float32Array(29*8),cnt:0,st:29,buf:gl.createBuffer(),char:true}; b.vao=mkVAO(m,ix); gl.bindBuffer(gl.ARRAY_BUFFER,b.buf); instAttrs(true); gl.bindVertexArray(null); R.batches[key]=b; return b; }; m.near=mk(idx,name); m.far=mk(lidx,name+'~');
  { const n=uv.length/2, P=new Float32Array(n*3), b=Math.max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2]), g=new Map(), r=new Uint32Array(n), o=[], h=b/24; for(let i=0;i<n;i++){ for(let c=0;c<3;c++) P[i*3+c]=lo[c]+data[map[i]*4+c]/65535*(hi[c]-lo[c]); const k=Math.round(P[i*3]/h)+','+Math.round(P[i*3+1]/h)+','+Math.round(P[i*3+2]/h), q=g.get(k); if(q===undefined){ g.set(k,i); r[i]=i; } else r[i]=q; } for(let i=0;i<lidx.length;i+=3){ const x=r[lidx[i]],y=r[lidx[i+1]],z=r[lidx[i+2]]; if(x!==y&&y!==z&&x!==z) o.push(x,y,z); } if(o.length>150&&o.length<lidx.length*.75) m.uzak=mk(Uint16Array.from(o),name+'~~'); } /* 50 m ötesindeki yayalar */ R.mesh[name]=m; };
R.s0=0; R.soluk=1; R.lb=0; R.begin = function(){ R.s0=typeof E!=='undefined'&&E&&E.scroll||0; for(const k in R.batches){ const b=R.batches[k]; b.cnt=0; b.sb=0; } for(const m of GGL) m.gg.cnt=0; R.bos=true; R.soluk=1; R.lb=0; R.lmN=-1; R.decals.length=0; R.glows.length=0; IMP.n=0; };
const ONE=[1,1,1,1], ZERO=[0,0,0,0];
// M yerel (pist) matrisi; gerçek 3B piste burada oturur
// Görüş alanı dışındaki nesne hiç gönderilmez (kısa gölgesi için 2,5 m pay). Uzaklık eşiği yok: kaybolmayı yalnız görüş alanı belirler.
R.add = function(name,M,tint=ONE,par=ZERO,far=false,extra=null){ const W=TR.cevir(M,R.s0), m=R.mesh[name]; if(R.duzlem){ const r=m.yr||(m.yr=Math.hypot(Math.max(-m.lo[0],m.hi[0]),Math.max(-m.lo[1],m.hi[1]),Math.max(-m.lo[2],m.hi[2]))), s=Math.sqrt(Math.max(W[0]*W[0]+W[4]*W[4]+W[8]*W[8],W[1]*W[1]+W[5]*W[5]+W[9]*W[9],W[2]*W[2]+W[6]*W[6]+W[10]*W[10])); if(!R.gor(W[3],W[7],W[11],r*s+2.5)) return; } R.addW(name,W,W.h,tint,par,Math.max(+far,R.lb),extra); };
// hareketli nesnede yumuşak LOD: sınırdan önceki dörtte birlik bantta iki sürüm pikselleri paylaşır
const LT=[1,1,1,1]; R.addL = function(name,M,tint,par,S){ const p=TR.nokta(R.s0-M[11],M[3],0), d=Math.hypot(p[0]-R.goz[0],p[2]-R.goz[2]), i=d<S[0]?0:d<S[1]?1:2, sn=S[i]; if(i<2&&d>sn*.75&&R.soluk===1){ const f=1-(d-sn*.75)/(sn*.25); if(f>.02&&f<.98){ LT[0]=tint[0]; LT[1]=tint[1]; LT[2]=tint[2]; LT[3]=f; R.add(name,M,LT,par,i); LT[3]=-f; R.add(name,M,LT,par,i+1); return; } if(f<=.02){ R.add(name,M,tint,par,i+1); return; } } R.add(name,M,tint,par,i); };
// yalnız gölge düşüren (ekranda olmayan) duran nesneler
const GGL=[]; R.addG = function(m,W){ let g=m.gg; if(!g){ g=m.gg={arr:new Float32Array(21*16),cnt:0,buf:gl.createBuffer()}; GGL.push(m); } const o=g.cnt*21; if(o+21>g.arr.length){ const n=new Float32Array(g.arr.length*2); n.set(g.arr); g.arr=n; } g.arr.set(W,o); g.cnt++; };
R.addW = function(name,W,h,tint=ONE,par=ZERO,lod=0,extra=null){ const m=R.mesh[name]; const b=lod>1&&m.uzak?m.uzak:lod?m.far:m.near; const o=b.cnt*b.st; if(o+b.st>b.arr.length){ const n=new Float32Array(b.arr.length*2); n.set(b.arr); b.arr=n; } const A=b.arr; for(let i=0;i<12;i++) A[o+i]=W[i]; for(let i=0;i<4;i++){ A[o+12+i]=tint[i]; A[o+16+i]=par[i]; } if(R.soluk<1&&!b.char) A[o+15]*=R.soluk; if(b.char){ for(let i=0;i<8;i++) A[o+20+i]=extra[i]; if(R.soluk<1) A[o+27]=1-R.soluk; A[o+28]=h; } else A[o+20]=h; b.cnt++; };
// ---- uzak resim modeller
const IMP={ sira:{}, arr:new Float32Array(14*1024), n:0, C:[160,240] };
R.impKur=function(adlar){ const [cw,ch]=IMP.C, w=cw*8, h=ch*8, tx=()=>{ const t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); gl.texStorage2D(gl.TEXTURE_2D,4,gl.RGBA8,w,h); for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,k,v); return t; }; IMP.c=tx(); IMP.nr=tx(); const fb=gl.createFramebuffer(), d=gl.createRenderbuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,fb); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,IMP.c,0); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,gl.TEXTURE_2D,IMP.nr,0); gl.bindRenderbuffer(gl.RENDERBUFFER,d); gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d); gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE){ gl.viewport(0,0,w,h); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); const p=program(VS_CEK,FS_CEK),u=p.u; gl.useProgram(p.p); adlar.forEach((k,j)=>{ const m=R.mesh[k], rr=Math.hypot(Math.max(-m.lo[0],m.hi[0]),Math.max(-m.lo[2],m.hi[2])), hh=m.hi[1]-m.lo[1]; IMP.sira[k]=[j,rr/.94,hh/.97]; bindT(0,m.mat.tex,u.uTex); bindT(1,R.yaprak,u.uYp); gl.uniform1f(u.uYa,m.mat.kind===5?1:0); gl.uniform3fv(u.uLo,m.lo); gl.uniform3fv(u.uHi,m.hi); for(let i=0;i<8;i++){ const a=i*Math.PI/4; gl.viewport(i*cw+cw*.03,j*ch+ch*.015,cw*.94,ch*.97); gl.uniform4f(u.uC,Math.cos(a),Math.sin(a),rr,hh); gl.bindVertexArray(m.near.vao); gl.vertexAttrib1f(12,0); gl.drawElements(gl.TRIANGLES,m.near.n,gl.UNSIGNED_SHORT,0); } }); IMP.hazir=true; IMP.bin=adlar.filter(k=>k.startsWith('bld')).length; for(const t of [IMP.c,IMP.nr]){ gl.bindTexture(gl.TEXTURE_2D,t); gl.generateMipmap(gl.TEXTURE_2D); } gl.deleteProgram(p.p); }
  gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.deleteFramebuffer(fb); gl.deleteRenderbuffer(d); gl.bindVertexArray(null); IMP.vao=gl.createVertexArray(); gl.bindVertexArray(IMP.vao); vbuf(new Float32Array([-1,0,1,0,1,1,-1,0,1,1,-1,1])); attr(0,2,gl.FLOAT,false,0,0); IMP.buf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,IMP.buf); for(let i=0;i<3;i++) attr(1+i,4,gl.FLOAT,false,56,i*16,1); attr(4,2,gl.FLOAT,false,56,48,1); gl.bindVertexArray(null); };
R.impEkle=function(o,sol){ const q=IMP.sira[o.k], W=o.W; if(IMP.n*14+14>IMP.arr.length){ const n=new Float32Array(IMP.arr.length*2); n.set(IMP.arr); IMP.arr=n; } const A=IMP.arr, i=IMP.n++*14; const sc=o.sc||(o.sc=Math.hypot(W[0],W[8])); A[i]=W[3]; A[i+1]=W[7]; A[i+2]=W[11]; A[i+3]=o.yw===undefined?(o.yw=Math.atan2(-W[8],W[0])):o.yw; A[i+4]=q[1]*sc; A[i+5]=q[2]*W[5]; A[i+6]=q[0]; A[i+7]=sol; A[i+8]=o.t[0]; A[i+9]=o.t[1]; A[i+10]=o.t[2]; A[i+11]=o.p[1]; A[i+12]=q[2]*W[5]; A[i+13]=0; };
function drawImp(E,VP){ if(!IMP.n||!IMP.hazir) return; const u=R.P.imp.u; gl.useProgram(R.P.imp.p); setEnv(u,E); setLight(u); gl.uniform1f(u.uShOn,0); gl.uniformMatrix4fv(u.uVP,false,VP); gl.uniform1f(u.uBin,IMP.bin-.5); bindT(0,IMP.c,u.uIc); bindT(1,IMP.nr,u.uIn); gl.bindVertexArray(IMP.vao); gl.bindBuffer(gl.ARRAY_BUFFER,IMP.buf); gl.bufferData(gl.ARRAY_BUFFER,IMP.arr.subarray(0,IMP.n*14),gl.DYNAMIC_DRAW); gl.drawArraysInstanced(gl.TRIANGLES,0,6,IMP.n); R.calls++; R.tris+=IMP.n*2; }
// görüş alanı: (dünya x,y,z, yarıçap)
R.gor = (x,y,z,r)=>{ const F=R.duzlem; for(let i=0;i<5;i++){ const p=F[i]; if(p[0]*x+p[1]*y+p[2]*z+p[3]<-r) return false; } return true; };
R.prep = function(E,view,oran){ const e=TR.nokta(R.s0-view.eye[2],view.eye[0],view.eye[1]), a=TR.nokta(R.s0-view.at[2],view.at[0],view.at[1]); const c=R.canvas, asp=oran||c.clientWidth/Math.max(1,c.clientHeight); let fx=a[0]-e[0],fz=a[2]-e[2]; const l=Math.hypot(fx,fz)||1; fx/=l; fz/=l; const ro=Math.sin(view.roll||0); R.V=M4.look(e,a,[-fz*ro,Math.cos(view.roll||0),fx*ro]); R.VP=M4.mul(M4.persp(view.fov,asp,.34,PIST.i===2?3400:1300),R.V); R.goz=e; R.ileri=[fx,fz]; const m=R.VP, P=[]; for(const [i,g] of [[0,1],[0,-1],[1,1],[1,-1],[2,1]]){ const q=[m[3]+g*m[i],m[7]+g*m[4+i],m[11]+g*m[8+i],m[15]+g*m[12+i]], n=Math.hypot(q[0],q[1],q[2]); P.push(q.map(v=>v/n)); } R.duzlem=P; E.cam=e; };
R.decal = (x,z,sx,sz,a,y=.02,kind=0) => R.decals.push(x,y,z,sx,0,0,0,a,0,sz/sx,kind,1);
R.glow = (x,y,z,s,r,g,b,kind=0,rot=0,asp=1) => R.glows.push(x,y,z,s,r,g,b,-1,rot,asp,kind,0);

// ---- pist zemini: gerçek eğri boyunca 32 m'lik parçalar, görünmeyen parça çizilmez
function buildGround(){ const L=TR.L, T=TR.tab, V=[], I=[], C=R.zp=[]; const f={}; let nv=0; const PAR=32, ADIM=2;
  const ekle=(f,s,x,y,yl,sah)=>{ const yy=f.y+TR.yuk(f,x)+y; V.push(f.x+f.cos*x,yy,f.z+f.sin*x, x,s,f.w,yl, f.cos,f.sin,sah,TR.cizgi(s), f.k); return nv++; };
  for(let a=0;a<L;a+=PAR){ const b=Math.min(L,a+PAR), i0=I.length; let on=null, mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9]; const v0=nv; for(let s=a;;s=Math.min(b,s+ADIM)){ TR.cerceve(s%L,f); const sh=TR.sahil(s), w=f.w, d=w-5.1, r=Math.min(TR.yan(s,1),f.k>1e-4?Math.min(30,.86/f.k):30), l=Math.min(TR.yan(s,-1),f.k<-1e-4?Math.min(30,-.86/f.k):30); const sagS=sh>.5; const row=[]; const X=(x,y,yl=y)=>row.push([x,y,yl]);
      for(const x of [30,19,13.2,9.2,7.2,5.36]) X(-Math.max(w+.26+ (x-5.36)*.02,Math.min(x+d,l)),.18); X(-w-.02,.18,.18); X(-w,.18,.1); X(-w,0); X(-w*.66,0); X(-w*.33,0); X(0,0); X(w*.33,0); X(w*.66,0); X(w,0); X(w,.18,.1); X(w+.02,.18,.18);
      const sg=[5.36,6.6,7.7,10,11.25]; for(const x of sg) X(Math.max(w+.26+(x-5.36)*.02,Math.min(x+d,r)),.18); { const k=smooth(.2,.8,sh), e=Math.max(w+.3,Math.min(12+d,r)); X(e,lerp(.18,.18,k)); X(Math.min(e+1.6,Math.max(e+.05,r)),lerp(.18,-1.1,k)); X(Math.min(e+5,Math.max(e+.1,r+.2)),lerp(.18,-3.6,k)); }
      const D0=!!TR.D, cl=D0&&TR.park(s,-1), cr=D0&&TR.park(s,1), id=row.map((q,i)=>ekle(f,s,q[0],q[1],q[2],D0&&(i<3&&cl||i>19&&cr)?3:sh)); if(D0){ /* park sınırı keskin olsun: 9,2 m'de iki köşe */ const a=ekle(f,s,row[3][0]-.01,row[3][1],row[3][2],cl?3:sh), b=ekle(f,s,row[20][0]-.01,row[20][1],row[20][2],sh); id.splice(3,0,a); id.splice(21,0,b); } if(on) for(let i=1;i<id.length;i++) I.push(on[i-1],on[i],id[i-1], on[i],id[i],id[i-1]); on=id; for(const q of id) for(let c=0;c<3;c++){ const v=V[q*12+c]; mn[c]=Math.min(mn[c],v); mx[c]=Math.max(mx[c],v); } if(s>=b) break; }
    C.push({o:i0*4,n:I.length-i0,x:(mn[0]+mx[0])/2,y:(mn[1]+mx[1])/2,z:(mn[2]+mx[2])/2,r:Math.hypot(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2])/2}); }
  // arazi: yolların arasını dolduran 12 m'lik ızgara, kıyıda denize iner
  { let x0=-840,x1=280,z0=-2400,z1=280; if(TR.D){ x0=z0=1e9; x1=z1=-1e9; for(let i=0;i<L;i+=8){ x0=Math.min(x0,T.px[i]); x1=Math.max(x1,T.px[i]); z0=Math.min(z0,T.pz[i]); z1=Math.max(z1,T.pz[i]); } x0-=300; x1+=300; z0-=300; z1+=460; } const G=12, nx=((x1-x0)/G|0)+1, nz=((z1-z0)/G|0)+1, S=[]; for(let i=0;i<L;i+=8) S.push(i); const id=new Int32Array(nx*nz); let HC=null; if(TR.D){ const m=new Map(), H=145, bos=[]; for(const q of S){ const a=Math.floor(T.px[q]/H),b=Math.floor(T.pz[q]/H); for(let u=-3;u<=3;u++) for(let v=-3;v<=3;v++){ const k=(a+u)*9999+b+v; let l=m.get(k); if(!l) m.set(k,l=[]); l.push(q); } } HC=(x,z)=>m.get(Math.floor(x/H)*9999+Math.floor(z/H))||bos; } const KY=R.kiyi={x0,z0,nx,nz,G,d:new Float32Array(nx*nz),y:new Float32Array(nx*nz)};
    for(let j=0;j<nz;j++) for(let i=0;i<nx;i++){ const x=x0+i*G,z=z0+j*G; let bd=1e9,bi=0,ws=0,hs=0; for(const s of (HC?HC(x,z):S)){ const dx=x-T.px[s],dz=z-T.pz[s],q=dx*dx+dz*dz; if(q<bd){ bd=q; bi=s; } const w=1/(q*q+4000); ws+=w; hs+=w*T.py[s]; } const f=TR.cerceve(bi), dn=TR.kiyiUzak(x,z); if(TR.D){ ws=1; hs=T.py[bi]; } bd=Math.sqrt(bd); if(bd>430){ KY.d[j*nx+i]=dn; id[j*nx+i]=-1; continue; } const yk=smooth(70,24,bd); let y=lerp(hs/ws,f.y,yk)-.75; if(TR.D&&TR.D.kot) y=araziY(TR.D,x,z,bd,bi)-(bd<24?.75:.62); else y=lerp(y,-4,smooth(-14,-3,dn)); KY.y[j*nx+i]=y; KY.d[j*nx+i]=dn; id[j*nx+i]=dn>70?-1:nv; if(dn<=70){ V.push(x,y,z, x,z,1,dn>-6?-1:.2, 1,0,TR.D?(bd<150&&TR.park(bi,(x-T.px[bi])*Math.cos(T.yaw[bi])+(z-T.pz[bi])*Math.sin(T.yaw[bi])>0?1:-1)||dn>-95?3:2.02+hash2(i>>1,j>>1)*.12):2+hash2(i>>2,j>>2)*.9,0, 0); nv++; } }
    for(let j=0;j<nz-1;j+=14) for(let i=0;i<nx-1;i+=14){ const i0=I.length; let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9]; for(let b=j;b<Math.min(nz-1,j+14);b++) for(let a=i;a<Math.min(nx-1,i+14);a++){ const q=[id[b*nx+a],id[b*nx+a+1],id[(b+1)*nx+a],id[(b+1)*nx+a+1]]; if(q.some(v=>v<0)) continue; I.push(q[0],q[2],q[1], q[1],q[2],q[3]); for(const v of q) for(let c=0;c<3;c++){ const e=V[v*12+c]; mn[c]=Math.min(mn[c],e); mx[c]=Math.max(mx[c],e); } } if(I.length>i0) C.push({o:i0*4,n:I.length-i0,x:(mn[0]+mx[0])/2,y:(mn[1]+mx[1])/2,z:(mn[2]+mx[2])/2,r:Math.hypot(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2])/2,arazi:1}); }
    const M=new Uint8Array(nx*nz*4); for(let i=0;i<nx*nz;i++){ M[i*4]=clamp((KY.d[i]+13)/60*255,0,255); M[i*4+3]=255; } const t=R.kiyiT=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,nx,nz,0,gl.RGBA,gl.UNSIGNED_BYTE,M); for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,k,v); R.kiyiS=[x0-G/2,z0-G/2,1/(nx*G),1/(nz*G)]; }
  R.gvao=gl.createVertexArray(); gl.bindVertexArray(R.gvao); vbuf(new Float32Array(V)); attr(0,3,gl.FLOAT,false,48,0); attr(1,4,gl.FLOAT,false,48,12); attr(2,4,gl.FLOAT,false,48,28); attr(3,1,gl.FLOAT,false,48,44); const ib=gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(I),gl.STATIC_DRAW); gl.bindVertexArray(null); R.zeminBilgi=[nv,I.length/3]; }
const hash2=(a,b)=>{ const x=Math.sin(a*127.1+b*311.7)*43758.5453; return x-Math.floor(x); };
function drawGround(uz){ const e=R.goz; gl.bindVertexArray(R.gvao); let a=-1,n=0; const at=()=>{ if(n){ gl.drawElements(gl.TRIANGLES,n,gl.UNSIGNED_INT,a); R.calls++; R.tris+=n/3; } n=0; }; for(const c of R.zp){ const d=Math.hypot(c.x-e[0],c.z-e[2])-c.r; if(d>uz||G.pas&&c.arazi||!R.gor(c.x,c.y,c.z,c.r)){ at(); continue; } if(n&&c.o===a+n*4) n+=c.n; else { at(); a=c.o; n=c.n; } } at(); }
// deniz: kamera merkezli halka ağ, yakında sık uzakta seyrek
function buildSu(){ const P=[],I=[], N=88, rs=[0]; let r=2.2; while(r<1250){ rs.push(r); r*=1.135; } for(const q of rs) for(let i=0;i<=N;i++){ const a=i/N*6.28319; P.push(Math.cos(a)*q,Math.sin(a)*q); } for(let j=1;j<rs.length;j++) for(let i=0;i<N;i++){ const a=(j-1)*(N+1)+i,b=j*(N+1)+i; I.push(a,b,a+1,a+1,b,b+1); } R.svao=gl.createVertexArray(); gl.bindVertexArray(R.svao); vbuf(new Float32Array(P)); attr(0,2,gl.FLOAT,false,0,0); const ib=gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW); R.sn=I.length; gl.bindVertexArray(null); }
function drawSu(E,VP){ const u=R.P.su.u; gl.useProgram(R.P.su.p); setEnv(u,E); gl.uniformMatrix4fv(u.uVP,false,VP); gl.uniform4f(u.uMrk,Math.round(R.goz[0]/2)*2,Math.round(R.goz[2]/2)*2,0,0); gl.uniform4fv(u.uKs,R.kiyiS); gl.uniform2f(u.uKo,geceMi()?90:60,geceMi()?30:0); gl.uniform1f(u.uSade,R.q<1?1:0); bindT(0,R.kiyiT,u.uKiyi); gl.bindVertexArray(R.svao); gl.drawElements(gl.TRIANGLES,R.sn,gl.UNSIGNED_SHORT,0); R.calls++; }
function buildParticles(){ R.pvao=gl.createVertexArray(); gl.bindVertexArray(R.pvao); vbuf(new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1])); attr(0,2,gl.FLOAT,false,0,0); R.pbuf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,R.pbuf); for(let i=0;i<3;i++) attr(1+i,4,gl.FLOAT,false,60,i*16,1); attr(4,3,gl.FLOAT,false,60,48,1); gl.bindVertexArray(null);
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
function setEnv(u,E){ gl.uniform3fv(u.uSun,E.sun); gl.uniform3fv(u.uSunCol,E.sunCol); gl.uniform3fv(u.uSunV,E.sunV); gl.uniform3fv(u.uZen,E.zen); gl.uniform3fv(u.uHor,E.hor); gl.uniform3fv(u.uGlow,E.glow); gl.uniform3fv(u.uGnd,E.gnd); gl.uniform3fv(u.uFog,E.fog); gl.uniform3fv(u.uCam,E.cam); gl.uniform1f(u.uFogD,E.fogD); gl.uniform1f(u.uNem,E.nem||0); gl.uniform1f(u.uWet,E.wet); gl.uniform1f(u.uNight,E.night); gl.uniform1f(u.uT,E.t%1000); gl.uniform1f(u.uScroll,E.scroll); gl.uniform1f(u.uPas,E.pas); gl.uniform1f(u.uLamp,E.lamp); gl.uniform1i(u.uPn,E.pn|0); gl.uniform4fv(u.uPL,E.plw); gl.uniform3fv(u.uPC,E.pc); gl.uniform2fv(u.uYon,E.yon); gl.uniform1f(u.uKan,E.kan); gl.uniform4fv(u.uLm,E.lm); if(u.uFP){ gl.uniform4fv(u.uFP,R.fp); gl.uniform4fv(u.uFD,R.fd); } if(u.uAda) gl.uniform1f(u.uAda,typeof geceMi==='function'&&geceMi()?1:0); bindT(7,R.noise,u.uNoise); }
function bindT(i,t,loc){ if(loc===undefined) return; gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,t); gl.uniform1i(loc,i); }
function setLight(u){ gl.uniformMatrix4fv(u.uSVP,false,R.svp); gl.uniformMatrix4fv(u.uSVP2,false,R.svp2); gl.uniform1f(u.uShT2,1.1/R.sh2.s); bindT(12,R.sh2.t,u.uSh2); gl.uniform1f(u.uShOn,1); gl.uniform1f(u.uShT,1.7/R.sh.s); bindT(6,R.sh.t,u.uSh); }
// gölge geçişi: duran nesneler kendi listesinden (ekran dışındakiler dahil), hareketliler ana listenin sonundan
function golgeCiz(VP,sabit){ for(const ch of [false,true]){ if(ch&&sabit) break; const pr=ch?R.P.shC:R.P.shM,u=pr.u; let init=false; const bas=()=>{ if(!init){ init=true; gl.useProgram(pr.p); gl.uniformMatrix4fv(u.uVP,false,VP); } };
    if(!ch) for(const m of GGL){ const g=m.gg; if(!g.cnt) continue; bas(); const v=m.kaba||sabit&&m.uzak||m.far; gl.uniform3fv(u.uLo,m.lo); gl.uniform3fv(u.uHi,m.hi); gl.bindVertexArray(v.vao); gl.bindBuffer(gl.ARRAY_BUFFER,g.buf); gl.bufferData(gl.ARRAY_BUFFER,g.arr.subarray(0,g.cnt*21),gl.DYNAMIC_DRAW); instAttrs(false); gl.drawElementsInstanced(gl.TRIANGLES,v.n,gl.UNSIGNED_SHORT,0,g.cnt); gl.bindBuffer(gl.ARRAY_BUFFER,v.buf); instAttrs(false); R.calls++; R.tris+=v.n/3*g.cnt; }
    if(sabit) continue; for(const k in R.batches){ const b=R.batches[k], n=b.cnt-b.sb; if(n<=0||!!b.char!==ch) continue; const m=b.m; if(m.mat.shadow===false||b===m.uzak) continue; bas(); gl.uniform3fv(u.uLo,m.lo); gl.uniform3fv(u.uHi,m.hi); if(ch){ bindT(5,m.an,u.uAn); gl.uniform1i(u.uNV,m.nv); } const v=ch?b:m.kaba||m.far; gl.bindVertexArray(v.vao); gl.bindBuffer(gl.ARRAY_BUFFER,b.buf); instAttrs(ch,b.sb*b.st*4); gl.drawElementsInstanced(gl.TRIANGLES,v.n,gl.UNSIGNED_SHORT,0,n); gl.bindBuffer(gl.ARRAY_BUFFER,v.buf); instAttrs(ch); R.calls++; R.tris+=v.n/3*n; } } }
// yakından uzağa çizim: öndeki nesne derinliği önce yazar, arkasındaki pikseller boşuna boyanmaz. Görüntü değişmez.
const SIRA=[]; function sirala(){ const e=R.goz; SIRA.length=0; for(const k in R.batches){ const b=R.batches[k]; if(!b.cnt) continue; const a=b.arr,st=b.st; let d=1e12; for(let i=0,o=0;i<b.cnt;i++,o+=st){ const x=a[o+3]-e[0],y=a[o+7]-e[1],z=a[o+11]-e[2],q=x*x+y*y+z*z; if(q<d) d=q; } const h=Math.hypot(a[0],a[4],a[8])*Math.max(b.m.hi[0],b.m.hi[2])*.5; b.uz=Math.sqrt(d)-h; SIRA.push(b); } SIRA.sort((a,b)=>a.uz-b.uz); }
function drawBatches(pass,E,VP){ if(pass===0||R.ref) sirala(); // pass: 0 ana, 1 yansıma
  for(const ch of [false,true]){ const pr=ch?R.P.char:R.P.model,u=pr.u; let init=false;
    for(const b of SIRA){ if(!!b.char!==ch) continue; const m=b.m,mt=m.mat; if(pass===1&&mt.refl===false) continue;
      if(!init){ init=true; gl.useProgram(pr.p); gl.uniformMatrix4fv(u.uVP,false,VP); setEnv(u,E); setLight(u); gl.uniform1f(u.uMir,pass===1?-1:1); if(!ch){ const ge=typeof geceMi==='function'&&geceMi()&&GE.S&&!G.pas; gl.uniform1f(u.uGeA,ge?1:0); bindT(14,ge?GE.S.t:R.white,u.uSn); if(ge) gl.uniform4f(u.uSs,GE.S.x0,GE.S.z0,1/(GE.S.w*GE.S.q),1/(GE.S.h*GE.S.q)); } }
      gl.uniform3fv(u.uLo,m.lo); gl.uniform3fv(u.uHi,m.hi); if(ch){ bindT(5,m.an,u.uAn); gl.uniform1i(u.uNV,m.nv); }
      { bindT(0,mt.tex,u.uTex); if(!ch){ bindT(3,R.yaprak,u.uYp); bindT(5,mt.kt||R.white,u.uKt); gl.uniform1f(u.uRz,mt.kind===5?R.ruzgar:0); } gl.uniform4f(u.uMat,mt.r,mt.m||0,mt.c||0,mt.b||0); gl.uniform4f(u.uMat2,mt.kind||0,mt.two?1:0,mt.nt&&R.q>0?1:0,m.arac===undefined?(m.arac=/^(k_|kd_|d_|a_|sp\d|vorx|glb|sl_)/.test(m.name)||mt.kind===7?1:0):m.arac); if(mt.mr){ bindT(10,mt.nt||R.white,u.uNt); bindT(11,mt.mr,u.uMr); gl.uniform4f(u.uMat3,mt.ref,mt.zs,mt.kt?1:0,mt.teker); gl.uniform3fv(u.uBc,mt.bc); } }
      let bb=b; const kb=m.kaba||m.far; if(pass===1&&kb!==b&&m.uzak!==b){ // yansımada hafif sürüm
        const fb=kb; gl.bindVertexArray(fb.vao); gl.bindBuffer(gl.ARRAY_BUFFER,b.buf); instAttrs(ch); gl.drawElementsInstanced(gl.TRIANGLES,fb.n,gl.UNSIGNED_SHORT,0,b.cnt); gl.bindBuffer(gl.ARRAY_BUFFER,fb.buf); instAttrs(ch); R.calls++; R.tris+=fb.n/3*b.cnt; continue; }
      gl.bindVertexArray(bb.vao); gl.drawElementsInstanced(gl.TRIANGLES,b.n,gl.UNSIGNED_SHORT,0,b.cnt); R.calls++; R.tris+=b.n/3*b.cnt; } } }
function full(){ gl.bindVertexArray(R.vao0); gl.drawArrays(gl.TRIANGLES,0,3); }
function invert(m){ const a=m,o=new Float32Array(16); const b00=a[0]*a[5]-a[1]*a[4],b01=a[0]*a[6]-a[2]*a[4],b02=a[0]*a[7]-a[3]*a[4],b03=a[1]*a[6]-a[2]*a[5],b04=a[1]*a[7]-a[3]*a[5],b05=a[2]*a[7]-a[3]*a[6],b06=a[8]*a[13]-a[9]*a[12],b07=a[8]*a[14]-a[10]*a[12],b08=a[8]*a[15]-a[11]*a[12],b09=a[9]*a[14]-a[10]*a[13],b10=a[9]*a[15]-a[11]*a[13],b11=a[10]*a[15]-a[11]*a[14]; const d=1/(b00*b11-b01*b10+b02*b09+b03*b08-b04*b07+b05*b06);
  o[0]=(a[5]*b11-a[6]*b10+a[7]*b09)*d;o[1]=(a[2]*b10-a[1]*b11-a[3]*b09)*d;o[2]=(a[13]*b05-a[14]*b04+a[15]*b03)*d;o[3]=(a[10]*b04-a[9]*b05-a[11]*b03)*d;o[4]=(a[6]*b08-a[4]*b11-a[7]*b07)*d;o[5]=(a[0]*b11-a[2]*b08+a[3]*b07)*d;o[6]=(a[14]*b02-a[12]*b05-a[15]*b01)*d;o[7]=(a[8]*b05-a[10]*b02+a[11]*b01)*d;o[8]=(a[4]*b10-a[5]*b08+a[7]*b06)*d;o[9]=(a[1]*b08-a[0]*b10-a[3]*b06)*d;o[10]=(a[12]*b04-a[13]*b02+a[15]*b00)*d;o[11]=(a[9]*b02-a[8]*b04-a[11]*b00)*d;o[12]=(a[5]*b07-a[4]*b09-a[6]*b06)*d;o[13]=(a[0]*b09-a[1]*b07+a[2]*b06)*d;o[14]=(a[13]*b01-a[12]*b03-a[14]*b00)*d;o[15]=(a[8]*b03-a[9]*b01+a[10]*b00)*d; return o; }
// gölge: kameranın önündeki 34 m yarıçap, doku ızgarasına oturur (titremez)
function shadowMatrix(E,r=34,on=27,sh=R.sh,ust=55){ const L=E.sun, e=R.goz, f=R.ileri, c=[e[0]+f[0]*on,R.yolY,e[2]+f[1]*on]; const V=M4.look([L[0]*90,L[1]*90,L[2]*90],[0,0,0],[0,1,0]); const x=V[0]*c[0]+V[4]*c[1]+V[8]*c[2]+V[12], y=V[1]*c[0]+V[5]*c[1]+V[9]*c[2]+V[13], z=V[2]*c[0]+V[6]*c[1]+V[10]*c[2]+V[14], q=2*r/sh.s, X=Math.round(x/q)*q, Y=Math.round(y/q)*q; return M4.mul(M4.ortho(X-r,X+r,Y-r,Y+r,-z-75-r*.5,-z+ust),V); }
// ışığın gördüğü kutuya giren bütün duran nesneler gölge düşürür; kamera görmese bile
const gIc=(S,x,y,z,r,R1)=>Math.abs(S[0]*x+S[4]*y+S[8]*z+S[12])<1+r/R1&&Math.abs(S[1]*x+S[5]*y+S[9]*z+S[13])<1+r/R1;
function golgeListe(S,R1,min){ const e=R.goz, m2=(R1*2+140)**2; for(const b of DN.kova){ if((b.x-e[0])**2+(b.z-e[2])**2>m2||!gIc(S,b.x,b.y,b.z,b.r,R1)) continue; for(const o of b.L){ const m=R.mesh[o.k]; if(o.r<min||m.mat.shadow===false||!gIc(S,o.x,o.y,o.z,o.r,R1)) continue; R.addG(m,o.W); } } }
// uzak gölge haritası: yalnız duran nesneler; 12 m ilerleyince ya da güneş yeterince dönünce yenilenir
const UG={x:1e9,z:0,sx:0,sy:0,sz:0,g:null}; function uzakGolge(E){ const e=R.goz,f=R.ileri,s=E.sun, x=e[0]+f[0]*105,z=e[2]+f[1]*105; if(R.svp2&&UG.g===R.gvao&&(x-UG.x)**2+(z-UG.z)**2<144&&Math.abs(s[0]-UG.sx)+Math.abs(s[1]-UG.sy)+Math.abs(s[2]-UG.sz)<.006) return; UG.x=x; UG.z=z; UG.sx=s[0]; UG.sy=s[1]; UG.sz=s[2]; UG.g=R.gvao; UG.say=(UG.say||0)+1; R.svp2=shadowMatrix(E,150,105,R.sh2,120); for(const m of GGL) m.gg.cnt=0; if(typeof DN!=='undefined'&&DN.hazir) golgeListe(R.svp2,150,1.7); gl.bindFramebuffer(gl.FRAMEBUFFER,R.sh2.fb); gl.viewport(0,0,R.sh2.s,R.sh2.s); gl.clear(gl.DEPTH_BUFFER_BIT); gl.polygonOffset(3,8); golgeCiz(R.svp2,true); gl.polygonOffset(1.5,3); for(const m of GGL) m.gg.cnt=0; }
R.render = function(E,view){ // view: eye,at,fov,roll
  R.resize(); R.tris=R.calls=0; const {w,h}=R; R.s0=E.scroll; R.prep(E,view); const V=R.V, VP=R.VP; { const f=TR.cerceve(R.s0-Math.min(0,view.eye[2]-6)); R.yolY=f.y; E.yon=[R.ileri[0],-R.ileri[1]]; E.kan=1-TR.deniz(R.s0)*.75; E.pn=0; E.plw=E.plw||new Float32Array(20); for(let i=0;i<20;i+=4){ const p=E.pl[i+3]>0?TR.nokta(R.s0-E.pl[i+2],E.pl[i],E.pl[i+1]):[0,0,0]; E.plw.set([p[0],p[1],p[2],E.pl[i+3]],i); if(E.pl[i+3]>0) E.pn=i/4+1; } E.lm=R.lm; if(!(E.lamp>.01&&R.lmN>=0)) E.lm.fill(0); }
  const inv=invert(VP);
  for(const k in R.batches){ const b=R.batches[k]; if(b.cnt){ gl.bindBuffer(gl.ARRAY_BUFFER,b.buf); gl.bufferData(gl.ARRAY_BUFFER,b.arr.subarray(0,b.cnt*b.st),gl.DYNAMIC_DRAW); } }
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
  if(geceMi()&&!G.pas){ sehirAkis(); const t=performance.now(), d=Math.min(.05,(t-(R.inT||t))/1000); R.inT=t; insanAdim(GE.dt===undefined?d:GE.dt,E); }
  // gölge
  gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5,3); gl.activeTexture(gl.TEXTURE12); gl.bindTexture(gl.TEXTURE_2D,null); uzakGolge(E); R.svp=shadowMatrix(E); if(!R.bos&&typeof DN!=='undefined'&&DN.hazir&&!G.pas) golgeListe(R.svp,34,0); gl.bindFramebuffer(gl.FRAMEBUFFER,R.sh.fb); gl.viewport(0,0,R.sh.s,R.sh.s); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5,3); gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D,null); golgeCiz(R.svp); if(typeof arGolge==='function') arGolge(R.svp); gl.disable(gl.POLYGON_OFFSET_FILL);
  const sky=mir=>{ const u=R.P.sky.u; gl.useProgram(R.P.sky.p); setEnv(u,E); gl.uniformMatrix4fv(u.uInv,false,inv); gl.uniform1f(u.uMir,mir); gl.uniform1f(u.uStar,E.star); gl.uniform1f(u.uKara,geceMi()?1:0); bindT(0,R.line,u.uLine); full(); };
  // yansıma
  if(R.ref){ gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D,null); gl.bindFramebuffer(gl.FRAMEBUFFER,R.ref.fb); gl.viewport(0,0,R.ref.w,R.ref.h); gl.clear(gl.DEPTH_BUFFER_BIT); drawBatches(1,E,VP); sehirCiz(E,VP,true); YP.ciz(E,VP,true); arCiz(E,VP,true); sky(-1); drawParts(R.glows,VP,V,E,true); gl.invalidateFramebuffer(gl.FRAMEBUFFER,[gl.DEPTH_ATTACHMENT]); gl.bindTexture(gl.TEXTURE_2D,R.ref.t); gl.generateMipmap(gl.TEXTURE_2D); }
  // ana sahne
  gl.bindFramebuffer(gl.FRAMEBUFFER,R.ms.fb); gl.viewport(0,0,w,h); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT); drawBatches(0,E,VP); YP.ciz(E,VP,false); sehirCiz(E,VP,false); insanCiz(E,VP); arCiz(E,VP,false); drawImp(E,VP);
  { const u=R.P.gnd.u; gl.useProgram(R.P.gnd.p); gl.uniformMatrix4fv(u.uVP,false,VP); setEnv(u,E); setLight(u); gl.uniform1f(u.uTur,TR.L); { const ge=geceMi()&&GE.S&&!G.pas; gl.uniform1f(u.uGe,ge?1:0); bindT(14,ge?GE.S.t:R.white,u.uSn); bindT(15,ge?GE.ky:R.white,u.uKy); if(ge) gl.uniform4f(u.uSs,GE.S.x0,GE.S.z0,1/(GE.S.w*GE.S.q),1/(GE.S.h*GE.S.q)); } bindT(0,R.road,u.uRd); bindT(1,R.roadN,u.uRdN); bindT(2,R.walk,u.uWk); bindT(3,R.walkN,u.uWkN); bindT(8,R.yipra,u.uYr); { const s=geceMi()&&!G.pas&&GE.srt; bindT(5,s?s.i:R.white,u.uSi); bindT(10,s?s.g:R.white,u.uSg); gl.uniform3f(u.uSrt,s?1:0,s?s.w:1,s?s.h:1); }; bindT(4,R.ref?R.ref.t:R.white,u.uRef); gl.uniform1f(u.uRefOn,R.ref?1:0); drawGround(720); }
  if(!G.pas&&E.deniz>0) drawSu(E,VP);
  sky(1); drawParts(R.decals,VP,V,E); gfxCiz(VP,V,E); drawParts(R.parts,VP,V,E); enGonder(VP); drawParts(R.glows,VP,V,E);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,R.ms.fb); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,R.scene.fb); gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT,gl.NEAREST); gl.bindFramebuffer(gl.FRAMEBUFFER,R.ms.fb); gl.invalidateFramebuffer(gl.FRAMEBUFFER,[gl.COLOR_ATTACHMENT0,gl.DEPTH_ATTACHMENT]);
  // bloom
  gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.BLEND); const n=R.bl.length; let src=R.scene; { const u=R.P.down.u; gl.useProgram(R.P.down.p); for(let i=0;i<n;i++){ const d=R.bl[i]; gl.bindFramebuffer(gl.FRAMEBUFFER,d.fb); gl.viewport(0,0,d.w,d.h); bindT(0,src.t,u.uA); gl.uniform2f(u.uPx,1/src.w,1/src.h); gl.uniform1f(u.uFirst,i?0:1); full(); src=d; } }
  { const u=R.P.up.u; gl.useProgram(R.P.up.p); let up=R.bl[n-1]; for(let i=n-2;i>=0;i--){ const d=R.bu[i]; gl.bindFramebuffer(gl.FRAMEBUFFER,d.fb); gl.viewport(0,0,d.w,d.h); gl.disable(gl.BLEND); bindT(0,R.bl[i].t,u.uA); gl.uniform2f(u.uPx,.5/d.w,.5/d.h); gl.uniform1f(u.uK,.5); full(); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE); bindT(0,up.t,u.uA); gl.uniform2f(u.uPx,1/up.w,1/up.h); gl.uniform1f(u.uK,.85); full(); up=d; } gl.disable(gl.BLEND); R.bout=up; }
  // güneş huzmeleri
  const S=[E.sunV[0]*200+view.eye[0],E.sunV[1]*200+view.eye[1]-2,E.sunV[2]*200+view.eye[2],1]; const cw=VP[3]*S[0]+VP[7]*S[1]+VP[11]*S[2]+VP[15]; const sp=[(VP[0]*S[0]+VP[4]*S[1]+VP[8]*S[2]+VP[12])/cw*.5+.5,(VP[1]*S[0]+VP[5]*S[1]+VP[9]*S[2]+VP[13])/cw*.5+.5]; const rayK=cw>0?E.ray*clamp(1.6-Math.max(Math.abs(sp[0]-.5),Math.abs(sp[1]-.5)),0,1):0;
  gl.bindFramebuffer(gl.FRAMEBUFFER,R.ray.fb); gl.viewport(0,0,R.ray.w,R.ray.h); if(rayK>.01){ const u=R.P.ray.u; gl.useProgram(R.P.ray.p); bindT(0,R.bl[1].t,u.uA); gl.uniform2fv(u.uSP,sp); full(); }
  // son işlem
  gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.viewport(0,0,w,h); { const u=R.P.post.u; gl.useProgram(R.P.post.p); bindT(0,R.scene.t,u.uA); bindT(1,R.bout.t,u.uB); bindT(2,R.ray.t,u.uC); gl.uniform1f(u.uExp,E.exp); gl.uniform1f(u.uSpd,E.speedFx||0); gl.uniform1f(u.uT2,E.t%10); gl.uniform1f(u.uRay,rayK); gl.uniform1f(u.uIsi,E.isi||0); gl.uniform1f(u.uHurt,E.hurt||0); { const h=rahat()?1:0; gl.uniform1f(u.uRah,h); gl.uniform1f(u.uSat,E.sat*(1-.1*h)); gl.uniform1f(u.uBl,(E.bloom||.5)*(1-.4*h)); } gl.uniform3fv(u.uLift,E.lift); gl.uniform3fv(u.uGain,E.gain); gl.uniform2f(u.uRes,w,h); { const n=R.q>0?enBukulme(w/h):0; gl.uniform1i(u.uBn,n); if(n) gl.uniform4fv(u.uBz,BZ); } full(); }
  gl.bindVertexArray(null);
};
// ---- dikiz aynası: aynı sahnenin arkaya bakan küçük çizimi. Gölge, yansıma ve parıltı süzgeci yoktur; her karede yenilenmez.
const FS_AYNA=`in vec2 vQ; uniform sampler2D uA; uniform float uExp; uniform vec3 uRk; out vec4 o; vec3 aces(vec3 x){ x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x; vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.432951)+.238081; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.); }
void main(){ vec2 p=(vQ-.5)*uRk.xy; vec2 q=abs(p)-uRk.xy*.5+uRk.z; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-uRk.z; vec3 c=pow(aces(texture(uA,vQ).rgb*uExp),vec3(1./2.2)); o=vec4(c*mix(.80,1.,smoothstep(0.,-6.,d)),smoothstep(.7,-.7,d)); }`;
R.aynaCiz=function(E,view,w,h,sahne){ if(!R.svp||!R.svp2) return false; if(!R.ay||R.ay.w!==w||R.ay.h!==h){ freeRT(R.ay); R.ay=rt(w,h,false,R.fmt); const rd=gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER,rd); gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rd); R.ay.rb=[rd]; }
  const gor=R.gor; R.aynada=1; R.begin(); R.prep(E,view,w/h); const e0=R.goz, V=R.V, VP=R.VP; for(const i of [0,4,8,12]) VP[i]=-VP[i]; /* aynada sağ sol yer değiştirir */ R.gor=(x,y,z,r)=>{ const a=x-e0[0],b=z-e0[2],u=R.ayUz+r; return a*a+b*b<u*u&&gor(x,y,z,r); };
  try{ sahne(); { const f=TR.cerceve(R.s0-Math.min(0,view.eye[2]-6)); R.yolY=f.y; E.yon=[R.ileri[0],-R.ileri[1]]; E.kan=1-TR.deniz(R.s0)*.75; E.pn=0; E.plw=E.plw||new Float32Array(20); for(let i=0;i<20;i+=4){ const p=E.pl[i+3]>0?TR.nokta(R.s0-E.pl[i+2],E.pl[i],E.pl[i+1]):[0,0,0]; E.plw.set([p[0],p[1],p[2],E.pl[i+3]],i); if(E.pl[i+3]>0) E.pn=i/4+1; } E.lm=R.lm; if(!(E.lamp>.01&&R.lmN>=0)) E.lm.fill(0); }
    const inv=invert(VP); for(const k in R.batches){ const b=R.batches[k]; if(b.cnt){ gl.bindBuffer(gl.ARRAY_BUFFER,b.buf); gl.bufferData(gl.ARRAY_BUFFER,b.arr.subarray(0,b.cnt*b.st),gl.DYNAMIC_DRAW); } }
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.bindFramebuffer(gl.FRAMEBUFFER,R.ay.fb); gl.viewport(0,0,w,h); gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
    drawBatches(0,E,VP); if(typeof YP!=='undefined') YP.ciz(E,VP,false); sehirCiz(E,VP,false); arCiz(E,VP,false);
    { const u=R.P.gnd.u; gl.useProgram(R.P.gnd.p); gl.uniformMatrix4fv(u.uVP,false,VP); setEnv(u,E); setLight(u); gl.uniform1f(u.uTur,TR.L); { const ge=geceMi()&&GE.S&&!G.pas; gl.uniform1f(u.uGe,ge?1:0); bindT(14,ge?GE.S.t:R.white,u.uSn); bindT(15,ge?GE.ky:R.white,u.uKy); if(ge) gl.uniform4f(u.uSs,GE.S.x0,GE.S.z0,1/(GE.S.w*GE.S.q),1/(GE.S.h*GE.S.q)); } bindT(0,R.road,u.uRd); bindT(1,R.roadN,u.uRdN); bindT(2,R.walk,u.uWk); bindT(3,R.walkN,u.uWkN); bindT(8,R.yipra,u.uYr); { const s=geceMi()&&!G.pas&&GE.srt; bindT(5,s?s.i:R.white,u.uSi); bindT(10,s?s.g:R.white,u.uSg); gl.uniform3f(u.uSrt,s?1:0,s?s.w:1,s?s.h:1); }; bindT(4,R.white,u.uRef); gl.uniform1f(u.uRefOn,0); drawGround(R.ayUz+20); }
    { const u=R.P.sky.u; gl.useProgram(R.P.sky.p); setEnv(u,E); gl.uniformMatrix4fv(u.uInv,false,inv); gl.uniform1f(u.uMir,1); gl.uniform1f(u.uStar,E.star); if(u.uKara) gl.uniform1f(u.uKara,geceMi()?1:0); bindT(0,R.line,u.uLine); full(); }
    drawParts(R.decals,VP,V,E); drawParts(R.glows,VP,V,E); gl.invalidateFramebuffer(gl.FRAMEBUFFER,[gl.DEPTH_ATTACHMENT]); gl.bindVertexArray(null);
  } finally { R.gor=gor; R.aynada=0; AR.hareketli.length=0; } return true; };
R.ayUz=92; R.aynaBas=function(E,x,y,w,h,r){ if(!R.ay) return; if(!R.P.ayna) R.P.ayna=program(VS_FULL,FS_AYNA); const u=R.P.ayna.u; gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.viewport(x,y,w,h); gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(R.P.ayna.p); bindT(0,R.ay.t,u.uA); gl.uniform1f(u.uExp,E.exp*1.25); gl.uniform3f(u.uRk,w,h,r); full(); gl.disable(gl.BLEND); gl.bindVertexArray(null); };
R.lm=new Float32Array(24); R.fp=new Float32Array(8); R.fd=new Float32Array(4); let PBUF=new Float32Array(8192); R.glows=[];
function drawParts(a,VP,V,E,mir){ if(!a.length) return; const u=R.P.part.u, n=a.length/12; gl.useProgram(R.P.part.p); gl.uniformMatrix4fv(u.uVP,false,VP); gl.uniform3f(u.uRt,V[0],V[4],V[8]); gl.uniform3f(u.uUp,V[1],V[5],V[9]); bindT(0,R.ptex,u.uTex); if(PBUF.length<n*15) PBUF=new Float32Array(n*30); const f=PBUF, q=PC0; let m=0; for(let i=0;i<n;i++){ const o=i*12, x=a[o], c=TR.cerceve(R.s0-a[o+2],q), yh=c.y+TR.yuk(c,x), p=m*15; const wx=c.x+c.cos*x, wz=c.z+c.sin*x; if(!R.gor(wx,yh+a[o+1],wz,a[o+3]*Math.max(1,a[o+9])+.5)) continue; f[p]=wx; f[p+1]=mir?yh-a[o+1]:yh+a[o+1]; f[p+2]=wz; for(let k=3;k<12;k++) f[p+k]=a[o+k]; f[p+12]=c.yaw+(a[o+11]>.5?a[o+8]:0); f[p+13]=c.g; f[p+14]=Math.abs(x)<c.w+.3?-Math.tan(c.b):0; m++; } if(!m) return; gl.bindVertexArray(R.pvao); gl.bindBuffer(gl.ARRAY_BUFFER,R.pbuf); gl.bufferData(gl.ARRAY_BUFFER,f.subarray(0,m*15),gl.DYNAMIC_DRAW); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2,-4); gl.drawArraysInstanced(gl.TRIANGLES,0,6,m); gl.disable(gl.POLYGON_OFFSET_FILL); gl.depthMask(true); gl.disable(gl.BLEND); }
const PC0={};

// ilk kez görünen her model oyunda takılma yapmasın: açılışta hepsini bir kez çiz
R.warm = function(E){ const v={eye:[0,3,8],at:[0,1,-6],fov:1,roll:0}, ol=R.scale; R.scale=.3; R.s0=E.scroll; R.prep(E,v); R.begin(); const M=trs(0,1,-6,0,.02); for(const k in R.mesh){ const m=R.mesh[k], ch=m.near.char; for(const far of [0,1,2]){ const W=TR.cevir(M,R.s0); R.addW(k,W,W.h,ONE,ZERO,far,ch?[0,0,0,0,0,0,0,0]:null); } } R.decal(0,-6,1,1,.5); R.glow(0,1,-6,1,1,1,1); R.parts.length=0; R.parts.push(0,1,-6,.1,1,1,1,1,0,1,0,0); for(let i=0;i<2;i++) R.render(E,v); R.begin(); R.parts.length=0; R.scale=ol; for(const k in R.batches){ const b=R.batches[k], n=b.st*(b.char?64:96); if(b.arr.length<n) b.arr=new Float32Array(n); } PBUF=new Float32Array(15*2400); };
// yarış başlamadan pistin farklı yerlerini küçük boyutta gerçekten çizer: doku, tampon ve shader telefonda ilk kez yarışta karşılaşılmaz
R.tur = function(yerler){ const ol=R.scale; R.scale=.3; for(const s of yerler){ E=envAt(s,1); const v={eye:[0,3.2,6],at:[0,.6,-9],fov:1.1,roll:0}; R.begin(); R.prep(E,v); drawStreet(E,6); R.render(E,v); } R.begin(); R.scale=ol; R.key=''; };
