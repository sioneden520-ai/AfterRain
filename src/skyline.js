import {seed} from './core.js'
export function strata(ctx){
 const {box,rod,block,mat,wild,sign}=ctx,r=seed(23304);
 const chalk=mat(0x958f82,'concrete'),base=mat(0x504f49,'concrete'),red=mat(0x8c4c36,'rust'),iron=mat(0x4a4640,'rust'),ochre=mat(0xc89359,'rust');
 // Disconnected upper galleries and utility tunnels across the city.
 for(const [z,y,x0,x1]of [[-116,55,-186,202],[-120,63,-216,149],[108,39,-171,166],[-332,38,-180,170],[156,48,140,423],[-165,29,181,505],[167,35,-505,-194],[212,40,-160,104]]){
  const n=Math.floor((x1-x0)/28);
  for(let i=0;i<n;i++){
   let x=x0+i*28+14,h=y;
   if(i===2&&y!==27)continue;
   box(x,h,z,27.92,1.56,6.53,chalk);
   box(x,h-1,z,27.93,.77,4.76,base);
   for(let k of [-1,1]){
    let v=z+3.1*k;
    box(x,h+1.01,v,27.97,.45,.32,base);
    box(x,h+1.83,v,27.95,.083,.086,iron);
    for(let j=0;j<10;j++)box(x+j*2.8-12.5,h+1.4,v,.082,1.01,.082,iron);
    rod(x-14,h-.1,v+.55*k,x+14,h-.1,v+.55*k,.36,iron,10);
    for(let j=0;j<4;j++)rod(x-12+j*7,h-.1,v+.55*k,x-11.78+j*7,h-.1,v+.55*k,.45,red,10);
    if(i>0&&i!==3){
     const u=x-14,depth=1.6+r()*4.6;
     for(let j=0;j<12;j++){
      const droop=t=>h-.64-depth*Math.sin(t*Math.PI/12);
      rod(u+j*28/12,droop(j),v,u+(j+1)*28/12,droop(j+1),v,.046,iron,5)
     }
    }
   }
   if((i%3===0||i===n-1)&&y!==63&&y!==39){
    let u=x-12;
    if(Math.abs(u-56*Math.round(u/56))<8)u+=12;
    if(Math.abs(u+28)<10&&Math.abs(z+84)<40)continue;
    if(Math.abs(u-28)<5||Math.abs(u+84)<5)u+=6;
    if(Math.min(Math.abs(u-28),Math.abs(u+28),Math.abs(u+84),Math.abs(u-84))<4)continue;
    if(ctx.occupied(u,z,2.4))continue;
    box(u,h*.5-1,z,3.54,h-1.6,3.22,chalk);
    block(u,z,3.54,3.22,0,h);
    for(let l of [-1,1]){
     rod(u,h-10,z,u+l*7,h-1.5,z,1.16,chalk,5,1.65);
     rod(u+l*1.72,.1,z+1.61,u+l*1.72,h-.65,z+1.61,.192,iron,8);
     for(let t=2;t<h-1;t+=5)box(u+l*1.72,t,z+1.61,.49,.21,.46,red);
     if(r()<.7)wild.vine(u+l*1.58,h-2,z+1.8,Math.min(18,h*.65),2.1)
    }
    for(let j=0;j<6;j++)box(u,1.4+j*.34,z+1.621,3.4,.15,.035,j%2?ochre:iron);
   }
   if(y!==39&&i%4===0){
    box(x,h+2.35,z,9.43,3.2,5.9,base);
    for(let k=0;k<8;k++)box(x-3.85+1.07*k,h+2.44,z+2.96,.89,1.34,.12,iron);
    rod(x+1,h+3.91,z,x+1,h+8.76,z,.043,red)
   }
   if(y===27&&x<15&&x> -16)box(x,y-.05,z+3.48,7.44,1.73,.14,sign('环 线　 07     ◀    西 区',7.44,1.73,'#394444','#cec2a6'))
  }
 }
}
