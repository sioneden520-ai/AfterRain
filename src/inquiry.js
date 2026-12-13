import {altitude} from './relief.js'
const U=125.13,L=69.13
// One question per row. No discovery order or completion of the radio plot is required.
const evidence=[
 ['南岸食堂',-56,392,U,'半张菜单','06.11　食堂采购本','鸡蛋涨了一倍。米不用订了。\n\n蒸饭的水从山上送上来，今天只够蒸两锅。第三锅用了河水，小孩说饭里有海的味道。','bowl'],
 ['栖山留种所',-336,-224,L,'两管水样','06.13　瓶塞上的数字','左瓶　井深 80 米　氯化物 9,700 mg/L\n右瓶　雨水槽　氯化物 12 mg/L\n\n底下压着一张旧地层图。一道新出现的红线横过海岸，穿过了所有浅色的水层。','water'],
 ['引水渠',336,168,L,'停电以前','06.14　值班仪表','04:16　东堤错位，地下水盐度越限。\n04:19　停取地下水，切换到雨水池。\n21:50　雨水池余量 3%。\n23:47　主电网离线。\n\n表针已经锈在红区。','meter'],
 ['长街邮市',-336,0,L,'没有终点站的票','06.14　夜班邮袋','成人票和儿童票都剪去了返程的一角。目的地原先印着江南，后来又套了一行紫色的字。\n\n「换乘负十七层，按家庭编号排队。行李留在街面。」','bill'],
 ['航邮总站',336,392,U,'落地名单','06.15　航站楼离线副本','起飞架次　0\n送至地下换乘厅　18,402 人\n接收回执　18,402 份\n\n有人把八号登机门的牌子翻了个面，背后画的是一部往下的电梯。','case'],
 ['炉前夜校',336,0,L,'床位签','06.15　教室抽屉','《春汛计划 · 家属联》\n林小满　C 区 0417　低温维持\n林远　　C 区 0418　低温维持\n\n纸边有行圆珠笔字。爸，醒了先叫我，我想去看看那棵树。','files'],
 ['旧观象台',56,-392,U,'三十个清晨','2032.04　观测卷纸','恢复地表居住的条件，供水口连续三十日检出可饮用淡水。\n\n全球联席站最后一份通报写着，已有一千七百座城市转入地下维持。此后再没收到外地电报。','radio'],
 ['西岸洗衣场',-336,392,U,'少了一截','2144.01　维修影像','四层旧采样口的下方空了四米七。进水管随地块下沉，探头却还挂在桥底。\n\n端子箱的标记褪了色。能辨认的只有一行小字，干燥时沿用上次有效读数。','camera'],
 ['风向台',336,-224,L,'第零天','2353.06.14　同一时刻','山北水井　氯化物 37 mg/L，连续达标 2,184 天。\n春汛主机　氯化物 9,700 mg/L，连续达标 0 天。\n\n主机最后一次收到新水样的日期，仍是 2026 年 6 月 14 日。','clock']
]
const questions=[
 ['最先让整座城无法维持生活的是什么？',['主电网停摆','淡水系统被海水侵入','粮仓发生火灾'],1,'看采样数据，再对照值班仪表上的时间。'],
 ['最后一班车把居民送去了哪里？',['地下低温安置区','江南的临时港口','机场的撤离航班'],0,'旧票面可能已经作废。去找一份接收回执。'],
 ['地表恢复后，为什么没人回来？',['水源至今没有恢复','所有人选择永久沉睡','断裂的探头一直沿用旧读数'],2,'两个仪表测的是同一座城，为什么只有一个数字从未改变？']
]
const $=id=>document.getElementById(id)
export function inquiry(ctx,saved){
 const {box,rod,mat,sign,T,scene}=ctx,metal=mat(0x454947,'rust'),rust=mat(0xad5629,'rust'),cream=mat(0xdac99f,'concrete')
 const spots=evidence.map(([place,X,Z,h,title,date,msg,key],i)=>{
  let x=X+7,z=Z+8.08
  const label=sign('档  案    /    0'+(i+1),1.35,.27,'#864827','#ffebbb')
  ctx.globalBlock(altitude,x,z,1.62,.92,h,h+1.01)
  for(let a of [-1,1]){
   box(x+a*.69,h+.46,z,.103,.92,.79,metal)
   rod(x+a*.69,h+.89,z+.38,x+a*.69,h+1.96,z+.38,.029,metal)
  }
  box(x,h+.939,z,1.61,.111,.89,rust)
  box(x,h+.995,z,1.51,.021,.82,cream)
  box(x,h+1.79,z+.38,1.35,.27,.11,label,Math.PI)
  box(x,h+.61,z,1.29,.34,.64,metal)
  for(let j of [-.31,.31])box(x+j,h+.62,z-.345,.22,.038,.07,cream)
  ctx.stock.exhibit(key,x+.24,h+1.007,z,Math.PI-.07,1.44)
  ctx.stock.exhibit('bill',x-.439,h+1.007,z,.17,1.02)
  const lamp=new T.Mesh(new T.SphereGeometry(.067,10,6),new T.MeshBasicMaterial({color:0xffbc53}))
  lamp.position.set(x-.69,h+2,z+.38);scene.add(lamp)
  return {x,z,h,place,title,date,msg,lamp}
 })
 ctx.finish()
 const state={found:[],solved:[],done:false,...saved}
 let selected=Math.max(0,spots.findIndex((a,i)=>!state.found.includes(i))),fromMap=false,tracked=-1
 const near=p=>spots.findIndex(a=>Math.abs(p.y+altitude(p.z,p.x)-a.h)<1.3&&Math.hypot(p.x-a.x,p.z-a.z)<2.78)
 function lamps(){spots.forEach((s,i)=>s.lamp.material.color.setHex(state.found.includes(i)?0x6bb2a0:0xffba57))}
 lamps()
 const count=k=>state.found.filter(i=>Math.floor(i/3)===k).length
 function bind({mode,resume,save,person,mapView,tip}){
  const button=(to,text,fn,cls='')=>{let b=document.createElement('button');b.textContent=text;b.className=cls;b.onclick=fn;$(to).appendChild(b)}
  function show(i=selected,back=fromMap){
   selected=i;fromMap=back;mode('case')
   $('proofs').replaceChildren();$('choices').replaceChildren();$('feedback').textContent=''
   $('caseN').textContent='春汛调查　　'+state.found.length+' / 9　 ·　 已核实 '+state.solved.length+' 项'
   for(let j=0;j<9;j++){
    const a=spots[j],got=state.found.includes(j)
    button('proofs',(got?'◆ ':'◇ ')+(j+1)+'　'+a.place+'　'+(got?a.title:a.h===L?'下环':'上环'),()=>show(j),i===j?'chosen':'')
   }
   if(i===9){
    $('caseTitle').textContent='一根悬空的管子';$('caseMeta').textContent='2353.06.14　／　巡检机 07 的调查结论'
    $('caseBody').textContent='地层断裂以后，海水灌进淡水层。撤离的车兜了一圈，又回到这座城的地下。人们准备睡到水重新变甜的那一天。\n\n水已经变甜了。可那根采样管折在半空，三百二十七年来，春汛主机每天读到的都是同一杯咸水。\n\n我把山北的读数发了下去。下面回了一行字。\n\n「新样本已接收。连续达标，第 1 天。」\n\n维持舱里还有多少人活着？别的城市有没有醒来？回执里没写。'
    button('choices','重读第一件物证',()=>show(0));return
   }
   const a=spots[i],k=Math.floor(i/3),got=state.found.includes(i)
   $('caseTitle').textContent=got?a.title:a.place
   $('caseMeta').textContent=(a.h===L?'下环街  69 m':'上环街  125 m')+'　／　'+(got?a.date:'未取证')
   $('caseBody').textContent=got?a.msg:'点击下方按钮直达档案台前，按 E 检查桌上物证。\n\n'+['几处水样之间有什么联系？','这座城市究竟有没有人离开？','为什么春汛一直没有到来？'][k]
   button('choices',got?'返回现场':'直达档案台　·　到达后按 E',()=>{
    tracked=i;person.set(a.x+.95,a.z-1.72,a.h-altitude(a.z-1.72,a.x+.95),Math.atan2(-.95,-1.72),-.24);save();resume();tip(a.place+'　·　按 E 检查档案台',2200)
   })
   if(state.done)button('choices','查看结局',()=>show(9),'solved')
   else if(state.solved.length===3&&state.found.length===9){
    button('choices','把调查结果送往地下',()=>{state.done=true;save();show(9)},'solved')
   }else if(state.solved.includes(k))$('feedback').textContent='此项已核实。继续寻找其他物证。'
   else if(count(k)<3)$('feedback').textContent='同组物证 '+count(k)+' / 3　　集齐后可推断'
   else{
    const [question,answers,right,hint]=questions[k]
    const ask=document.createElement('strong');ask.textContent=question;$('choices').appendChild(ask)
    answers.forEach((answer,j)=>button('choices',answer,()=>{
     if(j!==right){$('feedback').textContent=hint;return}
     if(!state.solved.includes(k))state.solved.push(k)
     save();show(i);if(state.solved.length<3)$('feedback').textContent='证据吻合。再看看其他两组材料。'
    }))
   }
   const next=spots.findIndex((a,j)=>!state.found.includes(j))
   if(got&&next>=0&&(count(k)<3||state.solved.includes(k)))button('choices','下一件未取证　→　'+spots[next].place,()=>show(next),'solved')
  }
  const close=()=>fromMap?mapView():resume()
  $('caseClose').onclick=close
  $('investigate').onclick=()=>show(state.done?9:selected,true)
  return {open:()=>show(state.done?9:selected,false),close,inspect(i){
   if(!state.found.includes(i))state.found.push(i)
   tracked=-1;lamps();save();show(i,false)
  },guide(p){
   let best=40,result=null
   spots.forEach((a,i)=>{
    const d=Math.hypot(p.x-a.x,p.z-a.z)
    if(d<best&&Math.abs(p.y+altitude(p.z,p.x)-a.h)<1.3&&(!state.found.includes(i)||tracked===i&&d<3)){
     best=d;result={...a,d,i}
    }
   })
   return result
  }}
 }
 return {near,state,spots,bind,reset(){state.found=[];state.solved=[];state.done=false;tracked=-1;selected=0;lamps()}}
}
