import {seed} from './core.js'
// Each survey line separates two solid blocks. Only the rubble between them changes grade.
const layout=[[-448,8.9],[-336,11.3],[-280,5.6],[-168,9.7],[-112,7.7],[56,4.7],[168,9.4],[224,6.6],[448,-11.7]];
const half=726,clamp=(x,l,h)=>Math.max(l,Math.min(x,h)),abs=Math.abs;
const shift=43.2;
let datum=shift;
export const faults=layout.map(([z,d],k)=>{
 const a=datum;datum=Math.round((a-d)*100)/100;
 const f={z,top:Math.max(a,datum),bottom:Math.min(a,datum),dir:Math.sign(d),drop:abs(d),lines:[],crossings:[]};
 const r=seed(9432+119*k),rr=(l,h)=>l+(h-l)*r();
 for(let j=-13;j<=13;j++){
  if(j!==0&&abs(j)>2&&r()<.28&&f.crossings.at(-1)?.x>(j-2)*56)continue;
  f.crossings.push({x:j*56+(j===0||abs(j)<=2&&z===56?0:Math.round(rr(-4.2,4.2))),width:rr(2.16,3.54)})
 }
 for(let x=-half;x<=half;x++){
  let gap=1e3;
  for(const p of f.crossings)gap=Math.min(gap,abs(x-p.x)-p.width);
  let u=clamp(gap/5.5,0,1);u=u*u*(3-2*u);
  const a=x*.119+z*.37,b=x*.0361+k,m=Math.sin(a)*1.21+Math.sin(b)*1.32+Math.sin(.36*x+b)*.59+rr(-.48,.48);
  const h=f.top,l=f.bottom,D=h-l,off=m-.72,slip=rr(.78,1.42),v=rr(.44,.94);
  const edge=rr(.02,.19)+.15*Math.sin(a*1.3);
  const coords=[
    [-9,h],[-7.6,h+rr(-.04,.02)],[off-3.1,h+rr(-.06,.09)],
    [off-1.6,h+edge*.43],[off-.73,h+edge],[off,h+.18+edge],
    [off+.055,h+edge-.09],[off+.138,h-.43+edge*.58],
    [off+.2+slip*.12,h-D*.21+rr(-.14,.12)],
    [off+.48+slip*.16,h-D*.39+rr(-.32,.21)],
    [off+.75+slip*.2,h-D*.63+rr(-.28,.21)],
    [off+1.14+slip*.3,l+D*.125+rr(-.23,.22)],
    [off+1.69+slip*.3,l-.24-v*.78],
    [off+2.35+slip*.29,l+.08+v*.45],
    [off+3.45,l+rr(.02,.34)],[7.75,l+rr(-.035,.051)],[9,l]
  ];
  // Fractured gravel fans, each wide enough for a two-way crossing.
  const row=coords.map(([z0,y],i)=>{
    const t=i/16,zz=-9+18*t;
    const py=h-D*t+Math.sin(t*Math.PI)*(Math.sin(a*1.17+t*7)*.154+rr(-.064,.064))+(i===5||i===11?-.105:0);
    return [zz+u*(z0-zz),py+u*(y-py)]
  });
  f.lines.push({x,row,u})
 }
 return f
});
const byRow=new Map(faults.map(f=>[f.z,f]));
export function ruptured(z,range=9){let c=Math.round(z/56)*56;return abs(z-c)<range&&byRow.has(c)}
const base=new Float32Array(2001);
for(let z=-1000;z<=1000;z++){let h=shift;for(const [v,d] of layout)if(z>v)h-=d;base[z+1000]=Math.round(h*100)/100}
const near=new Array(2001);for(let f of faults)for(let i=-9;i<=9;i++)near[f.z+1000+i]=f;
// Match the exact diagonal in each rendered triangle including the crumbling lip.
export function escarpment(z,x){
 const d=Math.max(abs(x),abs(z));if(d<=514)return 0
 // Keep 4 wide open boulevard canyons through the northern escarpment linking Main City to North Quays/North Line,
 // and slope the north back face smoothly back down to ground at z=-582 so there is NEVER a paper-thin cutoff curtain!
 let gate=1
 if(z<-500){
  if(z<=-582)return 0
  const pass=Math.min(abs(x+152),abs(x),abs(x-56),abs(x-174))
  if(pass<18)return 0
  if(pass<32){const s=(pass-18)/14;gate*=s*s*(3-2*s)}
  if(z<-558){const b=(z+582)/24;gate*=b*b*(3-2*b)}
 }
 const q=Math.min(582,d),a=Math.atan2(x,z)
 const offset=526+5*Math.sin(13*a)+4*Math.sin(33*a)+2*Math.cos(76*a)
 const t=q-offset
 if(t<=0)return 0
 const h=(.3+.16*Math.cos(a*11))*Math.min(7,t)+Math.min(1,Math.max(0,(t-7)/5))*(9+6*Math.cos(9*a)+3*Math.sin(27*a)+5)
 return (h+Math.min(1,t/7)*(1+.7*Math.sin(x*.29+z*.44)+.26*Math.cos(z*.75-x*.53))+Math.max(0,t-12)*.28)*gate
}
export function altitude(z,x=0){
 if(Math.max(abs(x),abs(z))>514&&Math.max(abs(x),abs(z))<584){
 const u=Math.floor(x/2)*2,v=Math.floor(z/2)*2,i=(x-u)*.5,j=(z-v)*.5
 const a=escarpment(v,u),b=escarpment(v,u+2),c=escarpment(v+2,u),d=escarpment(v+2,u+2)
 return bed(z,x)+(i+j<=1?a+(b-a)*i+(c-a)*j:d+(c-d)*(1-i)+(b-d)*(1-j))
 }
 return bed(z,x)
}
export function bed(z,x=0){
 const j=clamp(Math.round(z)+1000,0,2000),f=near[j];
 if(!f)return base[j];
 const d=(z-f.z)*f.dir;
 if(d<=-9)return f.top;if(d>=9)return f.bottom;
 const n=clamp(x+half,0,2*half-.00001),k=Math.floor(n),t=n-k,A=f.lines[k].row,B=f.lines[k+1].row;
 let lo=0,hi=16;
 while(hi>lo+1){const i=(lo+hi)>>1;if(d<A[i][0]*(1-t)+B[i][0]*t)hi=i;else lo=i}
 const a=A[lo],b=B[lo],c=A[hi],e=B[hi];
 const m=d-(1-t)*a[0]-t*e[0];
 return (1-t)*a[1]+t*e[1]+m*(m<0?(e[1]-b[1])/(e[0]-b[0]):(c[1]-a[1])/(c[0]-a[0]))
}
export const groundGLSL='float shelf(float z){return 43.2'+layout.map(([z,d])=>'-('+d.toFixed(2)+')*step('+z.toFixed(1)+',z)').join('')+';} float brokenRoad(float z){return '+layout.map(([z])=>'step(abs(z-('+z.toFixed(1)+')),9.)').join('+')+';} float faultDist(float z){float d=999.;'+layout.map(([z])=>'d=min(d,abs(z-('+z.toFixed(1)+')));').join('')+'return d;}';
export function sculpt(ctx){
 const {scene,T}=ctx;
 const modified=new Set(),temp=new T.Matrix4();
 for(let m of scene.children){
 if(m.userData.absolute||!m.frustumCulled||!(m.isMesh||m.isSprite||m.isGroup))continue;
 if(m.isInstancedMesh){
  for(let i=0;i<m.count;i++){m.getMatrixAt(i,temp);temp.elements[13]+=altitude(temp.elements[14],temp.elements[12]);m.setMatrixAt(i,temp)}
  m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();continue
 }
 if(m.isSprite||m.isGroup||m.position.lengthSq()>.0001){
  m.position.y+=altitude(m.position.z,m.position.x);m.updateMatrix();continue
 }
 let g=m.geometry;if(!g||modified.has(g))continue;modified.add(g);
 let pos=g.attributes.position;
 const datum=g.attributes.groundBase;
 for(let j=0;j<pos.count;j++)pos.setY(j,pos.getY(j)+(datum?datum.getX(j):altitude(pos.getZ(j),pos.getX(j))));
 if(datum)g.deleteAttribute('groundBase');
 pos.needsUpdate=true;g.computeBoundingSphere();g.boundingBox=null
 }
 ctx.altitude=altitude
}