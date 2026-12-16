import {seed,paper,texture} from './core.js'
import {pavement} from './nature.js'
import {ruptured} from './relief.js'
export function groundcover(ctx){
 const {scene,T,animate}=ctx,r=seed(177286),range=(a,b)=>a+(b-a)*r(),TAU=2*Math.PI;
 // A translucent leaf with a central crease, lateral veins and flecked edges.
 let p=paper(256,512);
 const g=p.createLinearGradient(0,0,256,0);
 ['#777f46','#a1b860','#bdcb74','#839944','#d2db97','#b9ce82','#819346','#b3c062','#91a356'].forEach((col,i)=>g.addColorStop([0,.27,.39,.486,.499,.51,.56,.81,1][i],col));
 p.fillStyle=g;p.fillRect(0,0,256,512);
 for(let i=0;i<22;i++)for(let d of [-1,1]){
 let y=i*27+range(-8,8);
 p.lineWidth=range(.5,2);p.strokeStyle='#e7e7ab68';p.beginPath();p.moveTo(128,y);p.bezierCurveTo(128+d*28,y-32,128+d*87,y-31,128+d*132,y-range(57,122));p.stroke();
 }
 for(let i=0;i<13813;i++){
 p.fillStyle=r()<.45?'#1f3b1250':'#e6f4a739';p.fillRect(r()*256,r()*512,r()*3,r()*4)
 }
 const map=texture(p,4);let time={value:0};
 const leafMat=new T.MeshLambertMaterial({map,side:T.DoubleSide,vertexColors:true});
 leafMat.onBeforeCompile=sh=>{
   sh.uniforms.wt=time;
   sh.vertexShader='uniform float wt;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     vec3 core=instanceMatrix[3].xyz;
     float f=sin(dot(core.xz,vec2(.65,1.27))-wt*1.94);
     float residual=sin(position.y*9.+core.z*2.7+wt*3.481);
     transformed.xz+=position.y*(f*.043+residual*.012)*vec2(.7,.44);
     float fade=smoothstep(29.,41.,distance(core,cameraPosition));
     transformed*=1.-fade;
   `);
   sh.fragmentShader=sh.fragmentShader.replace('#include <lights_lambert_pars_fragment>',T.ShaderChunk.lights_lambert_pars_fragment.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );','float dotNL = .19+.7*abs(dot(geometryNormal,directLight.direction));'))
 };
 function plant(style){
   let pos=[],uv=[],idx=[],col=[];
   let blades=style===0?19:style===1?10:17;
   for(let b=0;b<blades;b++){
    let step=style===0?4:6,u=b/blades,a=b*2.399+range(-.28,.28),dx=Math.sin(a),dz=Math.cos(a),s=range(.74,1.41);
    let lift=style===0?range(.17,.48):range(.2,.52),h=lift*s*(1-u*.31),w=(style===0?.009:style===1?.061:.027)*s,span=(style===0?.17:.31)*s*(.22+u);
    let ox=range(-.098,.098),oz=range(-.098,.098),twist=range(-.74,.83),base=pos.length/3,shade=range(.49,1.08);
    for(let j=0;j<=step;j++){
      let t=j/step,ct=Math.cos(t*twist),st=Math.sin(t*twist);
      let radius=span*t*(.46+.54*t),width=w*(j===step?.01:style===0?1.-t*.57:Math.max(.09,Math.sin(t**1.19*Math.PI)**.72));
      let height=h*(t+.25*Math.sin(t*3)-u*.64*t*t*t);
      for(let k=-1;k<=1;k++){
       let v=k*width;
       pos.push(ox+radius*dx+dz*v*ct,height+v*st+Math.abs(v)*.36-.012,oz+radius*dz-dx*v*ct);
       uv.push(.5+.5*k,t);
       let lum=shade*(.086+.78*t**.85)*(k===0?.83:1);
       col.push(lum*(style===2?.73:.98),lum,lum*.86);
      }
      if(j<step)for(let k=0;k<2;k++){
        let q=base+j*3+k;idx.push(q,q+3,q+1,q+3,q+4,q+1)
      }
    }
   }
   let geo=new T.BufferGeometry();
   for(let [k,d,size]of [['position',pos,3],['uv',uv,2],['color',col,3]])geo.setAttribute(k,new T.Float32BufferAttribute(d,size));
   geo.setIndex(idx);geo.computeVertexNormals();return geo
 }
 const shadows=[];const cells=new Map(),types=[plant(0),plant(1),plant(2)];
 function place(x,z,size,type){
  if(ruptured(z,9.4)||Math.hypot(x-.37,z-41.94)<1.9||Math.hypot(x-28,z-84)<10.3)return;
  if(type===1)size*=.76;if(type===0)size*=.81;
  shadows.push([x,z,.57*size]);
  let y=pavement(x,z),key=Math.floor(x/27)*1000+Math.floor(z/27);
  if(!cells.has(key))cells.set(key,{x:(Math.floor(x/27)+.5)*27,z:(Math.floor(z/27)+.5)*27,plants:[[],[],[]]});
  cells.get(key).plants[type].push([x,y,z,TAU*r(),size])
 }
 for(let [x,z,radius]of ctx.clumps){
  if(radius<1)continue;const far=Math.max(Math.abs(x),Math.abs(z))>167;if(far&&r()>.42)continue;
  const type=r()<.58?0:r()<.55?1:2;
  for(let k=0;k<(far?3:5);k++){
    let d=range(.24,.84)*radius,a=TAU*r();
    let u=x+Math.sin(a)*d,v=z+Math.cos(a)*d;
    if(ctx.occupied(u,v,.12))continue;
    if(Math.hypot(u-2,v-46)<2||(u>2&&u<5&&v>32&&v<42))continue;
    place(u,v,range(.43,1.34),type)
  }
 }
 for(let i=0;i<410;i++){
   let x=(r()<.52?-1:1)*range(4.2,9.1),z=range(-5,47);
   if(x<0&&Math.abs(z-28)<1.9||ctx.occupied(x,z,.1))continue;
   place(x,z,.42+r()*.84,i%3);
 }
 for(let entry of shadows)ctx.clumps.push(entry); const clusters=[],m=new T.Object3D(),c=new T.Color();
 for(let cell of cells.values())for(let j=0;j<3;j++){
   let positions=cell.plants[j];if(!positions.length)continue;
   let mesh=new T.InstancedMesh(types[j],leafMat,positions.length);
   for(let [k,[x,y,z,a,s]] of positions.entries()){
     m.position.set(x,y+.008,z);m.rotation.y=a;m.scale.set(s*range(.75,1.3),s,s);m.updateMatrix();mesh.setMatrixAt(k,m.matrix);
     mesh.setColorAt(k,c.setRGB(range(.41,.9),range(.51,.91),range(.56,1.09)))
   }
   mesh.userData.windCluster=true;mesh.receiveShadow=true;mesh.castShadow=true;scene.add(mesh);clusters.push({mesh,x:cell.x,z:cell.z});
 }
 animate((t,dt,camera)=>{
  time.value=t;
  for(let a of clusters)a.mesh.visible=(camera.position.x-a.x)**2+(camera.position.z-a.z)**2<59*59;
 })
}
