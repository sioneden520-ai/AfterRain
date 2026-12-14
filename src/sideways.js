import {seed} from './core.js'
export function districtShop({part:P,beam:B,bar:R,exhibit:E,board:S,idx,x,z,paint,oak,metal,red,ochre,stone,slate,bone,teal,green,window:g,clear,cover}){
 const r=seed(721+idx),pi=Math.PI
 const west=x< -190&&z<170,east=x>188,coast=z>210
 const style=idx===0?0:west?1+idx%3:coast?4+idx%2:east?6+idx%2:idx%4===0?0:8+idx%2
 if(!style)return false
 const names=['',['蓝棠花房','云汀冬园','金桂茶座','屋顶兰圃'],['云间裁衣','白鹭珠宝','镜湖钟表','礼帽定制'],['风景画廊','私人藏书室','云汀棋社','会客厅'],['江潮渔市','码头便饭','水手杂货','盐铺'],['浮标修理','旧帆回收','气象驿亭','缆车候船室'],['锅炉房','配压站','集气所','压缩工段'],['起重班','铆接棚','装卸台','车轴检修'],['南岭果摊','早茶','制冰铺','旧书集'],['巡线所','弃置的教室','杂物院','旧宿舍']]
 const label=names[style][(Math.floor(idx/3)+idx)%4]
 const post=(a,v,h,m=paint,w=.11)=>{P(a,0,v,w*2,h,w*2,m)}
 const desk=(a,v,m,keys,h=.9)=>{P(a,0,v,4.32,h,1.08,m);B(a,h+.05,v,4.47,.1,1.18,bone);keys.split(' ').forEach((key,i)=>E(key,a-1.6+i*1.03,h+.1,v,1.34))}
 if(style===1){
  for(let j=0;j<6;j++){
   let v=1.6+j*1.92
   for(let d of [-1,1])post(9*d,v,3.8,teal)
   for(let k=0;k<14;k++){
    const f=i=>[9*Math.cos(pi*i/14),3.8+5*Math.sin(pi*i/14),v]
    R(...f(k),...f(k+1),.093,teal)
    if(j<5&&k%3===0){let [a,b]=f(k);B(a,b,v+.96,.13,.14,1.92,ochre)}
   }
  }
  for(let d of [-1,1])for(let q of [4,8]){
   let a=d*q;P(a,0,6.6,2.1,.7,7.77,stone)
   for(let j=0;j<8;j++){
    const v=j*.88+3.46
    R(a,.7,v,a,1.14,v,.32,red)
    for(let k=0;k<5;k++)R(a,1.11,v,a+1.29*r()-.64,1.39+r()*2,v+r()-.5,.142,green)
   }
  }
  S(0,8.04,1.44,5.51,.85,label)
 }else if(style<=3){
  let h=style===2?6.6:10.1
  P(0,0,11.38,20.8,h,.34,teal)
  B(0,h,6.36,21,.49,10.94,bone);cover(h+.3,6.36,21,10.94)
  for(let d of [-1,1]){
   for(let k of [3,9]){
    post(k*d,2.45,h,teal,.29)
    for(let y of [.42,h-.68])B(k*d,y,2.45,.82,.22,.82,ochre)
   }
   for(let j=0;j<4;j++){
    const v=3.48+2.18*j
    P(d*9.88,0,v,.43,.84,2.18,stone)
    B(d*9.88,h-.32,v,.43,.64,2.18,paint)
    B(d*9.88,.84,v,.59,.091,2.18,oak)
    for(const dir of [-1,1])B(d*9.88,h/2,v+dir*1.044,.23,h,.092,ochre)
    const rows=h>7?3:2,span=(h-1.48)/rows
    for(let i=0;i<rows;i++){
     B(d*9.88,.84+(i+.5)*span,v,.014,span-.065,2,clear)
     B(d*9.88,.84+(i+1)*span,v,.17,.078,2,oak)
    }
   }
   if(style===2){
    desk(d*5.9,6.4,teal,'clock glasses camera hair')
    for(let k=0;k<3;k++){
     const a=d*(3.52+k*2.39)
     B(a,2.99,10.99,2.08,4.81,.17,oak)
     B(a,3,10.86,1.84,4.49,.12,g)
     for(let j=0;j<3;j++){B(a,1.3+j,10.54,1.81,.076,.58,ochre);E(j%2?'clock':'glasses',a,1.35+j,10.54,1.49)}
    }
   }else{
    for(let j=0;j<3;j++){
     let a=d*(2.67+2.66*j)
     B(a,4.6,11.06,2.45,5.6,.19,ochre);B(a,4.6,10.94,2.21,5.36,.1,bone)
     for(let k=0;k<7;k++){let H=1.16+r()*3;B(a-.86+.28*k,2.37+H/2,10.87,.25,H,.05,[teal,red,slate][k%3])}
    }
    P(5*d,0,6,5.12,.52,1.42,oak);B(5*d,.72,6,5.21,.37,1.33,red)
    E('book',5*d,.91,6,1.32)
   }
  }
  for(let j=0;j<4;j++)B(0,h-.19*j,1.1+j*.21,21-j*.38,.17,.48,j%2?teal:ochre)
  S(0,h-1.48,2.34,5.29,.96,label)
  B(0,h-.7,2.53,4.12,1.24,.15,teal)
 }else if(style===4||style===8){
  for(let d of [-1,1]){
   const a=d*(5.2+r())
   for(let q of [-1,1])for(let v of [3,9])post(a+q*3.4,v,4,oak)
   for(let j=0;j<13;j++){
    const u=a+(j-6)*.544
    B(u,4+Math.sin(j*pi/12)*.63,6,.551,.11,7.66,j%2?bone:d===1?red:teal)
    B(u,3.7+Math.sin(j*pi/12)*.63,2.23,.54,.67,.085,j%2?bone:d===1?red:teal)
   }
   cover(4.62,6,7.08,7.64)
   desk(a,4,oak,d>0?'kettle bowl sauce cup':'book peach candy tea')
   for(let j=0;j<8;j++){
    let u=a+(j%4-1.5)*1.41,v=7+Math.floor(j/4)*1.59
    P(u,0,v,1.19,.47,1.22,oak)
    for(let k=0;k<6;k++)R(u-.37+k%3*.37,.46,v-.23+.48*(k%2),u-.37+k%3*.37,.74,v-.23+.48*(k%2),.16,[red,green,ochre][j%3])
   }
   if(d<0)S(a,2.97,2.78,4.67,.66,label)
  }
 }else if(style===5||style===7){
  const reach=7+r()*8
  for(let a of [-8,8]){
   for(let v of [4,9]){
    post(a,v,reach,red,.34)
    R(a,1,v,a*.52,reach,v,.21,metal)
    B(0,reach,v,20.23,.89,.73,ochre)
   }
   for(let j=0;j<3;j++)R(a*.74,1+j*1.66,3,a*.74,1+j*1.66,10,.79,j===1?teal:slate)
   P(a*.74,0,6.5,2.01,4.74,7.12,metal)
  }
  for(let a of [-2,2])R(a,reach,4,a,4.2,4,.056,metal)
  B(0,4.67,4,4.45,1.11,1.01,metal);S(0,4.67,3.42,4.27,.85,label)
 }else if(style===6){
  for(let d of [-1,1]){
   let a=d*6,h=8+r()*15
   R(a,0,7,a,h,7,3.39,slate)
   P(a,0,7,4.93,6,4.93,slate)
   for(let j=0;j<h-1;j+=2.4)R(a,j,7,a,j+.19,7,3.56,red)
   R(a,h,7,a,h+2.91,7,1.62,metal)
   for(let j=0;j<3;j++)R(a-1+j,0,3.28,a-1+j,h-.45,3.28,.25,ochre)
  }
  B(0,6,7,13,1.46,1.87,metal);S(0,6,5.96,5.62,1,label)
 }else{
  P(-5,0,10,10,9,.56,stone)
  for(let j=0;j<14;j++){
   B(-9.7+j*.68,4.47,6.6,.64,.41,7+r(),slate)
   if(j%2===0)R(-9.7+j*.68,4.54,4,-9+j*.68,2+r(),2,.06,red)
  }
  for(let u of [-9,-2])post(u,4,5,stone,.27)
  desk(-5,7,oak,'lamp files radio book')
  for(let j=0;j<17;j++){let a=3+r()*6,v=2+r()*8;P(a,0,v,.64+r(),.39+r(),.4+r(),stone)}
  S(-5,3.2,9.64,4,.73,label)
 }
 return true
}

