import {seed,paper,texture} from './core.js'
import {altitude} from './relief.js'
import {leaf} from './writing.js'

// 桂花苑老小区 · 1号楼 / 1单元 (Walkable 2-storey Chinese residential compound with 4 open-door furnished homes:
// 101 老陈夫妇家, 102 林老师书香之家, 201 年轻三口之家, 202 周姐裁缝与画室 + neighborhood courtyard).
export function courtyard(ctx){
 const {T,scene,mat,box,chamfer,rod,block,wild,sign}=ctx;
 const r=seed(862401),PI=Math.PI,H=PI*.5;
 const X=-196,Z=196,F=.16;

 // Cohesive rain-weathered city palette: shares core.js 2K PBR + world-space rain-streak/moss patina & batching!
 const P=ctx.pbr;
 const plaster=mat(0x9a9c90,'concrete'),cream=mat(0xb0aa98,'concrete'),warmWall=mat(0xa89f8c,'concrete');
 const mintWall=mat(0x6e8070,'concrete'),stone=mat(0x7c7f78,'concrete'),concrete=mat(0x82847c,'concrete');
 const brick=P('moss_brick',{color:0x82786e,normalScale:.98,aoIntensity:.82,roughness:.92,envMapIntensity:.52,tileM:1.75});
 const slate=mat(0x525652,'concrete'),terracotta=mat(0x865d48,'concrete');
 const tileFloor=mat(0x6e726c,'concrete'),tileBath=mat(0x8e9a94,'concrete');
 const woodFloor=mat(0x7c5c42,'wood'),oak=mat(0x886446,'wood'),walnut=mat(0x543a28,'wood'),birch=mat(0x9c8266,'wood');
 const iron=mat(0x454946,'rust'),rust=mat(0x7a4830,'rust'),jade=mat(0x46635a,'rust'),teal=mat(0x3a5458,'rust');
 const red=mat(0x7e372b,'rust'),brass=mat(0xb28d4b,'rust'),enamel=mat(0xbab4a2,'concrete');
 const sofaOlive=mat(0x525c44,'plain'),sofaWarm=mat(0x7a5040,'plain'),quiltBlue=mat(0x465e68,'plain');
 const quiltOchre=mat(0x967444,'plain'),quiltRose=mat(0x7c504d,'plain'),rugCol=mat(0x6e4438,'plain');
 const glass=mat(0x4a686c,'glass'),moss=mat(0x4a5a32,'moss'),dark=mat(0x252826,'concrete');

 const B=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>box(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz);
 const C=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0,rad=.03)=>chamfer(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz,rad);
 const R=(x1,y1,z1,x2,y2,z2,rad,m,n=6,r2=rad)=>rod(X+x1,F+y1,Z+z1,X+x2,F+y2,Z+z2,rad,m,n,r2);
 const HBox=(x,z,w,d,y,h,ry=0)=>block(X+x,Z+z,w,d,F+y,F+y+h,ry);
 const Wall=(x,z,w,h,d,m,y=0)=>{B(x,y+h*.5,z,w,h,d,m);HBox(x,z,w,d,y,h)};
 const Prop=(key,x,y,z,ry=0,sc=1)=>{if(ctx.stock)ctx.stock.exhibit(key,X+x,F+y,Z+z,ry,sc)};

 // Framed home painting / family calendar canvas helper
 function wallArt(x,y,z,w,h,ry,kind){
  const p=paper(256,192),g=seed(3100+kind*97);
  if(kind===0){
   // Landscape ink-wash painting
   p.fillStyle='#ddd4bc';p.fillRect(0,0,256,192);
   p.fillStyle='#8c9a8b';p.beginPath();p.moveTo(0,140);p.quadraticCurveTo(64,62,135,122);p.quadraticCurveTo(192,74,256,128);p.lineTo(256,192);p.lineTo(0,192);p.fill();
   p.fillStyle='#4e6052';p.beginPath();p.moveTo(0,164);p.quadraticCurveTo(85,104,175,152);p.quadraticCurveTo(222,126,256,158);p.lineTo(256,192);p.lineTo(0,192);p.fill();
   p.fillStyle='#a84232';p.fillRect(216,26,18,32);
  }else if(kind===1){
   // June 2026 wall calendar stopped on June 14
   p.fillStyle='#ebe3cc';p.fillRect(0,0,256,192);
   p.fillStyle='#963628';p.fillRect(0,0,256,52);
   p.fillStyle='#f4e8c8';p.textAlign='center';p.font='bold 24px "Microsoft YaHei"';p.fillText('2026 · 六月',128,34);
   p.fillStyle='#2a2c28';p.font='bold 78px Arial';p.fillText('14',128,128);
   p.fillStyle='#78362a';p.font='bold 18px "Microsoft YaHei"';p.fillText('星期日 · 芒种',128,172);
  }else{
   // Warm family portrait photo
   p.fillStyle='#c8bfa6';p.fillRect(0,0,256,192);
   p.fillStyle='#7a887e';p.fillRect(16,16,224,160);
   for(const [px,py,sc,col] of [[92,98,1,'#7d533f'],[162,92,1.06,'#4d5956'],[128,120,.78,'#b58d52']]){
    p.fillStyle=col;p.beginPath();p.ellipse(px,py+44*sc,24*sc,38*sc,0,0,PI*2);p.fill();
    p.fillStyle='#c9a382';p.beginPath();p.arc(px,py,15*sc,0,PI*2);p.fill();
    p.fillStyle='#36302a';p.beginPath();p.arc(px,py-5*sc,15*sc,PI,PI*2);p.fill();
   }
  }
  for(let i=0;i<1600;i++){p.fillStyle=g()<.5?'rgba(28,22,16,.12)':'rgba(244,236,214,.10)';p.fillRect(g()*256,g()*192,2,2)}
  const m=new T.MeshStandardMaterial({map:texture(p,4),roughness:kind===1?.78:.42,metalness:.03});
  if(ctx.assets&&kind!==1)ctx.assets.bindMaterial(m,kind===0?'photo_tram':(Math.abs(Math.round(x+z))%2?'photo_couple':'photo_family'),{clamp:true,useRoughness:false,useAO:false});
  C(x,y,z,w+.07,h+.07,.045,walnut,ry,0,0,.015);
  B(x+Math.sin(ry)*.026,y,z+Math.cos(ry)*.026,w,h,.018,m,ry);
 }

 // Reusable home furniture builders (y = floor elevation of room)
 function sofa(x,y,z,ry,colMat,len=2.1){
  const cs=Math.cos(ry),sn=Math.sin(ry),pt=(u,v)=>[x+u*cs+v*sn,z-u*sn+v*cs];
  const [bx,bz]=pt(0,-.34);
  C(x,y+.24,z,len,.36,.78,colMat,ry,0,0,.04);
  C(bx,y+.58,bz,len,.56,.22,colMat,ry,0,0,.04);
  for(const s of [-1,1]){
   const [ax,az]=pt(s*(len*.5-.11),0);
   C(ax,y+.42,az,.22,.46,.80,oak,ry,0,0,.03);
  }
  for(let i=-1;i<=1;i++){
   const [px,pz]=pt(i*(len*.28),-.16);
   C(px,y+.52,pz,.42,.34,.14,i===0?quiltOchre:enamel,ry+(i*.14),-.18,0,.04);
  }
  HBox(x,z,len,.82,y,.76,ry);
 }
 function bed(x,y,z,ry,quiltMat,wide=1.56){
  const cs=Math.cos(ry),sn=Math.sin(ry),pt=(u,v)=>[x+u*cs+v*sn,z-u*sn+v*cs];
  C(x,y+.28,z,wide,.24,2.04,oak,ry,0,0,.03);
  C(x,y+.44,z,wide-.06,.16,1.96,enamel,ry,0,0,.03);
  // Folded patterned quilt on lower two-thirds
  const [qx,qz]=pt(0,.28);
  C(qx,y+.54,qz,wide-.04,.13,1.28,quiltMat,ry,0,0,.04);
  // Headboard + 2 pillows
  const [hx,hz]=pt(0,-.98);
  C(hx,y+.62,hz,wide+.04,.82,.09,walnut,ry,0,0,.02);
  for(const s of (wide>1.2?[-.34,.34]:[0])){
   const [px,pz]=pt(s,-.66);
   C(px,y+.56,pz,.54,.12,.34,enamel,ry,.14,0,.04);
  }
  for(const sx of [-1,1])for(const sz of [-1,1]){
   const [lx,lz]=pt(sx*(wide*.5-.08),sz*.94);
   B(lx,y+.14,lz,.08,.28,.08,walnut,ry);
  }
  HBox(x,z,wide,2.08,y,.82,ry);
 }
 function wardrobe(x,y,z,ry,w=1.52){
  C(x,y+1.04,z,w,2.08,.58,walnut,ry,0,0,.025);
  const cs=Math.cos(ry),sn=Math.sin(ry);
  for(const s of [-1,1]){
   const hx=x+s*.14*cs+.30*sn,hz=z-s*.14*sn+.30*cs;
   B(hx,y+1.06,hz,.03,.24,.04,brass,ry);
  }
  HBox(x,z,w,.62,y,2.08,ry);
 }
 function tvConsole(x,y,z,ry){
  const cs=Math.cos(ry),sn=Math.sin(ry),pt=(u,v)=>[x+u*cs+v*sn,z-u*sn+v*cs];
  C(x,y+.34,z,1.56,.62,.48,walnut,ry,0,0,.025);
  B(x,y+.66,z,1.42,.015,.40,enamel,ry); // white lace doily
  // Retro CRT television
  C(x,y+.94,z,.68,.54,.44,slate,ry,0,0,.03);
  const [sx,sz]=pt(0,.225);
  B(sx,y+.96,sz,.52,.38,.02,glass,ry);
  // Rabbit-ear antenna
  R(x,y+1.21,z,x-.22*cs,y+1.58,z+.22*sn,.009,iron,5);
  R(x,y+1.21,z,x+.24*cs,y+1.54,z-.24*sn,.009,iron,5);
  const [rx,rz]=pt(.52,0);Prop('vase',rx,y+.67,rz,ry,1.05);
  HBox(x,z,1.58,.52,y,1.18,ry);
 }
 function diningSet(x,y,z,ry){
  C(x,y+.74,z,1.18,.07,.86,oak,ry,0,0,.02);
  for(const sx of [-.48,.48])for(const sz of [-.34,.34])B(x+sx,y+.37,z+sz,.06,.74,.06,walnut);
  for(const [dx,dz] of [[-.76,0],[.76,0],[0,-.68],[0,.68]]){
   C(x+dx,y+.44,z+dz,.38,.05,.38,birch,0,0,0,.015);
   for(const a of [-.14,.14])for(const b of [-.14,.14])B(x+dx+a,y+.22,z+dz+b,.04,.44,.04,oak);
  }
  Prop('teapot',x-.18,y+.78,z-.08,ry+.4,1.1);
  Prop('bowl',x+.24,y+.78,z+.12,ry,1.1);
  HBox(x,z,1.22,.90,y,.78,ry);
 }
 function studyDesk(x,y,z,ry,withTypewriter=false){
  const cs=Math.cos(ry),sn=Math.sin(ry),pt=(u,v)=>[x+u*cs+v*sn,z-u*sn+v*cs];
  C(x,y+.75,z,1.42,.06,.68,oak,ry,0,0,.02);
  const [dx,dz]=pt(.46,0);C(dx,y+.37,dz,.42,.72,.62,walnut,ry,0,0,.02);
  const [lx,lz]=pt(-.64,0);B(lx,y+.37,lz,.06,.74,.62,walnut,ry);
  // Chair tucked slightly askew
  const [cx,cz]=pt(-.16,.52);
  C(cx,y+.45,cz,.44,.05,.44,birch,ry+.25,0,0,.015);
  C(cx+.18*sn,y+.72,cz+.18*cs,.44,.48,.05,oak,ry+.25,0,0,.015);
  for(const a of [-.16,.16])for(const b of [-.16,.16])B(cx+a,y+.22,cz+b,.04,.44,.04,walnut);
  const [px,pz]=pt(-.42,-.12);Prop('lamp',px,y+.78,pz,ry,1.05);
  const [tx,tz]=pt(.08,-.04);Prop(withTypewriter?'typewriter':'book',tx,y+.78,tz,ry+.15,1.05);
  const [bx,bz]=pt(.44,-.14);Prop('book',bx,y+.78,bz,ry-.2,1.1);
  HBox(x,z,1.46,.72,y,.78,ry);
 }
 function bookcase(x,y,z,ry,w=1.55){
  const cs=Math.cos(ry),sn=Math.sin(ry),pt=(u,v)=>[x+u*cs+v*sn,z-u*sn+v*cs];
  const [backX,backZ]=pt(0,-.17);
  B(backX,y+1.05,backZ,w,2.10,.026,walnut,ry);
  for(const side of [-1,1]){
   const [u,v]=pt(side*(w*.5-.022),0);
   B(u,y+1.05,v,.044,2.10,.39,walnut,ry);
  }
  B(x,y+.13,z,w-.088,.26,.36,walnut,ry);
  B(x,y+2.075,z,w,.05,.40,oak,ry);
  const [fx,fz]=pt(0,.04);
  const cols=[red,teal,quiltOchre,sofaOlive,birch,quiltBlue];
  for(let s=0;s<4;s++){
   const sy=y+.28+s*.48;
   B(fx,sy,fz,w-.08,.04,.32,oak,ry);
   for(let k=0;k<7;k++){
    if(y===0&&ry===0&&((x===5.6&&s===2&&k===1)||(x===7.8&&((s===3&&k===2)||(s===1&&k===5)))))continue;
    const u=(k-3)*(w-.22)/7,[bx,bz]=pt(u,.06);
    const bh=.22+((k*7+s*3)%5)*.032;
    B(bx,sy+.02+bh*.5,bz,.09,bh,.22,cols[(k+s)%cols.length],ry);
   }
  }
  HBox(x,z,w,.40,y,2.10,ry);
 }
 function standFan(x,y,z){
  R(x,y,z,x,y+.06,z,.21,slate,12);
  R(x,y+.06,z,x,y+1.16,z,.024,enamel,8);
  B(x,y+1.26,z,.08,.12,.14,teal);
  R(x,y+1.26,z+.05,x,y+1.26,z+.11,.22,enamel,16);
  R(x,y+1.26,z+.09,x,y+1.26,z+.12,.18,jade,12);
 }
 function washMachine(x,y,z,ry){
  C(x,y+.44,z,.78,.86,.48,enamel,ry,0,0,.03);
  B(x-.18,y+.88,z,.34,.04,.38,teal,ry);
  B(x+.18,y+.88,z,.28,.04,.38,slate,ry);
  HBox(x,z,.80,.52,y,.88,ry);
 }
 function kitchenCounter(x,y,z,w){
  C(x,y+.42,z,w,.84,.62,tileFloor,0,0,0,.02);
  B(x,y+.85,z,w+.04,.05,.66,stone);
  // Double gas stove + black iron wok
  B(x-.55,y+.90,z,.68,.07,.42,enamel);
  R(x-.72,y+.94,z,x-.72,y+.98,z,.13,iron,12);
  R(x-.38,y+.94,z,x-.38,y+1.02,z,.19,dark,12,.09); // iron wok
  Prop('pepper',x+.32,y+.88,z-.12,0,1.15);
  Prop('sauce',x+.62,y+.88,z-.10,.4,1.15);
  Prop('thermos',x+.88,y+.88,z-.06,0,1.05);
  // Overhead hanging spice shelf
  B(x,y+1.66,z-.18,w-.3,.06,.28,oak);
  Prop('peach',x-.45,y+1.70,z-.18,0,1.1);
  Prop('milk',x+.05,y+1.70,z-.18,.3,1.1);
  HBox(x,z,w,.66,y,.88);
 }

 // --- 1. BASE COURTYARD PAVING & BUILDING STRUCTURAL SHELL ---
 Wall(0,1.5,31.2,.16,30.2,tileFloor,-.12);
 // Rain-proof building roof & floor slabs (1F y=0, 2F y=3.60, Roof y=7.20)
 const buildingH=7.20;
 // Ground floor room slabs (warm timber in living/bedrooms, tile in stairwell)
 B(-7.8,.03,-2.6,11.2,.08,14.8,woodFloor);
 B(7.8,.03,-2.6,11.2,.08,14.8,woodFloor);
 B(0,.03,-2.6,4.4,.08,15.2,tileFloor);
 // 2F floor slab (with stairwell cut-out x∈[-2.1,+2.1], z∈[-6.3,+0.4])
 const slab2F=(x0,x1,z0,z1)=>{
  const cx=(x0+x1)*.5,cz=(z0+z1)*.5,w=x1-x0,d=z1-z0;
  Wall(cx,cz,w,.24,d,concrete,3.36);
  B(cx,3.605,cz,w-.04,.02,d-.04,woodFloor);
 };
 slab2F(-13.5,-2.1,-10.0,5.0);
 slab2F(2.1,13.5,-10.0,5.0);
 slab2F(-2.1,2.1,-10.0,-6.25); // 2F north stairwell landing (doors to 201 & 202!)
 slab2F(-2.1,2.1,.45,5.0);     // 2F south stairwell balcony hallway
 // Roof slab + solid rain shelter (auto-detected by cover(ctx))
 B(0,buildingH+.16,-2.5,27.8,.34,15.6,concrete);
 B(0,6.994,-2.5,27.34,.073,15.34,plaster);
 for(const side of [-1,1]){
  B(side*13.642,3.54,5.272,.142,7.06,.144,stone)
  R(side*13.642,.14,5.445,side*13.642,7.22,5.445,.072,teal,12)
  for(const y of [.35,1.98,3.59,5.12,6.88]){
   R(side*13.642,y,5.445,side*13.642,y+.091,5.445,.088,rust,12)
   B(side*13.642,y+.045,5.322,.052,.044,.18,iron)
  }
  for(const y of [0,3.6]){
   B(side*7.8,y+3.32,4.78,11.1,.08,.105,walnut)
   B(side*7.8,y+3.32,-9.78,11.1,.08,.105,walnut)
   B(side*13.28,y+3.32,-2.5,.105,.08,14.6,walnut)
  }
 }
 HBox(0,-2.5,27.8,15.6,buildingH,.34);
 // Rooftop parapet walls, water tank & solar water heater
 for(const s of [-1,1]){
  B(0,buildingH+.75,-2.5+s*7.55,27.6,.88,.28,brick);
  B(s*13.65,buildingH+.75,-2.5,.28,.88,15.4,brick);
 }
 // Classic rooftop water tank + slanted solar heater tubes
 B(-5.5,buildingH+1.25,-4.5,3.2,1.9,2.8,stone);B(-5.5,buildingH+2.25,-4.5,3.4,.16,3.0,concrete);
 for(let i=0;i<6;i++)R(5.5+i*.32,buildingH+.5,1.2,5.5+i*.32,buildingH+1.7,-.2,.045,teal,6);
 R(5.3,buildingH+1.75,-.2,7.3,buildingH+1.75,-.2,.22,enamel,10);

 // Sashes sit inside the masonry, with the glazing behind both faces of the seal.
 const light=mat(0x56766f,'pane');
 function sash(cx,cy,z,w,h,side){
  const n=w>3.7?4:3,step=(w-.12)/n,bottom=cy-h/2,zz=z-side*.032;
  const rail=cy+h*.188;
  for(let j=0;j<=n;j++){
   const x=cx-w*.5+.06+step*j;
   B(x,cy,zz,j===0||j===n?.122:.067,h,.139,j%2?teal:iron);
   if(j<n){
    const u=x+step/2,d=step-(j===0||j===n-1?.085:.063);
    for(const [lo,hi] of [[bottom+.076,rail-.033],[rail+.033,bottom+h-.076]]){
     B(u,(lo+hi)*.5,zz,d,hi-lo,.012,light);
    }
    B(u,bottom+.112,zz+side*.063,d,.027,.039,rust);
    if(j===1)B(x+.064,cy-.12,zz-side*.099,.024,.153,.045,iron);
   }
  }
  for(const yy of [bottom+.041,rail,bottom+h-.041])B(cx,yy,zz,w-.145,.083,.15,teal);
  B(cx,bottom-.042,z+side*.156,w+.174,.105,.436,stone);
  B(cx,bottom-.101,z+side*.336,w+.124,.022,.038,rust);
  HBox(cx,z,w,.16,bottom,h);
 }

 function winWallZ(z,y,isSouth){
  // West wing (-13.5..-2.1) & East wing (2.1..13.5) with wide glazed windows
  for(const s of [-1,1]){
   const xA=s*2.1,xB=s*13.5;
   const x0=Math.min(xA,xB),x1=Math.max(xA,xB),mid=(x0+x1)*.5;
   // Bottom apron wall (0..1.05m) + lintel beam (2.65..3.36m) + corner & center piers
   Wall(mid,z,x1-x0,1.05,.32,brick,y);
   B(mid,y+3.02,z,x1-x0,.72,.32,brick);
   Wall(x0+.55,z,1.1,3.36,.34,brick,y);
   Wall(x1-.55,z,1.1,3.36,.34,brick,y);
   Wall(mid,z,1.1,3.36,.34,brick,y);
   for(const wx of [x0+3.125,x1-3.125]){
    sash(wx,y+1.855,z,4.05,1.61,isSouth?1:-1);
   }
   // Floor cornice trim band + sculpted cantilevered window rain-hoods (窗楣) + detailed AC condenser with coolant pipes
   B(mid,y+3.38,z+(isSouth?.24:-.24),x1-x0+.2,.18,.26,stone);
   for(const wx of [x0+3.125,x1-3.125]){
    const dir=isSouth?1:-1;
    C(wx,y+2.74,z+dir*.28,4.35,.11,.46,stone,0,0,0,.02);
    for(const bs of [-1.95,1.95])B(wx+bs,y+2.64,z+dir*.22,.12,.18,.30,stone);
   }
   if(isSouth){
    // Detailed AC unit on iron L-brackets + curved copper pipe entering wall
    C(x0+2.85,y+.58,z+.46,.86,.58,.36,enamel,0,0,0,.02);
    const fan=x0+2.73;
    R(fan,y+.58,z+.637,fan,y+.58,z+.646,.227,iron,20);
    R(fan,y+.58,z+.646,fan,y+.58,z+.664,.195,slate,20);
    for(let k=-4;k<=4;k++){
     const xx=k*.043;
     B(fan+xx,y+.58,z+.67,.009,2*Math.sqrt(.044-xx*xx),.01,enamel);
    }
    for(let k=0;k<8;k++)B(x0+3.12,y+.43+k*.04,z+.644,.14,.014,.014,iron);
    R(fan,y+.58,z+.668,fan,y+.58,z+.688,.046,enamel,12);
    HBox(x0+2.85,z+.46,.86,.39,y+.27,.6);
    for(const bs of [-.32,.32])B(x0+2.85+bs,y+.26,z+.36,.05,.06,.48,iron);
    R(x0+3.28,y+.48,z+.44,x0+3.46,y+.62,z+.18,.024,rust,6);
   }
  }
 }
 winWallZ(5.0,0,true);winWallZ(5.0,3.60,true);
 winWallZ(-10.0,0,false);winWallZ(-10.0,3.60,false);
 // End side walls (West x=-13.5 & East x=+13.5) — 2F West opens onto a walkable wet-stone scenic balcony!
 for(const s of [-1,1]){
  for(const y of [0,3.60]){
   if(s===-1&&y===3.60){
    // 2F West wall of 201室 split around a 1.16m scenic balcony doorway at z=0.6 (Image 2 Left!)
    Wall(-13.5,-4.99,.34,3.36,10.02,brick,y);
    Wall(-13.5,3.09,.34,3.36,3.82,brick,y);
    B(-13.5,y+2.80,.6,.34,1.12,1.24,brick);
    // Interior cracked plaster + peeled moss-green wainscoting flanking the balcony doorway
    B(-13.31,y+1.68,-4.99,.04,3.34,9.96,plaster);
    B(-13.31,y+1.68,3.09,.04,3.34,3.76,plaster);
    B(-13.28,y+.54,-4.99,.02,1.08,9.94,mintWall);
    B(-13.28,y+.54,3.09,.02,1.08,3.74,mintWall);
    // Walkable 2.4m x 7.6m wet reflective cut-stone balcony cantilevered on the west side of 201室
    Wall(-14.7,.6,2.4,.24,7.6,stone,3.36);
    B(-14.7,3.61,.6,2.36,.02,7.54,tileFloor);
    // Safety colliders along outer balcony perimeter matching the carved fretwork stone railings
    HBox(-15.82,.6,.18,7.6,3.60,1.02);
    HBox(-14.7,-3.12,2.4,.18,3.60,1.02);
    HBox(-14.7,4.32,2.4,.18,3.60,1.02);
    // Balcony roof overhang so rainwater pools cleanly at the outer edge
    B(-14.7,7.06,.6,2.55,.22,7.8,concrete);
   }else{
    Wall(s*13.5,-2.5,.34,3.36,15.0,brick,y);
   }
   B(s*13.68,y+3.38,-2.5,.24,.18,15.4,stone);
  }
 }
 // Stairwell north outer wall + south open entry arch (1F open, 2F glazed balcony window)
 Wall(0,-10,4.2,4.5,.34,plaster);
 for(const side of [-1,1])Wall(side*1.65,-10,.9,1.8,.34,plaster,4.5);
 Wall(0,-10,4.2,.9,.34,plaster,6.3);
 sash(0,5.4,-10,2.4,1.8,-1);
 // 1F Unit 1 Entry Arch + Canopy + Unit Sign ("1 单元")
 Wall(-1.8,5.0,.8,3.36,.36,plaster,0);
 Wall(1.8,5.0,.8,3.36,.36,plaster,0);
 B(0,3.02,5.0,3.0,.72,.36,plaster);
 B(0,3.26,5.88,4.6,.18,1.86,concrete);
 B(0,3.65,6.77,1.9,.58,.08,sign('1  单  元',1.9,.58,'#2c4e56','#f0e4c2'));
 // 2F Stairwell south wall with window
 Wall(0,5.0,4.2,1.05,.32,plaster,3.60);
 B(0,3.60+3.02,5.0,4.2,.72,.32,plaster);
 for(const side of [-1,1])Wall(side*1.75,5,.7,1.61,.32,plaster,4.65);
 sash(0,5.455,5,2.8,1.61,1);

 // --- 3. CENTRAL WALKABLE STAIRWELL (18 gentle steps: z=+0.45 -> z=-6.25, y=0 -> 3.60) ---
 for(let j=0;j<18;j++){
  const stepZ=.45-j*.372-.186,stepH=(j+1)*.20;
  Wall(0,stepZ,2.4,stepH,.38,stone,0);
  B(0,stepH+.01,stepZ+.16,2.4,.03,.05,slate); // stair nosing strip
  if(j%2===0){
   for(const s of [-1.14,1.14])R(s,stepH,stepZ,s,stepH+.96,stepZ,.03,iron,6);
  }
 }
 // Continuous wooden stair handrails on both sides
 for(const s of [-1.14,1.14]){
  R(s,.96,.45,s,4.56,-6.25,.045,oak,8);
  // 2F stairwell safety railing around open stairwell pit
  Wall(s*1.25,-2.9,.14,.95,6.7,iron,3.60);
 }
 // 2F south stairwell railing edge at z=0.45
 Wall(0,.45,2.5,.95,.14,iron,3.60);

 // --- 4. APARTMENT SEPARATING WALLS WITH WIDE OPEN DOORWAYS (101, 102, 201, 202) ---
 function unitWall(side,y,doorZ,roomNum){
  const x=side*2.1;
  // South segment (doorZ+.78 .. 5.0) & North segment (-10.0 .. doorZ-.78)
  const sLen=5.0-(doorZ+.78),nLen=(doorZ-.78)-(-10.0);
  if(sLen>.1)Wall(x,doorZ+.78+sLen*.5,.24,3.36,sLen,cream,y);
  if(nLen>.1)Wall(x,-10.0+nLen*.5,.24,3.36,nLen,cream,y);
  // Reveal and glazed fanlight. Only the leaf rotates, around the actual hinge pin.
  const fa=roomNum==='102'?jade:roomNum==='201'?oak:walnut
  B(x,y+3.06,doorZ,.24,.60,1.56,cream)
  for(const end of [-1,1]){
   const u=doorZ+end*.757
   B(x,y+1.38,u,.28,2.76,.073,fa)
   for(const face of [-1,1]){
    const xx=x+face*.15
    B(xx,y+1.376,u+end*.033,.057,2.752,.135,fa)
    B(xx+face*.036,y+1.38,u+end*.073,.018,2.76,.022,oak)
    B(xx,y+.105,u+end*.033,.085,.21,.157,walnut)
    const len=(end>0?sLen:nLen)-.09,z0=doorZ+end*(.87+len/2)
    B(x+face*.127,y+.53,z0,.018,1.06,len,mintWall)
    B(x+face*.145,y+.071,z0,.044,.142,len,walnut)
    B(x+face*.141,y+1.061,z0,.028,.034,len,jade)
   }
   B(x+end*.15,y+2.807,doorZ,.059,.118,1.72,fa)
   B(x+end*.186,y+2.843,doorZ,.022,.021,1.75,oak)
   for(const v of [.39,.53,.65])B(x,y+2.51,doorZ+end*v,.052,.408,.022,fa)
   for(const t of [-1,1])B(x,y+2.51+t*.088,doorZ+end*.55,.054,.023,.34,fa)
  }
  B(x,y+2.266,doorZ,.294,.094,1.45,fa)
  B(x,y+2.737,doorZ,.29,.068,1.45,fa)
  B(x,y+2.508,doorZ,.015,.405,1.44,mat(0x56766f,'pane'))
  B(x,y+.048,doorZ,.327,.063,1.44,stone)
  B(x-side*.137,y+.083,doorZ,.018,.01,1.43,brass)
  const angle=side*[1.32,1.53,1.42,1.38][(+roomNum%100-1)+(y?2:0)]
  const sn=Math.sin(angle),cs=Math.cos(angle),hx=x+side*.159,hz=doorZ-.707
  const pt=(u,v,t=0)=>[hx+sn*u+cs*t,y+v,hz+cs*u-sn*t]
  const panel=(u,v,t,w,h,d,m)=>B(...pt(u,v+.029,t),d,h,w,m,angle)
  const pin=(a,b,r,m)=>R(...pt(a[0],a[1]+.029,a[2]),...pt(b[0],b[1]+.029,b[2]),r,m,10)
  const [dx,,dz]=pt(.704,0)
  HBox(dx,dz,.064,1.408,y+.085,2.13,angle)
  for(const u of [.062,.704,1.346])panel(u,1.121,0,.124,2.13,.066,fa)
  for(const [v,h] of [[.14,.168],[.819,.117],[1.365,.125],[2.124,.124]])panel(.704,v,0,1.162,h,.066,fa)
  for(const [lo,hi] of [[.224,.761],[.878,1.303],[1.428,2.062]]){
   const v=(lo+hi)/2,h=hi-lo
   for(const u of [.383,1.025]){
    panel(u,v,0,.519,h,.03,walnut)
    panel(u,v,0,.447,h-.072,.047,fa)
    for(const dir of [-1,1]){
     panel(u+dir*.247,v,0,.025,h,.056,oak)
     panel(u,v+dir*(h/2-.012),0,.473,.024,.056,oak)
    }
   }
  }
  for(const v of [.31,1.13,1.95]){
   pin([0,v-.076],[0,v+.076],.026,brass)
   B(x+side*.13,y+v+.029,hz-.027,.066,.136,.069,brass)
   panel(.04,v,0,.08,.134,.069,brass)
  }
  for(const d of [-1,1]){
   panel(1.34,1.023,d*.038,.083,.269,.012,brass)
   pin([1.34,1.048,d*.04],[1.34,1.048,d*.103],.023,brass)
   pin([1.34,1.048,d*.103],[1.191,1.061,d*.103],.016,brass)
   pin([1.34,.961,d*.04],[1.34,.961,d*.047],.012,iron)
   panel(1.34,.946,d*.046,.009,.023,.004,iron)
   for(const v of [.908,1.135])pin([1.34,v,d*.043],[1.34,v,d*.048],.005,walnut)
  }
  // Crisp enamel blue Chinese apartment doorplate ("101", "102", "201", "202") facing stairwell
  B(x-side*.151,y+1.79,doorZ+1.195,.47,.23,.044,sign(roomNum,.47,.23,'#264860','#f2ead0'),side<0?H:-H);
  for(const end of [-1,1])R(x-side*.17,y+1.79,doorZ+1.195+end*.216,x-side*.18,y+1.79,doorZ+1.195+end*.216,.009,brass,8);
 }
 unitWall(-1,0,2.5,'101');
 unitWall(1,0,2.5,'102');
 unitWall(-1,3.60,-7.8,'201');
 unitWall(1,3.60,-7.8,'202');

 // --- 5. FURNISH 101室 (1F West — 老陈夫妇家: 客厅 + 卧室 + 厨房餐厅) ---
 {
  // Partial partition between living room & bedroom (wide 2.2m open passage at x=-5.6)
  Wall(-10.2,-2.2,6.4,3.36,.20,warmWall,0);
  Wall(-3.2,-2.2,2.0,3.36,.20,warmWall,0);
  // Partial partition between kitchen & bedroom
  Wall(-8.2,-6.5,.20,3.36,6.8,tileBath,0);
  // Living room (z=-2..+4.8)
  B(-7.6,.08,1.5,3.2,.02,2.4,rugCol);
  sofa(-7.6,0,-1.45,0,sofaOlive,2.4);
  C(-7.6,.42,.25,1.35,.06,.74,oak,0,0,0,.02); // coffee table
  for(const sx of [-.56,.56])for(const sz of [-.28,.28])B(-7.6+sx,.21,.25+sz,.05,.42,.05,walnut);
  Prop('teapot',-7.85,.46,.22,.4,1.15);Prop('cup',-7.45,.46,.32,0,1.15);Prop('thermos',-7.18,.46,.14,-.2,1.05);
  tvConsole(-7.6,0,4.15,PI);
  standFan(-4.5,0,3.85);
  wallArt(-7.6,1.88,-2.05,1.35,.92,0,0); // ink landscape painting above sofa
  wallArt(-2.32,1.82,.35,.64,.82,-H,1);  // June 14 2026 calendar
  // Dining nook (west living side)
  diningSet(-11.4,0,2.2,0);
  // Kitchen (northwest corner x=-13..-8.5, z=-9.6..-2.5)
  kitchenCounter(-11.0,0,-9.4,4.2);
  // Bedroom (northeast of 101: x=-8..-2.4, z=-9.6..-2.5)
  bed(-5.2,0,-8.5,0,quiltRose,1.65);
  C(-3.4,.32,-9.2,.52,.64,.46,oak,0,0,0,.02); // nightstand
  Prop('clock',-3.4,.66,-9.2,.2,1.15);Prop('lamp',-3.55,.66,-9.35,0,1.0);
  wardrobe(-7.6,0,-6.2,H,1.68);
  wallArt(-5.2,1.86,-9.80,.92,.66,0,2); // family portrait above bed
 }

 // --- 6. FURNISH 102室 (1F East — 林老师书香之家: 书房客厅 + 钢琴 + 卧室 + 阳台) ---
 {
  Wall(10.2,-3.2,6.4,3.36,.20,mintWall,0);
  Wall(3.2,-3.2,2.0,3.36,.20,mintWall,0);
  // Open sliding-door piers to sunlit south balcony (x=9.2..13.2, z=0.4..4.8)
  Wall(9.2,4.1,.22,3.36,1.4,cream,0);
  Wall(9.2,.8,.22,3.36,1.0,cream,0);
  B(11.2,.08,2.6,3.8,.03,4.2,tileBath);
  // Living/Study room (visible right through 1F south rain-streaked glass — Image 2 Right!)
  bookcase(5.6,0,-2.88,0,1.85);
  bookcase(7.8,0,-2.88,0,1.85);
  studyDesk(7.8,0,1.05,PI,true);
  // Upright wooden piano against west wall (x=2.7, z=-.4)
  C(2.68,.66,-.5,1.48,1.28,.58,walnut,H,0,0,.025);
  B(3.00,.74,-.5,.26,.06,1.34,enamel); // piano keys strip
  C(3.48,.46,-.5,.74,.06,.34,oak,H,0,0,.015); // piano bench
  for(const dz of [-.28,.28])B(3.48,.23,-.5+dz,.06,.46,.28,walnut);
  HBox(2.8,-.5,.9,1.52,0,1.3);
  wallArt(5.6,1.92,4.82,1.24,.84,PI,0);
  // Bedroom (north half z=-9.6..-3.5)
  bed(5.4,0,-8.5,0,quiltBlue,1.48);
  wardrobe(12.8,0,-6.8,-H,1.85);
  C(3.4,.32,-9.2,.52,.64,.46,oak,0,0,0,.02);Prop('radio',3.4,.66,-9.2,-.2,1.1);
  // Enclosed Balcony (washing machine + laundry pole + overgrown potted plants)
  washMachine(12.6,0,1.3,-H);
  R(9.5,2.45,3.2,13.1,2.45,3.2,.028,birch,6); // bamboo drying pole
  for(const [i,[lx,col]] of [[10.4,enamel],[11.3,quiltBlue],[12.2,quiltRose]].entries())ctx.drape(X+lx,F+2.45,Z+3.2,.62,.82,0,col,i!==1);
  for(const pz of [2.4,3.8]){
   ctx.pot(X+12.5,F,Z+pz,.26,.38,terracotta);
   wild.bush(X+12.5,Z+pz,.68,F+.31);
  }
 }

 // --- 7. FURNISH 201室 (2F West — 年轻三口之家: 客厅 + 餐桌 + 卧室学习角) ---
 {
  const y=3.60;
  Wall(-10.2,-2.2,6.4,3.36,.20,cream,y);
  Wall(-3.2,-2.2,2.0,3.36,.20,cream,y);
  B(-7.6,y+.08,1.5,3.4,.02,2.5,quiltBlue);
  sofa(-7.6,y,-1.4,0,sofaWarm,2.35);
  HBox(-7.6,.25,1.28,.72,y,.45);
  C(-7.6,y+.42,.25,1.28,.06,.72,birch,0,0,0,.02);
  for(const sx of [-.52,.52])for(const sz of [-.26,.26])B(-7.6+sx,y+.21,.25+sz,.05,.42,.05,oak);
  Prop('radio',-7.85,y+.46,.22,.2,1.1);Prop('tea',-7.35,y+.46,.28,0,1.15);
  tvConsole(-7.6,y,4.15,PI);
  // Open walkway from 201 living room straight to the 2F west scenic balcony doorway (z=0.6)
  wallArt(-7.6,y+1.88,-2.05,1.18,.84,0,2);
  // North bedroom & child study corner
  bed(-10.6,y,-8.4,0,quiltOchre,1.62);
  wardrobe(-12.9,y,-4.8,H,1.65);
  studyDesk(-5.2,y,-9.1,0,false);
  bookcase(-3.0,y,-4.8,-H,1.55);
  wallArt(-5.2,y+1.84,-9.80,.62,.80,0,1);
 }

 // --- 8. FURNISH 202室 (2F East — 周姐裁缝与画室: 缝纫长桌 + 布匹架 + 卧房) ---
 {
  const y=3.60;
  Wall(10.2,-2.2,6.4,3.36,.20,warmWall,y);
  Wall(3.2,-2.2,2.0,3.36,.20,warmWall,y);
  // Long tailor worktable in sunlit south living room
  C(7.6,y+.76,1.6,2.8,.07,1.05,oak,0,0,0,.02);
  for(const sx of [-1.25,1.25])for(const sz of [-.42,.42])B(7.6+sx,y+.38,1.6+sz,.07,.76,.07,walnut);
  HBox(7.6,1.6,2.85,1.1,y,.80);
  Prop('sewing',7.1,y+.81,1.65,.15,1.25);
  Prop('fold',8.25,y+.81,1.52,-.3,1.25);
  Prop('yarn',7.72,y+.81,1.88,.4,1.2);
  sofa(11.4,y,2.2,-H,sofaOlive,1.95);
  bookcase(7.6,y,-1.92,0,1.85);
  standFan(4.2,y,3.9);
  wallArt(7.6,y+1.88,4.82,1.32,.88,PI,0);
  // North bedroom
  bed(9.8,y,-8.5,0,quiltRose,1.58);
  wardrobe(12.9,y,-5.0,-H,1.68);
  C(7.9,y+.32,-9.2,.52,.64,.46,oak,0,0,0,.02);Prop('clock',7.9,y+.66,-9.2,-.15,1.1);
  // Vines cascading down the exterior south facade
  wild.vine(X-11.5,F+7.1,Z+5.25,5.8,2.2,0);
  wild.vine(X+11.2,F+7.1,Z+5.25,4.9,1.9,0);
 }

 // --- 9. NEIGHBORHOOD COURTYARD (Compound Gate, Bike Shed, Chess Table, Mailboxes, Trees) ---
 // Brick & iron front compound wall at z=+15.0 with wide 4.6m open gate
 for(const s of [-1,1]){
  Wall(s*8.8,15.0,12.8,.95,.34,brick,0);
  for(let k=0;k<9;k++)B(s*(3.0+k*1.38),1.62,15.0,.06,1.35,.06,iron);
  B(s*8.8,2.28,15.0,12.8,.07,.08,iron);
  Wall(s*2.45,15.0,.62,3.15,.62,brick,0); // gate pillars
  C(s*2.45,3.22,15.0,.78,.18,.78,stone,0,0,0,.02);
 }
 // Compound gatehouse arch: authentic Chinese pitched grey-tile roof + carved timber purlins + cleanly mounted plaque!
 B(0,3.30,15.0,5.8,.34,.68,stone);
 B(0,3.56,15.0,6.2,.12,.98,jade);
 // Pitched double-slope Chinese tile gatehouse roof sitting cleanly above y=3.62 (zero plaque clipping!)
 ctx.wedge(X,F+3.96,Z+15.32,6.4,.68,.88,slate,0);
 ctx.wedge(X,F+3.96,Z+14.68,6.4,.68,.88,slate,PI);
 C(0,4.32,15.0,6.55,.14,.24,stone,0,0,0,.03);
 for(let px=-2.8;px<=2.8;px+=.56)B(px,3.62,15.44,.07,.08,.18,walnut);
 B(0,3.22,15.40,4.4,.54,.08,sign('桂  花  苑  ·  一  号  楼',4.4,.54,'#344f48','#f2e4bc'));

 // Community bulletin board (crisp top header bar + cork notice panel below) + green resident mailboxes
 Wall(-4.4,5.42,2.1,2.05,.18,jade,0);
 B(-4.4,1.88,5.53,1.94,.28,.04,sign('小区物业通知 · 六月十四日',1.94,.28,'#2c443e','#ebe0c2'));
 B(-4.4,1.22,5.52,1.88,.96,.03,enamel);
 // Green 4-slot mailbox bank (x=+3.9, z=+5.36)
 C(3.9,1.22,5.32,1.18,.84,.28,jade,0,0,0,.02);
 for(let i=0;i<4;i++)B(3.48+i*.28,1.42,5.47,.20,.03,.02,dark);
 B(3.9,.42,5.32,.14,.84,.14,iron);
 // Readable courtyard resident note pinned cleanly inside the lower notice area (zero title overlap!)
 leaf(ctx,X-4.4,F+1.26,Z+5.56,0,['桂花苑老小区','门卫室的钥匙单','2026.06.14','一单元陈姨','101 家阳台上还晒着刚收的梅干菜，102 林老师走前说钢琴盖别锁，201 小宝的画本忘在书桌上了，202 周姐的裁缝机还没拔插头。\n\n大家都说只是去高处躲两天雨，家门都虚掩着，方便邻里互相照应。']);
 ctx.scraps.at(-1).floor=altitude(Z+5.56,X-4.4)+F;

 // Corrugated bicycle shed on the west courtyard side (x=-9.4, z=10.8)
 for(const dx of [-2.4,0,2.4])for(const dz of [-1.4,1.4])Wall(-9.4+dx,10.8+dz,.11,2.35,.11,iron,0);
 B(-9.4,2.42,10.8,5.4,.12,3.4,teal,0,.11,0);
 HBox(-9.4,10.8,5.4,3.4,2.36,.18);
 // Two parked old weathered bicycles inside the shed
 for(const [bx,bz,ba] of [[-10.4,10.9,.15],[-8.4,10.7,-.22]]){
  R(bx-.52,0.34,bz,bx-.52,0.34,bz+.05,.32,iron,12);
  R(bx+.52,0.34,bz,bx+.52,0.34,bz+.05,.32,iron,12);
  R(bx-.52,.36,bz,bx+.12,.76,bz,.022,jade,5);
  R(bx+.52,.36,bz,bx+.12,.76,bz,.022,jade,5);
  R(bx+.12,.76,bz,bx+.36,.94,bz,.022,iron,5);
  B(bx-.14,.80,bz,.22,.06,.14,walnut,ba);
 }

 // Stone chess table & 4 drum stools under an osmanthus tree on the east courtyard (x=+8.6, z=+10.4)
 R(7.6,0,10.4,7.6,.74,10.4,.28,stone,10);
 R(7.6,.74,10.4,7.6,.82,10.4,.72,enamel,14);
 HBox(7.6,10.4,1.4,1.4,0,.84);
 for(let i=0;i<4;i++){
  const a=i*H+.4,sx=7.6+Math.cos(a)*1.12,sz=10.4+Math.sin(a)*1.12;
  R(sx,0,sz,sx,.46,sz,.22,stone,10);
 }
 // Tall shady courtyard trees & overgrown flowerbeds
 wild.tree(X+11.2,Z+9.4,11.8,F);
 wild.tree(X-12.4,Z+13.4,9.6,F);
 for(const [gx,gz] of [[4.2,13.6],[11.5,13.6],[-5.2,13.6],[-11.8,7.2]]){
  wild.bush(X+gx,Z+gz,1.1+r()*.5,F);
 }
 // Courtyard outdoor clothesline rack
 for(const s of [-1,1])R(2.8+s*2.1,0,12.2,2.8+s*2.1,2.05,12.2,.04,iron,6);
 R(.7,1.98,12.2,4.9,1.98,12.2,.015,enamel,5);
 for(const [i,[cx,col]] of [[1.6,quiltBlue],[2.6,enamel],[3.8,quiltOchre]].entries())ctx.drape(X+cx,F+1.96,Z+12.2,.68,.88,0,col,i===1);

 // --- 10. HIGH-DETAIL MERGED HERO PREFABS (LOD-STREAMED, COHESIVE WITH CHINESE RESIDENTIAL ARCHITECTURE) ---
 if(ctx.prefabs){
  const P=ctx.prefabs;
  // 2F West scenic balcony off 201室: muted wet slate terrace, weathered fretwork railing, antique wooden door & ivy

  P.fretworkRailing(X-15.82,F+3.60,Z+.6,7.48,H);
  P.fretworkRailing(X-14.7,F+3.60,Z-3.12,2.24,0);
  P.fretworkRailing(X-14.7,F+3.60,Z+4.32,2.24,0);
  P.craftedDoor(X-13.5,F+3.60,Z+.6,-H,1.08);
  P.wallSwitch(X-13.26,F+4.94,Z+1.52,H);
  P.drapedArmchair(X-11.55,F+3.60,Z-.68,1.12);
  P.scholarTable(X-11.15,F+3.60,Z+2.45,.12);
  P.spindleChair(X-10.2,F+3.60,Z+2.45,-H+.2);
  P.porcelainPlanter(X-12.75,F+3.64,Z+1.82,1.04,211);
  P.ivyCurtain(X-13.72,F+6.82,Z+.6,1.85,2.15,-H,501);
  // 102室 scholar desk + brush pot + chair + porcelain vases visible cleanly through 1F south glass
  P.scholarTable(X+6.55,F+.06,Z+3.45,0);
  P.brushPot(X+6.28,F+.83,Z+3.45,.25);
  P.spindleChair(X+6.65,F+.06,Z+2.58,PI-.24);
  P.porcelainVase(X+5.134,F+1.26,Z-2.76,1.05);
  P.porcelainVase(X+7.567,F+1.74,Z-2.76,.92);
  P.porcelainVase(X+8.266,F+.78,Z-2.76,1.12);
  // Vintage enamel hanging pendant lamps inside all 4 apartments (101, 102, 201, 202)
  P.enamelPendantLamp(X-7.6,F+3.34,Z+.25,.78);
  P.enamelPendantLamp(X-11.4,F+3.34,Z+2.2,.86);
  P.enamelPendantLamp(X+6.55,F+3.34,Z+3.25,.82);
  P.enamelPendantLamp(X-7.6,F+6.94,Z+.25,.78);
  P.enamelPendantLamp(X+7.6,F+6.94,Z+1.6,.82);
  // Indoor potted porcelain planters tucked beside windows (none awkwardly outdoors on bare paving!)
  P.porcelainPlanter(X-2.85,F+.08,Z+4.15,1.02,101);
  P.porcelainPlanter(X+11.9,F+.08,Z+4.15,1.06,102);
  P.porcelainPlanter(X-2.85,F+3.68,Z+4.15,.98,201);
  P.porcelainPlanter(X+12.2,F+3.68,Z+4.15,1.02,202);
  // Sculpted wooden spindle-back chairs & scholar calligraphy brush pots
  P.spindleChair(X-6.3,F+3.66,Z-8.15,-.55);
  P.brushPot(X-5.05,F+4.40,Z-9.12,-.3);
  P.spindleChair(X+6.5,F+3.66,Z+2.55,2.7);
  P.brushPot(X+8.55,F+4.42,Z+1.72,.4);
  // Vintage bakelite wall light switches right beside all 4 interior doorways
  P.wallSwitch(X-2.24,F+1.36,Z+3.65,-H);
  P.wallSwitch(X+2.24,F+1.36,Z+3.65,H);
  P.wallSwitch(X-2.24,F+4.96,Z-6.65,-H);
  P.wallSwitch(X+2.24,F+4.96,Z-6.65,H);
 }
 // Baked weathering decals: rust streaks under every south window sill, creeping moss & grounded interior AO
 if(ctx.decals){
  const D=ctx.decals;
  for(const y of [0,3.60]){
   for(const wx of [-10.375,-5.225,5.225,10.375]){
    D.rustDrip(X+wx,F+y+.56,Z+5.19,3.8,.95,0);
   }
  }
  for(const mx of [-11.5,-7.6,-3.8,4.2,7.8,11.6]){
   D.mossPatch(X+mx,F+.42,Z+5.18,2.6,.92,0);
  }
  // Soft baked wall-floor contact AO strips inside 101, 102, 201, 202
  for(const y of [0,3.60]){
   D.bakedAO(X-7.8,F+y+.42,Z+4.81,10.8,.78,PI);
   D.bakedAO(X+7.8,F+y+.42,Z+4.81,10.8,.78,PI);
   D.bakedAO(X-7.8,F+y+.42,Z-2.06,10.6,.78,0);
   D.bakedAO(X+7.8,F+y+.42,Z-2.74,10.6,.78,0);
  }
 }
}
