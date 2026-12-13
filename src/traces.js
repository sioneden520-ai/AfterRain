import {seed,paper,texture} from './core.js';

// Small traces of ordinary life along the first block of Changqing Road.
// All printed details, cloth and patina share a single local texture.
function remnants(){
 const g=paper(1024),r=seed(14823),PI=Math.PI;
 function panel(i,base,paint) {
   g.save();g.translate((i%4)*256,(i>>2)*256);
   g.beginPath();g.rect(0,0,256,256);g.clip();
   g.fillStyle=base;g.fillRect(0,0,256,256);
   paint?.();g.restore();
 }
 function rect(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function line(c,w,x,y,u,v){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
 function title(t,x,y,size,c='#292421'){
   g.font='bold '+size+'px "Microsoft YaHei",sans-serif';g.fillStyle=c;
   g.textAlign='center';g.fillText(t,x,y,218);
 }
 function barcode(x,y,w,h){
   for(let j=0;j<w;){const b=1+r()*3;rect('#372e25',x+j,y,b,h);j+=b+1+r()*2}
 }
 function seam(){
   for(let i=0;i<256;i+=9)for(let q of [13,243]){
     rect('#341e14b0',q,i,2,7);rect('#f5d8949b',q+2,i,1.3,6)
   }
 }
 panel(0,'#e1dace',()=>{ // cast metal, chipped enamel
   for(let j=0;j<90;j++)rect('#684c3044',r()*256,r()*256,r()*4,r()*53)
 });
 panel(1,'#e8e1cd',()=>{ // woven cloth
   for(let j=0;j<256;j+=3){
     rect('#482c242b',0,j,256,1);rect('#422c191e',j,0,1,256)
   }
 });
 panel(2,'#efe0c6',()=>{ // hand-stitched umbrella panels
   seam();
   for(let i=0;i<256;i+=4)rect('#71463122',0,i,256,1.2);
   for(let i=0;i<256;i++){
     let y=218+Math.sin(i/256*PI)*11;
     rect('#824a33',i,y,1,7);rect('#efb370',i,y+8,1,3)
   }
 });
 panel(3,'#cac4b9',()=>{ // tread
   for(let j=-50;j<280;j+=14)
     for(let k=0;k<256;k+=64){
       line('#574e46',5,j,k,j+16,k+32);line('#494441',5,j+16,k+32,j,k+64)
     }
 });
 panel(4,'#c7a670',()=>{ // water-stained corrugated board
   for(let j=0;j<256;j+=6)rect('#48281326',j,0,2,256);
   rect('#87613099',0,108,256,41);rect('#71493455',0,128,256,3);
   rect('#ceb77f6b',0,109,256,5);rect('#89663c99',0,231,256,18);
   title('↑ ↑',50,217,58,'#614027');
 });
 panel(5,'#255d50',()=>{
   for(let y of [26,211])rect('#dac286',0,y,256,6);
   title('临 川 邮 政',128,112,42,'#ebd79f');title('LINCHUAN  POST',128,147,21,'#eadfb9');
   title('07   /   016',128,187,23,'#d7cba8');
 });
 panel(6,'#dfd2af',()=>{
   rect('#235043',14,16,228,45);title('临川速递',87,50,29,'#eedfc5');
   title('03',208,50,31,'#eef2dc');barcode(19,72,211,45);
   title('LC 0006 2158',127,132,15);line('#715739',2,14,145,242,145);
   title('植物园  •  温室',119,177,25);title('长青路   017  号',120,205,20);
   g.strokeStyle='#913e2d';g.lineWidth=4;g.beginPath();g.arc(200,201,36,0,2*PI);g.stroke();
   title('已投',201,211,22,'#893a2c')
 });
 panel(7,'#c7c0a3',()=>{
   title('临 川 日 报',129,46,41,'#572921');
   title('2026.06.14            星期日',128,64,12);rect('#48301c',14,69,228,3);
   title('开往海边的最后一班车',128,97,21);
   rect('#55584c',14,110,142,73);rect('#9b9e8c',15,111,140,21);
   for(let k=0;k<16;k++)rect('#464039',15+k*9,112+r()*22,8,35);
   for(let k=0;k<6;k++)rect('#bdb1a1',15+k*24,149,20,14);
   for(let j=0;j<3;j++)for(let y=j===2?111:189;y<244;y+=6)
     rect('#4e493c',14+77*j,y,53+r()*19,2.1);
 });
 panel(8,'#d8c59d',()=>{
   seam();for(let i=0;i<670;i++)rect('#58402735',r()*256,r()*256,2,7*r())
 });
 panel(9,'#d6a64f',()=>{
   rect('#1b5957',10,10,236,236);rect('#cbad76',16,16,224,224);
   rect('#254449',22,22,212,105);
   title('临川  →  南港',126,88,36,'#f3d9a1');title('2026.06.14',124,163,25);
   barcode(36,179,187,40);
 });
 panel(10,'#bba080',()=>{
   rect('#923e2e',7,7,242,242);rect('#e4bb74',16,16,224,224);
   title('水 岸 公 园',128,66,34,'#31564c');
   g.fillStyle='#bd5a36';g.beginPath();g.arc(128,144,52,0,PI*2);g.fill();
   for(let i=0;i<4;i++)rect('#306861',20,159+i*12,217,8);
   title('LINCHUAN',129,232,26,'#314836')
 });
 panel(11,'#ceb787',()=>{
   seam();rect('#244943',41,29,174,197);rect('#e0b15f',52,41,151,172);
   title('植物园',128,101,39,'#21453d');title('入园券',128,145,27,'#44532f');barcode(70,164,119,26)
 });
 // Layer irregular oxide, scuffs and ingrained dirt at three physical scales.
 const im=g.getImageData(0,0,1024,768),data=im.data;
 const fields=Float32Array.from({length:65536},()=>r()-.5);
 function n(x,y){
   const u=x|0,v=y|0,a=x-u,b=y-v;
   const at=(i,j)=>fields[(i&255)+((j&255)<<8)];
   return (1-b)*((1-a)*at(u,v)+a*at(u+1,v))+b*((1-a)*at(u,v+1)+a*at(u+1,v+1))
 }
 for(let y=0;y<768;y++)for(let x=0;x<1024;x++){
   const k=(y*1024+x)*4,t=(x>>8)+4*(y>>8),u=x&255,v=y&255;
   const grit=n(x*.04,y*.04)+n(x*.15,y*.12)*.63+n(x*.51,y*.53)*.39;
   const edge=Math.max(0,1-Math.min(u,v,255-u,255-v)/21);
   const spot=grit*.73+edge*.2+n(x*.061,y*.014)*.38+r()*.13;
   let light=.995+grit*.34+(r()-.5)*.25-.23*edge;
   let stain=Math.max(0,Math.min(1,(spot-.39)*4.7));
   const rust=t===0||t===5;
   if(!rust)stain*=.68;
   const grime=stain*(.72+r()*.58);
   data[k]=data[k]*light*(1-stain)+(rust?136:71)*grime;
   data[k+1]=data[k+1]*light*(1-stain)+(rust?68:60)*grime;
   data[k+2]=data[k+2]*light*(1-stain)+(rust?31:30)*grime;
 }
 g.putImageData(im,0,0);
 return texture(g,4);
}

export function traces(ctx){
 const {T,scene,mat,box,rod,block}=ctx;
 const atlas=remnants(),PI=Math.PI,tau=PI*2,cos=Math.cos,sin=Math.sin,r=seed(93471);
 const steel=mat(0xb9b5a6,'rust'),rust=mat(0x875634,'rust'),black=mat(0x383432,'rust'),
 brass=mat(0xd0a551,'rust'),red=mat(0xc74e32,'rust'),teal=mat(0x348781,'rust'),post=mat(0x276450,'rust');
 const pos=[],uv=[],col=[],idx=[],shadows=[];
 let x,y,z,c,s,roll,tilt,heading;
 function origin(X,Y,Z,a=0,b=0){
   x=X;y=Y;z=Z;c=cos(a);s=sin(a);roll=sin(b);tilt=cos(b);heading=a
 }
 function P([u,h,v]){
   const w=v*tilt+h*roll;
   return [x+c*u+s*w,y+h*tilt-v*roll,z+c*w-s*u]
 }
 function bar(a,b,w,m=steel,n=5,t=w){rod(...P(a),...P(b),w,m,n,t)}
 function path(points,w,m,n=5){
   for(let i=1;i<points.length;i++)bar(points[i-1],points[i],w,m,n)
 }
 function slab(p,w,h,d,m,rz=0){box(...P(p),w,h,d,m,heading,Math.atan2(roll,tilt),rz)}
 function shade(X,Y,Z,w,d,a=0){shadows.push([X,Y+.006,Z,w,d,a])}
 function grid(tile,color,n,m,point){
   const start=pos.length/3,base=new T.Color(color);
   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
     const u=i/n,v=j/m,q=point(u,v),b=(q[3]??1)*(.97+r()*.06);
     pos.push(...P(q));uv.push(((tile%4)*256+4+248*u)/1024,1-((tile>>2)*256+252-248*v)/1024);
     col.push(base.r*b,base.g*b,base.b*b);
     if(i>0&&j>0){const k=start+j*(n+1)+i;idx.push(k-n-2,k-n-1,k,k-n-2,k,k-1)}
   }
 }
 function ball(p,w,h,d,color,angle=0,n=9,m=6,tile=1){
   grid(tile,color,n,m,(u,v)=>{
     const a=tau*u,b=PI*(v-.5),dx=w*cos(a)*cos(b),dy=h*sin(b);
     return [p[0]+dx*cos(angle)-dy*sin(angle),p[1]+dy*cos(angle)+dx*sin(angle),p[2]-d*sin(a)*cos(b),.66+v*.45]
   })
 }
 function hoop(p,R,w,h,color,tile=0,n=24,m=6,start=0,end=tau){
   grid(tile,color,n,m,(u,v)=>{
     const a=start+u*(end-start),b=tau*v,rad=R+w*cos(b);
     return [p[0]+rad*cos(a),p[1]+rad*sin(a),p[2]+h*sin(b),.86+.15*sin(a)]
   })
 }
 function wheel(p,radius,thick,spokes,small){
   let [a,b,d]=p;
   hoop(p,radius-thick,thick,thick*1.14,0x423e38,3,small?22:34,7);
   hoop(p,radius-2*thick,.009,.017,0xafa58c,0,small?22:34,5);
   bar([a,b,d-.04],[a,b,d+.04],small?.033:.022,small?brass:rust,10);
   for(let i=0;i<spokes;i++){
     let q=i*tau/spokes,L=radius-thick*1.96;
     bar([a,b,d+(i%2?.022:-.022)],[a+L*cos(q),b+L*sin(q),d],small?.006:.0024,small?teal:steel,3)
   }
   for(let k of [-1,1])bar([a,b,d+k*.039],[a,b,d+k*.052],.012,black,6)
 }
 function label(tile,p,w,h,top=false,a=0){
   grid(tile,0xffffff,1,1,(u,v)=>{
     const i=(u-.5)*w,j=(v-.5)*h,dx=i*cos(a)-j*sin(a),dy=i*sin(a)+j*cos(a);
     return [p[0]+dx,p[1]+(top?0:dy),p[2]-(top?dy:0)]
   })
 }

 // Dried climbing leaves wind through the wirework.
 function creeper(length,base){
   let last=base(0);
   for(let i=1;i<=length;i++){
     const [a,b,d]=base(i/length);
     bar(last,[a,b,d],.0026,mat(0x756138,'wood'),3);
     last=[a,b,d];
     const spin=i*2.39,size=.026+r()*.04;
     grid(1,[0x777e39,0x899246,0x495d27,0x7d662f][i%4],2,3,(u,v)=>{
       const width=(u-.5)*size*.78*sin(PI*v)**.64;
       const reach=size*(v-v*v*.4);
       return [a+cos(spin)*reach-width*sin(spin),
               b+size*(.35*v-v*v)+Math.abs(width)*.36,
               d+sin(spin)*reach+width*cos(spin),.63+v*.63]
     })
   }
 }
 // A nursery tricycle. A soft rabbit remains strapped to the saddle.
 origin(5.31,0,37.78,-2.93);
 block(x,z,.85,.48,0,.57,heading);
 shade(x,0,z,1.28,.94,heading);
 const front=[.302,.162,0];
 wheel(front,.162,.024,10,true);
 for(let k of [-1,1]){
   wheel([-.283,.118,k*.213],.118,.021,8,true);
   bar([-.283,.118,0],[-.283,.118,.24*k],.023,teal);
   bar([.302,.162,.043*k],[.24,.367,.043*k],.014,red);
   bar([.24,.367,.043*k],[.231,.395,0],.014,red);
   bar([.302,.162,.054*k],[.302+.057*k,.162+.05*k,.061*k],.008,steel);
   bar([.302+.057*k,.162+.05*k,.061*k],[.302+.057*k,.162+.05*k,.123*k],.008,steel);
   slab([.302+.057*k,.162+.05*k,.107*k],.047,.018,.062,black);
   path([[-.166,.275,k*.059],[-.256,.178,k*.135],[-.284,.118,k*.188]],.017,teal);
   path([[.194,.523,0],[.158,.546,.116*k],[.118,.547,.192*k]],.012,steel);
   bar([.151,.546,.13*k],[.115,.547,.203*k],.018,brass,7);
   for(let i=0;i<4;i++){
     const len=.09+r()*.115,twist=r()*tau,drift=.05*r();
     grid(1,[0xc85439,0xecc66e,0x578379,0xa53d27][i],1,7,(u,v)=>{
       const a=twist+v*5.2,loose=v*.016*i;
       return [.115+.012*sin(a)+drift*v+(u-.5)*.014*cos(a),
               .547-len*v,.204*k+loose*k+.012*cos(a)+(u-.5)*.014*sin(a)]
     })
   }
   // rear wire basket
   path([[-.21,.185,k*.123],[-.21,.264,k*.143],[-.401,.264,k*.143],[-.369,.185,k*.123],[-.21,.185,k*.123]],.008,rust,4);
   for(let j=0;j<4;j++)bar([-.245-j*.032,.185,.123*k],[-.246-j*.039,.265,.143*k],.0035,teal,3)
 }
 for(let u of [-.21,-.401])bar([u,.264,-.143],[u,.264,.143],.007,teal);
 slab([-.292,.186,0],.159,.013,.254,teal);
 creeper(22,t=>[-.398+.059*t+.032*cos(18*t),.263-.27*t,-.108+.102*t+.037*sin(18*t)]);
 hoop(front,.185,.008,.039,0xb65032,0,15,5,.24,2.77);
 path([[.23,.39,0],[.12,.277,0],[.034,.22,0],[-.066,.207,0],[-.284,.118,0]],.026,teal,8);
 bar([-.103,.187,0],[-.131,.315,0],.021,steel);
 bar([.244,.359,0],[.207,.463,0],.024,teal,7);
 bar([.207,.463,0],[.187,.536,0],.013,steel);
 bar([.185,.53,.096],[.185,.568,.096],.026,brass,9,.012);
 ball([-.119,.307,0],.139,.035,.126,0x855437,-.05,14,7,8);
 ball([-.238,.385,0],.038,.106,.133,0x81482d,.22,10,7,8);
 path([[-.276,.155,0],[-.326,.409,0],[-.454,.872,0]],.014,teal,7);
 for(let k of [-1,1]){
   path([[-.454,.872,0],[-.46,.878,k*.087],[-.468,.901,k*.124],[-.479,.953,k*.115],[-.49,.977,k*.079],[-.49,.977,0]],.013,black,6);
 }
 bar([-.489,.977,-.091],[-.489,.977,.091],.016,brass,8);
 // Stuffed cotton, faded ear lining, tiny buttons and a torn neck ribbon.
 ball([-.119,.398,0],.061,.088,.061,0xddc69e,.18);
 ball([-.09,.497,0],.077,.074,.072,0xe6d4ad,-.17,12,8);
 ball([-.028,.48,0],.029,.025,.042,0xedd9b5);
 ball([-.005,.492,0],.01,.009,.012,0x513627,0,7,4);
 for(let k of [-1,1]){
   const a=k===1?-.22:.68,m=k===1?-.073:-.135;
   ball([m,.592,k*.028],.019,.076,.022,0xd1ae87,a);
   ball([m+.012,.599,k*.028],.012,.052,.017,0x9b6356,a,7,4);
   ball([-.035,.51,.043*k],.009,.009,.009,0x221f1a,0,7,4,0);
   ball([-.033,.361,.048*k],.048,.024,.025,0xdac29a,.23);
   ball([-.099,.402,.067*k],.025,.051,.021,0xd0b58a,.52);
 }
 ball([-.105,.45,0],.066,.014,.067,0x913726,0,10,4);
 slab([-.038,.412,-.035],.016,.087,.027,red,-.23);
 grid(8,0x655445,12,1,(u,v)=>[-.109+.082*cos(u*tau),.373+v*.025,.083*sin(u*tau)]);

 // Umbrella wedged by the front bumper. Warped gussets and bare ribs.
 origin(-3.48,.555,41.43,.56);
 const slope=.596,upright=Math.sqrt(1-slope*slope);
 function canopy(i,f,q=0){
   const a=i*PI/4,fold=Math.sin((i%1)*PI),bend=1-.049*fold;
   const radius=.49*f*bend*(1+.033*sin(a*3));
   const drop=.223*f**1.72+.026*fold*f+q;
   return [cos(a)*radius,sin(a)*upright*radius-slope*drop,-sin(a)*slope*radius-upright*drop]
 }
 const axis=q=>[0,-q*slope,-q*upright];
 shade(x,0,z,1.48,.94,heading);
 bar(axis(-.054),axis(.826),.0095,steel,7);
 bar(axis(-.039),axis(.009),.021,black,8);
 bar(axis(.297),axis(.356),.016,rust,6);
 for(let i=0;i<8;i++){
   // Exposed steel where two pieces of the canopy have torn away.
   if(i!==3){
     grid(2,i%2?0xb03c32:0x9a3026,9,7,(u,v)=>{
       let a=i+u,f=1-v;
       if(i===2&&u>.55)f*=1-(u-.55)*1.01*(.74+.27*sin(u*37));
       if(i===7&&u<.44)f*=.79+u*.44+.058*sin(24*u);
       f*=1-.031*sin(62*u)*sin(PI*u);
       return [...canopy(a,f),.79+.31*Math.sin(PI*u)]
     })
   }
   for(let j=0;j<5;j++)bar(canopy(i,j/5,.002),canopy(i,(j+1)/5,.002),.0041,rust,4);
   bar(canopy(i,.987),canopy(i,1.034),.006,black,5);
   bar(axis(.333),canopy(i,.57),.0035,steel,3)
 }
 grid(2,0x89302b,6,6,(u,v)=>{
   let [px,py,pz]=canopy(3+u*.19,.39+.6*v);
   return [px+.034*u*sin(v*8),py-.131*u*(.6+.4*cos(16*v)),pz+.046*u]
 });
 let crook=[axis(.76)];
 for(let j=0;j<=10;j++){
   const a=PI*j/10;
   crook.push([.05*(1-cos(a)),...axis(.824+.05*sin(a)).slice(1)])
 }
 path(crook,.014,black);
 origin(-3.57,.013,41.79,-.56);
 grid(7,0xf5ebd6,6,6,(u,v)=>[(u-.5)*.381,.003*(1+sin(u*7+v*5))+.026*Math.abs(u-.5)+.011*v**3,(.5-v)*.492]);
 shade(x,0,z,.66,.68,heading);

 // Delivery bicycle resting against the lamppost. Frame, mudguards,
 // pedals and mail rack share a small roll towards the post.
 function cycle(X,Z,a,lean,delivery){
 origin(X,.16,Z,a,lean);
 block(x,z,1.76,.36,.16,1.14,heading);
 shade(x,.16,z,2.38,.73,heading);
 const rear=[-.555,.327,0],fork=[.54,.327,0],crank=[-.104,.294,0],stem=[.363,.877,0],seat=[-.24,.797,0];
 for(let hub of [rear,fork]){
   wheel(hub,.331,.021,21,false);
   hoop(hub,.355,.006,.029,0x819890,0,18,4,hub===rear?.44:.97,hub===rear?3.16:2.99)
 }
 path([seat,crank,[.391,.706,0],stem,seat],.018,post,7);
 for(let k of [-1,1]){
   const hub=[rear[0],rear[1],.043*k];
   path([crank,hub,seat],.011,post);
   path([[.39,.711,0],[.433,.516,k*.043],[.479,.391,k*.046],[.54,.327,k*.047]],.0125,post);
   path([stem,[.336,.98,0],[.285,1,.15*k],[.218,.99,.223*k]],.011,steel,6);
   bar([.251,.995,.188*k],[.192,.98,.256*k],.016,black,7);
   path([[.22,.991,.219*k],[.188,.964,.21*k],[.168,.961,.16*k]],.006,steel,4);
   // Brake cables
   path([[.17,.961,.161*k],[.302,.945,.195*k],[.425,.916,.118*k],[.447,.847,.085*k],[.42,.746,.019*k]],.0033,black,3);
   bar([crank[0],crank[1],.061*k],[crank[0]+k*.137,crank[1]-.079*k,.066*k],.012,rust);
   slab([crank[0]+k*.137,crank[1]-.079*k,.101*k],.083,.022,.085,black,.12);
   bar(hub,[-.677,.734,k*.127],.007,rust);
   bar(hub,[-.362,.734,k*.127],.007,rust);
   bar(hub,[-.908,.351,k*.025],.0035,steel,4);
   bar([.54,.327,.047*k],[.198,.404,.027*k],.0035,steel,4);
   path([[-.28,.733,0],[-.34,.733,.129*k],[-.782,.733,.129*k],[-.782,.733,0]],.009,steel);
 }
 for(let i=0;i<6;i++)bar([-.366-.069*i,.734,-.132],[-.366-.069*i,.734,.132],.006,rust,4);
 hoop([-.104,.294,.06],.098,.009,.006,0x746047,0,19,4);
 hoop([-.555,.327,.059],.035,.006,.007,0x806447,0,13,4);
 for(let i=0;i<24;i++){
   let a=tau*i/24;
   bar([-.104+.092*cos(a),.294+.092*sin(a),.06],[-.104+.106*cos(a),.294+.106*sin(a),.06],.005,rust,3)
 }
 for(let k of [-1,1])bar([-.1,.294+.098*k,.06],[-.555,.327+.035*k,.059],.005,black,4);
 for(let i=0;i<5;i++)bar([-.104,.294,.06],[-.104+.092*cos(tau*i/5),.294+.092*sin(tau*i/5),.06],.007,steel,4);
 bar([-.238,.79,0],[-.273,.914,0],.015,steel,7);
 ball([-.26,.925,0],.124,.037,.081,0x523128,-.078,12,6,8);
 bar([.437,.734,0],[.512,.734,0],.051,rust,9,.064);
 bar([.512,.734,0],[.526,.734,0],.052,brass,9,.034);
 ball([.517,.734,0],.017,.043,.043,0xe4c584,0,9,5,0);
 bar([-.903,.4,0],[-.927,.404,0],.022,red,8);
 creeper(29,t=>[-.54-.34*t+.034*cos(22*t),1.01-.563*t,.181+.033*sin(t*16)]);
 creeper(24,t=>[.373-.434*t,.878-.057*t+.029*cos(19*t),.034*sin(t*19)]);
 creeper(18,t=>[.213+.064*t,.862-.51*t,.025+.016*cos(t*16)]);
 if(!delivery)return;
 // The lid is gone. Collection slips still stick out of the bin.
 slab([-.557,.748,0],.455,.029,.357,post);
 for(let k of [-1,1]){
   slab([-.557,.876,k*.17],.461,.244,.017,post);
   slab([-.557,.998,k*.17],.467,.018,.025,steel);
   slab([-.778+(k+1)*.221,.876,0],.018,.244,.346,post);
   slab([-.778+(k+1)*.221,.997,0],.026,.018,.355,rust);
 }
 label(5,[-.557,.877,.1795],.425,.2);
 for(let i=0;i<6;i++)slab([-.45-i*.032,.885,i*.01],.022,.27+r()*.053,.193,mat(0xe4dab6,'wood'),.03-.07*i);
 }
 cycle(-9.36,35.78,PI/2,-.212,true)
 function parcel(X,Z,a,w,h,d){
   origin(X,X< -9?.16:0,Z,a);
   shade(x,y,z,w*1.72,d*1.76,a);
   slab([0,h*.5,0],w,h,d,mat(0xbe995a,'wood'));
   label(4,[0,h+.001,0],w,d,true);label(4,[0,h*.5,d/2+.001],w,h);
   label(6,[.047,h+.002,0],w*.45,d*.66,true,-.12);
   slab([-.115*w*2,h+.004,0],.008,.006,d,rust);
   for(let k of [-1,1]){
     slab([-.115*w*2,h/2,.501*d*k],.008,h,.006,rust)
   }
 }
 parcel(-8.57,35.46,-.37,.48,.276,.341);
 parcel(-8.13,36.03,.82,.345,.208,.273);
 origin(-8.03,.018,35.31,.84);
 grid(6,0xcbbca3,4,4,(u,v)=>[(u-.5)*.213,.014*(1+sin(u*4+v*2)),(.5-v)*.184]);

 // Two travelers' bags on the wooden seat. Rounded shells, leather piping,
 // worn brass latches and a transit ticket folded under a retaining strap.
 function luggage(z0,a,w,h,d,color,tag){
   origin(10.714,.656,z0,a);
   block(x,z,w,d,y,y+h,heading);
   shade(x,y,z,w*1.41,d*1.5,a);
   function outline(u,edge){
     if(u===1)u=0;
     const i=Math.floor(4*u);
     const sx=(i===0||i===3)?1:-1,sy=i<2?1:-1;
     const arc=(i+.5)*PI/2+Math.min(1,(u*4-i)*4/3)*PI/2-PI/4;
     const R=.053;
     return [sx*(w/2-R)+(R-edge)*cos(arc),h/2+sy*(h/2-R)+(R-edge)*sin(arc)]
   }
   const bands=[[-.5,.024],[-.475,.006],[-.406,0],[-.08,0],[-.03,.005],[.02,.005],[.055,0],[.416,0],[.475,.006],[.5,.024]];
   grid(8,color,16,bands.length-1,(u,v)=>{
     const [q,edge]=bands[Math.round(v*(bands.length-1))];
     return [...outline(u,edge),q*d,edge===.005?.41:1]
   });
   for(let side of [-1,1]){
     grid(8,color,16,1,(u,v)=>{
       const [p,q]=outline(u,.024);
       return [p*v,h*.5+(q-h*.5)*v,side*d*.5,.92]
     });
     for(let q of [-1,1]){
       let p=.328*w*q;
       slab([p,h*.5,side*(d*.5+.002)],.032,h-.019,.009,black);
       if(side===1)slab([p,h+.001,0],.032,.009,d-.012,black);
       slab([p,h*.76,side*(d*.5+.007)],.045,.04,.013,brass);
       slab([p,h*.76,side*(d*.5+.014)],.03,.025,.004,rust)
     }
     path([[.11*side,h,.004],[.094*side,h+.045,.004],[.069*side,h+.061,.004],[0,h+.061,.004]],.011,black);
     slab([.11*side,h,.003],.047,.015,.04,brass);
     for(let i=0;i<16;i++){
       let j=outline(i/16,.011),k=outline((i+1)/16,.011);
       bar([...j,side*d*.464],[...k,side*d*.464],.006,rust,3)
     }
   }
   label(tag,[0,h*.53,d*.5+.004],.153,.135,false,.14);
   label(9,[.11,h+.004,.026],.155,.109,true,-.24)
 }
 luggage(25.82,-1.62,.572,.387,.236,0x966347,10);
 luggage(25.19,-1.43,.491,.338,.211,0x448279,11);
 origin(10.718,.659,24.76,-1.78);label(9,[0,0,0],.222,.135,true,.07);
 cycle(24.34,13.07,Math.PI-.068,-.184,false)
 // Counter the edge bleeding of the atlas by keeping every island inset.
 const geom=new T.BufferGeometry();
 for(let [name,a,size]of [['position',pos,3],['uv',uv,2],['color',col,3]])geom.setAttribute(name,new T.Float32BufferAttribute(a,size));
 geom.setIndex(idx);geom.computeVertexNormals();geom.computeBoundingSphere();
 const worn=new T.MeshStandardMaterial({map:atlas,vertexColors:true,bumpMap:atlas,bumpScale:.043,roughness:.82,metalness:.065,side:T.DoubleSide});
 const models=new T.Mesh(geom,worn);models.name='Changqing / personal effects';models.castShadow=models.receiveShadow=true;
 models.matrixAutoUpdate=false;scene.add(models);
 const p=paper(96),t=p.createRadialGradient(48,48,0,48,48,48);
 t.addColorStop(0,'rgba(19,15,12,.85)');t.addColorStop(.4,'rgba(19,17,14,.62)');t.addColorStop(1,'rgba(14,14,9,0)');
 p.fillStyle=t;p.fillRect(0,0,96,96);
 const soft=new T.MeshBasicMaterial({map:texture(p),transparent:true,opacity:.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 const contacts=new T.InstancedMesh(new T.PlaneGeometry(1,1),soft,shadows.length);
 contacts.name='Changqing / contact shade';
 const temp=new T.Object3D();
 shadows.forEach(([x,y,z,w,d,a],i)=>{
   temp.position.set(x,y,z);temp.rotation.set(-PI/2,a,0,'YXZ');temp.scale.set(w,d,1);
   temp.updateMatrix();contacts.setMatrixAt(i,temp.matrix)
 });
 scene.add(contacts);
 ctx.animate((t,dt,camera)=>{
   if(!camera?.position)return;
   const d=geom.boundingSphere.center.distanceToSquared(camera.position);
   models.visible=d<72*72;contacts.visible=d<48*48;
 })
}
