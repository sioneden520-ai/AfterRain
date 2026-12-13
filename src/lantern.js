import {paper,texture} from './core.js'
export function lantern(ctx,raw){
 const {T,box,rod,block,mat,sign,scene}=ctx;
 const state={stage:0,guide:false,on:false,...raw},half=Math.PI*.5;
 const cabinet={x:-4.16,z:32.3,y:0},cell={x:17.2,z:36.55,y:.235};
 const black=mat(0x282e2e,'concrete'),old=mat(0xb5905d,'rust'),red=mat(0x9e442a,'concrete'),iron=mat(0x65746f,'concrete'),chalk=mat(0xdac6a0,'concrete');
 const p=paper(192),r=p.createRadialGradient(96,96,0,96,96,96);
 for(let [f,c]of [[0,'#fffff8'],[.11,'#ffecb486'],[.31,'#ffbb6037'],[.56,'#ffa94e17'],[1,'#e5893700']])r.addColorStop(f,c);
 p.fillStyle=r;p.fillRect(0,0,192,192);
 const tex=texture(p,1);
 function glow(x,y,z,d){
 const g=new T.Sprite(new T.SpriteMaterial({map:tex,depthWrite:false,transparent:true,blending:T.AdditiveBlending}));
 g.position.set(x,y,z);g.scale.setScalar(d);scene.add(g);return g
 }
 const lightMat=new T.MeshBasicMaterial({color:new T.Color(3,1.52,.46)});
 function mesh(g,m,x,y,z){let obj=new T.Mesh(g,m);obj.position.set(x,y,z);scene.add(obj);return obj}
 const lamp=(x,y,z)=>mesh(new T.SphereGeometry(.044,14,9),lightMat,x,y,z);
 const {x,z}=cabinet;
 block(x,z,1.03,.72,0,1.66);box(x,.17,z,1.12,.34,.86,iron);
 box(x,.88,z,.94,1.26,.62,iron);box(x,1.54,z,1.08,.12,.76,black);
 for(let k of [-1,1]){
 const u=x+k*.405;box(u,.84,z+.318,.058,1.15,.048,old);
 rod(u,.31,z-.323,u,1.47,z-.323,.032,old,8);
 for(let j=0;j<4;j++)box(u,.43+j*.28,z+.348,.084,.031,.023,black)
 }
 for(let j=0;j<7;j++)box(x,.422+j*.044,z+.317,.61,.022,.035,black);
 box(x,1.323,z+.336,.708,.161,.035,sign('长 青 路    /    07',.708,.161,'#162a28','#f7dc9f'));
 box(x,1,z+.327,.64,.328,.04,black);
 for(let j=0;j<6;j++){
 const u=x-.255+j*.103;box(u,1.009,z+.354,.071,.213,.069,chalk);box(u,1.03,z+.399,.056,.076,.035,j===0?red:iron,0,-.4)
 }
 rod(x,1.58,z,x,1.7,z,.067,black);
 let pilot=lamp(x,1.698,z),symbol=glow(x,1.702,z,.57);
 const cx=cell.x,cz=cell.z,b=cell.y;
 box(cx,b+.305,cz,1.08,.61,.677,black);
 block(cx,cz,1.09,.7,b,b+.62);
 for(let j=0;j<3;j++)box(cx,b+.129+j*.158,cz,.57,.137,.714,iron);
 for(let k of [-1,1]){
 box(cx+k*.475,b+.336,cz,.072,.647,.729,old);
 box(cx,b+.36,cz+k*.369,.426,.11,.015,sign('机 动 电 源',.426,.11,'#4e4734','#f8eaca'),k<0?Math.PI:0)
 }
 box(cx,b+.61,cz,1.09,.05,.704,old);
 const pack=new T.Group();scene.add(pack);pack.position.set(cx,b+.65,cz);
 function add(w,h,d,x,y,z,m){let q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(x,y,z);pack.add(q);q.castShadow=true}
 add(.38,.245,.224,0,.123,0,iron);add(.39,.051,.23,0,.24,0,black);
 for(let k of [-1,1]){
 add(.045,.065,.044,.142*k,.286,.067,k<0?red:old);
 add(.022,.094,.035,.086*k,.308,0,black)
 }
 add(.192,.024,.035,0,.351,0,black);add(.213,.098,.006,0,.139,.114,sign('临 川   07',.213,.098,'#71502d','#efdfbf'));
 const marker=glow(cx,b+1.12,cz,.54);
 const lights=[],signals=[];
 for(let [u,h,v,a]of ctx.streetLights){
  const m=mesh(new T.BoxGeometry(.317,.039,.61),lightMat,u,h,v);m.rotation.y=a;
  const g=glow(u,h-.065,v,3.8);
  const shaft=mesh(new T.CylinderGeometry(.13,3.92,h,24,1,true),new T.ShaderMaterial({
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
   uniforms:{f:{value:0}},vertexShader:'varying vec3 wp;varying float h;varying vec3 n;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;n=normal;h=uv.y;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',
   fragmentShader:'varying vec3 wp;varying float h;varying vec3 n;uniform float f;void main(){float v=abs(dot(normalize(cameraPosition-wp),n));gl_FragColor=vec4(1.,.51,.19,f*v*(.05+.22*h*h*h)*smoothstep(0.,.26,h));}'
  }),u,h/2,v);
  lights.push({u,h,v,m,g,shaft,delay:Math.abs(v-z)*.026})
 }
 for(let [u,h,v,a]of ctx.crossings){
 const signal=mesh(new T.CircleGeometry(.144,24),new T.MeshBasicMaterial({color:new T.Color(3.2,.64,.065)}),u,h-.017,v);signal.rotation.y=a;
 signals.push([signal,glow(u,h-.017,v,1.41)])
 }
 const pool=Array.from({length:3},()=>{let light=new T.PointLight(0xffc383,0,14.4,1.68);scene.add(light);return light});
 const small=new T.PointLight(0xffac4c,0,4.2,1.6);small.position.set(x,1.77,z+.3);scene.add(small);
 let was=state.on,elapsed=was?20:0;
 ctx.animate((t,dt,camera)=>{
  let awake=state.stage===3&&state.on;
  if(awake!==was){was=awake;elapsed=0}
  elapsed+=dt;
  const c=camera.position;
  pilot.visible=symbol.visible=awake||state.stage<3;
  symbol.material.opacity=awake?.78:.29+.21*Math.sin(t*2.35);
  small.intensity=awake?2.45:.36*symbol.material.opacity;
  pack.visible=marker.visible=state.stage<2;marker.material.opacity=.52+.3*Math.sin(t*3);
  const active=[];
  for(const L of lights){
    let u=elapsed-L.delay,a=awake&&u>0?(u<.36?(.22+.78*Math.abs(Math.sin(u*19))):1):0;
    L.d=(c.x-L.u)**2+(c.z-L.v)**2;L.power=a;
    L.m.visible=L.g.visible=L.shaft.visible=a>0&&L.d<20000;
    L.g.material.opacity=a*.57;
    L.shaft.material.uniforms.f.value=a*(ctx.hour===0?.34:.84);
    if(a&&L.d<1600)active.push(L)
  }
  active.sort((a,b)=>a.d-b.d);pool.forEach((light,i)=>{let l=active[i];if(l)light.position.set(l.u,l.h-.49,l.v);light.intensity=l?l.power*61*Math.min(1,(1600-l.d)/370):0});
  for(let [m,g]of signals)m.visible=g.visible=awake&&elapsed>1&&t%2.1<1.17
 });
 const distance=(p,s)=>Math.hypot(p.x-s.x,p.z-s.z,p.y-s.y);
 const here=p=>distance(p,cabinet)<2.57?1:state.stage<2&&distance(p,cell)<2.14?2:0;
 const name=i=>i===2?'取走备用电源':['检查长青路灯箱','查看缺失的电源','装入电源，点亮长青路',state.on?'关闭街灯':'重新点亮街灯'][state.stage];
 const aim=()=>state.stage===1?cell:cabinet;
 const title=()=>['寻找长青路灯箱','到照相馆找备用电源','把电源带回灯箱','长青路的灯'][state.stage];
 const clue=()=>['旧皮箱斜对面，路边的黄灯在闪。','从巴士后面进店，在右手边的矮柜上找。','回到巴士和废车之间，在灯箱旁按 E。','黄昏或夜里，回到这里看看。'][state.stage];
 const act=(i,tip,audio)=>{
  state.guide=true;
  if(i===2){state.stage=2;audio.sfx('scan');tip('拿到了备用电源。外壳上写着「长青路 07」。',4300)}
  else if(state.stage<2){state.stage=1;audio.sfx('light');tip('箱盖里贴着便条　「备用的那块放照相馆了。」',4900)}
  else{
   let first=state.stage===2;state.stage=3;state.on=!state.on;state.guide=false;audio.sfx(state.on?'complete':'light');
   tip(first?'灯一盏接一盏亮了。按 T 可以等到天黑。':state.on?'街灯已点亮':'街灯已关闭',4400)
  }
 };
 return {state,here,name,aim,title,clue,act}
}
