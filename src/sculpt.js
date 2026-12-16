import {seed} from './core.js'
import {pavement} from './nature.js'
import {altitude,ruptured} from './relief.js'
import {reserved} from './access.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// Populates the entire 1km² city, Upper Capital (上城区), and Riverside/Old-Town districts
export function buildSculpt(ctx){
 const {T,scene,pbr,occupied}=ctx;
 const PI=Math.PI,TAU=PI*2,r=seed(660213);

 const _m4=new T.Matrix4(),_pos=new T.Vector3(),_q=new T.Quaternion(),_eu=new T.Euler(),_sc=new T.Vector3();
 function prep(geo,px=0,py=0,pz=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1){
  let g=geo.index?geo.toNonIndexed():geo.clone();
  for(const k of Object.keys(g.attributes)){if(k!=='position'&&k!=='normal'&&k!=='uv')g.deleteAttribute(k);}
  if(!g.attributes.normal)g.computeVertexNormals();
  if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
  _pos.set(px,py,pz);_eu.set(rx,ry,rz);_q.setFromEuler(_eu);_sc.set(sx,sy,sz);
  _m4.compose(_pos,_q,_sc);g.applyMatrix4(_m4);
  return g;
 }
 function buildMerged(parts){
  const m=mergeGeometries(parts,false);
  for(const g of parts)g.dispose();
  return m;
 }

 // Unified city-weathered 2K PBR materials (all instancing-safe via core.js pbrCity- shader!)
 const stoneMat=pbr('ashlar_stone',{color:0x8e9288,normalScale:1.0,aoIntensity:.78,roughness:.88,envMapIntensity:.56,tileM:1.6});
 const concMat=pbr('weathered_concrete',{color:0x868980,normalScale:.95,aoIntensity:.76,roughness:.88,envMapIntensity:.54,tileM:1.8});
 const ironMat=pbr('patina_metal',{color:0x585e58,normalScale:.95,metalness:.54,roughness:.66,envMapIntensity:.82,tileM:1.4});
 const woodMat=pbr('weathered_wood',{color:0x8c735c,normalScale:.95,aoIntensity:.76,roughness:.84,envMapIntensity:.54,tileM:1.6});
 const soilMat=new T.MeshStandardMaterial({color:0x2b241b,roughness:.96,metalness:0});
 // Recompute world-metric box UVs on merged stone parts so thin rims never stretch!
 function worldBoxUV(g,tileM=1.6){
  const pos=g.attributes.position,nrm=g.attributes.normal,uv=g.attributes.uv;
  for(let i=0;i<pos.count;i++){
   const nx=Math.abs(nrm.getX(i)),ny=Math.abs(nrm.getY(i)),nz=Math.abs(nrm.getZ(i));
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
   if(ny>=nx&&ny>=nz)uv.setXY(i,x/tileM,z/tileM);
   else if(nx>=nz)uv.setXY(i,z/tileM,y/tileM);
   else uv.setXY(i,x/tileM,y/tileM);
  }
  return g;
 }

 // 1. Turned Mossy Stone Street Bollard (LatheGeometry with neck rings & dome cap)
 const bollardGeo=(()=>{
  const pts=[[0,0],[.19,0],[.19,.12],[.16,.16],[.15,.62],[.17,.66],[.14,.70],[.15,.76],[.11,.83],[.05,.87],[0,.88]].map(([x,y])=>new T.Vector2(x,y));
  const g=new T.LatheGeometry(pts,14);g.computeVertexNormals();return g;
 })();

 // 2. Recessed Cast-Iron Storm-Drainage Street Grate (flush along road curbs)
 const grateGeo=(()=>{
  const parts=[],fA=new T.BoxGeometry(.76,.024,.06),fB=new T.BoxGeometry(.06,.024,.46),bar=new T.BoxGeometry(.025,.020,.38);
  parts.push(prep(fA,0,.012,-.20),prep(fA,0,.012,.20),prep(fB,-.35,.012,0),prep(fB,.35,.012,0));
  for(let i=-4;i<=4;i++)parts.push(prep(bar,i*.07,.012,0));
  fA.dispose();fB.dispose();bar.dispose();
  return buildMerged(parts);
 })();

 // 3. Curved Cast-Iron Swan-Neck Vintage Streetlamp Post (fluted base + TubeGeometry arm + flared shade)
 const lampPostGeo=(()=>{
  const basePts=[[0,0],[.20,0],[.18,.28],[.12,.58],[.085,.72],[.065,3.85]].map(([x,y])=>new T.Vector2(x,y));
  const post=new T.LatheGeometry(basePts,10);
  const neck=new T.TubeGeometry(new T.CatmullRomCurve3([
   new T.Vector3(0,3.82,0),new T.Vector3(0,4.28,.16),new T.Vector3(0,4.42,.56),new T.Vector3(0,4.22,.82)
  ]),10,.038,7,false);
  const hoodPts=[[.04,.22],[.12,.16],[.26,.04],[.29,0]].map(([x,y])=>new T.Vector2(x,y));
  const hood=new T.LatheGeometry(hoodPts,12);
  const collar=new T.CylinderGeometry(.09,.09,.06,10);
  const res=buildMerged([prep(post),prep(neck),prep(hood,0,3.96,.82),prep(collar,0,3.82,0)]);
  post.dispose();neck.dispose();hood.dispose();collar.dispose();
  return res;
 })();

 // 4. Rooftop Ceramic Chimney Pot / Ventilation Cowl (LatheGeometry with rain hood)
 const cowlGeo=(()=>{
  const pts=[[0,0],[.26,0],[.24,.18],[.19,.24],[.18,.88],[.23,.94],[.16,.98],[.16,1.10],[.30,1.14],[.18,1.24],[0,1.28]].map(([x,y])=>new T.Vector2(x,y));
  const g=new T.LatheGeometry(pts,12);g.computeVertexNormals();return g;
 })();

 // 5. Sculpted Stone-Leg Slatted Timber Street Bench (1 stone + 1 timber InstancedMesh!)
 const benchLegGeo=(()=>{
  const leg=new RoundedBoxGeometry(.16,.44,.52,1,.02),arm=new RoundedBoxGeometry(.10,.26,.48,1,.02);
  const parts=[prep(leg,-.74,.22,0),prep(leg,.74,.22,0),prep(arm,-.82,.56,-.02),prep(arm,.82,.56,-.02)];
  leg.dispose();arm.dispose();return buildMerged(parts);
 })();
 const benchSlatGeo=(()=>{
  const slat=new RoundedBoxGeometry(1.76,.05,.12,1,.012);
  const parts=[
   prep(slat,0,.46,-.16),prep(slat,0,.46,0),prep(slat,0,.46,.16),
   prep(slat,0,.68,-.24,-.22,0,0),prep(slat,0,.84,-.27,-.22,0,0)
  ];
  slat.dispose();return buildMerged(parts);
 })();

 // 6. Sculpted Hollow Cut-Stone Planter Trough (4 beveled perimeter walls + recessed dark soil bed; real wild.bush foliage!)
 const planterBoxGeo=(()=>{
  const plinth=new RoundedBoxGeometry(1.70,.12,1.16,1,.018);
  const wallLR=new RoundedBoxGeometry(1.58,.46,.16,1,.015);
  const wallFB=new RoundedBoxGeometry(.16,.46,.86,1,.015);
  const rimLR=new RoundedBoxGeometry(1.70,.09,.22,1,.018);
  const rimFB=new RoundedBoxGeometry(.22,.09,.82,1,.018);
  const res=buildMerged([
   prep(plinth,0,.06,0),
   prep(wallLR,0,.35,-.44),prep(wallLR,0,.35,.44),
   prep(wallFB,-.71,.35,0),prep(wallFB,.71,.35,0),
   prep(rimLR,0,.62,-.45),prep(rimLR,0,.62,.45),
   prep(rimFB,-.72,.62,0),prep(rimFB,.72,.62,0)
  ]);
  plinth.dispose();wallLR.dispose();wallFB.dispose();rimLR.dispose();rimFB.dispose();
  return worldBoxUV(res,1.6);
 })();
 const planterSoilGeo=(()=>{
  const s=new T.BoxGeometry(1.30,.12,.76);
  const r0=prep(s,0,.48,0);s.dispose();return r0;
 })();

 // 7. Vintage Street Utility / Electrical Junction Cabinet (chamfered steel box + sloped rain hood + plinth)
 const cabinetGeo=(()=>{
  const base=new RoundedBoxGeometry(.96,.18,.62,1,.02);
  const body=new RoundedBoxGeometry(.88,1.28,.54,1,.025);
  const hood=new RoundedBoxGeometry(.96,.09,.62,1,.02);
  const louver=new T.BoxGeometry(.56,.035,.04);
  const parts=[prep(base,0,.09,0),prep(body,0,.82,0),prep(hood,0,1.48,.02,.08,0,0)];
  for(let k=0;k<5;k++)parts.push(prep(louver,0,1.02+k*.07,.27));
  base.dispose();body.dispose();hood.dispose();louver.dispose();
  return buildMerged(parts);
 })();

 // 8. Iconic Chinese Rooftop Cylindrical Steel Water Tank on 4 Braced Legs (skyline silhouette!)
 const waterTankGeo=(()=>{
  const drum=new T.CylinderGeometry(.92,.92,1.65,14);
  const cap=new T.ConeGeometry(.96,.38,14);
  const leg=new T.CylinderGeometry(.055,.065,1.45,6);
  const brace=new T.CylinderGeometry(.032,.032,1.25,5);
  const ring=new T.CylinderGeometry(.95,.95,.07,14);
  const parts=[prep(drum,0,2.15,0),prep(cap,0,3.16,0),prep(ring,0,1.65,0),prep(ring,0,2.55,0)];
  for(const sx of [-.62,.62])for(const sz of [-.62,.62])parts.push(prep(leg,sx,.72,sz));
  parts.push(prep(brace,0,.68,-.62,0,0,PI*.5),prep(brace,0,.68,.62,0,0,PI*.5));
  drum.dispose();cap.dispose();leg.dispose();brace.dispose();ring.dispose();
  return buildMerged(parts);
 })();

 // 9. Iconic Rooftop TV Yagi Aerial & Lattice Mast Antenna (skyline silhouette!)
 const aerialGeo=(()=>{
  const mast=new T.CylinderGeometry(.028,.042,3.4,6);
  const boom=new T.CylinderGeometry(.018,.018,1.65,5);
  const bar=new T.CylinderGeometry(.012,.012,1.35,4);
  const parts=[prep(mast,0,1.7,0),prep(boom,0,3.15,0,PI*.5,0,0)];
  for(let k=-2;k<=2;k++)parts.push(prep(bar,0,3.15,k*.34,0,0,PI*.5,1,1-.12*Math.abs(k),1));
  parts.push(prep(bar,0,2.45,0,0,0,PI*.5,.85,.85,.85));
  mast.dispose();boom.dispose();bar.dispose();
  return buildMerged(parts);
 })();

 // 10. Classical Stone-Pedestal Bronze Bollard Lantern (Upper Capital & Heritage Entrances)
 const pedestalLampGeo=(()=>{
  const pts=[[0,0],[.28,0],[.26,.16],[.20,.24],[.19,1.15],[.25,1.24],[.22,1.30],[.14,1.34],[.16,1.68],[.24,1.76],[.10,1.88],[0,1.94]].map(([x,y])=>new T.Vector2(x,y));
  const g=new T.LatheGeometry(pts,12);g.computeVertexNormals();return g;
 })();

 const bollards=[],grates=[],lamps=[],cowls=[],benches=[],planters=[],cabinets=[],tanks=[],aerials=[],pedestals=[];

 // --- A. FULL 1KM² GROUND-LEVEL CITY GRID (-448..+448) ---
 // Strictly align all street furniture to real 56m-grid road curbs (roadway +-9.0m, sidewalk +-9.0..11.5m)!
 for(let bx=-448;bx<=448;bx+=56){
  for(let bz=-448;bz<=448;bz+=56){
   if(bz===308||ruptured(bz,10.5))continue; // river channel or fault line
   if(Math.hypot(bx-28,bz-84)<36)continue; // central pond plaza
   const alt=altitude(bz,bx);
   if(alt>28)continue;
   const distCenter=Math.hypot(bx,bz);
   const isInner=distCenter<360;

   // Storm-drainage curb grates flush along real road gutter (+-8.55m, mid-block between intersections!)
   if(isInner||((Math.abs(bx+bz)/56)&1)===0){
    for(const s of [-1,1]){
     const gx=bx+s*8.55,gz=bz+22+(r()-.5)*8;
     if(!ruptured(gz,10.5)&&!occupied(gx,gz,.5,2)&&!reserved(gx,gz,0,2,1))grates.push([gx,altitude(gz,gx)+.016,gz,s>0?PI*.5:-PI*.5]);
    }
   }
   // Turned mossy stone bollards neatly protecting intersection sidewalk corners (+-9.55m, +-11.8m)
   if(isInner){
    for(const [dx,dz] of [[-9.55,11.8],[9.55,-11.8]]){
     const px=bx+dx,pz=bz+dz;
     if(!ruptured(pz,10.5)&&!occupied(px,pz,.65,2.0)&&!reserved(px,pz,0,2.0,1.2)&&Math.hypot(px-2,pz-46)>6)bollards.push([px,altitude(pz,px)+.16,pz,r()*TAU]);
    }
   }
   // Curved cast-iron swan-neck streetlamps lining sidewalk curb (+-9.65m, facing roadway!)
   if(((Math.abs(bx)+Math.abs(bz))/56)%2===0){
    const lx=bx+9.65,lz=bz+20.5;
    if(!ruptured(lz,10.5)&&!occupied(lx,lz,.95,4.8)&&!reserved(lx,lz,0,4.8,1.2))lamps.push([lx,altitude(lz,lx)+.16,lz,-PI*.5]);
   }
   // Sidewalk wooden-slat benches & utility cabinets tucked neatly along inner sidewalk margin (+-10.75m)
   if(isInner&&((Math.abs(bx*3+bz)/56)%3===0)){
    const sx=bx-10.75,sz=bz+26.5;
    if(!ruptured(sz,10.5)&&!occupied(sx,sz,1.2,1.8)&&!reserved(sx,sz,0,1.8,1.5)&&Math.hypot(sx-2,sz-46)>8)benches.push([sx,altitude(sz,sx)+.16,sz,PI*.5]);
   }
   if(isInner&&((Math.abs(bx+bz*2)/56)%4===1)){
    const cx=bx-10.85,cz=bz+15.5;
    if(!ruptured(cz,10.5)&&!occupied(cx,cz,.95,2.0)&&!reserved(cx,cz,0,2.0,1.3)&&Math.hypot(cx-2,cz-46)>8)cabinets.push([cx,altitude(cz,cx)+.16,cz,PI*.5]);
   }

   // Rooftop skyline silhouettes (water tanks, chimney cowls, TV Yagi aerials) across ALL 1km² roofs!
   if(ctx.roof){
    for(const [ox,oz,kind] of [[24,-24,0],[-25,25,1],[25,24,2]]){
     const rx=bx+ox,rz=bz+oz,ry=ctx.roof(rx,rz);
     if(ry>alt+5.5&&ry<alt+46){
      if(Math.abs(ctx.roof(rx+1.1,rz)-ry)<.35&&Math.abs(ctx.roof(rx-1.1,rz)-ry)<.35&&Math.abs(ctx.roof(rx,rz+1.1)-ry)<.35){
       if(kind===0)cowls.push([rx,ry-.03,rz,r()*TAU]);
       else if(kind===1&&((Math.abs(bx+bz)/56)%2===0))tanks.push([rx,ry-.02,rz,r()*TAU]);
       else if(kind===2&&((Math.abs(bx*2+bz)/56)%2===1))aerials.push([rx,ry-.02,rz,r()*TAU]);
      }
     }
    }
   }
  }
 }

 // --- B. UPPER CAPITAL (上城区 y = 125.13) — ENRICH WHITE-STONE BOULEVARDS & CEREMONIAL PLAZAS ---
 const capH=125.13,capBlocks=ctx.capBlocks||[];
 const onCapital=(x,z)=>capBlocks.some(([l,t,u,v])=>x>l+2.2&&x<u-2.2&&z>t+2.2&&z<v-2.2);
 // White Stone Avenue (白石大道 z = 184) & Northern Boulevard (z = -126) flanking sidewalks (z ± 11.4)
 for(const bz of [184,-126]){
  for(let x=-288;x<=288;x+=24){
   if(Math.abs(x-56)<18)continue; // keep north rail axis clear
   for(const s of [-1,1]){
    const pz=bz+s*11.4;
    if(!onCapital(x,pz))continue;
    if((Math.abs(x)/24)%2===0){
     if(bz<0)lamps.push([x,capH,pz,s>0?PI:0]);
     planters.push([x+8,capH,pz,0]);
    }else{
     benches.push([x,capH,pz,s>0?PI:0]);
     pedestals.push([x+8,capH,pz,0]);
    }
   }
  }
 }
 // North-South Ceremonial Avenues (沉默巨像 x = -219 & 停战广场 x = +249) flanking margins (x ± 12.2)
 for(const bx of [-219,249]){
  for(let z=-96;z<=156;z+=28){
   for(const s of [-1,1]){
    const px=bx+s*12.2;
    if(!onCapital(px,z))continue;
    pedestals.push([px,capH,z,0]);
    if((Math.abs(z+96)/28)%2===0)benches.push([px,capH,z+10,s>0?-PI*.5:PI*.5]);
    else planters.push([px,capH,z+10,PI*.5]);
   }
  }
 }

 // --- C. HERO ENTRANCE FRAMING (Spawn Street, Mossy Stone Villa, Courtyard, Market, Clocktower) ---
 for(const [lx,lz,ry] of [
  [-10.2,35.5,PI*.5],[10.2,24.0,-PI*.5],       // Spawn street (长青路)
  [-311.8,266.8,0],[-304.2,266.8,0],           // 临江苔石老洋楼 south gate flanking lamps
  [-199.2,211.2,0],[-192.8,211.2,0],           // 桂花苑小区 gate flanking lamps
  [-199.4,271.5,0],[-192.6,271.5,0]            // 青石渡集市 entrance lamps
 ]){
  if(!occupied(lx,lz,.65,4.2))lamps.push([lx,altitude(lz,lx)+.16,lz,ry]);
 }
 for(const [px,pz] of [
  [-313.5,267.4],[-302.5,267.4],               // 临江苔石老洋楼 stone lantern pedestals
  [-367.5,215.2],[-360.5,215.2],               // 西桥古钟楼 entrance stone pedestals
  [-201.0,211.6],[-191.0,211.6]
 ]){
  if(!occupied(px,pz,.55,2.0))pedestals.push([px,altitude(pz,px)+.16,pz,0]);
 }

 // Keep the visual base and collision in the same world coordinate system.
 for(const [items,w,d,h] of [[bollards,.32,.32,.87],[lamps,.28,.28,3.8],
   [benches,1.76,.55,.88],[planters,1.70,1.16,.64],[cabinets,.94,.60,1.54],[pedestals,.46,.46,1.86]]){
  for(const item of items){
   const [x,y,z,a]=item;
   if(y!==capH)item[1]=altitude(z,x)+pavement(x,z);
   ctx.globalBlock(altitude,x,z,w,d,item[1],item[1]+h,a);
  }
 }
 function commit(geo,mat,list,cast=false,recv=true){
  if(!list.length){geo.dispose();return;}
  const inst=new T.InstancedMesh(geo,mat,list.length);
  inst.castShadow=cast;inst.receiveShadow=recv;
  for(let i=0;i<list.length;i++){
   const [x,y,z,ry]=list[i];
   _pos.set(x,y,z);_eu.set(0,ry,0);_q.setFromEuler(_eu);_sc.set(1,1,1);
   _m4.compose(_pos,_q,_sc);
   inst.setMatrixAt(i,_m4);
  }
  inst.instanceMatrix.needsUpdate=true;
  inst.computeBoundingSphere();
  ctx.streamer.instances(inst,list===lamps||list===tanks||list===aerials?195:list===grates?78:140);
  scene.add(inst);
 }

 // Plant genuine wind-swaying alpha-cutout wild.bush foliage inside every hollow stone planter trough!
 if(ctx.wild){
  for(const [px,py,pz] of planters){
   ctx.wild.bush(px,pz,.78,py+.52-altitude(pz,px));
  }
 }
 commit(bollardGeo,stoneMat,bollards,false,true);
 commit(grateGeo,ironMat,grates,false,true);
 commit(lampPostGeo,ironMat,lamps,true,true);
 commit(cowlGeo,stoneMat,cowls,false,true);
 commit(benchLegGeo,concMat,benches,false,true);
 commit(benchSlatGeo,woodMat,benches,false,true);
 commit(planterBoxGeo,stoneMat,planters,false,true);
 commit(planterSoilGeo,soilMat,planters,false,true);
 commit(cabinetGeo,ironMat,cabinets,false,true);
 commit(waterTankGeo,ironMat,tanks,false,true);
 commit(aerialGeo,ironMat,aerials,false,false);
 commit(pedestalLampGeo,stoneMat,pedestals,true,true);
}
