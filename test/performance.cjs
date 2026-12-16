// Deterministic render workload using the simulation harness; timings are CPU-side only.
const fs=require('node:fs')
const mock=fs.readFileSync('test/residential.cjs','utf8')
const pre=mock.slice(0,mock.indexOf(' qa.play()'))
const probe=()=>{
 qa.play()
 const {ctx,person}=qa,{scene,T}=ctx
 el('quality').onchange({target:{value:2}})
 const views={street:[2,46,0,.03,.05],court:[-196,210,.16,0,.1],north:[-252,-237,.16,0,.06],river:[165,273,.16,Math.PI,-.12],interior:[-308,255,.26,1.15,-.09],sky:[-219,103,125.13-ctx.altitude(103,-219),0,-.25],docks:[-306,452,0,Math.PI,.15]}
 const sorted=a=>a.sort((a,b)=>a-b),mid=a=>sorted(a)[Math.floor(a.length/2)]
 const now=()=>performance.now()
 let sums={draws:0,triangles:0,shadow:0,mirror:0},heavy={},counters={}
 const record=(m,pass,g)=>{
  const size=Math.min(g.index?.count??g.attributes.position.count,g.drawRange.count)/3*(m.isInstancedMesh?m.count:1)
  counters[pass]+=size
  const kind=(m.name||'').split('/')[0]||(m.isInstancedMesh?'inst':m.userData.civil?'civil':m.material.type)
  heavy[kind]=(heavy[kind]||0)+size
 }
 scene.traverse(m=>{if(!m.isMesh)return
  const old=m.onBeforeRender
  m.onBeforeRender=function(r,s,c,g,...args){record(this,c.parent?'main':'mirror',g);old.call(this,r,s,c,g,...args)}
  m.onBeforeShadow=function(r,o,c,sc,g){record(this,'shadow',g)}
 })
 let all=[]
 for(const [name,v] of Object.entries(views)){
  person.set(...v)
  for(let i=0;i<5;i++)qa.draw(1/60)
  let times=[],total=0,calls=0
  counters={main:0,mirror:0,shadow:0};heavy={}
  for(let i=0;i<24;i++){
   person.p.yaw=v[3]+Math.sin(i*.16)*.22
   const t=now();qa.draw(1/60);times.push(now()-t)
   const f=qa.stats().frame;total+=f.triangles;calls+=f.calls
  }
  all.push(...times)
  sums.draws+=calls;sums.triangles+=total;sums.shadow+=counters.shadow;sums.mirror+=counters.mirror
  console.log(name,Math.round(calls/24),Math.round(total/24),mid(times).toFixed(2),Object.entries(heavy).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,v])=>k+':'+Math.round(v/24000)).join(' '))
 }
 console.log('TOTAL',sums,'CPU ms median/p95',mid(all).toFixed(2),all[Math.floor(all.length*.95)].toFixed(2))
}
new Function('require',pre+'; ('+probe.toString()+')()\n},100)\n`)(require)')(require)
