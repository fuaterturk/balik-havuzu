// Shared GLSL. World units: the pond is seen straight from above, x right, y up.
export const common = /*glsl*/`
precision highp float;
#define GOL ${globalThis.GOL | 0}
uniform vec2 uView; uniform float uTime;
const vec3 SUN = vec3(-.46,.56,.69);
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 hash2(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
// The same kind of noise read from a small picture: far less work for the phone.
uniform sampler2D uNoise; float soft(vec2 p){ vec2 i=floor(p),f=fract(p); return texture2D(uNoise,(i+f*f*(3.-2.*f)+.5)/256.).r; }
float softbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*soft(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.3; a*=.5; } return s; }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*noise(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.3; a*=.5; } return s; }
const vec2 WORLD=vec2(24.,32.);
// Signed distance to the bank (negative = water). Mirrored in game.js.
float pond(vec2 p){
#if GOL==3
  { return p.y-5.0+.7*sin(p.x*.6+1.)+.3*sin(p.x*1.5); }
#elif GOL==1
  { float s=p.y-4.6+.9*sin(p.x*.55+.6)+.35*sin(p.x*1.3); return s; }
#elif GOL==5
  { return max(p.y-5.6-.9*sin(p.x*.5+2.2)+.25*sin(p.x*1.4),2.4-length(p-vec2(2.6,-5.2))); }
#endif
  vec2 q=abs(p)-vec2(10.8,14.8)+4.; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-4.;
  d+=.35*sin(p.x*.55+1.)+.3*sin(p.y*.47+p.x*.3)+.12*sin(p.x*1.7+p.y*1.1);
  d=max(d,3.1-length(p-vec2(-3.5,13.8))); d=max(d,1.7-length(p-vec2(.6,-2.6))); d=max(d,2.6-length(p-vec2(8.6,7.4))); d=max(d,1.5-length(p-vec2(5.6,8.3)));
  d=max(d,2.4-length(p-vec2(-10.4,3.2))); return max(d,2.6-length(p-vec2(-1.5,-15.))); }
float depthAt(vec2 p){
#if GOL==1
  return .10+1.75*smoothstep(.2,-9.5,pond(p)+.9*sin(p.x*.5+p.y*.3));
#elif GOL==3
  return .5+1.5*smoothstep(.2,-3.5,pond(p));
#elif GOL==5
  return .15+.95*smoothstep(.1,-4.5,pond(p)+.5*sin(p.x*.6+p.y*.4));
#endif
  vec2 q=p-vec2(4.5,-9.5); return smoothstep(.1,-2.8,pond(p))*(1.+.8*exp(-dot(q,q)/17.)); }
uniform vec2 uSimC,uSimV; vec2 su(vec2 p){ return (p-uSimC)/uSimV+.5; }
// Sunlight falling through a tree above the pond.
float dapple(vec2 p){
#if GOL==1
  return 1.06;
#elif GOL==5
  return 1.02;
#elif GOL==3
  return .98;
#endif
  vec2 w=vec2(sin(uTime*.23),cos(uTime*.19))*.12;
  float n=soft(p*.55+w+3.)*.62+soft(p*1.5-w*2.)*.38; return mix(.42,1.12,smoothstep(.3,.62,n)); }
vec3 tone(vec3 c){ c*=1.02; c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); return pow(clamp(c,0.,1.),vec3(1./2.2)); }
`;
export const quadV = /*glsl*/`uniform vec2 uView,uCam; varying vec2 P; varying vec2 U;
void main(){ U=uv; P=(uv-.5)*uView+uCam; gl_Position=vec4(position.xy,0.,1.); }`;

export const simF = common + /*glsl*/`
varying vec2 P,U; uniform sampler2D uSim; uniform vec2 uPx,uSlide; uniform vec4 uDrops[48]; uniform int uN; uniform float uK;
float at(vec2 o,float h){ vec2 u=U+o*uPx; vec4 t=texture2D(uSim,u+uSlide); return t.b>.5?h:t.r; }   // b marks land
void main(){ if(pond(P)>.12){ gl_FragColor=vec4(0,0,1,1); return; }
  vec2 s=texture2D(uSim,U+uSlide).rg; vec2 ed=abs(U+uSlide-.5); if(max(ed.x,ed.y)>.5) s=vec2(0); float h=s.r;
  float a=(at(vec2(1,0),h)+at(vec2(-1,0),h)+at(vec2(0,1),h)+at(vec2(0,-1),h))*.2
         +(at(vec2(1,1),h)+at(vec2(-1,1),h)+at(vec2(1,-1),h)+at(vec2(-1,-1),h))*.05;
  s.g+=(a-h)*1.5; s.g*=1.-.0075*uK; s.r=(h+s.g)*(1.-.0012*uK);
  for(int i=0;i<48;i++){ if(i>=uN) break; vec4 d=uDrops[i]; vec2 q=(P-d.xy)/d.z; float r=dot(q,q);
    if(r<9.) s.g+=d.w*uK*(1.-r*.5)*exp(-r); }
  s*=smoothstep(.5,.47,max(abs(U.x-.5),abs(U.y-.5)));
  gl_FragColor=vec4(clamp(s,-.4,.4),0,1); }`;

