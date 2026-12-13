import {seed} from './core.js'
export function groundBirds(ctx,audio){
 const {scene,T}=ctx,r=seed(45102),P=Math.PI;
 const mat=[0x434a4e,0x59646b,0x252931,0x9ba29f,0x242829,0x354c49,0x241e1a,0x915e48].map(color=>new T.MeshStandardMaterial({color,roughness:.7}));
 const sphere=new T.SphereGeometry(1,10,7);
 function shape(parent,i,x,y,z,w,h,d,pitch=0){
  const o=new T.Mesh(sphere,mat[i]);o.scale.set(w,h,d);o.position.set(x,y,z);o.rotation.x=pitch;o.castShadow=true;parent.add(o);return o
 }
 const birds=[];
 for(let i=0;i<9;i++){
 const body=new T.Group(),neck=new T.Group();body.add(neck);scene.add(body);
 shape(body,i%3,.0,.133,0,.066,.079,.153,.17);
 shape(body,2,0,.095,.168,.061,.014,.101,.17);
 neck.position.set(0,.15,-.1);
 shape(neck,5,0,.045,-.012,.052,.082,.054,-.2);
 shape(neck,2,0,.098,-.034,.046,.048,.054);
 shape(neck,6,0,.096,-.092,.014,.013,.036);
 const wings=[];
 for(let a of [-1,1]){
  shape(body,7,.024*a,.042,0,.005,.047,.005);
  shape(body,7,.024*a,.005,-.011,.007,.005,.027);
  shape(neck,7,.042*a,.109,-.052,.005,.006,.007);
  const w=new T.Group();w.position.set(.051*a,.174,-.049);body.add(w);wings.push(w);
  shape(w,i%2?1:0,.087*a,0,.036,.137,.025,.089);
  for(let k=0;k<8;k++){
   let f=shape(w,k%3?2:4,(.204-k*.008)*a,0,k*.021,.147-k*.004,.009,.021);
   f.rotation.y=-a*(.08+k*.089)
  }
  for(let k=0;k<2;k++)shape(w,4,a*(.105+k*.037),.019,.044,.009,.007,.071)
 }
 const shade=new T.Mesh(new T.CircleGeometry(.15,14),new T.MeshBasicMaterial({transparent:true,opacity:.35,color:0x151814,depthWrite:false}));shade.rotation.x=-P/2;scene.add(shade);
 birds.push({body,neck,wings,shade,offset:(i%3-1)*.84+r()*.36,dz:Math.floor(i/3)*.84+r()*.46,a:r()*P*2,delay:r()*.55})
 }
 const spots=[[.85,30.41],[1,-28.3],[-56,22],[57,8],[110,-21],[-111,-66],[1,100],[113,212],[-336,11],[335,-13],[1,-243],[-2,450],[3,220],[-80,1],[190,0]];
 let selected=-1,phase=-1,cool=new Map();
 ctx.animate((t,dt,camera)=>{
  const {x,z}=camera.position;
  if(selected<0){
   selected=spots.findIndex(([u,v],i)=>(cool.get(i)||0)<t&&Math.hypot(x-u,z-v)<41);
   for(const b of birds)b.body.visible=b.shade.visible=selected!==-1;
   if(selected<0)return
  }
  let [u,v]=spots[selected],Y=ctx.altitude(v,u),d=Math.hypot(x-u,z-v);
  if(d<6.5&&camera.position.y<Y+4&&phase<0){phase=t;audio.sfx('wings')}
  if(d>57||phase>0&&t-phase>8){if(phase>0)cool.set(selected,t+60);phase=-1;selected=-1;for(let b of birds)b.body.visible=b.shade.visible=false;return}
  for(let b of birds){
   const {body,neck,wings,shade,offset,dz,a}=b;
   let h=phase<0?0:Math.max(0,t-phase-b.delay),bump=.5+.5*Math.sin(t*4.4+a);
   let X=u+offset+.17*Math.sin(a+t*.71)+h*(offset*1.72+.43*Math.sin(a)),Z=v+dz+.24*Math.cos(t*.56+a)-h*(4.18+.51*dz);
   let rise=h*(3.28+dz*.73)+.5*Math.sin(h*2.83);
   body.position.set(X,Y+.02+rise,Z);body.rotation.y=h>0?-offset*.22:a+.34*Math.sin(t*.8);body.rotation.x=h>0?.47:0;
   neck.rotation.x=h>0?-.3:-Math.pow(bump,3)*1.44;
   shade.position.set(X,Y+.015,Z);shade.material.opacity=.31*Math.max(0,1-h*1.2);
   for(let j=0;j<2;j++){
    const wing=wings[j],side=j===0?-1:1;
    wing.rotation.order='YZX';
    wing.rotation.y=h>0?0:-side*1.36;wing.rotation.z=side*(h>0?.22+Math.sin(34*t+a)*.86:-.21);
    wing.scale.set(h>0?1:.54,1,h>0?1:.43)
   }
  }
 })
}
