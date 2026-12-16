import {createRenderPass} from './renderPass.js'
import {altitude,groundGLSL} from './relief.js'
import * as T from 'three';
const VS=`
varying vec2 v;
void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
`;
const FX=groundGLSL+`
varying vec2 v;
uniform sampler2D overhead;uniform vec2 weather;
uniform sampler2D col,dep,fields,reflection,sunDepth;
uniform float mirrorReady;
uniform mat4 shadowProject,mirrorProject;
uniform vec3 solar;uniform vec3 ripples[4];
#include <packing>
uniform vec2 pixel;
uniform vec3 eye,sunUV,fogCol;
uniform mat4 inv,viewProj;
uniform float phase;
uniform float time,clipN,clipF,quality,fogDensity;
float linearZ(vec2 uv){return clipN*clipF/(clipF-textureLod(dep,uv,0.).r*(clipF-clipN));}
vec3 wrld(vec2 uv){
 float z=texture2D(dep,uv).r;
 vec4 a=inv*vec4(vec3(uv,z)*2.-1.,1.);
 return a.xyz/a.w;
}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
float ambient(vec2 uv,float z,float k,vec3 sN,inout vec3 bounce){
 if(z>120.)return 1.;
 float darkness=0.;
 vec2 aspect=vec2(pixel.x/pixel.y,1.);
 float angle=k*6.283;
 vec2 dir=vec2(sin(angle),cos(angle));
 // Short-to-medium radii preserve crisp contact crevices around tyres, frames, curbs and shelves.
 float samples=quality>1.5?9.:6.;
 float slopeBias=mix(.014,.045,1.-abs(sN.y));
 for(int i=0;i<9;i++){
 if(float(i)>=samples)break;
 float f=(float(i)+.51)/samples;
 float radius=.014+.62*f*f;
 vec2 off=aspect*dir*max(pixel.y*1.5,min(.068,radius*.48/z));
 float a=z-linearZ(uv+off),b=z-linearZ(uv-off);
 float edgeA=smoothstep(radius*slopeBias,radius*.58,a)*(1.-smoothstep(radius*.62,radius*3.1,a));
 float edgeB=smoothstep(radius*slopeBias,radius*.58,b)*(1.-smoothstep(radius*.62,radius*3.1,b));
 // One short-range diffuse bounce from visible nearby surfaces in high quality.
 if(quality>1.5&&z<20.&&i>=4){
   vec3 ca=textureLod(col,uv+off,0.).rgb,cb=textureLod(col,uv-off,0.).rgb;
   bounce+=min(ca,vec3(1.45))*edgeA+min(cb,vec3(1.45))*edgeB;
 }
 darkness+=(edgeA+edgeB)*smoothstep(.0,.36*radius,a+b);
 dir=mat2(-.737,.676,-.676,-.737)*dir;
 }
 return 1.-min(.62,darkness*.72/samples)*(1.-smoothstep(78.,120.,z));
}
float contactShadow(vec3 p,vec3 sN,float z,float noise){
 if(quality<.5||z>30.||phase>1.5)return 1.;
 float ndl=dot(sN,solar);
 if(ndl<.06)return 1.;
 float occ=0.;
 float maxDist=mix(.26,.46,smoothstep(2.,20.,z));
 float thick=mix(.038,.11,smoothstep(2.,22.,z));
 for(int i=0;i<6;i++){
  float t=((float(i)+.35+noise*.55)/6.)*maxDist;
  vec3 sp=p+solar*t+sN*.012;
  vec4 pr=viewProj*vec4(sp,1.);
  vec2 suv=pr.xy/pr.w*.5+.5;
  if(suv.x<.002||suv.x>.998||suv.y<.002||suv.y>.998||pr.w<=0.)break;
  float dz=pr.w-linearZ(suv);
  if(dz>.008&&dz<thick){
   float fade=1.-float(i)/6.;
   occ=max(occ,smoothstep(.008,.032,dz)*(1.-smoothstep(thick*.6,thick,dz))*fade);
  }
 }
 float sunVis=(1.-.72*(weather.x+weather.y))*smoothstep(.06,.24,ndl)*(1.-smoothstep(22.,30.,z));
 return 1.-occ*.56*sunVis;
}
// Analytic multi-octave directional wave height & exact gradient (dh/dx, dh/dz) — zero texture blur at any distance!
vec3 riverWaves(vec2 uv,float t,float detail){
 vec2 g=vec2(0.);float h=0.;
 // Wave 1: downstream primary river swell (flows +X)
 float p1=dot(uv,vec2(1.45,.52))-t*1.65;
 float s1=sin(p1),c1=cos(p1);float e1=exp(s1*.55-.55);
 h+=e1*.36;g+=vec2(1.45,.52)*(c1*e1*.198);
 // Wave 2: cross-wind medium swell
 float p2=dot(uv,vec2(-1.15,2.05))-t*2.15;
 float s2=sin(p2),c2=cos(p2);float e2=exp(s2*.50-.50);
 h+=e2*.26;g+=vec2(-1.15,2.05)*(c2*e2*.130);
 // Wave 3: diagonal chop
 float p3=dot(uv,vec2(2.85,-2.35))-t*2.85;
 float s3=sin(p3),c3=cos(p3);float e3=exp(s3*.45-.45);
 h+=e3*.17;g+=vec2(2.85,-2.35)*(c3*e3*.076);
 if(detail>.02){
  // Wave 4 & 5: crisp wind capillary wavelets (visible up close!)
  float p4=dot(uv,vec2(5.9,3.4))-t*3.7;
  float p5=dot(uv,vec2(-4.7,6.8))+t*4.1;
  float p6=dot(uv,vec2(11.4,-8.6))-t*5.3;
  float s4=sin(p4),c4=cos(p4),s5=sin(p5),c5=cos(p5),s6=sin(p6),c6=cos(p6);
  h+=(s4*.08+s5*.07+s6*.04)*detail;
  g+=(vec2(5.9,3.4)*c4*.032+vec2(-4.7,6.8)*c5*.026+vec2(11.4,-8.6)*c6*.011)*detail;
 }
 return vec3(g,h);
}
vec3 water(vec3 p,vec3 ray,vec3 base,float noise){
 vec2 uv=p.xz;
 vec4 a=texture2D(fields,uv*.091),b=texture2D(fields,uv*.14+.3),sb=texture2D(fields,uv*.031+vec2(.17,.41));
 float f=a.r*.54+b.r*.23+a.g*.19+b.b*.04;
 float bankWarp=(sb.r-.5)*3.4+(a.g-.5)*1.5+(b.r-.5)*.7;
 float rDist=27.9+bankWarp-abs(uv.y-308.);
 float pDist=10.82+bankWarp*.2-length(uv-vec2(28.,84.));
 float shore=max(rDist,pDist);
 float riverMask=smoothstep(-.65,2.9,rDist);
 float pondMask=smoothstep(-.45,1.8,pDist);
 float bodyMask=max(riverMask,pondMask);
 float puddle=smoothstep(.515,.553,f+(b.b-.5)*.043);
 float pool=max(puddle,bodyMask);
 float dampRim=smoothstep(-2.6,.65,shore)*(1.-bodyMask);
 if(pool<.004&&dampRim<.004)return base;
 // Damp silt/moss transition right outside the shoreline eliminates any water-ground seam
 base=mix(base,base*vec3(.42,.48,.45)+vec3(.003,.008,.006),dampRim*.74);
 if(pool<.004)return base;
 float dEye=length(eye-p);
 float wDetail=1.-smoothstep(18.,95.,dEye);
 float farDamp=1.-smoothstep(45.,260.,dEye);
 // Crisp analytic multi-octave directional Gerstner waves + gentle domain-warped organic variation
 vec2 flowWarp=vec2(sb.g-.5,a.r-.5)*1.35;
 vec3 wv=riverWaves(uv+flowWarp,time,wDetail);
 float windGust=.68+.62*smoothstep(.24,.78,sb.g*.55+a.g*.45);
 float waveAmp=mix(.018,.155,bodyMask)*(.35+.65*farDamp)*windGust*(1.+.45*weather.y);
 vec2 grad=wv.xy*waveAmp;
 float waveH=wv.z;
 vec2 eddy=wv.xy*mix(.06,.24,bodyMask)*windGust;
 for(int j=0;j<4;j++){
   float age=time-ripples[j].z;
   vec2 offset=uv-ripples[j].xy;
   float ring=length(offset)-age*1.25;
   float arc=(1.-smoothstep(.0,.227,abs(ring)))*(1.-smoothstep(.28,1.56,age));
   vec2 rip=offset/(.15+length(offset))*sin(43.*ring)*arc;
   eddy+=rip*.65;grad+=rip*.18;
 }
 if(weather.y>.005&&dEye<55.){
  for(int j=0;j<2;j++){
    float cellSize=2.1+float(j)*.8;
    vec2 grid=uv*cellSize+float(j)*.21;
    float id=hash(floor(grid));
    vec2 delta=fract(grid)-.5+vec2(id-.5,fract(id*17.)-.5)*.24;
    float d=length(delta);
    float elapsed=fract(time*(1.12+id*.53)+id*68.);
    vec2 rd=weather.y*delta/max(d,.01)*sin(67.*(d-.45*elapsed))*(1.-smoothstep(.0,.13,abs(d-.45*elapsed)))*(1.-elapsed);
    eddy+=rd*.54;grad+=rd*.16;
  }
 }
 vec3 n=normalize(vec3(-grad.x,1.,-grad.y));
 vec3 V=-ray;
 vec3 R=reflect(ray,n);
 float ndv=clamp(dot(n,V),0.,1.);
 // True physical Schlick Fresnel (F0=0.02: crystal-clear looking steeply down, mirror-like at grazing angles)
 float fresnel=clamp(.02+.98*pow(1.-ndv,4.8),0.,1.);
 // Rich sky gradient reflection matching day / golden-hour dusk / moonlit night
 vec3 skyH=phase>1.5?vec3(.026,.052,.092):phase>.5?vec3(.92,.48,.22):vec3(.62,.74,.82);
 vec3 skyZ=phase>1.5?vec3(.006,.016,.034):phase>.5?vec3(.24,.17,.26):vec3(.22,.39,.58);
 vec3 refl=mix(skyH,skyZ,pow(clamp(R.y,0.,1.),.64));
 refl=mix(refl,fogCol*.88,clamp(weather.x+weather.y*.8,0.,1.)*.74);
 float stepLen=.19;
 if(mirrorReady>.5&&quality>1.5&&eye.y<78.&&abs(shelf(p.z)-shelf(eye.z))<.2){
  vec4 mir=mirrorProject*vec4(p.x,shelf(p.z)+(pondMask>.01?.172:0.),p.z,1.);
  vec2 reflected=mir.xy/mir.w*.5+.5;
  // Break reflections cleanly along actual wave normals (horizontal shimmering water streaks, zero flat mirror cutouts!)
  vec2 distort=vec2(n.x*.085,n.z*.125)*mix(.28,1.15,bodyMask)+eddy*mix(.010,.028,bodyMask);
  vec2 sampleLoc=clamp(reflected+distort,vec2(.002),vec2(.998));
  float edgeFade=smoothstep(.0,.06,sampleLoc.x)*smoothstep(1.,.94,sampleLoc.x)*smoothstep(.0,.06,sampleLoc.y)*smoothstep(1.,.94,sampleLoc.y);
  vec3 mRefl=texture2D(reflection,sampleLoc).rgb;
  // Softly compress harsh HDR cloud glare so bright clouds never pop as milky cutouts
  mRefl=mRefl/(1.+mRefl*.26);
  refl=mix(refl,mRefl,edgeFade*(1.-smoothstep(95.,245.,dEye)));
 }else if(quality>.5&&dEye<90.){
  for(int i=0;i<19;i++){
   if(quality<1.5&&i>=10)break;
   vec4 sp=viewProj*vec4(p+R*stepLen,1.);
   vec2 uv2=sp.xy/sp.w*.5+.5;
   if(uv2.x<.001||uv2.x>.999||uv2.y>.999||sp.w<0.)break;
   float dif=sp.w-linearZ(uv2);
   if(dif>0.&&dif<1.+stepLen*.29){
    vec3 sampled=textureLod(col,uv2,0.).rgb;
    sampled=sampled/(1.+sampled*.22);
    refl=mix(refl,sampled,smoothstep(.03,.24,stepLen)*.92);
    break;
   }
   stepLen=stepLen*1.31+.078;
  }
 }
 // Real screen-space underwater refraction + submerged stone/silt pebble bed + dancing caustic light webs!
 vec2 refrUV=clamp(v+vec2(n.x,n.z)*mix(.006,.032,bodyMask)/(1.+dEye*.16),vec2(.002),vec2(.998));
 float refrZ=linearZ(refrUV);
 vec3 refrBed=refrZ>dEye-.18?textureLod(col,refrUV,0.).rgb:base;
 // Procedural submerged river pebbles/silt + sharp dual-layer interfering sunlit caustic web
 vec2 bedUV=uv+n.xz*.55;
 vec4 bedTex=texture2D(fields,bedUV*.42);
 vec4 bedFine=texture2D(fields,bedUV*1.65);
 float pebble=.72+.48*(bedTex.g*.55+bedFine.b*.45);
 float cA=sin(bedUV.x*3.9+bedUV.y*2.4+time*1.45+wv.x*2.4);
 float cB=sin(-bedUV.x*2.8+bedUV.y*4.3-time*1.75+wv.y*2.4);
 float cC=sin(bedUV.x*5.7-bedUV.y*5.1+time*2.15);
 float caust=pow(clamp(1.-abs(cA+cB)*.48,0.,1.),5.)+pow(clamp(1.-abs(cB-cC)*.52,0.,1.),6.)*.75;
 caust*=wDetail*(1.-.80*(weather.x+weather.y))*(phase>1.5?.06:1.);
 // Spectral Beer-Lambert water absorption (red dies fastest, green medium, teal-indigo deepest!)
 float waterDepth=clamp(shore*.26,0.,5.5);
 vec3 transmit=exp(-waterDepth*vec3(.95,.50,.38));
 vec3 bedTint=phase>1.5?vec3(.014,.026,.030):phase>.5?vec3(.16,.12,.08):vec3(.11,.145,.10);
 vec3 bedLit=mix(refrBed*.74,bedTint*pebble,smoothstep(.2,6.5,shore)*.72)*(.80+.40*pebble);
 bedLit+=vec3(.18,.24,.17)*caust*(.35+.65*transmit.g);
 vec3 deepScatter=phase>1.5?vec3(.004,.011,.018):phase>.5?vec3(.032,.048,.048):vec3(.015,.046,.052);
 // Subsurface scattering glow when sunlight backlights raised wave crests
 float calmSun=(1.-.82*(weather.x+weather.y));
 float sssAmt=pow(clamp(waveH,0.,1.),1.8)*(.25+.75*pow(max(0.,dot(ray,-solar)),2.4))*calmSun*(phase>1.5?.06:1.);
 vec3 sssCol=(phase>.5?vec3(.12,.095,.055):vec3(.038,.125,.102))*sssAmt;
 vec3 riverBody=bedLit*transmit+deepScatter*(1.-transmit)+sssCol;
 vec3 waterBase=mix(base*.46,riverBody,bodyMask);
 // Crisp aerated shoreline lap foam right along the wet river/pond bank
 float shoreWave=sin(shore*5.4-time*2.1+wv.z*3.5)*.5+.5;
 float shoreFoam=bodyMask*(1.-smoothstep(.0,1.25,shore))*smoothstep(.42,.80,bedTex.b*.5+bedFine.g*.3+shoreWave*.38)*wDetail;
 vec3 foamCol=phase>1.5?vec3(.14,.18,.22):phase>.5?vec3(.82,.68,.54):vec3(.78,.84,.83);
 // Crisp dual-lobe GGX sun/moon glitter sparkle trail across wave ridges
 vec3 sunTint=phase>1.5?vec3(.48,.66,.92):phase>.5?vec3(1.65,.82,.38):vec3(1.32,1.18,.94);
 float specCore=pow(max(0.,dot(R,solar)),360.)*2.8+pow(max(0.,dot(R,solar)),48.)*.26;
 vec3 glitter=sunTint*specCore*calmSun*(.40+.60*bodyMask);
 // Exact FogExp2 match so distant water dissolves seamlessly into mist/snow with zero hard horizon line
 float waveShade=mix(1.,.86+.26*clamp(dot(n,normalize(vec3(.18,1.,.38))),0.,1.),bodyMask);
 float wFog=1.-exp(-fogDensity*fogDensity*dEye*dEye);
 float distFade=1.-smoothstep(320.,415.,dEye);
 pool*=mix(1.,distFade,riverMask);
 float reflMix=clamp(mix(.06+.86*fresnel,.08+.86*fresnel,bodyMask),0.,.94);
 vec3 waterCol=mix(waterBase,refl*waveShade,reflMix)+glitter;
 waterCol=mix(waterCol,foamCol,shoreFoam*.38);
 waterCol=mix(waterCol,fogCol,clamp(wFog,0.,1.));
 return mix(base,waterCol,pool);
}
vec3 sampleSharp(vec2 uv){
 vec3 c=texture2D(col,uv).rgb;
 if(quality<.5)return c;
 vec3 n=texture2D(col,uv+vec2(0.,pixel.y)).rgb;
 vec3 s=texture2D(col,uv-vec2(0.,pixel.y)).rgb;
 vec3 e=texture2D(col,uv+vec2(pixel.x,0.)).rgb;
 vec3 w=texture2D(col,uv-vec2(pixel.x,0.)).rgb;
 vec3 mn=min(c,min(min(n,s),min(e,w)));
 vec3 mx=max(c,max(max(n,s),max(e,w)));
 vec3 contrast=mx-mn;
 float edgeDamp=1.-smoothstep(.25,1.2,max(contrast.r,max(contrast.g,contrast.b)));
 float amount=(quality>1.5?.18:.12)*edgeDamp;
 vec3 detail=c-.25*(n+s+e+w);
 // Smooth high-contrast subpixel edges without allocating a multisample framebuffer.
 float edge=smoothstep(.15,.55,max(contrast.r,max(contrast.g,contrast.b)));
 vec3 along=length(n-s)>length(e-w)?(e+w)*.5:(n+s)*.5;
 return max(vec3(0.),mix(c+detail*amount,along,edge*.28));
}
void main(){
 float z=linearZ(v),noise=hash(gl_FragCoord.xy);
 vec3 color=sampleSharp(v);
 vec3 p=wrld(v),ray=normalize(p-eye);
 float rel=p.y-shelf(p.z);
 vec3 sNraw=cross(dFdx(p),dFdy(p));
 float sNlen=length(sNraw);
 vec3 sN=sNlen>1e-7?sNraw/sNlen:vec3(0.,1.,0.);
 if(brokenRoad(p.z)<.5&&(z<49.||(z<420.&&abs(p.z-308.)<36.))&&(abs(rel)<.014+z*.00045||(abs(rel-.172)<.012&&length(p.xz-vec2(28.,84.))<11.6))&&eye.y-shelf(eye.z)>.1)color=water(p,ray,color,noise);
 // Fast zero-loop wet-puddle sheen & damp micro-specular on rain-exposed horizontal surfaces (60fps)
 if(quality>1.5&&z<42.&&rel>.04&&sN.y>.92){
  vec2 hUV=clamp(p.xz/2048.+.5,vec2(.001),vec2(.999));
  float skyOpen=1.-smoothstep(.8,2.1,texture2D(overhead,hUV).r*204.-30.-p.y);
  if(skyOpen>.15){
   vec4 wa=texture2D(fields,p.xz*.11);
   vec4 wb=texture2D(fields,p.xz*.47+vec2(time*.012,-time*.009));
   float wetPatch=smoothstep(.40,.68,wa.r*.60+wa.g*.40+weather.y*.26)*skyOpen;
   if(wetPatch>.02){
    vec3 wRef=(phase>1.5?vec3(.032,.064,.112):phase>.5?vec3(.86,.46,.24):vec3(.56,.69,.74));
    vec3 wN=normalize(vec3((wb.g-.5)*.06,1.,(wb.b-.5)*.06));
    vec3 wH=normalize(solar-ray);
    float specGlint=pow(max(0.,dot(wN,wH)),48.)*(phase>1.5?.08:phase>.5?.42:.34)*(1.-.55*weather.x);
    float wFr=.07+.38*pow(1.-clamp(-ray.y,0.,1.),3.2);
    float wFade=1.-smoothstep(24.,42.,z);
    color=mix(color,mix(color*.68,wRef,wFr)+vec3(1.,.94,.82)*specGlint,wetPatch*wFade*.52);
   }
  }
 }
  if(weather.x>.001&&z<170.){
  vec2 texel=(p.xz/2048.+.5)*2048.-.5,st=(floor(texel)+.5)/2048.,f=smoothstep(vec2(0.),vec2(1.),fract(texel));
  vec2 px=vec2(1./2048.,0.);
  vec4 sky=1.-smoothstep(vec4(.95),vec4(1.91),vec4(texture2D(overhead,st).r,texture2D(overhead,st+px).r,texture2D(overhead,st+px.yx).r,texture2D(overhead,st+px.xx).r)*204.-30.-p.y);
  vec3 norm=cross(dFdx(p),dFdy(p));norm/=max(.0000001,length(norm));
  vec4 a=texture2D(fields,p.xz*.107),b=texture2D(fields,p.xz*.484);
  float exposed=mix(mix(sky.x,sky.y,f.x),mix(sky.z,sky.w,f.x),f.y);
  float road=min(abs(mod(p.x+28.,56.)-28.),abs(mod(p.z+28.,56.)-28.));
  float edge=smoothstep(3.,10.,road);
  float tracks=(1.-smoothstep(.09,.24,abs(abs(road-2.95)-.76)))*step(rel,.1)*.077;
  float dust=exposed*smoothstep(.29,.98,norm.y)*smoothstep(.29,.64,a.r*.43+a.b*.31+b.g*.26+edge*.056-tracks);
  dust*=1.-smoothstep(102.,170.,z);
  float sw=(texture2D(fields,p.xz*.031+vec2(.17,.41)).r-.5)*3.4;
  bool flooded=abs(rel)<.06&&abs(p.z-308.)<27.9+sw;
  if(!flooded&&!(length(p.xz-vec2(28.,84.))<11.&&rel<.27)){
   vec3 tint=phase>1.5?vec3(.17,.24,.31):phase>.5?vec3(1.,.86,.79):vec3(.84,.923,1.);
   float lit=dot(color,vec3(.23,.64,.13));
   color=mix(color,tint*(.18+min(1.13,sqrt(max(lit,0.))*1.12)+.072*(b.b-.5)),weather.x*dust*(.89-.45*brokenRoad(p.z)));
  }
 }
 if(quality>.5){
   vec3 bounce=vec3(0.);
   float occlusion=ambient(v,z,noise,sN,bounce);
   float cShad=contactShadow(p,sN,z,noise);
   color=color*(occlusion*cShad)+bounce*.052*sqrt(max(vec3(0.),color))*(1.-smoothstep(10.,20.,z));
 }
 if(phase<1.5){
   float shade=1.-smoothstep(.025,.28,dot(color,vec3(.21,.72,.07)));
   color*=mix(vec3(1.),vec3(1.06,1.05,1.04),shade*(1.-smoothstep(18.,68.,z)));
 }
 vec2 dp=sunUV.xy-v;float rad=length(dp*vec2(pixel.y/pixel.x,1.));
 float shafts=0.;
 if(sunUV.z>0.&&rad<1.3){
 vec2 u=v+dp*noise*.009;
 for(int i=0;i<16;i++){
 u+=dp*.013;
 shafts+=smoothstep(70.,170.,linearZ(clamp(u,vec2(.001),vec2(.999))));
 }
 shafts*=(1.-.85*(weather.x+weather.y))*.006*(1.-smoothstep(.14,1.3,rad));
 color+=(phase>1.5?vec3(.022,.048,.083):phase>.5?vec3(1.48,.621,.222):vec3(1.,.817,.535))*(shafts+exp(-rad*4.4)*.085)*smoothstep(0.,.35,sunUV.z);
 }
 
 if(quality>1.5&&phase<1.5&&eye.y<83.){
   float farPoint=min(45.,length(p-eye));
   vec3 start=(shadowProject*vec4(eye,1.)).xyz;
   vec3 delta=(shadowProject*vec4(ray*farPoint/20.,0.)).xyz;
   vec3 sampleAt=start+delta*noise;
   float scatter=0.;
   for(int j=0;j<20;j++){
     float mapDepth=unpackRGBAToDepth(textureLod(sunDepth,sampleAt.xy,0.));
     scatter+=step(sampleAt.z,mapDepth);
     sampleAt+=delta;
   }
   float ph=pow(max(0.,dot(ray,solar)),6.);
   float strength=(1.-.87*(weather.x+weather.y))*scatter*.05*farPoint*.0019;
   color=color*exp(-farPoint*.0018)+(phase<.5?vec3(1.,.876,.63):vec3(1.,.492,.176))*strength*(.21+1.4*ph);
 }
 // Subtle distant valley mist only past 115m so near/mid city stays razor-sharp!
 if(phase<1.5&&z>115.&&z<950.){
  float hMist=exp(-max(0.,p.y-4.)*.028);
  float dMist=smoothstep(115.,440.,z)*(.16+.16*weather.y+.14*weather.x)*hMist;
  vec3 mistCol=phase>.5?vec3(.84,.56,.38):vec3(.64,.74,.76);
  color=mix(color,mistCol,clamp(dMist,0.,.22));
 }
 float vign=1.-.18*pow(length((v-.5)*vec2(1.34,1.25)),2.);
 color*=vign;
 color=color*vec3(1.04,1.015,.985);
 
 if(phase<.5){
   float luma=dot(color,vec3(.213,.715,.072));
   color*=mix(vec3(.93,0.97,1.03),vec3(1.11,1.06,.94),smoothstep(.05,.52,luma));
   color+=vec3(.001,.0015,.0025)*(1.-smoothstep(.01,.10,luma));
   float calm=1.-clamp(weather.y+.89*weather.x,0.,1.);
   if(z<56.&&p.y<15.&&calm>.02){
    vec2 leafUV=p.xz+solar.xz*(5.-p.y)/solar.y;
    float canopy=texture2D(fields,leafUV*.029).g*.54+texture2D(fields,leafUV*.096).b*.28+texture2D(fields,leafUV*.22).b*.18;
    float penumbra=mix(.69,1.12,smoothstep(.43,.58,canopy));
    float pool=(1.-smoothstep(1.2,3.98,length((p.xz-vec2(24.94,12.42))*vec2(.86,1.28))))*(1.-smoothstep(1.4,3.77,p.y));
    color*=mix(vec3(1.),vec3(penumbra)*(1.+pool*vec3(.66,.58,.34)),calm*(1.-smoothstep(24.,56.,z))*(.36+.64*pool));
   }
 }
 color=pow(max(color,vec3(0.)),vec3(1.035));
 color=mix(vec3(dot(color,vec3(.24,.68,.08))),color,.99-.18*weather.x-.12*weather.y);
 gl_FragColor=vec4(color,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb+=vec3((noise-.5)*.0045);
}
`;
const SKY=`
uniform sampler2D fields;uniform vec2 weather;
uniform vec3 sun;uniform float phase;
uniform float time;
varying vec3 dir;
void main(){
 vec3 n=normalize(dir);float t=max(n.y,0.),d=max(0.,dot(n,sun));
 vec3 color=mix(vec3(.799,.914,.976),vec3(.115,.30,.571),pow(t,.68));
 vec2 uv=n.xz/max(.055,t+.025)*.095+time*vec2(.00039,.00028);
 vec4 a=texture2D(fields,uv),b=texture2D(fields,uv*2.83);
 float h=smoothstep(.415,.68,a.r*.56+a.g*.24+b.x*.14+b.b*.06);
 color=mix(color,mix(vec3(.61,.71,.83),vec3(1.54,1.57,1.52),h),h*smoothstep(.02,.24,t));
 color+=vec3(1.,.777,.43)*(.33*pow(d,6.)+1.91*pow(d,62.)+14.*pow(d,580.)+34.*smoothstep(.99982,.99994,d));
 
 if(phase>.5){
   float haze=smoothstep(.04,.44,t);
   vec3 west=mix(vec3(1.29,.49,.21),vec3(.258,.144,.23),haze);
   west=mix(west,vec3(.056,.097,.192),smoothstep(.24,1.,t));
   color=mix(west,vec3(.45,.19,.142)*(1.2-t)+west*.25,h*.83);
   color+=vec3(1.,.54,.19)*(.84*pow(d,6.)+1.68*pow(d,95.)+6.*pow(d,860.)+19.*smoothstep(.99962,.99979,d));
   if(phase>1.5){
     vec2 stars=vec2(atan(n.z,n.x),asin(min(n.y,1.)))*178.;
     float field=fract(sin(dot(floor(stars),vec2(74.47,45.46)))*4321.217);
     float spark=(1.-smoothstep(.025,.19,length(fract(stars)-.5)))*smoothstep(.967,1.,field);
     color=mix(vec3(.019,.046,.078),vec3(.002,.005,.015),haze);
     color=mix(color,vec3(.024,.04,.063),h*.65);
     color+=vec3(.67,.8,1.)*(spark*haze*(1.-h)+.13*pow(d,45.)+.32*pow(d,600.)+1.14*smoothstep(.99961,.99972,d));
   }
 }
 vec3 low=phase>1.5?vec3(.018,.033,.053):phase>.5?vec3(.57,.388,.284):vec3(.326,.42,.49);
 color=mix(color,low*(.76+.4*h+.64*weather.x)+color*.058,(weather.x+weather.y)*.949);
 gl_FragColor=vec4(color,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`;