// Baked once: pebbled floor.
export const floorF = common + /*glsl*/`
varying vec2 P;
vec4 stones(vec2 p,float seed){ p+=.18*vec2(noise(p*1.7),noise(p*1.7+9.)); vec2 g=floor(p),f=fract(p); float a=9.,b=9.; vec2 id;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y),h=hash2(g+o+seed); vec2 r=o+.12+h*.76-f;
    float an=h.x*6.28; r=mat2(cos(an),sin(an),-sin(an),cos(an))*r; r.x*=.72+h.y*.3; float d=length(r)*(1.+.35*h.y);
    if(d<a){b=a;a=d;id=g+o;} else if(d<b) b=d; }
  float e=b-a; float dome=sqrt(clamp(e*1.9,0.,1.))*(1.-a*.45); return vec4(dome,e,id+seed); }
float H; vec3 C;
float layers(vec2 p,out vec4 pick,out float lay){
  vec4 s=stones(p*7.,3.); float h=s.x*.075; pick=s; lay=0.;
  vec4 m=stones(p*3.1,17.); float keep=step(.42,hash(m.zw+2.)); float mh=(m.x*.24+.0)*keep-(1.-keep); mh-=.045;
  if(m.x>.3&&mh>h){h=mh;pick=m;lay=1.;}
  vec4 b=stones(p*1.05+4.,41.); keep=step(.74,hash(b.zw+5.)); mh=b.x*.62*keep-(1.-keep)-.2;
  if(b.x>.35&&mh>h){h=mh;pick=b;lay=2.;}
  return h+fbm(p*24.)*.012; }
void main(){
  vec4 k,k2; float l,l2,e=.012; float h=layers(P,k,l);
  vec3 n=normalize(vec3(h-layers(P+vec2(e,0),k2,l2),h-layers(P+vec2(0,e),k2,l2),e*1.1));
  float r=hash(k.zw+.5),r2=hash(k.zw+7.7);
  vec3 c=mix(vec3(.17,.155,.125),vec3(.36,.31,.23),r);
  c=mix(c,vec3(.34,.21,.12),step(.8,r2)*.7); c=mix(c,vec3(.56,.54,.47),step(.93,r2)); c=mix(c,vec3(.10,.115,.115),step(r2,.2)*.85);
  c*=.72+.56*fbm(P*(l>1.?9.:19.)+r*30.);
  c*=mix(1.,.86+.3*sin(dot(P,vec2(cos(r*6.),sin(r*6.)))*38.+fbm(P*6.)*7.),step(.6,r)*.5);
  float alg=smoothstep(.43,.7,fbm(P*.85+11.)+.16*n.z-.08); c=mix(c,vec3(.10,.145,.045)*(.6+fbm(P*30.)),alg*.62);
  float silt=smoothstep(.42,.75,fbm(P*.6+31.)); c=mix(c,vec3(.23,.19,.12)*(.75+.5*fbm(P*14.)),silt*.5*(1.-smoothstep(.1,.4,h)));
  float ao=mix(.32,1.,smoothstep(0.,.42,k.x)); float dif=max(dot(n,SUN),0.);
  c*=ao*(dif*1.45+.32);
#if GOL==1
  { vec2 q=P+.5*vec2(noise(P*.9),noise(P*.9+7.)); float rp=sin(q.y*8.5+q.x*1.6+3.*fbm(q*.8)),rx=cos(q.y*8.5+q.x*1.6+3.*fbm(q*.8)); vec3 sd=mix(vec3(.60,.47,.29),vec3(.74,.62,.42),fbm(P*2.2)); sd*=.86+.20*fbm(P*34.)+.13*rx*(.4+.6*noise(P*.7)); sd*=.95+.05*rp;
    float k=step(.90,hash(floor(P*5.)))*0.; float peb=smoothstep(.70,.78,fbm(P*.75+21.)); c=mix(sd,c*1.25,peb*step(.3,k2.x)*.75); }
#elif GOL==3
  c=mix(c,vec3(.30,.40,.46)*(.5+dif*.8)*ao,.55);
#elif GOL==5
  { vec3 sd=mix(vec3(.30,.26,.13),vec3(.42,.36,.20),fbm(P*2.))*(.75+.5*fbm(P*26.)); c=sd*vec3(1.35,1.32,1.25); }
#endif
  gl_FragColor=vec4(sqrt(c),1); }`;

// Baked once: bank ground (alpha = land).
export const landF = common + /*glsl*/`
varying vec2 P;
void main(){ float d=pond(P); float n=fbm(P*9.),m=fbm(P*2.2+4.); float e=.02;
  float g=(fbm(P*22.)-fbm((P+SUN.xy*e)*22.))*2.4;
  vec3 c=mix(vec3(.055,.045,.03),vec3(.075,.12,.028),smoothstep(.35,.6,m))*(.55+1.1*n)*(1.-g);
#if GOL==1
  { vec2 q=P; float t=fbm(q*3.),z=fbm(q*30.); c=mix(vec3(.60,.50,.36),vec3(.72,.62,.47),t)*(.84+.26*z)*(1.-g*.35); c*=mix(vec3(.50,.47,.45),vec3(1.),smoothstep(.15,1.5,d+(t-.5)*.7)); }
  { float sa=smoothstep(-.35,.10,d+(n-.5)*.12); gl_FragColor=vec4(sqrt(c)*sa,sa); return; }
#elif GOL==3
  { float t=fbm(P*1.3),z=fbm(P*14.); c=mix(vec3(.66,.74,.84),vec3(.93,.95,.98),smoothstep(.25,.70,t))*(.90+.16*z); c*=mix(.70,1.,smoothstep(.0,.7,d)); float sa=smoothstep(-.12,.10,d+(n-.5)*.25); gl_FragColor=vec4(sqrt(c)*sa,sa); return; }
#elif GOL==5
  { float t=fbm(P*2.6),z=fbm(P*26.),ms=smoothstep(.7,1.9,d+(fbm(P*1.4)-.5)*1.5); vec3 sd=mix(vec3(.50,.42,.28),vec3(.62,.53,.37),t)*(.80+.34*z); c=mix(sd,mix(vec3(.06,.13,.025),vec3(.15,.24,.05),fbm(P*7.))*(.6+.8*z),ms); c*=mix(.55,1.,smoothstep(.05,.9,d)); float sa=smoothstep(-.30,.10,d+(n-.5)*.15); gl_FragColor=vec4(sqrt(c)*sa,sa); return; }
#endif
  c*=smoothstep(-.1,.8,d)*.7+.3; float a=smoothstep(-.03,.05,d+(n-.5)*.2); gl_FragColor=vec4(sqrt(c)*a,a); }`;
export const rockV = /*glsl*/`attribute vec4 aR; attribute vec2 aS; uniform vec2 uView,uCam; varying vec2 Q,P; varying vec4 R; varying vec2 S;
void main(){ Q=position.xy*3.2; R=aR; S=aS; float c=cos(aR.w),s=sin(aR.w); vec2 q=Q*vec2(aR.z,aR.z*aS.x);
  P=aR.xy+mat2(c,s,-s,c)*q; gl_Position=vec4((P-uCam)/uView*2.,0,1); }`;
export const rockF = common + /*glsl*/`
varying vec2 Q,P; varying vec4 R; varying vec2 S;
float rad(vec2 q){ float a=atan(q.y,q.x); vec2 k=vec2(cos(a),sin(a)); float l=pow(pow(abs(q.x),2.7)+pow(abs(q.y),2.7),1./2.7);
  return l*(1.+.42*(noise(k*1.5+S.y*50.)-.4)); }
float hgt(vec2 q){ float d=rad(q); vec2 w=q*1.5+S.y*90.; float r=abs(fbm(w)-.5)*1.1;
  return pow(max(1.-d*d*d,0.),.42)*(.62+.42*fbm(w*.8+5.)-r*.34)+(fbm(q*R.z*24.+S.y*20.)-.5)*.055/R.z*.45; }
void main(){ float d=rad(Q),e=.016; float ca=cos(R.w),sa=sin(R.w); mat2 M=mat2(ca,sa,-sa,ca);
  float aa=fwidth(d); float a=1.-smoothstep(1.-aa*1.5,1.,d);
  vec2 so=(transpose(M)*SUN.xy)*.3; float sh=.62*(1.-smoothstep(.72,1.45,rad(Q+so)));
  if(a<=0.){ gl_FragColor=vec4(0,0,0,sh); return; }
  float h=hgt(Q); vec2 g=vec2(h-hgt(Q+vec2(e,0)),h-hgt(Q+vec2(0,e)))/e; g=M*(g*.62);
  vec3 n=normalize(vec3(g,1)); vec2 W=Q*R.z+S.y*40.;
  float f=fbm(W*4.),f2=fbm(W*17.); vec3 c=mix(vec3(.17,.165,.15),vec3(.38,.355,.30),S.y); c*=.55+.9*f; c*=.72+.56*f2;
  c=mix(c,vec3(.45,.43,.36),smoothstep(.62,.72,fbm(W*6.+8.))*.5);
  float moss=smoothstep(.5,.64,fbm(W*1.7+2.)+.18*(d-.6)); c=mix(c,vec3(.085,.14,.025)*(.4+1.3*f2),moss*.85);
  c*=mix(.42,1.,smoothstep(-.16,.12,pond(P)));
  c*=(max(dot(n,SUN),0.)*1.75+.3*n.z+.06)*mix(.35,1.,smoothstep(1.,.72,d));
  float al=max(a,sh*(1.-a)); gl_FragColor=vec4(sqrt(max(c,0.))*a,a+sh*(1.-a)); }`;

