// Spatial District Chunk & 3-Tier LOD Manager.
// Keeps high-poly standalone architectural models, interior hero props, and fine details
// butter-smooth by streaming/culling per 56m district cell and camera distance tier.
export function createStreamer(ctx) {
 const cells = new Map();
 const tiers = { hero: 42, detail: 78, arch: 145 };
 const cellSize = 56;
 const batches=[];
 let lastX=Infinity,lastY=Infinity,lastZ=Infinity,lastDetail=-1;
 // Keep one draw per material. Compact only the nearby static instances when the player moves.
 function instances(mesh,reach,external=false){
  const matrices=mesh.instanceMatrix.array.slice(), colors=mesh.instanceColor?.array.slice()
  const n=mesh.count, ids=new Uint32Array(n), previous=new Int32Array(n).fill(-1)
  const {T}=ctx,mat=new T.Matrix4(),bounds=[]
  if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox()
  for(let i=0;i<n;i++){
   mat.fromArray(matrices,16*i)
   const box=mesh.geometry.boundingBox.clone()
   if(mesh.userData.windCluster){
    box.expandByPoint(new T.Vector3())
    box.expandByScalar(.06*Math.max(1,Math.abs(box.min.y),Math.abs(box.max.y)))
   }
   bounds.push(box.applyMatrix4(mat).expandByScalar(.005))
   ids[i]=i
  }
  if(external)mesh.computeBoundingSphere()
  batches.push({mesh,reach,matrices,colors,ids,previous,bounds,external,nearby:external?n:0})
  mesh.instanceMatrix.setUsage(ctx.T.DynamicDrawUsage);
  mesh.instanceColor?.setUsage(ctx.T.DynamicDrawUsage);
 }

 function add(x, z, obj, tier = 'detail') {
  const cx = Math.floor(x / cellSize), cz = Math.floor(z / cellSize);
  const key = cx + ',' + cz;
  let cell = cells.get(key);
  if (!cell) {
   cell = { x: (cx + 0.5) * cellSize, z: (cz + 0.5) * cellSize, items: [] };
   cells.set(key, cell);
  }
  const dist = tiers[tier] || 78;
  cell.items.push({ obj, x, z, r2: dist * dist, tier });
  return obj;
 }


 ctx.animate((t, dt, camera) => {
  if (!camera?.position) return;

  const px = camera.position.x, pz = camera.position.z;
  const qScale = ctx.detail === 0 ? 0.55 : ctx.detail === 1 ? 0.8 : 1.0;
  const py=camera.position.y;
  if(ctx.detail===lastDetail && (px-lastX)**2+(pz-lastZ)**2+(py-lastY)**2<1)return;
  lastX=px; lastY=py; lastZ=pz; lastDetail=ctx.detail;
  for(const batch of batches){
   if(batch.external)continue
   const {reach,matrices,ids}=batch
   const radius=reach*(.62+.38*qScale)
   let count=0
   for(let j=0;j<matrices.length;j+=16){
    const dx=matrices[j+12]-px,dy=matrices[j+13]-py,dz=matrices[j+14]-pz
    if(dx*dx+dy*dy+dz*dz<=radius*radius)ids[count++]=j/16
   }
   batch.nearby=count
  }
  const q2 = qScale * qScale;
  for (const cell of cells.values()) {
   const cdx = cell.x - px, cdz = cell.z - pz;
   const cDist2 = cdx * cdx + cdz * cdz;
   // Fast cell-level reject (> 195m from cell center)
   if (cDist2 > 195 * 195) {
    for (const it of cell.items) it.obj.visible = false;
    continue;
   }
   for (const it of cell.items) {
    const dx = it.x - px, dz = it.z - pz;
    it.obj.visible = (dx * dx + dz * dz) < it.r2 * q2;
   }
  }
 });

 // Only compact the visible subset. Preserve source order and all off-camera
 // shadow casters. Skip uploads when the selected instance sequence is unchanged.
 function project(view,light,eye){
  for(const {mesh,matrices,colors,ids,previous,bounds,nearby,external} of batches){
   if(external&&(!mesh.visible||(!view.intersectsSphere(mesh.boundingSphere)&&
      !(light&&mesh.castShadow&&light.intersectsSphere(mesh.boundingSphere))))){
    mesh.count=0;continue
   }
   let count=0,first=Infinity
   for(let i=0;i<nearby;i++){
    const id=ids[i],box=bounds[id]
    // The leaf shader reaches zero scale at 41 m. Depth-only shadows
    // use the unscaled geometry, so the shadow frustum still takes precedence.
    const j=id*16
    if(!(light&&mesh.castShadow&&light.intersectsBox(box))){
     if(mesh.userData.windCluster&&
       (matrices[j+12]-eye.x)**2+(matrices[j+13]-eye.y)**2+(matrices[j+14]-eye.z)**2>41.01**2)continue
     if(!view.intersectsBox(box))continue
    }
    if(previous[count]!==id){
     previous[count]=id
     first=Math.min(first,count)
     for(let k=0;k<16;k++)mesh.instanceMatrix.array[count*16+k]=matrices[id*16+k]
     if(colors)for(let k=0;k<3;k++)mesh.instanceColor.array[count*3+k]=colors[id*3+k]
    }
    count++
   }
   if(!external)mesh.visible=count>0
   if(first<count){
    if(mesh.instanceMatrix.updateRanges.length)first=0
    mesh.instanceMatrix.clearUpdateRanges()
    mesh.instanceMatrix.addUpdateRange(first*16,(count-first)*16)
    mesh.instanceMatrix.needsUpdate=true
    if(colors){
     mesh.instanceColor.clearUpdateRanges()
     mesh.instanceColor.addUpdateRange(first*3,(count-first)*3)
     mesh.instanceColor.needsUpdate=true
    }
   }
   if(mesh.count!==count||first<count){
    mesh.count=count
    if(count&&!external)mesh.computeBoundingSphere()
   }
  }
 }
 return { add, cells, instances, project };
}
