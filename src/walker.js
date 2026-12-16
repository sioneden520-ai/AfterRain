import {pavement} from './nature.js';
export function depth(x,z){
 const bank=27.55-Math.abs(z-308),pool=10.76-Math.hypot(x-28,z-84);
 if(bank>0)return Math.min(7.6,bank*(.184+.041*Math.sin(x*.139)+.018*Math.cos(x*.29)));
 return pool>0?Math.min(3.1,pool*.334):0
}
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
export function walker(ctx,camera,audio){
 const {touches,near}=ctx;
 const input=new Set(),h=1.69,r=.304;
 let swimClock=0,lastSurface=0,phase=0,cool=0,vy=0,smooth=0,grounded=true,step=0,vx=0,vz=0,wave=0,sprint=false,sprintBlend=0,look=0;
 const p={x:2,z:46,y:0,yaw:-.065,pitch:.073,zoom:false,light:false,distance:0};
 function wet(){
 let pond=Math.abs(p.z-308)>28,level=pond?.172:0,d=depth(p.x,p.z);
 p.depth=Math.abs(p.x)<523&&d>0&&p.y<=level+.027?d:0;p.swim=p.depth>=1.22;
 p.dip=Math.min(p.depth,1.28);
 }
 function set(x=2,z=46,y=0,yaw=-.065,pitch=.073){
 Object.assign(p,{x,z,y,yaw,pitch});wet();smooth=y-p.dip;swimClock=0;vy=vx=vz=0;grounded=true;wave=0;sprintBlend=0;sync(0)
 }
 function clear(){input.clear();p.zoom=false;vx=vz=0}
 function turn(dx,dy){p.yaw+=dx*(p.zoom?.44:1);p.pitch=clamp(p.pitch-dy*(p.zoom?.44:1),-1.42,1.51)}
 const arr=ctx.noise.image.data,N=ctx.noise.image.width;
 function sample(f,c,shift=0){
  let x=(p.x*f+shift)*N-.5,z=(p.z*f+shift)*N-.5,u=Math.floor(x),v=Math.floor(z);
  x-=u;z-=v;
  const get=(i,j)=>arr[4*((i&(N-1))+N*(j&(N-1)))+c]/255;
  return (1-z)*((1-x)*get(u,v)+x*get(u+1,v))+z*((1-x)*get(u,v+1)+x*get(u+1,v+1))
 }
 function surface(){
 if(p.y< -40)return 'stone';
 if(Math.abs(p.z-308)<28&&p.y<.15)return 'water';
 if(p.depth>.02)return "water";if(p.y>.27)return 'stone';
 if(Math.hypot(p.x-28,p.z-84)<10.72)return 'water';
 if(p.y>.11&&Math.hypot(p.x+28,p.z+84)<16)return 'grass';
 
 if(p.y<.11){
   let f=sample(.091,0)*.54+sample(.14,0,.3)*.23+sample(.091,1)*.19+sample(.14,2,.3)*.04;
   if(f>.536)return 'water';
   if(sample(.043,1)*.54+sample(.135,0)*.16+sample(.375,2)*.21+sample(.043,0)*.2>.61)return 'grass'
 }
 return 'stone'
 }
 function footfall(speed){let s=surface();audio.step(s,speed);if(s==='water')ctx.splash(p.x,p.z)}
 function jump(){if(grounded&&cool<=0&&!p.swim&&p.depth<.63){vy=5.1;grounded=false;cool=.21}}
 function axis(k,amount){
 if(Math.abs(amount)<1e-8)return;
 let x=k==='x'?p.x+amount:p.x,z=k==='z'?p.z+amount:p.z;
 if(Math.max(Math.abs(x),Math.abs(z))>567&&p.y<30&&!(z>=-923&&z<=-514&&Math.abs(x)<327))return;
 const beforeY=ctx.altitude(p.z,p.x),delta=ctx.altitude(z,x)-beforeY;
 // Work in world elevation during jumps and falls. A fractured face is not a staircase.
 const elevated=beforeY+p.y>52&&p.y>18||beforeY+p.y< -54;
 if(!elevated&&delta>0&&delta>Math.abs(amount)*1.13+.00001&&delta>p.y+.002){
  const reach=.26*Math.sign(amount),ahead=ctx.altitude(k==='z'?p.z+reach:p.z,k==='x'?p.x+reach:p.x);
  if(ahead-beforeY>.34+p.y||delta>p.y+.19)return
 }
 if(!elevated&&grounded&&delta>Math.abs(amount)*1.13+.0001){
  const reach=.28*Math.sign(amount);
  if(ctx.altitude(k==='z'?p.z+reach:p.z,k==='x'?p.x+reach:p.x)-beforeY>.35)return
 }
 let localFoot=p.y-(elevated?delta:0),floor=elevated&&localFoot< -30?-140:pavement(x,z),canStep=grounded?.346:.015,high=localFoot+h;
 for(const b of near(x,z)){
 if(b.y0>=high||!touches(b,x,z,r))continue;
 if(b.y1<=localFoot+canStep){floor=Math.max(floor,b.y1);continue}
 if(!touches(b,p.x,p.z,r))return;
 // Resolve an initial tolerance overlap by allowing motion away from the contact.
 const before=(p.x-b.x)**2+(p.z-b.z)**2,after=(x-b.x)**2+(z-b.z)**2;
 if(after<=before)return
 }
 if(floor>localFoot+canStep)return;
 if(floor>localFoot){
 for(let b of near(x,z))if(b.y0>=high&&b.y0<floor+h&&touches(b,x,z,r))return;
 localFoot=floor
 }
 p.y=localFoot
 if(elevated)smooth-=delta;
 else if(!grounded||delta< -Math.abs(amount)*1.29-.002){p.y=Math.max(floor,p.y-delta);smooth-=delta;if(delta<0)grounded=false}
 p.x=x;p.z=z
 }
 function move(dt,analog={x:0,z:0}){
 let dirx=Number(input.has('KeyD'))-Number(input.has('KeyA'))+analog.x,dirz=Number(input.has('KeyW'))-Number(input.has('KeyS'))+analog.z;
 turn((Number(input.has('ArrowRight'))-Number(input.has('ArrowLeft')))*dt*1.77,(Number(input.has('ArrowDown'))-Number(input.has('ArrowUp')))*dt*1.4);
 sprint=input.has('ShiftLeft')||input.has('ShiftRight')||analog.run;cool-=dt;
 const moving=Math.hypot(dirx,dirz)>.05;
 sprintBlend+=((sprint&&moving&&!p.zoom?1:0)-sprintBlend)*(1-Math.exp(-8.5*dt));
 let speed=(p.zoom?2.16:4.08+3.52*sprintBlend)/Math.max(1,Math.hypot(dirx,dirz)),s=Math.sin(p.yaw),c=Math.cos(p.yaw);
 wet();if(p.swim)speed=(1.93+1.13*sprintBlend)/Math.max(1,Math.hypot(dirx,dirz));else speed*=1-.47*Math.min(1,p.depth/1.22);
 if(p.swim)speed*=.96+.116*Math.cos(swimClock);
 const friction=1-Math.exp(-dt*(p.swim?4.6:grounded?(14.5-3.5*sprintBlend):6.4));
 vx+=((dirx*c+dirz*s)*speed-vx)*friction;vz+=((dirx*s-dirz*c)*speed-vz)*friction;
 let ox=p.x,oz=p.z;
 let n=Math.max(1,Math.ceil(Math.hypot(vx,vz)*dt/.084));
 for(let j=0;j<n;j++){
 axis('x',vx*dt/n);axis('z',vz*dt/n);
 let floor=p.y+ctx.altitude(p.z,p.x)< -54?-140:pavement(p.x,p.z),roof=1e5;
 for(let b of near(p.x,p.z)){
 if(!touches(b,p.x,p.z,r))continue;
 if(b.y1<=p.y+.019)floor=Math.max(floor,b.y1);
 else if(b.y0>=p.y+h-.0001)roof=Math.min(roof,b.y0-h)
 }
 vy-=14.5*dt/n;
 let y=p.y+vy*dt/n;
 if(y>=roof){vy=Math.min(0,vy);y=roof}
 if(y<=floor||grounded&&p.y-floor<=.35){
 if(!grounded&&vy<-4.5)footfall(6);
 p.y=floor;vy=0;grounded=true;
 }else {p.y=y;grounded=false}
 }
 let distance=Math.hypot(p.x-ox,p.z-oz,p.y>32?0:ctx.altitude(p.z,p.x)-ctx.altitude(oz,ox));p.distance+=distance;
 wet();let stride=p.swim?(1.89+.47*sprintBlend):(1.04+.88*sprintBlend);
 if(p.swim){swimClock+=dt*(distance>.002?5.7:2.4);if(!lastSurface)ctx.splash(p.x,p.z)}
 lastSurface=p.swim;
 if(grounded){
 phase+=distance*Math.PI/stride;step+=distance;
 if(step>stride){if(p.swim){audio.step('swim',2);const hand=Math.cos(phase)>0?1:-1;ctx.splash(p.x+.55*s+.27*hand*c,p.z-.55*c+.27*hand*s)}else footfall(distance/Math.max(.001,dt));step%=stride}
 }
 wave+=(Math.min(1,distance/Math.max(.0001,dt)/4)*(grounded?1:0)-wave)*(1-Math.exp(-10*dt));
 smooth+=(p.y-p.dip-smooth)*(1-Math.exp(-(grounded?16:28)*dt));
 smooth=clamp(smooth,p.y-p.dip-.16,p.y-p.dip+.18);
 sync(dt)
 }
 function sync(dt){
 const bobAmp=.022-.007*sprintBlend;
 camera.position.set(p.x,ctx.altitude(p.z,p.x)+smooth+1.609+(p.swim?Math.sin(swimClock)*.048:Math.sin(phase*2)*wave*bobAmp),p.z);
 camera.rotation.set(p.pitch,-p.yaw,p.swim?.013*Math.sin(swimClock*.5):Math.sin(phase)*wave*(.0020-.0006*sprintBlend),'YXZ');
 look+=((p.zoom?1:0)-look)*(1-Math.exp(-15*dt));
 let fov=66-35*look+sprintBlend*wave*5.2;
 if(Math.abs(fov-camera.fov)>.015){camera.fov=fov;camera.updateProjectionMatrix()}
 }
 return {p,set,clear,turn,jump,input,move,sync,canSave:()=>grounded}
}