// The dancing light repeats, so one small tile of it is drawn per picture and laid over the whole floor.
export const webF = `precision highp float; varying vec2 U; uniform float uTime;
float web(vec2 p,float t){ vec2 i=p; float c=0.; for(int n=0;n<4;n++){ float s=t*(1.-3.5/float(n+1));
   i=p+vec2(cos(s-i.x)+sin(s+i.y),sin(s-i.y)+cos(s+i.x)); c+=1./length(vec2(p.x/(sin(i.x+s)/.006),p.y/(cos(i.y+s)/.006))); }
  c/=4.; c=1.17-pow(c,1.4); return pow(abs(c),8.); }
void main(){ gl_FragColor=vec4(vec3(min(web(U*6.28318-250.,uTime*.42+20.),1.6)/1.6),1.); }`;
// Floor + shadows + caustics, everything the water will bend.
export const bedF = common + /*glsl*/`
varying vec2 P,U; uniform sampler2D uFloor,uShade,uSim,uWeb; uniform vec2 uPx; uniform float uK;
void main(){ float d=depthAt(P); vec2 u=su(P),w=P/WORLD+.5;
  float h=texture2D(uSim,u).r; vec2 x=vec2(uPx.x*1.5,0),y=vec2(0,uPx.y*1.5);
  float l=texture2D(uSim,u+x).r,r=texture2D(uSim,u-x).r,b=texture2D(uSim,u+y).r,t=texture2D(uSim,u-y).r;
  vec2 g=vec2(l-r,b-t)/uK; float foc=clamp((4.*h-l-r-b-t)*42./(uK*uK),-.5,1.8);
  vec3 c=mix(texture2D(uFloor,w).rgb,texture2D(uFloor,w,2.).rgb,min(d*.6,1.)); c*=c;
  vec2 q=P*1.25+g*9.+vec2(soft(P*.7),soft(P*.7+5.))*2.;
  float ca=texture2D(uWeb,q/6.28318).r*1.6;
  float sun=dapple(P); float sh=texture2D(uShade,U).r;
  c*=sun*(1.-sh*.72)*(.78+ca*.62*mix(.35,1.,d)+foc);
#if GOL==1
  c*=exp(-d*vec3(1.75,.55,.36)); c+=vec3(.000,.030,.062)*min(d,1.9)*(.75+.4*sun);
#elif GOL==3
  c*=exp(-d*vec3(1.55,.62,.42)); c+=vec3(.004,.062,.100)*min(d,2.)*(.6+.5*sun);
#elif GOL==5
  c*=exp(-d*vec3(1.55,.38,.62)); c+=vec3(.000,.040,.034)*min(d,1.2)*(.7+.4*sun);
#else
  c*=exp(-d*vec3(1.55,.92,1.38)); c+=vec3(.010,.026,.015)*min(d,1.)*(.6+.5*sun);
#endif
  gl_FragColor=vec4(c,1); }`;
export const blurF = `precision highp float; varying vec2 U; uniform sampler2D uT; uniform vec2 uD;
void main(){ float s=0.; for(int i=-4;i<=4;i++){ float f=float(i); s+=texture2D(uT,U+uD*f).r*exp(-f*f*.12); } gl_FragColor=vec4(vec3(s/4.95),1); }`;

// The surface.
// The ice floes, each drawn once into its own tile (colour already weighed with its cover; colour as a root, so that eight bits are enough).
export const FLOE = [[-2.3, .9, 1.55, 1.3], [.75, -2.9, 1.75, 4.1], [1.5, 2.1, .62, 2.2], [-3.0, -2.2, .50, 5.7], [-1.7, -4.6, .72, 3.3], [1.55, .25, .36, .7]];
export const floeF = common + /*glsl*/`
varying vec2 U; uniform vec4 uFloe[6];
// a floating slab: convex with uneven sides. x = distance to its edge, yz = direction of the nearest side
vec3 slab(vec2 q,float r,float k){ float m=-9.; vec2 n=vec2(0); for(int i=0;i<8;i++){ float a=(float(i)+.55*hash(vec2(k,float(i))))*.7854+k; vec2 u=vec2(cos(a),sin(a)); float e=dot(q,u)-r*(.80+.32*hash(vec2(float(i)+3.,k))); if(e>m){ m=e; n=u; } } return vec3(m+.10*(softbm(q*2.6+k)-.5)+.03*soft(q*9.),n); }
void main(){ vec2 g=U*vec2(3.,2.),k=min(floor(g),vec2(2.,1.)); vec4 f=uFloe[int(k.x+k.y*3.+.5)]; vec2 q=(fract(g)*2.-1.)*(f.z*1.45+.75),P=q+f.xy; vec4 c=vec4(0.);
  #define LAY(col,al) { float A=al; c=c*(1.-A)+vec4((col)*A,A); }
  vec3 sh=slab(q+vec2(-.30,.36),f.z,f.w),un=slab(q+vec2(-.05,.08),f.z*1.13,f.w),s1=slab(q,f.z,f.w),s0=slab(q+vec2(-.09,.13),f.z,f.w);
  LAY(vec3(0.),.40*smoothstep(.30,-.35,sh.x)) LAY(mix(vec3(.05,.30,.36),vec3(.20,.56,.60),smoothstep(-.1,-.35,un.x)),smoothstep(.12,-.30,un.x+.25*(softbm(P*1.7+f.w)-.5))*.85)
  float wall=smoothstep(.015,-.015,s0.x); LAY(mix(vec3(.22,.50,.62),vec3(.45,.70,.78),soft(vec2(P.x*9.,P.y*2.))),wall)
  float top=smoothstep(.012,-.012,s1.x),t=softbm(P*1.5+f.w),z=softbm(P*13.); vec3 sn=mix(vec3(.66,.76,.86),vec3(.90,.94,.97),smoothstep(.25,.65,t))*(.90+.14*z); sn*=1.+.16*dot(s1.yz,normalize(SUN.xy))*smoothstep(-.16,-.02,s1.x); sn=mix(sn,vec3(.50,.72,.82),smoothstep(-.06,.0,s1.x)*.35); LAY(sn,top)
  LAY(vec3(.75,.88,.92),smoothstep(.05,.0,abs(s0.x-.05))*(1.-wall)*(1.-top)*.35*soft(P*5.))
  gl_FragColor=vec4(sqrt(max(c.rgb,0.)),c.a); }`;
