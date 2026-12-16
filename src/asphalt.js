import {seed,paper} from './core.js'
export function aggregate(T){
 const N=1536,r=seed(29238),k=paper(N),Y=paper(N),size=N*N;
 const pick=(a,b)=>a+r()*(b-a);
 Y.fillStyle='rgb(120,120,120)';Y.fillRect(0,0,N,N);
 for(let i=0;i<74000;i++){
 let x=r()*N,y=r()*N,sz=i<2350?pick(2,7):.8+r()**3*2.7,c=Math.floor(pick(45,235));
 Y.fillStyle='rgb('+c+','+c+','+c+')';Y.beginPath();let theta=r()*6.28,ratio=.4+r()*.54,cos=Math.cos(theta),sin=Math.sin(theta);
 for(let j=0;j<6;j++){
 let a=(j+r()*.7)*1.047,b=pick(.61,1.31)*sz,u=Math.cos(a)*b,v=Math.sin(a)*b*ratio;
 Y.lineTo(x+u*cos-v*sin,y+v*cos+u*sin)
 }
 Y.closePath();Y.fill()
 }
 const grit=Y.getImageData(0,0,N,N).data;
 k.fillStyle='black';k.fillRect(0,0,N,N);
 function split(x,y,a,l,w,n){
 let points=[[x,y]],branches=[],dir=a;
 for(let j=0;j<l;j++){
   a=dir*.13+a*.87+pick(-.86,.86);let h=pick(3,10);
   x+=h*Math.cos(a);y+=h*Math.sin(a);
   points.push([x,y]);if(n>0&&r()<.064)branches.push([x,y,a+(r()>.5?1.18:-1.18),l*pick(.14,.46),w*.49,n-1])
 }
 for(let point of branches)split(...point);
 for(let dx of [-N,0,N])for(let dy of [-N,0,N]){
 k.save();k.translate(dx,dy);k.beginPath();
 for(let [x,y]of points)k.lineTo(x,y);
 k.lineJoin='round';
 for(let [u,c]of [[4.8,27],[2.5,53],[1.54,115],[.94,240]]){k.strokeStyle='rgb('+c+','+c+','+c+')';k.lineWidth=u*w;k.stroke()}
 k.restore()
 }
 }
 for(let j=0;j<23;j++)split(r()*N,r()*N,r()*6.28,pick(14,79),pick(.67,2.4),1);
 for(let j=0;j<4;j++)split(r()*N,r()*N,r()*6.28,pick(87,231),pick(2.4,6),2);
 let f=k.getImageData(0,0,N,N).data,p=new Float32Array(size),out=new Uint8ClampedArray(size*4);
 for(let i=0;i<size;i++){
 let rough=(grit[i*4]-120)/128,fracture=f[i*4]/255,t=(r()-.5)*.49;
 p[i]=rough*.36+t-fracture*1.35;
 out[i*4]=119+rough*64+t*144;out[i*4+3]=255*fracture
 }
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
 let i=y*N+x,dx=p[y*N+(x+N-1)%N]-p[y*N+(x+1)%N],dy=p[(y+N-1)%N*N+x]-p[(y+1)%N*N+x];
 out[i*4+1]=128+dx*139;out[i*4+2]=128+dy*139
 }
 let tex=new T.DataTexture(new Uint8Array(out.buffer),N,N);tex.wrapS=tex.wrapT=T.RepeatWrapping;
 tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.anisotropy=16;tex.needsUpdate=true;
 return tex
}
