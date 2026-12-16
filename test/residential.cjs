const fs=require('fs'),vm=require('vm')
const sim=fs.readFileSync('test/sim.cjs','utf8')
new Function("require",sim.slice(0,sim.indexOf('const html='))+ `
let images=0
gl.getExtension=name=>name==='EXT_color_buffer_float'?{}:null
globalThis.Image=class {width=2048;height=2048; set src(v){images++;queueMicrotask(()=>this.onload())}}
document.head={}
const start=performance.now()
const html=fs.readFileSync('test/check.html','utf8')
for(const part of html.split('<script type="application/json" id="pbr-').slice(1)){
 const name=part.split('"')[0],item=el('pbr-'+name)
 item.textContent=part.slice(name.length+2,part.indexOf('</script>'))
 item.remove=()=>nodes.delete('pbr-'+name)
}
document.head.appendChild=s=>{throw Error('Unexpected external asset '+s.src)}
vm.runInThisContext(html.split('<script>')[1].split('</script>')[0])
let count=0
const timer=setInterval(()=>{
 if(!globalThis.qa){if(count++>200)throw Error('timeout '+el('load').textContent);return}
 clearInterval(timer)
 const geo=new Set(),tex=new Set();let bytes=0,n=0
 qa.ctx.scene.traverse(m=>{n++;if(m.geometry)geo.add(m.geometry);if(m.material)for(const t of Object.values(m.material))if(t?.isTexture&&t.image)tex.add(t)})
 for(const g of geo)for(const a of [...Object.values(g.attributes),g.index])bytes+=a?.array?.byteLength||0
 console.log({boot:performance.now()-start,n,images,geo:geo.size,mb:bytes>>20,textures:tex.size})
 qa.play()
 const {person,ctx}=qa,p=person.p
 const round=n=>Math.round(n*100)/100
 function route(title,X,Z,start,points){
  person.set(X+start[0],Z+start[1],start[2]??.16,0,0)
  for(const [a,b] of points){
   const x=X+a,z=Z+b
   for(let i=0;i<460&&Math.hypot(p.x-x,p.z-z)>.075;i++){
    const dx=x-p.x,dz=p.z-z,l=Math.max(.35,Math.hypot(dx,dz))
    person.move(.025,{x:dx/l,z:dz/l})
   }
   person.clear()
   if(Math.hypot(p.x-x,p.z-z)>.1){
    const hits=ctx.near(p.x,p.z).filter(v=>v.y0<p.y+1.69&&v.y1>p.y+.346&&ctx.touches(v,p.x,p.z,.34))
    process.exitCode=1;console.log('BLOCKED',title,a,b, [p.x-X,p.z-Z,p.y].map(round),JSON.stringify(hits.map(v=>[v.x-X,v.z-Z,v.w,v.d,v.y0,v.y1].map(round))))
    return
   }
  }
  const expected=title.startsWith('lower')?.2:3.76
  if(Math.abs(p.y-expected)>.08)throw Error(title+' floor '+p.y)
  console.log('reached',title,round(p.y))
 }
 for(const s of [-1,1]){
 route('lower'+s,-196,196,[0,18],[[0,2.5],[s*3.4,2.5]])
 route('upper'+s,-196,196,[0,18],[[0,-7.8],[s*3.5,-7.8]])
 }
 route('villa',-308,252,[0,18],[[0,5.6],[-1.4,5.6],[-1.4,3],[-7,3],[-7,-5.1],[0,-5.1],[0,6]])
 route('north',-252,-252,[-.6,15],[[0,6.2],[8.5,6.2],[8.5,-2.5]])
 route('balcony',-196,196,[0,18],[[0,-7.8],[-5.6,-7.8],[-5.6,1.6],[-9.65,1.6],[-9.65,.6],[-14.7,.6]])

 for(const [x,z] of [[2,46],[-196,214],[-252,-237],[28,84]]){
  qa.person.set(x,z,.16,0,0)
  for(let i=0;i<3;i++)qa.draw(.016)
  console.log(x,z,qa.stats().frame)
 }
 if(!images||images>48)throw Error('Unexpected image count '+images)
 for(const q of [0,2,1]){
  el('quality').onchange({target:{value:q}})
  qa.person.set(-308,266,.2,0,.1)
  qa.draw(.02)
  if(qa.stats().frame.calls<40)throw Error('No visible scene')
 }
 console.log('routes and quality PASS')
 output()
},100)
`)(require)