export const waterF = common + /*glsl*/`
varying vec2 P,U; uniform vec2 uCam; uniform sampler2D uBed,uSim,uBank,uShade; uniform vec2 uPx; uniform float uCell,uMurk,uIce; uniform vec3 uSeason; uniform vec4 uHole[4]; uniform sampler2D uFrost,uPaint,uFloes; uniform vec4 uFloe[6]; uniform vec4 uPBox; uniform vec2 uPLook;
// distance to the nearest edge between splinters, and a number for that splinter
vec2 splinter(vec2 p){ vec2 g=floor(p),f=fract(p); float a=9.,b=9.,id=0.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 c=vec2(i,j),h=hash2(g+c),q=c+h-f; float d=length(q); if(d<a){ b=a; a=d; id=h.x; } else if(d<b) b=d; } return vec2(b-a,id); }
vec2 breeze(vec2 p){ float e=.06,t=uTime; 
  #define W(q) (soft((q)*2.1+vec2(t*.35,t*.22))+.5*soft((q)*4.6-vec2(t*.5,-t*.3)))
  float a=W(p); return vec2(W(p+vec2(e,0))-a,W(p+vec2(0,e))-a)/e; }
void main(){
  vec2 x=vec2(uPx.x,0),y=vec2(0,uPx.y),u=su(P);
  vec2 g=vec2(texture2D(uSim,u+x).r-texture2D(uSim,u-x).r,texture2D(uSim,u+y).r-texture2D(uSim,u-y).r)/(2.*uCell);
  g=g*.9/(1.+length(g)*1.5); float ice=uIce,rim=0.,crack=0.;
  // Winter: uFrost holds the thickness of the ice (r) and how badly it is cracked (g); uHole the spots that were knocked on.
  float thin=0.,lip=0.; if(uIce>0.){ vec2 q=P/WORLD+.5,e=vec2(.13,0.)/WORLD.x; vec2 w=(vec2(soft(P*6.),soft(P*6.+9.))-.5)*.10/WORLD; vec4 m=texture2D(uFrost,q+w); vec2 o1=vec2(.13,0.)/WORLD,o2=vec2(0.,.13)/WORLD;
    float av=.25*(texture2D(uFrost,q+w+o1).r+texture2D(uFrost,q+w-o1).r+texture2D(uFrost,q+w+o2).r+texture2D(uFrost,q+w-o2).r); float sheet=smoothstep(.40,.54,m.r); thin=sheet*(1.-smoothstep(.55,1.,m.r)); ice=uIce*sheet*(1.-.55*thin);
    rim=sheet*smoothstep(.98,.60,av)*(1.-.6*thin); lip=(1.-sheet)*smoothstep(.3,.8,texture2D(uFrost,q+w+vec2(-.12,.16)/WORLD).r);
    if(m.g>.01&&sheet>0.){ vec2 v=splinter(P*1.9+soft(P*2.)*.5),v2=splinter(P*4.3+7.); crack=smoothstep(.075,.0,v.x)*smoothstep(1.-m.g,1.25-m.g,.35+.65*v.y)+.7*smoothstep(.09,.0,v2.x)*smoothstep(.55,.95,m.g); crack*=sheet; rim+=.16*m.g*step(.6,v.y)*sheet; } }
  if(uIce>0.) for(int i=0;i<4;i++){ vec4 h=uHole[i]; if(h.w<.5) continue; vec2 q=P-h.xy; float r=length(q); if(r>3.2) continue; float a=atan(q.y,q.x);
    if(h.w>0.){ float k=(a+.55*(soft(vec2(r*4.,h.x*5.))-.5)+h.y)/6.28318*9.,l=abs(fract(k)-.5)/9.*6.28318*r,len=(.45+.42*h.w)*(.6+.7*soft(vec2(floor(k)*3.7,h.x))); crack=max(crack,smoothstep(.030+.010*h.w,.0,l)*smoothstep(len,len*.7,r));
      float ring=abs(r+.16*soft(vec2(a*5.,h.y))-.34*h.w); crack=max(crack,smoothstep(.03,0.,ring)*step(1.5,h.w)*step(.45,soft(vec2(a*3.,h.x+h.w)))); } }
  vec2 s=(g+breeze(P)*.017)*(1.-ice*.97);
  float k=.13+.16*min(depthAt(P),1.); vec2 o=-s*k/uView;
  vec3 c=vec3(texture2D(uBed,U+o*.96).r,texture2D(uBed,U+o).g,texture2D(uBed,U+o*1.05).b);
  if(uMurk>.002) c=mix(c,vec3(.108,.098,.036)+.05*soft(P*1.3+uTime*.05)-.025*soft(P*4.1-uTime*.04),uMurk*(.52+.16*soft(P*.55+uTime*.02)));
  vec3 n=normalize(vec3(-s,1.)); float sun=dapple(P);
  // uPaint: paint on the surface, or a thing that lies under it. uPLook.x: how far the paint has melted away, uPLook.y: how deep the thing lies.
  if(uPBox.z>0.){ float m=uPLook.x,deep=uPLook.y; vec2 w1=vec2(soft(P*1.5+uTime*.10),soft(P*1.5+9.-uTime*.09))-.5,w2=vec2(soft(P*4.5-uTime*.12),soft(P*4.5+5.))-.5; vec2 q=(P-uPBox.xy-s*(.10+.45*deep)+(w1*2.2+w2*.9)*m+w2*(deep>0.?0.:.055))/uPBox.zw+.5;
    if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){ vec4 a=texture2D(uPaint,q); vec3 pc=a.rgb*a.rgb;
      if(deep>0.){ pc=mix(pc*(.55+.6*sun),c*.75+vec3(.008,.022,.014),deep*.62); c=mix(c,pc,smoothstep(.1,.8,a.a)); }
      else { float t=soft(P*5.+w1*4.),al=smoothstep(m*.62,m*.62+.30,a.a*(1.-m*.35)*(1.-m*(.2+.6*t)))*(1.-smoothstep(.55,1.,m)); float edge=smoothstep(.25,.65,a.a)*smoothstep(1.,.8,a.a); pc*=(.72+.42*t)*(.66+.45*sun)*(1.-.22*edge); c=mix(c,pc,al*(.93-.35*m)); } } }
  vec2 rp=P*.42+n.xy*3.4+2.; float leaf=smoothstep(.40,.60,softbm(rp));
#if GOL==1||GOL==3||GOL==5
  leaf=.55;
#endif

  vec3 sky=mix(vec3(.012,.03,.012),vec3(.50,.66,.74),leaf); float F=.035+.55*pow(1.-n.z,1.5);
  c=mix(c,sky,F); 
  c+=vec3(1.,.93,.78)*max(dot(g,-SUN.xy),0.)*.34*sun;
  c*=1.-min(max(dot(g,SUN.xy),0.)*.95,.42);
  vec3 hv=normalize(SUN+vec3(0,0,1)); float sp=max(dot(n,hv),0.);
  c+=vec3(1.,.94,.8)*(pow(sp,500.)*.35+pow(sp,60.)*.06)*sun;
  c*=1.-.38*lip;
  if(ice+rim+crack>0.){ float f=softbm(P*.55+3.),v=soft(P*1.9+f*2.),vein=smoothstep(.035,.0,abs(soft(P*.9+11.+f)-.5))+.6*smoothstep(.02,.0,abs(soft(P*2.1+31.)-.5)),dust=smoothstep(.55,.72,f+.10*soft(P*9.));
    vec3 ic=mix(vec3(.30,.47,.55),vec3(.50,.66,.72),v)*(.62+.45*sun); 
#if GOL==3
    dust=smoothstep(.50,.78,f+.10*soft(P*9.)+.42*smoothstep(-2.6,.1,pond(P))); c=mix(c,vec3(.20,.36,.43),ice*(.22+.10*v)); c+=vec3(.26,.32,.34)*smoothstep(.014,.0,abs(softbm(P*.42+11.)-.5))*ice*.6; c=mix(c,vec3(.70,.78,.84),dust*ice*.62);
#else
    c=mix(c,ic,ice*(.24+.24*v)); c+=vec3(.30,.36,.38)*vein*ice*.55; c=mix(c,vec3(.72,.79,.84)*(.6+.45*sun),dust*ice*.56);
#endif

    c=mix(c,vec3(.86,.93,.97),clamp(crack*uIce*.9+rim*uIce*.85,0.,1.)); }
  vec4 b=texture2D(uBank,P/WORLD+.5); if(b.a>.003){ vec3 bc=b.rgb/max(b.a,.004); bc*=bc; if(uSeason.y>0.){ float bg=dot(bc,vec3(.3,.5,.2)); bc=mix(bc,bg*mix(vec3(2.1,1.,.3),vec3(1.9,1.35,.35),soft(P*2.2)),uSeason.y*.6); } if(uSeason.x>0.) bc=mix(bc,vec3(.60,.66,.73)*(.8+.3*soft(P*8.)),uSeason.x*smoothstep(.43,.52,softbm(P*.8+7.)+.16*soft(P*5.)+.05*soft(P*17.))*.94);
  if(uSeason.z>0.) bc=mix(bc,vec3(.80,.42,.52),uSeason.z*step(.86,soft(P*15.))*.7); c=c*(1.-b.a)+bc*b.a*sun*1.05; }
#if GOL==3
  { float d0=pond(P); for(int i=0;i<6;i++){ vec4 f=uFloe[i]; vec2 q=P-f.xy-vec2(.10*sin(uTime*.3+f.w),.08*cos(uTime*.26+f.w)); float R=f.z*1.45+.75; if(max(abs(q.x),abs(q.y))>R*.99) continue;
      vec4 a=texture2D(uFloes,(vec2(mod(float(i),3.),floor(float(i)/3.))+q/R*.5+.5)/vec2(3.,2.)); c=c*(1.-a.a)+a.rgb*a.rgb; }
    c=mix(c,vec3(.85,.93,.95),smoothstep(.09,.0,abs(d0+.16+.10*sin(uTime*.5)+.2*(soft(P*2.)-.5)))*.6); }
#elif GOL==1
  float d=pond(P); if(d>-5.2&&d<.3){ float w=(softbm(P*.9+uTime*.04)-.5)*1.1; float n1=softbm(P*3.2+vec2(0.,uTime*.12)),n2=softbm(P*8.5-uTime*.05); float web=smoothstep(.10,.0,abs(n1-.5))*.6+smoothstep(.07,.0,abs(n2-.5))*.4;
    float e=d+.32+w*.45,edge=smoothstep(.075,.0,abs(e))*.85, wash=smoothstep(1.5,.0,-e)*step(e,0.)*web*.55;
    float br=d+3.1+w*1.5,line=smoothstep(.16,.0,abs(br))*smoothstep(.40,.60,soft(vec2(P.x*.45+3.,1.)))*(.55+.6*n2),tail=smoothstep(1.5,.0,br)*step(0.,br)*web*.42*smoothstep(.36,.6,soft(vec2(P.x*.45+3.,1.)));
    c*=1.-.10*smoothstep(.5,.0,abs(br+.45)); c=mix(c,vec3(.90,.95,.96),clamp(edge+wash+line+tail,0.,.95)*step(d,.3)); }
#endif
  // little waterfall on the right bank
  vec2 f=P-vec2(10.5,1.2); if(GOL!=1&&GOL!=3&&GOL!=4&&GOL!=5&&f.x>-3.&&abs(f.y)<3.){ float ed=abs(f.y)+.35*soft(vec2(P.x*1.6,f.y>0.?3.:9.));
    float strip=smoothstep(1.,.82,ed)*smoothstep(-.35,.15,f.x+.3*soft(P*3.)); float st=soft(vec2(P.x*1.1+uTime*2.6,P.y*8.))*.6+soft(vec2(P.x*2.6+uTime*4.,P.y*17.))*.4;
    c=mix(c,mix(vec3(.05,.13,.12),vec3(.62,.75,.76),smoothstep(.36,.78,st))*(.65+.4*soft(P*2.3)),strip*.95);
    float fo=smoothstep(2.1,.1,length(f*vec2(1.,1.15)))*(1.-strip)*(1.-b.a); float bu=soft(P*4.+vec2(uTime*1.5,0.))*.5+soft(P*11.+vec2(uTime*2.3,1.))*.3+soft(P*27.+vec2(uTime*2.6,4.))*.2; c=mix(c,vec3(.66,.78,.78),smoothstep(.62,1.12,fo*.72+bu*.85)*.9); }
  c*=1.-.32*smoothstep(.55,1.05,length(U-.5)*1.25);
  gl_FragColor=vec4(tone(c),1); }`;

