import {seed,paper,texture} from './core.js'
export function prints(T){
 const r=seed(63832)
 return ['#d3bd8e','#193337','#b14932','#273951','#c6bd9c','#41332b'].map((bg,i)=>{
 let p=paper(1024)
 function rect(c,...a){p.fillStyle=c;p.fillRect(...a)}
 function disk(c,x,y,v){p.beginPath();p.arc(x,y,v,0,Math.PI*2);p.fillStyle=c;p.fill()}
 function text(s,x,y,size,c,font='Microsoft YaHei'){p.font='bold '+size+'px "'+font+'"';p.fillStyle=c;p.fillText(s,x,y,918)}
 const cream='#eee1b9',ink='#213739'
 rect(bg,0,0,1024,1024)
 if(!i){
 disk('#bd4a2d',722,332,184)
 for(let j=0;j<4;j++)for(let x=0;x<1024;x+=3){
 let h=460+j*132+124*Math.sin(x*.006+j)+24*Math.cos(x*.023+j*.8)+r()*21
 rect(['#879586','#607877','#3b5355',ink][j],x,h,3,1024-h)}
 text('栖 山',57,209,162,ink,'SimSun');text('北线夜行列车    /    06.14 起',64,284,40,ink)
 text('Q I S H A N    EXPRESS',64,954,51,cream,'Georgia')
 }else if(i===1){
 text('留住这一秒',60,181,125,cream)
 rect('#c1b399',118,352,788,454);rect('#151c1c',118,440,788,289)
 rect('#8b8276',198,305,129,47);rect(ink,165,371,101,47)
 ;['#191d1b','#a0967f','#343938','#101918','#315052','#142b39','#121718'].forEach((a,j)=>disk(a,573,581,243-j*28))
 disk('#d7deb6ac',516,534,31);text('HUAGUANG    /    35 mm',89,936,61,cream,'Georgia')
 }else if(i===2){
 for(let j=0;j<14;j++){p.save();p.translate(637,421);p.rotate(j*.45);rect('#df9255',0,-32,905,64);p.restore()}
 disk('#dbb22c',616,449,295);disk('#f1d78d',616,449,262);disk('#d78322',616,449,235)
 for(let j=0;j<9;j++){p.save();p.translate(616,449);p.rotate(j*.698);rect('#eed596',0,-7,248,14);p.restore()}
 rect('#9e3725',0,735,1024,289);text('南 岸 鲜 橙',51,906,123,cream);text('NAN AN    100%   CITRUS',62,985,43,cream)
 }else if(i===3){
 for(let j=0;j<4;j++){rect(['#ba6954','#bda55f','#458480','#d6cfb2'][j],583+j*104,0,86,1024)}
 text('07',38,466,405,cream,'Arial');text('环城快线',60,608,111,cream);text('CITY  LOOP',67,686,66,cream)
 for(let j=0;j<4;j++)disk(ink,626+j*104,827,30)
 }else if(i===4){
 for(let j=0;j<9;j++){p.save();p.translate(503,670);p.rotate((j-4)*.26);rect(j%2?'#365d59':'#a44731',-25,-490,119,490);p.restore()}
 text('春 季 书 展',64,864,141,ink,'SimSun');text('2026   04 / 03 — 04 / 20',66,958,58,ink)
 }else{
 disk('#af643b',503,417,343);disk(cream,503,417,294);disk('#462620',503,417,247)
 for(let j=0;j<5;j++){p.beginPath();p.strokeStyle='#d7aa69';p.lineWidth=16;p.arc(495,410,70+j*34,.5,4.5);p.stroke()}
 text('渡口咖啡',61,933,152,cream,'SimSun')
 }
 for(let j=0;j<20000;j++)rect(r()<.7?'#241b1645':'#e4d8ac65',r()*1024,r()*1024,r()*6,1+26*r()**6)
 for(let x=0;x<1024;x+=128){rect('#171b19a9',x,0,3,1024);rect('#e3d8bf45',x+3,0,3,1024);for(let y of [23,1003])disk('#2b2924',x+14,y,6)}
 for(let j=0;j<156;j++)rect('#2e241942',r()*1024,0,r()*14,14+r()**4*490)
 return new T.MeshLambertMaterial({map:texture(p,8)})
 })
}
