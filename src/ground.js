import {buildFaults} from './faults.js'
import {groundGLSL} from './relief.js'
import {aggregate} from './asphalt.js';
import {seed,paper,texture} from './core.js'
const S=2048, PI=Math.PI;
function markings(){
 const p=paper(S),rand=seed(72906);p.fillStyle='#000';p.fillRect(0,0,S,S);p.scale(S/56,S/56);p.translate(28,28);
 for(let i=0;i<4;i++){p.rotate(PI/2);p.fillStyle='#ff0000';
 for(let j=-8;j<8;j++)p.fillRect(j,9.3,.52,3.2);
 p.fillRect(-8.1,13,8,.35);p.fillRect(-8.17,13,.15,15);p.fillRect(-6.8,13,.09,15);
 p.fillRect(-3.64,13,.13,7);p.fillRect(-3.64,23,.13,3);
 p.beginPath();p.moveTo(-2,14.4);p.lineTo(-2.66,16.3);p.lineTo(-2.18,15.95);p.lineTo(-2.18,18.75);p.lineTo(-1.85,18.75);p.lineTo(-1.85,15.95);p.lineTo(-1.4,16.3);p.closePath();p.fill();
 p.fillStyle='#00ff00';p.fillRect(.1,13,.13,15);p.fillRect(-.23,13,.13,15);
 }
 function crack(x,z,a,l,n,d){
 p.beginPath();p.moveTo(x,z);p.strokeStyle='#0000ff';p.lineWidth=.004+d*.008;
 let list=[];
 for(let i=0;i<n;i++){a+=rand()*.84-.42;let k=l*(.3+rand());x+=Math.cos(a)*k;z+=Math.sin(a)*k;p.lineTo(x,z);if(d>0&&rand()<.16)list.push([x,z,a+(rand()<.5?1:-1)*.86,l*.53,5+rand()*12,d-1])}p.stroke();for(const a of list)crack(...a)
 }
 p.globalCompositeOperation='lighter';for(let j=0;j<240;j++)crack(rand()*56-28,rand()*56-28,rand()*6.28,.14+rand()*.21,14+rand()*18,2);
 return texture(p,8,false)
}
function shade(ctx){
 const p=paper(4096);p.fillStyle='white';p.fillRect(0,0,4096,4096);p.scale(4096/1056,-4096/1056);p.translate(528,-528);
 const blur=paper(160),g=blur.createRadialGradient(80,80,0,80,80,80);g.addColorStop(0,'#000d');g.addColorStop(.4,'#0009');g.addColorStop(1,'#0000');blur.fillStyle=g;blur.fillRect(0,0,160,160);
 for(const b of ctx.blocks){
 if(b.y0>2.7||b.y1<.27||b.w>39||b.d>39)continue;
 p.save();p.translate(b.x,b.z);p.rotate(-b.ry);
 const k=Math.min(2,Math.max(.4,Math.min(b.w,b.d,1.3)+.33));
 p.globalAlpha=b.y0>1?.42:.92;
 if(b.w*b.d>35){
 for(let j=0;j<16;j++){let v=j/16*3;p.fillStyle='rgba(0,0,0,'+((1-j/16)*.16)+')';p.fillRect(-b.w/2-v,-b.d/2-v,b.w+2*v,b.d+2*v)}
 }else {
 for(const j of [1,.4])p.drawImage(blur.canvas,-b.w*.65-k*j,-b.d*.65-k*j,b.w*1.3+2*k*j,b.d*1.3+2*k*j)}
 p.restore()
 }
 const r=seed(478);p.globalAlpha=.38;
 for(const [x,z,radius]of ctx.clumps||[]){p.globalAlpha=radius<.83?.82:.38;p.drawImage(blur.canvas,x-radius,z-radius,radius*2,radius*2)}
 p.globalAlpha=.27;
 for(let j=0;j<2400;j++){let x=r()*340-170,z=r()*340-170;p.drawImage(blur.canvas,x-1.6,z-1.6,r()*3.2+1,r()*2.5+.6)}
 return texture(p,2,false)
}
export function makeGround(ctx){
 let {scene,T,noise}=ctx;
 const paint=markings(),occ=shade(ctx),aggregateMap=aggregate(T);
 // Live 2K PBR uniform slots for wet cracked asphalt roads & wet mossy cut-stone sidewalks across the entire 1km² city!
 const flatN=new T.DataTexture(new Uint8Array([128,128,255,255]),1,1);flatN.needsUpdate=true;
 const pbrU={
  roadPbr:{value:aggregateMap},roadNorm:{value:flatN},roadRough:{value:aggregateMap},roadReady:{value:0},
  pavePbr:{value:aggregateMap},paveNorm:{value:flatN},paveRough:{value:aggregateMap},paveReady:{value:0}
 };
 if(ctx.assets){
  ctx.assets.loadPBR('wet_asphalt',t=>{if(t.map)pbrU.roadPbr.value=t.map;if(t.normalMap)pbrU.roadNorm.value=t.normalMap;if(t.roughnessMap)pbrU.roadRough.value=t.roughnessMap;pbrU.roadReady.value=1},{useRoughness:true,useAO:false});
  ctx.assets.loadPBR('wet_stone_floor',t=>{if(t.map)pbrU.pavePbr.value=t.map;if(t.normalMap)pbrU.paveNorm.value=t.normalMap;if(t.roughnessMap)pbrU.paveRough.value=t.roughnessMap;pbrU.paveReady.value=1},{useRoughness:true,useAO:false});
 }
 let m=new T.MeshStandardMaterial({roughness:.84,metalness:.04,envMapIntensity:.92});
 m.onBeforeCompile=sh=>{
 Object.assign(sh.uniforms,{pavingDetail:{value:aggregateMap},fields:{value:noise},cityMark:{value:paint},om:{value:occ}},pbrU);
 sh.vertexShader='varying vec3 wp;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n wp=(modelMatrix*vec4(transformed,1.)).xyz;');
 sh.fragmentShader=groundGLSL+'varying vec3 wp;uniform sampler2D pavingDetail,fields,cityMark,om,roadPbr,roadNorm,roadRough,pavePbr,paveNorm,paveRough;uniform float roadReady,paveReady;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
vec2 pt=wp.xz;float localY=wp.y-shelf(pt.y);
vec4 n=texture2D(fields,pt*.043);
vec4 r=texture2D(fields,pt*.135);
vec4 k=texture2D(fields,pt*.375);
vec2 b=abs(mod(pt+28.,56.)-28.);
vec2 uv=(pt*vec2(1.,-1.)+28.+(n.gb-.5)*.045)/56.;
vec3 lines=texture2D(cityMark,uv).rgb;
float outskirts=smoothstep(164.,202.,min(abs(pt.x),abs(pt.y)));
float bank=1.-smoothstep(26.2,34.8,abs(pt.y-308.)+(n.y-.5)*3.8+(r.x-.5)*1.6);
vec2 axis=abs(mod(pt+84.,168.)-84.);
float boulevard=1.-smoothstep(7.,10.,min(axis.x,axis.y));
lines.rg*=(1.-bank)*mix(.91,.18,outskirts)*(1.-boulevard)+boulevard*(1.-bank);
outskirts*=1.-.91*boulevard;
float edge=min(b.x,b.y);
float old=.22*n.x+.34*r.y+.29*k.z+.15*k.w;
float moss=smoothstep(.55,.74,n.y*.54+r.x*.16+k.z*.21+n.x*.2+smoothstep(5.,9.,edge)*.19);
float wear=smoothstep(.42,.63,r.x*.27+r.y*.32+k.z*.23+k.w*.18);
float occl=texture2D(om,pt/1056.+.5).r;
float cr=lines.b*smoothstep(.24,.57,n.r*.5+r.g*.5);

vec4 rock=texture2D(pavingDetail,pt*.217+.004*(r.rg-.5));
vec4 gravel=texture2D(pavingDetail,pt.yx*vec2(-.107,.109)+.006*(r.gr-.5));
float quartz=(rock.r-.47)*1.23+(gravel.r-.47)*.44;
float ditch=max(rock.a*smoothstep(.35,.68,n.b*.35+n.g*.65),gravel.a*smoothstep(.35,.72,r.r*.3+n.r*.7));
float wetField=dot(texture2D(fields,pt*.091).rg,vec2(.54,.19))+dot(texture2D(fields,pt*.14+.3).rb,vec2(.23,.04));
float wet=smoothstep(.28,.54,wetField);
vec3 asphalt=vec3(.112,.127,.134)*(.57+.65*n.r+.31*r.y);
vec2 roadUV=pt*.26,paveUV=pt*.35;
if(roadReady>.5){
 vec3 rp=texture2D(roadPbr,roadUV).rgb;
 asphalt=mix(asphalt,rp*(.75+.35*n.r),.86);
}
asphalt=mix(asphalt,vec3(.235,.203,.157),smoothstep(.41,.72,n.b*.35+n.g*.45+r.g*.2)*.48);
asphalt*=.98-.22*boulevard;
vec3 tint=lines.r*vec3(.61,.598,.51)+lines.g*vec3(.6,.39,.083);
asphalt=mix(asphalt,tint,min(1.,lines.r+lines.g)*wear*.92);
vec2 cut=abs(fract((pt+vec2(.09,.07))/vec2(1.2,.72))-.5);
float join=1.-smoothstep(.478,.5,max(cut.x,cut.y));
vec3 paving=vec3(.29,.284,.255)*(.67+.42*n.y+.18*r.y)*(.63+.37*join);
if(paveReady>.5){
 vec3 pp=texture2D(pavePbr,paveUV).rgb;
 paving=mix(paving,pp*(.82+.32*n.y),.90);
}
if(edge<9.31&&paveReady<.5)paving=vec3(.36,.347,.303)*(.65+.35*smoothstep(.01,.04,abs(fract((max(b.x,b.y)-9.)/1.05)-.5)));
float isPave=smoothstep(.075,.145,localY);
float curbJoint=1.-smoothstep(.0,.065,abs(localY-.11));
vec3 mixc=mix(asphalt,paving,isPave);
mixc*=(1.-curbJoint*.26);
moss=max(moss,curbJoint*(.24+.32*r.g));
float wildland=0.;
if((max(abs(pt.x-28.),abs(pt.y-84.))<16.)||(max(abs(pt.x+28.),abs(pt.y+84.))<16.))wildland=.83;
float rimEdge=max(abs(pt.x),abs(pt.y))+(n.r-.5)*7.5+(r.g-.5)*2.8;
// Keep the 4 northern boulevard canyons clean asphalt/paving instead of blurry wildland!
float northPass=1.;
if(pt.y<-490.)northPass=smoothstep(14.,24.,min(min(abs(pt.x+152.),abs(pt.x)),min(abs(pt.x-56.),abs(pt.x-174.))));
wildland=max(wildland,smoothstep(497.,508.,rimEdge)*.88*northPass);
wildland=max(wildland,outskirts*smoothstep(.35,.76,n.r*.6+r.g*.25+k.r*.15)*.98*northPass);
// Feather approaching seismic fault lines (z = f.z +/- 9) with noise-warped cracked rubble & moss apron.
float fGap=max(0.,faultDist(pt.y)-9.);
float fFeather=1.-smoothstep(0.,3.6,fGap+(n.r-.5)*2.1+(r.g-.5)*1.1);
float bankSmooth=smoothstep(0.,1.,bank);
mixc=mix(mixc,vec3(.048,.088,.068)*(.72+.52*r.y),bankSmooth*.92);
wet=max(wet,smoothstep(.12,.82,bank)*.9)*(1.-fFeather*.72);
float wallFoot=abs(edge-13.);
float verge=(1.-smoothstep(.19,1.43,wallFoot+.63*(r.g-.45)))*smoothstep(10.,15.,max(b.x,b.y))*smoothstep(.37,.6,n.g*.56+r.g*.44);
float court=max(abs(pt.x-25.)/3.65,abs(pt.y-12.72)/1.44);
float loam=1.-smoothstep(.62,1.15,court+.49*(r.b-.5)+.22*(k.g-.5));
mixc=mix(mixc,vec3(.118,.084,.046)*(.59+.88*r.r),max(verge,loam)*.88);
moss=max(moss,max(wildland,max(loam*.91,verge)*smoothstep(.24,.57,n.r*.33+r.g*.32+k.r*.35)));
moss=max(moss,fFeather*(.26+.34*smoothstep(.32,.72,n.g*.5+r.b*.5)));

vec3 mossCol=mix(vec3(.048,.066,.024),vec3(.148,.172,.062),r.z)*(.74+.52*k.b);
if(paveReady>.5)mossCol*=mix(vec3(1.),texture2D(pavePbr,pt*.42).rgb*1.25,.42);
mixc=mix(mixc,mossCol,moss*.84);
if(fFeather>.01){
 vec3 fEdgeCol=mix(vec3(.135,.132,.112),mossCol,.42+.28*r.b)*(.74+.42*k.b);
 if(paveReady>.5)fEdgeCol=mix(fEdgeCol,texture2D(pavePbr,paveUV).rgb*vec3(.52,.56,.44),.48);
 mixc=mix(mixc,fEdgeCol,fFeather*.76);
}
mixc*=.76+.42*old+.22*(k.w-.4)+.24*(k.b-.42);

float broken=1.-smoothstep(.04,.77,ditch);
mixc=mix(mixc,vec3(.085,.074,.054),smoothstep(.37,.84,ditch)*.58);
mixc*=1.-max(cr*.82,ditch*.68);
mixc*=clamp(1.+quartz*(localY<.11?.55:.28)*(1.-wet*.5),.38,1.55);
mixc*=mix(1.06,.60,wet);

mixc*=.19+.81*occl;
diffuseColor.rgb=mixc;
`).replace('#include <roughnessmap_fragment>',`
float pbrR=localY<.11?(roadReady>.5?texture2D(roadRough,roadUV).g:.78):(paveReady>.5?texture2D(paveRough,paveUV).g:.78);
float roughnessFactor=clamp((.48+.48*pbrR)-.52*wet+.12*quartz+ditch*.16+moss*.18,.12,.96);
`).replace('#include <normal_fragment_maps>',`
#include <normal_fragment_maps>
vec2 slope=(rock.gb-.5)*.95+vec2(gravel.b-.5,.5-gravel.g)*.65;
vec2 pbrSlope=vec2(0.);
if(localY<.11&&roadReady>.5)pbrSlope=(texture2D(roadNorm,roadUV).rg*2.-1.)*1.05;
else if(localY>=.11&&paveReady>.5)pbrSlope=(texture2D(paveNorm,paveUV).rg*2.-1.)*1.15;
vec3 grit=vec3((k.b-.5)*.08+(n.b-.5)*.06+slope.x*.55+pbrSlope.x,0.,(k.a-.5)*.07+(r.b-.5)*.07+slope.y*.55+pbrSlope.y);
grit*=mix(1.,.22,wet)*(.78+ditch*.38);
normal=normalize(normal+mat3(viewMatrix)*grit);
`)
 };
 const add=(g,x,y,z)=>{let o=new T.Mesh(g,m);o.position.set(x,y,z);o.userData.fixedWorld=true;o.receiveShadow=true;scene.add(o)};
 buildFaults(ctx,m);
 const geo=new T.BoxGeometry(38,.16,38);
 for(let x=-476;x<=476;x+=56)for(let z=-476;z<=476;z+=56)if(z!==308)add(geo,x,.08,z)
}

