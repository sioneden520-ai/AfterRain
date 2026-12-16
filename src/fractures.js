import {ruptured} from './relief.js'
import {seed} from './core.js'
import {pavement} from './nature.js'
// Each district shares eroded concrete shapes, with local placement and shading.
export function fractures(ctx){
 const {scene,T,mat,wild,occupied}=ctx,r=seed(14118),R=(a,b)=>a+(b-a)*r(),flip=()=>r()>.5?1:-1;
 const cells=new Map(),stone=mat(0xb7b19e,'concrete').map,TAU=Math.PI*2;
 const stoneM=new T.MeshStandardMaterial({map:stone,roughness:.88,bumpMap:stone,bumpScale:.023,vertexColors:true});
 const shapes=[];
 for(let k=0;k<4;k++){
 let p=[],uv=[],col=[],top=[],bottom=[],count=k===0?7:5+k,tilt=R(-.12,.12);
 function tri(a,b,c,shade){
 for(let q of [a,b,c]){p.push(...q);uv.push((q[0]+q[1]*.32)*.65,(q[2]-.51*q[1])*.65);let f=shade*(q[1]<0?.29:1);col.push(f,f,f)}
 }
 for(let i=0;i<count;i++){
 let ang=(i+r()*.64)*TAU/count,m=R(.69,1.18),x=Math.cos(ang)*m,z=Math.sin(ang)*m;
 top.push([x,R(.5,.91)+x*tilt,z]);bottom.push([x*R(.9,1.32),-.09,z*R(.9,1.3)])
 }
 for(let i=0;i<count;i++){
 let j=(i+1)%count;
 tri([.03,1,-.04],top[j],top[i],R(.88,1.16));tri(top[i],top[j],bottom[i],.82);tri(top[j],bottom[j],bottom[i],.8)
 }
 const g=new T.BufferGeometry();
 for(let [n,a,s]of [['position',p,3],['uv',uv,2],['color',col,3]])g.setAttribute(n,new T.Float32BufferAttribute(a,s));
 g.computeVertexNormals();shapes.push(g)
 }
 const palette=[0x9c9b90,0xa9a197,0x76706a,0x6a6e6f,0x877e6b,0x745a47,0x9a6b55];
 const piece=(x,z,w,h,d,yaw,c)=>{
 let key=Math.floor(x/98)*1000+Math.floor(z/98);if(!cells.has(key))cells.set(key,[[],[],[],[]]);
 cells.get(key)[r()*4|0].push([x,pavement(x,z),z,w,h,d,yaw,c])
 };
 function patch(x,z,size,h){
 const y=pavement(x,z),ang=r()*TAU;
 let H=0;
 for(let i=0;i<30;i++){
 const a=ang+i*2.3999,f=i/30,k=(.17+Math.sqrt(f)*.96)*size,u=x+Math.sin(a)*k,v=z+Math.cos(a)*k;
 let w=(1-f)**3*size*R(.18,.55)+R(.05,.12),t=w*R(.1,.4)+h*Math.max(0,1-f*4);
 if(t>.31&&occupied(u,v,w+.15))t=.22;
 if(t>.35)ctx.block(u,v,w*1.35,w*1.04,pavement(u,v),pavement(u,v)+t*.91,a);
 const c=palette[(r()*palette.length)|0];H=Math.max(H,t);
 piece(u,v,w,t,w*R(.55,1.2),a,c);
 if(i%4===0)wild.grass(u,v,R(.67,1.74),pavement(u,v)+.004);
 if(i%15===0&&h>.25)wild.bush(u,v,R(.79,1.7),pavement(u,v)+.016);
 }
 if(h>.35&&r()<.4){
 const rust=mat(0x754b39,'rust');
 for(let i=0;i<3;i++){
 let k=R(.72,1.67),u=x+Math.cos(ang)*k,v=z+Math.sin(ang)*k;
 ctx.rod(x+i*.13,y,z,u+i*.13,y+h+.26,v,.021,rust,5);ctx.rod(u+i*.13,y+h+.26,v,u+i*.13-.09,y+h+R(.45,.87),v+.12,.019,rust,5)
 }}
 ctx.clumps.push([x,z,size*1.36])
 }
 for(let x=-476;x<=476;x+=56)for(let z=-476;z<=476;z+=56){
 if(z===308||Math.max(Math.abs(x),Math.abs(z))<169)continue;
 for(let k=0;k<4;k++){
 const a=k*Math.PI*.5,c=Math.round(Math.cos(a)),s=Math.round(Math.sin(a));
 const pt=(u,v)=>[x+u*c+v*s,z-u*s+v*c];
 const t=flip()*R(6,16),[u,v]=pt(t,R(14.5,20.23));
 if(Math.abs(v-308)<31||ruptured(v,11))continue;
 if(!occupied(u,v,.54)){
 const large=r()<.5;
 patch(u,v,R(1.05,2.38),large?R(.34,1.02):R(0,.15));
 if(large&&!occupied(u,v,.85)&&r()<.33)wild.tree(u,v,R(6.6,13),pavement(u,v))
 }
 if(r()<.64){
 const [U,V]=pt(R(-13.7,13.7),R(21.33,26.24));
 for(let j=0;j<20;j++){
 let q=R(.027,.21),A=U+R(-2.87,2.87),B=V+R(-2.83,2.83);
 piece(A,B,q,q*R(.27,.75),q*.72,r()*TAU,palette[r()*6|0])
 }}
 }
 }
 for(const a of [[-5.8,28.28,1.13,.01],[5.3,36.73,1.32,.06],[8.93,19.7,1.66,.28],[-7.6,37.42,1.55,.074],[7.24,-3.1,2.6,.81],[-7.43,1.28,2.18,.81],[-11.36,9.48,2.15,.66],[14.78,38.69,1.45,.38],[-10.6,44.22,1.43,.31],[4.15,13,1.07,.06],[8.93,6.42,1.78,.41],[-4.73,-4.28,2.09,.45]])patch(...a);
 const color=new T.Color(),tmp=new T.Object3D(),visible=[];
 for(let [key,batches]of cells)for(let j=0;j<4;j++){
 const list=batches[j];if(!list.length)continue;
 const mesh=new T.InstancedMesh(shapes[j],stoneM,list.length);
 for(let i=0;i<list.length;i++){
 const [x,y,z,w,h,d,a,c]=list[i];
 tmp.position.set(x,y+.002,z);tmp.rotation.set(0,a,0);tmp.scale.set(w,h,d);tmp.updateMatrix();
 mesh.setMatrixAt(i,tmp.matrix);mesh.setColorAt(i,color.set(c))
 }
 mesh.userData.staticInstances=true;mesh.computeBoundingSphere();mesh.receiveShadow=mesh.castShadow=true;scene.add(mesh);visible.push(mesh)
 }
 ctx.animate((t,dt,camera)=>{for(let m of visible)m.visible=camera.position.distanceToSquared(m.boundingSphere.center)<(m.boundingSphere.radius+100)**2})
}
