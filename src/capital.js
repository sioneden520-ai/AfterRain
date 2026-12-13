import {seed,paper,texture} from './core.js'
import {altitude} from './relief.js'
import {leaf} from './writing.js'
import {remains} from './remains.js'
import {civic} from './civic.js'
const h=125.13
export const courts=[[-122,-148,178,158],[-278,275,-120,337],[15,275,138,337],[214,275,288,337],[-275,-351,-185,-309],[138,-355,239,-310]]
export const quarters=[[-219,12,'沉默巨像'],[247,22,'东部停战线'],[-94,-285,'市民礼堂'],[213,-220,'穹顶馆'],[-28,187,'白石大道'],[-30,310,'南苑水庭']]
export function capital(ctx){
 const {scene,T,mat,sign}=ctx,pi=Math.PI,r=seed(8116)
 const ivory=mat(0xc9beaa,'concrete'),grey=mat(0x918e82,'concrete'),deep=mat(0x4a4b49,'concrete'),metal=mat(0x343936,'rust'),red=mat(0x90472e,'rust'),gold=mat(0xc09050,'rust'),teal=mat(0x355954,'rust'),wood=mat(0x785339,'wood'),pane=mat(0x4b6e78,'glass'),green=mat(0x687343,'moss')
 const B=(x,y,z,w,t,d,m,a=0,b=0,c=0)=>ctx.box(x,h+y,z,w,t,d,m,a,b,c)
 const C=(x,y,z,w,t,d,m,a=0,b=0,c=0,rad=.06)=>ctx.chamfer(x,h+y,z,w,t,d,m,a,b,c,rad)
 const W=(x,y,z,w,t,d,m,a=0,b=0,c=0)=>ctx.wedge(x,h+y,z,w,t,d,m,a,b,c)
 const R=(x,y,z,u,v,f,w,m,n=10,e=w)=>ctx.rod(x,h+y,z,u,h+v,f,w,m,n,e)
 const solid=(x,y,z,w,t,d,a=0)=>ctx.globalBlock(altitude,x,z,w,d,h+y,h+y+t,a)
 const K=(x,y,z,w,t,d,m,a=0)=>{B(x,y+t/2,z,w,t,d,m,a);solid(x,y,z,w,t,d,a)}
 const tag=(x,y,z,w,t,s,a=0,c='#314645')=>B(x,y,z,w,t,.092,sign(s,w,t,c,'#e7d8ac'),a)
 const obj=(key,x,y,z,k=1,a=0)=>ctx.stock.exhibit(key,x,h+y,z,a,k)
 const cover=(x,z,w,d,y)=>ctx.coverBlock(x,z,w,d,h+y)
 function note(x,z,place,title,by,msg){
  K(x,0,z,2.21,2.19,.25,teal)
  tag(x,1.94,z+.185,2.11,.36,place)
  leaf(ctx,x,h+1.23,z+.15,0,[place,title,'2026.06.14',by,msg],.8)
  const a=ctx.scraps.at(-1);a.floor=h;a.y-=altitude(a.z,a.x)
 }
 // Cut the civic foundation around existing streets, lifts, courts and the northern throat.
 const cuts=[...courts,[47,-428,65,-415],...ctx.upperPads]
 const subtract=([x,z,a,b],[l,t,u,v])=>{
  if(x>=u||z>=v||a<=l||b<=t)return [[x,z,a,b]]
  const i=Math.max(x,l),j=Math.min(a,u)
  return [[x,z,i,b],[j,z,a,b],[i,z,j,Math.max(z,t)],[i,Math.min(v,b),j,b]].filter(([x,z,a,b])=>a-x>.0001&&b-z>.0001)
 }
 const blocks=[]
 for(let x=-410;x<410;x+=82)for(let z=-428;z<438;z+=78){
  let pieces=[[x,z,x+82,Math.min(438,z+78)]]
  for(let cut of cuts)pieces=pieces.flatMap(p=>subtract(p,cut))
  for(let [l,t,u,v]of pieces){
   const X=(l+u)/2,Z=(t+v)/2,w=u-l,d=v-t
   solid(X,-3.9,Z,w,3.9,d);cover(X,Z,w,d,0)
   blocks.push([l,t,u,v])
  }
 }
 ctx.capBlocks=blocks
 const positions=[],indices=[],uv=[]
 for(let [x,z,u,v] of blocks){
  const n=positions.length/3
  positions.push(x,h,z,x,h,v,u,h,v,u,h,z);indices.push(n,n+1,n+2,n,n+2,n+3)
  uv.push(x/5,z/5,x/5,v/5,u/5,v/5,u/5,z/5)
  B((x+u)/2,-2.16,(z+v)/2,u-x,3.94,v-z,deep)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals()
 const floor=grey.clone()
 floor.onBeforeCompile=sh=>{
  sh.uniforms.cityGrain={value:ctx.noise}
  sh.vertexShader='varying vec2 capitalXZ;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n capitalXZ=position.xz;')
  sh.fragmentShader='varying vec2 capitalXZ;uniform sampler2D cityGrain;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 p=capitalXZ;
   vec3 a=texture2D(cityGrain,p*.026).rgb,b=texture2D(cityGrain,p*.29).rgb,f=texture2D(cityGrain,p*1.65).rgb;
   vec2 seams=abs(fract(p/vec2(2.4,1.2)+.002*b.xy)-.5);
   vec2 aa=fwidth(p)/vec2(2.4,1.2);
   float grout=max(smoothstep(.486-aa.x,.498+aa.x,seams.x),smoothstep(.48-aa.y,.497+aa.y,seams.y))*(1.-smoothstep(.02,.21,max(aa.x,aa.y)));
   float road=min(min(abs(p.x+219.),abs(p.x-249.)),min(abs(p.y-184.),abs(p.y+126.)));
   float wear=smoothstep(.35,.7,a.x*.65+b.z*.35);
   vec3 c=mix(vec3(.335,.31,.257),vec3(.118,.136,.143),1.-smoothstep(8.7,9.,road));
   c=mix(c,vec3(.54,.426,.21),wear*(1.-smoothstep(.09,.18,abs(road-7.6))));
   c*=.66+.30*a.y+.28*b.g+.14*(f.r-.5)-grout*.51*smoothstep(8.8,9.2,road);
   float capPud=smoothstep(.60,.77,a.z*.55+b.y*.45)*(1.-smoothstep(9.2,11.5,road)*.3);
   float capLuma=dot(c,vec3(.299,.587,.114));
   diffuseColor.rgb=mix(c,vec3(.101,.128,.057),smoothstep(.57,.74,a.r*.42+a.g*.28+b.r*.30)*.73);
   diffuseColor.rgb*=1.-capPud*.18;
  `).replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor-capPud*.50+grout*.15,.18,.98);
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   float capFade=smoothstep(30.,5.,length(vViewPosition));
   normal=normalize(normal+mat3(viewMatrix)*vec3(b.r-.5,0.,b.g-.5)*.06*capFade*(1.-capPud*.85));
  `)
 }
 const plaza=new T.Mesh(g,floor);plaza.receiveShadow=true;scene.add(plaza)
 function parapet(x,z,u,v){
  const w=Math.abs(u-x),d=Math.abs(z-v),X=(x+u)/2,Z=(z+v)/2
  K(X,0,Z,w||.58,1.07,d||.58,grey)
  C(X,1.13,Z,w||.74,.14,d||.74,ivory,0,0,0,.04)
  B(X,-2.1,Z,w||.96,4.27,d||.96,deep)
  const n=Math.ceil((w+d)/14)
  for(let i=0;i<n;i++){
   const a=x+(u-x)*(i+.5)/n,b=z+(v-z)*(i+.5)/n
   B(a,-3.42,b,1.57,9.89,1.57,grey);C(a,1.56,b,1.76,.22,1.76,gold,0,0,0,.05)
   C(a,1.74,b,1.22,.16,1.22,ivory,0,0,0,.04)
  }
 }
 for(let [i,[x,z,u,v]] of courts.entries()){
  parapet(x,v,u,v)
  if(i){parapet(x,z,u,z);parapet(x,z,x,v);parapet(u,z,u,v)}
  else{
   parapet(x,z,50.5,z);parapet(61.5,z,u,z)
   parapet(x,z,x,-89.5);parapet(x,-78.5,x,v);parapet(u,z,u,v)
  }
 }
 parapet(-409.6,-427.6,47,-427.6);parapet(65,-427.6,409.6,-427.6)
 for(let s of [-1,1])parapet(s*409.6,-428,s*409.6,438)
 parapet(-410,437.6,410,437.6)
 // Deep load beams, light-well rims and the long ornamental inlays.
 for(let z=-414;z<438;z+=36){
  for(let [l,t,u,v] of courts.reduce((arr,q)=>arr.flatMap(p=>subtract(p,q)),[[-409,z,409,z+1.1]])){
   B((l+u)/2,-5.24,(t+v)/2,u-l,2.48,v-t,deep)
  }
 }
 for(let z of [184,-126])for(let s of [-1,1])for(let x=-306;x<=306;x+=12){
  if(z<0&&x> -129&&x<185||z<0&&Math.abs(x-56)<13)continue
  B(x,.021,z+s*9.63,11.98,.042,.36,ivory)
  B(x,.029,z,6.1,.058,.17,gold)
 }
 // The exposed edge is a habitable service band, not the thin edge of a road.
 for(let [x,z,u,v]of [[-409,-425,409,-425],[-409,435,409,435],[-407,-425,-407,433],[407,-425,407,433],[-122,158,178,158],[-122,-148,-122,158],[178,-148,178,158],[-122,-148,178,-148]]){
  const n=Math.ceil((u-x+v-z)/24),dx=x===u?0:1,dz=1-dx,len=(u-x+v-z)/n
  for(let j=0;j<n;j++){
   const a=x+dx*(j+.5)*len,b=z+dz*(j+.5)*len
   if(Math.abs(b+425)<5&&Math.abs(a-56)<20||a===178&&b>0&&b<66)continue
   const segment=(q,y,w,t,d,m)=>B(a+dx*q,y,b+dz*q,dx?w:d,t,dx?d:w,m)
   segment(0,-11,len-.19,14.18,5.91,grey)
   segment(0,-17.74,len,.89,7.41,deep)
   for(let k of [-1,1]){
    segment(k*len*.44,-11,.81,14.99,6.65,deep)
    R(a-dx*len*.5+dz*3.23*k,-16,b-dz*len*.5+dx*3.23*k,a+dx*len*.5+dz*3.23*k,-16,b+dz*len*.5+dx*3.23*k,.49,red,8)
   }
   for(let k=-2;k<=2;k++)segment(k*len*.16,-10,len*.127,6.96,6.05,pane)
   if(j%3===1)segment(0,-22,5.09,10.36,5.41,deep)
  }
 }
 const parts={ctx,pi,r,B,C,W,R,K,solid,tag,obj,note,cover,ivory,grey,deep,metal,red,gold,teal,wood,pane,green}
 remains(parts);civic(parts)
 ctx.finish()
}

