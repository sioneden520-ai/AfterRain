const assert=require('node:assert/strict')
const T=require('three')
const {buildSync}=require('esbuild')
const js=buildSync({stdin:{contents:`
 export {indexedBevel} from './src/core.js'
 export {createStreamer} from './src/streamer.js'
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
console.log('PASS exact bevel geometry, normals, UVs, off-camera shadows and mirror instance order')
