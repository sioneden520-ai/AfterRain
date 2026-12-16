// Distant structural shells share a matte finish. Full meshes and collision remain at source.
export function distanceModel(ctx){
 const {scene,T}=ctx,tiles=new Map(),rest=[],mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const V=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),A=new T.Vector3(),B=new T.Vector3()
 scene.updateMatrixWorld(true)
 for(const m of scene.children){
  if(!m.isMesh||!m.frustumCulled||m.isInstancedMesh||m.material.transparent||m.position.lengthSq()>0&&m.geometry.type!=='BoxGeometry')continue
  const g=m.geometry
  if(!g.boundingSphere)g.computeBoundingSphere()
  let s=g.boundingSphere.clone().applyMatrix4(m.matrixWorld),p=s.center,r=s.radius
  if(!m.userData.civil||!g.index||r>96||!g.attributes.color){
   if(g.parameters?.width===38)continue
   if(r<42&&!m.name.startsWith('Linchuan'))rest.push({m,p,d:r+(r<2?45:r<7?85:r<19?158:295),v:m.visible})
   continue
  }
  const key=Math.floor(p.x/74)+','+Math.floor(p.z/74)+','+Math.floor(p.y/56)
  let t=tiles.get(key)
  if(!t){t={members:[],bounds:new T.Box3(),pos:[],col:[],faces:[],nearby:true};tiles.set(key,t)}
  t.members.push(m);t.bounds.expandByPoint(p)
  const {position:P,color:C}=g.attributes,ix=g.index.array
  const tint=m.material.map?.isTexture ? .65 : .91
  for(let i=0;i<ix.length;i+=3){
   a.fromBufferAttribute(P,ix[i]);b.fromBufferAttribute(P,ix[i+1]);c.fromBufferAttribute(P,ix[i+2])
   const area=A.subVectors(b,a).cross(B.subVectors(c,a)).lengthSq()
   if(area<.53)continue
   const j=t.pos.length/3
   for(let k=0;k<3;k++){
    V.fromBufferAttribute(P,ix[i+k]).applyMatrix4(m.matrixWorld);t.pos.push(V.x,V.y,V.z)
    V.fromBufferAttribute(C,ix[i+k]).multiplyScalar(tint);t.col.push(V.x,V.y,V.z)
   }
   if(area>64)t.faces.push(j)
  }
 }
 for(const t of tiles.values()){
  t.center=t.bounds.getCenter(new T.Vector3());t.r=t.bounds.getSize(V).length()*.45
  if(t.pos.length){
   const g=new T.BufferGeometry(),indices=[],n=t.pos.length/3
   const far=new Set(t.faces)
   for(let j of t.faces)indices.push(j,j+1,j+2)
   t.far=indices.length
   for(let j=0;j<n;j+=3)if(!far.has(j))indices.push(j,j+1,j+2)
   g.setAttribute('position',new T.Float32BufferAttribute(t.pos,3));g.setAttribute('color',new T.Float32BufferAttribute(t.col,3));g.setIndex(indices);g.computeVertexNormals()
   const m=new T.Mesh(g,mat);m.userData.fixedWorld=true;m.name='Distance';m.castShadow=true;m.receiveShadow=true;m.matrixAutoUpdate=false;m.visible=false;scene.add(m);t.shell=m
  }
  t.pos=t.col=t.faces=null
 }
 // Restore visibility before local animations evaluate their own masks.
 ctx.cbs.unshift(()=>{for(let t of tiles.values())if(!t.nearby)for(let m of t.members)m.visible=m.userData.prevVisible
  for(let o of rest)if(o.hidden)o.m.visible=o.v})
 ctx.animate((time,dt,camera)=>{
  const p=camera.position,q=ctx.detail??2,d=[72,96,124][q],reach=Math.min(1070,275+Math.max(0,p.y-39)*5.5)
  for(let t of tiles.values()){
   const dist=p.distanceTo(t.center)-t.r
   t.nearby=dist<d
   if(!t.nearby)for(let m of t.members){m.userData.prevVisible=m.visible;m.visible=false}
   if(t.shell){t.shell.visible=!t.nearby&&dist<reach;t.shell.geometry.setDrawRange(0,dist>330?t.far:Infinity)}
  }
  for(const o of rest){
   o.hidden=o.p.distanceToSquared(p)>(o.d*(.75+q*.125))**2
   if(o.hidden){o.v=o.m.visible;o.m.visible=false}
  }
 })
}

