import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export function seed(n){return ()=>{n|=0;n=n+0x6D2B79F5|0;let v=Math.imul(n^n>>>15,1|n);v=v+Math.imul(v^v>>>7,61|v)^v;return ((v^v>>>14)>>>0)/4294967296}}
export function paper(w,h=w){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{willReadFrequently:true})}
export function texture(c,n=1,srgb=true){let t=new T.CanvasTexture(c.canvas);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=n;if(srgb)t.colorSpace=T.SRGBColorSpace;return t}
export function noiseMap(w=512){
 const rand=seed(76812),d=new Uint8Array(w*w*4);
 for(let c=0;c<4;c++){
 let tmp=new Float32Array(w*w),drift=0;
 for(let f=(c===0?4:c===1?12:c===2?64:w);f<=w;f*=2){
 const ar=Float32Array.from({length:f*f},()=>rand()*2-1),amp=Math.pow(2,-drift*(c===2?.22:.68));drift++;
 for(let i=0;i<w;i++){let iy=i*f/w,y=iy|0,v=iy-y;v=v*v*(3-2*v);let a=y*f,b=((y+1)%f)*f;
 for(let j=0;j<w;j++){let ix=j*f/w,x=ix|0,u=ix-x,u1=(x+1)%f;u=u*u*(3-2*u);
 tmp[i*w+j]+=amp*((ar[a+x]*(1-u)+ar[a+u1]*u)*(1-v)+(ar[b+x]*(1-u)+ar[b+u1]*u)*v)}}}
 for(let i=0;i<tmp.length;i++)d[4*i+c]=Math.min(255,Math.max(0,128+tmp[i]*(c===3?126:74)))}
 let t=new T.DataTexture(d,w,w);t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;return t
}
 function surfaces(noise){
 const maps={},data=noise.image.data,r=seed(581);
 const samp=(x,y,c)=>data[4*(((y&511)*512)+(x&511))+c];
 for(const kind of ['moss','wood','rust','concrete','glass','plain']){
 const S=kind==='glass'?512:1024;
 let p=paper(S),img=p.createImageData(S,S),d=img.data;
 for(let i=0;i<d.length;i+=4){
  const idx=i>>2,px=idx%S,py=(idx/S)|0;
  const nx=S===1024?(px>>1):px,ny=S===1024?(py>>1):py;
  let a=samp(nx,ny,0),b=samp(nx,ny,1),c=samp(nx,ny,2),dust=samp(nx,ny,3)-127;
  // High-frequency fine grain octave sampled at 2x shifted coords so 1024px never looks blurry.
  const fine=samp(px*2+17,py*2+53,3)-128,micro=samp(px*3+91,py*3+29,2)-128;
  const streak=samp(px,py>>3,2);
  if(kind==='glass'){
   // Architectural curtain-wall glass: subtle vertical blinds, mullion bars, dust near sill, fine rain sheen.
   const cellX=px%256,cellY=py%256;
   const mullion=(cellX<7||cellX>249||cellY<8||cellY>248);
   const subBar=(cellY>172&&cellY<178);
   if(mullion||subBar){
    const mv=78+fine*.14+(cellX===7||cellY===8?22:0)-(cellX===249||cellY===248?18:0);
    d[i]=mv*.88;d[i+1]=mv*.95;d[i+2]=mv*.98;d[i+3]=255;
   }else{
    const blindWave=Math.sin(py*.55)*.5+.5;
    const hasBlind=cellY<135?(.18*blindWave):0;
    const sillDust=Math.max(0,(cellY-195)/61);
    const rainTrack=Math.max(0,(streak-138)/117);
    const baseG=124+(a-128)*.16+(b-128)*.12+fine*.07+hasBlind*26-sillDust*30+rainTrack*16;
    d[i]=Math.min(255,Math.max(0,baseG*.82+sillDust*18));
    d[i+1]=Math.min(255,Math.max(0,baseG*1.02+sillDust*10));
    d[i+2]=Math.min(255,Math.max(0,baseG*1.12-sillDust*12));
    d[i+3]=255;
   }
   continue;
  }
  let v=212+(a-126)*.17+(b-124)*.18+(c-124)*.15+dust*.11+fine*.13+micro*.07+(streak-112)*.07;
  let stain=kind==='rust'?Math.max(0,Math.min(1,(b*.5+a*.5+c*.22+dust*.2+fine*.15-166)/26)):0;
  if(kind==='wood'){
   const plankX=px%128,plankY=py%512;
   const seam=plankX<2||plankY<2?.68:(plankX===2||plankY===2?1.08:1);
   const plankShift=((px>>7)*29+(py>>9)*17)%19-9;
   const ring=Math.sin(px*.28+a*.065+Math.sin(py*.018)*3.8)*18+Math.sin(px*.85+b*.04)*6;
   v=(v*.62+streak*.38+ring+plankShift)*seam;
  }else if(kind==='concrete'){
   // Crisp poured architectural formwork panels with subtle bevel highlight and fine stone aggregate.
   const bx=px%256,by=py%128;
   const groove=(by<2||bx<2)?.76:(by===2||bx===2)?1.07:1;
   const panelTint=((((px>>8)*13+(py>>7)*7)&7)-3.5)*2.4;
   v=(v+panelTint+fine*.09)*groove;
  }else if(kind==='moss'){
   v=166+(b-126)*.42+(c-125)*.38+fine*.24+micro*.16;
  }else if(kind==='plain'){
   // Fine neutral mineral/plaster patina so untagged mat(0x...) surfaces never look like flat plastic.
   v=218+(a-126)*.12+(b-125)*.12+dust*.09+fine*.10+micro*.06;
  }else if(kind==='rust'){
   const rx=px%256,ry=py%256;
   const plate=(rx<2||ry<2)?.74:(rx===2||ry===2)?1.09:1;
   v=(v+fine*.11)*plate;
  }
  d[i]=Math.min(255,Math.max(0,v+stain*20));
  d[i+1]=Math.min(255,Math.max(0,v*(1-stain*.44)));
  d[i+2]=Math.min(255,Math.max(0,v*(1-stain*.66)));
  d[i+3]=255
 }
 p.putImageData(img,0,0);
 if(kind==='concrete'){
  // Architectural tie-rod holes and subtle hairline mineral cracks.
  p.fillStyle='rgba(36,34,28,.26)';
  for(let y=64;y<S;y+=128)for(let x=64;x<S;x+=256){
   p.beginPath();p.arc(x,y,3.2,0,6.283);p.fill();
   p.beginPath();p.arc(x+128,y,3.2,0,6.283);p.fill();
  }
  p.strokeStyle='rgba(28,26,22,.16)';p.lineWidth=1.1;
  for(let k=0;k<18;k++){
   let cx=r()*S,cy=r()*S;p.beginPath();p.moveTo(cx,cy);
   for(let s=0;s<7;s++){cx+=(r()-.5)*42;cy+=r()*26;p.lineTo(cx,cy)}
   p.stroke();
  }
 }
 if(kind==='rust'){
  // Rivet rows along steel plate seams and localized oxide flakes.
  p.fillStyle='rgba(30,24,18,.34)';
  for(let y=12;y<S;y+=256)for(let x=16;x<S;x+=32){p.beginPath();p.arc(x,y,2.3,0,6.283);p.fill()}
  for(let i=0;i<240;i++){
   p.fillStyle=r()<.6?'rgba(84,36,16,.22)':'rgba(176,120,64,.14)';
   p.fillRect(r()*S,r()*S,2+r()*18,1+r()*10);
  }
 }
 if(kind==='glass'){
  // Diagonal specular sky band and delicate weathered rain streaks across glass panes.
  const lg=p.createLinearGradient(0,0,S,S);
  lg.addColorStop(0,'rgba(220,240,246,.16)');lg.addColorStop(.45,'rgba(160,190,200,.03)');
  lg.addColorStop(.55,'rgba(235,245,248,.18)');lg.addColorStop(1,'rgba(70,95,105,.12)');
  p.fillStyle=lg;p.fillRect(0,0,S,S);
  for(let i=0;i<180;i++){
   p.fillStyle=r()<.5?'rgba(225,238,240,.10)':'rgba(24,36,38,.12)';
   p.fillRect(r()*S,r()*S,1+r()*1.8,8+r()**2*64);
  }
 }else{
  for(let i=0;i<2200;i++){
   p.fillStyle=r()<.52?'rgba(24,19,12,.18)':'rgba(238,242,226,.14)';
   p.fillRect(r()*S,r()*S,r()*1.8+.3,r()**3*(kind==='wood'?96:kind==='rust'?28:18)+.4)
  }
 }
 maps[kind]=texture(p,8)
 }
 return maps
}
export function createContext(scene){
 const rand=seed(41732),noise=noiseMap(),maps=surfaces(noise),materials=new Map(),templates=new Map(),groups=new Map(),cbs=[],blocks=[],grid=new Map();
 function mat(color,kind='plain'){const key=kind+color;if(!materials.has(key))materials.set(key,new T.MeshLambertMaterial({color,map:maps[kind]||null}));return materials.get(key)}
 function sign(text,w,h,bg,fg){
 let p=paper(Math.min(1536,Math.round(w/h*192)),192),W=p.canvas.width;
 p.fillStyle=bg;p.fillRect(0,0,W,192);p.textAlign='center';p.textBaseline='middle';p.fillStyle=fg;p.font='bold 114px "Microsoft YaHei"';p.fillText(text,W/2,99,W*.9);p.strokeStyle=fg;p.globalAlpha=.6;p.lineWidth=3;p.strokeRect(9,9,W-18,174);let r=seed(W);
 for(let j=0;j<1200;j++){p.fillStyle=r()<.5?'#181c12':'#c5c6ac';p.globalAlpha=r()*.4;p.fillRect(r()*W,r()*192,r()*4,r()**4*26+1)}
 return new T.MeshLambertMaterial({map:texture(p,8)})
 }
 function block(x,z,w,d,y0=0,y1=2,ry=0){
 if(![x,z,w,d,y0,y1,ry].every(Number.isFinite)||w<=0||d<=0||y1<=y0)return;
 const c=Math.cos(ry),s=Math.sin(ry),bw=Math.abs(w*c)+Math.abs(d*s),bd=Math.abs(w*s)+Math.abs(d*c),b={x,z,w,d,y0,y1,ry,c,s};
 blocks.push(b);
 for(let i=Math.floor((x-bw*.5-1)/8);i<=Math.floor((x+bw*.5+1)/8);i++)
 for(let j=Math.floor((z-bd*.5-1)/8);j<=Math.floor((z+bd*.5+1)/8);j++){let k=i*1000+j;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(b)}
 return b
 }
 function near(x,z){const list=grid.get(Math.floor(x/8)*1000+Math.floor(z/8))||[]
 if(!list.absolute)return list
 const h=list.absolute(z,x)
 if(!h)return list
 return list.map(b=>b.world?{...b,y0:b.y0-h,y1:b.y1-h}:b)
 }
 function globalBlock(altitude,...args){
  const b=block(...args);if(!b)return
  b.world=true
  const dx=b.w*.5+1,dz=b.d*.5+1
  for(let i=Math.floor((b.x-dx)/8);i<=Math.floor((b.x+dx)/8);i++)
  for(let j=Math.floor((b.z-dz)/8);j<=Math.floor((b.z+dz)/8);j++){
    const list=grid.get(i*1000+j);if(list)list.absolute=altitude
  }
  return b
 }
 function touches(b,x,z,r=.32){
 const dx=x-b.x,dz=z-b.z,u=Math.max(0,Math.abs(b.c*dx-b.s*dz)-b.w/2),v=Math.max(0,Math.abs(b.s*dx+b.c*dz)-b.d/2);return u*u+v*v<r*r}
 function occupied(x,z,r=.35,h=2){return near(x,z).some(b=>b.y1>.46&&b.y0<h&&touches(b,x,z,r))}
 const V=new T.Vector3(),N=new T.Vector3(),Q=new T.Quaternion(),Y=new T.Vector3(0,1,0),M=new T.Matrix4(),S=new T.Vector3(),P=new T.Vector3(),rot=new T.Euler(),white=new T.Color(1,1,1);
 function batch(geo,m,x,y,z,sx,sy,sz,q){
 if(!m?.isMaterial)m=mat(m??0xffffff);
 const simple=!m.transparent&&m.isMeshLambertMaterial&&!m.emissive.getHex()&&(!m.map||Object.values(maps).includes(m.map))&&m.side===0;
 const id=(simple?'k'+(m.map?.uuid||'flat'):m.uuid)+'|'+Math.floor((x+22)/44)+'|'+Math.floor((z+22)/44);
 let b=groups.get(id);
 if(!b){let use=m;if(simple){use=m.clone();use.color.copy(white);use.vertexColors=true}
 groups.set(id,b={p:[],n:[],uv:[],sz:[],col:[],i:[],m:use,simple,glass:m.map===maps.glass})}
 const pos=geo.attributes.position,norm=geo.attributes.normal,uv=geo.attributes.uv,off=b.p.length/3,ix=geo.index;
 M.compose(P.set(x,y,z),q,S.set(sx,sy,sz));
 for(let j=0;j<pos.count;j++){
 V.fromBufferAttribute(pos,j).applyMatrix4(M);
 N.fromBufferAttribute(norm,j).applyQuaternion(q);
 b.p.push(V.x,V.y,V.z);b.n.push(N.x,N.y,N.z);
 if(b.glass){
  if(geo.type==='BoxGeometry'){
   const fw=j<8?sz:sx,fh=j>=8&&j<16?sz:sy;
   b.uv.push(uv.getX(j),uv.getY(j));b.sz.push(fw,fh);
  }else{
   const fw=Math.max(sx,sz),fh=sy;
   b.uv.push(uv.getX(j),uv.getY(j));b.sz.push(fw,fh);
  }
 }else if(simple&&m.map){
 if(geo.type==='BoxGeometry'){let a=j<8?sz:sx,h=j>=8&&j<16?sz:sy;b.uv.push((uv.getX(j)*a+x*.25+z*.13)/3.2,(uv.getY(j)*h+y*.45)/3.2)}
 else if(geo.userData?.boxUV){
  const ax=Math.abs(N.x),ay=Math.abs(N.y),az=Math.abs(N.z);
  if(ay>=ax&&ay>=az)b.uv.push((V.x+V.z*.13)/3.2,(V.z+V.x*.13)/3.2);
  else if(ax>=az)b.uv.push((V.z+V.x*.25)/3.2,(V.y*.98)/3.2);
  else b.uv.push((V.x+V.z*.25)/3.2,(V.y*.98)/3.2);
 }
 else b.uv.push(uv.getX(j)*Math.max(1,Math.round(sx*6.283/2.4)),uv.getY(j)*sy/2.6)
 }else b.uv.push(uv.getX(j),uv.getY(j));
 if(simple)b.col.push(m.color.r,m.color.g,m.color.b)
 }
 if(ix)for(let j=0;j<ix.count;j++)b.i.push(ix.getX(j)+off);else for(let j=0;j<pos.count;j++)b.i.push(j+off)
 }
 const cube=new T.BoxGeometry();
 const wedgeGeo=(()=>{
  const g=new T.BufferGeometry();
  const pts=[
   -.5,-.5,.5, .5,-.5,.5, .5,-.5,-.5, -.5,-.5,-.5,
   -.5,.5,-.5, .5,.5,-.5
  ];
  const faces=[
   [0,3,2,1],[3,4,5,2],[0,1,5,4],
   [0,4,3],[1,2,5]
  ];
  const pos=[],nrm=[],uvs=[],idx=[],vA=new T.Vector3(),vB=new T.Vector3(),vC=new T.Vector3(),e1=new T.Vector3(),e2=new T.Vector3(),fn=new T.Vector3();
  for(const f of faces){
   const base=pos.length/3;
   vA.set(pts[f[0]*3],pts[f[0]*3+1],pts[f[0]*3+2]);
   vB.set(pts[f[1]*3],pts[f[1]*3+1],pts[f[1]*3+2]);
   vC.set(pts[f[2]*3],pts[f[2]*3+1],pts[f[2]*3+2]);
   fn.crossVectors(e1.subVectors(vB,vA),e2.subVectors(vC,vA)).normalize();
   for(let k=0;k<f.length;k++){
    const id=f[k]*3;pos.push(pts[id],pts[id+1],pts[id+2]);nrm.push(fn.x,fn.y,fn.z);uvs.push(k&1?1:0,k>1?1:0);
   }
   idx.push(base,base+1,base+2);if(f.length===4)idx.push(base,base+2,base+3);
  }
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(nrm,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
  g.setIndex(idx);g.userData.boxUV=true;return g;
 })();
 function box(x,y,z,w,h,d,m,ry=0,rx=0,rz=0){if(w*h*d<=0)return;batch(cube,m,x,y,z,w,h,d,Q.setFromEuler(rot.set(rx,ry,rz,'YXZ')))}
 function chamfer(x,y,z,w,h,d,m,ry=0,rx=0,rz=0,rad=.035){
  if(w*h*d<=0)return;
  const r=Math.min(rad,w*.34,h*.34,d*.34);
  if(r<.005){box(x,y,z,w,h,d,m,ry,rx,rz);return}
  const k='ch|'+w.toFixed(2)+'|'+h.toFixed(2)+'|'+d.toFixed(2)+'|'+r.toFixed(3);
  if(!templates.has(k)){const g=new RoundedBoxGeometry(w,h,d,1,r);g.userData.boxUV=true;templates.set(k,g)}
  batch(templates.get(k),m,x,y,z,1,1,1,Q.setFromEuler(rot.set(rx,ry,rz,'YXZ')))
 }
 function wedge(x,y,z,w,h,d,m,ry=0,rx=0,rz=0){if(w*h*d<=0)return;batch(wedgeGeo,m,x,y,z,w,h,d,Q.setFromEuler(rot.set(rx,ry,rz,'YXZ')))}
 function rod(x1,y1,z1,x2,y2,z2,r,m,n=7,rTop=r){
 const len=V.set(x2-x1,y2-y1,z2-z1).length();if(len<.0001||r<=0)return;
 let ratio=+(rTop/r).toFixed(2),k=n+'|'+ratio;
 if(!templates.has(k))templates.set(k,new T.CylinderGeometry(ratio,1,1,n));
 batch(templates.get(k),m,(x1+x2)/2,(y1+y2)/2,(z1+z2)/2,r,len,r,Q.setFromUnitVectors(Y,V.normalize()))
 }
 function brokenEdge(x,y,z,len,thick,dirY,mSlab,mRebar,rng=rand){
  const n=Math.max(3,Math.round(len/.72)),step=len/n,cs=Math.cos(dirY),sn=Math.sin(dirY);
  const pt=(u,dy,v)=>[x+u*cs+v*sn,y+dy,z-u*sn+v*cs];
  for(let i=0;i<n;i++){
   const u=(i+.5)*step-len*.5,reach=.12+rng()*.34,cw=step*(.52+rng()*.56),ch=thick*(.55+rng()*.52);
   const [cx,cy,cz]=pt(u,(rng()-.5)*thick*.18,reach*.42);
   if(i%3===0)wedge(cx,cy,cz,cw,ch,reach,mSlab,dirY+(rng()-.5)*.22,(rng()-.5)*.14,(rng()-.5)*.16);
   else chamfer(cx,cy,cz,cw,ch,reach,mSlab,dirY+(rng()-.5)*.28,(rng()-.5)*.12,(rng()-.5)*.14,Math.min(.04,ch*.25));
   if(rng()<.68){
    const l=.26+rng()*.68,bend=(rng()-.5)*.28,droop=-.04-rng()*.32;
    const p0=pt(u+(rng()-.5)*step*.4,(rng()-.5)*thick*.3,-.08);
    const p1=pt(u+bend,droop*.45,l*.55);
    const p2=pt(u+bend*1.6,droop,l);
    rod(p0[0],p0[1],p0[2],p1[0],p1[1],p1[2],.016+rng()*.01,mRebar,5);
    if(rng()<.6)rod(p1[0],p1[1],p1[2],p2[0],p2[1],p2[2],.014+rng()*.008,mRebar,5);
   }
  }
 }
 function ageSurface(src){
 const hard=src.map===maps.rust,wood=src.map===maps.wood,isMoss=src.map===maps.moss,isGlass=src.map===maps.glass;
 if(!src.map||!src.vertexColors)return src;
 if(isGlass){
  // 327-Year Post-Apocalyptic 3D Parallax Interior-Mapped Architectural Glass:
  // - Thin edge faces (<0.36m) render as corroded rusted metal casings & mossy stone sills (zero "glass block" edges).
  // - Window faces get exact recessed shadow reveals, corroded perimeter/mullion frames, creeping sill moss,
  //   ~36% shattered open panes with jagged corner shards, spiderweb cracks, crooked blinds inside real 3D ray-cast ruined rooms, and grime-dulled Fresnel sky reflection.
  const gm=new T.MeshStandardMaterial({vertexColors:true,map:src.map,metalness:.22,roughness:.24});
  gm.customProgramCacheKey=()=>'archGlass3DApoc';
  gm.onBeforeCompile=sh=>{
   sh.uniforms.worldTexture={value:noise};
   sh.vertexShader='attribute vec2 aSize;varying vec3 positionWS,normalWS;varying vec2 vWinUV,vWinSize;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\npositionWS=position;normalWS=normal;vWinUV=uv;vWinSize=aSize;');
   sh.fragmentShader='varying vec3 positionWS,normalWS;varying vec2 vWinUV,vWinSize;uniform sampler2D worldTexture;\n'+sh.fragmentShader
    .replace('#include <map_fragment>',`
     // Procedural post-apocalyptic interior-mapped window shader drives diffuse directly.
    `)
    .replace('#include <color_fragment>',`
     #include <color_fragment>
     vec3 gw=positionWS;
     vec3 gN=normalize(normalWS);
     float fw=max(vWinSize.x,.05),fh=max(vWinSize.y,.05);
     float gIsEdge=step(min(fw,fh),.36);
     // Exact outer perimeter bezel & deep recessed window reveal shadow in meters.
     float dxM=min(vWinUV.x,1.-vWinUV.x)*fw;
     float dyM=min(vWinUV.y,1.-vWinUV.y)*fh;
     float outerRim=1.-step(.075,min(dxM,dyM));
     float sillLip=1.-step(.11,vWinUV.y*fh);
     float topShadow=smoothstep(0.,.34,(1.-vWinUV.y)*fh);
     float sideShadow=smoothstep(0.,.18,dxM);
     float revealAO=mix(.18,1.,topShadow*sideShadow);
     // Perfectly centered architectural mullions & upper transom bar.
     float nCols=max(1.,floor(fw/1.55+.5));
     float nRows=fh>2.05?2.:1.;
     float colIdx=floor(vWinUV.x*nCols);
     float colFrac=fract(vWinUV.x*nCols);
     float colDist=min(colFrac,1.-colFrac)*(fw/nCols);
     float vMullion=1.-step(.038,colDist);
     float hTransom=nRows>1.5?(1.-step(.042,abs(vWinUV.y-.71)*fh)):0.;
     float gFrame=clamp(max(max(outerRim,sillLip),max(vMullion,hTransom)),0.,1.);
     float gSolid=max(gIsEdge,gFrame);
     // Heavy 327-year grime, rust drips from top lintel, and creeping moss from bottom sill.
     vec4 gDirt=texture2D(worldTexture,vec2(gw.x+gw.z*.81,gw.y)*vec2(.16,.07));
     vec4 gRain=texture2D(worldTexture,vec2(gw.x+gw.z,gw.y)*vec2(.64,.026));
     vec4 gFine=texture2D(worldTexture,vec2(gw.x+gw.z,gw.y)*.48);
     float lintelRust=smoothstep(.45,.82,gRain.b*.6+gDirt.r*.4)*smoothstep(.42,1.,vWinUV.y);
     float sillMoss=smoothstep(.44,.76,gDirt.g*.55+gFine.r*.45+(1.-vWinUV.y)*.58)*smoothstep(.38,0.,vWinUV.y);
     float gGrime=clamp(smoothstep(.36,.78,gDirt.r*.48+gRain.b*.36+gFine.b*.16+(1.-vWinUV.y)*.34)+lintelRust*.42,0.,1.)*(1.-gSolid);
     // Per-pane deterministic hash so adjacent panes break, tilt blinds, and age independently.
     float rowIdx=nRows>1.5?step(.71,vWinUV.y):0.;
     vec2 paneSeed=vec2(colIdx,rowIdx)+floor(vec2(gw.x*.21+gw.z*.19,gw.y*.27));
     float ph1=fract(sin(dot(paneSeed,vec2(127.1,311.7)))*43758.5453);
     float ph2=fract(sin(dot(paneSeed,vec2(269.5,183.3)))*43758.5453);
     // ~36% of panes are shattered/broken open with jagged surviving corner shards!
     vec2 pLocal=vec2(colFrac,nRows>1.5?(rowIdx>.5?(vWinUV.y-.71)/.29:vWinUV.y/.71):vWinUV.y);
     float holeRad=length((pLocal-vec2(.48+.18*(ph1-.5),.46+.18*(ph2-.5)))*vec2(1.,1.15));
     float jag=gFine.r*.22+sin(atan(pLocal.y-.5,pLocal.x-.5)*7.+ph1*9.)*.07;
     float gBroken=step(.64,ph1)*step(holeRad+jag,.46)*(1.-gSolid);
     float shardRim=step(.64,ph1)*smoothstep(.44,.47,holeRad+jag)*smoothstep(.53,.47,holeRad+jag)*(1.-gSolid);
     // Hairline diagonal impact crack on another ~24% of surviving panes.
     float crackLine=step(.40,ph1)*step(ph1,.64)*(1.-smoothstep(.008,.024,abs((pLocal.y-.5)-(pLocal.x-.5)*(ph2*2.-1.)+(gFine.g-.5)*.08)));
     // --- Analytical 3D Parallax Interior Mapping (ruined 327-year abandoned rooms) ---
     vec3 gT=abs(gN.y)<.92?normalize(cross(vec3(0.,1.,0.),gN)):vec3(1.,0.,0.);
     vec3 gB=normalize(cross(gN,gT));
     vec3 viewWS=normalize(gw-cameraPosition);
     float rCols=max(1.,floor(fw/3.1+.5));
     float rRows=max(1.,floor(fh/3.0+.5));
     vec2 rCell=floor(vec2(vWinUV.x*rCols,vWinUV.y*rRows));
     vec2 rUV=fract(vec2(vWinUV.x*rCols,vWinUV.y*rRows));
     vec2 roomSeed=rCell+floor(vec2(gw.x*.17+gw.z*.23,gw.y*.29));
     float rh1=fract(sin(dot(roomSeed,vec2(127.1,311.7)))*43758.5453);
     float rh2=fract(sin(dot(roomSeed,vec2(269.5,183.3)))*43758.5453);
     float rh3=fract(sin(dot(roomSeed,vec2(419.2,371.9)))*43758.5453);
     float rw=max(fw/rCols,1.1),rh=max(fh/rRows,1.1),rdDepth=2.9;
     vec3 ro=vec3(rUV,0.);
     vec3 rd=vec3(dot(viewWS,gT)/rw,dot(viewWS,gB)/rh,max(dot(viewWS,-gN),.08)/rdDepth);
     float tx=rd.x>0.?(1.-ro.x)/max(rd.x,1e-4):-ro.x/min(rd.x,-1e-4);
     float ty=rd.y>0.?(1.-ro.y)/max(rd.y,1e-4):-ro.y/min(rd.y,-1e-4);
     float tz=1./max(rd.z,1e-4);
     float tHit=min(tz,min(tx,ty));
     vec3 hit=clamp(ro+rd*tHit,0.,1.);
     // Darkened ruined interior palette (peeling plaster, water-damaged office walls, indoor moss).
     vec3 wallTone=mix(vec3(.14,.15,.13),vec3(.22,.18,.13),rh1);
     wallTone=mix(wallTone,vec3(.11,.17,.17),step(.62,rh2));
     vec3 roomCol=wallTone*(.72+.42*gDirt.b);
     if(tHit>=tz-1e-3){
      roomCol*=mix(.55,1.,step(.34,hit.y));
      float shelf=step(.14,hit.x)*step(hit.x,.86)*step(.06,hit.y)*step(hit.y,.66);
      float books=step(.48,fract(hit.y*10.))*(.5+.5*fract(sin(floor(hit.x*16.)*91.7)*43758.5));
      if(rh3<.52)roomCol=mix(roomCol,vec3(.14,.10,.07)*books,shelf*.7);
      else if(abs(hit.x-.52)<.17&&hit.y<.74)roomCol*=.32;
     }else if(tHit>=ty-1e-3){
      if(rd.y>0.){
       float cGrid=smoothstep(.04,.09,min(fract(hit.x*3.),1.-fract(hit.x*3.)))*smoothstep(.04,.09,min(fract(hit.z*3.),1.-fract(hit.z*3.)));
       roomCol=vec3(.22,.22,.20)*(.75+.25*cGrid);
       float lampBox=step(abs(hit.x-.5),.22)*step(abs(hit.z-.48),.26);
       roomCol=mix(roomCol,vec3(.28,.30,.28),lampBox*.6);
      }else{
       roomCol=vec3(.12,.11,.08)*(.8+.2*sin(hit.x*28.));
      }
     }else{
      roomCol*=.78*mix(.62,1.,step(.12,hit.y));
     }
     float cornerAO=smoothstep(0.,.22,min(hit.x,1.-hit.x))*smoothstep(0.,.22,min(hit.y,1.-hit.y));
     roomCol*=(.22+.78*(1.-hit.z*.68))*(.55+.45*cornerAO)*revealAO;
     // Crooked, half-broken Venetian blinds or ragged curtains hanging behind the glass.
     float hasBlind=step(.26,rh1);
     float blindTilt=(rh3-.5)*.28;
     float blindDrop=.18+rh2*.56;
     float inBlind=hasBlind*step(1.-blindDrop,rUV.y+(rUV.x-.5)*blindTilt);
     float slat=.68+.32*sin((vWinUV.y*fh+(rUV.x-.5)*blindTilt)*34.);
     vec3 blindCol=mix(vec3(.24,.23,.18),vec3(.18,.22,.20),step(.5,rh3))*slat*revealAO*(.75+.35*gDirt.r);
     float hasCurtain=(1.-hasBlind)*step(.32,rh2);
     float inCurtain=hasCurtain*(1.-smoothstep(.14,.26,min(rUV.x,1.-rUV.x)+sin(rUV.y*9.)*.03));
     vec3 curtainCol=mix(vec3(.21,.15,.12),vec3(.15,.20,.18),rh3)*(.72+.28*sin(rUV.x*44.))*revealAO;
     roomCol=mix(roomCol,blindCol,inBlind*.86);
     roomCol=mix(roomCol,curtainCol,inCurtain*.84);
     // Open broken cavity is much darker and unglazed; surviving glass carries algae/rust/dust grime.
     roomCol*=mix(1.,.42,gBroken);
     vec3 glassBase=mix(roomCol,vec3(.15,.16,.12),gGrime*.52);
     glassBase=mix(glassBase,vec3(.26,.14,.08),lintelRust*.32*(1.-gBroken));
     glassBase=mix(glassBase,vec3(.07,.10,.04)*(.75+.4*gFine.g),sillMoss*.82);
     glassBase+=vec3(.34,.40,.41)*(shardRim*.42+crackLine*.24);
     // Corroded rusted metal casing & mossy weathered stone sill on frame & thin edge faces.
     float rustPatch=smoothstep(.46,.78,gDirt.r*.55+gFine.a*.45);
     vec3 casingCol=mix(vec3(.11,.12,.115),vec3(.24,.12,.07),rustPatch*.62);
     casingCol=mix(casingCol,vec3(.20,.19,.16),sillLip*(1.-gIsEdge));
     if(gIsEdge>.5&&gN.y>.6)casingCol=vec3(.22,.21,.18)*(.75+.3*gDirt.g);
     casingCol=mix(casingCol,vec3(.06,.09,.035),sillMoss*.75+step(.68,gDirt.g)*gIsEdge*.45);
     diffuseColor.rgb=mix(glassBase,casingCol,gSolid);
    `)
    .replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=clamp(mix(.16,.76,gSolid)+gGrime*.46+gBroken*.74+sillMoss*.55,.12,.96);
    `)
    .replace('#include <metalnessmap_fragment>',`
     #include <metalnessmap_fragment>
     metalnessFactor=mix(.12,.34,gSolid)*(1.-gGrime*.65)*(1.-sillMoss);
    `)
    .replace('#include <opaque_fragment>',`
     float gGlassMask=(1.-gSolid)*(1.-gBroken)*(1.-gGrime*.64)*(1.-sillMoss*.9);
     if(gGlassMask>.02){
      vec3 gV=normalize(vViewPosition);
      vec3 gR=inverseTransformDirection(reflect(-gV,normal),viewMatrix);
      float gNdotV=clamp(dot(normal,gV),0.,1.);
      float gFresnel=pow(1.-gNdotV,3.8);
      float gAz=atan(gR.z,gR.x)*.15915494+.5;
      vec3 gSkyN=texture2D(worldTexture,vec2(gAz*2.3,gR.y*.42)+gw.xz*.002).rgb;
      float gHoriz=smoothstep(-.04,.22,gR.y+(gSkyN.r-.5)*.20);
      vec3 gCityRef=mix(vec3(.06,.09,.09),vec3(.14,.18,.18),gSkyN.g);
      vec3 gSkyRef=mix(vec3(.42,.52,.56),vec3(.72,.80,.84),smoothstep(.12,.76,gR.y+gSkyN.b*.22));
      vec3 gRef=mix(gCityRef,gSkyRef,gHoriz);
      outgoingLight+=gRef*(.05+.42*gFresnel)*gGlassMask;
     }
     #include <opaque_fragment>
    `);
  };
  return gm;
 }
 const m=new T.MeshStandardMaterial({vertexColors:true,map:src.map,metalness:hard?.28:.02,roughness:hard?.68:wood?.78:isMoss?.94:.86});
 m.onBeforeCompile=sh=>{
   sh.uniforms.worldTexture={value:noise};
   sh.vertexShader='varying vec3 positionWS,normalWS;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\npositionWS=position;normalWS=normal;');
   sh.fragmentShader='varying vec3 positionWS,normalWS;uniform sampler2D worldTexture;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec3 w=positionWS;
     vec3 nw=normalize(normalWS);
     float horiz=smoothstep(.45,.82,abs(nw.y));
     float upFace=smoothstep(.35,.85,nw.y);
     // Isotropic xz coordinates on horizontal floors/roofs so rain drips NEVER streak diagonally across floors!
     vec2 wallSt=vec2(w.x+w.z*.763,w.y+w.z*.11-w.x*.09);
     vec2 st=mix(wallSt,w.xz,horiz);
     vec4 stain=texture2D(worldTexture,st*vec2(.082,mix(.034,.082,horiz)));
     vec4 drip=texture2D(worldTexture,vec2(w.x+w.z,w.y)*vec2(.52,.022));
     vec4 grime=texture2D(worldTexture,st*.28);
     vec4 macroTone=texture2D(worldTexture,w.xz*.016+vec2(w.y*.009,-w.y*.006));
     float wallStreak=(drip.b*.32+drip.g*.26+stain.r*.42)*(1.-horiz);
     float floorAge=(stain.r*.52+grime.g*.48)*horiz;
     float patina=smoothstep(.36,.74,wallStreak*.62+floorAge*.56+grime.g*.28+stain.b*.12);
     float baseShade=smoothstep(-.4,.42,1.2-w.y+stain.b*.42);
     float moss=smoothstep(.52,.74,stain.r*.18+stain.g*.34+grime.r*.24+wallStreak*.10+baseShade*.20+upFace*.24);
     float rustBleed=smoothstep(.64,.86,stain.b*.52+drip.g*.48)*(1.-moss);
     float wetBand=clamp(baseShade*.52+smoothstep(.54,.84,wallStreak)*.45+smoothstep(.62,.82,stain.b)*upFace*.45,0.,1.)*(1.-moss);
     vec3 warmShift=mix(vec3(.92,.95,.96),vec3(1.06,.99,.91),macroTone.r);
     diffuseColor.rgb*=warmShift*clamp(1.14-.50*patina-.20*baseShade+(grime.b-.5)*.22,.34,1.26);
     diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.05,.62,.42),rustBleed*.34);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.048,.068,.024)*(.68+grime.g*.62),moss*.82);
   `).replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor+(grime.a-.5)*.16+moss*.24-wetBand*.34,.24,.97);
   `).replace('#include <metalnessmap_fragment>',`
     #include <metalnessmap_fragment>
     metalnessFactor*=clamp((1.-moss)*(1.-patina*.8)*(1.-rustBleed*.7),.0,1.);
   `).replace('#include <normal_fragment_maps>',`
     #include <normal_fragment_maps>
     // Distance-attenuated smooth noise perturbation (no screen-space dFdx/dFdy pixel-quad shimmering!).
     float nFade=smoothstep(34.,5.,length(vViewPosition));
     normal=normalize(normal+mat3(viewMatrix)*vec3(grime.a-.5,grime.b-.5,stain.b-.5)*.085*nFade);
   `);
 };
 return m
}
 const aged=new Map();
 function finish(){
 for(let [k,b] of groups){
 const g=new T.BufferGeometry();
 for(let [id,a,n]of [['position',b.p,3],['normal',b.n,3],['uv',b.uv,2],['aSize',b.sz,2],['color',b.col,3]])if(a.length)g.setAttribute(id,new T.Float32BufferAttribute(a,n));
 g.setIndex(b.i);if(b.simple&&b.m.map){if(!aged.has(b.m.map))aged.set(b.m.map,ageSurface(b.m));b.m=aged.get(b.m.map)}const mesh=new T.Mesh(g,b.m);mesh.userData.civil=b.simple;mesh.castShadow=!b.m.transparent;mesh.receiveShadow=true;mesh.matrixAutoUpdate=false;scene.add(mesh);groups.delete(k)
 }}
 return {T,scene,rand,mat,box,chamfer,wedge,rod,brokenEdge,block,globalBlock,sign,near,blocks,touches,occupied,finish,noise,animate:fn=>cbs.push(fn),cbs}
}
