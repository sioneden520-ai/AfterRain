const path=require('path'),fs=require('fs');
process.chdir(__dirname);
require('./tools/registry.cjs').generate();
const esbuild=require('esbuild');
fs.mkdirSync('dist',{recursive:true});
const result=esbuild.buildSync({entryPoints:['src/main.js'],define:{__QA__:process.argv.includes('--qa')?'true':'false'},bundle:true,format:'iife',target:'chrome108',legalComments:'inline',charset:'utf8',minify:true,write:false});
const license=fs.readFileSync(path.join(path.dirname(require.resolve('three')),'..','LICENSE'),'utf8');
const gpl=fs.readFileSync('LICENSE','utf8');
let html=fs.readFileSync('src/index.html','utf8').replace('/*STYLES*/',()=>fs.readFileSync('src/main.css','utf8')).replace('/*CODE*/',()=>'\n/* Three.js\n'+license+' */\n/* After Rain | GPL-3.0-only | https://github.com/sioneden520-ai/AfterRain\n'+gpl+' */\n'+result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script'));
// Keep the release portable. Parse data only, never execute a pack at build time.
const qa=process.argv.includes('--qa');
const root='assets/pbr';
if(fs.existsSync(root)){
 const inline=[];
 for(const file of fs.readdirSync(root).sort()){
  if(!file.endsWith('.pack.js'))continue;
  const raw=fs.readFileSync(path.join(root,file),'utf8');
  const data=raw.slice(raw.indexOf('{'),raw.lastIndexOf('}')+1)
   .replace(/([{,]\s*)([a-zA-Z]+)\s*:/g,'$1"$2":');
  const pack=JSON.parse(data);
  if(!/^[a-z0-9_]+$/.test(pack.name)||file!==pack.name+'.pack.js')throw Error('Invalid pack '+file);
  inline.push('<script type="application/json" id="pbr-'+pack.name+'">'+JSON.stringify(pack).replace(/</g,'\\u003c')+'</script>');
 }
 html=html.replace('<script>',()=>inline.join('\n')+'\n<script>');
}
if(fs.existsSync('assets/models')){
 const out=path.join(qa?'test':'dist','assets/models');
 fs.mkdirSync(out,{recursive:true});
 for(const f of fs.readdirSync('assets/models'))if(/\.(js|json)$/.test(f))fs.copyFileSync(path.join('assets/models',f),path.join(out,f));
}
fs.writeFileSync(qa?'test/check.html':'dist/index.html',html.replace(/\r\n/g,'\n'));
console.log('After Rain | '+(Buffer.byteLength(html)/1024).toFixed(0)+' KiB');
