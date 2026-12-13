import {seed} from './core.js'
export function cover(ctx){
 const {scene,T}=ctx,N=2048,K=N/2048,A=new Uint8Array(N*N);
 const put=(x,z,v)=>{const i=x+z*N;A[i]=Math.max(A[i],v)};
 function top(a,b,c){
  if(Math.max(a.y,b.y,c.y)< -22||Math.min(a.y,b.y,c.y)>135)return;
  const x1=a.x*K+N/2,z1=a.z*K+N/2,dx=(b.x-a.x)*K,dz=(b.z-a.z)*K,ex=(c.x-a.x)*K,ez=(c.z-a.z)*K,D=dx*ez-ex*dz;
  if(Math.abs(D)<.32||Math.abs(D)<.34*Math.max(Math.abs(dx),Math.abs(dz),Math.abs(ex),Math.abs(ez)))return;
  const x0=Math.max(0,Math.floor(x1+Math.min(0,dx,ex))),x2=Math.min(N-1,x1+Math.max(0,dx,ex));
  const z0=Math.max(0,Math.floor(z1+Math.min(0,dz,ez))),z2=Math.min(N-1,z1+Math.max(0,dz,ez));
  for(let z=z0;z<=z2;z++)for(let x=x0;x<=x2;x++){
   const u=((x+.5-x1)*ez-(z+.5-z1)*ex)/D,v=((z+.5-z1)*dx-(x+.5-x1)*dz)/D;
   if(u>=0&&v>=0&&u+v<=1)put(x,z,Math.min(255,Math.round((a.y+30+(b.y-a.y)*u+(c.y-a.y)*v)*1.25)))
  }
 }
 scene.updateMatrixWorld(true);
 let a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
 for(let m of scene.children){
 if(!m.isMesh||m.isInstancedMesh||!m.frustumCulled||m.name.startsWith('Flora/')||m.material.transparent||m.geometry.type==='PlaneGeometry')continue;
 let g=m.geometry,ix=g.index?.array,P=g.attributes.position;
 const get=(q,i)=>q.fromBufferAttribute(P,ix?ix[i]:i).applyMatrix4(m.matrixWorld);
 for(let j=0;j<(ix?.length||P.count);j+=3)top(get(a,j),get(b,j+1),get(c,j+2))
 }
 const heights=new T.DataTexture(A,N,N,T.RedFormat);heights.needsUpdate=true;
 ctx.heightMap.value=heights;
 ctx.coverBlock=(x,z,w,d,y)=>{
 for(let j=Math.round((z-d/2)*K+N/2);j<Math.round((z+d/2)*K+N/2);j++)
 for(let i=Math.round((x-w/2)*K+N/2);i<Math.round((x+w/2)*K+N/2);i++)put(i,j,Math.min(255,Math.round((y+30)*1.25)))
 };
 ctx.roof=(x,z)=>A[Math.floor(x*K+N/2)+Math.floor(z*K+N/2)*N]/1.25-30;
}
export function seasons(ctx,gfx){
 const {scene,T}=ctx,r=seed(129);
 const count=9200,arr=new Float32Array(count*6),aux=new Float32Array(count*4*2);
 for(let i=0;i<count;i++){
 let data=[r(),r(),r(),r()];
 for(let k=0;k<2;k++){arr[i*6+k*3]=k;aux.set(data,i*8+k*4)}
 }
 const geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.BufferAttribute(arr,3));
 geom.setAttribute('params',new T.BufferAttribute(aux,4));
 const U={heights:ctx.heightMap,clock:{value:0},snow:{value:0},night:{value:0},amount:{value:0},eye:{value:gfx.camera.position}};
 const material=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:`
 attribute vec4 params;uniform vec3 eye;uniform float clock,snow,night,amount;
 uniform sampler2D heights;varying float fade;
 void main(){
 float s=params.w;vec3 p=params.xyz*vec3(46.,23.,46.);
 float f=clock*(.73+.54*s);
 p.y-=f*mix(14.,1.24,snow);p.x+=f*mix(2.35,.59,snow)+snow*sin(f*.93+p.z)*.62;p.z+=snow*.6*cos(f*.88+p.x);
 p=mod(p-eye+vec3(23.,5.,23.),vec3(46.,23.,46.))+eye-vec3(23.,5.,23.);
 float h=texture2D(heights,p.xz/2048.+.5).r*204.-30.;
 float d=distance(eye,p);
 fade=amount*step(h+.04,p.y)*smoothstep(.42,1.76,d)*(1.-smoothstep(11.,23.,d))*(.36+.6*s)*mix(.21,.82,snow);
 p+=position.x*mix(vec3(-.052,.32,0.)*(.65+s*.6),vec3(-.009,.022,.005)*(.65+s),snow);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:`
 varying float fade;uniform float night;
 void main(){gl_FragColor=vec4(mix(vec3(.86,.94,1.),vec3(.39,.52,.65),night),fade);}
 `});
 const rain=new T.LineSegments(geom,material);rain.frustumCulled=false;rain.renderOrder=800;scene.add(rain);
 let w=2,level=1,kind=2,shelter=0,mode=1,season=3;
 const conf=[[0,.52,0],[0,.91,1],[0,.66,0],[.54,1,1]];
 const flecks=new T.InstancedMesh(new T.CircleGeometry(1,6),new T.MeshLambertMaterial({side:T.DoubleSide}),160),q=new T.Object3D();
 scene.add(flecks);flecks.frustumCulled=false;
 const seeds=Array.from({length:160},(_,i)=>[r()*25,r()*25,r()*14,.51+r(),r()*6.28]);
 let lastStorm=-1;
 const set=(i,instant=false,j=season)=>{
  season=j;ctx.seasonU.value=j;mode=i;
  w=j===3?2:i===1||j===1&&i===2?1:i===2?3:0;
  if(instant){level=w?1:0;kind=w}
  flecks.visible=j===0||j===2;
  for(let k=0;k<160;k++)flecks.setColorAt(k,new T.Color(j===0?[0xffdac7,0xf5c1be,0xffeee6][k%3]:[0xad5227,0xbb822e,0x793621][k%3]));
  flecks.instanceColor.needsUpdate=true
 };
 ctx.animate((t,dt,camera)=>{
  if(kind!==w&&level>.001)level=Math.max(0,level-dt*1.35);
  else {kind=w;level=w?Math.min(1,level+dt*.78):0}
  const hour=ctx.hour||0,night=hour===2,white=kind===2?level*conf[season][mode]:0,shower=kind===1?level*conf[season][mode]:0,fog=kind===3?level*1.67:shower+white*(mode===2?1.38:.72);
  if(season===1&&mode===2&&t-lastStorm>21){lastStorm=t;ctx.thunderAt=t+1.6}
  const flash=season===1&&mode===2?Math.max(0,1-(t-lastStorm)*3.2):0;
  ctx.clock=t;
  if(flecks.visible){
   for(let j=0;j<seeds.length;j++){
    let [a,b,c,k,l]=seeds[j],v=t*k,px=a+v*.78+.51*Math.sin(v*.7+l),pz=b+Math.sin(v*.69+l)*.9;
    px+=Math.round((camera.position.x-px)/25)*25;pz+=Math.round((camera.position.z-pz)/25)*25;
    let yy=c-v*.69;yy+=14*Math.round((camera.position.y+4-yy)/14);
    const f=yy<ctx.roof(px,pz)+.12||yy<ctx.altitude(pz,px)?0:(season===0?.025:.063)*k;
    q.position.set(px,yy,pz);q.rotation.set(v*1.76,l+v,1.3*Math.cos(v));q.scale.set(f,f*.61,f);q.updateMatrix();flecks.setMatrixAt(j,q.matrix)
   }flecks.instanceMatrix.needsUpdate=true
  }
  ctx.weatherState.value.set(white,shower);
  const {x,y,z}=camera.position;
  let ceil=0;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(ctx.roof(x+i*.61,z+j*.61)>y+.15)ceil++;
  shelter+=(ceil/9-shelter)*(1-Math.exp(-dt*5.2));
  ctx.climate={shower,white,shelter};
  U.clock.value=t;U.night.value=+night;U.amount.value=kind===2?level*[0,.65,1.44][mode]:shower;U.snow.value=+(kind===2);
  rain.visible=U.amount.value>.005;
  gfx.sun.intensity=[3.77,3.98,.66][hour]*(1-shower*.87-white*.73-(kind===3?.61*level:0)+flash*2);
  gfx.hemi.intensity=[1.46,1.1,.53][hour]*(1-shower*.16+white*.17+flash);
  scene.fog.color.set([0xa8c1c6,0xdf9a71,0x273f50][hour]).lerp(new T.Color([0x72838a,0x95877d,0x1d303f][hour]),shower).lerp(new T.Color([0xc3cdd0,0xc0ad9c,0x485e71][hour]),white);
  if(kind===3)scene.fog.color.lerp(new T.Color([0xbbc5c6,0xc0a086,0x424e5b][hour]),level*.81);
  const outlook=Math.min(1,Math.max(0,(camera.position.y-38)/128));
  scene.fog.density=([.00645,.0081,.0102][hour]+fog*.0068)*(1-outlook)+(.00082+fog*.00042)*outlook;
 });
 return {set}
}