// Koi: spine is a uniform polyline; all fins hang off it.
export const fishV = /*glsl*/`
attribute vec4 aP; // part, a, b, side
uniform vec2 uView,uCam,uShift; uniform vec4 uG; uniform float uKind; uniform vec2 uSp[14]; uniform float uL,uFold,uFlap,uGrow; varying vec4 A; varying vec2 N,P; varying float Wd;
vec2 sp(float u){ float f=clamp(u,0.,.9999)*13.; int i=int(f); float t=fract(f);
  vec2 b=uSp[i],c=uSp[min(i+1,13)],a=i>0?uSp[i-1]:2.*b-c,d=i<12?uSp[i+2]:2.*c-b;
  return .5*(2.*b+(c-a)*t+(2.*a-5.*b+4.*c-d)*t*t+(3.*b-a-3.*c+d)*t*t*t); }
float wid(float u){
  if(uKind>2.5&&uKind<3.5){ float n=sqrt(clamp(u/.035,0.,1.)); return n*mix(.42,1.,smoothstep(.05,.27,u))*mix(1.,.24,smoothstep(.66,.97,u)); }
  if(uKind>3.5&&uKind<4.5){ float k=clamp(u/.11,0.,1.); return sqrt(k*(2.-k))*mix(1.32,.13,smoothstep(.12,1.,u)); }
  float n=sqrt(clamp(u/.13,0.,1.)*(2.-clamp(u/.13,0.,1.)));
  return mix(.60,1.,smoothstep(.02,.32,u))*n*mix(1.,.17,smoothstep(.36,.98,u)); }
void main(){ A=aP; float S=.76; // body share of the spine
  float u=aP.x<.5?aP.y*S:aP.x<1.5?S*.97+aP.y*(1.-S*.97):aP.w>0.?aP.z:aP.z; vec2 pos,r;
  if(aP.x<1.5||aP.x>3.5){ if(aP.x>3.5) u=(.34+aP.y*.32)*S;
    vec2 t=normalize(sp(u+.012)-sp(u-.012)+1e-5); r=vec2(t.y,-t.x);
    float w=aP.x<.5?wid(aP.y)*.118*uG.x:aP.x<1.5?mix(.02,.085*uG.y,pow(aP.y,.8)):.026*sin(3.14*aP.y);
    Wd=w; float off=aP.x>3.5?uFlap*.012*sin(3.14*aP.y):0.;
    if(aP.x>.5&&aP.x<1.5){ u-=(1.-abs(aP.z))*.085*(.5+.5*uG.y)*smoothstep(.5,1.,aP.y); }
    pos=sp(u)+r*(aP.z*w+off)*uL; N=r; }
  else { float pel=step(2.5,aP.x); float bu=mix(.235,.52,pel); vec2 t=normalize(sp(bu*S+.02)-sp(bu*S-.02)+1e-5); r=vec2(t.y,-t.x);
    float an=mix(mix(1.05,.28,uFold),mix(.6,.22,uFold),pel)+uFlap*.16*aP.w*(1.-pel); an+=aP.z*.5*mix(1.,.45,uFold);
    float ln=mix(.185,.10,pel)*uG.z*aP.y*(1.-.22*aP.z*aP.z+.1*aP.z); vec2 dir=t*cos(an)+r*aP.w*sin(an);
    pos=sp(bu*S)+r*aP.w*wid(bu)*.098*uG.x*uL+dir*ln*uL; N=dir; Wd=.1; }
  if(aP.x>4.5){ vec2 t=normalize(sp(.03)-sp(.06)+1e-5); r=vec2(t.y,-t.x); float q=aP.y;
    vec2 e=sp(.03)+(r*aP.w*(.07+.20*q)+t*(.10*sin(q*2.6)-.13*q*q))*uL; vec2 nn=normalize(r*aP.w*.2+t*.05); pos=e+vec2(nn.y,-nn.x)*aP.z*.009*(1.-q*.8)*uL*step(3.5,uKind)*step(uKind,4.5); if(uKind<3.5||uKind>4.5) pos=sp(.1); N=r; }
  pos+=uShift; P=pos; gl_Position=vec4((pos-uCam)/uView*2.,0,1); }`;
