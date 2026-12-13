const {spawnSync}=require('node:child_process'),path=require('node:path')
process.chdir(path.join(__dirname,'..'))
function run(name,args,must=[],reject=null,exe=process.execPath){
 const r=spawnSync(exe,args,{encoding:'utf8',maxBuffer:24*1024*1024,env:{...process.env,PYTHONUTF8:'1'}})
 const text=(r.stdout||'')+(r.stderr||'')
 if(r.error||r.status!==0||must.some(re=>!re.test(text))||reject?.test(text)){
  console.error(text.slice(-20000));throw r.error||Error(name+' failed')
 }
 console.log(name,'PASS',text.split(/\r?\n/).filter(s=>/^(clearance |NORTH |RINGS |ARCADES |walkup |compiled |留言簿|lift trips |After Rain |LIGHT )/.test(s)).join(' / '))
}
run('Checks',['tools/check.cjs'])
for(const release of [false,true]){
 run('Build',['build.cjs',...(release?[]:['--qa'])])
 run(release?'Release':'QA',['--max-old-space-size=5120','test/sim.cjs',...(release?['--release']:[])],[/^PASS /m],/NaN|failures: \[\s*[^\]\s]/)
 if(process.argv.includes('--gl'))run('OpenGL',['test/shaders.py','test/compiled.json'],[/compiled [1-9]\d* failed 0/],null,'python')
}
run('Terrain',['--max-old-space-size=5120','test/terrain.cjs'],[/^clearance \d+ volumes/m,/^NORTH (\d+) \1\s*$/m,/^RINGS \d+ (\d+) \1\s*$/m,/^ARCADES (\d+) \1 /m,/^WEST 8/m,/^3F reached 30/m,/^balconies 60/m,/^DEEP true/m,/^METRO /m,/^CAP /m],/^(HIT|blocked|CROSSFAIL|railfail|RING FAIL)|^(?:CAP|DEEP|TRAM|FREIGHT|HIGH|METRO|DAY|LOBBY) .*false|NaN/m)
