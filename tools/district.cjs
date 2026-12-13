const fs=require('node:fs'),path=require('node:path')
const id=process.argv[2]
if(!/^[a-z][a-z0-9-]{1,39}$/.test(id||''))throw Error('例：npm run district -- south-post')
const out=path.join(__dirname,'../src/community',id)
fs.mkdirSync(out)
const meta=JSON.parse(fs.readFileSync(path.join(__dirname,'../templates/district.json'),'utf8'))
fs.writeFileSync(path.join(out,'district.json'),JSON.stringify({...meta,id},null,2)+'\n')
fs.copyFileSync(path.join(__dirname,'../templates/index.js'),path.join(out,'index.js'))
console.log('已创建草稿 src/community/'+id+'。修改资料与坐标后设置 enabled 为 true，在本地构建试玩。')
