import {seed} from './core.js'
export function joinery(ctx){
 const {T,box,rod,block,mat}=ctx
 const steel=mat(0x596362,'rust'),wood=mat(0x75543a,'wood'),brass=mat(0xb59052,'rust'),iron=mat(0x49443b,'rust'),bone=mat(0xbaa98c,'concrete'),stone=mat(0x897e6b,'concrete'),moss=mat(0x38504a,'rust'),rubber=mat(0x212823),red=mat(0x793f2f,'wood'),blue=mat(0x345060,'rust')
 const glass=new T.MeshPhongMaterial({color:0x86a8aa,transparent:true,opacity:.235,depthWrite:false,shininess:62,specular:0x9bbaad})
 const paints=[wood,steel,moss,iron,red,moss,bone,moss,blue,wood,brass,steel]
 function tools(f){
  const B=(u,y,v,w,h,d,m,a=0,rx=0,rz=0)=>box(...f.at(u,y,v),w,h,d,m,f.a+a,rx,rz)
  const C=(u,y,v,w,h,d,m,a=0,rx=0,rz=0,rad=.03)=>ctx.chamfer(...f.at(u,y,v),w,h,d,m,f.a+a,rx,rz,rad)
  const K=(u,y,v,w,h,d,m)=>{B(u,y,v,w,h,d,m);const [x,b,z]=f.at(u,y,v);block(x,z,w,d,b-h*.5,b+h*.5,f.a)}
  const R=(u,y,v,U,Y,V,d,m,n=8,e=d)=>rod(...f.at(u,y,v),...f.at(U,Y,V),d,m,n,e)
  return {B,C,K,R}
 }
 function shop(f,u,v,w,i){
  const {B,C,K,R}=tools(f),t=paints[i],p=f.at(u,0,v),rng=seed(7681+Math.round(p[0]*133+p[2]*77)),kind=(i+Math.abs(Math.floor(p[0]+p[2])))%4
  const n=w>10?5:4,d=(w-.52)/n,l=u-w*.5+.26
  // Continuous masonry plinth and lintel; signboard sits cleanly below porch fascia (y < 4.08)!
  K(u,.621,v-.08,w,.77,.57,stone);K(u,3.66,v-.06,w,.82,.59,t)
  C(u,.395,v+.236,w+.048,.277,.18,iron,0,0,0,.025)
  C(u,1.029,v-.05,w+.046,.11,.785,bone,0,0,0,.025)
  C(u,3.26,v+.12,w+.028,.11,.68,iron,0,0,0,.025)
  C(u,3.69,v+.31,w-.14,.70,.22,iron,0,0,0,.03)
  f.panel(u,3.39,v+.437,w-.33,.60,[i%4*512+7,2051+Math.floor(i/4)*256,498,52],0xffebc6)
  for(let y of [3.35,4.03])C(u,y,v+.405,w,.060,.142,brass,0,0,0,.015)
  for(let a of [-1,1]){
   const x=u+a*(w*.5-.16)
   B(x,2.19,v-.07,.32,4,.72,stone)
   B(x,.66,v,.46,.85,.82,iron)
   B(x,3.16,v,.44,.31,.89,iron)
   R(x,3.94,v+.42,x,3.15,v+.96,.038,steel)
  }
  for(let j=0;j<=n;j++){
   let x=l+j*d
   B(x,2.17,v-.066,.16,2.26,.59,t)
   B(x,2.17,v+.254,.085,2.19,.079,brass)
   B(x,2.16,v-.395,.095,2.22,.082,iron)
   if(j===n)continue
   const c=x+d*.5
   B(c,2.81,v-.075,d-.16,.112,.54,t)
   for(let a of [-1,1])B(c+a*d*.25,3.045,v+.006,.036,.394,.156,steel)
   B(c,3.055,v,d-.17,.362,.037,rubber)
   const shut=kind===0||j===0&&kind===2
   if(shut){
    const partial=(j+i)%4===2;
    const shH=partial?1.08:1.692,shY=partial?2.24:1.935,slats=partial?8:14;
    B(c,shY,v-.09,d-.16,shH,.114,steel,0,0,partial?.045:0)
    for(let k=0;k<slats;k++)B(c,(partial?1.76:1.157)+k*.118,v-.006,d-.162,.087,.07,k%5===0?iron:steel,0,.24,partial&&k===0?.06:0)
    B(c,partial?1.74:1.185,v+.066,.52,.094,.1,iron,0,0,partial?.05:0)
    for(let k=0;k<(partial?2:3);k++)B(c,(partial?1.86:1.31)+k*.63,v-.186,d-.158,.085,.081,iron)
    continue
   }
   if((j+i)%3!==0)B(c,1.916,v+.116,d-.193,1.63,.023,glass)
   for(let a of [-1,1]){
    B(c+a*(d*.5-.109),1.927,v+.116,.055,1.675,.126,t)
    B(c+a*(d*.5-.103),1.927,v-.237,.041,1.675,.264,wood)
   }
   B(c,2.689,v+.154,d-.184,.086,.181,t)
   if((j+i)%4===1){
    R(c-d*.39,1.29,v+.202,c+d*.39,2.56,v+.202,.049,wood,4)
    B(c,1.58,v+.247,d-.13,.144,.077,wood,0,0,-.116)
   }
   if(j%2===0){
    B(c,1.57,v-.153,d-.212,.067,.47,wood)
    for(let a of [-1,1])R(c+a*d*.31,1.1,v-.27,c+a*d*.31,1.54,v+.033,.019,iron)
    ctx.stock.display(i,...f.at(c,1.605,v-.123),f.a,d)
   }
  }
  // Alternate a steel pelmet, tiled hood, and a decomposing striped canvas awning.
  if(kind===1||kind===3){
   for(let j=0;j<20;j++){
    if(kind===3&&j===16)continue
    let x=u+(j-9.5)*w/20
    B(x,3.38,v+.68,w/20-.008,.092,1.14,j%2?t:bone,0,.26)
    B(x,3.132,v+1.23,w/20-.012,.16+rng()*.12,.063,j%2?t:bone)
   }
  }else{
   B(u,3.36,v+.59,w,.136,.96,t,0,.14)
   for(let j=0;j<9;j++)B(u+w*(j-4)*.117,3.265,v+.63,.052,.109,.99,iron,0,.14)
  }
  B(u,3.63,v-.423,w,.54,.161,stone)
  for(let q of [-1,1])R(u+q*w*.44,.24,v-.536,u+q*w*.44,4.27,v-.536,.048,steel)
 }
 function room(f,id){
  const {B,K,R}=tools(f),m=paints[id],rng=seed(771+id)
  for(let u of [-12.7,-6.8,1.7,9.14]){
   B(u,4.206,0,.356,.261,27.34,stone)
   B(u,4.046,0,.41,.069,27.34,iron)
  }
  for(let v of [-10.7,-3.14,8.85]){
   B(0,4.26,v,26.98,.171,.29,iron)
   R(-13.61,3.874,v+.41,13.61,3.874,v+.41,.072,m)
   for(let u of [-11.6,-4.2,2.2,9.64]){
    R(u,3.86,v+.41,u,4.34,v+.41,.04,steel)
    R(u-.094,3.874,v+.41,u+.094,3.874,v+.41,.109,iron)
   }
  }

  // Reveal and rails on the reverse side of the partition.
  for(let s of [-1,1]){
   B(7.37,.39,1.52+s*.171,7.45,.31,.137,wood)
   B(7.37,3.982,1.52+s*.146,7.48,.21,.177,m)
   for(let u of [3.85,5.64,7.4,9.22,10.93])B(u,2.18,1.52+s*.149,.114,3.89,.103,wood)
  }
  for(let x of [-9.74,-.08])B(x,2.246,2.6,.184,4.025,.42,iron)
  B(-4.83,1.124,2.433,9.57,1.68,.083,m)
  B(-4.83,1.986,2.404,9.74,.116,.216,wood)
  for(let a=0;a<9;a++)B(-9.21+a*1.1,1.06,2.371,.077,1.47,.062,wood)
  // Recessed utility cabinet, hinges, louvers and a hanging conduit.
  B(-2.01,2.52,2.321,1.04,1.33,.26,steel)
  B(-2.01,2.52,2.171,.947,1.237,.072,m)
  for(let j=0;j<7;j++)B(-2.01,2.12+j*.077,2.119,.67,.028,.05,iron,0,.36)
  for(let h of [2.16,2.9])R(-2.498,h,2.15,-2.498,h+.16,2.15,.027,brass)
  R(-1.656,2.58,2.095,-1.656,2.77,2.095,.028,brass)
  for(let u of [-2.27,-2.1])R(u,3.17,2.3,u,4.32,2.3,.037,iron)
  for(let s of [-1,1]){
   const u=(id===9?6:4)+s*3.46
   B(u,1.896,13.827,.209,3.3,.426,m)
   B(u,.446,13.84,.319,.393,.52,iron)
   for(let h of [.73,1.94,3.04])R(u+s*.119,h,14,u+s*.119,h+.13,14,.029,brass)
  }
  // Glazed transom above the clear entry, exposed metal channels at the break.
  B(id===9?6:4,3.054,13.91,6.81,.121,.194,iron)
  for(let k=-3;k<=3;k++){
   let u=(id===9?6:4)+k*.963
   B(u-.465,3.299,13.9,.053,.379,.114,m)
   if(rng()<.64)B(u,3.289,13.94,.869,.319,.032,glass)
  }
 }
 return {shop,room}
}
