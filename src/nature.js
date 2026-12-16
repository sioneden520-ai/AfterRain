import {ruptured} from './relief.js'
import {seed} from './core.js'
const abs=Math.abs,PI=Math.PI;
export function pavement(x,z){return Math.max(abs(x),abs(z))<504&&abs(z-308)>=28&&Math.min(abs(x-56*Math.round(x/56)),abs(z-56*Math.round(z/56)))>=9?.16:0}
export function grow(ctx){
 const {T,scene,mat,rod,box,block,wild,occupied}=ctx,r=seed(438927),R=(a,b)=>a+(b-a)*r(),pick=a=>a[Math.floor(r()*a.length)],grids=[-168,-112,-56,0,56,112,168];
 const dirt=mat(0x796f5d,'concrete'),iron=mat(0x574b3f,'rust'),branch=mat(0x574638,'wood'),leafColors=[0x867439,0x95623e,0x695a39,0xad814b,0x574531,0x787831,0x978550,0x584331],stones=[0x968772,0x8a8882,0x716757,0x73695d,0xada18d];
 ctx.clumps=[];
 function field(x,z,count,size=1,span=1.6){
 ctx.clumps.push([x,z,span*1.41]);
 for(let j=0;j<count;j++){
 let a=r()*PI*2,d=Math.sqrt(r())*span,xx=x+Math.sin(a)*d,zz=z+Math.cos(a)*d,u=size*R(.47,1.71)*(1.36-d/span*.61);
 if(j===0&&count>5)wild.bush(xx,zz,(xx>2&&xx<6&&zz>28&&zz<39)?.5*u:u,pavement(xx,zz));else wild.grass(xx,zz,u,pavement(xx,zz))
 }}
 function tree(x,z,h){
 if(ruptured(z,9.1)||occupied(x,z,1.21)||abs(z+3)<5.4&&abs(x)<12)return;
 let y=pavement(x,z);
 wild.tree(x,z,h,y);
 field(x,z,9,1.33,1.8);
 for(let i=0;i<3;i++){
 let len=R(.9,2.1),a=r()*6.28,dx=Math.sin(a)*len,dz=Math.cos(a)*len;
 rod(x,y+.36,z,x+dx*.44,y+.154,z+dz*.44,.153,branch,6,.089);
 rod(x+dx*.44,y+.154,z+dz*.44,x+dx,y+.006,z+dz,.093,branch,6,.022)
 }}
 for(let a of [[-8.8,42,12],[8.95,39.5,12],[-8.75,21,6.1],[9.8,16,10],[-5.65,7,9.3],[6.15,-11,11.8],[-9,-15,14],[-7,-39,8],[6,-43,12],[-6.3,65,11],[8.7,62,12],[-3.8,-73,13]])tree(...a);
 for(let j=0;j<258;j++){
 let along=R(-169,169),across=pick(grids)+pick([-1,1])*R(4.6,11.4),x=j%2?along:across,z=j%2?across:along;
 if(abs(x)<12&&z>-49&&z<66||abs(x+28)<4||abs(z-28)<2.5||abs(z+28)<2.5||abs(x-28)<2.5||abs(z+3)<5||Math.hypot(x-2,z-46)<6)continue;
 tree(x,z,R(6,16.9))
 }
 for(let i=0;i<490;i++){
 let u=R(-170,170),v=pick(grids)+pick([-1,1])*R(2.6,10.7),x=i%2?v:u,z=i%2?u:v;
 if(abs(x)<12&&z<53&&z>-5)continue;
 field(x,z,Math.round(R(3,10)),R(.65,1.23),R(.8,2.6))
 }
 for(let i=0;i<110;i++){
 let z=R(-14,50),x=pick([-1,1])*R(2.85,10.65);
 if(x>0&&z>37&&x<5||x<0&&abs(z-28)<1.9||x>4.5&&abs(z-30.8)<2.6)continue;
 field(x,z,Math.round(R(4,10)),R(.64,1.2),R(.69,2.1))
 }
 for(let j=0;j<46;j++){
 let x=R(-43,-13),z=R(-99,-69);if(abs(x+28)>4.4)field(x,z,8,R(.95,1.58),2)
 }
 for(let j=0;j<35;j++){
 let x=R(68,100),z=R(12,44);if(Math.hypot(x-84,z-28)>6)field(x,z,7,R(.83,1.41),1.8)
 }
 const fragments=[],leaves=[];
 function debris(x,z,size,n){
 for(let j=0;j<n;j++){
 let a=r()*6.28,d=size*r()**.55,u=x+Math.sin(a)*d,v=z+Math.cos(a)*d,y=pavement(u,v),p=r();
 if(p<.56){
 let s=R(.045,.15);leaves.push([u,y+R(.012,.029),v,s,s*R(.27,.58),r()*6.28,pick(leafColors)])
 }else{
 let s=.019+.159*r()**3;if(s>.063)ctx.clumps.push([u,v,s*1.82]);fragments.push([u,y+.02*s,v,s,s*R(.31,.91),R(.7,1.45)*s,r()*6.28,pick(stones)])
 }
 }}
 for(let j=0;j<570;j++){
 let a=pick(grids)+R(-10.8,10.8),b=R(-168,168);
 debris(j%2?a:b,j%2?b:a,R(.6,3.8),Math.round(R(6,31)))
 }
 for(let j=0;j<80;j++)debris(R(-10,10),R(1,51),R(.58,3.7),Math.round(R(9,39)));
 for(let j=0;j<65;j++){
 let x=pick([-1,1])*R(3.9,14),z=R(-7,1),w=R(.2,2.4),h=w*R(.22,.6),d=w*R(.34,1.1),rot=R(-.66,.66);
 const y=pavement(x,z);box(x,y+h*.26,z,w,h,d,dirt,rot,R(-.22,.22),R(-.28,.28));
 if(h>.35)block(x,z,w,d,y,y+h*.85,rot);
 if(j%3===0)wild.bush(x,z,w*.82,y+.13)
 }
 const leaf=new T.BufferGeometry();leaf.setAttribute('position',new T.Float32BufferAttribute([-.87,.04,0,-.52,.113,.37,-.17,.155,.53,.44,.144,.33,1,.091,.04,.32,.196,-.42,-.19,.14,-.5,-.51,.121,-.36,0,0,0],3));leaf.setIndex([0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0,8]);leaf.computeVertexNormals();
 let temp=new T.Object3D(),color=new T.Color();
 function inst(geo,items,leaf){
 let mesh=new T.InstancedMesh(geo,leaf?new T.MeshLambertMaterial({side:T.DoubleSide}):mat(0xfff0dc,"concrete"),items.length);
 items.forEach((v,i)=>{temp.position.set(v[0],v[1],v[2]);temp.scale.set(v[3],leaf?v[3]:v[4],leaf?v[4]:v[5]);temp.rotation.set(0,v[leaf?5:6],leaf?0:R(-.32,.32));temp.updateMatrix();mesh.setMatrixAt(i,temp.matrix);mesh.setColorAt(i,color.set(v.at(-1)))});mesh.receiveShadow=true;mesh.castShadow=true;mesh.userData.staticInstances=true;scene.add(mesh)
 }
 const rock=new T.IcosahedronGeometry(1,0);const pos=rock.attributes.position; for(let i=0;i<pos.count;i++){let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);let k=1+Math.sin(x*3+y*5+z*2)*.24;pos.setXYZ(i,x*k,y*k,z*k)}rock.computeVertexNormals();
 const brick=new T.BoxGeometry(1.45,.62,.76);{const bp=brick.attributes.position;for(let i=0;i<bp.count;i++){let x=bp.getX(i),y=bp.getY(i),z=bp.getZ(i);let k=.92+Math.sin(x*7+y*11+z*5)*.11;bp.setXYZ(i,x*k,y*(.88+Math.cos(x*4)*.14),z*k)}brick.computeVertexNormals()}
 const slabChunk=new T.CylinderGeometry(.92,1.14,.42,5);{const sp=slabChunk.attributes.position;for(let i=0;i<sp.count;i++){let x=sp.getX(i),y=sp.getY(i),z=sp.getZ(i);let k=1+Math.sin(x*4.3-z*3.7)*.28;sp.setXYZ(i,x*k,y*(1+Math.cos(x*5)*.18),z*k)}slabChunk.computeVertexNormals()}
 const shard=new T.DodecahedronGeometry(.95,0);{const dp=shard.attributes.position;for(let i=0;i<dp.count;i++){let x=dp.getX(i),y=dp.getY(i),z=dp.getZ(i);dp.setXYZ(i,x*(1.1+.2*Math.sin(z*4)),y*.58,z*(.9+.25*Math.cos(x*5)))}shard.computeVertexNormals()}
 const fragGeos=[rock,brick,slabChunk,shard];
 const fragBuckets=Array.from({length:4},()=>new Map());
 fragments.forEach((a,idx)=>{
  const gId=idx%4,k=Math.round(a[0]/84)*30+Math.round(a[2]/84);
  if(gId===1)a[a.length-1]=[0x8a5642,0x7c4c3a,0x6e695f,0x945f48][idx%4];
  if(!fragBuckets[gId].has(k))fragBuckets[gId].set(k,[]);
  fragBuckets[gId].get(k).push(a);
 });
 fragBuckets.forEach((b,gId)=>{for(let part of b.values())inst(fragGeos[gId],part,false)});
 {let b=new Map();for(let a of leaves){let k=Math.round(a[0]/84)*30+Math.round(a[2]/84);if(!b.has(k))b.set(k,[]);b.get(k).push(a)}for(let part of b.values())inst(leaf,part,true)}
 // Outside the old tram route, tree lines have developed into pockets of secondary forest.
 for(let j=0;j<294;j++){
   let x=pick(grids)+pick([-1,1])*R(5.5,10.7),z=R(-164,164);
   if(j%2)[x,z]=[z,x];
   if(abs(x)<13&&z>-54&&z<66||abs(z+3)<5||abs(z-28)<2.7||abs(z+28)<2.7||abs(x+28)<4||abs(x-28)<3)continue;
   if(!occupied(x,z,1.1)&&r()<.32&&Math.hypot(x,z)>62)wild.tree(x,z,R(6.7,17.4),pavement(x,z));
   for(let k=0;k<3;k++){
     let xx=x+R(-2.2,2.2),zz=z+R(-2.2,2.2);
     field(xx,zz,8,R(.8,1.4),1.96);
   }
 }
 // A few detached leaves tumble in gusts and settle out of sight.
 const flurry=new T.InstancedMesh(leaf,new T.MeshLambertMaterial({side:T.DoubleSide}),60);
 flurry.frustumCulled=false;scene.add(flurry);
 let wind=Array.from({length:60},(_,j)=>{
   flurry.setColorAt(j,color.set(pick(leafColors)));return [R(-27,27),R(-27,27),r(),R(.053,.108),R(.46,1.1),R(1,8)]
 });
 ctx.animate((t,dt,camera)=>{
   for(let j=0;j<wind.length;j++){
    const [u,v,k,s,g,a]=wind[j],phase=(t*g*.053+k)%1,h=12-phase*12;
    let x=camera.position.x,z=camera.position.z;
    x+=u+54*Math.round((x-u)/54)-x+phase*6-3+Math.sin(t*g*2+a)*1.2;
    z+=v+54*Math.round((z-v)/54)-z+phase*3-1.5+Math.cos(t*g*2+a)*.63;
    let f=s*Math.min(1,phase*9,(1-phase)*16);
    temp.position.set(x,h+(ctx.altitude?.(z,x)||0)+.22+.19*Math.sin(t*2.7*g),z);temp.rotation.set(t*g*4+k,t*g*3+a,Math.sin(t*3+a));temp.scale.set(f,f*.64,f*.82);temp.updateMatrix();flurry.setMatrixAt(j,temp.matrix)
   }
   flurry.instanceMatrix.needsUpdate=true
 })
}
