import {districtShop} from './sideways.js'
import {residence} from './terrace.js'
import {cistern} from './cistern.js'
import {seed} from './core.js'
import {altitude} from './relief.js'
import {leaf} from './writing.js'
import {stops} from './spire.js'
const L=69.13,U=125.13
export const hubs=[
 [-336,-224,'栖山留种所','seed'],[336,-224,'风向台','wind'],[-336,0,'长街邮市','post'],[336,0,'炉前夜校','school'],[-336,392,'西岸洗衣场','bath'],[336,392,'航邮中转仓','dock']
]
const stories={
 seed:['纸袋要透气','留种员　谢','每年拿十粒出来，垫一张湿报纸，放在朝东的窗边。\n\n长出八棵就不用换。最后一包是楼下菜市场那家送来的，袋子上还印着一斤两块。'],
 wind:['往西寄','测风员的铅笔','这儿离地一百多米。午后放开的纸片大多会落到长街去。\n\n我把今天的风向画给了那边邮局的人。他说他已经捡到了三张。'],
 post:['没有邮编的街','分拣台 · 蓝戳','上环街建好后的头一年，寄到这里的信，地址都写在地面的屋顶上。\n\n送了很久才发现，老刘家的烟囱和我们四号柜是一个地方。'],
 school:['作业本','夜校最后一排','一班六小时，停炉要三天。老师问，炉子凉下来以后，住在隔壁的人靠什么认路？\n\n我画了一颗星星。老师在旁边也画了一颗。'],
 bath:['太阳的味道','洗衣场黑板','东面两根绳子留给病房的白床单。晾到下午三点，趁热叠起来。\n\n底楼的人托我多晾一会儿，说他们已经一个冬天没闻到太阳了。'],
 dock:['退件','航邮台账','第九袋没写寄件人。拆开才知道，里头是整整一袋风向图。\n\n收件地址写着天空。']
}
export function rings(ctx,tower){
 const water=cistern(ctx);ctx.addPool=water
 const first=ctx.scene.children.length;
 ctx.upperPads=[]
 const inWell=(x,z)=>x> -122&&x<178&&z> -148&&z<158
 const {box:B,rod:R,scene,T,mat,sign}=ctx,r=seed(8243),pi=Math.PI
 const bone=mat(0xb9b39d,'concrete'),stone=mat(0x877f71,'concrete'),slate=mat(0x57534c,'concrete'),metal=mat(0x484441,'rust'),red=mat(0x9b442b,'rust'),teal=mat(0x316363,'rust'),ochre=mat(0xd29950,'rust'),oak=mat(0x845d43,'wood'),window=mat(0x4a6970,'glass')
 const hit=(x,z,w,d,a,b)=>ctx.globalBlock(altitude,x,z,w,d,a,b)
 const K=(x,y,z,w,h,d,m)=>{if(Math.abs(y+h-U)<.001&&h>1.2)ctx.upperPads.push([x-w/2,z-d/2,x+w/2,z+d/2]);B(x,y+h/2,z,w,h,d,m);hit(x,z,w,d,y,y+h)}
 const base=(x,z,w,d,y)=>{K(x,y-1.42,z,w,1.42,d,stone);ctx.coverBlock(x,z,w,d,y)}
 const rails=(x,z,u,v,y)=>{
  if(y===U){
   if(x===u){if(x<=-122||x>=178||Math.max(z,v)<=-148||Math.min(z,v)>=158)return
    z=Math.max(-148,z);v=Math.min(158,v)
   }else{if(z<=-148||z>=158||Math.max(x,u)<=-122||Math.min(x,u)>=178)return
    x=Math.max(-122,x);u=Math.min(178,u)
   }
  }
  const w=Math.abs(u-x),d=Math.abs(v-z)
  if(w+d<.12)return
  K((x+u)/2,y,(z+v)/2,w||.22,.51,d||.22,slate)
  B((x+u)/2,y+1.14,(z+v)/2,w||.087,.092,d||.087,ochre)
  const n=Math.ceil((w+d)/3.3)
  for(let i=0;i<n;i++)B(x+(u-x)*(i+.5)/n,y+.822,z+(v-z)*(i+.5)/n,.09,.66,.09,metal)
 }
 const tag=(x,y,z,w,h,text,a=0,bg='#30504f')=>B(x,y,z,w,h,.102,sign(text,w,h,bg,'#f1dfb8'),a)
 const nodes=[],links=[],cars=[]
 function node(x,z,h,s,name,type,car){
  const n={x,z,h,s,name,type,car,open:[0,0,0,0]};nodes.push(n);return n
 }
 function connect(a,b,w=11){
  const horizontal=a.z===b.z
  if(!horizontal&&a.x!==b.x)throw Error('axis '+[a.x,a.z,b.x,b.z])
  if(horizontal?a.x>b.x:a.z>b.z)[a,b]=[b,a]
  a.open[horizontal?1:2]=b.open[horizontal?3:0]=w
  const dx=horizontal?1:0,dz=1-dx,y=a.h,start=a.s,len=Math.abs(b.x-a.x)+Math.abs(b.z-a.z)-a.s-b.s
  links.push([a.x,a.z,b.x,b.z,y,w])
  if(len<=0)return
  const X=(u,v)=>a.x+(start+u)*dx+v*dz,Z=(u,v)=>a.z+(start+u)*dz+v*dx
  function P(u,h,v,l,t,d,m){B(X(u,v),y+h,Z(u,v),dx?l:d,t,dx?d:l,m)}
  base(X(len/2,0),Z(len/2,0),dx?len:w,dx?w:len,y)
  const pieces=Math.ceil(len/13.7),l=len/pieces
  const pockets=[]
  for(let i=3;i<pieces-2;i+=6){
   let u=(i+.5)*l,s=(i+links.length)%4<2?1:-1
   const x=X(u,0),z=Z(u,0)
   if(Math.abs(x)<160&&Math.abs(z)<160||y===L&&Math.abs(z+224)<18&&Math.abs(x)<150)continue
   if(Math.abs(z-308)<28&&Math.abs(x)>300)continue
   pockets.push({u,s,t:(links.length*3+i*5+Math.floor(x/65)+100)%7})
  }
  if(y===U&&w>9)for(let i=1;i<pieces-1;i+=6){
   const u=(i+.5)*l,x=X(u,0),z=Z(u,0)
   if(pockets.some(o=>Math.abs(o.u-u)<25)||Math.abs(x)<138&&Math.abs(z)<138||Math.abs(z-308)<26||l<11.5)continue
   const k=ctx.arcades?.length||0
   ;(ctx.arcades??=[]).push([x,z,dx,k,(links.length+k)%2?1:-1])
   pockets.push({u,s:(links.length+k)%2?1:-1,t:7+k%6,idx:k})
  }
  pockets.sort((a,b)=>a.u-b.u)
  ctx.bays=(ctx.bays||0)+pockets.length
  for(let {u,s,t,idx} of pockets){
   // Side courts sit on trusses outside the parapet. The inner 6 m are kept clear.
   let center=w/2+6,F=v=>s*(w/2+v)
   function part(a,b,v,W,H,D,m){K(X(u+a,F(v)),y+b,Z(u+a,F(v)),dx?W:D,H,dx?D:W,m)}
   function beam(a,b,v,W,H,D,m){P(u+a,b,F(v),W,H,D,m)}
   function bar(a,b,v,A,H,V,d,m){R(X(u+a,F(v)),y+b,Z(u+a,F(v)),X(u+A,F(V)),y+H,Z(u+A,F(V)),d,m,7)}
   const yaw=dx?s===1?pi:0:-s*pi/2
   function exhibit(key,a,b,v,k=1){ctx.stock.exhibit(key,X(u+a,F(v)),y+b,Z(u+a,F(v)),yaw,k)}
   part(0,-1.23,6,22,1.23,12,stone);ctx.coverBlock(X(u,F(6)),Z(u,F(6)),dx?22:12,dx?12:22,y)
   for(let j of [-9,-3,3,9]){
    beam(j,-1.74,5,.53,1.08,13.7,slate)
    bar(j,-7.2,-1,j,-1.74,10,.33,metal)
    beam(j,-4.31,-.85,.61,6.39,.51,slate)
   }
   if(y!==U)for(let j of [-1,1]){
    part(j*10.88,0,6,.22,1.14,12,slate)
    part(j*9,0,.117,4,1.14,.234,slate)
   }
   if(y!==U)part(0,0,11.86,21.6,1.16,.27,slate)
   if(t>=7){
    const k=t-7,paint=[red,teal,oak,metal,ochre,teal][k],green=mat(0x687845,'moss')
    const names=['云间照相馆','第七缝纫社','山城早茶','短波维修部','候鸟书屋','薄荷药房']
    const wares=['film camera fixer liquid','fold sewing yarn thread','bowl kettle tea sauce','speaker radio meter lamp','ink files book glasses','med wash hair cream'][k].split(' ')
    const clr=['#723327','#305658','#795627','#3d4149','#8c622d','#33554a'][k]
    const board=(a,b,v,W,H,txt)=>tag(X(u+a,F(v)),y+b,Z(u+a,F(v)),W,H,txt,yaw,clr)
    const shelter=(b,v,W,D)=>ctx.coverBlock(X(u,F(v)),Z(u,F(v)),dx?W:D,dx?D:W,y+b)
    const bushAt=(a,b,v,sz=1)=>{if(ctx.wild){const wx=X(u+a,F(v)),wz=Z(u+a,F(v));ctx.wild.bush(wx,wz,sz,y+b-altitude(wz,wx))}}
    const potAt=(a,b,v,rad,h,m)=>ctx.pot(X(u+a,F(v)),y+b,Z(u+a,F(v)),rad,h,m)
    if(districtShop({part,beam,bar,exhibit,board,bushAt,potAt,idx,x:X(u,0),z:Z(u,0),paint,oak,metal,red,ochre,stone,slate,bone,teal,green,window,clear:mat(0x567777,"pane"),cover:shelter}))continue
    // An open shop below apartments, with an alley through the colonnade.
    const height=5.1+3.46*(1+(k+links.length)%4)
    part(0,0,11.44,20.72,4.52,.38,stone)
    for(let d of [-1,1]){
     part(10.21*d,0,7.23,.38,4.5,8.15,stone)
     for(let v of [1.32,4.08])part(9.77*d,0,v,.35,4.5,.36,paint)
     part(6.08*d,0,4.04,7.78,.96,.43,paint)
     beam(6.08*d,1.01,4.04,7.88,.11,.68,bone)
     for(let j=0;j<4;j++)part((2.29+j*2.39)*d,1.06,4.04,.105,2.4,.15,metal)
     beam(6*d,3.54,4.04,7.94,.18,.27,metal)
     for(let j=0;j<3;j++)exhibit(wares[(j+1)%4],d*(3.46+j*2.39),1.066,4,1.19)
     part(5.48*d,0,8.17,5.97,.91,1.12,oak)
     beam(5.48*d,.971,8.17,6.11,.12,1.24,stone)
     for(let j=0;j<4;j++)exhibit(wares[j],d*(3.44+j*1.35),1.035,8.15,1.4)
     for(let j=0;j<3;j++)beam(5.5*d,1.17+j*.74,10.96,6.2,.115,.63,oak)
     for(let j=0;j<5;j++)exhibit(wares[j%4],d*(3.42+j*1.04),1.971,10.91,1.26)
    }
    const cover=(b,v,W,D)=>ctx.coverBlock(X(u,F(v)),Z(u,F(v)),dx?W:D,dx?D:W,y+b)
    beam(0,4.51,6.06,21.13,.37,11.64,slate);cover(4.7,6.06,21.13,11.64)
    beam(0,4.04,4.04,20.24,.92,.44,stone)
    board(0,3.88,1.12,7.5,.84,names[k].split('').join(' '))
    for(let a of [-3,3])beam(a,4.20,1.24,.09,.28,.22,metal)
    board(0,2.41,11.16,4.04,1.08,['取件凭底片编号','停收冬衣　只补不换','早茶供应至九点','值守频率　97.8','借期已延至明春','请自带玻璃瓶'][k])
    for(let j=-9;j<=9;j++)beam(j*1.06,3.34,3.03,1.04,.12,1.62,j%2?paint:bone)
    beam(0,(height+4.68)/2,7.39,19.82,height-4.68,8.27,stone)
    cover(height,7.18,19.82,8.69)
    for(let b=5;b<height-1;b+=3.46){
     for(let j=-3;j<=3;j++){
      beam(j*2.73,b+1.51,3.126,2.16,2.16,.034,window)
      beam(j*2.73,b+2.993,3.025,2.734,.81,.48,stone)
      beam(j*2.73,b+.365,3.016,2.73,.14,.53,stone)
      beam(j*2.73,b+.439,2.913,2.26,.084,.775,slate)
      for(let d of [-1,1])beam(j*2.73+d*1.218,b+1.51,3.017,.28,2.166,.51,stone)
      beam(j*2.73+.26,b+1.51,3.049,.094,2.19,.172,paint)
      if((j+k)%3===0)beam(j*2.73,b+1.93,2.47,2.17,1.33,.25,paint)
     }
     beam(0,b+.16,2.12,20.22,.31,1.74,slate)
     beam(0,b+1.24,1.32,20.18,.13,.12,paint)
     for(let j=-5;j<=5;j++)beam(j*1.97,b+.75,1.32,.081,1.04,.08,metal)
    }
    for(let j=0;j<4;j++){
     let a=7.1+j*.65,b=height-j*.35
     const vx=X(u+a,F(.96)),vz=Z(u+a,F(.96))
     if(ctx.wild)ctx.wild.vine(vx,y+b-altitude(vz,vx),vz,5.2,.95,yaw)
    }
    beam(0,height+.14,7.22,20.54,.34,9.37,slate)
    for(let a of [-8,8])bar(a,4.71,2.29,a,height+.88,2.29,.116,red)
    continue
   }
   const frame=[teal,red,ochre,metal,teal,stone,red][t]
   const awning=(links.length+Math.floor(u/9))%3
   if(t!==4){
    ctx.coverBlock(X(u,F(6.93)),Z(u,F(6.93)),dx?20.86:10.47,dx?10.47:20.86,y+5.68)
    for(let j of [-9.6,-4.65,4.65,9.6]){
     for(let v of [2.41,11.36])part(j,0,v,.31,5.25,.33,frame)
     beam(j,5.24,6.87,.34,.33,10.32,metal)
    }
    if(awning===0){
     for(let j=-9;j<=9;j++)if((j+t)%9!==0)beam(j*1.1,5.57+(j%2)*.028,6.93,1.083,.174,10.49,j%4?frame:slate)
    }else if(awning===1){
     for(let v of [2.4,6,11.36])for(let a of [-1,1])bar(9.6*a,5.28,v,0,9.33,v,.21,frame)
     for(let a=-9;a<=9;a++)beam(a*1.06,9.44-Math.abs(a)*.441,6.93,1.093,.29,10.13,a%3?slate:frame)
     beam(0,9.54,6.9,.45,.5,10.36,metal)
    }else{
     for(let a of [-9.6,9.6]){
      beam(a,9.9,10.8,.53,10.1,.64,frame)
      bar(a,14.6,10.8,a,5.55,2,.079,metal)
     }
     for(let v=0;v<8;v++)beam(0,5.5,2+1.24*v,20.12,.21,.65,v%2?metal:frame)
    }
    part(0,0,11.36,19.1,1.58,.26,stone)
    beam(0,4.465,11.36,19.1,1.01,.26,stone)
    beam(0,1.58,11.32,19.13,.09,.43,slate)
    for(let i=-4;i<4;i++)beam((i+.5)*2.08,2.77,11.36,.31,2.38,.29,frame)
    for(let side of [-1,1])beam(side*9.375,2.77,11.36,.35,2.38,.28,frame)
    for(let j=-4;j<=4;j++){beam(j*2.08,2.77,11.374,1.77,2.38,.014,mat(0x46635c,'pane'));beam(j*2.08,2.77,11.321,.072,2.36,.174,frame)}
    beam(0,4.95,2.1,20.36,.47,.54,metal)
   }
   if(t!==4)for(let a of [-2,2])beam(a,4.73,2.13,.061,.74,.071,metal)
   const name=['末班换乘','食物配给','巡检间','保管处','集雨池','临时诊室','晾晒场'][t]
   tag(X(u,F(2.04)),y+4.19,Z(u,F(2.04)),5.33,.84,name+'   /   '+String(ctx.bays+iCode(u)).padStart(2,'0'),yaw,'#484136')
   function iCode(d){return Math.floor(d/10)}
   if(t===4){
    if(!ctx.rainStop||y===U&&ctx.rainStop[2]!==U)ctx.rainStop=[X(u+6.4,F(1.75)),Z(u+6.4,F(1.75)),y,dx?s>0?pi:0:s*pi/2]
    for(let j of [-3,3])part(j,0,2.04,.17,4.79,.17,metal)
    beam(0,4.66,2.04,6.37,.13,.16,metal)
    for(let j of [-6.4,6.4]){
     
     part(j,0,7,5.4,.44,6.13,teal)
     for(let e of [-1,1]){
      part(j+2.59*e,.44,7,.22,.46,6.13,stone)
      part(j,.44,7+2.96*e,4.96,.46,.21,stone)
      beam(j+2.59*e,.92,7,.26,.055,6.18,bone)
      beam(j,.92,7+2.96*e,4.92,.055,.25,bone)
     }
     water(X(u+j,F(7)),y+.789,Z(u+j,F(7)),dx?4.98:5.74,dx?5.74:4.98)
     const a=j-Math.sign(j)*1.78
     bar(a,.46,9.74,a,1.66,9.74,.085,red)
     bar(a,1.61,9.74,a,1.61,8.53,.089,red)
     bar(a,1.63,8.53,a,1.39,8.53,.094,metal)
     beam(j,.89,9.77,.198,.91,.073,bone)
     for(let k=0;k<8;k++)beam(j,.82+.065*k,9.719,k%2?.084:.17,.022,.035,red)
     const flow=new T.Mesh(new T.CylinderGeometry(.044,.029,.63,8),new T.MeshBasicMaterial({color:0xbadad5,transparent:true,opacity:.61,depthWrite:false}))
     flow.position.set(X(u+a,F(8.53)),y+1.09,Z(u+a,F(8.53)));scene.add(flow)
     const ring=new T.Mesh(new T.RingGeometry(.96,1,36),flow.material)
     ring.rotation.x=-pi/2;ring.position.copy(flow.position);ring.position.y=y+.797;scene.add(ring)
     ctx.animate((t,dt,c)=>{let f=ctx.weatherState.value.y;ring.visible=flow.visible=f>.04&&c.position.distanceToSquared(flow.position)<3600;flow.scale.x=flow.scale.z=f*(1+.15*Math.sin(t*21));ring.scale.setScalar(.05+.49*((t*1.57)%1))})

     for(let l of [-1,1])bar(j+l*2.18,.71,9.36,j+l*2.18,7.1,9.36,.21,metal)
     beam(j,7.09,9.36,5.18,.123,1.88,teal)
    }
   }else if(t===6){
    const clothCols=[0xc8bda3,0x7d3d33,0x345452,0x485258,0x8c7448].map(c=>mat(c,'plain'))
    for(let j of [-8,-3,3,8]){
     bar(j,3.8,2.4,j,3.66,11,.026,metal)
     for(let k=0;k<6;k++){
      const v=3.25+k*1.31,tPole=(v-2.4)/8.6,poleY=y+3.8-tPole*.14,isShirt=(j+k)%3===0
      const wx=X(u+j,F(v)),wz=Z(u+j,F(v))
      ctx.drape(wx,poleY,wz,isShirt?.84:1.04,isShirt?1.18:1.48,yaw+pi*.5,clothCols[Math.abs(8+j+k)%clothCols.length],isShirt)
     }
    }
   }else for(let j of [-6,0,6]){
    if(t===5){
     part(j,0,7,2.36,.61,4.14,metal);beam(j,.79,7,2.26,.34,4.05,bone);beam(j,1.08,8.35,1.68,.28,.96,stone)
     bar(j+.97,0,8.97,j+.97,2.86,8.97,.046,metal);beam(j+.97,2.66,8.97,.31,.423,.12,bone)
     exhibit('fold',j,.965,5.81,1.83)
    }else if(t===0){
     for(let a of [5,8]){
      part(j,0,a,4.29,.49,.79,oak);part(j,.49,a+.336,4.31,.66,.141,teal)
      exhibit(a===5?'bag':'bill',j+1,.49,a-.06,1.31)
     }
    }else{
     part(j,0,6,3.27,.93,1.19,frame);beam(j,.97,6,3.37,.08,1.23,oak)
     for(let a of [-1,0,1])exhibit((t===1?['pot','bowl','tea']:t===2?['meter','radio','lamp']:['bag','case','files'])[a+1],j+a,1.011,6,1.41)
     for(let k=0;k<2;k++){
      part(j+1.04*k,0,9,.981,.9,1.1,oak)
      for(let d of [-.33,.33])beam(j+1.04*k+d,.45,8.43,.079,.9,.03,metal)
     }
    }
   }
  }
  for(let s of [-1,1]){
   const v=s*(w/2-.117)
   let last=0
   for(let o of pockets)if(o.s===s){
    rails(X(last,v),Z(last,v),X(o.u-7,v),Z(o.u-7,v),y)
    last=o.u+7
   }
   rails(X(last,v),Z(last,v),X(len,v),Z(len,v),y)
   P(len/2,-2.36,v,len,2.13,.45,slate)
   R(X(0,v),y-3.68,Z(0,v),X(len,v),y-3.68,Z(len,v),.52,y===U?red:teal,8)
  }
  for(let i=0;i<pieces;i++){
   let u=(i+.5)*l
   if(w>9){
    for(let d of [-1,1]){
     P(u,.017,d*2.88,l-.026,.034,.142,slate)
     P(u-l*.47,.019,d*1.63,.036,.038,2.4,metal)
    }
    for(let j=0;j<7;j++){
     let t=u+l*(r()-.5),v=(3.35+r()*1.14)*(r()>.5?1:-1)
     P(t,.046,v,.13+r()*.62,.07+r()*.096,.15+r()*.18,j%3?slate:metal)
    }
    if(i%6===1){
     let side=i%4===1?-1:1
     for(let q=0;q<7;q++){
      let d=u+q*l/7
      R(X(d-l*.5,4.93*side),y+5.47-1.48*Math.sin(pi*q/7),Z(d-l*.5,4.93*side),X(d-l*.5+l/7,4.93*side),y+5.47-1.48*Math.sin(pi*(q+1)/7),Z(d-l*.5+l/7,4.93*side),.033,metal,4)
     }
     for(let a of [-1,1])P(u+a*l*.5,2.8,side*4.93,.15,5.6,.15,metal)
    }
   }
   if((y===U||y===L)&&w>9&&i>0&&i<pieces-1&&!(y===L&&Math.abs(X(u,0))<96&&Math.abs(Z(u,0))<96)&&!(dx&&Math.abs(a.z-224)<1&&(Math.abs(X(u,0)+74)<5||Math.abs(X(u,0)+236)<5))&&!pockets.some(o=>Math.abs(o.u-u)<12)){
    const side=(i+links.length)%2?1:-1,v=side*3.84
    function solid(a,b,c,l,h,d,m){K(X(u+a,v+c),y+b,Z(u+a,v+c),dx?l:d,h,dx?d:l,m)}
    const propKind=(i+links.length)%4
    if(propKind===0){
     solid(0,0,0,4.14,.58,1.09,stone);P(u,.56,v,3.82,.06,.86,mat(0x3a3629,'concrete'))
     if(ctx.wild)for(let q of [-1.2,0,1.2]){
      const wx=X(u+q,v),wz=Z(u+q,v)
      ctx.wild.bush(wx,wz,.68,y+.58-altitude(wz,wx))
     }
    }else if(propKind===1){
     // Weathered wooden sky-ring bench + flanking hollow terracotta planter pots
     solid(0,.22,0,2.8,.14,.74,oak);P(u,.58,v+side*.32,2.8,.52,.11,oak)
     for(let a of [-1.1,1.1])P(u+a,.22,v,.12,.44,.72,metal)
     for(let a of [-2.05,2.05]){
      const wx=X(u+a,v),wz=Z(u+a,v)
      ctx.pot(wx,y,wz,.34,.46,red)
      if(ctx.wild)ctx.wild.bush(wx,wz,.58,y+.40-altitude(wz,wx))
     }
    }else if(propKind===2){
     solid(0,.27,0,2.56,.18,1.13,metal)
     for(let a of [-1,1])for(let b of [-1,1])R(X(u+a,v+b*.42),y+.167,Z(u+a,v+b*.42),X(u+a,v+b*.55),y+.167,Z(u+a,v+b*.55),.166,metal,9)
     for(let a of [-1,0,1]){
      let H=.52+((i+links.length+a)%4)*.21
      solid(a*.79,.45,0,.762,H,1.03,a?oak:teal)
      for(let d of [-1,1])P(u+a*.79+d*.242,.45+H*.5,v,.055,H+.025,1.052,metal)
     }
    }else{
     // Covered ring-street newsstand/shelter kiosk tucked cleanly along the outer railing
     solid(0,0,0,3.2,.92,.96,teal);P(u,.96,v,3.34,.09,1.08,bone)
     for(let a of [-1.45,1.45])P(u+a,1.72,v+side*.36,.12,1.62,.12,metal)
     P(u,2.58,v,3.6,.14,1.38,red)
    }
   }
   P(u,.011,0,l*.6,.022,.126,ochre)
   P(u,-1.92,0,.81,1.16,w+.31,metal)
   for(let s of [-1,1]){
    let v=(w/2-.48)*s
    if(i%3===0&&!pockets.some(o=>Math.abs(o.u-u)<10)){
     // Sculpted tapered cylindrical Art-Deco sky-ring lamp + diagonal bracket + domed enamel hood & warm diffuser globe!
     const lx=X(u,v),lz=Z(u,v),hx=X(u,v*.64),hz=Z(u,v*.64),mx=X(u,v*.82),mz=Z(u,v*.82)
     R(lx,y,lz,lx,y+.75,lz,.16,slate,10,.11)
     R(lx,y+.72,lz,lx,y+5.48,lz,.095,metal,10,.062)
     R(lx,y+5.46,lz,lx,y+5.72,lz,.085,ochre,10,.03)
     R(lx,y+5.18,lz,hx,y+5.54,hz,.048,metal,6)
     R(lx,y+4.72,lz,mx,y+5.36,mz,.034,ochre,6)
     R(hx,y+5.36,hz,hx,y+5.60,hz,.32,teal,12,.11)
     R(hx,y+5.12,hz,hx,y+5.38,hz,.16,bone,10,.20)
    }
    if(y===U&&inWell(X(u,0),Z(u,0))&&i%7<5&&!pockets.some(o=>Math.abs(o.u-u)<12&&o.s===s)){
     P(u,4.27,v,.41,8.56,.41,red)
     P(u,8.47,v,l,.58,.52,red)
     R(X(u-l*.5,v),y+8.37,Z(u-l*.5,v),X(u,v),y+.51,Z(u,v),.132,metal,5)
     R(X(u+l*.5,v),y+8.37,Z(u+l*.5,v),X(u,v),y+.51,Z(u,v),.132,metal,5)
     if(s>0)P(u,8.39,0,.53,.44,w-.54,iron())
    }
   }
   if(i%4===1){
    const lower=y===U&&links.some(([x,z,a,b,h])=>h===L&&X(u,0)>=x-7&&X(u,0)<=a+7&&Z(u,0)>=z-7&&Z(u,0)<=b+7)
    const cx0=X(u,0),cz0=Z(u,0)
    // Never drop giant ground piers inside a cross-street intersection!
    const crossDist=dx?Math.abs(cx0-56*Math.round(cx0/56)):Math.abs(cz0-56*Math.round(cz0/56))
    if(!lower&&crossDist<11.2)continue
    let placedPair=0
    for(let s of [-1,1]){
     // Straddle ground roadways cleanly on the outer sidewalk edge (+-10.6m) instead of blocking driving lanes!
     const v=s*(lower?4.83:10.6)
     const x=X(u,v),z=Z(u,v),d=lower?.89:2.25,foot=lower?L:altitude(z,x)-2
     if(!lower&&(!clear(x,z,d*.65)||Math.abs(z-308)<26))continue
     placedPair++
     K(x,foot,z,d,y-foot-1.47,d,slate)
     for(let q of [-1,1])R(x,y-14,z,X(u+q*7.7,v),y-2.22,Z(u+q*7.7,v),.64,stone,6,.96)
     for(let t=foot+5;t<y-5;t+=12)B(x,t,z,d+.42,.42,d+.42,stone)
    }
    if(!lower&&placedPair>0)P(u,-2.05,0,2.45,1.38,23.6,slate)
   }
   if(w>9&&i%5===3&&!pockets.some(o=>Math.abs(o.u-u)<13)){
    let v=(i%2?1:-1)*(w/2-1.47)
    K(X(u,v),y,Z(u,v),dx?3.5:.68,.56,dx?.68:3.5,oak)
    P(u,3.54,v,5,.25,2.65,teal)
    for(let s of [-1,1])K(X(u+2*s,v),y,Z(u+2*s,v),.157,3.42,.157,iron())
   }
  }
 }
 function iron(){return metal}
 function clear(x,z,d){
  if(Math.abs(x)<162&&Math.abs(z)<162)return false
  return !ctx.near(x,z).some(b=>!b.world&&b.y1>.45&&ctx.touches(b,x,z,d))
 }
 function cargo(x,z,levels,title){
  const bridge=levels[0]===36.96,panels=[];const y=levels[0],top=levels.at(-1),s=1.86
  for(let a of [-1,1])for(let b of [-1,1]){
   let u=x+a*s,v=z+b*s
   K(u,y-.3,v,.236,top-y+4.4,.236,red)
   for(let h=y;h<top;h+=6)B(u,h+.6,v,.33,.32,.33,metal)
  }
  for(let a of [-1,1]){
   if(!bridge)for(let h=y;h<top-4;h+=6)R(x+s*a,h,z-s,x+s*a,h+6,z+s,.072,metal,5)
   R(x+a*1.67,y,z+1.6,x+a*1.67,top+4,z+1.6,.035,bone,6)
  }
  B(x,top+4.06,z,4.41,.4,4.41,slate)
  for(const h of levels){
   if(h===U)ctx.upperPads.push([x-s,z-s,x+s,z+s])
   hit(x,z,3.72,3.72,h-.21,h);const tile=new T.Mesh(new T.BoxGeometry(3.72,.21,3.72),metal);tile.position.set(x,h-.093,z);tile.receiveShadow=true;scene.add(tile);panels.push(tile)
   for(let d of [-1,1])if(!bridge||h===y&&d>0)K(x+s*d,h,z,.112,1.38,3.72,teal)
   K(x,h,z+s,3.72,1.38,.112,teal)
   B(x,h+3.03,z+s,3.72,.24,.21,metal)
   tag(x,h+2.63,z-s,3.46,.63,'升 降 机   /   '+title,pi,'#753f2e')
   tag(x,h+.94,z+s-.147,2.12,.47,'E   选 择 楼 层',pi)
  }
  const car=new T.Group();scene.add(car)
  function part(x,y,z,w,h,d,color){const m=new T.Mesh(new T.BoxGeometry(w,h,d),color);m.position.set(x,y,z);car.add(m)}
  part(0,-.112,0,3.52,.244,3.52,metal)
  for(let s of [-1,1])part(1.7*s,1.09,0,.082,.086,3.45,ochre)
  part(0,1.09,1.71,3.49,.082,.082,ochre)
  car.visible=false
  const ls=levels.map((h,i)=>[h,h===149.13?'天际':h===-66?'B16':String(i+(levels[0]===-66?0:1)).padStart(2,'0'),h===149.13?'天际长廊':z===-844?'北区地面':h===-66?'地铁 · 环城线':h===U?'上环街':h===L?'下环街':h>32?'集水廊':'地面出口'])
  cars.push({x,z,levels,ls,title,car,panels})
  return [x,z]
 }
 function split(n){
  let {x,z,s,h,car}=n
  if(!car)return base(x,z,2*s,2*s,h)
  const [u,v]=car,d=1.86
  for(let [a,b]of [[z-s,v-d],[v+d,z+s]])base(x,(a+b)*.5,s*2,b-a,h)
  for(let [a,b]of [[x-s,u-d],[u+d,x+s]])base((a+b)*.5,v,b-a,d*2,h)
 }
 function edge(n){
  const {x,z,s,h,open}=n
  for(let dir=0;dir<4;dir++){
   const line=(a,b)=>{if(b-a<=.01)return
    if(dir%2){let u=x+(dir===1?1:-1)*(s-.115);rails(u,z+a,u,z+b,h)}
    else{let v=z+(dir===2?1:-1)*(s-.115);rails(x+a,v,x+b,v,h)}
   }
   if(open[dir]){line(-s,-open[dir]*.5);line(open[dir]*.5,s)}
   else line(-s,s)
  }
 }
 // Walkable neighbourhoods. Each central cross remains open through the full block.
 const lifts=[]
 for(let [i,[x,z,title,kind]] of hubs.entries()){
  let options=[[5,5],[-5,5],[5,-5],[-5,-5],[6,0],[-6,0]]
  const [a,b]=options.find(([a,b])=>Math.abs(a)>3&&Math.abs(b)>3&&!ctx.occupied(x+a,z+b,2.52,10))||[5,5]
  const u=x+a,v=z+b
  lifts[i]=cargo(u,v,[...(i===2||i===3?[-66]:[]),altitude(v,u),...(i<4?[L]:[]),U],title)
 }
 for(const x of [-152,174])cargo(x,-844,[altitude(-844,x),149.13],x<0?'北区西市':'北区东埠')
 const central=cargo(71.4,0,[36.96,L],'集水廊')
 base(69.57,0,.14,3.72,36.96)
 // The central car opens west on its lowest stop.
 const upper=[],lower=[]
 for(let [i,[x,z,name,type]]of hubs.entries()){
  if(i<4)lower[i]=node(x,z,L,29,name,type,lifts[i])
  upper[i]=node(x,z,U,34,['北苑温室','气象站','印刷街','老电车库','西岸浴场','航邮总站'][i],['glass','air','print','tram','bath','dock'][i],lifts[i])
 }
 let west=node(-336,168,L,25,'南坡凉棚','park'),east=node(336,168,L,25,'引水渠','water')
 const center=node(56,0,L,9),gate=node(71.4,0,L,6.4,'集水廊',null,central)
 const lowerDoor=node(56,-84,L,6),upperDoor=node(56,-84,U,6)
 const lowerEnd=node(70,-84,L,0),upperEnd=node(70,-84,U,0)
 const uw=node(-336,-84,U,17),ue=node(336,-84,U,17)
 const nw=node(-336,-392,U,29,'云汀公馆','estate'),ne=node(336,-392,U,29,'气球库','air')
 const un=node(56,-392,U,23,'旧观象台','sky')
 const sw=node(-336,224,U,24,'渡船修造社','ship'),se=node(336,224,U,24,'留声馆','film')
 const south=node(-56,392,U,34,'南岸食堂','kitchen')
 function chain(...ns){for(let j=1;j<ns.length;j++)connect(ns[j-1],ns[j])}
 chain(lower[0],lower[2],west,east,lower[3],lower[1],lower[0])
 chain(lower[2],center,gate,lower[3]);chain(center,lowerDoor);connect(lowerDoor,lowerEnd,4.72)
 chain(upper[0],uw,upper[2],sw,upper[4],south,upper[5],se,upper[3],ue,upper[1],ne,un,nw,upper[0])
 chain(uw,upperDoor,un);connect(upperDoor,upperEnd,4.72);chain(sw,se)
 function station(n,index){
  const {x,z,s,h,name,type}=n,odd=index%2,c=h===L?teal:red
  if(s===0)return
  split(n);edge(n)
  for(let d of [-1,1]){
   B(x,h-2.27,z+d*(s-.62),2*s,1.81,1.18,slate)
   B(x+d*(s-.62),h-2.27,z,1.18,1.8,2*s-2.4,slate)
  }
  if(!type)return
  if(type==='estate'){residence(ctx,water);return}
  const txt=name.split('').join(' ')
  const depot=['tram','cargo','ship','dock','print'].includes(type),farm=['glass','seed','park','sky'].includes(type),wet=['water','wash','bath'].includes(type)
  const paint=depot?red:farm?teal:wet?stone:ochre
  const span=s-11,half=span/2+9.4
  // Four separate masses around two open streets; access from the central court.
  for(let sx of [-1,1])for(let sz of [-1,1]){
   let X=x+half*sx,Z=z+half*sz,front=Z-sz*span*.5,rot=sz===1?pi:0
   let floors=1+((index+sx*2+sz+9)%4)
   if(farm||wet)floors=1
   const D=span/2
   if(h===L||!n.car||!lower.some(a=>a.car===n.car)){
    let foot=altitude(Z,X)
    if(clear(X,Z,2.8)&&ctx.roof(X,Z)<foot+4){
     K(X,foot-1,Z,4.54,h-foot-1.1,4.54,stone)
     for(let j=foot+5;j<h-3;j+=13)B(X,j,Z,5.61,.62,5.61,slate)
    }
   }else{
    const t=Z+sz*(D-1.55)
    K(X,L,t,2.4,U-L-1.42,2.47,stone)
   }
   B(X,h-2.29,Z,span,2.48,span,slate)
   if(farm&&sx<0){
    for(let j=-1;j<=1;j++){
     let u=X+j*span*.294
     K(u,h,Z,span*.196,.64,span*.73,teal)
     B(u,h+.645,Z,span*.175,.04,span*.70,mat(0x3a3428,'concrete'))
     for(let t=-3;t<=3;t++){
      let v=Z+t*span*.096
      if(t%2===0)R(u,h+.66,v,u,h+1.66+r()*1.2,v,.045,oak)
      if(ctx.wild)ctx.wild.bush(u,v,.72+r()*.28,h+.66-altitude(v,u))
     }
    }
    for(let a of [-1,1])for(let q=-2;q<=2;q++){
     let v=Z+q*D*.47
     R(X+a*D,h,v,X+a*D,h+4.43,v,.106,metal)
     R(X+a*D,h+4.43,v,X,h+7,v,.13,teal)
    }
    R(X,h+7,Z-D,X,h+7,Z+D,.18,red)
    continue
   }
   if((type==='print'||type==='tram')&&sx>0){
    const train=type==='tram',trim=train?teal:red
    for(let d of [-1,1]){
     let a=X+9.22*d
     for(let v of [-9,0,9]){
      K(a,h,Z+v,.38,7.4,.51,metal)
      if(d>0)B(X,h+7.13,Z+v,19.5,.57,.45,slate)
      R(a,h+4.9,Z+v,a-d*3,h+7,Z+v,.142,trim)
     }
     B(a,h+7.12,Z,.5,.5,20.49,trim)
     for(let j=0;j<6;j++)B(X+d*(.86+j*1.7),h+7.53,Z,1.67,.21,20.64,j%3?slate:trim)
    }
    ctx.coverBlock(X,Z,20.4,20.64,h+7.65)
    tag(X,h+6.46,Z-sz*9.31,7.8,1.12,train?(sz>0?'环线  07   终点站':'临川电车   检修库'):(sz>0?'临川晚报   轮转车间':'晨刊   装订与分发'),rot)
    for(let d of [-1,1]){
     let a=X+d*4.43
     if(train){
      for(let j=-10;j<=10;j++)B(a,h+.048,Z+j,2.44,.093,.26,oak)
      for(let side of [-1,1]){
       let e=a+side*1.52
       B(a+side*.82,h+.136,Z,.114,.13,20.4,metal)
       for(let j of [-5,-4,4,5])R(a+side*.69,h+.58,Z+j,a+side*.96,h+.58,Z+j,.397,metal,14)
       K(e,h+1.02,Z,.149,1.02,13.18,trim)
       B(e,h+2.06,Z,.19,.152,13.19,ochre)
       for(let j=-4;j<=4;j++){
        B(e,h+2.82,Z+j*1.59,.18,1.53,.125,bone)
        if(j<4){
         K(a+side*1.09,h+1.05,Z+j*1.59+.8,.65,.52,1.46,oak)
         B(a+side*1.35,h+1.85,Z+j*1.59+.8,.106,.64,1.46,red)
        }
       }
       B(e,h+3.68,Z,.202,.36,13.19,bone)
       B(a+side*.72,h+3.48,Z,.087,.08,12.62,metal)
       for(let j=-3;j<=3;j++)R(a+side*.72,h+3.46,Z+j*1.59,a+side*.72,h+3.05,Z+j*1.59,.023,ochre)
       if(side===-sz){
        for(let q=0;q<4;q++)K(a,h,Z+side*(8.18-q*.46),1.37,.222*(q+1),.46,slate)
        for(let e of [-1,1]){
         K(a+e*1.126,h+1.11,Z+side*6.51,.76,2.52,.184,trim)
         R(a+e*.72,h+1.06,Z+side*8.33,a+e*.72,h+2.01,Z+side*6.58,.04,ochre)
         R(a+e*.72,h,Z+side*8.33,a+e*.72,h+1.06,Z+side*8.33,.038,metal)
        }
        ctx.stock.exhibit('bag',a+.94,h+1.57,Z+2.39,rot,1.53)
        ctx.stock.exhibit('bill',a-.96,h+1.57,Z-2.37,rot,1.19)
        continue
       }
       K(a,h+1.04,Z+side*6.51,3.01,1.19,.184,trim)
       B(a,h+2.82,Z+side*6.51,2.9,1.21,.133,window)
       tag(a,h+3.63,Z+side*6.642,2.42,.37,d>0?'07  西岸浴场':'03  北苑温室',side>0?0:pi,'#48382e')
       for(let i of [-1,1])R(a+i,h+1.81,Z+side*6.58,a+i,h+1.81,Z+side*6.72,.162,bone,14)
      }
      K(a,h+.87,Z,3.14,.24,13.19,slate)
      B(a,h+3.94,Z,3.32,.234,13.48,stone)
      B(a,h+4.18,Z,1.61,.29,5.49,metal)
      for(let e of [-1,1]){
       R(a,h+4.31,Z,a,h+5.23,Z+e*1.49,.072,red)
       R(a,h+5.23,Z+e*1.49,a,h+6.14,Z,.072,red)
      }
      R(a,h+6.15,Z-9,a,h+6.15,Z+9,.042,metal)
      continue
     }
     for(let j of [-4,3]){
      let v=Z+j
      K(a,h,v,4.23,.57,4.15,slate)
      for(let q of [-1,1]){
       K(a+q*1.76,h+.57,v,.45,3.61,3.52,trim)
       for(let k=0;k<4;k++)B(a+q*1.76,h+1.03+k*.72,v-1.81,.29,.21,.17,ochre)
      }
      for(let k=0;k<4;k++)R(a-1.55,h+1.04+k*.87,v,a+1.55,h+1.04+k*.87,v,.42,[metal,bone,teal,metal][k],20)
      B(a,h+1.53,v-sz*1.16,2.89,.077,2.15,bone)
      for(let k=-2;k<=2;k++)B(a+k*.52,h+1.59,v-sz*1.73,.424,.06,.72,slate)
      ctx.stock.exhibit('ink',a+1.74,h+4.18,v,rot,1.54)
     }
     K(a,h,Z-sz*8,4.42,.91,1.31,oak)
     for(let i=-2;i<=2;i++)ctx.stock.exhibit(i===0?'camera':'bill',a+.81*i,h+.91,Z-sz*8,rot,1.81)
    }
    continue
   }
   if((depot||wet)&&sx>0){
    for(let a of [-1,1])for(let d of [-1,1]){
     let u=X+a*D*.49,v=Z+d*D*.49,H=wet?1.26:4.29+3.1*r(),rad=D*.41
     R(u,h,v,u,h+H,v,rad,paint,18)
     hit(u,v,rad*2,rad*2,h,h+H)
     for(let j=0;j<4;j++)R(u,h+H*j/4,v,u,h+H*j/4+.14,v,rad+.12,metal,18)
     if(wet){
      water(u,h+H+.134,v,rad*1.91,rad*1.91,true)
      for(let k=0;k<24;k++){
       let a=k*pi/12
       B(u+Math.sin(a)*rad*.968,h+H+.124,v+Math.cos(a)*rad*.968,rad*.255,.31,rad*.089,teal,a)
      }
      R(u,h+H+.03,v,u,h+H+1.21,v,.084,metal)
      R(u,h+H+1.18,v,u+rad*.76,h+H+1.18,v,.087,red)
      R(u+rad*.76,h+H+1.18,v,u+rad*.76,h+H+.09,v,.085,red)
     }else R(u,h+H,v,u,h+H+.09,v,rad*.96,bone,18)
     if(!wet)R(u,h+H+.09,v,u,h+H+1,v,rad*.94,stone,18,rad*.25)
    }
    continue
   }
   const W=span-.42
   ctx.coverBlock(X,Z,W,span,h+4.78+(floors-1)*3.86)
   for(let j=-2;j<=2;j++){
    const u=X+j*W*.19
    B(u,h+4.27,Z,.26,.34,W,slate)
    for(let s of [-1,1])B(u+s*.85,h+3.33,front-.72*sz,.092,.22,1.37,metal)
   }
   for(let s of [-1,1]){
    let u=X+s*(D-.33)
    B(u,h+.36,Z,.66,.72,W,slate)
    for(let v of [-1,1])R(u,h,Z+v*(D-.12),u,h+4.2,Z+v*(D-.12),.171,paint,8)
    for(let j=0;j<6;j++)B(X+s*W*.324,h+.204+j*.145,front-.02*sz,W*.27,.043,.09,metal)
   }
   const roof=h+4.81+(floors-1)*3.86
   if(depot||wet){
    R(X,roof,Z,X,roof+2.42,Z,2.39,teal,20)
    for(let j=0;j<3;j++)R(X,roof+j*1.12,Z,X,roof+j*1.12+.142,Z,2.46,metal,20)
    R(X,roof+2.42,Z,X,roof+3.48,Z,2.44,slate,20,.36)
   }else{
    for(let d of [-1,1]){
     B(X+2*d,roof+.59,Z,2.83,1.36,3.8,slate)
     for(let t=0;t<8;t++)B(X+2*d,roof+1.33,Z-1.45+t*.399,2.63,.11,.157,metal)
    }
    R(X,roof,Z+2,X,roof+8,Z+2,.093,metal)
    for(let j=0;j<4;j++)B(X,roof+5.5+j*.61,Z+2,3.82-j*.67,.061,.084,iron())
   }
   K(X,h,Z+sz*(D-.29),W,4.51,.48,stone)
   for(let a of [-1,1]){
    K(X+a*(D-.39),h,Z,.43,4.52,W,stone)
    K(X+a*(W/4+.83),h,front+sz*.21,W/2-1.66,1.04,.38,paint)
    B(X+a*(W/4+.83),h+3.98,front+sz*.21,W/2-1.66,1.08,.38,stone)
    for(let j=0;j<4;j++)K(X+a*(1.71+j*(W/2-1.91)/3),h+1.04,front+sz*.21,.151,2.41,.2,metal)
   }
   B(X,h+4.61,Z,W+.71,.39,span+.38,slate)
   B(X,h+3.41,front-.5*sz,W,.18,1.45,paint)
   tag(X,h+3.99,front-.14*sz,6.49,.91,txt,rot,odd?'#664335':'#365650')
   for(let j=0;j<floors-1;j++){
    const y=h+4.78+j*3.86,w=W-j*1.52
    B(X,y+1.9,Z,w-.72,3.8,w-.72,stone)
    B(X,y+.31,Z,w,.62,w,stone)
    B(X,y+3.44,Z,w-.012,.72,w-.012,stone)
    for(let c of [-1,1])for(let d of [-1,1])
     B(X+c*w*.4665,y+1.85,Z+d*w*.4665,w*.067,2.46,w*.067,stone)
    for(let a of [-1,1]){
     for(let k=-2;k<=2;k++){
      B(X+w*.183*k,y+1.85,Z+a*(w*.5-.228),w*.134,2.47,.038,window)
      if(k<2){
       B(X+w*.183*(k+.5),y+1.85,Z+a*(w*.5-.17),w*.049,2.46,.39,stone)
       B(X+a*(w*.5-.17),y+1.85,Z+w*.183*(k+.5),.39,2.46,w*.049,stone)
      }
      B(X+a*(w*.5-.228),y+1.85,Z+w*.183*k,.038,2.47,w*.134,window)
      if((j+index+k)%2===0){
       B(X+w*.183*k,y+1.87,Z+a*(w*.5-.121),.072,2.63,.27,metal)
       B(X+w*.183*k,y+3.13,Z+a*(w*.5+.38),w*.15,.22,.93,paint)
      }
     }
     B(X,y+.21,Z+a*w*.52,w+.59,.33,1.47,bone)
     B(X,y+1.08,Z+a*(w*.52+.67),w,.32,.11,paint)
    }
    B(X,y+3.81,Z,w+.44,.269,w+.44,bone)
   }
   for(let d of [-1,1]){
    let u=X+d*(W*.29)
    B(u,h+2.62,front+.16*sz,W*.265,.12,.19,metal)
    B(u,h+1.059,front+.14*sz,W*.31,.11,.53,bone)
    for(let j=0;j<4;j++)B(u+W*.069*(j-1.5),h+2.89,front-.22*sz,.22,.52,.06,j%2?paint:bone)
   }
   let cabinetX=X-sx*D*.46,cabinetZ=Z+sz*(D-1.02)
   ctx.stock.shelf((index+(sx+1)*3+(sz+1))%12,[cabinetX,h,cabinetZ],rot,2.47,0)
   K(cabinetX,h,cabinetZ+sz*.34,2.54,2.77,.16,oak)
   for(let j=0;j<5;j++)B(cabinetX,h+.29+j*.5925,cabinetZ,2.55,j?.076:.164,.79,oak)
   for(let a of [-1,1])K(cabinetX+1.29*a,h,cabinetZ,.093,2.77,.79,metal)
   hit(cabinetX,cabinetZ,2.61,.81,h,h+2.7)
   for(let j=-1;j<=1;j++){
    let u=X+j*D*.54
    for(let a of [-1,1])K(u+a*.829,h,Z,.1,.79,.78,metal)
    K(u,h+.79,Z,1.88,.12,1.05,oak)
    ctx.stock.exhibit((depot?['case','lamp','meter']:farm?['book','pot','water']:wet?['fold','wash','tea']:type==='school'?['book','radio','files']:type==='kitchen'?['bowl','pot','sauce']:['bill','camera','bag'])[j+1],u,h+.91,Z,rot,.94)
    if(type==='school'||type==='kitchen')K(u,h,Z-sz*1.31,1.22,.47,.47,paint)
   }
   if(type==='school')B(X+3,h+2.04,Z+sz*(D-.58),4.21,1.75,.11,teal)
   if(type==='post'||type==='print')for(let j=0;j<10;j++)B(X+2+(j%5)*.49,h+1.38+Math.floor(j/5)*.5,Z+sz*(D-.65),.46,.46,.21,j%2?teal:metal)
  }
  const u=x-6.94,v=z-8.28
  K(u,h,v,2.71,2.64,.18,paint)
  tag(u,h+2.21,v+.14,2.68,.54,name)
  if(stories[type]){
   let [heading,who,body]=stories[type]
   leaf(ctx,u,h+1.39,v+.117,0,[name,heading,'2026.06.14',who,body],.72)
   ctx.scraps.at(-1).y-=altitude(v+.117,u);ctx.scraps.at(-1).floor=h
  }
  for(let k of [-1,1]){
   K(x+8*k,h,z-6,.24,5.44,.24,metal)
   B(x+8*k,h+5.4,z-6,1.26,.17,1.28,ochre)
  }
  B(x,h+5.36,z-6,16,.22,.21,metal)
  for(let a of [0,pi])tag(x,h+4.72,z-6+.169*Math.cos(a),8.83,.953,(h===U?'上环  /  ':'下环  /  ')+txt,a)
 }
 un.open[0]=18
 for(let [i,n]of nodes.entries())station(n,i)
 ctx.ringNodes=nodes;ctx.ringLinks=links;ctx.cars=cars;ctx.finish()
 const batches=[]
 for(let o of scene.children.slice(first)){
  if(!o.isMesh||o.material.transparent||o.geometry.type!=='BufferGeometry')continue
  if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere()
  const b=o.geometry.boundingSphere
  const d=b.radius>24?480:b.radius>8?285:120
  batches.push([o,b.center,d+b.radius])
 }
 ctx.animate((t,dt,camera)=>{
  const p=camera.position,bonus=Math.min(410,Math.max(0,p.y-40)*3)
  for(let [m,c,d]of batches)m.visible=p.distanceToSquared(c)<(d+bonus)**2
 })
 let trip=null
 const carAt=p=>cars.find(o=>Math.abs(o.x-p.x)<1.56&&Math.abs(o.z-p.z)<1.52&&o.levels.some(y=>Math.abs(y-p.y-altitude(p.z,p.x))<.32))
 const level=(p,o)=>o.levels.findIndex(y=>Math.abs(y-p.y-altitude(p.z,p.x))<.32)
 const hubInfo=p=>{let y=p.y+altitude(p.z,p.x);if(y< -55)return [y< -76?'地下城　·　十七层':'地铁　·　环城线',y< -76?'南侧长阶回站台　·　北侧为维持舱':'中央站向北下楼　·　东西端乘升降机回地表'];if(Math.abs(y-L)>.6&&Math.abs(y-U)>.6)return null
 if(Math.abs(p.x-84)<18&&Math.abs(p.z+84)<14)return null
 let n=nodes.find(n=>n.name&&Math.abs(n.h-y)<1&&Math.abs(n.x-p.x)<n.s+.18&&Math.abs(n.z-p.z)<n.s+.18)
 return [(y>100?'上环街':'下环街')+(n?' · '+n.name:''),n?.car?'升降机在街心，走进轿厢按 E 选层':'M 查看环路，金色标记处可换层']
 }
 return {get active(){return !!trip||tower.active},get dest(){return trip?.i??tower.dest},get rideName(){return trip?.o.title||'天衡大厦'},info:hubInfo,
  stops:p=>(trip?.o||carAt(p))?.ls||stops,title:p=>carAt(p)?.title||'天衡大厦',
  near(p){let o=carAt(p);return o?level(p,o):tower.near(p)},
  go(p,i){let o=carAt(p);if(!o)return tower.go(p,i)
   let a=o.levels[level(p,o)],b=o.levels[i];if(a===b||b==null||trip)return false
   trip={o,a,b,i,time:0,duration:1.9+Math.abs(b-a)/19};o.car.visible=true;o.panels.forEach(p=>p.visible=false);return true},
  cancel(){if(trip){trip.o.car.visible=false;trip.o.panels.forEach(p=>p.visible=true)}trip=null;tower.cancel()},
  move(dt,person){
   if(!trip)return tower.move(dt,person)
   let t=trip,o=t.o;t.time+=dt;let f=Math.min(1,t.time/t.duration),y=t.a+(t.b-t.a)*f*f*(3-2*f)
   o.car.position.set(o.x,y,o.z);person.set(o.x,o.z,(f===1?t.b+.005:y)-altitude(o.z,o.x),person.p.yaw,person.p.pitch)
   if(f===1){o.car.visible=false;o.panels.forEach(p=>p.visible=true);trip=null;return t.i}
  }}

}
