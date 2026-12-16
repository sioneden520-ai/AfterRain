// Conservative visibility for the current pass. No changes to distance tiers,
// scene visibility, shadow cadence, render resolution or material parameters.
export function createRenderPass(ctx,renderer,sun){
 const {T,scene}=ctx,view=new T.Frustum(),vp=new T.Matrix4(),drawList=[]
 let ready=false
 function prepare(){
  // All world transforms must be current before caching static bounds.
  scene.updateMatrixWorld(true)
  scene.matrixAutoUpdate=false
  for(const m of scene.children){
   if(m.isInstancedMesh&&(m.userData.staticInstances||m.userData.windCluster)){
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
   }
  }
  ready=true
 }
 return function render(camera,target,primary,shadows){
  if(!ready)prepare()
  // The world does not advance between the main and reflected views.
  if(primary)scene.updateMatrixWorld()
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
