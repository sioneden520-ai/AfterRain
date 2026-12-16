import {seed,paper,texture} from './core.js'

// Baked architectural weathering & contact-AO decal overlays:
// - Warm rust runoff streaks under stone window sills & metal brackets
// - Creeping velvet moss clusters along damp masonry joints & wall bases
// - Soft baked interior wall-floor / wall-ceiling ambient occlusion gradients
export function createDecals(ctx){
 const {T,scene,streamer}=ctx;

 // 1. Rust runoff drip decal texture (transparent alpha, streaks hanging down from top edge)
 const rustMat=(()=>{
  const p=paper(512,512),r=seed(7711);
  p.clearRect(0,0,512,512);
  for(let i=0;i<68;i++){
   const x=24+r()*464,w=4+r()*22,h=90+r()*390;
   const g=p.createLinearGradient(0,0,0,h);
   g.addColorStop(0,'rgba(118,52,20,.78)');
   g.addColorStop(.32,'rgba(136,64,26,.52)');
   g.addColorStop(.72,'rgba(92,46,22,.22)');
   g.addColorStop(1,'rgba(72,38,18,0)');
   p.fillStyle=g;p.fillRect(x,0,w,h);
  }
  for(let i=0;i<900;i++){
   p.fillStyle='rgba(110,48,18,'+(0.08+r()*0.18).toFixed(2)+')';
   p.fillRect(r()*512,r()*320,2+r()*6,4+r()*18);
  }
  return new T.MeshStandardMaterial({map:texture(p,8),transparent:true,depthWrite:false,roughness:.92,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
 })();

 // 2. Organic creeping moss patch decal texture
 const mossMat=(()=>{
  const p=paper(512,512),r=seed(7722);
  p.clearRect(0,0,512,512);
  for(let i=0;i<160;i++){
   const cx=64+r()*384,cy=64+r()*384,rad=16+r()*72;
   const g=p.createRadialGradient(cx,cy,rad*.1,cx,cy,rad);
   const col=r()<.5?'44,64,24':'62,84,32';
   g.addColorStop(0,`rgba(${col},.72)`);
   g.addColorStop(.55,`rgba(${col},.38)`);
   g.addColorStop(1,`rgba(${col},0)`);
   p.fillStyle=g;p.beginPath();p.arc(cx,cy,rad,0,Math.PI*2);p.fill();
  }
  for(let i=0;i<2400;i++){
   p.fillStyle=r()<.6?'rgba(32,50,18,.42)':'rgba(84,108,42,.35)';
   p.fillRect(40+r()*432,40+r()*432,2+r()*4,2+r()*4);
  }
  return new T.MeshStandardMaterial({map:texture(p,8),transparent:true,depthWrite:false,roughness:.96,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
 })();

 // 3. Baked corner ambient occlusion gradient (dark at bottom/edge, fading smoothly to transparent)
 const aoMat=(()=>{
  const p=paper(64,256);
  const g=p.createLinearGradient(0,256,0,0);
  g.addColorStop(0,'rgba(12,14,11,.68)');
  g.addColorStop(.28,'rgba(16,18,14,.32)');
  g.addColorStop(.68,'rgba(20,22,18,.08)');
  g.addColorStop(1,'rgba(20,22,18,0)');
  p.fillStyle=g;p.fillRect(0,0,64,256);
  return new T.MeshBasicMaterial({map:texture(p,2),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
 })();

 const plane=new T.PlaneGeometry(1,1);
 function stamp(mat,x,y,z,w,h,ry=0,rx=0,tier='detail'){
  const m=new T.Mesh(plane,mat);
  m.position.set(x,y,z);m.rotation.set(rx,ry,0,'YXZ');m.scale.set(w,h,1);
  m.receiveShadow=true;m.matrixAutoUpdate=false;m.updateMatrix();
  scene.add(m);
  if(streamer)streamer.add(x,z,m,tier);
  return m;
 }

 return {
  rustDrip:(x,y,z,w,h,ry=0)=>stamp(rustMat,x,y,z,w,h,ry,0,'detail'),
  mossPatch:(x,y,z,w,h,ry=0,rx=0)=>stamp(mossMat,x,y,z,w,h,ry,rx,'detail'),
  bakedAO:(x,y,z,w,h,ry=0,flip=false)=>stamp(aoMat,x,y,z,w,h,ry,flip?Math.PI:0,'detail')
 };
}
