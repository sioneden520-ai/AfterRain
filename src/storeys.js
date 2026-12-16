import {seed,paper as stock,texture} from './core.js'
import {altitude} from './relief.js'
export function storeys(ctx){
 const {box,rod,block,sign,mat,wild}=ctx,r=seed(32616),pi=Math.PI;
 const red=mat(0x793f35,"wood"),wall=mat(0xb9b39f,'concrete'),floor=mat(0x958f82,'concrete'),rust=mat(0x8c4f30,'rust'),green=mat(0x46534a,'rust'),metal=mat(0x535550,'concrete'),gold=mat(0xf4af50,'concrete'),cloth=mat(0x767c68,'moss'),desk=mat(0x76513b,'wood'),paper=mat(0xd2c493,'concrete'),blue=mat(0x416066,'concrete'),dark=mat(0x242723,'concrete'),glass=mat(0x4c6b72,'glass'),walnut=mat(0x4d3424,'wood'),cream=mat(0xd8ccb0,'concrete');
 // Procedural June 2026 faded wall calendar & framed home painting for lived-in interiors.
 const wallArt=[0,1,2].map(k=>{
  const p=stock(320,420),cr=seed(4100+k);
  p.fillStyle=['#dfd4b6','#c7b999','#d1c6a8'][k];p.fillRect(0,0,320,420);
  if(k===0){
   p.fillStyle='#8c3426';p.fillRect(0,0,320,126);
   p.fillStyle='#f2dfb2';p.textAlign='center';p.font='bold 42px SimSun';p.fillText('2026 · 六月',160,72);
   p.font='18px Georgia';p.fillText('JUNE   ·   LINCHUAN',160,108);
   p.fillStyle='#2a2c28';p.font='bold 22px monospace';
   for(let d=0;d<30;d++){
    const col=d%7,row=(d/7)|0;
    if(d===13){p.strokeStyle='#9b3326';p.lineWidth=4;p.beginPath();p.arc(38+col*41,176+row*44,18,0,6.283);p.stroke()}
    p.fillText(String(d+1),38+col*41,182+row*44);
   }
  }else if(k===1){
   p.strokeStyle='#4c3525';p.lineWidth=18;p.strokeRect(9,9,302,402);
   const g=p.createLinearGradient(0,22,0,398);g.addColorStop(0,'#8ea09c');g.addColorStop(.55,'#d4c7a2');g.addColorStop(1,'#3a5248');
   p.fillStyle=g;p.fillRect(22,22,276,376);
   for(let l=0;l<3;l++){
    p.fillStyle=['#637873','#405751','#253933'][l];p.beginPath();p.moveTo(22,398);
    for(let x=22;x<=298;x+=8)p.lineTo(x,180+l*55+Math.sin(x*.03+l*2)*32);
    p.lineTo(298,398);p.closePath();p.fill();
   }
  }else{
   p.strokeStyle='#5a4230';p.lineWidth=14;p.strokeRect(7,7,306,406);
   p.fillStyle='#b8a888';p.fillRect(22,22,276,376);
   p.fillStyle='#3b352c';
   for(let [px,py,r0] of [[116,178,34],[204,192,30],[160,245,22]]){
    p.beginPath();p.arc(px,py,r0,0,6.283);p.fill();
    p.fillRect(px-r0*1.2,py+r0*.9,r0*2.4,150);
   }
  }
  for(let i=0;i<1800;i++){p.fillStyle=cr()<.55?'rgba(32,26,18,.14)':'rgba(242,232,202,.12)';p.fillRect(cr()*320,cr()*420,1+cr()*3,1+cr()**4*16)}
  const m=new ctx.T.MeshStandardMaterial({map:texture(p,8),roughness:k===0?.86:.42,metalness:.03});
  if(ctx.assets&&k>0)ctx.assets.bindMaterial(m,k===1?'photo_tram':'photo_couple',{clamp:true,useRoughness:false,useAO:false});
  return m;
 });
 const files=['临川晚报','冲印取件单','夜班交接簿','临川交通图'].map((title,i)=>{
  const p=stock(640,448),ink=['#842d1d','#474143','#294e58','#3c5b40'][i]
  p.fillStyle=['#cdbd9a','#dbcfb6','#b0c1b6','#c8c0a3'][i];p.fillRect(0,0,640,448)
  p.fillStyle=ink;p.font='bold 59px SimSun';p.fillText(title,30,74)
  p.font='23px Georgia';p.fillText('2026 / 06 / 14',442,68)
  p.fillRect(25,92,590,6)
  if(i===3){
   for(let j=0;j<4;j++){p.strokeStyle=['#a14132','#385974','#9b6b32','#4b6854'][j];p.lineWidth=7;p.beginPath()
    for(let k=0;k<8;k++){let x=k*75+50,y=140+j*53+Math.sin(k+j)*43;p.lineTo(x,y);p.fillRect(x-8,y-8,16,16)}p.stroke()}
   p.font='bold 27px SimSun';p.fillText('长街      北院      中央车站      南岸码头',34,404)
  }else{
   const lines=[['南桥封闭，末班车改线','从今夜起，环城线车辆','将绕行北院小学东门。','轮渡站加开夜班船。','旅客可凭原车票乘船。'],['编号     0614 - 032','规格     六寸相纸','底片     35 mm 彩色','张数     24 张','备注     留一份给奶奶'],['早班     小林   已交接','中班     老吴   已交接','夜班     陈师傅','备忘     东门钥匙留在','二楼走廊的窗台上。']][i]
   for(let j=0;j<5;j++){p.font='bold 30px SimSun';p.fillText(lines[j],30,159+j*57,375);p.fillRect(26,173+j*57,374,1)}
   p.fillStyle=ink;p.fillRect(426,121,186,270)
   if(i===1){p.fillStyle='#dfd2b4';p.fillRect(436,132,166,246);p.strokeStyle='#4e4234';p.lineWidth=3;p.strokeRect(444,142,150,226);p.fillStyle='#4e4234';p.font='bold 22px SimSun';p.fillText('35mm 胶卷',466,184);p.font='18px monospace';p.fillText('ISO 400 · 36',458,224);p.strokeStyle='#9a3626';p.lineWidth=3;p.beginPath();p.arc(520,300,36,0,6.283);p.stroke();p.fillStyle='#9a3626';p.font='bold 20px SimSun';p.fillText('已冲印',490,308);}
   else{p.fillStyle='#dfca9e';p.font='36px SimSun';p.fillText(i?'签名':'本市',477,193);p.fillText(i?'______':'要闻',477,263)}
  }
  return new ctx.T.MeshLambertMaterial({map:texture(p,8)})
 })
 const keyboards=(()=>{let p=stock(600,230);p.fillStyle='#3b3e39';p.fillRect(0,0,600,230);for(let j=0;j<5;j++)for(let i=0;i<14;i++){p.fillStyle='#89877b';p.fillRect(8+i*42,9+j*44,37,37);p.fillStyle='#242927';p.font='bold 17px Arial';p.fillText('1234567890-=QWERTYUIOPASDFGHJKLZXCVBNM'[(i+j*10)%38],14+i*42,32+j*44)}
 return new ctx.T.MeshLambertMaterial({map:texture(p,4)})})()
 const facades=[mat(0x917567,'concrete'),wall,mat(0x778686,'concrete'),mat(0x5c6055,'concrete'),mat(0xa6a593,'concrete')];
 const signs=['住 户　 /　客 厅','留 观 室','票 据 室','编 辑 部','职 工 饭 堂','旅 客 休 息 室','放 映 厅','冲 印 暗 房'].map(t=>sign(t,2.4,.51,'#324443','#ddd7bb'));
 const climb=sign('↑  二 楼  /  三 楼',2.52,.62,'#81502e','#ffebc1'),up=sign('3 F　↑',1.33,.58,'#6f452d','#efd59a'),down=sign('↓　出口',1.33,.58,'#394844','#e2c99e');
 for(const [n,lot]of ctx.upperLots.entries()){
  const {x:X,z:Z,id}=lot,skin=facades[(n+id)%5];
  const B=(u,y,v,w,h,d,m,a=0,rx=0,rz=0)=>box(X+u,y,Z+v,w,h,d,m,a,rx,rz);
  const K=(u,y,v,w,h,d,m,a=0)=>{B(u,y,v,w,h,d,m,a);block(X+u,Z+v,w,d,y-h/2,y+h/2,a)};
  const R=(a,b,c,u,v,w,l,m)=>rod(X+a,b,Z+c,X+u,v,Z+w,l,m,6);
  function rail(u,v,U,V,y){
   for(let h of [.46,1.14])R(u,y+h,v,U,y+h,V,.038,h>1?gold:metal);
   let count=Math.ceil(Math.hypot(U-u,V-v)/2);
   for(let i=0;i<=count;i++){let x=u+(U-u)*i/count,z=v+(V-v)*i/count;R(x,y,z,x,y+1.14,z,.044,rust)}
   block(X+(u+U)/2,Z+(v+V)/2,Math.abs(U-u)+.073,Math.abs(V-v)+.073,y,y+1.18)
  }
  const F=4.73,H=8.93,sz=16.48;
  function stairs(x,z,dx,dz,b,h,len){
   const rise=h/21,run=len/21;
   for(let i=0;i<21;i++){
    let t=(i+.5)*run,y=b+(i+1)*rise,u=x+t*dx,v=z+t*dz;
    K(u,y-.108,v,dx?run+.001:2.32,.216,dz?run+.001:2.32,i%3?floor:metal);
    B(u-dx*run*.42,y+.005,v-dz*run*.42,dx?.063:2.23,.009,dz?.063:2.23,i%4?rust:gold)
   }
   for(let k of [-1,1]){
    let u=x+dz*k*1.14,v=z+dx*k*1.14;
    for(let i=0;i<=21;i+=3){
     const x1=u+dx*i*run,z1=v+dz*i*run;
     R(x1,b+rise*i,z1,x1,b+rise*i+1.14,z1,.039,rust);
     if(i!==21)block(X+x1+dx*run*1.5,Z+z1+dz*run*1.5,dx?3*run:.09,dz?3*run:.09,b+rise*i,b+rise*(i+3)+1.16)
    }
    for(let t of [-.16,.52,1.12])R(u,b+t,v,u+dx*len,b+t+h,v+dz*len,t<0?.133:.041,t>1?gold:metal)
   }
  }
  stairs(-10.9,sz,1,0,.16,F-.16,8.82);
  K(.01,F-.148,15.995,4.22,.296,3.71,metal);
  rail(-2.01,17.78,2.06,17.78,F);rail(2.06,17.78,2.06,14.12,F);
  B(-.19,F+.68,17.83,2.52,.62,.066,climb);
  for(let u of [-12.44,-9.52])K(u,1.52,17.83,.08,2.79,.084,rust);
  B(-10.98,2.79,17.83,3.12,.71,.086,climb);
  for(const u of [-12.33,12.33])for(const v of [-12.27,12.27])K(u,8.77,v,.62,8.58,.65,skin);
  K(0,F-.175,0,28.28,.35,28.28,floor);
  K(0,12.98,0,28.28,.32,28.28,metal);
  // Upper slab inset 16cm inside the ±14.10 exterior spandrel beam to eliminate coplanar Z-fighting along the 3F floor edge!
  K(-2.66,H-.16,0,22.56,.32,27.88,wall);
  K(12.66,H-.16,0,2.56,.32,27.88,wall);
  K(10,H-.16,-6.97,2.76,.32,13.94,wall);
  K(10,H-.16,11.38,2.76,.32,5.12,wall);
  stairs(10,8.82,0,-1,F,4.2,8.82);
  for(let x of [8.68,11.32])rail(x,0,x,8.76,H);rail(8.68,8.76,11.32,8.76,H);
  B(8.13,F+1.66,8.76,1.33,.58,.066,up);B(8.13,F+.84,8.69,.062,1.69,.061,metal);
  B(11.98,H+1.29,-.48,1.33,.58,.082,down,pi);B(11.98,H+.66,-.41,.06,1.32,.06,metal);
  for(let level=0;level<2;level++){
   const Y=level?H:F,mode=(id===11&&!level?7:(id+n+3*level)%7),P=(u,y,v,w,h,d,m,a=0)=>B(u,Y+y,v,w,h,d,m,a),S=(u,y,v,w,h,d,m,a=0)=>K(u,Y+y,v,w,h,d,m,a);
   const C=(u,y,v,w,h,d,m,a=0,rx=0,rz=0,rad=.03)=>ctx.chamfer(X+u,Y+y,Z+v,w,h,d,m,a,rx,rz,rad);
   for(let j=0;j<4;j++){
    const a=pi*.5*j,c=Math.round(Math.cos(a)),s=Math.round(Math.sin(a));
    const facade=(u,y,v,w,h,d,m)=>P(u*c+v*s,y,v*c-u*s,w,h,d,m,a);
    const SB=(u,y,v,w,h,d,m)=>S(u*c+v*s,y,v*c-u*s,w,h,d,m,a);
    const pipe=(u,y,v,U,h,V,d,m)=>R(u*c+v*s,Y+y,v*c-u*s,U*c+V*s,Y+h,V*c-U*s,d,m)
    const walkout=j===2
    const style=(n+id*3+j)%5
    const paint=[green,red,wall,metal,desk][style]
    const controls=j===1&&X===84&&Z===-84
    // A genuinely open bay in the north wall. Keep the landings on the south facade free.
    if(walkout){
      const ext=level?[2.71,1.73,3.54,2.4,1.82][style]:[3.74,2.85,3.27,3.78,2.32][style]
      const start=level?14.1:14.14,end=start+ext,u=-4.905,W=style===2?10.04:7.02
      SB(u,-.164,start+ext/2,W,.328,ext,floor)
      facade(u,-.28,end-.066,W+.15,.48,.225,skin)
      SB(u,.43,end-.068,W,.86,.169,style%2?paint:skin)
      facade(u,.888,end-.068,W+.071,.08,.23,metal)
      for(let v of [-1,1]){
       let x=u+v*(W/2-.081)
       SB(x,.49,start+ext/2,.165,.98,ext,skin)
       pipe(x,1.14,start,x,1.14,end,.039,rust)
       facade(x,1.91,end-.081,.16,3.82,.16,paint)
       pipe(x,-1.37,13.89,x,-.32,end-.34,.128,metal)
       facade(u+v*1.6,1.78,13.76,.223,3.56,.54,paint)
      }
      pipe(u-W/2,1.14,end,u+W/2,1.14,end,.042,metal)
      for(let t=-3;t<=3;t++)pipe(u+t*W*.14,.83,end,u+t*W*.14,1.15,end,.024,metal)
      if(level||style===0){
       facade(u,3.885,start+ext/2,W+.26,.25,ext+.39,skin)
       facade(u,3.721,end+.13,W+.34,.15,.25,paint)
      }
      if(level&&style%2===0){
       for(let v of [-1,1])SB(u+v*(W/2-.22),2.27,start+ext*.5,.34,2.68,ext-.08,paint)
       for(let v of [-1,1])facade(u+v*W*.377,2.26,end-.18,W*.21,2.69,.184,skin)
      }
      if(style!==3){
       let x=u-2.42
       SB(x,.31,end-.74,.77,.62,.85,desk)
       facade(x,.64,end-.74,.86,.103,.91,metal)
       wild.bush(X+x*c+(end-.74)*s,Z+(end-.74)*c-x*s,1.04,Y+.69)
      }
      if(level)wild.vine(X+5.9,Y+.824,Z-end-.18,3.32,1.47,pi)
    }
    if(!controls){
     const u=j===0?8.145:j===1?-6.54:j===2?6.54:4.905
     const width=style===3?9.61:6.42,depth=[1.57,2.67,1.86,2.46,3.16][(style+level)%5]
     if(j!==0||level||style%2){
      const edge=13.93+depth
      facade(u,.016,13.93+depth/2,width+.42,.343,depth+.19,skin)
      facade(u,.598,edge-.16,width,1.037,.33,paint)
      facade(u,1.14,edge-.106,width+.25,.134,.52,metal)
      facade(u,3.75,13.93+depth/2,width+.28,.5,depth+.18,skin)
      for(let v of [-1,1]){
       const q=u+v*(width/2-.19)
       facade(q,1.98,13.93+depth*.5-.02,.32,3.72,depth-.04,paint)
       pipe(q,-1.26,13.96,q,-.186,edge-.22,.129,metal)
      }
      if(style===1||style===4||style===3&&level){
       for(let t=-2;t<=2;t++){
        const q=u+t*(width-.3)/5
        facade(q,2.33,edge-.41,(width-.3)/5-.054,2.28,.016,mat(0x4c6b72,'pane'))
        facade(q-(width-.3)/10,2.33,edge-.24,.11,2.28,.33,metal)
       }
       facade(u,2.94,edge-.22,width,.12,.32,metal)
      }else{
       for(let t=-3;t<=3;t++)facade(u+t*width*.139,1.362,edge,.066,.451,.066,metal)
       pipe(u-width*.5,1.58,edge,u+width*.5,1.58,edge,.042,metal)
      }
     }
     if(j!==0){
      const a1=j===3?-9.9:10.91
      facade(a1,2.004,14.58,1.33,4.14,1.46,style%2?floor:skin)
      facade(a1,1.09,15.371,1.12,.34,.23,paint)
      for(let t of [-1,1])pipe(a1+t*.39,-.07,15.49,a1+t*.39,4.09,15.49,.082,rust)
     }
    }
    for(let side of [-1,1]){
     if(walkout&&side<0){
      for(let [l,h]of [[-13.9,-6.54],[-3.27,0]]){
       SB((l+h)/2,.56,13.81,h-l,1.12,.35,skin)
       facade((l+h)/2,1.14,13.81,h-l,.119,.45,metal)
      }
      continue
     }
     const w=level||j!==0?13.89:12.42,offset=side*(13.9-w/2);
     S(offset*c+13.81*s,.56,13.81*c-offset*s,w,1.12,.35,skin,a);
     if(n%3!==2)facade(offset,1.14,13.81,w,.119,.45,metal)
    }
    for(let k=-4;k<=4;k++){
     if(j===0&&Math.abs(k)<1)continue;
     let u=k*3.27;
     const w=k%3===0?.37:.11;
     facade(u,2.49,13.81,w,2.84,.274,metal);
     if(k!==4&&r()<.32&&!(j===0&&k===-1)&&!(walkout&&k===-2))facade(u+1.63,2.29,13.81,3.14,2.25,.134,skin);
     if(r()<.14)wild.vine(X+u*c+14.13*s,Y+3.99,Z+14.13*c-u*s,1.6+r()*3,1.35,a)
    }
    facade(0,3.74,13.82,28.07,.59,.56,skin);
    if(n%4===0)facade(0,3.87,14.13,28.07,.127,.21,rust)
   }
   if(!level){P(0,3.42,14.17,2.4,.51,.099,signs[mode]);P(4.29,1.73,13,1.2,.52,.094,down,pi)}
   S(-7.3,1.86,-2,12.52,3.72,.25,skin);
   S(4.34,1.86,-2,4.27,3.72,.25,skin);
   S(-2,1.87,-10,.21,3.74,6.83,skin);
   P(-6.34,2.31,-1.85,2.4,.51,.082,signs[mode]);
   P(-6.91,.039,4.2,9.1,.068,7.88,n%2?cloth:blue);
   // Exposed ceiling cross-beams (stop short of the 2F->3F stairwell opening at x=8.68..11.32, z=0..8.82) and suspended fluorescent light troughs.
   for(let bz of [-7.5,2.5,9.5]){
    if(!level&&bz===2.5)P(-2.1,3.82,bz,21.2,.28,.34,skin);
    else P(0,3.82,bz,25.4,.28,.34,skin);
   }
   for(let lx of [-8.4,-2.4,3.6])for(let lz of [-6.2,3.4]){
    const tilt=((n+level+Math.round(lx+lz))%5===0)?.24:0;
    R(lx-.55,Y+3.88,lz,lx-.55,Y+3.46,lz,.014,metal);
    if(!tilt)R(lx+.55,Y+3.88,lz,lx+.55,Y+3.46,lz,.014,metal);
    C(lx,3.44-(tilt?.18:0),lz,1.42,.08,.19,wall,0,0,tilt,.02);
    P(lx,3.38-(tilt?.18:0),lz,1.26,.04,.07,paper,0,0,tilt);
   }
   // Different former tenants, with a second suite behind the stair hall.
   for(let j=0;j<6;j++){
    const u=-10+(j%3)*3.65,v=1+Math.floor(j/3)*5.62;
    if(mode===0||mode===5){
     C(u,.37,v,3.18,.74,1.02,cloth,0,0,0,.055);block(X+u,Z+v,3.18,1.02,Y,Y+.74);
     C(u,.891,v-.39,3.07,.79,.24,blue,0,0,0,.05);
     for(let arm of [-1.45,1.45])C(u+arm,.62,v,.26,.48,1.04,blue,0,0,0,.04);
     C(u+.83,.793,v+.11,.81,.19,.68,wall,.19,0,0,.04)
    }else if(mode===1){
     S(u,.39,v,1.49,.78,3.06,metal);C(u,.82,v,1.49,.14,3.01,wall,0,0,0,.04);C(u,.98,v-.94,1.01,.22,.55,paper,0,0,0,.05);C(u,.92,v+.53,1.45,.099,1.78,cloth,0,0,0,.03);
     R(u+1,Y,v,u+1,Y+2.3,v,.027,metal);C(u+1,2.08,v,.184,.306,.085,blue,0,0,0,.02);P(u+1,2.08,v+.046,.147,.179,.012,paper);P(u+.69,.871,v+.7,.043,.31,1.24,metal)
    }else if(mode===2){
     C(u,1.18,v,2.96,2.36,1.11,desk,0,0,0,.035);block(X+u,Z+v,2.96,1.11,Y,Y+2.36);
     for(let q=0;q<6;q++){C(u,.21+.389*q,v+.58,2.88,.333,.05,metal,0,0,0,.012);P(u,.21+.389*q,v+.623,.31,.06,.046,paper);P(u+.37,.21+.389*q,v+.627,.234,.046,.048,dark);P(u-.37,.21+.389*q,v+.627,.234,.046,.048,dark)}
    }else if(mode===6){
     for(let k of [-.83,0,.83]){C(u+k,.358,v,.714,.716,.703,red,0,0,0,.05);block(X+u+k,Z+v,.714,.703,Y,Y+.716);C(u+k,.927,v+.29,.709,.894,.18,red,0,0,0,.045)}
    }else{
     C(u,.407,v,2.91,.817,1.41,desk,0,0,0,.03);block(X+u,Z+v,2.91,1.41,Y,Y+.817);
     C(u,.279,v+1.22,.58,.558,.59,metal,0,0,0,.03);block(X+u,Z+v+1.22,.58,.59,Y,Y+.558);C(u,.82,v+1.51,.59,.61,.077,desk,0,0,0,.02);
     if(mode===3){C(u,1.21,v,.85,.58,.16,dark,0,0,0,.03);P(u,.939,v,.083,.32,.14,metal);P(u,.836,v+.47,.59,.038,.24,keyboards);P(u,1.21,v+.082,.776,.514,.017,mat(0x151f21));C(u+.443,.84,v+.47,.078,.05,.12,metal,.2,0,0,.016)}
     if(mode===7){P(u,1.18,v,.117,.94,.13,metal);C(u,1.56,v+.18,.337,.24,.446,dark,0,0,0,.03)}
     for(let q=0;q<4;q++){
      const side=q%2===0?1:-1
      P(u+side*(.78+r()*.28),.824,v+(q<2?-.32:.29)+r()*.052,.383,.012,.27,files[mode===7?1:(q+n+j)%4],r()*.46-.23)
     }
     if(mode===4){
      R(u,Y+.818,v,u,Y+.856,v,.228,paper);R(u,Y+.856,v,u,Y+.862,v,.175,cloth)
      for(let d of [.313,.352])P(u+d,.83,v,.016,.02,.405,desk,.04)
      R(u-.41,Y+.818,v-.17,u-.41,Y+1.037,v-.17,.078,green);R(u-.41,Y+1.037,v-.17,u-.41,Y+1.063,v-.17,.08,metal)
     }
    }
   }
   // Mode-specific rear suite furnishings so upper floors no longer repeat identical dorm beds everywhere.
   for(let j=0;j<5;j++){
    const u=-10+4.9*j;
    if(mode===2||mode===3||mode===7){
     // Tall steel archive shelving & darkroom/editorial layout tables.
     C(u,.42,-10.07,2.94,.84,1.52,desk,0,0,0,.03);block(X+u,Z-10.07,2.94,1.52,Y,Y+.84);
     for(let k=0;k<3;k++)C(u-.9+k*.9,.92,-10.07,.68,.12,.92,mode===7?dark:paper,0,0,0,.018);
     if(j%2===0)for(let s of [-1.25,1.25])R(u+s,Y+.84,-10.65,u+s,Y+2.45,-10.65,.04,metal);
     if(j%2===0)for(let sy of [1.45,2.05,2.45])P(u,sy,-10.65,2.6,.06,.45,metal);
    }else if(mode===4){
     // Canteen stainless prep counters + large steaming stockpots.
     C(u,.45,-10.07,2.94,.9,1.55,metal,0,0,0,.03);block(X+u,Z-10.07,2.94,1.55,Y,Y+.9);
     if(ctx.wild)ctx.wild.bush(X+u-.6,Z-10.07,.58,Y+.88-altitude(Z-10.07,X+u-.6));
     R(u+.55,Y+.9,-10.07,u+.55,Y+1.32,-10.07,.32,rust,10);
    }else if(mode===6){
     // Film projection bench & twin cinema reel racks.
     C(u,.44,-10.07,2.94,.88,1.52,dark,0,0,0,.03);block(X+u,Z-10.07,2.94,1.52,Y,Y+.88);
     R(u-.45,Y+1.25,-10.07,u-.45,Y+1.25,-9.85,.34,metal,12);
     R(u+.45,Y+1.25,-10.07,u+.45,Y+1.25,-9.85,.34,gold,12);
    }else{
     C(u,.34,-10.07,2.94,.68,1.65,desk,0,0,0,.03);block(X+u,Z-10.07,2.94,1.65,Y,Y+.68);
     C(u,.8,-10.07,2.97,.25,1.65,level?wall:cloth,0,0,0,.045);
     C(u-1,.992,-10.07,.661,.19,1.27,paper,0,0,0,.045);
     C(u+1.18,.951,-10.07,.56,.064,1.75,blue,0,0,0,.02);
    }
    if(r()<.6)wild.bush(X+u+1.9,Z-11,1.49,Y)
   }
   if(mode===6){P(-6.42,2.12,-1.77,8.5,2.97,.16,wall)}
   if(n%3===1)S(4,1.22,4.7,1.6,2.44,4.82,metal);
   // Lived-in home furnishings & daily-life clutter (local RNG keeps outer layout & colliders deterministic).
   const hr=seed(n*997+level*131+mode*37+51);
   const prop=(key,u,y,v,scale=1,ang=0)=>{if(ctx.stock)ctx.stock.exhibit(key,X+u,Y+y,Z+v,ang,scale)};
   // Wall calendars, framed landscape/family portraits & wall clock on partition wall (z = -1.84).
   P(-10.2,2.05,-1.84,.68,.88,.03,wallArt[(n+level)%3]);
   P(-3.4,2.02,-1.84,.64,.84,.03,wallArt[(n+level+1)%3]);
   if(mode===0||mode===1||mode===5){
    // South-West home kitchenette / living sideboard & tall wooden wardrobe flush against south wall (z=12.6, clear of x=-2..2 entry!).
    C(-9.8,1.08,12.75,1.85,2.16,.68,walnut,0,0,0,.035);block(X-9.8,Z+12.75,1.85,.68,Y,Y+2.16);
    for(let s of [-.42,.42])C(-9.8+s,1.08,12.39,.84,1.98,.05,desk,0,0,0,.015);
    C(-6.4,.44,12.65,3.2,.88,.76,desk,0,0,0,.03);block(X-6.4,Z+12.65,3.2,.76,Y,Y+.88);
    C(-6.4,.91,12.65,3.28,.07,.82,cream,0,0,0,.02);
    // Home sideboard everyday objects (thermos, teapot, bowls, radio, clock, ceramic vase, fan)
    prop(hr()<.5?'thermos':'flask',-7.4,.95,12.6,1.05,(hr()-.5)*.6);
    prop(hr()<.5?'teapot':'kettle',-6.6,.95,12.55,1.02,(hr()-.5)*.8);
    prop(hr()<.5?'bowl':'cup',-5.8,.95,12.62,1.0,(hr()-.5)*.5);
    prop(hr()<.5?'radio':'clock',-5.1,.95,12.6,1.0,(hr()-.5)*.3);
    // Vintage TV / media cabinet against west wall (x = -12.6, z = 4.2) with CRT TV & floor fan
    C(-12.6,.36,4.2,.72,.72,2.4,walnut,0,0,0,.03);block(X-12.6,Z+4.2,.72,2.4,Y,Y+.72);
    C(-12.6,.98,4.2,.52,.52,.66,dark,0,0,0,.04);P(-12.33,.98,4.2,.04,.40,.52,glass);
    prop('vase',-12.55,.73,5.05,1.05,0);
    prop('fan',-12.55,.73,3.35,1.05,pi*.5);
    // Coffee tables in front of living-room sofas (v=1 -> tables at v=2.35, crisp legroom & wide walkway)
    if(mode===0||mode===5){
     for(let j=0;j<3;j++){
      const u=-10+j*3.65,v=2.35;
      C(u,.24,v,1.65,.48,.76,walnut,0,0,0,.025);
      prop(['teapot','thermos','radio'][j],u-.38,.49,v,.96,(hr()-.5)*.7);
      prop(['cup','candy','bill'][j],u+.34,.49,v+.05,.96,(hr()-.5)*.9);
     }
    }
    // Stacked cardboard moving boxes & forgotten suitcases near the corner (x=-12.2, z=10.2)
    C(-12.2,.24,10.2,.68,.48,.58,desk,.14,0,0,.02);
    C(-12.1,.64,10.15,.52,.34,.46,paper,-.22,0,0,.02);
    prop('case',-11.3,0,10.8,1.1,.35);
    // Rear bedroom tall wardrobe flush against west wall + bedside nightstands topped with clock & lamp!
    C(-12.5,1.08,-6.2,.68,2.16,1.95,walnut,0,0,0,.035);block(X-12.5,Z-6.2,.68,1.95,Y,Y+2.16);
    C(-8.15,.32,-10.07,.64,.64,.62,walnut,0,0,0,.025);prop('clock',-8.15,.65,-10.07,.95,.15);
    C(1.65,.32,-10.07,.64,.64,.62,walnut,0,0,0,.025);prop('lamp',1.65,.65,-10.07,.95,-.15);
   }else{
    // Studios / Editorial / Canteen / Archive / Darkroom: fill SW wall with supply shelf & authentic desktop props!
    C(-7.8,.44,12.65,4.2,.88,.78,mode===4?metal:desk,0,0,0,.03);block(X-7.8,Z+12.65,4.2,.78,Y,Y+.88);
    const propsByMode={
     2:['abacus','typewriter','files','lamp','thermos'],
     3:['typewriter','clock','cup','book','radio'],
     4:['teapot','bowl','sauce','thermos','kettle'],
     6:['film','camera','soda','clock','radio'],
     7:['liquid','fixer','camera','clock','lamp']
    }[mode]||['book','clock','thermos','cup','radio'];
    for(let k=0;k<5;k++)prop(propsByMode[k],-9.4+k*.82,.89,12.62,1.02,(hr()-.5)*.5);
    // Place varied small props right on top of the front room desks/counters (j=0..5)
    for(let j=0;j<6;j++){
     const u=-10+(j%3)*3.65,v=1+Math.floor(j/3)*5.62;
     if(mode===3||mode===4||mode===7)prop(propsByMode[(j+level)%propsByMode.length],u-.82,.83,v-.22,.92,(hr()-.5)*.7);
    }
    // Stacked archive cartons / toolboxes near SW corner
    C(-12.2,.25,10.4,.72,.5,.62,desk,.18,0,0,.02);
    prop(mode===4?'water':'toolbox',-11.3,0,10.9,1.05,.25);
   }
   for(let j=0;j<21;j++)P(-12+18*r(),.05+r()*.062,-7+r()*16,.35+r()*.41,.12,.233,j%3?floor:paper,r()*pi)
  }
 }
}
