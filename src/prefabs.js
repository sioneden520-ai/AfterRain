import {seed,paper,texture} from './core.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Independent sculpted high-detail architectural & interior hero models.
// Every prefab merges sub-parts by material into 1-3 draw calls (zero leaf/prop draw-call explosion),
// uses muted cohesive rain-weathered 2K PBR materials, and streams via ctx.streamer.
export function createPrefabs(ctx){
 const {T,scene,pbr,streamer}=ctx;
 const PI=Math.PI,TAU=PI*2;

 // Cohesive rain-weathered 2K PBR materials tuned to match Linchuan's moody post-apocalyptic palette
 const stoneMat=pbr('weathered_concrete',{color:0x95998f,normalScale:.95,aoIntensity:.72,roughness:.88,envMapIntensity:.62});
 const woodMat=pbr('weathered_wood',{color:0xa8927c,normalScale:.92,aoIntensity:.70,roughness:.82,envMapIntensity:.65});
 const wetFloorMat=pbr('wet_stone_floor',{color:0x767c78,normalScale:.88,aoIntensity:.72,roughness:.74,envMapIntensity:.82});
 const metalMat=pbr('patina_metal',{color:0x868a84,normalScale:.85,aoIntensity:.65,roughness:.72,metalness:.48,envMapIntensity:.88});
 const brassMat=new T.MeshStandardMaterial({color:0xb59150,roughness:.34,metalness:.82,envMapIntensity:.95});
 const enamelGreen=new T.MeshStandardMaterial({color:0x2f433b,roughness:.42,metalness:.26,envMapIntensity:.75});
 const enamelWhite=new T.MeshStandardMaterial({color:0xc4bea8,roughness:.48,metalness:.06,side:T.DoubleSide});
 const bakeliteMat=new T.MeshStandardMaterial({color:0xa29882,roughness:.58,metalness:.04});
 const celadonMat=new T.MeshStandardMaterial({color:0x5e766c,roughness:.30,metalness:.05,envMapIntensity:.82});
 const soilMat=new T.MeshStandardMaterial({color:0x292118,roughness:.96});
 const inkStoneMat=new T.MeshStandardMaterial({color:0x222526,roughness:.52,metalness:.10});
 const leafMat=new T.MeshStandardMaterial({color:0x334d24,roughness:.64,metalness:.02,side:T.DoubleSide});
 const frostedGlassMat=new T.MeshStandardMaterial({color:0x9ba9a5,roughness:.40,metalness:.05,transparent:true,opacity:.62,envMapIntensity:.85});
 const clothMat=new T.MeshStandardMaterial({color:0x847864,roughness:.92,metalness:.02});
 const drapeMat=new T.MeshStandardMaterial({color:0x665e50,roughness:.94});
 const bookCoverMat=new T.MeshStandardMaterial({color:0x573424,roughness:.80});
 const pageEdgeMat=new T.MeshStandardMaterial({color:0xc4b89c,roughness:.88});
 const bulbMat=new T.MeshStandardMaterial({color:0xe8d5a8,emissive:0x6b5026,emissiveIntensity:.55,roughness:.30});

 // Muted weathered Blue-and-White Porcelain (青花瓷) glazed texture
 const porcelainMat=(()=>{
  const p=paper(512,256),r=seed(4011);
  p.fillStyle='#beb8a8';p.fillRect(0,0,512,256);
  for(let i=0;i<1800;i++){p.fillStyle=r()<.5?'rgba(45,42,34,.08)':'rgba(235,230,214,.06)';p.fillRect(r()*512,r()*256,2,2)}
  p.fillStyle='#2b4663';p.fillRect(0,18,512,10);p.fillRect(0,34,512,4);p.fillRect(0,224,512,12);
  p.strokeStyle='#2f4c6b';p.lineWidth=4;
  for(let k=0;k<6;k++){
   const cx=k*85+42,cy=130;
   p.beginPath();p.arc(cx,cy,26,0,TAU);p.stroke();
   for(let j=0;j<6;j++){
    const a=j*TAU/6;
    p.fillStyle='#2c4866';p.beginPath();p.ellipse(cx+Math.cos(a)*20,cy+Math.sin(a)*20,10,5,a,0,TAU);p.fill();
   }
   p.beginPath();p.moveTo(cx+26,cy);p.bezierCurveTo(cx+40,cy-28,cx+46,cy+28,cx+59,cy);p.stroke();
  }
  return new T.MeshStandardMaterial({map:texture(p,4),roughness:.24,metalness:.05,envMapIntensity:.85});
 })();

 // Merge helper: collapses many sub-parts sharing a material into ONE draw call!
 const _m4=new T.Matrix4(),_pos=new T.Vector3(),_q=new T.Quaternion(),_eu=new T.Euler(),_sc=new T.Vector3();
 function prepGeo(geo,px=0,py=0,pz=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1){
  let g=geo.index?geo.toNonIndexed():geo.clone();
  for(const k of Object.keys(g.attributes)){if(k!=='position'&&k!=='normal'&&k!=='uv')g.deleteAttribute(k);}
  if(!g.attributes.normal)g.computeVertexNormals();
  if(!g.attributes.uv){
   const n=g.attributes.position.count;
   g.setAttribute('uv',new T.BufferAttribute(new Float32Array(n*2),2));
  }
  _pos.set(px,py,pz);_eu.set(rx,ry,rz);_q.setFromEuler(_eu);_sc.set(sx,sy,sz);
  _m4.compose(_pos,_q,_sc);
  g.applyMatrix4(_m4);
  return g;
 }
 function mergedMesh(geos,mat,cast=false,recv=true){
  const merged=mergeGeometries(geos,false);
  for(const g of geos)g.dispose();
  const m=new T.Mesh(merged,mat);
  m.castShadow=cast;m.receiveShadow=recv;
  return m;
 }

 // Cached base sculpted geometries
 const potGeo=(()=>{
  const pts=[[0,0],[.13,0],[.16,.04],[.21,.14],[.22,.24],[.19,.33],[.21,.37],[.18,.38],[.16,.34]].map(([x,y])=>new T.Vector2(x,y));
  const g=new T.LatheGeometry(pts,18);g.computeVertexNormals();return g;
 })();
 const lampShadeGeo=(()=>{
  const pts=[[.035,.18],[.055,.16],[.12,.11],[.21,.03],[.24,0]].map(([x,y])=>new T.Vector2(x,y));
  const g=new T.LatheGeometry(pts,18);g.computeVertexNormals();return g;
 })();
 const brushJarGeo=(()=>{
  const pts=[[0,0],[.055,0],[.06,.02],[.062,.14],[.058,.16],[.050,.15]].map(([x,y])=>new T.Vector2(x,y));
  const g=new T.LatheGeometry(pts,14);g.computeVertexNormals();return g;
 })();
 const vaseGeo=(()=>{
  const pts=[[0,0],[.055,0],[.065,.04],[.105,.16],[.095,.25],[.045,.30],[.055,.34],[.042,.35]].map(([x,y])=>new T.Vector2(x,y));
  const g=new T.LatheGeometry(pts,16);g.computeVertexNormals();return g;
 })();
 const leafBladeGeo=(()=>{
  const sh=new T.Shape();
  sh.moveTo(0,0);sh.bezierCurveTo(.04,.02,.055,.07,0,.13);sh.bezierCurveTo(-.055,.07,-.04,.02,0,0);
  return new T.ShapeGeometry(sh,4);
 })();
 // Per-triangle box-projected UVs for non-indexed ExtrudeGeometry so side jambs & curved arch undersides NEVER smear!
 function boxProjectUV(geo,scale){
  geo.computeVertexNormals();
  const pos=geo.attributes.position,uv=geo.attributes.uv;
  const v0=new T.Vector3(),v1=new T.Vector3(),v2=new T.Vector3(),e1=new T.Vector3(),e2=new T.Vector3(),fn=new T.Vector3();
  for(let i=0;i<pos.count;i+=3){
   v0.fromBufferAttribute(pos,i);v1.fromBufferAttribute(pos,i+1);v2.fromBufferAttribute(pos,i+2);
   fn.crossVectors(e1.subVectors(v1,v0),e2.subVectors(v2,v0));
   const ax=Math.abs(fn.x),ay=Math.abs(fn.y),az=Math.abs(fn.z);
   for(let k=0;k<3;k++){
    const idx=i+k,px=pos.getX(idx),py=pos.getY(idx),pz=pos.getZ(idx);
    if(az>=ax&&az>=ay)uv.setXY(idx,px*scale+.5,py*scale);
    else if(ax>=ay)uv.setXY(idx,pz*scale+.5,py*scale);
    else uv.setXY(idx,pz*scale+.5,px*scale);
   }
  }
  uv.needsUpdate=true;
 }
 const fretPanelGeo=(()=>{
  const W=1.12,H=.74,shape=new T.Shape();
  shape.moveTo(-W/2,0);shape.lineTo(W/2,0);shape.lineTo(W/2,H);shape.lineTo(-W/2,H);shape.closePath();
  const hole=(x0,y0,x1,y1)=>{
   const p=new T.Path();p.moveTo(x0,y0);p.lineTo(x1,y0);p.lineTo(x1,y1);p.lineTo(x0,y1);p.closePath();
   shape.holes.push(p);
  };
  hole(-.46,.09,-.12,.33);hole(.12,.09,.46,.33);
  hole(-.46,.41,-.12,.65);hole(.12,.41,.46,.65);
  hole(-.06,.28,.06,.46);
  const g=new T.ExtrudeGeometry(shape,{depth:.08,bevelEnabled:true,bevelThickness:.012,bevelSize:.010,bevelSegments:1});
  g.translate(0,0,-.04);
  boxProjectUV(g,.85);return g;
 })();
 const switchGeo=new RoundedBoxGeometry(.095,.135,.018,1,.004);
 const rockerGeo=new RoundedBoxGeometry(.024,.044,.014,1,.003);
 const leverGeo=(()=>{
  const curve=new T.CatmullRomCurve3([new T.Vector3(0,0,0),new T.Vector3(0,0,.048),new T.Vector3(.03,0,.056),new T.Vector3(.115,0,.052)]);
  return new T.TubeGeometry(curve,10,.010,6,false);
 })();
 const escutcheonGeo=(()=>{
  const s=new T.Shape();
  s.absarc(0,.075,.022,0,PI,false);s.lineTo(-.022,-.075);s.absarc(0,-.075,.022,PI,TAU,false);s.closePath();
  const g=new T.ExtrudeGeometry(s,{depth:.006,bevelEnabled:true,bevelThickness:.002,bevelSize:.002,bevelSegments:1});
  g.computeVertexNormals();return g;
 })();

 function placeGroup(g,x,y,z,ry=0,tier='hero'){
  g.position.set(x,y,z);g.rotation.y=ry;g.matrixAutoUpdate=false;g.updateMatrix();g.updateMatrixWorld(true);
  scene.add(g);
  g.userData.fixedWorld=true;streamer.add(x,z,g,tier);
  return g;
 }

 // 1. Carved Chinese fretwork concrete/stone balcony railing — MERGED INTO 1 DRAW CALL!
 function fretworkRailing(x,y,z,len,ry=0,matOv=null){
  const g=new T.Group(),n=Math.max(1,Math.round(len/1.24)),step=len/n,parts=[];
  const baseG=new RoundedBoxGeometry(len,.12,.18,1,.015);
  const topG=new RoundedBoxGeometry(len+.06,.09,.22,1,.02);
  const postG=new RoundedBoxGeometry(.14,.98,.16,1,.018);
  parts.push(prepGeo(baseG,0,.06,0),prepGeo(topG,0,.92,0));
  for(let i=0;i<=n;i++){
   const px=-len/2+i*step;
   parts.push(prepGeo(postG,px,.49,0));
   if(i<n)parts.push(prepGeo(fretPanelGeo,px+step*.5,.12,0,0,0,0,(step-.12)/1.12,1,1));
  }
  baseG.dispose();topG.dispose();postG.dispose();
  g.add(mergedMesh(parts,matOv||stoneMat,true,true));
  return placeGroup(g,x,y,z,ry,'arch');
 }

 // 2. Blue-and-white porcelain planter with pothos leaves — MERGED INTO 3 DRAW CALLS (zero leaf shadows!)
 function porcelainPlanter(x,y,z,scale=1,seedVal=17){
  ctx.block(x,z,.32*scale,.32*scale,y,y+.37*scale);
  const g=new T.Group(),r=seed(seedVal);
  const pot=new T.Mesh(potGeo,porcelainMat);pot.receiveShadow=true;g.add(pot);
  const soil=new T.Mesh(new T.CylinderGeometry(.16,.15,.03,12),soilMat);soil.position.y=.33;g.add(soil);
  const leaves=[];
  for(let i=0;i<16;i++){
   const a=i*2.399+r()*.4,rad=.03+r()*.13,h=.36+r()*.22,sc=.8+r()*.7;
   leaves.push(prepGeo(leafBladeGeo,Math.cos(a)*rad,h,Math.sin(a)*rad,.35+r()*.9,a,r()*.5-.25,sc,sc,sc));
  }
  for(let k=0;k<2;k++){
   const a=r()*TAU;
   for(let j=0;j<4;j++){
    leaves.push(prepGeo(leafBladeGeo,Math.cos(a)*(.20+j*.02),.32-j*.07,Math.sin(a)*(.20+j*.02),1.2+r()*.5,a+j*.4,0,.72,.72,.72));
   }
  }
  g.add(mergedMesh(leaves,leafMat,false,true));
  g.scale.setScalar(scale);
  return placeGroup(g,x,y,z,r()*TAU,'hero');
 }

 // 3. Vintage industrial enamel hanging pendant lamp (4 lightweight meshes, no shadows)
 function enamelPendantLamp(x,y,z,drop=.72){
  const g=new T.Group();
  const cordG=new T.CylinderGeometry(.007,.007,drop,6),capG=new T.CylinderGeometry(.045,.045,.025,10);
  g.add(mergedMesh([prepGeo(cordG,0,-drop*.5,0),prepGeo(capG,0,0,0)],metalMat,false,false));
  cordG.dispose();capG.dispose();
  const shade=new T.Mesh(lampShadeGeo,enamelGreen);shade.position.y=-drop-.16;g.add(shade);
  const inner=new T.Mesh(lampShadeGeo,enamelWhite);inner.position.y=-drop-.165;inner.scale.setScalar(.96);g.add(inner);
  const bulb=new T.Mesh(new T.SphereGeometry(.038,8,6),bulbMat);bulb.position.y=-drop-.09;g.add(bulb);
  return placeGroup(g,x,y,z,0,'hero');
 }

 // 4. Sculpted spindle-back wooden study chair — MERGED INTO 1 DRAW CALL!
 const spindleChairGeo=(()=>{
  const parts=[];
  const seatG=new RoundedBoxGeometry(.46,.042,.44,1,.012);
  const legG=new T.CylinderGeometry(.021,.015,.46,7);
  const strG=new T.CylinderGeometry(.011,.011,.36,6);
  const stileG=new T.CylinderGeometry(.016,.019,.46,7);
  const crestG=new RoundedBoxGeometry(.44,.062,.034,1,.012);
  const spG=new T.CylinderGeometry(.008,.010,.42,6);
  parts.push(prepGeo(seatG,0,.46,0));
  for(const sx of [-.18,.18])for(const sz of [-.17,.17])parts.push(prepGeo(legG,sx,.23,sz,sz*.12,0,-sx*.12));
  for(const sz of [-.16,.16])parts.push(prepGeo(strG,0,.16,sz,0,0,PI/2));
  for(const sx of [-.19,.19])parts.push(prepGeo(stileG,sx,.68,-.19,-.08,0,0));
  parts.push(prepGeo(crestG,0,.91,-.21));
  for(let i=-2;i<=2;i++)parts.push(prepGeo(spG,i*.072,.67,-.195,-.08,0,0));
  seatG.dispose();legG.dispose();strG.dispose();stileG.dispose();crestG.dispose();spG.dispose();
  const m=mergeGeometries(parts,false);for(const p of parts)p.dispose();return m;
 })();
 function spindleChair(x,y,z,ry=0){
  ctx.block(x,z,.46,.47,y,y+.86,ry);
  const m=new T.Mesh(spindleChairGeo,woodMat);m.receiveShadow=true;
  const g=new T.Group();g.add(m);
  return placeGroup(g,x,y,z,ry,'hero');
 }

 // 5. Scholar's brush pot + bamboo brushes + inkstone — 3 DRAW CALLS
 function brushPot(x,y,z,ry=0){
  const g=new T.Group();
  g.add(new T.Mesh(brushJarGeo,celadonMat));
  const stems=[],stemG=new T.CylinderGeometry(.0055,.0065,.24,5);
  for(const [dx,dz,rx,rz] of [[-.015,.01,.16,.22],[.018,-.01,-.18,-.15],[.005,.018,.24,-.12],[-.02,-.015,-.12,.26]]){
   stems.push(prepGeo(stemG,dx,.12,dz,rx,0,rz));
  }
  stemG.dispose();
  g.add(mergedMesh(stems,woodMat,false,false));
  const ink=new T.Mesh(new RoundedBoxGeometry(.14,.022,.10,1,.005),inkStoneMat);ink.position.set(.15,.011,.02);g.add(ink);
  return placeGroup(g,x,y,z,ry,'hero');
 }

 // 6. Vintage bakelite wall light switch — 1 DRAW CALL!
 const wallSwitchGeo=(()=>{
  const a=prepGeo(switchGeo,0,0,0),b=prepGeo(rockerGeo,0,0,.011,.22,0,0);
  const m=mergeGeometries([a,b],false);a.dispose();b.dispose();return m;
 })();
 function wallSwitch(x,y,z,ry=0){
  const g=new T.Group();
  const m=new T.Mesh(wallSwitchGeo,bakeliteMat);m.receiveShadow=true;g.add(m);
  return placeGroup(g,x,y,z,ry,'hero');
 }

 // 7. Ornate brass door handle set — 1 DRAW CALL!
 const brassHandleGeo=(()=>{
  const a=prepGeo(escutcheonGeo,0,0,0),b=prepGeo(leverGeo,0,.02,0);
  const m=mergeGeometries([a,b],false);a.dispose();b.dispose();return m;
 })();
 function brassHandleSet(x,y,z,ry=0){
  const g=new T.Group();g.add(new T.Mesh(brassHandleGeo,brassMat));
  return placeGroup(g,x,y,z,ry,'hero');
 }

 // 8. Cut-stone archway (kept available for old-town / heritage landmarks) — 1 DRAW CALL!
 function stoneArch(x,y,z,span=2.8,height=3.4,depth=.52,ry=0,matOv=null){
  const g=new T.Group(),hw=span*.5,rIn=hw-.38,springY=height-rIn-.35;
  for(const side of [-1,1]){
   const offset=side*(hw-.19);
   ctx.block(x+offset*Math.cos(ry),z-offset*Math.sin(ry),.4,depth,y,y+height,ry);
  }
  const shape=new T.Shape();
  shape.moveTo(-hw,0);shape.lineTo(-rIn,0);shape.lineTo(-rIn,springY);
  shape.absarc(0,springY,rIn,PI,0,true);
  shape.lineTo(rIn,0);shape.lineTo(hw,0);shape.lineTo(hw,height);shape.lineTo(-hw,height);shape.closePath();
  const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:.022,bevelSize:.018,bevelSegments:1});
  geo.translate(0,0,-depth*.5);
  boxProjectUV(geo,.42);
  const keyG=new RoundedBoxGeometry(.34,.42,depth+.10,1,.02);
  const capG=new RoundedBoxGeometry(.48,.14,depth+.12,1,.02);
  const baseG=new RoundedBoxGeometry(.48,.22,depth+.10,1,.02);
  const parts=[prepGeo(geo),prepGeo(keyG,0,springY+rIn+.12,0)];
  for(const s of [-1,1]){parts.push(prepGeo(capG,s*(hw-.19),springY,0),prepGeo(baseG,s*(hw-.19),.11,0));}
  geo.dispose();keyG.dispose();capG.dispose();baseG.dispose();
  g.add(mergedMesh(parts,matOv||stoneMat,true,true));
  return placeGroup(g,x,y,z,ry,'arch');
 }

 // 9. Wet cut-stone flagstone terrace slab — 1 DRAW CALL!
 function wetStoneTerrace(x,y,z,w,d,ry=0){
  const g=new T.Group();
  const geo=new T.BoxGeometry(w,.06,d);
  const pos=geo.attributes.position,uv=geo.attributes.uv;
  const n=geo.attributes.normal;
  for(let i=0;i<pos.count;i++)uv.setXY(i,(Math.abs(n.getX(i))>.5?pos.getZ(i):pos.getX(i))*.45,(Math.abs(n.getY(i))>.5?pos.getZ(i):pos.getY(i))*.45);
  const m=new T.Mesh(geo,wetFloorMat);m.receiveShadow=true;g.add(m);
  return placeGroup(g,x,y,z,ry,'arch');
 }

 // 10. Multi-panel carved antique wooden door with frosted transom glass, 3 brass hinges & lever handle — 3 DRAW CALLS!
 function craftedDoor(x,y,z,ry=0,openAngle=1.05){
  const g=new T.Group();
  const W=1.06,H=2.18;
  // Leave the entire doorway open and put the collider on the swung leaf.
  openAngle=Math.max(openAngle,Math.PI*.49);
  const a=ry+openAngle;
  ctx.block(x+W*.5*(Math.cos(a)-Math.cos(ry)),z+W*.5*(Math.sin(ry)-Math.sin(a)),W,.058,y,y+H,a);
  const frameWood=[],brassParts=[];
  const jambG=new RoundedBoxGeometry(.12,H+.10,.26,1,.014);
  const trimG=new RoundedBoxGeometry(.055,H+.14,.30,1,.008);
  const headG=new RoundedBoxGeometry(W+.28,.13,.28,1,.014);
  const crownG=new RoundedBoxGeometry(W+.34,.05,.32,1,.008);
  const pinG=new T.CylinderGeometry(.011,.011,.10,8);
  const hLeafG=new T.BoxGeometry(.032,.092,.008);
  for(const s of [-1,1]){
   frameWood.push(prepGeo(jambG,s*(W*.5+.06),H*.5+.04,0),prepGeo(trimG,s*(W*.5+.115),H*.5+.06,0));
  }
  frameWood.push(prepGeo(headG,0,H+.06,0),prepGeo(crownG,0,H+.13,0));
  for(const hy of [.34,1.10,1.86])brassParts.push(prepGeo(pinG,-W*.5+.004,hy,.034),prepGeo(hLeafG,-W*.5+.018,hy,.032));
  jambG.dispose();trimG.dispose();headG.dispose();crownG.dispose();pinG.dispose();hLeafG.dispose();
  g.add(mergedMesh(frameWood,woodMat,true,true));
  g.add(mergedMesh(brassParts,brassMat,false,true));

  // Hinged door leaf (merged into 1 wood + 1 brass + 1 glass = 3 tiny meshes!)
  const pivot=new T.Group();pivot.position.set(-W*.5,0,0);pivot.rotation.y=openAngle;g.add(pivot);
  const leafWood=[],leafBrass=[];
  const stileG=new RoundedBoxGeometry(.13,H,.054,1,.008);
  leafWood.push(prepGeo(stileG,.065,H*.5,0),prepGeo(stileG,W-.065,H*.5,0));
  stileG.dispose();
  for(const [ry0,rh] of [[.11,.22],[.96,.14],[1.56,.11],[H-.075,.15]]){
   const rG=new RoundedBoxGeometry(W-.24,rh,.054,1,.008);leafWood.push(prepGeo(rG,W*.5,ry0,0));rG.dispose();
  }
  for(const [py,ph] of [[.56,.62],[1.27,.46]]){
   const pG=new RoundedBoxGeometry(W-.28,ph,.028,1,.006),bG=new RoundedBoxGeometry(W-.34,ph-.06,.040,1,.008);
   leafWood.push(prepGeo(pG,W*.5,py,0),prepGeo(bG,W*.5,py,0));pG.dispose();bG.dispose();
  }
  for(const side of [-1,1]){
   leafBrass.push(prepGeo(escutcheonGeo,W-.085,.98,side*.029,0,side<0?PI:0,0),prepGeo(leverGeo,W-.085,1.00,side*.031,0,side<0?PI:0,0));
  }
  pivot.add(mergedMesh(leafWood,woodMat,true,true));
  pivot.add(mergedMesh(leafBrass,brassMat,false,true));
  const pane=new T.Mesh(new T.BoxGeometry(W-.26,.46,.014),frostedGlassMat);pane.position.set(W*.5,1.84,0);pivot.add(pane);
  return placeGroup(g,x,y,z,ry,'arch');
 }

 // 11. Draped wooden armchair — MERGED INTO 3 DRAW CALLS!
 function drapedArmchair(x,y,z,ry=0){
  ctx.block(x,z,.77,.72,y,y+.92,ry);
  const g=new T.Group();
  const sG=new RoundedBoxGeometry(.64,.18,.62,1,.04),bG=new RoundedBoxGeometry(.64,.62,.16,1,.04),aG=new RoundedBoxGeometry(.12,.26,.62,1,.03);
  const legG=new T.CylinderGeometry(.026,.018,.32,7);
  const clothParts=[prepGeo(sG,0,.42,0),prepGeo(bG,0,.78,-.24,-.12,0,0),prepGeo(aG,-.32,.56,0),prepGeo(aG,.32,.56,0)];
  const legParts=[];
  for(const s of [-1,1])for(const sz of [-.24,.24])legParts.push(prepGeo(legG,s*.26,.16,sz));
  sG.dispose();bG.dispose();aG.dispose();legG.dispose();
  g.add(mergedMesh(clothParts,clothMat,false,true),mergedMesh(legParts,woodMat,false,true));
  const drape=new T.Mesh(new RoundedBoxGeometry(.22,.44,.42,1,.035),drapeMat);
  drape.position.set(.34,.58,.04);drape.rotation.z=-.14;g.add(drape);
  return placeGroup(g,x,y,z,ry,'hero');
 }

 // 12. Scholar table with draped linen runner, book & mug — MERGED INTO 4 DRAW CALLS!
 function scholarTable(x,y,z,ry=0){
  ctx.block(x,z,1.48,.78,y,y+.78,ry);
  const g=new T.Group();
  const topG=new RoundedBoxGeometry(1.48,.065,.78,1,.012),legG=new T.CylinderGeometry(.032,.024,.74,7);
  const wParts=[prepGeo(topG,0,.74,0)];
  for(const sx of [-.64,.64])for(const sz of [-.31,.31])wParts.push(prepGeo(legG,sx,.37,sz));
  topG.dispose();legG.dispose();
  g.add(mergedMesh(wParts,woodMat,false,true));
  const ctG=new RoundedBoxGeometry(.44,.012,.80,1,.004),cdG=new RoundedBoxGeometry(.44,.34,.014,1,.004);
  g.add(mergedMesh([prepGeo(ctG,-.05,.776,0),prepGeo(cdG,-.05,.605,.395,.06,0,0)],clothMat,false,true));
  ctG.dispose();cdG.dispose();
  const book=new T.Mesh(new RoundedBoxGeometry(.24,.045,.18,1,.006),bookCoverMat);book.position.set(.38,.795,.14);book.rotation.y=-.28;g.add(book);
  const mug=new T.Mesh(new T.CylinderGeometry(.044,.040,.098,12),celadonMat);mug.position.set(-.42,.822,.16);g.add(mug);
  return placeGroup(g,x,y,z,ry,'hero');
 }

 // 13. Blue-and-white porcelain vase — 1 DRAW CALL!
 function porcelainVase(x,y,z,scale=1){
  const g=new T.Group();
  const m=new T.Mesh(vaseGeo,porcelainMat);g.add(m);
  g.scale.setScalar(scale);
  return placeGroup(g,x,y,z,0,'hero');
 }

 // 14. Lush 3D cascading ivy curtain — ALL LEAVES MERGED INTO 1 SINGLE DRAW CALL (0 shadows)!
 function ivyCurtain(x,y,z,width=1.4,drop=1.8,ry=0,seedVal=91){
  const g=new T.Group(),r=seed(seedVal),leaves=[];
  const strands=Math.max(4,Math.round(width*4.2));
  for(let s=0;s<strands;s++){
   const sx=(s/(strands-1)-.5)*width+(r()-.5)*.14;
   const len=drop*(.48+r()*.56);
   const steps=Math.max(5,Math.round(len*6.5));
   for(let j=0;j<steps;j++){
    const t=j/steps,ly=-t*len,lx=sx+Math.sin(t*7+s)*.06,lz=(r()-.5)*.08;
    const sc=.75+r()*.7*(1-t*.25);
    leaves.push(prepGeo(leafBladeGeo,lx,ly,lz,.5+r()*1.1,r()*TAU,(r()-.5)*.8,sc,sc,sc));
   }
  }
  g.add(mergedMesh(leaves,leafMat,false,true));
  return placeGroup(g,x,y,z,ry,'detail');
 }

 // 15. Zero-cost warmRoomGlow stub (preserves API without injecting costly real-time PointLights!)
 function warmRoomGlow(){return null;}

 return {fretworkRailing,porcelainPlanter,enamelPendantLamp,spindleChair,brushPot,wallSwitch,brassHandleSet,stoneArch,wetStoneTerrace,craftedDoor,drapedArmchair,scholarTable,porcelainVase,ivyCurtain,warmRoomGlow,stoneMat,woodMat,wetFloorMat,metalMat};
}
