const assert=require('node:assert/strict')
const T=require('three')
const {buildSync}=require('esbuild')
const js=buildSync({stdin:{contents:`
 export {indexedBevel} from './src/core.js'
 export {createStreamer} from './src/streamer.js'
 export {createRenderPass} from './src/renderPass.js'
 export {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
`,resolveDir:process.cwd()},bundle:true,format:'cjs',platform:'node',write:false}).outputFiles[0].text
const lib={}
new Function('module','require',js)(lib,require)
const {indexedBevel,createStreamer,RoundedBoxGeometry}=lib.exports
for(const [w,h,d,r] of [[2,.25,1.3,.03],[.04,.04,.18,.012],[.52,.62,.22,.02]]){
 const orig=new RoundedBoxGeometry(w,h,d,1,r)
 const compact=indexedBevel(w,h,d,r)
 const expanded=compact.toNonIndexed()
 for(const key of ['position','normal','uv'])
  assert.deepEqual(expanded.attributes[key].array,orig.attributes[key].array)
}
let move
const stream=createStreamer({T,detail:2,animate:fn=>move=fn})
const obj=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),3)
obj.castShadow=true
for(let i=0;i<3;i++){
 obj.setMatrixAt(i,new T.Matrix4().makeTranslation(i*8,0,0))
 obj.setColorAt(i,new T.Color(i/3,0,0))
}
stream.instances(obj,50)
const eye=new T.Vector3(),camera={position:eye}
const side=x=>({intersectsBox:b=>b.min.x<x&&b.max.x>x})
move(0,0,camera)
for(const [visible,shadow,ids] of [[0,16,[0,2]],[8,null,[1]],[32,null,[]],[16,8,[1,2]],[0,null,[0]]]){
 stream.project(side(visible),shadow===null?null:side(shadow),eye)
 assert.equal(obj.count,ids.length)
 ids.forEach((id,i)=>{
  assert.equal(obj.instanceMatrix.array[16*i+12],8*id)
  assert.equal(obj.instanceColor.array[3*i],Math.fround(id/3))
 })
}
{
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(),sun=new T.DirectionalLight()
 const fixed=new T.Mesh(new T.BoxGeometry()),actor=new T.Group(),child=new T.Object3D()
 const batch=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),1)
 fixed.userData.fixedWorld=true
 batch.userData.staticInstances=true
 actor.visible=false
 actor.add(child)
 scene.add(cam,sun,sun.target,fixed,actor,batch)
 let visits=0,registrations=0,projections=0,shadowPasses=0
 const update=fixed.updateMatrixWorld
 fixed.updateMatrixWorld=function(force){visits++;update.call(this,force)}
 const streamer={
  instances(m){assert.equal(m,batch);registrations++},
  project(view,light){projections++;if(light)shadowPasses++}
 }
 const pass=lib.exports.createRenderPass({T,scene,streamer},{setRenderTarget(){},render(){}},sun)
 const draw=()=>pass(cam,null,true,true)
 const worldX=m=>m.matrixWorld.elements[12]
 draw()
 actor.position.x=2;child.position.x=3;cam.position.x=5;batch.position.x=1
 draw()
 assert.equal(visits,1)
 assert.equal(worldX(child),5)
 assert.equal(worldX(batch),1)
 assert.equal(cam.matrixWorldInverse.elements[12],-5)
 actor.position.x=4
 pass(new T.PerspectiveCamera(),null,false,false)
 assert.equal(worldX(child),5)
 assert.deepEqual([projections,shadowPasses],[3,2])
 const added=new T.Group()
 scene.remove(actor);scene.add(added);draw()
 added.position.x=7;draw()
 assert.equal(worldX(added),7)
 assert.equal(worldX(child),5)
 scene.position.x=9;scene.updateMatrix();draw()
 assert.equal(worldX(added),16)
 assert.equal(fixed.userData.passBox.getCenter(new T.Vector3()).x,9)
 assert.equal(registrations,1)
}
console.log('PASS exact bevel geometry, normals, UVs, shadows, instance order and world transforms')
