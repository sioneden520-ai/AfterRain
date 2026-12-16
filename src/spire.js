import {leaf as attachPage} from './writing.js'
import {towerPages} from './echoes.js'
import {seed,paper,texture} from './core.js'
export const stops=[[.16,'01','东侧入口'],[13.13,'04','候梯大厅'],[69.13,'18','空中餐厅'],[125.13,'32','机械层'],[193.13,'49','云中花园'],[237.13,'60','屋顶观景台']];
export function spire(ctx){
 const {T,scene,mat,box,rod,block,wild,sign}=ctx,X=84,Z=-84,r=seed(81327);
 const dark=mat(0x282e2e,'concrete'),steel=mat(0x535f61,'concrete'),cream=mat(0xc5c4b8,'concrete'),rim=mat(0x986039,'rust'),gold=mat(0xd0a466,'concrete'),wood=mat(0x926852,'wood'),leaf=mat(0x555635,'moss'),red=mat(0x944633,'rust');
 const B=(u,y,v,w,h,d,m,a=0)=>box(X+u,y,Z+v,w,h,d,m,a);
 const K=(u,y,v,w,h,d,m,a=0)=>{B(u,y,v,w,h,d,m,a);block(X+u,Z+v,w,d,y-h/2,y+h/2,a)};
 const R=(u,y,v,U,Y,V,d,m,n=8)=>rod(X+u,y,Z+v,X+U,Y,Z+V,d,m,n);
 function fence(x,z,u,v,y){
  let l=Math.hypot(u-x,v-z),n=Math.ceil(l/2.5);
  for(let i=0;i<=n;i++){let p=x+(u-x)*i/n,q=z+(v-z)*i/n;R(p,y,q,p,y+1.23,q,.051,steel)}
  for(let h of [.31,.72,1.19])R(x,y+h,z,u,y+h,v,h>1? .063:.032,h>1?gold:steel);
  block(X+(x+u)/2,Z+(z+v)/2,Math.abs(u-x)+.105,Math.abs(v-z)+.105,y,y+1.68)
 }
 const windows=mat(0x4c686e,'glass');
 for(let j=0;j<56;j++){
 const y=13.13+4*j;
 if(stops.some(a=>Math.abs(a[0]-y)<.2))continue;
 const s=13.2-Math.floor(j/14)*1.21;
 B(0,y+.11,0,2*s,.4,2*s,cream);
 B(0,y+1.74,0,2*s-4,3.98,2*s-4,dark);
 for(let k=0;k<4;k++){
 let a=k*Math.PI/2,c=Math.cos(a),q=Math.sin(a);
 if(r()>.12){
    const span=2*s-1.08,count=Math.round(span/1.5);
    B((s-.17)*q,y+2.105,(s-.17)*c,span,3.56,.024,mat(0x4c686e,'pane'),a);
    for(let i=1;i<count;i++){
     if(2*i===count)continue;
     const u=span*(i/count-.5);
     B(c*u+q*(s-.13),y+2.105,c*(s-.13)-q*u,.064,3.57,.178,steel,a);
    }
    B(q*(s-.115),y+2.89,c*(s-.115),span,.081,.20,rim,a)
   }
 for(let i of [-1,0,1]){
 let u=i*(s-.32);B(c*u+q*s,y+2,c*s-q*u,.421,4,.57,j%7===0?rim:steel,a)
 }
 if(r()<.22)wild.vine(X+q*(s+.56)+c*3,y+3.89,Z+c*(s+.56)-q*3,3.87+r()*7.45,2.4,a)
 }
 }
 for(let k of [-1,1]){
  B(13.45,124,k*2.35,.55,226,.6,steel);
  B(17.68,119,k*1.83,.24,238,.23,steel);
  R(17.04,.21,k*1.69,17.04,240,k*1.69,.06,dark);
  for(let j=0;j<59;j++){
   let h=2.1+j*4;
   B(15.71,h,k*1.83,4.03,.22,.21,rim);R(13.45,h,k*1.83,17.68,h+4,k*1.83,.083,steel)
  }
  K(17.67,1.51,k*1.83,.25,2.72,.23,steel)
 }
 B(17.62,3.74,0,.18,.96,4.27,sign('天 衡 大 厦　↑　60 F',4.27,.96,'#2b4240','#f0dfb8'),Math.PI/2);
 B(16,3.64,1.93,3.8,.78,.081,sign('↑ 观 景 电 梯　60 F',3.8,.78,'#304242','#eedbb8'));
 for(let [i,[y,num,title]]of stops.entries()){
 if(!i){
  B(16,1.49,1.823,.68,.94,.06,steel)
  attachPage(ctx,X+16,y+1.33,Z+1.772,Math.PI,['天衡大厦 · '+title,...towerPages[i]],.58)
  continue
 }
 const roof=i===stops.length-1,S=roof?16:14;
 B(12,y+.81,S-.083,.67,.91,.086,steel)
 attachPage(ctx,X+12,y+.81,Z+S-.143,Math.PI,['天衡大厦 · '+title,...towerPages[i]],.59)
 if(i>1)K(0,y-.22,0,S*2,.44,S*2,cream);
 K((S+17.9)*.5,y-.18,0,17.9-S,.36,3.6,steel);
 if(i===2||i===3){fence(-S,-S,-S,-2.36,y);fence(-S,2.36,-S,S,y);B(-13.91,y+3.06,0,.105,.69,4.59,sign(i===2?'西口  /  下环街':'西口  /  上环街',4.59,.69,'#304242','#efdfba'),Math.PI/2)}
 else fence(-S,-S,-S,S,y);if(roof){
   fence(-S,S,-7,S,y);fence(1,S,S,S,y);
   const glazing=new T.MeshLambertMaterial({color:0x97c6c1,transparent:true,opacity:.09,depthWrite:false})
   B(-3,y+.69,S,8,1.3,.039,glazing);B(-3,y+.08,S,8,.16,.17,steel)
   block(X-3,Z+S,8,.105,y,y+1.68)
   for(let j=-6;j<=0;j+=2)B(j,y+.15,S,.19,.3,.22,steel)
  }else fence(-S,S,S,S,y);fence(-S,-S,S,-S,y);
 for(let k of [-1,1]){
  fence(S,k*1.79,S,k*S,y);fence(S,k*1.79,17.88,k*1.79,y)
 }
 fence(17.84,-1.79,17.84,1.79,y);
 B(17.57,y+1.64,1.42,.14,3.2,.12,steel);
 B(17.48,y+1.66,1.42,.121,1.17,.54,sign(num,.54,1.17,'#192c2c','#f0deaa'),-Math.PI/2);
 B(14.03,y+.78,2.62,.09,.63,1.59,sign('客 梯  ↑',1.59,.63,'#36534e','#e7d4a9'),-Math.PI/2);
 if(!roof){
  B(0,y+3.92,0,27.7,.32,27.7,dark);
  for(let u of [-12.7,-6.5,6.5,12.7])for(let v of [-12.7,-5,5,12.7])K(u,y+1.96,v,.58,3.91,.54,steel);
  B(0,y+3.31,9.12,3.87,.65,.14,sign(num+'   /   '+title,3.87,.65,'#52483d','#e9d8b8'),Math.PI);
  for(let j=0;j<5;j++)B(j*5-10,y+3.74,0,.21,.23,26.99,steel)
 }
 if(i===2){
  for(let v of [-9,-4,4,9])for(let u of [-10,-3,3,10]){
   R(u,y,v,u,y+.81,v,.14,steel);R(u,y+.81,v,u,y+.9,v,1.1,wood,24);block(X+u,Z+v,1.86,1.86,y,y+.9);
   for(let j=0;j<4;j++){let a=j*Math.PI/2,c=Math.cos(a),s=Math.sin(a);R(u+.72*c,y+.9,v+.72*s,u+.72*c,y+.922,v+.72*s,.197,cream,16);
   if(r()<.72){K(u+1.42*c,y+.27,v+1.42*s,.536,.54,.536,wood);B(u+1.66*c,y+.74,v+1.66*s,.073,.61,.536,wood,-a)}}
  }
 }else if(i===3){
  for(let k of [-1,1])for(let u of [-9,-4,1,6]){
   K(u,y+1.19,7*k,3.19,2.38,4.5,steel);
   for(let j=0;j<11;j++)B(u,y+.39+j*.154,4.73*k,2.78,.082,.14,dark);
   for(let a of [-1,1])R(u+.84*a,y+2.42,7*k,u+.84*a,y+3.93,7*k,.17,rim)
  }
 }else if(i===4){
  for(let v of [-9,-4,4,9])for(let u of [-9,-3,3,9]){
   K(u,y+.38,v,4.18,.76,2.8,cream);
   B(u,y+.8,v,3.94,.09,2.61,leaf);
   for(let k=0;k<7;k++)wild.bush(X+u+r()*3-1.5,Z+v+r()*1.8-.9,.74+r()*1.73,y+.8);
   wild.vine(X+u,y+3.9,Z+v,1.4+r()*2,1.53)
  }
 }else{
  for(const z of [-8,8])for(let x of [-9,9]){
   K(x,y+.34,z,3.67,.68,.69,wood);
   B(x,y+.94,z-.37,3.68,.56,.11,wood)
  }
 }
 if(roof){
  for(let j=0;j<4;j++){
   let a=j*Math.PI/2,c=Math.cos(a),s=Math.sin(a);
   B(s*15.86+10*c,y+.79,c*15.86-10*s,2.44,.492,.126,sign(['南　/　临江港','东　/　风电场','北　/　栖山','西　/　长街'][j],2.44,.492,'#354845','#efd9ac'),a+Math.PI)
  }
  for(let k=0;k<8;k++){let a=k*Math.PI/4;R(5*Math.sin(a),y+.008,5*Math.cos(a),12*Math.sin(a),y+.008,12*Math.cos(a),.024,gold)}
  for(let k=0;k<72;k++){let a=k*Math.PI/36;R(5*Math.sin(a),y+.017,5*Math.cos(a),5*Math.sin(a+.0873),y+.017,5*Math.cos(a+.0873),.038,gold)}
 }
 }
 const car=new T.Group();scene.add(car);
 function panel(x,y,z,w,h,d,m){
 const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.receiveShadow=true;car.add(o)
 }
 panel(0,-.049,0,3.75,.12,3.46,steel);panel(0,3.03,0,3.75,.18,3.46,dark);
 for(let k of [-1,1]){
  for(let a of [-1,1])panel(k*1.78,1.47,a*1.65,.105,3.05,.11,steel);
  panel(0,1.08,k*1.67,3.6,.062,.074,gold);
  panel(0,.27,k*1.67,3.64,.52,.056,steel)
 }
 panel(1.81,1.04,0,.053,.065,3.4,gold);
 car.position.set(X+15.95,.16,Z);
 
 
 let trip=null;
 function near(p){if(Math.abs(p.x-100.04)>2.35||Math.abs(p.z+84)>1.77)return -1;
 return stops.findIndex(a=>Math.abs(a[0]-p.y)<.31)}
 function go(p,index){
 const k=near(p);if(trip||k===-1||k===index)return false;
 const a=stops[k][0],b=stops[index][0];trip={a,b,time:0,duration:1.55+Math.abs(a-b)/33,index};return true
 }
 function move(dt,person){
 if(!trip){const i=near(person.p);if(i>=0)car.position.y=stops[i][0];return}
 let t=trip;t.time+=dt;
 let f=Math.min(1,t.time/t.duration),q=f*f*(3-2*f);
 car.position.y=t.a+(t.b-t.a)*q;const p=person.p;
 person.set(X+15.95,Z,car.position.y,p.yaw,p.pitch);
 if(f===1){trip=null;return t.index}
 }
 return {near,go,move,car,cancel:()=>{trip=null},get active(){return !!trip},get dest(){return trip?.index}}
}
