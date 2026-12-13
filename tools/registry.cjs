const fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'..'),dir=path.join(root,'src/community')
function validate(records){
 const ids=new Set()
 for(const a of records){
  if(!/^[a-z][a-z0-9-]{1,39}$/.test(a.id)||ids.has(a.id)||typeof a.enabled!=='boolean')throw Error('Invalid district ID or enabled flag')
  ids.add(a.id)
  for(const key of ['name','credit','description'])if(typeof a[key]!=='string'||!a[key].trim()||a[key].length>120)throw Error(a.id+' '+key)
  if(!Array.isArray(a.bounds)||a.bounds.length!==6||!a.bounds.every(Number.isFinite)||a.bounds.slice(0,3).some((n,i)=>n>=a.bounds[i+3]))throw Error('Bad XYZ bounds '+a.id)
  for(const b of records){
   if(b===a||!a.enabled||!b.enabled)continue
   if([0,1,2].every(i=>a.bounds[i]<b.bounds[i+3]&&a.bounds[i+3]>b.bounds[i]))throw Error('Overlapping community districts '+a.id+' / '+b.id)
  }
 }
}
function generate(){
 const records=fs.readdirSync(dir,{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name).sort().map(id=>{
  const meta=JSON.parse(fs.readFileSync(path.join(dir,id,'district.json'),'utf8').replace(/^\uFEFF/,''))
  if(meta.id!==id||!fs.existsSync(path.join(dir,id,'index.js')))throw Error('Missing entry for '+id)
  return meta
 })
 validate(records)
 const live=records.filter(a=>a.enabled)
 const entries=live.map((a,i)=>'import build'+i+' from "./'+a.id+'/index.js"').join('\n')
 fs.writeFileSync(path.join(dir,'generated.js'),entries+'\nexport const districts='+JSON.stringify(live)+'\nexport const builders=['+live.map((a,i)=>'build'+i).join(',')+']\n')
 return live
}
module.exports={generate,validate}
