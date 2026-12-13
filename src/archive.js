import {extra,artifacts} from './memories.js';
import {topY} from './landmarks.js';
import {paper,texture} from './core.js';
export const sites=[
 {name:'植物园温室',x:-28,z:28,y:.16,hint:'从东侧拱门进入，在花圃之间找黄色接收器。',title:'等一棵树长大',freq:91.6,date:'2026.06.14　07:12',tag:'园艺师 · 林青',text:'昨晚又下了一场大雨。我把水杉苗从盆里挪到了门外。搬的时候小满问，等她长大，树会不会比高架还高？\n\n我说会。明年春天，我们再来量一次。'},
 {name:'市立图书馆',x:28,z:-28,y:.16,hint:'西门与南门都能进入，沿书架间的通道前进。',title:'没有到期日',freq:102.3,date:'2026.06.14　12:40',tag:'图书管理员 · 陈叔',text:'今天有个小姑娘，抱着一本《临川的树》不肯松手。她说要跟妈妈坐火车走了，问到了别的城市，要把书还到哪里。\n\n我把借阅卡抽出来，给她盖了个章。那一格写的是，永久借阅。'},
 {name:'中央车站',x:-84,z:-28,y:.16,hint:'从南门或东门进站，穿过长椅到候车大厅。',title:'靠窗的座位',freq:97.8,date:'2026.06.14　18:03',tag:'候车厅 · 留言转写',text:'妈，你看那棵，是不是咱俩种的？就桥墩底下那棵。\n\n……明年要是回不来呢？你让那个小车去看看呗。它不是每天都从那儿过吗？\n\n［车门合拢，后半句没有录清。］'},
 {name:'临川广播塔',x:-26.45,z:-76.1,y:topY,hint:'从南面黄色“登塔”牌下走上楼梯，沿平台折返四段。',title:'向整座城市广播',freq:93.7,date:'2353.06.14　07:12',tag:'自动巡检机 · 07',text:'这里是临川，调频九十三点七。温室、图书馆和车站的信号都收到了。\n\n小满，今天是第三百二十七个夏天。温室外的水杉已经高过了高架。雨停了。你托我做的事，我记得。'},
 {name:'纪念广场',x:84,z:28,y:.16,hint:'穿过断开的石柱，查看圆环前的旧铭牌。',title:'街心的铜环',date:'1998.05.01',tag:'城市纪事 · 01',text:'环上的刻度记着临川历次洪水的水位。有人在最高处，用钥匙刻了歪歪扭扭的一行小字。\n\n「毕业十年以后，老地方见。」'},
 {name:'水岸公园',x:28,z:84,y:.49,hint:'沿木栈桥走到水塘中央。',title:'迁徙路线',date:'2025.10.22',tag:'城市纪事 · 02',text:'护栏里夹着一张旧观鸟记录。每年秋分，两只白鹭都会飞回来，在同一棵树上筑巢。\n\n你抬起镜头。桥的北面，树冠里密密麻麻都是巢。'}
];
sites.push(...extra,...artifacts);
export function recorders(ctx){
 const {T,scene,mat,box,rod,block,sign}=ctx;
 const paint=mat(0xe4a337,'rust'),dark=mat(0x343936,'rust'),iron=mat(0xb7b2a1,'rust'),off=new T.MeshBasicMaterial({color:0x35534e}),on=new T.MeshBasicMaterial({color:0xffbc47});
 const board=sign('临 川     /     广 播',.68,.125,'#293331','#f7e5b3');
 const p=paper(96),g=p.createRadialGradient(48,48,1,48,48,48);g.addColorStop(0,'rgba(255,215,130,1)');g.addColorStop(.24,'rgba(255,190,85,.42)');g.addColorStop(1,'rgba(250,128,40,0)');p.fillStyle=g;p.fillRect(0,0,96,96);
 const tex=texture(p);
 const ink=mat(0x282e2b,'concrete'),linen=mat(0xe4cf96,'concrete'),black=mat(0x1d2121,'concrete'),stud=mat(0xa48659,'concrete'),grill=mat(0x6a726d,'concrete');
 const stamp=paper(768,92);stamp.fillStyle='#192025';stamp.fillRect(0,0,768,92);stamp.fillStyle='#f3dfb2';stamp.font='26px Georgia';
 for(let j=0;j<110;j++){let u=19+6.6*j;stamp.fillRect(u,11,2,j%5===0?28:12);if(j%10===0)stamp.fillText(87+j/5,u-10,74)}
 stamp.fillStyle='#e07b4a';stamp.fillRect(237,0,6,90);
 const tuning=new T.MeshStandardMaterial({map:texture(stamp,4),roughness:.5});
 const devices=[];
 for(let [i,s]of sites.entries()){
 if(s.kind)continue;
 let {x,y,z}=s,h=i===3?1.09:i<4?.96:[.86,.75,.93][i%3];
 let shade=mat([0xa49166,0x79847b,0x915c43,0x8c7848][i%4],"concrete"),body=i<4?mat(0xd2a34a,'concrete'):shade;
 block(x,z,.8,.55,y,y+h+.42);
 for(let a of [-1,1]){
 for(let b of [-1,1]){
 box(x+a*.35,y+h/2,z+b*.21,.054,h,.058,iron);
 box(x+a*.35,y+.048,z+b*.21,.126,.091,.115,dark)
 }
 }
 box(x,y+h*.54,z,.685,h*.81,.416,ink);
 box(x,y+h*.117,z,.768,.071,.522,iron);
 for(let a of [-1,1]){
 box(x,y+h*.54,z+a*.22,.626,h*.73,.024,shade);
 for(let j=0;j<7;j++)box(x,y+h*.27+j*.036,z+a*.244,.446,.013,.028,black,0,.26*a);
 box(x,y+h-.212,z+.247*a,.554,.104,.017,board,a===1?0:Math.PI);
 for(let k of [-1,1])for(let q of [.243,.799])rod(x+k*.286,y+h*q,z+.229*a,x+k*.286,y+h*q,z+.249*a,.014,stud,6)
 }
 box(x,y+h,z,.819,.066,.552,iron);
 box(x,y+h+.04,z,.77,.023,.536,black);
 box(x,y+h+.207,z,.646,.307,.33,body);
 for(let a of [-1,1]){
 box(x+.307*a,y+h+.193,z,.042,.301,.348,ink);
 box(x+.312*a,y+h+.323,z,.053,.041,.358,stud);
 box(x+.341*a,y+h+.19,z,.023,.134,.198,body);
 for(let k=0;k<6;k++)box(x+.354*a,y+h+.19,z+(k-2.5)*.026,.006,.089,.009,black);
 box(x,y+h+.206,z+.167*a,.551,.243,.023,ink);
 box(x,y+h+.279,z+.181*a,.526,.058,.012,tuning,a===1?0:Math.PI);
 for(let j=0;j<21;j++)box(x+(-.244+j*.014)*a,y+h+.169,z+.184*a,.006,.12,.012,grill);
 for(let j=0;j<2;j++){
 const u=x+(.121+j*.096)*a;
 for(let k=0;k<3;k++)rod(u,y+h+.173,z+(.179+.013*k)*a,u,y+h+.173,z+(.193+.013*k)*a,[.047,.042,.038][k],[stud,black,grill][k],22);
 box(u+.007,y+h+.191,z+.22*a,.005,.03,.004,linen,0,0,-.55)
 }
 for(let k of [-1,1])rod(x+.25*a,y+h+.364,z+.132*k,x+.25*a,y+h+.364,z-.132*k,.011,black,9)
 }
 rod(x-.203,y+h+.36,z,x-.203,y+h+.418,z,.031,black);
 rod(x-.203,y+h+.404,z,x-.314,y+h+.91,z+.113,.009,iron,8,.006);
 rod(x-.314,y+h+.91,z+.113,x-.379,y+h+1.195,z+.176,.004,grill,8);
 rod(x,y+h+.353,z,x,y+h+.394,z,.083,black,22);
 rod(x,y+h+.49,z,x,y+h+.516,z,.067,stud,22,.046);
 for(let j=0;j<6;j++){let u=x+.061*Math.cos(j*Math.PI/3),v=z+.061*Math.sin(j*Math.PI/3);rod(u,y+h+.39,v,u,y+h+.49,v,.0045,ink,6)}
 const led=new T.Mesh(new T.CylinderGeometry(.051,.055,.108,24),on);led.position.set(x,y+h+.441,z);scene.add(led);
 const glow=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,opacity:.75,depthWrite:false,blending:T.AdditiveBlending}));
 glow.position.copy(led.position);glow.position.y+=.04;glow.scale.setScalar(.46);scene.add(glow);
 devices.push({glow,led})
 }
 ctx.animate(t=>{for(let {glow}of devices)glow.material.opacity=.59+.22*Math.sin(t*3.86)});
 return taken=>devices.forEach(({led,glow},i)=>{led.material=taken.includes(i)?off:on;glow.visible=!taken.includes(i)})
}
