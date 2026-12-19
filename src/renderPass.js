// Conservative visibility for the current pass. No changes to distance tiers,
// scene visibility, shadow cadence, render resolution or material parameters.
export function createRenderPass(ctx,renderer,sun){
 const {T,scene}=ctx,view=new T.Frustum(),vp=new T.Matrix4(),drawList=[]
 const dynamicRoots=[]
 let ready=false,rootsChanged=false
 function invalidate(){rootsChanged=true}
 scene.addEventListener('childadded',invalidate)
 scene.addEventListener('childremoved',invalidate)
 function prepare(){
  // All world transforms must be current before caching static bounds.
  scene.updateMatrixWorld(true)
  if(!ready)scene.matrixAutoUpdate=false
  dynamicRoots.length=0
  for(const m of scene.children){
   // Register from the original buffers only, never from a compacted pass.
   if(!ready&&m.isInstancedMesh&&(m.userData.staticInstances||m.userData.windCluster)){
    ctx.streamer.instances(m,Infinity,true)
   }
   if(m.userData.fixedWorld){
    m.traverse(o=>{o.matrixAutoUpdate=false})
    if(m.isMesh && !m.isInstancedMesh && m.frustumCulled && !m.children.length){
     const g=m.geometry
     if(!g.boundingBox)g.computeBoundingBox()
     const pad=g.attributes.breeze ? .5 : .005
     m.userData.passBox=g.boundingBox.clone().applyMatrix4(m.matrixWorld).expandByScalar(pad)
    }
   }else dynamicRoots.push(m)
  }
  rootsChanged=false
  ready=true
 }
 return function render(camera,target,primary,shadows){
  // Frozen subtrees cannot move under an unchanged scene transform. Update
  // cameras, lights and hidden animated groups before projection, once per frame.
  if(!ready||(primary&&(rootsChanged||scene.matrixWorldNeedsUpdate||scene.matrixAutoUpdate)))prepare()
  else if(primary)for(const root of dynamicRoots)root.updateMatrixWorld()
  view.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  if(shadows)sun.shadow.updateMatrices(sun)
  const light=shadows?sun.shadow.getFrustum():null
  ctx.streamer.project(view,light,camera.position)
  const children=scene.children
  drawList.length=0
  for(let i=0;i<children.length;i++){
   const m=children[i]
   if(!m.visible||(m.isInstancedMesh&&m.count===0))continue
   const box=m.userData.passBox
   if(box&&!view.intersectsBox(box)&&!(light&&m.castShadow&&light.intersectsBox(box)))continue
   drawList.push(m)
  }
  const auto=scene.matrixWorldAutoUpdate
  try{
   scene.matrixWorldAutoUpdate=false
   scene.children=drawList
   renderer.setRenderTarget(target)
   renderer.render(scene,camera)
  }finally{
   scene.children=children
   scene.matrixWorldAutoUpdate=auto
  }
 }
}
