require('../tools/registry.cjs').generate();
const path=require('path'),fs=require('fs');
let m=fs.readFileSync('src/main.js','utf8').replace(/\r\n/g,'\n');
let src=m.slice(0,m.indexOf('const $='))+String.raw`
import {faults as linesToTest} from './relief.js';globalThis.document={createElement(type){
const canvas={width:512,height:512,style:{}};
const gradient={addColorStop(){}};
const proxy=new Proxy({canvas,createPattern(){return gradient},createLinearGradient(){return gradient},createRadialGradient(){return gradient},getImageData(x,y,w,h){return {data:new Uint8ClampedArray(w*h*4)}},createImageData(w,h){return {data:new Uint8ClampedArray(w*h*4)}},measureText(){return {width:40}}},{get(t,k){return t[k]??(()=>{})}});
canvas.getContext=()=>proxy;return canvas},getElementById:()=>({})}
globalThis.window=globalThis;
const scene=new T.Scene(),ctx=createContext(scene),loaded=null;
ctx.seasonU={value:3};ctx.weatherState={value:new T.Vector2()};ctx.heightMap={value:null};
globalThis.Path2D=class{moveTo(){} lineTo(){} closePath(){}};
`+m.slice(m.indexOf(' ctx.scraps=[]'),m.indexOf('const skies=seasons')).replace(/const loading=async.*?;\n/,'const loading=()=>ctx.finish();\n').replaceAll('await loading','loading')+String.raw`
const camera=new T.PerspectiveCamera(),gfx={camera,sun:{},hemi:{}},audio={step(){}};scene.fog=new T.FogExp2();
const skies=seasons(ctx,gfx);ctx.splash=()=>{};audio.sfx=()=>{};groundBirds(ctx,audio);
const person=walker(ctx,camera,audio),p=person.p;
function go(x,z){
let j=0,ox,oz;
for(;j<5200;j++){
 const u=x-p.x,v=z-p.z,d=Math.hypot(u,v);if(d<.071)break;
 if(ox===p.x&&oz===p.z)break;
 ox=p.x;oz=p.z;
 p.yaw=Math.atan2(u,-v);person.move(1/90,{x:0,z:Math.min(1,d*3)})
}
person.clear();
if(Math.hypot(p.x-x,p.z-z)>.19){console.log('blocked at',p,'want',x,z,ctx.near(p.x,p.z).filter(b=>b.y1>p.y+.33&&b.y0<p.y+1.69&&ctx.touches(b,p.x,p.z,.49)).slice(0,3));return false}
return true
}
function pathTest(start,points){
 person.set(...start);for(let pos of points){if(!go(...pos))return;console.log('walk',pos,p.y.toFixed(2))}
}
console.log('wings',ctx.newWings);if(process.argv[2]==='scan'){
 let data=new Uint8Array(1056**2),pt=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),bb=new T.Box3()
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
  if(!m.isMesh||m.isInstancedMesh||!m.frustumCulled||m.material.transparent)return
  let g=m.geometry,ix=g.index?.array,P=g.attributes.position
  let get=(a,i)=>a.fromBufferAttribute(P,ix?ix[i]:i).applyMatrix4(m.matrixWorld)
  for(let i=0;i<(ix?.length||P.count);i+=3){
   get(a,i);get(b,i+1);get(c,i+2);bb.setFromPoints([a,b,c])
   let h=bb.max.y;if(h<22||h>254||bb.min.x>520||bb.min.z>520||bb.max.x< -520||bb.max.z< -520||bb.max.z-bb.min.z>160)continue
   for(let x=Math.floor(bb.min.x);x<=Math.floor(bb.max.x);x++)for(let z=Math.floor(bb.min.z);z<=Math.floor(bb.max.z);z++){let k=x+528+(z+528)*1056;data[k]=Math.max(data[k],Math.ceil(h))}
  }
 })
 require('fs').writeFileSync('test/scan.raw',data);process.exit(0)
}
if(process.argv[2]==='topscan'){
 console.log('TALL',JSON.stringify(ctx.blocks.filter(o=>!o.world&&o.y1+altitude(o.z,o.x)>123&&o.y0+altitude(o.z,o.x)<127&&Math.abs(o.x)<410&&Math.abs(o.z)<430&&!(o.x> -122&&o.x<178&&o.z> -148&&o.z<158)).map(o=>[o.x,o.z,o.w,o.d].map(Math.round)).slice(0,45)))
 console.log('PADS',ctx.upperPads.length,JSON.stringify(ctx.upperPads.filter(b=>b[0]>-295&&b[2]<295&&b[1]>-383&&b[3]<379)))
 process.exit(0)}
if(process.argv[2]==='faces'){require('../test/faces.cjs')(scene);process.exit(0)}
if(process.argv[2]){require('../test/look.cjs')({scene,T,ctx,camera,person});process.exit(0)}
require('../test/clearance.cjs')({scene,T,ctx});console.log('scene',scene.children.length,ctx.blocks.length,ctx.streetLights.length,ctx.crossings.length,ctx.roof(20,32),ctx.roof(2,46));
for(let j=0;j<4;j++)for(let k=0;k<3;k++){
 skies.set(k,true,j);person.set(2,46);for(const cb of ctx.cbs)cb(3,.02,camera)
 console.log('weather',j,k,ctx.climate,scene.fog.density)
}
for(let s of [power.aim(),{x:17.2,z:36.55},{x:56,z:-46}]){
 console.log(s,ctx.near(s.x,s.z).filter(b=>b.y1>.33&&b.y0<2&&ctx.touches(b,s.x,s.z,.8)).map(b=>[b.x,b.z,b.w,b.d]))
}
pathTest([-4.6,29.9], [[-4.6,8.5],[-7.54,8.5],[-7.54,29],[-1.43,29],[-1.43,-46.5],[56,-46.5],[52,-46.5],[52,-25.5],[56,-25.5],[56,-45.5],[60,-45.5],[60,-24]]);
pathTest([-1.43,-46.5,18.48],[[-9.38,-46.5],[-9.38,-77.2],[-24,-77.2]]);
pathTest([60,-24,0],[[60,-45.5],[56,-45.5],[56,-25.5],[52,-25.5],[52,-46.5],[0,-46.5]]);
pathTest([-1.43,-46.5,18.48],[[-1.43,29],[-7.54,29],[-7.54,8.5],[-4.6,8.5],[-4.6,29.9]]);
pathTest([2,46],[[2,32],[17.2,32],[17.2,35.42]]);
pathTest([0,275],[[0,342]]);
let count=0;
for(let {x,z,tenant} of ctx.upperLots){
 person.set(x-12.14,z+16.48,.16);let ok=true;
 for(let [u,v]of [[0,16.48],[0,10.64],[10,10.64],[10,-1.39],[10,-4.23],[0,-4.23],[0,10.64]]){
 if(!go(x+u,z+v)){console.log('LEVEL FAILED',x,z,tenant,u,v);ok=false;break}
 }
 if(ok&&Math.abs(p.y-8.93)<.03)count++;
}
console.log('3F reached',count);
let nb=0
for(let {x,z}of ctx.upperLots)for(let y of [4.73,8.93]){
 person.set(x+4.905,z-12.31,y)
 if(go(x+4.905,z-15.29)&&Math.abs(p.y-y)<.02&&go(x+4.905,z-12.31))nb++;else console.log('FAIL balcony',x,z,y,p.y)
}
console.log('balconies',nb);
pathTest([26.63,10.23,.16],[[26.91,12.12],[23.43,12.12],[24,10.23]]);console.log('NEW ROUTE',ctx.scraps.length)
const loop=[[-9.38,-46.5],[-29.5,-46.5],[-29.5,-53.4],[-56,-53.4],[-56,-29],[-56,0],[65,0],[65,-30],[65,-53.4],[53.6,-53.4],[53.6,-46.5]];
pathTest([-9.38,-46.5,18.48],loop.slice(1));pathTest([53.6,-46.5,27.72],loop.reverse().slice(1));pathTest([-150,-53.4,27.72],[[0,-53.4],[149,-53.4]]);
for(let [x,z]of [[165,276],[165,280],[20,90],[28,84]]){
person.set(x,z,0,Math.PI,0);go(x,z+7);console.log('depth',p.x,p.z,p.depth,p.swim,camera.position.y-ctx.altitude(p.z))
}
for(let f of linesToTest){person.set(0,f.z+9*f.dir);console.log('fault',f.z,go(0,f.z-9*f.dir))}let distSum=0,passed=0;
for(const [x,z,u,v,h] of ctx.ringLinks){
 let length=Math.hypot(u-x,v-z);distSum+=length;
 for(let dir of [1,-1]){
 let a=dir===1?x:u,b=dir===1?z:v,m=dir===1?u:x,n=dir===1?v:z
 person.set(a,b,h-altitude(b,a));let ok=true,k=Math.ceil(length/155)
 for(let i=1;i<=k;i++)if(!go(a+(m-a)*i/k,b+(n-b)*i/k)||Math.abs(p.y+altitude(p.z,p.x)-h)>.04){console.log('RING FAIL',a,b,m,n,h,p.x,p.z,p.y+altitude(p.z,p.x));ok=false;break}
 if(ok)passed++
 }
}
let trips=0
for(let [x,z,u,v]of ctx.northRail)for(let reverse of [0,1]){
 let a=reverse?u:x,b=reverse?v:z,c=reverse?x:u,d=reverse?z:v
 person.set(a,b,(b< -740?149.13:125.13)-altitude(b,a))
 const n=Math.ceil(Math.hypot(a-c,b-d)/68)
 let ok=true
 for(let j=1;j<=n;j++)if(!go(a+(c-a)*j/n,b+(d-b)*j/n)){ok=false;break}
 if(ok&&Math.abs(p.y+altitude(p.z,p.x)-(d< -740?149.13:125.13))<.1)trips++;else console.log('railfail',a,b,c,d,p.y)
}
console.log('NORTH',trips,ctx.northRail.length*2)
person.set(0,-14,-66)
console.log('DEEP',go(0,-75),p.y,go(0,-136),p.y+altitude(p.z,p.x),go(0,-66),go(0,-14))
for(const a of ctx.undercars){
 person.set(a.x,a.z,-66)
 let ok=go(a.x,-16)
 for(let j=1;j<=6;j++)ok=go(a.x*(1-j/6),-16)&&ok
 console.log('METRO',a.x,ok)
}
person.set(-336,-386,125.13-altitude(-386,-336));console.log('LOBBY',go(-336,-405),go(-336,-399.31),go(-353.5,-399.31),go(-353.5,-414),p.y+altitude(p.z,p.x))
person.set(0,-134,-84-altitude(-134,0))
for(let [x,z]of [[2.52,-135],[2.52,-149],[0,-153],[0,-166],[-18,-166],[-18,-167.6],[-18,-166],[18,-166],[18,-167.6],[18,-166],[0,-166],[0,-200]]) console.log('DAY',x,z,go(x,z),ctx.dawn.near(p)?.i)
for(let x of [-152,174]){
 person.set(x,-858,149.13-altitude(-858,x))
 console.log('HIGH',x,go(x,-844),lift.near(p))
 person.set(x,-844,0)
 console.log('FREIGHT',x,go(x,-848),go(x+3.1,-848),go(x+3.1,-836),go(x,-829),go(x,-768),go(x,-698),go(x,-628))
}
for(let z of [-827,-732,-637]){
 person.set(-152,z,0)
 for(let x=-100;x<186;x+=55)if(!go(x,z)){console.log('CROSSFAIL',x,z);break}
}
let shops=0
for(let d of [-1,1])for(let z of [-803,-765,-692,-656]){
 const v=d<0?z:z+2
 person.set(-152,v,0)
 if(go(-152+d*28,v)&&go(-152,v))shops++
}
console.log('WEST',shops)
console.log('DECK AREA',ctx.capBlocks.reduce((n,[x,z,a,b])=>n+(a-x)*(b-z),0))
for(let path of [
 [[-219,173],[-219,103],[-219,32],[-219,-25],[-219,-60]],
 [[-310,184],[-212,184],[-105,184],[0,184],[98,184],[210,184],[312,184]],
 [[-79,-162],[-79,-220],[-79,-275],[-79,-202],[-79,-162]],
 [[212,-155],[212,-185],[212,-211]],
 [[-336,-142],[-250,-142],[-141,-142]],
 [[-255,184],[-255,101],[-255,73]],
 [[-219,184],[-236,207],[-236,249],[-219,263]],
 [[253,82],[261,65]],
 [[-74,184],[-74,203],[-74,242]],
 [[-220,-166],[-139,-166],[-55,-166],[34,-166],[34,-188],[86,-188]],
 [[-336,-356],[-292,-356]]
]){
 const [[a,b],...legs]=path
 person.set(a,b,125.13-altitude(b,a));let ok=true
 for(let [x,z]of legs)if(!go(x,z)){ok=false;break}
 console.log('CAP',a,b,ok,p.x,p.z,p.y+altitude(p.z,p.x))
}
let visits=0
for(let [x,z,d,k,s] of ctx.arcades){
 person.set(x,z,125.13-altitude(z,x))
 if(go(x+(1-d)*s*12,z+d*s*12))visits++
}
console.log('ARCADES',visits,ctx.arcades.length,'water',ctx.pools.length,ctx.rainStop)
for(let sign of [-1,1])for(let dir of [-1,1]){
 let a=336+20.9+dir*4.43,b=sign*6.8
 person.set(a,b,125.13-altitude(b,a))
 console.log('TRAM',go(a,sign*20.9),p.y+altitude(p.z,p.x),go(a,b))
}
console.log('BAYS',ctx.bays);console.log('RINGS',distSum,passed,ctx.ringLinks.length*2)
for(let o of ctx.cars){
 console.log('CAR',o.x,o.z,o.levels)
 for(let y of o.levels){if(y===36.96){person.set(65,0,36.96);if(!go(o.x,o.z))console.log('NO CAR',o.x,o.z,y);continue}
 person.set(o.x,o.z-3.1,y-altitude(o.z-3.1,o.x));if(!go(o.x,o.z)||lift.near(p)<0)console.log('NO CAR',o.x,o.z,y)
 }
}
console.log('heights',[-480,-170,-20,85,220,308,470].map(altitude));
// Exercise the yard at both levels, in both directions. The three reading
// positions must be reachable without teleporting between waypoints.
function mailRoute(points){
 for(const path of [points,points.slice().reverse()]){
  person.set(...path[0],0,0)
  for(const [x,z,y] of path.slice(1)){
   if(!go(x,z)||Math.abs(p.y-y)>.08)throw Error('Mail route '+[x,z,p.y,y])
  }
 }
}
mailRoute([[174,-732,0],[192,-732,.284],[216,-732,0],[222.5,-732,0],
 [222.5,-750.5,.12],[222.5,-757.2,.12],[222.5,-750.5,.12],[203,-750.5,0]])
mailRoute([[235.9,-750.5,0],[222.5,-750.5,.12],[222.5,-732,0],
 [213,-732,0],[213,-712.9,.14]])
mailRoute([[204,-738,0],[216,-738,4.2],[216,-725.5,4.2],
 [216,-717,4.2],[222,-717,4.2],[216,-717,4.2],[216,-725.5,4.2],[228,-725.5,0]])
if(ctx.roof(222,-750)<altitude(-750,222)+7||ctx.roof(213,-719)<altitude(-719,213)+3.6)
 throw Error('Mail depot rain cover')
for(const [x,z,y] of [[222.5,-757.2,.12],[213,-712.9,.14],[222,-717,4.2]]){
 const near=ctx.scraps.filter(s=>s.entry[0]==='东埠邮运所'&&Math.hypot(s.x-x,s.z-z)<2&&
  Math.abs(y+1.5-s.y)<1.24&&(x-s.x)*Math.sin(s.a)+(z-s.z)*Math.cos(s.a)>.01)
 if(near.length!==1)throw Error('Unreachable letter '+[x,z])
}
console.log('MAIL routes, rain cover and three letters PASS')
// Both directions along the shelter, past the wrecks and through the
// rebuilt doorways. Test above the actual bench as well as the open street.
for(const [x,a,b,y] of [[9.84,28,21,.16],[1,42,36,0],[2.88,82,74,0],
 [-197.486,-139.605,-146,.16],[-308,-21.645,-26.4,.16],[-252,-239,-246,.16]]){
 person.set(x,a,y,0,0)
 if(!go(x,b)||!go(x,a))throw Error('Street or entrance blocked '+[x,a,b])
}
for(const z of [23.25,24.54,25.9]){
 if(ctx.roof(10.55,z)-altitude(z,10.55)<2.35)throw Error('Shelter leaks at '+z)
}
console.log('STREET routes, shopfronts and canopy PASS')
`;
const result=require('esbuild').buildSync({stdin:{contents:src,resolveDir:path.resolve('src')},bundle:true,format:'cjs',platform:'node',write:false});
new Function('require',result.outputFiles[0].text)(require)









