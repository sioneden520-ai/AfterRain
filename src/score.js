// Erik Satie, première Gymnopédie, opening ten bars. Early edition facsimile:
// https://commons.wikimedia.org/wiki/File:Gymnopedie01.png
// Local piano rendering only. No recordings, third-party player or external requests.
export function piano(context){
 const rate=24000,beat=60/63,length=30*beat+5
 const buffer=context.createBuffer(2,Math.ceil(rate*length),rate)
 const L=buffer.getChannelData(0),R=buffer.getChannelData(1)
 function hit(key,start,beats,level){
  const hz=440*2**((key-69)/12),offset=Math.floor(rate*start*beat),pan=(key-57)*.007,damp=beat*beats
  for(let k=1;k<=7;k++){
   let f=hz*k*Math.sqrt(1+.000115*k*k),w=2*Math.PI*f/rate
   const c=Math.cos(w),s=Math.sin(w),decay=Math.exp(-(.42+.0011*hz+.185*k)/rate)
   let a=level*[0,1,.41,.19,.12,.046,.032,.014][k],u=1,v=0
   const n=Math.min(L.length-offset,Math.ceil((damp+2.6)*rate))
   for(let j=0;j<n;j++){
    const t=j/rate
    let x=a*v*Math.min(1,t*90)
    L[j+offset]+=x*(1-pan);R[j+offset]+=x*(1+pan)
    const tmp=u*c-v*s;v=u*s+v*c;u=tmp
    a*=decay*(t>damp?.99988:1)
   }
  }
 }
 for(let bar=0;bar<10;bar++){
  const t=bar*3
  hit(bar%2?38:43,t,2.88,.124)
  for(const key of (bar%2?[57,61,66]:[59,62,66]))hit(key,t+1,1.93,.053)
 }
 ;[78,81,79,78,73,71,73,74,69].forEach((key,i)=>hit(key,13+i,i===8?8.84:1.04,.132))
 for(let a of [L,R])for(let [n,g]of [[a===L?954:1138,.14],[2675,.084],[5631,.072],[8008,.056]])
 for(let j=n;j<a.length;j++)a[j]+=a[j-n]*g
 return buffer
}