export const fishF = common + /*glsl*/`
varying vec4 A; varying vec2 N,P; varying float Wd; uniform float uSeed,uDeep,uShadow,uL,uGhost; uniform vec3 uA,uB,uC; uniform vec2 uCov; uniform float uKind;
float spots(vec2 g,float r){ vec2 i=floor(g),f=fract(g),h=hash2(i+3.); return smoothstep(r,r*.6,length(f-.5-(h-.5)*.45))*step(.25,h.x); }
void main(){
  if(uShadow>.5){ gl_FragColor=vec4(vec3(A.x<.5?1.:.45),(A.x<.5?.95:.4)*(1.-uGhost)); return; }
  float u=A.y,v=A.z,al=1.; vec3 c; vec3 nn=vec3(0,0,1);
  vec2 q=vec2(u*5.2,v*.75)+uSeed*17.;
  float red=smoothstep(-.025,.025,fbm(q*.95)-uCov.x), blk=smoothstep(-.02,.02,fbm(q*1.6+40.)-uCov.y);
  if(A.x<.5){
    c=mix(uA,uB,red); c=mix(c,uC,blk);
    c*=mix(1.,.9+.2*noise(q*9.),.8);
    float e=abs(v),scl=1.;
    if(uKind>.5){ c=mix(uA,uB,smoothstep(.25,1.,e)); 
      if(uKind<1.5) c=mix(c,vec3(.03,.05,.02),smoothstep(.0,.55,sin(u*40.+noise(vec2(u*9.,v*2.))*1.6))*smoothstep(.17,.24,u)*smoothstep(.98,.8,u)*.88);
      else if(uKind<2.5){ c=mix(c,vec3(.95,.24,.30),smoothstep(.38,.55,e)*smoothstep(.97,.8,e)*smoothstep(.12,.2,u)); c=mix(c,vec3(.02),spots(vec2(u*34.,v*4.5),.27)*.9); scl=.25; }
      else if(uKind<3.5){ c=mix(c,vec3(.72,.72,.30),spots(vec2(u*36.,v*3.4+.5*mod(floor(u*36.),2.)),.36)*.8*smoothstep(.17,.24,u)); scl=.3; }
      else if(uKind<4.5){ c*=.65+.8*fbm(q*4.); scl=0.; } }
    // scales
    vec2 g=vec2(u*46.,v*6.5*(.55+Wd*4.)); g.y+=.5*mod(floor(g.x),2.); vec2 f=vec2(fract(g.x),fract(g.y)-.5);
    float sc=smoothstep(.95,.55,length(vec2(f.x*.8,f.y*1.35))); float body=smoothstep(.2,.27,u)*smoothstep(1.,.85,u);
    c*=mix(1.,.76+.34*sc,body*.75*scl);
    float gill=smoothstep(.012,.0,abs(u-.185-.05*(1.-v*v)))*smoothstep(.3,.7,abs(v)); c*=1.-.38*gill;
    c*=1.-.15*smoothstep(.02,.0,abs(abs(v)-.33-.6*u))*step(u,.16);
    vec2 ey=vec2((u-.078)*1.,(abs(v)-.80)*.075); float er=length(ey)*(uKind>3.5&&uKind<4.5?1.15:.80); c=mix(c,vec3(.55,.42,.15),smoothstep(.0165,.014,er)); c=mix(c,vec3(.006),smoothstep(.0115,.009,er));
    c*=1.-.5*smoothstep(.006,.003,length(vec2(u-.03,(abs(v)-.35)*.05)));
    float z=sqrt(max(1.-v*v*.93,0.)); nn=normalize(vec3(N*v*.95,z+.12));
    if(u<.12) nn=normalize(nn+vec3(vec2(-N.y,N.x)*(.12-u)*-5.,0.));
    al=smoothstep(1.,.93,abs(v));
  } else { float ray=.75+.35*sin((A.x<1.5?v*26.:v*34.)+sin(u*5.)); vec3 fin=uKind>.5?uC:mix(uA,uB,uCov.x<.3?.75:.22);
    if(A.x>4.5){ c=uA*.9; al=1.; } else if(A.x>3.5&&uKind>.5){ c=uC*.7; al=.8*smoothstep(1.,.6,abs(v)); } else if(A.x>3.5){ c=mix(mix(uA,uB,red),uC,blk)*.72; al=.8*smoothstep(1.,.6,abs(v)); }
    else { c=fin*ray; al=mix(.86,.30,u)*smoothstep(1.,.86,u)*smoothstep(1.,.86,abs(v)); if(A.x<1.5) al=mix(.95,.4,u)*smoothstep(1.,.9,u)*smoothstep(1.,.75,abs(v)); } }
  float sun=dapple(P); float dif=max(dot(nn,SUN),0.);
  float ca=.85+.4*smoothstep(.45,.75,noise(P*3.2+uTime*.5)*.6+noise(P*6.-uTime*.6)*.4);
  c*=dif*1.28*sun*ca+.24*nn.z+.04;
  if(A.x<.5) c+=vec3(1.,.95,.85)*pow(max(dot(nn,normalize(SUN+vec3(0,0,1))),0.),46.)*.3*sun;
  c=c*exp(-uDeep*vec3(1.5,.68,.95))+vec3(.010,.026,.015)*uDeep;
  gl_FragColor=vec4(c,al*(1.-uGhost)); }`;

