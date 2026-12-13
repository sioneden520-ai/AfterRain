// Qingshi Ferry Night-Market & Octagonal Rain Pavilion at (-196, 252).
// Replaces one generic riverbank garden plot with a walkable timber-and-tile market courtyard.
import {seed} from './core.js';
import {altitude} from './relief.js';

export function market(ctx){
 const {T,scene,mat,box,chamfer,wedge,rod,block,sign,wild,animate}=ctx;
 const r=seed(628409),R=(a,b)=>a+(b-a)*r(),pick=a=>a[Math.floor(r()*a.length)];
 const PI=Math.PI,H=PI*.5,TAU=PI*2,X=-196,Z=252,F=.16;

 const stone=mat(0x8e8a7d,'concrete'),ash=mat(0x6b685e,'concrete'),plaster=mat(0xc3baa2,'concrete');
 const tile=mat(0x414c4f,'concrete'),slate=mat(0x525753,'concrete');
 const red=mat(0x883526,'wood'),oak=mat(0x7d573b,'wood'),walnut=mat(0x543927,'wood'),bamboo=mat(0x9a8955,'wood');
 const iron=mat(0x474540,'rust'),rust=mat(0x844b31,'rust'),gold=mat(0xc49c54,'rust'),jade=mat(0x456861,'rust');
 const clothRed=mat(0x954233,'concrete'),clothBlue=mat(0x3f5e6d,'concrete'),clothOchre=mat(0xb89652,'concrete'),clothCream=mat(0xd3c7a7,'concrete');
 const moss=mat(0x5a683a,'moss'),glass=new T.MeshStandardMaterial({color:0x7ba0a3,transparent:true,opacity:.32,roughness:.18,metalness:.1,depthWrite:false});

 const B=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>box(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz);
 const C=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0,rad=.035)=>chamfer(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz,rad);
 const W=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>wedge(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz);
 const A=(x0,y0,z0,x1,y1,z1,rad,m,n=7,r2=rad)=>rod(X+x0,F+y0,Z+z0,X+x1,F+y1,Z+z1,rad,m,n,r2);
 const K=(x,y,z,w,h,d,m,ry=0)=>{C(x,y+h*.5,z,w,h,d,m,ry,0,0,Math.min(.04,w*.2,h*.2,d*.2));block(X+x,Z+z,w,d,F+y,F+y+h,ry)};

 // Stone-paved market plaza with recessed flagstone drainage seams and perimeter low curb.
 B(0,.025,0,34.4,.05,34.4,slate);
 for(let i=-5;i<=5;i++){
  B(i*3.1,.054,0,.09,.012,33.6,ash);
  B(0,.054,i*3.1,33.6,.012,.09,ash);
 }
 // Stepped brick perimeter dwarf walls leaving generous 8m walkways on all four cardinal sides.
 for(let s of [-1,1]){
  for(let side of [-1,1]){
   K(side*10.5,0,s*16.2,11.2,.86,.56,stone);
   C(side*10.5,.9,s*16.2,11.42,.14,.72,ash,0,0,0,.03);
   K(s*16.2,0,side*10.5,.56,.86,11.2,stone);
   C(s*16.2,.9,side*10.5,.72,.14,11.42,ash,0,0,0,.03);
  }
  // Corner stone lanterns/piers.
  for(let t of [-1,1]){
   const cx=s*16.1,cz=t*16.1;
   K(cx,0,cz,1.15,2.15,1.15,stone);
   C(cx,2.24,cz,1.38,.22,1.38,ash,0,0,0,.04);
   C(cx,2.56,cz,.68,.46,.68,plaster,0,0,0,.03);
   C(cx,2.88,cz,1.18,.18,1.18,tile,0,0,0,.04);
   C(cx,3.04,cz,.62,.16,.62,tile,0,0,0,.03);
  }
 }

 // Sweeping pitched tile roof helper with exposed rafters, purlins and ridge finials.
 function pitchedRoof(cx,cy,cz,w,d,h,rot=0,mRoof=tile){
  const cs=Math.cos(rot),sn=Math.sin(rot);
  const pt=(u,v,t)=>[cx+u*cs+t*sn,cy+v,cz-u*sn+t*cs];
  const slope=Math.atan2(h,d*.5),run=Math.hypot(d*.5,h);
  for(let f of [-1,1]){
   const p=pt(0,h*.5,f*d*.25);
   B(p[0],p[1],p[2],w,.13,run+.22,mRoof,rot,f*slope);
   const rCount=Math.max(4,Math.round(w/1.05));
   for(let i=0;i<=rCount;i++){
    const u=(i/rCount-.5)*(w-.2);
    const e0=pt(u,-.14,f*(d*.52+.14)),e1=pt(u,h-.16,0);
    A(e0[0],e0[1],e0[2],e1[0],e1[1],e1[2],.042,walnut,5);
   }
   const p0=pt(-w*.5,h*.04,f*d*.44),p1=pt(w*.5,h*.04,f*d*.44);
   A(p0[0],p0[1],p0[2],p1[0],p1[1],p1[2],.064,oak,6);
  }
  const r0=pt(-w*.52,h+.08,0),r1=pt(w*.52,h+.08,0);
  A(r0[0],r0[1],r0[2],r1[0],r1[1],r1[2],.14,tile,8);
  for(let s of [-1,1]){
   const fp=pt(s*(w*.5-.06),h+.28,0);
   C(fp[0],fp[1],fp[2],.32,.44,.22,tile,rot,0,-s*.24,.04);
  }
 }

 // North and South Ferry Market Gatehouses (Qing Shi Du Market).
 function gatehouse(zPos,rot,labelTxt){
  const dir=rot?1:-1;
  for(let s of [-1,1]){
   const px=s*3.45;
   // Drum stone column bases + crimson columns + dougong bracket heads.
   A(px,0,zPos,px,.48,zPos,.42,ash,12,.34);
   A(px,.46,zPos,px,4.55,zPos,.26,red,12,.23);
   block(X+px,Z+zPos,.72,.72,F,F+4.6);
   for(let st=0;st<3;st++)C(px,4.08+st*.17,zPos,.62+st*.28,.15,.68+st*.24,st===1?gold:red,0,0,0,.025);
   W(px-s*.62,3.62,zPos,.16,.58,.68,gold,s>0?-H:H);
   // Flanking buttress piers.
   K(s*5.2,0,zPos,1.65,3.25,.66,stone);
   C(s*5.2,3.34,zPos,1.88,.2,.88,ash,0,0,0,.04);
   pitchedRoof(s*5.2,3.44,zPos,2.55,2.2,.72,0,tile);
  }
  C(0,4.28,zPos,8.4,.44,.48,red,0,0,0,.03);
  C(0,3.88,zPos,7.2,.18,.34,gold,0,0,0,.02);
  // Hand-lettered wooden signboard.
  C(0,3.92,zPos-dir*.26,4.52,.98,.14,walnut,rot,0,0,.03);
  B(0,3.92,zPos-dir*.34,4.24,.82,.04,sign(labelTxt,4.24,.82,'#34261e','#e7cb8c'),rot);
  pitchedRoof(0,4.52,zPos,8.9,3.15,1.45,0,tile);
  wild.vine(X-3.45,F+4.4,Z+zPos+dir*.3,2.9,1.1,rot);
 }
 gatehouse(15.2,0,'青 石 渡 集 市');
 gatehouse(-15.2,PI,'临 江 老 渡 口');

 // Central Octagonal Rain-Catching Tea Pavilion (Ba Jiao Ting Yu Ting).
 const pavR=5.2;
 // Two-tier octagonal stone plinth with walkable cardinal steps.
 A(0,0,0,0,.22,0,pavR+1.05,ash,8,pavR+.98);
 A(0,.22,0,0,.44,0,pavR+.35,stone,8,pavR+.3);
 // Walkable entry ramps/steps on all 4 cardinal sides (low riser <= 0.22m).
 for(let k=0;k<4;k++){
  const a=k*H,sx=Math.sin(a),sz=Math.cos(a);
  B(sx*(pavR+.65),.11,sz*(pavR+.65),2.4,.22,.78,stone,a);
  B(sx*(pavR+.2),.33,sz*(pavR+.2),2.2,.22,.62,ash,a);
 }
 // 8 perimeter crimson columns, bench-railing segments (leaving 4 cardinal entrances open).
 for(let i=0;i<8;i++){
  const a=i*PI/4+PI/8,cx=Math.sin(a)*pavR,cz=Math.cos(a)*pavR;
  A(cx,.44,cz,cx,.82,cz,.34,ash,10,.26);
  A(cx,.8,cz,cx,4.42,cz,.2,red,10,.18);
  block(X+cx,Z+cz,.52,.52,F+.44,F+4.45);
  // Bracket capital and perimeter ring beam to next column.
  C(cx,4.18,cz,.52,.22,.52,gold,a,0,0,.025);
  const a2=(i+1)*PI/4+PI/8,nx=Math.sin(a2)*pavR,nz=Math.cos(a2)*pavR;
  A(cx,4.35,cz,nx,4.35,nz,.16,red,6);
  A(cx,3.92,cz,nx,3.92,nz,.085,gold,6);
  // Diagonal sides (even i: NE/SE/SW/NW) get carved timber beauty-rest benches ("Meirenkao"), leaving N/S/E/W steps open.
  if(i%2===0){
   const mx=(cx+nx)*.5,mz=(cz+nz)*.5,ba=Math.atan2(nx-cx,nz-cz)+H;
   const len=Math.hypot(nx-cx,nz-cz)-.42;
   C(mx,.88,mz,len,.11,.56,oak,ba,0,0,.025);
   C(mx+Math.sin(a+PI/8)*.26,1.34,mz+Math.cos(a+PI/8)*.26,len,.1,.14,red,ba,0,0,.02);
   for(let j=-2;j<=2;j++){
    const t=(j+2.5)/5;
    A(cx+(nx-cx)*t,.44,cz+(nz-cz)*t,cx+(nx-cx)*t,1.34,cz+(nz-cz)*t,.04,walnut,5);
   }
   block(X+mx,Z+mz,len,.58,F+.44,F+1.4,ba);
  }
  // Double-tier octagonal tiled roof ribs, eaves panels and upturned corners.
  const outR=pavR+1.65,midR=pavR*.54,eaveY=4.42,midY=6.35,topY=7.95;
  const o1=[Math.sin(a)*outR,eaveY-.32,Math.cos(a)*outR];
  const o2=[Math.sin(a2)*outR,eaveY-.32,Math.cos(a2)*outR];
  const m1=[Math.sin(a)*midR,midY,Math.cos(a)*midR];
  const m2=[Math.sin(a2)*midR,midY,Math.cos(a2)*midR];
  // Lower roof slope slab + rafters + ridge rib (tilted outward/downward).
  const midX=(o1[0]+o2[0]+m1[0]+m2[0])*.25,midZ=(o1[2]+o2[2]+m1[2]+m2[2])*.25;
  const fAng=a+PI/8,spanLow=Math.hypot(o2[0]-o1[0],o2[2]-o1[2]),runLow=Math.hypot(outR-midR,midY-(eaveY-.32));
  B(midX,(eaveY-.32+midY)*.5,midZ,spanLow*.82,.14,runLow,tile,fAng,Math.atan2(midY-(eaveY-.32),outR-midR));
  A(o1[0],o1[1]+.08,o1[2],m1[0],m1[1]+.08,m1[2],.12,tile,6);
  A(o1[0],o1[1]-.06,o1[2],o2[0],o2[1]-.06,o2[2],.075,oak,6);
  // Upturned flying eave corner tip.
  A(o1[0],o1[1]+.05,o1[2],Math.sin(a)*(outR+.55),eaveY+.12,Math.cos(a)*(outR+.55),.11,tile,6,.05);
  // Upper lantern tier drum + upper pyramidal roof.
  A(m1[0],midY-.1,m1[2],m1[0],midY+.72,m1[2],.11,red,6);
  const upR=midR+.85,u1=[Math.sin(a)*upR,midY+.62,Math.cos(a)*upR],u2=[Math.sin(a2)*upR,midY+.62,Math.cos(a2)*upR];
  const uMidX=(u1[0]+u2[0])*.25,uMidZ=(u1[2]+u2[2])*.25;
  B(uMidX,(midY+.62+topY)*.5,uMidZ,Math.hypot(u2[0]-u1[0],u2[2]-u1[2])*.68,.13,Math.hypot(upR,topY-(midY+.62)),tile,fAng,Math.atan2(topY-(midY+.62),upR));
  A(u1[0],u1[1]+.06,u1[2],0,topY+.05,0,.1,tile,6,.06);
 }
 // Bronze lotus spire finial atop the pavilion.
 A(0,7.9,0,0,8.55,0,.36,gold,12,.14);
 A(0,8.52,0,0,9.35,0,.16,gold,10,.03);

 // Interior tea table, 4 stone drum stools, and ceramic tea service.
 A(0,.44,0,0,1.12,0,.28,ash,10,.22);
 A(0,1.1,0,0,1.2,0,.92,stone,14,.9);
 block(X,Z,1.75,1.75,F+.44,F+1.22);
 for(let k=0;k<4;k++){
  const a=k*H+PI/4,sx=Math.sin(a)*1.68,sz=Math.cos(a)*1.68;
  A(sx,.44,sz,sx,.9,sz,.24,stone,10,.28);
  A(sx,.88,sz,sx,.94,sz,.27,ash,10,.26);
  block(X+sx,Z+sz,.52,.52,F+.44,F+.96);
 }
 // Teapot + three small celadon cups on the stone table.
 A(-.18,1.2, .12,-.18,1.38,.12,.11,jade,10,.07);
 A(-.18,1.38,.12,-.18,1.43,.12,.06,gold,8,.02);
 A(-.08,1.29,.12, .05,1.36,.12,.022,jade,6,.014);
 for(let [ux,uz] of [[.26,.22],[.31,-.18],[-.22,-.28]])A(ux,1.2,uz,ux,1.28,uz,.038,plaster,8,.048);

 // Six distinct artisan market stalls arranged cleanly around the courtyard perimeter.
 const lanterns=[];
 function addLantern(lx,ly,lz,scale=1,col=clothRed){
  const g=new T.Group();
  g.position.set(X+lx,F+ly,Z+lz);
  const body=new T.Mesh(new T.SphereGeometry(.22*scale,10,8),col);
  body.scale.set(1,1.28,1);body.position.y=-.34*scale;
  const capT=new T.Mesh(new T.CylinderGeometry(.11*scale,.12*scale,.06*scale,10),gold);
  capT.position.y=-.08*scale;
  const capB=capT.clone();capB.position.y=-.61*scale;
  const cord=new T.Mesh(new T.CylinderGeometry(.01,.01,.18*scale,5),iron);
  cord.position.y=-.01;
  const tassel=new T.Mesh(new T.CylinderGeometry(.035*scale,.015*scale,.24*scale,6),clothOchre);
  tassel.position.y=-.74*scale;
  g.add(body,capT,capB,cord,tassel);
  scene.add(g);
  lanterns.push({g,phase:r()*TAU,amp:.045+r()*.04});
 }

 function stallFrame(sx,sz,rot,w,d,h,awningMat,signText,bgHex,fgHex='#f2deb2'){
  const cs=Math.cos(rot),sn=Math.sin(rot);
  const pt=(u,y,v)=>[sx+u*cs+v*sn,y,sz-u*sn+v*cs];
  const sb=(u,y,v,W1,H1,D1,m,a=0,rx=0,rz=0)=>{const q=pt(u,y,v);C(q[0],q[1],q[2],W1,H1,D1,m,rot+a,rx,rz,Math.min(.028,W1*.2,H1*.2,D1*.2))};
  const sA=(u0,y0,v0,u1,y1,v1,rad,m,n=6,r2=rad)=>{const p0=pt(u0,y0,v0),p1=pt(u1,y1,v1);A(p0[0],p0[1],p0[2],p1[0],p1[1],p1[2],rad,m,n,r2)};
  // Four corner posts + sloped striped canopy roof + counter.
  for(let a of [-1,1])for(let b of [-1,1]){
   const topH=b>0?h:h-.46;
   sA(a*(w*.5-.12),0,b*(d*.5-.12),a*(w*.5-.12),topH,b*(d*.5-.12),.055,iron,6);
  }
  const sCount=8,slW=w/sCount;
  for(let i=0;i<sCount;i++){
   const u=(i+.5-sCount*.5)*slW;
   sb(u,h-.18,.04,slW-.012,.06,d+.62,i%2?clothCream:awningMat,0,.18);
  }
  // Timber counter desk & lower shelf.
  sb(0,.44,.42,w-.28,.88,.78,oak);
  sb(0,.91,.42,w-.16,.09,.92,walnut);
  const cp=pt(0,0,.42);block(X+cp[0],Z+cp[2],w-.15,.95,F,F+.96,rot);
  // Stall fascia sign.
  const sp=pt(0,h-.05,d*.5+.24);
  B(sp[0],sp[1],sp[2],w*.76,.56,.06,sign(signText,w*.76,.56,bgHex,fgHex),rot);
  return {pt,sb,sA};
 }

 // 1. Watchmaker Stall (NW).
 {
  const {pt,sb,sA}=stallFrame(-10.8,-9.2,PI*.18,4.6,2.4,2.85,clothBlue,'旧 钟 表 修 理','#26404a');
  // Slanted glass vitrine box on counter.
  const gp=pt(-.6,1.12,.42);
  const vit=new T.Mesh(new T.BoxGeometry(1.65,.36,.58),glass);
  vit.position.set(X+gp[0],F+gp[1],Z+gp[2]);vit.rotation.y=PI*.18;scene.add(vit);
  sb(-.6,.98,.42,1.68,.06,.62,walnut);
  // Hanging wall clocks on rear pegboard.
  sb(0,1.65,-.95,4.1,1.35,.12,walnut);
  for(let i=-2;i<=2;i++){
   sA(i*.74,1.82,-.86,i*.74,1.82,-.76,.22,i%2?gold:oak,14);
   sA(i*.74,1.82,-.75,i*.74,1.82,-.74,.18,clothCream,14);
  }
  addLantern(...pt(1.9,2.55,1.22),.82,clothOchre);
 }

 // 2. Secondhand Book & Print Stall (NE).
 {
  const {pt,sb}=stallFrame(10.8,-9.2,-PI*.18,4.8,2.5,2.85,jade,'旧 书 报 刊 亭','#2c4c43');
  sb(0,1.35,-1.0,4.3,2.2,.36,walnut);
  // Slanted shelves filled with varied colored books.
  for(let row=0;row<4;row++){
   const sy=.58+row*.44;
   sb(0,sy,-.85,4.15,.06,.34,oak);
   for(let j=0;j<16;j++){
    if((j+row*3)%7===0)continue;
    const bh=.22+(j*7%5)*.028;
    sb(-1.86+j*.24,sy+.03+bh*.5,-.85,.14,bh,.22,[clothRed,clothBlue,clothOchre,jade,walnut,clothCream][(j+row)%6]);
   }
  }
  // Tied newspaper stacks on counter.
  for(let k=0;k<3;k++)sb(-1.1+k*.82,1.06+k*.04,.44,.46,.22+k*.07,.34,clothCream,k*.2);
  addLantern(...pt(-2.0,2.52,1.25),.85,clothRed);
 }

 // 3. Ceramic & Tea Ware Stall (W).
 {
  const {pt,sb,sA}=stallFrame(-11.4,1.2,H,4.8,2.4,2.78,clothOchre,'青 瓷 杂 货 铺','#5c422c');
  // Ceramic jars & celadon vases arranged across counter & side crate.
  for(let j=-3;j<=3;j++){
   const ux=j*.56,vh=.26+((j+4)%3)*.12,vr=.11+((j+3)%2)*.05;
   sA(ux,.95,.36,ux,.95+vh*.65,.36,vr*.75,[jade,plaster,rust,clothBlue][(j+4)%4],10,vr);
   sA(ux,.95+vh*.65,.36,ux,.95+vh,.36,vr,[jade,plaster,rust,clothBlue][(j+4)%4],10,vr*.52);
  }
  sb(2.8,.32,.4,.92,.64,.72,oak,.22);
  addLantern(...pt(0,2.48,1.18),.88,clothRed);
 }

 // 4. Noodle & Tea Cart Stall (E).
 {
  const {pt,sb,sA}=stallFrame(11.4,1.2,-H,4.6,2.4,2.82,clothRed,'渡 口 早 茶 面 摊','#6b2f24');
  // Twin steamer pots & stacked porcelain bowls on the counter.
  for(let s of [-1,1]){
   sA(-.9+s*.36,.95,.38,-.9+s*.36,1.42,.38,.26,bamboo,12);
   sA(-.9+s*.36,1.42,.38,-.9+s*.36,1.52,.38,.27,oak,12,.14);
  }
  for(let j=0;j<4;j++)sA(.65+j*.24,.95,.42,.65+j*.24,1.06+j*.04,.42,.085,plaster,10,.11);
  // Outdoor folding wooden table + 2 stools in front.
  sb(.2,.38,2.25,1.24,.72,.84,oak,.08);
  sb(-1.0,.24,2.2,.38,.46,.38,walnut,.3);sb(1.3,.24,2.3,.38,.46,.38,walnut,-.2);
  addLantern(...pt(0,2.5,1.2),.92,clothRed);
 }

 // 5. Lantern & Bamboo Craft Stall (SW).
 {
  const {pt,sb,sA}=stallFrame(-10.5,9.6,PI*.82,4.4,2.3,2.88,clothRed,'花 灯 竹 编 坊','#613027');
  sA(-1.9,2.4,1.1,1.9,2.4,1.1,.035,bamboo,6);
  for(let j=-2;j<=2;j++)addLantern(...pt(j*.76,2.4,1.1),.66+Math.abs(j%2)*.14,j%2?clothOchre:clothRed);
  // Woven bamboo baskets on counter.
  for(let j=-1;j<=1;j++)sA(j*1.05,.95,.4,j*1.05,1.34,.4,.28,bamboo,10,.36);
 }

 // 6. Hardware & Tinker Bench (SE).
 {
  const {pt,sb,sA}=stallFrame(10.5,9.6,-PI*.82,4.4,2.3,2.75,iron,'五 金 修 补 铺','#363c3a');
  sb(-.8,1.08,.45,.52,.28,.34,rust,.12);
  sb(.7,1.04,.4,.42,.22,.26,iron,-.24);
  for(let j=0;j<4;j++)sA(-1.4+j*.32,.05,1.15,-1.4+j*.32,.72,1.15,.055,j%2?rust:iron,8);
  addLantern(...pt(-1.8,2.45,1.1),.78,clothOchre);
 }

 // Overhead festoon cables with gently swaying lanterns radiating from the central pavilion.
 const anchors=[
  [-10.2,-8.4,2.95],[10.2,-8.4,2.95],[-10.6,1.2,2.88],[10.6,1.2,2.88],
  [-9.8,9.0,2.95],[9.8,9.0,2.95],[0,14.8,4.45],[0,-14.8,4.45]
 ];
 for(let [ax,az,ay] of anchors){
  const ang=Math.atan2(ax,az),sx=Math.sin(ang)*5.5,sz=Math.cos(ang)*5.5,sy=4.32;
  const segs=5;
  for(let k=0;k<segs;k++){
   const t0=k/segs,t1=(k+1)/segs;
   const sag=t=>4*t*(1-t)*.85;
   const x0=sx+(ax-sx)*t0,y0=sy+(ay-sy)*t0-sag(t0),z0=sz+(az-sz)*t0;
   const x1=sx+(ax-sx)*t1,y1=sy+(ay-sy)*t1-sag(t1),z1=sz+(az-sz)*t1;
   A(x0,y0,z0,x1,y1,z1,.015,iron,4);
   if(k===1||k===3)addLantern(x1,y1,z1,.72,k===1?clothRed:clothOchre);
  }
 }

 // Lush courtyard trees, moss-rimmed planters, and creeping vines.
 for(let [tx,tz,th] of [[-14.2,-14.1,11.5],[14.2,-14.1,10.2],[-14.2,14.1,12.4],[14.2,14.1,9.8]]){
  wild.tree(X+tx,Z+tz,th,F);
  C(tx,.32,tz,2.3,.64,2.3,stone,0,0,0,.05);
  B(tx,.65,tz,1.9,.08,1.9,moss);
 }
 for(let [bx,bz] of [[-6.5,-13.5],[6.5,-13.5],[-6.5,13.5],[6.5,13.5],[-14,-4.5],[14,-4.5],[-14,5.5],[14,5.5]]){
  wild.bush(X+bx,Z+bz,1.1+r()*.55,F);
 }

 // Gentle lantern wind sway animation.
 animate(t=>{
  for(const {g,phase,amp} of lanterns){
   g.rotation.z=Math.sin(t*1.45+phase)*amp;
   g.rotation.x=Math.cos(t*1.12+phase*.7)*amp*.7;
  }
 });

 // Readable note left beside the south gatehouse pier (clear walkable approach).
 ctx.scraps.push({
  x:X+3.45,y:F+1.52,z:Z+15.62,a:0,floor:altitude(Z+15.62,X+3.45)+F,
  entry:['青石渡集市','最后一炉炭火','2026.06.14','早茶摊主 · 阿芳','渡口停航前那晚，整条街的红灯笼都没摘。\n\n我在亭子中间留了一壶刚沏好的茉莉花茶。要是天晴了有人路过，坐下来歇歇脚吧。']
 });
 B(3.45,1.52,15.56,.42,.56,.03,sign('渡 口 告 示',.42,.56,'#d8caa2','#342d23'));
}
