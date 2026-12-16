import {displayBay} from './displayBay.js'
import {seed,paper,texture} from './core.js'
import {altitude} from './relief.js'
export function northRail(ctx){
 const {box:B,rod:R,mat,sign,T,scene}=ctx,rand=seed(962),L=125.13,H=L+24,pi=Math.PI
 const limestone=mat(0xc5bda2,'concrete'),grey=mat(0x807d72,'concrete'),deep=mat(0x514f48,'concrete'),iron=mat(0x373c3c,'rust'),rust=mat(0x904930,'rust'),marine=mat(0x37716b,'rust'),brass=mat(0xd0a150,'rust'),timber=mat(0x77523a,'wood'),pane=mat(0x476b75,'glass'),moss=mat(0x707348,'moss')
 const K=(x,y,z,w,h,d,m)=>{B(x,y+h/2,z,w,h,d,m);ctx.globalBlock(altitude,x,z,w,d,y,y+h)}
 const base=(x,z,w,d,y,depth=2.5)=>{K(x,y-depth,z,w,depth,d,grey);ctx.coverBlock(x,z,w,d,y)}
 const title=(x,y,z,w,h,s,col='#264746',a=0)=>B(x,y,z,w,h,.12,sign(s,w,h,col,'#f3e7c7'),a)
 const obj=(key,x,y,z,k=1,a=0)=>ctx.stock.exhibit(key,x,y,z,a,k)
 const line=(x,y,z,a,b,c,r=.073,m=iron,n=6)=>R(x,y,z,a,b,c,r,m,n)
 const route=ctx.northRail=[],axes=[-264,56,264]
 function rail(x,z,u,v,y){
  const w=Math.abs(u-x),d=Math.abs(z-v),l=w+d
  if(l<.05)return
  K((x+u)/2,y,(z+v)/2,w||.28,.61,d||.28,deep)
  line(x,y+1.23,z,u,y+1.23,v,.067,brass)
  const n=Math.ceil(l/4)
  for(let i=0;i<n;i++)B(x+(u-x)*(i+.5)/n,y+.88,z+(v-z)*(i+.5)/n,.096,.68,.096,iron)
 }
 // A deep ribbed inhabited base, with bays cut out between its main load paths.
 function mass(x,z,w,d,top,floors,skin,step=0){
  let h=floors*4.25,Y=top-h
  B(x,Y+h/2,z,w-.96,h,d-.96,skin)
   for(const u of [-1,1])for(const v of [-1,1])B(x+u*(w/2-.224),Y+h/2,z+v*(d/2-.224),.56,h-.018,.56,skin)
   for(let j=0;j<floors;j++){
    const y=Y+j*4.25
    B(x,y+.462,z,w,.924,d,skin)
    B(x,y+3.827,z,w-.015,.846,d-.012,skin)
   }
  for(let s of [-1,1]){
   const f=z+s*(d/2+.11),a=x+s*(w/2+.11)
   for(let j=0;j<floors;j++){
    const y=Y+j*4.25
    B(x,y+2.165,f-s*.386,w-.81,2.50,.041,pane);B(a-s*.386,y+2.165,z,.041,2.50,d-.81,pane)
     B(x,y+.941,f-s*.16,w-.73,.095,.69,iron)
     B(a-s*.16,y+.941,z,.69,.095,d-.745,iron)
    if((j+step)%3===0){
     B(x,y+.58,f,w+1,.65,1.53,deep);B(a,y+.58,z,1.54,.65,d+.98,deep)
    }
   }
   for(let k=0;k<Math.floor(w/4);k++)B(x-w/2+2+k*4,Y+h*.5,f,.52,h+.14,.97,skin)
   for(let k=0;k<Math.floor(d/4);k++)B(a,Y+h*.5,z-d/2+2+k*4,.97,h+.14,.52,skin)
  }
  B(x,top+.24,z,w+1.52,.62,d+1.56,deep)
 }
 function pier(x,z,w,d,y){
  let f=altitude(z,x)
  if(z< -604)ctx.globalBlock(altitude,x,z,w+1.12,d+1.12,f-1,y)
  B(x,(y+f-58)/2,z,w,y-f+58,d,deep)
  if(z< -607&&w>=10){
   for(let dir of [-1,1]){
    for(let j=0;j<3;j++){
     let u=x+dir*(w/2+.63),v=z+(j-1)*dir*2.3
     line(u,f,v,u,Math.min(f+38,y),v,.39,j?iron:rust,10)
    }
    B(x,f+4.9,z+dir*(d/2+.66),w,.51,1.82,grey)
   }
  }
  for(let t=y-7;t>f-24;t-=19)B(x,t,z,w+1.2,1.37,d+1.2,grey)
  for(let a of [-1,1])for(let b of [-1,1])B(x+a*w*.49,(y+f-55)/2,z+b*d*.49,1.35,y-f+55,1.35,grey)
 }
 // Junctions, with uninterrupted corners between the decks and stair landings.
 for(let x of axes)for(let [z,y]of [[-596,L],[-858,H]]){
  const c=x===56,half=c?34:24
  base(x,z,half*2,half*2,y,4.2);pier(x,z,half*1.41,half*1.45,y-4.1)
  mass(x,z,half*1.81,half*1.82,y-5,13,grey)
  for(let d of [-1,1]){
   const end=x+d*half,f=z+d*half
   if(!c&&d*x>0)rail(end,z-half,end,z+half,y)
   else for(let s of [-1,1])rail(end,z+s*8,end,z+s*half,y)
   const open=z===-596?d===-1||c:d===1
   if(!open)rail(x-half,f,x+half,f,y)
   else for(let s of [-1,1])rail(x+s*(c&&z===-596&&d===1?9:8),f,x+s*half,f,y)
  }
 }
 function street(a,b,z,y){
  route.push([a,z,b,z])
  let start=a+(a===56?34:24),end=b-(b===56?34:24),span=end-start
  base((start+end)/2,z,span,16,y)
  for(let s of [-1,1]){
   if(z===-858&&s===1){
    const u=a<0?-152:174
    rail(start,z+7.85,u-3,z+7.85,y);rail(u+3,z+7.85,end,z+7.85,y)
    base(u,-848.93,6,2.14,y)
    for(let d of [-1,1]){
     base(u+d*2.43,-844.86,1.14,6,y)
     rail(u+d*2.87,-850,u+d*2.87,-841.86,y)
    }
    base(u,-846.86,3.72,2,y)
    base(u,-842,3.72,.28,y)
    rail(u-2.8,-841.96,u+2.8,-841.96,y)
    title(u,y+3.06,-847,5.19,.67,'↓　北区地面　／　升降机','#77422e',pi)
   }else rail(start,z+s*7.85,end,z+s*7.85,y)
   line(start,y-3.8,z+s*7.63,end,y-3.8,z+s*7.63,.88,s===1?rust:marine,12)
   for(let u=start+6;u<end;u+=12){
    line(u,y-3.8,z+s*7.63,u+.27,y-3.8,z+s*7.63,.99,iron,12)
    B(u,y+.02,z+s*3.1,8,.04,.12,limestone)
   }
  }
  for(let u=start+20;u<end-10;u+=42){
   pier(u,z,9,10,y-2.5)
   for(let d of [-1,1])line(u,y-20,z,u+17*d,y-3,z,1.45,grey)
   if(z===-596&&a<0){
    for(let d of [-1,1])K(u,y,z+6.6*d,.56,7,.6,marine)
    B(u,y+7,z,.72,.68,15.8,marine)
    for(let i=0;i<5;i++)line(u,y+6.2,z-6+i*3,u,y+4.6,z-6+i*3,.05)
    B(u,y+4.58,z,.49,.21,13.2,brass)
   }else if(z===-596){
    for(let d of [-1,1]){
     K(u,y,z+6*d,5,1.21,2.37,deep)
     for(let j=-1;j<=1;j++)line(u+1.4*j,y+1.2,z+6*d,u+1.4*j,y+2.86,z+6*d,.41,rust,12)
    }
   }else{
    K(u,y,z-6.75,.22,6.51,.22,iron)
    for(let j=0;j<4;j++)B(u,y+6-j*.72,z-6.75,2.2+j*.64,.09,.11,brass)
   }
  }
 }
 for(let [z,y]of [[-596,L],[-858,H]]){street(-264,56,z,y);street(56,264,z,y)}
 route.push([56,-392,56,-596])
 base(56,-488.5,18,147,L)
 for(let s of [-1,1]){
  rail(56+s*8.85,-415,56+s*8.85,-562,L)
  for(let j=0;j<3;j++)line(56+s*(8.4+j*.41),L-3.46-j*.81,-415,56+s*(8.4+j*.41),L-3.46-j*.81,-562,.43,j===2?rust:iron,12)
 }
 for(let z=-435;z> -557;z-=31){
  if(z< -522)pier(56,z,12,10,L-2.54)
  else B(56,L-9,z,13,13,5,deep)
  for(let s of [-1,1]){
   const x=56+s*7.43
   K(x,L,z,.53,10,.64,marine)
   line(x,L+6,z,56+s*4,L+10,z,.26,marine)
   B(x,L+4,z,1.11,.45,1.23,grey)
  }
  B(56,L+10,z,16.3,.57,.65,marine)
  if(z===-435)title(56,L+8.38,z+.39,10.8,1.99,'北 线　 01　 /　 山 北 总 站')
 }
 for(let x of axes){
  route.push([x,-596,x,-858])
  const z0=x===56?-630:-620,z1=x===56?-824:-834
  for(let [u,v,y]of [[z0,-674,L],[-746,z1,H]]){
   base(x,(u+v)/2,16,u-v,y)
   for(let s of [-1,1])rail(x+s*7.85,u,x+s*7.85,v,y)
   pier(x,(u+v)/2,11,14,y-2.5)
  }
  for(let j=0;j<6;j++){
   let z=-674-12*j,y=L+j*4
   for(let n=0;n<20;n++){
    base(x,z-.2-.4*n,16,.4,y+(n+1)*.2,1.27)
    B(x,y+.2*(n+1)-.047,z-.4*n+.012,15.72,.074,.026,n%5?deep:brass)
   }
   base(x,z-10,16,4,y+4,2.27)
   for(let s of [-1,1]){
    let a=x+s*7.8
    for(let n=0;n<5;n++)K(a,y+.8*n,z-.8-1.6*n,.32,1.23,1.6,deep)
    line(a,y+1.42,z,a,y+5.42,z-8,.089,brass)
    rail(a,z-8,a,z-12,y+4)
    line(x+3*s,y+.97,z,x+3*s,y+4.97,z-8,.053,iron)
    for(let n=0;n<4;n++)line(x+s*3,y+n+.18,z-2*n-.24,x+s*3,y+n+1.13,z-2*n-.24,.046,iron)
    ctx.globalBlock(altitude,x+s*3,z-4,.09,8,y,y+5)
   }
   if(j%2)pier(x,z-10,13,6,y+1.72)
   B(x,y-2.4,z-6,14,3.54,12,deep)
  }
 }
 // The central station. A riveted barrel vault, open at both ends.
 for(let i=0;i<9;i++){
  const z=-565-i*7.75
  for(let s of [-1,1]){
   let x=56+s*17.64
   if(i!==4){K(x,L,z,1.28,13.12,1.3,deep);B(x,L+1.21,z,1.84,2.42,1.88,grey)
   B(x,L+12.42,z,2.36,1.14,2.22,limestone)
   line(x,L+7,z,x-5*s,L+13.3,z,.29,rust)
   }else B(x,L+12.83,z,1.35,1.2,15.46,deep)
   if(i<8)B(x,L+13.1,z-3.875,.78,.62,7.75,rust)
  }
  const arc=(k,r)=>[56+Math.cos(k*pi/20)*r,L+13+Math.sin(k*pi/20)*r*.69,z]
  for(let k=0;k<20;k++){
   for(let r of [16.4,17.92])line(...arc(k,r),...arc(k+1,r),.193,rust)
   line(...arc(k,16.4),...arc(k+1,17.92),.093,iron)
   if(i===8)continue
   let [u,y]=arc(k,17.92),[v,h]=arc(k+1,17.92)
   if(k%2===0)B(u,y,z-3.875,.26,.26,7.75,iron)
   if(k>6&&k<13||rand()<.13)continue
   B((u+v)/2,(y+h)/2,z-3.875,Math.hypot(u-v,y-h),.19,7.69,k%3?grey:marine,0,0,Math.atan2(h-y,v-u))
   ctx.coverBlock((u+v)/2,z-3.875,Math.abs(u-v),7.75,(y+h)/2)
  }
 }
 for(let s of [-1,1]){
  const x=56+s*17.64
  for(let d of [-1,1]){
   const z=-596+d*20
   for(let j=0;j<4;j++){
    const u=x-s*5,v=z-7+j*4.6
    K(u,L,v,4.31,.53,.73,timber);B(u,L+.97,v+.34,4.34,.77,.1,timber)
    for(let k of [-1,1])B(u+k*1.81,L+.76,v,.1,.11,.86,iron)
    if(j===1)obj(s>0?'bag':'bill',u+.59,L+.53,v,1.45)
   }
   ctx.globalBlock(altitude,x+s*8,z,11.67,20.82,L,L+6.88)
   B(x+s*9.5,L+3.44,z,8.67,6.88,20.82,deep)
   for(let j=-2;j<=2;j++){
    const bay=(u,h,v,w,t,d,m)=>B(x+s*(2.165+v),L+h,z+j*4.06+u,d,t,w,m)
    displayBay(bay,3.42,6.88,3,13+j+s,{wall:grey,stone:limestone,wood:timber,trim:brass,dark:iron,glass:mat(0x577878,'pane'),colors:[rust,marine,limestone,grey,timber]})
   }
   for(let j=-3;j<=2;j++)B(x+s*3.665,L+3.44,z+(j+.5)*4.06+Math.sign(j+.5)*(j===-3||j===2?-.035:0),3,6.88,j===-3||j===2?.57:.64,grey)
   B(x+s*7.28,L+7,z,13.61,.64,21.5,deep)
   mass(x+s*8,z,11,19,L+24.47,4,limestone)
  }
  B(56+6*s,L+.014,-596,.24,.028,67.96,brass)
  for(let j=0;j<44;j++)B(56+6.6*s,L+.025,-563-j*1.52,.65,.05,.18,deep)
 }
 // Split the waiting hall into a check-in side and a parcel side.
 for(let d of [-1,1]){
  const x=56+8.8*d
  for(let j=0;j<3;j++){
   const z=-608-6.2*j
   K(x,L,z,2.56,1.1,4.4,d>0?marine:timber)
   B(x,L+1.16,z,2.79,.12,4.61,limestone)
   for(let s of [-1,1])line(x,L+1.22,z+s*2,x,L+3.46,z+s*2,.063,iron)
   B(x,L+3.43,z,1.43,.17,4.68,deep)
   title(x-d*.83,L+3.02,z,4.38,.67,(d<0?['退 票','失物招领','寄 存']:['慢 车','急 行','换 乘'])[j],'#244642',-d*pi/2)
   for(let k=0;k<3;k++)obj((d<0?['bag','camera','case']:['bill','clock','radio'])[k],x,L+1.23,z+k-1,1.26)
  }
  for(let j=0;j<5;j++){
   let z=-577-j*2.36
   K(56+d*4.32,L,z,.74,1.11,1.39,marine)
   B(56+d*4.32,L+1.14,z,.79,.112,1.45,limestone)
   B(56+d*4.32,L+1.217,z,.43,.062,.61,iron)
   R(56+d*4.32,L+.72,z,56+d*3.03,L+.72,z,.054,brass)
  }
  line(56+6*d,L+6.54,-589,56+6*d,L+18.28,-589,.068,iron)
 }
 B(56,L+6.41,-589,13.16,3.65,.42,iron)
 for(let [j,txt] of ['19:10　北苑　　　停驶','19:36　旧观象台　停驶','20:00　地下换乘　改乘升降机'].entries()){
  title(56,L+7.59-j*1.16,-588.71,12.76,1.05,txt,'#272825')
 }
 const dial=paper(512);dial.fillStyle='#d9ceb2';dial.fillRect(0,0,512,512);dial.translate(256,256);dial.fillStyle='#2e3030'
 for(let i=0;i<60;i++){dial.fillRect(-3,-241,i%5?4:9,i%5?13:31);dial.rotate(pi/30)}
 dial.font='bold 46px Georgia';dial.textAlign='center';dial.textBaseline='middle'
 for(let j=1;j<=12;j++)dial.fillText(j,174*Math.sin(j*pi/6),-174*Math.cos(j*pi/6))
 for(let a of [1.71,2.24]){dial.save();dial.rotate(a);dial.fillRect(-6,-(a<2?194:133),13,216);dial.restore()}
 line(56,L+11.8,-567,56,L+11.8,-566,2.61,iron,48)
 const face=new T.Mesh(new T.CircleGeometry(2.36,56),new T.MeshLambertMaterial({map:texture(dial,4)}));face.position.set(56,L+11.8,-565.96);scene.add(face)
 for(let d of [-1,1])line(56+d,L+14,-566.5,56+d,L+24.25,-566.5,.105)
 title(56,L+7.61,-566.17,17.2,2.46,'山  北  总  站     /     末 班 换 乘')
 title(56,L+7.58,-566.46,16.8,2.44,'临 川 市 区　 ↓　 旧 观 象 台','#5d3828',pi)

 // A working freight crane at the western crossing. The east side is a battery of blast stoves.
 for(let s of [-1,1]){
  const x=-264+s*17
  for(let d of [-1,1]){
   const z=-596+d*15
   K(x,L,z,1.97,24.51,2.1,rust)
   line(x,L+5,z,-264+10*s,L+23,z,.51,rust)
   K(x-s*4,L,z,4.73,2.8,6.2,marine)
   for(let j=0;j<8;j++)B(x-s*4,L+1.35,z-2.8+j*.8,4.91,2.58,.082,iron)
   if(d>0)B(x,L+24.47,-596,2.4,1.55,36,rust)
   let a=264+s*15
   line(a,L,z,a,L+22,z,5.86,grey,32);ctx.globalBlock(altitude,a,z,11.3,11.3,L,L+23)
   line(a,L+22,z,a,L+26,z,5.86,rust,32)
   R(a,L+26,z,a,L+32,z,5.85,iron,32,1.61)
   line(a,L+32,z,a,L+41+d*7,z,1.52,grey,20)
   for(let j=0;j<5;j++)line(a,L+3+j*4,z,a,L+3.45+j*4,z,6.08,iron,32)
   line(a,L+23,z,264,L+23,z,.87,iron,12)
  }
  B(-264,L+26,-596+s*2,41,2.04,1.39,brass)
  for(let j=-7;j<=7;j++)B(-264+j*2.7,L+26,-596+s*2,1.1,2.07,1.43,iron,0,0,.42)
  line(-270+s*1.6,L+26,-596,-270+s*1.6,L+10,-596,.095)
 }
 B(-270,L+9.97,-596,4.17,1.63,2.42,brass)
 title(-264,L+24,-593.87,14.18,1.9,'西 库　 ／　 起 重 限 载')
 // Stepped districts cut into the canyon. Different profiles on each side.
 for(let i=0;i<11;i++)for(let d of [-1,1]){
  const z=-558-i*31.7,x=56+d*(67+rand()*22)
  const h=L+rand()*63+(i>6?22:0),w=38+rand()*16
  pier(x,z,w,26,h-60)
  mass(x,z,w,27,h-16,11,grey,i)
  if(i%3===0){
   mass(x,z,w*.67,21,h+9,6,limestone)
   for(let a of [-1,1])line(x+d*5,h+9,z+a*4,x+d*5,h+19,z+a*4,2.47,iron,12)
  }else if(d===1){
   line(x,h-16,z,x,h+8,z,11,grey,24)
   for(let j=0;j<6;j++)line(x,h-16+j*4,z,x,h-15+j*4,z,11.38,rust,24)
   R(x,h+8,z,x,h+14,z,11,deep,24,2.1)
  }else{
   mass(x-6,z,w*.54,19,h-3,3,limestone)
   line(x-4,h-3,z,x-4,h+16,z,.33,iron)
   for(let j=0;j<6;j++)B(x-4,h+5+j*1.49,z,11-j, .28,.33,iron)
  }
 }
 for(let s of [-1,1]){
  // two-lobed long range dishes on the parapet
  const x=56+s*23,z=-876
  K(x,H,z,4.51,6,4.72,deep)
  for(let j=0;j<32;j++){
   let f=(a,r)=>[x+r*Math.cos(a*pi/16),H+13+r*Math.sin(a*pi/16),z+r*r*.034]
   line(...f(j,8),...f(j+1,8),.19,limestone)
   line(...f(j,8),...f(j,3),.12,grey)
   line(...f(j,3),...f(j+1,3),.17,iron)
   if(j%8===0)line(...f(j,8),x,H+13,z+10,.11,rust)
  }
  line(x,H+6,z,x,H+13,z,1.29,deep,14);line(x,H+13,z,x,H+13,z+10,.32,iron)
  line(x,H+13,z+9,x,H+13,z+11,1.09,rust,14)
  for(let n=0;n<3;n++){
   const a=56+s*(12+n*6)
   K(a,H,-832,4.1,.52,.79,timber)
   B(a,H+.96,-832.34,4.15,.85,.18,timber)
   if(n===0)obj('glasses',a,H+.52,-832,2.11)
  }
  for(let side of [-1,1]){
   let a=264*s+side*15,z=-873
   if(s===1){
    const h=side<0?37:21
    K(a,H,z,4.68,h,4.77,grey)
    for(let i=0;i<5;i++)B(a,H+h-2*i,z,5.21,.48,5.22,rust)
    line(a,H+h,z,a,H+h+15,z,.17,iron)
    for(let i=0;i<6;i++)B(a,H+h+3+i*1.64,z,6+i*.74,.16,.28,marine)
   }else{
    K(a,H,z,13,.83,12,marine)
    B(a,H+.84,z,12.41,.2,11.41,moss)
    if(ctx.wild){
     ctx.wild.tree(a,z,7.4+rand()*2.4,H+.88-altitude(z,a))
     for(let j of [-3.6,0,3.6])for(let k of [-3.4,3.4]){
      ctx.wild.bush(a+j,z+k,1.1+rand()*.45,H+.88-altitude(z+k,a+j))
     }
    }
   }
  }
 }
 // Tie the old viaduct to occupied, deep service blocks; leave clearings below.
 for(let [x,z,u,v,y,w]of ctx.ringLinks){
  if(w<9)continue
  let l=u-x+v-z
  for(let j=49;j<l-44;j+=51+rand()*53){
   const a=x+(x===u?0:j),b=z+(z===v?0:j)
   if(Math.abs(a)<173&&Math.abs(b)<173||Math.abs(b-308)<39)continue
   const upper=y>100,lo=upper?82:50
   if(!upper&&ctx.roof(a,b)>y+1)continue
   let count=upper?5+(rand()*4|0):2
   const W=(x===u?15:31)+rand()*6,D=(z===v?15:31)+rand()*6
   if(y-6-count*4.25<lo)count--
   if(rand()<.24){
    for(let d of [-1,1])line(a-12*(x!==u)+d*4*(x===u),y-3,b-12*(z!==v)+d*4*(z===v),a+d*4*(x===u),y-13,b+d*4*(z===v),.64,rust)
    continue
   }
   if(rand()<.46){
    const R0=rand()*4+6
    for(let d of [-1,1]){
     let m=a+d*9*(x!==u),n=b+d*9*(z!==v)
     line(m,y-5.25-count*4.25,n,m,y-5.25,n,R0,deep,18)
     for(let q=0;q<count;q++)line(m,y-5.6-q*4.25,n,m,y-5.23-q*4.25,n,R0+.32,q%2?rust:grey,18)
    }
   }else mass(a,b,W,D,y-5.2,count,rand()<.4?limestone:grey,j)
   for(let d of [-1,1]){
    let c=a+d*5*(x===u),f=b+d*5*(z===v)
    line(c,y-2.22,f,c,y-6.42,f,.76,grey)
    line(c,y-2.22,f,c+11*(x!==u),y-6.42,f+11*(z!==v),.67,rust)
   }
   for(let d of [-1,1]){
    let c=a+(x===u?0:d*10),f=b+(z===v?0:d*10)
    B(c,y-3.63,f,4.96,3.54,4.98,deep)
    B(c,y-7.22-count*4.25,f,3.71,5.8,3.72,iron)
   }
  }
 }
 ctx.finish()
}

