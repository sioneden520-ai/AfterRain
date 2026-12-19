// Local +Z faces the sitter. All parts go through the district's existing batches.
export function parkBench(ctx,x,y,z,yaw,length,wood,iron,foot,bolt){
  const c=Math.cos(yaw),s=Math.sin(yaw);
  const point=(u,h,v)=>[x+u*c+v*s,y+h,z+v*c-u*s];
  const box=(u,h,v,w,t,d,m,pitch=0)=>ctx.box(...point(u,h,v),w,t,d,m,yaw,pitch);
  function hit(u,v,w,d,lo,hi){
    const [X,,Z]=point(u,0,v);
    ctx.block(X,Z,w,d,y+lo,y+hi,yaw)
  }
  // The slats follow a shallow dish, with a more pronounced roll at the knees.
  const faded=ctx.mat(wood.color.clone().multiplyScalar(1.33).getHex(),'wood');
  const wear=Math.floor(Math.abs(13*x+7*z))%3;
  for(let i=-2;i<=2;i++){
    box(0,.445+.005*i*i,.107*i,length,.048,.095,i===wear?faded:wood,-.094*i)
  }
  for(const [h,v,tilt] of [[.586,-.219,-.095],[.718,-.241,-.222],[.848,-.278,-.32]]){
    box(0,h,v,length,.116,.048,h===.848&&wear===1?faded:wood,tilt)
  }
  // Two cast frames, plus an intermediate bearing under longer spans.
  const offset=length*.5-.24;
  for(const u of length>3.5?[-offset,0,offset]:[-offset,offset]){
    const strut=(h,v,k,t,r,R=r)=>ctx.rod(...point(u,h,v),...point(u,k,t),r,iron,6,R);
    box(u,.024,0,.148,.055,.569,foot);
    for(const side of [-1,1]){
      strut(.043,.207*side,.398,.106*side,.051,.035);
      box(u,.399,.121*side,.087,.063,.27,iron,-side*.093)
    }
    strut(.375,-.227,.888,-.331,.043,.031);
    // Through-bolts on the visible faces of the timber.
    for(const [h,v] of [[.586,-.219],[.848,-.278]]){
      ctx.rod(...point(u,h,v+.015),...point(u,h,v+.034),.016,bolt,6)
    }
    if(u!==0){
      strut(.403,.159,.642,.194,.028,.023);
      box(u,.647,-.036,.075,.05,.489,iron,.06);
      box(u,.68,-.031,.096,.033,.43,faded,.06);
      hit(u,-.033,.096,.47,.45,.71)
    }
  }
  box(0,.286,-.143,offset*2,.056,.055,iron);
  // Split the pan and back so a jump can land on the seat, not an invisible wall.
  hit(0,0,length,.554,0,.487);
  hit(0,-.282,length,.169,.45,.911)
}
