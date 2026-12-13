// Westbridge Brick Clocktower & Cloister Courtyard at (-364, 196).
// Replaces a generic riverbank garden north of the tram depot with a 25m Republican-era brick clocktower,
// 4-sided procedural clock faces, open belfry with bronze bell, covered cloisters, and reflection pool.
import {seed,paper,texture} from './core.js';
import {altitude} from './relief.js';

export function clocktower(ctx){
 const {T,scene,mat,box,chamfer,wedge,rod,block,sign,wild}=ctx;
 const r=seed(583921),PI=Math.PI,H=PI*.5,TAU=PI*2,X=-364,Z=196,F=.16;

 const brick=mat(0x8e4e3a,'concrete'),brickDark=mat(0x6b3a2b,'concrete'),lime=mat(0xc9bfa5,'concrete');
 const stone=mat(0x948e80,'concrete'),ash=mat(0x67645c,'concrete'),slate=mat(0x4b514e,'concrete');
 const patina=mat(0x456e64,'rust'),copper=mat(0x8c6340,'rust'),iron=mat(0x42443f,'rust'),brass=mat(0xc8a156,'rust');
 const oak=mat(0x7d583c,'wood'),walnut=mat(0x503624,'wood'),water=new T.MeshStandardMaterial({color:0x234440,roughness:.14,metalness:.22});
 const wClock={value:0};ctx.animate?.(t=>{wClock.value=t});
 if(ctx.noise)water.onBeforeCompile=sh=>{
  sh.uniforms.wNoise={value:ctx.noise};sh.uniforms.wClock=wClock;
  sh.vertexShader='varying vec3 wPos;varying vec2 wUV;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nwPos=(modelMatrix*vec4(transformed,1.)).xyz;wUV=uv*2.-1.;');
  sh.fragmentShader='varying vec3 wPos;varying vec2 wUV;uniform sampler2D wNoise;uniform float wClock;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec4 wn1=texture2D(wNoise,wPos.xz*.18+vec2(wClock*.018,-wClock*.012));
   vec4 wn2=texture2D(wNoise,wPos.xz*.42+vec2(-wClock*.022,wClock*.015));
   float wEdge=1.-max(abs(wUV.x),abs(wUV.y));
   float wAlgae=(1.-smoothstep(0.,.28,wEdge))*smoothstep(.38,.72,wn1.g*.6+wn2.r*.4);
   diffuseColor.rgb=mix(diffuseColor.rgb*(.75+.45*wn1.r),vec3(.04,.078,.032),wAlgae*.75);
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   normal=normalize(normal+mat3(viewMatrix)*vec3((wn1.g+wn2.b-1.)*.06,0.,(wn1.b-wn2.g)*.06));
  `);
 };

 const B=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>box(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz);
 const C=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0,rad=.04)=>chamfer(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz,rad);
 const W=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>wedge(X+x,F+y,Z+z,w,h,d,m,ry,rx,rz);
 const A=(x0,y0,z0,x1,y1,z1,rad,m,n=8,r2=rad)=>rod(X+x0,F+y0,Z+z0,X+x1,F+y1,Z+z1,rad,m,n,r2);
 const K=(x,y,z,w,h,d,m,ry=0)=>{C(x,y+h*.5,z,w,h,d,m,ry,0,0,Math.min(.045,w*.2,h*.2,d*.2));block(X+x,Z+z,w,d,F+y,F+y+h,ry)};

 // High-resolution aged civic clock face stopped at 16:37.
 const clockFace=(()=>{
  const g=paper(512,512),cr=seed(41637);
  g.fillStyle='#2b302b';g.fillRect(0,0,512,512);
  const circ=(rad,col)=>{g.fillStyle=col;g.beginPath();g.arc(256,256,rad,0,TAU);g.fill()};
  circ(246,'#8d7b59');circ(234,'#383e36');circ(220,'#dad0b2');
  g.save();g.translate(256,256);
  for(let i=0;i<60;i++){
   const a=i*TAU/60,sa=Math.sin(a),ca=-Math.cos(a),maj=i%5===0;
   g.strokeStyle='#232722';g.lineWidth=maj?7:2.5;
   g.beginPath();g.moveTo(sa*208,ca*208);g.lineTo(sa*(maj?182:196),ca*(maj?182:196));g.stroke();
  }
  const rom=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  g.fillStyle='#242823';g.textAlign='center';g.textBaseline='middle';g.font='bold 34px Georgia';
  for(let i=0;i<12;i++){const a=i*TAU/12;g.fillText(rom[i],Math.sin(a)*152,-Math.cos(a)*152)}
  g.font='bold 18px "Microsoft YaHei"';g.fillStyle='#594a36';g.fillText('西 桥 钟 楼',0,-74);
  // Hour hand (~4:37 -> 138.5 deg), Minute hand (37 -> 222 deg).
  const hand=(deg,len,wid,col)=>{
   const a=deg*PI/180;g.save();g.rotate(a);g.fillStyle=col;
   g.beginPath();g.moveTo(-wid,24);g.lineTo(wid,24);g.lineTo(wid*.35,-len);g.lineTo(0,-len-18);g.lineTo(-wid*.35,-len);g.closePath();g.fill();g.restore();
  };
  hand(138.5,108,10,'#212621');hand(222,162,7,'#212621');hand(310,170,2.5,'#873624');
  circ(0,'#212621');
  g.fillStyle='#967746';g.beginPath();g.arc(0,0,15,0,TAU);g.fill();
  g.restore();
  for(let i=0;i<1200;i++){g.fillStyle=cr()<.6?'rgba(38,31,20,.24)':'rgba(240,232,204,.16)';g.fillRect(cr()*512,cr()*512,3,1+cr()*14)}
  // Hairline glass crack across the dial.
  g.strokeStyle='rgba(40,46,42,.52)';g.lineWidth=2;g.beginPath();g.moveTo(92,118);g.lineTo(240,210);g.lineTo(315,388);g.stroke();
  return new T.MeshStandardMaterial({map:texture(g,4),roughness:.42,metalness:.12});
 })();

 // Courtyard stone paving with cruciform walkways.
 B(0,.025,0,34,.05,34,stone);
 B(0,.054,0,4.6,.014,33.2,lime);
 B(0,.054,-4.5,33.2,.014,4.6,lime);

 // --- 1. 25m Republican-Era Red-Brick Clocktower (centered at z = -4.5) ---
 const tz=-4.5,tw=6.8;
 // Four heavy corner piers leaving a wide walkable N/S/E/W vaulted ground portal (3.2m clear!).
 for(let sx of [-1,1])for(let sz of [-1,1]){
  const px=sx*2.5,pz=tz+sz*2.5;
  K(px,0,pz,1.95,4.6,1.95,brick);
  C(px,.38,pz,2.24,.76,2.24,stone,0,0,0,.06);
  C(px,4.68,pz,2.16,.24,2.16,lime,0,0,0,.04);
 }
 // Arched portal spandrels & keystone lintels above the 4.6m ground passage.
 for(let a of [0,H,PI,-H]){
  const cs=Math.cos(a),sn=Math.sin(a),ux=sn*2.95,uz=tz+cs*2.95;
  C(ux,5.15,uz,6.8,1.15,.95,brick,a,0,0,.04);
  C(ux,4.88,uz,.68,.88,1.14,lime,a,0,0,.04); // Central keystone.
  for(let s of [-1,1])W(ux+s*1.28*cs,4.28,uz-s*1.28*sn,.88,.72,.62,lime,a+(s>0?-H:H),PI);
 }
 // Main brick clocktower shaft (y = 5.6..14.6m) with alternating chamfered limestone quoins!
 C(0,10.1,tz,tw-.2,9.0,tw-.2,brick,0,0,0,.06);
 C(0,5.78,tz,tw+.45,.34,tw+.45,lime,0,0,0,.05);
 C(0,14.55,tz,tw+.55,.42,tw+.55,lime,0,0,0,.06);
 for(let q=0;q<9;q++){
  const qy=6.2+q*.92,longX=q%2===0;
  for(let sx of [-1,1])for(let sz of [-1,1]){
   C(sx*(tw*.5-.02),qy,tz+sz*(tw*.5-.02),longX?.86:.52,.44,longX?.52:.86,lime,0,0,0,.03);
  }
 }
 // Tall recessed lancet louver windows on all 4 shaft faces.
 for(let i=0;i<4;i++){
  const a=i*H,sn=Math.sin(a),cs=Math.cos(a);
  const wx=sn*(tw*.5-.04),wz=tz+cs*(tw*.5-.04);
  C(wx,10.1,wz,1.45,4.8,.22,lime,a,0,0,.03);
  B(wx+sn*.06,10.1,wz+cs*.06,1.08,4.35,.16,iron,a);
  for(let ly=8.2;ly<=12.0;ly+=.42)B(wx+sn*.11,ly,wz+cs*.11,1.02,.08,.14,ash,a,.35);
 }
 // 4-Sided Clock Chamber (y = 14.7..18.7m).
 C(0,16.7,tz,tw+.1,3.95,tw+.1,brickDark,0,0,0,.06);
 C(0,18.75,tz,tw+.78,.46,tw+.78,lime,0,0,0,.07);
 for(let i=0;i<4;i++){
  const a=i*H,sn=Math.sin(a),cs=Math.cos(a);
  C(sn*(tw*.5+.1),16.7,tz+cs*(tw*.5+.1),3.52,3.52,.24,lime,a,0,0,.05);
  const dial=new T.Mesh(new T.PlaneGeometry(3.12,3.12),clockFace);
  dial.position.set(X+sn*(tw*.5+.24),F+16.7,Z+tz+cs*(tw*.5+.24));
  dial.rotation.y=a;
  scene.add(dial);
 }
 // Open Belfry Arcade (y = 18.95..21.5m) with cast-bronze hanging civic bell!
 for(let sx of [-1,1])for(let sz of [-1,1]){
  C(sx*2.35,20.25,tz+sz*2.35,.86,2.6,.86,lime,0,0,0,.04);
  C(sx*2.35,19.1,tz+sz*2.35,1.08,.28,1.08,stone,0,0,0,.03);
 }
 C(0,21.55,tz,6.1,.44,6.1,lime,0,0,0,.06);
 // Heavy oak yoke beam + cast-bronze bell inside belfry.
 C(0,21.05,tz,4.6,.32,.36,walnut,0,0,0,.03);
 A(0,19.55,tz,0,20.45,tz,.88,copper,16,.52);
 A(0,20.42,tz,0,20.88,tz,.52,copper,14,.22);
 A(0,19.45,tz,0,19.62,tz,.96,brass,16,.88);
 A(0,19.25,tz,0,19.65,tz,.14,iron,10,.08);
 // Steep copper-patina octagonal spire roof + weathervane mast (y = 21.75..26.85m).
 A(0,21.75,tz,0,25.6,tz,3.85,patina,8,.22);
 A(0,25.55,tz,0,26.85,tz,.14,brass,8,.03);
 A(-.9,26.35,tz,.9,26.35,tz,.035,brass,6);
 A(0,26.35,tz-.9,0,26.35,tz+.9,.035,brass,6);
 // Entrance plaque above the south portal.
 B(0,5.25,tz+3.48,4.6,.72,.05,sign('西 桥 古 钟 楼    ·    1 9 3 4',4.6,.72,'#362821','#ebd49c'),0);
 wild.vine(X-3.1,F+14.4,Z+tz+3.4,7.8,1.9,0);
 wild.vine(X+3.2,F+5.8,Z+tz+3.3,4.2,1.2,0);

 // --- 2. Flanking Covered Brick & Timber Cloister Galleries (East & West sides: x = ±12.6) ---
 for(let s of [-1,1]){
  const cx=s*12.6;
  K(cx+s*1.8,0,0,.48,3.6,27.2,brick);
  C(cx+s*1.8,3.68,0,.64,.16,27.5,lime,0,0,0,.03);
  for(let j=-3;j<=3;j++){
   const cz=j*4.1;
   A(cx-s*1.6,0,cz,cx-s*1.6,.45,cz,.34,stone,10,.28);
   A(cx-s*1.6,.42,cz,cx-s*1.6,3.45,cz,.22,brick,10,.2);
   block(X+cx-s*1.6,Z+cz,.58,.58,F,F+3.5);
   C(cx-s*1.6,3.42,cz,.52,.2,.52,lime,0,0,0,.025);
   // Timber tie beam connecting column to rear brick wall.
   A(cx-s*1.6,3.35,cz,cx+s*1.6,3.35,cz,.09,walnut,6);
  }
  C(cx-s*1.6,3.56,0,.32,.26,27.4,oak,0,0,0,.025);
  // Sloped copper-patina cloister roof + timber rafters.
  B(cx,4.1,0,4.5,.14,27.8,patina,0,0,-s*.24);
  for(let rz=-13;rz<=13;rz+=1.6)A(cx-s*2.1,3.48,rz,cx+s*2.0,4.46,rz,.045,walnut,5);
  // Wooden gallery benches tucked cleanly inside the cloisters.
  for(let bz of [-8.2,4.1]){
   C(cx+s*.8,.44,bz,.62,.09,2.8,oak,0,0,0,.02);
   for(let leg of [-1.1,1.1])C(cx+s*.8,.22,bz+leg,.52,.44,.16,stone,0,0,0,.02);
  }
  // Framed historical exhibition plaques along the cloister wall.
  B(cx+s*1.5,1.85,-2.05,.08,1.25,2.4,sign(s<0?'临 川 桥 梁 志':'旧 城 钟 声 记',2.4,1.25,'#2f3e3b','#e6d3a0'),s<0?H:-H);
 }

 // --- 3. Sunken Reflection Pool, Low Stone Footbridge & Bronze Sundial (South Courtyard: z = +7.6) ---
 const py=7.6;
 // Chamfered stone coping rim around an 8.8m x 5.2m calm mirror pool (split at x=0 for open bridge entry).
 for(let s of [-1,1]){
  for(let side of [-1,1])K(side*2.95,0,py+s*2.85,3.3,.38,.44,lime);
  K(s*4.4,0,py,.44,.38,5.4,lime);
 }
 const poolMesh=new T.Mesh(new T.PlaneGeometry(8.4,5.3),water);
 poolMesh.rotation.x=-H;poolMesh.position.set(X,F+.14,Z+py);scene.add(poolMesh);
 // Walkable low arched stone footbridge crossing the pool along x = 0 (step height <= 0.16m).
 C(0,.16,py,2.6,.22,6.4,stone,0,0,0,.03);
 C(0,.28,py,2.6,.14,3.4,lime,0,0,0,.03);
 for(let s of [-1,1]){
  for(let bz of [-2.4,0,2.4])C(s*1.22,.56,py+bz,.24,.64,.24,lime,0,0,0,.025);
  A(s*1.22,.82,py-2.4,s*1.22,.82,py+2.4,.045,brass,6);
 }
 // Bronze equatorial sundial pedestal on the north side of the pool (offset to x = -6.8 so paths stay clear).
 K(-6.8,0,py,.92,1.12,.92,lime);
 C(-6.8,1.16,py,1.12,.14,1.12,stone,0,0,0,.03);
 A(-6.8,1.24,py,-6.8,1.65,py,.08,brass,8);
 A(-6.8,1.55,py-.38,-6.8,1.98,py+.38,.032,brass,6);

 // Courtyard trees and bushes.
 for(let [tx,tz2,th] of [[-7.4,-12.8,12.4],[7.4,-12.8,11.8],[-7.6,13.4,10.5],[7.6,13.4,11.2]]){
  wild.tree(X+tx,Z+tz2,th,F);wild.bush(X+tx*.88,Z+tz2*.9,1.35,F);
 }
 for(let [bx,bz] of [[-5.6,4.2],[5.6,4.2],[-5.6,11],[5.6,11]])wild.bush(X+bx,Z+bz,1.1+r()*.4,F);

 // Readable story note mounted on the SE clocktower pier (clear open approach from +Z).
 B(2.5,1.52,tz+3.52,.42,.56,.03,sign('钟 楼 记 事',.42,.56,'#dcd0a8','#332b22'));
 ctx.scraps.push({
  x:X+2.5,y:F+1.52,z:Z+tz+3.58,a:0,floor:altitude(Z+tz+3.58,X+2.5)+F,
  entry:['西桥古钟楼','停在四点三十七分','2026.06.14','守钟人 · 沈伯','机械钟每隔七天要上一次发条。那场雨下了三天三夜，发条走到四点三十七分停了。\n\n钟摆没坏，齿轮我都抹了厚黄油。要是以后有人爬上来，摇三圈就能听见响。']
 });
}
