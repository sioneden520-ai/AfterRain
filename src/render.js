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
uniform vec3 eye,sunUV;
uniform mat4 inv,viewProj;
uniform float phase;
uniform float time,clipN,clipF,quality;
float linearZ(vec2 uv){return clipN*clipF/(clipF-textureLod(dep,uv,0.).r*(clipF-clipN));}
vec3 wrld(vec2 uv){
 float z=texture2D(dep,uv).r;
 vec4 a=inv*vec4(vec3(uv,z)*2.-1.,1.);
 return a.xyz/a.w;
}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
float ambient(vec2 uv,float z,float k,inout vec3 bounce){
 if(z>95.)return 1.;
 float darkness=0.;
 vec2 aspect=vec2(pixel.x/pixel.y,1.);
 float angle=k*6.283;
 vec2 dir=vec2(sin(angle),cos(angle));
 // Short radii preserve contact around handles, mouldings and shelves.
 float samples=quality>1.5?9.:6.;
 for(int i=0;i<9;i++){
 if(float(i)>=samples)break;
 float f=(float(i)+.51)/samples;
 float radius=.016+.58*f*f;
 vec2 off=aspect*dir*max(pixel.y*1.6,min(.064,radius*.46/z));
 float a=z-linearZ(uv+off),b=z-linearZ(uv-off);
 float edgeA=smoothstep(radius*.015,radius*.66,a)*(1.-smoothstep(radius*.63,radius*3.4,a));
 float edgeB=smoothstep(radius*.015,radius*.66,b)*(1.-smoothstep(radius*.63,radius*3.4,b));
 // One short-range diffuse bounce from visible nearby surfaces in high quality.
 if(quality>1.5&&z<18.&&i>=4){
   vec3 ca=textureLod(col,uv+off,0.).rgb,cb=textureLod(col,uv-off,0.).rgb;
   bounce+=min(ca,vec3(1.35))*edgeA+min(cb,vec3(1.35))*edgeB;
 }
 darkness+=(edgeA+edgeB)*smoothstep(.0,.4*radius,a+b);
 dir=mat2(-.737,.676,-.676,-.737)*dir;
 }
 return 1.-min(.49,darkness*.54/samples)*(1.-smoothstep(60.,95.,z));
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
 base=mix(base,base*vec3(.48,.55,.51)+vec3(.004,.012,.009),dampRim*.68);
 if(pool<.004)return base;
 vec4 ripple=texture2D(fields,uv*.32+vec2(time*.004,time*.018));
 vec3 n=normalize(vec3((ripple.g-.5)*.032,1.,(ripple.b-.5)*.027));
 vec3 R=reflect(ray,n);
 vec3 refl=(phase>1.5?vec3(.037,.077,.138):phase>.5?vec3(.93,.38,.16):vec3(.69,.85,.96))*(.49+.51*clamp(R.y,0.,1.));
 float stepLen=.19;
 if(mirrorReady>.5&&quality>1.5&&eye.y<78.&&abs(shelf(p.z)-shelf(eye.z))<.2){
 vec4 mir=mirrorProject*vec4(p.x,shelf(p.z)+(pondMask>.01?.172:0.),p.z,1.);
 vec2 reflected=mir.xy/mir.w*.5+.5;
 
 vec2 eddy=vec2(ripple.r-.5,ripple.g-.5);
 for(int j=0;j<4;j++){
   float age=time-ripples[j].z;
   vec2 offset=uv-ripples[j].xy;
   float ring=length(offset)-age*1.25;
   float arc=(1.-smoothstep(.0,.227,abs(ring)))*(1.-smoothstep(.28,1.56,age));
   eddy+=offset/(.15+length(offset))*sin(43.*ring)*arc*.79;
 }
 if(bodyMask>.005){
   vec4 rip2=texture2D(fields,uv*vec2(.191,.33)-vec2(time*.013,-time*.027));
   eddy+=(rip2.rg-.5)*1.3*bodyMask;
 }
  if(weather.y>.005){
  for(int j=0;j<2;j++){
    float cellSize=2.1+float(j)*.8;
    vec2 grid=uv*cellSize+float(j)*.21;
    float id=hash(floor(grid));
    vec2 delta=fract(grid)-.5+vec2(id-.5,fract(id*17.)-.5)*.24;
    float d=length(delta);
    float elapsed=fract(time*(1.12+id*.53)+id*68.);
    eddy+=weather.y*delta/max(d,.01)*sin(67.*(d-.45*elapsed))*(1.-smoothstep(.0,.13,abs(d-.45*elapsed)))*(1.-elapsed)*.54;
  }
 }
 vec2 sampleLoc=clamp(reflected+eddy*mix(.0068,.023,bodyMask),vec2(.001),vec2(.999));
 refl=min(texture2D(reflection,sampleLoc).rgb,vec3(3.9));
 }else if(quality>.5){
 for(int i=0;i<19;i++){
 vec4 sp=viewProj*vec4(p+R*stepLen,1.);
 vec2 uv2=sp.xy/sp.w*.5+.5;
 if(uv2.x<.001||uv2.x>.999||uv2.y>.999||sp.w<0.)break;
 float dif=sp.w-linearZ(uv2);
 if(dif>0.&&dif<1.+stepLen*.29){
 vec3 sampled=textureLod(col,uv2,0.).rgb;
 refl=mix(refl,sampled,smoothstep(.03,.24,stepLen)*.92);
 break;
 }
 stepLen=stepLen*1.31+.078;
 }}
 float strength=.135+.62*pow(1.-clamp(-ray.y,0.,1.),3.);
 if(bodyMask>.005){
  base=mix(base,vec3(.014,.057,.058),smoothstep(.0,7.5,shore)*.92*bodyMask);
 }
 float distFade=1.-smoothstep(66.,150.,length(eye-p));
 pool*=mix(1.,distFade,riverMask);
 vec3 deepTint=phase>1.5?vec3(.002,.006,.008):vec3(.028,.073,.06);
 vec3 waterBase=mix(base*.55,deepTint,bodyMask);
 float reflMix=mix(strength,.48,bodyMask);
 return mix(base,mix(waterBase,refl,reflMix),pool);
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
 float amount=(quality>1.5?.34:.22)*edgeDamp;
 vec3 detail=c-.25*(n+s+e+w);
 return max(vec3(0.),c+detail*amount);
}
void main(){
 float z=linearZ(v),noise=hash(gl_FragCoord.xy);
 vec3 color=sampleSharp(v);
 vec3 p=wrld(v),ray=normalize(p-eye);
 float rel=p.y-shelf(p.z);
 if(brokenRoad(p.z)<.5&&(z<49.||(z<150.&&abs(p.z-308.)<32.5))&&(abs(rel)<.014+z*.00045||(abs(rel-.172)<.012&&length(p.xz-vec2(28.,84.))<11.6))&&eye.y-shelf(eye.z)>.1)color=water(p,ray,color,noise);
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
   float occlusion=ambient(v,z,noise,bounce);
   color=color*occlusion+bounce*.044*sqrt(max(vec3(0.),color))*(1.-smoothstep(10.,18.,z));
 }
 if(phase<1.5){
   float shade=1.-smoothstep(.032,.38,dot(color,vec3(.21,.72,.07)));
   color*=mix(vec3(1.),vec3(1.36,1.26,1.13),shade*(1.-smoothstep(16.,62.,z)));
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
 float vign=1.-.215*pow(length((v-.5)*vec2(1.34,1.25)),2.);
 color*=vign;
 color=color*vec3(1.038,1.012,.98)+vec3(.003,.006,.008);
 
 if(phase<.5){
   float luma=dot(color,vec3(.213,.715,.072));
   color*=mix(vec3(.964,1.005,1.025),vec3(1.095,1.053,.935),smoothstep(.054,.55,luma));
   color+=vec3(.008,.003,.008)*(1.-smoothstep(.01,.14,luma));
   float calm=1.-clamp(weather.y+.89*weather.x,0.,1.);
   if(z<56.&&p.y<15.&&calm>.02){
    vec2 leafUV=p.xz+solar.xz*(5.-p.y)/solar.y;
    float canopy=texture2D(fields,leafUV*.029).g*.54+texture2D(fields,leafUV*.096).b*.28+texture2D(fields,leafUV*.22).b*.18;
    float penumbra=mix(.69,1.12,smoothstep(.43,.58,canopy));
    float pool=(1.-smoothstep(1.2,3.98,length((p.xz-vec2(24.94,12.42))*vec2(.86,1.28))))*(1.-smoothstep(1.4,3.77,p.y));
    color*=mix(vec3(1.),vec3(penumbra)*(1.+pool*vec3(.66,.58,.34)),calm*(1.-smoothstep(24.,56.,z))*(.36+.64*pool));
   }
 }
 color=mix(vec3(dot(color,vec3(.24,.68,.08))),color,.92-.32*weather.x-.23*weather.y);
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
 const camera=new T.PerspectiveCamera(66,1,.17,1570);camera.rotation.order='YXZ';scene.add(camera);
 const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:false,powerPreference:'high-performance'});
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.shadowMap.autoUpdate=false;
 renderer.info.autoReset=false;
 scene.fog=new T.FogExp2(0xb6cbcf,.00645);
 let hemi=new T.HemisphereLight(0xe1efff,0xa59578,1.55),sun=new T.DirectionalLight(0xffe4b2,3.05);
 const sunDir=new T.Vector3(-23,52,-64).normalize();sun.castShadow=true;
 sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-48,right:48,bottom:-48,top:48,near:1,far:240});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.034;sun.shadow.bias=-.00016;sun.shadow.radius=1.6;
 scene.add(sun,sun.target,hemi);
 const lamp=new T.SpotLight(0xfff0ce,0,31,.46,.88,1.63);lamp.position.set(.16,-.16,-.2);lamp.target.position.set(.03,-.05,-6);camera.add(lamp,lamp.target);lamp.layers.enable(2);
 ctx.seasonU={value:3};ctx.weatherState={value:new T.Vector2()};ctx.heightMap={value:null};const phase={value:0};const sky=new T.Mesh(new T.SphereGeometry(1340,32,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{weather:ctx.weatherState,phase,sun:{value:sunDir},fields:{value:noise},time:{value:0}},vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:SKY}));sky.renderOrder=998;sky.frustumCulled=false;scene.add(sky);
 let post=new T.Scene(),pc=new T.OrthographicCamera(-1,1,1,-1,0,1),rt,mode=2,w,h;
 const ripples=Array.from({length:4},()=>new T.Vector3(0,0,-10));let rippleIndex=0,localTime=0;
 ctx.splash=(x,z)=>ripples[rippleIndex++%4].set(x,z,localTime);
 const U={mirrorReady:{value:0},phase,weather:ctx.weatherState,overhead:ctx.heightMap,ripples:{value:ripples},reflection:{value:null},mirrorProject:{value:new T.Matrix4()},shadowProject:{value:sun.shadow.matrix},sunDepth:{value:null},solar:{value:sunDir},col:{},dep:{},fields:{value:noise},inv:{value:new T.Matrix4()},viewProj:{value:new T.Matrix4()},eye:{value:camera.position},time:{value:0},pixel:{value:new T.Vector2()},sunUV:{value:new T.Vector3()},clipN:{value:camera.near},clipF:{value:camera.far},quality:{value:mode}};
 const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:FX,depthTest:false,depthWrite:false}));q.frustumCulled=false;post.add(q);
 let moved=new T.Vector3(1e3,0,1e3),last=-2;
 const right=new T.Vector3(),up=new T.Vector3(),worldUp=new T.Vector3(0,1,0),anchor=new T.Vector3();
 const lightStep=96/sun.shadow.mapSize.x
 function syncSun(t){
  const pos=camera.position
  const drift=moved.distanceToSquared(pos)
  if(last>=0&&drift<[2.25,1,.49][mode]&&t-last<[.65,.32,.19][mode])return
  // Snap the projected shadow footprint rather than the player's world coordinates.
  right.crossVectors(worldUp,sunDir).normalize()
  up.crossVectors(sunDir,right)
  const snap=a=>Math.round(pos.dot(a)/lightStep)*lightStep
  anchor.copy(right).multiplyScalar(snap(right)).addScaledVector(up,snap(up)).addScaledVector(sunDir,snap(sunDir))
  sun.target.position.copy(anchor)
  sun.position.copy(anchor).addScaledVector(sunDir,143)
  sun.target.updateMatrixWorld();sun.updateMatrixWorld()
  moved.copy(pos);last=t;renderer.shadowMap.needsUpdate=true
 }
 
 const mirror=new T.PerspectiveCamera(),clip=new T.Plane(),normalUp=new T.Vector3(0,1,0),clip4=new T.Vector4(),qv=new T.Vector4(),gaze=new T.Vector3();
 let mirrorTarget,mirrorTime=-5,mirYaw=0,mirPitch=0,mirFov=0;
 function reflect(t){
   if(camera.position.y< -42||mode!==2||camera.rotation.x>.73||camera.position.y>78||camera.position.y-altitude(camera.position.z,camera.position.x)>13){
    U.mirrorReady.value=0;mirrorTime=-6;return
   }
   let surfaceY=altitude(camera.position.z,camera.position.x)+(Math.hypot(camera.position.x-28,camera.position.z-84)<20?.172:0);
   const turn=Math.abs(camera.rotation.x-mirPitch)+Math.abs(camera.rotation.y-mirYaw)
   const drift=Math.hypot(mirror.position.x-camera.position.x,mirror.position.z-camera.position.z,mirror.position.y+camera.position.y-2*surfaceY)
   if(t-mirrorTime<.11&&turn<.004&&Math.abs(camera.fov-mirFov)<.01&&drift<.045)return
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
   renderer.setRenderTarget(mirrorTarget);renderer.render(scene,mirror)
 }
 function resize(setting=mode){
 ctx.detail=setting;mode=setting;
 const cw=canvas.clientWidth||innerWidth,ch=canvas.clientHeight||innerHeight;
 const dpr=Math.min(2,devicePixelRatio||1);
 const maxPx=[1600000,3750000,8350000][mode];
 const mul=[.85,1,1][mode];
 let scale=Math.min(dpr*mul,Math.sqrt(maxPx/Math.max(1,cw*ch)));
 w=Math.max(1,Math.round(cw*scale));h=Math.max(1,Math.round(ch*scale));
 renderer.setSize(w,h,false);camera.aspect=cw/ch;camera.updateProjectionMatrix();
 if(rt)rt.dispose();
 const msaa=mode===2?Math.min(4,renderer.capabilities.maxSamples):mode===1?Math.min(2,renderer.capabilities.maxSamples):0;
 rt=new T.WebGLRenderTarget(w,h,{type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType,samples:msaa,depthTexture:new T.DepthTexture(w,h)});
 if(mirrorTarget)mirrorTarget.dispose();
 const refScale=mode===2?.55:.4;
 mirrorTarget=new T.WebGLRenderTarget(Math.max(1,Math.floor(w*refScale)),Math.max(1,Math.floor(h*refScale)),{type:rt.texture.type});mirrorTime=-6;U.reflection.value=mirrorTarget.texture;
 U.col.value=rt.texture;U.dep.value=rt.depthTexture;U.pixel.value.set(1/w,1/h);U.quality.value=mode;
 last=-2
 }
 const sv=new T.Vector3();
 function draw(t){
 localTime=t;renderer.info.reset();camera.updateMatrixWorld();sky.position.copy(camera.position);sky.material.uniforms.time.value=t;
 syncSun(t)
 U.viewProj.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);U.inv.value.copy(U.viewProj.value).invert();U.time.value=t;
 sv.copy(sunDir).transformDirection(camera.matrixWorldInverse);
 let p=U.sunUV.value;p.copy(sunDir).multiplyScalar(100).add(camera.position).project(camera);p.set(p.x*.5+.5,p.y*.5+.5,-sv.z);
 renderer.setRenderTarget(rt);renderer.render(scene,camera);U.sunDepth.value=sun.shadow.map.texture;reflect(t);renderer.setRenderTarget(null);renderer.render(post,pc);
 }
 
 function lighting(i){
   phase.value=i;ctx.hour=i;
   sunDir.set(...[[-14,36,-71],[-6,21,-87],[-9,48,-78]][i]).normalize();
   sun.intensity=[3.77,3.98,.66][i];sun.color.set([0xffe4b2,0xffbb78,0xa0c9ff][i]);
   hemi.intensity=[1.46,1.1,.53][i];hemi.color.set([0xe1efff,0xdec7d7,0x7f9abb][i]);hemi.groundColor.set([0xa59578,0x996c58,0x334457][i]);
   scene.fog.color.set([0xa8c1c6,0xdf9a71,0x273f50][i]);scene.fog.density=[.00645,.0081,.0102][i];
   moved.x=1e3;last=-2;mirrorTime=-6
 }
 return {renderer,camera,resize,draw,lamp,sun,hemi,lighting}
}
