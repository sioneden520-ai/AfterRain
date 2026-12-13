import {daywell} from './daywell.js'
import {altitude} from './relief.js'
import {leaf} from './writing.js'
export function underground(ctx,saved){
 const {scene,T,mat,box:B,rod:R,sign}=ctx,L=-66,H=-84,pi=Math.PI
 const start=scene.children.length
 const tile=mat(0xc5c1a8,'concrete'),base=mat(0x736f66,'concrete'),rock=mat(0x3e4543,'concrete'),iron=mat(0x333533,'rust'),red=mat(0x9a4935,'rust'),blue=mat(0x416469,'rust'),yellow=mat(0xc58a32,'rust'),wood=mat(0x825c43,'wood'),dark=mat(0x3d5c62,'glass')
 const lit=new T.MeshBasicMaterial({color:0xbadbd3}),warm=new T.MeshBasicMaterial({color:0xffcb80})
 const K=(x,y,z,w,h,d,m)=>{B(x,y+h/2,z,w,h,d,m);ctx.globalBlock(altitude,x,z,w,d,y,y+h)}
 const C=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0,rad=.04)=>ctx.chamfer(x,y,z,w,h,d,m,ry,rx,rz,rad)
 const W=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>ctx.wedge(x,y,z,w,h,d,m,ry,rx,rz)
 const tag=(x,y,z,w,h,s,col='#163739',a=0)=>B(x,y,z,w,h,.098,sign(s,w,h,col,'#fff2cd'),a)
 const obj=(s,x,y,z,k=1)=>ctx.stock.exhibit(s,x,y,z,0,k)
 function note(x,y,z,title,author,msg){
  leaf(ctx,x,y+1.48,z,0,[y===L?'环城地铁':'地下十七层',title,'2026.06.15',author,msg],.73)
  ctx.scraps.at(-1).floor=y;ctx.scraps.at(-1).y-=altitude(z,x)
 }
 const cars=ctx.cars.filter(c=>c.levels[0]===L)
 const left=cars[0].x,right=cars[1].x
 ctx.undercars=cars
 // Platform and tunnel. Surface cargo lifts open to the north.
 for(let i=0;i<18;i++){
  const x=-340+40*i
  K(x,L-.81,-16,40,.81,20,base)
  B(x,L+7.61,-16,40,.94,20,rock)
  if(Math.abs(x)>20)K(x,L,-25.72,40,7.44,.55,tile)
  if(Math.abs(x)>20)B(x,L+2.42,-25.38,40,.31,.16,blue)
  if(Math.abs(x)>20)B(x,L+1.18,-25.38,40,.086,.14,yellow)
  for(let d of [-1,1]){
   R(x-20,L+6.6,-16+d*6,x+20,L+6.6,-16+d*6,.28,d>0?red:iron,10)
   R(x-20,L+6.6,-16+d*6,x-19.71,L+6.6,-16+d*6,.36,iron,10)
  }
  for(let k=0;k<4;k++){
   let a=x-15+k*10
   B(a,L+6.57,-16,1.14,1.23,19.86,rock)
   B(a,L+5.88,-16,1.22,.19,7.3,iron)
   B(a,L+5.76,-16,.62,.08,6.91,(i+k)%7?lit:iron)
   K(a,L,-20,.83,6.26,.83,base)
   C(a,L+.22,-20,1.08,.44,1.08,rock,0,0,0,.045)
   C(a,L+5.82,-20,1.18,.46,1.18,base,0,0,0,.05)
   C(a,L+1.44,-20,.96,.37,.96,i<8?blue:red,0,0,0,.035)
   C(a,L+3.99,-20,1.03,.71,1.01,iron,0,0,0,.035)
   B(a,L+.014,-11.72,9.96,.028,.29,yellow)
   B(a,L+.015,-17.5,.04,.03,10.97,rock)
   if(k%2===0&&Math.abs(a)>10)tag(a,L+2.83,-25.23,6.7,.78,'长街邮市　 ←　'+Math.round(a-left)+' m　｜　炉前夜校　→')
  }
 }
 for(let s of [-1,1])K(s*359.7,L,-16,.6,7.23,20,rock)
 for(let [a,b]of [[-360,left-4],[left+4,right-4],[right+4,360]])K((a+b)/2,L,-6.27,b-a,7.34,.54,rock)
 for(let car of cars){
  const u=car.x,v=car.z
  for(let d of [-1,1]){B(u+1.86*d,L+1.27,v,.19,2.54,3.72,blue);B(u+d*1.86,L+2.42,v-1.86,.19,4.84,.22,iron)}
  B(u,L+1.27,v+1.86,3.64,2.54,.19,blue);tag(u,L+2.85,v-1.87,3.56,.64,'升降机　↑　地面','#254142',pi)
  K(u,L-.62,(v-3)/2,8,.62,v+9,base)
  B(u,L+5.51,(v-3)/2,8,.61,v+9,rock)
  for(let d of [-1,1])K(u+3.91*d,L,(v-3)/2,.18,5.51,v+9,tile)
  K(u,L,v+2.79,8,5.51,.39,rock)
  tag(u,L+4.54,-6.76,6.8,.91,'↑　升降机　/　返回地表','#663325',pi)
  tag(u,L+3.84,v+2.44,6,.71,car.title+'　·　地下站台','#183f43',pi)
 }
 // Rolling stock. The middle door of every carriage is open.
 for(let x of [-302,-279,-256,-45,-22,1,24,47,251,274,297]){
  const z=-9.16
  K(x,L,z,22.72,.18,3.54,iron)
  // Chamfered aerodynamic roof shell, HVAC pods and horizontal interior grab-rail.
  C(x,L+3.51,z,22.86,.34,3.64,tile,0,0,0,.11)
  for(let hx of [-5.8,5.8]){
   C(x+hx,L+3.77,z,3.6,.24,2.14,iron,0,0,0,.05)
   B(x+hx,L+3.89,z,2.9,.04,1.4,dark)
  }
  R(x-10.2,L+2.84,z,x+10.2,L+2.84,z,.028,yellow,8)
  R(x-10.2,L+2.64,z+1.16,x+10.2,L+2.64,z+1.16,.024,iron,6)
  // Under-floor wheel bogies & ribbed end diaphragms/headlamps.
  for(let bx of [-7.6,7.6])for(let wx of [-1.1,1.1]){
   R(x+bx+wx,L+.16,z-1.52,x+bx+wx,L+.16,z+1.52,.15,dark,10)
   B(x+bx,L+.14,z-1.66,2.8,.16,.14,iron)
  }
  for(let d of [-1,1]){
   K(x+11.23*d,L+.18,z,.21,3.26,3.53,blue)
   C(x+11.34*d,L+2.28,z,.14,1.32,2.42,dark,0,0,0,.04)
   C(x+11.34*d,L+1.06,z,.18,.34,3.46,red,0,0,0,.04)
   for(let lz of [-1.05,1.05])R(x+11.36*d,L+1.06,z+lz,x+11.46*d,L+1.06,z+lz,.16,x===1&&d>0?warm:lit,10)
   for(let j=0;j<5;j++){
    const u=x+d*(2.25+j*1.95)
    K(u,L+.18,z-1.68,1.94,1.18,.13,tile)
    B(u,L+1.29,z-1.78,1.94,.26,.12,red)
    K(u+d*.92,L+1.36,z-1.68,.112,1.44,.134,blue)
    B(u,L+2.08,z+1.63,1.74,1.38,.13,dark)
    B(u,L+2.08,z-1.68,1.78,1.31,.073,dark)
    K(u,L+.18,z+1.08,1.79,.52,.76,blue)
    C(u,L+.69,z+1.04,1.76,.11,.74,blue,0,0,0,.035)
    C(u,L+1.04,z+1.4,1.76,.76,.14,blue,0,0,0,.035)
    R(u,L+3.29,z,u,L+2.48,z,.025,yellow)
    C(u,L+2.48,z,.27,.06,.091,yellow,0,0,0,.018)
   }
   C(x+d*5.56,L+3.05,z-1.68,11.1,.56,.14,tile,0,0,0,.03)
  }
  K(x,L+.18,z+1.71,22.34,3.12,.13,tile)
  B(x,L+3.23,z,16.9,.11,.21,x===1?warm:lit)
  tag(x,L+3.03,z-1.8,2.44,.39,x<0?'临川西':'中央站','#172120',pi)
  obj(x===1?'bill':'case',x+2.25,L+.7,z+1,1.32)
 }
 for(let d of [-1,1])K(d*22,L,-25.72,36,7.41,.56,tile)
 tag(0,L+4.78,-25.23,7.84,1.31,'↓　十七层　 ／　 家属通道')
 B(0,L+5.95,-25.73,8,2.54,.6,rock)
 for(let n=0;n<90;n++){
  let y=L-.2*(n+1),z=-26.2-n*.4
  K(0,y-.82,z,8,.82,.4,base)
  B(0,y-.029,z-.21,7.84,.06,.02,n%5?iron:yellow)
  if(n%5===0){
   B(0,y+6,z-.8,8,1.56,2,rock)
   for(let d of [-1,1])K(3.92*d,y-1.7,z-.8,.22,8.12,2,tile)
   if(n%15===0)B(0,y+5.11,z-.8,4,.09,.22,warm)
  }
 }
 for(let d of [-1,1])R(d*3.67,L+.87,-26,d*3.67,H+.87,-62,.079,yellow)
 // The refuge is a long vaulted street, six side rooms and an intake rotunda.
 K(0,H-1,-104,58,1,84,base)
 for(let d of [-1,1]){
  K(16.5*d,H,-62.25,25,15,.5,rock)
  K(28.74*d,H,-104,.52,15,84,rock)
  for(let z of [-75,-102,-129]){
   K(18.9*d,H,z+12.64,19.23,6,.42,rock)
   B(18.9*d,H+6,z,19.4,.58,26,base)
   for(let s of [-1,1])K(d*9.38,H,z+s*7.58,.48,6.21,10.23,tile)
   const ward=z===-129,market=z===-75
   const label=ward?d<0?'低温维持　C 区':'护理值班室':market?d<0?'行李寄存':'公共食堂':d<0?'临时教室':'种子保管库'
   tag(d*9.06,H+4.25,z,5.24,.88,label,d<0?'#683b2b':'#235051',-d*pi/2)
   for(let j=0;j<4;j++)for(let k of [-1,1]){
    let a=d*(13+j*3.75),v=z+k*6
    if(ward&&d<0){
     K(a,H,v,2.34,.81,5.1,iron)
     R(a,H+.87,v-2.37,a,H+.87,v+2.37,1.03,blue,16)
     for(let q of [-1,1])R(a,H+.87,v+q*2.39,a,H+.87,v+q*2.19,1.12,tile,16)
     C(a,H+1.84,v,.68,.16,2.14,dark,0,0,0,.04)
     B(a,H+1.94,v,.12,.07,3.36,lit)
     R(a+.92,H+.82,v+1.7,a+.92,H+1.65,v+1.7,.04,yellow,6)
     C(a+.92,H+1.68,v+1.7,.28,.34,.14,iron,0,0,0,.025)
     tag(a,H+1.18,v+2.45,1.47,.56,'C  '+(417+j+(k===1?4:0)))
    }else if(market&&d<0){
     for(let n=0;n<4;n++){
      K(a,H+1.11*n,v,2.54,.118,4.55,iron)
      for(let q of [-1,0,1])obj((n+j)%2?'case':'bag',a,H+1.11*n+.12,v+q*1.29,1.84)
     }
     for(let q of [-1,1])K(a+1.21*q,H,v,.105,3.34,4.53,iron)
    }else{
     K(a,H,v,2.16,.85,1.47,wood)
     C(a,H+.85,v,2.24,.09,1.55,wood,0,0,0,.028)
     obj((market?['pot','bowl','tea','sauce']:ward?['lamp','med','meter','radio']:d<0?['book','bill','ink','glasses']:['water','files','case','lamp'])[j],a,H+.89,v,1.71)
     K(a,H,v+k*1.31,1.05,.48,.53,blue)
     C(a,H+.49,v+k*1.31,1.09,.08,.57,blue,0,0,0,.025)
    }
   }
   B(18.8*d,H+5.56,z,14,.13,.21,warm)
  }
 }
 for(let d of [-1,1])K(17.6*d,H,-145.71,22.8,15,.54,rock)
 K(0,H+5.4,-145.71,12.4,9.6,.54,rock)
 B(0,H+15,-104,58,1,84,rock)
 for(let j=0;j<11;j++){
  const z=-65-j*7.7
  for(let s of [-1,1]){
   K(s*7.54,H,z,.86,10,.89,rock)
   C(s*7.54,H+.34,z,1.14,.68,1.16,base,0,0,0,.05)
   W(s*6.65,H+7.2,z,1.1,1.5,.76,base,s>0?pi/2:-pi/2,pi,0)
   R(7.54*s,H+7,z,s*2,H+13,z,.44,base)
   if(!j)R(s*6,H+10,-62,s*6,H+10,-146,.7,iron,10)
   C(s*7.54,H+2.61,z+.47,.26,2.17,.14,warm,0,0,0,.03)
  }
  B(0,H+13,z,17,.51,.62,base);B(0,H+12.71,z,6,.13,.32,lit)
  B(0,H+.019,z,12,.038,.071,yellow)
 }
 for(let d of [-1,1]){
  R(d*5.25,H,-140,d*5.25,H+13,-140,1.96,blue,20)
  ctx.globalBlock(altitude,d*5.25,-140,3.98,3.98,H,H+13)
  for(let j=0;j<7;j++)R(d*5.25,H+j*1.8,-140,d*5.25,H+j*1.8+.26,-140,2.05,iron,20)
 }
 K(0,H,-140,3.34,2.64,.41,iron)
 tag(0,H+2.28,-139.72,3.2,.51,'春 汛　／　地 表 取 样')
 note(0,H,-139.74,'第一个班','夜班交接纸','十七层没有窗。我把走廊里的灯接在地面的光敏开关上了。天亮的时候，灯会跟着亮。\n\n今天的日出是五点零八分。C 区一个小姑娘说，她闭着眼也看见了。')
 note(7,L,-25.28,'反向行车','中央站　司机记录','空车开回西边。站台上有个人一直追着我跑，手里举着一只空鸟笼。\n\n我停车。他说不坐，想让我捎到地面，把笼门打开。')
 ctx.dawn=daywell(ctx,{B,K,R,obj,tag,note,lit,warm,tile,base,rock,iron,wood,blue,yellow,red,dark},saved)
 // Numbered household cubbies, communal laundry and emergency service runs.
 for(let d of [-1,1]){
  const m=d===1?red:blue
  for(let j=0;j<6;j++){
   let z=[-67,-84,-93,-111,-120,-138][j],x=8.84*d
   B(x,H+3.46,z,.42,6.12,8.36,m)
   for(let q=0;q<7;q++)for(let row=0;row<3;row++){
    const v=z+(q-3)*1.12,y=H+1.03+row*1.12
    B(x-.24*d,y,v,.29,1.091,1.093,(q+j+row)%6?base:blue)
    B(x-.41*d,y+.16,v,.106,.12,.43,iron)
    B(x-.43*d,y+.38,v,.12,.151,.36,tile)
   }
  }
  for(let j=0;j<7;j++){
   const x=d*(3.28+j*.32)
   R(x,H+7.61,-63,x,H+7.61,-143,.112,j%3?iron:yellow,7)
  }
  for(let j=0;j<5;j++){
   let z=-71-14.54*j,x=d*5.36
   if((j+3*d)%3){
    K(x,H,z,1.26,.53,5.51,wood)
    C(x,H+.52,z,1.32,.11,5.58,wood,0,0,0,.035)
    C(x+d*.52,H+.91,z,.18,.79,5.6,blue,0,0,0,.035)
    obj(['bag','book','bowl','lamp','case'][j],x,H+.57,z+.52,1.41)
    obj(j%2?'water':'cup',x,H+.57,z-1.42,1.23)
   }else{
    for(let k=0;k<4;k++){
     K(x,H,z+k,1.38,.68, .94,blue)
     B(x,H+.72,z+k,1.42,.09,.97,iron)
     obj(k%2?'fold':'case',x,H+.77,z+k,1.24)
    }
   }
  }
 }
 for(let z of [-83,-113]){
  for(let d of [-1,1])R(3.1*d,H+5.73,z,3.1*d,H+12.91,z,.07,iron)
  B(0,H+5.91,z,7.14,1.06,.21,iron)
  tag(0,H+5.91,z+.19,6.94,.97,z===-83?'← 临时教室　　种子库 →':'← 维持舱　　护理站 →')
  tag(0,H+5.91,z-.19,6.94,.97,'↑ 地铁　　中央站','#183747',pi)
 }
 for(let j=0;j<6;j++){
  const a=-13-j*2.39
  R(a,H+2.94,-87,a,H+2.94,-91,.025,iron)
  B(a,H+2.14,-88.9,.05,1.57,2.1,j%2?tile:blue)
 }
 for(let j=-2;j<=2;j++){
  const a=j*6.8
  if(j===0)continue
  K(a,L,-22.91,3.99,.61,.8,blue)
  C(a,L+.60,-22.91,4.06,.11,.86,blue,0,0,0,.035)
  C(a,L+1.06,-23.24,4.06,.71,.15,iron,0,0,0,.035)
  for(let ax of [-1.92,0,1.92])C(a+ax,L+.78,-22.91,.09,.28,.76,iron,0,0,0,.02)
  obj(j===2?'bill':'case',a,L+.65,-22.91,1.27)
 }
 // Passenger map, platform clocks and aisle markings.
 for(let a of [-331,-78,0,91,341]){
  for(let d of [-1,1])R(a+2*d,L+4.18,-15,a+2*d,L+7.11,-15,.058,iron)
  C(a,L+4.24,-15,6.74,1.16,.30,iron,0,0,0,.045)
  for(let d of [-1,1])tag(a,L+4.26,-15+d*.19,6.52,.88,a===0?'中央站　／　十七层换乘':a<0?'地铁 02　·　长街邮市':'地铁 02　·　炉前夜校','#14363c',d<0?pi:0)
 }
 ctx.finish()
 const meshes=scene.children.slice(start)
 for(let m of meshes){m.userData.sub=true;m.traverse(o=>o.layers.enable(2))}
 for(let c of cars)for(let p of c.panels)p.layers.enable(2)
 for(let m of scene.children)if(m.isLight)m.layers.enable(2)
 ctx.animate((t,dt,c)=>{
  let below=c.position.y< -43
  if(below)c.layers.set(2);else c.layers.set(0)
  for(let m of meshes)if(m.isMesh)m.visible=below
 })
}

