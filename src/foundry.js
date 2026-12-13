import {seed,paper,texture} from './core.js';

// East-bank steelworks. Each plot has its own local frame and decay pattern.
export function foundry(ctx){
 const {T,scene,mat,sign,wild}=ctx,PI=Math.PI,Q=PI/2,tau=PI*2,{sin,cos,hypot}=Math;
 const rust=c=>mat(c,'rust'),cement=c=>mat(c,'concrete');
 const iron=rust(0x714939),oxide=rust(0x954f33),rail=rust(0x544943),ash=rust(0x413b35),ochre=rust(0xb88144),teal=rust(0x506f68),fog=rust(0xa6a695);
 const plaster=cement(0xb5b09f),rock=cement(0x8c877a),coal=cement(0x46443d),green=mat(0x616635,'moss');
 const soot=mat(0x282926),glass=mat(0x546a68,'glass'),pale=mat(0x6a726c);
 const r=seed(3017701);
 // Mortar, spalled brickwork, fluted sheet steel and rain-washed cast concrete.
 function surface(index){
  const c=paper(512),noise=ctx.noise.image.data;
  c.fillStyle=index===0?'#372e27':'#aaaaa4';c.fillRect(0,0,512,512);
  if(!index){
   for(let j=0;j<40;j++)for(let i=-1;i<20;i++){
    const v=90+r()*55;
    c.fillStyle='rgb('+v+','+v*(.51+r()*.21)+','+v*(.34+r()*.2)+')';
    c.fillRect((i+(j%2)*.5)*25.6,j*12.8,24.5,11.8);
   }
  }
  const pixels=c.getImageData(0,0,512,512),d=pixels.data;
  for(let i=0;i<d.length;i+=4){
   let u=i/4%512,v=i>>11;
   const rain=noise[((v>>4)*512+u)*4+2],dust=noise[i+3];
   const gain=(noise[i]-137)*.93+(noise[i+1]-127)*.46+(noise[i+2]-127)*.37+(dust-127)*.31+(rain-141)*.58;
   let m=gain;
   if(index===1)m+=32*sin(u*PI/8)-18*cos(u*PI/4)-(v%128<3?26:0)-(u%16===4&&v%128<=6?46:0);
   if(index===2)m-=(v%64<2?22:0)+((u+(v>>6)*32)%64<1?13:0);
   let stain=rain*.36+noise[i]*.32+noise[i+1]*.45+noise[i+3]*.16;
   for(let k=0;k<3;k++){
    let paint=index===1&&stain>175?([136,77,47][k]):d[i+k];
    d[i+k]=paint+m*(index===0?.67:1);
    if(stain<124)d[i+k]=d[i+k]*.53+[31,38,12][k];
   }
  }
  c.putImageData(pixels,0,0);
  for(let i=0;i<26;i++){
   let x=r()*512,y=r()*512;
   c.strokeStyle='rgba(25,21,17,.6)'; c.lineWidth=.25+r()*.88;c.beginPath();c.moveTo(x,y);
   for(let j=0;j<9;j++){x+=r()*20-10;y+=r()*12;c.lineTo(x,y)}c.stroke();
  }
  const m=new T.MeshStandardMaterial({map:texture(c,4),roughness:index===1?.68:.93,metalness:index===1?.22:.02,vertexColors:true,side:T.DoubleSide});
  m.customProgramCacheKey=()=>'foundrySurf'+index;
  m.onBeforeCompile=sh=>{
   sh.uniforms.fNoise={value:ctx.noise};
   sh.vertexShader='varying vec3 fPos,fNorm;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfPos=position;fNorm=normal;');
   sh.fragmentShader='varying vec3 fPos,fNorm;uniform sampler2D fNoise;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 fw=vec2(fPos.x+fPos.z*.74,fPos.y+fPos.z*.16);
    vec4 fSoot=texture2D(fNoise,fw*vec2(.09,.028));
    vec4 fDrip=texture2D(fNoise,vec2(fPos.x+fPos.z,fPos.y)*vec2(.38,.018));
    vec4 fGrit=texture2D(fNoise,fw*.29);
    float fHoriz=smoothstep(.45,.82,abs(normalize(fNorm).y));
    float fStreak=smoothstep(.45,.78,fDrip.b*.45+fSoot.r*.55)*(1.-fHoriz);
    float fBase=smoothstep(-.2,.4,1.1-fPos.y*.28+fSoot.b*.35);
    float fMoss=smoothstep(.54,.76,fSoot.g*.34+fGrit.r*.28+fBase*.24+smoothstep(.4,.88,normalize(fNorm).y)*.24);
    diffuseColor.rgb*=clamp(1.15-.48*fStreak-.24*fBase+(fGrit.b-.5)*.22,.32,1.32);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.048,.064,.024)*(.65+fGrit.g*.6),fMoss*.76);
   `).replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+(fGrit.a-.5)*.16+fMoss*.22-fStreak*.28-fBase*.2,.24,.98);
   `).replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    float fFade=smoothstep(32.,5.,length(vViewPosition));
    normal=normalize(normal+mat3(viewMatrix)*vec3(fGrit.a-.5,fGrit.b-.5,fSoot.b-.5)*.08*fFade);
   `);
  };
  return m;
 }
 const skin=[surface(0),surface(1),surface(2)],panels=new Map();
 let X,Z,Y,a,s,c,R,vineIndex=0;
 const pt=(x,z)=>[X+x*c+z*s,Z-x*s+z*c];
 const pos=([x,y,z])=>{let [u,v]=pt(x,z);return [u,Y+y,v]};
 function face(which,A,B,C,D,color=0xffffff,uv){
  let key=which+':'+Math.floor(X/112)+':'+Math.floor(Z/112);
  if(!panels.has(key))panels.set(key,{which,p:[],t:[],col:[],i:[]});
  let b=panels.get(key),i=b.p.length/3,ink=new T.Color(color);
  [A,B,C,D].forEach((P,j)=>{
   b.p.push(...pos(P));b.col.push(ink.r,ink.g,ink.b);
   let f=which===0?5.2:which===1?6:9;
   b.t.push(...(uv?uv[j]:[(P[0]+P[2])/f,P[1]/f]));
  });
  b.i.push(i,i+1,i+2,i,i+2,i+3);
 }
 function solid(x,z,w,d,h,y=0,t=0){const [u,v]=pt(x,z);ctx.block(u,v,w,d,Y+y,Y+h,a+t)}
 function box(x,y,z,w,h,d,m,t=0,rx=0,rz=0){
  const [u,v]=pt(x,z);ctx.box(u,Y+y,v,w,h,d,m,a+t,rx,rz)
 }
 function wall(x,z,w,h,d,m,y=0,t=0){box(x,y+h/2,z,w,h,d,m,t);if(y<2.1&&y+h>.32)solid(x,z,w,d,y+h,y,t)}
 function pipe(x,y,z,U,V,W,r,m,n=6,rt=r){
  const [px,pz]=pt(x,z),[qx,qz]=pt(U,W);ctx.rod(px,Y+y,pz,qx,Y+V,qz,r,m,n,rt)
 }
 function post(x,z,h,w,m,y=0){wall(x,z,w,h,w,m,y)}
 function drum(x,z,y,h,rad,m,t=rad,n=18){pipe(x,y,z,x,y+h,z,rad,m,n,t)}
 function circle(x,z,t,h,y=0){
  for(let i=0;i<4;i++){const u=(i-1.5)*.49*t;solid(x+u,z,.49*t,2*Math.sqrt(t*t-u*u),h,y)}
 }
 function ivy(x,y,z,len,w=1,t=0){
  if(y<.3||(++vineIndex%4===0))return;
  const [u,v]=pt(x,z);wild.vine(u,Y+y,v,Math.min(len,y+.03),w,a+t)
 }
 function sapling(x,z,h){let [u,v]=pt(x,z);wild.tree(u,v,h,Y)}
 function label(txt,x,y,z,w,h,t=0,bg='#434d45'){
  box(x,y,z,w,h,.14,sign(txt,w,h,bg,'#ded4b0'),t)
 }
 // Each fall of masonry is backed by a shallow mound, broken slab ends and exposed steel.
 function fall(x,z,rise=1,n=8){
  drum(x,z,-.11,rise*.55,1.81*rise,rock,.5*rise,7);
  for(let i=0;i<n;i++){
   let b=R()*tau,k=R()**.7,rad=k*2*rise,L=(.45+R()*.96)*rise;
   box(x+cos(b)*rad,rise*(.42-.43*k),z+sin(b)*rad,L,.15+R()*.44*rise,L*(R()*.64+.33),[rock,coal,plaster,iron,green][i%5],R()*PI,R()-.42,R()-.5);
  }
  if(rise>.7)solid(x,z,rise*2.35,rise*2.35,rise*.62);
 }
 function ruin(x0,z0,x1,z1,h,steps,end=.12){
  const dx=(x1-x0)/steps,dz=(z1-z0)/steps,ds=hypot(dx,dz),angle=Math.atan2(-dz,dx);
  let prev=h;
  for(let i=0;i<steps;i++){
   let x=x0+i*dx,z=z0+i*dz,top=Math.max(.08,h*(1-(1-end)*(i+1)/steps+R()*.46-.26)),th=.48;
   let l=sin(angle)*th*.5,k=cos(angle)*th*.5;
   for(let j of [-1,1])face(0,[x+l*j,0,z+k*j],[x+dx+l*j,0,z+dz+k*j],[x+dx+l*j,top,z+dz+k*j],[x+l*j,prev,z+k*j]);
   face(0,[x+l,prev,z+k],[x+dx+l,top,z+dz+k],[x+dx-l,top,z+dz-k],[x-l,prev,z-k],0xb0aa99);
   if(i===steps-1||i===0){
    let bx=i?x+dx:x,bz=i?z+dz:z,bh=i?top:prev;
    face(0,[bx-l,0,bz-k],[bx+l,0,bz+k],[bx+l,bh,bz+k],[bx-l,bh,bz-k])
   }
   if((prev+top)*.5>.32)solid(x+dx*.5,z+dz*.5,ds,th,(prev+top)*.5,0,angle);
   if(i%3===0)ivy(x+l,prev,z+k,1+R()*5,.5+R()*1.7,angle);
   if(i%4===2)box(x+dx*.5,(prev+top)*.5,z+dz*.5,hypot(ds,prev-top),.19,.53,rock,angle,0,Math.atan2(top-prev,ds));
   prev=top;
  }
 }
 function beam(x0,y0,z0,x1,y1,z1,w,d,m){
  let dx=x1-x0,dy=y1-y0,dz=z1-z0;
  box((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,hypot(dx,dy,dz),w,d,m,Math.atan2(-dz,dx),0,Math.atan2(dy,hypot(dx,dz)))
 }
 function ladder(x,z,lo,hi){
  for(let i of [-.32,.32])pipe(x+i,lo,z,x+i,hi,z,.04,iron);
  for(let y=lo+.28;y<hi;y+=.42)pipe(x-.32,y,z,x+.32,y,z,.027,rail,5);
 }
 function trestle(x,z,w,h,d,m=iron){
  for(const u of [-1,1])for(const v of [-1,1])post(x+u*w*.5,z+v*d*.5,h,.36,m);
  let n=Math.ceil(h/5);
  for(let k=0;k<n;k++){
   let lo=k*h/n,hi=lo+h/n,b=k%2?-1:1;
   for(let i of [-1,1]){
    beam(x+i*w*.5,lo,z-b*d*.5,x+i*w*.5,hi,z+b*d*.5,.17,.17,rail);
    beam(x+b*w*.5,lo,z+i*d*.5,x-b*w*.5,hi,z+i*d*.5,.17,.17,rail);
    box(x+i*w*.5,hi,z,.21,.23,d,m);box(x,hi,z+i*d*.5,w,.23,.21,m)
   }
  }
 }
 function canopy(x,z,w,d,y1,y2,matte=0xb3b6b4,jagged=true){
  const n=Math.ceil(w/2);
  for(let j=0;j<n;j++){
   let x0=x-w/2+w*j/n,x1=x0+w/n;
   if(jagged&&R()<.21)continue;
   let stop=jagged&&R()<.34?R()*.78+.11:1;
   let stop2=stop<1?stop*(R()*.61+.57):1;
   let t0=z-d*.5,t1=t0+stop*d,t2=t0+stop2*d;
   face(1,[x0,y1,t0],[x1,y1,t0],[x1,y1+(y2-y1)*stop,t1],[x0,y1+(y2-y1)*stop2,t2],matte,
   [[x0/5,t0/5],[x1/5,t0/5],[x1/5,t1/5],[x0/5,t2/5]]);
  }
 }
 function shell(x,z,rad,lo,h,breaks,kind=2,profile=t=>1,n=28){
  // Continuous double-faced shell, including jagged top edge and one exposed reinforcement cage.
  const rh=i=>breaks(tau*(i%n)/n),point=(i,t,inside=0)=>{
   let an=tau*i/n,rr=rad*profile(t)-inside;return [x+rr*cos(an),lo+h*t,z+rr*sin(an)]
  };
  let layers=kind===2?10:4;
  for(let i=0;i<n;i++){
   let e0=rh(i),e1=rh(i+1);
   if(e0<=0&&e1<=0)continue;
   let m0=Math.max(0,e0),m1=Math.max(0,e1),u=i*tau*rad/10,v=(i+1)*tau*rad/10;
   let hue=R()<.12?0xede7dc:0xffffff;
   for(let j=1;j<=layers;j++){
    let a0=m0*(j-1)/layers,b0=m1*(j-1)/layers,a1=m0*j/layers,b1=m1*j/layers;
    face(kind,point(i,a0),point(i+1,b0),point(i+1,b1),point(i,a1),j===1?0x999582:hue,[[u,a0*h/10],[v,b0*h/10],[v,b1*h/10],[u,a1*h/10]]);
   }
   let p=point(i,m0),q=point(i+1,m1),d=kind===2?.35:.14;
   face(kind,p,q,point(i+1,m1,d),point(i,m0,d),0x989483);
   if(m0+m1>0&&R()<.36)pipe(...p,...q,.096,kind===2?rock:iron);
   if(m0>.06&&m0<.99&&R()<.53){
    let [u,y,v]=p;
    pipe(...p,u+R()*.75-.4,y+.35+R()*1.65,v+R()*.75-.4,.034,iron,5)
   }
   if(m0>.16&&R()<.29)ivy(...p,2+R()*5,1+R()*2,Q-tau*i/n);
   if(lo<2.1){
    let b=point(i,0),d=point(i+1,0);
    solid((b[0]+d[0])/2,(b[2]+d[2])/2,hypot(d[0]-b[0],d[2]-b[2]),.24,lo+h*Math.max(m0,m1),lo,-Q-(i+.5)*tau/n);
   }
  }
 }
 function cooler(){
  // At the fractured rim the top ring drops away in steps towards the two breaches.
  const n=84;
  const outline=Array.from({length:n},(_,i)=>{
   let an=tau*i/n,wd=Math.abs(an-PI),sd=Math.abs(an-Q);
   if(wd<.31||sd<.25)return 0;
   let shoulder=Math.min(1,(wd-.3)*1.46,(sd-.23)*1.22,1.15-.39*cos(an*3+2));
   return shoulder>=1&&R()<.8?1:Math.max(.018,Math.min(1,shoulder*(.72+.36*R())));
  });
  const rim=an=>outline[Math.round(an*n/tau)%n];
  const neck=t=>Math.sqrt(.345+.655*((t-.718)/.718)**2);
  shell(0,0,13.7,3.8,53,rim,2,neck,n);
  const arc=(a,y,r)=>[r*cos(a),y,r*sin(a)];
  for(let i=0;i<42;i++){
   let l=tau*i/42,u=tau*(i+1)/42,m=(l+u)/2;
   if(!rim(l)&&!rim(u))continue;
   if(Math.min(Math.abs(m-PI),Math.abs(m-Q))>.33){
    const p=arc(l,0,14.61),q=arc(u,0,14.61),b=arc(m,3.89,13.68);
    pipe(...p,...b,.26,plaster,7);pipe(...q,...b,.25,rock,7);
    beam(...arc(l,.16,14.55),...arc(u,.16,14.55),.45,.88,rock);
    solid(14.35*cos(m),14.35*sin(m),2.16,1.1,2.4,0,-Q-m)
   }
   beam(...arc(l,3.8,13.68),...arc(u,3.8,13.68),.58,.82,rock);
   if(rim(l)===1&&rim(m)===1&&rim(u)===1){
    beam(...arc(l,56.8,13.7*neck(1)),...arc(u,56.8,13.7*neck(1)),.63,.66,plaster);
   }
   if(i%3===0)ivy(...arc(l,3.82,13.99),3+R(),1+R()*2,Q-l)
  }
  for(const [x,z,r]of [[-8.2,6.1,1.65],[-10,-6,1.8],[5.3,9.5,1.9],[8,-4,1.5],[-3.4,-12,1.15]])fall(x,z,r,14);
  beam(-12,1,-6,-5,.34,-11,.86,1.25,plaster);
  beam(-8,1,7,-4,.56,12,.54,1.13,rock);
  for(let i=0;i<9;i++){
   let az=4.4+i*.15;pipe(...arc(az,.3,7),...arc(az+.14,.3,7),.24,iron,9)
  }
  label('循 环 水  /  04',-13.44,2.13,-6.62,3.7,.84,-Q,'#4c625d');
  sapling(5,-6,13.5);sapling(-6.3,8.9,6.5)
 }
 function furnace(){
  // Washers, hearth, bustle main, stave bands, cone and twin uptakes.
  const x=6.9,z=-6.6;
  circle(x,z,4.23,9);
  drum(x,z,0,1.1,4.39,rock);drum(x,z,1.1,3.3,3.69,ash);drum(x,z,4.4,5.1,3.69,iron,4.7);
  drum(x,z,9.5,13.4,4.7,oxide,2.6,24);drum(x,z,22.9,2.4,2.6,rail,1.36);
  for(let i=0;i<10;i++){
   let y=4.42+i*1.98,rad=y<9.5?3.7+.2*(y-4.42):4.72-(y-9.5)*.157;
   drum(x,z,y,.25,rad+.17,i%3===0?iron:ash,rad+.17,24)
  }
  for(let i=0;i<20;i++){
   let l=i*tau/20,u=(i+1)*tau/20;
   const arc=(an,y,rad)=>[x+rad*cos(an),y,z+rad*sin(an)];
   pipe(...arc(l,5.9,4.98),...arc(u,5.9,4.98),.45,iron,10);
   pipe(...arc(l,5.9,4.98),...arc(l,3.6,3.4),.26,rail,7);
   if(i%3)pipe(...arc(l,9.25,4.78),...arc(l,22.91,2.62),.095,iron,5);
   if(i%4===0)ivy(...arc(l,9.68,4.92),3+R()*5,1.55,Q-l)
  }
  for(let i of [-1,1]){
   let xx=x+i*1.84;
   pipe(xx,23,z,xx,28.6,z,.74,iron,10);
   pipe(xx,28.56,z,x,32.4,z,.75,rail,10);
   pipe(xx,18,z-2.91,xx,26,z-2.91,.54,iron,9);
  }
  pipe(x,32,z,-3.6,21,-10,.97,oxide,13);
  pipe(-3.6,21,-10,-3.6,3.4,-10,1.03,iron,12);
  pipe(-3.6,3.4,-10,-11.65,3.4,-10,1.05,rail,12);
  for(const u of [-12,-7.3]){
   drum(u,-10,0,1,2.25,rock);drum(u,-10,1,16,1.99,iron,1.89);
   drum(u,-10,17,1.7,1.89,rail,.74);circle(u,-10,2.1,17);
   for(let j=0;j<7;j++)drum(u,-10,1.45+j*2.35,.17,2.08,ash);
   drum(u,-10,18.55,3.2,.69,oxide);
   ivy(u,16,-7.88,9,2.9)
  }
  pipe(-12,21.6,-10,-7.3,21.6,-10,.72,oxide,10);
  // Collapsed charging bridge and fragments of the enclosing mill.
  trestle(x,z,8.35,10.2,8.35);
  for(let u of [-14,-7,-2.61,7,14]){
   const h=u<-3?17+R()*6:24+R()*4;
   for(let v of [-14,12.3]){
    let hi=v>0&&u<=0?1.6+R()*7:h;
    post(u,v,hi,.57,iron);post(u,v,1.33,1.26,rock);
    if(hi>12){box(u,12,v,1.1,.69,.8,rail);ivy(u,hi,v+.32,6,1.48)}
   }
   if(u>-3){
    let hi=u<0?8.2:18.71;
    beam(u,h-.4,-14,u,hi,12.3,.57,.45,iron);
    beam(u,h-2.5,-14,u,hi-2.1,12.3,.34,.39,rail);
    for(let i=0;i<7;i++){
     let delta=hi-h+.4;
     beam(u,h-.4+delta*i/7-(i%2)*2.1,-14+26.3*i/7,u,h-.4+delta*(i+1)/7-(1-i%2)*2.1,-14+26.3*(i+1)/7,.2,.21,oxide);
    }
   }
  }
  for(let y of [6,12,17.1]){
   box(0,y,-14,28,.46,.54,rail);
   box(14,y,-.8,.51,.47,26.5,iron);
   box(10.5,y,12.33,7.2,.49,.5,iron)
  }
  for(let k=0;k<2;k++){
   let u=-14+k*7;
   canopy(u+3.5,-9.6,7,8.8,17.3,13.2,0xa38d7a);
   beam(u,17.3,-14,u,13.2,-5.2,.37,.31,rail);
  }
  box(-7,13.2,-5.2,14.2,.38,.34,rail);
  canopy(10.5,7.8,7.2,9,21.26,18.8,0x646e6a);
  beam(7,21.26,3.3,14,21.26,3.3,.47,.42,iron);
  for(let u of [4.1,6.23]){
   beam(u,1.06,14,u,22.85,-3.63,.54,.35,oxide);
   beam(u,1.06,14,u,7.44,14,.32,.32,rail);
   solid(u,13.25,.44,1.86,2.23);
  }
  for(let i=0;i<22;i++){
   let t=i/22;box(5.16,1+t*21.8,14-t*17.64,2.13,.14,.22,iron,.0,.83)
  }
  ruin(-14,-14,14,-14,10.7,18,.59);ruin(14,-14,14,12.3,8.2,17,.14);
  ruin(-14,12.3,-3.9,12.3,5.7,9,.12);ruin(-14,12.3,-14,5,5.7,7,.13);
  beam(-13,6.46,12,-4,.71,5.4,.48,.39,oxide);beam(-14,3.1,-14,-8,.6,-5.6,.47,.63,rail);
  canopy(-9,8.41,6.86,6.36,.1,3.47,0x7d7a6a);
  solid(-9,9.5,6.88,4.27,3.2);
  for(let [x,z,r] of [[-11,6,1],[-5,12,1.4],[9,9,1.25],[12,4,1.38],[-12,-5.4,1.38]])fall(x,z,r,10);
  label('第 三 炼 铁 厂',-7,12.31,-5.22,10.6,1.48,0,'#823e2b');
  label('3 号高炉  /  BF–03',10.48,6.44,12.74,6.59,1.22);
  sapling(-12.4,8.4,11);sapling(11.4,11,7)
 }
 function sawtooth(k){
  let bays=2+k%3,half=10+R()*4,d=27/bays,h=[6.7,5.3,9.3,4.2][k];
  for(let i=0;i<bays;i++){
   let z=-13.5+d*i,hi=h+d*.41;
   for(let j of [-1,1]){
    let x=j*half;post(x,z,hi,.34,rail);post(x,z,1.15,.84,rock);
    beam(x,hi,z,x,h,z+d,.34,.23,iron);
    if(i===bays-1)post(x,z+d,h,.34,rail);
   }
   for(let y of [h,hi])box(0,y,z,half*2,.23,.26,rail);
   for(let j=0;j<12;j++){
    let w=half/6,x=-half+j*w;
    if(R()>.22)box(x,h+d*.205,z,.098,d*.41,.14,iron);
    if(R()<.46){
     let g=hi-h;
     face(1,[x,h,z],[x+w,h,z],[x+w,h+g*(R()*.7+.28),z],[x,hi,z],R()<.52?0x718680:0x9b9e8d);
    }
    beam(x,j%2?h:hi,z-.13,x+w,j%2?hi:h,z-.13,.12,.15,iron)
   }
   if(k!==2||i===0||i===3)canopy(0,z+d*.5,half*2,d,hi,h,k===0?0xbeb9a3:0x838981);
   if(i%2===0)ivy(-half,h,z,4,1.7,-Q);
   if(R()<.56)ivy(R()*half,h,z,4,1.41)
  }
  ruin(-half,-13.5,-half,13.5,h,17,k===3?.22:.68);ruin(-half,-13.5,half,-13.5,h,16,.22);
  ruin(half,13.5,half,-13.5,h*.78,15,.07);ruin(half,13.5,3.8,13.5,h*.78,7,.28);
  box(0,h,13.5,2*half,.44,.49,teal);
  for(let j=0;j<4;j++){
   let u=(j%2?-1:1)*half*.58,z=-9+(j>>1)*14;
   wall(u,z,2.4,1.2,3.9,rock);box(u,1.21,z-.7,2.1,.24,2.1,iron);
   drum(u,z-.7,1.27,.68,.67,rail,1.01,12)
  }
  if(k===1)label('联合机修车间',0,h-.3,13.75,8.48,1);
  fall(-half*.5,11,1.27);
  if(k%2===0)sapling(half*.78,2,11)
 }
 function stack(x,z,h,r,banded){
  let b=r*.54;
  circle(x,z,r,7);drum(x,z,0,2,r+.46,rock);
  for(let j=0;j<8;j++){
   let low=r+(b-r)*j/8,hi=low+(b-r)/8;
   let m=banded&&j>3&&j%2===1?plaster:oxide;
   drum(x,z,2+h*j/8,h/8,low,m,hi,16);
   drum(x,z,2+h*(j+.21)/8,.18,low+.09,iron,low+.09,16);
  }
  drum(x,z,2+h,.071,b*.95,soot);
  const brim=Array.from({length:18},()=>R()**.59);
  shell(x,z,b,h+2,1.77,an=>brim[Math.round(an*18/tau)%18],0,t=>1,18);
  if(h>30){
   pipe(x+r,1,z,x+b,h+1,z,.17,iron,6);
   for(let i=0;i<4;i++){let y=2+h*i/4;ivy(x,y,z+r+(b-r)*i/4,5,1.43)}
  }
 }
 function kilns(k){
  const n=k===0?3:k===1?2:1;
  for(let i=0;i<n;i++){
   let x=(i-(n-1)/2)*(k===0?10:14);
   stack(x,-8,(k===0?54:k===1?34:66)*(i===n-1&&n>1?.37:1),k===0?2.54:3.34,k!==1);
   pipe(x,4.42,-7,x,4.42,2,1.09,rail,11);
   wall(x,3,7.19,4.87,5.98,rock);
   for(let j of [-1,1])box(x+j*1.53,1.8,6.12,2.4,3.29,.16,ash);
   box(x,4.03,6.14,6.99,.51,.19,iron);
   if(i!==0)fall(x+1.6,8.66,.94);
  }
  ruin(-13.8,-11,-13.8,12.8,k===2?9:5,14,.34);
  ruin(-13.8,12.8,-3.9,12.8,4,10,.11);
  if(k===2){
   trestle(9,1,6,9,13);
   beam(8.9,.67,13,8.9,8.96,-2,.64,2.67,iron);solid(8.9,11.87,2.7,2.71,2.45);
   canopy(9,1,6,13,11.5,8.92,0x697972);
   fall(-8,5,1.85,13);
  }
 }
 function brokenSilo(x,z,rad,h,m=2){
  let n=24,p=R()*tau,lip=Array.from({length:n},(_,i)=>{
   let an=tau*i/n;
   return Math.min(1,Math.max(0,.61+.56*cos(p+an)+.32*(R()-.57)));
  });
  shell(x,z,rad,.13,h,an=>lip[Math.round(an*n/tau)%n],m,t=>1,n);
  drum(x,z,0,.14,rad+.24,rock);
  for(let i=0;i<n;i+=3){
   let an=i*tau/n,xx=x+(rad+.08)*cos(an),zz=z+(rad+.08)*sin(an);
   if(lip[i]>.27)pipe(xx,.07,zz,xx,lip[i]*h,zz,.102,m===2?rock:rail)
  }
 }
 function storage(k){
  let n=k===2?1:k===3?3:2,rows=k===1?1:2;
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
   let x=(i-(n-1)/2)*(n===3?10:14),z=(j-(rows-1)/2)*14;
   let rr=[5.33,6.78,6.72,3.98][k],h=[15,8.59,10,26][k]*(.7+R()*.39);
   if((i+j+k)%2===0||k===1){
    brokenSilo(x,z,rr,h,k===1||k===2?1:2);
    if(j===0)fall(x,z,1.63,10)
   }else{
    drum(x,z,0,.91,rr+.4,rock);
    drum(x,z,.83,h,rr,k===2?teal:k===0?fog:plaster,rr,24);
    drum(x,z,h+.83,1.38,rr+.14,rail,rr*.1,24);
    circle(x,z,rr+.15,5);
    for(let i=0;i<6;i++)drum(x,z,.88+h*i/6,.14,rr+.097,k===3?rock:rail,rr+.097,24);
    for(let a=1;a<6;a++)if(R()<.8)ivy(x+cos(a)*rr,h+1,z+sin(a)*rr,4+R()*6,1.8,Q-a)
   }
  }
  if(k===1){
   for(let j=0;j<3;j++){
    wall(-9+j*9,-11.3,.77,3.6,.89,rock);
    pipe(-14,3.6,-12+j*.57,14,3.6,-12+j*.57,.28,j===1?teal:oxide,9)
   }
   for(let x of [-14,14])pipe(x,.1,-11.4,x,3.72,-11.4,.51,iron,8)
  }
  if(k===2){ruin(-11,-9,-11,11,4,14,.18);sapling(11,-3,9.4)}
  if(k===3){
   box(0,25,-7,24,.76,2.56,rail);
   for(let i of [-10,0,10])for(let u of [-1,1])post(i+u*3.59,-8.36,25,.22,iron);
   box(0,26,-7,24,.38,.32,iron);
   label('原 料 仓',0,24,-5.56,5.4,1.36);
  }
 }
 function reservoir(k){
  let x=k?7:-6,z=k?-7:4,h=k?19:13,rr=k?4.7:5.54;
  if(k)trestle(x,z,5.81,h,5.81);
  else{
   drum(x,z,0,h,2.98,plaster,2.47);circle(x,z,3,h);
   for(let i=0;i<9;i++){
    let u=x+2.72*cos(i*tau/9),v=z+2.72*sin(i*tau/9);
    pipe(u,0,v,u,h,v,.3,rock);
   }
  }
  drum(x,z,h,3.17,2.52,k?iron:rock,rr,20);drum(x,z,h+3.17,5.33,rr,k?teal:plaster,rr,20);
  drum(x,z,h+8.5,2.25,rr+.26,oxide,.47,20);
  for(let i=0;i<3;i++)drum(x,z,h+2.99+i*2.7,.21,rr+.11,rail,rr+.11,20);
  pipe(x-3.23,0,z,x-3.23,h+2,.33+z,.34,oxide,8);
  ladder(x,z+3.12,2,h+1);
  for(let i=0;i<6;i++)ivy(x+rr*cos(i),h+5.73,z+rr*sin(i),4+R()*10,1.98,Q-i);
  brokenSilo(-x,-z,6.72,4.3);
  fall(-x,-z,1.42);sapling(-x+3.1,-z,8.1)
 }
 function workbench(x,z,desk=false){
  wall(x,z,3.2,.11,1.15,iron,.77);
  for(let u of [-1.4,1.4])for(let v of [-.47,.47])post(x+u,z+v,.79,.095,rail);
  box(x,.26,z-.18,3,.084,.74,rail);
  box(x+1.04,.46,z-.17,.78,.34,.54,teal);
  box(x+1.04,.6,z+.11,.79,.056,.056,rail);
  // A dented metal cup, the ring of an open spanner, and its shank.
  drum(x-1.18,z-.24,.88,.211,.085,fog,.096,9);drum(x-1.18,z-.24,1.091,.008,.077,soot);
  pipe(x-1.13,1.05,z-.24,x-1.04,.973,z-.24,.023,fog);
  pipe(x-1.04,.973,z-.24,x-1.12,.924,z-.24,.024,fog);
  box(x+1.05,.911,z,.45,.04,.062,rail,.78);drum(x+1.22,z-.17,.888,.04,.092,rail,.092,9);drum(x+1.22,z-.17,.927,.003,.051,soot);
  if(!desk)for(let i=0;i<3;i++)box(x-.33+R()*.33,.892+i*.01,z+.09,.38,.01,.28,i%2?plaster:rock,R()-.5);
  post(x+.56,z+1.03,.53,.49,teal);
  box(x+.56,.69,z+1.26,.51,.5,.084,iron)
 }
 function lockers(x,z,n){
  wall(x,z,n*.59,1.99,.64,rail);
  for(let i=0;i<n;i++){
   let x1=x+(i-(n-1)*.5)*.59,t=i===1?1.38:i===n-1?.34:0;
   if(t){
    box(x1,.99,z+.329,.52,1.83,.03,ash);box(x1,1.6,z+.38,.49,.032,.14,iron);
    // Faded ochre hard hat left on the shelf.
    drum(x1,z+.414,1.63,.036,.155,ochre);drum(x1,z+.414,1.665,.116,.126,ochre,.072,9)
   }
   let u=x1-.277+cos(t)*.277,v=z+.363+sin(t)*.277;
   box(u,.99,v,.552,1.93,.042,i%3===0?teal:fog,-t);
   for(let j=0;j<3;j++)box(u-sin(t)*.029,1.75-j*.052,v+cos(t)*.029,.3,.024,.021,ash,-t);
   box(u+.196*cos(t)-.031*sin(t),1,v+.196*sin(t)+.031*cos(t),.063,.17,.052,iron,-t)
  }
 }
 function hook(x,z,top,end){
  box(x,top-.43,z,1.63,.79,1.81,rail);
  for(let dx of [-.24,.24])pipe(x+dx,top,z,x+dx,end+1.09,z,.032,ash,5);
  box(x,end+1.16,z,.71,.64,.41,ochre);
  const pts=[[0,.94],[0,.65],[-.31,.45],[-.27,.1],[.06,0],[.32,.19],[.32,.42]];
  for(let i=1;i<pts.length;i++)pipe(x+pts[i-1][0],end+pts[i-1][1],z,x+pts[i][0],end+pts[i][1],z,.104,iron,7,i===6?.036:.105)
 }
 function crate(x,z,L=9,t=0){
  let base=R()<.52?teal:oxide;
  wall(x,z,L,2.4,2.47,base,0,t);
  for(let h of [.11,2.28])box(x,h,z,L+.12,.18,2.56,rail,t);
  for(let i=0;i<=12;i++)for(let v of [-1.247,1.247]){
   let u=(L-.2)*(i/12-.5);
   box(x+u*cos(t)+v*sin(t),1.2,z+v*cos(t)-u*sin(t),.148,2.31,.077,base,t)
  }
  for(let i of [-.91,-.27,.27,.91]){
   let u=L/2+.033;
   box(x+u*cos(t)+i*sin(t),1.18,z+i*cos(t)-u*sin(t),.078,2.08,.061,rail,t)
  }
 }
 function gantry(k){
  let h=k===0?18:k===1?9.8:13.33,z=k===1?5:-5;
  for(let i of [-1,1]){
   let x=i*10.4;
   box(x,.085,0,.24,.14,30,rail);
   for(let j of [-1,1]){
    let v=z+j*3.47;
    wall(x,v,1.17,.97,2.31,rail);
    beam(x,.67,v,x,h,z,.69,.79,k===1?oxide:ochre);
    solid(x,z+j*2.88,1.06,1.56,2.73);
   }
   box(x,4,z,.64,.48,6.16,iron);
   ivy(x,h,z+.39,h*.68,2.28);
   for(let v of [-1,1])box(x,h+.5,z+v,.46,2.41,.28,iron)
  }
  for(let i of [-1,1]){
   let v=z+i*1.17;
   box(0,h,v,30,.46,.39,ochre);
   box(0,h+2.32,v,30,.43,.34,ochre);
   for(let j=0;j<16;j++)beam(-15+j*1.875,h+j%2*2.32,v,-15+(j+1)*1.875,h+(1-j%2)*2.32,v,.18,.18,iron);
  }
  hook(k===1?-6:2.6,z,h,k===0?4.37:2.33);
  box(8.18,h-2,z+1,2.56,2.91,2.52,ochre);
  box(8.18,h-1.92,z+1.12,2.61,1.51,2.52,glass);
  box(8.18,h-1.92,z+2.4,.09,1.56,.09,rail);
  if(k===0)label('重型装卸　35 t',4.28,h+1.26,z+1.51,8.2,1.22,0,'#805231');
  if(k!==1)crate(-3,6,10.36,.18);
  if(k!==0)crate(2,-11,11.1,-.28);
  else{
   for(let j=0;j<5;j++)pipe(1,.52,9+j*.96,12,.52,9+j*.96,.46,j===0?iron:rail,10);
   solid(6.5,10.92,11,4.85,.98);
   fall(-8,12,.93)
  }
 }
 function pipes(k){
  const n=k===0?4:k===1?2:3,h=k===0?5.53:3.88;
  for(let j=0;j<n;j++){
   let u=-14+j*28/(n-1),lo=j===1&&k===2?.35:h;
   for(let v of [-1,1]){
    post(u,v*2.51,lo,.4,iron);post(u,v*2.51,1.22,.84,rock);
    if(k===0)beam(u,1.2,v*2.51,u,h,0,.21,.23,rail)
   }
   box(u,lo,0,.53,.42,6.13,rail);
  }
  for(let i=0;i<5;i++){
   let v=i-2,y=h+.59,b=k===2?1.03:y,m=[iron,teal,rail,iron,fog][i];
   let x1=R()*3.32-3.32,x2=R()*3.19;
   pipe(-14,y,v,x1,b,v,.39,m,9);
   if(k!==2||i%2)pipe(x1,b,v,x2,b,v,.39,m,9);
   pipe(x2,b,v,14,y,v,.39,m,9);
   for(let u of [-14,14]){
    pipe(u,0,v,u,y,v,.43,m,9);
    drum(u,v,1.28,.19,.51,rail,.51,10)
   }
  }
  for(let u of [-14,14])solid(u,0,.89,5,6);
  if(k===2)solid(0,0,10.71,4.85,1.7);
  for(let x of [-14,14])ivy(x,h,2.62,h,.88);
  if(k===0){
   brokenSilo(6.8,-9.6,4.63,9.23,1);fall(-6,-9,1.56);
   workbench(9.8,9.2)
  }else if(k===1){
   brokenSilo(-7,9,5.63,5.6);brokenSilo(6,-9,5.4,9.6);
   sapling(7,-9,11)
  }else{
   fall(-4.3,4,1.74,16);ruin(-12,-13,13,-13,7.23,16,.22);
   beam(-11,.4,-4,-1,1,-1,.71,.51,rail)
  }
 }
 function depot(k){
  let w=[13,9,12.5][k],d=[11,13,9.22][k],h=[8.5,6.4,5.2][k],peak=h+w*.32;
  // Braced openings and roof panels above an open shed.
  for(let j=0;j<5;j++){
   let z=-d+j*d/2;
   for(let i of [-1,1]){
    let x=w*i,broken=j>2&&i===1&&k===1;
    post(x,z,broken?.89:h,.41,iron);
    if(!broken){
     beam(x,h,z,0,peak,z,.35,.27,rail);
     beam(x,h-.63,z,0,h-.63,z,.21,.16,rail);
     beam(x*.67,h-.63,z,x*.33,h+w*.213,z,.17,.15,iron);
     beam(x*.33,h+w*.213,z,0,h-.63,z,.17,.15,iron)
    }else beam(x,1,z,0,peak,z,.32,.27,iron);
    if(j<4&&!broken){
     for(let l=0;l<4;l++){
      let u=x*l/4,U=x*(l+1)/4,v=peak-l*w*.08,V=v-w*.08,D=z+d/2;
      if(R()<(.24+k*.1))continue;
      face(1,[u,v,z],[u,v,D],[U,V,D],[U,V,z],k===1?0xb7b9ae:0x89887d,[[z/5,u/5],[D/5,u/5],[D/5,U/5],[z/5,U/5]])
     }
    }
   }
   box(0,(peak+h)/2-.33,z,.18,peak-h+.72,.18,rail)
  }
  box(0,peak,0,.31,.29,d*2,rail);
  ruin(-w,-d,w,-d,h,16,k===2?.4:.85);
  ruin(-w,-d,-w,d,h,12,k===1?.23:.67);
  ruin(w,-d,w,d,h*.64,12,.11);
  for(let i of [-1,1])ruin(i*w,d,i*4,d,h*.58,8,.35);
  lockers(-w+2,-d+1.11,4);workbench(2.4,-d+1.31);
  if(k===0){hook(-4,0,h-.7,2.42);label('动力配电所',0,h-1,d+.33,6.8,1.14)}
  if(k===1){fall(5,d*.64,1.61,14);sapling(5,d*.6,9.7)}
  if(k===2){
   for(let j=0;j<4;j++)wall(-8+5.23*j,-1,2.13,1.85,3.38,teal);
   fall(-11,7,1.36)
  }
 }
 function gallery(k){
  let h=k?16:21;
  trestle(-9,0,8,h,10,iron);
  for(let i=0;i<2;i++){
   let x=-11+i*4;
   drum(x,0,h-4,4,1.52,iron,.5);
   drum(x,0,h-9,5,.52,rail);
   ivy(x,h,4.87,h*.5,1.87)
  }
  for(let j of [-1,1]){
   let z=j*1.95;
   for(let i=0;i<2;i++)beam(-6,h+i*2,z,14,1.42+i*2,z,.33,.28,i?rail:iron);
   for(let n=0;n<11;n++){
    let p=n/11,q=(n+1)/11;
    beam(-6+p*20,h+p*(1.42-h)+n%2*2,z,-6+q*20,h+q*(1.42-h)+(1-n%2)*2,z,.18,.18,iron)
   }
  }
  beam(-6,h,0,14,1.43,0,.26,3.8,ash);
  solid(13.13,0,2.52,4.16,3.51);
  wall(-9,0,9,.63,11,iron,h);
  canopy(-9,0,9,11,h+6.6,h+5.23,0xa7a58f);
  for(let j of [-1,1])for(let i of [-1,1])post(-9+j*4.06,i*5,i<0?6.6:5.23,.33,iron,h);
  if(k){stack(-8,-10,28,2.8,false);fall(5,-9,2.03,12)}
  else{ruin(-12,10,11,10,6.11,14,.2);brokenSilo(4,-9,4.59,6.7,1)}
 }
 function siding(k){
  for(let j of [-1,1]){
   let x=j*6;
   for(let v of [-1,1])box(x+.79*v,.14,0,.11,.14,30,rail);
   for(let i=0;i<26;i++)if(R()<.87)box(x,.055,-14+i*1.1,2.47,.112,.24,mat(0x68543d,'wood'),R()*.13);
   if(j===1&&k===1)continue;
   let z=k?4:j*5;
   wall(x,z,3.36,.41,13.43,rail,1.13);
   for(let v of [-1,1])for(let i of [-1,1]){
    let u=z+v*4.77+i*.56;
    for(let b of [-1,1])pipe(x+b*.67,.69,u,x+b*.94,.69,u,.51,ash,10)
   }
   if(k===1||j===1){
    pipe(x,2.96,z-5.77,x,2.96,z+5.77,1.51,oxide,17);
    for(let i of [-5.47,-1.7,2,5.47])pipe(x,2.96,z+i,x,2.96,z+i+.14,1.59,rail,17);
    drum(x,z,4.43,.44,.49,rail,.49,10);
   }else{
    for(let i of [-1,1]){
     box(x,2.48,z+i*6.43,3.32,2.31,.17,iron);
     box(x+i*1.61,2.48,z,.18,2.31,13.2,teal);
     for(let v=0;v<=7;v++)box(x+i*1.73,2.48,z-6.3+1.81*v,.12,2.34,.14,rail)
    }
    fall(x+3,z,1.12)
   }
   ivy(x+1.65,3.17,z+1,3.3,1.57,Q)
  }
  if(k){box(12,.21,0,5,.42,26,rock);solid(12,0,5,26,.42);lockers(11,-10,4);fall(10,9,1.54)}
 }
 function fractured(k){
  let h=[15.8,10.3,7.6][k];
  for(let i=0;i<=4;i++)for(let j=0;j<=3;j++){
   let u=-12+6*i,v=-12+8*j,y=.52+h*(1-i*.167)*(1-j*.28)*(.6+R()*.4);
   post(u,v,y,.78,plaster);
   for(let s of [-1,1])pipe(u+s*.28,y,v-.21,u+s*.31,y+R()*1.62,v-.23,.036,iron,5)
  }
  ruin(-12,-12,12,-12,h*.61,17,.14);
  for(let j=0;j<3;j++){
   let z=-12+j*8;
   beam(-12,h*(1-.28*j)*.83,z,-6,h*(1-.28*j)*.63,z,.53,.74,rock);
   if(j!==2)beam(-12,h*(1-.28*j)*.81,z,-12,h*(.72-.28*j)*.89,z+8,.51,.72,rock)
  }
  if(k===1){
   for(let q=0;q<7;q++)box(-6,.36+q*.14,7-q*.48,2.3,.33,.51,rock);
   solid(-6,5.67,2.35,3.23,1.01);lockers(-4,-10,5)
  }
  for(let i=0;i<5;i++)fall(-9+R()*17,-9+R()*18,.88+R()*.84);
  sapling(-8,2,9.3+k*2.7)
 }
 function basin(k){
  for(let i=0;i<2;i++){
   let x=k?6-i*13:-5,z=k?0:6-i*13,w=k?10:17,d=k?24:10;
   box(x,.043,z,w,.071,d,green);
   for(let j of [-1,1]){
    wall(x+j*w/2,z,.38,1.12,d,rock);
    if(j===1||k)wall(x,z+d*j/2,w,.97,.48,plaster);
   }
   for(let j=0;j<5;j++){
    let v=z-d*.5+d*j/4;
    post(x-w*.5,v,1.7,.16,iron);
    if(j<3)pipe(x-w*.5,1.7,v,x-w*.5,1.7,v+d/4,.062,rail,5)
   }
   for(let j=0;j<2;j++)pipe(x+.87*j,1.51,z-d/2-1,x+.87*j,.37,z-d/2+2,.28,iron,7);
   fall(x+1,z,.82)
  }
  if(!k){brokenSilo(9,7,5.6,6.62);sapling(8,7,8.48);fall(6,-6,2.04)}
  else beam(-13,1.12,-6,12,1.14,-6,.2,1.5,teal);
 }
 function yard(k){
  if(k===0){
   crate(-8,-8,9.5,-.35);crate(5,-4,9.3,.86);
   ruin(-14,-12,-14,12,3,14,.13);
   for(let i=0;i<5;i++)fall(-10+R()*20,4+R()*7,1.04+R()*.66)
  }
  if(k===1){
   stack(-9,5,17,3.41,false);
   for(let i=0;i<4;i++){
    let z=-10+i*5.87;
    pipe(7,.71,z,7,1.4,z+5.02,2.91,oxide,15,2.3);
    solid(7,z+2.5,5.48,5,3.44);
    fall(3,z+2,.99)
   }
   sapling(-5,-6,12)
  }
  if(k===2){
   for(let i=0;i<3;i++){
    let z=9-i*9;
    for(let j=0;j<6;j++){
     let u=-9+j*3,rad=1.1+R()*1.85;
     drum(u,z,.06,rad,3.47,coal,.33,8);
     solid(u,z,3,3.91,rad*.8)
    }
   }
   trestle(11,-6,4.37,8.9,7);canopy(11,-6,4.6,7,10,8.9);
  }
 }
 const lots=[
  [[sawtooth,0,3],[siding,1,1],[gantry,0,3],[yard,2,2],[storage,3,0],[gallery,1,2]],
  [[reservoir,0,0],[depot,1,3],[kilns,0,0],[pipes,0,3],[fractured,1,2],[basin,0,1]],
  [[gantry,1,1],[sawtooth,1,0],[furnace,0,0],[storage,0,1],[depot,2,1],[kilns,2,1]],
  [[yard,0,3],[fractured,0,3],[gallery,0,1],[sawtooth,2,0],[pipes,1,0],[reservoir,1,1]],
  [[depot,0,3],[kilns,1,1],[siding,0,2],[basin,1,3],[cooler,0,0],[storage,1,3]],
  [[storage,2,1],[gantry,2,2],[sawtooth,3,2],[yard,1,1],[pipes,2,3],[fractured,2,0]]
 ];
 for(let j=0;j<6;j++)for(let i=0;i<6;i++){
  const [build,k,turn]=lots[j][i];
  X=196+56*i;Z=-140+56*j;Y=.16;a=turn*Q;s=sin(a);c=cos(a);
  R=seed(29183+100*j+i);
  build(k);
  if(build===furnace){workbench(-7,-3.3,true);lockers(-6.54,-6.11,5);hook(9.9,12.33,12,2.88)}
  if(build===sawtooth){workbench(-3,-8.93);lockers(4,-11.33,3)}
 }
 for(const b of panels.values()){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));
  g.setAttribute('color',new T.Float32BufferAttribute(b.col,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(b.t,2));g.setIndex(b.i);g.computeVertexNormals();
  const mesh=new T.Mesh(g,skin[b.which]);mesh.castShadow=mesh.receiveShadow=true;mesh.matrixAutoUpdate=false;scene.add(mesh)
 }
}
