// Continuous strips share endpoints and UVs. No lines cross the missing area.
export function shardProfile(random,amount,emit){
 const mirror=random()<.5,flip=random()<.5
 const point=(x,y)=>[mirror?1-x:x,flip?1-y:y]
 const a=.1+.19*random(),b=.57+.13*random(),h=.36+.55*amount
 const edge=[[0,h*.93],[a,h*.61],[a+.04,h*.69],[b-.15,h*.19],[b,h*.41],[b+.06,h*.15],[1,h*(.05+.28*random())]]
 function tri(a,b,c){if(mirror!==flip)emit(a,c,b);else emit(a,b,c)}
 for(let j=1;j<edge.length;j++){
  const [x,y]=edge[j-1],[u,v]=edge[j]
  tri(point(x,0),point(u,0),point(u,v))
  tri(point(x,0),point(u,v),point(x,y))
 }
 tri(point(1,1),point(.57+random()*.29,1),point(1,.54+.29*random()))
 if(random()<.63)tri(point(0,1),point(0,.92),point(.09+random()*.18,1))
}