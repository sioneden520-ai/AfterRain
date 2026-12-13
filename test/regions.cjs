module.exports=async({ev,wait,shot,call,size,url})=>{
 for(let i=0;i<100&&!await ev('!!window.qa');i++)await wait(250);
 const test=()=>{
 const {person,sites,ctx}=qa,{p}=person;
 const walk=(x,z)=>{
 let d0=1e6,j=0;
 for(;j<6000;j++){
 const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d<.071)break;
 if(j>0&&Math.abs(d0-d)<.00001)break;
 d0=d;p.yaw=Math.atan2(dx,-dz);person.move(1/90,{x:0,z:Math.min(1,d*3),run:false})
 }
 person.clear();
 return Math.hypot(x-p.x,z-p.z)<.2
 };
 window.probe=(n)=>{
 const s=sites[n],a=qa.approach(n);
 person.set(...a);
 let path=[];
 if(n===31)path=[[-252,-238],[-252,-245.8],[-243.5,-245.8],[-243.5,-255.6],[-252,-255.6]];
 else{
 const q=[[Math.round(p.x*2),Math.round(p.z*2),-1]],seen=new Set();let res=-1;
 for(let j=0;j<q.length&&j<36000;j++){
 let [x,z]=q[j];if(Math.hypot(x*.5-s.x,z*.5-s.z)<1.72){res=j;break}
 for(let [a,b]of [[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1]]){
 let u=x+a,v=z+b,k=u*4096+v;if(seen.has(k)||Math.abs(v/2-s.z)>43||Math.abs(u/2-s.x)>43)continue;
 seen.add(k);
 if(ctx.near(u/2,v/2).some(o=>o.y0<2.1&&o.y1>.325&&ctx.touches(o,u/2,v/2,.56)))continue;
 q.push([u,v,j])
 }
 }
 if(res===-1)return 'unreachable '+s.name;
 for(let i=res;i>0;i=q[i][2])path.unshift([q[i][0]/2,q[i][1]/2]);
 }
 for(let step of path)if(!walk(...step))return ['blocked',step,p.x,p.z,p.y];
 p.yaw=Math.atan2(s.x-p.x,p.z-s.z);p.pitch=Math.atan2(s.y+(s.kind?.1:1)-p.y-1.6,Math.hypot(s.x-p.x,s.z-p.z));
 person.sync(0);qa.draw(.002);qa.updateHUD();return [n===qa.available()?'ok':'wrong',qa.available(),p.x.toFixed(1),p.z.toFixed(1),p.y.toFixed(2),path.length]
 }
 window.checkBridges=()=>[0,-336,336].map(x=>{person.set(x,275,0,Math.PI,0);return [walk(x,341),p.x,p.z]});
 window.edge=()=>{person.set(0,504,0,Math.PI,0);walk(0,522);return [p.x,p.z]};
 qa.play();return qa.stats()
 };
 console.log(await ev('('+test.toString()+')()'));
 async function key(code){for(let type of ['keyDown','keyUp'])await call('Input.dispatchKeyEvent',{type,code,key:code.replace('Key','')})}
 await ev('qa.mapView();document.getElementById("objects").click()');await wait(200);await shot('relicmap');
 await ev('qa.select(19);document.getElementById("travel").click()');await wait(350);await shot('entry');
 console.log('arrival',await ev('qa.stats()'));
 for(let i=6;i<32;i++){
 const res=await ev('probe('+i+')');console.log(i,res);
 if(i===18||i===19||i===21||i===31||i===20||i===10||i===8||i===16||i===7||i===13||i===14||i===30){await wait(220);await shot('in'+i)}
 if(res[0]!=='ok')continue;
 await key('KeyE');await wait(90);
 if([18,19,21,30,31].includes(i)){await wait(200);await shot('view'+i)}
 if(i>=6&&i<18)console.log('audio',i,await ev('qa.audio.playing()'));
 await key('KeyE');await wait(110);
 if(i>=6&&i<18)console.log('after',i,await ev('qa.audio.playing()'));
 }
 console.log('walkthrough',await ev('qa.stats()'));
 console.log('bridges',await ev('checkBridges()'));console.log('edge',await ev('edge()'));
 await ev('qa.read(2)');await wait(380);await key('KeyE');await wait(620);await shot('playing');console.log('stationWalk',await ev('qa.audio.playing()'));await key('KeyV');console.log('stationV',await ev('qa.audio.playing()'));
 await ev('qa.save()');await call('Page.reload',{ignoreCache:true});await wait(1500);for(let i=0;i<130&&!await ev('!!window.qa');i++)await wait(250);console.log('restored',await ev('qa.play();qa.stats()'));
}
