// Riverside Brick Water Tower & Vintage Streetcar Depot at (-364, 252).
// Replaces a generic riverbank garden next to the western bridge with an octagonal 1960s water tower,
// an arched steel-truss tram maintenance shed, and a detailed derelict Linchuan streetcar.
import {seed} from './core.js';
import {altitude} from './relief.js';

export function depot(ctx){
 const {T,scene,mat,box,chamfer,wedge,rod,block,sign,wild}=ctx;
 const r=seed(419823),PI=Math.PI,H=PI*.5,TAU=PI*2,X=-364,Z=252,F=.16;

 const brick=mat(0x90553e,'concrete'),brickDark=mat(0x6b3e2e,'concrete'),stone=mat(0x938f82,'concrete');
 const ash=mat(0x69675e,'concrete'),plaster=mat(0xc8c0a8,'concrete'),roofTin=mat(0x4f5a57,'rust');
 const iron=mat(0x464844,'rust'),rust=mat(0x8a4d32,'rust'),brass=mat(0xc39c55,'rust'),cream=mat(0xd7ceb2,'rust');
 const tramGreen=mat(0x3a6157,'rust'),wood=mat(0x7c563a,'wood'),darkWood=mat(0x4f3624,'wood'),moss=mat(0x526133,'moss');
 const glass=new T.MeshStandardMaterial({color:0x6d9396,transparent:true,opacity:.34,roughness:.18,metalness:.14,depthWrite:false});

 const B=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>box(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz);
 const C=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0,rad=.04)=>chamfer(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz,rad);
 const W=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>wedge(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz);
 const A=(x0,y0,z0,x1,y1,z1,rad,m,n=7,r2=rad)=>rod(X+x0,F+y0,Z+z0,X+x1,F+y1,Z+z1,rad,m,n,r2);
 const K=(x,y,z,w,h,d,m,ry=0)=>{C(x,y+h*.5,z,w,h,d,m,ry,0,0,Math.min(.04,w*.2,h*.2,d*.2));block(X+x,Z+z,w,d,F+y,F+y+h,ry)};

 // Concrete depot apron with embedded steel tram tracks running north-south into the shed.
 B(0,.025,0,34,.05,34,ash);
 for(let tx of [-4.2,-2.76]){
  B(tx,.065,0,.11,.05,33.6,rust);
  for(let tz=-15.5;tz<=15.5;tz+=1.15)B(-3.48,.048,tz,2.15,.036,.22,darkWood);
 }

 // --- 1. 1960s Octagonal Brick & Concrete Water Tower (NE quadrant: +9.2, -7.8) ---
 const wx=9.2,wz=-7.8;
 // Stepped octagonal stone foundation + brick shaft (14m tall) + cantilevered concrete cistern (14..21m).
 A(wx,0,wz,wx,.75,wz,4.15,stone,8,3.95);
 A(wx,.75,wz,wx,1.25,wz,3.82,ash,8,3.62);
 A(wx,1.25,wz,wx,14.2,wz,3.38,brick,8,2.85);
 block(X+wx,Z+wz,6.8,6.8,F,F+22);
 // Eight brick corner pilasters & recessed arched ventilation slits on the shaft.
 for(let i=0;i<8;i++){
  const a=i*PI/4,sa=Math.sin(a),ca=Math.cos(a);
  A(wx+sa*3.38,1.2,wz+ca*3.38,wx+sa*2.86,14.2,wz+ca*2.86,.32,brickDark,6,.26);
  for(let level of [4.6,8.4,11.8]){
   const rad=3.32-(level-1.2)/13*.5;
   C(wx+sa*rad,level,wz+ca*rad,.72,1.42,.26,ash,a,0,0,.03);
   B(wx+sa*(rad+.06),level,wz+ca*(rad+.06),.48,1.16,.18,iron,a);
  }
  // Corbel brackets fanning out under the elevated cistern tank.
  W(wx+sa*3.35,13.65,wz+ca*3.35,.55,1.85,1.45,stone,a+PI);
 }
 // Concrete ring gallery + flared tank drum with rusted iron tension hoops.
 A(wx,14.1,wz,wx,14.75,wz,3.15,stone,12,4.45);
 A(wx,14.75,wz,wx,20.4,wz,4.42,plaster,16,4.42);
 for(let hy of [15.4,16.8,18.2,19.6])A(wx,hy,wz,wx,hy+.16,wz,4.52,rust,16,4.52);
 // Gallery catwalk safety railing around y=14.75.
 for(let i=0;i<16;i++){
  const a=i*TAU/16,a2=(i+1)*TAU/16,rr=4.72;
  A(wx+Math.sin(a)*rr,14.75,wz+Math.cos(a)*rr,wx+Math.sin(a)*rr,15.85,wz+Math.cos(a)*rr,.04,iron,5);
  A(wx+Math.sin(a)*rr,15.82,wz+Math.cos(a)*rr,wx+Math.sin(a2)*rr,15.82,wz+Math.cos(a2)*rr,.04,rust,5);
 }
 // Conical ribbed tin roof + ventilator cupola + lightning mast.
 A(wx,20.35,wz,wx,23.2,wz,4.85,roofTin,16,.95);
 A(wx,23.1,wz,wx,24.1,wz,.92,iron,10,.92);
 A(wx,24.05,wz,wx,24.85,wz,1.22,roofTin,10,.12);
 A(wx,24.8,wz,wx,27.2,wz,.06,rust,6,.02);
 // Exterior iron maintenance ladder with safety cage hoops climbing the west face.
 for(let s of [-.24,.24])A(wx-3.42,1.2,wz+s,wx-2.92,14.8,wz+s,.038,iron,5);
 for(let y=1.6;y<14.6;y+=.46){
  const rx=wx-3.42+(y-1.2)/13.6*.5;
  A(rx,y,wz-.24,rx,y,wz+.24,.022,rust,4);
 }
 // Heavy cast-iron vertical water mains descending from the cistern.
 for(let oz of [-.55,.55]){
  A(wx-1.6,0,wz+oz+2.85,wx-1.6,14.5,wz+oz+2.85,.22,oz<0?rust:iron,8);
  for(let y=2;y<14;y+=2.8)A(wx-1.6,y,wz+oz+2.85,wx-1.6,y+.14,wz+oz+2.85,.28,iron,8);
 }
 wild.vine(X+wx,F+14.8,Z+wz+4.5,8.5,2.2,0);
 wild.vine(X+wx-3.3,F+14.6,Z+wz,7.2,1.8,-H);

 // --- 2. Arched Steel-and-Glass Tram Maintenance Shed (West half: x = -3.48) ---
 const sx=-3.48,shedW=12.6,shedL=23.2,wallH=5.4,archRise=3.2;
 // Brick dwarf side walls + steel I-beam columns along east/west flanks (north & south open for walk-through!).
 for(let s of [-1,1]){
  const ex=sx+s*shedW*.5;
  K(ex,0,0,.52,1.55,shedL,brick);
  C(ex,1.62,0,.68,.16,shedL+.2,stone,0,0,0,.03);
  for(let j=-3;j<=3;j++){
   const pz=j*3.6;
   K(ex,0,pz,.48,wallH,.48,iron);
   C(ex,.35,pz,.72,.7,.72,stone,0,0,0,.04);
   // Sweeping segmented steel roof arch truss spanning across the shed.
   if(s===-1){
    const segs=8;
    for(let k=0;k<segs;k++){
     const t0=k/segs,t1=(k+1)/segs,a0=PI*(1-t0),a1=PI*(1-t1);
     const x0=sx+Math.cos(a0)*shedW*.5,y0=wallH+Math.sin(a0)*archRise;
     const x1=sx+Math.cos(a1)*shedW*.5,y1=wallH+Math.sin(a1)*archRise;
     A(x0,y0,pz,x1,y1,pz,.12,iron,6);
     A(x0,y0-.45,pz,x1,y1-.45,pz,.075,rust,5);
     A(x0,y0,pz,x0,y0-.45,pz,.045,iron,4);
     // Roof corrugated tin panels (partially missing skylights for dramatic sunlight shafts!).
     if(j<3&&!((j===0||j===1)&&(k===3||k===4))){
      const mx=(x0+x1)*.5,my=(y0+y1)*.5+.08,tilt=Math.atan2(y1-y0,x1-x0);
      B(mx,my,pz+1.8,Math.hypot(x1-x0,y1-y0)+.08,.09,3.62,(k+j)%3===0?rust:roofTin,0,0,tilt);
     }
    }
    // Horizontal steel tie rod across the arch base.
    A(sx-shedW*.5,wallH,pz,sx+shedW*.5,wallH,pz,.055,iron,5);
   }
  }
  // Longitudinal eaves beam & rain gutter.
  C(ex,wallH+.12,0,.38,.36,shedL+.6,iron,0,0,0,.03);
 }
 // Shed front pediment signboard facing the river (+Z).
 C(sx,wallH+.55,shedL*.5+.18,8.4,1.38,.2,iron,0,0,0,.04);
 B(sx,wallH+.55,shedL*.5+.3,8.1,1.18,.04,sign('临 江 有 轨 电 车 检 修 棚',8.1,1.18,'#26403d','#ebd9a8'),0);
 wild.vine(X+sx-shedW*.5,F+wallH,Z+shedL*.5+.2,4.2,1.6,0);

 // --- 3. Brand-New Detailed Model: Vintage Linchuan Streetcar (有轨电车 04 号) parked on the rails ---
 {
  const tx=sx,tz=-.6,tw=2.56,tl=11.4,floorY=.68,waistY=1.68,roofY=3.18;
  // Twin wheel bogies & steel underframe resting on the tram rails.
  C(tx,.56,tz,tw-.26,.22,tl-.3,iron,0,0,0,.04);
  for(let bz of [-3.3,3.3]){
   C(tx,.36,tz+bz,1.88,.34,2.15,iron,0,0,0,.03);
   for(let wz of [-.68,.68])for(let wx of [-.76,.76])A(tx+wx,.32,tz+bz+wz,tx+wx+.09,.32,tz+bz+wz,.31,rust,12);
  }
  // Curved lower tram body in classic Linchuan green + cream upper band + brass beltline.
  C(tx,floorY+.5,tz,tw,1.0,tl,tramGreen,0,0,0,.08);
  C(tx,waistY+.04,tz,tw+.04,.11,tl+.04,brass,0,0,0,.02);
  // Clerestory double-curve vintage streetcar roof!
  C(tx,roofY+.12,tz,tw+.08,.26,tl+.18,cream,0,0,0,.1);
  C(tx,roofY+.38,tz,tw*.66,.3,tl*.78,roofTin,0,0,0,.09);
  // Window pillars + translucent broken side glazing + interior wooden passenger benches!
  for(let s of [-1,1]){
   const ex=tx+s*(tw*.5-.06);
   for(let j=-4;j<=4;j++){
    const pz=tz+j*1.26;
    C(ex,(waistY+roofY)*.5,pz,.12,roofY-waistY,.14,cream,0,0,0,.02);
    if(j<4&&j!==1){
     const pane=new T.Mesh(new T.BoxGeometry(.04,roofY-waistY-.18,1.12),glass);
     pane.position.set(X+ex,F+(waistY+roofY)*.5,Z+pz+.63);
     scene.add(pane);
    }
   }
   // Interior longitudinal slatted wooden benches.
   C(tx+s*.88,floorY+.42,tz,.42,.08,tl-2.2,wood,0,0,0,.02);
   C(tx+s*1.06,floorY+.72,tz,.08,.56,tl-2.2,wood,0,0,0,.02);
   // Overhead leather-strap grab rails.
   A(tx+s*.55,roofY-.24,tz-4.4,tx+s*.55,roofY-.24,tz+4.4,.025,brass,6);
  }
  // Front and rear rounded motorman cabs with brass headlamp, destination board & cowcatcher.
  for(let end of [-1,1]){
   const ez=tz+end*(tl*.5+.02);
   C(tx,1.08,ez,tw-.18,.95,.26,tramGreen,0,0,0,.08);
   // Cowcatcher fender slats.
   C(tx,.34,ez+end*.34,tw-.36,.24,.48,iron,0,0,0,.03);
   // Brass cyclops headlamp.
   A(tx,1.42,ez+end*.06,tx,1.42,ez+end*.28,.17,brass,12,.14);
   A(tx,1.42,ez+end*.27,tx,1.42,ez+end*.3,.13,cream,12);
   // Destination route plate ("04 临江老桥").
   B(tx,roofY-.14,ez+end*.14,1.35,.28,.04,sign('04   临江老桥  ↔  南岸渡口',1.35,.28,'#1c2a28','#edd7a4'),end>0?0:PI);
   // Driver brass controller column inside cab.
   A(tx-.35,floorY,ez-end*.65,tx-.35,floorY+.96,ez-end*.65,.11,brass,8);
  }
  // Angled spring-loaded trolley pole reaching up toward the shed ceiling.
  A(tx,roofY+.52,tz-.4,tx,roofY+.66,tz-.4,.26,iron,8);
  A(tx,roofY+.64,tz-.4,tx,roofY+2.05,tz+3.6,.038,rust,6,.024);
  A(tx-.22,roofY+2.05,tz+3.6,tx+.22,roofY+2.05,tz+3.6,.06,brass,8);
  block(X+tx,Z+tz,tw+.1,tl+.4,F,F+roofY+.6);
  wild.vine(X+tx+tw*.5,F+roofY+.1,Z+tz+1.8,2.6,1.1,H);
 }

 // --- 4. Brick Pump House & River-View Stone Terrace (SE quadrant: +9.6, +8.5) ---
 const px=9.6,pz=8.5;
 K(px,0,pz,7.2,3.4,5.8,brick);
 C(px,3.52,pz,7.6,.24,6.2,stone,0,0,0,.05);
 // Sloped tin shed roof + brick chimney stack.
 B(px,3.96,pz,7.8,.16,6.5,roofTin,0,.12);
 K(px+2.4,3.4,pz-1.8,1.05,3.2,1.05,brickDark);
 C(px+2.4,6.68,pz-1.8,1.28,.18,1.28,stone,0,0,0,.03);
 // Timber workdoor & signage.
 C(px-3.62,1.25,pz,.16,2.3,1.25,darkWood,0,0,0,.025);
 B(px,2.78,pz+2.95,3.4,.54,.05,sign('二 号 提 水 泵 房',3.4,.54,'#3c342b','#e3d1a4'),0);

 // Courtyard trees, bushes and rusted spare bogie wheels resting by the shed wall.
 for(let [ux,uz,uh] of [[13.2,-13.5,12.5],[-13.5,-13.8,11.2],[-13.8,13.5,13.0],[13.6,13.6,10.5]]){
  wild.tree(X+ux,Z+uz,uh,F);
  wild.bush(X+ux*.92,Z+uz*.92,1.45,F);
 }
 for(let [bx,bz] of [[3.8,-13.2],[4.2,13.4],[13.8,.5],[-13.6,1.2]])wild.bush(X+bx,Z+bz,1.2+r()*.5,F);

 // Readable depot log note placed on a clear brick pedestal beside the south shed entrance.
 K(3.6,0,12.4,.88,1.05,.88,stone);
 C(3.6,1.1,12.4,1.04,.1,.98,ash,0,0,0,.025);
 B(3.6,1.52,12.46,.42,.54,.03,sign('检 修 日 志',.42,.54,'#d8caa2','#342d23'));
 ctx.scraps.push({
  x:X+3.6,y:F+1.52,z:Z+12.52,a:0,floor:altitude(Z+12.52,X+3.6)+F,
  entry:['临江电车棚','四号车的最后一次上油','2026.06.13','电车机务 · 周工','四号有轨电车昨晚刚换完新铜刷，停在检修槽上等着明天发早班。\n\n水塔里还存着半罐雨水。要是以后电力恢复，把总闸往上推，铃铛应该还能响。']
 });
}
