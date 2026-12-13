// Southbank Open-Air Cinema & Art-Deco Projection House at (-420, 420).
// Replaces a generic riverbank garden plot with a monumental stepped screen wall,
// overgrown amphitheater benches, projection house, ticket kiosk, and vintage poster boxes.
import {seed,paper,texture} from './core.js';
import {altitude} from './relief.js';

export function cinema(ctx){
 const {T,scene,mat,box,chamfer,wedge,rod,brokenEdge,block,sign,wild}=ctx;
 const r=seed(739154),PI=Math.PI,H=PI*.5,X=-420,Z=420,F=.16;

 const plaster=mat(0xc9c0a8,'concrete'),stone=mat(0x8e8a7d,'concrete'),ash=mat(0x64625a,'concrete');
 const brick=mat(0x8c5540,'concrete'),terracotta=mat(0x9a4b35,'concrete'),slate=mat(0x4b4f4b,'concrete');
 const teal=mat(0x3a5c56,'rust'),iron=mat(0x454743,'rust'),rust=mat(0x844a31,'rust'),brass=mat(0xc29a53,'rust');
 const oak=mat(0x7c573c,'wood'),walnut=mat(0x523826,'wood'),moss=mat(0x526133,'moss');

 const B=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>box(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz);
 const C=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0,rad=.04)=>chamfer(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz,rad);
 const A=(x0,y0,z0,x1,y1,z1,rad,m,n=7,r2=rad)=>rod(X+x0,F+y0,Z+z0,X+x1,F+y1,Z+z1,rad,m,n,r2);
 const K=(x,y,z,w,h,d,m,ry=0)=>{C(x,y+h*.5,z,w,h,d,m,ry,0,0,Math.min(.045,w*.2,h*.2,d*.2));block(X+x,Z+z,w,d,F+y,F+y+h,ry)};

 // Procedural weathered cinema screen canvas (stained lime plaster + faint ghosted rain-street frame).
 const screenMat=(()=>{
  const g=paper(1024,512),sr=seed(88312);
  g.fillStyle='#ccc6b2';g.fillRect(0,0,1024,512);
  // Subtle peeling limewash patches & vertical rain streaks.
  for(let i=0;i<180;i++){
   const sx=sr()*1024,sw=3+sr()*14,sh=90+sr()*380;
   const gr=g.createLinearGradient(0,0,0,sh);
   gr.addColorStop(0,'rgba(44,42,33,.28)');gr.addColorStop(1,'rgba(44,42,33,0)');
   g.fillStyle=gr;g.fillRect(sx,sr()*40,sw,sh);
  }
  // Faint sun-bleached painted border & film title stencil remnants.
  g.strokeStyle='rgba(58,72,66,.45)';g.lineWidth=14;g.strokeRect(18,18,988,476);
  g.fillStyle='rgba(66,76,72,.14)';
  g.beginPath();g.arc(512,240,145,0,PI*2);g.fill();
  g.fillStyle='rgba(52,58,52,.22)';g.textAlign='center';g.textBaseline='middle';
  g.font='bold 42px "SimSun","Microsoft YaHei"';g.fillText('请  保  持  安  静    ·    文  明  观  影',512,452);
  // Water-damaged plaster cracks & moss creeping from the lower corners.
  for(let i=0;i<18;i++){
   let cx=sr()*1024,cy=sr()*512;
   g.strokeStyle='rgba(36,33,26,.42)';g.lineWidth=1.5;g.beginPath();g.moveTo(cx,cy);
   for(let j=0;j<10;j++){cx+=(sr()-.5)*46;cy+=sr()*34;g.lineTo(cx,cy)}g.stroke();
  }
  for(let i=0;i<360;i++){
   g.fillStyle=sr()<.5?'rgba(56,74,36,.32)':'rgba(34,46,24,.26)';
   g.fillRect(sr()*1024,380+sr()*132,4+sr()*18,4+sr()*14);
  }
  return new T.MeshStandardMaterial({map:texture(g,8),roughness:.9,metalness:.02});
 })();

 // Vintage painted movie poster canvas for the entrance display cases.
 const posterMat=(title,sub,bg,accent)=>{
  const g=paper(384,512),pr=seed(title.length*913+17);
  g.fillStyle=bg;g.fillRect(0,0,384,512);
  g.strokeStyle='#e9d8ae';g.lineWidth=8;g.strokeRect(14,14,356,484);
  // Minimal retro cinema illustration (moonlit river bridge silhouette).
  g.fillStyle=accent;g.beginPath();g.arc(192,210,74,0,PI*2);g.fill();
  g.fillStyle='#1f2a29';g.fillRect(28,255,328,125);
  for(let k=0;k<5;k++){g.fillStyle=bg;g.beginPath();g.arc(72+k*60,340,22,PI,0);g.fill()}
  g.fillStyle='#f3e3ba';g.textAlign='center';g.textBaseline='middle';
  g.font='bold 54px "SimSun","Microsoft YaHei"';g.fillText(title,192,84,320);
  g.font='bold 24px "Microsoft YaHei"';g.fillText(sub,192,434,320);
  for(let i=0;i<800;i++){g.fillStyle=pr()<.5?'rgba(24,20,14,.25)':'rgba(235,222,190,.16)';g.fillRect(pr()*384,pr()*512,3,1+pr()*12)}
  return new T.MeshStandardMaterial({map:texture(g,4),roughness:.84});
 };

 // Paved courtyard floor with aisle strips.
 B(0,.025,0,34,.05,34,slate);
 B(0,.054,-1,3.6,.014,22,stone);

 // Perimeter brick screen courtyard walls with open North/South/East/West pedestrian gates.
 for(let s of [-1,1]){
  for(let side of [-1,1]){
   K(side*10.8,0,s*16.2,10.6,1.65,.48,brick);
   C(side*10.8,1.72,s*16.2,10.84,.16,.66,stone,0,0,0,.035);
   K(s*16.2,0,side*10.8,.48,1.65,10.6,brick);
   C(s*16.2,1.72,side*10.8,.66,.16,10.84,stone,0,0,0,.035);
  }
  // Decorative perimeter brick piers with chamfered stone caps.
  for(let px of [-16.2,-5.6,5.6,16.2]){
   K(px,0,s*16.2,.86,2.35,.86,brick);
   C(px,2.44,s*16.2,1.06,.2,1.06,stone,0,0,0,.04);
  }
 }

 // --- 1. Monumental Art-Deco Cinema Screen Wall (North end: z = -12.4) ---
 const sz=-12.4;
 // Main screen backing structure + raised acoustic stage plinth.
 K(0,0,sz,16.8,8.6,1.15,plaster);
 K(0,0,sz+1.45,15.6,.78,2.1,brick);
 C(0,.82,sz+1.45,15.85,.12,2.28,stone,0,0,0,.03);
 // Stepped Art-Deco crown pediment & fluted corner pylons.
 C(0,9.15,sz,11.6,1.15,1.35,plaster,0,0,0,.06);
 C(0,9.95,sz,6.4,.68,1.42,terracotta,0,0,0,.05);
 for(let s of [-1,1]){
  K(s*8.6,0,sz+.18,1.65,9.2,1.68,plaster);
  C(s*8.6,9.32,sz+.18,1.88,.26,1.92,stone,0,0,0,.05);
  // Three fluted terracotta vertical ribs on each Art-Deco pylon.
  for(let f=-1;f<=1;f++)C(s*8.6+f*.42,4.6,sz+1.06,.18,8.6,.22,terracotta,0,0,0,.025);
  // Rear diagonal concrete buttress fins bracing the screen wall against wind.
  K(s*5.2,0,sz-1.4,.62,6.4,2.2,stone);
  wedge(X+s*5.2,F+7.2,Z+sz-1.4,.62,1.8,2.2,stone,0);
  // Vintage timber PA horn speakers flanking the screen stage.
  C(s*6.4,1.62,sz+1.65,.92,1.42,.74,walnut,-s*.24,0,0,.035);
  A(s*6.4,1.88,sz+2.02,s*6.4,1.88,sz+2.1,.28,iron,12);
  A(s*6.4,1.25,sz+2.02,s*6.4,1.25,sz+2.08,.22,iron,12);
 }
 // Recessed dark molding frame + weathered cinema screen plane.
 C(0,5.05,sz+.64,13.6,6.55,.22,teal,0,0,0,.04);
 const screenMesh=new T.Mesh(new T.PlaneGeometry(12.8,5.9),screenMat);
 screenMesh.position.set(X,F+5.05,Z+sz+.78);
 screenMesh.receiveShadow=true;
 scene.add(screenMesh);
 // Cinema header signboard above screen.
 C(0,8.95,sz+.74,7.8,1.08,.16,teal,0,0,0,.03);
 B(0,8.95,sz+.84,7.4,.92,.04,sign('临 川 露 天 电 影 场',7.4,.92,'#283e3b','#f0dba7'),0);
 // Crumbling concrete break & protruding rebar on the upper-right wing of the screen cornice.
 brokenEdge(X+6.2,F+8.65,Z+sz,3.8,.45,0,plaster,rust,seed(44901));
 wild.vine(X-8.2,F+8.9,Z+sz+1.08,5.6,1.7,0);
 wild.vine(X+4.8,F+8.5,Z+sz+.82,3.4,1.2,0);

 // --- 2. Overgrown Amphitheater Wooden & Concrete Benches (7 rows, wide 3.6m center aisle) ---
 for(let row=0;row<7;row++){
  const bz=-6.8+row*1.85;
  for(let s of [-1,1]){
   const bx=s*6.65,bw=8.8;
   if(row===2&&s===-1){
    // Broken bench where a young tree grew up through the concrete!
    wild.tree(X-5.8,Z+bz,9.6,F);
    C(bx-2.2,.24,bz,3.8,.42,.56,stone,0,.06,-.12,.03);
    continue;
   }
   // Concrete bench legs + chamfered timber seat slats + slanted backrest.
   for(let lx of [-3.6,-1.2,1.2,3.6])C(bx+lx,.24,bz,.22,.48,.58,stone,0,0,0,.025);
   for(let sl of [-.14,.08])C(bx,.51,bz+sl,bw,.065,.18,oak,0,0,row===5&&s===1?.04:0,.018);
   C(bx,.86,bz+.26,bw,.32,.075,walnut,0,-.18,0,.018);
   block(X+bx,Z+bz,bw,.64,F,F+.98);
   if((row+s)%3===0)wild.grass(X+bx+s*1.8,Z+bz+.45,1.15,F);
  }
 }

 // --- 3. Two-Story Art-Deco Projection House & Ticket Kiosk (South end: z = +11.4) ---
 const pz=11.4;
 K(0,0,pz,11.6,3.4,5.4,plaster);
 // Upper recessed projection booth cabin with twin glass projection ports.
 K(0,3.4,pz-.2,7.4,2.95,4.2,terracotta);
 C(0,6.45,pz-.2,7.85,.24,4.65,stone,0,0,0,.05);
 C(0,3.48,pz,12.1,.22,5.85,stone,0,0,0,.04);
 // Twin projection ports aimed north toward the screen.
 for(let s of [-1,1]){
  C(s*1.65,4.85,pz-2.36,.92,.78,.22,iron,0,0,0,.025);
  B(s*1.65,4.85,pz-2.42,.68,.54,.08,slate);
  A(s*1.65,4.85,pz-2.44,s*1.65,4.85,pz-2.62,.16,brass,12,.12);
 }
 // Curved/cantilevered south ticket canopy + recessed brass-bar ticket window facing street (+Z).
 C(0,2.85,pz+3.45,6.8,.22,1.95,teal,0,0,0,.04);
 C(0,2.98,pz+4.36,6.9,.14,.14,brass,0,0,0,.025);
 C(0,1.45,pz+2.76,2.1,1.35,.22,walnut,0,0,0,.025);
 B(0,1.45,pz+2.82,1.82,1.08,.06,slate);
 for(let gx=-.65;gx<=.65;gx+=.26)A(gx,.92,pz+2.86,gx,1.98,pz+2.86,.016,brass,6);
 B(0,3.18,pz+4.44,4.8,.62,.05,sign('售 票 处    ·    今 晚 放 映',4.8,.62,'#2a423e','#f2dca6'),0);
 // Flanking vintage painted film poster display boxes on the south facade.
 const p1=posterMat('雨 后 长 街','今晚 19:30  ·  宽银幕','#354d4c','#d8a95d');
 const p2=posterMat('临 江 渡 口','加映纪录片  ·  35mm','#693629','#e3c178');
 for(let [sx,pm] of [[-3.95,p1],[3.95,p2]]){
  C(sx,1.65,pz+2.78,1.52,1.96,.18,walnut,0,0,0,.03);
  const m=new T.Mesh(new T.PlaneGeometry(1.34,1.76),pm);
  m.position.set(X+sx,F+1.65,Z+pz+2.89);scene.add(m);
 }
 // Rooftop rusted steel marquee frame & exterior iron ladder on the east wall.
 for(let mx=-3.2;mx<=3.2;mx+=1.6)A(mx,6.55,pz-1.8,mx,8.45,pz-1.8,.055,rust,6);
 for(let my of [7.15,8.35])A(-3.3,my,pz-1.8,3.3,my,pz-1.8,.048,iron,6);
 for(let lz of [-.26,.26])A(5.95,0,pz+lz,5.95,3.55,pz+lz,.035,iron,5);
 for(let ly=.4;ly<3.4;ly+=.42)A(5.95,ly,pz-.26,5.95,ly,pz+.26,.02,rust,4);

 // Perimeter trees & overgrown greenery framing the outdoor cinema.
 for(let [tx,tz,th] of [[-13.8,-13.4,12.2],[13.8,-13.2,11.6],[-13.5,13.4,10.8],[13.5,13.6,12.4]]){
  wild.tree(X+tx,Z+tz,th,F);
  wild.bush(X+tx*.9,Z+tz*.9,1.45,F);
 }
 for(let [bx,bz] of [[-13.5,-4],[13.5,-4],[-13.5,4.5],[13.5,4.5]])wild.bush(X+bx,Z+bz,1.25+r()*.45,F);

 // Readable story note mounted beside the south ticket booth (clear approach from +Z).
 B(-2.15,1.52,pz+2.78,.42,.56,.03,sign('排 片 表',.42,.56,'#dcd0a8','#332b22'));
 ctx.scraps.push({
  x:X-2.15,y:F+1.52,z:Z+pz+2.84,a:0,floor:altitude(Z+pz+2.84,X-2.15)+F,
  entry:['南岸露天影院','加映一场《雨后》','2026.06.14','放映员 · 老周','最后那场还没放完就下起瓢泼大雨。观众躲进放映楼屋檐下，谁都没先走。\n\n卷片盘还卡在第二本上。胶片盒子我塞在铁皮柜最上层，防潮剂换了双份。']
 });
}
