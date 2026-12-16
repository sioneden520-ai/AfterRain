import {seed,paper,texture} from './core.js'
import {altitude} from './relief.js'
export function remains(P){
 const {ctx,pi,B,R,K,solid,tag,obj,note,ivory,grey,deep,metal,red,gold,teal,wood,pane,green}=P
 const r=seed(1172),{T,scene,mat}=ctx
 const salt=mat(0xb4aa89,'rust'),rust=mat(0x7d3924,'rust'),black=mat(0x1e2523,'rust'),olive=mat(0x5b6250,'rust')
 // A broken six-limbed city-scale machine. The arch between the two grounded knees is traversable.
 const X=-219,Z=-6
 const box=(x,y,z,...a)=>B(X+x,y,Z+z,...a)
 const bar=(x,y,z,u,v,f,...a)=>R(X+x,y,Z+z,X+u,v,Z+f,...a)
 const hit=(x,z,w,d,t)=>solid(X+x,0,Z+z,w,t,d)
 function cable(a,b,s,w,m=black){
  const pt=t=>a.map((n,k)=>n+(b[k]-n)*t-(k===1?s*4*t*(1-t):0))
  for(let i=0;i<12;i++)bar(...pt(i/12),...pt((i+1)/12),w,m,6)
 }
 function joint(x,y,z,r){
  bar(x-r*.86,y,z,x+r*.86,y,z,r,black,24)
  for(let s of [-1,1]){
   bar(x+s*r*.69,y,z,x+s*r*.98,y,z,r*1.06,rust,28)
   bar(x+s*r*.98,y,z,x+s*r*1.06,y,z,r*.82,salt,28)
   bar(x+s*r*1.06,y,z,x+s*r*1.09,y,z,r*.57,metal,24)
   for(let j=0;j<12;j++){
    const a=pi*j/6,u=y+Math.sin(a)*r*.69,v=z+Math.cos(a)*r*.69
    bar(x+s*r*1.06,u,v,x+s*r*1.12,u,v,r*.052,black,6)
   }
  }
 }
 function limb(a,b,w,m){
  const p=t=>a.map((v,i)=>v+(b[i]-v)*t)
  bar(...a,...b,w*.74,black,12)
  for(let j=0;j<6;j++){
   let f=j/6
   bar(...p(f+.007),...p(f+.151),w*(1.09-.36*f),j===3?rust:m,10,w*(1.03-.36*f))
  }
  for(let d of [-1,1])bar(a[0]+w*d*.81,a[1],a[2],b[0]+w*d*.67,b[1],b[2],w*.124,deep,9)
 }
 for(let s of [-1,1]){
  const knee=[s*19,s<0?8:7.8,s<0?16:6],foot=[s*27,3,s<0?-10:-29]
  limb([s*11,31,-13],knee,7.36,salt);joint(...knee,7.75)
  limb(knee,foot,5.65,olive);joint(...foot,4.59)
  hit(knee[0],knee[2],15,13,16);hit(foot[0],foot[2],10,11,8)
  for(let k=0;k<4;k++){
   let a=foot[0]+s*(k-1.5)*3
   box(a,1.76,foot[2]-5,2.77,3.8,11,deep,0,.24)
   hit(a,foot[2]-5,2.77,10,3.96)
  }
  for(let j=0;j<7;j++){
   let k=j/7
   hit(knee[0]*(1-k)+foot[0]*k,knee[2]*(1-k)+foot[2]*k,9,10,7)
  }
  const elbow=[s*43,s===1?27:16,s===1?-6:18],wrist=[s*(s===1?51:61),4,s===1?31:47]
  limb([s*20,53-s*5,1],elbow,6.53,olive);joint(...elbow,7.16)
  if(s<0)limb(elbow,wrist,5.36,salt)
  else{
   limb(elbow,[47,19,7],5.36,deep)
   limb([55,5,21],wrist,5.36,rust)
   for(let j=0;j<12;j++){
    const a=pi*j/6,u=Math.sin(a)*3,f=Math.cos(a)*3
    cable([47+u,19+f,7],[55+u,5+f,21],j%4+2,.28,j%2?rust:black)
    bar(47+u,19+f,7,48+u,17+f,9+r()*4,.41,j%3?grey:rust)
   }
  }
  joint(...wrist,5.07)
  for(let j=0;j<4;j++){
   let f=.67+j*.11;hit(elbow[0]*(1-f)+wrist[0]*f,elbow[2]*(1-f)+wrist[2]*f,9.3,9.2,9)
  }
  for(let j=-2;j<=2;j++){
   let a=wrist[0]+j*2.7
   bar(a,3,wrist[2]+2,a+j*1.41,1.43,wrist[2]+12,1.28,rust,8,.95)
   bar(a+j*1.41,1.43,wrist[2]+12,a+j*1.91,.73,wrist[2]+16-Math.abs(j),1.04,metal,8,.54)
   hit(a+j, wrist[2]+8,2.3,13,3)
  }
  for(let j=0;j<6;j++)cable([s*(9+j),46,4],[elbow[0]+j*.41,elbow[1],elbow[2]],9+j*1.53,.21)
  const back=[s*31,3,-49]
  limb([s*11,32,-14],back,4.1,rust)
  joint(...back,4.11);hit(back[0],-46,8,11,7)
 }
 // Shoulder bridge, exposed spine, cooling ribs and asymmetrical armour.
 joint(0,30,-12,10)
 for(let j=0;j<9;j++){
  const y=30+j*3.4,z=-12+2.03*j
  bar(0,y,z,0,y+3.26,z+1.94,9+Math.sin(j*.32)*6,j%3?black:rust,16)
  for(let s of [-1,1]){
   let w=12+Math.sin(j*.29)*7
   if(s>0&&j>3&&j<7){
    for(let i=0;i<5;i++)bar(7,y+i*.5,z+8,12+r()*6,y-2+r()*4,z+12,.28,metal)
    continue
   }
   box(s*w*.62,y,z+10,w,3.07,5.18,j%4?olive:rust,-s*.43,-.27,s*.11)
   box(s*(w+.9),y,z,4.42,3.34,19.71,j===7?red:salt,0,-.46,s*.13)
   for(let q=0;q<5;q++)box(s*(w+.6),y+.24,z+8.8-q*2.14,4.81,.53,.74,metal,0,-.44)
  }
 }
 for(let s of [-1,1]){
  joint(s*22,54-s*4,1,9.1)
  if(s<0)box(s*23,60-s*4,0,15,7,22,salt,0,-.19,-s*.28)
  if(s<0)for(let j=0;j<7;j++)box(s*22,62-s*4,9-j*2.63,16.3,2,1.64,j===4?rust:olive,0,0,-s*.28)
  for(let j=0;j<4;j++){
   let u=s*(18+j*1.4),sy=54-s*4
   bar(u,sy,.5,u-s*2.5,sy+14+r()*10,-6.5,.68,black,10)
  }
 }
 // Fallen forward, with the single optical drum hanging over the avenue.
 bar(0,55,3,-3,64,16,8,metal,18)
 for(let j=0;j<7;j++)bar(-4,63-j*1.07,10+j*3,-4,62-j*1.07,12.88+j*3,11.86-Math.abs(j-2)*.79,[olive,deep,salt,salt,rust,metal,black][j],24)
 const lens=(t,w,m,len)=>bar(-4,56.16-.356*t,29.3+t,-4,56.16-.356*(t+len),29.3+t+len,w,m,36)
 lens(0,8.94,salt,1.94);lens(1.95,7.98,metal,1.61);lens(3.57,6.32,rust,1.26);lens(4.84,5.37,black,.32)
 lens(5.17,4.66,mat(0x214949),.48);lens(5.66,2.76,pane,.24)
 for(let j=0;j<32;j++){
  let a=j*pi/16,x=-4+Math.cos(a)*7,y=54.95+Math.sin(a)*6.52,z=32.9+Math.sin(a)*2.34
  bar(x,y,z,x,y-.16,z+.45,.234,j%4?grey:gold,6)
 }
 for(let j=0;j<24;j++){
  let x=r()*26-15,y=42+r()*19,z=15+r()*8
  cable([x,y,z],[x+r()*3,Math.max(4,y-8-r()*21),z+2],2,.13,j%3?black:green)
 }
 for(let j=0;j<17;j++){
  let x=-30+3.03*j,y=51+r()*7
  if(ctx.wild)ctx.wild.vine(X+x,125.13+y-altitude(Z+11.4,X+x),Z+11.4,12+r()*5,1.8,0)
 }
 // Splintered right shoulder and oxide-stained detached shoulder cover.
 for(let j=0;j<20;j++){
  const a=j*pi/10,x=23+Math.sin(a)*7,z=Math.cos(a)*8
  bar(x,48,z,x+2+r()*4,54+r()*8,z+r()*4,.22+r()*.33,j%2?metal:rust)
 }
 box(35,3.8,45,14,5,18,salt,.36,-.21,.32)
 hit(35,45,16,19,6)
 for(let j=0;j<7;j++)box(35,5.12+j*.42,39+j*2.15,15.2,1.53,1.25,olive,.36,-.21,.32)
 for(let j=0;j<6;j++){
  const a=j*.82+.64
  bar(-4,54.1,35.28,-4+4.41*Math.cos(a),54.1+4.13*Math.sin(a),35.28+1.49*Math.sin(a),.089,black)
 }
 for(let s of [-1,1]){
  for(let i=0;i<4;i++){
   const x=s*(25+i*9),z=78+r()*5
   if(s===-1&&i===1)continue
   box(x,1.35,z,8.75,2.69,3.17,grey,0,.03,.025)
   box(x,2.8,z,8.83,.24,3.29,salt)
   hit(x,z,8.75,3.17,2.9)
   if(ctx.wild)for(let j=0;j<3;j++){
    const bx=X+x-2.6+j*2.6,bz=Z+z;
    ctx.wild.bush(bx,bz,1.05,125.13+2.85-altitude(bz,bx));
   }
  }
  for(let q=0;q<7;q++){
   const u=s*(10+r()*15),z=21+r()*19
   box(u,.54,z,5+r()*4,.91,2.45,grey,r()*pi,.2,.26)
   hit(u,z,3.1,2.13,1.06)
  }
  for(let j=0;j<188;j++){
   let x=s*(6+r()*59),z=r()*83-9
   box(x,.11,z,.34+r()*1.8,.12+r()*.34,.25+r()*.69,j%4?grey:rust,r()*pi,.14,.12)
  }
  const u=s*13
  bar(u,0,65,u,1.2,65,.34,grey,12,.24)
  bar(u,1.15,65,u+s*2.44,10.8,63,.21,metal,10,.13)
  bar(u+s*2.44,10.8,63,u+s*5.1,11.9,63,.11,metal,8,.07)
  bar(u+s*2.2,9.4,63.3,u+s*4.1,11.4,63,.06,gold,6)
  bar(u+s*5.1,11.62,63,u+s*5.1,12.05,63,.54,deep,14,.18)
  bar(u+s*5.1,11.24,63,u+s*5.1,11.64,63,.28,salt,12,.34)
  hit(u,65,.56,.56,3)
 }
 for(let j=0;j<15;j++){
  const a=pi*j/15
  box(-4+Math.cos(a)*13,62+Math.sin(a)*8,21,3.18,1.66,8.1,j%2?metal:olive,0,.18,a+pi/2)
 }

 // A torn bronze memorial, a scale reference and a way to read the scene.
 K(-207,0,63,8.2,1.05,2.3,deep);tag(-207, .62,64.22,7.86,.64,'旧都保卫战　／　无名者纪念地')
 note(-206,58,'西庭 · 第七号','它最后的姿势','花圃管理员','听见它倒下来的声音，我还以为市民礼堂的穹顶塌了。雨停了，巡街的孩子带我去看。\n\n两只手都陷进了花坛，中间刚好留了一条小路。后来大家上班，还是从那儿走。')
 // Static wrecks in the eastern armistice square, with open tracks and split hulls.
 function wreck(x,z,a,kind){
  const co=Math.cos(a),si=Math.sin(a)
  const p=(u,v)=>[x+co*u+si*v,z-si*u+co*v]
  function plate(u,y,v,w,t,d,m,b=0,c=0){let [l,f]=p(u,v);B(l,y,f,w,t,d,m,a,b,c)}
  function shaft(u,y,v,w,b,f,rad,m,n=10,e=rad){let [l,k]=p(u,v),[j,q]=p(w,f);R(l,y,k,j,b,q,rad,m,n,e)}
  solid(x,0,z,5.34,3,9.74,a)
  plate(0,1.29,0,4.22,1.43,9.7,black)
  plate(0,2.13,.14,4.87,1.05,9.54,kind?salt:olive,.057,.044)
  for(let s of [-1,1]){
   for(let j=0;j<7;j++){
    if(kind===1&&s===1&&j===5)continue
    let u=j*1.34-4
    shaft(1.88*s,.91,u,2.6*s,.91,u,.707,metal,14)
    shaft(2.6*s,.91,u,2.69*s,.91,u,.513,rust,12)
    shaft(2.69*s,.91,u,2.75*s,.91,u,.26,deep)
   }
   for(let j=0;j<18;j++){
    plate(s*2.26,.18,j*.51-4.34,1.07,.29,.48,metal)
    if(j<12||s<0)plate(s*2.29,1.65,j*.51-4.36,1.13,.26,.48,j%2?rust:deep)
    else plate(s*(2.32+.25*(j-12)),1.44-(j-12)*.2,j*.49-4.19,1.09,.24,.47,red,.44,.49)
   }
   for(let j=0;j<5;j++)plate(s*2.47,2.1,j*1.69-3.49,.22,.93,1.57,olive,0,s*.14)
  }
  if(kind===0){
   shaft(0,2.56,-.56,.31,3.91,-.44,2.31,olive,10,1.81)
   shaft(.31,3.91,-.44,.34,4.09,-.44,1.06,black,18)
   shaft(.23,3.34,1,.52,2.74,7.23,.29,metal,14)
   plate(.66,4.71,-1.27,1.47,.19,1.31,rust,1.19)
  }else{
   plate(.1,3.16,1.43,3.91,1.4,5.17,olive,.07,.17)
   for(let j=0;j<5;j++)plate(0,3.11,-3+j*.52,3.3,.17,.32,metal,.22)
   plate(.32,3.46,4.05,2.93,.44,.24,black)
   plate(0,3.56,4.22,.19,1.2,.25,metal)
   plate(0,4.11,4.17,1.14,.21,.23,metal)
  }
 }
 for(let [x,z,a,k] of [[230,51,-.47,0],[268,43,.23,1],[224,22,.58,1],[245,3,-1.04,0],[271,-19,1.2,0],[208,35,-.3,1],[282,19,-.98,1]])wreck(x,z,a,k)
 // A collapsed autonomous carrier lodged across the eastern lip of the light well.
 // Spar ends, cable loops and sheared plates remain visible from the street below.
 const hang=(t)=>[193-56*t,8+14*Math.sin(t*3.2)-25*t,16+18*t]
 for(let j=0;j<14;j++){
  const t=j/14,[x,y,z]=hang(t),next=hang(t+1/14)
  R(x,y,z,...next,5.75-j*.23,j%3?black:olive,16)
  R(x,y,z,...hang(t+.015),6.16-j*.21,j%2?rust:salt,16)
  if(j<5)solid(x,0,z,4.4,2.1,7)
  if(j>=4&&j<=9)for(let s of [-1,1]){
   const l=(s<0?35:49)-(j-4)*3
   const target=[x-13-j,y-7-(j-4)*1.3,z+s*l]
   R(x,y,z,...target,1.63,salt,8,.35)
   if(j===6||j===9)continue
   for(let q=1;q<=7;q++){
    let f=q/8
    B(x-(13+j)*f,y-(7+(j-4)*1.3)*f,z+s*l*f,4.17,.77,l/7,q===5?rust:olive,-s*.44,s*.23,.26)
   }
  }
 }
 for(let s of [-1,1]){
  const z=16+s*9
  R(192,9,16,190,8,z,2.18,olive,10)
  R(190,8,z,194,1,z+4*s,1.39,black,8)
  R(194,1,z+4*s,199,.72,z+5*s,1.02,rust,8)
  solid(195,0,z+4*s,5.61,3,2.93)
  for(let j=0;j<10;j++){
   let x=189+r()*4
   R(x,4,z+r()*4,x+4+r()*2,.31,z+3*s,.17,rust)
  }
  for(let j=0;j<6;j++){
   let x=137-4*r(),u=36+4*s
   R(x,-18,u,x-7,-28-j*2,u+s*j,.38,metal,6)
  }
 }
 for(let i=0;i<3;i++){
  const x=159-7*i,y=6-4*i,z=26+12*i
  for(let j=0;j<32;j++){
   const pt=f=>[x+Math.cos(f)*9,y+Math.sin(f)*8.42,z+Math.sin(f)*3]
   if(j===28-i)continue
   R(...pt(j*pi/16),...pt((j+1)*pi/16),.87,i===1?olive:rust,9)
   if(j%3===0)R(x,y,z,...pt(j*pi/16),.24,deep,6)
  }
  R(x,y-1,z+2,x,y+1,z-2,2.42,metal,12)
 }
 // Shattered wing of a grounded patrol craft.
 for(let i=0;i<14;i++){
  const x=199+2.69*i,z=-34-i*.47,y=2.86+Math.sin(i*.18)*.78
  R(x,y,z,x+2.67,y+.12,z-.44,3.2-Math.abs(i-6)*.23,i%4?grey:red,14)
  solid(x,0,z,2.84,5.1,4.81)
 }
 for(let s of [-1,1]){
  for(let j=0;j<8;j++){
   B(211+j*1.1,2.43+j*.34,-37+s*(4.15+2.22*j),10.9-j*.86,.81,2.47,j===6?red:olive,0,-s*.15)
  }
  R(207,2.29,-37+s*10,218,2.72,-37+s*10,2.28,metal,18)
  R(218,2.72,-37+s*10,218.41,2.75,-37+s*10,1.8,black,18)
 }
 for(let j=0;j<138;j++){
  let u=193+r()*100,z=-58+r()*133
  B(u,.13,z,.43+r()*2,.18+r()*.44,.29+r()*.6,j%3?deep:rust,r()*pi,r()*.3)
 }
 note(261,63,'东庭 · 停战线','白布条','救护队员','车一停，我就把袖口上的白布拆下来，给后座那位扎了头发。她说别弄太紧，靠着玻璃睡会儿。\n\n这一排车窗朝西。我记得那天的太阳很大。')
}

