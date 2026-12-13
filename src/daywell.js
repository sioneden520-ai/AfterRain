import {altitude} from './relief.js'
import {seed,paper,texture} from './core.js'
export function daywell(ctx,{B,K,R,obj,tag,note,lit,warm,tile,base,rock,iron,wood,blue,yellow,red,dark},saved){
 const {scene,T,mat}=ctx,H=-84,r=seed(1834),pi=Math.PI
 const state={step:[1,2,3].includes(saved?.step)?saved.step:0}
 const tasks=[[-18,-169,'接通值班室备用电源'],[18,-169,'校准培育室的光敏开关'],[0,-202,'启动日出程序']].map(([x,z,label],i)=>({x,z,label,i}))
 const hints=['穿过取样站向北，左进值班室接通电源','去对面的培育室校准光敏开关','沿中轴走到北端采光台，启动日出','采光井已恢复　·　采光台可重看日出']
 const lights=[],amber=new T.MeshBasicMaterial({color:0x333635}),moss=mat(0x7d8c50,'moss')
 let glow=state.step===3?1:0
 K(0,H-1,-180,68,1,68,base)
 B(0,H+20,-180,68,.93,68,rock)
 K(0,H,-213.7,68,20,.59,rock)
 for(let s of [-1,1]){
  K(s*33.72,H,-180,.56,20,68,rock)
  K(s*20,H,-146.21,27.8,20,.42,rock)
  K(s*6.06,H,-146.2,.37,20,.43,iron)
  B(s*3,H+4.16,-145.39,4.4,.37,.45,iron)
  tag(s*3,H+4.16,-145.1,4.24,.71,s<0?'← 值班室':'培育室 →')
  for(let z of [-152,-161,-177,-186,-198,-210]){
   K(9*s,H,z,1.55,13.2,1.55,rock)
   R(9*s,H+10,z,3*s,H+18,z,.54,base)
   for(let j=0;j<4;j++)B(9*s,H+.81+j*3,z,1.76,.29,1.78,blue)
   B(8.15*s,H+3.1,z,.23,3.8,.53,amber)
  }
  for(let q=0;q<4;q++){
   let x=s*(4.8+.86*q)
   R(x,H+11.46,-146,x,H+11.46,-213,.33,q%2?red:iron,12)
   for(let j=0;j<7;j++)R(x,H+11.46,-150-j*10,x,H+11.46,-150.25-j*10,.42,base,12)
  }
  // two occupied bays opening on to the centre aisle
  B(21*s,H+6.78,-168,24,.46,38,base)
  K(21*s,H,-187,24,6.6,.38,rock)
  for(let d of [-1,1]){
   let z=-169+d*10.83
   K(9*s,H,z,.39,1.11,13.72,blue)
   B(9*s,H+5.73,z,.42,1.82,13.72,rock)
   for(let j=-3;j<=3;j++)K(9*s,H+1.11,z+2.16*j,.18,3.8,.13,iron)
  }
  tag(8.02*s,H+4.38,-169,5.66,1.12,s<0?'01　备用电源':'02　光敏校准','#285552',-s*pi/2)
  B(8.29*s,H+4.41,-169,.49,1.31,5.92,iron)
  B(18*s,H+6.3,-169,15,.143,.61,s>0?lit:warm)
  for(let j=0;j<5;j++){
   const x=(12.88+j*4.22)*s
   if(s<0){
    K(x,H,-182,3.67,4.45,2.1,blue)
    for(let k=0;k<4;k++){
     B(x,H+1.12+k*.74,-180.87,3.29,.62,.22,iron)
     for(let l=-3;l<=3;l++){
      let a=x+l*.441
      B(a,H+1.12+k*.74,-180.72,.28,.31,.16,(k+l+j)%4?base:red)
      B(a,H+1.26+k*.74,-180.62,.11,.057,.046,l===2?warm:yellow)
     }
    }
    K(x,H,-155,3.34,.73,5.48,iron);B(x,H+.82,-155,3.19,.26,5.26,tile)
    B(x,H+1.09,-156.94,2.04,.34,1.13,base)
    obj(j%2?'fold':'bag',x,H+.955,-153.4,1.6)
   }else for(let z of [-157,-181]){
    K(x,H,z,2.61,.91,9.3,blue);B(x,H+.92,z,2.44,.09,9.16,rock)
    for(let d of [-1,1])R(x,H+.93,z+d*4.47,x,H+4.41,z+d*4.47,.07,iron)
    B(x,H+4.32,z,.61,.22,9.38,iron);B(x,H+4.16,z,.47,.108,8.94,amber)
    for(let k=-3;k<=3;k++){
     const v=z+k*1.17
     R(x,H+.93,v,x,H+1.41,v,.33,red,9,.46)
     for(let q=0;q<6;q++){
      let a=q*pi/3
      R(x,H+1.39,v,x+.69*Math.cos(a),H+1.62+r()*.71,v+.64*Math.sin(a),.18,moss,5,.013)
     }
    }
   }
  }
  K(25*s,H,-172,4.31,2.26,.38,wood)
  note(25*s,H,-171.78,s<0?'留下一个灯泡':'三盆葱',s<0?'电工的工具袋':'培育员　许',''+(s<0?'巡夜的时候别用顶灯。窗边的小孩一看灯亮，就坐起来穿鞋，说他爸要来接他了。\n\n请只开桌上那盏。':'他们要我把最后一点电留给种子。可这三盆是厨房送来的葱。\n\n我想留一盆。哪怕只长两根，下面也能闻到早饭的味道。'))
  // radial light collectors surrounding the upper shaft
  for(let j=0;j<6;j++){
   let a=(12+j*3.4)*s
   R(a,H,-209,a,H+18,-209,1.34,iron,16)
   for(let k=0;k<7;k++)R(a,H+1+k*2,-209,a,H+1.38+k*2,-209,1.46,blue,16)
   B(a,H+8,-207.56,.36,13,.2,amber)
  }
 }
 for(let z of [-153,-164,-175,-186,-197,-208]){
  B(0,H+18,z,21,.56,.67,base)
  B(0,H+17.6,z,6,.22,.44,amber)
  for(let s of [-1,1]){
   B(s*4,H+.014,z, .155,.028,10.96,yellow)
   B(s*4,H+.042,z,.39,.033,.42,blue)
  }
 }
 for(const {x,z,i} of tasks){
  K(x,H,z,3.3,1.07,1.34,iron)
  B(x,H+1.13,z,3.56,.13,1.51,blue)
  B(x,H+1.72,z-.62,3.42,1.07,.21,rock)
  tag(x,H+2.03,z-.46,3.15,.42,['01　总闸','02　光敏开关','03　日出　05:08'][i])
  for(let k=-3;k<=3;k++)R(x+k*.39,H+1.58,z-.49,x+k*.39,H+1.58,z-.38,.126,k===0?red:tile,14)
  const led=new T.MeshBasicMaterial({color:0xffae56});lights.push(led)
  B(x,H+1.29,z+.39,2.21,.12,.19,led)
  obj('meter',x-1.29,H+1.2,z,1.16)
 }
 const dial=paper(768,768)
 dial.fillStyle='#ffbb6c';dial.fillRect(0,0,768,768)
 for(let i=0;i<41;i++){dial.fillStyle=i<22?'#ffebc1':'#fbac5a';dial.fillRect(0,i*19,768,16)}
 const disk=new T.Mesh(new T.CircleGeometry(5.41,80),new T.MeshBasicMaterial({map:texture(dial),color:0x242322}))
 disk.position.set(0,H+8,-212.71);scene.add(disk)
 for(let i=0;i<36;i++){
  const a=i*pi/18
  R(Math.sin(a)*5.62,H+8+Math.cos(a)*5.62,-212.81,Math.sin(a)*6.15,H+8+Math.cos(a)*6.15,-212.81,.093,yellow)
 }
 const sun=new T.PointLight(0xffbb6a,0,36,1.68)
 sun.position.set(0,H+7,-202);scene.add(sun)
 const near=p=>Math.abs(p.y+altitude(p.z,p.x)-H)<1&&tasks.find(a=>Math.hypot(a.x-p.x,a.z-p.z)<2.78)
 ctx.animate((t,dt,c)=>{
  const inside=c.position.y< -65&&c.position.z< -118
  if(!inside){sun.intensity=0;return}
  glow=state.step===3?Math.min(1,glow+dt*.19):0
  sun.intensity=glow*264;disk.position.y=H+6.28+glow*3.39
  disk.material.color.setScalar(.024+glow*1.32)
  amber.color.setRGB(.085+glow,.099+glow*.58,.088+glow*.28)
  lights.forEach((m,i)=>m.color.setHex(i<state.step?0x83ceac:i===state.step?0xffbe5b:0x545754))
 })
 return {near,state,hint:()=>hints[state.step],use(a,tip){
  if(a.i===2&&state.step===3){glow=0;tip('重新播放日出　·　05:08',2500);return}
  if(a.i===state.step)state.step++
  tip(hints[state.step],3800)
 }}
}

