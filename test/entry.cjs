module.exports=async({ev,wait,shot,call,size,url})=>{
 for(let i=0;i<115&&!await ev('!!window.qa');i++)await wait(250);
 const test=()=>{
 const {person,sites,ctx}=qa,{p}=person;
 const lots=[[1,0,0,0,3,3],[1,0,null,0,3,3],[1,null,0,null,3,3],[1,1,null,3,null,3],[1,1,2,null,3,3],[2,2,2,2,2,3]];
 let failures=[],checked=0;
 for(let j=0;j<6;j++)for(let i=0;i<6;i++){
 const a=lots[j][i];if(a==null)continue;let x=i*56-140,z=j*56-140,c=[0,1,0,-1][a],s=[1,0,-1,0][a],ok=false;
 for(let t of [0,.9,-.9,1.8,-1.8,2.7,-2.7,4,-4,4.7,-4.7]){
 let u=x+c*20+s*t,v=z+s*20-c*t;if(ctx.occupied(u,v))continue;
 person.set(u,v,0,-a*Math.PI/2,0);
 for(let k=0;k<335;k++)person.move(1/90,{x:0,z:1,run:false});
 person.clear();
 if((p.x-x)*c+(p.z-z)*s<10.5){ok=true;break}
 }
 checked++;if(!ok)failures.push([x,z,a,p.x,p.z])
 }
 return {checked,failures};
 };
 console.log('entrances',await ev('('+test.toString()+')()'));
 await call('Page.addScriptToEvaluateOnNewDocument',{source:'localStorage.setItem("linchuan.2353.v1",JSON.stringify({taken:[0,1,2,3,4,5],target:-1,saved:{x:2,z:46,y:0,yaw:0,pitch:.1,distance:472}}))'});
 await call('Page.reload',{ignoreCache:true});await wait(1450);for(let i=0;i<100&&!await ev('!!window.qa');i++)await wait(250);
 console.log('legacy',await ev('qa.play();qa.stats()'));
 await ev("qa.mapView();qa.select(2);document.getElementById('track').click()");await wait(340);
 await shot('stationfile');
 async function key(code){for(let type of ['keyDown','keyUp'])await call('Input.dispatchKeyEvent',{type,code,key:code.replace('Key','')})}
 await key('KeyE');await wait(370);console.log('logclosed',await ev('[qa.stats().state,qa.audio.playing()]'));
 await key('KeyM');await wait(480);await key('KeyW');await wait(1550);
 console.log('walking',await ev('[qa.stats().state,qa.audio.playing()]'));
 await key('KeyP');await wait(1000);await key('KeyP');await wait(1000);console.log('resumed',await ev('[qa.stats().state,qa.audio.playing()]'));
 await key('KeyM');await wait(350);await ev("document.getElementById('objects').click();qa.select(31);document.getElementById('travel').click()");await wait(420);await shot('arrival201');
 console.log('travel',await ev('qa.stats()'));
 await ev('document.body.classList.add("hidden");window.aim=(x,z,a,b,h=0)=>{qa.person.set(x,z,h,a,b);qa.draw(.002);qa.updateHUD()}');
 await size(1920,1080);
 for(let [n,e] of Object.entries({exposure:[18.38,32.13,1.49,-.31,.235],home201:[-245.85,-255.6,-1.8,-.028,3.76],classroom:[-426,-90.5,-.4,-.14,.16],street2:[2.15,41.2,-.12,.115],plateau:[-26.35,-76.81,2.81,-.19,18.64],district:[-1,-136,.191,.17,0],arch:[-300,54,-.27,.086],villa:[-259,-225,.34,.086]})){
 await ev('aim('+e+')');await wait(310);await shot(n)}
 await wait(10000);console.log('ended',await ev('qa.audio.playing()'));
}
