import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {paper,texture,seed} from './core.js'
export const notes=[
 ['停水通知','06.09','北院物业','周四上午九点至十一点，二号楼更换水表。请提前接好用水。','一楼洗衣房当天停用。'],
 ['谁捡到钥匙了？','06.10','三单元　小周','一串三把，挂件是蓝色的小鲸鱼。昨晚从球场回来还在。','捡到请塞进 302 的信箱。谢谢！'],
 ['周末棋友会','06.11','北院活动室','周日下午两点，老地方。缺一副象棋，谁家有就带过来。','老吴说别再带茶了，上次的还有半罐。'],
 ['洗衣房值日表','06.12','一号楼住户','周五　101、102\n周六　201、202\n周日　301、302','走时记得擦干地上的水，关好窗。'],
 ['送养一盆薄荷','06.13','201　陈阿姨','明天要去女儿家。窗台上那盆薄荷，有人愿意养吗？','不用天天浇。叶子蔫了再浇透。'],
 ['接驳车改线','06.14','临川公交四队','南桥封闭。今晚起，北院站临时移至小学东门。','末班车 23:40。老人和孩子请先上车。'],
 ['爸，我先走了','06.14','小满　22:16','你手机关机了。我跟楼下阿姨去东门等车。','保温杯在牌桌上。你来时帮我带上。']
]
function raw(c,t,x,y,size,color='#292e29',family='Microsoft YaHei',width=450){
 c.fillStyle=color;c.font='bold '+size+'px "'+family+'"';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y,width)
}
function circle(c,x,y,r,color){c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=color;c.fill()}
export function domestic(ctx,b,rod,pot,X,Y,Z){
 const {T,scene}=ctx,r=seed(3086),ink='#193454',red='#a6241b',green='#006145',ivory='#f1e4c4'
 const group=new T.Group();ctx.animate((t,d,cam)=>{if(cam?.position)group.visible=Math.hypot(cam.position.x-X,cam.position.z-Z)<78});group.position.set(X,Y,Z);group.name='North Court';scene.add(group)
 function print(c,unlit=.08){
  let map=texture(c,8);return new T.MeshStandardMaterial({map,roughness:.77,emissive:0xffffff,emissiveMap:map,emissiveIntensity:unlit})
 }
 function sheet(c,x,y,z,w,h,angle=0,flat=false){
  const m=new T.Mesh(new T.PlaneGeometry(w,h),print(c,.19));m.position.set(x,y,z);m.rotation.set(flat?-Math.PI/2:0,flat?angle:0,flat?0:angle,'YXZ');group.add(m);return m
 }
 for(let [i,[title,date,who,...lines]]of notes.entries()){
  let c=paper(512,832),accent=[red,ink,green,ink,'#763c28',red,ink][i],hand=[1,4,6].includes(i),font=hand?'KaiTi':'SimSun'
  c.fillStyle=['#e3d4b8','#d3cbbb','#d6ae77','#d8ddd1','#d4c389','#dfb28a','#e4dac3'][i];c.fillRect(0,0,512,832)
  if(hand)for(let y=77;y<830;y+=54){c.fillStyle='#47709949';c.fillRect(0,y,512,2)}
  else{c.fillStyle=accent;c.fillRect(25,150,462,6);c.fillRect(25,163,462,2);raw(c,'临 川 市     •     北 院 社 区',256,46,22,accent)}
  raw(c,title,256,106,58,accent,font)
  let py=218
  for(let msg of lines){for(let row of msg.split('\n'))for(let line of row.match(/.{1,11}/gu)||[]){
   raw(c,line,255,py,36,hand?ink:'#292923',font);py+=54
  }py+=18}
  raw(c,who,318,699,32,accent,font,330);raw(c,'2026.'+date,324,756,28,accent,'Georgia')
  if(!hand){c.save();c.translate(142,699);c.rotate(-.29);c.strokeStyle='#922315ad';c.lineWidth=5;c.beginPath();c.arc(0,0,72,0,7);c.stroke();raw(c,'北院',0,-14,36,'#922315ad');raw(c,'已登记',0,28,23,'#922315ad');c.restore()}
  for(let j=0;j<3900;j++){c.fillStyle='#42291724';c.fillRect(r()*512,r()*832,1+r()*4,1+r()**4*9)}
  c.fillStyle='#392d1a26';c.fillRect(0,402,512,5);c.fillStyle='#fff5d75c';c.fillRect(0,407,512,4)
  const x=-6.85+.48*i,y=1.55+(r()-.5)*.11,a=(r()-.5)*.114
  b(x,y,5.114,.414,.683,.011,ctx.mat(0x5c5144),0,0,a)
  sheet(c,x,y,5.124,.412,.681,a)
  rod(x-Math.sin(a)*.304,y+.304,5.125,x-Math.sin(a)*.304,y+.304,5.151,.017,ctx.mat(i%2?0xa82e1c:0xc2a469),12)
 }
 for(let j=0;j<4;j++)for(let i=0;i<5;i++){
  const c=paper(192,64);c.fillStyle='#d5c9ab';c.fillRect(0,0,192,64);raw(c,(j+1)+'0'+(i+1),96,33,51,ink,'Georgia')
  sheet(c,3.151+i*.694,.737+.398*j,5.181,.203,.068)
 }
 const dial=paper(896,156);dial.fillStyle='#d3cbb6';dial.fillRect(0,0,896,156);raw(dial,'双 叶',114,55,47,ink);raw(dial,'SHUANGYE',114,109,23,ink)
 dial.fillStyle='#253832';dial.fillRect(248,17,195,120);raw(dial,'0 : 38',345,76,45,'#9bafa3')
 for(let j=0;j<4;j++){raw(dial,['水位','漂洗','脱水','启动'][j],510+j*105,47,28,ink);circle(dial,510+j*105,103,23,j===3?red:'#66807d')}
 const controls=print(dial)
 for(let j=0;j<4;j++){let m=new T.Mesh(new T.PlaneGeometry(.795,.144),controls);m.position.set(2.8+j*1.27,1.21,-7.435);group.add(m)}
 const canvas=paper(1536,1920)
 function stamp(id){
  const x=id%8*192,y=Math.floor(id/8)*240,n=id%9+1
  canvas.save();canvas.translate(x,y);canvas.fillStyle=id===34?'#124e43':ivory;canvas.fillRect(0,0,192,240)
  if(id<9){
   raw(canvas,'一二三四五六七八九'[id],96,64,96,ink,'KaiTi');raw(canvas,'萬',96,166,107,red,'KaiTi')
  }else if(id<27){
   const rows=[[1],[1,1],[1,1,1],[2,2],[2,1,2],[2,2,2],[1,3,3],[2,2,2,2],[3,3,3]][n-1]
   if(id===18){
    circle(canvas,90,111,39,green);circle(canvas,108,66,23,ink);circle(canvas,117,62,7,ivory)
    canvas.fillStyle=red;canvas.fillRect(130,61,24,9);canvas.fillStyle=green;canvas.fillRect(57,114,19,90);canvas.fillRect(81,127,13,58)
   }else rows.forEach((cols,j)=>{for(let a=0;a<cols;a++){
    let u=96+(a-(cols-1)/2)*(cols===3?52:67),v=120+(j-(rows.length-1)/2)*(rows.length===2?96:54)
    let color=n===1||n===5&&j===1||n===7&&!j?red:[green,ink,red][j%3]
    if(id<18){let radius=n===1?73:n<=4?27:21;circle(canvas,u,v,radius,color);circle(canvas,u,v,radius*.72,ivory);circle(canvas,u,v,radius*.49,n===1?ink:color);circle(canvas,u,v,radius*.16,ivory)}
    else{canvas.fillStyle=color;canvas.fillRect(u-8,v-20,16,40);for(let t of [-18,0,18])canvas.fillRect(u-13,v+t-3,26,6)}
   }})
  }else if(id<33)raw(canvas,'東南西北中發'[id-27],96,117,149,id===31?red:id===32?green:ink,'KaiTi',162)
  else if(id===33){canvas.strokeStyle=ink;canvas.lineWidth=11;canvas.strokeRect(29,31,134,178)}
  for(let j=0;j<430;j++){canvas.fillStyle='#5428121a';canvas.fillRect(r()*192,r()*240,r()*4,r()*3)}
  canvas.restore()
 }
 for(let j=0;j<=35;j++)stamp(j)
 canvas.fillStyle=green;canvas.fillRect(576,720,54,240)
 const parts=[],base=new RoundedBoxGeometry(.065,.092,.047,2,.005)
 const hand=[0,1,2,4,4,10,11,12,18,19,20,31,31],deck=Array.from({length:136},(_,i)=>i%34)
 const take=k=>deck.splice(deck.indexOf(k),1)[0],first=hand.map(take),drops=[27,9,32,8,14,24,33,31,5,21,30,17].map(take)
 for(let j=deck.length-1;j>0;j--){let i=Math.floor(r()*(j+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 function tile(id,x,y,z,angle,tilt){
  let g=base.clone(),uv=g.attributes.uv,P=g.attributes.position
  for(let j=0;j<uv.count;j++){
   let k=Math.floor(j*6/uv.count),i=k===4?id:k===5?34:35
   uv.setXY(j,(i%8+.045+.91*(i===35?P.getZ(j)/.047+.5:uv.getX(j)))/8,1-(Math.floor(i/8)+.045+.91*(1-uv.getY(j)))/8)
  }
  g.rotateX(tilt);g.rotateY(angle);g.translate(-1.61+x,y,-2.57+z);parts.push(g)
 }
 for(let j=0;j<4;j++){
  const a=j*Math.PI/2,S=Math.sin(a),C=Math.cos(a)
  const row=j?deck.splice(0,13).sort((a,b)=>a-b):first
  row.forEach((id,k)=>{let u=(k-6)*.069;tile(id,u*C+.627*S,.877,-u*S+.627*C,a,0)})
  for(let i=0;i<9;i++)for(let k=0;k<2;k++){
   let u=(i-4)*.068;tile(deck.pop(),u*C+.427*S,.8545+.0473*k,-u*S+.427*C,a,Math.PI/2)
  }
  for(let k=0;k<3;k++){
   let u=(k-1)*.081;tile(drops[j*3+k],u*C+.212*S,.8545,-u*S+.212*C,a+(r()-.5)*.22,-Math.PI/2)
  }
 }
 if(deck.length||parts.length!==136)throw Error('Tile count')
 const set=new T.Mesh(mergeGeometries(parts),print(canvas,.145));set.name='North Court / 136';group.add(set)
 for(let i=0;i<2;i++){
  const x=-1.67+i*.099,z=-2.56+i*.03
  b(x,.856,z,.05,.05,.05,ctx.mat(0xddcfb4))
  for(let a of [-1,1])for(let q of [-1,1])pot(x+.013*a,z+.014*q,.881,.0015,.004,ctx.mat(i?0x25231e:0xa62215),.004,10)
  if(i)pot(x,z,.881,.0015,.004,ctx.mat(0x25231e),.004,10)
 }
 const tea=ctx.mat(0x85352a),band=ctx.mat(0xd0b881)
 pot(-2.282,-3.228,.831,.294,.059,tea,.057,24);pot(-2.282,-3.228,1.125,.037,.052,band,.052,24)
 for(let y of [.864,1.065])pot(-2.282,-3.228,y,.012,.06,band,.06,24)
 const pad=paper(384,512);pad.fillStyle='#dccba2';pad.fillRect(0,0,384,512)
 raw(pad,'六月十四日',192,53,41,red,'KaiTi');for(let j=0;j<4;j++)raw(pad,['老吴   ＋12','小周    − 6','阿陈    − 4','老何    − 2'][j],190,147+j*75,41,ink,'KaiTi')
 sheet(pad,-.95,.834,-1.92,.166,.216,-.13,true)
}
