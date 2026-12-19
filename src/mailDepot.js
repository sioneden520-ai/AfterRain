import {altitude} from './relief.js'
import {leaf} from './writing.js'

// The mail depot straddles the east yard's pedestrian crossing. All measurements
// are relative to the raised rail bed; keep the track and through street clear.
export function mailDepot(ctx){
 const h=altitude(-732,216),{mat,box,rod,sign}=ctx
 const plaster=mat(0xc8b99a,'concrete'),stone=mat(0x65655b,'concrete'),teal=mat(0x27645e,'rust')
 const rust=mat(0x98452c,'rust'),iron=mat(0x384343,'rust'),gold=mat(0xd79c3f,'rust')
 const oak=mat(0x825c40,'wood'),paper=mat(0xe1c89b),glass=mat(0x4c7076,'glass')
 const B=(x,y,z,w,t,d,m,a=0,rx=0)=>box(x,h+y,z,w,t,d,m,a,rx)
 const edge=(x,y,z,w,t,d,m,r=.026)=>ctx.chamfer(x,h+y,z,w,t,d,m,0,0,0,r)
 const solid=(x,y,z,w,t,d,m)=>{
  B(x,y+t/2,z,w,t,d,m)
  ctx.globalBlock(altitude,x,z,w,d,h+y,h+y+t)
 }
 const R=(x,y,z,u,v,f,r,m,n=8)=>rod(x,h+y,z,u,h+v,f,r,m,n)
 const tag=(x,y,z,w,t,text,a=0,bg='#194941')=>B(x,y,z,w,t,.085,sign(text,w,t,bg,'#ffefcc'),a)
 const exhibit=(key,x,y,z,a=0)=>ctx.stock.exhibit(key,x,h+y,z,a,1.3)
 const deck=(x,z,w,d,y,m,t=.24)=>{
  solid(x,y-t,z,w,t,d,m)
  ctx.coverBlock(x,z,w,d,h+y)
 }
 const letters=[]
 function notice(x,y,z,a,title,who,message){
  B(x,y,z,.97,1.16,.09,oak,a)
  const dx=Math.sin(a)*.055,dz=Math.cos(a)*.055
  letters.push([x+dx,y,z+dz,a,['东埠邮运所',title,'2026.06.14',who,message]])
 }
 function parcel(x,y,z,w,d,t){
  edge(x,y+t*.5,z,w,t,d,oak,.016)
  B(x,y+t*.5,z,.04,t+.012,d+.018,paper)
  B(x,y+t*.5,z,w+.012,t+.018,.035,paper)
  B(x+w*.23,y+t+.009,z-d*.22,w*.29,.011,d*.29,plaster)
 }
 // The freight scales share a cast housing, a raised dial and a separate pan.
 function scale(x,z){
  const y=.12
  for(const a of [-1,1])for(const b of [-1,1])
   R(x+a*.54,y,z+b*.46,x+a*.54,y+.11,z+b*.46,.075,iron,10)
  edge(x,.276,z,1.33,.142,1.21,teal,.044)
  edge(x,.412,z+.094,1.19,.084,.91,iron)
  edge(x,.493,z+.094,1.25,.094,.95,stone)
  ctx.globalBlock(altitude,x,z,1.33,1.21,h+y,h+.54)
  solid(x,.33,z-.52,.19,1.39,.18,teal)
  for(const [a,b,r,m] of [[-.7,-.416,.41,iron],[-.418,-.39,.381,gold],[-.39,-.377,.345,paper]])
   R(x,1.69,z+a,x,1.69,z+b,r,m,32)
  for(let i=-10;i<=10;i++){
   const a=i*.235,s=Math.sin(a),c=Math.cos(a),r=i%5===0?.244:.277
   R(x+s*r,1.69+c*r,z-.372,x+s*.313,1.69+c*.313,z-.372,.009,iron,5)
  }
  R(x,1.69,z-.36,x+.235,1.84,z-.36,.017,rust)
  R(x,1.69,z-.38,x,1.69,z-.34,.041,gold,12)
  ctx.globalBlock(altitude,x,z-.53,.8,.34,h+1.29,h+2.1)
  parcel(x,.54,z+.096,.7,.56,.45)
 }
 scale(207.2,-752.39)
 scale(232.37,-752.39)
 // Freight hall with two through doors, recessed panes and a raised roof monitor.
 solid(220,-.12,-750.5,30,.24,17,stone)
 solid(220,0,-758.8,30,7.3,.4,plaster)
 for(const x of [205.2,234.8]){
  for(const z of [-756,-745])solid(x,0,z,.4,7.3,6,plaster)
  solid(x,4.65,-750.5,.4,2.65,5,teal)
  B(x,4.54,-750.5,.56,.2,5.55,iron)
  for(const z of [-753.17,-747.83])B(x,2.38,z,.58,4.76,.26,rust)
 }
 for(const [x,w] of [[213,16],[229.5,11]]){
  solid(x,0,-742.2,w,1.21,.4,plaster)
  solid(x,1.21,-742.2,w,3.54,.085,glass)
  solid(x,4.75,-742.2,w,2.55,.4,plaster)
  B(x,1.24,-742.2,w,.16,.71,teal)
  B(x,3.76,-742.2,w,.11,.21,iron)
  const n=Math.ceil(w/1.6)
  for(let i=0;i<=n;i++)B(x-w/2+i*w/n,3,-742.2,.105,3.6,.24,iron)
 }
 solid(222.5,4.75,-742.2,3,2.55,.4,plaster)
 for(const x of [221,224])solid(x-.02,0,-742.12,.25,4.8,.47,teal)
 tag(222.5,6.1,-741.93,8.5,1.43,'东 埠 邮 运 所')
 for(const s of [-1,1]){
  deck(220,-750.5+s*5.72,31,6.14,7.48,teal,.23)
  B(220,8.14,-750.5+s*2.7,30,1.53,.1,glass)
  for(let i=0;i<=10;i++)B(205+i*3,8.12,-750.5+s*2.7,.12,1.63,.18,iron)
  B(220,9.17,-750.5+s*1.54,31,.21,3.18,iron,0,s*.14)
  B(220,7.26,-750.5+s*8.74,31,.48,.19,iron)
 }
 ctx.coverBlock(220,-750.5,31,5.4,h+9.34)
 for(const x of [205,210,215,220,225,230,235]){
  B(x,6.43,-750.5,.18,.28,17,iron)
  for(const s of [-1,1]){
   const z=-750.5+s*8.04
   solid(x,.12,z,.31,7.09,.32,teal)
   R(x,6.44,z,x,7.19,z-s*5.34,.092,iron)
   R(x,6.4,z-s*5.34,x,8.81,z-s*5.34,.061,iron)
   R(x,6.4,z-s*2.7,x,7.19,z-s*5.34,.055,iron)
   R(x,8.81,z-s*5.34,x,9.21,-750.5,.064,iron)
   if(x>205&&x<235){
    const f=z-s*3.1
    // Cable, socket, spun shade, rolled edge and recessed diffuser.
    R(x,6.35,f,x,5.1,f,.022,iron)
    R(x,5.19,f,x,4.95,f,.105,iron,12)
    rod(x,h+4.77,f,x,h+5,f,.46,teal,20,.14)
    R(x,4.74,f,x,4.79,f,.474,iron,20)
    R(x,4.72,f,x,4.75,f,.403,paper,20)
   }
  }
  if(x===205||x===235)B(x,8.15,-750.5,.19,1.6,5.51,teal)
 }
 // Recessed sliding fire doors on the cargo entrances. Keep the two open
 // leaves outside the opening and the overhead rail clear of the route.
 for(const [x,s] of [[205,-1],[235,1]]){
  const u=x+s*.136
  B(u,4.79,-750.5,.32,.13,11.06,iron)
  for(const z of [-754.56,-746.44]){
   solid(u,.08,z,.19,4.45,2.77,teal)
   for(let j=-4;j<=4;j++)B(u+s*.109,2.3,z+j*.292,.046,4.34,.067,iron)
   for(const a of [-1,1]){
    const v=z+a*1.03
    R(u-.13,4.62,v,u+.13,4.62,v,.132,iron,14)
    B(u+s*.137,2.31,z+a*1.3,.12,4.47,.128,rust)
    B(u+s*.132,2.29+a*2.14,z,.112,.12,2.69,rust)
   }
   const f=z+(z< -750?1:-1)*.92
   for(const y of [.98,1.52])R(u,y,f,u+s*.29,y,f,.041,gold)
   R(u+s*.29,.98,f,u+s*.29,1.52,f,.039,gold)
  }
 }
 // Deep canopy with trussed brackets and individual standing seams.
 deck(222.5,-740.92,7.35,2.34,4.94,teal,.13)
 for(let i=-6;i<=6;i++)B(222.5+i*.56,4.95,-740.92,.048,.077,2.32,iron)
 for(const x of [219.68,225.32]){
  R(x,5.98,-742,x,4.95,-739.87,.049,iron)
  B(x,4.74,-740.94,.13,.19,2.34,iron)
 }
 for(const x of [205.63,234.37]){
  R(x,.33,-741.72,x,6.81,-741.72,.128,iron,12)
  R(x,6.81,-741.72,x,7.33,-741.99,.13,iron,12)
  R(x,.33,-741.72,x,.19,-741.43,.134,iron,12)
  for(const y of [.44,2.1,4.1,6.1])R(x,y,-741.72,x,y+.091,-741.72,.155,rust,12)
  ctx.globalBlock(altitude,x,-741.72,.27,.31,h+.16,h+6.9)
 }
 // The missing parcel has three clues, from sorting table to roof.
 for(const x of [209,216,229]){
  solid(x,.12,-756.78,5.8,3.18,.87,oak)
  for(let j=0;j<5;j++){
   B(x,.39+j*.68,-756.28,5.92,.1,.25,iron)
   for(let i=-3;i<=3;i++)if((x+i+j)%3!==1){
    const u=x+i*.8
    B(u,.73+j*.68,-756.28,.735,.54,.22,(x+i+j)%4?teal:rust)
    B(u,.82+j*.68,-756.155,.29,.12,.04,paper)
    B(u,.63+j*.68,-756.13,.14,.045,.086,gold)
   }
  }
  for(const a of [-1,1]){
   const u=x+a*1.89
   solid(u,.12,-754.33,1.41,.84,1.23,teal)
   for(let j=0;j<3;j++){
    const y=.292+j*.263
    edge(u,y,-753.697,1.31,.233,.056,oak,.011)
    for(let d of [-1,1])R(u+d*.145,y,-753.67,u+d*.145,y,-753.603,.018,iron)
    R(u-.145,y,-753.603,u+.145,y,-753.603,.018,iron)
   }
  }
  edge(x,1.01,-754.33,5.43,.1,1.34,oak)
  ctx.globalBlock(altitude,x,-754.33,5.43,1.34,h+.96,h+1.06)
  exhibit(x===216?'typewriter':'files',x-1.6,1.06,-754.28)
  parcel(x+.72,1.06,-754.3,1.09,.72,.47)
 }
 notice(222.5,1.68,-758.54,0,'退回的第九袋','分拣员　阿沅','第九袋又从北线退回来了。\n每封信都寄给同一座楼，门牌从一号写到四十二号。\n\n我把没有邮票的那封放在街对面，等夜班的人来取。')
 tag(222.5,3.67,-758.52,4.8,.84,'退件复核　09')
 for(const x of [211,229]){
  solid(x,.12,-745.61,6.2,.72,1.04,iron)
  for(let i=-9;i<=9;i++)R(x+i*.325,.89,-746.16,x+i*.325,.89,-745.06,.123,stone)
  for(const d of [-1,1])B(x,.9,-745.61+d*.58,6.25,.23,.09,gold)
  parcel(x-.87,1.015,-745.61,1.01,.71,.65)
  parcel(x+.32,1.015,-745.61,.78,.85,.39)
 }
 for(let i=0;i<12;i++)B(206.25+i*2.5,.131,-751.8,1.43,.015,.1,gold)
 // Night counter opposite the sorting hall; roof doubles as the lookout.
 solid(219,-.1,-717.5,22,.24,13,stone)
 solid(219,0,-711.2,22,4,.4,plaster)
 for(const x of [208.2,229.8])solid(x,0,-717.5,.4,4,12.4,plaster)
 for(const [x,w] of [[209.75,3.5],[222.25,15.5]]){
  solid(x,0,-723.8,w,1.06,.4,teal)
  solid(x,1.06,-723.8,w,2.12,.08,glass)
  solid(x,3.18,-723.8,w,.82,.4,plaster)
  B(x,1.07,-723.8,w,.12,.62,iron)
  const n=Math.ceil(w/1.4)
  for(let j=0;j<=n;j++)B(x-w/2+w*j/n,2.1,-723.8,.106,2.2,.22,iron)
 }
 solid(213,3.18,-723.8,3,.82,.4,plaster)
 tag(213,3.53,-724.06,4.8,.72,'夜 班 取 件',Math.PI,'#823e29')
 deck(219,-717.5,22,13,4.2,stone,.27)
 solid(220,.14,-716.2,11,.85,1.02,teal)
 B(220,1.046,-716.2,11.23,.112,1.22,oak)
 ;['radio','book','thermos','cup','ink','typewriter'].forEach((key,i)=>exhibit(key,215.54+i*1.63,1.102,-716.22,Math.PI))
 for(const x of [210.62,216,221,226]){
  for(const a of [-1,1]){
   const u=x+a*1.28
   edge(u,.185,-712.08,.22,.09,.75,iron)
   R(u,.21,-712.08,u,.55,-712.08,.074,teal)
   R(u,.52,-712.4,u,.52,-711.8,.051,teal)
   R(u,.52,-711.8,u,1.19,-711.68,.044,teal)
  }
  for(let i=0;i<4;i++)edge(x,.603,-712.34+i*.148,3.52,.083,.134,oak,.016)
  for(let i=0;i<3;i++)B(x,.764+i*.174,-711.84+i*.031,3.52,.158,.058,oak,0,.175)
  ctx.globalBlock(altitude,x,-712.08,3.52,.81,h+.14,h+1.19)
 }
 notice(213,1.59,-711.49,Math.PI,'没有邮票的信','夜班收件人','信封里是一把小钥匙，和一张孩子画的路线。\n\n画上的桥有二十一级台阶。我下去数了两次，一级也没少。')
 // A pair of open steel stairs, with headroom underneath their upper flights.
 deck(216,-731.75,3,15.5,4.2,teal)
 function fence(x,z,u,v){
  const n=Math.ceil(Math.hypot(u-x,v-z)/1.7)
  solid((x+u)/2,4.2,(z+v)/2,Math.abs(u-x)||.12,.54,Math.abs(v-z)||.12,teal)
  for(let i=0;i<=n;i++)B(x+(u-x)*i/n,4.97,z+(v-z)*i/n,.073,.64,.073,iron)
  R(x,5.29,z,u,5.29,v,.066,gold)
 }
 fence(214.5,-739.5,217.5,-739.5)
 fence(214.5,-736.5,214.5,-724)
 fence(217.5,-739.5,217.5,-727)
 fence(208,-724,214.5,-724)
 fence(217.5,-724,230,-724)
 fence(208,-711,230,-711)
 for(const x of [208,230])fence(x,-724,x,-711)
 for(const [x,z,s] of [[214.5,-738,-1],[217.5,-725.5,1]]){
  for(let j=0;j<21;j++){
   const u=x+s*(j+.5)*.4,top=4.2-j*.2
   solid(u,top-.182,z,.4,.182,3,stone)
   B(u+s*.167,top+.005,z,.052,.011,2.77,gold)
   for(const d of [-1,1]){
    solid(u,top-.18,z+d*1.436,.4,.67,.124,teal)
    if(j%3===0)B(u,top+.74,z+d*1.436,.085,.67,.09,iron)
   }
  }
  for(const d of [-1,1]){
   const f=z+d*1.436
   R(x,5.3,f,x+s*8.4,1.1,f,.063,gold)
   R(x,3.98,z+d*1.06,x+s*8.08,.015,z+d*1.06,.139,iron)
  }
  for(const d of [-1,1])solid(216+d*1.26,0,z,.29,4,.34,iron)
 }
 for(const s of [-1,1]){
  const x=216+s*1.48
  for(let j=0;j<5;j++){
   const z=-736.5+j*1.9
   R(x,4.18,z,x,5.24,z+.95,.044,iron)
   R(x,5.24,z+.95,x,4.18,z+1.9,.044,iron)
  }
  tag(x+s*.115,4.45,-731.75,4.6,.81,'东埠　邮运天桥',s*Math.PI/2)
 }
 // The recovered mailbox on the roof still faces the walking route.
 edge(222,4.32,-715,1.71,.24,1.02,stone,.046)
 edge(222,5.34,-715,1.52,1.84,.81,teal,.068)
 edge(222,6.294,-715,1.68,.135,.99,rust,.045)
 edge(222,6.4,-715,1.54,.12,.87,teal,.039)
 edge(222,6.104,-715.425,.82,.096,.07,iron,.016)
 B(222,6.175,-715.491,.91,.032,.24,gold,0,-.18)
 for(const a of [-1,1]){
  for(let j=0;j<3;j++)R(222+a*.571,4.73+j*.474,-715.41,222+a*.571,4.85+j*.474,-715.41,.039,gold,10)
  for(let j=0;j<5;j++)B(222+a*.77,4.83+j*.11,-715,.044,.052,.59,iron)
 }
 ctx.globalBlock(altitude,222,-715,1.64,.97,h+4.2,h+6.46)
 notice(222,5.41,-715.47,Math.PI,'四十二号信箱','阿沅','钥匙插进去，四十二扇小门一起开了。\n\n里头空空的。风从街的那一头吹过来，我才听出那是火车进站的声音。')
 for(let j=0;j<3;j++){
  const x=210+j*1.24
  for(const a of [-1,1])B(x+a*.37,4.293,-713,.17,.186,1.3,stone)
  edge(x,4.83,-713,1.09,.89,1.25,iron,.043)
  edge(x,5.302,-713,1.12,.085,1.29,teal)
  for(let i=0;i<6;i++)B(x,4.51+i*.13,-713.655,.91,.064,.11,teal,0,.29)
  R(x,5.33,-713,x,5.39,-713,.419,iron,20)
  for(let k=0;k<8;k++){
   const a=k*Math.PI/4
   R(x,5.403,-713,x+.403*Math.sin(a),5.403,-713+.403*Math.cos(a),.011,stone,5)
  }
  R(x,5.38,-713,x,5.424,-713,.096,teal,12)
  ctx.globalBlock(altitude,x,-713,1.12,1.29,h+4.2,h+5.41)
 }
 // Freight-yard windsock. Offset each hoop along the sag of the cloth.
 const mast=227.7
 solid(mast,4.2,-713.3,.8,.44,.8,stone)
 rod(mast,h+4.62,-713.3,mast,h+11.64,-713.3,.119,iron,12,.061)
 ctx.globalBlock(altitude,mast,-713.3,.23,.23,h+4.63,h+11.64)
 for(const a of [-1,1])for(const b of [-1,1])
  R(mast+a*.315,4.61,-713.3+b*.315,mast,5.83,-713.3,.038,teal)
 for(let i=0;i<5;i++){
  const y=k=>h+11.39-.047*k*k
  rod(mast+.72+i*.55,y(i),-713.3,mast+.72+(i+1)*.55,y(i+1),-713.3,.392-i*.051,i%2?plaster:rust,14,.341-i*.051)
 }
 for(const s of [-1,1])R(mast,11.38,-713.3,mast+.72,11.39+s*.39,-713.3,.022,iron)
 // Across the rails, timbers are laid just above rail height with a low step up.
 solid(192,0,-732,4.7,.284,4.22,oak)
 for(let i=-5;i<=5;i++)B(192+i*.413,.291,-732,.024,.014,4.17,iron)
 for(let s of [-1,1]){
  const z=-732+s*2.39
  solid(187.2,0,z,.2,2.54,.2,teal)
  tag(187.05,2.2,z,3.3,.65,'东埠邮运所　直行',-Math.PI/2)
  for(let j=0;j<12;j++)B(196.5+j*3,.054,z,1.7,.018,.13,gold)
 }
 // Append after the original city pages so legacy page indices stay stable.
 return function addLetters(){
  for(const [x,y,z,a,entry] of letters){
   leaf(ctx,x,h+y,z,a,entry,.7)
   const card=ctx.scraps.at(-1)
   card.floor=h+(y>4.2?4.2:0)
   card.y-=altitude(z,x)
  }
  ctx.finish()
 }
}
