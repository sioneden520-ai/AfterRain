// South-Bank Drydock & Stranded River Freighter ("Linchuan Cargo 07") at (-308, 476).
// Replaces a generic south-bank garden plot with a sunken concrete slipway, a listing 18.5m rusted river vessel,
// a 15.5m steel truss gantry crane, and an overgrown riverside repair workshop.
import {seed,paper,texture} from './core.js';
import {altitude} from './relief.js';

export function drydock(ctx){
 const {T,scene,mat,box,chamfer,wedge,rod,brokenEdge,block,sign,wild}=ctx;
 const r=seed(941267),PI=Math.PI,H=PI*.5,TAU=PI*2,X=-308,Z=476,F=.16;

 const conc=mat(0x888477,'concrete'),ash=mat(0x636159,'concrete'),slate=mat(0x4a4f4c,'concrete');
 const hullRed=mat(0x783929,'rust'),hullTeal=mat(0x3b5856,'rust'),hullWhite=mat(0xc9c2ab,'concrete');
 const steel=mat(0x4b4e49,'rust'),rust=mat(0x84472c,'rust'),craneYel=mat(0xb38a3d,'rust');
 const brass=mat(0xba954e,'rust'),wood=mat(0x735036,'wood'),darkWood=mat(0x4b3322,'wood');
 const moss=mat(0x4d5e2f,'moss'),glass=mat(0x526e72,'glass');

 const B=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>box(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz);
 const C=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0,rad=.04)=>chamfer(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz,rad);
 const W=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>wedge(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz);
 const A=(x0,y0,z0,x1,y1,z1,rad,m,n=8,r2=rad)=>rod(X+x0,F+y0,Z+z0,X+x1,F+y1,Z+z1,rad,m,n,r2);
 const K=(x,y,z,w,h,d,m,ry=0)=>{C(x,y+h*.5,z,w,h,d,m,ry,0,0,Math.min(.045,w*.2,h*.2,d*.2));block(X+x,Z+z,w,d,F+y,F+y+h,ry)};

 // Procedural rusted draft-mark gauge plate for the drydock wall.
 const draftMat=(()=>{
  const g=paper(256,512),dr=seed(4077);
  g.fillStyle='#3d423e';g.fillRect(0,0,256,512);
  g.fillStyle='#dcd2b4';g.font='bold 42px monospace';g.textAlign='left';
  for(let i=0;i<10;i++){
   const y=44+i*46;
   g.fillRect(16,y-6,i%2===0?64:38,8);
   if(i%2===0)g.fillText((6-i*.5).toFixed(0)+' M',94,y+12);
  }
  for(let i=0;i<75;i++){
   g.fillStyle=dr()<.6?'rgba(110,48,22,.34)':'rgba(44,58,28,.28)';
   g.fillRect(dr()*256,dr()*512,3+dr()*24,10+dr()*64);
  }
  return new T.MeshStandardMaterial({map:texture(g,4),roughness:.84,metalness:.22});
 })();

 // Heavy weathered concrete drydock apron & embedded crane tracks.
 B(0,.025,0,34.4,.05,34.4,ash);
 B(-3.2,.06,0,9.4,.04,26.8,slate);
 // Embedded steel gantry crane tracks running North-South along x = +4.4 and x = +12.6.
 for(let rx of [4.4,12.6]){
  B(rx,.07,0,.18,.06,31.2,rust);
  for(let rz=-14.5;rz<=14.5;rz+=1.6)B(rx,.052,rz,.68,.025,.24,conc);
 }

 // Drydock stepped concrete side embankments (low curbs around the slipway, leaving open walkways all around).
 for(let s of [-1,1]){
  const ex=-3.2+s*5.2;
  K(ex,0,0,1.1,1.08,24.6,conc);
  C(ex,1.14,0,1.24,.12,24.8,ash,0,0,0,.03);
  // Heavy iron mooring bollards along the quay walls.
  for(let bz of [-9.5,-3.2,3.2,9.5]){
   A(ex,1.2,bz,ex,1.68,bz,.22,steel,10,.18);
   C(ex,1.72,bz,.54,.12,.34,rust,0,0,0,.02);
  }
 }
 // Draft gauge plaque on the inner east dock wall.
 const gauge=new T.Mesh(new T.PlaneGeometry(.9,1.8),draftMat);
 gauge.position.set(X+1.44,F+.64,Z-7.5);gauge.rotation.y=-H;scene.add(gauge);

 // --- 1. Stranded Rusted River Freighter ("临川货 07 号", listing 7 deg to port at x = -3.2, z = 0) ---
 const sx=-3.2,list=.115; // slight 6.6 deg list to port (-X)
 // Concrete keel blocks supporting the stranded hull.
 for(let kz=-7.5;kz<=7.5;kz+=3.0){
  K(sx,0,kz,2.2,.68,.76,conc);
  B(sx,.72,kz,2.0,.14,.62,darkWood);
 }
 // Main lower steel hull (red oxide anti-fouling lower + teal-grey freeboard) with solid collision volume.
 C(sx,1.62,.5,5.1,1.72,13.6,hullRed,0,0,list,.08);
 C(sx-.15,2.78,.5,5.32,1.16,13.9,hullTeal,0,0,list,.06);
 block(X+sx,Z+.2,5.6,18.8,F+.5,F+4.6);
 // Pointed multi-plate steel ship bow pointing North (z = -6.2..-10.2) with vertical flared stem post.
 for(let s of [-1,1]){
  C(sx+s*1.24,1.66,-8.15,.52,1.74,4.35,hullRed,s*.56,0,list,.05);
  C(sx-.14+s*1.28,2.82,-8.25,.48,1.18,4.45,hullTeal,s*.56,0,list,.04);
 }
 C(sx-.08,2.18,-7.55,2.95,1.72,2.4,hullRed,0,0,list,.06);
 C(sx-.18,3.18,-7.75,3.15,.28,2.9,hullTeal,0,0,list,.04); // forecastle deck
 A(sx-.02,.85,-9.85,sx-.24,3.55,-10.2,.24,hullTeal,8,.18); // angled steel bow stem post
 // Painted nameboards mounted flush along the straight hull freeboard (w=3.4 along hull Z when ry=±H).
 B(sx+2.56,2.78,-3.6,3.4,.56,.08,sign('临 川 货  0 7',3.4,.56,'#2a3e3c','#e4d7b0'),H,0,0);
 B(sx-2.80,2.22,-3.6,3.4,.56,.08,sign('临 川 货  0 7',3.4,.56,'#2a3e3c','#e4d7b0'),-H,0,0);
 // Rusted bow anchor + dangling heavy anchor chain spilling onto the concrete slipway.
 A(sx+1.45,2.75,-8.6,sx+2.15,.18,-9.2,.09,rust,7);
 C(sx+2.15,.24,-9.35,.88,.34,.56,steel,.4,0,.2,.03);
 // Coaming & half-collapsed wooden cargo hatch covers over the midship hold (z = -4.2..+2.8).
 for(let s of [-1,1])C(sx-.22+s*2.15,3.52,-.7,.42,.74,7.4,hullTeal,0,0,list,.03);
 C(sx-.22,3.52,-4.4,4.7,.74,.42,hullTeal,0,0,list,.03);
 C(sx-.22,3.52,3.0,4.7,.74,.42,hullTeal,0,0,list,.03);
 // Crooked weathered timber hatch planks (some broken open revealing mossy hold interior).
 for(let hz=-3.8;hz<=2.4;hz+=.78){
  if(Math.abs(hz+.7)<1.1)continue; // open breached bay
  C(sx-.26,3.88,hz,4.1,.11,.56,wood,(r()-.5)*.08,(r()-.5)*.06,list+(r()-.5)*.14,.02);
 }
 // Moss & weeds growing inside the breached cargo hold!
 B(sx-.18,3.26,-.7,3.6,.22,2.6,moss,0,0,list);
 wild.bush(X+sx-.2,Z-.7,1.45,F+3.2);
 wild.vine(X+sx+2.45,F+3.3,Z-1.4,2.8,2.2,H);
 wild.vine(X+sx-2.65,F+2.9,Z+1.2,2.5,2.0,-H);

 // Stern 2-deck Wheelhouse / Bridge Superstructure (z = +4.2..+7.8).
 C(sx-.26,4.52,5.6,4.6,2.15,3.9,hullWhite,0,0,list,.05);
 // Shattered 3D parallax glass wheelhouse windows (`archGlass3DApoc`).
 B(sx-.36,5.08,3.66,3.8,.92,.14,glass,0,0,list);
 for(let s of [-1,1])B(sx-.36+s*2.32,5.08,5.4,.14,.92,2.6,glass,0,0,list);
 // Overhanging bridge wing visor + crooked navigation mast & rusted funnel stack.
 C(sx-.38,5.72,5.4,5.4,.18,4.5,steel,0,0,list,.03);
 A(sx-.45,5.78,6.6,sx-.62,8.15,6.6,.56,hullRed,12,.48);
 A(sx-.58,7.6,6.6,sx-.63,8.18,6.6,.52,steel,12,.5);
 A(sx-.38,5.78,4.6,sx-.75,9.65,4.4,.11,rust,7,.06);
 A(sx-1.85,8.25,4.45,sx+1.15,8.65,4.45,.055,steel,6); // tilted radar crossbar
 // Stern rudder & rusted bronze propeller peeking under the transom (z = +8.2).
 C(sx,1.25,8.2,.24,1.35,1.25,rust,0,0,list,.03);
 A(sx,1.25,7.4,sx,1.25,8.05,.22,brass,10);

 // --- 2. 15.5m Steel Truss Gantry Crane (龙门吊, East rails x = +4.4..+12.6, z = -3.8) ---
 const cz=-3.8;
 // Four A-frame steel legs straddling the crane rails.
 for(let lx of [4.4,12.6]){
  for(let dz of [-3.2,3.2]){
   K(lx,0,cz+dz,.92,.78,.92,steel);
   A(lx,.72,cz+dz,lx,13.6,cz+dz*.38,.26,craneYel,8,.2);
  }
  // Diagonal cross-bracing between fore and aft legs.
  for(let h=1.8;h<=10.8;h+=3.0){
   const s1=1-(h/13.6)*.62,s2=1-((h+3)/13.6)*.62;
   A(lx,h,cz-3.2*s1,lx,h+3,cz+3.2*s2,.09,steel,6);
   A(lx,h,cz+3.2*s1,lx,h+3,cz-3.2*s2,.09,steel,6);
  }
  // Horizontal tie beam along the bogie base.
  C(lx,.52,cz,.68,.56,7.2,craneYel,0,0,0,.03);
 }
 // Main overhead steel box-girder beam cantilevering out over the freighter's cargo hold (x = -5.4..+14.2)!
 C(4.4,13.85,cz,19.8,1.35,2.6,craneYel,0,0,0,.05);
 for(let gx=-4.6;gx<=13.6;gx+=2.6)C(gx,13.85,cz+1.34,.22,1.28,.18,rust,0,0,0,.02);
 // Operator cabin suspended under the girder (with shattered glass windows).
 C(4.2,12.15,cz+1.65,2.4,2.1,2.2,craneYel,0,0,0,.04);
 B(4.2,12.25,cz+.54,1.9,1.1,.12,glass);
 B(2.98,12.25,cz+1.65,.12,1.1,1.6,glass);
 // Trolley & frozen steel cables dangling a rusted heavy lifting hook above the open hold!
 C(-1.6,13.02,cz,2.2,.56,2.1,steel,0,0,0,.03);
 for(let s of [-1,1])A(-1.6+s*.42,12.8,cz,-1.6+s*.28,7.4,cz,.035,steel,5);
 C(-1.6,7.15,cz,.78,.72,.44,craneYel,0,0,0,.03);
 A(-1.6,6.8,cz,-1.6,6.1,cz,.09,rust,7,.06);
 wild.vine(X+4.4,F+13.1,Z+cz+1.3,6.4,1.8,0);
 wild.vine(X+12.6,F+13.1,Z+cz-1.2,5.8,1.6,PI);

 // --- 3. Overgrown Riverside Repair Workshop Shed (修船工棚, SE corner x = +10.2, z = +10.4) ---
 const wx=10.2,wz=10.4;
 K(wx,0,wz+3.6,9.2,4.2,.44,conc);
 K(wx+4.4,0,wz,.44,4.2,7.2,conc);
 // Front steel support columns (west side left completely open so player can walk inside).
 for(let px of [wx-4.3,wx,wx+4.3])A(px,0,wz-3.4,px,4.15,wz-3.4,.14,steel,7);
 // Sloped corrugated rusted roof (west bay partially collapsed with jagged brokenEdge & bent rebar).
 B(wx+1.6,4.45,wz,6.6,.18,7.8,rust,0,.08,0);
 brokenEdge(X+wx-1.8,F+4.35,Z+wz,6.6,.22,H,conc,rust,r);
 B(wx-3.2,3.72,wz,2.8,.14,6.4,steel,0,.08,.36); // collapsed roof sheet leaning inward
 // Heavy workshop steel bench, spare bronze propeller leaning on rear wall & oxidized oil drums.
 K(wx+1.2,0,wz+2.4,4.6,.94,1.15,steel);
 C(wx+1.2,.98,wz+2.4,4.78,.08,1.25,wood,0,0,0,.02);
 // Spare ship propeller leaning against the east wall.
 A(wx+3.8,1.15,wz-1.2,wx+4.15,1.15,wz-1.2,.24,brass,10);
 for(let b=0;b<3;b++){
  const a=b*TAU/3+.3;
  C(wx+3.72,1.15+Math.sin(a)*.58,wz-1.2+Math.cos(a)*.58,.08,.76,.34,brass,0,a,0,.02);
 }
 // Oxidized steel oil drums & coiled cable spool.
 for(let [dx,dz,tip] of [[wx-2.8,wz+1.8,0],[wx-1.9,wz+2.2,0],[wx-2.4,wz+.8,H]]){
  if(!tip){A(dx,0,dz,dx,.94,dz,.32,rust,10);block(X+dx,Z+dz,.68,.68,F,F+.96)}
  else A(dx-.42,.32,dz,dx+.42,.32,dz,.32,hullTeal,10);
 }
 B(wx,4.12,wz-3.48,4.6,.72,.08,sign('临 川 南 岸 修 船 坞',4.6,.72,'#2c3836','#e2cfa0'));
 wild.vine(X+wx+1.5,F+4.4,Z+wz-3.65,3.2,2.4,PI);

 // Wild coastal trees, bushes & scattered rusted plates along the perimeter.
 for(let [tx,tz,th] of [[-12.6,-12.2,13.4],[-13.2,11.6,11.8],[12.8,-12.6,12.2],[-12.4,1.4,9.8]]){
  wild.tree(X+tx,Z+tz,th,F);wild.bush(X+tx*.88,Z+tz*.88,1.5,F);
 }
 for(let [bx,bz] of [[-9.6,-5.8],[-9.8,6.4],[6.4,-11.8],[2.4,13.6],[-8.4,13.2]]){
  wild.bush(X+bx,Z+bz,1.1+r()*.55,F);
 }

 // Drydock control board & readable story scrap at (x = +6.4, z = +3.2) — clear open walkway!
 K(6.4,0,3.2,.96,1.88,.34,steel);
 B(6.4,1.38,3.39,.44,.56,.03,sign('船 坞 调 度 志',.44,.56,'#dcd0a8','#332b22'));
 ctx.scraps.push({
  x:X+6.4,y:F+1.38,z:Z+3.46,a:0,floor:altitude(Z+3.46,X+6.4)+F,
  entry:['南岸修船坞','07 号船坞进水记录','2026.06.15','船坞调度 · 曹师傅','临川货 07 号刚坐上龙骨墩，主水泵就断了电。外面江水比闸门高出半人，我们只能先把闸阀焊死。\n\n吊车里还留着半箱备用螺栓和铜叶轮，船壳底板没穿，等哪天江水退了，它还能重新下水。']
 });
}
