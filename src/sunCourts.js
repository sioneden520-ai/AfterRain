import {seed,paper,texture} from './core.js'
import {leaf} from './writing.js'
export function sunCourts(ctx){
 const {T,box,rod,mat,block,scene}=ctx,R=seed(41676),{sin,cos,PI}=Math
 const iron=mat(0x664a39,'rust'),chalk=mat(0xb9ae8c,'concrete'),green=mat(0x317269,'rust'),dark=mat(0x446066,'glass'),bronze=mat(0xc8ab76,'rust')
 // Enamel chipped along the roll-formed grooves. Each slat has a curved return.
 let c=paper(1536,1024)
 c.fillStyle='#538d7e';c.fillRect(0,0,1536,1024)
 for(let j=0;j<800;j++){
  const x=R()*1536,y=R()*1024,d=4+R()**3*155
  const g=c.createRadialGradient(x,y,0,x,y,d);g.addColorStop(0,R()>.4?'#153b3527':'#eff3c92f');g.addColorStop(1,'#76857100');c.fillStyle=g;c.fillRect(x-d,y-d,d*2,d*2)
 }
 for(let j=0;j<92000;j++){
  let x=R()*1536,y=R()*1024
  c.fillStyle=R()<.52?'#0c211f32':'#edebc832';c.fillRect(x,y,R()*4+.3,R()**12*23+1)
 }
 for(let j=0;j<95;j++){
  const x=R()*1536,y=1024*(1-R()**3),L=6+R()*49
  for(let k=0;k<65;k++){
   let t=R();c.fillStyle=R()<.7?'#783719ad':'#ae623b89';c.fillRect(x+t*L,y+sin(t*6)*2+R()**3*9,1+R()*4,1+R()**7*39)
  }
 }
 c.strokeStyle='#e2d9a149';c.lineWidth=4;c.beginPath();c.arc(557,433,192,0,2*PI);c.stroke()
 c.fillStyle='#e8e0b362';c.font='bold 104px SimSun';c.fillText('青 禾',427,448);c.font='bold 26px Georgia';c.fillText('BICYCLE   /   1986',433,514)
 const map=texture(c,8),m=new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.061,roughness:.65,metalness:.18})
 const vertices=[],uv=[],ix=[],N=28
 for(let j=0;j<N;j++){
  const base=vertices.length/3
  for(let [k,d]of [[0,0],[.09,.027],[.18,.031],[.25,.01],[.83,.003],[1,0]]){
   const h=(j+k)/N
   for(let a of [1,0]){
    vertices.push(22.36+a*5.21,.19+h*3.1,13.593-d+sin(j*.73)*.003)
    uv.push(1-a,h)
   }
  }
  for(let n=0;n<10;n+=2){const a=base+n;ix.push(a,a+1,a+2,a+1,a+3,a+2)}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 let shutter=new T.Mesh(g,m);shutter.name='青禾 / 搪瓷卷门';shutter.receiveShadow=true;scene.add(shutter)
 box(24.965,1.732,13.722,5.24,3.148,.201,iron);block(24.965,13.714,5.31,.328,.16,3.34)
 for(let x of [22.29,27.64]){
  box(x,1.835,13.66,.25,3.35,.42,green)
  box(x,1.835,13.434,.063,3.35,.041,bronze)
  for(let j=0;j<12;j++)rod(x, .36+j*.26,13.415,x,.36+j*.26,13.392,.015,iron,6)
 }
 box(24.96,3.438,13.547,5.72,.427,.58,green)
 box(24.96,3.257,13.194,5.91,.132,.784,iron)
 box(24.96,.21,13.54,5.22,.099,.108,green)
 for(let x of [23.07,26.8]){
  rod(x-.1,.417,13.494,x+.1,.417,13.494,.016,bronze)
  for(let q of [-1,1])rod(x+q*.1,.417,13.494,x+q*.1,.417,13.602,.015,iron)
 }
 box(24.96,3.847,13.192,5.46,.651,.133,ctx.sign('青 禾 车 行     ·     修 理   配 件',5.46,.65,'#355d50','#cbbf8d'),PI)
 leaf(ctx,26.91,1.528,13.533,PI,['青禾巷','车已经修好','2026.06.14　16:30','青禾车行 · 老许','后轮补好了。钱下回一起算。\n\n车我靠门口了，钥匙藏在车座底下。你那盆牵牛花也浇过了。'],.345)
 for(let j=0;j<8;j++){
  const x=21.5+j
  box(x,.17,11.156,.985,.029,.354,dark)
  for(let t=0;t<14;t++)box(x-.46+t*.07,.193,11.156,.037,.026,.338,iron)
 }
 // Slip of sun between the shade of the viaduct and the arcade.
 const pool=new T.SpotLight(0xffdf9c,0,10,.63,.79,2);pool.position.set(22.51,5.28,9.78);pool.target.position.set(25.28,.88,13.1);scene.add(pool,pool.target)
 // Folded blades and heart-shaped leaves; all vertices are in metres.
 let p=[],rgb=[],idx=[],weights=[],color=new T.Color()
 function point(x,y,z,shade,light,weight){
  let j=p.length/3;p.push(x,y,z);color.set(shade);rgb.push(color.r*light,color.g*light,color.b*light);weights.push(weight);return j
 }
 function blade(x,y,z,a,h,w,d,tone,k=1){
  let dx=cos(a),dz=sin(a),ox=-dz*w,oz=dx*w
  let i=point(x-ox,y,z-oz,tone,.28,0)
  point(x+ox,y,z+oz,tone,.34,0)
  point(x+dx*d*.27-ox*.7,y+h*.63,z+dz*d*.27-oz*.7,tone,.75,h*.4*k)
  point(x+dx*d*.27+ox*.7,y+h*.63,z+dz*d*.27+oz*.7,tone,.98,h*.4*k)
  point(x+dx*d,y+h,z+dz*d,tone,1.29,h*k)
  idx.push(i,i+1,i+2,i+1,i+3,i+2,i+2,i+3,i+4)
 }
 function heart(x,y,z,w,a,tone){
  const u=cos(a),v=sin(a),center=point(x,y,z-w*.36,tone,1.38,.03)
  const shape=[[0,.48],[.46,.79],[.87,.42],[.83,-.13],[0,-1.23],[-.83,-.13],[-.87,.42],[-.46,.79]]
  shape.forEach(([s,t],j)=>{point(x+(s*u-t*v)*w,y+(t*u+s*v)*w,z+w*(R()-.48)*.24,tone,j<4?.98:.56,.07);idx.push(center,center+j+1,center+1+(j+1)%8)})
 }
 const palette=[0x658032,0x939e40,0x3f712e,0x759942,0x566d26,0x97ad54]
 for(let j=0;j<19;j++){
  const left=j<6,right=j>14,base=left?22.29+R()*.38:right?27.52+R()*.28:22.64+R()*4.87
  const h=left||right?3.13: .36+2.06*R()**2
  let prev=[base,3.34,13.135],count=Math.floor(12*h)
  for(let i=1;i<=count;i++){
   let t=i/count,x=base+.128*sin(j+7*t)+.18*sin(j*6+t*3),y=3.34-h*t,z=13.12+.234*t+.05*cos(t*6+j)
   rod(...prev,x,y,z,.009,green,5);prev=[x,y,z]
   heart(x+(i%2?.067:-.067),y,z,.047+R()*.086,(i%2?.7:-.7)+R()-.5,palette[R()*6|0])
  }
 }
 for(let j=0;j<105;j++){
  let t=R()*6.28,rad=.295+.057*R()
  heart(24.89+rad*cos(t),.487+rad*sin(t),12.951+R()*.06,.023+R()*.04,t,palette[R()*6|0])
 }
 for(let j=0;j<88;j++){
  const t=R();heart(24.57-t*.69+.045*sin(t*34),.96+.054*cos(t*38),12.98+R()*.054,.048,t*12,palette[R()*6|0])
 }
 for(let j=0;j<1600;j++){
  let x=21.73+6.6*R(),z=11.46+R()*1.97
  let size=(.08+.39*R()**2)*(z<12.15?.64:1)*(x>23.26&&x<25.38?.5:1)
  if(j%8===0){x=22+R()*6;z=9.31+R()*1.52;size*=.61}
  for(let t=0;t<6;t++)blade(x,.163,z,6.28*R(),size*(.32+.77*R()),.004+R()*.009,size*.58*R(),[0xbbab54,0x78782c,0x9ca343,0x627b30,0x99a556][t%5])
  if(j%21===0){
   const h=size+.233,x0=x+.062,color=j%3?0xffba24:0xfff3cf
   blade(x,.164,z,0,h,.005,.062,0x879a3e)
   for(let k=0;k<7;k++)blade(x0,.164+h,z,k*.899,.012+R()*.028,.011,.043,color,.001)
  }
 }
 for(let j=0;j<82;j++){
  const x=(j%2?25.56:22.09)+R()*1.74,z=11.64+R()*1.46,h=.31+R()**2*.65,a=R()*6.28
  blade(x,.159,z,a,h,.005,.082,0xaf9e51)
  for(let k=0;k<19;k++)blade(x+.082*cos(a)+k*.002,.16+h+.009*k,z+.082*sin(a),k*2.39,.06,.008,.024,k%2?0xedd592:0xd9bf78,.13)
 }
 for(let j=0;j<3900;j++){
  const x=21.76+6.53*R(),z=11.54+1.92*R(),d=Math.min(.99,Math.max(0,(z-11.4)*.69))
  const h=.033+.128*R()*d
  for(let l=0;l<3;l++)blade(x,.159,z,6.28*R(),h,.013+R()*.017,h*R(),palette[R()*6|0])
 }
 for(let i=0;i<130;i++){
  const x=21.72+6.53*R(),z=11.38+1.89*R()
  box(x,.17,z,.048+.14*R(),.012+.022*R(),.06,i%3?iron:chalk,PI*R(),R()*.21,R()*.23)
 }
 const lawn=new T.BufferGeometry()
 for(let [name,v,n] of [['position',p,3],['color',rgb,3],['sway',weights,1]])lawn.setAttribute(name,new T.Float32BufferAttribute(v,n))
 lawn.setIndex(idx);lawn.computeVertexNormals()
 const plant=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const timer={value:0}
 plant.onBeforeCompile=s=>{
  s.uniforms.sTime=timer;s.uniforms.sMonth=ctx.seasonU
  s.vertexShader='uniform float sTime;attribute float sway;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=sway*.078*sin(position.z*1.6+position.x*2.6+sTime*1.63);')
  s.fragmentShader='uniform float sMonth;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(sMonth>2.5) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.39,.35,.27),.72);else if(sMonth>1.5)diffuseColor.rgb*=vec3(1.34,.66,.5);')
 }
 const garden=new T.Mesh(lawn,plant);garden.receiveShadow=garden.castShadow=true;garden.name='青禾 / 种穗';scene.add(garden)
 // Small, separately culled tufts around the remaining shopfronts.
 const clumps=[]
 for(let k=0;k<5;k++){
  p=[];rgb=[];idx=[];weights=[]
  for(let j=0;j<162;j++){
   let x=(R()-.5)*3.94,z=(R()-.5)*.81,h=(.09+.38*R()**2)*(.55+.35*Math.cos(x*3+k))
   for(let l=0;l<4;l++)blade(x,0,z,6.28*R(),h*(.58+R()*.56),.009+.009*R(),h*.63,palette[R()*6|0])
   if(j%13===0){
    blade(x,0,z,0,h+.179,.005,.044,0x71812d)
    for(let i=0;i<6;i++)blade(x+.044,h+.179,z,i*1.047,.017,.013,.043,k%2?0xf9bd40:0xf9edc3,0)
   }
  }
  const geo=new T.BufferGeometry()
  for(let [key,data,size] of [['position',p,3],['color',rgb,3],['sway',weights,1]])geo.setAttribute(key,new T.Float32BufferAttribute(data,size))
  geo.setIndex(idx);geo.computeVertexNormals();clumps.push(geo)
 }
 for(let {x,z}of ctx.upperLots)for(let s of [-1,1]){
  const u=x+s*15.46,v=z+R()*15-7.5
  const o=new T.Mesh(clumps[R()*5|0],plant);o.rotation.y=PI/2;o.position.set(u,.16,v);o.receiveShadow=true;o.name='野花 / 檐下';scene.add(o)
 }
 ctx.animate((t,dt,camera)=>{
  timer.value=t;const d=Math.hypot(camera.position.x-25,camera.position.z-13,camera.position.y-2)
  garden.visible=d<48;pool.intensity=Math.max(0,Math.min(1,(26-d)/8))*[106,62,0][ctx.hour||0]*(1-.93*ctx.weatherState.value.y-.84*ctx.weatherState.value.x)
 })
}
