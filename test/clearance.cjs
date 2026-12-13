module.exports=({scene,T,ctx})=>{
 const samples=[],grid=new Map(),reports={};
 function segment(name,X,Y,Z,x,y,z,width=.82){
  let n=Math.ceil(Math.hypot(X-x,Z-z)/.28);
  for(let i=0;i<=n;i++){
   let f=i/n,u=X+f*(x-X),v=Z+f*(z-Z),h=Y+f*(y-Y)+(name.startsWith('elevated')?0:ctx.altitude(v,u)),w=x===X?width:.156,d=z===Z?width:.156;
   let box=new T.Box3(new T.Vector3(u-w,h+.34,v-d),new T.Vector3(u+w,h+2.01,v+d));
   const b={name,box};samples.push(b)
   for(let j=Math.floor((u-w)/3);j<=Math.floor((u+w)/3);j++)for(let k=Math.floor((v-d)/3);k<=Math.floor((v+d)/3);k++){let id=j*1000+k;if(!grid.has(id))grid.set(id,[]);grid.get(id).push(b)}
  }
 }
 for(const {x,z}of ctx.upperLots){
  for(let y of [4.73,8.93])segment('patio'+x+'/'+z,x+4.905,y,z-12.31,x+4.905,y,z-15.29,.55);let id='shop'+x+','+z;
  segment(id,x-10.9,.16,z+16.48,x-2.08,4.73,z+16.48);
  segment(id,x+10,4.73,z+8.82,x+10,8.93,z);
  segment(id,x,4.73,z+16.48,x,4.73,z+11)
 }
 for(let i=0;i<4;i++){let s=i%2?-1:1,u=-28+s*1.55;segment('tower',u,.16+4.62*i,-84+s*4.62,u,.16+4.62*(i+1),-84-s*4.62)}
 for(let a of [
 [-4.6,0,27,-4.6,9.24,10.2],[-7.54,9.24,10.2,-7.54,18.48,27],[-7.54,9.24,8.5,-4.6,9.24,8.5],[-7.54,18.48,29,-1.43,18.48,29],
 [-1.43,18.48,29,-1.43,18.48,-46.5],[-9.38,18.48,-46.5,2,18.48,-46.5],[-9.38,18.48,-46.5,-9.38,18.48,-77.2],[-9.38,18.48,-77.2,-24,18.48,-77.2],
 [2,18.48,-46.5,18.8,27.72,-46.5],[18.8,27.72,-46.5,56,27.72,-46.5],
 [52,18.48,-27.2,52,27.72,-44],[56,9.24,-44,56,18.48,-27.2],[60,0,-27.2,60,9.24,-44],
 [52,18.48,-25.5,56,18.48,-25.5],[56,9.24,-45.5,60,9.24,-45.5]
 ])segment('sky '+a[0]+'/'+a[2],...a);
 for(let a of [[-10.78,18.48,-46.5,-27.58,27.72,-46.5],[-29.5,27.72,-46.5,-29.5,27.72,-53.4],[-152,27.72,-53.4,152,27.72,-53.4],[53.6,27.72,-53.4,53.6,27.72,-46.5],[-56,36.96,0,65,36.96,0]])segment('new'+a[0],...a);
for(let x of [-56,65]){segment('rise'+x,x,27.72,-53.4,x,27.72,-49);segment('rise'+x,x,27.72,-49,x,36.96,-32.2);segment('rise'+x,x,36.96,-32.2,x,36.96,0)}
for(let [x,z,u,v,h]of ctx.ringLinks)segment("elevated"+[x,z,h],x,h,z,u,h,v,.63);let tri=new T.Triangle(),bb=new T.Box3(),tc=new T.Vector3();
 scene.updateMatrixWorld(true);
 scene.children.forEach((m,index)=>{
  if(!m.isMesh||m.isInstancedMesh||!m.frustumCulled||m.material.transparent||m.name.startsWith('Flora/2'))return;
  let pos=m.geometry.attributes.position,ix=m.geometry.index?.array;
  const get=(v,i)=>v.fromBufferAttribute(pos,ix?ix[i]:i).applyMatrix4(m.matrixWorld);
  for(let i=0;i<(ix?.length||pos.count);i+=3){
   get(tri.a,i);get(tri.b,i+1);get(tri.c,i+2);bb.setFromPoints([tri.a,tri.b,tri.c]);
   if(bb.max.y< -6||bb.min.y>129||bb.max.x< -412||bb.min.x>412||bb.max.z< -412||bb.min.z>412)continue;
   search:for(let u=Math.max(-139,Math.floor(bb.min.x/3));u<=Math.min(139,Math.floor(bb.max.x/3));u++)for(let v=Math.max(-139,Math.floor(bb.min.z/3));v<=Math.min(139,Math.floor(bb.max.z/3));v++){
    const list=grid.get(u*1000+v);if(!list)continue;
    for(const s of list)if(s.box.intersectsBox(bb)&&s.box.intersectsTriangle(tri)){
     let key=s.name+' '+(m.name||'#'+index)+' '+(m.material.map?.image?.width||'');
     let rec=reports[key]??={n:0,at:[]};if(rec.n++<2)rec.at.push(tri.getMidpoint(tc).toArray().map(x=>+x.toFixed(2)));
     break search;
    }
   }
  }
 });
 console.log('clearance',samples.length,'volumes');for(let [n,v]of Object.entries(reports))console.log('HIT',n,v.n,JSON.stringify(v.at))
}




