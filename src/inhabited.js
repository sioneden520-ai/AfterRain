import {seed} from './core.js'
export function southWorks(ctx){
 const {box,rod,block,mat,sign,wild}=ctx,R=seed(45130)
 const cement=mat(0x877e6b,'concrete'),soot=mat(0x4c4942,'concrete'),lime=mat(0xb7b09c,'concrete'),iron=mat(0x62544b,'rust'),red=mat(0x94482d,'rust'),glaze=mat(0x496b6d,'glass'),teal=mat(0x476565,'rust'), ochre=mat(0xd89a4e,'rust')
 // A broken residential causeway; the roadway runs inside the load-bearing box.
 for(let i=0;i<12;i++){
  const x=-157+28*i
  if(i===2)continue
  const t=[4,2,0,1,3,7,9,3,0,4,2,5][i],m=i<4?cement:i<8?lime:soot
  box(x,37.18,111.8,27.98,2.4,15.75,soot)
  for(let s of [-1,1]){
   const u=x+10.7*s
   // Straddle z=112 avenue cleanly on outer sidewalks (101.2, 122.4) and clear N-S intersections!
   let dx=[0,-2,2,-4,4,6,-6].find(j=>Math.abs((u+j)-56*Math.round((u+j)/56))>10.4&&!ctx.occupied(u+j,122.4,2.2,40)&&!ctx.occupied(u+j,101.2,2.2,40))
   if(dx!==undefined){
    const a=u+dx
    for(let z of [101.2,122.4]){
     box(a,17.92,z,2.8,36.16,2.6,cement);block(a,z,2.8,2.6,0,36)
     for(let v of [-1,1])rod(a,26,z,a+v*5,36,z,1.08,cement,6,1.65)
     for(let v=1;v<32;v+=5)box(a,v,z,3.02,.36,2.82,soot)
    }
    box(a,34.4,111.8,3.16,2.8,23.8,cement)
   }
   for(let z of [104.46,118.84]){
    box(u,42.71,z,1.31,9.12,1.01,cement)
    rod(u-4*s,46.6,z,u,42,z,.4,iron,6)
    box(u,39.12,z,1.55,1.58,1.25,red)
   }
  }
  for(let z of [104.59,118.78])rod(x-14,35.35,z,x+14,35.35,z,.88,z>110?iron:teal,12)
  if(i===8){
   for(let a=-12;a<=12;a+=6)rod(x+a,38.3,116,x+a+2,49,116,.36,red,8)
   continue
  }
  box(x,47.41,111.7,27.98,1.55,15.82,cement)
  let height=48.2+t*3.86
  for(let k=0;k<t;k++){
   let y=48.2+k*3.86,w=k===t-1&&i%2?19:26.3
   box(x,y+.13,111.7,w+.91,.34,15.38,soot)
   box(x,y+1.98,111.7,w,3.56,10.36,m)
   for(let face of [-1,1]){
    box(x,y+.559,111.7+face*5.36,w-.02,.53,.42,m)
    box(x,y+3.47,111.7+face*5.36,w-.02,.57,.42,m)
    for(let j=0;j<=6;j++)box(x+(j-3)*w/6,y+2,111.7+face*5.368,w*.036,2.4,.41,m)
   }
   for(let d of [-1,1]){
    let z=111.7+d*5.31
    for(let j=0;j<6;j++){
     let u=x+(j-2.5)*w/6
     if(R()<.12)continue
     box(u,y+2,z,w*.132,2.38,.035,glaze)
     box(u,y+2,z+d*.121,.095,2.4,.08,iron)
     if(R()<.34)box(u,y+2.67,z+d*.15,w*.128,.89,.12,teal)
     if(R()<.15)wild.vine(u,y+1,z+d*.31,2+R()*7,1.45,d<0?Math.PI:0)
    }
    if(i%3!==0||k%2){
     box(x,y+.97,z+d*1.79,w,.72,.24,k%4===0?red:cement)
     for(let j=-2;j<=2;j++)box(x+j*w*.195,y+2,z+d*1.78,.14,3.76,.14,iron)
    }
   }
  }
  box(x,height+.31,111.7,t&&i%2?20:27.32,.59,15.45,soot)
  if(i%3===0){
   const z=111.7
   rod(x,height+.6,z,x,height+8,z,4.07,teal,20)
   for(let j=1;j<=7;j+=2)rod(x,height+j,z,x,height+j+.23,z,4.23,iron,20)
   rod(x,height+8,z,x,height+10,z,4.21,cement,20,.75)
   rod(x+5.9,height,z,x+5.9,height+14,z,.11,iron,6)
  }else if(i===1||i===3){
   for(let j=0;j<17;j++){
    const u=x+(i===1?1:-1)*10.2,v=height+1+R()*3
    rod(u,height,105+j*.82,u+(i===1?1:-1)*(2+R()*6),v,105+j*.82,.081,iron)
   }
  }else{
   for(let j=-2;j<=2;j++){box(x+j*3,height+1.31,112.3,2.6,1.44,4,tone(j));box(x+j*3,height+2.11,112.3,2.3,.19,3.3,iron)}
  }
  function tone(j){return j%2?lime:cement}
  if(i===4||i===9)box(x,44.31,103.72,16.47,2.35,.17,sign(i===4?'南 岸 线    /    住 区  六':'滨 江 走 廊    09   →',16.47,2.35,'#445954','#ead7a4'),Math.PI)
 }
}
