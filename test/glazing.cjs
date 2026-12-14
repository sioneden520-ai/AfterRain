// Exercise the real compiled world using the same DOM/GL harness as the walkthrough.
const fs=require('node:fs')
let stub=fs.readFileSync('test/sim.cjs','utf8').split('const key=code=>')[0]
function inspect(){
 const assert=require('node:assert/strict')
 const {ctx}=qa
 let count=0,shells=0,local=0
 for(const mesh of ctx.scene.children){
  if(!mesh.isMesh)continue
  const m=mesh.material,key=m.customProgramCacheKey?.()
  if(key!=='openWeatheredPane'&&key!=='recessedWeatheredBay')continue
  const real=key==='openWeatheredPane'
  assert.equal(m.transparent,real);assert.equal(m.depthWrite,!real)
  const {position:p,aSeed,aSize}=mesh.geometry.attributes
  assert.equal(p.count,aSeed.count);assert.equal(p.count,aSize.count)
  if(real){
   assert.equal(mesh.castShadow,false)
   for(let j=0;j<p.count;j+=24){
    count++
    if(Math.abs(p.getX(j)+196)<14&&Math.abs(p.getZ(j)-201)<.2&&p.getY(j)<7)local++
   }
  }else shells++
 }
 console.log({count,shells,local})
 assert(local>=64);assert(count>local&&shells>0)
 // Sweep the walker radius through all four real doors, and check the leaf stops it.
 for(const side of [-1,1])for(const upper of [0,1]){
  const y=.16+upper*3.6,z=196+(upper?-7.8:2.5)
  const blocked=(u,v)=>ctx.near(-196+side*u,z+v).some(b=>b.y1>y+.35&&b.y0<y+1.69&&ctx.touches(b,-196+side*u,z+v,.304))
  for(let i=0;i<=35;i++)assert(!blocked(1.7+i*.05,.21),'obstruction '+[side,upper,i])
  assert(blocked(2.94,-.6),'no door collision')
 }
 console.log('PASS glazing and four entrances')
}
new Function('require','process',stub+'('+inspect.toString()+')();process.exit(0)}catch(e){console.error(e.stack.slice(0,800));process.exit(1)}},2500)')(require,process)
