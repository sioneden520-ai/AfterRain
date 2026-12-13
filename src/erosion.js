import {seed,paper,texture} from './core.js'
import {pavement} from './nature.js'
export function erosions(ctx){
 const {scene,T,box,rod,wild,mat}=ctx,R=seed(51249),rand=(a,b)=>a+(b-a)*R(),side=()=>R()>.5?1:-1,pi=Math.PI,TAU=2*pi;
 // Broken pavers and upward displacement around tree roots.
 const batches=new Map(),base=new T.Color(),up=new T.Vector3(0,1,0);
 const m=new T.MeshStandardMaterial({map:mat(0xbcbab1,'concrete').map,vertexColors:true,roughness:.79,side:T.DoubleSide});
 function wedge(x,z,y,rx,rz,a,h,c,edge=.38,slump=0){
 const key=Math.floor(x/62)*1000+Math.floor(z/62);if(!batches.has(key))batches.set(key,{pos:[],uv:[],rgb:[]});
 const b=batches.get(key),cnt=5+Math.floor(R()*4),ca=Math.cos(a),sa=Math.sin(a),l=[],bot=[];
 let tone=new T.Color(c).multiplyScalar(rand(.63,1.33)),mid=[x,y+h,z];
 for(let i=0;i<cnt;i++){
 let ang=(i+R()*.71)/cnt*TAU,f=rand(.63,1.19),dx=rx*Math.cos(ang)*f,dz=rz*Math.sin(ang)*f,xx=ca*dx-sa*dz,zz=ca*dz+sa*dx;
 l.push([x+xx,y+Math.max(.003,h*(1-edge*R()+slump*dx/rx)),z+zz]);bot.push([x+xx*rand(.9,1.1),y-.015,z+zz*rand(.9,1.1)])
 }
 function tri(a,d,e,v){base.copy(tone).multiplyScalar(v);for(const q of [a,d,e]){b.pos.push(...q);b.rgb.push(base.r,base.g,base.b);b.uv.push((q[0]+q[1]*.3)*.74,(q[2]+q[1])*.74)}}
 for(let i=0;i<cnt;i++){
 const j=(i+1)%cnt;
 let u=rand(.48,.79);
 tri(mid,l[j],l[i],rand(.96,1.07));tri(l[i],l[j],bot[j],u);tri(l[i],bot[j],bot[i],u)
 }}
 function rupture(x,z,r){
 let y=pavement(x,z);
 for(let i=0;i<14;i++){
 const a=TAU*(i+R()*.37)/14,d=rand(.34,.94)*r,px=x+Math.sin(a)*d,pz=z+Math.cos(a)*d;
 if(pavement(px,pz)!==y)continue;
 wedge(px,pz,y,rand(.16,.42)*r,rand(.34,.57)*r,-a,rand(.045,.15),y>.1?0xaca89b:0x747677,.57,rand(-.65,.65))
 }
 for(let i=0;i<38;i++){
 let a=R()*TAU,d=R()**.59*1.52*r,px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d;
 let s=rand(.024,.121);wedge(px,pz,pavement(px,pz),s,s*rand(.42,1.1),a,s*.66,0x927c65)
 }
 for(let j=0;j<7;j++){
 let a=TAU*R(),d=R()*r;wild.grass(x+Math.cos(a)*d,z+Math.sin(a)*d,rand(.62,1.7),y+.015)
 }
 ctx.clumps.push([x,z,2.4*r])
 }
 for(let a of [[-5.8,43.2,1.35],[-2.2,34.4,1.23],[4.4,32.2,1.37],[6.4,40.5,1.83],[6.8,5.7,1.22],[-7.4,12.6,1.78],[-7.1,21.5,1.43],[3.3,17.2,1.2],[-1.2,-4.8,1.2],[-2.6,-17.5,1.3],[4,-34,1.33]])rupture(...a);
 for(const b of ctx.blocks){
 if(b.y0>.21||b.y1<2.1||b.w<.24||b.w>1.3||b.w!==b.d||R()>.5||Math.max(Math.abs(b.x),Math.abs(b.z))>113)continue;
 if(Math.max(Math.abs(b.x+28),Math.abs(b.z-28))<16||Math.max(Math.abs(b.x-28),Math.abs(b.z+28))<16)continue;
 rupture(b.x,b.z,rand(.63,1.48))
 }
 for(let i=0;i<430;i++){
 let x=side()*rand(3.1,11),z=rand(-8,46),r=rand(.017,.105);
 wedge(x,z,pavement(x,z),r,r*rand(.58,1.3),R()*pi,r*.42,0x85745a)
 }
 for(let b of batches.values()){
 let geo=new T.BufferGeometry();
 for(let [n,v,s] of [['position',b.pos,3],['uv',b.uv,2],['color',b.rgb,3]])geo.setAttribute(n,new T.Float32BufferAttribute(v,s));
 geo.computeVertexNormals();let obj=new T.Mesh(geo,m);obj.receiveShadow=true;obj.castShadow=true;scene.add(obj)
 }
 // Cast iron maintenance covers and catch basins.
 let g=paper(512);g.fillStyle='#504b43';g.fillRect(0,0,512,512);
 for(let i=0;i<45000;i++){
 g.fillStyle=R()>.63?'rgba(181,129,89,.19)':'rgba(24,22,18,.19)';
 g.fillRect(R()*512,R()*512,R()*4,R()*3)
 }
 g.translate(256,256);
 for(let i of [244,228,109,98]){
 for(let j of [-3,2]){
 g.strokeStyle=j<0?'#181c19':'#857364';g.lineWidth=5;g.beginPath();g.arc(0,0,i+j,0,TAU);g.stroke()
 }}
 for(let j=0;j<42;j++){
 g.rotate(TAU/42);g.fillStyle='#302d28';g.fillRect(-6,116,14,104);g.fillStyle='#706455';g.fillRect(-4,114,10,104)
 }
 g.textAlign='center';g.fillStyle='#c1b09b';g.font='bold 54px SimSun';g.fillText('雨 水',0,13);g.font='bold 24px Arial';g.fillText('LINCHUAN',0,53);
 const disk=new T.MeshStandardMaterial({map:texture(g,8),roughness:.76,metalness:.44}),geo=new T.CircleGeometry(.424,48);geo.rotateX(-pi/2);
 const steel=mat(0x756455,'rust'),shade=mat(0x1b201d,'rust');
 for(let i=0;i<78;i++){
 let z=i===0?41.94:rand(-164,164),x=i===0?.37:Math.floor(R()*5-2)*56+side()*rand(.65,7.44);
 if(i>0&&i%2)[x,z]=[z,x];
 if(pavement(x,z)>.1||ctx.occupied(x,z,.56))continue;
 rod(x,-.06,z,x,.009,z,.47,shade,32);rod(x,.009,z,x,.012,z,.449,steel,32);
 let plate=new T.Mesh(geo,disk);plate.position.set(x,.015,z);plate.rotation.y=rand(-.31,.31);plate.receiveShadow=true;scene.add(plate);ctx.clumps.push([x,z,1.17])
 }
 for(let u of [-56,0,56])for(let s of [-1,1])for(let i=-5;i<6;i++){
 let x=u+s*8.673,z=i*28+14;
 box(x,.012,z,.49,.022,.92,shade);
 for(let j=0;j<11;j++)box(x,.028,z-.42+.084*j,.47,.02,.034,steel);
 for(let a of [-1,1])box(x+a*.238,.028,z,.028,.026,.92,steel)
 }
 // Lobed lily pads and marginal growth. Keep shallow water visible near the crossing.
 const lily=new T.CircleGeometry(.177,17,.22,6.01);lily.rotateX(-pi/2);
 const pads=new T.InstancedMesh(lily,new T.MeshStandardMaterial({roughness:.67}),212),obj=new T.Object3D();
 for(let i=0;i<212;i++){
 let ang=(Math.floor(i/31)+.84)*2.41,rad=rand(5.5,9),u=rad*Math.cos(ang)+rand(-1.7,1.7),v=rad*Math.sin(ang)+rand(-1.7,1.7);
 if(Math.abs(v)<2.13)v=side()*rand(2.2,4.1);
 obj.position.set(28+u,.216+R()*.021,84+v);obj.rotation.set(rand(-.036,.036),R()*6,rand(-.047,.047));obj.scale.setScalar(rand(.36,1.24));obj.updateMatrix();pads.setMatrixAt(i,obj.matrix);pads.setColorAt(i,base.setHSL(.183+rand(-.048,.067),rand(.29,.55),rand(.083,.247)))
 }
 pads.receiveShadow=true;pads.castShadow=true;scene.add(pads);
 const rope=mat(0x968673,'wood');
 for(let a of [-1,1])for(let k=0;k<14;k++){
 let x=14+k*1.975,z=84+a*1.32;
 for(let j=0;j<7;j++){let i=j/7,f=(j+1)/7;
 rod(x+i*1.975,.679-.124*Math.sin(i*pi),z,x+f*1.975,.679-.124*Math.sin(f*pi),z,.023,rope,6)}
 for(let j=0;j<2;j++)rod(x,.633+j*.046,z,x,.671+j*.046,z,.103,rope,12)
 }
}
