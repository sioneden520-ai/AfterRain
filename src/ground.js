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
 let m=new T.MeshStandardMaterial({roughness:.88,metalness:.015});
 m.onBeforeCompile=sh=>{
 Object.assign(sh.uniforms,{pavingDetail:{value:aggregateMap},fields:{value:noise},cityMark:{value:paint},om:{value:occ}});
 sh.vertexShader='varying vec3 wp;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n wp=(modelMatrix*vec4(transformed,1.)).xyz;');
 sh.fragmentShader=groundGLSL+'varying vec3 wp;uniform sampler2D pavingDetail,fields,cityMark,om;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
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
float wet=smoothstep(.31,.56,wetField);
vec3 asphalt=vec3(.112,.127,.134)*(.57+.65*n.r+.31*r.y);

asphalt=mix(asphalt,vec3(.235,.203,.157),smoothstep(.41,.72,n.b*.35+n.g*.45+r.g*.2)*.62);
asphalt*=.98-.26*boulevard;
vec3 tint=lines.r*vec3(.61,.598,.51)+lines.g*vec3(.6,.39,.083);
asphalt=mix(asphalt,tint,min(1.,lines.r+lines.g)*wear*.92);
vec2 cut=abs(fract((pt+vec2(.09,.07))/vec2(1.2,.72))-.5);
float join=1.-smoothstep(.478,.5,max(cut.x,cut.y));
vec3 paving=vec3(.29,.284,.255)*(.67+.42*n.y+.18*r.y)*(.63+.37*join);
if(edge<9.31)paving=vec3(.36,.347,.303)*(.65+.35*smoothstep(.01,.04,abs(fract((max(b.x,b.y)-9.)/1.05)-.5)));
vec3 mixc=localY<.11?asphalt:paving;
float wildland=0.;
if((max(abs(pt.x-28.),abs(pt.y-84.))<16.)||(max(abs(pt.x+28.),abs(pt.y+84.))<16.))wildland=.83;
if(max(abs(pt.x),abs(pt.y))>500.)wildland=.83;
wildland=max(wildland,outskirts*smoothstep(.35,.76,n.r*.6+r.g*.25+k.r*.15)*.98);
float bankSmooth=smoothstep(0.,1.,bank);
mixc=mix(mixc,vec3(.048,.088,.068)*(.72+.52*r.y),bankSmooth*.92);
wet=max(wet,smoothstep(.12,.82,bank)*.9);
// Silt collects at the foot of the shop walls. The broken border is in world coordinates.
float wallFoot=abs(edge-13.);
float verge=(1.-smoothstep(.19,1.43,wallFoot+.63*(r.g-.45)))*smoothstep(10.,15.,max(b.x,b.y))*smoothstep(.37,.6,n.g*.56+r.g*.44);
float court=max(abs(pt.x-25.)/3.65,abs(pt.y-12.72)/1.44);
float loam=1.-smoothstep(.62,1.15,court+.49*(r.b-.5)+.22*(k.g-.5));
mixc=mix(mixc,vec3(.118,.084,.046)*(.59+.88*r.r),max(verge,loam)*.88);
moss=max(moss,max(wildland,max(loam*.91,verge)*smoothstep(.24,.57,n.r*.33+r.g*.32+k.r*.35)));

mixc=mix(mixc,mix(vec3(.045,.061,.022),vec3(.166,.188,.064),r.z),moss*.87);
mixc*=.48+.85*old+.37*(k.w-.4)+.47*(k.b-.42);

float broken=1.-smoothstep(.04,.77,ditch);
mixc=mix(mixc,vec3(.085,.074,.054),smoothstep(.37,.84,ditch)*.72);
mixc*=1.-max(cr*.89,ditch*.83);
mixc*=clamp(1.+quartz*(localY<.11?1.:.53)*(1.-wet*.5),.22,1.96);
mixc*=mix(1.11,.63,wet);

mixc*=.19+.81*occl;
diffuseColor.rgb=mixc;
`).replace('#include <roughnessmap_fragment>',`float roughnessFactor=clamp(.895-.49*wet+.16*quartz+ditch*.18,.28,.96);`).replace('#include <normal_fragment_maps>',`
#include <normal_fragment_maps>

vec2 slope=(rock.gb-.5)*1.18+vec2(gravel.b-.5,.5-gravel.g)*.84;
vec3 grit=vec3((k.b-.5)*.115+(n.b-.5)*.10+slope.x,0.,(k.a-.5)*.098+(r.b-.5)*.11+slope.y);
grit*=mix(1.,.24,wet)*(.82+ditch*.52);

normal=normalize(normal+mat3(viewMatrix)*grit);
`)
 };
 const add=(g,x,y,z)=>{let o=new T.Mesh(g,m);o.position.set(x,y,z);o.receiveShadow=true;scene.add(o)};
 buildFaults(ctx,m);
 const geo=new T.BoxGeometry(38,.16,38);
 for(let x=-476;x<=476;x+=56)for(let z=-476;z<=476;z+=56)if(z!==308)add(geo,x,.08,z)
}

