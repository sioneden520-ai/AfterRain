import {buildCommunity,credits} from './community/index.js'
import {capital,quarters} from './capital.js'
import {quays} from './quays.js'
import {mailDepot} from './mailDepot.js'
import {underground} from './underground.js'
import {northRail} from './metropolis.js'
import {distanceModel} from './distance.js'
import {newspaper} from './press.js'
import {inquiry} from './inquiry.js'
import {rings} from './rings.js'
import {stockroom} from './stock.js'
import {createPrefabs} from './prefabs.js'
import {createDecals} from './decals.js'
import {sunCourts} from './sunCourts.js'
import {southWorks} from './inhabited.js'
import {echoes} from './echoes.js'
import {notes} from './parlor.js'
import {boroughs} from './boroughs.js'
import {spire,stops} from './spire.js'
import {storeys} from './storeys.js'
import {aftermath} from './aftermath.js'
import {groundBirds} from './flock.js'
import {sculpt,altitude} from './relief.js'
import {strata} from './skyline.js'
import {highway} from './highway.js'
import {lantern} from './lantern.js'
import {cover,seasons} from './seasons.js'
import {fractures} from './fractures.js'
import {counters} from './counters.js'
import {groundcover} from './understory.js';
import {erosions} from './erosion.js';
import * as T from 'three';
import {createContext} from './core.js';
import {makeRenderer} from './render.js';
import {makeGround} from './ground.js';
import {makeWild} from './wild.js';
import {buildStreet} from './street.js';
import {buildTowers} from './towers.js';
import {buildPlaces} from './places.js';
import {landmarks} from './landmarks.js';
import {grow} from './nature.js';
import {makeAmbience} from './ambience.js';
import {walker} from './walker.js';
import {recorders,sites} from './archive.js'
import {cityPlan,approach,district} from './atlas.js'
import {exhibits} from './objects.js'
import {outskirts,clipWorld} from './extent.js'
import {north} from './north.js'
import {foundry} from './foundry.js'
import {docks} from './docks.js'
import {oldtown} from './oldtown.js'
import {hills} from './hills.js'
import {homes} from './home.js'
import {traces} from './traces.js'
import {sport} from './sport.js'
import {market} from './market.js'
import {depot} from './depot.js'
import {cinema} from './cinema.js'
import {clocktower} from './clocktower.js'
import {shrine} from './shrine.js'
import {drydock} from './drydock.js'
import {courtyard} from './courtyard.js'
import {villa} from './villa.js'
import {buildSculpt} from './sculpt.js'
import {buildHighPoly} from './highpoly.js'
import {wind} from './wind.js'
import {air} from './air.js'

