// World-space access volumes. Each stair has a sloping lower and upper limit.
const map=new Map();
function add(x,y,z,X,Y,Z,width){
 const dx=X-x,dz=Z-z,len2=dx*dx+dz*dz;
 const seg={x,y,z,dx,dz,dy:Y-y,len2,width};
 const rad=width+5;
 for(let u=Math.floor((Math.min(x,X)-rad)/8);u<=Math.floor((Math.max(x,X)+rad)/8);u++)
 for(let v=Math.floor((Math.min(z,Z)-rad)/8);v<=Math.floor((Math.max(z,Z)+rad)/8);v++){
  const id=u*1024+v;if(!map.has(id))map.set(id,[]);map.get(id).push(seg)
 }
}
export function reserved(x,z,lo,hi,r=0){
 const items=map.get(Math.floor(x/8)*1024+Math.floor(z/8));
 if(!items)return false;
 for(const s of items){
  const u=x-s.x,v=z-s.z,t=Math.min(1,Math.max(0,(u*s.dx+v*s.dz)/s.len2));
  if((u-t*s.dx)**2+(v-t*s.dz)**2>(s.width+r)**2)continue;
  const h=s.y+t*s.dy;
  if(lo<h+2.35+.6*r&&hi>h-.26-.6*r)return true
 }
 return false
}
for(let x=-140;x<=140;x+=56)for(let z=-140;z<=140;z+=56){
 if([[-28,28],[28,-28],[-84,-28],[-28,-84],[84,28],[28,84]].some(([u,v])=>x===u&&z===v))continue;
 for(const y of [4.73,8.93])add(x+4.905,y,z-12.31,x+4.905,y,z-15.29,.89);
 add(x-12,.16,z+16.48,x-10.9,.16,z+16.48,1.22);
 add(x-10.9,.16,z+16.48,x-2.08,4.73,z+16.48,1.23);
 add(x-2.1,4.73,z+16.48,x+1,4.73,z+16.48,1.43);
 add(x,4.73,z+16.48,x,4.73,z+11,1.23);
 add(x+10,4.73,z+8.82,x+10,8.93,z,1.25)
}
for(let i=0;i<4;i++){let s=i%2?-1:1,u=-28+s*1.55;add(u,.16+4.62*i,-84+s*4.62,u,.16+4.62*(i+1),-84-s*4.62,1.56)}
for(let a of [
 [-4.6,0,27,-4.6,9.24,10.2],[-7.54,9.24,10.2,-7.54,18.48,27],[-7.54,9.24,8.5,-4.6,9.24,8.5],[-7.54,18.48,29,-1.43,18.48,29],
 [-1.43,18.48,29,-1.43,18.48,-46.5,1.94],[-9.38,18.48,-46.5,2,18.48,-46.5],[-9.38,18.48,-46.5,-9.38,18.48,-77.2],[-9.38,18.48,-77.2,-24,18.48,-77.2],
 [2,18.48,-46.5,18.8,27.72,-46.5],[18.8,27.72,-46.5,56,27.72,-46.5],
 [52,18.48,-27.2,52,27.72,-44],[56,9.24,-44,56,18.48,-27.2],[60,0,-27.2,60,9.24,-44],
 [52,18.48,-25.5,56,18.48,-25.5],[56,9.24,-45.5,60,9.24,-45.5]
])add(...a.slice(0,6),a[6]||1.33)

add(-10.78,18.48,-46.5,-27.58,27.72,-46.5,1.3);for(let x of [-56,65])add(x,27.72,-49,x,36.96,-32.2,1.35);

add(23,0,11.02,27.2,0,10.06,1.34);
