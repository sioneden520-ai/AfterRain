import {seed} from './core.js'
const pi=Math.PI;
export const topY=.16+4*21*.22;
export function landmarks(ctx){
 const {T,scene,mat,box,rod,block,wild,sign}=ctx;
 const r=seed(842),grey=mat(0x9c988b,'concrete'),chalk=mat(0xe4ddca,'concrete'),brown=mat(0x855941,'rust'),iron=mat(0x53463c,'rust'),rust=mat(0xac6537,'rust'),char=mat(0x363936,'rust'),green=mat(0x384128,'moss'),ochre=mat(0xe3aa45,'rust');
 const post=(x,z,y,h,w=.13,m=iron)=>rod(x,y,z,x,y+h,z,w,m,8);
 function slab(x,y,z,w,h,d,m,rot=0){box(x,y,z,w,h,d,m,rot);block(x,z,w,d,y-h/2,y+h/2,rot)}
 // Elevated suburban railway. The center span broke in two above the crossing.
 const Z=-3;const cable=mat(0x443b34,"rust");
 for(let side of [-1,1]){
 const near=side<0?4.7:11.5;
 for(let start=near;start<167;start+=18){
 const x=(start+9)*side,h=8.15+Math.sin(start*.086)*.24;
 box(x,h,Z,17.92,1.22,7.36,grey);box(x,h-.63,Z,17.93,.36,5.3,grey);box(x,h+.62,Z,17.95,.1,7.4,char);
 for(let a of [-1,1]){
 box(x,h+.77,Z+a*3.54,17.96,.4,.31,grey);
 box(x,h+1.49,Z+a*3.55,17.98,.088,.09,iron);
 box(x,h+1.15,Z+a*3.55,17.98,.042,.04,brown);
 for(let j=0;j<12;j++){box(x+j*1.5-8.8,h+1.12,Z+a*3.55,.085,.89,.09,iron);
 if(r()<.73)wild.vine(x+j*1.5-8.85,h+1.4,Z+a*3.78,1+r()**2*5.4,.74+r()*1.45,a<0?pi:0)}
 for(let rail of [1.01,2.52])box(x,h+.83,Z+a*rail,17.99,.18,.1,brown);
 for(let j=0;j<7;j++)wild.bush(x+r()*17-8,Z+3.1*a,1.05+r()*1.3,h+.8);
 }
 
 for(let j=0;j<4;j++)box(x,h-.616,Z+j*1.72-2.58,17.92,.337,.49,grey);
 const px=side*(start+5);
 slab(px,(h-.8)*.5,Z,1.85,h-.8,2.3,grey);
 ctx.chamfer(px,h-1.17,Z,2.64,.72,6.6,grey,0,0,0,.09);
 ctx.chamfer(px,.42,Z,2.24,.84,2.68,char,0,0,0,.08);
 for(let a of [-1,1]){
 rod(px,h-3.6,Z+a*.73,px,h-1.5,Z+a*2.7,.64,grey,5,.88);
 
 for(let j=0;j<4;j++)box(px,1.67+j*1.36,Z+a*1.159,1.86,.023,.02,iron);
 let dx=px+.638,dz=Z+a*1.285;
 rod(dx,.002,dz,dx,h-2.37,dz,.085,cable,11);
 rod(dx,h-2.37,dz,dx,h-1.44,dz+a*.94,.085,cable,11);
 for(let j=0;j<4;j++)rod(dx,.46+j*1.45,dz,dx,.54+j*1.45,dz,.106,iron,10);
 wild.vine(px+a*.9,h-1.2,Z+1.19,6,1.3);wild.bush(px+1,Z+1.4,1.35);
 for(let j=0;j<5;j++)box(px+(j-2)*.34,.86,Z+a*1.161,.17,1.06,.029,j%2?char:ochre,0,0,-.31)
 }
 let cx=x+side*7;post(cx,Z-3,h+.9,5.1,.089);box(cx,h+5.73,Z,.08,.105,6.3,iron);rod(cx,h+4.3,Z-3,cx,h+5.76,Z-1.2,.046,iron);
 if(start>near){let last=cx-18*side;for(let i=0;i<8;i++){let p=i/8,q=(i+1)/8;rod(last+side*18*p,h+5.5-Math.sin(p*pi)*.47,Z,last+side*18*q,h+5.5-Math.sin(q*pi)*.47,Z,.024,char,5)}}
 }
 for(let i=0;i<55;i++){
 let z=Z+r()*7-3.5,l=.28+r()**2*2.3,k=side*near;
 box(k-side*l*.36,8.35-r()*.4,z,l,.21+r()*.62,.19+r()*.39,grey,0,r()*.57,r()*.4-.2);
 rod(k,8.21,z,k-side*(1+r()*2.2),7.92-r()*1.88,z+r()*.41,.023,brown,5)
 }
 }
 const trainBody=mat(0xc9c8b3,'rust'),teal=mat(0x477370,'rust'),windowMat=mat(0x43666c,'glass');
 for(let i=0;i<3;i++){
 const x=-15.82-i*16.36,y=9.4+Math.sin((15.82+i*16.36)*.086)*.24,z=Z+1.79;
 ctx.chamfer(x,y,z,16.08,.57,2.87,char,0,0,0,.06);ctx.chamfer(x,y+1,z,16.07,1.43,2.93,trainBody,0,0,0,.07);
 ctx.chamfer(x,y+3.19,z,16.07,.59,2.94,trainBody,0,0,0,.11);ctx.chamfer(x,y+3.54,z,15.82,.2,2.46,grey,0,0,0,.08);
 // Wheel bogies under each carriage + accordion inter-car gangway + roof pantograph on lead car.
 for(let bx of [-5.2,5.2]){
  box(x+bx,y-.34,z,2.4,.34,2.28,iron);
  for(let wx of [-.75,.75])for(let wz of [-1.02,1.02])rod(x+bx+wx,y-.44,z+wz-.08,x+bx+wx,y-.44,z+wz+.08,.34,char,10);
 }
 if(i<2){
  ctx.chamfer(x-8.18,y+1.72,z,.52,2.56,2.14,char,0,0,0,.05);
  box(x-8.18,y+.18,z,.64,.24,.58,iron);
 }
 if(i===0){
  // Folded diamond pantograph frame on the lead car roof.
  const px=x+2.6,py=y+3.74;
  box(px,py,z,1.8,.12,1.3,iron);
  for(let s of [-1,1]){
   rod(px-.7,py+.06,z+s*.45,px+.5,py+1.15,z+s*.28,.032,rust,6);
   rod(px+.5,py+1.15,z+s*.28,px-.2,py+2.05,z+s*.36,.028,rust,6);
  }
  rod(px-.2,py+2.05,z-.78,px-.2,py+2.05,z+.78,.045,iron,6);
 }
 for(let a of [-1,1]){
 box(x,y+1.47,z+a*1.482,16.08,.43,.045,teal);
 box(x,y+.67,z+a*1.491,16.08,.035,.038,brown);
 for(let j=0;j<=12;j++){
 let xx=x-7.86+1.31*j;
 box(xx,y+2.28,z+a*1.41,.2,1.41,.13,trainBody);
 if(j<12&&r()<.65&&j!==2&&j!==9)box(xx+.65,y+2.29,z+a*1.394,1.12,1.17,.014,mat(0x43666c,'pane'));
 if(j===2||j===9){box(xx+.66,y+1.73,z+a*1.49,1.29,2.76,.08,teal);for(let dx of [.34,.98])box(xx+dx,y+2.19,z+a*1.54,.48,1.17,.052,windowMat)}
 if(r()<.47)wild.vine(xx,y+3.57,z+a*1.62,1+r()*3.9,.61+r());
 }
 box(x+a*8.01,y+2.21,z,.12,1.44,2.82,mat(0x43666c,'pane'));
 box(x+a*8.06,y+1.03,z,.19,1.13,2.89,teal);
 for(let j of [-1,1])box(x+a*8.18,y+1.18,z+j,.06,.24,.43,grey);
 }
 for(let j=0;j<5;j++){
 const xx=x-6.4+j*3.1;
 box(xx,y+3.719,z,1.64,.334,1.82,grey);
 for(let k=0;k<8;k++)box(xx-.7+k*.19,y+3.907,z,.112,.051,1.47,iron);
 }
 for(let j=0;j<13;j++)wild.bush(x+r()*15-7,z+r()*2-1,.85+r(),y+3.55);
 }
 box(-10.2,8.23,.794,7.1,1.07,.1,sign('临 川 轨 道 交 通    02',7.1,1.07,'#364c49','#cbcdc1'));
 // Broadcast mast and four switchback flights.
 const X=-28,C=-84;
 const metal=mat(0x857869,'rust'),red=mat(0xae4928,'rust');
 for(let i of [-1,1])for(let j of [-1,1]){
 let x=X+i*3.72,z=C+j*7.3;
 slab(x,.68,z,1.59,1.31,1.69,grey);slab(x,topY/2,z,.33,topY,.33,rust);
 for(let n=0;n<4;n++){
 let b=.16+n*4.62;
 box(x,b+4.36,C,.36,.41,14.9,iron);
 rod(x,b,z,x,b+4.6,C,.105,iron);rod(x,b+4.6,z,x,b,C,.071,metal);
 }
 wild.vine(x,topY+1,z+.13,5+r()*12,1.24);
 }
 for(let i=0;i<4;i++){
 let a=i%2?-1:1,base=.16+i*4.62,xx=X+a*1.55;
 for(let j=0;j<21;j++){
 let z=C+a*(4.4-.44*j),y=base+.22*(j+1);
 slab(xx,y-.117,z,2.93,.234,.44,metal);
 box(xx,y+.008,z+.174*a,2.89,.018,.062,j%5===0?ochre:grey)
 }
 for(let s of [-1,1]){
 let x=xx+s*1.44;
 for(let j=0;j<=21;j+=3){let z=C+(4.62-j*.44)*a,y=base+.22*j;post(x,z,y,1.17,.044,ochre)}
 rod(x,base+1.17,C+a*4.62,x,base+5.79,C-a*4.62,.056,ochre);
 rod(x,base+.69,C+a*4.62,x,base+5.31,C-a*4.62,.032,iron);
 rod(x,base-.17,C+a*4.62,x,base+4.45,C-a*4.62,.15,iron,4);
 for(let j=0;j<7;j++)block(x,C+a*(3.96-1.32*j),.085,1.32,base+j*.66,base+j*.66+1.47);
 }
 const y=base+4.62,z=C-6.02*a;
 if(i<3)slab(X,y-.17,z,7.45,.34,2.8,grey);
 else {slab(X,y-.185,C+6.78,12.4,.37,4.32,grey);
 for(let j=-6;j<=6;j+=2)box(X+j,y+.009,C+6.9,.024,.016,3.8,metal);
 }
 const width=i===3?12.4:7.45,back=i===3?C+8.94:C-7.4*a;
 function fence(x1,z1,x2,z2){
 for(let f of [.48,1.09])rod(x1,y+f,z1,x2,y+f,z2,.045,f>1?ochre:iron);
 let n=Math.ceil(Math.hypot(x1-x2,z1-z2)/1.4);
 for(let j=0;j<=n;j++)post(x1+(x2-x1)*j/n,z1+(z2-z1)*j/n,y,1.11,.041,iron);
 block((x1+x2)*.5,(z1+z2)*.5,Math.abs(x1-x2)+.09,Math.abs(z1-z2)+.09,y,y+1.1)
 }
 fence(X-width/2,back,X+width/2,back);
 for(let s of [-1,1])if(i!==3||s!==1)fence(X+s*width/2,back,X+s*width/2,C-a*4.62);
 if(i===3){fence(X-6.2,C+4.62,X-3.03,C+4.62);fence(X,C+4.62,X+6.2,C+4.62)}
 else {box(X,y+.67,back-a*.015,1.69,.71,.094,sign('0'+(i+2)+' F    '+('←'),1.69,.71,'#29413e','#eae6d3'),a<0?pi:0)}
 }
 for(const i of [-1,1])for(let j of [-1,1]){
 let x=X+i*1.93,z=C-5.73+j*1.88;
 for(let k=0;k<8;k++){
 let y=topY+k*3.8,a=1-k*.095,b=a-.095,m=k%2?chalk:red;
 let tx=X+(x-X)*a,tz=C-5.73+j*1.88*a,ux=X+(x-X)*b,uz=C-5.73+j*1.88*b;
 rod(tx,y,tz,ux,y+3.8,uz,.127,m);
 rod(tx,y,tz,2*X-ux,y+3.8,uz,.066,m);rod(tx,y,tz,ux,y+3.8,2*(C-5.73)-uz,.066,m);rod(tx,y,tz,2*X-tx,y,tz,.072,m)
 }}
 box(X,topY-.29,C-5.73,7.63,.67,4.23,grey);
 post(X,C-5.73,topY+30.1,7.89,.115,chalk);
 for(let j=0;j<4;j++){let y=topY+8+j*4.1;rod(X+1,y,C-5.73,X+2.26,y,C-5.73,.6,chalk,18,.97);rod(X+2.3,y,C-5.73,X+2.35,y,C-5.73,.95,metal,18)}
 box(X,5.24,C+7.61,7.22,1.15,.22,sign('临川广播台    FM  93.7',7.22,1.15,'#283d39','#ebdfb9'));
 box(X+1.5,2.85,C+5.62,2.58,.65,.14,sign('登 塔    ↑',2.58,.65,'#8f5827','#fffae2'));
 // Memorial court, an eroded stone ring with lines of missing names.
 const mx=84,mz=28;
 for(let j=0;j<33;j++){
 let a=pi*2*j/33,x=mx+Math.sin(a)*8.8,z=mz+Math.cos(a)*8.8,h=1.6+Math.sin(a*3)*1.3+r()*1.8;
 if(j%8<2)continue;
 slab(x,.16+h/2,z,1.41,h,.83,j%3?grey:char,a);box(x,.15+h,z,1.44,.07,.87,brown,a);
 if(r()<.65)wild.vine(x,h+.12,z+.47,h*.81,.82,a)
 }
 for(let j=0;j<3;j++){
 let g=new T.TorusGeometry(3+j*.26,.108,8,66,pi*(1.63+j*.16)),m=new T.Mesh(g,j===1?rust:green);
 m.position.set(mx,3.78,mz-2.8);m.rotation.set(0,.27+j*.59,.39+j*.82);m.castShadow=true;scene.add(m)
 }
 slab(mx,.51,mz-2.8,4.6,.76,2.65,char);
 box(mx,.55,mz-1.44,3.39,.51,.1,sign('临 川 纪 念 广 场',3.39,.51,'#343c37','#dcd6bc'));
 // Reeds, the drowned path and a wooden footbridge.
 let pond=mat(0x354e45,'moss');
 rod(28,.158,84,28,.172,84,10.8,pond,48);
 for(let j=0;j<72;j++){
 let x=14+j*.395,z=84;
 ctx.chamfer(x,.34,z,.381,.294,2.81,j%4?mat(0xa28868,'wood'):brown,0,0,(r()-.5)*.032,.025);
 if(j%5===0)for(let s of [-1,1]){
  const ph=.56+r()*.47;post(x,z+s*1.32,.16,ph,.085,brown);
  if(j%15===0&&s===1){ctx.chamfer(x,.16+ph+.12,z+s*1.32,.2,.24,.2,ochre,0,0,0,.03);ctx.chamfer(x,.16+ph+.26,z+s*1.32,.26,.06,.26,char,0,0,0,.02)}
 }
 }
 // Natural granite boulders ringing the pond shore.
 {const bR=seed(19842);for(let j=0;j<28;j++){
  const a=j*pi*2/28+bR()*.15;if(Math.abs(Math.cos(a))<.24)continue;
  const dist=10.6+bR()*1.2,bx=28+Math.sin(a)*dist,bz=84+Math.cos(a)*dist,sz=.48+bR()*.72;
  ctx.chamfer(bx,.16+sz*.26,bz,sz*1.35,sz*.62,sz*.95,j%3?grey:char,bR()*pi,bR()*.2-.1,bR()*.2-.1,sz*.18);
 }}
 block(28,84,28.5,2.82,.16,.49);
 for(let j=0;j<136;j++){
 let a=r()*2*pi;if(Math.abs(Math.cos(a))<.2)continue;
 let x=28+Math.sin(a)*(9+r()*2.6),z=84+Math.cos(a)*(9+r()*2.6);
 wild.grass(x,z,1.4+r()*2,.16);
 if(j%3===0){post(x,z,.16,1.43,.017,green);post(x,z,1.39,.35,.046,brown)}
 }
 for(let [x,z]of [[84,28],[28,84],[-28,-84]])for(let j=0;j<16;j++){
 let a=r()*2*pi,u=x+Math.sin(a)*14,v=z+Math.cos(a)*14;
 if(Math.abs(u-x)<5||Math.abs(v-z)<3||ctx.occupied(u,v,1.55))continue;
 wild.tree(u,v,6+r()*10,.16);wild.bush(u-.43,v+.53,2.28,.16)
 }
}
