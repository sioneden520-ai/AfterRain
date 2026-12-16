import {seed,paper,texture} from './core.js'
import {altitude} from './relief.js'
import {leaf} from './writing.js'

// 临江苔石老洋楼 · 旧书阁 (Walkable 2-storey unified mossy cut-stone heritage villa at (-308, 252))
// Ground floor: continuous cut-stone arched colonnade + wet slate pavers + 3-bay recessed bronze study window
// looking directly into a richly furnished scholar study (bookcases, porcelain vases, enamel lamp, scholar table).
// Second floor: cracked plaster + moss-green wainscoting, antique carved wooden balcony door with frosted transom
// & brass hardware opening onto a river-view wet-stone veranda with Chinese geometric fretwork stone railings.
export function villa(ctx){
 const {T,scene,mat,box,chamfer,wedge,rod,block,wild,sign}=ctx;
 const r=seed(704219),PI=Math.PI,H=PI*.5;
 const X=-308,Z=252,F=.16;

 // 100% unified mossy cut-stone & antique wood PBR palette (all running through core.js pbrCity- weathering!)
 const P=ctx.pbr;
 const ashlar=P('ashlar_stone',{color:0xa3a79c,normalScale:1.12,aoIntensity:.84,roughness:.88,envMapIntensity:.58,tileM:2.35});
 const stoneTrim=P('ashlar_stone',{color:0x8c9187,normalScale:1.05,aoIntensity:.82,roughness:.90,envMapIntensity:.54,tileM:2.0});
 const wetSlate=P('wet_stone_floor',{color:0x727874,normalScale:.95,aoIntensity:.76,roughness:.72,envMapIntensity:.82,tileM:2.2});
 const plaster=P('aged_plaster',{color:0xb8b09c,normalScale:.92,aoIntensity:.76,roughness:.88,envMapIntensity:.52,tileM:2.2});
 const wainscot=P('aged_plaster',{color:0x5f705c,normalScale:.96,aoIntensity:.80,roughness:.86,envMapIntensity:.52,tileM:2.2});
 const timber=P('weathered_wood',{color:0xa28a72,normalScale:1.05,aoIntensity:.78,roughness:.82,envMapIntensity:.58,tileM:2.0});
 const darkWood=P('weathered_wood',{color:0x76604d,normalScale:1.08,aoIntensity:.82,roughness:.84,envMapIntensity:.54,tileM:1.9});
 const bronze=P('patina_metal',{color:0x7a8278,normalScale:.92,metalness:.50,roughness:.66,envMapIntensity:.86,tileM:1.8});
 const roofTile=mat(0x3d4748,'concrete');
 const pane=mat(0x527470,'pane'); // Codex transparent rain-streaked OPEN_BAY glazing!
 const brass=mat(0xb28d4b,'rust');
 const bookCols=[mat(0x6e3528,'wood'),mat(0x3a524e,'wood'),mat(0x8c6d3f,'wood'),mat(0x4a553e,'wood'),mat(0x5a4332,'wood')];

 const B=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>box(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz);
 const C=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0,rad=.03)=>chamfer(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz,rad);
 const W=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>wedge(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz);
 const R=(x1,y1,z1,x2,y2,z2,rad,m,n=6,r2=rad)=>rod(X+x1,F+y1,Z+z1,X+x2,F+y2,Z+z2,rad,m,n,r2);
 const HBox=(x,z,w,d,y,h,ry=0)=>block(X+x,Z+z,w,d,F+y,F+y+h,ry);
 const Wall=(x,z,w,h,d,m,y=0)=>{B(x,y+h*.5,z,w,h,d,m);HBox(x,z,w,d,y,h)};

 // Framed bamboo / misty mountains ink scroll helper
 function scrollArt(x,y,z,w,h,ry,bamboo=false){
  const p=paper(256,320),g=seed(bamboo?9211:9247);
  p.fillStyle='#cfc6ae';p.fillRect(0,0,256,320);
  if(bamboo){
   p.strokeStyle='#39483b';p.lineWidth=4;
   for(const [sx,ang] of [[96,-.08],[146,.06]]){
    p.beginPath();p.moveTo(sx,300);p.lineTo(sx+ang*220,40);p.stroke();
    for(let k=0;k<7;k++){
     const lx=sx+ang*(k*32),ly=260-k*32;
     p.fillStyle='#3d4e3e';
     for(let j=-1;j<=1;j++){
      p.beginPath();p.ellipse(lx+j*18,ly-8,20,4,j*.55-.2,0,PI*2);p.fill();
     }
    }
   }
  }else{
   p.fillStyle='#7e8c81';p.beginPath();p.moveTo(0,220);p.quadraticCurveTo(72,110,136,188);p.quadraticCurveTo(196,122,256,196);p.lineTo(256,320);p.lineTo(0,320);p.fill();
   p.fillStyle='#4a594e';p.beginPath();p.moveTo(0,255);p.quadraticCurveTo(92,168,176,232);p.quadraticCurveTo(222,198,256,245);p.lineTo(256,320);p.lineTo(0,320);p.fill();
  }
  p.fillStyle='#8c382a';p.fillRect(204,38,16,28);
  for(let i=0;i<1600;i++){p.fillStyle=g()<.5?'rgba(28,24,16,.12)':'rgba(238,230,206,.09)';p.fillRect(g()*256,g()*320,2,2)}
  const m=new T.MeshStandardMaterial({map:texture(p,4),roughness:.84});
  C(x,y,z,w+.08,h+.08,.045,darkWood,ry,0,0,.012);
  B(x+Math.sin(ry)*.025,y,z+Math.cos(ry)*.025,w,h,.016,m,ry);
 }

 // Recessed 3-bay bronze-and-timber window with carved mossy stone sill (matches Image 2 Right!)
 function studyWindow(cx,cy,z,w,h,side=1){
  const zz=z-side*.06,n=3,step=(w-.16)/n,bot=cy-h*.5,transY=cy+h*.22;
  // Deep stone jamb reveals & carved overhanging sill
  C(cx,bot-.09,z+side*.14,w+.32,.18,.56,stoneTrim,0,0,0,.025);
  C(cx,cy+h*.5+.09,z+side*.06,w+.34,.18,.48,stoneTrim,0,0,0,.025);
  for(let j=0;j<=n;j++){
   const x=cx-w*.5+.08+j*step;
   B(x,cy,zz,j===0||j===n?.11:.065,h,.16,bronze);
   if(j<n){
    const u=x+step*.5,dw=step-.08;
    B(u,(bot+.06+transY-.03)*.5,zz,dw,(transY-.03)-(bot+.06),.012,pane);
    B(u,(transY+.03+bot+h-.06)*.5,zz,dw,(bot+h-.06)-(transY+.03),.012,pane);
   }
  }
  for(const yy of [bot+.045,transY,bot+h-.045])B(cx,yy,zz,w-.12,.075,.16,bronze);
  HBox(cx,z,w,.22,bot,h);
 }

 // --- 1. COURTYARD WET-STONE PAVING & PERIMETER MOSSY CUT-STONE GARDEN WALL ---
 Wall(0,2.5,28.4,.08,28.8,wetSlate,-.02);
 // Low mossy stone garden wall at z=+15.0 with wide 5.6m open south entrance facing the river
 for(const s of [-1,1]){
  Wall(s*8.2,15.0,10.8,1.15,.46,ashlar,0);
  C(s*8.2,1.22,15.0,11.0,.14,.58,stoneTrim,0,0,0,.025);
  // Sculpted stone gate piers with stepped plinths & pyramidal stone caps
  Wall(s*2.95,15.0,.78,2.55,.78,ashlar,0);
  C(s*2.95,.18,15.0,.96,.36,.96,stoneTrim,0,0,0,.03);
  C(s*2.95,2.64,15.0,.96,.18,.96,stoneTrim,0,0,0,.03);
  C(s*2.95,2.80,15.0,.64,.14,.64,stoneTrim,0,0,0,.03);
 }
 // Side garden walls (east/west) keeping garden intimate & grounded
 for(const s of [-1,1]){
  Wall(s*13.4,3.5,.44,1.35,23.2,ashlar,0);
  C(s*13.4,1.42,3.5,.56,.14,23.4,stoneTrim,0,0,0,.025);
 }
 // Clean carved wood plaque mounted flush on the East Gate Pier (zero clipping!)
 B(2.95,1.76,15.435,.73,.24,.065,sign('临江石院',.73,.24,'#2c3e39','#eadcb8'));

 // --- 2. MAIN TWO-STOREY UNIFIED CUT-STONE VILLA SHELL (x∈[-9.0,+9.0], z∈[-6.0,+4.2], Colonnade z∈[+4.2,+7.4]) ---
 // Ground floor dark wood interior flooring
 Wall(0,-.9,17.6,.08,10.0,darkWood,.02);
 // 2F concrete/stone floor slab with west stairwell cut-out (x∈[-8.6,-5.4], z∈[-4.6,+2.2])
 const slab2=(x0,x1,z0,z1,mTop=darkWood)=>{
  const cx=(x0+x1)*.5,cz=(z0+z1)*.5,w=x1-x0,d=z1-z0;
  Wall(cx,cz,w,.26,d,stoneTrim,3.34);
  B(cx,3.61,cz,w-.04,.02,d-.04,mTop);
 };
 slab2(-5.4,9.0,-6.0,4.2,darkWood);
 slab2(-9.0,-5.4,-6.0,-4.55,darkWood);
 slab2(-9.0,-5.4,2.2,4.2,darkWood);
 // Full-width 2F South Wet-Stone River-View Balcony Slab (over the ground-floor arched colonnade!)
 slab2(-9.0,9.0,4.2,7.45,wetSlate);
 // Beveled stone stringcourse molding wrapping the 2F balcony floor edge
 C(0,3.52,7.52,18.4,.22,.28,stoneTrim,0,0,0,.03);
 for(const s of [-1,1])C(s*9.12,3.52,1.5,.28,.22,15.2,stoneTrim,0,0,0,.03);

 // 1F South Exterior Cut-Stone Wall (z=+4.2): West entry door at x=-1.4 (1.5m wide), Hero 3-bay Study Window at x=+4.2!
 // Far-west pier (-9.0..-2.2) with small frosted hall window
 Wall(-5.6,4.2,6.8,.95,.46,ashlar,0);
 Wall(-5.6,4.2,6.8,.68,.46,ashlar,2.92);
 Wall(-8.5,4.2,1.0,3.60,.48,ashlar,0);
 Wall(-2.7,4.2,1.0,3.60,.48,ashlar,0);
 studyWindow(-5.6,1.93,4.2,4.8,1.96,1);
 // Open main doorway at x=-1.4 (x∈[-2.2,-0.6]) with stone lintel above
 Wall(-1.4,4.2,1.60,1.27,.48,ashlar,2.33);
 for(const side of [-1,1])Wall(-1.4+side*.71,4.2,.18,2.33,.48,stoneTrim);
 // Center pier (-0.6..+1.8) + Hero East Study 3-Bay Window (+1.8..+6.6) + East corner pier (+6.6..+9.0)
 Wall(.6,4.2,2.4,3.60,.48,ashlar,0);
 Wall(4.2,4.2,4.8,.95,.46,ashlar,0);
 Wall(4.2,4.2,4.8,.68,.46,ashlar,2.92);
 Wall(7.8,4.2,2.4,3.60,.48,ashlar,0);
 studyWindow(4.2,1.93,4.2,4.8,1.96,1);

 // 2F South Exterior Cut-Stone Wall (z=+4.2, y=3.60): Centered Balcony Doorway at x=0 (1.16m wide — Image 2 Left!)
 // Recessed windows use openings through both the stone facade and plaster lining.
 for(const side of [-1,1]){
  const cx=side*4.8;
  Wall(cx,4.2,8.4,.94,.46,ashlar,3.60);
  Wall(cx,4.2,8.4,.82,.46,ashlar,6.38);
  for(const off of [-3.04,3.04]){
   Wall(cx+off,4.2,2.32,1.84,.46,ashlar,4.54);
   B(cx+off,5.46,3.95,2.31,1.84,.035,plaster);
  }
  studyWindow(cx,5.46,4.2,3.76,1.84);
  B(cx,6.78,3.95,8.36,.8,.035,plaster);
  B(cx,4.07,3.94,8.36,.94,.05,wainscot);
  B(cx,4.52,3.9,8.36,.07,.07,darkWood);
  for(const off of [-1.77,1.77])B(cx+off,5.46,4.23,.066,1.84,.46,timber);
 }
 Wall(0,4.2,1.20,1.27,.46,ashlar,5.93);
 // North, West, and East exterior cut-stone walls (1F + 2F)
 Wall(0,-6.0,18.0,7.20,.48,ashlar,0);
 Wall(-9.0,-.9,.48,7.20,10.2,ashlar,0);
 Wall(9.0,-.9,.48,7.20,10.2,ashlar,0);
 // Interior cracked plaster & wainscoting lining 1F East Study and 2F Balcony Room
 B(0,1.78,-5.72,17.4,3.52,.04,plaster);
 B(0,5.38,-5.72,17.4,3.52,.04,plaster);
 B(0,.58,-5.69,17.4,1.16,.03,wainscot);
 B(0,4.18,-5.69,17.4,1.16,.03,wainscot);
 // 2F ceiling plaster + solid roof shelter
 B(0,7.14,-.9,17.6,.12,10.2,plaster);
 HBox(0,-.9,18.4,10.8,7.15,.35);

 // --- 3. SCULPTED PITCHED SLATE HIP ROOF, CARVED STONE CORNICE & CHIMNEY ---
 C(0,7.26,-.9,18.9,.24,11.2,stoneTrim,0,0,0,.04);
 // Exposed dark timber eaves rafters along south & north rooflines
 for(let rx=-8.4;rx<=8.4;rx+=1.2){
  B(rx,7.06,4.55,.10,.14,.85,darkWood);
  B(rx,7.06,-6.35,.10,.14,.85,darkWood);
 }
 // Pitched slate roof slopes (south & north pitched wedges + ridge cap)
 W(0,8.75,1.8,19.4,2.8,5.8,roofTile,0);
 W(0,8.75,-3.6,19.4,2.8,5.8,roofTile,PI);
 C(0,10.18,-.9,19.6,.22,.44,stoneTrim,0,0,0,.04);
 // Mossy cut-stone chimney stack with beveled stone cap on the west roof slope
 B(-6.4,9.6,-3.2,1.45,3.2,1.45,ashlar);
 C(-6.4,11.28,-3.2,1.68,.20,1.68,stoneTrim,0,0,0,.03);
 // Balcony overhanging timber & stone pergola awning (z=+4.2..+7.4, y=7.0)
 B(0,7.06,5.8,18.2,.20,3.3,stoneTrim);
 for(const px of [-8.8,-5.4,-1.8,1.8,5.4,8.8]){
  Wall(px,7.22,.28,3.38,.28,ashlar,3.60);
  C(px,3.8,7.22,.42,.4,.42,stoneTrim);
  C(px,6.84,7.22,.48,.22,.46,stoneTrim);
  B(px,6.64,7.22,.36,.065,.36,bronze);
 }
 B(0,6.94,7.46,18.42,.19,.16,darkWood);
 B(0,7.12,7.54,18.64,.09,.16,bronze);

 // --- 4. WALKABLE 18-STEP CUT-STONE STAIRCASE (West side: x=-7.0, z=+2.1 -> -4.55, y=0 -> 3.60) ---
 for(let j=0;j<18;j++){
  const sz=2.1-j*.37-.185,sh=(j+1)*.20;
  Wall(-7.0,sz,2.6,sh,.38,stoneTrim,0);
  B(-7.0,sh+.01,sz+.16,2.6,.03,.05,timber);
  if(j%2===0)R(-5.76,sh,sz,-5.76,sh+.95,sz,.028,bronze,6);
 }
 R(-5.76,.95,2.1,-5.76,4.55,-4.55,.046,darkWood,8);
 // 2F stairwell safety railing (along x=-5.4 stopping at z=-4.2 so top landing z∈[-6.0,-4.2] is wide open!)
 Wall(-5.4,-1.0,.14,.95,6.4,bronze,3.60);
 Wall(-7.1,2.2,3.4,.95,.14,bronze,3.60);
 // 2F Balcony safety colliders (matching the carved Chinese fretwork stone railings!)
 HBox(0,7.34,18.0,.20,3.60,1.02);
 HBox(-8.92,5.8,.20,3.2,3.60,1.02);
 HBox(8.92,5.8,.20,3.2,3.60,1.02);

 // --- 5. GROUND FLOOR SCHOLAR'S STUDY INTERIOR (100% VISIBLE THROUGH 3-BAY BRONZE WINDOW!) ---
 // Floor-to-ceiling sculpted antique timber bookcases along rear study wall (x=+1.6..+7.8, z=-1.8)
 function scholarBookcase(bx,bz,w=2.4){
  B(bx,1.48,bz-.196,w,2.92,.028,darkWood);
  for(const side of [-1,1])B(bx+side*(w/2-.03),1.48,bz,.06,2.92,.42,darkWood);
  B(bx,.16,bz,w-.12,.27,.39,darkWood);
  C(bx,2.93,bz,w+.08,.08,.48,timber,0,0,0,.012);
  for(let s=0;s<5;s++){
   const sy=.32+s*.54;
   B(bx,sy,bz+.04,w-.12,.05,.38,timber);
   for(let k=0;k<9;k++){
    if((k+s)%5===2 || (bx<4 && ((s===2&&k===2)||(s===3&&k===6))) ||
         (bx>4 && ((s===2&&k===3)||(s===1&&k===7))))continue; // leave breathing gaps for porcelain vases
    const u=(k-4)*(w-.26)/9,bh=.24+((k*3+s*2)%5)*.035;
    for(let j=0;j<3;j++){
       const h=bh-.012*((k+3*j+s)%6),x=bx+u+(j-1)*.075;
       B(x,sy+.025+h/2,bz+.06,.069,h,.24,bookCols[(k+s+j)%bookCols.length]);
       B(x,sy+h-.03,bz+.182,.06,.012,.006,brass);
      }
   }
  }
  HBox(bx,bz,w,.46,0,2.92);
 }
 scholarBookcase(2.8,-1.8,2.6);
 scholarBookcase(5.8,-1.8,2.6);
 // Study side reading bench & framed bamboo ink scroll on east wall
 scrollArt(8.68,1.92,1.2,1.15,1.55,-H,true);
 // 2F Balcony Room wall art (left of open antique balcony door — Image 2 Left!)
 scrollArt(-2.05,5.42,3.88,.92,1.12,PI,false);

 // --- 6. MERGED HIGH-DETAIL SCULPTED PREFABS (100% UNIFIED STONE / WOOD / BRONZE!) ---
 if(ctx.prefabs){
  const K=ctx.prefabs;
  // Ground-floor unified mossy cut-stone arched colonnade (100% same ashlar material as walls!)
  for(const ax of [-7.2,-3.6,0,3.6,7.2]){
   K.stoneArch(X+ax,F,Z+7.22,3.60,3.43,.52,0,ashlar);
   // Radial voussoirs follow the intrados, with recessed mortar joints.
   for(let j=0;j<17;j++){
    const a=PI*(j+.5)/17;
    if(j!==8)B(ax+1.53*Math.cos(a),1.66+1.53*Math.sin(a),7.51,.205,.266,.085,stoneTrim,0,0,a);
   }
  }
  // 2F River-View Balcony carved Chinese geometric fretwork stone railings (回纹石栏杆 — unified stoneTrim!)
  K.fretworkRailing(X,F+3.60,Z+7.34,17.8,0,stoneTrim);
  K.fretworkRailing(X-8.92,F+3.60,Z+5.8,3.04,H,stoneTrim);
  K.fretworkRailing(X+8.92,F+3.60,Z+5.8,3.04,H,stoneTrim);
  // Hero Image-2 Left: 2F antique carved wooden balcony door (frosted transom, 3 brass hinges, brass lever)
  K.craftedDoor(X,F+3.60,Z+4.2,0,1.08);
  K.wallSwitch(X+1.08,F+4.94,Z+3.90,PI);
  K.drapedArmchair(X-1.85,F+3.60,Z+2.15,.55);
  K.scholarTable(X-1.55,F+3.60,Z+.55,.08);
  K.porcelainPlanter(X+1.65,F+3.64,Z+3.25,1.06,701);
  // Hero Image-2 Right: 1F Scholar's Study directly behind the 3-bay bronze window!
  K.scholarTable(X+4.2,F+.08,Z+2.15,0);
  K.brushPot(X+3.92,F+.85,Z+2.15,.22);
  K.spindleChair(X+4.35,F+.08,Z+1.25,PI-.24);
  K.enamelPendantLamp(X+4.2,F+3.34,Z+2.15,.84);
  K.enamelPendantLamp(X-1.4,F+3.34,Z+1.2,.82);
  K.enamelPendantLamp(X,F+6.98,Z+1.8,.84);
  // Blue-and-white porcelain vases tucked onto the 1F study bookshelves
  K.porcelainVase(X+2.28,F+1.425,Z-1.72,1.08);
  K.porcelainVase(X+3.32,F+1.965,Z-1.72,.94);
  K.porcelainVase(X+5.54,F+1.425,Z-1.72,1.12);
  K.porcelainVase(X+6.58,F+.885,Z-1.72,.98);
  // 1F Entry door (carved wooden door swung open into hall) + vintage light switch
  K.craftedDoor(X-1.4,F,Z+4.2,PI,1.15);
  K.wallSwitch(X-.28,F+1.36,Z+3.90,PI);
  // Merged 1-draw-call 3D cascading ivy curtains framing the stone arches, 3-bay window & 2F balcony!
  K.ivyCurtain(X,F+6.95,Z+4.46,1.8,2.1,0,711);
  K.ivyCurtain(X+1.8,F+3.38,Z+4.46,1.5,2.3,0,712);
  K.ivyCurtain(X+6.8,F+3.38,Z+4.46,1.6,2.1,0,713);
  K.ivyCurtain(X-3.6,F+3.42,Z+7.52,2.4,1.75,0,714);
  K.ivyCurtain(X+3.6,F+3.42,Z+7.52,2.4,1.85,0,715);
 }

 // --- 7. BAKED RUST DRIPS UNDER STONE SILLS, MOSS PATCHES & INTERIOR CORNER AO ---
 if(ctx.decals){
  const D=ctx.decals;
  D.rustDrip(X+4.2,F+.52,Z+4.45,4.4,.92,0);
  D.rustDrip(X-5.6,F+.52,Z+4.45,4.4,.92,0);
  for(const mx of [-7.4,-3.6,0,3.6,7.4])D.mossPatch(X+mx,F+.42,Z+7.50,2.2,.85,0);
  D.mossPatch(X+4.2,F+.36,Z+4.44,3.4,.75,0);
  D.bakedAO(X+4.2,F+.44,Z+3.94,8.2,.76,PI);
  D.bakedAO(X,F+4.04,Z+3.94,16.4,.76,PI);
  D.bakedAO(X,F+.44,Z-5.66,16.8,.76,0);
 }

 // Lush riverside garden trees flanking the villa (never blocking the south gate or colonnade!)
 wild.tree(X-11.2,Z+11.4,13.5,F);
 wild.tree(X+11.4,Z+11.2,12.8,F);
 wild.tree(X-11.6,Z-5.2,11.6,F);
 wild.bush(X-8.8,Z+13.4,1.35,F);
 wild.bush(X+8.8,Z+13.4,1.42,F);

 // Readable heritage villa note pinned beside the 1F entrance pier
 leaf(ctx,X+.55,F+1.42,Z+4.46,0,['临江石院 · 旧书阁','梅雨前封窗记','2026.06.14','守阁人 · 沈先生','一楼东书房三联窗的铜销我都抹过机油，推开二楼阳台的木门就能望见整条江雾。\n\n架上那几只青花瓶和线装志书没来得及打包，若雨停后有人路过，烦请把窗台下的积水扫一扫。']);
 ctx.scraps.at(-1).floor=altitude(Z+4.46,X+.55)+F;
}
