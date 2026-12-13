import {seed} from './core.js';

// Northern escarpment. All turbines are wind-locked, cracked or disassembled.
export function wind(ctx){
 const {scene,T,box,rod,block,wild,mat,sign}=ctx,{cos,sin,hypot,PI}=Math,H=PI*.5;
 const metal=c=>mat(c,'rust'),stone=c=>mat(c,'concrete');
 const white=metal(0xddd8c6),fog=metal(0xa6a89b),red=metal(0xb65a3e),iron=metal(0x6a4839),green=metal(0x516960),steel=metal(0x514b42),rope=metal(0x312f2b);
 const cement=stone(0xb8b5a5),dark=stone(0x79796e),slate=stone(0x4c4944),moss=mat(0x637237,'moss'),wood=mat(0x83684f,'wood');
 const glass=mat(0x567473,'glass'),black=mat(0x232925),ceramic=mat(0x736353);
 let x,z,Y=.16,S,C,A,r;
 function p(u,y,v){return [x+u*C+v*S,Y+y,z+v*C-u*S]}
 function hit(u,v,w,d,h,y=0,t=0){let [X,,Z]=p(u,0,v);block(X,Z,w,d,Y+y,Y+h,A+t)}
 function b(u,y,v,w,h,d,m,t=0,rx=0,rz=0){box(...p(u,y,v),w,h,d,m,t+A,rx,rz)}
 function ch(u,y,v,w,h,d,m,t=0,rx=0,rz=0,rad=.06){ctx.chamfer(...p(u,y,v),w,h,d,m,t+A,rx,rz,rad)}
 function wall(u,v,w,h,d,m,y=0,t=0){b(u,y+h*.5,v,w,h,d,m,t);if(y<2&&h+y>.32)hit(u,v,w,d,y+h,y,t)}
 function line(u,y,v,i,j,k,r,m,n=6,t=r){rod(...p(u,y,v),...p(i,j,k),r,m,n,t)}
 function cyl(u,v,y,h,g,m,t=g,n=12){line(u,y,v,u,h+y,v,g,m,n,t)}
 function ivy(u,y,v,w=1.5,a=0,len=5){let [X,y1,Z]=p(u,y,v);wild.vine(X,y1,Z,Math.min(y,len),w,A+a)}
 function tree(u,v,h){let [X,,Z]=p(u,0,v);wild.tree(X,Z,h,Y)}
 function label(txt,u,y,v,w,h){b(u,y,v,w,h,.086,sign(txt,w,h,'#31524d','#dedcc1'))}
 function rubble(u,v,n=8){
  for(let i=0;i<n;i++)b(u+r()*3.5-1.75,r()*.31,v+r()*3.5-1.75,r()*1.28+.5,r()*.53+.21,r()*.92+.34,[dark,cement,slate,moss,iron][i%5],r()*PI,r()-.48,r()-.5)
 }
 function bench(u,v){
  for(let i of [-1,1])wall(u+i*.89,v,.27,.54,.67,dark);
  ch(u,.55,v,2.7,.097,.61,wood,0,0,0,.025);ch(u,.89,v-.3,2.7,.37,.11,wood,0,.19,0,.025)
 }
 // Indexed, tapered and twisted airfoil sections with chipped ends and faded tips.
 const wings=new Map();
 function blade(u,y,v,an,length,span,fallen=false){
  const key=Math.floor(x/112)+':'+Math.floor(z/112);
  if(!wings.has(key))wings.set(key,{vs:[],colors:[],uv:[],ix:[]});
  let {vs,colors,uv,ix}=wings.get(key),last=null;
  function local(t,w,h){
   const L=t*length,offset=.13-.53*sin(t*PI),twist=.35*(1-t),a=offset+w*cos(twist)-h*sin(twist),b=w*sin(twist)+h*cos(twist)-.29*t*t;
   let dx=L*cos(an)-a*sin(an),dy=L*sin(an)+a*cos(an);
   return fallen?p(u+dx,y+b-.014*L,v+dy):p(u+dx,y+dy,v+b);
  }
  for(const t of [0,.072,.16,.29,.45,.69,.83,.88,.89,.98,1,span].filter((v,i)=>i===11||v<span)){
   let rad=t<.18?.39+t*3.1:.04+1.12*(1-t),thick=.09+.27*(1-t)**3;
   const start=vs.length/3,ink=new T.Color(t>=.89?0xb15841:t<.072?0x635043:t===span&&span<1?0x675342:0xd9d3be);
   for(let j=0;j<10;j++){
    const angle=j*PI*.2,k=t===span&&span<1?t-r()*.061:t;
    vs.push(...local(k,rad*cos(angle),thick*sin(angle)));
    colors.push(ink.r,ink.g,ink.b);uv.push(j/10,k*3.64);
    if(last!==null){
     const n=(j+1)%10;
     ix.push(last+j,start+j,start+n,last+j,start+n,last+n)
    }
   }
   last=start
  }
  if(span<1){
   for(let j=0;j<3;j++){
    let w=(j-1)*.14;rod(...local(span-.06,w,.018),...local(span+.02+r()*.053,w+.1,r()*.12),.026,iron,5)
   }
  }
  if(fallen)hit(u+length*span*cos(an)*.5,v+length*span*sin(an)*.5,length*span,1.35,.61,0,-an)
 }
 function turbine(k){
  let h=30+9*r()+k*1.35,len=11.4+r()*2,orient=r()*PI;
  cyl(0,0,0,.63,3.54,dark,3.1,18);cyl(0,0,.63,.54,2.45,iron,2.17,16);
  hit(0,0,5.1,5.1,1.12);
  for(let i=0;i<13;i++){
   let t=i*PI*2/13;
   cyl(2.48*cos(t),2.48*sin(t),.52,.38,.106,iron,.097,6)
  }
  if(k===5){
   for(let i=0;i<14;i++){
    let t=i*PI/7,L=1.31+1.41*r();
    line(1.81*cos(t),1.04,1.81*sin(t),2*cos(t),L,2*sin(t),.12,steel)
   }
   rubble(-4,3);tree(3,-4,9.4);return
  }
  const hi=k===4?8.2:h,rr=k===4?1.69:.93;
  cyl(0,0,1,hi-1,2.02,k===3?fog:white,rr,18);hit(0,0,3.44,3.44,hi);
  for(let i=1;i<=4;i++)cyl(0,0,1+(hi-1)*i/4,.14,2.07+(rr-2.02)*i/4,iron,2.07+(rr-2.02)*i/4,16);
  b(0,2.52,1.9,1.05,2.46,.21,green);b(.36,2.49,2.049,.081,.29,.082,iron);
  for(let i of [-1,1])ivy(i*1.77,hi*.18,i*.61,1.7,i*H,hi*.16);
  if(k===4){
   line(0,8,0,11,.95,-6,1.68,white,16,1.28);hit(6.6,-3.6,10.64,2.67,2.94,0,.5);
   for(let i=0;i<9;i++)line(cos(i),7.88,sin(i),cos(i)*2.1,8.1+r()*2.2,sin(i)*2.1,.068,iron);
   blade(-9,.76,9,-.08,18,.89,true);rubble(11,-5.7);return
  }
  ch(0,h+1.13,-1,2.98,2.61,6.21,k===3?iron:white,0,0,0,.44);ch(0,h-.19,-1,2.52,.64,5.5,steel,0,0,0,.12);
  // Roof anemometer mast, aviation warning beacon and nacelle service rail.
  line(-.85,h+2.42,-3.4,-.85,h+3.85,-3.4,.045,iron,6);
  cyl(-.85,-3.4,h+3.82,.26,.14,red,8);
  line(.85,h+2.42,-3.4,.85,h+3.45,-3.4,.035,steel,5);
  line(.45,h+3.42,-3.4,1.25,h+3.42,-3.4,.025,steel,5);
  for(let j=0;j<6;j++)b(0,h+.5+j*.23,-4.18,2.33,.105,.17,iron);
  line(0,h+1.17,1.91,0,h+1.17,3.29,1.4,iron,14,1.23);
  line(0,h+1.17,3.27,0,h+1.17,4.52,1.17,white,14,.32);
  if(k===3){
   line(-.47,h-1,0,-1.03,h-5,.38,.066,rope);line(-1.03,h-5,.38,-1.67,h-9,-.8,.063,rope);
   blade(-8,.68,9,-.18,19,.78,true)
  }
  for(let j=0;j<3;j++){
   let angle=orient+j*PI/1.5,L=[j===1?.92:1,j===0?.34:j===2?.71:1,j===1?.12:j===0?.82:1,.16+r()*.13][k];
   blade(0,h+1.17,3.24,angle,len,L)
  }
  if(k===1||k===2){blade(-8,.64,-7,.14,17,.61,true);rubble(-7,-6)}
 }
 function substation(k){
  let count=k?1:2;
  for(let i=0;i<count;i++){
   let u=k?-5:i*13-6.5;
   wall(u,1,8,.56,7.23,dark);wall(u,1,6.73,3.84,4.66,green,.56);
   for(let j=0;j<14;j++)b(u-2.9+j*.44,2.14,3.46,.21,2.57,.96,fog);
   line(u-3.14,4.56,-1.6,u+3.06,4.56,-1.6,.62,iron,10);
   for(let j=0;j<3;j++){
    let q=u+2*j-2;
    cyl(q,1,4.35,1.53,.174,ceramic);
    for(let n=0;n<6;n++)cyl(q,1,4.56+.21*n,.105,.34,ceramic,.21,8);
    line(q,5.86,1,q+.24,5.61,-4,.026,rope);
    line(q+.24,5.61,-4,q,9.25,-8,.026,rope)
   }
   ivy(u,4.33,3.72,2);ivy(u-3.42,4.24,1,2,-H);
  }
  for(let u of [-12,0,12]){
   wall(u,-8,.47,10,.47,steel);
   for(let j=0;j<5;j++)b(u,8.06+j*.24,-8,.92,.16,.92,ceramic);
  }
  b(0,9.33,-8,25,.33,.41,iron);
  for(let j=0;j<7;j++){
   let u=j*4-12;
   wall(u,-13,.17,2.57,.17,steel);
  }
  for(let j=0;j<4;j++)b(0,.39+j*.62,-13,24,.056,.049,iron);
  if(k){rubble(7,3,12);tree(8,-5,9.3);tree(11,7,10.66)}
 }
 function pylon(k){
  let n=k?3:6,h=n*4.86;
  for(let j=0;j<n;j++){
   let Y=j*4.86,a=4.26-j*.59,t=a-.59;
   for(let i=0;i<4;i++){
    let u=i<2?1:-1,v=i%2?1:-1;
    line(a*u,Y,a*v,t*u,Y+4.86,t*v,.23,iron);
    if(!j){wall(a*u,a*v,1.25,1.01,1.25,dark);hit(a*u,a*v,.62,.62,4)}
    line(a*u,Y,a*v,t*u,Y+4.86,-t*v,.088,steel);
    line(a*u,Y,a*v,-t*u,Y+4.86,t*v,.087,steel);
    if(i%2===0)line(t*u,Y+4.86,t*v,t*u,Y+4.86,-t*v,.112,iron);
    if(i<2)line(t*u,Y+4.86,t*v,-t*u,Y+4.86,t*v,.112,iron)
   }
  }
  if(!k)for(let y of [h,h-6.7]){
   b(0,y,0,19,.52,.52,iron);
   for(let u of [-1,1]){
    line(0,y-3.03,0,9.43*u,y,0,.13,steel);
    cyl(8.7*u,0,y-2.12,2.12,.071,iron);
    for(let j=0;j<7;j++)cyl(8.7*u,0,y-.44-j*.26,.16,.28,ceramic);
    line(8.7*u,y-2.09,0,9.06*u,y-6,5,.029,rope);
    line(9.06*u,y-6,5,10*u,Math.max(1.7,y-18),9,.027,rope)
   }
  }
  else{
   line(2,h,2,11,.41,10,.33,iron);
   hit(10,9,3.1,.72,2,0,-.8);rubble(11,10,12);tree(-9,-5,12)
  }
 }
 function consoleDesk(u,v,full){
  wall(u,v,3.55,.94,1.21,green);b(u,1.11,v,3.58,.22,1.26,fog,0,.24);
  for(let i=0;i<3;i++){
   let x=u-1.11+1.11*i;
   b(x,1.56,v-.31,.91,.7,.41,steel);b(x,1.59,v-.094,.75,.49,.032,black);
   b(x,1.131,v+.39,.74,.064,.26,slate,0,.24);
   for(let j=0;j<4;j++)b(x-.23+j*.151,1.26,v+.07,.093,.076,.085,j===0?red:ceramic);
  }
  if(full){
   wall(u+.12,v+1.45,.71,.54,.67,steel);
   b(u+.12,.93,v+1.74,.72,.72,.16,green,0,.21);
   for(let j=0;j<3;j++)b(u+1.29+j*.01,1.139+j*.018,v+.41,.51,.014,.29,cement,-.16,.22)
  }
 }
 function rack(u,v){
  wall(u,v,1.46,2.52,.88,steel);
  for(let j=0;j<6;j++){
   b(u,.31+j*.36,v+.46,1.34,.31,.069,j===2?black:fog);
   b(u-.39,.31+j*.36,v+.508,.31,.069,.023,rope);
  }
  b(u+.82,1.28,v+.72,.77,2.32,.081,green,1.04)
 }
 function headquarters(){
  // The shattered control room has an unobstructed route south of the central aisle.
  for(let i of [-1,1]){
   wall(i*11.37,-3.05,.51,5.23,13.87,cement);
   wall(i*11.37,6.11,.47,1.42,4.52,dark);
   for(let v of [3.74,8.17])wall(i*11.37,v,.41,5.76,.41,iron);
   wall(i*7.26,8.16,7.86,1.07,.51,dark);
   for(let j=0;j<6;j++){
    let u=i*(3.52+1.51*j);
    wall(u,8.16,.16,4.42,.21,green,1.04);
    let len=.22+r()**2*2.52;
    if(j!==5)b(u+i*.75,5.2-len*.5,8.15,1.47,len,.058,glass);
    if(j%2)ivy(u,5.83,8.47,1.42);
   }
   wall(i*3.23,8.16,.51,5.36,.62,cement);
   b(i*7.24,3.96,8.19,7.56,.12,.19,green);
   b(i*11.37,5.49,-1.06,.58,.61,18.55,cement);
   b(i*7.27,5.82,-.79,8.39,.42,18.68,cement,0,0,i===1?.018:0);
   b(i*5.64,5.73,9.37,11.31,.39,2.45,green);
   wall(i*4.44,10.05,.23,5.64,.23,steel);
   for(let j of [-7,-2,3])wall(i*3.31,j,.28,5.67,.28,iron);
  }
  wall(0,-10,23.23,5.52,.57,cement);
  b(0,5.44,8.18,23.45,.56,.67,cement);
  b(0,5.56,-8.34,6.36,.46,3.64,dark);
  for(let j=0;j<4;j++){
   let v=-6+j*4;
   b(0,5.58,v,6.61,.33,.31,steel);
   if(j===0||j===3)b(.11,5.79,v,5.9,.091,.93,glass,.011,0,.01)
  }
  b(0,5.49,10.61,12.27,1.48,.21,iron);
  label('北 岬 风 电 站　 •　 集 控 室',0,5.49,10.79,11.69,1.23);
  label('运行值班制度',-7.9,3.32,-9.62,3.8,1.18);
  consoleDesk(-6.97,-3.9,true);consoleDesk(6.76,-4.01,true);
  for(let j=0;j<4;j++)rack(-2.87+j*1.76,-9.01);
  wall(-8.1,4.94,3.02,.92,1.14,wood);
  for(let j=0;j<6;j++)b(-8.83+.18*j,1.1,4.76,.141,.35,.29,j%2?green:cement,0,0,j*.029);
  cyl(-6.94,5.06,.93,.29,.098,white);
  // Fallen event recorder and loose wiring.
  b(7.23,.56,4.38,2.52,1.04,1.03,green,-.22,.16);hit(7.23,4.38,2.59,1.14,1.05,0,-.22);
  for(let j=0;j<5;j++)b(6.4+j*.43,.56,4.86+j*.091,.26,.74,.071,steel,-.22,.16);
  for(let i=0;i<5;i++){
   let x=2.7+.13*i;
   line(x,5.61,-6,x-.42,4.66,-5.51,.026,rope);
   line(x-.42,4.66,-5.51,x-.39,3.18+r(),-5.31,.026,rope)
  }
  // Anemometer mast over the equipment wing.
  for(let i=0;i<3;i++){
   let a=i*PI/1.5;
   line(-8+cos(a)*1.31,5.85,-5+sin(a)*1.31,-8,17,-5,.11,iron);
   line(-8,15.92,-5,-8+cos(a)*1.11,15.92,-5+sin(a)*1.11,.052,fog);
   cyl(-8+cos(a)*1.11,-5+sin(a)*1.11,15.72,.38,.26,fog,.17,7)
  }
  for(let j=0;j<5;j++)cyl(-8,-5,6.61+j*1.85,.13,1.16-.17*j,steel,1.16-.17*j,5);
  rubble(-12.9,8.2);rubble(11.9,-8.4);tree(13.58,5.71,11.8);tree(-12.8,-7.77,9);
  for(let j=0;j<7;j++)ivy(-10+j*3,5.96,-10.41,2,PI)
 }
 function laboratory(k){
  let h=k?4.71:7.13,w=k?12.4:8.33;
  wall(0,-8,w*2,h,.52,cement);
  wall(-w,0,.53,h,16.31,cement);
  for(let u of [-w,w]){
   wall(u,8,.52,h,.52,dark);ivy(u,h,8.34,2.18);
  }
  for(let j=0;j<5;j++){
   let v=-8+j*4;
   wall(w,v,.37,h,.37,steel);
   b(0,h,v,2*w,.39,.39,iron);
   if(j<4&&(j===0||j===3||k))b(-1,h+.24,v+2,2*w-2,.27,3.97,fog);
   if(j!==4)wall(w,v+2,.16,1.34,4,dark);
   if(j%2)ivy(w,h+.33,v,2,H)
  }
  if(!k){
   // Weathered observatory dome with partially opened shutter.
   cyl(-2,-4,h+.34,1.23,3.29,dark,3.29,18);
   for(let i=0;i<6;i++){
    let base=Math.sqrt(36-i*i)*.56,top=Math.sqrt(36-(i+1)*(i+1))*.56;
    cyl(-2,-4,h+1.57+i*.56,.56,base,white,top,18);
    b(-2,h+1.81+i*.56,-4+base-.16,.86,.61,.41,steel)
   }
   line(-2,h+3.16,-2,-2.86,h+5.88,1.87,.37,iron,9);
   label('风资源观测室',0,h-.51,8.17,6.1,1.03);
   consoleDesk(-2,-4,true);rack(5,-6.76);rubble(4,5,10)
  }else{
   for(let i=0;i<3;i++){
    let u=-8+i*7.51;
    wall(u,-3,3.47,.84,1.19,wood);b(u,.89,-3,3.71,.16,1.22,cement);
    for(let j=0;j<4;j++){
     let x=u-1.04+j*.61;
     cyl(x,-3,.97,.18,.12,glass);cyl(x,-3,1.15,.22,.091,green,.04,8)
    }
   }
   bench(2,3);rubble(-9,6)
  }
 }
 function solar(k){
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
   let x=-10.5+i*7,z=-8+j*8,tilt=r()<.27?r()*1.14-.42:.48,h=tilt===.48?1.64:.37;
   if(k&&r()<.32)continue;
   wall(x,z,.21,h,.28,steel);
   b(x,h,z,6.81,.18,4.3,iron,0,tilt,.02);
   if(h<1)hit(x,z,6.6,3.72,1.3);
   else hit(x,z+1,6.74,2.29,1.72);
   for(let q=0;q<4;q++)if(r()>.21)b(x-2.52+q*1.67,h+.091,z+.057,1.62,.083,4.16,r()<.5?glass:steel,0,tilt,.02)
  }
  if(k){tree(-11,-9,9.4);rubble(-7,1)}
 }
 function park(k){
  if(k===0){
   for(let j=0;j<6;j++){
    let u=j*4.14-10.4;
    for(let v of [-2,2])wall(u,v,.31,3.32,.31,wood);
    b(u,3.31,0,.34,.29,5.74,wood);
    if(j%2)ivy(u,3.54,2.18,1.66)
   }
   for(let v of [-1.76,-.81,.14,1.09,2.04])b(-1,3.58,v,20.31,.22,.21,wood);
   bench(-5,-1.27);bench(6,-1.27)
  }
  if(k===1){
   for(let i=0;i<8;i++){
    let a=PI*i*.25;
    wall(6.86*cos(a),6.86*sin(a),4.61,.71,.84,dark,0,H-a);
   }
   cyl(0,0,.01,.111,6.62,moss,6.62,24);
   cyl(0,0,.09,1.27,2.13,dark,.91);hit(0,0,3.11,3.11,1.36);
   line(0,1.29,0,2.42,6.38,0,.36,green,7);
   line(2.42,6.38,0,-.93,4.14,-1,.29,iron,7);
   line(-.93,4.14,-1,0,1.29,0,.41,green,7);
   bench(6,10.04);bench(-6,10.04)
  }
  if(k===2){
   wall(-5,-4,12.7,.32,9,dark);wall(6,8,7.61,.46,4.2,dark);
   for(let i=0;i<7;i++)cyl(-10+i*1.62,-8,.29,.41+r()*2.13,.23,iron);
   rubble(-4,-2,12);rubble(7,8)
  }
  if(k===3){
   bench(-7,-8);bench(-2,-8);rubble(9,8)
  }
  for(let i=0;i<3;i++){
   let u=i===1?10+r()*2:-7-r()*6,v=i===2?8+r()*4:-13+r()*3;
   tree(u,v,7.66+r()*6)
  }
 }
 const lots=[
  [[turbine,4],[turbine,1],[park,1],[turbine,2],[turbine,0],[park,3]],
  [[pylon,0],[solar,0],[turbine,0],[park,2],[turbine,3],[turbine,1]],
  [[substation,1],[turbine,2],[laboratory,0],[turbine,4],[park,0],[turbine,2]],
  [[park,3],[pylon,1],[park,1],[headquarters,0],[solar,1],[turbine,5]],
  [[turbine,5],[substation,0],[turbine,1],[laboratory,1],[park,2],[turbine,0]],
  [[turbine,0],[park,0],[pylon,0],[park,3],[turbine,3],[turbine,4]]
 ];
 for(let j=0;j<6;j++)for(let i=0;i<6;i++){
  const [fn,k]=lots[j][i];r=seed(5895+j*431+i);x=196+56*i;z=-476+56*j;
  A=fn===headquarters?0:fn===turbine&&k<4?r()*.92-.47:H*Math.floor(r()*4);S=sin(A);C=cos(A);
  fn(k);
 }
 for(let g of wings.values()){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(g.vs,3));geo.setAttribute('uv',new T.Float32BufferAttribute(g.uv,2));
  geo.setAttribute('color',new T.Float32BufferAttribute(g.colors,3));geo.setIndex(g.ix);geo.computeVertexNormals();
  let m=new T.MeshStandardMaterial({map:white.map,vertexColors:true,roughness:.82,metalness:.043,side:T.DoubleSide});
  let mesh=new T.Mesh(geo,m);mesh.castShadow=mesh.receiveShadow=true;mesh.matrixAutoUpdate=false;scene.add(mesh)
 }
}
