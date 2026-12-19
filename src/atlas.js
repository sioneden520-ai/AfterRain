import {quarters} from './capital.js'
import {faults} from './relief.js'
import {sites} from './archive.js'
import {paper} from './core.js'
import {pavement} from './nature.js'
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h)),$=id=>document.getElementById(id);
export function district({x,z,y}){return y< -42?(y< -76?'地下十七层':'环城地铁'): z< -605&&y<30?(x>=201&&x<=241&&z>=-763&&z<=-708?'东埠邮运所':x<0?'北区西市':'北区东埠'):z< -515?(z< -735?'天际长廊':'北线总站'):Math.abs(z-308)<28?'临江浅滩':(['栖山北苑','北辰新区','东岭风场','长街老城','临川市中心','三号工业区','滨河公园','南岸港区','机场东路'])[(z< -168?0:z<168?3:6)+(x< -168?0:x<168?1:2)]}
export function approach(ctx,i){
 const s=sites[i],v=[
 [-6,28],[5,-28],[-84,-5],[-26.45,-61],[84,5],[6,84],[28,-285],[-84,-397],[285,-28],[397,84],[28,229],[-84,397],[-308,51],[-420,-61],[-364,-285],[364,-285],[-364,387],[364,443],
 [2,46],[7,32],[-22,-5],[61,-24],[-61,24],[-32,61],[28,-5],[28,-285],[-84,-397],[285,-28],[28,229],[-329,17],[-420,-61],[-252,-229]
 ][i];
 let [u,w]=v;
 const walk=(x,z)=>ctx.near(x,z).every(b=>b.y1<=.33||b.y0>=2.06||!ctx.touches(b,x,z,.59));
 for(let d=0;d<12;d+=.46)for(let k=0;k<16;k++){
 let x=u+d*Math.cos(k*Math.PI/8),z=w+d*Math.sin(k*Math.PI/8);
 if(walk(x,z))return [x,z,pavement(x,z),Math.atan2(s.x-x,z-s.z),i===18?-.18:.018]
 }
 return [2,46,0,0,0]
}
export function cityPlan(ctx,p,select){
 const canvas=$('atlas'),W=canvas.width,g=canvas.getContext('2d'),base=paper(3168),B=base.canvas.width/1056;
 base.scale(B,B);base.translate(528,528);
 const r=(x,z,w,h,c)=>{base.fillStyle=c;base.fillRect(x,z,w,h)};
 r(-528,-528,1056,1056,'#23332f');
 for(let i=-504;i<=504;i+=56){
 let c=i%168===0?'#394945':'#33423f';
 r(-516,i-8,1032,16,c);r(i-8,-516,16,1032,c);
 r(-516,i-.34,1032,.7,'#55625b');r(i-.34,-516,.7,1032,'#55625b')
 }
 r(-518,280,1036,56,'#244649');
 for(let x of [-336,0,336])r(x-5,276,10,64,'#64726a');
 for(let x of [-151,10])r(x,-6,145,7,'#6b6c56');
 for(let b of ctx.blocks){
 if(b.y0>2.65||b.y1<.32||b.w*b.d<.08||b.w*b.d>547)continue;
 base.save();base.translate(b.x,b.z);base.rotate(-b.ry);
 r(-b.w*.5,-b.d*.5,b.w,b.d,b.y1>2?'#7d897a':b.y1>1?'#616a5d':'#444e47');base.restore()
 }
 for(let f of faults){
  base.beginPath();for(let c of f.lines)base.lineTo(c.x,f.z+f.dir*c.row[8][0]);base.lineWidth=4.7;base.strokeStyle='#1f2623';base.stroke();
  base.lineWidth=1.28;base.strokeStyle='#ad8865';base.stroke();
  for(let {x} of f.crossings){r(x-3.45,f.z-8,6.9,16,'#3b4c42');r(x-.91,f.z-7,1.82,14,'#9bceaf')}
 }
 let X=0,Z=-164,span=1450,focus=0,drag=null,items=[],marked=[],lastTab=0;
 const toWorld=e=>{let b=canvas.getBoundingClientRect();return [((e.clientX-b.left)/b.width-.5),((e.clientY-b.top)/b.height-.5)]};
 function render(){
 const scale=W/span,units=clamp(670/(canvas.getBoundingClientRect().width||670),1,1.68);
 X=clamp(X,-750+span*.43,750-span*.43);Z=clamp(Z,-945+span*.43,606-span*.43);
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#192623';g.fillRect(0,0,W,W);
 const u=x=>W*.5+(x-X)*scale,v=z=>W*.5+(z-Z)*scale;
 g.drawImage(base.canvas,u(-528),v(-528),1056*scale,1056*scale);
 function line(x,y,a,b,c,w){g.beginPath();g.strokeStyle=c;g.lineWidth=w;g.moveTo(x,y);g.lineTo(a,b);g.stroke()}
 for(let j=-512;j<=512;j+=64){line(u(j),0,u(j),W,'#f8eab310',1.4);line(0,v(j),W,v(j),'#f8eab310',1.4)}
 function label(name,x,y,size,c){
 g.font='600 '+size+'px "Microsoft YaHei"';g.textAlign='center';g.textBaseline='middle';g.strokeStyle='#14201eff';g.lineWidth=7;g.lineJoin='round';g.strokeText(name,x,y);g.fillStyle=c;g.fillText(name,x,y)
 }
 if(p.y< -42){
  g.fillStyle='#101916ed';g.fillRect(0,0,W,W)
  for(let [a,b,x,z]of [[-350,-16,350,-16],[0,-16,0,-209],[-331,-16,-331,5],[341,-16,341,5]]){
   line(u(a),v(b),u(x),v(z),'#adcebb',7)
  }
  for(const [x,z,name]of [[-331,-16,'西站 · 升降机'],[341,-16,'东站 · 升降机'],[0,-16,'中央站'],[0,-140,'地下十七层'],[0,-209,'北区采光井']])label(name,u(x),v(z)+(z===-16?33:-22),23,'#f1cd83')
 }
 const capitalView=Math.abs(p.y+ctx.altitude(p.z,p.x)-125.13)<6&&p.z>=-428
 if(capitalView){
  g.fillStyle='#12201de8';g.fillRect(0,0,W,W)
  g.fillStyle='#45524d'
  for(let [x,z,a,b]of [...ctx.capBlocks,...ctx.upperPads])g.fillRect(u(x),v(z),(a-x)*scale+.4,(b-z)*scale+.4)
  g.fillStyle='#928c79'
  for(let o of ctx.blocks)if(o.world&&Math.abs(o.y0-125.13)<.2&&o.y1>126.1&&o.w*o.d>5)g.fillRect(u(o.x-o.w/2),v(o.z-o.d/2),o.w*scale,o.d*scale)
  line(u(-314),v(184),u(314),v(184),'#cfb482',8)
  for(let [x,z,name]of quarters)label(name,u(x),v(z),24,'#ffe7ae')
 }
 if(p.y>=-42&&ctx.northRail){
  for(let x of [-152,174]){line(u(x),v(-844),u(x),v(-637),'#8fb4a3',4);label(x<0?'西市':'东埠',u(x),v(-759),23,'#d7f0dd')}
  for(let z of [-827,-732,-637])line(u(-152),v(z),u(174),v(z),'#8fb4a3',4)
  line(u(174),v(-732),u(237),v(-732),'#8fb4a3',4)
  line(u(216),v(-739.5),u(216),v(-724),'#f5c168',5)
  label('邮运所',u(221)+18,v(-732)+17,21,'#ffd9a1')
  for(let [x,z,a,b] of ctx.northRail){line(u(x),v(z),u(a),v(b),'#ad834a',9);line(u(x),v(z),u(a),v(b),'#ffe3ab',3)}
  for(let [x,z,name] of [[56,-596,'北线总站'],[56,-858,'天际长廊'],[-264,-596,'西库'],[264,-596,'东炉']])label(name,u(x),v(z)-15,22,'#ffdea4')
 }
 if(p.y>=-42&&ctx.ringLinks){
  g.save();g.lineCap='round'
  for(let [x,z,a,b,h] of ctx.ringLinks){
   const upper=h>100,near=Math.abs(p.y+ctx.altitude(p.z,p.x)-h)<1
   const c=upper?'#c5ceda':'#93ccbc'
   g.setLineDash(upper?[13,7]:[]);g.globalAlpha=near?.92:.45
   line(u(x),v(z)+(upper?-3:3),u(a),v(b)+(upper?-3:3),c,near?7:4)
  }
  g.restore()
  for(let car of ctx.cars){
   const a=u(car.x),b=v(car.z);g.fillStyle='#192623';g.fillRect(a-11,b-11,22,22)
   g.strokeStyle='#ffcb73';g.lineWidth=3;g.strokeRect(a-11,b-11,22,22)
   if(span<570)label('↕ '+car.title,a,b-29,20,'#ffcb73')
  }
 }
 if(span<650){
  for(let [x,z,a,b,c] of [[-154,-54,154,-54,'#ecb761'],[-29.5,-54,-29.5,-46.5,'#ecb761'],[-29.5,-46.5,-9,-46.5,'#ecb761'],[53.6,-54,53.6,-46.5,'#ecb761'],[-56,-54,-56,0,'#83d8c0'],[-56,0,65,0,'#83d8c0'],[65,0,65,-54,'#83d8c0']]){
   line(u(x),v(z),u(a),v(b),'#19201d',9);line(u(x),v(z),u(a),v(b),c,5)
  }
  if(span<410){
   label('04  水街西段',u(-102),v(-60),20,'#efca8a');label('04  泵房',u(114),v(-60),20,'#efca8a')
   label('05  集水廊',u(27),v(-5),20,'#adf0cc')
  }
 }
 if(span>480)for(let x of [-336,0,336])for(let z of [-336,0,336]){let off=z===336?-125:z===0?-123:-126;label(district({x,z}).split('').join(' '),u(x),v(z+off),25*units,'#c7dcc3ac')}
 if(span<490){label('▲  天衡大厦  237 m',u(84),v(-84),23,'#f3c488')}
 if(p.y>=-42&&!capitalView){
  for(const [lx,lz,lname,lcol] of [[-308,252,'苔石老洋楼','#c8f0d8'],[-196,196,'桂花苑小区','#ffe3a8'],[-252,-252,'北院公寓','#ffe3a8'],[-196,252,'青石渡集市','#ffd791'],[-364,252,'临江电车棚','#9ef0cf'],[-364,196,'西桥古钟楼','#ffe1aa'],[-420,420,'南岸露天影院','#f5c6a0'],[-476,364,'临江水神庙','#f4b898'],[-308,476,'南岸修船坞','#a8e0d4']]){
   const px=u(lx),py=v(lz),rPin=span>700?11:14;
   g.save();g.translate(px,py);g.rotate(Math.PI/4);
   g.fillStyle=lcol;g.fillRect(-rPin*.65,-rPin*.65,rPin*1.3,rPin*1.3);
   g.strokeStyle='#15211e';g.lineWidth=3.2;g.strokeRect(-rPin*.65,-rPin*.65,rPin*1.3,rPin*1.3);
   g.restore();
   label('✦ '+lname,px,py+(lz===196?-24:25),span>700?19*units:21*units,lcol);
  }
 }
 if(span<295)for(let f of faults)for(let {x}of f.crossings){
 if(Math.abs(x-X)<span*.5&&Math.abs(f.z-Z)<span*.48)label('碎石坡',u(x),v(f.z),17,'#b6e4c3')
 }
 if(p.y>=-42&&span<480)for(let n of [-336,0,336])label('临  江',u(n+49),v(308),26,'#a2cec8');
 if(p.y>=-42&&span<590){
  g.lineJoin='round';g.lineCap='round';
  for(let [color,width] of [['#192421',9],['#e1af65',4.5]]){
   for(let route of [[[-4.6,27],[-4.6,8.5],[-7.54,8.5],[-7.54,29],[-1.43,29],[-1.43,-46.5],[52,-46.5],[52,-25.5],[56,-25.5],[56,-45.5],[60,-45.5],[60,-27]],[[-1.43,-46.5],[-9.38,-46.5],[-9.38,-77.2],[-24,-77.2]]]){
    g.beginPath();for(let [x,z]of route)g.lineTo(u(x),v(z));g.strokeStyle=color;g.lineWidth=width;g.stroke()
   }
  }
  if(span<250){label('04   候车亭',u(58),v(-52),21,'#ffd69c');label('上层步道',u(-1),v(36),20,'#ffd69c')}
 }
 const h=sites[focus],relic=!!h.kind;items=[];
 if(p.y>=-42&&!capitalView){g.setLineDash([6,10]);line(u(p.x),v(p.z),u(h.x),v(h.z),'#ffd4939e',2.4);g.setLineDash([]);
 for(let i of [...sites.keys()].filter(j=>j!==focus).concat(focus)){
 const s=sites[i],active=i===focus;if(!!s.kind!==relic||active&&items.includes(i))continue;

 let x=u(s.x),y=v(s.z),radius=clamp(16+1250/span,17,26)*Math.min(units,1.32);
 if(span>690)radius*=.86;
 let col=active?'#ffcd7b':marked.includes(i)?'#88c9af':relic?'#ead6a9':'#e6ebe2';
 if(x< -100||y< -40||x>W+100||y>W+40)continue;
 items.push(i);
 g.beginPath();g.arc(x,y,radius,0,Math.PI*2);g.fillStyle=col;g.fill();g.strokeStyle='#18221f';g.lineWidth=3.4;g.stroke();
 if(active){g.strokeStyle='#ffcb7c';g.lineWidth=3.7;g.beginPath();g.arc(x,y,radius+6,0,Math.PI*2);g.stroke()}
 g.fillStyle='#1d2824';g.font='bold '+radius*1.25+'px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(marked.includes(i)?'✓':String(i+(relic?-17:1)),x,y+1);
 if(active||span<330||span<550&&!relic||Math.max(Math.abs(s.x),Math.abs(s.z))>166&&(!relic||span<620)){
 let name=relic?s.title:s.name,sz=clamp(20+1300/span,21,28)*units;
 if(active||!relic||span<255)label(name,clamp(x,sz*name.length*.5+4,W-sz*name.length*.5-4),y+((Math.abs(u(p.x)-x)<sz*name.length*.58&&v(p.z)>y&&v(p.z)-y<3.6*sz)?-1:1)*(radius+sz*.97),sz,active?'#ffd18c':'#dce4d9')
 }}
 }
 g.save();g.translate(u(p.x),v(p.z));g.rotate(p.yaw);g.beginPath();g.arc(0,0,58,-2.14,-1);g.lineTo(0,0);g.fillStyle='#85ddda4f';g.fill();g.beginPath();g.moveTo(0,-20);g.lineTo(13,13);g.lineTo(0,7);g.lineTo(-13,13);g.closePath();g.strokeStyle='#122923';g.lineWidth=4;g.stroke();g.fillStyle='#87fff9';g.fill();g.restore();
 const d=span>660?100:span>310?50:span>130?20:10;
 line(46,W-56,46+d*scale,W-56,'#e1dfc7',3.3);label(d+' m',46+d*scale*.5,W-85,24,'#e1dfc7');label('↑ N',W-78,55,29,'#eedfbd')
 }
 const zoom=(factor,x=0,z=0)=>{let n=clamp(span*factor,89,1450);X+=(span-n)*x;Z+=(span-n)*z;span=n;render()};
 canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(.0016*e.deltaY),...toWorld(e))};
 $('center').onclick=()=>{X=p.x;Z=p.z;span=281;render()};$('fit').onclick=()=>{X=0;Z=-164;span=1450;render()};
 $('less').onclick=()=>zoom(1.6);$('more').onclick=()=>zoom(1/1.6);
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,X,Z,0]};
 canvas.onpointermove=e=>{if(!drag)return;let dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(Math.abs(dx)+Math.abs(dy)<5&&!drag[4])return;drag[4]=1;X=drag[2]-dx*span/canvas.clientWidth;Z=drag[3]-dy*span/canvas.clientWidth;render()};
 canvas.onpointercancel=()=>drag=null;
 canvas.onpointerup=e=>{
 if(drag&&!drag[4]){
 let [a,b]=toWorld(e),d=span*24/canvas.clientWidth,best=-1;
 for(let i of items){let s=sites[i],f=Math.hypot(s.x-X-a*span,s.z-Z-b*span);if(f<d){best=i;d=f}}
 if(best>=0)select(best)
 }drag=null
 };
 return (done,i,how=0)=>{
 marked=done;focus=i;
 let h=sites[i];
 if(how===1){X=0;Z=p.y< -42?-60:-164;span=p.y< -42?940:1450;if(Math.abs(p.y+ctx.altitude(p.z,p.x)-125.13)<6&&p.z>=-428){Z=0;span=960}}
 if(how===2||how===1&&h.kind){
 if(h.kind||span<490||Math.max(Math.abs(h.x),Math.abs(h.z))<150){X=h.x;Z=h.z;span=h.kind?193:310}
 else if(Math.abs(h.x-X)>span*.44||Math.abs(h.z-Z)>span*.4){X=0;Z=-164;span=1450}
 }
 render()
 }
}
