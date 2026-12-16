import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {reserved} from './access.js'
import {altitude,ruptured} from './relief.js'
import {seed,paper,texture,makeNormalMap} from './core.js'

// 2026 High-Poly Sculpted 3D City Diversity & Architectural Silhouette Kit.
// Uses smooth LatheGeometry, beveled ExtrudeGeometry & TubeGeometry splines batched into ~15 InstancedMeshes
export function buildHighPoly(ctx){
 const {T,scene,blocks,occupied,pbr}=ctx
 const block=(...args)=>ctx.globalBlock(altitude,...args)
 const r=seed(20260614),PI=Math.PI
 const dummy=new T.Object3D(),colTmp=new T.Color()

 const normGeo=g=>{
  const x=g.index?g.toNonIndexed():g.clone()
  x.deleteAttribute('color')
  if(!x.attributes.normal)x.computeVertexNormals()
  if(!x.attributes.uv){
   const p=x.attributes.position,n=x.attributes.normal,uv=new Float32Array(p.count*2)
   for(let i=0;i<p.count;i++){
    const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i))
    const px=p.getX(i),py=p.getY(i),pz=p.getZ(i)
    if(ay>=ax&&ay>=az){uv[i*2]=px*.6;uv[i*2+1]=pz*.6}
    else if(ax>=az){uv[i*2]=pz*.6;uv[i*2+1]=py*.6}
    else{uv[i*2]=px*.6;uv[i*2+1]=py*.6}
   }
   x.setAttribute('uv',new T.BufferAttribute(uv,2))
  }
  return x
 }
 const merge=list=>{
  const m=mergeGeometries(list.map(normGeo),false)
  for(const g of list)g.dispose()
  return m
 }
 const place=(g,x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>{
  if(sx!==1||sy!==1||sz!==1)g.scale(sx,sy,sz)
  if(rx)g.rotateX(rx);if(ry)g.rotateY(ry);if(rz)g.rotateZ(rz)
  if(x||y||z)g.translate(x,y,z)
  return g
 }
 const tube=(pts,rad,tubSeg=14,radSeg=8)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),tubSeg,rad,radSeg,false)

 // Shared 2026 Physically-Based Materials (wet clearcoat automotive paint, brushed iron, weathered cedar, stone, vacuum glass)
 const sedanPaintMat=new T.MeshPhysicalMaterial({color:0xffffff,roughness:.36,metalness:.34,clearcoat:.84,clearcoatRoughness:.18,envMapIntensity:1.2})
 const trimIronMat=pbr('patina_metal',{color:0x3d4342,roughness:.58,metalness:.52,normalScale:.95})
 const darkRubberMat=new T.MeshStandardMaterial({color:0x222625,roughness:.88,metalness:.06})
 const sedanGlassMat=new T.MeshPhysicalMaterial({color:0x1b2b30,roughness:.14,metalness:.12,clearcoat:.95,clearcoatRoughness:.08,envMapIntensity:1.35})
 const postalGreenMat=new T.MeshPhysicalMaterial({color:0x274c3b,roughness:.44,metalness:.26,clearcoat:.66,clearcoatRoughness:.24,envMapIntensity:1.05})
 const weatheredCedarMat=pbr('weathered_wood',{color:0x85664c,roughness:.76,metalness:.03,normalScale:1.0})
 const acShellMat=pbr('aged_plaster',{color:0xb6b1a2,roughness:.68,metalness:.18,normalScale:.8})
 const acCopperMat=new T.MeshStandardMaterial({color:0x6b5642,roughness:.46,metalness:.68,envMapIntensity:1.1})
 const solarTankMat=new T.MeshPhysicalMaterial({color:0xc8c5b8,roughness:.38,metalness:.46,clearcoat:.48,clearcoatRoughness:.28})
 const solarGlassMat=new T.MeshPhysicalMaterial({color:0x192c3e,roughness:.12,metalness:.22,clearcoat:.92,clearcoatRoughness:.08,envMapIntensity:1.3})
 const carvedStoneMat=pbr('ashlar_stone',{color:0xbab4a4,roughness:.84,metalness:.03,normalScale:1.1})

 // ============================================================================
 // 1. SCULPTED 1990s CURVED-BODY SEDAN (ExtrudeGeometry aerodynamic saloon + Lathe 5-spoke wheels)
 // ============================================================================
 const sedanBodyParts=[],sedanTrimParts=[],sedanGlassParts=[],lenses=[],reflectors=[],chrome=[]
 {
  // Sleek beveled side-profile saloon body (local Z = forward, X = width, Y = height)
  const s=new T.Shape()
  s.moveTo(-2.12,.28);s.lineTo(-2.15,.62);s.quadraticCurveTo(-2.12,.76,-1.92,.80)
  s.lineTo(-1.32,.81)
  s.lineTo(1.08,.81)
  s.lineTo(1.88,.76);s.quadraticCurveTo(2.14,.70,2.16,.50);s.lineTo(2.14,.28)
  s.lineTo(1.62,.26);s.quadraticCurveTo(1.36,.58,1.06,.26)
  s.lineTo(-1.04,.26);s.quadraticCurveTo(-1.34,.58,-1.64,.26);s.closePath()
  const bodyGeo=new T.ExtrudeGeometry(s,{depth:1.58,bevelEnabled:true,bevelThickness:.09,bevelSize:.052,bevelSegments:2,curveSegments:6})
  bodyGeo.translate(0,0,-.79);bodyGeo.rotateY(-PI*.5) // local +Z is nose!
  sedanBodyParts.push(bodyGeo)
  // Front & rear wrap-around bumpers + radiator grille + side mirrors + roof trim
  sedanTrimParts.push(
   place(new T.BoxGeometry(1.76,.17,.22),0,.38,2.18),
   place(new T.BoxGeometry(1.76,.17,.20),0,.39,-2.16),
   place(new T.BoxGeometry(1.06,.22,.08),0,.61,2.21),
   place(new T.BoxGeometry(.28,.14,.10),.64,.62,2.20),
   place(new T.BoxGeometry(.28,.14,.10),-.64,.62,2.20),
   place(new T.BoxGeometry(.26,.12,.08),.66,.64,-2.18),
   place(new T.BoxGeometry(.26,.12,.08),-.66,.64,-2.18)
  )
  // Side mirrors on curved stalks
  for(const sx of [-1,1]){
   sedanTrimParts.push(
    place(new T.BoxGeometry(.18,.11,.13),sx*.96,.95,.72),
    tube([[sx*.82,.90,.74],[sx*.93,.94,.72]],.02,5,6)
   )
  }
  // The windows follow the actual pillars. The opaque extrusion ends below the belt line.
  const quad=(points)=>{
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3))
   g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();return g
  }
  sedanGlassMat.side=T.DoubleSide
  const sill=.866,roof=1.36
  for(const sign of [-1,1]){
   const side=(y,z)=>[sign*(y===roof?.655:.78),y,z]
   const A=side(sill,1.09),B=side(roof,.47),C=side(roof,-.76),D=side(sill,-1.34)
   sedanGlassParts.push(quad([A,B,C,D]))
   for(const [a,b] of [[A,B],[C,D],[B,C],[D,A]])sedanBodyParts.push(tube([a,b],.043,2,6))
   sedanTrimParts.push(tube([side(sill,-.14),side(roof,-.19)],.039,2,6))
   for(const z of [-1.23,-.14,1.02]){
    sedanTrimParts.push(tube([[sign*.884,.34,z],[sign*.884,.79,z]],.008,2,4))
   }
   for(const z of [-1.02,.04])sedanTrimParts.push(place(new T.BoxGeometry(.032,.032,.18),sign*.896,.73,z))
  }
  for(const [bottom,top] of [[1.09,.47],[-1.34,-.76]]){
   sedanGlassParts.push(quad([[-.78,sill,bottom],[.78,sill,bottom],[.655,roof,top],[-.655,roof,top]]))
  }
  sedanBodyParts.push(place(new T.BoxGeometry(1.33,.058,1.25),0,1.367,-.145))
  sedanTrimParts.push(place(new T.BoxGeometry(1.53,.1,3.5),0,.28,0))
  for(const side of [-1,1]){
   lenses.push(place(new T.BoxGeometry(.257,.118,.043),side*.64,.62,2.24))
   reflectors.push(place(new T.BoxGeometry(.242,.108,.043),side*.66,.64,-2.275))
   chrome.push(place(new T.BoxGeometry(.05,.106,.045),side*.595,.64,-2.3))
   chrome.push(place(new T.BoxGeometry(.018,.021,2.24),side*.884,.815,-.12))
  }
  for(const z of [-2.267,2.294]){
   chrome.push(place(new T.BoxGeometry(1.63,.036,.027),0,.41,z))
   chrome.push(place(new T.BoxGeometry(.39,.119,.024),0,.52,z))
  }
  for(let k=0;k<4;k++)chrome.push(place(new T.BoxGeometry(.88,.012,.02),0,.58+k*.037,2.258))
  // 4 Sculpted LatheGeometry grooved tires + 5-spoke alloy rims!
  const tireProf=[[0.20,0],[0.31,0],[0.33,0.03],[0.33,0.19],[0.31,0.22],[0.20,0.22],[0.19,0.18],[0.19,0.04]].map(([rx,ry])=>new T.Vector2(rx,ry))
  for(const [wx,wz] of [[-.82,1.34],[.82,1.34],[-.82,-1.34],[.82,-1.34]]){
   const tire=new T.LatheGeometry(tireProf,18)
   tire.rotateZ(PI*.5);tire.translate(wx+.11,.33,wz)
   sedanTrimParts.push(tire)
   // Hub + 5 spokes
   sedanTrimParts.push(place(new T.CylinderGeometry(.06,.06,.16,10),wx+(wx>0?.04:-.04),.33,wz,0,0,PI*.5))
   for(let k=0;k<5;k++){
    const a=k*PI*.4
    sedanBodyParts.push(place(new T.BoxGeometry(.04,.20,.04),wx+(wx>0?.09:-.09),.33+Math.sin(a)*.10,wz+Math.cos(a)*.10,a))
   }
  }
 }
 const sedanBodyGeo=merge(sedanBodyParts)
 const sedanTrimGeo=merge(sedanTrimParts)
 const sedanGlassGeo=merge(sedanGlassParts)

 // ============================================================================
 // 2. SCULPTED DOMED CAST-IRON CHINESE POSTAL MAILBOX (LatheGeometry bell dome + hooded slot)
 // ============================================================================
 const mailboxParts=[],mailboxTrimParts=[]
 {
  const prof=[
   [.001,0],[.29,0],[.29,.08],[.25,.12],[.22,.16],[.21,.88],[.235,.91],[.235,.95],
   [.21,.97],[.21,1.12],[.25,1.15],[.26,1.18],[.23,1.21],[.20,1.28],[.15,1.34],[.08,1.37],[.04,1.39],[.045,1.43],[.001,1.45]
  ].map(([rx,ry])=>new T.Vector2(rx,ry))
  mailboxParts.push(new T.LatheGeometry(prof,22))
  // Angled rain hood over mail slot + front brass plaque
  mailboxParts.push(place(new T.BoxGeometry(.24,.07,.12),0,1.06,.21,.34))
  mailboxTrimParts.push(place(new T.BoxGeometry(.18,.12,.03),0,.80,.21),place(new T.BoxGeometry(.19,.04,.04),0,1.02,.20))
 }
 const mailboxGeo=merge(mailboxParts)
 const mailboxTrimGeo=merge(mailboxTrimParts)

 // ============================================================================
 // 3. SCULPTED CURVED-IRON & CONTOURED-SLAT RIVERSIDE BENCH (TubeGeometry scrollwork)
 // ============================================================================
 const benchIronParts=[],benchWoodParts=[]
 {
  for(const sx of [-.76,0,.76]){
   // S-curved cabriole iron legs + sweeping backrest support
   benchIronParts.push(
    tube([[sx,0,.30],[sx,.22,.26],[sx,.42,.24],[sx,.42,-.24],[sx,.66,-.34],[sx,.88,-.38]],.022,12,7),
    tube([[sx,0,-.28],[sx,.22,-.24],[sx,.42,-.22]],.022,6,7)
   )
   if(sx!==0){
    // Graceful curved armrest scroll
    benchIronParts.push(tube([[sx,.42,.22],[sx,.58,.24],[sx,.62,0],[sx,.58,-.24]],.018,10,7))
   }
  }
  // Contoured curved timber slats (seat + ergonomic lumbar backrest)
  const seatPts=[[0,.43,.28,.06],[0,.42,.15,0],[0,.41,.02,-.04],[0,.42,-.11,-.08]]
  for(const [,sy,sz,rx] of seatPts)benchWoodParts.push(place(new T.BoxGeometry(1.88,.034,.11),0,sy,sz,rx))
  const backPts=[[0,.56,-.27,-1.28],[0,.68,-.32,-1.36],[0,.80,-.36,-1.44]]
  for(const [,sy,sz,rx] of backPts)benchWoodParts.push(place(new T.BoxGeometry(1.88,.032,.10),0,sy,sz,rx))
 }
 const benchIronGeo=merge(benchIronParts)
 const benchWoodGeo=merge(benchWoodParts)

 // ============================================================================
 // 4. HIGH-POLY 5-BLADE FAN AC OUTDOOR CONDENSER + CURVED COPPER PIPES
 // ============================================================================
 const acBodyParts=[],acMetalParts=[]
 {
  // Local +Z faces outward from wall; back of housing sits at z = 0
  acBodyParts.push(place(new T.BoxGeometry(.84,.58,.32),0,0,.17))
  // Recessed circular fan shroud collar
  const shroud=new T.LatheGeometry([[.20,0],[.24,0],[.24,.06],[.20,.06]].map(([rx,ry])=>new T.Vector2(rx,ry)),18)
  shroud.rotateX(PI*.5);shroud.translate(-.12,0,.31)
  acMetalParts.push(shroud)
  // Hub + 5 pitched sculpted curved fan blades
  acMetalParts.push(place(new T.CylinderGeometry(.055,.055,.05,12),-.12,0,.32,PI*.5))
  for(let k=0;k<5;k++){
   const a=k*PI*.4
   const blade=new T.BoxGeometry(.16,.06,.014)
   blade.rotateX(.42);blade.translate(.11,0,0);blade.rotateZ(a);blade.translate(-.12,0,.315)
   acMetalParts.push(blade)
  }
  // Protective wire grille rings + side intake vents + galvanized L-brackets + curved copper hose
  for(const r0 of [.11,.19]){
   const rg=new T.TorusGeometry(r0,.007,6,18);rg.translate(-.12,0,.345);acMetalParts.push(rg)
  }
  for(const sx of [-.30,.30]){
   acMetalParts.push(place(new T.BoxGeometry(.04,.04,.38),sx,-.31,.19),place(new T.BoxGeometry(.04,.32,.04),sx,-.45,.02))
  }
  acMetalParts.push(tube([[.42,-.12,.14],[.54,-.16,.18],[.58,-.04,.08],[.54,.12,.01]],.016,10,6))
 }
 const acBodyGeo=merge(acBodyParts)
 const acMetalGeo=merge(acMetalParts)

 // ============================================================================
 // 5. WROUGHT-IRON CHINESE SECURITY WINDOW CAGE (防盗窗) WITH CURVED SCROLL BRACKETS
 // ============================================================================
 const cageParts=[]
 {
  // Projects +0.52m outward from facade (z = 0..0.52), spans 1.56m wide x 1.38m tall
  const W=.78,H=.68,D=.50
  // Horizontal top & bottom perimeter frames + angled rain hood
  for(const sy of [-H,0,H]){
   cageParts.push(place(new T.BoxGeometry(W*2,.028,.028),0,sy,D))
   for(const sx of [-W,W])cageParts.push(place(new T.BoxGeometry(.028,.028,D),sx,sy,D*.5))
  }
  // Vertical forged bars front & sides
  for(let k=-5;k<=5;k++)cageParts.push(place(new T.CylinderGeometry(.009,.009,H*2,6),k*(W/5),0,D))
  for(const sx of [-W,W])for(const sz of [.14,.32])cageParts.push(place(new T.CylinderGeometry(.009,.009,H*2,6),sx,0,sz))
  // Sloped corrugated metal rain awning on top
  cageParts.push(place(new T.BoxGeometry(W*2+.14,.024,D+.16),0,H+.07,D*.52,.22))
  // Graceful curved iron scroll support brackets underneath!
  for(const sx of [-W*.78,W*.78]){
   cageParts.push(tube([[sx,-H,D*.85],[sx,-H-.16,D*.55],[sx,-H-.36,.04]],.014,8,6))
  }
 }
 const cageGeo=merge(cageParts)

 // ============================================================================
 // 6. ROOFTOP VACUUM-TUBE SOLAR WATER HEATER (老式太阳能热水器 — Lathe tank + 8 glass tubes)
 // ============================================================================
 const solarTankParts=[],solarGlassParts=[],solarFrameParts=[]
 {
  // Insulated horizontal cylindrical tank with curved domed endcaps (LatheGeometry)
  const tankProf=[[.001,0],[.14,.02],[.22,.08],[.23,.14],[.23,1.56],[.22,1.62],[.14,1.68],[.001,1.70]].map(([rx,ry])=>new T.Vector2(rx,ry))
  const tank=new T.LatheGeometry(tankProf,18)
  tank.rotateZ(PI*.5);tank.translate(.85,1.22,-.32)
  solarTankParts.push(tank)
  // 8 dark-blue evacuated glass collector tubes sloping down at 38 degrees
  for(let k=0;k<8;k++){
   const ux=-.72+k*.205
   solarGlassParts.push(place(new T.CylinderGeometry(.032,.032,1.58,10),ux,.66,.22,.76))
  }
  // Steel A-frame legs & lower manifold trough
  solarFrameParts.push(place(new T.BoxGeometry(1.66,.07,.08),0,.16,.78))
  for(const sx of [-.72,.72]){
   solarFrameParts.push(
    place(new T.BoxGeometry(.045,1.24,.045),sx,.62,-.32),
    place(new T.BoxGeometry(.045,.045,1.18),sx,.03,.24),
    place(new T.BoxGeometry(.04,1.52,.04),sx,.68,.22,.76)
   )
  }
 }
 const solarTankGeo=merge(solarTankParts)
 const solarGlassGeo=merge(solarGlassParts)
 const solarFrameGeo=merge(solarFrameParts)

 // ============================================================================
 // 7. CANTILEVERED VERTICAL HANGING BLADE SIGNS (骑楼垂直吊牌灯箱) WITH SCROLL BRACKETS
 // ============================================================================
 const bladeFrameParts=[]
 {
  // Projects outward from wall at z=0 out to z=1.18m
  bladeFrameParts.push(
   place(new T.BoxGeometry(.14,2.16,.76),0,0,.74),
   place(new T.BoxGeometry(.05,.05,1.18),0,1.16,.58),
   place(new T.BoxGeometry(.05,.05,1.12),0,-1.14,.55),
   tube([[0,1.18,.04],[0,1.44,.38],[0,1.18,.78]],.018,10,6),
   tube([[0,-1.14,.04],[0,-1.40,.34],[0,-1.14,.70]],.018,10,6)
  )
 }
 const bladeFrameGeo=merge(bladeFrameParts)
 // Shared 4-variant vertical blade sign atlas (each side UV-mapped to crisp vertical Chinese graphic typography!)
 const bladeAtlas=()=>{
  const p=paper(1024,1024),defs=[
   ['老茶馆','TEA HOUSE','#26483e','#edd7a0','#9c3426'],
   ['照相冲印','FILM LAB','#202c36','#e8cca0','#c85c34'],
   ['钟表修理','WATCHES','#423125','#f0d9a6','#b48844'],
   ['旧书画廊','BOOKS & ART','#5c2620','#f2dfb2','#283c36']
  ]
  defs.forEach(([cn,en,bg,fg,acc],i)=>{
   const ox=i*256
   p.fillStyle=bg;p.fillRect(ox,0,256,1024)
   p.strokeStyle=fg;p.lineWidth=6;p.strokeRect(ox+14,14,228,996)
   p.fillStyle=acc;p.fillRect(ox+22,22,212,92)
   p.fillStyle=fg;p.textAlign='center';p.textBaseline='middle'
   p.font='700 28px Georgia';p.fillText(en,ox+128,68,196)
   const chars=[...cn]
   chars.forEach((ch,k)=>{
    const cy=240+k*(640/chars.length)
    if(i===0||i===3){
     p.fillStyle='rgba(0,0,0,.22)';p.beginPath();p.arc(ox+128,cy,66,0,PI*2);p.fill()
     p.strokeStyle=fg;p.lineWidth=3;p.stroke()
    }
    p.fillStyle='rgba(10,8,6,.55)';p.font='900 108px "KaiTi","SimSun",serif';p.fillText(ch,ox+132,cy+5)
    p.fillStyle=fg;p.fillText(ch,ox+128,cy)
   })
   p.fillStyle=acc;p.fillRect(ox+86,912,84,68)
   p.fillStyle=fg;p.font='700 32px SimSun';p.fillText('临川',ox+128,946)
  })
  // Subtle rain streaks & moss weathering
  for(let j=0;j<2400;j++){p.fillStyle=r()<.5?'rgba(16,18,12,.18)':'rgba(230,224,196,.12)';p.fillRect(r()*1024,r()*1024,2,1+r()*18)}
  const t=texture(p,8),n=makeNormalMap(p,1.15,512)
  return new T.MeshStandardMaterial({map:t,normalMap:n,normalScale:new T.Vector2(.7,.7),roughness:.44,metalness:.14})
 }
 const bladeFaceGeos=[0,1,2,3].map(v=>{
  const g1=new T.PlaneGeometry(.70,2.04),g2=new T.PlaneGeometry(.70,2.04)
  g1.rotateY(PI*.5);g1.translate(.076,0,.74)
  g2.rotateY(-PI*.5);g2.translate(-.076,0,.74)
  for(const g of [g1,g2]){
   const u=g.attributes.uv
   for(let i=0;i<u.count;i++)u.setX(i,v*.25+.01+u.getX(i)*.23)
  }
  return merge([g1,g2])
 })

 // ============================================================================
 // 8. CARVED STONE CLASSICAL BALUSTRADE URNS + POCKET-PARK TIMBER REST PAVILIONS
 // ============================================================================
 const urnProf=[
  [.001,0],[.34,0],[.34,.08],[.26,.14],[.16,.24],[.14,.34],[.22,.42],[.36,.58],
  [.40,.78],[.34,.96],[.28,1.06],[.38,1.14],[.41,1.18],[.34,1.20],[.26,1.10],[.001,1.02]
 ].map(([rx,ry])=>new T.Vector2(rx,ry))
 const urnGeo=new T.LatheGeometry(urnProf,22)

 const pavWoodParts=[],pavRoofParts=[]
 {
  pavRoofParts.push(place(new T.CylinderGeometry(3.4,3.55,.22,6),0,.11,0))
  const roofProf=[[.001,5.1],[.24,4.95],[.95,4.45],[2.15,3.88],[3.65,3.45],[3.95,3.34],[3.62,3.26],[2.10,3.72],[.90,4.28],[.001,4.78]].map(([rx,ry])=>new T.Vector2(rx,ry))
  pavRoofParts.push(new T.LatheGeometry(roofProf,6))
  for(let k=0;k<6;k++){
   const a=k*PI/3,px=Math.sin(a)*2.75,pz=Math.cos(a)*2.75
   pavWoodParts.push(place(new T.CylinderGeometry(.13,.15,3.42,10),px,1.88,pz))
   const a2=(k+1)*PI/3,mx=(px+Math.sin(a2)*2.75)*.5,mz=(pz+Math.cos(a2)*2.75)*.5
   pavWoodParts.push(place(new T.BoxGeometry(2.75,.18,.16),mx,3.32,mz,0,a+PI/6))
  }
 }
 const pavWoodGeo=merge(pavWoodParts)
 const pavRoofGeo=merge(pavRoofParts)

 // ============================================================================
 // ============================================================================
 const sedans=[],mailboxes=[],benches=[],acs=[],cages=[],solars=[],urns=[]
 const blades=[[],[],[],[]]

 // A. Wall-mounted & rooftop architectural diversity kit probed from REAL building blocks!
 const seenWalls=new Set()
 for(const b of blocks){
  if(!b||b.world||Math.abs(b.ry)>.04)continue
  if(b.w<7.5||b.d<7.5||b.y1<9.5||b.y1>44||b.y0>1.5)continue
  if(Math.abs(b.x)>340||Math.abs(b.z)>450||ruptured(b.z,14))continue
  if(reserved(b.x,b.z,0,b.y1,Math.max(b.w,b.d)*.5+1.5))continue
  const key=Math.round(b.x/8)+':'+Math.round(b.z/8)
  if(seenWalls.has(key))continue
  seenWalls.add(key)
  const ay=altitude(b.z,b.x)
  const hSeed=Math.abs(Math.imul(Math.round(b.x*13),2654435761)^Math.imul(Math.round(b.z*29),2246822519))

  // Rooftop Solar Water Heater on verified flat mid-rise residential/mixed roofs (10m..26m tall)
  if(b.y1>=10&&b.y1<=26&&(hSeed%3)!==0&&solars.length<180){
   const sx=b.x+((hSeed&7)-3.5)*.35,sz=b.z+(((hSeed>>3)&7)-3.5)*.35
   const ryCheck=ctx.roof?ctx.roof(sx,sz):ay+b.y1
   if(Math.abs(ryCheck-(ay+b.y1))<.45&&(!ctx.roof||Math.abs(ctx.roof(sx+1.1,sz)-ryCheck)<.35)){
    solars.push([sx,ryCheck,sz,((hSeed>>6)&3)*PI*.5])
   }
  }

  // Probe the 4 exterior faces and attach AC units, wrought-iron security cages & vertical blade signs!
  const faces=[
   [b.x,b.z+b.d*.5+.02,0,b.w],
   [b.x,b.z-b.d*.5-.02,PI,b.w],
   [b.x+b.w*.5+.02,b.z,PI*.5,b.d],
   [b.x-b.w*.5-.02,b.z,-PI*.5,b.d]
  ]
  for(let fi=0;fi<4;fi++){
   const [fx,fz,ry,span]=faces[fi]
   const nx=Math.sin(ry),nz=Math.cos(ry),tx=Math.cos(ry),tz=-Math.sin(ry)
   // Skip faces that are blocked by an adjacent touching wall!
   if(occupied(fx+nx*1.6,fz+nz*1.6,.45,6))continue
   const floors=Math.min(4,Math.floor((b.y1-4.8)/3.4))
   for(let fl=0;fl<floors;fl++){
    const wy=ay+5.2+fl*3.4
    const pickSlot=(hSeed+fi*7+fl*13)%7
    const lateral=((pickSlot-3)*.22)*Math.min(span-3,10)
    const wx=fx+tx*lateral,wz=fz+tz*lateral
    if(reserved(wx,wz,wy-1.2,wy+1.2,1.6))continue
    if((pickSlot===1||pickSlot===4)&&acs.length<380){
     acs.push([wx,wy,wz,ry])
    }else if((pickSlot===2||pickSlot===5)&&cages.length<280){
     cages.push([wx,wy+.15,wz,ry])
    }
   }
   // Vertical cantilevered hanging blade sign on commercial-facing streets
   if(fi===((hSeed>>2)&3)&&b.y1>=11&&!occupied(fx+nx*1.8,fz+nz*1.8,.6,7)){
    const side=((hSeed&1)?1:-1)*Math.min(span*.36,4.2)
    const bx=fx+tx*side,bz=fz+tz*side,by=ay+5.6+((hSeed>>5)&1)*2.4
    if(!reserved(bx,bz,by-1.6,by+1.6,1.6)){
     const variant=(hSeed+fi)%4
     if(blades[variant].length<34)blades[variant].push([bx,by,bz,ry])
    }
   }
  }
 }

 // B. Vintage Domed Postal Mailboxes & Sculpted Curved-Iron Benches (street.js handles weathered rusted vehicles!)
 for(let i=-3;i<=3;i++)for(let j=-3;j<3;j++){
  if(i===0&&j===0)continue // keep spawn approach pristine
  const zBase=j*56+28,xBase=i*56
  if(ruptured(zBase,14))continue
  const side=((i*5+j*7)&1)?1:-1
  // Vintage Cast-Iron Domed Postal Mailbox on sidewalk corner
  const mx=xBase-side*9.85,mz=zBase+11.2
  if(mailboxes.length<38&&((i+j*2)&1)===0&&!occupied(mx,mz,.65,1.8)&&!reserved(mx,mz,0,1.8,1.5)){
   const may=altitude(mz,mx)
   mailboxes.push([mx,may+.16,mz,side>0?PI*.5:-PI*.5])
   block(mx,mz,.58,.58,may+.16,may+1.60)
  }
  // Sculpted Curved-Iron Riverside/Boulevard Bench
  const bx=xBase+side*10.35,bz=zBase-14.2
  if(benches.length<48&&((i*3+j)&1)===0&&!occupied(bx,bz,1.1,1.4)&&!reserved(bx,bz,0,1.4,1.6)){
   const bay=altitude(bz,bx)
   benches.push([bx,bay+.16,bz,side>0?-PI*.5:PI*.5])
   block(bx,bz,.74,1.90,bay+.16,bay+.98)
  }
 }

 // C. Sculpted Curved-Iron Benches & Carved Classical Stone Urns along Riverside & Upper Capital!
 for(let x=-220;x<=220;x+=36){
  for(const z of [266,350]){
   if(ruptured(z,8)||reserved(x,z,0,2,2.2)||occupied(x,z,1.1,1.8))continue
   const ay=altitude(z,x)
   if(benches.length<76){benches.push([x,ay+.16,z,z<308?0:PI]);block(x,z,1.90,.74,ay+.16,ay+.98)}
   if(urns.length<48&&!occupied(x+4.2,z,.65,1.6)){urns.push([x+4.2,ay+.16,z,0]);block(x+4.2,z,.82,.82,ay+.16,ay+1.36)}
  }
 }
 // Upper Capital White Stone Avenue (y = 125.13m, z = 184 ± 11.4) classical stone urns — strictly on valid capBlocks!
 const capY=125.13,capBlocks=ctx.capBlocks||[]
 const onCap=(x,z)=>capBlocks.some(([l,t,u,v])=>x>l+2.6&&x<u-2.6&&z>t+2.6&&z<v-2.6)
 for(let ux=-264;ux<=264;ux+=36){
  if(Math.abs(ux-56)<20)continue
  for(const sz of [-1,1]){
   const uz=184+sz*11.4
   if(urns.length<76&&onCap(ux,uz)&&!reserved(ux,uz,capY,capY+2,1.6)){
    urns.push([ux,capY,uz,0]);block(ux,uz,.8,.8,capY,capY+1.2)
    if(ctx.wild)ctx.wild.bush(ux,uz,.42,capY+1.04-altitude(uz,ux))
   }
  }
 }

 // D. Empty-Lot Urban Pocket Parks — strictly open-sky outdoor barren lots only (NEVER under roofs/warehouses, sports courts, docks, foundries, airports or downtown plazas!)
 const pavilions=[]
 for(let i=-8;i<8;i++)for(let j=-8;j<8;j++){
  const cx=i*56+28,cz=j*56+28
  if(Math.abs(cz-308)<38||ruptured(cz,14)||Math.hypot(cx-28,cz-84)<42)continue
  if((cx<=-168&&cz>=168)||(cx>=140&&cz>=168)||(Math.abs(cx)<168&&Math.abs(cz)<168)||(cz>=280&&Math.abs(cx)<=180)||(cx>=168&&Math.abs(cz)<=168))continue
  if(reserved(cx,cz,0,12,16)||occupied(cx,cz,17.5,12))continue
  const ay=altitude(cz,cx)
  // Guarantee 100% open sky (no overhead warehouse/factory/arcade roof anywhere across the lot!)
  let indoor=false
  for(const ox of [-11,0,11])for(const oz of [-11,0,11])if(ctx.roof(cx+ox,cz+oz)>ay+1.2)indoor=true
  if(indoor)continue
  if(pavilions.length<42){
   const rot=((i*3+j)&3)*PI*.25
   pavilions.push([cx,ay+.16,cz,rot])
   for(let k=0;k<6;k++){
    const a=k*PI/3+rot
    block(cx+Math.sin(a)*2.75,cz+Math.cos(a)*2.75,.4,.4,ay+.16,ay+3.6)
   }
   for(const s of [-1,1]){
    if(benches.length<160&&!occupied(cx+s*6.8,cz,1.2,1.6)){
     benches.push([cx+s*6.8,ay+.16,cz,s>0?-PI*.5:PI*.5])
     block(cx+s*6.8,cz,.74,1.9,ay+.16,ay+.98)
    }
    if(urns.length<160&&!occupied(cx,cz+s*6.8,.7,1.5)){
     urns.push([cx,ay+.16,cz+s*6.8,0])
     block(cx,cz+s*6.8,.8,.8,ay+.16,ay+1.36)
    }
    if(ctx.wild){
     ctx.wild.tree(cx+s*9.5,cz-s*8.5,8.2+r()*3.8,.16)
     ctx.wild.tree(cx-s*9.2,cz-s*8.8,7.4+r()*3.4,.16)
     ctx.wild.bush(cx+s*7.4,cz+s*5.2,1.1+r()*.4,.16)
     ctx.wild.bush(cx-s*6.2,cz+s*6.8,.95+r()*.35,.16)
     ctx.wild.grass(cx+s*5.5,cz-s*4.8,1.2,.16)
    }
   }
  }
 }

 // ============================================================================
 // ============================================================================
 const emit=(geo,mat,list,name,cast=true,colored=false)=>{
  if(!list.length){geo.dispose();return null}
  const im=new T.InstancedMesh(geo,mat,list.length)
  im.name='HighPoly/'+name;im.castShadow=cast;im.receiveShadow=true;im.matrixAutoUpdate=false
  list.forEach((it,i)=>{
   dummy.position.set(it[0],it[1],it[2]);dummy.rotation.set(0,it[3]||0,0);dummy.scale.set(1,1,1);dummy.updateMatrix()
   im.setMatrixAt(i,dummy.matrix)
   if(colored&&it[4]!=null)im.setColorAt(i,colTmp.setHex(it[4]))
  })
  im.instanceMatrix.needsUpdate=true
  if(colored&&im.instanceColor)im.instanceColor.needsUpdate=true
  im.computeBoundingSphere();
  ctx.streamer.instances(im,name.startsWith('Parks')?240:name.startsWith('Roof')?195:name.startsWith('Sedans')?170:140)
  scene.add(im);return im
 }

 emit(sedanBodyGeo,sedanPaintMat,sedans,'Sedans/Body',true,true)
 emit(sedanTrimGeo,darkRubberMat,sedans,'Sedans/WheelsTrim',true,false)
 emit(sedanGlassGeo,sedanGlassMat,sedans,'Sedans/Glass',false,false)
 emit(merge(lenses),new T.MeshStandardMaterial({color:0xc9baa1,roughness:.29}),sedans,'Sedans/Lamps',false)
 emit(merge(reflectors),new T.MeshStandardMaterial({color:0x85291c,roughness:.3}),sedans,'Sedans/Tail',false)
 emit(merge(chrome),new T.MeshStandardMaterial({color:0x979487,roughness:.39,metalness:.63}),sedans,'Sedans/Trim',false)
 emit(mailboxGeo,postalGreenMat,mailboxes,'Mailboxes/Body',true,false)
 emit(mailboxTrimGeo,acCopperMat,mailboxes,'Mailboxes/Trim',false,false)
 emit(benchIronGeo,trimIronMat,benches,'Benches/Iron',true,false)
 emit(benchWoodGeo,weatheredCedarMat,benches,'Benches/Timber',true,false)
 emit(acBodyGeo,acShellMat,acs,'Facade/ACShell',true,false)
 emit(acMetalGeo,acCopperMat,acs,'Facade/ACFanPipe',false,false)
 emit(cageGeo,trimIronMat,cages,'Facade/WindowCages',true,false)
 emit(solarTankGeo,solarTankMat,solars,'Roof/SolarTank',true,false)
 emit(solarGlassGeo,solarGlassMat,solars,'Roof/SolarTubes',false,false)
 emit(solarFrameGeo,trimIronMat,solars,'Roof/SolarFrame',true,false)
 emit(urnGeo,carvedStoneMat,urns,'Civic/StoneUrns',true,false)
 emit(pavWoodGeo,weatheredCedarMat,pavilions,'Parks/PavilionWood',true,false)
 emit(pavRoofGeo,trimIronMat,pavilions,'Parks/PavilionRoof',true,false)

 const allBlades=blades.flat()
 if(allBlades.length){
  emit(bladeFrameGeo,trimIronMat,allBlades,'Facade/BladeFrames',true,false)
  const bMat=bladeAtlas()
  for(let v=0;v<4;v++)emit(bladeFaceGeos[v],bMat,blades[v],'Facade/BladeFaces_'+v,false,false)
 }else{
  bladeFrameGeo.dispose();bladeFaceGeos.forEach(g=>g.dispose())
 }
}
