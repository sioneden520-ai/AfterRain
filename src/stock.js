import {frontPage} from './press.js'
import {seed,paper,texture,makeNormalMap,indexedBevel} from './core.js'
// Build once per exhibit, then reuse the mesh wherever the same type of shop occurs.
export function stockroom(ctx){
 const {T,scene}=ctx,PI=Math.PI,tau=2*PI,sin=Math.sin,cos=Math.cos
 const ink=0x302d28,black=0x202826,chrome=0xb8bcb0,cream=0xe2d0a2,red=0x9c4232,green=0x3b685e,ochre=0xba9044,blue=0x416076,wood=0x7c5033,gold=0xb8904c,white=0xdcd4be,glass=0x21424a,clay=0x7d4c39,olive=0x5e6943,slate=0x545b5a
 const enamel=[green,red,cream,blue,clay,olive,ochre,slate],tints=['#2f564b','#943728','#2c475c','#7d5122','#383938','#5b3b34','#3f5236']
 const names=['西桥药房','青禾汽水','临川麦乳精','南岸桔子','北院茶叶','东岭机油','显影液','定影液','青山发油','洗发香波','白兰雪花膏','红星印墨','陈醋','老抽','白胡椒','茉莉花茶','彩色胶卷','胶片  400','冲印件','东街邮局','三号水表','巡检记录','理发票','旧衣修补','上  海','双  鹿','青禾车行','南山味精','医用纱布','黄桃罐头','松风饼干','橘子糖','针  线','无人领取','留给晚班','保 温 瓶','旧  报','配  件','临 川 钟 表','信  件','华 光','北 辰','长 江','春 风','水街食堂','饮用水','车票存根','失物招领']
 ctx.papers=[];ctx.frontPage=frontPage()
 const art=paper(2048),rr=seed(72613)
 const titles=['临川志','地理图册','树木图鉴','电工手册','城南旧事','印刷工艺','天气观察','飞鸟集','家常菜谱','临江小史','修表入门','车站日记','天文年鉴','夜航','河流与桥','植物百科']
 function rect(c,...a){art.fillStyle=c;art.fillRect(...a)}
 function font(s,x,y,n,c,w=222,f='SimSun'){art.font='bold '+n+'px '+f;art.textAlign='center';art.textBaseline='middle';art.fillStyle=c;art.fillText(s,x,y,w)}
 const packKind=i=>{
  if(i===0||i===28)return 0; // apothecary / medical
  if([1,3,29,30,31].includes(i))return 1; // soda / fruit / biscuits / candy
  if([5,6,7,11,20,37].includes(i))return 2; // chemical / oil / industrial
  if([4,12,13,14,15,27].includes(i))return 3; // condiments / tea calligraphy
  if([8,9,10].includes(i))return 4; // cosmetics Art-Deco
  if([16,17,18,40].includes(i))return 5; // film / photo color-block
  if([19,21,22,33,34,36,39,46,47].includes(i))return 6; // postal / tickets / notices
  return 7; // classic enamel department goods
 }
 for(let i=0;i<80;i++){
  art.save();art.translate(i%8*256,Math.floor(i/8)*192);const c=tints[i%tints.length]
  rect('#e6d4ab',0,0,256,192)
  if(i<48){
   const k=packKind(i),nm=names[i];
   if(k===0){
    // Apothecary medical label: clinical cream, teal/red cross badge & ruled dosage lines
    rect('#ebe4ce',0,0,256,192);rect('#2a554c',0,0,256,28);
    art.strokeStyle='#2a554c';art.lineWidth=3;art.strokeRect(10,36,236,146);
    rect('#a83728',28,60,12,34);rect('#a83728',17,71,34,12);
    font('PHARMACY  ·  临川',128,15,15,'#ece2c4',220,'Georgia');
    font(nm,154,78,40,'#21332f',160,'SimSun');
    for(let y of [122,144,164])rect('#2a554c66',24,y,208,2);
    font('外用 / 避光保存',128,133,15,'#4a4337',200,'FangSong');
   }else if(k===1){
    // Retro soda / peach / biscuit label: sunny diagonal ribbon + fruit circle emblem
    rect(i===3||i===29?'#d68d3a':i===1?'#387061':'#a53f2f',0,0,256,192);
    art.save();art.translate(128,96);art.rotate(-.22);rect('#f1dfb0',-160,-42,320,84);art.restore();
    art.fillStyle='#f3c862';art.beginPath();art.arc(46,44,24,0,tau);art.fill();
    font(nm,128,96,46,'#2b231b',218,'SimHei');
    font(i===1?'SODA 250ML':i===29?'NET 425G':'特 制 风 味',128,166,18,'#f4e5bc',210,'Arial');
   }else if(k===2){
    // Chemical / oil / industrial label: black-amber technical header + hazard diamond
    rect('#d7cfb8',0,0,256,192);rect('#232624',0,0,256,46);rect('#c58e2f',0,46,256,10);
    font('INDUSTRIAL  SPEC',128,24,18,'#e5c989',220,'monospace');
    art.save();art.translate(42,118);art.rotate(.785);rect('#a63b26',-18,-18,36,36);art.restore();
    font('!',42,118,26,'#f4e5b8',30,'Arial');
    font(nm,154,104,42,'#212422',162,'SimHei');
    font('BATCH  '+(40+i)+'-B  /  500ML',150,158,15,'#45433b',165,'monospace');
   }else if(k===3){
    // Traditional soy sauce / vinegar / tea vertical calligraphy cartouche
    rect('#c9ae80',0,0,256,192);rect('#7e2d24',16,12,224,168);rect('#ead7ae',24,20,208,152);
    art.strokeStyle='#7e2d24';art.lineWidth=2;art.strokeRect(30,26,196,140);
    font(nm,128,84,50,'#2e1f17',184,'KaiTi');
    rect('#9a3326',186,118,24,38);font('老',198,137,15,'#f1ddb0',20,'SimSun');
    font('古 法 酿 造  ·  江 岸',106,142,16,'#613a26',150,'FangSong');
   }else if(k===4){
    // Cosmetics Art-Deco pastel diamond frame
    rect(i===9?'#4b7270':'#d9c7b6',0,0,256,192);
    art.strokeStyle=i===9?'#ead6a4':'#6b3d3a';art.lineWidth=3;
    art.beginPath();art.moveTo(128,14);art.lineTo(238,96);art.lineTo(128,178);art.lineTo(18,96);art.closePath();art.stroke();
    font(nm,128,92,40,i===9?'#f6e7be':'#4a2826',176,'SimSun');
    font('A R O M A   ·   1 9 8 4',128,134,14,i===9?'#d8c89c':'#784c45',160,'Georgia');
   }else if(k===5){
    // Retro film / photo studio bold color-block stripes
    rect('#d49a2a',0,0,256,192);rect('#9d3225',0,0,256,56);rect('#222624',0,136,256,56);
    font(nm,128,96,46,'#1f211e',220,'SimHei');
    font('ISO  400  ·  36 EXP',128,28,18,'#f5e4b8',220,'Arial');
    font('COLOR NEGATIVE',128,164,17,'#e5c884',220,'monospace');
   }else if(k===6){
    // Postal / ticket / archive kraft tag with perforated border & postmark
    rect('#d5c095',0,0,256,192);
    art.strokeStyle='#5a4734';art.lineWidth=2;art.setLineDash([7,5]);art.strokeRect(14,14,228,164);art.setLineDash([]);
    for(let y of [58,128,154])rect('#5a473440',26,y,204,2);
    font(nm,114,94,42,'#2f271f',164,'FangSong');
    art.strokeStyle='#97342899';art.lineWidth=3;art.beginPath();art.arc(204,132,26,0,tau);art.stroke();
    font('临川',204,132,14,'#973428aa',40,'SimSun');
   }else{
    // Classic 1970s-80s enamel department goods medallion
    rect(c,0,0,256,192);
    art.fillStyle='#ede0bc';art.beginPath();art.ellipse(128,96,106,66,0,0,tau);art.fill();
    art.strokeStyle=c;art.lineWidth=4;art.beginPath();art.ellipse(128,96,98,58,0,0,tau);art.stroke();
    font(nm,128,94,42,c,172,'SimSun');
    font('优 质 轻 工',128,136,15,'#574a39',140,'SimHei');
   }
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
 const normMap=makeNormalMap(art,1.25,512)
 const material=new T.MeshStandardMaterial({map,normalMap:normMap,normalScale:new T.Vector2(.68,.68),vertexColors:true,roughness:.66,metalness:.09,envMapIntensity:1.08})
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
  if(!templates.has(key))templates.set(key,indexedBevel(w,h,d,rad))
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
 // Curved cylindrical wrap-around label band so jar/can/mug labels hug round vessels instead of floating flat!
 function wrap(y,h,r,i,arc=PI*.78){
  const key='wrap-'+arc.toFixed(2)
  if(!templates.has(key))templates.set(key,new T.CylinderGeometry(1,1,1,12,1,true,-arc*.5,arc))
  emit(templates.get(key),0,y,0,r,h,r,cream,null,i,-1)
 }
 function dial(x,y,z,r,i){
  if(!templates.has('circle'))templates.set('circle',new T.CircleGeometry(1,32))
  emit(templates.get('circle'),x,y,z,r,r,1,white,null,i,-1)
 }
 // Sculpted smooth LatheGeometry vessels (replaces blocky stacked cylinders on vases, teapots, kettles & lamps!)
 function lathe(pts,c,segs=22,yOff=0){
  const key='L:'+segs+':'+pts.map(a=>a[0].toFixed(3)+','+a[1].toFixed(3)).join(';')
  if(!templates.has(key))templates.set(key,new T.LatheGeometry(pts.map(([rx,ry])=>new T.Vector2(rx,ry)),segs))
  emit(templates.get(key),0,yOff,0,1,1,1,c)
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
  const root=new T.Group();root.userData.fixedWorld=true;root.add(m);root.position.set(x,y,z);root.rotation.y=a;scene.add(root);instances.push([root,range*range])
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
  wrap(y*.52,Math.min(.115,y*.64),w+.0022,i,PI*.76)
 }
 function mug(c){
  R(0,.002,0,0,.142,0,.069,c,.077,18);ring(0,.142,0,.077,.006,blue,1)
  R(0,.142,0,0,.144,0,.069,ink);ring(.077,.081,0,.046,.009,c)
  wrap(.075,.058,.0755,44,PI*.64)
 }
 function clock(i=64){
  soft(0,.162,0,.33,.31,.136,wood,.033)
  R(0,.163,.067,0,.163,.084,.144,gold,.144,28)
  ring(0,.163,.09,.133,.008,ink);dial(0,.163,.092,.128,i)
  for(let a of [-1,1]){B(.11*a,.017,0,.059,.034,.141,ink);let t=a<0?.069:.097;R(0,.163,.097,a*t,.163+t*.58,.097,.005,ink)}
  R(0,.163,.097,0,.163,.105,.011,gold)
 }
 function kettle(c){
  lathe([[.001,0],[.114,0],[.136,.024],[.146,.088],[.142,.152],[.118,.196],[.086,.216],[.088,.224],[.064,.232],[.028,.238],[.036,.256],[.022,.266],[.001,.266]],c,24)
  R(-.108,.088,0,-.216,.216,0,.044,c,.022,12);R(-.216,.216,0,-.234,.225,0,.028,chrome,.028,12)
  ring(0,.158,0,.158,.012,ink,0,0,PI,24)
  R(-.068,.312,0,.068,.312,0,.022,wood,.022,12);ring(0,.064,0,.145,.005,cream,1,0,tau,24)
 }
 function radio(c){
  // Two moulded shells around a narrow metal chassis.
  soft(0,.126,.024,.404,.23,.099,c,.018)
  soft(0,.126,-.051,.398,.224,.046,ink,.012)
  B(0,.126,-.026,.39,.214,.009,chrome)
  for(const s of [-1,1]){
   B(.143*s,.008,0,.058,.016,.104,black)
   B(.154*s,.244,.004,.046,.017,.038,ink)
   R(.154*s,.25,.004,.154*s,.305,.004,.009,chrome,.009,8)
  }
  soft(0,.309,.004,.334,.036,.032,ink,.014)
  // Keep the woven grille behind the raised ribs, clear of the cabinet.
  B(-.076,.12,.075,.216,.175,.009,ochre)
  plate(-.076,.12,.0805,.205,.164,67)
  for(let j=-3;j<=3;j++)B(-.076,.12+j*.024,.083,.212,.004,.006,gold)
  B(.108,.17,.075,.133,.081,.012,chrome)
  plate(.108,.17,.082,.124,.072,66)
  for(const x of [.068,.148]){
   R(x,.077,.071,x,.077,.082,.033,ink,.032,16)
   R(x,.077,.082,x,.077,.101,.029,chrome,.026,16)
   R(x,.077,.101,x,.077,.107,.022,black,.022,14)
   B(x,.09,.107,.003,.014,.002,cream)
  }
  B(0,.068,-.074,.243,.069,.009,slate)
  B(0,.092,-.079,.035,.01,.004,black)
  for(let j=-6;j<=6;j++)B(.022*j,.164,-.074,.008,.072,.003,black)
  // Retracted antenna with pivot and spring clip on the back edge.
  for(const x of [-.156,.136])B(x,.234,-.048,.024,.03,.021,slate)
  R(-.165,.247,-.048,.035,.247,-.048,.006,chrome,.006,8)
  R(.035,.247,-.048,.177,.247,-.048,.004,chrome,.004,8)
  R(.174,.247,-.048,.183,.247,-.048,.007,ink,.007,8)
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
  soft(0,.139,-.04,.452,.276,.15,c,.023)
  soft(0,.139,.077,.452,.276,.076,c,.019)
  soft(0,.139,.037,.45,.273,.018,ink,.008)
  for(const x of [-.141,.141]){
   // Wrap the straps over the rounded shoulders and close them on the front.
   for(const s of [-1,1]){
    B(x,.135,.115*s,.034,.246,.01,ink)
    B(x,.266,.107*s,.034,.012,.026,ink,-1,0,s*.75)
   }
   B(x,.276,0,.034,.011,.201,ink)
   B(x,.147,.122,.043,.052,.012,gold)
   B(x,.151,.129,.03,.024,.006,ink)
   R(x-.021,.14,.132,x+.021,.14,.132,.005,gold,.005,8)
   B(x,.155,.133,.005,.028,.005,gold)
   B(x,.035,-.121,.049,.043,.008,ochre)
   R(x-.026,.055,-.125,x+.026,.055,-.125,.006,gold,.006,8)
   B(x,.005,.035,.057,.01,.064,ink)
   R(x-.028,.007,.035,x+.028,.007,.035,.007,gold,.007,8)
  }
  for(const s of [-1,1]){
   const x=s*.059
   B(x,.278,.003,.038,.009,.038,gold)
   R(x,.28,.003,x,.296,.003,.008,chrome,.008,8)
   R(x,.293,.003,s*.046,.319,.003,.009,ink,.011,8)
  }
  R(-.049,.318,.003,.049,.318,.003,.015,wood)
  B(-.023,.092,.116,.148,.091,.005,ochre)
  plate(-.023,.092,.12,.139,.081,72)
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
  for(let j=0;j<5;j++){
   lathe([[.001,0],[.068,0],[.088,.016],[.118,.044],[.136,.076],[.128,.078],[.108,.046],[.078,.018],[.001,.012]],white,24,j*.033)
   ring(0,.076+j*.033,0,.133,.005,blue,1,0,tau,24)
  }
 }
 function lamp(){
  lathe([[.001,0],[.094,0],[.108,.018],[.102,.048],[.084,.068],[.054,.082],[.032,.088]],red,22)
  lathe([[.058,.082],[.082,.132],[.076,.192],[.052,.222]],cream,22)
  lathe([[.098,.216],[.082,.242],[.052,.268],[.046,.292],[.001,.296]],red,22)
  for(let x of [-.092,.092])R(x,.055,0,x,.221,0,.007,iron)
  ring(0,.238,0,.108,.005,chrome,0,0,PI,22)
 }
 function glasses(){
  B(0,.012,0,.325,.025,.191,wood)
  R(0,.01,0,0,.121,0,.016,chrome)
  for(let i of [-1,1]){ring(i*.068,.12,.038,.057,.006,gold);R(i*.125,.122,.043,i*.113,.09,-.104,.006,ink)}
  R(-.018,.12,.037,.018,.12,.037,.007,gold)
 }
 function can(i,c){
  R(0,0,0,0,.18,0,.098,c,.098,18);for(let y of [0,.17])R(0,y,0,0,y+.012,0,.102,chrome,.102,18)
  wrap(.091,.122,.1005,i,PI*.86)
 }
 // Six additional authentic Chinese daily-life props to break repetition on shelves & counters:
 function thermos(c){
  R(0,0,0,0,.018,0,.084,ink,.092,18);R(0,.018,0,0,.29,0,.092,c,.092,18)
  wrap(.155,.155,.094,35,PI*.92)
  R(0,.29,0,0,.355,0,.092,chrome,.058,18);R(0,.355,0,0,.405,0,.058,red,.052,16)
  ring(.095,.185,0,.062,.009,c,0,-PI*.5,PI)
 }
 function teapot(c){
  lathe([[.001,0],[.072,0],[.104,.026],[.118,.068],[.114,.112],[.092,.146],[.066,.162],[.054,.172],[.018,.182],[.024,.198],[.001,.204]],c,24)
  R(-.098,.058,0,-.188,.146,0,.024,c,.012,12)
  ring(0,.138,0,.118,.007,ink,0,0,PI,22)
 }
 function typewriter(){
  // Sloped key bed leaves room for all three staggered rows to stand proud.
  soft(0,.026,0,.36,.052,.29,ink,.016)
  soft(0,.091,-.08,.34,.106,.12,slate,.018)
  B(0,.055,.051,.32,.034,.17,black,-1,0,.235)
  for(const s of [-1,1]){
   B(s*.164,.064,.052,.018,.052,.167,slate,-1,0,.235)
   B(s*.158,.15,-.075,.028,.074,.076,ink)
   R(s*.166,.174,-.075,s*.196,.174,-.075,.01,chrome,.01,8)
   R(s*.193,.174,-.075,s*.213,.174,-.075,.023,ink,.023,12)
   R(s*.212,.174,-.075,s*.215,.174,-.075,.014,chrome,.014,10)
  }
  R(-.146,.174,-.075,.146,.174,-.075,.028,black,.028,16)
  plate(0,.235,-.061,.21,.15,73,0,-.22)
  R(-.158,.183,-.038,.158,.183,-.038,.003,chrome,.003,8)
  for(const x of [-.084,.084])R(x-.012,.183,-.038,x+.012,.183,-.038,.009,ink,.009,10)
  R(-.16,.172,-.074,-.193,.218,-.027,.005,chrome,.005,8)
  B(-.193,.218,-.012,.02,.012,.049,ink)
  B(0,.103,-.142,.232,.029,.006,black)
  for(let i=-5;i<=5;i++)B(i*.02,.103,-.145,.003,.031,.003,slate)
  for(let r=0;r<3;r++)for(let k=-4;k<=4;k++){
   const x=k*.033+(r-1)*.006,z=.091-r*.036,y=.077+r*.01
   B(x,y-.009,z,.008,.023,.008,chrome)
   R(x,y,z,x,y+.009,z,.013,cream,.011,8)
  }
  B(0,.063,.123,.178,.018,.019,ochre)
 }
 function abacus(){
  for(let s of [-1,1]){B(0,.02,s*.088,.34,.034,.018,wood);B(s*.166,.02,0,.018,.034,.192,wood)}
  B(0,.02,-.024,.32,.028,.012,wood)
  for(let k=-5;k<=5;k++){
   const x=k*.026;R(x,.02,-.082,x,.02,.082,.003,ochre,.003,6)
   for(let b of [-.064,-.044,.012,.032,.052,.07])R(x,.012,b,x,.028,b,.01,ink,.01,8)
  }
 }
 function toolbox(c){
  soft(0,.082,0,.44,.162,.21,c,.014);soft(0,.176,0,.452,.042,.218,c,.012)
  for(let s of [-1,1]){B(s*.12,.152,.108,.034,.044,.014,chrome);R(s*.09,.195,0,s*.09,.245,0,.008,chrome)}
  R(-.09,.245,0,.09,.245,0,.012,ink)
 }
 function vase(c){
  lathe([[.001,0],[.058,0],[.082,.048],[.096,.108],[.088,.168],[.056,.228],[.038,.274],[.056,.308],[.048,.312],[.032,.272]],c,24)
  ring(0,.114,0,.095,.005,cream,1,0,tau,24)
  R(.006,.26,0,.048,.43,.02,.006,wood,.003,6);R(-.008,.26,0,-.054,.40,-.015,.005,wood,.0025,6)
 }
 const catalog={
  sewing:machine,fold:textile,thread:()=>spool(red),yarn:()=>spool(green),case:()=>trunk(wood),bag:()=>trunk(blue),
  meter,clock:()=>clock(),radio:()=>radio(green),speaker:()=>radio(wood),fan:()=>fan(blue),kettle:()=>kettle(red),pot:()=>kettle(cream),
  camera,lamp,glasses,cup:()=>mug(cream),tea:()=>mug(green),bowl:stack,book:()=>books(),files:()=>books(5),
  thermos:()=>thermos(red),flask:()=>thermos(green),teapot:()=>teapot(clay),typewriter,abacus,toolbox:()=>toolbox(red),vase:()=>vase(slate),
  film:()=>can(16,ochre),ink:()=>can(11,ink),oil:()=>can(5,olive),peach:()=>can(29,red),candy:()=>can(31,blue),
  wash:()=>jar(9,blue,.33),hair:()=>jar(8,green,.213,.069),cream:()=>jar(10,red,.128,.071,false),
  soda:()=>jar(1,green,.298,.065),drink:()=>jar(3,red,.248,.055),milk:()=>jar(2,cream,.24,.093,false),
  sauce:()=>jar(13,wood,.291),pepper:()=>jar(14,white,.159,.05),med:()=>jar(0,wood,.19,.068),
  liquid:()=>jar(6,wood,.304),fixer:()=>jar(7,green,.285),water:()=>jar(45,green,.368,.104),
  bill:()=>{B(0,.065,0,.334,.124,.23,cream,73);plate(0,.131,0,.329,.218,68,0,-PI/2);B(.074,.136,0,.022,.011,.23,wood)}
 }
 function item(key,x,y,z,size=1,a=0){set(x,y,z,a,size);catalog[key]()}
 const themes=[
 ['fold case thread yarn','sewing fold thread','yarn fold abacus thread','case vase fold'],
 ['thermos water kettle','meter toolbox book','teapot cup pot','lamp radio flask'],
 ['case hair vase','hair wash cream wash','fold radio hair','fan flask cream'],
 ['bag case bill','camera liquid fixer','film camera film book','clock typewriter camera'],
 ['teapot bowl sauce','tea cup thermos bowl','sauce bowl pepper','lamp milk abacus'],
 ['bag toolbox','fold cup vase','speaker clock teapot','lamp fan typewriter'],
 ['oil meter toolbox','lamp radio book','meter files oil','fan clock abacus'],
 ['bag case','typewriter book cup','radio files lamp','clock teapot tea'],
 ['bill ink typewriter','book abacus files','ink bill book','lamp speaker'],
 ['fan radio','speaker lamp thermos','clock speaker','book radio'],
 ['candy milk soda','peach drink teapot','milk candy flask','clock peach'],
 ['meter oil toolbox','lamp meter','oil toolbox book','radio fan'],
 ['pepper bowl','teapot cup tea','bowl thermos','book sauce'],
 ['peach milk','soda drink candy','candy flask soda','abacus book'],
 ['med med vase','book med cream','wash cup med','clock abacus'],
 ['typewriter bag','bill book abacus','files ink','radio clock'],
 ['case bill','glasses vase hair','book glasses','clock lamp'],
 ['book vase book','files typewriter files','book abacus bill','files book'],
 ['clock bill','clock teapot','cup files','lamp clock'],
 ['case bag','camera liquid','film fixer camera','typewriter speaker']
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
  },x,y,z,0,72)
 }
 function shelf(id,base,a,h,variation){
  add('旧城'+id+'-'+variation+'-'+h,()=>{
   for(let j=0;j<4;j++){
    if(variation===2&&j%2)continue
    let y=.29+j*(h-.1)*.25+(j===0?.082:.038)
    row(themes[id+8][(j+variation)%4],y,1.99,.094,.92)
   }
  },...base,a,52)
 }
 function exhibit(name,x,y,z,a=0,k=1){
  if(name==='bill')ctx.papers.push([x,y,z])
  add('实物'+name+':'+k,()=>item(name,0,0,0,k),x,y,z,a,48)
 }
 function display(id,x,y,z,a,w){
  add('展窗'+id+':'+w.toFixed(2),()=>row(themes[8+id][2],0,w*.71,0,.725),x,y,z,a,44)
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
  },x,y,z,a,38)
 }
 return {cabinet,shelf,exhibit,display,library}

}
