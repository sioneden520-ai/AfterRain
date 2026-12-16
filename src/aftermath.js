import {seed,paper,texture} from './core.js'
import {pavement} from './nature.js'
export function aftermath(ctx){
 const {scene,T,mat,box,rod,block,wild,occupied}=ctx,r=seed(32679),R=(a,b)=>a+(b-a)*r(),PI=Math.PI;
 const wall=mat(0xb7af9e,'concrete'),lime=mat(0xd0c3a9,'concrete'),tar=mat(0x474947,'concrete'),iron=mat(0x4a3e34,'rust'),red=mat(0xad5335,'rust'),moss=mat(0x555634,'moss'),wood=mat(0x665342,'wood'),win=mat(0x243133,'concrete');
 // Broken upper halves of shear-wall buildings. The surviving slabs have moved together.
 function collapse(X,Y,Z,angle,length,face=1){
 const c=Math.cos(angle),s=Math.sin(angle);
 const pt=(u,h,z)=>[X+face*(u*c-h*s),Y+u*s+h*c,Z+z];
 const B=(u,h,z,w,t,d,m,yaw=0,roll=0)=>box(...pt(u,h,z),w,t,d,m,yaw,0,face*(angle+roll));
 const bar=(u,h,z,U,H,V,w,m)=>rod(...pt(u,h,z),...pt(U,H,V),w,m,5);
 for(let j=0;j<length;j++){
  const u=j*3.47,broken=j<2||j===length-1;
  for(let k=0;k<4;k++){
   let z=k*3.15-4.72,t=R(.38,.93),v=R(.24,.56),L=broken?R(3.6,10.7):R(9.7,11.8);
   B(u,.1+L*.5,z,v,L,3.11,k%2?wall:lime);
   B(u+1.68,.54,z,3.42,t,2.95,k%2?tar:iron);
   if(k===1||k===2)B(u+1.69,5.4,z,3.3,9.7,.28,tar);
   for(let h of [1,5.4,10.24]){
    if(broken&&r()<.32)continue;
    B(u+1.73,h,z+1.38,3.56,.44,.49,wall);
    B(u+1.71,h,z+1.44,3.52,.089,.51,iron)
   }
  }
  for(let k=0;k<5;k++){
   let h=k*2.15+.49;
   if(!broken&&r()<.46){
    B(u+1.72,h+.71,6.17,3.29,1.93,.155,win);
    B(u+1.77,h+1.64,6.28,3.38,.085,.11,iron);
    B(u+1.39,h+.74,6.28,.074,1.83,.091,iron)
   }else if(r()<.7){
    B(u+1.12,h,6.18,2.44,.19,.17,iron,.04,R(-.22,.19));
    for(let b=0;b<3;b++)bar(u+R(-.12,.15),h,6.12,u+R(.4,2.2),h-R(.2,1.03),R(6.08,6.64),.034,red)
   }
  }
  const [x,y,z]=pt(u,0,6.27);
  if(r()<.77)wild.vine(x,y+.77,z,R(1.7,Math.min(7.5,y*.36)),R(.82,2.59));
  if(!broken&&r()<.68){let p=pt(u,10.9,.2);wild.bush(p[0],p[2],R(1.24,2.8),p[1])}
  for(let k=0;k<8;k++){
   const h=R(-.22,.64),v=R(-5.86,5.68),t=R(.29,1.05);
   B(u+R(.19,3.3),h,v,t,R(.46,1.3),R(.25,.95),r()<.5?wall:tar,R(-.14,.11),R(-.3,.24));
   bar(u+.07,h,v,u+R(-.2,.61),h-R(.3,1.67),v+.12,.026,iron)
  }
  if(j%3===0){
   const curve=t=>[x+t*face*7.6,y+t*5-4.87*Math.sin(PI*t),z+.53*Math.sin(PI*t)];
   for(let k=0;k<12;k++)rod(...curve(k/12),...curve((k+1)/12),.048,iron,5)
  }
 }
 for(let k=0;k<7;k++){
 let h=R(.4,10.1),v=R(5.71,6.2);
 B(-.67,h,v,R(1.35,3.15),R(.38,1.33),.72,wall,.13,R(-.31,.24));
 for(let j=0;j<8;j++)bar(-1,h,v,-R(2,4.52),h-R(.14,1.37),v+R(-.12,.35),.026,iron)
 }
 }
 // Keep only the two downtown collapsed towers anchored onto real high-rise rooftops (remove the 4 floating slabs over low-rise roofs!).
 for(const [cx,cy,cz,ang,len,fc] of [[-16.24,17.42,-18.95,.524,14,1],[128,12.23,-79,.722,11,-1]]){
  collapse(cx,cy,cz,ang,len,fc);
 }
 // A mature trunk has split a car shell. Exposed roots have raised the asphalt unevenly.
 function root(x,z,ang,len,w){
  let y=pavement(x,z),dx=Math.sin(ang),dz=Math.cos(ang);
  const F=t=>[x+dx*t*len+dz*.23*Math.sin(t*7),y+.034+w*(3.52*(1-t)**7+.42*Math.cos(t*9)),z+dz*t*len-dx*.23*Math.sin(t*7)];
  for(let k=0;k<12;k++){
   let a=k/12,b=a+1/12;
   rod(...F(a),...F(b),w*(1-a*.97),wood,9,w*(1-b*.97));
   if(k%2===0&&k>2){let [u,h,v]=F(a);rod(u,h,v,u+R(-.77,.67),y-.03,v+R(-.65,.85),w*.25,wood,5,.008)}
  }
 }
 function grove(x,z,height){
 let y=pavement(x,z);wild.tree(x,z,height,y);
 for(let i=0;i<11;i++){
  let a=PI*2*i/11,l=R(1.2,3.81);root(x,z,a,l,R(.12,.394));
  let u=x+.34*Math.sin(a),v=z+.34*Math.cos(a);
  rod(u,y,v,x+R(-.33,.33),y+R(2.1,5),z+R(-.21,.2),R(.18,.31),wood,9,.059)
 }
 for(let k=0;k<19;k++){
  let a=k*2.4,t=R(.21,2.59),u=x+t*Math.sin(a),v=z+t*Math.cos(a);
  wild.grass(u,v,R(.6,1.6),pavement(u,v));
  box(u,y+.08,v,R(.17,.72),R(.11,.31),R(.1,.45),r()<.52?tar:moss,a,R(-.27,.33),R(-.32,.37))
 }
 }
 grove(-2.39,38.52,19.5);grove(6.44,21.13,16.3);
 for(let [x,z]of [[-13,44],[87,9],[113,49],[-63,-46],[-62,95],[138,-128],[262,66],[-235,106],[-301,-68],[191,-53],[124,152],[-14,-242],[-105,241],[75,421]]){
 if(!occupied(x,z,1.32))grove(x,z,R(14,22))
 }
 // Paint loss and water stains on the printed emergency notice.
 function notice(i){
 const g=paper(1024,608),b=['#802c1d','#2d3029','#264859','#345341'][i],f=['#dccca9','#d19c4f','#b4caca','#c4ceb5'][i];
 g.fillStyle=f;g.fillRect(0,0,1024,608);g.fillStyle=b;g.fillRect(0,0,1024,118);g.fillRect(0,499,1024,109);
 const text=(s,y,n,color)=>{g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.font='900 '+n+'px "Microsoft YaHei"';g.fillText(s,512,y,965)};
 text(['临 川 市　 /　紧 急 通 告','⚠    桥 梁 封 闭    ⚠','南岸客运   •   FERRY   04','✚    应 急 救 助 站'][i],60,52,f);
 text(['全 城 撤 离','此 路 已 断','末 班 轮 渡','临 时 避 难 所'][i],231,124,b);
 text(['末班车   23 : 40　 →','前方塌陷　请走上层','南岸码头　 19 : 45','饮水　 /　医疗　 /　登记'][i],415,70,'#282b24');
 text('2026 . 06 . 14',553,66,f);
 g.strokeStyle=b;g.lineWidth=7;g.strokeRect(12,9,1000,588);g.fillStyle=b;g.fillRect(34,334,956,6);
 for(let j=0;j<100;j++){
 let x=r()*1024,y=r()<.5?r()*87:608-r()*95,l=R(19,122),a=g.createRadialGradient(x,y,0,x,y,l);
 a.addColorStop(0,'#2a231c86');a.addColorStop(1,'#42322100');g.fillStyle=a;g.fillRect(x-l,y-l,l*2,l*2)}
 for(let j=0;j<37040;j++){
 let x=r()*1024,y=r()*608;g.fillStyle=r()<.6?'#1e120c46':'#e2cb983d';g.fillRect(x,y,1+r()*4,1+r()**22*59);
 if(j%91===0){g.fillStyle='#59442b88';let X=x<512?x*.12:1024-(1024-x)*.12;g.fillRect(X,y,R(2,27),R(4,23))}
 }
 return new T.MeshStandardMaterial({map:texture(g,8),roughness:.88,side:T.DoubleSide})
 }
 const panels=[0,1,2,3].map(notice);
 function post(x,z,a,id,w,h,lean){
 const c=Math.cos(a),s=Math.sin(a),H=w*.594,y=pavement(x,z);
 const m=new T.Mesh(new T.PlaneGeometry(w,H),panels[id]);
 m.position.set(x+s*.087,y+h,z+c*.087);m.rotation.set(0,a,lean,'YXZ');m.castShadow=m.receiveShadow=true;scene.add(m);
 box(x,y+h,z,w+.041,H+.051,.089,iron,a,0,lean);
 for(let k of [-1,1]){
 const u=x+c*w*.376*k-s*.11,v=z-s*w*.376*k-c*.11;
 box(u,y+h*.54,v,.081,h*1.08,.089,red,a);
 block(u,v,.115,.115,y,y+h*1.12);
 for(let p of [-1,1]){
 let A=k*w*.46*Math.cos(lean)-p*H*.43*Math.sin(lean),b=h+p*H*.43*Math.cos(lean)+k*w*.46*Math.sin(lean);
 rod(x+c*A,y+b,z-s*A,x+c*A+s*.072,y+b,z-s*A+c*.072,.024,iron,8)
 }
 }
 block(x,z,w,.135,y+h-H*.46,y+h+H*.48,a);
 wild.vine(x+w*.434*c+.072*s,y+h+H*.54,z-w*.434*s+.072*c,H*.61,.32,a)
 }
 post(6.33,35.63,-.429,0,3.13,1.6,-.089);
 post(-8.66,17.1,.145,1,2.77,1.47,.12);
 post(-69.51,-17.42,1.19,0,2.56,1.55,-.075);
 post(21.54,234.74,PI,2,3.62,1.8,.07);
 post(-415.28,-67.24,.16,3,3.44,1.65,-.049);
 post(-359,379.47,.03,3,3.18,1.65,.12);
 post(357,435.74,.22,0,3.06,1.76,-.151);
 post(45.1,-301,PI/2,1,2.77,1.57,.14);
}
