import {seed} from './core.js'
import {leaf} from './writing.js'
export function upperCity(ctx,{rail,stairs,slab,label}){
 const {T,box:b,rod:r,mat,block,wild,sign}=ctx,R=seed(4392),L=27.72,H=36.96,PI=Math.PI
 const stone=mat(0x958f80,'concrete'),soot=mat(0x484a44,'concrete'),chalk=mat(0xcac1ab,'concrete'),iron=mat(0x58473d,'rust'),rust=mat(0xa34b2a,'rust'),jade=mat(0x336059,'rust'),oak=mat(0x865838,'wood'),gold=mat(0xd59d4e,'rust'),tin=mat(0x797e77,'rust'),dark=mat(0x456368,'glass'),blue=mat(0x475f69,'rust')
 const K=(x,y,z,w,h,d,m)=>{b(x,y+h/2,z,w,h,d,m);block(x,z,w,d,y,y+h)}
 const mast=(x,y,z,h,a,m,n=12)=>{r(x,y,z,x,y+h,z,a,m,n);block(x,z,2*a,2*a,y,y+h)}
 function panel(x,y,z,w,h,title,color='#35504d',angle=0){
 b(x,y,z,w,h,.082,sign(title,w,h,color,'#ecdfba'),angle)
 }
 function note(x,y,z,place,title,date,who,msg,angle=0){
 leaf(ctx,x,y,z,angle,[place,title,date,who,msg],.55)
 }
 function beam(x,y,z,X,Y,Z,d,m){r(x,y,z,X,Y,Z,d,m,6)}
 // A municipal gallery supported by transverse ribs, pipe saddles and expansion joints.
 for(let i=-11;i<11;i++){
  const x=i*14+7
  slab(x,-56.5,14,15,L,i%4?stone:mat(0x807d72,'concrete'),1.12)
  b(x,L-1.6,-56.5,1.31,1.22,15.2,soot)
  for(let z of [-63.7,-49.3]){
   b(x,L-1.68,z,14,1.57,.61,stone)
   for(let j=0;j<4;j++)beam(x-7+j*3.5,L-2.67,z,x-3.5+j*3.5,L-.61,z,.188,iron)
   b(x,L-2.6,z,14,.25,.52,iron)
  }
  for(let j=0;j<4;j++)if((j+i)%7!==0)b(x-5.4+j*3.5,L+.016,-55.04,2.7,.032,.104,i%3?chalk:gold)
  for(let n=0;n<3;n++){
   let u=x+n*4.54-4.54
   b(u,L+.009,-50.75,4.46,.026,.55,iron)
   for(let j=0;j<16;j++)b(u+j*.274-2.067,L+.029,-50.75,.11,.023,.47,soot)
  }
  for(let j=0;j<23;j++){
   let u=x+13*(R()-.5),z=-50.16-R()*.24,w=.04+R()*.38
   b(u,L+.18*w,z,w,.43*w,w*.64,j%2?stone:iron,R()*3,.23,R()*.5)
  }
  if(i%3===0&&Math.abs(x)>14){
   let u=x+2
   mast(u,L,-49.56,4.42,.077,iron)
   beam(u,L+4.4,-49.56,u,L+4.62,-51.3,.047,iron)
   b(u,L+4.53,-51.33,.32,.18,.81,iron)
   b(u,L+4.42,-51.33,.26,.061,.66,chalk)
  }
  for(let z of [-61,-58.4,-52.7]){
   r(x-7,L-3.22,z,x+7,L-3.22,z,z===-61?.93:.54,z===-61?jade:rust,12)
   r(x-.21,L-3.22,z,x+.21,L-3.22,z,z===-61?1.06:.68,iron,12)
   b(x,L-2.2,z,.24,2.1,.25,iron)
  }
  if(i%2===0){
   let u=x
   // Straddle z=-56 avenue cleanly on the outer sidewalks (-66.6, -46.4) instead of blocking driving lanes!
   let best=[0,-3,3,6,-6].find(a=>Math.abs((u+a)-56*Math.round((u+a)/56))>10.4&&!ctx.occupied(u+a,-66.6,2.1,26)&&!ctx.occupied(u+a,-46.4,2.1,26)&&Math.abs(u+a+9.38)>3&&Math.abs(u+a+1.43)>3)
   if(best!==undefined){
    let a=u+best
    for(let z of [-66.6,-46.4]){
     K(a,0,z,2.42,L-1.15,2.42,stone);K(a,0,z,3.1,2.6,3.1,soot)
     for(let s of [-1,1]){
      beam(a,L-9,z,a+s*5.32,L-1.75,z,1.18,stone)
      r(a+s*.95,0,z+1.26,a+s*.95,L-1.2,z+1.26,.13,iron,8)
     }
     for(let n=0;n<6;n++)b(a,1+n*.32,z+1.58,2.95,.155,.05,n%2?gold:iron)
     panel(a,5.3,z+1.32,1.92,.88,'水   '+String(i+12).padStart(2,'0'),'#604634')
    }
    b(a,L-2.05,-56.5,2.6,1.35,22.8,stone)
   }
  }
  if(i%3===0)wild.vine(x+2,L-.04,-48.94,4+R()*9,2.2)
 }
 rail(-153.9,-63.9,153.9,-63.9,L)
 for(let x of [-153.9,153.9])rail(x,-63.9,x,-49,L)
 for(let [a,c] of [[-154,-57.2],[-54.8,-31.6],[-27.6,52.1],[55,63.8],[66.2,154]])rail(a,-49,c,-49,L)
 stairs(-10.78,-46.5,-1,0,18.48)
 slab(-29.59,-46.5,4.02,5,L,stone)
 rail(-31.52,-49,-31.52,-44.1,L);rail(-31.52,-44.1,-27.65,-44.1,L)
 rail(-27.65,-45.32,-27.65,-44.1,L);rail(-27.65,-49,-27.65,-47.68,L)
 label(-10.61,21.82,-46.5,'↑　水街　04',PI/2)
 for(let z of [-47.64,-45.36])b(-10.66,20.18,z,.071,3.44,.071,iron)
 function seat(x,y,z){
  for(let s of [-1,1])K(x+s*.87,y,z,.135,.44,.49,iron)
  for(let j=0;j<4;j++)b(x,y+.46,z-.21+j*.14,2.28,.074,.125,oak)
  block(x,z,2.28,.56,y,y+.5)
 }
 function unit(x,i){
  const tone=[jade,blue,rust,iron][i%4],w=11.6,k=1+i%3
  K(x,L,-63.37,w,4.11,.34,stone)
  for(let a of [-5.62,5.62])K(x+a,L,-60.81,.36,4.15,5.34,stone)
  K(x-4.58,L,-58.33,1.73,3.8,.29,tone);K(x+1.85,L,-58.33,7.47,1.12,.29,tone)
  b(x,L+3.45,-58.33,w,1.12,.32,stone)
  for(let a of [-1.77,.6,3.13,5.45])K(x+a,L+1.12,-58.34,.12,1.82,.21,iron)
  b(x,L+2.55,-58.34,7.36,.091,.18,iron)
  b(x,L+3.91,-60.35,11.87,.33,6.35,soot)
  b(x,L+3.06,-57.6,w,.12,1.23,tone,0,-.12)
  for(let l=0;l<24;l++)b(x-5.54+l*.48,L+2.92,-57.02,.473,.25+R()*.17,.052,l%2?tone:chalk)
  panel(x+1,L+3.51,-58.114,6.27,.68,['旧 衣 修 补','供 水 站  西','水街理发','照 相 · 冲 印','食 堂','三 号 宿 舍','巡 检 班','候 雨 室'][i],['#853e29','#234446','#4b4843'][i%3])
  for(let j=0;j<k;j++){
   let y=L+4.08+j*3.34
   b(x,y+1.61,-61.04,11.24,3.23,4.88,i%2?chalk:stone)
   for(let t=-2;t<=2;t++){
    let u=x+t*2.15
    b(u,y+1.74,-58.53,1.77,2.1,.19,tone)
    for(let s of [-1,1])b(u+s*.405,y+1.74,-58.412,.748,1.88,.08,R()<.3?iron:dark)
    b(u,y+2.15,-58.35,1.76,.065,.09,tin)
    if(R()<.35){b(u,y+.77,-58.08,1.83,.17,.81,soot);wild.vine(u,y+.82,-57.65,1.4+R()*3,.8)}
   }
   b(x,y+3.26,-60.74,11.57,.21,5.76,soot)
  }
  for(let a of [-4,3]){let y=L+4.08+k*3.34;r(x+a,y,-60,x+a,y+1.19,-60,.67,tin,16);r(x+a,y+1.19,-60,x+a,y+1.37,-60,.73,iron,16)}
  ctx.stock.cabinet(i,x+3.84,L,-62.47)
  const prop=(key,u,y,z,a=0,k=1)=>ctx.stock.exhibit(key,x+u,L+y,z,a,k)
  if([0,2,3,4,6].includes(i)){
   const top=i===4?1.01:.853
   K(x+.71,L,-60.21,3.06,top,1.01,oak)
   b(x+.71,L+top+.03,-60.21,3.17,.06,1.07,i===3?iron:tone)
   for(let j=0;j<3;j++){
    const u=x-.29+j
    b(u,L+top*.71,-59.68,.928,.237,.061,oak)
    b(u,L+top*.71,-59.638,.234,.043,.052,gold)
    b(u,L+top*.273,-59.681,.919,.4,.063,tone)
   }
   for(let [j,key]of (i===0?['fold','sewing','thread']:i===2?['wash','fold','hair']:i===3?['camera','film','liquid']:i===4?['bowl','pot','tea']:['meter','lamp','oil']).entries())prop(key,-.32+1.02*j,top+.061,-60.18,.13-j*.15,1.22)
   if(i===2){b(x+.61,L+2.01,-63.17,2.38,1.77,.066,dark);for(let u of [-.65,1.87])b(x+u,L+2.01,-63.08,.12,2.04,.135,oak)}
   else seat(x,L,-62.3)
  }else if(i===1){
   for(let a of [-.35,1.1,2.55]){
    mast(x+a,L,-60.82,1.34,.47,tone,18)
    for(let h of [.16,.87,1.34])r(x+a,L+h,-60.82,x+a,L+h+.046,-60.82,.486,tin,18)
    r(x+a,L+1.36,-60.82,x+a,L+1.49,-60.82,.44,tin,18,.19)
    prop('meter',a,1.49,-60.82,0,1.07)
    r(x+a,L+.67,-60.44,x+a,L+.67,-60.14,.051,iron)
    r(x+a,L+.67,-60.14,x+a,L+.54,-60.14,.054,iron)
   }
  }else if(i===5){
   for(let u of [-.97,.83]){
    K(x+u,L,-61.04,1.37,.38,2.5,oak);K(x+u,L+.38,-61.04,1.31,.177,2.41,stone)
    b(x+u,L+.656,-61.86,.94,.198,.57,chalk)
    prop('fold',u,.56,-60.35,.014,1.54)
   }
  }else{seat(x+.33,L,-60.36);prop('bag',.89,.5,-60.36);prop('bill',-.18,.5,-60.36,.19)}
  if(i%2)seat(x+2.38,L,-57.43)
  if(i===3||i===5||i===0){
   for(let d of [-1,1])r(x+d*4,L+5,-58.63,x+d*4,L+5,-56.76,.051,iron)
   r(x-4,L+5,-56.76,x+4,L+5,-56.76,.016,iron)
   for(let l=0;l<6;l++){
    let u=x-3.1+l*1.22,height=.78+R()*.92
    b(u,L+5-height*.5,-56.76,.96,height,.044,[blue,mat(0xaa9b86,'concrete'),jade,rust][(l+i)%4],0,.041,.018)
    b(u,L+5-height,-56.79,.93,.076,.065,iron)
    for(let d of [-1,1])b(u+d*.28,L+5,-56.76,.039,.159,.059,oak)
   }
  }
  if(i===4||i===6){
   for(let q=0;q<3;q++){
    let u=x+1+q*.85
    K(u,L,-57.2,.75,.66,.72,oak)
    for(let j=0;j<4;j++)b(u,L+.09+j*.161,-56.82,.74,.107,.041,iron)
    for(let j of [-.29,.29])b(u+j,L+.35,-56.78,.061,.73,.081,oak)
   }
  }
  for(let t=0;t<3;t++){
   const u=x+1.6+t*1.2
   b(u,L+2.32,-57.981,.043,.66,.043,iron);b(u,L+2.52,-57.892,.52,.52,.075,t%2?tone:oak)
  }
  note(x-4.54,L+1.55,-58.152,'水街西段',...letters[i])
 }
 const letters=[
 ['袖子','2026.05.18','粉笔抄价板','接裤脚六块，换拉链八块。\n\n戏院送来的那件蓝外套，左袖子里有颗奶糖。衣服烫过了，糖在抽屉里，自己拿。'],
 ['小桶先接','2026.06.02','值班人　兰姐','南边的管子又喘了。出水先别急着接，等铁锈淌干净。\n\n拿小桶的先来。五楼那几个孩子拎不动，别给装太满。'],
 ['剪头','2026.06.07','镜子上的油笔字','这排椅子最后一把，踩两下才升得起来。\n\n底下还有一张小木板，给小孩垫的。别当搁脚板。'],
 ['编号 0614','2026.06.14','华光分店 · 交班纸','底片从街面送上来了，三十五张。\n\n洗了两套。小姑娘说有一张空白的也要印，留给她爸爸画。'],
 ['多一碗','2026.06.14　18:30','后厨记账','米三斤，鸡蛋十一个，葱一把。\n\n过了饭点还有个开泵的没来。给他留了碗面，汤另搁。'],
 ['窗帘','2026.06.14　21:09','下铺写给上铺','我把你的窗帘拆了，包了两床被子。到东门找那条画着鲸鱼的蓝布。\n\n你站在车上也看得见。'],
 ['六层以下','2026.06.14　23:12','管网巡检　吴','街面低了快五米，老图上标的井全找不到了。\n\n往后认管子上的白圈。每过一道圈，就往上走一层。'],
 ['靠窗','没有日期','木条上的刻痕','下面下雨，上面出太阳。\n\n我在这儿坐了半天。等到鞋干了，还没想好去哪儿。']
 ]
 ;[-144,-130,-116,-102,-88,-74,-40,-20].forEach(unit)
 // Eastern pressure works. Cutaway drums and raised header pipes.
 for(let [i,x] of [2,17,32,47,83,104,126,145].entries()){
  let z=-60.38,a=i%3===0?2.29:2.73,h=[17,9,13,7,24,39,14,26][i]
  mast(x,L,z,h,a, i%2?jade:stone,32)
  for(let j=0;j<h;j+=3.13){
   r(x,L+j,z,x,L+j+.23,z,a+.16,iron,32)
   for(let v=-2;v<=2;v++)b(x+v*.49,L+j+.12,z+Math.sqrt((a+.15)**2-(v*.49)**2),.107,.11,.14,tin)
  }
  r(x,L+h,z,x,L+h+1.4,z,a+.04,tin,32,a*.57)
  r(x,L+h+1.4,z,x,L+h+2.6,z,.74,iron,16)
  for(let u of [-1,1]){
   const X=x+u*(a+.42)
   r(X,L,z,X,L+h-1,z,.28,rust,10)
   r(X,L+h-1,z,x,L+h-1,z,.29,rust,10)
   for(let t=1;t<h-1;t+=2.6)r(X,L+t,z,X,L+t+.21,z,.36,tin,10)
  }
  panel(x,L+4.36,z+a+.14,2.94,1.18,'P  /  0'+(i+1),'#743b26')
  if(i%2===0){
   K(x,L,-56.94,2.11,1.67,.82,blue)
   for(let v of [-.58,0,.58]){r(x+v,L+1.34,-56.54,x+v,L+1.34,-56.46,.208,iron,16);r(x+v,L+1.34,-56.46,x+v,L+1.34,-56.45,.177,chalk,16);beam(x+v,L+1.34,-56.44,x+v-.08,L+1.44,-56.44,.014,rust)}
   note(x,L+.78,-56.51,'东段泵房',...[
    ['还剩一格','2026.06.14　21:50','值班卡','低区停供。剩一格水，留给街面医务室。\n\n老吴，收工往西走，食堂给你留面了。'],
    ['两张表','2026.06.14　23:51','吴的检修单','西段表走了，东段表没动。\n\n听得见水声。明早上集水廊，查查那根埋在花盆下面的支管。'],
    ['试送','2031.04.12','自动试车 · 热敏存根','本月累计送水  0.0 m³\n阀门动作  720 次\n\n未检出用户端请求。下次试送时间为明日 04:00。'],
    ['雨量','2178.09.03','集水器 · 离线缓存','雨量计  11.6 mm\n入池量  0 L\n\n诊断图上，一根树根沿着旧水管拐了三个弯，一直伸到楼下。']
   ][i/2])
  }
 }
 for(let x of [-56,65]){
  stairs(x,-49,0,1,L)
  for(let u of [-1,1]){rail(x+u*1.18,-32.2,x+u*4.6,-32.2,H);rail(x+u*4.6,-32.2,x+u*4.6,-7,H)}
  slab(x,-19.6,9.2,25.2,H,stone,1.18)
  for(let j=0;j<5;j++)b(x,H-1.69,-30+j*5.2,9.44,1.02,.81,iron)
  for(let d of [-3.35,3.35]){
   let a=x+d
   beam(a,H-3,-32.2,a,H-3,-7,.6,iron)
   for(let j=0;j<5;j++)beam(a,H-3,-32.2+5*j,a,H-1,-27.2+5*j,.34,iron)
  }
  label(x,L+3.23,-48.84,'05　集水廊　↑',PI,2.69)
  for(let a of [-1.2,1.2])b(x+a,L+1.61,-48.84,.086,3.24,.086,iron)
 }
 // High-pressure mains feed the east bank, with a snapped span and exposed flanges.
 for(let x of [10,25,40,77,97,118,136]){
  let broken=x===77||x===40
  for(let u of [x-5,x+5]){
   K(u,L,-50.08,.41,8.52,.47,iron)
   b(u,L+8.24,-54,.42,.55,8.42,iron)
   beam(u,L+5.23,-50.13,u,L+8.21,-53,.22,iron)
   beam(u,L+8.27,-57.73,u,L+8.27,-61.34,.32,iron)
  }
  for(let [j,z]of [-51.24,-52.68,-54.4].entries()){
   const end=broken?x+5.49:x+7.5
   r(x-7.5,L+8.92,z,end,L+8.92,z,.38+j*.077,j===0?rust:jade,14)
   for(let a of [x-5,x+5])r(a-.14,L+8.92,z,a+.14,L+8.92,z,.54+j*.071,iron,14)
   if(broken)for(let k=0;k<8;k++){let a=k*PI/4;r(end,L+8.92+.46*Math.cos(a),z+.46*Math.sin(a),end+.3+R()*.9,L+8.81+.46*Math.cos(a),z+.46*Math.sin(a),.024,iron)}
  }
 }
 // Open roof catchment: a long glazed nursery, divided by light wells.
 for(let j=0;j<10;j++){
  const x=-54+j*13
  slab(x,0,13,14,H,stone,1.28)
  for(let z of [-6.62,6.62]){
   b(x,H-2.3,z,13,2.22,.55,soot)
   r(x-6.5,H-3.71,z,x+6.5,H-3.71,z,.63,jade,10)
   for(let u=-6;u<6;u+=3)b(x+u,H-2.36,z,.25,2.41,.84,iron)
  }
  if(j%2===0){
   for(let a of [-1,1]){
    let u=x+a*5.8
    for(let z of [-3.96,5.95])mast(u,H,z,5.91,.158,jade)
    beam(u,H+5.9,-3.96,u,H+7.61,1,.173,iron);beam(u,H+7.61,1,u,H+5.9,5.95,.173,iron)
    b(u,H+5.63,1,.135,.18,10.31,iron)
   }
   for(let t=0;t<14;t++)for(let d of [-1,1])if(R()>.19)b(x-5.36+t*.824,H+6.76,1+d*2.49,.808,.105,5.28,t%4===0?iron:tin,0,d*.332)
  }
  for(let u of [-2.84,2.84]){
   K(x+u,H,4,5.3,.68,2.28,jade);b(x+u,H+.699,4,5.04,.066,2.05,soot)
   for(let t=-2;t<=2;t++){wild.bush(x+u+t,4+R()-.5,.64+R()*1.14,H+.72);b(x+u+t,H+.94,3.11,.026,.55,.033,oak)}
   if(j%2===0)r(x+u,H+.78,3.01,x+u,H+.78,4.97,.049,rust,7)
  }
  if(j%2===1)seat(x,H,-3.7)
  if(j%2===0){
   b(x,H+5.82,-4.21,12.01,.22,.52,jade)
   r(x-5.54,H+.51,-4.24,x-5.54,H+5.86,-4.24,.104,rust,12)
   const u=x-5.54
   mast(u,H,-4.94,.96,.53,jade,24)
   r(u,H+.95,-4.94,u,H+.977,-4.94,.54,iron,24)
   r(u,H+.977,-4.94,u,H+.988,-4.94,.489,mat(0x365b64),24)
   beam(u,H+1.8,-4.24,u,H+1.8,-4.93,.117,rust)
   beam(u,H+1.8,-4.93,u,H+1.63,-4.93,.106,rust)
   const stream=new T.Mesh(new T.CylinderGeometry(.033,.023,.65,6),new T.MeshBasicMaterial({transparent:true,opacity:.48,color:0xbce0d4,depthWrite:false}))
   stream.position.set(u,H+1.31,-4.93);ctx.scene.add(stream)
   const ripple=new T.Mesh(new T.RingGeometry(.9,1,25),stream.material);ripple.rotation.x=-PI/2;ripple.position.set(u,H+1.001,-4.93);ctx.scene.add(ripple)
   ctx.animate(t=>{const rain=ctx.weatherState.value.y;stream.visible=ripple.visible=rain>.03;stream.scale.x=stream.scale.z=rain*(1+.35*Math.sin(16*t+j));ripple.scale.setScalar(.43*((t*1.39+j*.34)%1))})
   for(let k=0;k<5;k++)b(x-4.4+k*2.15,H+5.8,-3.49,.14,.23,1.51,iron)
  }
 }
 for(let [a,c]of [[-51.4,60.4]])rail(a,-7,c,-7,H)
 rail(-60.5,6.96,69.5,6.96,H);rail(-60.5,-7,-60.5,7,H);rail(69.5,-7,69.5,-1.82,H);rail(69.5,1.82,69.5,7,H)
 for(let x of [-55,-18,20,56]){
  for(let z of [-5.9,5.9]){
   let a=[0,-3,3,5,-5].find(dx=>!ctx.occupied(x+dx,z,1.81,H-2)&&Math.abs(x+dx+1.43)>5&&Math.abs(x+dx+6)>5)
   if(a===undefined)continue
   let u=x+a;K(u,0,z,2.27,H-1.3,2.16,soot)
   for(let j=1;j<34;j+=3.6)b(u,j,z,2.49,.24,2.42,iron)
   for(let s of [-1,1])beam(u,H-9,z,u+s*5,H-2,z,1.08,stone)
  }
 }
 for(let [i,x]of [-54,-28,-2,24,50].entries()){
  K(x,H,2.72,1.39,1.63,.18,oak)
  note(x,H+1.22,2.612,'五层集水廊',...[
   ['今天轮到我','2026.04.21','七中园艺小组','把瓶底剪掉，扣在苗上。晚上过桥风太大，它们也要有个屋子。\n\n瓶盖别扔。明天做棋子。'],
   ['一人一盆','2026.06.13','201　陈','薄荷放这儿了。楼下贴了条子也没人来拿。\n\n这一盆长得横，千万别跟别的种一起。'],
   ['第十七排','2026.06.14','小满的观察簿','今天没有浇水，花盆下头却是湿的。\n\n把耳朵贴在砖上，能听见有人在楼底下洗澡。'],
   ['白色的线','2144.01.01','巡检影像 · 第 18 帧','入冬后，断管结了一层冰。从这儿往下看，能顺着冰线找到西边的食堂。\n\n下一帧里，顶棚少了三块。'],
   ['归类','2353.06.14','巡检机 07 · 本地记录','旧目录把这一层标作蓄水设施。\n\n今天统计到薄荷四百一十六株，水箱里有一对刚长出羽毛的鸟。\n\n我把这里也填进了住址栏。']
  ][i],PI)
 }
}
