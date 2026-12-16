import {ruptured,altitude} from './relief.js'
import {seed} from './core.js'
import {pavement} from './nature.js'
export function outskirts(ctx){
 const {scene,T,mat,box,rod,block,wild,occupied}=ctx,r=seed(919082),rr=(a,b)=>a+(b-a)*r(),flip=()=>r()>.5?1:-1,pi=Math.PI;
 const age=mat(0x9c9888,'concrete'),stone=mat(0x736d60,'concrete'),deckRoad=mat(0x525756,'concrete'),rust=mat(0x72422e,'rust'),wood=mat(0x70543a,'wood'),dull=mat(0x363936,'rust'),steel=mat(0xa05636,'rust');
 // Uneven embankments, two riveted spans and clusters of reeds stranded by the retreating water.
 for(let x of [-336,336]){
 const z=308;
 box(x,.133,z,10.6,.34,62,deckRoad);block(x,z,10.6,62,-.09,.303);
 // Smooth sloped approach ramps + riveted steel expansion joints + tapered curb wing-walls at both bridge ends!
 for(let s of [-1,1]){
  const seamZ=z+s*31,rampLen=3.8,rampZ=seamZ+s*rampLen*.5,ry=s>0?0:pi;
  ctx.wedge(x,.1515,rampZ,10.6,.303,rampLen,deckRoad,ry);
  box(x,.306,seamZ,10.16,.024,.42,dull);
  for(let k=0;k<6;k++){
   const f=(k+.5)/6,hStep=.303*(1-f),sz=seamZ+s*(k+.5)*(rampLen/6);
   block(x,sz,10.4,rampLen/6+.05,-.05,hStep);
  }
  for(let d of [-1,1]){
   ctx.wedge(x+d*5.09,.36,rampZ,.45,.72,rampLen,age,ry);
   block(x+d*5.09,rampZ,.43,rampLen,0,.55);
  }
 }
 for(let d of [-1,1]){
 const u=x+d*5.09;
 box(u,.5,z,.45,.43,62,age);block(u,z,.43,62,.303,.729);
 for(let j=0;j<8;j++){
 let t=280+j*8,y=4+3.67*Math.sin(pi*j/7);
 rod(u,.31,t,u,y,t,.19,rust,6);box(u,.965,t,.41,1.02,.37,steel);
 if(j%2===1){
 box(u,0,t,.92,1.64,1.76,age);block(u,t,.92,1.76,-.8,1);
 }
 if(j===0||j===7||j===3||j===4){
 rod(x-5,y+.13,t,x+5,y+.13,t,.19,steel);
 if(j!==4)rod(x-5,y+.13,t,x+5,4+3.67*Math.sin(pi*(j+1)/7),t+8,.108,rust);
 }
 for(let k=0;k<4;k++)box(u,.87+k*.145,t,.452,.037,.422,dull);
 if(j===7)break;
 const Y=4+3.67*Math.sin(pi*(j+1)/7);
 rod(u,y,t,u,Y,t+8,.247,steel,6);rod(u,y,t,u,1,t+8,.132,rust,6);rod(u,1,t,u,Y,t+8,.123,rust,6);
 for(let h of [.9,1.28])box(u,h,t+4,.065,.075,8,rust);
 if(r()<.7)wild.vine(u,y,t,r()*y+1,2,-d*pi/2)
 }
 for(let j=0;j<18;j++){box(x+d*2.99,.306,280+j*3.2,.085,.006,2.4,0x928865);if(j%3===0)wild.bush(u,.5+279+j*3.2,1.6,.44)}
 }}
 const boulders=[];
 for(let j=0;j<478;j++){
 let x=flip()*rr(168,510),z=308+flip()*rr(25,30);if(Math.abs(Math.abs(x)-336)<6.4)continue;
 let a=r()*pi,d=rr(.27,2.1);
 if(r()<.31)boulders.push([x,.03,z,d*.55,(.14+d*.15)*.62,d*.38,a,r()*.31,r()*.36]);
 else {
 wild.grass(x,z,rr(1.7,3.8),0);
 for(let k=0;k<3;k++){
 const u=x+rr(-.42,.42),h=rr(.6,1.38);rod(u,0,z,u+.13,h,z+.19,.012,wood,4);
 rod(u+.11,h-.04,z+.17,u+.16,h+.18,z+.23,.031,rust,5)
 }
 }}
 if(boulders.length){
  const rg=new T.IcosahedronGeometry(1,2),rp=rg.attributes.position;
  for(let i=0;i<rp.count;i++){
   const px=rp.getX(i),py=rp.getY(i),pz=rp.getZ(i);
   const n=1+.18*Math.sin(px*3.7+py*4.1)+.12*Math.cos(pz*5.3-px*2.9);
   rp.setXYZ(i,px*n,py*n*(py<0?.55:1),pz*n);
  }
  rg.computeVertexNormals();
  const rm=ctx.pbr('ashlar_stone',{color:0x6c7264,roughness:.88,metalness:.02,normalScale:1.15});
  const im=new T.InstancedMesh(rg,rm,boulders.length),dm=new T.Object3D();
  boulders.forEach(([x,y,z,sx,sy,sz,ry,rx,rz],i)=>{
   dm.position.set(x,y,z);dm.rotation.set(rx,ry,rz);dm.scale.set(sx,sy,sz);dm.updateMatrix();
   im.setMatrixAt(i,dm.matrix);
  });
  im.instanceMatrix.needsUpdate=true;im.castShadow=true;im.receiveShadow=true;im.name='River/Boulders';im.userData.staticInstances=true;scene.add(im);
 }
 // The old flood boundary has weathered into a belt of scrub and fallen roadbeds.
 for(let e=0;e<4;e++){
  let a=e*pi/2,c=Math.cos(a),s=Math.sin(a)
  for(let j=0;j<90;j++){
   const u=rr(-515,515),v=rr(508,523),x=u*c+v*s,z=v*c-u*s
   // Keep all major avenue corridors open so North/South/East/West districts connect without arbitrary fences!
   if(Math.abs(z-308)<28||ruptured(z,8)||Math.abs(x-56*Math.round(x/56))<12||Math.abs(z-56*Math.round(z/56))<12)continue
   if(j%3===0)wild.tree(x,z,rr(4,16),0)
   else wild.bush(x,z,rr(1.3,4),0)
   if(j%5===0)for(let k=0;k<6;k++){
    const dx=rr(-6,6),dz=rr(-5,5)
    if(Math.abs(x+dx-56*Math.round((x+dx)/56))<12||Math.abs(z+dz-56*Math.round((z+dz)/56))<12)continue
    box(x+dx,.23,z+dz,rr(1,6),rr(.53,2.1),rr(1,3),k%2?stone:age,r()*pi,rr(-.43,.43),rr(-.38,.38))
    block(x+dx,z+dz,1.1,1,0,.81)
   }
  }
 }
 // Line the 4 newly opened Northern Boulevard Canyons (z=-596..-516) with streetlights, roadside planters & trees so the Main City <-> North Quays gateways feel lived-in!
 for(const cx of [-152,0,56,174]){
  for(let z=-594;z<=-522;z+=18){
   for(const s of [-1,1]){
    const ux=cx+s*11.8
    rod(ux,0,z,ux,.85,z,.19,stone,10,.13)
    rod(ux,.82,z,ux,6.4,z,.10,dull,10,.065)
    rod(ux,6.05,z,ux-s*2.05,6.55,z,.055,rust,6)
    rod(ux,5.45,z,ux-s*1.25,6.32,z,.035,dull,6)
    rod(ux-s*2.05,6.36,z,ux-s*2.05,6.64,z,.34,rust,12,.11)
    rod(ux-s*2.05,6.08,z,ux-s*2.05,6.38,z,.17,age,10,.22)
    if((Math.abs(z)%36)===18){
     box(ux+s*1.8,.32,z+4,2.4,.64,4.2,stone)
     wild.tree(ux+s*1.8,z+4,7.4+r()*3.6,.56)
     wild.bush(ux+s*1.6,z+6.2,.95,.56)
    }else wild.bush(ux+s*1.5,z+3,1.1+r()*.4,0)
   }
  }
 }
 for(let axis=0;axis<2;axis++)for(let i=-9;i<=9;i++)for(let j=-9;j<9;j++){
 let u=i*56,v=j*56+28;
 if(Math.max(Math.abs(u),Math.abs(v))<169)continue;
 for(let k=0;k<15;k++){
 const t=(k%2?1:-1)*rr(3.9,11.31),q=flip()*rr(4.4,26),x=axis?v+q:u+t,z=axis?u+t:v+q;
 if(ruptured(z,9.23)||Math.abs(z-308)<31||occupied(x,z,1.2))continue;
 const y=pavement(x,z),h=rr(5.3,15.2);
 if(k<3&&r()<.55)wild.tree(x,z,h,y);
 else if(r()<.42)wild.bush(x,z,rr(.82,2.15),y);
 const size=rr(.75,1.8);
 ctx.clumps.push([x,z,size*1.72]);
 for(let m=0;m<4;m++){
 let a=x+rr(-1.6,1.6),b=z+rr(-1.6,1.6);wild.grass(a,b,rr(.54,1.9)*size,pavement(a,b))
 }
 if((k===3||k===6)&&r()<.68)for(let l=0;l<6;l++){
 let a=x+rr(-1.47,1.47),b=z+rr(-1.59,1.59),s=rr(.11,.74);
 box(a,pavement(a,b)+s*.076,b,s,s*.25,s*.59,r()<.25?age:stone,r()*pi,r()*.31,r()*.29)
 }
 }}
 // A hanging deck of the rail viaduct exposes its sheared reinforcing grid.
 for(let j=0;j<21;j++){
 const z=-6.44+j*.344,L=rr(4.41,7.36),a=.642+rr(-.063,.054),x=11.6-L*.5*Math.cos(a),y=8.24-L*.5*Math.sin(a);
 box(x,y,z,L,rr(.58,1.13),.365,j%4?age:stone,0,rr(-.13,.14),a);
 for(const d of [-.24,.24]){
 const u=x-L*.5*Math.cos(a),v=y-L*.5*Math.sin(a)+d;
 let q=u-rr(.39,1.4),t=v-rr(.44,1.08);rod(u+.9,v+.63,z,q,t,z+.15,.032,rust,6);rod(q,t,z+.15,q+rr(-.47,.66),t-rr(.2,.82),z+.34,.023,dull,6)
 }
 if(j%3===0)wild.vine(x,y+.22,z,rr(2,5.1),1.17);
 }
 for(let z of [-6.6,.64]){
 rod(11.6,9.43,z,6.83,5.74,z,.082,rust);rod(6.83,5.74,z,5.71,3.63,z+.8,.062,rust);
 for(let j=0;j<4;j++)rod(11.5-j,8.35-j*.75,z,11.5-j,9.36-j*.77,z,.055,steel,6)
 }
 for(let j=0;j<5;j++){
 const t=-5.4+j*1.46;
 for(let k=0;k<14;k++){
 const y=f=>9.24-3.1*Math.sin(pi*f)-3.36*f,x=f=>-5.01+11.82*f;
 const f=k/14,b=f+1/14;
 rod(x(f),y(f),t,x(b),y(b),t,.019,dull,5)
 }}
}
export function clipWorld(ctx){
 const {scene,T}=ctx,list=[];
 scene.updateMatrixWorld(true);
 for(const m of scene.children){
 if(!m.isMesh||m.isInstancedMesh||m.isSkinnedMesh||!m.frustumCulled||m.name.startsWith('Flora/')||m.name.startsWith('Changqing/'))continue;
 const g=m.geometry;
 if(!g.boundingSphere)g.computeBoundingSphere();
 const b=g.boundingSphere.clone().applyMatrix4(m.matrixWorld);
 if(b.radius>170||!Number.isFinite(b.radius))continue;
 const c=b.center,reach=b.radius+(b.radius<2?118:b.radius<16?225:390);
 list.push({m,x:c.x,z:c.z,r:reach*reach})
 }
 let x=9999,z=9999,height=9999;
 ctx.animate((t,dt,camera)=>{
 const p=camera.position;if((x-p.x)**2+(z-p.z)**2+(height-p.y)**2<12)return;
 x=p.x;z=p.z;height=p.y;
 const bonus=Math.max(0,Math.min(690,(height-36)*5.5));
 for(const b of list)b.m.visible=(x-b.x)**2+(z-b.z)**2<(Math.sqrt(b.r)+(b.r>60000?bonus:b.r>21000?bonus*.68:0))**2
 })
}
