import {seed} from './core.js'
import {altitude} from './relief.js'
import {leaf} from './writing.js'
export function quays(ctx){
 const {box,rod,mat,sign,T,scene}=ctx,h=altitude(-850),r=seed(68212),pi=Math.PI
 const wall=mat(0xb7af97,'concrete'),foot=mat(0x5b5751,'concrete'),iron=mat(0x353c3a,'rust'),red=mat(0x8e4632,'rust'),brass=mat(0xc89341,'rust'),blue=mat(0x35615e,'rust'),wood=mat(0x7d523a,'wood'),leafy=mat(0x626e3f,'moss'),dark=mat(0x416169,'glass')
 const B=(x,y,z,w,t,d,m,a=0)=>box(x,y+h,z,w,t,d,m,a)
 const K=(x,y,z,w,t,d,m)=>{B(x,y+t/2,z,w,t,d,m);ctx.globalBlock(altitude,x,z,w,d,y+h,y+t+h)}
 const R=(x,y,z,u,v,f,w,m,n=8,e=w)=>rod(x,y+h,z,u,v+h,f,w,m,n,e)
 const obj=(key,x,y,z,k=1,a=0)=>ctx.stock.exhibit(key,x,h+y,z,a,k)
 const label=(x,y,z,w,s,d=0,c='#254446')=>B(x,y,z,w,.83,.117,sign(s,w,.83,c,'#ebdaba'),d)
 const cover=(x,z,w,d,y)=>ctx.coverBlock(x,z,w,d,h+y)
 function note(x,z,title,who,message){
  leaf(ctx,x,h+1.48,z,0,['北区地面',title,'2026.06.14',who,message],.63)
  ctx.scraps.at(-1).floor=h;ctx.scraps.at(-1).y-=h
 }
 // Arcades along a shared freight road. Upper storeys step back behind the shopfront.
 const rows=[['西市理发厅','hair wash cream','留七分','hair'],['三和钟表行','clock meter glasses','修表取件','clock'],['红炉早点','kettle bowl sauce','一碗热汤','tea'],['织补铺','sewing yarn fold','外套改短','thread'],['山北照相馆','camera film fixer','相纸避光','camera'],['南货行','peach milk candy','凭票供应','case'],['百草堂','med wash book','夜班窗口','med'],['旧书站','files ink book','以书换书','book']]
 function shop(i,x,z,d){
  const [name,wares,small,prop]=rows[i],m=[blue,iron,red,wall,wood,brass,blue,foot][i],a=-d*pi/2
  const X=u=>x+d*u
  const desk=(u,v,key)=>obj(key,X(u),1.04,z+v,1.52,a)
  const n=[2,5,1,3,4,2,6,3][i],w=17+(i%3)*1.3
  B(X(9),.012,z,18,.024,w,foot)
  K(X(17.78),0,z,.43,4.7,w,wall)
  for(let s of [-1,1]){
   K(X(9),0,z+s*(w/2-.23),17.1,4.62,.45,wall)
   K(X(1),0,z+s*(w/4+.91),.54,.99,w/2-1.82,m)
   B(X(1),1.032,z+s*(w/4+.91),.83,.08,w/2-1.82,wood)
   for(let j=0;j<4;j++)K(X(1),1.08,z+s*(1.9+j*(w/2-2.2)/3),.15,2.52,.13,iron)
   B(X(1),4.09,z+s*(w/4+.91),.56,1.07,w/2-1.82,m)
   for(let j=0;j<3;j++)obj(wares.split(' ')[j],X(1),1.078,z+s*(2.94+j*1.72),1.37,a)
   K(X(8),0,z+s*4.85,1.56,.96,6.1,wood)
   B(X(8),.995,z+s*4.85,1.74,.09,6.17,wall)
   for(let j=-1;j<2;j++)desk(8,s*4.85+j*1.9,wares.split(' ')[j+1])
   for(let j=0;j<4;j++){
    B(X(16.74),.37+j*.84,z+s*4.3,1,.09,5.8,wood)
    for(let k=0;k<4;k++)if(r()>.27)obj(j%2?prop:wares.split(' ')[k%3],X(16.73),.416+j*.84,z+s*(2.3+k*1.37),1.44,a)
   }
   for(let j of [1.44,7.16])K(X(16.74),0,z+s*j,1.01,3.54,.14,wood)
   K(X(-1.9),0,z+s*(w/2-.42),.34,4.29,.34,iron)
  }
  B(X(8.7),4.71,z,19.1,.42,w+.34,foot)
  B(X(-.89),4.24,z,3.8,.22,w+.38,m)
  B(X(-2.66),3.82,z,.36,.91,8.48,m)
  label(X(-2.91),3.84,z,8.28,name.split('').join(' '),a,i%2?'#734936':'#254649')
  label(X(17.45),2.82,z,4.32,small,a)
  cover(X(7.7),z,21,w,4.96)
  if(i===2||i===5){
   for(let j=-5;j<=5;j++)B(X(-.9),3.44,z+j*1.48,3.68,.22,1.46,j%2?wall:m)
   for(let j of [-5,5]){
    K(X(12),0,z+j,2.39,.86,2.2,wood)
    obj('bowl',X(12),.86,z+j,1.46)
   }
  }else if(i===0){
   for(let j of [-4,4]){
    K(X(5.2),0,z+j,1.2,.69,1.12,blue)
    B(X(5.7),1.14,z+j,.21,.97,1.2,blue)
    R(X(6.7),0,z+j,X(6.7),1.13,z+j,.21,iron)
   }
  }else{
   K(X(12),0,z-3.1,3.2,.92,1.5,foot);obj(prop,X(12),.92,z-3.1,2.31)
  }
  for(let j=0;j<n;j++){
   const y=4.92+j*3.93,u=2+Math.floor(j/3)*1.26
   B(X(9+u/2),y+1.96,z,18-u,3.92,w,wall)
   for(let k=-2;k<=2;k++){
    B(X(u),y+1.94,z+k*3,.22,2.57,2.19,dark)
    B(X(u-.17),y+1.95,z+k*3,.18,2.59,.08,m)
    if((j+i+k)%3===0)B(X(u-.31),y+2.55,z+k*3,.19,1.44,2.25,m)
   }
   B(X(u-.61),y+.08,z,1.84,.27,w+.34,foot)
   B(X(u-1.43),y+.89,z,.14,.53,w,blue)
   for(let k=-4;k<=4;k++)B(X(u-1.43),y+.49,z+k*1.94,.075,.82,.09,iron)
  }
  const top=5+3.93*n
  B(X(10),top,z,17.4,.48,w+.73,foot)
  R(X(12),top,z,X(12),top+2.51,z,2.13,blue,18)
  R(X(12),top+2.51,z,X(12),top+3.44,z,2.24,iron,18,.43)
  for(let side of [-1,1]){
   let f=z+side*(w*.5+.07)
   for(let j=0;j<n;j++)for(let q=0;q<3;q++){
    let u=X(6.6+q*4.26)
    B(u,6.99+3.93*j,f,2.69,2.37,.19,dark)
    B(u,7.01+3.93*j,f+.14*side,.11,2.41,.14,wall)
    B(u,5.78+3.93*j,f+.13*side,2.97,.167,.43,m)
   }
   for(let q=0;q<2;q++)R(X(3+.33*q),0,f+side*.2,X(3+.33*q),top,f+side*.2,.136,iron)
  }
  for(let j=0;j<5;j++){
   const v=z+w*.34-j*.82,t=1.6+r()*3.4
   if(ctx.wild)ctx.wild.vine(X(.42),h+4.52-altitude(v,X(.42)),v,t,1.1,d>0?pi*.5:-pi*.5)
  }
  cover(X(10),z,17.4,w,top+.24)
 }
 ;[-803,-765,-692,-656].forEach((z,i)=>{shop(i*2,-167,z,-1);shop(i*2+1,-137,z+2,1)})
 // Directional wayfinding and trolley poles.
 for(let x of [-152,174]){
  for(let d of [-1,1]){
   B(x+5.33*d,.02,-738,.17,.04,188,brass)
   for(let j=0;j<8;j++){
    let z=-835+j*26
    K(x+d*7.6,0,z,.26,7.43,.26,iron)
    B(x+6*d,7.3,z,3.64,.18,.22,iron);B(x+d*4.51,7.07,z,.94,.24,.63,wall)
    if(j<7)for(let k=0;k<6;k++){
     const y=i=>6.88-1.15*Math.sin(i*pi/6)
     R(x+7.61*d,y(k),z+k*26/6,x+7.61*d,y(k+1),z+(k+1)*26/6,.036,iron,5)
    }
   }
  }
  B(x,6.6,-835,15.46,.57,.45,iron)
  for(let d of [-1,1])label(x,5.81,-835+d*.36,9.1,x<0?'北 区 西 市　｜　升降机':'东 埠　｜　货 运 线',d<0?pi:0)
  K(x+4,0,-831,2.78,2.44,.34,blue)
 }
 note(-148,-830.81,'取件联','照相馆门房','来领照片的人，把最靠边的那位剪了下来。\n\n她说两家人分在不同的舱里，醒了以后，总得让孩子知道舅舅长什么样。')
 note(178,-830.81,'第九节车厢','东埠调度','装到第九节，吊钩就不动了。我们在最后一只木箱上写了日期，拿它当桌子吃饭。\n\n有人把汤洒在了临川的川字上。')
 // Market street. Broken planters, parcel carts and the last repair van.
 for(let [i,z]of [-812,-788,-750,-704,-678,-645].entries()){
  const x=-152+(i%2?1:-1)*10.33
  K(x,0,z,2.68,.56,4.7,foot)
  B(x,.59,z,2.38,.092,4.43,leafy)
  if(ctx.wild){
   if(i!==3)ctx.wild.tree(x,z,7.2+r()*2.6,h+.58-altitude(z,x))
   ctx.wild.bush(x,z-1.2,.88,h+.58-altitude(z-1.2,x))
   ctx.wild.bush(x,z+1.2,.88,h+.58-altitude(z+1.2,x))
  }
 }
 for(let [i,z] of [-797,-773,-671,-745].entries()){
  const x=-152+(i%2?9.27:-9.27)
  K(x,.37,z,1.66,.25,3,wood)
  for(let d of [-1,1]){
   for(let k of [-1,1])R(x+d*.71,.33,z+k,x+d*.92,.33,z+k,.337,iron,14)
   B(x+d*.77,.89,z,.14,.53,2.92,blue)
   for(let k=0;k<3;k++)obj(i===1?'pot':k===2?'bill':'case',x+.31*d,.63,z+k-.99,1.34)
  }
 }
 const ux=-156.12,uz=-781
 K(ux,.42,uz,2.62,1.15,5.74,blue)
 B(ux,2.13,uz-.39,2.56,1.19,4.85,dark)
 B(ux,2.78,uz-.4,2.73,.19,4.95,wall)
 for(let s of [-1,1]){
  for(let j of [-2.71,-1.05,.44,1.9])B(ux+s*1.24,2.1,uz+j,.16,1.32,.16,blue)
  for(let j of [-1.77,1.77]){
   R(ux+s*1.05,.54,uz+j,ux+s*1.44,.54,uz+j,.542,iron,17)
   R(ux+s*1.44,.54,uz+j,ux+s*1.49,.54,uz+j,.297,foot,14)
  }
  B(ux+s*.94,1.11,uz+2.9,.46,.32,.11,wall)
 }

 B(ux,.63,uz+2.98,2.83,.24,.21,iron)
 label(ux,2.1,uz-2.87,2.37,'山 北 水 务',pi)
 for(let k=0;k<150;k++){
  const a=-152+(r()>.5?-1:1)*(5.7+r()*8),v=-822+r()*181
  B(a,.052,v,.11+r()*.47,.081,.12+r()*.3,k%4?foot:wood,r()*pi)
 }
 for(let z of [-821,-738,-644])for(let j=-5;j<=5;j++)B(-152+j*1.04,.031,z,.46,.042,3.55,wall)
 // Rail head at .274 m; the four wheelsets run on the original 2.44 m gauge.
 function wagon(x,z,d,j){
  const paint=j%2?red:blue,steel=mat(0x747974,'rust'),rubber=mat(0x292a27,'rust')
  const signs=[-1,1]
  B(x,1.13,z,4.8,.28,14.2,iron)
  B(x,1.31,z,4.77,.08,14.16,wood)
  ctx.globalBlock(altitude,x,z,4.8,14.2,h+.99,h+1.35)
  B(x,.91,z,.54,.24,14.1,iron)
  for(const s of signs){
   B(x+s*1.93,.925,z,.19,.19,13.97,iron)
   B(x+s*2.36,1.02,z,.18,.093,14.23,paint)
   B(x+s*2.36,1.273,z,.18,.083,14.23,steel)
  }
  R(x-.83,.72,z-1.42,x-.83,.72,z+1.42,.235,iron,10)
  for(const q of signs){
   const pivot=z+q*5.06,end=z+q*7.1
   B(x,.805,pivot,3.2,.27,.54,iron)
   for(const a of signs){
    const axle=pivot+a*.86
    R(x-1.63,.614,axle,x+1.63,.614,axle,.096,iron)
    for(const s of signs){
     const wheel=(u,v,radius,m,n=14)=>R(x+s*u,.614,axle,x+s*v,.614,axle,radius,m,n)
     wheel(1.09,1.14,.373,iron)
     wheel(1.14,1.316,.34,steel)
     wheel(1.31,1.339,.272,rubber)
     wheel(1.332,1.46,.125,iron,8)
     B(x+s*1.55,.61,axle,.235,.256,.32,iron)
     wheel(1.666,1.706,.104,steel,8)
    }
   }
   for(const s of signs){
    const u=x+s*1.55,bx=x+s*1.35
    B(u,.794,pivot,.17,.183,2.24,iron)
    B(u,.52,pivot,.175,.094,1.64,steel)
    for(const a of signs)B(u,.634,pivot+a*.225,.16,.17,.22,rubber)
    R(bx,1.1,end,bx,1.1,end+q*.4,.162,iron)
    R(bx,1.1,end+q*.4,bx,1.1,end+q*.51,.113,steel)
    R(bx,1.1,end+q*.51,bx,1.1,end+q*.58,.244,rubber,12)
    ctx.globalBlock(altitude,bx,end+q*.29,.49,.58,h+.86,h+1.35)
   }
   B(x,.994,end+q*.28,.31,.27,.83,iron)
   ctx.chamfer(x,h+1.014,end+q*.704,.53,.287,.246,steel,0,0,0,.066)
   B(x+q*.18,1.014,end+q*.906,.17,.263,.173,iron)
   ctx.globalBlock(altitude,x,end+q*.49,.53,.99,h+.85,h+1.17)
   // Recessed end panel, corrugations, end frame and a service ladder.
   K(x,1.35,z+q*6.92,4.47,3.53,.21,paint)
   for(let i=-3;i<=3;i++)B(x+i*.51,3.105,end-q*.049,.138,3.32,.102,paint)
   for(const y of [1.435,4.736])B(x,y,end-q*.055,4.67,.17,.264,iron)
   for(const s of signs)B(x+s*2.22,3.1,end-q*.14,.215,3.56,.31,iron)
   for(const u of [1.61,2.045])B(x+q*u,2.58,end+q*.105,.05,2.91,.068,steel)
   for(let i=0;i<8;i++)B(x+q*1.827,1.46+i*.343,end+q*.126,.499,.048,.057,brass)
   for(const y of [1.42,3.91])B(x+q*1.827,y,end+q*.047,.49,.072,.15,iron)
   ctx.globalBlock(altitude,x+q*1.827,end+q*.068,.505,.182,h+1.16,h+4.04)
  }
  // Twin leaves slide outside the fixed panels. Collision follows each leaf,
  // including the different opening widths on the platform side.
  for(const s of signs){
   const side=x+s*2.38
   for(const y of [1.405,4.588])B(side,y,z,.23,.123,13.94,iron)
   for(const q of signs){
    K(x+s*2.177,1.35,z+q*4.92,.133,3.42,3.96,paint)
    for(let i=0;i<5;i++)B(x+s*2.275,3.04,z+q*(2.99+i*.948),.087,3.32,.127,iron)
    const opening=s===d?0:[2.84,1.66,2.57,.96,2.17][j]
    const door=z+q*(1.555+opening)
    K(side,1.46,door,.14,3.07,3.1,paint)
    for(const a of signs){
     B(side+s*.085,2.992,door+a*1.473,.081,2.991,.123,iron)
     B(side+s*.084,2.995+a*1.47,door,.083,.115,3.065,iron)
    }
    for(let i=-2;i<=2;i++)B(side+s*.078,3.001,door+i*.497,.049,2.76,.122,paint)
    const handle=door-q*1.218
    for(const y of [2.05,2.795])B(side+s*.152,y,handle,.141,.064,.13,steel)
    R(side+s*.217,2.05,handle,side+s*.217,2.795,handle,.035,brass)
   }
   B(side,4.731,z,.286,.22,14.27,paint)
   // Shallow barrel crown with a folded gutter on both eaves.
   B(x+s*2.477,4.84,z,.178,.152,14.4,iron)
   const rise=u=>5.217-.36*(u/2.52)**2
   for(let i=0;i<3;i++){
    const a=i*.84,b=a+.84,dy=rise(b)-rise(a),y=(rise(a)+rise(b))/2
    const span=Math.hypot(.84,dy)+.018,angle=s*Math.atan2(dy,.84),u=x+s*(a+b)/2
    box(u,h+y,z,span,.126,14.35,iron,0,0,angle)
    for(const q of signs)box(u,h+y-.261,z+q*6.915,span,.454,.183,paint,0,0,angle)
    ctx.globalBlock(altitude,u,z,.84,14.35,h+y-.065,h+y+.065)
   }
  }
  cover(x,z,5.08,14.35,5.24)
  label(x-d*2.61,4.98,z,4.7,'临川货运　'+String(j+(d===1?6:1)).padStart(2,'0'),-d*pi/2,'#633726')
 }
 // East yard: twin freight tracks and open-sided rolling stock.
 for(let d of [-1,1]){
  const x=174+d*18
  for(let i=0;i<101;i++)B(x,.066,-834+i*1.9,4.1,.132,.32,wood)
  for(let k of [-1,1])B(x+k*1.22,.19,-739,.152,.168,191,iron)
  for(let j=0;j<5;j++){
   const z=[-803,-776,-695,-670,-651][j]+d*1.86
   wagon(x,z,d,j)
   for(let k=-2;k<=2;k++)if(r()>.31){
    K(x+.51*d,1.35,z+k*2.43,2.44,1.63,2.25,wood)
    for(let q of [-1,1]){
     const band=z+k*2.43+q*.69
     B(x-.72*d,2.16,band,.065,1.62,.084,iron)
     B(x+1.74*d,2.16,band,.065,1.62,.084,iron)
     B(x+.51*d,2.986,band,2.52,.032,.084,iron)
    }
   }
  }
 }
 // The old retaining edges turn into large banks of freight sheds.
 for(let d of [-1,1]){
  for(let j=0;j<10;j++){
   const x=d*314,z=-902+j*30.4,t=18+r()*29
   K(x,0,z,23,t,30.23,j%3?foot:wall)
   for(let q=-1;q<=1;q++){
    B(x-d*11.53,4,z+q*9,.29,8,7.75,blue)
    B(x-d*11.8,9,z+q*9,2.86,.42,8.17,iron)
    for(let k=11;k<t-2;k+=5)B(x-d*11.51,k,z+q*9,.32,3.1,7.68,dark)
   }
  }
  for(let z of [-914,-612])for(let q=0;q<12;q++){
   const x=d*(13+q*26)
   // Keep 4 wide boulevard portals open on the south border (z=-612) linking North Quays & North Line to the Main City!
   if(z===-612&&(Math.abs(x+152)<20||Math.abs(x)<20||Math.abs(x-56)<20||Math.abs(x-174)<20))continue
   K(x,0,z,26,2.31,2,foot)
   for(let j=0;j<3;j++)B(x-8+j*8,2.4,z,6,.22,1.3,iron)
   if(q%3!==0&&z===-914){
    R(x,0,z-7,x,12+r()*16,z-7,5.8,blue,16)
    for(let y=1;y<12;y+=3)R(x,y,z-7,x,y+.31,z-7,5.97,iron,16)
   }
  }
 }
 for(let z of [-827,-732,-637])for(let d of [-1,1]){
  B(0,.026,z+d*.74,420,.042,.087,wall)
  for(let j=0;j<9;j++)B(-198+j*48,.03,z+d*.37,7.48,.06,.085,brass)
 }
 // Settling races below the observation walk. The white cross streets remain dry.
 for(let [i,z] of [-803,-758,-707,-664].entries()){
  const x=80
  K(x,0,z,15.2,.93,34,foot)
  ctx.addPool(x,h+1.14,z,14.55,33.41)
  for(let d of [-1,1]){
   K(x+7.41*d,.93,z,.41,.42,34,wall)
   K(x,.93,z+16.83*d,14.8,.42,.37,wall)
   for(let j=-3;j<=3;j++){
    const u=x+d*7.53,v=z+j*4.68
    B(u,1.11,v,.62,2.2,.26,blue)
    B(u,2.19,v,.22,.21,.23,brass)
   }
   R(x+7.53*d,2.21,z-14.15,x+7.53*d,2.21,z+14.15,.087,blue)
   K(x+d*8,0,z+7,1.31,7.44,2.13,foot)
   R(x+d*8,6.91,z+7,x+d*8,11.31,z+7,.47,red)
   R(x+d*8,11.28,z+7,x+d*5.78,11.28,z+7,.47,red)
   R(x+d*5.78,11.28,z+7,x+d*5.78,7.45,z+7,.47,red)
  }
  B(x,7.41,z+7,17.92,.51,3.8,blue)
  for(let j=-3;j<=3;j++)R(x+j*1.72,1,z+7,x+j*1.72,7.15,z+7,.18,iron)
  label(x,6.74,z+8.94,6.81,'北 区 沉 淀 池　 0'+(i+1))
  for(let j=0;j<3;j++){
   const a=x-3.54+j*3.54
   R(a,7.67,z+7,a,9.3,z+7,.97,blue,16)
   for(let k=0;k<4;k++)R(a,7.84+k*.38,z+7,a,7.95+k*.38,z+7,1.04,iron,16)
  }
  for(let v of [z-9,z-7.5]){
   R(60,27+i*3,v,106,27+i*3,v,.65,i%2?iron:red,12)
   for(let j=0;j<7;j++)R(62+j*6,27+i*3,v,62.36+j*6,27+i*3,v,.81,foot,12)
   for(let a of [69,91]){K(a,0,v,.59,27+i*3,.58,iron)}
  }
  for(let j=0;j<4;j++){
   const u=27+j*6
   K(u,0,z,5.86,3.33+(j%2)*2.8,16, j===2?red:blue)
   for(let q=-3;q<=3;q++)B(u,1.71+(j%2)*1.4,z+q*2.39,5.93,3.47+(j%2)*2.8,.13,iron)
  }
 }
 // The market backs on to a foundry lane, warehouses and a broken sawtooth roof.
 for(let [j,z] of [-790,-682,-884].entries()){
  for(let x of [-219,-83,222]){
   const W=x===-83?19:24,D=j===2?23:46
   K(x,0,z,W,9,D,foot)
   for(let i=0;i<5;i++){
    const a=x-W*.4+i*W*.2
    B(a,9.67,z,W*.195,1.48,D-.45,dark)
    B(a,10.38,z,W*.204,.28,D+.33,i===1?red:blue)
    if(i===2)R(a,10.38,z,a,18.64,z,.92,iron,12)
   }
   for(let d of [-1,1]){
    let a=x+d*(W/2+.083)
    for(let i=-2;i<=2;i++){
     B(a,3.2,z+i*D*.19,.22,6.21,D*.15,blue)
     B(a+d*.83,6.48,z+i*D*.19,2.36,.42,D*.18,wall)
    }
   }
   cover(x,z,W,D,10.58)
  }
 }
 // Infill North Quays industrial yards: worker dormitories, corrugated container depots, gantry bays & overgrown pocket groves!
 const yardTitles=['北埠调度所','三号船材库','工区食堂','给水机修班','江北职工宿舍','货运寄存处','码头水电班','北线物资站']
 function yardBlock(x,z,w,d,floors,idx){
  const top=floors*3.65,accent=[blue,red,brass,iron][idx%4]
  K(x,0,z,w,top,d,idx%3===0?wall:foot)
  B(x,top+.22,z,w+.56,.44,d+.56,foot)
  for(let fl=0;fl<floors;fl++){
   const y=fl*3.65+1.85
   for(const s of [-1,1]){
    for(let k=-2;k<=2;k++){
     const u=x+k*(w*.18)
     B(u,y,z+s*(d*.5+.06),w*.12,1.85,.14,dark)
     B(u,y-.98,z+s*(d*.5+.12),w*.14,.14,.28,accent)
    }
    B(x,fl*3.65+.08,z+s*(d*.5+.18),w+.3,.22,.42,wall)
   }
  }
  label(x,3.35,z+d*.5+.22,Math.min(7.2,w*.55),yardTitles[idx%yardTitles.length],0,idx%2?'#244246':'#6c3b2c')
  // Rooftop water tank + stair bulkhead
  B(x-w*.22,top+1.55,z-d*.14,w*.26,2.7,d*.28,wall)
  R(x+w*.2,top+.2,z+d*.14,x+w*.2,top+2.4,z+d*.14,1.35,accent,14)
  if(ctx.wild)ctx.wild.vine(x+w*.3,h+top-altitude(z+d*.5,x+w*.3),z+d*.5+.18,Math.min(top*.7,6.5),1.6,0)
  cover(x,z,w,d,top+.44)
 }
 function containerYard(x,z,idx){
  const cols=[blue,red,brass,iron]
  for(let k=-1;k<=1;k++){
   const cz=z+k*3.35,rot=(k===0&&(idx%2))?.14:0
   K(x,0,cz,7.6,2.65,2.55,cols[(idx+k+4)%4])
   for(let r0=-3;r0<=3;r0++)B(x+r0*1.02,1.34,cz+1.31,.12,2.45,.08,iron)
   if(k===0&&idx%3!==0)K(x+.4,2.65,cz,7.4,2.6,2.5,cols[(idx+2)%4])
  }
  // Stacked timber & steel pipe rack + overgrown yard bushes
  K(x-6.2,0,z-2.2,2.4,.85,5.6,wood)
  for(let p0=-2;p0<=2;p0++)R(x-6.2,1.12,z-2.2+p0*.36,x-6.2+4.8,1.12,z-2.2+p0*.36,.13,iron,8)
  if(ctx.wild){
   ctx.wild.tree(x+6.4,z+4.4,7.8+r()*3.4,h-altitude(z+4.4,x+6.4))
   ctx.wild.bush(x-5.2,z+4.6,1.15,h-altitude(z+4.6,x-5.2))
   ctx.wild.grass(x+5.4,z-4.2,1.35,h-altitude(z-4.2,x+5.4))
  }
 }
 // Populate the wide vacant central & flank blocks (strictly clear of x=-152, x=174, z=-827/-732/-637 cross streets & south portals!)
 const northBlocks=[
  [-38,-882,22,26,3],[-38,-786,20,38,4],[-38,-686,20,36,3],
  [128,-882,22,26,3],[128,-786,20,38,3],[128,-686,20,36,4],
  [-268,-788,22,42,3],[-268,-686,22,40,4],[268,-788,22,42,3],[268,-686,22,40,3]
 ]
 northBlocks.forEach((b,i)=>yardBlock(...b,i))
 ;[[-108,-882],[-108,-784],[-108,-686],[22,-882],[22,-786],[22,-686],[-268,-882],[268,-882]].forEach(([cx,cz],i)=>containerYard(cx,cz,i))
 // Pocket roadside groves & timber bicycle sheds along the white cross-streets
 for(const z of [-814,-745,-719,-650]){
  for(const x of [-114,-66,-14,34,116,144]){
   if(ctx.wild){
    ctx.wild.tree(x,z,6.8+r()*3.8,h-altitude(z,x))
    ctx.wild.bush(x+1.6,z+(r()-.5)*1.8,.95+r()*.4,h-altitude(z,x+1.6))
    ctx.wild.grass(x-1.4,z,.95,h-altitude(z,x-1.4))
   }
  }
 }
 // Tall chimney clusters and a second bank beyond the freight yard.
 for(let j=-12;j<=12;j++){
  const x=j*29,z=-951-r()*80
  R(x,-4,z,x,32+r()*60,z,10.4,j%3?foot:wall,14,7)
  if(j%3===0)R(x,22,z,x,99+r()*40,z,3.07,iron,16,2)
 }
}