const $=id=>document.getElementById(id),setText=(id,text)=>{if($(id).textContent!==text)$(id).textContent=text};
const btn=(id,fn)=>$(id).onclick=fn,clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),dist=(p,b)=>Math.hypot(p.x-b.x,p.z-b.z);
const defer=()=>new Promise(ok=>setTimeout(ok,25));
let state='boot',error=false;
function stop(e){
 console.error(e);if(state!=='boot'&&!(e?.message||'').includes('WebGL'))return;
 error=true;document.body.dataset.state='boot';setText('load','画面初始化失败，请用已启用硬件加速的新版 Edge 或 Chrome 打开。\n'+String(e.message||e).slice(0,100))
}
window.addEventListener('error',e=>stop(e.error||e.message));
async function boot(){
 const canvas=$('world'),scene=new T.Scene(),ctx=createContext(scene);
 const gfx=makeRenderer(canvas,ctx),{camera,renderer}=gfx;
 const mobile=matchMedia('(pointer:coarse)').matches,store='linchuan.2353.v1';
 let local=true,loaded;
 try{loaded=JSON.parse(localStorage.getItem(store)||'null')}catch{local=false}
 let conf=Object.assign({hour:0,season:0,weather:0,volume:64,music:23,sense:77,quality:mobile?0:1},loaded?.conf);
 if(![0,1,2].includes(conf.quality))conf.quality=1;
 for(const [key,max] of [['hour',2],['season',3],['weather',2]]){
  if(!Number.isInteger(conf[key])||conf[key]<0||conf[key]>max)conf[key]=0;
 }
 for(let k of Object.keys(conf))if($(k))$(k).value=conf[k];
 gfx.resize(conf.quality);gfx.lighting(conf.hour||0);
 $('progress').style.width='16%';await defer();
 ctx.scraps=[];ctx.stock=stockroom(ctx);ctx.prefabs=createPrefabs(ctx);ctx.decals=createDecals(ctx);ctx.wild=makeWild(ctx);buildTowers(ctx);buildStreet(ctx);
 const loading=async (n,title)=>{ctx.finish();$('progress').style.width=n+'%';setText('load',title);await defer()};
 await loading(29,'正在还原旧城的街道与店铺');
 buildPlaces(ctx);landmarks(ctx);grow(ctx);erosions(ctx);traces(ctx);
 await loading(36,'正在生成长街老城与滨河公园');oldtown(ctx);sport(ctx);
 await loading(44,'正在搭建北辰新区和栖山天文台');north(ctx);hills(ctx);homes(ctx);
 await loading(51,'正在搭建高炉和东岭风电站');foundry(ctx);wind(ctx);
 await loading(58,'正在还原码头与航站楼');docks(ctx);air(ctx);
 await loading(63,'正在铺设河道与荒野');outskirts(ctx);fractures(ctx);groundcover(ctx);
 storeys(ctx);await loading(66,'正在还原老城区与南岸');const tower=spire(ctx);strata(ctx);aftermath(ctx);highway(ctx);southWorks(ctx);sunCourts(ctx);market(ctx);depot(ctx);cinema(ctx);clocktower(ctx);shrine(ctx);drydock(ctx);courtyard(ctx);villa(ctx);const power=lantern(ctx,loaded?.power);counters(ctx);const gallery=exhibits(ctx);
 let taken=[...new Set((loaded?.taken||[]).filter(i=>Number.isInteger(i)&&i>=0&&i<sites.length))],target=loaded?.target??0;
 if(!sites[target]||taken.includes(target))target=sites.findIndex((s,i)=>!taken.includes(i));
 const markSignal=recorders(ctx),mark=list=>{markSignal(list);sites.forEach((s,i)=>s.collected=list.includes(i))};mark(taken);
 await loading(73,'正在还原雨后的光线');
 makeGround(ctx);sculpt(ctx);clipWorld(ctx);cover(ctx);await loading(76,'正在铺设上城区');boroughs(ctx,sites);const lift=rings(ctx,tower);const mystery=inquiry(ctx,loaded?.mystery);
 northRail(ctx);quays(ctx);const addLetters=mailDepot(ctx);ctx.finish();capital(ctx);buildCommunity(ctx);await loading(79,'正在布置街道与庭院');buildSculpt(ctx);buildHighPoly(ctx);await loading(82,'正在整理远景');distanceModel(ctx);underground(ctx,loaded?.dawn);addLetters();ctx.wild.finish();const pages=[...ctx.scraps.map(s=>s.entry),...echoes.map((e,i)=>[sites[i].name,...e]),...notes.map(([title,date,by,...body])=>['北院公寓',title,'2026.'+date,by,body.join('\n\n')])]
 const collected=new Set((loaded?.pages||[]).map(t=>t==='九张反对票'?'九张车票':t).filter(title=>pages.some(e=>e[1]===title)))
 const skies=seasons(ctx,gfx);skies.set(conf.weather,true,conf.season);
 const audio=makeAmbience(ctx),person=walker(ctx,camera,audio),p=person.p;
 groundBirds(ctx,audio);audio.setMusic(conf.music/100);audio.setVolume(conf.volume/100);
 let played=false,t=0,lastDraw=0,lastSave=0,lastHUD=0,lastStamp=performance.now(),saved=loaded?.saved||null;
 let record=-1,highlight=0,returnToMap=false,canLock=false,wasHome=false,intro=0,watch=-1,resetUntil=0,infoTime=0;
 let drag=null,stick=null,analog={x:0,z:0,run:false},qualityChange=false;
 const keys=person.input,mainCount=()=>[0,1,2].filter(i=>taken.includes(i)).length;
 const mode=name=>{state=name;document.body.dataset.state=name;document.body.classList.remove('hidden');person.clear();analog.x=analog.z=0;analog.run=false;drag=stick=null;$('pad').firstElementChild.style.transform='';if(name!=='play'&&document.pointerLockElement)document.exitPointerLock();audio.pause(name==='pause'||name==='home');document.activeElement?.blur()};
 const tip=(text,duration=2700)=>{setText('toast',text);$('toast').style.opacity=1;infoTime=performance.now()+duration};
 function save(){
 if(played&&!lift.active&&person.canSave())saved={x:p.x,y:p.y,z:p.z,yaw:p.yaw,pitch:p.pitch,distance:p.distance};
 try{localStorage.setItem(store,JSON.stringify({saved,conf,mystery:mystery.state,dawn:ctx.dawn.state,pages:[...collected],taken,target,power:power.state}))}catch{local=false}
 }
 function lockMouse(){
 if(mobile||document.pointerLockElement===canvas||!canvas.requestPointerLock)return;
 try{canvas.requestPointerLock()?.catch(()=>{if(state==='play')tip('按住左键拖动，或用方向键环顾')})}catch{}
 }
 function resume(lock=true){
 mode('play');audio.start();audio.pause(false);if(lock)lockMouse();updateHUD()
 }
 credits($('creditRows'))
 btn('showCredits',()=>mode('credits'))
 btn('closeCredits',()=>mode('home'))
 function home(){
 lift.cancel();mode('home');played=false;audio.stopVoice();gfx.lamp.intensity=0;p.light=false;gfx.lighting(0);skies.set(conf.weather,true);
 setText('dateline','2353 年　'+['春','夏','秋','冬'][conf.season]);setText('savehint',saved?'本机进度　 /　 已找回 '+taken.length+' 份记录':local?'第一人称探索　 /　 单人离线':'浏览器未启用本地存档');
 $('start').querySelector('span').textContent=saved?'继续探索':'进入旧城';person.set();
 }
 function start(lock=true){
 if(saved&&[saved.x,saved.y,saved.z,saved.yaw,saved.pitch].every(Number.isFinite)&&Math.abs(saved.x)<570&&saved.z<570&&saved.z> -940&&!ctx.near(saved.x,saved.z).some(b=>b.y1>saved.y+.31&&b.y0<saved.y+1.68&&ctx.touches(b,saved.x,saved.z,.304))){person.set(saved.x,saved.z,saved.y,saved.yaw,saved.pitch);p.distance=saved.distance||0}
 else person.set();
 intro=performance.now()+10500;document.getElementById('era').classList.remove('show');if(!saved){void $('era').offsetWidth;$('era').classList.add('show')}played=true;gfx.lighting(conf.hour);if(conf.hour===2){p.light=true;gfx.lamp.intensity=29;}
 resume(lock);if(saved&&!taken.includes(18)&&dist(p,sites[18])<11)tip('按 M 查看上层步道和四层候车亭',3500);
 if(!local)tip('本次进度仅在当前页面保留',5400)
 }
 function pause(){
 if(!['play','home'].includes(state))return;
 wasHome=state==='home';if(!wasHome)save();
 mode('pause');setText('pauseTitle',wasHome?'探索设置':'暂停探索');setText('resume',wasHome?'返回主菜单':'继续探索');
 $('extra').style.display=wasHome?'none':'flex';resetUntil=0;setText('reset','清除进度')
 }
 const unpause=()=>wasHome?home():resume();
 function available(){
 let i=-1,d=2.98;
 sites.forEach((s,j)=>{if(Math.abs(s.y-p.y)>1.65)return;let q=dist(p,s);if(q<d){i=j;d=q}});
 return i
 }
 function next(){
 target=sites.findIndex((s,i)=>!taken.includes(i))
 }
 function pin(){
 if(target<0)return null;
 if(target===31&&p.y<3.6){
 if(Math.hypot(p.x+252,p.z+252)>16)return {x:-252,z:-242,y:.16};
 return p.x< -244.45?{x:-243.5,z:-245.8,y:.16}:{x:-243.5,z:-255.6,y:3.76}
 }
 if(target===3&&p.y<.85)return {x:-26.45,z:-78,y:.16};
 if(target===3&&p.y<18.45){
 let k=Math.floor(Math.max(0,p.y-.16+.005)/4.62),side=k%2?-1:1;
 return {x:-28+side*1.55,z:-84-side*5.64,y:4.62*(k+1)+.16}
 }
 return sites[target]
 }
 const dirs=['N','NE','E','SE','S','SW','W','NW'];
 for(let j=0;j<21;j++)$('ticks').appendChild(document.createElement('span'));
 function updateHUD(){
 if(p.distance>6||performance.now()>intro-4400)$('era').classList.remove('show');let i=available(),count=mainCount(),hasWon=taken.includes(3);
 let side=power.state.guide,dest=side?power.aim():pin(),s=sites[target],angle=p.yaw*180/Math.PI;
 setText('status',district(p)+'　'+Math.round(altitude(p.z,p.x)+p.y)+' m　'+['春','夏','秋','冬'][conf.season]+'　 ·　 '+(hasWon?'失联 327 年　·　广播已送达':'失联 327 年　 /　 '+count+' / 3')+(p.light?'　◉ 手电':''));
 setText('objective',target<0?'旧城漫游':(target===3?(p.y<18.42?'登上':'前往'):'前往')+s.name);
 setText('clue',target<0?'所有地点和遗留物均已记录':target===3&&p.y>.85&&p.y<18.45?'沿黄色护栏，在平台折返上楼':dist(p,s)<42||target===3?s.hint:'跟随金色标记，按 M 查看路线');
 let action=i>=18?'检查　'+sites[i].title:i>=0?(taken.includes(i)?'重读记录':i===3?(count===3?'启动广播':'还缺 '+(3-count)+' 份记录'):i<3?'调节接收器':'查看档案'):'';
 let usePower=power.here(p);
 if(!side&&p.y>4.1&&p.y+altitude(p.z,p.x)<52&&!(target===3&&Math.abs(p.x+28)<7&&Math.abs(p.z+84)<10)){setText("objective",p.y>24?"四层 · 东线候车亭":p.y>14?"三层 · 空中步道":"二层 · 折返平台");setText("clue",p.y>24?"沿东端黄色扶手下楼，或向西走回第三层。":"三层北端，向西去广播塔，向东上第四层。")}
 const liftStage=lift.near(p);
 if(liftStage!==-1)action='选择楼层　·　'+lift.title(p);
 if(lift.active){action='';setText('status',lift.rideName+'　/　'+Math.round(p.y+altitude(p.z,p.x))+' 米');setText('objective', '前往 '+lift.stops(p)[lift.dest][2]);setText('clue','乘梯时可自由环顾')}
 else if(p.y>28||liftStage!==-1){
 const cur=stops.findIndex(a=>Math.abs(p.y-a[0])<1.6);
 if(cur>=0){setText('objective',stops[cur][1]+' F　'+stops[cur][2]);setText('clue',cur===5?'沿平台环顾全城　·　按住右键变焦　·　东侧乘梯下楼':'从东侧观景电梯前往其他楼层')}
 }else if(p.y>=4.5&&p.y<9.22&&Math.abs(p.x-56*Math.round(p.x/56))>9){setText('objective',p.y>8?'三楼':'二楼');setText('clue',p.y>8?'下楼的楼梯在东侧':'从东侧内梯可以上三楼')}
 if(!lift.active&&p.y>26&&p.y<45&&p.z>=-64.5&&p.z<=7&&Math.abs(p.x)<159){
 const top=p.y>36.6;setText('objective',top?'五层 · 集水廊':p.y>28?'换层梯':'四层 · 水街')
 setText('clue',top?'沿东西两端的连廊向北下楼，回到水街':'西侧旧住区 · 东侧水厂 · 南侧楼梯通往五层')
 }
 const topCity=Math.abs(p.y+altitude(p.z,p.x)-125.13)<6&&p.z>=-428&&Math.abs(p.x)<411
 const precinct=topCity&&quarters.find(([x,z])=>Math.hypot(p.x-x,p.z-z)<84)
 const ring=p.z< -600&&p.y<30?[p.x<0?'北区 · 西市':'北区 · 东埠','北端升降机回天际长廊　·　东西向白线穿过桥下']:p.z< -130&&p.y< -60?['地下北区 · 采光井',ctx.dawn.hint()]:Math.abs(p.x+336)<29&&Math.abs(p.z+392)<29&&p.y+altitude(p.z,p.x)>124?['云汀公馆',p.y+altitude(p.z,p.x)>130?'二楼 · 会员阅览室':'礼宾处在北侧，西侧楼梯通往阅览室']:p.z< -415&&p.y+altitude(p.z,p.x)>120?[p.z< -750?'天际长廊':p.z< -520?'北线总站':'北线高架','北行登长阶　·　南行返回旧观象台　·　M 查看线路']:lift.info(p);if(!lift.active&&ring){setText('objective',ring[0]);setText('clue',ring[1])}
 if(topCity&&!lift.active&&(precinct||!ring||ring[0]==='上环街')){setText('objective','上都 · '+(precinct?precinct[2]:'上城区'));setText('clue','M 查看城区　·　西庭巨像　／　东庭停战线')}
 if(!lift.active&&p.y> -3&&p.y<14){
  const landmark=[[-308,252,'临江苔石老洋楼','穿苔藓石拱廊赏一楼书房，登石阶步出二楼回纹栏杆江景阳台'],[-196,252,'青石渡集市','穿行八角雨亭与手艺摊位，亭旁留有手记'],[-364,252,'临江电车棚','红砖水塔下停着四号有轨电车，轨道旁有手记'],[-364,196,'西桥古钟楼','四面钟停在 16:37，可步入回廊与水池石桥'],[-420,420,'南岸露天影院','露天长椅面朝旧银幕，放映室旁留有字条'],[-476,364,'临江水神庙','穿牌坊入正殿与古戏台，西侧石碑留有水势碑记'],[-308,476,'南岸修船坞','搁浅货轮临川货 07 号与龙门吊，控制牌旁留有记录']].find(([x,z])=>Math.hypot(p.x-x,p.z-z)<25);
  if(landmark){setText('objective',landmark[2]);setText('clue',landmark[3])}
 }
 if(p.depth>.035){setText('status',district(p)+'　 ·　 '+(p.swim?'游泳':'蹚水')+'　 /　 水深 '+p.depth.toFixed(1)+' m');setText('clue',p.swim?'WASD 游泳　·　Shift 加速　·　靠岸后自动站起':'浅水区　·　越往深处走，阻力越大')}
 if(side){setText('objective',power.title());setText('clue',power.clue())}
 if(usePower)action=power.name(usePower);
 const page=findPage();if(page)action='阅读　'+page[1];
 if(!lift.active&&news.near(p))action='翻阅　'+news.title(p)
 const task=ctx.dawn.near(p);if(task)action=task.label
 const trace=mystery.near(p)
 if(trace>=0)action='检查　'+mystery.spots[trace].title
 const hint=lift.active?null:caseUI.guide(p)
 const slip=nearSlip();if(slip>=0)action='阅读　'+notes[slip][0];
 if(action&&$('toast').textContent.startsWith('沿左手边'))infoTime=0;
 if(action!==$('action').dataset.key){$('action').dataset.key=action;$('action').innerHTML=action?'<kbd>'+(mobile?'互动':'E')+'</kbd> '+action:''}
 $('use').style.display=action?'flex':'none';
 setText('nowplaying',playingIndex>=0&&audio.playing()?'▮▏▮  '+sites[playingIndex].name+'　·　V 停止播放':'');
 const nearby=sites.slice(18).filter(a=>!a.collected&&Math.abs(a.y-p.y)<5&&dist(p,a)<16).sort((a,b)=>dist(p,a)-dist(p,b))[0];
 if(nearby&&i<0){
 const d=Math.atan2(nearby.x-p.x,p.z-nearby.z)-p.yaw;
 setText('find','◇  '+nearby.title+'　'+Math.ceil(dist(p,nearby))+' m　'+['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(d*4/Math.PI)%8+8)%8]);
 }else setText('find','');
 const ticks=$('ticks').children;
 for(let j=0;j<21;j++){
 let n=Math.round(angle/9)+j-10,b=ticks[j],minor=n%5!==0;
 b.className=minor?'minor':'';b.style.left=(50+(n*9-angle)*.73)+'%';
 b.textContent=minor?'':dirs[(n/5%8+8)%8]
 }
 if(!lift.active&&p.y> -40&&p.y<29&&dest&&(side?!usePower||usePower!==(power.state.stage===1?2:1):i!==target)){
 const q=new T.Vector3(dest.x,dest.y+altitude(dest.z,dest.x)+2.42,dest.z).project(camera);
 const delta=Math.atan2(dest.x-p.x,p.z-dest.z)-p.yaw,dx=Math.sin(delta),back=Math.cos(delta)<0;
 let x=back?(dx>0?1:-1):q.x,y=back||Math.abs(q.x)>1?0:q.y;
 const b=$('beacon');b.style.display='flex';b.style.left=clamp(50+50*x,5,95)+'%';b.style.top=clamp(50-y*50,18,80)+'%';
 b.className=x<-.9?'left':x>.9?'right':'';
 setText('range',Math.round(Math.hypot(dest.x-p.x,dest.y+altitude(dest.z,dest.x)-p.y-altitude(p.z,p.x),dest.z-p.z))+' m')
 }else $('beacon').style.display='none';
 const time=performance.now();if(hint){setText('objective','物证 '+(hint.i+1)+' / 9　·　'+hint.place);setText('clue',trace>=0?'按 E 检查档案台':'跟随金色标记寻找档案台　·　K 调查板');const b=$('beacon');b.style.display=trace>=0?'none':'flex';if(trace<0){const q=new T.Vector3(hint.x,hint.h+2.35,hint.z).project(camera),a=Math.atan2(hint.x-p.x,p.z-hint.z)-p.yaw,x=Math.cos(a)<0?(Math.sin(a)>0?1:-1):q.x;b.style.left=clamp(50+50*x,8,92)+'%';b.style.top=clamp(Math.abs(x)>.93?50:50-q.y*50,19,78)+'%';b.className=x<-.9?'left':x>.9?'right':'';setText('range','物证 '+Math.ceil(hint.d)+' m')}}else if(p.y>18.46&&target===3&&!side&&!ring){setText("objective","启动塔顶广播");setText("clue","接收器就在观景平台的东侧。")}$('keys').style.opacity=+(time<intro);$('tiny').style.opacity=+(time>=intro);if(time>infoTime)$('toast').style.opacity='0'
 }
 let tabs=[0,18],playingIndex=-1;
 const mapDraw=cityPlan(ctx,p,i=>{highlight=i;drawMap(2)});
 function mapView(){if(lift.active)return;
 mode('map');highlight=target<0?0:target;audio.sfx('map');drawMap(1)
 }
 function drawMap(how=0){
 const entries=$('locations'),s=sites[highlight],isItem=!!s.kind;
 tabs[+isItem]=highlight;
 const kept=taken.filter(i=>i>=18).length;
 setText('guide',power.state.guide?'取消灯箱追踪':'追踪街灯');setText('region','现处　/　'+(lift.info(p)?.[0]||district(p)));setText('stations','地点  '+(taken.length-kept)+' / 18');setText('objects','遗留物  '+kept+' / '+(sites.length-18));
 $('stations').className=isItem?'':'active';$('objects').className=isItem?'active':'';
 const offset=entries.scrollTop;
 entries.replaceChildren();
 let current;
 sites.forEach((s,i)=>{
 if(!!s.kind!==isItem)return;
 let b=document.createElement('button');b.innerHTML='<span>'+String(i+(isItem?-17:1)).padStart(2,'0')+'　'+(isItem?s.title:s.name)+'</span><span>'+(taken.includes(i)?'已记录':i===3&&mainCount()<3?'待解锁':Math.round(dist(p,s))+' m')+'</span>';
 b.className=highlight===i?'active':'';if(i===highlight)current=b;
 b.onclick=()=>{highlight=i;drawMap(2)};entries.appendChild(b)
 });
 entries.scrollTop=offset;
 if(current){
 const y=current.getBoundingClientRect().top-entries.getBoundingClientRect().top;
 if(y<0||y+current.offsetHeight>entries.clientHeight)entries.scrollTop+=y-entries.clientHeight*.35
 }
 setText('details',s.name+'　·　'+Math.round(dist(p,s))+' m');
 setText('selection',s.hint);setText('track',taken.includes(highlight)?isItem?'查看实物':'重读记录':'追踪地点');
 mapDraw(taken,highlight,how)
 }
 btn('objects',()=>{highlight=tabs[1];drawMap(2)});btn('stations',()=>{highlight=tabs[0];drawMap(1)});
 function travel(){power.state.guide=false;
 const i=highlight,s=sites[i],at=approach(ctx,i);
 person.set(...at);if(!taken.includes(i))target=i;else if(target===i)next();
 save();resume();tip(s.name+'　·　'+s.hint,4500)
 }
 btn('travel',travel);
 function choose(){power.state.guide=false;
 if(taken.includes(highlight)){read(highlight,true);return}
 target=highlight;save();resume();tip('已标记　'+sites[target].name)
 }
 const silence=()=>{audio.stopVoice();playingIndex=-1;setText('nowplaying','')};
 const playback=i=>{playingIndex=i;audio.voice(i)};
 btn('nowplaying',silence);
 function read(i,fromMap=false){
 record=i;returnToMap=fromMap;
 $('envelope').hidden=false;setText('envelope',collected.has(echoes[i][0])?'重读夹页':'翻看夹页')
 $('envelope').onclick=()=>openPage(pages[ctx.scraps.length+i],null,()=>read(i,fromMap));$('slipNav').hidden=true;
 if(!taken.includes(i)){
 taken.push(i);if(target===i||i===3||mainCount()===3&&i<3)next();
 mark(taken);save()
 }
 let a=sites[i];mode('log');audio.tuneNoise(-1);
 $('log').classList.toggle('object',!!a.kind);
 if(a.kind)gallery.open(a);
 $('speak').style.display=a.kind?'none':'flex';setText('logname',a.name+'　/　'+a.tag);setText('heading',a.title);setText('stamp',a.date+(a.freq?'　　FM '+a.freq+' MHz':''));
 setText('entry',a.text);
 setText('complete',a.kind?'遗留物　 /　 '+taken.filter(n=>n>=18).length+' / '+(sites.length-18):i===3?'广播完成　 ·　 已探索 '+taken.filter(n=>n<18).length+' / 18　 ·　 行进 '+Math.round(p.distance)+' m':i>=4?'城市档案　 /　 '+taken.filter(n=>n<18).length+' / 18':'电波记录　 /　 '+mainCount()+' / 3'+(mainCount()===3&&!taken.includes(3)?'　　前往塔顶启动广播':''));
 setText('dismiss',fromMap?'返回地图':a.kind?'放回原处':i===3?'继续自由探索':'收起记录')
 }
 function dismiss(){if(backToItem){let f=backToItem;backToItem=null;f();return}$('slipNav').hidden=true;if(returnToMap){mode('map');drawMap()}else{resume();if(target>=0&&target!==record)tip('正在追踪　'+sites[target].name,1600)}}
 btn('speak',()=>{if(audio.playing())silence();else playback(record)});
 function elevator(){
 if(lift.active)return;
 const at=lift.near(p);if(at===-1)return;
 const stops=lift.stops(p);setText('liftLabel',lift.title(p));setText('liftKind',lift.title(p)==='天衡大厦'?'临川　 /　 东侧观景电梯':'临川　 /　 环街升降机');mode('lift');$('stops').replaceChildren();
 for(let i=stops.length-1;i>=0;i--){
  const [h,n,label]=stops[i],b=document.createElement('button');
  b.innerHTML='<span>'+n+' F　'+label+'</span><span>'+(at===i?'当前层':Math.round(h)+' m')+'</span>';b.disabled=at===i;b.onclick=()=>ride(i);$('stops').appendChild(b)
 }
 }
 function ride(i){
 if(!lift.go(p,i))return;
 p.yaw=lift.rideName==='天衡大厦'?1.57:0;p.pitch=-.13;audio.sfx('light');power.state.guide=false;resume()
 }
 btn('unlift',()=>resume());
 btn('tower',()=>{person.set(100,-84,.16,-1.57,.14);power.state.guide=false;save();elevator()});
 function visitRing(x,z,h,yaw,text,pitch=-.052){
  person.set(x,z,h-ctx.altitude(z,x),yaw,pitch);power.state.guide=false;save();resume();tip(text,3200)
 }
 btn('clubStop',()=>visitRing(-336,-387,125.13,0,'云汀公馆　·　左侧红毯楼梯通往会员阅览室'))
 btn('tubeStop',()=>visitRing(0,-14,-66,0,'中央站　·　向北下楼前往地下城'))
 btn('quayStop',()=>visitRing(-152,-815,43.2,Math.PI,'西市　·　两侧商铺可入内，向北回升降机'))
 btn('wharfStop',()=>visitRing(174,-815,43.2,Math.PI,'东埠　·　货运车场，向北回升降机'))
 btn('dawnStop',()=>visitRing(0,-134,-84,0,'春汛取样站　·　绕过档案台，穿过两侧门洞'))
 btn('deepStop',()=>visitRing(0,-67,-84,0,'十七层　·　安置区'))
 btn('pressStop',()=>visitRing(-321,11.44,125.13,Math.PI,'印刷街　·　按 E 翻阅《临川晚报》'))
 btn('gateStop',()=>visitRing(56,-537,125.13,0,'北线总站　·　沿中轴向北，经长阶到达天际长廊'))
 btn('ridgeStop',()=>visitRing(56,-837,149.13,Math.PI,'天际长廊　·　南望临川'))
 btn('rainStop',()=>{let [x,z,h,yaw]=ctx.rainStop;visitRing(x,z,h,yaw,'集雨池　·　按 R 切换天气，雨天可见进水')})
 btn('tramStop',()=>visitRing(336+20.9-4.43,6.8,125.13,Math.PI,'老电车库　·　沿台阶登车'))
 btn('arcadeStop',()=>{let [x,z,d,k,s]=ctx.arcades[0];visitRing(x,z,125.13,d?s>0?Math.PI:0:s*Math.PI/2,'云间照相馆　·　上环街')})
 btn('highcity',()=>visitRing(-219,103,125.13,0,'上都　·　向北穿过巨像，向南抵达白石大道',.26))
 btn('remnant',()=>visitRing(-219,103,125.13,0,'沉默巨像　·　从两膝之间穿过',.26))
 btn('armistice',()=>visitRing(253,82,125.13,-.14,'停战广场　·　旧车队与折翼巡逻机'))
 btn('senate',()=>visitRing(-79,-162,125.13,0,'市民礼堂　·　沿石阶进入登记大厅',.13))
 btn('avenue',()=>visitRing(0,184,125.13,-Math.PI/2,'白石大道　·　西行前往巨像，东行前往停战广场',.06))
 btn('orrery',()=>visitRing(212,-155,125.13,0,'天球馆　·　穹顶遗址',.21))
 btn('courtyard',()=>{
  power.state.guide=false;person.set(26.63,10.23,.16,-2.62,-.146);save();resume();tip('青禾巷　·　照相馆北墙　　G 换季　R 切换天气　T 切换时段',4300)
 })
 btn('street4',()=>{person.set(53.6,-53.6,27.72,-1.57,-.06);power.state.guide=false;save();resume();tip('四层 · 水街　　向西是住区，两端楼梯通往集水廊',4200)});
 btn('roof',()=>{person.set(81,-68.49,237.13,Math.PI,-.655);power.state.guide=false;save();resume();tip('天衡大厦　·　屋顶观景台　　东侧可乘梯下楼',3600)});
 btn('store',()=>{person.set(15,44.48,.16,1.57,.13);power.state.guide=false;save();resume();tip('照相馆南侧　·　上二楼后沿东侧楼梯继续向上',4800)});
 btn('marketStop',()=>{person.set(-196,274,.16,0,.12);power.state.guide=false;save();resume();tip('青石渡集市　·　南北牌坊、八角雨亭与手艺摊位，按 E 阅读亭旁手记',4800)});
 btn('depotStop',()=>{person.set(-362,276,.16,-.08,.18);power.state.guide=false;save();resume();tip('临江电车棚　·　27 米八角水塔与四号有轨电车，轨道旁留有手记',4800)});
 btn('clockStop',()=>{person.set(-364,218,.16,0,.24);power.state.guide=false;save();resume();tip('西桥古钟楼　·　穿过拱门步入水池石桥与回廊，钟停在 16:37',4800)});
 btn('cinemaStop',()=>{person.set(-420,427.2,.16,0,.14);power.state.guide=false;save();resume();tip('南岸露天影院　·　露天银幕与老放映室，可绕行南侧售票处找字条',4800)});
 btn('shrineStop',()=>{person.set(-453,364,.16,-Math.PI*.5,.12);power.state.guide=false;save();resume();tip('临江水神庙　·　穿过东牌坊步入水神正殿与古戏台，西侧石碑可阅读',4800)});
 btn('drydockStop',()=>{person.set(-302,454,.16,Math.PI,.14);power.state.guide=false;save();resume();tip('南岸修船坞　·　搁浅的临川货 07 号与 15 米龙门吊，轨道旁留有调度志',4800)});
 btn('villaStop',()=>{person.set(-308,270,.16,0,.08);power.state.guide=false;save();resume();tip('临江苔石老洋楼　·　步入一楼苔石拱廊与书房，登西侧石梯可出二楼回纹石栏杆江景阳台',5400)});
 btn('courtyardHome',()=>{person.set(-196,214,.16,0,.06);power.state.guide=false;save();resume();tip('桂花苑老小区　·　步入 1 单元即可走进 101 / 102 与二楼 201 / 202 四户人家',5400)});
 btn('northHome',()=>{person.set(-252.6,-237,.16,-.08,.06);power.state.guide=false;save();resume();tip('北院公寓　·　走入居民楼可上二楼参观住户客厅卧室，楼下公告栏可按 E 阅读',5400)});
 let backToItem=null
 function remember(entry){if(!collected.has(entry[1])){collected.add(entry[1]);save()}}
 function findPage(){
  let best=null,score=3.35
  for(const s of ctx.scraps){
   let dx=p.x-s.x,dz=p.z-s.z,dy=p.y+1.5-s.y,d=Math.hypot(dx,dz)
   if(Math.abs(dy)>1.24||d>3.1||dx*Math.sin(s.a)+dz*Math.cos(s.a)<.01)continue
   const aim=(dz*Math.cos(p.yaw)-dx*Math.sin(p.yaw))/Math.max(.01,d)
   if(aim<.58&&d>.7)continue
   let q=d+1-aim
   if(q<score){score=q;best=s.entry}
  }
  return best
 }
 function openPage(entry,list=null,back=null){
  backToItem=back;record=-3;mode('log');remember(entry)
  $('log').classList.remove('object');$('speak').style.display='none';$('envelope').hidden=true
  const [place,title,date,who,msg]=entry
  setText('logname',place+'　／　'+who);setText('heading',title);setText('stamp',date);setText('entry',msg)
  setText('dismiss',back?'翻回正面':returnToMap?'返回地图':'收起')
  const nav=$('slipNav');nav.hidden=!list||list.length<2
  if(list){
   const i=list.indexOf(entry)
   setText('complete','留言簿　　'+(i+1)+' / '+list.length+'　　 ←　→ 翻页')
   nav.firstElementChild.onclick=()=>openPage(list[(i+list.length-1)%list.length],list)
   nav.lastElementChild.onclick=()=>openPage(list[(i+1)%list.length],list)
  }else setText('complete','已抄入留言簿　 ·　 J 回看')
 }
 function journal(){
  if(lift.active)return
  let list=Array.from(collected,title=>pages.find(e=>e[1]===title)).filter(Boolean)
  returnToMap=state==='map'
  if(!list.length){if(returnToMap)setText('selection','还没抄到留言。去四层水街看门旁的纸页，或翻看档案夹页。');else tip('四层水街门边有纸页，旧档案和遗物也能翻看夹页。',4000);return}
  openPage(list.at(-1),list)
 }
 btn('journal',journal)
 function nearSlip(){
  if(p.y>1.3||p.x<-259.6||p.x>-255.2||p.z< -246.9||p.z> -244.62||Math.cos(p.yaw)<.53)return -1;
  const hit=p.x+(p.z+246.876)*Math.tan(p.yaw)
  return hit< -259.14||hit> -255.73?-1:Math.max(0,Math.min(6,Math.round((hit+258.85)/.48)))
 }
 function slipRead(index){
  remember(pages[ctx.scraps.length+echoes.length+index]);$('envelope').hidden=true;
 record=-2;returnToMap=false;mode('log');$('log').classList.remove('object')
  const [title,date,who,...body]=notes[index];setText('logname','北院公寓　／　住户公告');setText('heading',title);setText('stamp','2026.'+date+'　　'+who)
  setText('entry',body.join('\n\n'));setText('complete','公告栏　　'+(index+1)+' / 7');setText('dismiss','放回原处')
  $('speak').style.display='none'
  const nav=$('slipNav');nav.hidden=false;nav.firstElementChild.onclick=()=>slipRead((index+6)%7);nav.lastElementChild.onclick=()=>slipRead((index+1)%7)
 }
 const news=newspaper(ctx,mode,resume)
 const caseUI=mystery.bind({mode,resume,save,person,mapView,tip});
 function interact(){
 if(lift.active)return;const clue=mystery.near(p);if(clue>=0){caseUI.inspect(clue);return}
 const task=ctx.dawn.near(p);if(task){ctx.dawn.use(task,tip);save();updateHUD();return}
 if(news.near(p)){news.open(p);return}
 const slip=nearSlip();if(slip>=0){slipRead(slip);return}
 if(lift.active)return;
 const page=findPage();if(page){returnToMap=false;openPage(page);return}
 if(lift.near(p)!==-1){elevator();return}
 const nearPower=power.here(p);if(nearPower){power.act(nearPower,tip,audio);save();updateHUD();return}
 let i=available();if(i<0){if(target>=0)tip(sites[target].hint);return}
 if(taken.includes(i)||i>=4){read(i);return}
 if(i===3&&mainCount()<3){tip('先收齐温室、图书馆和车站的记录');return}
 if(i===3){read(i);return}silence();
 mode('radio');record=i;canLock=false;setText('frequencyName',sites[i].name+'　 /　 接收器 0'+(i+1));
 $('dial').value=[972,943,1045][i];tune()
 }
 const dial=$('dial');
 function tune(){
 const f=+dial.value/10,a=sites[record];if(!a)return;
 const error=Math.abs(a.freq-f),good=error<.251;
 audio.tuneNoise(Math.min(1,error*.21));
 if(good&&!canLock)audio.sfx('light');
 canLock=good;$('lock').disabled=!good;setText('mhz',f.toFixed(1));setText('match',good?'信号稳定　·　E 接收':(f<a.freq?'向右调高 →':'← 向左调低')+'　'+Math.round(100*Math.exp(-error*.35))+'%');
 }
 function wave(){
 let d=$('wave').getContext('2d'),err=Math.min(1,Math.abs(sites[record].freq-dial.value/10)*.22),phase=performance.now()*.0022;
 d.clearRect(0,0,900,138);d.fillStyle='#101e1c';d.fillRect(0,0,900,138);
 d.fillStyle='#31443b';for(let i=0;i<900;i+=15)d.fillRect(i,0,1,i%75===0?138:12);
 d.strokeStyle=canLock?'#abdfbd':'#e6c286';d.lineWidth=2.8;d.beginPath();
 for(let j=0;j<900;j+=2){
 let u=j*.072+phase,y=Math.sin(u)*(.58+.21*Math.sin(u*.32))*(1-err)+(Math.sin(17.2*u)*.52+Math.sin(u*2.7)*.4+Math.sin(u*3.1)*.14)*err;
 d.lineTo(j,69+y*52)
 }d.stroke()
 }
 function nudge(n){dial.value=+dial.value+n;tune()}
 function accept(){if(canLock)read(record)}
 dial.oninput=tune;$('radio').onwheel=e=>{e.preventDefault();nudge(e.deltaY<0?2:-2)};
 function setHour(i){
   conf.hour=i;$('hour').value=i;save();
   if(played){gfx.lighting(i);qualityChange=true;if(i===2&&!p.light){p.light=true;gfx.lamp.intensity=29}else if(i!==2){p.light=false;gfx.lamp.intensity=0}}
   tip(['清晨','黄昏','月夜　·　F 切换手电'][i],1400)
 }
 const forecasts=[['春晴','绵雨','晨雾'],['烈日','骤雨','雷雨'],['秋阳','冷雨','风雾'],['雪后初晴','静雪','风雪']];
 function listWeather(){$('weather').replaceChildren(...forecasts[conf.season].map((s,i)=>new Option(s,i)));$('weather').value=conf.weather}
 listWeather();
 const forecast=i=>{conf.weather=i;$('weather').value=i;skies.set(i,true,conf.season);qualityChange=true;save();tip(['春','夏','秋','冬'][conf.season]+'　·　'+forecasts[conf.season][i],1900)};
 function season(i){conf.season=i;$('season').value=i;listWeather();forecast([1,0,2,1][i])}
 $('season').onchange=e=>season(+e.target.value);
 function guide(){power.state.guide=!power.state.guide;save();tip(power.state.guide?power.clue():'继续追踪城市档案',3500)}
 btn('guide',()=>{resume();guide()});
 btn('upper',()=>{power.state.guide=false;person.set(-4.6,29.9,0,0,.24);save();resume();tip('沿黄扶手上楼，到第三层后向北走。',4400)});
 btn('east',()=>{power.state.guide=false;person.set(56,-46,27.72,Math.PI,-.12);save();resume();tip('四层 · 东线候车亭　　西面通往广播塔',4400)});
 $('weather').onchange=e=>forecast(+e.target.value);
 $('hour').onchange=e=>setHour(+e.target.value);
 function light(){p.light=!p.light;gfx.lamp.intensity=p.light?36:0;audio.sfx('light');tip(p.light?'手电已打开':'手电已关闭',1100)}
 function full(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>tip('可按 F11 切换全屏'))}
 btn('fullscreen',full);btn('togglefull',full);btn('start',()=>start());btn('options',pause);btn('resume',unpause);
 btn('menu',()=>{save();home()});btn('return',()=>{lift.cancel();person.set();save();resume();tip('已回到温室外的街道，记录已保留')});
 btn('reset',()=>{if(performance.now()>resetUntil){setText('reset','确认清除？');resetUntil=performance.now()+4800;return}
 Object.assign(power.state,{stage:0,guide:false,on:false});taken=[];mystery.reset();ctx.dawn.state.step=0;collected.clear();target=0;mark(taken);p.distance=0;person.set();played=false;saved=null;save();home()});
 btn('unmap',()=>resume());btn('track',choose);btn('lock',accept);btn('abort',()=>{audio.tuneNoise(-1);resume()});btn('dismiss',dismiss);
 btn('hop',()=>{if(!lift.active)person.jump()});btn('use',interact);btn('openmenu',pause);btn('torch',light);btn('openmap',mapView);
 $('music').oninput=e=>{conf.music=+e.target.value;audio.setMusic(conf.music/100);save()};
 $('volume').oninput=e=>{conf.volume=+e.target.value;audio.setVolume(conf.volume/100);save()};
 $('sense').oninput=e=>{conf.sense=+e.target.value;save()};
 $('quality').onchange=e=>{conf.quality=+e.target.value;gfx.resize(conf.quality);qualityChange=true;save()};
 function keyboard(e){
 let k=e.code;if(e.ctrlKey||e.altKey||e.metaKey)return;
 if(state==='boot')return;
 if(state==='credits'){if(k==='Escape'||k==='Enter')mode('home');return}
 if(state==='radio'){
 const away=['KeyD','ArrowRight'].includes(k)?1:['KeyA','ArrowLeft'].includes(k)?-1:0;
 if(away){e.preventDefault();nudge(away*(e.shiftKey?5:2));return}
 }
 if(e.repeat)return;if(k==='KeyV'&&state!=='play')silence();
 const enter=k==='Enter'||k==='KeyE',esc=k==='Escape'||k==='KeyP';
 if(state==='news'){if(enter||esc)resume();return}
 if(state==='case'){if(esc||k==='KeyK')caseUI.close();return}
 if(k==='KeyK'&&state==='play'&&!lift.active){caseUI.open();return}
 if(k==='KeyJ'&&(state==='map'||state==='play')){journal();return}
 if(state==='log'&&!$('slipNav').hidden&&['ArrowLeft','ArrowRight'].includes(k)){e.preventDefault();$('slipNav')[k==='ArrowLeft'?'firstElementChild':'lastElementChild'].onclick();return}
 if(state==='log'&&k==='KeyJ'&&record===-3){dismiss();return}
 if(state==='home'){if(k==='Enter'){e.preventDefault();start()}return}
 if(state==='lift'){if(esc||enter)resume();else if(/^Digit[1-6]$/.test(k))ride(+k.slice(-1)-1);return}
 if(state==='map'){if(esc||k==='KeyM')resume();else if(enter){e.preventDefault();choose()}return}
 if(state==='radio'){if(esc){audio.tuneNoise(-1);resume()}else if(enter){e.preventDefault();accept()}return}
 if(state==='log'){if(esc||enter){e.preventDefault();dismiss()}return}
 if(state==='pause'){if(esc)unpause();return}
 if(state!=='play')return;
 keys.add(k);
 if(esc)pause();
 if(k==='KeyV')silence();if(k==='KeyH')document.body.classList.toggle('hidden');
 if(k==='KeyG')season((conf.season+1)%4);if(k==='KeyL')guide();if(k==='KeyR')forecast((conf.weather+1)%3);if(k==='KeyF')light();if(k==='KeyT')setHour((conf.hour+1)%3);
 if(lift.active)return;
 if(k==='Space'){e.preventDefault();person.jump()}
 if(k==='KeyM')mapView();
 if(k==='KeyE')interact()
 }
 addEventListener('keydown',keyboard);addEventListener('keyup',e=>keys.delete(e.code));
 addEventListener('contextmenu',e=>e.preventDefault());
 document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&state==='play')pause()});
 canvas.addEventListener('pointerdown',e=>{
 if(state!=='play')return;
 if(e.button===2){p.zoom=true;return}
 if(!document.pointerLockElement){
 drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);
 if(e.pointerType==='mouse')lockMouse()
 }});
 document.addEventListener('mousemove',e=>{
 if(state!=='play'||!document.pointerLockElement)return;
 const k=.000027*conf.sense;
 if(Math.abs(e.movementX)<700&&Math.abs(e.movementY)<700)person.turn(e.movementX*k,e.movementY*k)
 });
 const pad=$('pad');
 pad.onpointerdown=e=>{stick=e.pointerId;pad.setPointerCapture(stick);pointer(e)};
 function pointer(e){
 if(state!=='play')return;
 if(stick===e.pointerId){
 let b=pad.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,d=Math.hypot(x,y),f=1/Math.max(41,d);
 analog={x:x*f,z:-y*f,run:d>54};pad.firstElementChild.style.transform='translate('+x*f*37+'px,'+y*f*37+'px)';return
 }
 if(!drag||drag.id!==e.pointerId||document.pointerLockElement)return;
 const m=conf.sense*(mobile?.000066:.000034);
 person.turn((e.clientX-drag.x)*m,(e.clientY-drag.y)*m);drag.x=e.clientX;drag.y=e.clientY
 }
 addEventListener('pointermove',pointer);
 for(let type of ['pointerup','pointercancel'])addEventListener(type,e=>{if(e.button===2)p.zoom=false;if(drag?.id===e.pointerId)drag=null;if(stick===e.pointerId){stick=null;analog={x:0,z:0,run:false};pad.firstElementChild.style.transform=''}});
 addEventListener('blur',()=>{if(state==='play')pause()});addEventListener('pagehide',save);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){save();audio.pause(true);if(state==='play')pause()}else if(!['home','pause'].includes(state))audio.pause(false)});
 addEventListener('resize',()=>{gfx.resize(conf.quality);qualityChange=true});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();save();stop(Error('WebGL 设备重置。请刷新以继续上一次探索。'))});
 function draw(dt){
 t+=dt;
 if(state==='play'){
 if(lift.active){
 const arrived=lift.move(dt,person);
 if(arrived!=null){audio.sfx('light');p.yaw=lift.title(p)==='天衡大厦'?-1.57:lift.title(p)==='集水廊'&&arrived===0?-1.57:0;p.pitch=-.09;person.sync(0);person.clear();save();tip(lift.title(p)+'　·　'+lift.stops(p)[arrived][2],2300)}
 }else{person.move(dt,analog);lift.move(0,person)}
 }
 else if(state==='home'){
 camera.position.set(1.86+.23*Math.sin(.124*t),1.585,45.84);
 camera.rotation.set(.070+.006*Math.sin(t*.16),.054+.024*Math.sin(t*.123),0,'YXZ')
 }
 for(let fn of ctx.cbs)fn(t,dt,camera);
 if(camera.position.y< -43){
  gfx.sun.intensity=.03;gfx.hemi.intensity=conf.hour===2?.62:1.04
  scene.fog.color.set(0x19282b);scene.fog.density=.016
  ctx.weatherState.value.set(0,0)
 }
 if(lift.active)setText('shaft','环城线　／　换乘井　　 '+Math.round(camera.position.y-1.6)+' m')
 $('shaft').style.opacity=lift.active&&camera.position.y<1.53&&camera.position.y> -64.1?'1':'0'
 gfx.draw(t)
 }
 $('progress').style.width='86%';setText('load','正在唤醒巡检机');await defer();
 person.set();draw(.01);$('progress').style.width='100%';await defer();
 if(error)return;
 home();
 let frames=0,frameTime=0,fps=0,smoothDt=1/60;
 function frame(now){
 if(error)return;
 requestAnimationFrame(frame);
 let gap=now-lastDraw;
 let elapsed=Math.min(.05,Math.max(0,(now-lastStamp)/1000));
 lastStamp=now;
 smoothDt=elapsed<.04?smoothDt*.35+elapsed*.65:elapsed;
 if(state==='radio')wave();
 if(state==='log')setText('speak',audio.playing()?'停止播放':'试听模拟环境声');
 if(state==='pause'&&resetUntil&&now>resetUntil){setText('reset','清除进度');resetUntil=0}
 if(document.hidden)return;
 if(!qualityChange&&state!=='play'&&(state!=='home'||gap<40))return;
 qualityChange=false;
 draw(state==='play'?smoothDt:Math.min(.08,gap/1000));lastDraw=now;
 if(state==='play'){
 if(now-lastHUD>27){updateHUD();lastHUD=now}
 if(now-lastSave>3800){save();lastSave=now}
 frames++;if(now-frameTime>1000){fps=Math.round(frames*1000/(now-frameTime));frames=0;frameTime=now}
 }
 }
 requestAnimationFrame(frame);
 if(__QA__)window.qa={mystery,caseUI,lift,ride,power,skies,forecast,setHour,season,play:()=>start(false),ctx,person,audio,sites,draw,approach:i=>approach(ctx,i),travel,mapView,read,select:i=>{highlight=i;drawMap(2)},save,interact,available,accept,dismiss,tune,resume,updateHUD,stats:()=>({state,p:{...p},taken,target,count:ctx.blocks.length,fps,frame:{...renderer.info.render},mem:{...renderer.info.memory}})}
}
boot().catch(stop)

