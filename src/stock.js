import {frontPage} from './press.js'
import {seed,paper,texture} from './core.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
// Build once per exhibit, then reuse the mesh wherever the same type of shop occurs.
export function stockroom(ctx){
 const {T,scene}=ctx,PI=Math.PI,tau=2*PI,sin=Math.sin,cos=Math.cos
 const ink=0x302d28,black=0x202826,chrome=0xc6cab9,cream=0xedd9a6,red=0xbc4833,green=0x377468,ochre=0xc89b43,blue=0x426781,wood=0x8c5631,gold=0xc09651,white=0xece3cc,glass=0x1d414b
 const enamel=[green,red,cream,blue,0x775044,0x7d8945],tints=['#345c50','#a13927','#2c4961','#85531f','#383838']
 const names=['西桥药房','青禾汽水','临川麦乳精','南岸桔子','北院茶叶','东岭机油','显影液','定影液','青山发油','洗发香波','白兰雪花膏','红星印墨','陈醋','老抽','白胡椒','茉莉花茶','彩色胶卷','胶片  400','冲印件','东街邮局','三号水表','巡检记录','理发票','旧衣修补','上  海','双  鹿','青禾车行','南山味精','医用纱布','黄桃罐头','松风饼干','橘子糖','针  线','无人领取','留给晚班','保 温 瓶','旧  报','配  件','临 川 钟 表','信  件','华 光','北 辰','长 江','春 风','水街食堂','饮用水','车票存根','失物招领']
 ctx.papers=[];ctx.frontPage=frontPage()
 const art=paper(2048),rr=seed(72613)
 const titles=['临川志','地理图册','树木图鉴','电工手册','城南旧事','印刷工艺','天气观察','飞鸟集','家常菜谱','临江小史','修表入门','车站日记','天文年鉴','夜航','河流与桥','植物百科']
 function rect(c,...a){art.fillStyle=c;art.fillRect(...a)}
 function font(s,x,y,n,c,w=222,f='SimSun'){art.font='bold '+n+'px '+f;art.textAlign='center';art.textBaseline='middle';art.fillStyle=c;art.fillText(s,x,y,w)}
 for(let i=0;i<80;i++){
  art.save();art.translate(i%8*256,Math.floor(i/8)*192);const c=tints[i%5]
  rect('#ead4a6',0,0,256,192)
  if(i<48){
   if(i%3===0){rect(c,0,0,256,192);rect('#e9d7b6',9,9,238,174);rect(c,15,15,226,162);font(names[i],128,93,51,'#f8e5b3');font('LINCHUAN',128,42,19,'#e1bd89');font('建厂于  1958 年',128,143,18,'#e0c290')}
   else{rect(c,0,7,256,9);rect(c,0,176,256,9);font('临 川 市   ·   旧 城',128,42,18,c);font(names[i],128,93,47,c);font('NO.  '+(6120+i)+'    /    06.14',128,144,18,c)}
  }else if(i<64){
   rect(c,0,0,256,192);rect('#e2ba76',2,3,252,4);rect('#e2ba76',2,181,252,4)
   const title=titles[i-48];for(let j=0;j<title.length;j++)font(title[j],128,40+j*28,31,'#f6dfaa',195)
   font('卷 '+(i-47),128,160,14,'#f5dbad')
  }else if(i===64||i===65){
   art.translate(128,96);art.scale(1.33,1)
   for(let j=0;j<60;j++){art.rotate(PI/30);rect('#352e27',-1,-85,2,j%5===4?10:4)}
   if(i===64)for(let j=1;j<=12;j++)font(''+j,61*sin(j*PI/6),-61*cos(j*PI/6),17,'#342b21')
   else{font('MPa',0,35,15,'#343c37');font('压力表',0,-32,17,'#343c37');rect('#a9321c',41,-50,21,5)}
  }else if(i===66){
   rect('#182b2a',0,0,256,192)
   for(let n=0;n<36;n++)rect('#e3ce90',12+6.6*n,28,2,n%5?33:61)
   font('88   92   96  100  104',128,131,22,'#d7c397');rect('#ce4321',86,6,4,183)
  }else if(i===67){
   rect('#564333',0,0,256,192)
   for(let n=0;n<256;n+=8)rect('#b5a377',n,0,3,192)
   for(let n=0;n<192;n+=8)rect('#2f2922ad',0,n,256,3)
  }else if(i===68){
   art.drawImage(ctx.frontPage,0,0,1560,1170,0,0,256,192)
  }else if(i===69){
   rect('#1a2a27',0,0,256,192);font('6  4  7  1',128,97,46,'#d6cbb2')
  }else if(i===70){rect('#f3e7d0',0,0,256,192);font('E',128,40,67,'#393329');font('Ш  E  Ǝ',128,106,38,'#272b23');font('E  Ǝ  E  Ш  E',128,151,23,'#242622')}
  else if(i===71){rect('#281e17',0,0,256,192);font('HUAGUANG',128,97,42,'#edd3a1')}
  else if(i===72){
   rect('#d6b17e',0,0,256,192);rect('#76473a',0,12,256,14);rect('#76473a',0,169,256,12);font('临 川 — 南 岸',128,71,29,'#3f2a22');font('单 程    票',128,122,22,'#483022')
  }else if(i===73){rect('#efe6c9',0,0,256,192);for(let n=0;n<192;n+=5)rect('#563e273a',0,n,256,1)}
  else if(i===74){rect('#b99872',0,0,256,192);for(let n=0;n<200;n++)rect('#5b271623',rr()*256,rr()*192,rr()*152,2)}
  else rect('#ffffff',0,0,256,192)
  if(i<75)for(let j=0;j<920;j++)rect(rr()<.5?'#281f1724':'#eadaad24',rr()*250,rr()*182,1+rr()*3,1+rr()**5*8)
  art.restore()
 }
 const map=texture(art,8)
 const material=new T.MeshStandardMaterial({map,vertexColors:true,roughness:.72,metalness:.07})
 material.onBeforeCompile=s=>{
  s.uniforms.grain={value:ctx.noise}
  s.vertexShader='varying vec3 shelfP;attribute float polish;varying float shine;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nshelfP=position;shine=polish;')
  s.fragmentShader='varying vec3 shelfP;varying float shine;uniform sampler2D grain;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 st=shelfP.xy+shelfP.z*vec2(.55,.74);
   vec4 flakes=texture2D(grain,st*1.72);
   float age=smoothstep(.61,.79,flakes.g*.42+flakes.b*.37+flakes.r*.21);
   diffuseColor.rgb*=1.08+(flakes.a-.52)*.11;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.132,.066,.028),age*(.13+.46*shine));`)
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(.87-.64*shine+.25*age,.21,.97);')
   .replace('#include <metalnessmap_fragment>','float metalnessFactor=.39*shine;')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.083;')
 }
 const geos=new Map(),templates=new Map(),instances=[]
 const cube=new T.BoxGeometry(),v=new T.Vector3(),n=new T.Vector3(),M=new T.Matrix4(),normal=new T.Matrix3(),up=new T.Vector3(0,1,0),q=new T.Quaternion(),C=new T.Color(),origin=new T.Matrix4()
 let p,uv,col,ix,norm,sh,rng
 const polish=c=>c===chrome||c===gold?.88:c===glass?.96:c===ink||c===wood?.17:.4
 function emit(geo,x,y,z,w,h,d,c,rot=null,label=-1,side=4){
  const pos=geo.attributes.position,N=geo.attributes.normal,U=geo.attributes.uv,idx=geo.index?.array,off=p.length/3
  M.makeRotationFromQuaternion(rot||q.identity());M.scale(v.set(w,h,d));M.setPosition(x,y,z);M.premultiply(origin);normal.getNormalMatrix(M)
  const l=polish(c)
  for(let i=0;i<pos.count;i++){
   v.fromBufferAttribute(pos,i).applyMatrix4(M);n.fromBufferAttribute(N,i).applyMatrix3(normal).normalize()
   const face=Math.floor(i*6/pos.count),has=label>=0&&(side<0||face===side),id=has?label:75
   const ao=(.85+.15*n.y)*(.74+.26*Math.min(1,Math.max(0,(pos.getY(i)+.5)*3)))
   C.setHex(has?0xffffff:c)
   p.push(v.x,v.y,v.z);norm.push(n.x,n.y,n.z);col.push(C.r*ao,C.g*ao,C.b*ao);sh.push(has?.06:l)
   uv.push((id%8+.025+.95*U.getX(i))/8,1-(Math.floor(id/8)*192+6+180*(1-U.getY(i)))/2048)
  }
  for(let i=0;i<(idx?.length||pos.count);i++)ix.push(off+(idx?idx[i]:i))
 }
 const rotate=(a,b,c)=>q.setFromEuler(new T.Euler(b,a,c,'YXZ'))
 function B(x,y,z,w,h,d,c,label=-1,a=0,b=0,t=0){emit(cube,x,y,z,w,h,d,c,rotate(a,b,t),label)}
 function soft(x,y,z,w,h,d,c,rad=.012){
  const key=[w,h,d,rad].join('/')
  if(!templates.has(key))templates.set(key,new RoundedBoxGeometry(w,h,d,1,rad))
  emit(templates.get(key),x,y,z,1,1,1,c)
 }
 function R(x,y,z,X,Y,Z,r,c,t=r,s=12){
  const len=v.set(X-x,Y-y,Z-z).length(),key=s+'-'+(t/r).toFixed(3)
  if(!templates.has(key))templates.set(key,new T.CylinderGeometry(t/r,1,1,s))
  emit(templates.get(key),(x+X)/2,(y+Y)/2,(z+Z)/2,r,len,r,c,q.setFromUnitVectors(up,v.normalize()))
 }
 function ring(x,y,z,a,d,c,axis=0,start=0,end=tau,N=22){
  const key=[a,d,end,N].join('/')
  if(!templates.has(key))templates.set(key,new T.TorusGeometry(a,d,5,N,end))
  emit(templates.get(key),x,y,z,1,1,1,c,rotate(axis===2?PI/2:0,axis===1?PI/2:0,start))
 }
 function plate(x,y,z,w,h,i,a=0,b=0){emit(cube,x,y,z,w,h,.0026,cream,rotate(a,b,0),i)}
 function dial(x,y,z,r,i){
  if(!templates.has('circle'))templates.set('circle',new T.CircleGeometry(1,32))
  emit(templates.get('circle'),x,y,z,r,r,1,white,null,i,-1)
 }
 function set(x,y,z,a=0,k=1){origin.makeRotationY(a);origin.scale(v.set(k,k,k));origin.setPosition(x,y,z)}
 function make(key,build){
  if(geos.has(key))return geos.get(key)
  p=[];norm=[];uv=[];col=[];ix=[];sh=[];rng=seed([...key].reduce((r,c)=>r*31+c.charCodeAt(0)|0,734))
  set(0,0,0);build()
  const geo=new T.BufferGeometry()
  for(let [k,d,size] of [['position',p,3],['normal',norm,3],['color',col,3],['uv',uv,2],['polish',sh,1]])geo.setAttribute(k,new T.Float32BufferAttribute(d,size))
  geo.setIndex(ix);geo.computeBoundingSphere();geos.set(key,geo);return geo
 }
 function add(key,build,x,y,z,a=0,range=33){
  const m=new T.Mesh(make(key,build),material);m.name='陈列 / '+key;m.receiveShadow=true;m.castShadow=true
  const root=new T.Group();root.add(m);root.position.set(x,y,z);root.rotation.y=a;scene.add(root);instances.push([root,range*range])
 }
 ctx.animate((t,dt,camera)=>{for(let [o,d] of instances)o.visible=o.position.distanceToSquared(camera.position)<d})
 const pagesColor=cream
 function jar(i,c,h=.26,w=.077,neck=true){
  const y=h*(neck?.65:.82),s=neck?w*.44:w*.93
  R(0,0,0,0,.012,0,w*.87,c,w,16);R(0,.012,0,0,y,0,w,c,w,16)
  R(0,.017,0,0,y-.012,0,w+.0015,neck?cream:c,w+.0015,16)
  R(0,y,0,0,h*.84,0,w,c,s,16)
  if(neck)R(0,h*.84,0,0,h*.96,0,s,c)
  R(0,h*.92,0,0,h,0,s+.005,gold,s+.005,16)
  plate(0,y*.52,w+.003,w*1.41,Math.min(.12,y*.68),i)
 }
 function mug(c){
  R(0,.002,0,0,.142,0,.069,c,.077,18);ring(0,.142,0,.077,.006,blue,1)
  R(0,.142,0,0,.144,0,.069,ink);ring(.077,.081,0,.046,.009,c)
  plate(0,.075,.075,.079,.053,44)
 }
 function clock(i=64){
  soft(0,.162,0,.33,.31,.136,wood,.033)
  R(0,.163,.067,0,.163,.084,.144,gold,.144,28)
  ring(0,.163,.09,.133,.008,ink);dial(0,.163,.092,.128,i)
  for(let a of [-1,1]){B(.11*a,.017,0,.059,.034,.141,ink);let t=a<0?.069:.097;R(0,.163,.097,a*t,.163+t*.58,.097,.005,ink)}
  R(0,.163,.097,0,.163,.105,.011,gold)
 }
 function kettle(c){
  R(0,0,0,0,.03,0,.11,ink,.138)
  R(0,.03,0,0,.163,0,.138,c,.142,20);R(0,.163,0,0,.211,0,.142,c,.097,20)
  R(0,.211,0,0,.228,0,.111,chrome,.074,18)
  R(0,.228,0,0,.261,0,.03,black,.038)
  R(-.106,.084,0,-.212,.213,0,.047,c,.025);R(-.212,.213,0,-.231,.222,0,.032,chrome)
  ring(0,.157,0,.156,.013,ink,0,0,PI)
  R(-.067,.31,0,.067,.31,0,.024,wood);ring(0,.06,0,.139,.005,cream,1)
 }
 function radio(c){
  soft(0,.122,0,.404,.239,.147,c,.022);plate(-.079,.115,.076,.211,.172,67)
  plate(.106,.166,.076,.123,.072,66)
  for(let a of [.067,.145]){R(a,.073,.075,a,.073,.104,.028,chrome);R(a,.073,.104,a,.073,.108,.022,black)}
  for(let a of [-1,1])R(a*.156,.232,0,a*.156,.314,0,.011,chrome)
  R(-.16,.313,0,.16,.313,0,.017,ink)
 }
 function camera(){
  soft(0,.109,0,.3,.195,.125,black)
  B(0,.185,0,.295,.052,.129,chrome);B(.023,.22,0,.092,.041,.09,black)
  let z=.061
  for(let [w,t,c] of [[.095,.019,chrome],[.086,.034,ink],[.089,.024,black],[.077,.026,chrome],[.07,.009,black],[.055,.006,glass]]){
    R(.027,.093,z,.027,.093,z+t,w,c,w,22);z+=t
  }
  for(let k=0;k<12;k++)R(.027+.088*cos(k*.5236),.093+.088*sin(k*.5236),.113,.027+.088*cos(k*.5236),.093+.088*sin(k*.5236),.14,.004,chrome,.004,5)
  R(-.107,.197,0,-.107,.234,0,.033,chrome);plate(-.084,.18,.067,.097,.026,71)
 }
 function textile(){
  for(let i=0;i<4;i++){const c=enamel[(i+2)%6];soft(.012*sin(i*3),.038+i*.073,0,.367,.074,.285,c,.022)
  B(-.091,.038+i*.073,.145,.024,.059,.005,cream);B(-.045,.038+i*.073,.145,.008,.059,.005,cream)}
 }
 function spool(c){
  for(let y of [.009,.176])R(0,y-.009,0,0,y+.009,0,.087,wood)
  R(0,.016,0,0,.168,0,.069,c)
  for(let i=0;i<8;i++)R(0,.019+.018*i,0,0,.032+.018*i,0,.072,c)
  R(0,.186,0,0,.187,0,.029,ink)
 }
 function books(k=4){
  for(let j=0;j<k;j++){
   let x=(j-(k-1)/2)*.079,h=.194+.127*rng(),d=.172+.048*rng(),c=enamel[j%6]
   B(x,h/2,0,.074,h,d,c,48+(rng()*16|0))
   B(x,h+.002,-.008,.057,.006,d-.02,pagesColor);B(x,.043,d/2+.002,.075,.007,.004,gold)
  }
 }
 function trunk(c){
  soft(0,.139,0,.452,.276,.23,c,.025)
  for(let x of [-.141,.141]){
   B(x,.14,.119,.034,.27,.012,wood);B(x,.165,.132,.047,.046,.016,gold)
   B(x,.279,0,.036,.011,.197,wood)
  }
  for(let x of [-.055,.055])R(x,.272,0,x,.32,0,.009,chrome)
  R(-.055,.32,0,.055,.32,0,.015,wood);plate(-.023,.092,.118,.139,.081,72,.03)
 }
 function meter(){
  R(0,0,0,0,.139,0,.046,gold);R(-.186,.064,0,.186,.064,0,.042,green)
  for(let s of [-1,1])R(.14*s,.064,0,.18*s,.064,0,.065,gold,.065,8)
  R(0,.206,-.075,0,.206,.067,.126,iron,.126,20);dial(0,.206,.069,.107,65)
  ring(0,.206,.074,.116,.01,chrome);R(0,.206,.075,.054,.262,.075,.006,red)
 }
 function fan(c){
  soft(0,.022,0,.255,.041,.202,c)
  R(0,.03,0,0,.221,0,.052,c,.029);R(0,.231,-.083,0,.231,.05,.077,c)
  for(let i=0;i<4;i++){let a=i*PI/2;B(.086*cos(a),.231+.086*sin(a),.06,.125,.061,.018,cream,-.05,.17,a+.33)}
  for(let j of [.056,.114,.169])ring(0,.231,.096,j,.005,chrome)
  for(let i=0;i<14;i++){let a=i*tau/14;R(0,.231,.11,.17*cos(a),.231+.17*sin(a),.083,.004,metal,.004,5)}
  R(0,.231,.077,0,.231,.115,.036,gold)
 }
 const metal=chrome,iron=ink
 function machine(){
  soft(0,.034,0,.58,.067,.311,wood,.015)
  soft(.147,.189,0,.109,.276,.137,black,.03);soft(-.019,.31,0,.421,.1,.132,black,.033)
  soft(-.185,.259,0,.081,.196,.12,black,.019)
  R(-.18,.063,0,-.18,.182,0,.006,chrome)
  ring(.241,.298,0,.112,.015,black,2)
  for(let i=0;i<6;i++)R(.24,.298,0,.24,.298+.102*cos(i*PI/3),.102*sin(i*PI/3),.007,gold)
  R(.161,.304,0,.26,.304,0,.023,chrome)
  R(.084,.36,0,.084,.429,0,.026,red)
  plate(-.016,.303,.068,.168,.049,23)
  B(-.173,.073,0,.104,.009,.153,chrome)
 }
 function stack(){
  for(let j=0;j<5;j++){let y=.025+j*.033;R(0,y-.025,0,0,y+.062,0,.078,white,.135,24);R(0,y+.062,0,0,y+.072,0,.136,blue,.136,24)}
  R(0,.23,0,0,.233,0,.124,cream,.125,22)
 }
 function lamp(){
  R(0,0,0,0,.064,0,.09,red,.108)
  R(0,.064,0,0,.21,0,.081,cream,.06)
  R(0,.21,0,0,.25,0,.101,red,.051)
  R(0,.25,0,0,.292,0,.051,iron)
  for(let x of [-.09,.09])R(x,.055,0,x,.221,0,.008,iron)
  ring(0,.237,0,.107,.005,chrome,0,0,PI)
 }
 function glasses(){
  B(0,.012,0,.325,.025,.191,wood)
  R(0,.01,0,0,.121,0,.016,chrome)
  for(let i of [-1,1]){ring(i*.068,.12,.038,.057,.006,gold);R(i*.125,.122,.043,i*.113,.09,-.104,.006,ink)}
  R(-.018,.12,.037,.018,.12,.037,.007,gold)
 }
 function can(i,c){
  R(0,0,0,0,.18,0,.098,c,.098,18);for(let y of [0,.17])R(0,y,0,0,y+.012,0,.102,chrome,.102,18)
  plate(0,.091,.101,.142,.118,i)
 }
 const catalog={
  sewing:machine,fold:textile,thread:()=>spool(red),yarn:()=>spool(green),case:()=>trunk(wood),bag:()=>trunk(blue),
  meter,clock:()=>clock(),radio:()=>radio(green),speaker:()=>radio(wood),fan:()=>fan(blue),kettle:()=>kettle(red),pot:()=>kettle(cream),
  camera,lamp,glasses,cup:()=>mug(cream),tea:()=>mug(green),bowl:stack,book:()=>books(),files:()=>books(5),
  film:()=>can(16,ochre),ink:()=>can(11,ink),oil:()=>can(5,green),peach:()=>can(29,red),candy:()=>can(31,blue),
  wash:()=>jar(9,blue,.33),hair:()=>jar(8,green,.213,.069),cream:()=>jar(10,red,.128,.071,false),
  soda:()=>jar(1,green,.298,.065),drink:()=>jar(3,red,.248,.055),milk:()=>jar(2,cream,.24,.093,false),
  sauce:()=>jar(13,wood,.291),pepper:()=>jar(14,white,.159,.05),med:()=>jar(0,wood,.19,.068),
  liquid:()=>jar(6,wood,.304),fixer:()=>jar(7,green,.285),water:()=>jar(45,green,.368,.104),
  bill:()=>{B(0,.065,0,.334,.124,.23,cream,73);plate(0,.131,0,.329,.218,68,0,-PI/2);B(.074,.136,0,.022,.011,.23,wood)}
 }
 function item(key,x,y,z,size=1,a=0){set(x,y,z,a,size);catalog[key]()}
 const themes=[
 ['fold case thread yarn','sewing fold thread','yarn fold book thread','case yarn fold'],
 ['kettle water water','meter meter book','tea cup pot','lamp radio water'],
 ['case hair fold','hair wash cream wash','fold radio hair','fan book cream'],
 ['bag case bill','camera liquid fixer','film camera film book','clock speaker camera'],
 ['pot bowl sauce','tea cup kettle bowl','sauce bowl pepper','lamp milk book'],
 ['bag case','fold cup book','speaker clock tea','lamp fan files'],
 ['oil meter case','lamp radio book','meter files oil','fan clock bill'],
 ['bag case','bill book cup','radio files lamp','clock pot tea'],
 ['bill ink ink','book files','ink bill book','lamp speaker'],
 ['fan radio','speaker lamp fan','clock speaker','book radio'],
 ['candy milk soda','peach drink tea','milk candy soda','clock peach'],
 ['meter oil','lamp meter','oil book','radio fan'],
 ['pepper bowl','pot cup tea','bowl kettle','book sauce'],
 ['peach milk','soda drink candy','candy soda','radio book'],
 ['med med hair','book med cream','wash cup med','clock files'],
 ['case bag','bill book','files ink','radio clock'],
 ['case bill','glasses hair','book glasses','clock lamp'],
 ['book files book','files bill files','book book bill','files book'],
 ['clock bill','clock clock','cup files','lamp clock'],
 ['case bag','camera liquid','film fixer camera','book speaker']
 ]
 function row(spec,y,width,d,k=1){
  const names=spec.split(' '),pitch=width/names.length
  for(let j=0;j<names.length;j++){
   let size=k*(.87+.13*rng())
   item(names[j],(j-(names.length-1)/2)*pitch+(rng()-.5)*.046,y,d+(rng()-.5)*.072,size,(rng()-.5)*.46)
  }
 }
 function cabinet(i,x,y,z){
  const c=[wood,green,blue,ink,red,wood,green,wood][i]
  ctx.block(x,z,2.78,.91,y,y+2.61)
  add('水街'+i,()=>{
   B(0,1.31,-.414,2.73,2.5,.073,0x423629)
   for(let j=-6;j<=6;j++)B(j*.205,1.305,-.363,.199,2.38,.043,0x503b29)
   for(let a of [-1,1]){
    B(a*1.325,1.306,0,.104,2.55,.877,c)
    B(a*1.327,1.312,.44,.121,2.55,.045,wood)
    for(let j=0;j<5;j++)R(a*1.327,.17+j*.588,.463,a*1.327,.17+j*.588,.475,.015,gold)
   }
   B(0,.068,0,2.71,.136,.83,ink)
   for(let j=0;j<5;j++){
    set(0,0,0);const Y=.168+j*.588
    B(0,Y,0,2.67,.065,.873,wood)
    B(0,Y-.021,.436,2.59,.091,.028,c)
    B(0,Y+.024,.451,2.61,.011,.014,ochre)
    if(j===4)break
    plate(-.92+j*.37,Y-.02,.455,.153,.069,[32,20,22,18,44,33,37,47][i])
    row(themes[i][j],Y+.033,2.31,.119,1.16)
   }
   B(0,2.573,0,2.841,.081,.955,c)
   B(0,2.514,.468,2.791,.056,.076,wood)
  },x,y,z,0,47)
 }
 function shelf(id,base,a,h,variation){
  add('旧城'+id+'-'+variation+'-'+h,()=>{
   for(let j=0;j<4;j++){
    if(variation===2&&j%2)continue
    let y=.29+j*(h-.1)*.25+(j===0?.082:.038)
    row(themes[id+8][(j+variation)%4],y,1.99,.094,.92)
   }
  },...base,a,29)
 }
 function exhibit(name,x,y,z,a=0,k=1){
  if(name==='bill')ctx.papers.push([x,y,z])
  add('实物'+name+':'+k,()=>item(name,0,0,0,k),x,y,z,a,26)
 }
 function display(id,x,y,z,a,w){
  add('展窗'+id+':'+w.toFixed(2),()=>row(themes[8+id][2],0,w*.71,0,.725),x,y,z,a,23)
 }
 function library(x,y,z,a,i){
  add('藏书'+i,()=>{
   for(let j=0;j<5;j++){
    const h=.102+j*.408
    for(let k=-3;k<=3;k++){
     if(rng()<.21)continue
     set(k*.408,h,.198,0,.98)
     books(rng()<.5?5:4)
    }
   }
  },x,y,z,a,19)
 }
 return {cabinet,shelf,exhibit,display,library}

}