// Lily pads ride on the simulated surface.
export const padV = /*glsl*/`attribute vec4 aR; attribute float aH; uniform vec2 uView,uCam,uShift; uniform sampler2D uSim; uniform vec2 uPx; uniform float uCell,uTime; uniform vec2 uSimC,uSimV;
varying vec2 Q,P,T; varying float H,Rr;
void main(){ vec2 c=aR.xy; vec2 u=(c-uSimC)/uSimV+.5; vec2 e=uPx*3.;
  vec2 g=vec2(texture2D(uSim,u+vec2(e.x,0)).r-texture2D(uSim,u-vec2(e.x,0)).r,texture2D(uSim,u+vec2(0,e.y)).r-texture2D(uSim,u-vec2(0,e.y)).r)/(6.*uCell);
  g=g/(1.+length(g)*2.); T=g; float a=aR.w+.05*sin(uTime*.35+aH*20.)+g.x*.25; Q=position.xy*2.2; H=aH; Rr=aR.z;
  P=c+mat2(cos(a),sin(a),-sin(a),cos(a))*Q*aR.z-g*.3+uShift+.02*vec2(sin(uTime*.5+aH*9.),cos(uTime*.4+aH*7.)); gl_Position=vec4((P-uCam)/uView*2.,0,1); }`;
export const padF = common + /*glsl*/`varying vec2 Q,P,T; varying float H,Rr; uniform float uShadow;
void main(){ float a=atan(Q.y,Q.x),l=length(Q); float edge=.97+.018*sin(a*9.+H*30.)+.012*sin(a*23.);
  float aa=fwidth(l)*1.4; float al=1.-smoothstep(edge-aa,edge,l); float nt=abs(a)-(.17+.12*(1.-l)*H); al*=mix(1.,smoothstep(-.0,aa/max(l,.05),nt),smoothstep(.03,.07,l));
  if(al<.01) discard; if(uShadow>.5){ gl_FragColor=vec4(vec3(1),al); return; }
  float k=a*3.5+.3*noise(Q*3.); float v=abs(fract(k/3.14159*1.6+.5)-.5)*l; float vein=smoothstep(.045,.0,v)*smoothstep(1.,.5,l)*.8;
  float fork=smoothstep(.03,0.,abs(fract(k/3.14159*3.2)-.5)*l*.6)*smoothstep(.45,.6,l)*.5;
  float n=fbm(Q*3.+H*40.); vec3 c=mix(vec3(.045,.135,.025),vec3(.16,.27,.045),n*.8+.25*H);
  c=mix(c,vec3(.27,.36,.12),(vein+fork)*.55); c=mix(c,vec3(.30,.10,.035),smoothstep(.80,.99,l+n*.09-.04)*(.25+.6*H));
  c=mix(c,vec3(.32,.24,.06),smoothstep(.68,.74,fbm(Q*4.+H*90.))*.7*step(.45,H));
  c=mix(c,vec3(.32,.40,.15),smoothstep(.07,.03,l));
  vec2 b=vec2(noise(Q*7.+H*9.)-noise(Q*7.+H*9.+vec2(.1,0)),noise(Q*7.+H*9.)-noise(Q*7.+H*9.+vec2(0,.1)));
  vec3 nn=normalize(vec3(b*1.2-T*1.2-Q*.16*smoothstep(.75,1.,l)*3.+(v-.05)*.3,1.)); float sun=dapple(P);
  c*=max(dot(nn,SUN),0.)*1.6*sun+.26; c+=vec3(.9,1.,.9)*pow(max(dot(nn,normalize(SUN+vec3(0,0,1))),0.),24.)*.07*sun;
  gl_FragColor=vec4(tone(c),al); }`;

// Grass blades, broad leaves, petals.
export const leafV = /*glsl*/`attribute vec2 aB; attribute vec4 aD; attribute vec3 aC; attribute vec2 aK; uniform vec2 uView,uCam,uShift; uniform float uTime,uSway;
varying vec2 L,P; varying vec3 C; varying float K; varying vec2 N;
void main(){ float t=position.y,v=position.x; L=vec2(v,t); C=aC; K=aK.x;
  float a=aD.x+aD.w*t+uSway*aK.y*t*t*(sin(uTime*.9+aB.x*.8+aB.y*.6)*.09+sin(uTime*1.9+aD.x*3.)*.035);
  float w=aK.x<.5?pow(1.-t,.6)*(.55+.45*smoothstep(0.,.25,t)):aK.x<1.5?pow(sin(3.1416*pow(t*.985+.01,.72)),.85):pow(max(sin(3.1416*pow(t*.93+.03,1.25)),0.),.65);
  vec2 d=vec2(cos(a),sin(a)),r=vec2(d.y,-d.x); N=r; P=aB+d*t*aD.y+r*v*w*aD.z+uShift*(aK.x>1.5?.25:t*.8+.2); gl_Position=vec4((P-uCam)/uView*2.,0,1); }`;
