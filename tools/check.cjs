const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
process.chdir(path.join(__dirname,'..'))
const {generate,validate}=require('./registry.cjs')
const list=generate()
const item={id:'one',enabled:true,name:'测试',credit:'匿名',description:'边界检查',bounds:[0,0,0,10,5,10]}
assert.throws(()=>validate([item,{...item,id:'two'}]),/Overlapping/)
validate([item,{...item,id:'two',bounds:[0,5,0,10,10,10]}])
assert.throws(()=>validate([{...item,bounds:[0,0,1,1,1,0]}]),/bounds/)
for(const dir of ['src','test','tools','templates','docs','.github']){
 for(const file of fs.readdirSync(dir,{recursive:true})){
  const f=path.join(dir,file)
  if(!/\.(?:[cm]?js|json|md|html|py|yml|css)$/i.test(file)||['check.html','compiled.json'].includes(file))continue
  const text=fs.readFileSync(f,'utf8')
  if(/(?:[A-Z]:[\\/](?:Users|codex|workspace)[\\/]|sk-(?:proj-)?[A-Za-z0-9_-]{24,}|-----BEGIN (?:RSA |OPENSSH )?PRIVATE KEY-----)/i.test(text))throw Error('检查敏感内容 '+f)
  if(dir==='src'&&/\b(?:fetch|WebSocket|XMLHttpRequest|sendBeacon)\s*\(|(?:src|href)=["']https?:/i.test(text))throw Error('检查运行时联网 '+f)
 }
}
for(const f of fs.readdirSync('.').filter(x=>x.endsWith('.md')).concat(fs.readdirSync('docs').filter(x=>x.endsWith('.md')).map(x=>'docs/'+x))){
 for(const [,u]of fs.readFileSync(f,'utf8').matchAll(/\]\(([^)#]+)\)/g)){
  if(!u.includes('://')&&!fs.existsSync(path.resolve(path.dirname(f),u)))throw Error('缺少文件 '+f+' → '+u)
 }
}
console.log('PASS · community districts',list.length,'· manual content review still required')
