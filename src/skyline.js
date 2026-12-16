import {seed} from './core.js'
export function strata(ctx){
 const {box,rod,block,mat,wild,sign}=ctx,r=seed(23304);
 const chalk=mat(0x958f82,'concrete'),base=mat(0x504f49,'concrete'),red=mat(0x8c4c36,'rust'),iron=mat(0x4a4640,'rust'),ochre=mat(0xc89359,'rust');
 // Structural elevated galleries and utility corridors across the city (every span grounded on sidewalk portal-bents or hung by steel cables!).
 for(const [z,y,x0,x1]of [[-116,55,-186,202],[-332,38,-180,170],[156,48,140,423],[-165,29,181,505],[167,35,-505,-194],[212,40,-160,104]]){
  const n=Math.floor((x1-x0)/28);
  for(let i=0;i<n;i++){
   let x=x0+i*28+14,h=y;
   box(x,h,z,27.92,1.56,6.53,chalk);
   box(x,h-1,z,27.93,.77,4.76,base);
   for(let k of [-1,1]){
    let v=z+3.1*k;
    box(x,h+1.01,v,27.97,.45,.32,base);
    box(x,h+1.83,v,27.95,.083,.086,iron);
    for(let j=0;j<10;j++)box(x+j*2.8-12.5,h+1.4,v,.082,1.01,.082,iron);
    rod(x-14,h-.1,v+.55*k,x+14,h-.1,v+.55*k,.36,iron,10);
    for(let j=0;j<4;j++)rod(x-12+j*7,h-.1,v+.55*k,x-11.78+j*7,h-.1,v+.55*k,.45,red,10);
    if(i>0){
     const u=x-14,depth=1.6+r()*4.2;
     for(let j=0;j<12;j++){
      const droop=t=>h-.64-depth*Math.sin(t*Math.PI/12);
      rod(u+j*28/12,droop(j),v,u+(j+1)*28/12,droop(j+1),v,.046,iron,5)
     }
    }
   }
   if(i===0||i%2===0||i===n-1){
    let u=x;
    const uRoad=56*Math.round(u/56);
    if(Math.abs(u-uRoad)<11.2)u=uRoad+(u>=uRoad?11.5:-11.5);
    const zRoad=56*Math.round(z/56),onEWRoad=Math.abs(z-zRoad)<10.6;
    // Straddle E-W avenues with twin sidewalk portal columns + overhead cross-beam; never float unsupported!
    const zList=onEWRoad?[zRoad-10.8,zRoad+10.8]:[z];
    let built=0;
    for(const pz of zList){
     if(ctx.occupied(u,pz,1.8))continue;
     built++;
     const pw=onEWRoad?2.1:2.8,pd=onEWRoad?2.1:2.8;
     box(u,h*.5-1,pz,pw,h-1.6,pd,chalk);
     block(u,pz,pw,pd,0,h);
     for(let l of [-1,1]){
      rod(u,h-10,pz,u+l*7,h-1.5,pz,.82,chalk,5,1.15);
      rod(u+l*(pw*.48),.1,pz+pd*.5,u+l*(pw*.48),h-.65,pz+pd*.5,.15,iron,8);
      if(r()<.48)wild.vine(u+l*(pw*.44),h-2,pz+pd*.55,Math.min(18,h*.65),1.7)
     }
     for(let j=0;j<6;j++)box(u,1.4+j*.34,pz+pd*.505,pw-.12,.15,.035,j%2?ochre:iron);
    }
    if(onEWRoad&&built>0)box(u,h-1.55,zRoad,2.4,1.4,23.8,chalk);
    // If ground directly below is occupied by an existing building, suspend cleanly from Upper Capital (y=125) via twin steel hangers!
    if(built===0&&Math.abs(x)<380&&Math.abs(z)<380){
     for(let k of [-1,1])rod(x,h+1.2,z+k*2.9,x,123.5,z+k*2.9,.18,iron,8);
    }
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
