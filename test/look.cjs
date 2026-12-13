module.exports=({scene,T,ctx,camera,person})=>{
 const fs=require('fs');const view=process.argv[2]||'roof';
 console.log('boards',ctx.roofAds);console.log('pier',ctx.blocks.filter(b=>b.w===2.46&&b.d===2.46).map(b=>[b.x,b.z]));for(let z=140;z<490;z+=4)for(let x=103;x<=121;x++)if(ctx.roof(x,z)>49)console.log('conflict',x,z,ctx.roof(x,z));const [x,z,y,yaw,pitch]=({shrine:[-453,364,0,-Math.PI*.5,.12],shrine2:[-472,369,.16,.15,.14],drydock:[-306,452,0,Math.PI,.16],drydock2:[-302,484,.16,-.35,.22],capplaza:[18,248,125.13-ctx.altitude(248,18),0,.08],capfountain:[-152,250,125.13-ctx.altitude(250,-152),0,.08],capfacade:[-252,126,125.13-ctx.altitude(126,-252),-1.1,.28],cinema:[-420,428,.16,0,.16],cinema2:[-420,441,0,0,.14],clocktower:[-364,218,0,0,.28],cloister:[-361,206,.16,-.18,.24],market:[-196,274,0,0,.14],pavilion:[-196,261,.16,-.22,.12],depot:[-362,276,0,-.1,.22],tram:[-367.4,264,.16,-.04,.08],archview:[-308,49,.16,0,.14],homeview:[-245,-255.6,3.76,-1.7,-.14],giant:[-219,103,125.13-ctx.altitude(103,-219),0,.26],parl:[-79,-162,125.13-ctx.altitude(-162,-79),0,.13],capital:[-150,330,265,0,-.55],war:[253,82,125.13-ctx.altitude(82,253),-.14,-.05],down:[65,-770,149.13-ctx.altitude(-770,65),1.57,-1.15],freight:[193,-850.62,149.13-ctx.altitude(-850,193),Math.PI,-.95],quay:[-152,-815,0,Math.PI,.1],northpit:[0,-158,-84-ctx.altitude(-158,0),0,.06],metro:[0,-14,-66,0,.1],city17:[0,-66,-84,0,.1],atrium:[-336,-393,0,0,.23],club:[-336,-384,0,-.96,.14],home6:[-353,-389,0,0,.15],gate:[56,-537,81.93,0,.187],canopy:[57,-573,81.93,0,.18],vista:[110,-900,180,3.03,-.52],upper:[-331,-9,125.13,Math.PI,-.06],aerial:[-297,-41,160,-2.46,-.57],empty:[-270,0,69.13,1.57,-.09],rack:[-98.16,-60.04,27.72,0,-.119],sun:[26.63,10.23,.16,-2.62,-.146],garden:[23.72,10,.16,2.52,-.122],garden2:[10.4,21.5,.16,.98,-.119],streetup:[3,10,0,1.04,.55],out:[32.9,13,8.93,2.13,.14],door:[5,40,0,1.08,.23],corner:[10.57,25,.16,2.44,.115],sales:[18.5,23,.235,-2.36,.1],inside:[19,31,.235,2.1,-.12],facade:[9,17,0,1.3,.12],back:[18,15,.235,.32,-.06],arcade:[-19,-12,0,-.96,.14],west4:[-64,-53.3,27.72,-1.23,.12],east4:[-7,-53.6,27.72,1.26,.15],gallery:[-55,0,36.96,1.64,.01],tiles:[-253.61,-253.41,.16,0,-.624],board:[-257.41,-244.89,.16,0,-.05],roof:[81,-68.49,237.13,Math.PI,-.655],nw:[70,-92,237.13,-1.23,-.52],west:[69.5,-84,237.13,-1.8,-.81],street:[2,46,0,-.065,.073],fault:[14,64,0,0,.03],steps:[-4.6,20,3.98,0,.48],sign:[2,46,0,-.33,.25]})[view];
 camera.far=1570;camera.fov=66;camera.aspect=16/9;camera.updateProjectionMatrix();person.set(x,z,['gate','canopy','club','home6','atrium'].includes(view)?125.13-ctx.altitude(z,x):y,yaw,pitch);
 for(const cb of ctx.cbs)cb(3,.03,camera);camera.updateMatrixWorld();scene.updateMatrixWorld(true);
 let VP=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse),fr=new T.Frustum().setFromProjectionMatrix(VP);
 if(process.env.STATS){
 for(let loc of [[81,-68.49,237.13,Math.PI,-.655],[2,46,0,-.065,.073],[-331,-9,125.13,Math.PI,-.06],[56,-560,81.93,0,0]]){
 person.set(...loc);for(let cb of ctx.cbs)cb(5,.03,camera);camera.updateMatrixWorld();scene.updateMatrixWorld(true)
 fr.setFromProjectionMatrix(VP.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 let obj={}
 scene.traverseVisible(m=>{if(!m.isMesh||!fr.intersectsObject(m))return
 const id=m.userData.civil?'core':m.isInstancedMesh?'inst':m.name.split('/')[0]||m.material.type
 const stat=obj[id]??=[0,0];stat[0]++;stat[1]+=(m.geometry.index?.count||m.geometry.attributes.position.count)/3*(m.count||1)})
 console.log('VIEW',loc[0],JSON.stringify(Object.values(obj).reduce(([a,b],[c,d])=>[a+c,b+d],[0,0])),JSON.stringify(Object.entries(obj).sort((a,b)=>b[1][1]-a[1][1]).slice(0,7)))
 }return}
 const fd=fs.openSync('test/scene.bin','w');fs.writeSync(fd,Buffer.from(new Float32Array([...VP.elements,...camera.position.toArray()]).buffer));
 const v=new T.Vector3(),c=new T.Color(),out=new Float32Array(6*300000);
 let t=0,batches=0;const tmp=new T.Color();
 function flush(){fs.writeSync(fd,Buffer.from(out.buffer,0,t*4));t=0}
 scene.traverseVisible(m=>{
 if(!m.isMesh||m.isInstancedMesh||!m.frustumCulled||!fr.intersectsObject(m)||m.material.transparent)return;
 const M=m.material,g=m.geometry,ix=g.index?.array,P=g.attributes.position,C=g.attributes.color,L=ix?ix.length:P.count;
 const base=M.color?.clone()||new T.Color(0x919999);
 if(m.name.startsWith('Flora/1'))base.set(0x546749);
 else if(m.name.startsWith('Flora/0'))base.set(0x685746);
 else if(m.name.startsWith('Changqing'))base.set(0x695e56);
 else if(g.type==='PlaneGeometry'&&P.count===4&&m.userData.absolute)base.set(0x606465);
 else if(g.type==='BoxGeometry'&&m.position.y<50&&g.parameters.width===38)base.set(0x808179);
 else if(M.map&&!M.vertexColors)base.multiplyScalar(.47);
 for(let i=0;i<L;i++){
  const j=ix?ix[i]:i;v.fromBufferAttribute(P,j).applyMatrix4(m.matrixWorld);
  c.copy(base);if(C&&M.vertexColors)c.multiplyScalar(.87).multiply(tmp.fromBufferAttribute(C,j));
  if(m.name==='North Court / 136'){const uv=g.attributes.uv,id=Math.floor(uv.getX(j)*8)+8*Math.floor((1-uv.getY(j))*8);c.setHex(id===34?0x1b5b51:id===35?0xffebb2:[0xc82b29,0x35418a,0x24904d,0xc0ad76][Math.floor(id/9)])}out[t++]=v.x;out[t++]=v.y;out[t++]=v.z;out[t++]=c.r;out[t++]=c.g;out[t++]=c.b;
  if(t===out.length)flush()
 }batches++
 });flush();fs.closeSync(fd);console.log('batches',batches)
}















