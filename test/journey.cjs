module.exports=async({ev,wait,shot,call,size,url})=>{
 for(let i=0;i<150&&!await ev('!!window.qa');i++)await wait(250);
 const test=()=>{
 const {person,sites,ctx}=qa,{p}=person;
 window.walkTo=(x,z,fast=false)=>{
 let d0=1e6,j=0;
 for(;j<6000;j++){
 const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d<.071)break;
 if(j>0&&Math.abs(d0-d)<.00001)break;
 d0=d;p.yaw=Math.atan2(dx,-dz);person.move(1/90,{x:0,z:Math.min(1,d*3),run:fast})
 }
 person.clear();
 return [Math.hypot(x-p.x,z-p.z)<.2,Math.round(p.x*100)/100,Math.round(p.z*100)/100,Math.round(p.y*100)/100,j]
 };
 window.go=(tx,tz)=>{
 const q=[[Math.round(p.x*2),Math.round(p.z*2),-1]],seen=new Set();let res=-1;
 for(let j=0;j<q.length&&j<400000;j++){
 let [x,z]=q[j];if(Math.hypot(x*.5-tx,z*.5-tz)<.28){res=j;break}
 for(let [a,b]of [[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1]]){
 let u=x+a,v=z+b,k=u*2000+v;if(seen.has(k)||Math.abs(v)>260||Math.abs(u)>260)continue;
 seen.add(k);
 if(ctx.near(u/2,v/2).some(o=>o.y0<2.1&&o.y1>.325&&!(o.z===84&&o.w===28.5)&&ctx.touches(o,u/2,v/2,.67)))continue;
 q.push([u,v,j])
 }
 }
 if(res===-1)return 'unreachable '+tx+' '+tz;
 let path=[];for(let i=res;i!==-1;i=q[i][2])path.unshift([q[i][0]/2,q[i][1]/2]);
 for(let i=1;i<path.length;i++){
 const w=walkTo(...path[i]);if(!w[0])return {blocked:w,wanted:path[i],index:i}
 }
 return {steps:path.length,at:[p.x,p.z,p.y],id:qa.available(),distance:p.distance}
 }
 window.face=(x,z,h=1.35)=>{p.yaw=Math.atan2(x-p.x,p.z-z);p.pitch=Math.atan2(h-p.y-1.6,Math.hypot(x-p.x,z-p.z));person.sync(0);qa.draw(.002);qa.updateHUD()};
 qa.play();return qa.stats()
 };
 console.log(await ev('('+test.toString()+')()'));
 async function key(code){for(let type of ['keyDown','keyUp'])await call('Input.dispatchKeyEvent',{type,code,key:code.replace('Key','')})}
 await key('KeyM');await wait(260);await shot('map');await ev('qa.resume(false)');
 for(let [n,x,z,tx,tz] of [[0,-26,28,-28,28],[1,28,-26,28,-28],[2,-82,-28,-84,-28],[3,-26.5,-75,-26.45,-84]]){
 let route=await ev('go('+x+','+z+')');console.log(route);
 if(!route.steps)break;
 if(n===3)break;
 await ev('face('+tx+','+tz+')');await wait(250);await shot('collect'+n);await key('KeyE');await wait(300);if(n===0)await shot('radio');
 console.log('radio',await ev('qa.stats().state'));
 await ev('document.getElementById("dial").value=Math.round(qa.sites['+n+'].freq*10);qa.tune()');await key('KeyE');await wait(290);if(n===0)await shot('read');console.log('log',await ev('qa.stats().state'));await key('KeyE');await wait(180)
 }
 console.log('pre',await ev('qa.stats()'));
 let path=[[-26.45,-90],[-29.55,-90],[-29.55,-78],[-26.45,-78],[-26.45,-90],[-29.55,-90],[-29.55,-77.3],[-28,-77.3]];
 for(let a of path){let r=await ev('walkTo('+a+')');console.log(a,r);if(!r[0]){await wait(200);await shot('blocked');break}}
 await ev('face(-26.45,-76.1,19.74)');await wait(240);await shot('summit');
 await key('KeyE');await wait(300);await shot('final');console.log('post',await ev('qa.stats()'));await key('KeyE');await wait(350);
 await ev('qa.save()');await call('Page.reload',{ignoreCache:true});await wait(1000);for(let i=0;i<150&&!await ev('!!window.qa');i++)await wait(250);
 console.log('restored',await ev('qa.play();qa.stats()'));
 await ev('qa.person.p.yaw=2.84;qa.person.p.pitch=-.12;qa.person.sync(0)');await wait(380);await shot('overlook');
 await key('KeyP');await wait(350);await shot('pause');await ev('document.getElementById("return").click()');await wait(250);console.log(await ev('('+test.toString()+')()'));for(let [n,x,z,tx,tz] of [[4,82,28,84,28],[5,26,84,28,84]]){console.log('side',await ev('go('+x+','+z+')'));await ev('face('+tx+','+tz+')');await wait(200);await shot('place'+n);await key('KeyE');await wait(270);console.log(await ev('qa.stats()'));await key('KeyE');await wait(190)}
}


