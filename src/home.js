import {domestic} from './parlor.js'
import {seed,paper,texture} from './core.js';

// North Court. Room coordinates start at the stairwell block's lot centre.
export function homes(ctx){
 const {T,mat,wild,sign}=ctx,R=seed(820039),{PI,sin,cos,hypot}=Math,H=PI*.5;
 const plaster=c=>mat(c,'concrete'),wood=c=>mat(c,'wood'),metal=c=>mat(c,'rust');
 const cream=mat(0xb8b29f,'concrete'),grey=mat(0x88877e,'concrete'),dark=mat(0x636058,'concrete'),jade=mat(0x5e7060,'concrete'),mint=mat(0x7c8f7e,'concrete'),sand=mat(0x9a9280,'concrete'),peach=mat(0x9e7d6c,'concrete'),coal=mat(0x3a3732,'concrete'),tile=mat(0x6e746f,'concrete');
 const birch=mat(0xa89278,'wood'),oak=mat(0x886b52,'wood'),walnut=mat(0x5a4332,'wood'),char=mat(0x3c342d,'wood');
 const iron=mat(0x5e5348,'rust'),rust=mat(0x7d4c34,'rust'),enamel=mat(0xb8b29e,'concrete'),rail=mat(0x595954,'rust'),teal=mat(0x466360,'rust'),brass=mat(0xa68952,'rust');
 const cloth=mat(0x84695c,'plain'),sky=mat(0x6f7e88,'plain'),leather=mat(0x5b382c,'wood'),velvet=mat(0x694035,'plain'),blue=mat(0x384e51,'plain');
 const soot=mat(0x20231f),glass=mat(0x4c6b6e,'glass'),mud=mat(0x464336),green=mat(0x475930,'moss');
 let X=-252,Z=-252,Y=.16;
 function b(x,y,z,w,h,d,m,t=0,rx=0,rz=0){ctx.box(X+x,Y+y,Z+z,w,h,d,m,t,rx,rz)}
 function ch(x,y,z,w,h,d,m,t=0,rx=0,rz=0,rad=.035){ctx.chamfer(X+x,Y+y,Z+z,w,h,d,m,t,rx,rz,rad)}
 function hit(x,z,w,d,y,h,t=0){ctx.block(X+x,Z+z,w,d,Y+y,Y+y+h,t)}
 function wall(x,z,w,h,d,m,y=0,t=0){b(x,y+h*.5,z,w,h,d,m,t);hit(x,z,w,d,y,h,t)}
 function vwall(x,z,w,h,d,m,y=0,t=0){b(x,y+h*.5,z,w,h,d,m,t)}
 function rod(x,y,z,u,v,w,r,m,n=6,s=r){ctx.rod(x+X,y+Y,z+Z,u+X,v+Y,w+Z,r,m,n,s)}
 function pot(x,z,y,h,r,m,t=r,n=12){rod(x,y,z,x,y+h,z,r,m,n,t)}
 function ivy(x,y,z,len,w=1.2,t=0){wild.vine(X+x,Y+y,Z+z,Math.min(len,y+Y-.13),w,t)}
 function tree(x,z,h){wild.tree(X+x,Z+z,h,Y)}
 function label(txt,x,y,z,w,h,t=0,bg='#405852'){
  b(x,y,z,w,h,.043,sign(txt,w,h,bg,'#e1d8b8'),t)
 }
 function broken(x,z,n=16,s=1){
  for(let i=0;i<n;i++){
   let t=R()*2*PI,q=R(),a=x+q*s*2.35*cos(t),c=z+q*s*2.35*sin(t);
   let h=s*(.11+R()*.38),u=s*(.42+R()*1.23);
   b(a,h*.5+s*(.1-.28*q),c,u,h,s*(R()*.82+.41),[grey,cream,char,dark,peach,green,iron][i%7],R()*PI,R()-.56,R()-.38)
  }
  if(s>1)hit(x,z,s*2.76,s*2.76,0,s*.57)
 }
 function cracks(x,y,z,n=3,t=0){
  for(let i=0;i<n;i++){
   let u=(R()-.5)*.8,v=y+R()*.3;
   for(let j=0;j<4;j++){
    let dx=(R()-.51)*.28,dy=.04+.22*R(),a=u+dx;
    rod(x+cos(t)*u,v,z-sin(t)*u,x+cos(t)*a,v-dy,z-sin(t)*a,.009,coal,4);
    u=a;v-=dy
   }
  }
 }
 // Locally drawn keepsakes. Warm faded prints, cracked negative, hand-painted landscape.
 function print(family){
  let g=paper(512,352),r=seed(family?900:357);
  let fill=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  const mark=(x,y,w,h,c)=>{
   g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,2*PI);g.fill()
  };
  fill('#dfd1af',0,0,512,352);
  for(let j=0;j<300;j++)fill('rgb('+(177+j*.21)+','+(185+j*.12)+','+(157+j*.09)+')',20,j+19,472,1);
  mark(373,98,33,33,'#f1deb2');
  g.save();g.beginPath();g.rect(20,19,472,307);g.clip();
  for(let i=0;i<3;i++)for(let j=0;j<469;j++){
   let h=105+i*38+sin(j*.025+i)*24+sin(j*.05)*9+r()*12;
   fill(['#939984','#778470','#5c6959'][i],19+j,h,2,218)
  }
  fill('#acb2a1',9,210,485,153);
  for(let j=0;j<245;j++)fill(r()<.4?'#bbbc9b':'#9b9d8b',r()*489,r()*120+209,r()*32+2,1.3);
  for(let i=0;i<14;i++){
   let x=r()*140;
   fill('#595141',x,190,2,65);
   for(let j=0;j<12;j++)mark(x+(r()-.5)*19,209-j*6,5+r()*14,8+r()*9,'#4e5e49')
  }
  if(family){
   fill('#695a49',20,272,477,6);fill('#786857',20,298,477,7);
   for(let [x,y,j]of [[186,137,0],[314,128,1],[254,194,2]]){
    let c=['#815943','#564d43','#bba775'][j];
    mark(x,y+128,53,107,c);mark(x,y,33,39,'#3f3933');mark(x,y+7,27,32,'#bc9270');
    mark(x-1,y-22,27,14,'#413832');
    fill('#795540',x-11,y+19,22,2);
    for(let i of [-1,1])mark(x+i*11,y+1,3,2,'#5a4432');
    fill('#aba58a',x-3,y+42,6,78)
   }
  }
  g.restore();
  for(let i=0;i<8200;i++){g.globalAlpha=r()*.4;fill(i%2?'#44392d':'#eadbbb',r()*512,r()*352,1+r()*2,1+r()*2)}
  g.globalAlpha=.72;g.strokeStyle='#c9b797';g.lineWidth=1.31;g.beginPath();
  g.moveTo(6,84);g.lineTo(122,126);g.lineTo(107,128);g.lineTo(217,180);g.stroke();
  const m=new T.MeshStandardMaterial({map:texture(g,4),roughness:.42,metalness:.03});
  if(ctx.assets)ctx.assets.bindMaterial(m,family?'photo_family':'photo_tram',{clamp:true,useRoughness:false,useAO:false});
  return m
 }
 const portrait=print(true),landscape=print(false);
 function frame(x,y,z,w,t,m=portrait){
  ch(x,y,z,w,w*.721,.071,walnut,t,0,0,.022);b(x+.043*sin(t),y,z+.043*cos(t),w*.9,w*.617,.022,m,t)
 }
 function stairwell(){
  // Slab cut-out, 18 concrete steps, a continuous wooden rail on both sides.
  const floor=(x0,x1,z0,z1)=>{
   wall((x0+x1)/2,(z0+z1)/2,x1-x0,.24,z1-z0,grey,3.36);
   b((x0+x1)/2,3.598,(z0+z1)/2,x1-x0,.006,z1-z0,sand)
  };
  floor(-12.72,7.19,-9.16,9.17);floor(9.81,12.72,-9.16,9.17);
  floor(7.19,9.81,-9.16,-1.5);floor(7.19,9.81,4.8,9.17);
  for(let j=0;j<18;j++){
   let v=4.8-.35*(j+.5),h=.2*(j+1);
   wall(8.5,v,2.62,h,.35,grey);
   b(8.5,h-.025,v+.153,2.59,.047,.05,rail);
   if(j%2===0)for(let u of [7.28,9.72])rod(u,h-.05,v,u,h+.97,v,.041,iron)
  }
  for(const u of [7.26,9.74]){
   rod(u,1.05,4.8,u,4.65,-1.5,.073,walnut,8);
   for(let j=0;j<9;j++)hit(u,4.45-j*.7,.16,.71,.4*j,1.35);
   wall(u,1.64,.134,.98,6.32,teal,3.6);
   b(u,4.61,1.64,.21,.084,6.43,walnut)
  }
  wall(8.5,4.88,2.69,.99,.14,teal,3.6);
  b(8.5,4.63,4.88,2.86,.11,.21,walnut);
  wall(6.7,.1,.24,3.36,9.56,cream);
  wall(10.31,1.7,.24,3.36,6.29,mint);
  b(8.46,2.74,5.08,2.12,.66,.095,oak);
  label('上 楼  ↑  201',8.46,2.73,5.156,2.01,.57,0,'#366358');
  label('201　→',1.87,1.65,4.97,1.54,.59);
  b(1.86,1.66,4.91,1.76,.71,.08,walnut);
  label('二 层　 201  ←',8.48,5.17,-8.78,2.72,.69);
  label('201',6.69,5.32,-2.02,.72,.36,H,'#70442f');
  b(8.45,3.21,5.01,.064,.38,.064,rail);
  // Landing, missing tiles and incoming rain through a failed roof.
  cracks(8.44,5.97,-8.794,4);
  for(let i=0;i<29;i++){
   b(7.15+R()*3.34,3.617,-6.14-R()*2.2,.13+R()*.23,.041,.09+R()*.22,R()<.5?dark:mint,R()*PI)
  }
 }
 function pane(x,z,w,sg,shade,ruined){
  // Windows span one bay. Missing panes open the rooms to daylight and weather.
  const edge=z+sg*.21;
  wall(x,z,w,.87,.34,shade);
  wall(x,z,w,.64,.34,shade,2.72);
  for(let side of [-1,1]){
   wall(x+side*(w*.5-.24),z,.48,1.87,.34,shade,.86);
   b(x+side*(w*.5-.49),1.79,z,.098,1.89,.16,teal)
  }
  // The rebate sits behind the facade, between the weathered drip and the
  // interior stool. The two sliding tracks are offset, including their glass.
  b(x,.884,z+sg*.105,w-.67,.088,.469,grey);
  b(x,.851,z+sg*.329,w-.67,.063,.052,dark);
  b(x,.887,z-sg*.151,w-.86,.079,.173,birch);
  b(x,2.685,z,w-.95,.072,.149,teal);
  for(const d of [-1,1])b(x,.951,z+d*.043,w-.95,.054,.032,rail);
  b(x,2.28,z,w-.95,.081,.13,teal);
  for(let j=0;j<4;j++){
   const d=(w-.97)/4,u=x+(j-1.5)*d,track=z+sg*(j%2?.043:-.043);
   if(j!==0&&R()>.14)b(u-d*.5,2.487,z,.055,.344,.104,teal);
   if(R()<.46)b(u,2.485,z,d-.059,.339,.012,mat(0x527477,'pane'));
   const intact=!ruined&&R()<.32;
   if(intact)b(u,1.605,track,d-.102,1.168,.012,mat(0x527477,'pane'));
   if(intact||!ruined){
    for(let s of [-1,1]){
     b(u+s*(d/2-.022),1.608,track,.053,1.267,.055,teal);
     b(u,1.605+s*.601,track,d-.088,.068,.055,teal)
    }
    if(j===1||j===2){
     const a=u+(j===1?1:-1)*(d/2-.034);
     b(a,1.48,track-sg*.042,.062,.197,.038,iron);
     b(a,1.49,track-sg*.079,.029,.14,.044,brass)
    }
   }
  }
  if(ruined&&R()<.52){
   // A slipped sash hangs by its upper corner, open all the way through.
   const a=x-.49,top=2.24,tilt=.245;
   for(const s of [-1,1]){
    b(a+s*.466,top-.645*cos(tilt),z+sg*(.062+.645*sin(tilt)),.055,1.31,.067,teal,0,-sg*tilt);
    const along=.645+s*.616;
    b(a,top-along*cos(tilt),z+sg*(.062+along*sin(tilt)),.902,.064,.067,teal,0,-sg*tilt)
   }
   rod(a-.464,1.49,z+.062*sg,a-.464,1.39,z+.278*sg,.013,iron)
  }
  if(R()<.38)ivy(x+R()*1.2,2.94,edge,1.91,.92,sg>0?0:PI)
 }
 function entry(){
  // Steel jambs, a folded rain gutter and paired gussets, with the original
  // entrance clearance and the original angular footprint of the door leaf.
  for(const s of [-1,1]){
   b(s*1.584,1.29,9,.102,2.58,.49,teal);
   b(s*1.628,1.22,8.751,.136,2.44,.036,oak);
   b(s*1.746,2.308,9.273,.106,.61,.094,iron);
   rod(s*1.746,2.054,9.286,s*1.746,2.561,10.245,.039,iron);
   b(s*1.746,2.55,9.811,.098,.077,1.248,iron);
   b(s*2.174,2.685,9.831,.057,.225,1.424,teal)
  }
  b(0,2.525,9,3.124,.124,.43,teal);
  b(0,2.68,9.67,4.38,.19,1.67,dark);
  b(0,2.634,10.495,4.43,.152,.117,teal);
  b(0,2.716,10.573,4.44,.046,.039,iron);
  for(const s of [-1,1])b(s*.513,2.571,9.883,.97,.061,.16,enamel);
  b(0,3.09,9.243,4.096,.618,.061,rail);
  b(2.08,1.96,9.238,.757,.45,.029,iron);
  label('北 苑 宿 舍　2 栋',0,3.09,9.293,4.01,.56);
  label('2　单 元',2.08,1.96,9.27,.72,.41);
  const a=1.37,c=cos(a),s=sin(a);
  const at=(u,v)=>[-1.72+u*c+v*s,8.37-u*s+v*c];
  const panel=(u,y,v,w,t,d,m)=>{
   const [px,pz]=at(u,v);b(px,y,pz,w,t,d,m,a)
  };
  for(const side of [-1,1]){
   panel(.684*side,1.22,0,.112,2.42,.091,teal);
   panel(0,.468,side*.038,1.286,.713,.024,teal);
   panel(0,.136,side*.058,1.267,.14,.023,rail);
   panel(.684,1.084,side*.068,.089,.294,.041,iron);
   panel(.576,1.142,side*.104,.246,.033,.049,brass)
  }
  for(const y of [.062,.859,1.971,2.379])panel(0,y,0,1.286,.098,.09,teal);
  for(let i=-3;i<=3;i++)panel(i*.166,1.419,0,.027,1.064,.035,rail);
  panel(0,2.176,0,1.258,.319,.018,glass);
  const [hx,hz]=at(-.728,0);
  for(const y of [.21,1.11,2.08])pot(hx,hz,y,.143,.047,iron);
  hit(-1.72,8.37,1.48,.092,0,2.43,a)
 }
 function facade(level){
  Y=.16+level*3.6;
  for(let i=0;i<5;i++){
   let u=-10.08+5.04*i;
   pane(u,-9,5.04,-1,level?grey:mint,level&&i%2===1);
   if(level===0&&i===2){
    for(let j of [-1,1])wall(j*2.04,9,.96,2.62,.45,jade);
    wall(0,9,5.04,.74,.45,cream,2.62);
    entry();
   }else pane(u,9,5.04,1,level?cream:jade,i===0||i===4);
  }
  for(let i of [-1,1]){
   for(let j=0;j<3;j++){
    let v=-6+j*6;
    wall(i*12.61,v,.34,.92,6,level?grey:jade);
    wall(i*12.61,v,.34,.61,6,level?grey:jade,2.75);
    for(let d of [-1,1])wall(i*12.61,v+d*2.36,.34,1.83,1.28,level?grey:jade,.92);
    b(i*12.694,.936,v,.455,.079,3.71,grey);
    b(i*12.5,.949,v,.217,.067,3.53,birch);
    for(let side of [-1,1]){
     b(i*12.61,1.82,v+side*1.691,.153,1.83,.077,teal);
     b(i*12.61,1.846+side*.843,v,.144,.069,3.382,rail)
    }
    b(i*12.61,1.81,v,.14,1.83,.11,teal);
    b(i*12.61,2.02,v,.16,.081,3.54,teal);
    if(R()<.57)b(i*12.61,2.4,v+.84,.014,.69,1.67,mat(0x527477,'pane'));
   }
   for(let u of [-12.22,-7.53,7.53,12.22])b(u,1.7,i*9.21,.23,3.38,.18,grey)
  }
 }
 function table(x,z,w,d,h=.76,m=oak){
  ch(x,h-.041,z,w,.082,d,m,0,0,0,.024);hit(x,z,w,d,h-.082,.082);
  b(x,h-.11,z,w-.26,.065,d-.24,walnut);
  for(let u of [-1,1])for(let v of [-1,1])ch(x+u*(w*.5-.108),h*.48,z+v*(d*.5-.104),.082,h-.04,.082,walnut,0,0,0,.016)
 }
 function chair(x,z,t=0,m=walnut){
  ch(x,.447,z,.49,.074,.47,m,t,0,0,.022);hit(x,z,.49,.47,.41,.074,t);
  for(let i of [-1,1]){
   let u=x+i*.19*cos(t),v=z-i*.19*sin(t);
   ch(u+.19*sin(t),.48,v+.19*cos(t),.056,.96,.052,m,t,0,0,.014);
   ch(u-.19*sin(t),.22,v-.19*cos(t),.056,.44,.052,m,t,0,0,.014);
  }
  for(let y of [.68,.86])ch(x+.19*sin(t),y,z+.19*cos(t),.441,.086,.051,m,t,0,0,.016)
 }
 function cup(x,y,z,m=enamel){
  pot(x,z,y,.13,.048,m,.058);pot(x,z,y+.129,.003,.049,soot);
  rod(x+.05,y+.116,z,x+.091,y+.106,z,.011,m);rod(x+.091,y+.106,z,x+.08,y+.03,z,.012,m);rod(x+.08,y+.03,z,x+.04,y+.022,z,.01,m)
 }
 function sofa(x,z){
  ch(x,.19,z,.99,.38,3.56,leather,0,0,0,.045);hit(x,z,.99,3.56,0,.38);
  ch(x+.43,.68,z,.27,.87,3.57,cloth,0,0,-.116,.05);
  for(let j of [-1,0,1]){
   ch(x-.108,.416,z+j*1.04,.81,.213,1.005,j===1?leather:cloth,0,R()*.1-.05,.043,.06);
   ch(x+.232,.78,z+j*1.04,.26,.62,1.006,leather,0,0,-.18,.055)
  }
  for(let j of [-1,1])ch(x-.039,.52,z+1.68*j,.99,.461,.23,cloth,0,0,0,.055);
  ch(x-.18,.68,z-.82,.34,.59,.63,sky,.18,.42,-.49,.07);
  ch(x-.04,.64,z+1.25,.25,.58,.67,jade,-.11,-.26,-.37,.07);
  // Torn upholstery.
  for(let j=0;j<7;j++)b(x-.51,.48+R()*.065,z+R()*.5,.135,.043,.094,j%2?sand:dark,R(),R(),R())
 }
 function tv(x,z){
  ch(x,.28,z,.76,.56,2.7,walnut,0,0,0,.03);hit(x,z,.76,2.7,0,.56);
  ch(x,.568,z,.81,.048,2.76,oak,0,0,0,.016);
  for(let i of [-1,0,1]){
   ch(x+.4,.3,z+i*.84,.046,.414,.79,oak,0,0,0,.012);
   ch(x+.44,.37,z+i*.84,.061,.041,.19,brass,0,0,0,.01)
  }
  ch(x,.632,z,.55,.13,.63,rail,0,0,0,.025);
  ch(x,.981,z,.56,.67,.91,char,0,0,0,.048);
  ch(x+.272,.981,z,.099,.6,.84,soot,0,0,0,.026);
  b(x+.335,.981,z+.072,.045,.53,.62,glass);
  for(let n=0;n<6;n++)b(x+.328,.81+.029*n,z-.315,.021,.012,.12,rail);
  for(let i of [.07,.17])rod(x+.324,1+i,z-.306,x+.371,1+i,z-.306,.037,grey,8);
  for(let i of [-1,1])rod(x,1.31,z,x+.03,1.89,z+.44*i,.012,iron);
  cracks(x+.361,1.112,z+.05,1,H);
  for(let j=0;j<6;j++)b(x+.098,.58+j*.028,z+1.03,.22,.025,.17,j%2?soot:grey,j*.23);
  frame(x, .76,z-1.04,.49,H)
 }
 function apartment(){
  Y=3.76;
  // Central aisle continues from the upper landing through the 201 entrance.
  wall(6.52,-6.8,.22,3.36,4.36,cream);
  wall(6.52,3.31,.22,3.36,11.38,cream);
  wall(6.52,-3.5,.22,.87,2.24,cream,2.49);
  for(let v of [-4.62,-2.36])b(6.52,1.253,v,.31,2.51,.126,oak);
  b(6.52,2.458,-3.49,.31,.152,2.47,oak);
  wall(5.58,-2.22,1.91,2.37,.092,teal,0,.115);
  ch(5.63,1.72,-2.27,1.46,.79,.069,green,.12,0,0,.018);
  // Raised trim on both faces, aligned to the original leaf and its collision box.
  for(const d of [-1,1]){
   const join=(u,y,w,h,t,m)=>ch(5.58+u*cos(.115)+d*.054*sin(.115),y,-2.22-u*sin(.115)+d*.054*cos(.115),w,h,t,m,.115,0,0,.006)
   for(const u of [-.871,0,.871])join(u,1.18,.065,2.29,.032,oak)
   for(const v of [.102,.941,1.254,2.273])join(0,v,1.82,.076,.035,oak)
   for(const u of [-.43,.43])join(u,.518,.706,.648,.021,jade)
   if(d===1)for(const v of [.27,1.19,2.08])rod(6.498,v,-2.344,6.498,v+.15,-2.344,.029,brass,10)
  }
  // Brass escutcheon backplate, spindle and lever handle on the 201 door.
  ch(4.81,1.08,-2.31,.072,.22,.024,brass,.115,0,0,.008);
  rod(4.81,1.11,-2.31,4.81,1.11,-2.41,.015,brass,10);
  ch(4.88,1.11,-2.42,.15,.026,.024,brass,.115,0,0,.009);
  rod(4.81,1.02,-2.31,4.81,1.02,-2.33,.014,soot,8);
  for(let v of [-7.19,-1.03])wall(-3.31,v,.21,3.37,v<-4?3.62:2.47,cream);
  wall(-3.31,-3.83,.21,.94,3.18,cream,2.42);
  // Interior doorway timber casings and living-room baseboards.
  for(let v of [-5.38,-2.24])ch(-3.31,1.21,v,.29,2.44,.095,oak,0,0,0,.016);
  ch(-3.31,2.44,-3.81,.3, .11,3.26,oak,0,0,0,.018);
  for(let u of [1.14,3.5])ch(u,1.19,.22,.095,2.4,.28,oak,0,0,0,.016);
  ch(2.32,2.4,.22,2.48,.11,.29,oak,0,0,0,.018);
  b(-2.63,.07,.09,7.4,.14,.04,walnut);b(5.01,.07,.09,2.94,.14,.04,walnut);
  b(6.39,.07,-6.8,.04,.14,4.34,walnut);b(-3.18,.07,-7.19,.04,.14,3.58,walnut);
  b(1.6,.07,-8.82,9.8,.14,.04,walnut);
  // Dangling ceiling conduit pipe near the collapsed opening.
  rod(1.8,3.36,-3.8,1.92,2.62,-3.65,.022,iron,6);
  rod(1.92,2.62,-3.65,2.14,2.18,-3.55,.018,rail,6);
  pot(2.14,-3.55,2.04,.14,.052,enamel,.024,10);
  wall(-8.14,-7.16,.21,3.36,3.52,mint);wall(-8.14,-1.8,.21,3.36,3.93,mint);
  wall(-8.14,-4.58,.21,.98,1.78,mint,2.38);
  for(let [x,w]of [[-10.39,4.56],[-2.63,7.44],[5.01,2.98]])wall(x,.22,w,3.36,.2,cream);
  wall(-7.23,.22,1.77,.98,.2,cream,2.38);
  wall(2.31,.22,2.43,.98,.2,cream,2.38);
  wall(-2.39,4.58,.23,3.36,8.77,cream);
  for(let v of [3.04,6.51])wall(10.98,v,2.83,1.44,.54,jade);
  wall(11.04,-6.17,1.61,1.92,.74,walnut);
  for(let i=0;i<5;i++)b(11.04,.09+.4*i,-5.77,1.47,.089,.37,oak);
  // Writing desk top is clear at world (-252, 4.52, -257).
  table(0,-5,2.27,1.09,.76,birch);
  b(-.76,.49,-5.13,.56,.46,.74,walnut);
  for(let j=0;j<2;j++){
   b(-.76,.4+.22*j,-4.74,.51,.19,.04,oak);
   b(-.76,.4+.22*j,-4.711,.11,.052,.04,brass)
  }
  pot(-.86,-5.28,.76,.042,.163,iron);
  rod(-.86,.8,-5.28,-.85,1.36,-5.28,.019,teal);
  rod(-.85,1.36,-5.28,-.59,1.51,-5.23,.026,teal);
  rod(-.58,1.51,-5.22,-.521,1.34,-5.17,.064,teal,10,.158);
  pot(-.54,-5.18,1.317,.077,.054,enamel);
  frame(.78,.97,-5.36,.509,-.26);
  for(let j=0;j<4;j++)b(.922,.782+.038*j,-4.849,.282,.033,.41,[walnut,jade,cream,cloth][j],.13+j*.047);
  chair(-1.29,-4.24,-.56);sofa(4.74,-6.59);tv(-2.63,-6.79);
  b(.52,.018,-5.61,5.86,.029,4.52,blue,.023);
  for(let x of [-2.18,-1.99,3.04,3.21])b(x,.039,-5.597,.065,.016,4.25,sand,.023);
  for(let i=0;i<14;i++)b(-2.07+i*.404,.036,-7.48,.21,.012,.21,cloth,.79);
  // A single speaker, a cracked radio and the sleeves of old cassette albums.
  wall(.17,-8.22,2.4,.78,.72,oak);
  b(.17,1.07,-8.21,1.34,.57,.46,walnut);
  b(.17,1.08,-7.963,.78,.43,.037,soot);
  b(.17,1.17,-7.933,.68,.131,.03,mint);
  for(let j=0;j<6;j++)b(-.11+.11*j,.944,-7.918,.084,.093,.05,j===0?metal(0x9b4838):cream);
  for(let i of [-1,1]){
   rod(.17+i*.522,1.067,-8.04,.17+i*.522,1.067,-7.921,.112,rail,16);
   rod(.17+i*.522,1.067,-7.93,.17+i*.522,1.067,-7.9,.082,soot,16)
  }
  frame(6.34,1.82,-6.67,1.84,-H,landscape);
  frame(-.75,1.68,.072,1.26,PI);frame(-2.1,1.83,.072,.77,PI,landscape);
  cracks(2.61,2.71,-8.814,2);
  ivy(1.71,3.32,-8.33,2.52,1.38);ivy(5.81,3.22,-7.53,1.81,.81,-H);
  kitchen();bathroom();bedroom(-8.47,5.94,1);bedroom(.6,5.97,0);
  broken(4.94,4.16,15,.61);broken(-11.09,2.15,11,.57);
  for(let j=0;j<48;j++){
   let x=R()*13-5.8,z=R()*12-7.4;
   if(z<-2&&z>-5.92)continue;
   b(x,.032,z,.11+R()*.31,.033,.047+R()*.18,[grey,dark,jade,green][j%4],R()*PI,.031)
  }
 }
 function kitchen(){
  const z=-8.22;
  wall(-5.71,z,4.17,.944,1.03,mint);
  b(-5.71,.989,z,4.26,.105,1.13,grey);
  for(let j=0;j<5;j++){
   let x=-7.287+.785*j;
   b(x,.48,-7.669,.758,.797,.063,j%2?jade:oak);
   b(x,.729,-7.599,.263,.041,.061,rail)
  }
  b(-6.84,1.042,z,1.27,.039,.71,rail);b(-6.84,1.067,z,1.13,.012,.59,glass);
  rod(-6.86,1.04,-8.595,-6.86,1.43,-8.595,.034,iron);
  rod(-6.86,1.43,-8.595,-6.86,1.43,-8.235,.032,iron);
  rod(-6.86,1.43,-8.235,-6.86,1.33,-8.235,.03,iron);
  b(-4.42,1.087,z,1.43,.102,.89,rail);
  for(let i of [-1,1])pot(-4.42+.342*i,z,1.13,.058,.241,soot);
  pot(-4.12,z,1.175,.297,.223,iron,.25);pot(-4.12,z,1.467,.055,.269,enamel,.117);
  pot(-4.12,z,1.52,.059,.058,soot);
  rod(-4.3,1.36,z,-4.59,1.45,z,.036,walnut);
  wall(-7.51,-2.42,.97,2.07,1.27,enamel);
  b(-6.99,1.39,-2.42,.09,.062,1.24,rail);
  for(let y of [.86,1.66])b(-6.939,y,-2.81,.069,.368,.065,rail);
  b(-6.934,1.691,-2.232,.013,.28,.201,sand);
  table(-5.06,-2.11,1.74,1.22);chair(-5.55,-1.07,.15);chair(-4.31,-3.02,PI+.28);
  // Lunch interrupted. One empty bowl, one bowl of rice and a shared plate.
  pot(-5.11,-2.11,.76,.03,.146,enamel,.269);pot(-5.11,-2.11,.79,.014,.225,dark);
  for(let i=0;i<19;i++){
   let t=i*2.39,w=R()*.18;
   b(-5.11+w*cos(t),.821,-2.11+w*sin(t),.052,.036,.042,[green,sand,mud,rust][i%4],t)
  }
  for(let i of [-1,1]){
   let x=-5.06+i*.487,z=-2.11-i*.26;
   pot(x,z,.76,.112,.063,enamel,.14);pot(x,z,.87,.01,.123,i===1?cream:dark);
   if(i===1)pot(x+.048,z,.874,.047,.07,cream,.027);
   for(let j=0;j<2;j++)b(x-.17,.777,z+.019*j,.009,.012,.294,walnut,.31+j*.09);
  }
  cup(-4.36,.76,-1.826);cup(-5.66,.76,-2.51,sky);
  rod(-5,3.34,-2.14,-5,2.33,-2.14,.026,rail);pot(-5,-2.14,2.16,.22,.264,green,.081)
 }
 function bathroom(){
  b(-10.31,.017,-4.37,4.23,.027,8.65,tile);
  for(let j=0;j<11;j++)b(-12.28+j*.392,.034,-4.36,.012,.007,8.59,dark);
  for(let j=0;j<20;j++)b(-10.29,.033,-8.53+j*.441,4.23,.007,.012,dark);
  let u=-11.48,v=-6.93;
  wall(u,v,1.39,.53,2.91,cream);b(u,.545,v,1.24,.037,2.76,dark);
  b(u,.561,v,1.11,.028,2.61,jade);
  for(let i of [-1,1])b(u+i*.62,.58,v,.15,.13,2.93,cream);
  rod(-11.53,.61,-8.48,-11.53,2.52,-8.48,.048,iron);
  rod(-11.53,2.52,-8.48,-11.41,2.42,-7.86,.047,iron);
  pot(-11.41,-7.86,2.33,.092,.14,rail,.063);
  wall(-11.99,-2.13,.82,.829,1.61,char);b(-11.99,.88,-2.13,.89,.091,1.67,cream);
  pot(-11.86,-2.1,.917,.037,.31,jade);
  b(-12.41,1.71,-2.13,.096,1.25,1.12,walnut);b(-12.33,1.71,-2.13,.077,1.07,.94,glass);
  cracks(-12.281,2.02,-2.14,1,H);
  wall(-9.46,-7.91,.73,.68,1.29,tile);
  b(-9.46,.89,-8.429,.681,.59,.29,cream);pot(-9.46,-7.72,.674,.042,.311,cream);pot(-9.46,-7.72,.713,.01,.211,dark);
  rod(-9.37,1.84,-.012,-10.78,1.84,-.012,.03,iron);
  b(-10.21,1.443,-.056,.52,.86,.101,sky,0,.044,-.074)
 }
 function bedroom(x,z,k){
  wall(x,z,2.29,.47,3.13,walnut);b(x,.52,z,2.18,.28,3.08,cream);
  b(x,.83,z+1.54,2.35,.96,.128,oak);
  for(let i of [-1,1])b(x+i*.51,.77,z+.831,.83,.192,.513,i===1?grey:mint,i*.21);
  b(x,.716,z-.66,2.21,.198,1.86,k?blue:velvet,.07,.009);
  for(let j=0;j<7;j++)b(x-.02,.826,z-1.31+j*.18,2.05,.021,.033,j%2?sand:cloth,.07);
  table(x+1.94,z+.87,1.01,.92,.6);
  frame(x+2.01,.819,z+1.13,.545,PI-.17,k?portrait:landscape);
  cup(x+1.71,.611,z+.91);
  let u=k?-11.6:5.54;
  wall(u,z-1.23,1.29,2.57,3.89,oak);
  for(let i=0;i<5;i++){
   let v=z-2.73+i*.744;
   b(u+(k?.68:-.68),1.31,v,.084,2.4,.711,i===2?walnut:birch);
   b(u+(k?.748:-.748),1.31,v-.24,.06,.24,.057,brass)
  }
  if(k)ivy(-9.01,3.19,7.94,2.18,1.43,PI)
 }
 function lobby(){
  Y=.16;
  wall(3.21,4.76,6.91,3.36,.24,mint);
  wall(-6.07,4.76,6.83,3.36,.24,mint);
  wall(-1.41,4.76,2.4,.86,.24,mint,2.5);
  for(let j=0;j<4;j++)for(let i=0;i<5;i++){
   let x=3.28+i*.694,y=.81+.398*j;
   b(x,y,5.013,.663,.372,.283,i===j?iron:teal);
   b(x,y+.073,5.163,.42,.043,.018,soot);
   b(x-.129,y-.073,5.165,.205,.069,.023,cream)
  }
  b(-5.41,1.66,4.976,3.83,1.93,.19,walnut);
  b(-5.41,1.66,5.081,3.64,1.76,.051,jade);
  label('住 户 公 告',-5.31,2.28,5.121,2.24,.35);
  for(let i=0;i<42;i++)R();
  domestic(ctx,b,rod,pot,X,Y,Z)
  bench(-6.31,5.76);
  wall(-4.81,-2.16,.19,3.36,13.4,jade);
  wall(1.48,-6.83,.21,3.36,4.29,jade);wall(1.48,2.01,.21,3.36,5.27,jade);
  for(let j=0;j<4;j++){
   let x=2.8+j*1.27;
   wall(x,-8.07,1.19,1.41,1.07,enamel);
   rod(x,.671,-7.63,x,.671,-7.43,.471,rail,16);rod(x,.671,-7.43,x,.671,-7.382,.387,glass,16);
   b(x,1.21,-7.481,.8,.147,.079,teal)
  }
  lineDry(-8.97,-4.32,2.43);
  // Matching tile pieces left mid-game in the common room.
  table(-1.61,-2.57,1.73,1.73,.793);b(-1.61,.812,-2.57,1.62,.038,1.62,mat(0x28594c));
  for(let i=0;i<4;i++){
   let t=H*i;
   chair(-1.61+1.57*sin(t),-2.57+1.57*cos(t),t+.061);
  }
  for(let i=0;i<30;i++)R();
  frame(-3.01,1.84,-8.73,1.94,0,landscape);
  sofa(-7.09,.26);broken(-9.51,-7.48,21,1.03);
  broken(3.6,.24,16,.91);broken(-11.11,6.83,17,.91)
 }
 function bench(x,z){
  for(let u of [-1,1])wall(x+u*.88,z,.146,.489,.6,rail);
  for(let j=0;j<4;j++)b(x,.529,z-.24+j*.16,2.34,.091,.146,oak);
  for(let j=0;j<3;j++)b(x,.72+j*.176,z-.29,2.34,.16,.069,oak)
 }
 function lineDry(x,z,y){
  for(let i of [-1,1])wall(x+2.32*i,z,.076,y,.076,iron);
  rod(x-2.32,y,z,x+2.32,y,z,.022,iron,5);
  for(let i=0;i<5;i++){
   let u=x-1.79+i*.91,h=.62+R()*.58;
   ctx.drape(u,y+Y,z,.76,h,.04,[cloth,grey,sky,mint,cream][i],i%2===1);
   for(let t of [-1,1])b(u+t*.2,y,z,.036,.142,.077,oak,0,0,.24)
  }
 }
 function condenser(x,z){
  // Two feet span the gap between the slab and cabinet. The fan guard is
  // proud of the condenser skin, with the motor and pipework behind it.
  for(const s of [-1,1]){
   b(x+s*.492,3.644,z,.134,.112,.841,iron);
   b(x+s*.492,3.702,z,.179,.035,.831,rail)
  }
  ch(x,4.19,z,1.37,.96,.78,teal,0,0,0,.048);
  b(x,4.686,z,1.405,.058,.823,enamel);
  b(x+.438,4.171,z+.4,.398,.879,.032,grey);
  for(let i=0;i<8;i++)b(x+.44,3.935+i*.059,z+.427,.303,.029,.041,rail,0,.21);
  const u=x-.21;
  rod(u,4.198,z+.38,u,4.198,z+.417,.421,rail,24);
  rod(u,4.198,z+.415,u,4.198,z+.429,.377,soot,24);
  for(let j=0;j<6;j++){
   const a=j*PI/3;
   b(u+.216*cos(a),4.198+.216*sin(a),z+.448,.276,.114,.021,rail,0,0,a+.27)
  }
  for(let j=-4;j<=4;j++){
   const w=2*Math.sqrt(.397**2-(j*.086)**2);
   b(u,4.198+j*.086,z+.481,w,.022,.028,enamel)
  }
  rod(u,4.198,z+.428,u,4.198,z+.509,.089,grey,12);
  for(const side of [-1,1]){
   const y=3.925+side*.079;
   rod(x+.683,y,z,x+.934,y,z,.035,rail);
   rod(x+.934,y,z,x+.934,y+.177,9.08,.035,rail)
  }
  hit(x,z,1.37,.81,3.6,1.12)
 }
 function exterior(){
  Y=.16;
  for(let i of [-1,1]){
   let z=10.16*i;
   for(let x of [-9.36,8.92]){
    wall(x,z,6.11,.22,2.11,grey,3.37);
    b(x,3.455,z+i*1.065,6.14,.186,.084,dark);
    b(x,4.005,z+i*.967,6.04,.061,.071,rail);
    hit(x,z+i*.967,6.04,.093,3.59,1.015);
    for(let s of [-1,1]){
     const px=x+s*2.99;
     b(px,4.052,z+i*.967,.091,1.053,.091,iron);
     b(px,3.614,z+i*.967,.157,.088,.158,rail);
     b(px,4.02,z,.058,.054,1.94,rail);
     hit(px,z,.086,2.04,3.59,1.015);
     for(const a of [-.51,0,.51])b(px,4.069,z+a,.042,.998,.045,rail);
     const bracket=x+s*2.24;
     b(bracket,3.274,z,.169,.207,2.075,dark);
     b(bracket,2.792,i*9.237,.223,.879,.119,iron);
     rod(bracket,2.401,i*9.263,bracket,3.196,z+i*.823,.066,iron)
    }
    b(x,4.56,z+i*.967,6.04,.094,.1,iron);
    for(let j=0;j<13;j++)if(R()<.87)b(x-2.94+j*.49,4.069,z+i*.967,.048,1.01,.048,rail);
    for(let u of [-1,1])b(x+u*2.99,4.56,z,.081,.087,2.11,iron);
    for(let j=0;j<4;j++)ivy(x-2.46+j*1.41,3.68,z+1.12*i,1+R()*3.21,.87+R(),i>0?0:PI);
    if(i===1)condenser(x-1.39,z)
   }
   for(let x of [-12.12,12.12]){
    rod(x,.19,i*9.39,x,7.17,i*9.39,.109,iron,7);
    for(let j=0;j<5;j++)pot(x,i*9.39,.61+1.42*j,.102,.164,rail,.164,7)
   }
  }
  for(let i of [-1,1])for(let j of [-7,6.2])tree(i*14.19,j,8.71+R()*6.8);
  lineDry(-6.84,12.37,2.14);
  // Collapsed upper floor. The open slots send daylight onto the stair and dining area.
  for(let i=0;i<9;i++){
   let x=-11.2+i*2.8;
   if(i!==3&&i!==5&&i!==7){
    let d=i===0||i===8?18.62:5+R()*10.31;
    b(x,7.079,9.21-d*.5,2.8,.24,d,grey,0,i===6?.039:0);
    if(i>0&&i<8)ctx.brokenEdge(X+x,Y+7.08,Z+(9.21-d),2.76,.24,PI,grey,iron,seed(9401+i));
   }
   if(i>0&&i!==7){
    b(x,7.06,-7.53,2.83,.26,3.52,grey);
    ctx.brokenEdge(X+x,Y+7.06,Z-5.77,2.8,.26,0,grey,iron,seed(9501+i));
   }
   for(let v of [-9,9]){
    let h=1.04+R()**2*5.49;
    b(x,7.1+h*.5,v,.53,h,.56,grey);b(x,7.01,v,2.91,.54,.56,grey);
    if(R()<.59)b(x,7.11+h*.29,v,2.48,h*.57,.28,peach);
    for(let j of [-1,1])rod(x+j*.17,7.05+h,v,x+j*.26,7.18+h+R(),v-.11,.037,iron,5);
    ivy(x,7.34,v+(v>0?.36:-.36),1.63+R()*5.28,1.32+R(),v>0?0:PI)
   }
  }
  b(-8.68,10.06,5.07,7.29,.43,7.29,grey,0,-.32,.27);
  b(-10.68,9.72,5.62,.41,5.34,.42,grey);
  b(-6.31,9.12,-6.67,1.06,6.21,.53,dark,0,-.32,-.78);
  for(let x of [-11.21,-3.18,2.68,10.95])b(x,6.98,0,.31,.52,18.55,grey);
  for(let i=0;i<38;i++)b(R()*23-11.49,7.28,7.78+R(),.41+R()*1.97,.23+R()*.48,.6+R(),[grey,peach,dark,green][i%4],R()*PI,R()-.5,R()-.45);
  broken(10.27,12.93,24,1.21);broken(-10.73,-12.06,18,1.07);
  broken(-6.37,13.43,17,.76)
 }
 function adjacent(){
  X=-196;Z=-252;Y=.16;
  // Stripped five-storey walk-up. Only the lift core and two halves of the shell survive.
  for(let i=0;i<5;i++){
   let y=i*3.13;
   for(let j=0;j<5;j++){
    let x=-11.2+j*5.6,alive=j===0||i<4-j*.77;
    if(!alive)continue;
    for(let v of [-6.6,6.6]){
     wall(x,v,.47,3.13,.47,grey,y);
     b(x,3.04+y,v,5.61,.34,.51,dark);
     if(R()<.72)wall(x+1.12,v,1.81,1.54,.21,peach,y);
     if(i>0&&R()<.52)ivy(x,y+2.86,v+(v>0?.33:-.33),2+R()*4,1.52,v>0?0:PI)
    }
    b(x,3.03+y,0,5.59,.23,13.37,grey,0,0,j>1&&i===2?.62:0);
    if(j===0)wall(-13.92,0,.22,3.13,13.42,mint,y)
   }
   wall(-7.56,-2,3.78,3.13,.41,grey,y);wall(-8.83,.24,.31,3.13,4.17,grey,y);
   if(i>=2)b(-6.3,1.46+y,6.61,.51,3.56,.23,rail,0,.18,.7)
  }
  b(4.21,2.96,2.98,11.67,.46,7.71,grey,0,-.21,-.57);
  hit(8.67,3.16,4.68,7.57,0,2.83);
  for(let x of [-10.62,-2,7.64])broken(x,10.91,23,1.52);
  broken(9.63,-3.88,18,1.53);
  table(-4.27,3,1.36,.89);chair(-4.66,4.03,.22);bench(-4.13,-1.28);
  tree(11.02,6.01,14.4);tree(4.03,-9.6,11.2);tree(-11.13,10.44,12.9)
 }
 function court(){
  X=-252;Z=-196;Y=.16;
  for(let i of [-1,1]){
   let x=-6+i*3.31;
   for(let v of [-1,1]){
    rod(x,0,-5.7+v*1.81,x,3.87,-5.7,.096,teal,7);
    hit(x,-5.7+v*1.47,.24,.74,0,2);
   }
   b(x,1.72,-5.7,.123,.114,2.16,iron)
  }
  b(-6,3.84,-5.7,7.17,.23,.23,teal);
  for(let i=0;i<3;i++){
   let u=-8.19+i*2.21;
   for(let j of [-1,1])rod(u+j*.52,3.81,-5.71,u+j*.52,i===1&&j===1?2.16:.71,-5.61,.029,iron);
   b(u,i===1?.36:.71,-5.61,1.13,.13,.47,walnut,0,0,i===1?-.61:.02);
   if(i!==1)hit(u,-5.61,1.13,.46,0,.74)
  }
  for(let i=0;i<12;i++){
   let a=i*PI/6;
   wall(5.83+cos(a)*4.37,4.66+sin(a)*4.37,2.14,.611,.43,grey,0,H-a);
   if(i%3===0)ivy(5.83+cos(a)*4.5,.67,4.66+sin(a)*4.5,.69,1.47,H-a)
  }
  pot(5.83,4.66,0,.21,4.19,green,4.19,24);
  tree(5.83,4.66,16.3);tree(3.42,3.09,9);tree(8.16,5.58,7.1);
  bench(-6.14,4.29);bench(-10.14,4.29);
  for(let i=0;i<8;i++){
   wall(-12.4+i*3.4,-12.71,.26,2.16,.28,iron);
   if(i!==7)for(let y of [.39,.71,1.39,1.87])b(-10.71+i*3.4,y,-12.71,3.47,.057,.068,rail)
  }
  tree(-12,10,12.4);tree(-10.46,-11.38,11);tree(9.64,-8.41,13);
  broken(-3.19,10.73,17,1.12)
 }
 function lowrise(){
  X=-196;Z=-196;Y=.16;
  for(let i=0;i<5;i++){
   let x=-12+i*6;
   for(let j=0;j<3;j++){
    let v=-7+7*j,h=.38+(5-i)*(.54+R())*(1-j*.36);
    wall(x,v,.81,h,.78,grey);
    for(let u of [-1,1])rod(x+u*.27,h,v-.2,x+u*.36,h+.45+R(),v-.24,.034,iron,5);
    if(i<4)wall(x+3,v,6.17,h*(.36+R()*.31),.28,j%2?peach:mint)
   }
   if(i<3)b(x+3,2.88,-4,6.03,.35,6.16,dark,0,.07,-.18)
  }
  for(let i=0;i<6;i++)broken(-9+i%3*8,-3+(i>>1)*5.43,19,1.42);
  bench(10.39,10.51);lineDry(-5.3,11.76,2.16);
  tree(-7.28,4.76,10.76);tree(11.4,-9.73,11.2);tree(-13.31,-8.92,15.2);tree(7.84,10.93,8.26)
 }
 facade(0);facade(1);Y=.16;stairwell();apartment();lobby();exterior();
 if(ctx.prefabs){
  const P=ctx.prefabs,hx=-252,hz=-252,hy=.16;
  for(const s of [-1,1])ctx.block(hx+s*5.8,hz+10.6,5.2,.2,hy,hy+.98);
  P.fretworkRailing(hx-5.8,hy,hz+10.6,5.2,0);
  P.fretworkRailing(hx+5.8,hy,hz+10.6,5.2,0);
  P.ivyCurtain(hx-9.36,hy+4.58,hz+11.22,2.6,2.0,0,602);
  P.ivyCurtain(hx+8.92,hy+4.58,hz+11.22,2.6,1.9,0,603);
  P.enamelPendantLamp(hx-2.4,hy+6.92,hz+1.8,.84);
  P.enamelPendantLamp(hx-7.5,hy+6.92,hz-2.4,.80);
  P.porcelainPlanter(hx-1.2,hy+3.62,hz+6.4,1.02,403);
  P.porcelainVase(hx-4.2,hy+4.36,hz-2.1,1.04);
  P.spindleChair(hx-6.8,hy+3.62,hz+2.2,.4);
  P.brushPot(hx-6.6,hy+4.38,hz+1.2,.2);
  P.wallSwitch(hx+6.95,hy+4.92,hz+4.6,-H);
 }
 if(ctx.decals){
  const D=ctx.decals,hx=-252,hz=-252,hy=.16;
  for(const y of [0,3.60]){
   for(const wx of [-10.08,-5.04,5.04,10.08]){
    D.rustDrip(hx+wx,hy+y+.46,hz+9.22,3.8,.90,0);
   }
  }
  for(const mx of [-9.5,-5.0,5.0,9.5])D.mossPatch(hx+mx,hy+.40,hz+9.21,2.6,.88,0);
  D.bakedAO(hx-3.0,hy+4.02,hz+8.78,10.4,.78,PI);
 }
 adjacent();court();lowrise()
}

