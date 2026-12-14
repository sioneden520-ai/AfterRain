import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export function seed(n){return ()=>{n|=0;n=n+0x6D2B79F5|0;let v=Math.imul(n^n>>>15,1|n);v=v+Math.imul(v^v>>>7,61|v)^v;return ((v^v>>>14)>>>0)/4294967296}}
export function paper(w,h=w){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{willReadFrequently:true})}
export function texture(c,n=1,srgb=true){let t=new T.CanvasTexture(c.canvas);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=n>=4?16:n;if(srgb)t.colorSpace=T.SRGBColorSpace;return t}
export function makeNormalMap(src,strength=1.6,maxDim=512){
 const canvas=src.canvas||src,sw=canvas.width||512,sh=canvas.height||512;
 const w=Math.min(maxDim,sw),h=Math.min(maxDim,sh);
 let ctx2;
 if(w===sw&&h===sh&&src.getImageData)ctx2=src;
 else{
  ctx2=paper(w,h);
  try{ctx2.drawImage(canvas,0,0,sw,sh,0,0,w,h)}catch{}
 }
 const raw=ctx2.getImageData(0,0,w,h).data;
 const lum=new Float32Array(w*h);
 for(let i=0,j=0;i<lum.length;i++,j+=4)lum[i]=(raw[j]*.299+raw[j+1]*.587+raw[j+2]*.114)/255;
 const out=new Uint8Array(w*h*4);
 const wm=w-1,hm=h-1,wPow=(w&wm)===0,hPow=(h&hm)===0;
 const at=(x,y)=>{
  const xx=wPow?(x&wm):((x%w)+w)%w;
  const yy=hPow?(y&hm):((y%h)+h)%h;
  return lum[yy*w+xx];
 };
 for(let y=0;y<h;y++){
  for(let x=0;x<w;x++){
   const tl=at(x-1,y-1),tc=at(x,y-1),tr=at(x+1,y-1);
   const ml=at(x-1,y),mr=at(x+1,y);
   const bl=at(x-1,y+1),bc=at(x,y+1),br=at(x+1,y+1);
   const dx=((tr+2*mr+br)-(tl+2*ml+bl))*strength;
   const dy=((bl+2*bc+br)-(tl+2*tc+tr))*strength;
   const nx=-dx,ny=dy,nz=1;
   const inv=1/Math.hypot(nx,ny,nz);
   const k=(y*w+x)*4;
   out[k]=Math.max(0,Math.min(255,Math.round((nx*inv*.5+.5)*255)));
   out[k+1]=Math.max(0,Math.min(255,Math.round((ny*inv*.5+.5)*255)));
   out[k+2]=Math.max(0,Math.min(255,Math.round((nz*inv*.5+.5)*255)));
   out[k+3]=255;
  }
 }
 const t=new T.DataTexture(out,w,h);
 t.flipY=true;
 t.wrapS=t.wrapT=T.RepeatWrapping;
 t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;
 t.anisotropy=16;t.needsUpdate=true;return t;
}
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
   v=(v*.78+streak*.22+ring*.63+plankShift)*(.72+.28*seam);
  }else if(kind==='concrete'){
   // Crisp poured architectural formwork panels with subtle bevel highlight and fine stone aggregate.
   const bx=px%256,by=py%128;
   const groove=(by<2||bx<2)?.76:(by===2||bx===2)?1.07:1;
   const panelTint=((((px>>8)*13+(py>>7)*7)&7)-3.5)*2.4;
   v=(v+panelTint+fine*.04)*(.56+.44*groove);
  }else if(kind==='moss'){
   v=166+(b-126)*.42+(c-125)*.38+fine*.24+micro*.16;
  }else if(kind==='plain'){
   // Fine neutral mineral/plaster patina so untagged mat(0x...) surfaces never look like flat plastic.
   v=218+(a-126)*.12+(b-125)*.12+dust*.09+fine*.10+micro*.06;
  }else if(kind==='rust'){
   const rx=px%256,ry=py%256;
   const plate=(rx<2||ry<2)?.74:(rx===2||ry===2)?1.09:1;
   v=(v+fine*.07)*(.87+.13*plate);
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
 maps[kind]=texture(p,8);
 if(kind!=='glass'){
  const str=kind==='wood'?1.8:kind==='rust'?1.7:kind==='moss'?1.9:kind==='concrete'?1.45:0.95;
  (maps._norm??={})[kind]=makeNormalMap(p,str,512);
 }
 }
 return maps
}
export function createContext(scene){
 const rand=seed(41732),noise=noiseMap(),maps=surfaces(noise),materials=new Map(),templates=new Map(),groups=new Map(),cbs=[],blocks=[],grid=new Map();
 // Distinct batch for glazing across real openings. Closed shells retain parallax interiors.
 maps.pane=maps.glass.clone();
 function mat(color,kind='plain'){const key=kind+color;if(!materials.has(key))materials.set(key,new T.MeshLambertMaterial({color,map:maps[kind]||null}));return materials.get(key)}
 function sign(text,w,h,bg,fg){
 const H=384,W=Math.max(256,Math.min(2048,Math.round(w/h*H))),p=paper(W,H);
 let hash=2166136261;
 for(let i=0;i<text.length;i++)hash=Math.imul(hash^text.charCodeAt(i),16777619);
 hash=(hash^Math.round(w*37)^Math.round(h*91))>>>0;
 const r=seed(hash||1337),s=String(text||'');
 // Pick authentic era/material archetype from text semantics, aspect ratio & deterministic hash.
 const isNote=h>=w*.72||/[记志条纸示]|手记|碑记/.test(s);
 const isTemple=!isNote&&/[庙神戏渡楼亭澜堂茶书药馆巷桥仙居]/.test(s);
 const isEnamel=!isNote&&!isTemple&&/[厂船坞电车泵货库站线梯号F入出通桥煤气水厂]/.test(s);
 const isHazard=!isNote&&/[避难禁止小心应急停水尺]/.test(s);
 const isShop=!isNote&&!isTemple&&!isEnamel&&/[影市铺店饭酒咖百货理发照相糖果面粉食糕点底片维修样张]/.test(s);
 const isCivic=!isNote&&!isTemple&&!isEnamel&&!isShop&&/[上都大道广场礼堂穹顶巨像纪念登记庭园水街]/.test(s);
 const style=isNote?2:isHazard?6:isTemple?0:isEnamel?1:isShop?3:isCivic?4:(hash%3===0?5:hash%3===1?1:3);

 // Base fill with subtle directional sun-fade gradient so no sign looks like flat MS Paint.
 const g0=p.createLinearGradient(0,0,0,H);
 g0.addColorStop(0,bg);g0.addColorStop(1,bg);
 p.fillStyle=g0;p.fillRect(0,0,W,H);
 const fadeTop=p.createLinearGradient(0,0,0,H);
 fadeTop.addColorStop(0,'rgba(255,248,230,.12)');fadeTop.addColorStop(.45,'rgba(0,0,0,0)');fadeTop.addColorStop(1,'rgba(12,14,10,.26)');
 p.fillStyle=fadeTop;p.fillRect(0,0,W,H);

 const clean=s.trim();
 if(style===0){
  // 0: Traditional carved wood plaque (古匾额) — wood grain planks, stepped corner fretwork, calligraphy & red seal.
  for(let y=0;y<H;y+=6){p.fillStyle=y%12?'rgba(18,12,8,.10)':'rgba(245,232,200,.04)';p.fillRect(0,y,W,2)}
  p.strokeStyle=fg;p.globalAlpha=.78;p.lineWidth=7;p.strokeRect(18,18,W-36,H-36);
  p.lineWidth=2.5;p.strokeRect(30,30,W-60,H-60);
  // Corner fretwork L-brackets
  const cSz=34;
  for(const [cx,cy,dx,dy] of [[30,30,1,1],[W-30,30,-1,1],[30,H-30,1,-1],[W-30,H-30,-1,-1]]){
   p.fillStyle=fg;p.globalAlpha=.55;p.fillRect(cx,cy,dx*cSz,dy*6);p.fillRect(cx,cy,dx*6,dy*cSz);
  }
  p.globalAlpha=1;p.textAlign='center';p.textBaseline='middle';
  const fs=Math.round(H*.52);
  p.font='700 '+fs+'px "KaiTi","STKaiti","FangSong","SimSun",serif';
  p.fillStyle='rgba(10,8,6,.55)';p.fillText(clean,W/2+5,H/2+6,W*.82);
  p.fillStyle=fg;p.fillText(clean,W/2,H/2+1,W*.82);
  // Small vermilion chop seal on left or right margin
  if(W>420){
   const sx=hash&1?56:W-92;
   p.fillStyle='rgba(154,46,34,.82)';p.fillRect(sx,H*.56,34,58);
   p.strokeStyle='rgba(240,224,186,.65)';p.lineWidth=2;p.strokeRect(sx+3,H*.56+3,28,52);
  }
 }else if(style===1){
  // 1: Vintage riveted enamel industrial/transit sign (复古搪瓷牌) — header stripe, 4 rusted bolts, heavy bold sans.
  p.fillStyle='rgba(255,255,255,.09)';p.fillRect(0,0,W,H*.14);
  p.fillStyle=fg;p.globalAlpha=.85;p.fillRect(0,22,W,9);p.fillRect(0,H-31,W,9);
  p.globalAlpha=1;
  // Left colored industrial badge block on wide signs
  const hasBadge=W>680;
  if(hasBadge){
   p.fillStyle='rgba(0,0,0,.22)';p.fillRect(28,46,120,H-92);
   p.strokeStyle=fg;p.lineWidth=3;p.strokeRect(32,50,112,H-100);
   p.fillStyle=fg;p.textAlign='center';p.textBaseline='middle';
   p.font='700 44px "Arial Narrow",Arial,sans-serif';
   p.fillText(String((hash%89)+10),88,H/2-18);
   p.font='600 22px monospace';p.fillText('LCN',88,H/2+34);
  }
  p.textAlign='center';p.textBaseline='middle';p.fillStyle=fg;
  p.font='700 '+Math.round(H*.46)+'px "SimHei","Microsoft YaHei",sans-serif';
  const tx=hasBadge?(W+150)/2:W/2,tw=hasBadge?W-210:W*.86;
  p.fillText(clean,tx,H/2+3,tw);
  // 4 corner rivets with rust drips
  for(const [rx,ry] of [[24,48],[W-24,48],[24,H-48],[W-24,H-48]]){
   p.fillStyle='#3b2d22';p.beginPath();p.arc(rx,ry,9,0,6.283);p.fill();
   p.fillStyle='#8c7e6a';p.beginPath();p.arc(rx-2,ry-2,4,0,6.283);p.fill();
   const rg=p.createLinearGradient(0,ry,0,ry+120);
   rg.addColorStop(0,'rgba(118,52,22,.65)');rg.addColorStop(1,'rgba(118,52,22,0)');
   p.fillStyle=rg;p.fillRect(rx-7,ry+4,14,120);
  }
 }else if(style===2){
  // 2: Weathered paper notice / pinned scrap (手写旧纸告示) — ruled notebook lines, tape corners, red stamp.
  for(let y=58;y<H-26;y+=38){p.fillStyle='rgba(70,62,48,.16)';p.fillRect(24,y,W-48,2)}
  // Masking tape strips holding top corners
  for(const [tx,ang] of [[42,-.38],[W-42,.38]]){
   p.save();p.translate(tx,28);p.rotate(ang);
   p.fillStyle='rgba(222,206,162,.62)';p.fillRect(-38,-14,76,28);p.restore();
  }
  // Vertical or wrapped header layout for paper notes
  p.textAlign='center';p.textBaseline='middle';p.fillStyle=fg;
  const fs=Math.min(Math.round(H*.24),Math.round(W*.22));
  p.font='700 '+fs+'px "FangSong","KaiTi","SimSun",serif';
  p.fillText(clean,W/2,H*.36,W*.84);
  // Faux handwritten body lines below title
  p.fillStyle=fg;p.globalAlpha=.42;
  for(let k=0;k<4;k++)p.fillRect(36,H*.56+k*30,(W-72)*(.55+r()*.42),5);
  // Faded red ink circular stamp
  p.globalAlpha=.48;p.strokeStyle='#9b3328';p.lineWidth=4;
  p.beginPath();p.arc(W*.76,H*.76,34,0,6.283);p.stroke();
  p.globalAlpha=1;
 }else if(style===3){
  // 3: 1980s-90s commercial ribbed lightbox / tile-cell shopfront (复古商业灯箱)
  for(let x=0;x<W;x+=28){p.fillStyle='rgba(0,0,0,.07)';p.fillRect(x,0,4,H)}
  // Darkened dead fluorescent tube zone on one side for 327-year decay
  const deadX=(hash&1)?0:W*.58;
  const dg=p.createLinearGradient(deadX,0,deadX+W*.42,0);
  dg.addColorStop(0,'rgba(8,12,10,.42)');dg.addColorStop(1,'rgba(8,12,10,0)');
  p.fillStyle=dg;p.fillRect(deadX,0,W*.42,H);
  // Divided character medallions if short Chinese shop title (3..6 chars without spaces)
  const chars=[...clean.replace(/\s+/g,'')];
  if(chars.length>=3&&chars.length<=6&&W>520){
   const cell=Math.min(H*.74,(W-80)/chars.length),gap=14,tot=chars.length*cell+(chars.length-1)*gap,sx=(W-tot)/2;
   p.textAlign='center';p.textBaseline='middle';
   for(let k=0;k<chars.length;k++){
    const cx=sx+k*(cell+gap);
    p.fillStyle='rgba(0,0,0,.18)';p.fillRect(cx,H/2-cell/2,cell,cell);
    p.strokeStyle=fg;p.globalAlpha=.72;p.lineWidth=4;p.strokeRect(cx+4,H/2-cell/2+4,cell-8,cell-8);
    p.globalAlpha=1;p.fillStyle=fg;
    p.font='700 '+Math.round(cell*.64)+'px "SimSun","Microsoft YaHei",serif';
    p.fillText(chars[k],cx+cell/2,H/2+3,cell*.85);
   }
  }else{
   p.strokeStyle=fg;p.globalAlpha=.65;p.lineWidth=6;p.strokeRect(14,14,W-28,H-28);
   p.globalAlpha=1;p.textAlign='center';p.textBaseline='middle';p.fillStyle=fg;
   p.font='700 '+Math.round(H*.48)+'px "Microsoft YaHei","SimHei",sans-serif';
   p.fillText(clean,W/2,H/2+4,W*.86);
  }
 }else if(style===4){
  // 4: Upper Capital brushed bronze / carved stone civic plaque (上城石刻铜牌)
  for(let y=0;y<H;y+=3){p.fillStyle=y%6?'rgba(255,250,230,.04)':'rgba(0,0,0,.05)';p.fillRect(0,y,W,1)}
  p.strokeStyle=fg;p.globalAlpha=.45;p.lineWidth=3;
  p.beginPath();p.moveTo(40,42);p.lineTo(W-40,42);p.moveTo(40,H-42);p.lineTo(W-40,H-42);p.stroke();
  // Diamond civic ornaments flanking text
  for(const dx of [44,W-44]){
   p.save();p.translate(dx,H/2);p.rotate(.785);p.fillStyle=fg;p.globalAlpha=.55;p.fillRect(-10,-10,20,20);p.restore();
  }
  p.globalAlpha=1;p.textAlign='center';p.textBaseline='middle';
  p.font='600 '+Math.round(H*.44)+'px "SimSun","Songti SC",Georgia,serif';
  p.fillStyle='rgba(0,0,0,.45)';p.fillText(clean,W/2+3,H/2+4,W*.78);
  p.fillStyle=fg;p.fillText(clean,W/2,H/2+1,W*.78);
 }else if(style===5){
  // 5: Hand-painted weathered plank board (手绘木板牌)
  for(let b=1;b<3;b++){p.fillStyle='rgba(12,10,8,.42)';p.fillRect(0,b*H/3,W,4);p.fillStyle='rgba(255,244,220,.12)';p.fillRect(0,b*H/3+4,W,2)}
  p.save();p.translate(W/2,H/2);p.rotate((r()-.5)*.025);
  p.textAlign='center';p.textBaseline='middle';p.fillStyle=fg;
  p.font='700 '+Math.round(H*.48)+'px "KaiTi","SimSun",serif';
  p.fillText(clean,0,2,W*.86);p.restore();
 }else{
  // 6: Municipal stenciled hazard/emergency steel plate (市政警示铁皮牌)
  p.save();p.beginPath();p.rect(0,0,64,H);p.rect(W-64,0,64,H);p.clip();
  p.fillStyle=fg;p.globalAlpha=.28;
  for(let k=-H;k<H*2;k+=36){p.beginPath();p.moveTo(0,k);p.lineTo(W,k-90);p.lineTo(W,k-72);p.lineTo(0,k+18);p.fill()}
  p.restore();
  p.strokeStyle=fg;p.globalAlpha=.75;p.lineWidth=5;p.strokeRect(72,22,W-144,H-44);
  p.globalAlpha=1;p.textAlign='center';p.textBaseline='middle';p.fillStyle=fg;
  p.font='700 '+Math.round(H*.45)+'px "SimHei","Microsoft YaHei",sans-serif';
  p.fillText(clean,W/2,H/2+2,W-180);
 }

 // Shared 327-year weathering: vertical rain streaks, chipped paint, corner moss & surface speckles.
 for(let j=0;j<24;j++){
  const sx=r()*W,sw=4+r()*22,sh=40+r()*H*.85;
  const rg=p.createLinearGradient(0,0,0,sh);
  rg.addColorStop(0,r()<.6?'rgba(20,22,14,.32)':'rgba(98,52,24,.28)');rg.addColorStop(1,'rgba(20,22,14,0)');
  p.fillStyle=rg;p.fillRect(sx,0,sw,sh);
 }
 // Moss creeping along top & bottom edges
 for(let j=0;j<18;j++){
  const mx=r()*W,my=r()<.7?r()*28:H-r()*28,mr=10+r()*26;
  const mg=p.createRadialGradient(mx,my,2,mx,my,mr);
  mg.addColorStop(0,'rgba(48,66,28,.45)');mg.addColorStop(1,'rgba(48,66,28,0)');
  p.fillStyle=mg;p.fillRect(mx-mr,my-mr,mr*2,mr*2);
 }
 for(let j=0;j<1800;j++){
  p.fillStyle=r()<.55?'#181c12':'#d4d0b8';p.globalAlpha=r()*.28;
  p.fillRect(r()*W,r()*H,1+r()*4,1+r()**4*34);
 }
 p.globalAlpha=1;
 const rough=style===1?.48:style===4?.56:style===3?.42:style===2?.92:.82;
 const metal=style===1?.24:style===4?.34:style===6?.22:.03;
 return new T.MeshStandardMaterial({map:texture(p,16),roughness:rough,metalness:metal})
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
 groups.set(id,b={p:[],n:[],uv:[],sz:[],sd:[],col:[],i:[],m:use,simple,glass:m.map===maps.glass||m.map===maps.pane})}
 const pos=geo.attributes.position,norm=geo.attributes.normal,uv=geo.attributes.uv,off=b.p.length/3,ix=geo.index;
 const seedX=Math.round(x*1.7+z*.9),seedY=Math.round(z*1.9-y*2.3);
 M.compose(P.set(x,y,z),q,S.set(sx,sy,sz));
 for(let j=0;j<pos.count;j++){
 V.fromBufferAttribute(pos,j).applyMatrix4(M);
 N.fromBufferAttribute(norm,j).applyQuaternion(q);
 b.p.push(V.x,V.y,V.z);b.n.push(N.x,N.y,N.z);
 if(b.glass){
  if(geo.type==='BoxGeometry'){
   const fw=j<8?sz:sx,fh=j>=8&&j<16?sz:sy;
   b.uv.push(uv.getX(j),uv.getY(j));b.sz.push(fw,fh);b.sd.push(seedX,seedY);
  }else{
   const fw=Math.max(sx,sz),fh=sy;
   b.uv.push(uv.getX(j),uv.getY(j));b.sz.push(fw,fh);b.sd.push(seedX,seedY);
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
 const hard=src.map===maps.rust,wood=src.map===maps.wood,isMoss=src.map===maps.moss,through=src.map===maps.pane,isGlass=through||src.map===maps.glass;
 const kind=hard?'rust':wood?'wood':isMoss?'moss':src.map===maps.concrete?'concrete':'plain';
 if(!src.map||!src.vertexColors)return src;
 if(isGlass){
  // The pane is rendered once from either side of the thin box, without obscuring real rooms.
  const gm=new T.MeshStandardMaterial({vertexColors:true,map:src.map,metalness:0,roughness:.36,transparent:through,depthWrite:!through});
  gm.customProgramCacheKey=()=>through?'openWeatheredPane':'recessedWeatheredBay';
  gm.onBeforeCompile=sh=>{
   sh.defines.OPEN_BAY=through?1:0;
   sh.uniforms.worldTexture={value:noise};
   sh.vertexShader='attribute vec2 aSize,aSeed;varying vec3 positionWS,normalWS;varying vec2 vWinUV,vWinSize,vWinSeed;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\npositionWS=position;normalWS=normal;vWinUV=uv;vWinSize=aSize;vWinSeed=aSeed;');
   sh.fragmentShader='varying vec3 positionWS,normalWS;varying vec2 vWinUV,vWinSize,vWinSeed;uniform sampler2D worldTexture;\n'+sh.fragmentShader
    .replace('#include <map_fragment>',`
     // Procedural interior-mapped architectural glass drives diffuse directly.
    `)
    .replace('#include <color_fragment>',`
     #include <color_fragment>
     vec3 gw=positionWS;
     vec3 gN=normalize(normalWS);
     float fw=max(vWinSize.x,.05),fh=max(vWinSize.y,.05);
     float gIsEdge=step(min(fw,fh),.16);
     // Crisp architectural perimeter frame, recessed reveal shadow & centered mullions.
     float dxM=min(vWinUV.x,1.-vWinUV.x)*fw;
     float dyM=min(vWinUV.y,1.-vWinUV.y)*fh;
     float outerRim=1.-step(.068,min(dxM,dyM));
     float sillLip=1.-step(.095,vWinUV.y*fh);
     float topShadow=smoothstep(0.,.28,(1.-vWinUV.y)*fh);
     float sideShadow=smoothstep(0.,.14,dxM);
     float revealAO=mix(.30,1.,topShadow*sideShadow);
     float nCols=max(1.,floor(fw/1.5+.5));
     float nRows=fh>2.1?2.:1.;
     #if OPEN_BAY
       nCols=1.;nRows=1.;
     #endif
     float colIdx=floor(clamp(vWinUV.x,.0001,.9999)*nCols);
     float colFrac=fract(vWinUV.x*nCols);
     float colDist=min(colFrac,1.-colFrac)*(fw/nCols);
     float vMullion=1.-smoothstep(.023,.037,colDist);
     float hTransom=nRows>1.5?(1.-step(.036,abs(vWinUV.y-.72)*fh)):0.;
     float gFrame=clamp(max(max(outerRim,sillLip),max(vMullion,hTransom)),0.,1.);
     #if OPEN_BAY
       gFrame=max(1.-smoothstep(.012,.019,min(dxM,dyM)),max(hTransom,vMullion*.82));
     #endif
     float gSolid=max(gIsEdge,gFrame);
     // World-locked runoff, mineral bloom at the putty and algae at the lower rail.
     vec4 gDirt=texture2D(worldTexture,vec2(gw.x+gw.z*.81,gw.y)*vec2(.14,.06));
     vec4 gRain=texture2D(worldTexture,vec2(gw.x+gw.z,gw.y)*vec2(.55,.022));
     vec4 gFine=texture2D(worldTexture,vec2(gw.x+gw.z,gw.y)*.42);
     float rowIdx=nRows>1.5?step(.72,vWinUV.y):0.;
     vec2 stableSeed=floor(vWinSeed+.5);
     vec2 pLocal=vec2(colFrac,nRows>1.5?(rowIdx>.5?(vWinUV.y-.72)/.28:vWinUV.y/.72):vWinUV.y);
     // Keep the hole in the same place on the reverse side.
     if(gN.z-gN.x<0.)pLocal.x=1.-pLocal.x;
     float paneIdx=gN.z-gN.x<0.?nCols-1.-colIdx:colIdx;
     vec2 paneSeed=vec2(paneIdx,rowIdx)+stableSeed;
     float ph1=fract(sin(dot(paneSeed,vec2(127.1,311.7)))*43758.5453);
     float ph2=fract(sin(dot(paneSeed,vec2(269.5,183.3)))*43758.5453);
     vec2 metres=vec2(fw/nCols,fh*(nRows>1.5?(rowIdx>.5?.28:.72):1.));
     vec2 localM=pLocal*metres;
     vec2 nearM=min(localM,metres-localM);
     float joint=min(nearM.x,nearM.y);
     float crust=1.-smoothstep(.018,.18+.14*gFine.b,joint);
     float sillDust=1.-smoothstep(.06,.18+.33*gDirt.r+.11*gFine.g,localM.y);
     float sillMoss=sillDust*smoothstep(.35,.76,gDirt.g*.51+gFine.r*.3+gFine.a*.19);
     float drips=smoothstep(.44,.8,.44*gRain.b+.34*gRain.g+.22*gFine.a);
     float oxide=drips*(1.-smoothstep(.02,.2+gRain.r*1.6,metres.y-localM.y));
     float gDust=clamp(.05+.18*ph2+.31*crust+.3*sillDust+.24*drips+.28*(gDirt.r-.38)+.13*gFine.b,.03,.87);
     // Broken corners stay connected to the rebate. Distances are in pane space.
     vec2 qFrag=mix(pLocal,1.-pLocal,step(vec2(.5),vec2(ph2,fract(ph2*17.))));
     float tooth=fract(ph2*6.37);
     float reach=.22+.68*fract(ph2*11.3);
     float xx=qFrag.x/reach;
     float ridge=1.-xx+.31*max(0.,1.-abs(xx-.36)*9.)
                    -.24*max(0.,1.-abs(xx-.58)*6.)+.093*max(0.,1.-abs(xx-.75)*13.);
     float sd=(qFrag.y-ridge*(.24+.64*tooth))*metres.y;
     float aa=clamp(fwidth(sd),.001,.065);
     float damage=step(.63,ph1)*(1.-gSolid);
     float hole=damage*max(1.-smoothstep(-aa,aa,sd),step(.939,ph1));
     float crackLine=damage*(1.-hole)*(1.-smoothstep(.001,.004+aa,abs(sd)))*min(1.,.006/aa);
     #if OPEN_BAY
       if(hole>.5)discard;
     #endif
     // --- Analytical 3D Parallax Interior Mapping ---
     vec3 gT=abs(gN.y)<.92?normalize(cross(vec3(0.,1.,0.),gN)):vec3(1.,0.,0.);
     vec3 gB=normalize(cross(gN,gT));
     vec3 viewWS=normalize(gw-cameraPosition);
     float rCols=max(1.,floor(fw/3.0+.5));
     float rRows=max(1.,floor(fh/3.0+.5));
     vec2 rCell=floor(clamp(vWinUV,.0001,.9999)*vec2(rCols,rRows));
     vec2 rUV=fract(vWinUV*vec2(rCols,rRows));
     vec2 roomSeed=rCell+stableSeed*.73;
     float rh1=fract(sin(dot(roomSeed,vec2(127.1,311.7)))*43758.5453);
     float rh2=fract(sin(dot(roomSeed,vec2(269.5,183.3)))*43758.5453);
     float rh3=fract(sin(dot(roomSeed,vec2(419.2,371.9)))*43758.5453);
     float rw=max(fw/rCols,1.2),rh=max(fh/rRows,1.2),rdDepth=2.5;
     vec3 ro=vec3(rUV,0.);
     vec3 rd=vec3(dot(viewWS,gT)/rw,dot(viewWS,gB)/rh,max(dot(viewWS,-gN),.14)/rdDepth);
     float tx=rd.x>0.?(1.-ro.x)/max(rd.x,1e-4):-ro.x/min(rd.x,-1e-4);
     float ty=rd.y>0.?(1.-ro.y)/max(rd.y,1e-4):-ro.y/min(rd.y,-1e-4);
     float tz=1./max(rd.z,1e-4);
     float tHit=min(tz,min(tx,ty));
     vec3 hit=clamp(ro+rd*tHit,0.,1.);
     // Natural quiet abandoned-room tones (aged plaster, warm timber, dim teal study).
     vec3 wallTone=mix(vec3(.13,.15,.15),vec3(.21,.18,.14),rh1);
     wallTone=mix(wallTone,vec3(.12,.17,.18),step(.64,rh2));
     vec3 roomCol=wallTone*(.82+.28*gDirt.b);
     if(tHit>=tz-1e-3){
      roomCol*=mix(.62,1.,step(.34,hit.y));
      float shelf=step(.16,hit.x)*step(hit.x,.84)*step(.08,hit.y)*step(hit.y,.64);
      float books=step(.46,fract(hit.y*9.))*(.55+.45*fract(sin(floor(hit.x*14.)*91.7)*43758.5));
      if(rh3<.48)roomCol=mix(roomCol,vec3(.15,.11,.08)*books,shelf*.55);
      else if(abs(hit.x-.5)<.16&&hit.y<.72)roomCol*=.45;
     }else if(tHit>=ty-1e-3){
      if(rd.y>0.){
       float cGrid=smoothstep(.04,.09,min(fract(hit.x*3.),1.-fract(hit.x*3.)))*smoothstep(.04,.09,min(fract(hit.z*3.),1.-fract(hit.z*3.)));
       roomCol=vec3(.22,.23,.21)*(.78+.22*cGrid);
      }else{
       roomCol=vec3(.11,.10,.08)*(.84+.16*sin(hit.x*24.));
      }
     }else{
      roomCol*=.82*mix(.68,1.,step(.12,hit.y));
     }
     float cornerAO=smoothstep(0.,.20,min(hit.x,1.-hit.x))*smoothstep(0.,.20,min(hit.y,1.-hit.y));
     roomCol*=(.28+.72*(1.-hit.z*.62))*(.60+.40*cornerAO)*revealAO;
     // Sagging blinds and surviving curtains behind the facade.
     float hasBlind=step(.44,rh1);
     float blindDrop=.16+rh2*.46+(rh3-.5)*.23*(rUV.x-.5);
     float inBlind=hasBlind*step(1.-blindDrop,rUV.y);
     float slat=.74+.26*sin(vWinUV.y*fh*38.);
     vec3 blindCol=mix(vec3(.24,.24,.20),vec3(.18,.22,.22),step(.5,rh3))*slat*revealAO;
     float hasCurtain=(1.-hasBlind)*step(.48,rh2);
     float inCurtain=hasCurtain*(1.-smoothstep(.12,.22,min(rUV.x,1.-rUV.x)+sin(rUV.y*8.)*.02));
     vec3 curtainCol=mix(vec3(.23,.18,.15),vec3(.17,.21,.20),rh3)*(.78+.22*sin(rUV.x*36.))*revealAO;
     roomCol=mix(roomCol,blindCol,inBlind*.78);
     roomCol=mix(roomCol,curtainCol,inCurtain*.76);
     vec3 dustCol=mix(vec3(.113,.094,.069),vec3(.32,.288,.195),gFine.g);
     dustCol=mix(dustCol,vec3(.21,.071,.021),oxide*.82);
     dustCol=mix(dustCol,vec3(.042,.065,.016),sillMoss);
     vec3 glassBase=mix(roomCol*.58,vec3(.018,.043,.039),.23);
     #if OPEN_BAY
       glassBase=vec3(.024,.049,.043);
     #endif
     glassBase=mix(glassBase,dustCol,gDust*.82)*revealAO;
     glassBase=mix(glassBase,roomCol*.32,hole);
     glassBase+=vec3(.48,.57,.53)*crackLine*.63;
     float rustEdge=smoothstep(.38,.72,gDirt.r*.44+gFine.b*.33+gRain.r*.23);
     vec3 casingCol=mix(vec3(.036,.054,.051),vec3(.20,.062,.019),rustEdge);
     casingCol=mix(casingCol,vec3(.14,.125,.095),sillLip*.76);
     casingCol=mix(casingCol,vec3(.04,.065,.017),sillMoss*.84);
     diffuseColor.rgb=mix(glassBase,casingCol,gSolid);
    `)
    .replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=clamp(mix(.115,.82,gSolid)+gDust*.67+sillMoss*.29+hole*.75,.09,.92);
    `)
    .replace('#include <metalnessmap_fragment>',`
     #include <metalnessmap_fragment>
     metalnessFactor=mix(.0,.24,gSolid)*(1.-gDust*.5)*(1.-sillMoss);
    `)
    .replace('#include <opaque_fragment>',`
     float gGlassMask=(1.-gSolid)*(1.-hole)*(1.-.91*gDust)*(1.-.82*sillMoss);
     vec3 gR=reflect(viewWS,gN);
     float gFresnel=pow(1.-clamp(dot(-viewWS,gN),0.,1.),4.);
     float az=atan(gR.z,gR.x+.00001)*.15915494+.5;
     vec3 skyN=texture2D(worldTexture,vec2(az*3.,gR.y*.61)+gw.xz*.002).rgb;
     float skyline=floor(az*74.+dot(gw.xz,vec2(.009,.013)));
     float roof=fract(sin(skyline*11.41)*410.17)*.32-.09;
     float sky=smoothstep(roof-.021,roof+.021,gR.y+.004*(gRain.b-.5)+min(.31,max(gw.y,0.)*.0017));
     vec3 reflected=mix(vec3(.029,.044,.043)*(.39+skyN.r),vec3(.34,.48,.54)*(.46+.52*skyN.g),sky);
     float balance=clamp(.23+dot(reflectedLight.indirectDiffuse,vec3(3.2)),.12,1.);
     outgoingLight=mix(outgoingLight,outgoingLight*.38+reflected*balance*(.41+.56*gFresnel),gGlassMask);
     #if OPEN_BAY
       diffuseColor.a=mix(clamp(.052+.38*gDust+.35*gFresnel+.32*sillMoss+.46*crackLine,.08,.91),1.,gSolid);
     #endif
     #include <opaque_fragment>
    `);
  };
  return gm;
 }
 const nMap=maps._norm?.[kind]||null;
 const nAmp=wood?.47:hard?.49:isMoss?.68:kind==='concrete'?.46:.31;
 const m=new T.MeshStandardMaterial({vertexColors:true,map:src.map,normalMap:nMap,normalScale:new T.Vector2(nAmp,nAmp),metalness:hard?.28:.03,roughness:hard?.66:wood?.76:isMoss?.92:.84});
 m.customProgramCacheKey=()=>'patina-'+kind;
 m.onBeforeCompile=sh=>{
   sh.defines.JOINERY=wood?1:0;
   sh.defines.MINERAL=kind==='concrete'||kind==='plain'?1:0;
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
     // Separate the worn edges of limewash from the aggregate underneath.
     float nearDetail=1.-smoothstep(8.,32.,length(vViewPosition));
     float flake=0.;
     #if MINERAL
       vec4 fleck=texture2D(worldTexture,st*1.35);
       float field=stain.r*.32+grime.g*.36+grime.b*.18+fleck.g*.11+fleck.b*.03;
       float width=max(.007,fwidth(field)*.72);
       flake=smoothstep(.636-width,.636+width,field)*(1.-horiz)*nearDetail;
       float lip=(1.-smoothstep(.0,width,abs(field-.636)))*(1.-horiz)*nearDetail;
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.44+vec3(.057,.039,.022)*(.5+fleck.b),flake);
       diffuseColor.rgb*=1.+lip*.31;
     #elif JOINERY
       vec2 grainUV=vec2(w.x+w.z,w.y)*vec2(.73,.068);
       vec4 fibres=texture2D(worldTexture,mix(grainUV,w.xz*vec2(.86,.053),horiz));
       float polish=smoothstep(.41,.72,fibres.g*.52+fibres.b*.21+grime.r*.27);
       diffuseColor.rgb*=mix(vec3(1.),vec3(1.48,1.31,1.12)*(.76+.43*polish),nearDetail);
     #endif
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
     // Mipmapped tangent-space normalMap handles close-up 3D view-dependent micro-relief; add gentle macro undulation.
     float nFade=1.-smoothstep(4.,38.,length(vViewPosition));
     #if MINERAL
       vec3 faceGrad=dFdx(flake)*normalize(dFdx(-vViewPosition)+vec3(1.e-7))+dFdy(flake)*normalize(dFdy(-vViewPosition)+vec3(1.e-7));
       normal=normalize(normal+.23*faceGrad);
     #endif
     normal=normalize(normal+mat3(viewMatrix)*vec3(grime.a-.5,grime.b-.5,stain.b-.5)*.06*nFade);
   `);
 };
 return m
}
 const aged=new Map();
 function finish(){
 for(let [k,b] of groups){
 const g=new T.BufferGeometry();
 for(let [id,a,n]of [['position',b.p,3],['normal',b.n,3],['uv',b.uv,2],['aSize',b.sz,2],['aSeed',b.sd,2],['color',b.col,3]])if(a.length)g.setAttribute(id,new T.Float32BufferAttribute(a,n));
 g.setIndex(b.i);if(b.simple&&b.m.map){if(!aged.has(b.m.map))aged.set(b.m.map,ageSurface(b.m));b.m=aged.get(b.m.map)}const mesh=new T.Mesh(g,b.m);mesh.userData.civil=b.simple;mesh.castShadow=!b.m.transparent;mesh.receiveShadow=true;mesh.matrixAutoUpdate=false;scene.add(mesh);groups.delete(k)
 }}
 return {T,scene,rand,mat,box,chamfer,wedge,rod,brokenEdge,block,globalBlock,sign,near,blocks,touches,occupied,finish,noise,normMaps:maps._norm,animate:fn=>cbs.push(fn),cbs}
}
