module.exports=scene=>{
const seen=new Map(),reports={}
for(const m of scene.children){
 if(!m.name?.startsWith('Linchuan / '))continue
 const k=+m.name.slice(-1),p=m.geometry.attributes.position.array
 for(let i=0;i<p.length;i+=12){
 const a=p[i]===p[i+3]&&p[i]===p[i+6]?0:p[i+2]===p[i+5]&&p[i+2]===p[i+8]?2:1
 if(a===1)continue
 const f=i+2-a,key=a+':'+Math.round(p[i+a]*1000)+':'+Math.sign((p[f+3]-p[f])*(p[i+7]-p[i+1]))
 const row=seen.get(key)||[];seen.set(key,row)
 const x=Math.min(p[f],p[f+3]),u=Math.max(p[f],p[f+3]),y=p[i+1],v=p[i+7]
 for(let [b,c,d,e,t] of row){
 if(t===5&&k===5&&!process.env.ALLFACES)continue
 const w=Math.min(d,u)-Math.max(b,x),h=Math.min(e,v)-Math.max(y,c)
 if(w<.001||h<.001)continue
 const j=[Math.min(k,t),Math.max(k,t),a].join('/')
 const rec=reports[j]??={n:0,max:0};rec.n++
 if(w*h>rec.max){rec.max=w*h;rec.example=[key,x,u,y,v,b,d,c,e]}
 }
 row.push([x,y,u,v,k])
 }
}
console.log('overlap groups',Object.keys(reports).length);for(const [k,v]of Object.entries(reports))console.log(k,v.n,v.max.toFixed(2),JSON.stringify(v.example).slice(0,115))
}