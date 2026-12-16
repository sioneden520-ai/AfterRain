import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {paper,texture,seed} from './core.js'
import {artifacts} from './memories.js'
const H=Math.PI/2,TAU=H*4;
function label(s,i){
 const dial=s.kind==='watch',width=dial?512:768,height=dial?512:(s.kind==='book'?998:452),g=paper(width,height),r=seed(303+i);
 const font=(x,y,n,t,c='#342f28',f='SimSun')=>{g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.font='bold '+n+'px '+f;g.fillText(t,x,y,width*.86)};
 const gold='#e8cc8b',red='#8e3b2b',dark='#263430',cream='#ddd0af';
 const color=s.kind==='book'?['#35473e','#5a3e35','#334552'][i%3]:s.kind==='tin'||s.title.includes('请柬')?red:s.kind==='bag'?dark:s.kind==='tape'?'#ded5be':cream;
 const ink=color===cream||color==='#ded5be'?dark:gold;
 g.fillStyle=color;g.fillRect(0,0,width,height);
 if(dial){
  // Vintage wristwatch dial: radial sunburst + minute track + sub-second dial at 6 o'clock
  const rg=g.createRadialGradient(256,256,12,256,256,245);
  rg.addColorStop(0,'#e8dec1');rg.addColorStop(1,'#c7b790');
  g.fillStyle=rg;g.fillRect(0,0,512,512);
  g.translate(256,256);
  g.strokeStyle='#2b302e';g.lineWidth=3;g.beginPath();g.arc(0,0,224,0,TAU);g.stroke();
  for(let j=0;j<60;j++){g.fillStyle='#242728';g.fillRect(-2,-240,j%5===0?7:2.5,j%5===0?22:9);g.rotate(TAU/60)}
  const rom=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  for(let j=0;j<12;j++)font(Math.sin(j*TAU/12)*178,-Math.cos(j*TAU/12)*178,i%2?46:34,i%2?(j?''+j:'12'):rom[j],'#222624','Georgia');
  g.strokeStyle='#394340';g.lineWidth=2;g.beginPath();g.arc(0,96,42,0,TAU);g.stroke();
  font(0,-84,25,s.a,'#2d3835','SimSun');font(0,96,17,s.b,'#5a4a38','Georgia');
 }else if(s.kind==='tape'){
  // Authentic 1980s C-60 cassette label with colored stripes, reel windows & ruled handwritten lines
  const stripe=['#b2452f','#2c645b','#c28b2e'][i%3];
  g.fillStyle=stripe;g.fillRect(0,0,width,92);
  g.fillStyle='#222624';g.fillRect(0,92,width,18);
  font('C-60   ·   HIGH BIAS',154,48,24,'#f4e6c0','Arial');
  font('SIDE A',width-110,48,26,'#f4e6c0','monospace');
  for(let y=156;y<height-36;y+=48){g.fillStyle='#594e3f44';g.fillRect(42,y,width-84,2)}
  font(s.a,width/2,178,56,'#242826','KaiTi');
  font(s.b,width/2,height*.78,36,'#534535','FangSong');
 }else if(s.kind==='book'){
  // Cloth-bound book cover with left spine band, blind-embossed emblem & varied cover art
  g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,0,78,height);
  g.fillStyle=gold;g.fillRect(78,0,6,height);
  g.strokeStyle=gold;g.lineWidth=4;g.strokeRect(112,56,width-158,height-112);
  font(s.a,width*.54,height*.24,78,gold,'SimSun');
  font(s.b,width*.54,height*.36,36,'#d8caa2','FangSong');
  g.strokeStyle='rgba(232,204,139,.48)';g.lineWidth=2.5;
  if(i%2===0){
   for(let j=0;j<16;j++){g.beginPath();for(let x=0;x<520;x+=6)g.lineTo(148+x,560+Math.sin(j*.16+x*.022)*18+Math.sin(x*.011+j*.05)*46+j*12);g.stroke()}
  }else{
   // Architectural / astronomical compass emblem
   g.beginPath();g.arc(width*.54,height*.66,148,0,TAU);g.stroke();
   g.beginPath();g.arc(width*.54,height*.66,112,0,TAU);g.stroke();
   for(let k=0;k<8;k++){const a=k*TAU/8;g.beginPath();g.moveTo(width*.54,height*.66);g.lineTo(width*.54+Math.cos(a)*148,height*.66+Math.sin(a)*148);g.stroke()}
  }
 }else if(s.kind==='tin'){
  // Vintage Chinese biscuit/tea tin lid with ornate scalloped gold medallion
  g.fillStyle='#6e2820';g.fillRect(0,0,width,height);
  g.strokeStyle=gold;g.lineWidth=8;g.strokeRect(20,20,width-40,height-40);
  g.fillStyle='#243b37';g.beginPath();g.ellipse(width/2,height/2,width*.39,height*.36,0,0,TAU);g.fill();
  g.strokeStyle=gold;g.lineWidth=5;g.beginPath();g.ellipse(width/2,height/2,width*.39,height*.36,0,0,TAU);g.stroke();
  g.lineWidth=2;g.beginPath();g.ellipse(width/2,height/2,width*.35,height*.31,0,0,TAU);g.stroke();
  font(s.a,width/2,height*.44,74,gold,'KaiTi');
  font(s.b,width/2,height*.66,34,'#e4d4ab','SimSun');
 }else if(s.kind==='card'){
  // Postcard / ticket / invitation styling with perforated stub & ink postmark
  const invite=s.title.includes('请柬');
  if(invite){
   g.strokeStyle=gold;g.lineWidth=6;g.strokeRect(24,24,width-48,height-48);
   g.lineWidth=2;g.strokeRect(38,38,width-76,height-76);
   font(s.a,width/2,height*.42,84,gold,'KaiTi');font(s.b,width/2,height*.74,40,'#ecd8a8','SimSun');
  }else{
   g.fillStyle='#2c4642';g.fillRect(0,0,width,78);
   font('临 川 票 证   ·   NO.'+(408+i*17),width/2,39,28,'#efe2be','monospace');
   g.strokeStyle='#5a4b38';g.lineWidth=3;g.setLineDash([10,8]);
   g.beginPath();g.moveTo(width*.72,90);g.lineTo(width*.72,height-24);g.stroke();g.setLineDash([]);
   font(s.a,width*.36,height*.46,72,dark,'SimSun');font(s.b,width*.36,height*.76,38,'#5b4735','FangSong');
   g.save();g.translate(width*.86,height*.58);g.rotate(-.22);g.strokeStyle=g.fillStyle=red;g.lineWidth=6;
   g.beginPath();g.arc(0,0,68,0,TAU);g.stroke();font(0,-6,26,'临川市',red);font(0,32,18,'2026.06',red,'monospace');g.restore();
  }
 }else{
  // Luggage / bag routing tag with brass grommet hole & rail code
  g.fillStyle=color;g.fillRect(0,0,width,height);
  g.strokeStyle=ink;g.lineWidth=5;g.strokeRect(24,24,width-48,height-48);
  g.fillStyle='#24221d';g.beginPath();g.arc(74,height/2,26,0,TAU);g.fill();
  g.strokeStyle=gold;g.lineWidth=7;g.beginPath();g.arc(74,height/2,26,0,TAU);g.stroke();
  font('LCN  /  0'+i,width*.56,height*.22,30,ink,'monospace');
  font(s.a,width*.56,height*.52,72,ink,'SimHei');
  font(s.b,width*.56,height*.80,36,ink,'SimSun');
 }
 g.resetTransform();
 for(let j=0;j<620;j++){
 let x=r()*width,y=r()*height,v=9+r()**4*107;let p=g.createRadialGradient(x,y,0,x,y,v);
 p.addColorStop(0,r()>.36?'#40261026':'#e5bf8926');p.addColorStop(1,'#47331d00');g.fillStyle=p;g.fillRect(x-v,y-v,v*2,v*2)}
 for(let j=0;j<12400;j++){g.fillStyle=r()<.5?'#190c0534':'#f3d9aa36';g.fillRect(r()*width,r()*height,r()*3.8,1+r()**14*14)}
 return texture(g,16)
}
function model(T,s,i,maps){
 const group=new T.Group(),r=seed(i*1733+29),batches=new Map(),foil=new T.MeshStandardMaterial({map:label(s,i),roughness:.71,metalness:.09,side:T.DoubleSide});
 const bronze=0xbd9254,old=0x9b7545,iron=0xa7a39a,ink=0x242724,coal=0x151b1c,brown=0x623722,linen=0xd4cbb0;
 function add(g,x,y,z,c,rx=0,ry=0,rz=0){
 if(g.index)g=g.toNonIndexed();g.rotateZ(rz);g.rotateX(rx);g.rotateY(ry);g.translate(x,y,z);
 const m=c===foil?foil:(c===bronze||c===iron||c===old?maps.metal:maps.matte);
 if(c!==foil){
 const tone=new T.Color(c),a=new Float32Array(g.attributes.position.count*3);
 for(let j=0;j<a.length;j+=3)tone.toArray(a,j);
 g.setAttribute('color',new T.BufferAttribute(a,3))
 }
 if(!batches.has(m))batches.set(m,[]);batches.get(m).push(g);
 }
 const box=(x,y,z,w,h,d,c,rad=.012,rot=0)=>add(rad?new RoundedBoxGeometry(w,h,d,2,Math.min(w,h,d,rad*2)*.49):new T.BoxGeometry(w,h,d),x,y,z,c,0,0,rot);
 const disk=(x,y,z,r,h,c,rx=0,n=40)=>add(new T.CylinderGeometry(r,r,h,n),x,y,z,c,rx);
 const ring=(x,y,z,r,t,c)=>add(new T.TorusGeometry(r,t,8,56),x,y,z,c);
 const face=(x,y,z,w,h,top=false)=>add(new T.PlaneGeometry(w,h),x,y,z,foil,top?-H:0);
 let tilt=0;
 if(s.kind==='case'||s.kind==='bag'){
 const bag=s.kind==='bag',c=bag?0x395873:0xb27836,w=bag?.43:.676,h=bag?.55:.474,d=bag?.216:.255;
 box(0,h/2,0,w,h,d,c,bag?.073:.048);
 box(0,h*.5,.014,w+.007,h+.007,.029,ink,.012);
 for(let k of [-1,1]){
 let x=k*w*.337;
 if(bag){
 box(x,h*.47,-.103,.059,h*.87,.125,0x243b51,.027,.12*k)
 }else{
 box(x,h*.5,0,.056,h+.012,d+.009,brown,.02);
 for(let l of [-1,1])box(k*(w/2-.06),h*.5+l*(h/2-.057),0,.132,.125,d+.016,brown,.038);
 for(let j=0;j<8;j++)disk(x,h*.17+j*.044,d/2+.005,.0046,.005,bronze,H,12);
 }
 box(.118*k,h+.014,0,.054,.041,.092,old);
 box(.105*k,h+.04,0,.021,.086,.029,brown,.008,-k*.21);
 box(x,h*.7,d*.5+.011,.074,.069,.021,bronze);box(x,h*.7,d*.5+.024,.049,.043,.005,ink,.001);
 }
 box(0,h+.081,0,.21,.036,.043,brown);
 if(bag){box(0,.179,d/2,.345,.216,.13,0x2d4960,.048);box(0,.245,d/2+.062,.296,.014,.017,bronze);face(0,.364,d/2+.002,.18,.09)}
 else {box(0,h*.489,d*.5+.004,.246,.151,.009,brown,.003);face(0,h*.49,d*.5+.009,.224,.132);for(let j of [-1,1])for(let k of [-1,1])disk(j*.29,h*.5+.19*k,.137,.011,.008,old,H,18)}
 }else if(s.kind==='camera'){
 box(0,.074,0,.27,.145,.092,ink,.022);box(0,.127,0,.276,.047,.094,iron,.012);box(0,.011,0,.277,.019,.095,iron,.008);
 box(-.079,.128,.047,.068,.035,.012,ink);box(-.078,.129,.054,.043,.022,.005,0x3e5554);
 box(.056,.132,.047,.038,.014,.008,ink);
 for(let k of [-1,1]){disk(k*.106,.16,0,.021,.019,iron);disk(k*.106,.172,0,.012,.008,ink);box(k*.139,.094,0,.017,.023,.019,iron)}
 for(let j=0;j<5;j++)disk(0,.069,.057+j*.015,[.061,.057,.055,.05,.052][j],.018,j%2?iron:coal,H,56);
 for(let j=0;j<64;j++){let a=TAU*j/64;box(Math.sin(a)*.055,.069+Math.cos(a)*.055,.087,.002,.003,.017,0x50534f,0,-a)}
 disk(0,.069,.127,.041,.004,0x1d343a,H);ring(0,.069,.129,.035,.0024,old);disk(0,.069,.129,.028,.004,0x09161b,H);disk(-.013,.079,.132,.007,.002,0x638d96,H);
 face(0,.077,-.047,.118,.053);
 }else if(s.kind==='watch'){
 box(0,.014,0,.057,.027,.448,brown,.01);
 for(let k of [-1,1])for(let j=0;j<23;j++)box(k*.02,.028,-.204+j*.018,.002,.001,.01,old,0);
 disk(0,.035,0,.074,.029,bronze);disk(0,.052,0,.07,.009,ink);
 add(new T.CircleGeometry(.066,64),0,.058,0,foil,-H);
 add(new T.TorusGeometry(.068,.005,8,64),0,.058,0,bronze,H);
 for(let [a,l,w]of [[.91,.039,.005],[-1.42,.054,.004],[2.3,.063,.0016]]){
 add(new T.BoxGeometry(w,.002,l),l*.39*Math.sin(a),.061, -l*.39*Math.cos(a),ink,0,-a)}
 disk(0,.063,0,.004,.004,bronze);box(.077,.037,0,.019,.018,.02,old);
 box(0,.018,-.22,.072,.022,.019,bronze);
 for(let j=0;j<6;j++)disk(0,.028,.111+j*.019,.004,.002,ink,0,16);tilt=1.38;
 }else if(s.kind==='tape'){
 box(0,.014,0,.264,.028,.165,ink,.007);face(0,.029,0,.243,.142,true);
 for(let k of [-1,1]){disk(k*.057,.031,.011,.026,.004,ink);disk(k*.057,.034,.011,.016,.004,linen);disk(k*.057,.037,.011,.009,.003,coal)}
 box(0,.031,.011,.057,.004,.024,ink,.001);for(let k of [-1,1]){for(let v of [-1,1])disk(.119*k,.031,v*.066,.005,.004,iron,0,14);for(let j=0;j<6;j++){let a=j*TAU/6;box(k*.057+.01*Math.sin(a),.038,.011+.01*Math.cos(a),.004,.003,.004,linen,0)} }tilt=1.21
 }else{
 const tin=s.kind==='tin',book=s.kind==='book',w=book?.23:tin?.31:.25,d=book?.30:tin?.201:.15,h=book?.052:tin?.123:.008;
 box(0,h/2,0,w,h,d,tin?0x884433:linen,tin?.017:.003);
 if(tin||book){
 for(let k of [0,h])box(0,k+.004,0,w+.011,.009,d+.011,tin?bronze:0x442d1f,.004);
 if(book){box(-.114,h/2,0,.017,h+.009,.31,brown,.008);box(.037,.028,.134,.021,.002,.116,0x8e452d,0)}
 else{box(0,h-.006,0,w+.009,.016,d+.009,brown,.009)}
 }
 face(0,h+(tin||book?.009:.0006),0,w,d,true);tilt=book?1.39:tin?1.08:1.55
 }
 for(let [m,gs]of batches){
 const obj=new T.Mesh(mergeGeometries(gs,false),m);obj.castShadow=obj.receiveShadow=true;group.add(obj)
 }
 group.userData.tilt=tilt;return group
}
export function exhibits(ctx){
 const {scene,T,block}=ctx,objs=[],p=paper(128),r=seed(552);
 const g=p.createRadialGradient(64,64,0,64,64,62);g.addColorStop(0,'#fffae9');g.addColorStop(.09,'#ffebb0ca');g.addColorStop(.4,'#ffbb552f');g.addColorStop(1,'#ed972a00');p.fillStyle=g;p.fillRect(0,0,128,128);
 const glow=texture(p),grain=paper(512);
 grain.fillStyle='#ded9cc';grain.fillRect(0,0,512,512);
 for(let j=0;j<280;j++){let x=r()*512,y=r()*512,v=r()**3*43+4;let c=grain.createRadialGradient(x,y,0,x,y,v);c.addColorStop(0,'#58300a59');c.addColorStop(1,'#79522a00');grain.fillStyle=c;grain.fillRect(x-v,y-v,2*v,2*v)}
 for(let j=0;j<52000;j++){grain.fillStyle=r()<.58?'#2d271a47':'#fffdf849';grain.fillRect(r()*512,r()*512,r()*3,.7+r()**17*18)}
 const map=texture(grain,4),surf=(roughness,metalness)=>new T.MeshStandardMaterial({vertexColors:true,roughness,metalness,map,bumpMap:map,bumpScale:.0013}),maps={metal:surf(.42,.51),matte:surf(.83,.04)};
 for(let [i,s]of artifacts.entries()){
 const obj=model(T,s,i,maps),bb=new T.Box3().setFromObject(obj),h=bb.max.y;
 obj.position.set(s.x,s.y+.008,s.z);obj.rotation.y=i===0?-.47:i===1?-1.31:(r()-.5)*.8;scene.add(obj);
 const light=new T.Sprite(new T.SpriteMaterial({map:glow,transparent:true,opacity:.8,depthWrite:false,blending:T.AdditiveBlending}));light.position.set(s.x,s.y+h+.085,s.z);scene.add(light);
 if(h>.4)block(s.x,s.z,bb.max.x-bb.min.x,bb.max.z-bb.min.z,s.y,s.y+h-.053,obj.rotation.y);
 objs.push({obj,bb,light,s})
 }
 ctx.animate((t,dt,camera)=>{for(let {obj,light,s} of objs){
 const d=camera.position.distanceTo(obj.position);obj.visible=d<43;light.visible=d<21&&!s.collected;
 if(light.visible){light.scale.setScalar(Math.min(.64,.094+.042*d));light.material.opacity=.8+.19*Math.sin(t*3.3)}
 }});
 let web,vis,cam,spin,pose,a=0,b=0,grab=null,zoom=1;
 const canvas=document.getElementById('exhibit'),paint=()=>{spin.rotation.set(b,a,0,'YXZ');cam.zoom=zoom;cam.updateProjectionMatrix();web.render(vis,cam)};
 function open(s){
 if(!web){
 web=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});web.setSize(1040,720,false);
 vis=new T.Scene();cam=new T.PerspectiveCamera(36,1040/720,.01,40);cam.position.z=3.72;
 const key=new T.DirectionalLight(0xffefd6,3.8),rim=new T.DirectionalLight(0xbde9ff,4.9);key.position.set(-4,6,6);rim.position.set(1,2,-3);vis.add(key,rim,new T.HemisphereLight(0xe4f6ff,0xd3beaa,1.52));
 spin=new T.Group();vis.add(spin);
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);grab=[e.clientX,e.clientY,a,b]};
 canvas.onpointermove=e=>{if(!grab)return;a=grab[2]+(e.clientX-grab[0])*.012;b=grab[3]+(e.clientY-grab[1])*.012;paint()};
 canvas.onpointerup=canvas.onpointercancel=()=>grab=null;
 canvas.onwheel=e=>{e.preventDefault();zoom=Math.max(.65,Math.min(2.4,zoom*Math.exp(-e.deltaY*.0012)));paint()};
 canvas.ondblclick=()=>{a=-.19;b=pose;zoom=1;paint()};
 }
 const {obj,bb}=objs[artifacts.indexOf(s)],copy=obj.clone(),center=bb.getCenter(new T.Vector3()),extent=bb.getSize(new T.Vector3());
 copy.visible=true;copy.rotation.set(0,0,0);copy.position.copy(center).negate();spin.clear();spin.add(copy);spin.scale.setScalar(1.86/Math.max(extent.y,extent.x*.76,extent.z));
 a=-.2;pose=b=obj.userData.tilt||.26;zoom=1;paint()
 }
 return {open}
}
