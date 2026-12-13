const fs=require('fs'),vm=require('vm');
let primitives=0,id=5000,ids=new Map(),shaders=new Set(),nodes=new Map(),frames=[],now=0;
function output(){fs.writeFileSync('test/compiled.json',JSON.stringify([...shaders]));console.log('shader count',shaders.size,'calls',primitives)}
const obj=()=>({id:++id}),yes=()=>true;
const gl=new Proxy({
 getExtension:()=>null,getSupportedExtensions:()=>[],getShaderPrecisionFormat(){return {precision:23,rangeMin:123,rangeMax:123}},
 getParameter(v){
 const n=ids.get(v)||'';if(n==='VERSION')return 'WebGL 2.0';if(n.includes('VIEWPORT')||n.includes('SCISSOR_BOX'))return new Int32Array([0,0,1200,720]);if(n==='MAX_TEXTURE_SIZE'||n.includes('CUBE_MAP_TEXTURE_SIZE'))return 8192;return 16
 },
 getContextAttributes(){return {alpha:false}},getError(){return 0},getShaderParameter:yes,getProgramParameter(p,t){return ids.get(t)==='LINK_STATUS'?true:0},
 getShaderInfoLog(){return ''},getProgramInfoLog(){return ''},getUniformLocation(){return null},shaderSource(k,s){shaders.add(s)},
 drawArrays(){primitives++},drawElements(){primitives++},drawElementsInstanced(){primitives++},drawArraysInstanced(){primitives++}
},{get(t,k){if(k in t)return t[k]; if(k===k.toUpperCase()){t[k]=++id;ids.set(id,k);return id}return k.startsWith('create')?obj:()=>{}}});
function node(tag){
 const canvas={width:512,height:512,children:[],style:{},dataset:{},textContent:'',value:0,classList:{add(){},toggle(){},remove(){}},addEventListener(){},setAttribute(){},getBoundingClientRect(){return {width:690,height:700,left:0,top:0}},blur(){},appendChild(o){this.children.push(o)},replaceChildren(...a){this.children=a},querySelector(){return {}},firstElementChild:{style:{}},lastElementChild:{style:{}}};
 const gradient={addColorStop(){}};
 const proxy=new Proxy({canvas,createPattern(){return gradient},createLinearGradient(){return gradient},createRadialGradient(){return gradient},getImageData(x,y,w,h){return {data:new Uint8ClampedArray(w*h*4)}},createImageData(w,h){return {data:new Uint8ClampedArray(w*h*4)}},measureText(){return {width:40}}},{get(t,k){return t[k]??(()=>{})}});
 canvas.getContext=k=>{if(k==='webgl2'){gl.canvas=canvas;return gl}return proxy};return canvas
}
const handlers={},el=id=>{if(!nodes.has(id))nodes.set(id,node(id));return nodes.get(id)};
globalThis.document={createElement:node,createElementNS:(s,k)=>node(k),getElementById:el,addEventListener(){},body:el('body')};
Object.assign(globalThis,{window:globalThis,self:globalThis,innerWidth:1350,innerHeight:750,devicePixelRatio:1,matchMedia:()=>({matches:false}),addEventListener:(k,fn)=>handlers[k]=fn,localStorage:{getItem(){return null},setItem(k,v){this.save=v}},requestAnimationFrame:fn=>frames.push(fn),Option:class{},Path2D:class{}})
const html=fs.readFileSync(process.argv.includes('--release')?'dist/index.html':'test/check.html','utf8');
vm.runInThisContext(html.split('<script>')[1].split('</script>')[0],{filename:'local-game.js'});
setTimeout(async()=>{
 try{
 for(let i=0;i<300&&!el('body').dataset.state;i++)await new Promise(r=>setTimeout(r,200));console.log('boot',el('body').dataset.state,el('load').textContent);if(el('body').dataset.state!=='home')throw Error('boot failure');
 const key=code=>handlers.keydown({code,preventDefault(){}});
 el('showCredits').onclick();if(el('body').dataset.state!=='credits'||el('creditRows').children.length!==1+require('../tools/registry.cjs').generate().length)throw Error('credits')
 el('closeCredits').onclick();if(el('body').dataset.state!=='home')throw Error('credits close')
 el('start').onclick();let stamp=performance.now();const tick=()=>{frames.shift()(stamp+=51)};
 tick();key('KeyG');key('KeyR');tick();key('KeyM');el('east').onclick();tick();key('KeyM');el('upper').onclick();tick();key('KeyP');el('resume').onclick();tick();
 if(globalThis.qa){
 const sun=qa.ctx.scene.children.find(m=>m.isDirectionalLight)
 qa.person.set(2,46,0);qa.draw(.02)
 const origin=sun.target.position.clone()
 qa.person.set(3.8,46,0);qa.draw(.02)
 if(sun.target.position.distanceTo(origin)<1.6)throw Error('shadow lag')
 qa.setHour(1);qa.draw(.02)
 if(qa.ctx.hour!==1||sun.position.y-sun.target.position.y>42)throw Error('time lag')
 qa.setHour(0);qa.draw(.02)
 console.log('LIGHT sync PASS')

 qa.person.set(-257.41,-245.1,.16,0,0);tick();qa.updateHUD();qa.interact();
if(qa.stats().state!=='log'||el('heading').textContent!=='洗衣房值日表')throw Error('board unavailable');
let titles=new Set();for(let i=0;i<7;i++){titles.add(el('heading').textContent);el('slipNav').lastElementChild.onclick()}
if(titles.size!==7)throw Error('paging failed')
el('slipNav').firstElementChild.onclick();qa.dismiss();console.log('notices',titles.size,qa.stats().state);
for(const a of qa.ctx.scraps){
 let y=a.floor!=null?a.floor-qa.ctx.altitude(a.z,a.x):a.entry[0]==='青禾巷'?.16:a.entry[0].includes('天衡')? [0.16,13.13,69.13,125.13,193.13,237.13][qa.ctx.scraps.indexOf(a)]:a.y>35?36.96:27.72
 let x=a.x+1.26*Math.sin(a.a),z=a.z+1.26*Math.cos(a.a)
 qa.person.set(x,z,y,-a.a,0);tick();qa.interact()
 if(qa.stats().state!=='log'||el('heading').textContent!==a.entry[1])throw Error('missing '+a.entry[1])
 qa.dismiss()
}
console.log('walkup',qa.ctx.scraps.length)
qa.mapView();el('pressStop').onclick();tick();qa.interact();console.log('news',qa.stats().state);if(qa.stats().state!=='news')throw Error('paper');el('fold').onclick()
for(const route of ['remnant','senate','armistice','orrery','avenue','quayStop','wharfStop','dawnStop','clubStop','tubeStop','deepStop','gateStop','ridgeStop','rainStop','tramStop','arcadeStop','street4','courtyard','highcity']){qa.mapView();el(route).onclick();tick();console.log(route,qa.stats().p.x,qa.stats().p.z,qa.stats().p.y);if(qa.stats().state!=='play')throw Error('map button')}
for(let i=0;i<32;i++){qa.read(i);el('envelope').onclick();if(el('complete').textContent.indexOf('留言簿')<0)throw Error('item');qa.dismiss();qa.dismiss()}
key('KeyJ');if(qa.stats().state!=='log')throw Error('journal');console.log(el('complete').textContent);qa.dismiss()
for(let a of qa.ctx.cars){
 const y0=a.levels[0]-qa.ctx.altitude(a.z,a.x)
 qa.person.set(a.x,a.z,y0);qa.interact();if(qa.stats().state!=='lift')throw Error('missing car '+a.title)
 qa.ride(a.levels.length-1)
 for(let n=0;n<240&&qa.lift.active;n++)qa.draw(.05)
 if(qa.lift.near(qa.person.p)!==a.levels.length-1)throw Error('arrival '+a.title)
}
for(let a of qa.ctx.undercars){
 qa.person.set(a.x,a.z,0);qa.interact();qa.ride(0)
 for(let n=0;n<240&&qa.lift.active;n++)qa.draw(.05)
 if(qa.lift.near(qa.person.p)!==0)throw Error('basement ride')
 qa.draw(.05)
}
for(let [x,z] of [[-18,-167.4],[18,-167.4],[0,-200.5]]){
 qa.person.set(x,z,-84-qa.ctx.altitude(z,x));qa.draw(.02);qa.interact()
}
if(qa.ctx.dawn.state.step!==3)throw Error('dawn');console.log('DAWN PASS')
console.log('lift trips',qa.ctx.cars.length)
for(let [i,a]of qa.mystery.spots.entries()){
 qa.caseUI.open();el('proofs').children[i].onclick();el('choices').children[0].onclick();qa.draw(.05)
 if(qa.mystery.near(qa.person.p)!==i)throw Error('warp '+i)
 const p0=qa.person.p
 if(qa.ctx.near(p0.x,p0.z).some(b=>b.y1>p0.y+.34&&b.y0<p0.y+1.69&&qa.ctx.touches(b,p0.x,p0.z,.31)))throw Error('collision '+i)
 console.log('desk',i);qa.interact()
 if(qa.stats().state!=='case'||el('caseTitle').textContent!==a.title)throw Error('missing evidence '+i)
 if(i%3===2){
  let j=[1,0,2][Math.floor(i/3)];el('choices').children[2+(j+1)%3].onclick()
  if(!el('feedback').textContent)throw Error('no hint')
  el('choices').children[2+j].onclick()
 }
 if(i===8)el('choices').children[1].onclick()
 qa.caseUI.close()
}
if(!qa.mystery.state.done)throw Error('ending')
console.log('ending',qa.mystery.state)
console.log('entered',qa.stats());for(const [x,z,y] of [[-4.16,33.4,0],[17.2,35.42,.235],[-4.16,33.4,0]]){qa.person.set(x,z,y);tick();key('KeyE');tick();console.log('power',qa.power.state)}
 for(let j=0;j<4;j++)for(let k=0;k<3;k++){
 qa.season(j);qa.forecast(k);qa.skies.set(k,true,j);qa.setHour(k);qa.person.set(k===1?20:2,k===1?32:46,k===1?.235:0);tick()
 }
 for(let i=0;i<32;i++){const a=qa.sites[i];qa.person.set(a.x+1.6,a.z,a.y);qa.draw(.04);qa.updateHUD();if(i===19){qa.read(i);qa.dismiss()}}
 
 for(let name of ['entry','journey','regions']){
 let tt=fs.readFileSync('test/'+name+'.cjs','utf8').split('const test=()=>{')[1].split(name==='entry'?'\n };':'qa.play();return qa.stats()')[0];
 let result=vm.runInThisContext('(()=>{'+tt+'})()');
 if(name==='entry')console.log('30 entries',result);
 if(name==='journey'){
  qa.person.set();for(let point of [[-26,28],[28,-26],[-82,-28],[-26.5,-75]])console.log('main',point,go(...point));
  for(let pt of [[-26.45,-90],[-29.55,-90],[-29.55,-78],[-26.45,-78],[-26.45,-90],[-29.55,-90],[-29.55,-77.3],[-28,-77.3]])console.log('tower',walkTo(...pt));
  qa.person.set();console.log('optional',go(82,28),go(26,84))
 }
 if(name==='regions'){
  console.log('bridges',checkBridges());
  for(let i=6;i<32;i++)console.log('district',i,probe(i))
 }
 }
 
 qa.mapView();el('tower').onclick();console.log('elevator0',qa.stats().state,qa.lift.near(qa.person.p));
 for(let stop of [1,2,3,4,5,0]){
   if(stop!==1)qa.interact();qa.ride(stop);
   for(let j=0;j<180&&qa.lift.active;j++)qa.draw(.06);
   const p=qa.person.p;
   console.log('elevator stop',stop,qa.lift.near(p),p.x,p.z,p.y);
   if(stop){console.log('leave',walkTo(84,-84),'return',walkTo(100,-84))}
 }
 qa.mapView();el('roof').onclick();qa.draw(.05);console.log('roof',qa.stats().p);console.log('roofwalk',walkTo(84,-84),walkTo(100,-84));
 for(let [x,z]of [[165,276],[165,308],[20,90],[28,84]]){
 qa.person.set(x,z,0,Math.PI,0);qa.draw(.1);if(z!==84)walkTo(x,z+7);
 const p=qa.person.p;console.log('deep',p.x,p.z,p.depth,p.swim,p.y)
 }
 console.log('end',qa.stats().state,qa.power.state)
 }
 console.log('PASS',primitives,el('body').dataset.state)
 }catch(e){console.error(e.stack.slice(0,2000));process.exitCode=1}
 finally{output()}
},2400);