export function makeRenderer(canvas,ctx){
 const {scene,noise}=ctx;
 const camera=new T.PerspectiveCamera(66,1,.26,1570);camera.rotation.order='YXZ';scene.add(camera);
 const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:false,powerPreference:'high-performance'});
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.shadowMap.autoUpdate=false;
 renderer.info.autoReset=false;
 scene.fog=new T.FogExp2(0xb6cbcf,.0028);
 let hemi=new T.HemisphereLight(0xe1efff,0xa59578,1.55),sun=new T.DirectionalLight(0xffe4b2,3.05);
 const sunDir=new T.Vector3(-23,52,-64).normalize();sun.castShadow=true;
 sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-68,right:68,bottom:-68,top:68,near:1,far:290});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.052;sun.shadow.bias=-.00045;sun.shadow.radius=1.6;
 scene.add(sun,sun.target,hemi);
 const lamp=new T.SpotLight(0xfff0ce,0,31,.46,.88,1.63);lamp.position.set(.16,-.16,-.2);lamp.target.position.set(.03,-.05,-6);camera.add(lamp,lamp.target);lamp.layers.enable(2);
 // Physically-based HDR PMREM Environment Maps (sky + misty mountain horizon + damp ground bounce)
 // Gives wet stone floors, balconies, brass hardware, oxidized bronze frames, and glass true IBL reflections.
 const envMaps=[null,null,null];
 function getEnvMap(i){
  if(typeof Image==='undefined'||!renderer.extensions.has('EXT_color_buffer_float'))return null;
  if(envMaps[i])return envMaps[i];
  const pmrem=new T.PMREMGenerator(renderer);

  const es=new T.Scene();
  const skyCol=[0xa9c3cb,0xd99266,0x1a2c3d][i],zenith=[0x5c7f99,0x3d3b54,0x08101c][i];
  const grdCol=[0x3c4334,0x332820,0x0c1317][i],sunCol=[0xfff0cc,0xff9e54,0x8cb8e8][i];
  const dome=new T.Mesh(new T.SphereGeometry(40,24,16),new T.ShaderMaterial({
   side:T.BackSide,
   uniforms:{top:{value:new T.Color(zenith)},mid:{value:new T.Color(skyCol)},bot:{value:new T.Color(grdCol)},sunC:{value:new T.Color(sunCol)},sunD:{value:sunDir.clone()}},
   vertexShader:'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec3 vD;uniform vec3 top,mid,bot,sunC,sunD;void main(){float y=vD.y;vec3 c=y>=0.?mix(mid,top,pow(y,.65)):mix(mid*.72,bot,pow(-y,.55));float sd=max(0.,dot(vD,normalize(sunD)));c+=sunC*(pow(sd,24.)*1.6+pow(sd,180.)*4.5);gl_FragColor=vec4(c,1.);}'
  }));
  es.add(dome);
  // Subtle warm/cool architectural bounce cards for rich specular highlights on brass & wet stone
  const bounceC=[0xd8e2dc,0xe8b58a,0x3a5870][i];
  for(let k=0;k<4;k++){
   const a=k*Math.PI*.5+.4,card=new T.Mesh(new T.PlaneGeometry(14,7),new T.MeshBasicMaterial({color:bounceC,side:T.DoubleSide}));
   card.position.set(Math.cos(a)*22,5,Math.sin(a)*22);card.lookAt(0,0,0);es.add(card);
  }
  envMaps[i]=pmrem.fromScene(es,.035).texture;
  es.children.forEach(m=>{m.geometry.dispose();m.material.dispose()});
  pmrem.dispose();
  return envMaps[i];
 }
 ctx.seasonU={value:3};ctx.weatherState={value:new T.Vector2()};ctx.heightMap={value:null};const phase={value:0};const sky=new T.Mesh(new T.SphereGeometry(1340,32,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{weather:ctx.weatherState,phase,sun:{value:sunDir},fields:{value:noise},time:{value:0}},vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:SKY}));sky.renderOrder=998;sky.frustumCulled=false;scene.add(sky);
 let post=new T.Scene(),pc=new T.OrthographicCamera(-1,1,1,-1,0,1),rt,mode=2,w,h;
 const ripples=Array.from({length:4},()=>new T.Vector3(0,0,-10));let rippleIndex=0,localTime=0;
 ctx.splash=(x,z)=>ripples[rippleIndex++%4].set(x,z,localTime);
 const U={mirrorReady:{value:0},phase,weather:ctx.weatherState,overhead:ctx.heightMap,ripples:{value:ripples},reflection:{value:null},mirrorProject:{value:new T.Matrix4()},shadowProject:{value:sun.shadow.matrix},sunDepth:{value:null},solar:{value:sunDir},col:{},dep:{},fields:{value:noise},inv:{value:new T.Matrix4()},viewProj:{value:new T.Matrix4()},eye:{value:camera.position},time:{value:0},pixel:{value:new T.Vector2()},sunUV:{value:new T.Vector3()},fogCol:{value:new T.Color(0xa8bcc0)},clipN:{value:camera.near},clipF:{value:camera.far},quality:{value:mode},fogDensity:{value:.0028}};
 const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:FX,depthTest:false,depthWrite:false}));q.frustumCulled=false;post.add(q);
 let moved=new T.Vector3(1e3,0,1e3),last=-2,lastYaw=1e3;
 const right=new T.Vector3(),up=new T.Vector3(),worldUp=new T.Vector3(0,1,0),anchor=new T.Vector3(),focus=new T.Vector3(),fwd=new T.Vector3();
 const lightStep=136/sun.shadow.mapSize.x
 function syncSun(t){
  const pos=camera.position
  const drift=moved.distanceToSquared(pos)
  const yaw=camera.rotation.y,yawDelta=Math.abs(Math.atan2(Math.sin(yaw-lastYaw),Math.cos(yaw-lastYaw)))
  const minDt=[.055,.036,.024][mode],idleDt=[.12,.075,.045][mode]
  // Instant update on lighting switch, teleport, or >=1.2m jump; smooth 30-40Hz updates while moving/turning (eliminates 0.5-0.85s shadow lag!).
  if(last>=0&&drift<1.5&&yawDelta<.18){
   if(t-last<minDt)return false
   if(drift<.02&&yawDelta<.06&&t-last<idleDt)return false
  }
  // Bias the shadow frustum +22m ahead of the camera so 90m in front gets crisp shadows instead of wasting half behind the player.
  camera.getWorldDirection(fwd);fwd.y=0
  if(fwd.lengthSq()>1e-4)fwd.normalize();else fwd.set(0,0,-1)
  focus.copy(pos).addScaledVector(fwd,22)
  // Snap the projected shadow footprint to exact shadow texels to prevent edge shimmering.
  right.crossVectors(worldUp,sunDir).normalize()
  up.crossVectors(sunDir,right)
  const snap=a=>Math.round(focus.dot(a)/lightStep)*lightStep
  anchor.copy(right).multiplyScalar(snap(right)).addScaledVector(up,snap(up)).addScaledVector(sunDir,snap(sunDir))
  sun.target.position.copy(anchor)
  sun.position.copy(anchor).addScaledVector(sunDir,148)
  sun.target.updateMatrixWorld();sun.updateMatrixWorld()
  moved.copy(pos);lastYaw=yaw;last=t;renderer.shadowMap.needsUpdate=true;return true
 }
 
 const renderPass=createRenderPass(ctx,renderer,sun)
 const mirror=new T.PerspectiveCamera(),clip=new T.Plane(),normalUp=new T.Vector3(0,1,0),clip4=new T.Vector4(),qv=new T.Vector4(),gaze=new T.Vector3();
 let mirrorTarget,mirrorTime=-5,mirYaw=0,mirPitch=0,mirFov=0;
 function reflect(t,shadowJustUpdated){
   if(camera.position.y< -42||mode!==2||camera.rotation.x>.73||camera.position.y>78||camera.position.y-altitude(camera.position.z,camera.position.x)>13){
    U.mirrorReady.value=0;mirrorTime=-6;return
   }
   // Alternate planar mirror renders with shadow passes so both stay fast without stacking on the same frame.
   if(shadowJustUpdated&&U.mirrorReady.value>.5&&t-mirrorTime<.055)return
   let surfaceY=altitude(camera.position.z,camera.position.x)+(Math.hypot(camera.position.x-28,camera.position.z-84)<20?.172:0);
   const turn=Math.abs(camera.rotation.x-mirPitch)+Math.abs(camera.rotation.y-mirYaw)
   const drift=Math.hypot(mirror.position.x-camera.position.x,mirror.position.z-camera.position.z,mirror.position.y+camera.position.y-2*surfaceY)
   if(t-mirrorTime<.045||(t-mirrorTime<.14&&turn<.008&&Math.abs(camera.fov-mirFov)<.06&&drift<.12))return
   mirrorTime=t;mirPitch=camera.rotation.x;mirYaw=camera.rotation.y;mirFov=camera.fov;U.mirrorReady.value=1
   mirror.position.copy(camera.position);mirror.position.y=surfaceY*2-camera.position.y;
   camera.getWorldDirection(gaze);gaze.y*=-1;gaze.add(mirror.position);
   mirror.up.set(0,1,0).applyQuaternion(camera.quaternion);mirror.up.y*=-1;
   mirror.lookAt(gaze);mirror.updateMatrixWorld();
   mirror.projectionMatrix.copy(camera.projectionMatrix);
   U.mirrorProject.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
   clip.set(normalUp,-.012-surfaceY).applyMatrix4(mirror.matrixWorldInverse);
   clip4.set(clip.normal.x,clip.normal.y,clip.normal.z,clip.constant);
   let a=mirror.projectionMatrix.elements;
   qv.set((Math.sign(clip4.x)+a[8])/a[0],(Math.sign(clip4.y)+a[9])/a[5],-1,(1+a[10])/a[14]);
   clip4.multiplyScalar(2/clip4.dot(qv));a[2]=clip4.x;a[6]=clip4.y;a[10]=clip4.z+1;a[14]=clip4.w;
   mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
   renderPass(mirror,mirrorTarget,false,false)
 }
 function resize(setting=mode){
 ctx.detail=setting;mode=setting;
 const cw=canvas.clientWidth||innerWidth,ch=canvas.clientHeight||innerHeight;
 const dpr=Math.min(2,devicePixelRatio||1);
 const maxPx=[1300000,2304000,4096000][mode];
 const mul=[.85,1,1][mode];
 let scale=Math.min(dpr*mul,Math.sqrt(maxPx/Math.max(1,cw*ch)));
 w=Math.max(1,Math.round(cw*scale));h=Math.max(1,Math.round(ch*scale));
 renderer.setSize(w,h,false);camera.aspect=cw/ch;camera.updateProjectionMatrix();
 if(rt)rt.dispose();
 // Avoid multisample HDR + float depth resolve on integrated GPUs.
 const msaa=0;
 rt=new T.WebGLRenderTarget(w,h,{type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType,samples:msaa,depthTexture:new T.DepthTexture(w,h,T.UnsignedIntType)});
 if(mirrorTarget)mirrorTarget.dispose();
 const refScale=mode===2?.55:.4;
 mirrorTarget=new T.WebGLRenderTarget(Math.max(1,Math.floor(w*refScale)),Math.max(1,Math.floor(h*refScale)),{type:rt.texture.type});mirrorTime=-6;U.reflection.value=mirrorTarget.texture;
 U.col.value=rt.texture;U.dep.value=rt.depthTexture;U.pixel.value.set(1/w,1/h);U.quality.value=mode;
 last=-2
 }
 const sv=new T.Vector3();
 function draw(t){
 localTime=t;renderer.info.reset();camera.updateMatrixWorld();sky.position.copy(camera.position);sky.material.uniforms.time.value=t;
 const shadowUpdated=syncSun(t)
 U.viewProj.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);U.inv.value.copy(U.viewProj.value).invert();U.time.value=t;U.fogDensity.value=scene.fog?.density??.0028;if(scene.fog?.color)U.fogCol.value.copy(scene.fog.color);
 sv.copy(sunDir).transformDirection(camera.matrixWorldInverse);
 let p=U.sunUV.value;p.copy(sunDir).multiplyScalar(100).add(camera.position).project(camera);p.set(p.x*.5+.5,p.y*.5+.5,-sv.z);
 renderPass(camera,rt,true,shadowUpdated);U.sunDepth.value=sun.shadow.map.texture;reflect(t,shadowUpdated);renderer.setRenderTarget(null);renderer.render(post,pc);
 }
 
 function lighting(i){
   phase.value=i;ctx.hour=i;
   sunDir.set(...[[-14,36,-71],[-6,21,-87],[-9,48,-78]][i]).normalize();
   sun.intensity=[3.65,3.85,.68][i];sun.color.set([0xffe6ba,0xffb874,0x9ec6fa][i]);
   hemi.intensity=[.94,.78,.44][i];hemi.color.set([0xcfe2ec,0xdec7d7,0x7f9abb][i]);hemi.groundColor.set([0x404238,0x5a4034,0x1c2836][i]);
   scene.fog.color.set([0xa8bcc0,0xd89469,0x223847][i]);scene.fog.density=[.0028,.0038,.0058][i];
   const env=getEnvMap(i);
   if(env){scene.environment=env;scene.environmentIntensity=[.74,.62,.34][i];}
   moved.x=1e3;last=-2;mirrorTime=-6
 }
 return {renderer,camera,resize,draw,lamp,sun,hemi,lighting}
}
