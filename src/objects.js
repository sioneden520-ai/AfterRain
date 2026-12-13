import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {paper,texture,seed} from './core.js'
import {artifacts} from './memories.js'
const H=Math.PI/2,TAU=H*4;
function label(s,i){
 const dial=s.kind==='watch',width=dial?512:768,height=dial?512:(s.kind==='book'?998:452),g=paper(width,height),r=seed(303+i);
 const font=(x,y,n,t,c='#342f28',f='SimSun')=>{g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.font='bold '+n+'px '+f;g.fillText(t,x,y,width*.86)};
 const gold='#e8cc8b',red='#8e3b2b',dark='#293733';
 const color=s.kind==='book'?['#404e44','#59453d','#45535a'][i%3]:s.kind==='tin'||s.title.includes('请柬')?red:s.kind==='bag'?dark:'#d6c7a2';
 const ink=color==='#d6c7a2'?dark:gold;
 g.fillStyle=color;g.fillRect(0,0,width,height);
 if(dial){
 g.translate(256,256);
 for(let j=0;j<60;j++){g.fillStyle='#242728';g.fillRect(-2,-239,j%5===0?8:3,j%5===0?23:9);g.rotate(TAU/60)}
 for(let j=1;j<=12;j++)font(Math.sin(j*TAU/12)*181,-Math.cos(j*TAU/12)*181,49,''+j);
 font(0,-90,26,s.a);font(0,94,25,s.b);
 }else{
 g.strokeStyle=ink;
 for(let v of [22,33]){g.lineWidth=v===22?6:2;g.strokeRect(v,v,width-2*v,height-2*v)}
 font(width/2,height*.14,25,'L I N C H U A N    /    '+String(100+i).slice(-2),ink,'Georgia');
 font(width/2,height*(s.kind==='tape'?.276:.38),s.kind==='tape'?54:82,s.a,ink);font(width/2,height*.78,42,s.b,ink);
 if(s.kind==='tape'){
 g.fillStyle='#755333';g.fillRect(44,149,685,3);
 }else if(s.kind==='book'){
 for(let j=0;j<19;j++){g.beginPath();for(let x=0;x<624;x+=5)g.lineTo(72+x,596+Math.sin(j*.13+x*.026)*16+Math.sin(x*.012+j*.04)*54+j*3);g.stroke()}
 }else if(s.kind==='card'){
 g.save();g.translate(613,308);g.rotate(-.25);g.strokeStyle=g.fillStyle=color===red?ink:red;g.lineWidth=7;g.beginPath();g.arc(0,0,85,0,TAU);g.stroke();font(0,0,29,'临川市',g.fillStyle);font(0,41,20,'2026.06',g.fillStyle);g.restore()
 }else g.fillRect(162,height*.585,444,4)
 }
 g.resetTransform();
 for(let j=0;j<620;j++){
 let x=r()*width,y=r()*height,v=9+r()**4*107;let p=g.createRadialGradient(x,y,0,x,y,v);
 p.addColorStop(0,r()>.36?'#40261026':'#e5bf8926');p.addColorStop(1,'#47331d00');g.fillStyle=p;g.fillRect(x-v,y-v,v*2,v*2)}
 for(let j=0;j<12400;j++){g.fillStyle=r()<.5?'#190c0534':'#f3d9aa36';g.fillRect(r()*width,r()*height,r()*3.8,1+r()**14*14)}
 return texture(g,8)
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