export const leafF = common + /*glsl*/`varying vec2 L,P; varying vec3 C; varying float K; varying vec2 N; uniform float uShadow,uUnder; uniform vec3 uSeason;
void main(){ if(uShadow>.5){ gl_FragColor=vec4(vec3(uShadow>1.5?0.:1.),uShadow>1.5?.3:.8); return; }
  float v=L.x,t=L.y; vec3 c=C; vec3 n;
  if(K<.5){ c*=mix(.35,1.15,t)*(.9+.14*sin(v*9.)); n=normalize(vec3(N*(abs(v)-.4)*sign(v)*.9,1.)); }
  else if(K<1.5){ float ve=sin((t*13.-abs(v)*3.)*3.1416); c*=mix(.5,1.1,smoothstep(0.,.5,t))*(.92+.12*ve); c=mix(c,C*1.7,smoothstep(.09,.02,abs(v))*.6); n=normalize(vec3(N*(-sign(v)*.3+ve*.1),1.)); }
  else { c=mix(C*vec3(.95,.55,.68),C,smoothstep(0.,.75,t)); c*=.88+.1*sin(v*14.)*(1.-t); c*=mix(.5,1.,smoothstep(0.,.35,t)); n=normalize(vec3(N*v*.55,1.)); }
  float sun=dapple(P); c*=max(dot(n,SUN),0.)*1.55*mix(sun,1.,K>1.5?.6:0.)+.27; float al=smoothstep(1.,.82,abs(v));
  if(uUnder>.5){ float d=depthAt(P); c=c*exp(-d*.7*vec3(1.6,.7,1.))+vec3(.010,.026,.015)*min(d,1.); gl_FragColor=vec4(c,al*.92); return; }
  if(K<1.5){ float g=dot(c,vec3(.3,.5,.2)); c=mix(c,g*mix(vec3(2.7,.95,.2),vec3(2.3,1.65,.25),noise(P*1.7+4.)),uSeason.y*.72); c=mix(c,vec3(.66,.72,.78)*(.55+.5*sun),uSeason.x*smoothstep(.55,.95,noise(P*3.1)*.7+.45*t)*.62); }
  gl_FragColor=vec4(tone(c),al); }`;

export const dotV = /*glsl*/`attribute vec3 aX; uniform vec2 uView,uCam; uniform float uPxU; varying float K;
void main(){ K=aX.z; gl_Position=vec4((position.xy-uCam)/uView*2.,0,1); gl_PointSize=aX.x*uPxU; }`;
export const dotF = `precision highp float; varying float K; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); if(r>1.) discard;
  float l=.6+.6*max(dot(normalize(vec3(q.x,-q.y,sqrt(1.-r))),vec3(-.46,.56,.69)),0.); float a=smoothstep(1.,.75,r);
  if(K<.5) gl_FragColor=vec4(vec3(.50,.30,.13)*l,a);
  else gl_FragColor=vec4(vec3(.9,.97,.95),a*K*(.25+.6*smoothstep(.5,0.,length(q-vec2(-.35,-.4))))); }`;


// Time of day: multiplied over the finished picture; lanterns keep their surroundings lit.
export const skyF = /*glsl*/`precision highp float; varying vec2 P,U; uniform vec3 uTint,uLamp[6]; uniform float uGlow;
void main(){ float l=0.; for(int i=0;i<6;i++){ vec2 d=P-uLamp[i].xy; l+=uLamp[i].z*exp(-dot(d,d)*.42); }
  vec3 c=mix(uTint,vec3(1.,.93,.74),min(l,1.)*uGlow); gl_FragColor=vec4(c,1.); }`;
export const flyV = /*glsl*/`uniform vec2 uView,uCam; uniform float uTime,uDot; varying float B;
void main(){ vec2 w=uView*1.25; vec2 h=position.xy+vec2(sin(uTime*.23+position.z*40.),cos(uTime*.19+position.x*50.))*.06; vec2 q=(fract(h-uCam/w)-.5)*w; B=.35+.65*pow(.5+.5*sin(uTime*(1.2+position.z)+position.z*60.),2.);
  gl_Position=vec4(q/uView*2.,0,1); gl_PointSize=uDot*2.4; }`;
export const flyF = /*glsl*/`precision highp float; varying float B; uniform float uGlow; void main(){ float r=length(gl_PointCoord*2.-1.); float a=pow(max(1.-r,0.),2.6)*.75+smoothstep(.16,.08,r); gl_FragColor=vec4(vec3(1.,.92,.38)*a*B*uGlow,1.); }`;

// Sea animals are pictures that bend along the spine of the fish. uWay: 1 beats its wings, 2 pulses like an octopus, 3 ripples its rim, 4 rows with its flippers.
export const texV = /*glsl*/`
attribute vec4 aP; uniform vec2 uView,uCam,uShift; uniform vec2 uSp[14]; uniform float uL,uFlap,uWay,uAsp; varying vec2 T,P,N;
vec2 sp(float u){ float f=clamp(u,0.,.9999)*13.; int i=int(f); float t=fract(f); vec2 b=uSp[i],c=uSp[min(i+1,13)],a=i>0?uSp[i-1]:2.*b-c,d=i<12?uSp[i+2]:2.*c-b;
  return .5*(2.*b+(c-a)*t+(2.*a-5.*b+4.*c-d)*t*t+(3.*b-a-3.*c+d)*t*t*t); }
void main(){ float u=aP.y,v=aP.z,w=1.,q=abs(v); vec2 t=normalize(sp(min(u+.05,1.))-sp(max(u-.05,0.))+1e-5),r=vec2(t.y,-t.x);
  if(uWay>.5&&uWay<1.5) w-=.13*q*(.5+.5*uFlap); else if(uWay>1.5&&uWay<2.5) w*=1.+.26*uFlap*smoothstep(.45,1.,u); else if(uWay>2.5&&uWay<3.5) w+=.05*q*sin(u*26.+uFlap*4.); 
  float s=uWay>1.5&&uWay<2.5?1.-.07*uFlap*smoothstep(.4,1.,u):1.,k=uWay>3.5?.11*uFlap*smoothstep(.45,1.,q):0.;
  vec2 pos=sp(u*s)+r*v*w*uAsp*.5*uL+t*k*uL+uShift; T=vec2(1.-u,.5-v*.5); N=r; P=pos; gl_Position=vec4((pos-uCam)/uView*2.,0,1); }`;
export const texF = common + /*glsl*/`
varying vec2 T,P,N; uniform sampler2D uPic; uniform float uDeep,uShadow,uGhost;
void main(){ vec4 a=texture2D(uPic,T); if(a.a<.02) discard; if(uShadow>.5){ gl_FragColor=vec4(vec3(1.),a.a*.9*(1.-uGhost)); return; }
  vec3 c=pow(a.rgb/max(a.a,.001)*a.a,vec3(2.2)); float ca=.85+.4*smoothstep(.45,.75,noise(P*3.2+uTime*.5)*.6+noise(P*6.-uTime*.6)*.4);
  c*=dapple(P)*ca*1.12; c=c*exp(-uDeep*vec3(1.5,.68,.95)*.8)+vec3(.004,.020,.018)*uDeep; gl_FragColor=vec4(c,a.a*(1.-uGhost)); }`;
