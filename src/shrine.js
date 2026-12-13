// Linjiang River-God Shrine & Ancient Opera Stage Courtyard at (-476, 364).
// Replaces a generic south-bank garden plot with a weathered riverside temple courtyard,
// stone paifang gate, pillared main hall with collapsed roof corner, opera stage, wishing well, and mossy steles.
import {seed,paper,texture} from './core.js';
import {altitude} from './relief.js';

export function shrine(ctx){
 const {T,scene,mat,box,chamfer,wedge,rod,brokenEdge,block,sign,wild}=ctx;
 const r=seed(719403),PI=Math.PI,H=PI*.5,TAU=PI*2,X=-476,Z=364,F=.16;

 const stone=mat(0x8c8779,'concrete'),ash=mat(0x64625a,'concrete'),slate=mat(0x4c514d,'concrete');
 const lime=mat(0xc2b89e,'concrete'),tile=mat(0x3a4346,'concrete'),brick=mat(0x7c4a38,'concrete');
 const red=mat(0x7e3024,'wood'),redFade=mat(0x69342b,'wood'),oak=mat(0x745036,'wood'),walnut=mat(0x4a3222,'wood');
 const bronze=mat(0x88764a,'rust'),patina=mat(0x44685e,'rust'),iron=mat(0x41433e,'rust'),moss=mat(0x4f612f,'moss');

 const B=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>box(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz);
 const C=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0,rad=.035)=>chamfer(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz,rad);
 const W=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>wedge(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz);
 const A=(x0,y0,z0,x1,y1,z1,rad,m,n=8,r2=rad)=>rod(X+x0,F+y0,Z+z0,X+x1,F+y1,Z+z1,rad,m,n,r2);
 const K=(x,y,z,w,h,d,m,ry=0)=>{C(x,y+h*.5,z,w,h,d,m,ry,0,0,Math.min(.04,w*.2,h*.2,d*.2));block(X+x,Z+z,w,d,F+y,F+y+h,ry)};

 // Procedural weathered ink-wash river mural for the opera stage backdrop.
 const muralMat=(()=>{
  const g=paper(512,256),mr=seed(88312);
  const bg=g.createLinearGradient(0,0,0,256);
  bg.addColorStop(0,'#9fa392');bg.addColorStop(.55,'#b9b296');bg.addColorStop(1,'#6b6959');
  g.fillStyle=bg;g.fillRect(0,0,512,256);
  // Layered faded mountains and river mist.
  for(let layer=0;layer<3;layer++){
   g.fillStyle=['#63716c','#455551','#2e3c37'][layer];
   g.beginPath();g.moveTo(0,256);
   for(let x=0;x<=512;x+=8){
    const y=110+layer*34+Math.sin(x*.019+layer*2.1)*28+Math.cos(x*.047-layer)*11;
    g.lineTo(x,y);
   }
   g.lineTo(512,256);g.closePath();g.fill();
  }
  // Red seal stamp & calligraphy title.
  g.fillStyle='#7e2d24';g.fillRect(442,26,28,58);
  g.fillStyle='#d8cca4';g.font='bold 18px "SimSun","Microsoft YaHei"';g.textAlign='center';
  g.fillText('临',456,48);g.fillText('江',456,74);
  // 327-year peeling plaster, water stains and damp streaks.
  for(let i=0;i<90;i++){
   g.fillStyle=mr()<.55?'rgba(32,28,20,.26)':'rgba(68,78,42,.22)';
   g.fillRect(mr()*512,mr()*256,2+mr()*18,8+mr()*68);
  }
  return new T.MeshStandardMaterial({map:texture(g,4),roughness:.9,metalness:.02});
 })();

 // Mossy flagstone temple courtyard paving with cracked drainage channels.
 B(0,.025,0,34.4,.05,34.4,slate);
 for(let i=-4;i<=4;i++){
  B(i*3.4,.052,0,.1,.01,33.2,ash);
  B(0,.052,i*3.4,33.2,.01,.1,ash);
 }
 // Low crumbling courtyard walls on North, West, and South flanks (wide open East Paifang entrance!).
 for(let s of [-1,1]){
  K(-16.2,0,s*9.4,.58,1.45,12.8,lime);
  C(-16.2,1.52,s*9.4,.88,.16,13.1,tile,0,0,0,.03);
  K(s*10.4,0,16.2,11.6,1.42,.58,lime);
  C(s*10.4,1.49,16.2,11.9,.16,.88,tile,0,0,0,.03);
  K(s*10.4,0,-16.2,11.6,1.42,.58,lime);
  C(s*10.4,1.49,-16.2,11.9,.16,.88,tile,0,0,0,.03);
  wild.vine(X+s*10.2,F+1.4,Z+15.85,1.25,2.8,PI);
  wild.vine(X+s*10.2,F+1.4,Z-15.85,1.25,2.8,0);
 }
 // Collapsed breach on the West perimeter wall with scattered stone blocks.
 brokenEdge(X-16.2,F+.75,Z+1.2,2.6,.54,H,lime,iron,r);
 for(let i=0;i<5;i++)C(-15.5+r()*1.8,.22+r()*.14,.6+i*.48,.52+r()*.3,.26+r()*.18,.44+r()*.26,stone,r()*TAU,r()*.3,r()*.3,.025);

 // --- 1. Grand Stone & Timber Paifang Gate (East Entrance, x = +14.6, opening straight onto courtyard!) ---
 const gx=14.6;
 for(let [pz,h] of [[-5.0,5.6],[-2.3,6.8],[2.3,6.8],[5.0,5.6]]){
  K(gx,0,pz,.88,.76,.88,stone);
  A(gx,.72,pz,gx,h,pz,.22,Math.abs(pz)>3?redFade:red,10,.19);
  block(X+gx,Z+pz,.52,.52,F+.7,F+h);
 }
 C(gx,5.25,0,.42,.42,5.2,walnut,0,0,0,.03);
 C(gx,6.32,0,.38,.36,5.2,red,0,0,0,.03);
 B(gx+.22,5.78,0,3.4,.72,.08,sign('临 江 水 神 庙',3.4,.72,'#1e2e2a','#e7ce96'),H);
 B(gx-.22,5.78,0,3.4,.72,.08,sign('安 澜 永 济',3.4,.72,'#1e2e2a','#e7ce96'),-H);
 for(let [cz,ry,rw] of [[0,7.15,6.2],[-3.65,5.88,3.2],[3.65,5.88,3.2]]){
  C(gx,ry-.15,cz,1.55,.22,rw,walnut,0,0,0,.03);
  W(gx-.42,ry+.32,cz,rw+.35,.72,1.02,tile,-H);
  W(gx+.42,ry+.32,cz,rw+.35,.72,1.02,tile,H);
  C(gx,ry+.72,cz,.24,.16,rw+.52,ash,0,0,0,.025);
 }
 wild.vine(X+gx+.35,F+6.2,Z-2.2,3.4,1.4,H);
 wild.vine(X+gx+.35,F+5.6,Z+3.4,2.8,1.2,H);

 // --- 2. Main Hall of the River God (水神正殿, z = -4.8, facing South toward Opera Stage) ---
 const hz=-4.8;
 // Walkable 2-step mossy stone plinth (total height 0.36m, smooth 0.14m front steps at z = hz+3.9).
 B(0,.18,hz,14.8,.36,8.4,stone);
 C(0,.38,hz,15.1,.06,8.7,ash,0,0,0,.02);
 // Gentle front steps (3 steps, 0.12m rise each).
 B(0,.06,hz+4.85,5.2,.12,1.2,stone);
 B(0,.18,hz+4.35,5.2,.12,.6,stone);
 B(0,.30,hz+4.02,5.2,.12,.45,stone);
 // Low stone balustrade left and right of front steps.
 for(let s of [-1,1]){
  K(s*5.1,.36,hz+4.05,4.6,.72,.28,lime);
  K(s*7.2,.36,hz,.28,.72,8.1,lime);
 }
 // Six front verandah pillars + rear/side sanctuary walls (one east pillar slightly tilted after 327 years).
 for(let px of [-6.4,-3.8,-1.4,1.4,3.8,6.4]){
  const tilt=px===3.8?.055:0;
  C(px,.56,hz+3.55,.68,.38,.68,stone,0,0,0,.03);
  A(px,.72,hz+3.55,px+tilt*3.8,4.62,hz+3.55,.21,red,10,.19);
  block(X+px,Z+hz+3.55,.52,.52,F+.36,F+4.6);
 }
 // Sanctuary brick/plaster enclosure walls (North back wall, East & West flank walls, open South colonnade).
 K(0,.36,hz-3.65,13.4,4.25,.52,lime);
 K(-6.45,.36,hz-.2,.52,4.25,6.8,lime);
 K(6.45,.36,hz-.2,.52,4.25,6.8,lime);
 // Painted hall lintel signboard above central bay.
 B(0,4.55,hz+3.72,3.8,.78,.1,sign('水 德 灵 佑',3.8,.78,'#261c17','#e8cd90'));
 // Heavy timber eaves beam & dougong brackets along front facade.
 C(0,4.78,hz+3.55,14.6,.34,.42,walnut,0,0,0,.03);
 for(let bx=-6;bx<=6;bx+=1.5)if(Math.abs(bx)>2.1)C(bx,4.54,hz+3.74,.28,.24,.46,redFade,0,0,0,.02);
 // Pitched double-slope dark-tile main roof (with collapsed SW corner exposing rafters!).
 W(-1.2,6.25,hz-2.4,13.6,2.8,5.2,tile,PI);
 W(-1.2,6.25,hz+2.4,13.6,2.8,5.2,tile,0);
 // Partial east roof section (damaged/rotted with visible exposed timber purlins & broken ridge).
 W(5.8,6.05,hz-2.2,3.4,2.4,4.6,tile,PI,.06,.05);
 for(let rz=-2.8;rz<=3.2;rz+=1.05){
  A(4.4,4.85,hz+rz,7.6,4.72+(rz>0?-.55:.25),hz+rz,.08,walnut,6);
 }
 // Central roof ridge beam & mossy ceramic dragon-tail finials (chiwen).
 C(-1.0,7.72,hz,13.8,.32,.36,ash,0,0,0,.03);
 for(let fx of [-7.6,5.6])C(fx,8.12,hz,.48,.76,.44,patina,0,0,0,.03);
 // Hanging vines draping over the collapsed east eaves & back wall.
 wild.vine(X+5.8,F+5.2,Z+hz+3.8,4.2,2.4,0);
 wild.vine(X-4.6,F+4.8,Z+hz+3.9,3.1,1.8,0);
 wild.vine(X+1.2,F+4.6,Z+hz-3.95,3.6,2.8,PI);

 // Interior Main Hall Altar, Bronze Incense Cauldron & Tilted Prayer Plaque Rack.
 K(0,.36,hz-2.45,4.4,1.02,1.18,walnut);
 C(0,1.42,hz-2.45,4.64,.12,1.32,oak,0,0,0,.025);
 // Carved River-God spirit tablet on the altar.
 C(0,2.18,hz-2.62,.78,1.38,.22,red,0,0,0,.025);
 B(0,2.22,hz-2.5,.64,1.18,.04,sign('临 江 水 神 位',.64,1.18,'#2c1b15','#e6c983'));
 // Tarnished bronze tripod incense burner (ding) in front of the main hall steps.
 K(0,0,hz+6.4,1.35,1.42,1.35,stone);
 A(0,1.15,hz+6.4,0,1.82,hz+6.4,.62,patina,12,.54);
 C(0,1.86,hz+6.4,1.18,.12,1.18,moss,0,0,0,.03);
 for(let s of [-1,1])C(s*.68,1.76,hz+6.4,.14,.42,.24,bronze,0,0,0,.02);
 // Crooked wooden prayer-plaque rack on the east terrace.
 for(let px of [4.8,6.8])A(px,.36,hz+2.1,px+.12,2.42,hz+2.1,.065,walnut,6);
 B(5.86,2.35,hz+2.1,2.4,.14,.14,walnut,0,0,-.06);
 for(let i=0;i<7;i++)B(5.05+i*.28,1.86-.02*i,hz+2.12,.14,.28,.025,oak,0,(r()-.5)*.2,(r()-.5)*.24);

 // --- 3. Ancient Opera Stage (古戏台, South side z = +10.2, facing North toward Main Hall) ---
 const sz=10.2;
 // Raised brick & stone stage base (0.68m tall) with walkable east/west side steps.
 K(0,0,sz,9.4,.68,6.6,brick);
 C(0,.7,sz,9.72,.08,6.92,stone,0,0,0,.025);
 // Walkable side steps on West & East of stage.
 for(let s of [-1,1]){
  B(s*5.05,.16,sz,1.0,.16,2.2,stone);
  B(s*4.82,.34,sz,.6,.16,2.2,stone);
  B(s*4.62,.52,sz,.4,.16,2.2,stone);
 }
 // Four corner stage columns + faded painted backdrop wall on South edge.
 for(let sx of [-4.2,4.2])for(let dz of [-2.85,2.85]){
  C(sx,.84,sz+dz,.52,.32,.52,stone,0,0,0,.025);
  A(sx,.96,sz+dz,sx,4.65,sz+dz,.18,red,10,.16);
  block(X+sx,Z+sz+dz,.44,.44,F+.68,F+4.6);
 }
 // Stage painted mural backdrop screen (leaving side wings for actors' entrances).
 K(0,.68,sz+2.7,5.8,3.6,.24,walnut);
 const mural=new T.Mesh(new T.PlaneGeometry(5.3,3.1),muralMat);
 mural.position.set(X,F+2.5,Z+sz+2.56);mural.rotation.y=PI;mural.receiveShadow=true;scene.add(mural);
 // Ornate front stage rail (low wooden balustrade on left/right edges, open center).
 for(let s of [-1,1]){
  C(s*3.1,1.12,sz-2.85,2.1,.1,.14,redFade,0,0,0,.02);
  for(let k=0;k<4;k++)A(s*(2.2+k*.6),.72,sz-2.85,s*(2.2+k*.6),1.1,sz-2.85,.032,walnut,5);
 }
 // Double-slope hipped tile stage roof + upturned ridge finials.
 C(0,4.78,sz,9.8,.28,6.9,walnut,0,0,0,.03);
 W(0,5.92,sz-1.85,10.6,2.1,3.9,tile,PI);
 W(0,5.92,sz+1.85,10.6,2.1,3.9,tile,0);
 C(0,7.02,sz,10.8,.24,.28,ash,0,0,0,.025);
 B(0,4.52,sz-2.96,2.8,.64,.08,sign('沧 浪 戏 台',2.8,.64,'#251b16','#e6cc92'),PI);
 wild.vine(X-4.2,F+4.65,Z+sz-2.95,3.2,1.6,PI);
 wild.vine(X+3.4,F+4.65,Z+sz+3.1,2.8,1.8,0);

 // Overturned & mossy wooden audience benches in the central courtyard (z = +2.8..+5.4).
 for(let [bx,bz,rotY,tip] of [[-3.4,3.4,.08,0],[2.8,3.8,-.14,0],[-2.6,5.2,.24,.55],[3.6,5.5,-.32,0]]){
  C(bx,.42,bz,2.6,.1,.42,oak,rotY,tip,0,.02);
  if(!tip)for(let s of [-1,1])C(bx+s*.95,.21,bz,.16,.42,.38,walnut,rotY,0,0,.015);
 }

 // --- 4. Mossy Stone Wishing Well (NE, x = +9.6, z = -10.4) & Stele Pavilion (West, x = -11.2, z = +3.2) ---
 // Octagonal mossy well + rusted iron windlass frame.
 A(9.6,0,-10.4,9.6,.86,-10.4,1.15,stone,8,1.08);
 A(9.6,.12,-10.4,9.6,.74,-10.4,.82,slate,8,.82);
 block(X+9.6,Z-10.4,2.2,2.2,F,F+1.1);
 for(let s of [-1,1])A(9.6+s*.95,.82,-10.4,9.6+s*.95,2.55,-10.4,.065,iron,6);
 A(8.6,2.45,-10.4,10.6,2.45,-10.4,.055,oak,6);
 A(9.6,2.42,-10.4,9.6,1.12,-10.4,.024,iron,5);

 // Stone Stele & Lanterns on the west side.
 K(-11.2,0,3.2,1.55,.52,1.15,stone);
 K(-11.2,.52,3.2,.96,2.35,.32,ash);
 C(-11.2,2.96,3.2,1.18,.24,.48,stone,0,0,0,.03);
 // Pair of stone courtyard lanterns (east one upright, west one toppled & mossy).
 K(5.6,0,-10.2,.72,1.95,.72,stone);
 C(5.6,2.15,-10.2,1.06,.32,1.06,ash,0,0,0,.03);
 C(-5.8,.32,-10.1,1.65,.58,.58,stone,.42,0,.18,.03);

 // Ancient banyan & willow trees with lush 327-year moss overgrowth.
 for(let [tx,tz,th] of [[11.8,-9.2,14.8],[-11.6,-8.6,12.6],[11.5,10.8,11.4],[-11.8,11.2,13.2]]){
  wild.tree(X+tx,Z+tz,th,F);wild.bush(X+tx*.86,Z+tz*.86,1.55,F);
 }
 for(let [bx,bz] of [[-7.2,-1.2],[7.6,-1.6],[-8.6,7.4],[8.8,7.2],[-3.2,-12.4],[4.2,-12.2]]){
  wild.bush(X+bx,Z+bz,1.05+r()*.55,F);
 }

 // Readable story scrap mounted on the South face of the west stone stele (clear open approach).
 B(-11.2,1.52,3.41,.42,.56,.03,sign('水 神 庙 碑 记',.42,.56,'#dcd0a8','#332b22'));
 ctx.scraps.push({
  x:X-11.2,y:F+1.52,z:Z+3.48,a:0,floor:altitude(Z+3.48,X-11.2)+F,
  entry:['临江水神庙','壬寅大水祈晴记','2026.06.12','庙祝 · 陆阿婆','江水漫过三号水尺那天，老街坊凑钱在戏台点了一夜长明灯，唱的还是老早的《安澜记》。\n\n后来人都撤往高处去了，香炉里最后三炷香烧完，雨还没停。碑文留在这里，给后来过江的人看个水势。']
 });
}
