import {seed,paper,texture} from './core.js'
import {faults,altitude,bed,escarpment} from './relief.js'

// The asphalt terminates at the crests. Broken fill, rock beds, fissures and loose
// debris are separate facets with a continuous collision profile.
export function buildFaults(ctx,road){
 const {scene,T}=ctx,r=seed(912430),R=(a,b)=>a+r()*(b-a),PI=Math.PI;
 function add(g,m,shadow=true){
  const o=new T.Mesh(g,m);o.userData.absolute=true;
  o.receiveShadow=true;o.castShadow=shadow;o.matrixAutoUpdate=false;scene.add(o);return o
 }
 const ridgeMat=new T.MeshLambertMaterial({vertexColors:true})
 for(let v=-582;v<582;v+=194)for(let u=-582;u<582;u+=194){
 if(Math.max(Math.abs(u+97),Math.abs(v+97))<415)continue
 const ridge=new T.BufferGeometry(),verts=[],idx=[],colors=[],pts=new Map()
 function ridgePoint(x,z){
  const k=x*2000+z;if(pts.has(k))return pts.get(k)
  const n=verts.length/3,dh=escarpment(z,x),t=R(.68,1.11),c=new T.Color(dh<3?0x67704a:dh>16?0x636257:0x928976)
  verts.push(x,bed(z,x)+dh-(dh<.01?.19:0),z);colors.push(c.r*t,c.g*t,c.b*t);pts.set(k,n);return n
 }
 for(let z=v;z<v+194;z+=2)for(let x=u;x<u+194;x+=2){
  if(Math.max(Math.abs(x+1),Math.abs(z+1))<514)continue
  const i=ridgePoint(x,z),j=ridgePoint(x+2,z),k=ridgePoint(x,z+2),l=ridgePoint(x+2,z+2)
  idx.push(i,k,j,j,k,l)
 }
 ridge.setAttribute('position',new T.Float32BufferAttribute(verts,3));ridge.setAttribute('color',new T.Float32BufferAttribute(colors,3));ridge.setIndex(idx);ridge.computeVertexNormals()
 add(ridge,ridgeMat,false)
 }
 let edge=-1190;
 for(const f of [...faults,{z:735}]){
  const end=f.z-9,y=altitude((end+edge)/2);
  const g=new T.PlaneGeometry(1452,end-edge).rotateX(-PI/2).translate(0,y,(edge+end)/2);
  add(g,road,false);edge=f.z+9
 }
 const p=paper(512),raw=ctx.noise.image.data,data=p.createImageData(512,512);
 for(let i=0;i<512*512;i++){
  const k=i*4,u=i%512,v=i>>9;
  let m=raw[k]*.31+raw[k+1]*.45+raw[k+2]*.24;
  let v0=Math.floor(v+.34*raw[k]+.145*raw[k+1]+.053*raw[k+2]);
  let fissure=Math.min(Math.abs(v0%64-5),Math.abs((v0+u*.06)%47-12));
  let a=182+(m-120)*.68+(raw[k+3]-127)*.34-(fissure<1.6?65:fissure<4?18:0);
  data.data.set([a,a*.982,a*.942,255],k)
 }
 p.putImageData(data,0,0);
 const map=texture(p,6);
 const rock=new T.MeshStandardMaterial({vertexColors:true,roughness:.93,map,bumpMap:map,bumpScale:.071,side:T.DoubleSide,flatShading:true});
 const steel=new T.MeshStandardMaterial({vertexColors:true,roughness:.82,metalness:.28,map:ctx.mat(0xffffff,'rust').map,flatShading:true,side:T.DoubleSide});
 const tone=new T.Color(),up=new T.Vector3(0,1,0);
 const beds=[0x747670,0x6a6b63,0x66675f,0x757570,0x777974,0x343638,0x786f62,0xa59982,0x64594c,0x8c8172,0x5e574c,0x332e2a,0x423e37,0x867c69,0x7d7a6e,0x666660];
 const cube=new T.BoxGeometry().toNonIndexed(),grit=new T.DodecahedronGeometry(1,0),tube=new T.CylinderGeometry(1,1,1,6,1,true).toNonIndexed();
 const q=new T.Quaternion(),m=new T.Matrix4(),point=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),sc=new T.Vector3();
 function batch(){return {p:[],uv:[],rgb:[]}}
 function emit(g){
  if(!g.p.length)return;
  const geo=new T.BufferGeometry();
  for(let [n,v,s] of [['position',g.p,3],['color',g.rgb,3],['uv',g.uv,2]])geo.setAttribute(n,new T.Float32BufferAttribute(v,s));
  geo.computeVertexNormals();add(geo,g.metal?steel:rock)
 }
 function detail(g,geo,X,Y,Z,sx,sy,sz,color){
  m.compose(a.set(X,Y,Z),q,sc.set(sx,sy,sz));
  let pos=geo.attributes.position;const col=tone.set(color).multiplyScalar(R(.74,1.15));
  for(let j=0;j<pos.count;j++){
   point.fromBufferAttribute(pos,j).applyMatrix4(m);
   const {x,y,z}=point;
   g.p.push(x,y,z);g.rgb.push(col.r,col.g,col.b);g.uv.push((x+z*.51)*.65,(y+z*.76)*.58)
  }
 }
 function pipe(g,x,y,z,X,Y,Z,d,color){
  b.set(X-x,Y-y,Z-z);let len=b.length();q.setFromUnitVectors(up,b.normalize());
  detail(g,tube,(x+X)/2,(y+Y)/2,(z+Z)/2,d,len,d,color)
 }
 function turn(yaw,pitch,roll){q.setFromEuler(new T.Euler(pitch,yaw,roll,'YXZ'))}
 for(const f of faults){
  const dir=f.dir,at=(c,j)=>[c.x,c.row[j][1],f.z+dir*c.row[j][0]];
  for(let start=0;start<f.lines.length-1;start+=66){
   const g=batch(),metal=batch();metal.metal=true;
   const near=Math.abs(f.z)<=170&&Math.abs(start-726)<246;
   function triangle(A,B,C,col,v,shade){
    tone.set(col).multiplyScalar(shade);
    for(const pt of (dir>0?[A,B,C]:[A,C,B])){
     let [x,y,z]=pt;
     g.p.push(x,y,z);g.rgb.push(tone.r,tone.g,tone.b);
     g.uv.push((x+.27*z)*.41,(y+z*(v?.13:.84))*.44)
    }
   }
   for(let j=start;j<Math.min(start+66,f.lines.length-1);j++){
    const L=f.lines[j],H=f.lines[j+1],x=L.x;
    const c=(L.u+H.u)*.5;
    for(let k=0;k<16;k++){
     const A=at(L,k),B=at(H,k),C=at(L,k+1),D=at(H,k+1);
     let strata=k>=5&&k<13;
     const color=c>.52?beds[k]:[0x696964,0x77736a,0x887f70,0x82786b,0x7d7a70][(k+j*3)%5];
     let v=R(.79,1.14)*(1+.088*Math.sin(x*.77+k));
     if(c<.67&&(k===5||k===11))v*=.56;
     triangle(A,C,D,color,strata,v);triangle(A,D,B,color,strata,v*R(.87,1.13));
     if(k===5||k===11||k===2&&r()<.36){
      // Skewed split seams, widening and narrowing across adjacent plates.
      let s=R(.045,.275),u=[A[0],A[1]+.008,A[2]],v0=[B[0],B[1]+.008,B[2]];
      let p=[A[0],A[1]+(C[1]-A[1])*s+.009,A[2]+(C[2]-A[2])*s*1.03];
      triangle(u,p,v0,0x272623,false,.61)
     }
    }
    if(Math.abs(x)>520)continue;
    if(c>.77&&r()<(near?.83:.39)){
     const [u,h,v]=at(L,5);
     turn(R(-.3,.3),dir*R(-.26,.24),R(-.18,.18));
     detail(g,cube,u+.38,h-.18,v,.85+r(),R(.16,.33),R(.46,1.18),0x6b6761);
     if(r()<.34)for(let l=0;l<(near?4:2);l++){
       let fx=u+.1+l*.21,fy=h-R(.14,.43),fz=v+dir*R(.85,1.68);
       const y2=fy-R(.13,.72);
       pipe(metal,fx,fy,v-dir*.3,fx+.09,y2,fz,.019,0x974f35);
       pipe(metal,fx+.09,y2,fz,fx+R(-.2,.3),y2-R(.12,.77),fz+dir*.21,.018,0x77412e)
     }
     if(j%19===5||near&&j%17===2){
       const y=h-f.drop*R(.23,.48),z=v+dir*R(1.44,2.38);
       pipe(metal,u,y+.21,v-dir*.65,u+.21,y,z,.218,0x966049);
       pipe(metal,u+.19,y+.02,z-dir*.17,u+.21,y,z,.256,0xc28355);
       pipe(metal,u+.21,y,z,u+.42,y-.47,z+dir*.43,.21,0x955238);
       pipe(g,u+.21,y,z,u+.42,y-.47,z+dir*.43,.189,0x211c18)
     }
    }
    const count=c>.64?(near?6:3):near?3:1;
    for(let l=0;l<count;l++){
     const u=x+r(),d=c>.64?L.row[13][0]+R(.02,3.8):R(-7,7),v=f.z+dir*d;
     let s=c>.64?.059+r()**3*.49:R(.04,.17);
     let h=altitude(v,u);if(Math.abs(h-altitude(v+.22,u))>.64)continue;
     turn(r()*PI,R(-.33,.33),R(-.42,.42));
     detail(g,l%4?cube:grit,u,h+.047*s,v,s*1.41,s*.59,s*.96,[0x868175,0x9b8e79,0x675948,0xa39887][l%4])
    }
    if(c>.86&&j%5===1){
     let [u,y,v]=at(L,10);
     turn(R(-.21,.21),R(-.41,.4),R(-.52,.47));
     detail(g,grit,u,y,v,R(.6,1.79),R(.41,1.1),R(.31,.82),0x817361)
    }
   }
   emit(g);emit(metal)
  }
 }
}
