const path=require('path'),fs=require('fs');
process.chdir(__dirname);
require('./tools/registry.cjs').generate();
const esbuild=require('esbuild');
fs.mkdirSync('dist',{recursive:true});
const result=esbuild.buildSync({entryPoints:['src/main.js'],define:{__QA__:process.argv.includes('--qa')?'true':'false'},bundle:true,format:'iife',target:'chrome108',legalComments:'inline',charset:'utf8',minify:true,write:false});
const license=fs.readFileSync(path.join(path.dirname(require.resolve('three')),'..','LICENSE'),'utf8');
const gpl=fs.readFileSync('LICENSE','utf8');
const html=fs.readFileSync('src/index.html','utf8').replace('/*STYLES*/',()=>fs.readFileSync('src/main.css','utf8')).replace('/*CODE*/',()=>'\n/* Three.js\n'+license+' */\n/* After Rain | GPL-3.0-only | https://github.com/sioneden520-ai/AfterRain\n'+gpl+' */\n'+result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script'));
fs.writeFileSync(process.argv.includes('--qa')?'test/check.html':'dist/index.html',html.replace(/\r\n/g,'\n'));
console.log('After Rain | '+(Buffer.byteLength(html)/1024).toFixed(0)+' KiB');

