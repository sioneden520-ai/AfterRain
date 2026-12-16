import {displayBay} from './displayBay.js'
import {seed,paper,texture} from './core.js'
import {altitude} from './relief.js'
export function civic(P){
 const {ctx,B,C,W,K,R,tag,obj,note,cover,solid,pi,ivory,grey,deep,metal,red,gold,teal,wood,pane,green}=P
 const r=seed(12931),H=125.13,{T,scene,mat}=ctx
 const basalt=mat(0x505751,'concrete'),bronze=mat(0x946235,'rust'),clay=mat(0x8c624b,'concrete'),maple=mat(0x916a3d,'moss'),lampGlobe=new T.MeshBasicMaterial({color:0xf3dfb0})
 const soilMat=ctx.pbr('velvet_moss',0x463d2d,{roughness:.96,metalness:0,normalScale:.95})
 const urnStoneMat=ctx.pbr('ashlar_stone',0xc6bca8,{roughness:.84,metalness:.03,normalScale:1.05})
 // Real 24-segment hollow carved classical stone urn basin (LatheGeometry) + organic domed soil mound!
 const urnBowlGeo=(()=>{
  const pts=[[.001,.56],[.38,.56],[.36,.64],[.24,.74],[.22,.88],[.34,1.02],[.56,1.26],[.62,1.38],[.64,1.46],[.55,1.48],[.49,1.42],[.46,1.22],[.30,1.16],[.001,1.14]].map(([rx,ry])=>new T.Vector2(rx,ry))
  const g=new T.LatheGeometry(pts,24);g.computeVertexNormals();return g
 })()
 const urnSoilGeo=(()=>{
  const g=new T.SphereGeometry(.46,16,8,0,pi*2,0,pi*.52)
  g.scale(1,.36,1);g.translate(0,1.22,0);g.computeVertexNormals();return g
 })()
 // Subdivided rectangular soil terrain mesh with planar UVs tapering smoothly to 0 at all 4 stone curb walls (zero spherical UV stretching or circular rim!).
 const moundGeo=(()=>{
  const g=new T.PlaneGeometry(1,1,12,12);g.rotateX(-pi/2)
  const p=g.attributes.position,uv=g.attributes.uv
  for(let i=0;i<p.count;i++){
   const px=p.getX(i),pz=p.getZ(i),u=px+.5,v=pz+.5
   const bell=Math.sin(u*pi)*Math.sin(v*pi)
   const und=.14+.035*Math.sin(px*9.4+pz*7.8)+.02*Math.cos(px*14.1-pz*11.3)
   p.setY(i,bell*und)
   uv.setXY(i,u*2.4,v*2.4)
  }
  g.computeVertexNormals();return g
 })()
 const urnPos=[],moundPos=[]
 // Hollow 4-wall stone planter curb enclosing a rectangular sculpted soil bed + wild grass/ferns.
 function planterBed(x,z,w,d,hgt=.48){
  const t=.34
  for(const s of [-1,1]){
   C(x,hgt*.5,z+s*(d*.5-t*.5),w,hgt,t,grey,0,0,0,.04)
   C(x+s*(w*.5-t*.5),hgt*.5,z,t,hgt,d-t*2,grey,0,0,0,.04)
  }
  moundPos.push([x,H+hgt-.11,z,w-t*1.92,1,d-t*1.92])
  solid(x,0,z,w,hgt,d)
  if(ctx.wild){
   const nx=Math.max(1,Math.round(w/3.2)),nz=Math.max(1,Math.round(d/3.2))
   for(let ix=0;ix<nx;ix++)for(let iz=0;iz<nz;iz++){
    const gx=x+((ix+.5)/nx-.5)*(w-1.2),gz=z+((iz+.5)/nz-.5)*(d-1.2)
    ctx.wild.grass(gx,gz,.85,H+hgt-.04-altitude(gz,gx))
   }
  }
 }
 function column(x,z,h,w,m=ivory,y=0){
  R(x,y,z,x,h+y,z,w,m,12);solid(x,y,z,w*1.94,h,1.94*w)
  C(x,y+.22,z,w*2.32,.44,w*2.32,basalt,0,0,0,Math.min(.09,w*.12))
  C(x,y+h-.24,z,w*2.42,.42,w*2.42,m,0,0,0,Math.min(.09,w*.12))
  for(let t of [.48,h-.82])R(x,y+t,z,x,y+t+.36,z,w*1.23,bronze,12)
 }
 function streetLamp(x,z,a=0){
  // Weathered 327-year Art-Deco fluted bronze boulevard lamp (occasionally listing crooked with missing globe).
  const lean=Math.sin(x*.37+z*.19)>.55?.14:0
  C(x,.34,z,.68,.68,.68,ivory,a,0,0,.05);solid(x,0,z,.7,.7,.7,a)
  R(x,.68,z,x,1.45,z,.22,basalt,10,.15)
  R(x,1.42,z,x+lean*4.5,6.2,z,.12,metal,10,.075)
  R(x+lean*4.5,5.9,z,x+lean*4.8,6.55,z,.13,bronze,10,.04)
  const cs=Math.cos(a),sn=Math.sin(a),tx=x+lean*4.5
  for(let s of [-1,1]){
   const lx=tx+cs*s*1.08,lz=z-sn*s*1.08
   R(tx,5.42,z,lx,5.92,lz,.045,bronze,6)
   R(tx,5.88,z,lx,5.92,lz,.035,metal,6)
   R(lx,5.82,lz,lx,6.12,lz,.22,bronze,10,.06)
   if(!(lean&&s>0))R(lx,5.48,lz,lx,5.84,lz,.17,lampGlobe,10,.19)
   R(lx,5.42,lz,lx,5.49,lz,.12,bronze,8,.04)
  }
  if(Math.sin(x*.13+z*.29)>.2)ctx.wild.vine(tx,H+5.9,z,3.4,1.1,a)
 }
 function urn(x,z){
  C(x,.28,z,1.18,.56,1.18,ivory,0,0,0,.05);solid(x,0,z,1.18,1.35,1.18)
  urnPos.push([x,H,z])
  if(ctx.wild)ctx.wild.bush(x,z,.62,H+1.26-altitude(z,x))
 }
 function cafeSet(x,z,a=0){
  // Wrought-iron terrace table and two weathered bistro chairs.
  R(x,0,z,x,.78,z,.04,metal,6);R(x,.03,z,x,.07,z,.36,metal,10)
  R(x,.76,z,x,.82,z,.54,ivory,12);solid(x,0,z,1.08,.85,1.08)
  for(let s of [-1,1]){
   const cx=x+Math.cos(a)*s*.86,cz=z-Math.sin(a)*s*.86
   C(cx,.46,cz,.44,.06,.44,wood,a,0,0,.018)
   C(cx+Math.cos(a)*s*.2,.74,cz-Math.sin(a)*s*.2,.06,.52,.42,metal,a,0,0,.015)
   for(let dx of [-.16,.16])for(let dz of [-.16,.16])R(cx+dx,0,cz+dz,cx+dx,.44,cz+dz,.018,metal,4)
  }
  obj('cup',x+.14,.82,z-.08,1.15,a)
 }
 function stairs(x,z,w,n,dir=-1){
  for(let i=0;i<n;i++){
   let f=z+dir*.52*(i+.5)
   K(x,0,f,w,.18*(i+1),.52,ivory)
   B(x,.18*(i+1)-.047,f-dir*.266,w-.027,.087,.013,bronze)
  }
  for(let s of [-1,1]){
   const u=x+s*(w/2-.23)
   R(u,1.07,z,u,n*.18+1.07,z+dir*n*.52,.085,gold)
   for(let j=0;j<n;j+=3)R(u,.18*j,z+dir*j*.52,u,1.07+.18*j,z+dir*j*.52,.056,metal)
  }
 }
 // The assembly building stands on a single flight of pale steps.
 const ax=-79
 stairs(ax,-200,46,24)
 K(ax,0,-253.24,143,4.32,81.52,grey)
 for(let s of [-1,1]){
  K(ax+70.8*s,4.32,-253,1.34,25.9,81,ivory)
  K(ax+43*s,4.32,-232,53,18,1.18,ivory)
  B(ax+s*43,24.3,-232,53,4.26,1.34,deep)
  for(let j=0;j<7;j++){
   let x=ax+s*(20+j*7.54)
   B(x,13.8,-231.36,5.6,15.2,.37,teal)
   B(x,14,-231.09,.24,16,.21,gold)
  }
  K(ax+58*s,4.32,-274,16,24,28,deep)
  for(let i=0;i<5;i++){
   const u=ax+(25+i*8)*s
   B(u,13.1,-270,2,17.4,1.2,bronze)
   B(u,13.1,-269.31,1.26,16.3,.22,teal)
   solid(u,4.32,-270,2,17.4,1.36)
  }
 }
 K(ax,4.32,-293.32,141,25,1.31,teal)
 for(let i=-8;i<=8;i++){
  const x=ax+i*8.15
  if(i!==0)column(x,-219,21.4,1.26,ivory,4.32)
  if(i!==-5)B(x,27.56,-223,8.06,2.1,21,ivory)
  if(i%2===0)B(x,24.81,-219,4.82,1.78,4.86,ivory)
 }
 B(ax,26.24,-221,145,1.16,22.11,deep)
 C(ax,29,-222,147,.95,23.4,bronze,0,0,0,.18)
 C(ax,29.75,-222,142,.62,21.6,ivory,0,0,0,.14)
 tag(ax,26.86,-209.92,36,3.21,'临 川　／　市 民 礼 堂',0,'#383938')
 for(let j=-4;j<=4;j++){
  const x=ax+15.79*j
  if(j===2||j===-2)continue
  B(x,30,-262,15.76,2,61,ivory)
  B(x,28.76,-262,.61,1.1,61,bronze);cover(x,-262,15.76,61,31)
 }
 cover(ax,-222,145,22,29)
 // A public chamber, with a central aisle, abandoned desks and numbered seats.
 for(let j=0;j<8;j++)for(let s of [-1,1])for(let q=0;q<5;q++){
  const x=ax+s*(4.8+q*7.9),z=-241-j*4.4+.12*q*q
  K(x,4.32,z,6.6,1.07,1.07,wood);C(x,5.42,z,6.96,.12,1.21,deep,0,0,0,.035)
  for(let k of [-2,0,2]){
   C(x+k,4.68,z+1.41,1.09,.68,.78,teal,0,0,0,.06)
   C(x+k,5.24,z+1.78,1.11,.81,.16,teal,0,0,0,.045)
  }
  if((j+q)%3===0){
   R(x-1.8,5.48,z-.28,x-1.8,5.92,z-.28,.032,gold,6)
   C(x-1.8,5.96,z-.18,.34,.12,.22,bronze,0,.18,0,.03)
  }
  solid(x,4.32,z+1.42,5.13,1.19,.93)
  if(r()<.3)obj(r()<.42?'book':'files',x+1,5.48,z,1.6)
 }
 K(ax,4.32,-281,34,1.58,4.33,deep)
 tag(ax,13,-292.56,38,5.34,'临 时 乘 车 登 记 处',0,'#20403e')
 for(let j=-5;j<=5;j++)R(ax+j*3,5.8,-280,ax+j*3,6.9,-280,.067,gold)
 note(-51,-200,'市民礼堂','九张车票','检票员','熄灯以后，我在最后一排座位底下找到了九张车票。九张都没剪过，背面写着同一个电话号码。\n\n我把票压在登记簿里。明天开门，记得先打个电话。')
 // The surviving ribs of a dome, with a raised circular colonnade.
 function dome(x,z,D){
  for(let i=0;i<28;i++){
   let a=i*pi/14
   const pt=(t,s=a)=>[x+Math.cos(s)*Math.cos(t)*D,13+Math.sin(t)*D*.8,z+Math.sin(s)*Math.cos(t)*D]
   const [u,,v]=pt(0)
   if(i%7!==0)column(u,v,13,.83,teal)
   for(let j=0;j<9;j++){
    if(i>2&&i<7&&j>3)continue
    let t=j*pi/20
    R(...pt(t),...pt(t+pi/20),.31,j===1?bronze:grey,7)
    if(j%2===0)R(...pt(t),...pt(t,a+pi/14),j===0?.81:.23,gold,8)
   }
  }
  for(let j=0;j<4;j++)for(let i=0;i<16;i++){
   if(i%4===0)continue
   let a=i*pi/8,w=12+j*4.5,u=x+w*Math.cos(a),v=z+w*Math.sin(a)
   K(u,0,v,.91,.7+j*.14,w*.314,ivory,-a)
  }
  R(x,0,z,x,2.5,z,5.44,deep,36);solid(x,0,z,10.22,2.5,10.22)
  for(let i=0;i<3;i++)for(let j=0;j<36;j++){
   let f=a=>[x+9*Math.sin(a)*Math.cos(i*1.09),11.42+9*Math.cos(a),z+9*Math.sin(a)*Math.sin(i*1.09)]
   R(...f(j*pi/18),...f((j+1)*pi/18),.22,i?bronze:teal,7)
  }
  R(x,2,z,x,11.38,z,.28,gold);R(x,9.37,z,x,13.45,z,2.23,teal,18)
  tag(x,1.47,z+5.51,6.74,1.02,'天 球 历　／　临 川')
 }
 dome(212,-222,51)
 note(227,-162,'天球馆','多出来的一颗星','讲解员','今天有人问，西边那颗很亮的星叫什么。\n\n等它走近，我才看清是步行机额头上的灯。六点整，所有的窗帘都拉上了。')
 // Civic dwellings with recessed arcades and recessed penthouse floors.
 function block(x,z,w,d,n,k){
  const m=[teal,ivory,clay,grey,deep][k%5],t=[ivory,bronze,deep,teal,grey][k%5]
  const y=6.9+n*4.57
  const side=w>d
  const U=(a,b)=>side?x+a:x+b,V=(a,b)=>side?z+b:z+a
  const a=Math.max(w,d),b=Math.min(w,d)
  const part=(u,h,v,W,H,D,m)=>B(U(u,v),h,V(u,v),side?W:D,H,side?D:W,m)
  const run=a-9.6,face=b/2-4.8,depth=Math.min(3.43,face-.46)
  const count=Math.floor(run/7.6),pitch=run/count,opening=Math.min(5.85,pitch-1.11)
  const palette={wall:m,stone:basalt,wood,trim:bronze,dark:metal,glass:mat(0x688886,'pane'),colors:[wood,teal,ivory,clay,grey,gold,deep]}
  solid(x,0,z,w-9.6,6.67,d-9.6)
  part(0,3.05,0,run,6.1,2*(face-depth),deep)
  for(let s of [-1,1]){
   for(let j=0;j<=count;j++){
    const edge=j===0||j===count
    const width=(pitch-opening)*(edge?.5:1)
    part((j-count/2)*pitch+(edge?(j?-1:1)*width/2:0),3.043,s*(face-depth/2),width,6.086,depth,m)
   }
   for(let j=0;j<count;j++){
    const u=(j+.5-count/2)*pitch
    column(U(u,s*(b/2-1.6)),V(u,s*(b/2-1.6)),6.54,.48,t)
    const inset=(du,h,v,W,Y,D,M)=>part(u+du,h,s*(face-v),W,Y,D,M)
    displayBay(inset,opening,6.1,depth,k*31+j*7+(s+1),palette)
    if(j%2===0){
     const lx=U(u,s*(b/2-2.08)),lz=V(u,s*(b/2-2.08))
     R(lx,3.8,lz,lx,4.16,lz,.11,lampGlobe,8)
     R(lx,4.16,lz,lx,4.26,lz,.16,bronze,8,.05)
     if((j+k)%3===0)ctx.wild.vine(lx,H+6.45,lz,3.6,1.3,side?0:pi/2)
    }
   }
  }
  C(x,6.51,z,w+1,.89,d+1,deep,0,0,0,.12)
  cover(x,z,w,d,y)
  for(let j=0;j<n;j++){
   const f=6.91+j*4.57,l=k%2?Math.floor(j/3)*1.57:0,W=a-l*2,D=b-l
   part(0,f+2.25,0,W-.82,4.51,D-.82,m)
   part(0,f+.315,0,W,.65,D,m)
   part(0,f+4.086,0,W,.65,D,m)
   for(let i of [-1,1])for(let t of [-1,1])part(i*(W/2-.40),f+2.2,t*(D/2-.89),.81,3.14,1.79,m)
   for(let s of [-1,1]){
    part(0,f+2.2,s*(D*.5-.215),W-1.61,3.14,.046,pane)
    part(0,f+.66,s*(D*.5+.14),W-1.45,.16,.38,t)
    part(0,f+2.85,s*(D*.5+.12),W-1.55,.11,.26,metal)
    part(s*(W*.5-.215),f+2.2,0,.046,3.14,D-3.57,pane)
    part(s*(W*.5+.12),f+2.8,0,.28,.11,D-3.4,metal)
    for(let i=-2;i<=2;i++)part(W*i*.18,f+2.16,s*(D*.5+.26),.45,4.34,.73,t)
    if(j%3===k%3){
     part(0,f+.3,s*(D/2+.59),W+.36,.49,2.92,ivory)
     part(0,f+1.45,s*(D/2+1.92),W,.42,.21,t)
     for(let q=-4;q<=4;q++)part(q*W*.115,f+.92,s*(D/2+1.92),.09,1,.13,metal)
    }
   }
   part(0,f+4.49,0,W+.53,.31,D+.56,t)
  }
  K(x,y,z,w*.51,3.77,d*.52,deep)
  if(k%2){
   for(let q=-2;q<=2;q++)R(x+q*2.7,y+3.77,z,x+q*2.7,y+7.13,z,1.28,teal,12)
  }else{
   R(x,y+3.7,z,x,y+12.6,z,.13,metal)
   for(let i=0;i<6;i++)B(x,y+8+i*.72,z,5.71-.48*i,.18,.17,metal)
  }
 }
 const lots=[
 [-264,-247,67,47,5],[-176,-249,31,76,8],[-300,-173,24,52,4],[-109,-334,69,33,5],[-19,-335,68,31,10],
 [104,-272,28,89,6],[285,-282,43,78,4],[283,-164,36,43,7],[102,-184,24,48,3],
 [-285,119,37,66,8],[-163,109,32,63,4],[204,117,31,57,9],[285,116,43,63,5],
 [-293,310,18,63,3],[-87,306,35,70,6],[173,305,38,71,7],
 [379,-316,30,91,5],[380,-139,33,66,4],[380,128,29,92,7],[-380,-272,28,110,4],[-381,-126,28,52,6],[-380,98,31,91,4],[-380,290,31,83,4],
 // Infill Upper Capital civic annexes & promenade galleries (strictly clear of x=±336, x=56, z=±392 & z=224 Upper Ring decks!)
 [18,-268,32,54,6],[144,-246,28,52,5],[296,-336,30,42,5],[296,-104,28,46,5],[296,-32,28,50,6],
 [-296,-24,28,52,5],[-296,46,28,50,5],[-296,252,28,26,5],[296,252,28,26,5],[306,312,20,46,5],
 [-176,362,50,22,4],[76,362,50,22,5],[248,362,42,22,4],[-58,-364,48,22,5],[108,-364,44,22,4]
 ]
 lots.forEach((v,i)=>block(...v,i))
 // Stone avenue. A paired allée with real hollow stone curbs, organic soil mounds & wind-swaying leafy trees.
 function tree(x,z,size,k,withPlanter=true){
  if(withPlanter)planterBed(x,z,4.86,4.86,.48)
  if(ctx.wild)ctx.wild.tree(x,z,size*1.12,H+.38-altitude(z,x))
 }
 for(let s of [-1,1]){
  for(let j=-13;j<=13;j++){
   let x=j*22.4
   if(Math.abs(x+219)<17||Math.abs(x-249)<14||Math.abs(x)<8)continue
   tree(x,184+s*14.14,8+r()*4,21+j+s)
   if(j%2===0){
    K(x+6,0,184+s*14,5.56,.59,1.06,wood)
    C(x+6,.60,184+s*14,5.64,.10,1.12,wood,0,0,0,.035)
    C(x+6,.95,184+s*14.5,5.62,.75,.19,teal,0,0,0,.045)
    if(r()<.56)obj('bill',x+5,.65,184+s*14,1.5)
   }
   if(Math.abs(x+99)>12&&Math.abs(x-94)>12&&Math.abs(x)>12&&Math.abs(x-6+74)>8&&Math.abs(x-6+255)>8&&Math.abs(x-6+219)>12&&Math.abs(x-6-249)>12)streetLamp(x-6,184+s*10.8,0)
  }
  for(let j=0;j<8;j++){
   const z=-55+j*16.76
   tree(-219+s*84,z,8+r()*3,j*2)
   tree(249+s*59,z,7+r()*4,j)
   if(j%2===0){
    streetLamp(-219+s*11.2,z,pi/2)
    if(z<40)streetLamp(249+s*11.2,z,pi/2)
   }
  }
 }
 for(let x of [-159,124]){
  for(let j=0;j<3;j++){
   const z=161+j*23
   if(j===1)continue
   K(x,0,z,27,.56,4.3,teal);ctx.addPool(x,H+.61,z,26.63,3.88)
   for(let s of [-1,1])C(x,.63,z+2.07*s,27,.19,.24,ivory,0,0,0,.04)
  }
 }
 for(let x of [-99,0,94]){
  const z=184
  for(let s of [-1,1]){
   column(x,z+s*9.72,12,.64,ivory)
   W(x,11.1,z+s*8.25,1.2,1.65,1.8,ivory,s>0?0:pi,pi,0)
   urn(x+2.6,z+s*11.4)
  }
  C(x,12.42,z,2.54,1.09,23,ivory,0,0,0,.14)
  C(x,13.18,z,2.92,.44,23.6,bronze,0,0,0,.10)
  for(let d of [-1,1])tag(x+d*.68,11.01,z,13.8,1.74,x<0?'西　／　纪念庭园':x>0?'东　／　停战广场':'白 石 大 道　·　上 都',d*pi/2)
 }
 // --- Rich Upper Capital Plazas: Civic Hall, Fountain Café, Transit Pavilion, Armillary Garden ---
 // 1. Civic Hall flanking wayfinding poles, ceremonial urns & raised planters (keeps x=-79 aisle & z=-166 clear).
 for(let s of [-1,1]){
  const fx=-79+s*33,fz=-184
  planterBed(fx,fz,12,6.4,.52)
  for(let dx of [-3.6,3.6])tree(fx+dx,fz,8.2,dx>0?3:5,false)
  C(fx,.34,fz+4.4,3.4,.68,3.4,ivory,0,0,0,.06);solid(fx,0,fz+4.4,3.4,1.1,3.4)
  R(fx,.68,fz+4.4,fx,15.5,fz+4.4,.16,bronze,10,.07)
  R(fx,15.4,fz+4.4,fx,15.9,fz+4.4,.22,gold,10,.05)
  tag(fx,13.6,fz+4.65,2.6,1.42,s<0?'A  入口':'B  入口')
  for(let j=0;j<2;j++)urn(-79+s*(25.5+j*5.5),-196)
  streetLamp(-79+s*14.5,-176,0)
  streetLamp(-79+s*48,-176,0)
 }
 // 2. Pocket Plaza A (-152, 248): Overgrown Limestone Basin Fountain & Abandoned Café Terrace (zero corner overlap!).
 {
  const fx=-152,fz=248
  K(fx,0,fz,9.2,.58,9.2,ivory);ctx.addPool(fx,H+.52,fz,7.8,7.8)
  for(let s of [-1,1]){
   C(fx,.66,fz+s*4.4,9.4,.22,.56,ivory,0,0,0,.05)
   C(fx+s*4.4,.66,fz,.56,.22,8.24,ivory,0,0,0,.05)
  }
  // Overgrown moss & weeds sprouting inside the ruined basin and fallen stone chunks around it.
  B(fx-2.4,.58,fz+2.1,1.6,.22,1.4,green,.3);B(fx+2.1,.58,fz-2.2,1.9,.26,1.3,green,-.4)
  ctx.wild.vine(fx-4.4,H+.76,fz+2.2,1.4,1.2,0);ctx.wild.vine(fx+4.4,H+.76,fz-1.5,1.2,1.1,pi)
  R(fx,.45,fz,fx,2.22,fz,1.35,basalt,12,.58)
  R(fx,2.18,fz,fx,2.72,fz,.65,bronze,14,2.15)
  R(fx,2.68,fz,fx,4.08,fz,.38,bronze,12,.14)
  R(fx,3.96,fz,fx,4.36,fz,.14,gold,12,.68)
  for(let k=0;k<4;k++){
   const a=k*pi/2+pi/4,bx=fx+Math.cos(a)*8.2,bz=fz+Math.sin(a)*8.2
   tree(bx,bz,8.2,k*3+2)
   cafeSet(fx+Math.cos(k*pi/2)*7.6,fz+Math.sin(k*pi/2)*7.6,k*pi/2)
  }
  for(let s of [-1,1]){
   K(fx+s*11.6,0,fz,1.1,.56,4.6,wood);C(fx+s*11.6,.58,fz,1.16,.1,4.68,wood,0,0,0,.03)
   streetLamp(fx+s*12.4,fz+5.2,pi/2)
  }
 }
 // 3. Pocket Plaza B (18, 248): Weathered Art-Deco Civic Transit Shelter, Newsstand & Overgrown Postbox.
 {
  const px=18,pz=248
  K(px-6,0,pz,10.5,.22,4.4,grey)
  for(let dx of [-4.6,0,4.6])R(px-6+dx,.22,pz-1.8,px-6+dx,3.6,pz-1.8,.13,bronze,8)
  C(px-6,3.72,pz+.2,11.4,.28,4.9,teal,0,.07,-.025,.06)
  C(px-6,3.91,pz+.2,11.55,.10,4.98,bronze,0,.07,-.025,.03)
  B(px-6,1.95,pz-1.76,9.4,2.95,.14,pane)
  tag(px-6,3.15,pz-1.6,7.2,.68,'上 环 电 车　·　白 石 中 站',0,'#213b39')
  K(px-6,.22,pz-.9,7.4,.52,.84,wood);C(px-6,.76,pz-.9,7.5,.1,.9,wood,0,0,0,.03)
  ctx.wild.vine(px-10.2,H+3.7,pz+2.2,2.9,1.3,0);ctx.wild.vine(px-2.2,H+3.8,pz-2.1,2.4,1.2,pi)
  obj('case',px-9.2,.24,pz-.5,1.5,.4);obj('bag',px-3.5,.81,pz-.9,1.3,-.3)
  const kx=px+7.2,kz=pz-.4
  K(kx,0,kz,5.2,1.12,4.2,teal);C(kx,1.16,kz,5.5,.14,4.5,ivory,0,0,0,.035)
  for(let sx of [-2.4,2.4])for(let sz of [-1.9,1.9])R(kx+sx,1.16,kz+sz,kx+sx,3.25,kz+sz,.11,bronze,8)
  B(kx,2.22,kz-1.92,4.7,2.05,.12,pane);B(kx-2.42,2.22,kz,.12,2.05,3.7,pane);B(kx+2.42,2.22,kz,.12,2.05,3.7,pane)
  C(kx,3.38,kz,6.1,.32,5.1,deep,0,0,0,.07);C(kx,3.64,kz,5.6,.18,4.6,bronze,0,0,0,.05)
  ctx.wild.vine(kx+2.8,H+3.45,kz+1.8,2.6,1.2,0)
  tag(kx,3.02,kz+2.18,4.4,.56,'临 川 报 亭　·　书 刊',0,'#633427')
  for(let j=-1;j<=1;j++)obj(j?'files':'book',kx+j*1.2,1.24,kz+1.6,1.45,j*.25)
  R(kx+4.1,0,kz+1.6,kx+4.1,1.18,kz+1.6,.22,teal,12);R(kx+4.1,1.15,kz+1.6,kx+4.1,1.38,kz+1.6,.27,bronze,12,.08)
  solid(kx+4.1,0,kz+1.6,.56,1.4,.56)
  streetLamp(px-13.2,pz+3.5,0);streetLamp(px+13.8,pz+3.5,0)
 }
 // 4. Pocket Plaza C (84, 248): Overgrown Bronze Armillary Sundial Terrace & Hedge Garden.
 {
  const sx=84,sz=248
  for(let step=0;step<3;step++)R(sx,step*.24+.01,sz,sx,(step+1)*.24,sz,6.4-step*1.2,step%2?ivory:grey,16)
  solid(sx,0,sz,7.8,.72,7.8)
  R(sx,.72,sz,sx,2.25,sz,.85,basalt,12,.68);solid(sx,.72,sz,1.8,2.2,1.8)
  C(sx,2.32,sz,1.72,.2,1.72,ivory,0,0,0,.04)
  for(let ring=0;ring<3;ring++){
   for(let j=0;j<24;j++){
    const a0=j*pi/12,a1=(j+1)*pi/12,rad=2.15-ring*.18
    const pt=a=>ring===0?[sx+Math.cos(a)*rad,4.55+Math.sin(a)*rad,sz]:ring===1?[sx+Math.cos(a)*rad*.7,4.55+Math.sin(a)*rad,sz+Math.cos(a)*rad*.7]:[sx+Math.cos(a)*rad,4.55+Math.sin(a)*rad*.5,sz+Math.sin(a)*rad*.86]
    R(...pt(a0),...pt(a1),.075,ring===2?gold:bronze,6)
   }
  }
  R(sx-1.7,3.1,sz-1.2,sx+1.8,6.1,sz+1.2,.06,gold,8)
  ctx.wild.vine(sx+1.8,H+4.6,sz,3.8,1.1,0)
  for(let dx of [-1,1])for(let dz of [-1,1]){
   planterBed(sx+dx*8.5,sz+dz*6.8,4.6,2.8,.62)
   tree(sx+dx*8.5,sz+dz*6.8,7.4,(dx+2)*(dz+3),false)
  }
  streetLamp(sx-10.8,sz,pi/2);streetLamp(sx+10.8,sz,pi/2)
 }
 // 5. Ruined Evacuation Sandbag Checkpoints & Broken Concrete Debris along Upper Capital Plazas.
 for(const [bx,bz,ba] of [[-182,166,.22],[42,166,-.18],[156,166,.12],[-148,-168,.15],[48,-154,-.25]]){
  const cs=Math.cos(ba),sn=Math.sin(ba)
  for(let j=-2;j<=2;j++){
   const ux=bx+cs*j*1.15,uz=bz-sn*j*1.15
   C(ux,.36,uz,1.02,.72,.44,j%2?grey:basalt,ba,0,j===1?.22:0,.04)
   if(j%2===0)B(ux,.74,uz,.78,.14,.32,green,ba)
  }
  solid(bx,0,bz,5.6,.78,.56,ba)
 }
 // 5. Light-well Rim Promenade Lamps & Seating along West (-122) & East (178) overlook edges.
 for(let z of [-100,-40,20,80,130]){
  streetLamp(-132,z,pi/2)
  K(-135,0,z+9,1.08,.56,4.4,wood);C(-135,.58,z+9,1.14,.1,4.48,wood,0,0,0,.03)
  if(z<0||z>70){
   streetLamp(188,z,pi/2)
   urn(188,z+7)
  }
 }
 // 6. South Water Court (南苑水庭, x=-34, z=296): Sunken reflection basin, footbridge, stone planters, café terrace & weeping groves.
 {
  const sx=-34,sz=296
  K(sx,0,sz,14.4,.52,22.4,ivory);ctx.addPool(sx,H+.48,sz,12.6,20.6)
  for(const s of [-1,1]){
   C(sx,.58,sz+s*10.9,14.6,.22,.62,ivory,0,0,0,.05)
   C(sx+s*6.9,.58,sz,.62,.22,21.2,ivory,0,0,0,.05)
   // Planter islands & overhanging trees flanking the water court
   planterBed(sx+s*11.6,sz-6.8,5.4,5.4,.52);tree(sx+s*11.6,sz-6.8,9.2,s>0?4:7,false)
   planterBed(sx+s*11.6,sz+6.8,5.4,5.4,.52);tree(sx+s*11.6,sz+6.8,8.6,s>0?9:2,false)
   cafeSet(sx+s*11.6,sz,s>0?pi/2:-pi/2)
   streetLamp(sx+s*9.4,sz-13.2,0);streetLamp(sx+s*9.4,sz+13.2,0)
   urn(sx+s*7.4,sz-12.2);urn(sx+s*7.4,sz+12.2)
  }
  // Arched wooden/stone footbridge crossing the center of the reflecting pool
  K(sx,.52,sz,14.8,.22,3.1,wood)
  for(const dz of [-1.42,1.42]){
   C(sx,1.38,sz+dz,14.6,.10,.12,bronze,0,0,0,.02)
   for(let bx=-6;bx<=6;bx+=2)R(sx+bx,.72,sz+dz,sx+bx,1.36,sz+dz,.042,metal,6)
  }
 }
 // 7. Upper Capital Pocket Gardens, Overgrown Pergolas & Boulevard Trees across former bare expanses (clear of Upper Ring decks!).
 const pocketGardens=[
  [-296,362,16,12],[-112,362,16,12],[-26,362,16,12],[158,362,16,12],[300,362,14,12],
  [162,254,16,12],[226,254,16,12],[-22,252,16,12],[38,-336,14,12],[298,-260,16,12],
  [-158,-28,14,16],[-158,36,14,16],[202,-64,14,16],[202,42,14,16],[-296,-106,16,16]
 ]
 for(let i=0;i<pocketGardens.length;i++){
  const [gx,gz,gw,gd]=pocketGardens[i]
  if(Math.abs(Math.abs(gx)-336)<22||Math.abs(Math.abs(gz)-392)<22||Math.abs(gz-224)<20)continue
  if(ctx.upperPads.some(([l,t,u,v])=>gx+gw*.55>l&&gx-gw*.55<u&&gz+gd*.55>t&&gz-gd*.55<v))continue
  planterBed(gx,gz,Math.min(7.2,gw*.46),Math.min(5.2,gd*.44),.50)
  tree(gx-1.1,gz,7.6+r()*3.4,i*3+1,false)
  tree(gx+1.3,gz,6.8+r()*2.8,i*3+2,false)
  for(const s of [-1,1]){
   if(i%2===0){
    K(gx+s*(gw*.36),0,gz,1.08,.56,4.2,wood);C(gx+s*(gw*.36),.58,gz,1.14,.1,4.28,wood,0,0,0,.03)
    urn(gx,gz+s*(gd*.38))
   }else{
    cafeSet(gx+s*(gw*.34),gz,s>0?pi/2:-pi/2)
    streetLamp(gx+s*(gw*.42),gz+s*(gd*.34),0)
   }
  }
  if(i%3===0){
   // Vine-draped cedar pergola frame over the garden seat
   for(const sx of [-1,1])for(const sz of [-1,1])column(gx+sx*4.2,gz+sz*3.2,4.2,.18,teal)
   for(const sx of [-1,1])B(gx+sx*4.2,4.35,gz,.26,.28,6.9,teal)
   for(let k=-2;k<=2;k++)B(gx,4.58,gz+k*1.5,9.0,.18,.20,wood)
   ctx.wild.vine(gx+4.2,H+4.45,gz,3.6,1.4,pi/2)
  }
 }
 // Promenade and broken pergolas looking down through the light wells.
 for(let [a,b] of [[-278,-120],[15,138],[214,288]]){
  for(let z of [264,348]){
   let n=Math.ceil((b-a)/11)
   for(let j=0;j<n;j++){
    let x=a+(j+.5)*(b-a)/n
    if(j%6===2)continue
    for(let d of [-1,1])column(x,z+3.36*d,5,.23,teal)
    B(x,5.14,z,.49,.5,8,teal)
    if((j+1)%6!==2&&j+1<n)for(let k=-2;k<=2;k++)B(x+(b-a)/n*.5,5.49,z+k*1.59,(b-a)/n,.28,.26,wood)
    if(j%2===0)K(x,0,z,3.89,.59,.96,grey)
   }
  }
 }
 note(13,183,'白石大道','请不要剪树','上都园林局','他们说机队要从这儿过，树冠得再剪掉一半。\n\n我把路中间的石墩搬走了。树一棵也没动。后来谁也没来找我。')
 note(-45,314,'南苑水庭','楼下的星星','住户联名信','晚上请留一盏灯。北窗那一排住户每晚九点都要给下面的小孩打灯语。\n\n上星期他们终于学会了「明天见」。')
 // Emit batched hollow classical stone urns and sculpted organic soil mounds (2 draw calls total!)
 const _dm=new T.Object3D()
 if(urnPos.length){
  const uBowl=new T.InstancedMesh(urnBowlGeo,urnStoneMat,urnPos.length)
  const uSoil=new T.InstancedMesh(urnSoilGeo,soilMat,urnPos.length)
  urnPos.forEach(([x,y,z],i)=>{_dm.position.set(x,y,z);_dm.rotation.set(0,0,0);_dm.scale.set(1,1,1);_dm.updateMatrix();uBowl.setMatrixAt(i,_dm.matrix);uSoil.setMatrixAt(i,_dm.matrix)})
  for(const m of [uBowl,uSoil]){m.instanceMatrix.needsUpdate=true;m.castShadow=m===uBowl;m.receiveShadow=true;m.userData.absolute=true;m.userData.staticInstances=true;scene.add(m)}
 }
 if(moundPos.length){
  const mm=new T.InstancedMesh(moundGeo,soilMat,moundPos.length)
  moundPos.forEach(([x,y,z,sx,sy,sz],i)=>{_dm.position.set(x,y,z);_dm.rotation.set(0,0,0);_dm.scale.set(sx,sy,sz);_dm.updateMatrix();mm.setMatrixAt(i,_dm.matrix)})
  mm.instanceMatrix.needsUpdate=true;mm.receiveShadow=true;mm.userData.absolute=true;mm.userData.staticInstances=true;scene.add(mm)
 }
}

