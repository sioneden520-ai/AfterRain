import {paper,texture,seed} from './core.js'
import {altitude} from './relief.js'
import {leaf} from './writing.js'
export function residence(ctx,water){
 const {T,scene,mat,sign}=ctx,h=125.13,r=seed(571),pi=Math.PI
 const stone=mat(0xcfc1a6,'concrete'),jade=mat(0x28524c,'rust'),gold=mat(0xc0934c,'rust'),glass=mat(0x4a6970,'glass'),oak=mat(0x60412e,'wood'),sh=mat(0x33302c,'rust'),velvet=mat(0x843d30,'wood'),green=mat(0x535f32,'moss')
 const B=(x,y,z,w,t,d,m,a=0)=>ctx.box(x-336,h+y,z-392,w,t,d,m,a)
 const K=(x,y,z,w,t,d,m)=>{B(x,y+t/2,z,w,t,d,m);ctx.globalBlock(altitude,x-336,z-392,w,d,h+y,h+y+t)}
 const R=(x,y,z,u,v,f,w,m,n=10,b=w)=>ctx.rod(x-336,h+y,z-392,u-336,h+v,f-392,w,m,n,b)
 const post=(x,z,a,b,w,m)=>R(x,a,z,x,b,z,w,m,24)
 const item=(k,x,y,z,n=1)=>ctx.stock.exhibit(k,x-336,h+y,z-392,0,n)
 const name=(x,y,z,w,t,s)=>B(x,y,z,w,t,.09,sign(s,w,t,'#143c36','#efd196'))
 const covers=(x,z,w,d,y)=>ctx.coverBlock(x-336,z-392,w,d,h+y)
 // A black limestone border, brass rays and fractured terrazzo inlays.
 const p=paper(1024)
 p.fillStyle='#beaf8e';p.fillRect(0,0,1024,1024)
 for(let x=0;x<16;x++)for(let y=0;y<16;y++){
  p.fillStyle=(x+y)%2?'#b8ab94':'#c6bda8';p.fillRect(x*64,y*64,63,63)
 }
 for(let a of [7,26,121]){p.strokeStyle='#294137';p.lineWidth=a===26?16:6;p.strokeRect(a,a,1024-2*a,1024-2*a)}
 p.translate(512,512)
 for(let j=0;j<32;j++){
  p.rotate(pi/16);p.fillStyle=j%2?'#87643e':'#254039';p.beginPath();p.moveTo(-26,-109);p.lineTo(0,j%2?-203:-354);p.lineTo(26,-109);p.fill()
 }
 for(let d of [94,125,232,241,358]){p.beginPath();p.arc(0,0,d,0,2*pi);p.stroke()}
 for(let j=0;j<32000;j++){p.fillStyle=r()<.5?'#23170225':'#ffead026';p.fillRect(r()*1024-512,r()*1024-512,2,2)}
 const floorMat=new T.MeshStandardMaterial({map:texture(p,8),roughness:.52});
 if(ctx.noise)floorMat.onBeforeCompile=sh=>{
  sh.uniforms.tNoise={value:ctx.noise};
  sh.vertexShader='varying vec3 tPos;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\ntPos=(modelMatrix*vec4(transformed,1.)).xyz;');
  sh.fragmentShader='varying vec3 tPos;uniform sampler2D tNoise;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec4 tA=texture2D(tNoise,tPos.xz*.09),tB=texture2D(tNoise,tPos.xz*.34);
   float tMoss=smoothstep(.54,.76,tA.g*.48+tB.r*.32+tA.r*.20);
   float tDamp=smoothstep(.46,.78,tA.b*.6+tB.g*.4);
   diffuseColor.rgb*=clamp(1.04-.26*tDamp+(tB.b-.5)*.20,.45,1.16);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.07,.024)*(.68+tB.g*.55),tMoss*.74);
  `).replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+tMoss*.32-tDamp*.28,.22,.96);
  `);
 };
 const floor=new T.Mesh(new T.PlaneGeometry(19,19),floorMat)
 floor.rotation.x=-pi/2;floor.position.set(-336,h+.026,-407);floor.receiveShadow=true;scene.add(floor)
 B(0,.01,-15.8,50,.02,20.9,stone)
 const film=paper(512),dust=seed(188)
 film.fillStyle='#bad0c7';film.fillRect(0,0,512,512)
 for(let i=0;i<3200;i++){
  const y=dust()*512
  film.fillStyle=dust()<.46?'#e4e6d44a':'#545f542f'
  film.fillRect(dust()*512,y,1+dust()*3,1+Math.pow(dust(),6)*64)
 }
 const pane=new T.MeshPhongMaterial({map:texture(film,4),color:0x9ab8ad,specular:0x849a96,shininess:47,opacity:.27,transparent:true,depthWrite:false,side:T.DoubleSide})
 pane.forceSinglePass=true
 const glazing=new T.Group();scene.add(glazing)
 const windowPane=(x,y,z,w,v,a=0)=>{
  const m=new T.Mesh(new T.PlaneGeometry(w,v),pane)
  m.position.set(x-336,h+y,z-392);m.rotation.y=a;glazing.add(m)
 }
 ctx.animate((t,dt,c)=>glazing.visible=Math.hypot(c.position.x+336,c.position.z+398,c.position.y-h)<200)
 for(let d of [-1,1]){
  K(25*d,0,-16,1,13.2,21,stone)
  for(let x of [6,12,23]){
   let a=d*x
   for(let z of [-6,-19]){
    post(a,z,0,12.8,.56,jade);ctx.globalBlock(altitude,a-336,z-392,1.35,1.35,h,h+13)
    for(let b of [.18,.52,1,10.96,11.43,12.02])post(a,z,b,b+.16,b===.18?.88:.69,gold)
    for(let j=0;j<12;j++)post(a+.55*Math.sin(j*pi/6),z+.55*Math.cos(j*pi/6),1.17,10.91,.039,stone)
   }
  }
  const width=18.9,span=width/8
  K(15.45*d,0,-6,width,1.08,.61,jade)
  ctx.globalBlock(altitude,15.45*d-336,-398,width,.21,h+1.08,h+10.66)
  for(let j=0;j<=8;j++){
   const x=d*(6+j*span)
   B(x,5.86,-6,.152,9.78,.31,jade)
   B(x,5.86,-6.173,.049,9.74,.046,gold)
   if(j===8)continue
   const u=x+d*span*.5
   windowPane(u,2.77,-6,span-.056,3.44)
   if(j<1||j>6)windowPane(u,7.53,-6,span-.056,6.12)
  }
  for(let y of [1.08,4.52,10.48]){
   B(15.45*d,y,-6,width+.15,.19,.47,jade)
   B(15.45*d,y,-6.26,width,.058,.068,gold)
  }
  B(15.45*d,11.67,-6,width,.01+2.42,.58,stone)
  const radius=span*3,center=15.45*d
  for(let y of [4.52,10.48]){
   const slab=new T.Mesh(new T.CylinderGeometry(1,1,.28,32,1,false,-pi/2,pi),jade)
   slab.scale.set(radius,1,3.35);slab.position.set(center-336,h+y,-398);scene.add(slab)
  }
  for(let j=0;j<=16;j++){
   let a=pi*j/16,x=center+radius*Math.cos(a),z=-6+3.3*Math.sin(a)
   post(x,z,4.42,10.62,.107,jade)
   if(j===16)continue
   const b=pi*(j+1)/16,X=center+radius*Math.cos(b),Z=-6+3.3*Math.sin(b)
   const yaw=Math.atan2(Z-z,x-X),len=Math.hypot(X-x,Z-z)
   windowPane((x+X)/2,7.5,(z+Z)/2,len,5.97,yaw)
   for(let y of [4.55,7.53,10.49])R(x,y,z,X,y,Z,y===7.53?.063:.157,gold,10)
  }
  // stepped towers with wraparound balconies, recesses and rooftop winter gardens
  for(let j=0;j<(d<0?9:6);j++){
   const y=13.22+4.4*j,x=d*(14+Math.floor(j/3)),w=20-Math.floor(j/3)*3
   B(x,y+2.17,-16.21,w-.78,4.31,17.58,stone)
   for(let side of [-1,1]){
    for(let dy of [.26,4.06])B(x+side*(w*.5-.19),y+dy,-16,.38,.50,17.97,stone)
    for(let k=0;k<5;k++)B(x+side*(w*.5-.19),y+2.14,-8-k*4,.38,3.27,1.23,stone)
    B(x+side*(w*.5-.19),y+2.15,-7.12,.38,3.29,.57,stone)
   }
   B(x,y+2.16,-7.275,w-1.42,3.54,.046,glass)
   B(x,y+2.95,-7.161,w-1.4,.079,.297,sh)
   B(x,y+4.08,-7.16,w-.81,.405,.58,stone)
   for(let k=-3;k<=3;k++)B(x+k*w*.138,y+2.19,-7.039,.22,3.92,1.04,j%3?jade:gold)
   B(x,y+.14,-5.92,w+.5,.43,3.12,stone)
   B(x,y+.47,-4.47,w,.23,.22,jade)
   B(x,y+1.48,-4.47,w,.088,.096,gold)
   for(let k=-6;k<=6;k++)B(x+k*w*.08,y+1.01,-4.47,.049,.89,.053,sh)
   if(j===2||j===5)for(let k=0;k<9;k++){
    const u=x-w*.36+k*.44,l=randLen()
    B(u,y+1.2-l/2,-4.28,.37,l,.36,green)
   }
   for(let k=0;k<4;k++)B(x+d*(w*.5-.256),y+2.134,-10-k*4,.044,3.26,2.8,glass)
   B(x,y+4.35,-16,w+.62,.24,18.48,jade)
  }
 }
 function randLen(){return r()*4+.9}
 K(0,0,-26,50,13,.75,oak)
 for(let j=-10;j<=10;j++){
  B(j*2.3,6.42,-25.5,2.21,12.19,.25,jade)
  B(j*2.3,6.4,-25.28,.071,11.81,.16,gold)
 }
 B(0,12.9,-15.86,51.57,.72,22.09,stone);covers(0,-15.86,51.57,22.09,13.26)
 for(let j=0;j<3;j++)B(0,10.92+j*.32,-5.72,50+j*.5,.23,.75,j===1?gold:jade)
 B(0,7.74,-4.55,13.2,.35,5.71,jade);name(0,7.09,-1.62,10.6,1.25,'云  汀  公  馆　·　1928')
 for(let j=-5;j<=5;j++)B(j,7.5,-4.5,.064,.13,5.69,gold)
 for(let d of [-1,1]){
  R(4*d,7.16,-1.69,4*d,7.66,-1.69,.06,gold)
  for(let k=0;k<3;k++){
   B(0,12.41-k*.13,-13+(6-k*.45)*d,21-k,.15,.25,gold)
   B((10-k*.48)*d,12.39-k*.13,-13,.25,.15,12-k,gold)
  }
  for(let j=0;j<6;j++)for(let k=0;k<4;k++){
   let a=(5.4+j*.48)*d
   B(a,1.61+k*.51,-25.13,.46,.49,.35,oak);B(a,1.65+k*.51,-24.94,.21,.075,.05,gold)
  }
  for(let x of [-9,9]){
   post(x,-15+5*d,0,.92,.6,jade);post(x,-15+5*d,.9,1.03,.68,gold)
   for(let k=0;k<22;k++){
    const a=pi*k/11,f=r()*1.41
    R(x,1,-15+d*5,x+Math.cos(a)*f,1.76+r()*1.9,-15+d*5+Math.sin(a)*f,.21,green,5,.008)
   }
  }
 }
 // Open grand stair, mezzanine over the concierge desk.
 for(let j=0;j<30;j++){
  let y=(j+1)*.19,z=-8.2-j*.411
  K(-17.5,0,z,5.84,y,.411,stone);B(-17.5,y+.015,z,3.26,.03,.407,velvet)
  if(j%2===0)for(let s of [-1,1])post(-17.5+s*2.8,z,y,y+1.04,.042,gold)
 }
 for(let s of [-1,1]){
  let x=-17.5+s*2.8
  R(x,1.24,-8.2,x,6.77,-20.3,.082,oak)
  ctx.globalBlock(altitude,x-336,-406,.11,12.4,h,h+6.6)
 }
 K(0,5.22,-22.94,49,.48,5.65,stone)
 K(5,5.7,-20.2,38,.85,.18,jade);B(5,6.66,-20.2,38,.13,.21,gold)
 K(-22.68,5.7,-20.2,3.7,1,.19,jade)
 for(let j=0;j<6;j++){
  const a=-10+j*6
  B(a,7.66,-25.06,4.37,3.67,.26,oak)
  for(let k=0;k<4;k++){B(a,6.09+k*.82,-24.76,4.36,.1,.56,oak)
   for(let m=-2;m<=2;m++)if(r()>.22)item('book',a+m*.73,6.14+k*.82,-24.76,1.29)}
 }
 name(1,9.91,-25,7.6,.91,'会 员 阅 览 室')
 K(0,0,-22.24,10.53,1.17,1.58,jade);B(0,1.21,-22.24,10.81,.13,1.75,stone)
 for(let j=-6;j<=6;j++)B(j*.8,.58,-21.41,.054,1.1,.08,gold)
 for(let [j,key]of ['case','radio','lamp','bill','glasses','clock','bag'].entries())item(key,j*1.35-4,1.28,-22.17,1.71)
 name(0,3.23,-25,7.81,.72,'礼 宾 处　/　行 李 寄 存')
 leaf(ctx,-333.2,h+1.69,-413.53,0,['云汀公馆','每户一桶','2026.06.14','值班经理　顾','下午把门前的喷泉关了。水车倒了三趟，池沿上的铜鱼才没过尾巴。\n\n请把套房的银冰桶全拿下来。给后楼打扫客房的六个人也要留，别照着住户名册发。'],.64)
 ctx.scraps.at(-1).y-=altitude(-413.53,-333.2);ctx.scraps.at(-1).floor=h
 for(let x of [0,17.4]){
  post(x,-13,10.8,12.65,.081,gold)
  for(let k=0;k<3;k++){
   let y=10.63-k*.71,w=2.06-.54*k
   post(x,-13,y,y+.15,w,gold)
   for(let j=0;j<22;j++){
    const a=pi*j/11
    post(x+w*Math.sin(a),-13+w*Math.cos(a),y-r()*.62-.23,y,.046,stone)
   }
  }
 }
 for(let z of [-16,-10]){
  const d=z===-16?-1:1
  K(16.8,0,z,6.48,.65,1.48,oak)
  B(16.8,1.12,z+d*.68,6.51,.91,.34,velvet)
  for(let i=-1;i<=1;i++)B(16.8+i*2.09,.77,z,2.04,.27,1.23,velvet)
 }
 K(16.8,0,-13,3.46,.56,1.42,jade)
 item('pot',16.8,.56,-13,1.36);item('cup',15.74,.56,-13,1.18)
 // Old fountain and a colonnaded dining terrace.
 const x=16,z=16
 post(x,z,0,.54,8.52,stone)
 ctx.globalBlock(altitude,x-336,z-392,15.4,15.4,h,h+.55)
 water(x-336,h+.67,z-392,16.3,16.3,true)
 for(let i=0;i<48;i++){
  const a=pi*i/24,u=x+8.28*Math.sin(a),v=z+8.28*Math.cos(a)
  B(u,.67,v,1.1,.39,.45,jade,a)
  ctx.globalBlock(altitude,u-336,v-392,1,.51,h,h+.85)
 }
 post(x,z,.51,3.04,.57,gold);R(x,3,z,x,3.6,z,.43,stone,36,3.01)
 post(x,z,3.6,5.31,.24,gold);R(x,5.24,z,x,5.59,z,.25,stone,28,1.5)
 for(let j=0;j<12;j++){
  let a=j*pi/6
  post(-16+9*Math.sin(a),16+9*Math.cos(a),0,5.7,.26,stone)
  ctx.globalBlock(altitude,-352+9*Math.sin(a),-376+9*Math.cos(a),.58,.58,h,h+5.7)
 }
 post(-16,16,5.7,6.07,9.88,jade);covers(-16,16,15,15,6.1)
 R(-16,6.07,16,-16,9,16,9.9,jade,36,2)
 for(let a of [-19,-13])for(let b of [13,19]){
  post(a,b,0,.89,.21,oak);post(a,b,.89,1,1.71,stone)
  ctx.globalBlock(altitude,a-336,b-392,2.97,2.97,h,h+1)
  for(let i=0;i<4;i++){const u=Math.sin(i*pi/2),v=Math.cos(i*pi/2)
   K(a+2.25*u,0,b+2.25*v,.71,.58,.64,oak)
   item('tea',a+1.15*u,1,b+1.15*v,1.27)}
  item('kettle',a,1,b,1.8)
 }
}

