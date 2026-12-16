import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {initAssetLoader} from './assets.js';
import {createStreamer} from './streamer.js';
export function seed(n){return ()=>{n|=0;n=n+0x6D2B79F5|0;let v=Math.imul(n^n>>>15,1|n);v=v+Math.imul(v^v>>>7,61|v)^v;return ((v^v>>>14)>>>0)/4294967296}}
export function paper(w,h=w){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{willReadFrequently:true})}
export function texture(c,n=1,srgb=true){let t=new T.CanvasTexture(c.canvas);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(8,n);if(srgb)t.colorSpace=T.SRGBColorSpace;return t}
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
 t.anisotropy=4;t.needsUpdate=true;return t;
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
 const rand=seed(41732),noise=noiseMap(),maps=surfaces(noise),materials=new Map(),pbrCache=new Map(),templates=new Map(),groups=new Map(),cbs=[],blocks=[],grid=new Map();
 const assets=initAssetLoader(T);
 // Distinct batch for glazing across real openings. Closed shells retain parallax interiors.
 maps.pane=maps.glass.clone();
 function mat(color,kind='plain'){const key=kind+color;if(!materials.has(key))materials.set(key,new T.MeshLambertMaterial({color,map:maps[kind]||null}));return materials.get(key)}
 // Dedicated full-color 2K PBR material (albedo + normal + roughness + AO) with procedural instant fallback.
 function pbr(name,opts={}){
  const key=name+'|'+JSON.stringify(opts);
  if(pbrCache.has(key))return pbrCache.get(key);
  const fbKind=name==='weathered_wood'?'wood':name==='patina_metal'?'rust':name==='aged_plaster'?'plain':name==='velvet_moss'?'moss':'concrete';
  const m=new T.MeshStandardMaterial({
   color:opts.color??0xffffff,
   map:maps[fbKind]||maps.concrete,
   normalMap:maps._norm?.[fbKind]||null,
   normalScale:new T.Vector2(opts.normalScale??1.10,opts.normalScale??1.10),
   roughness:opts.roughness??(name==='wet_stone_floor'||name==='wet_asphalt'?.48:name==='patina_metal'?.58:.82),
   metalness:opts.metalness??(name==='patina_metal'?.48:.04),
   envMapIntensity:opts.envMapIntensity??(name==='wet_stone_floor'||name==='wet_asphalt'?.85:name==='patina_metal'?.88:.62),
   side:opts.side??T.FrontSide
  });
  m.userData.worldUV=true;
  if(opts.tileM)m.userData.tileM=opts.tileM;
  // Inject unified city-wide world-space rain streaks, ground moisture & top-face moss onto ALL ctx.pbr models!
  const isFloor=name==='wet_stone_floor'||name==='wet_asphalt';
  const isWood=name==='weathered_wood';
  m.customProgramCacheKey=()=>'pbrCity-'+(isFloor?'flr':isWood?'wd':'wall');
  m.onBeforeCompile=sh=>{
   sh.uniforms.worldTexture={value:noise};
   sh.vertexShader='varying vec3 pbrPosWS,pbrNormWS;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n#ifdef USE_INSTANCING\nvec4 pbrWP=modelMatrix*instanceMatrix*vec4(transformed,1.);pbrNormWS=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*objectNormal);\n#else\nvec4 pbrWP=modelMatrix*vec4(transformed,1.);pbrNormWS=normalize(mat3(modelMatrix)*objectNormal);\n#endif\npbrPosWS=pbrWP.xyz;');
   sh.fragmentShader='varying vec3 pbrPosWS,pbrNormWS;uniform sampler2D worldTexture;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 pw=pbrPosWS,pn=normalize(pbrNormWS);
    float ph=smoothstep(.45,.82,abs(pn.y)),pUp=smoothstep(.35,.85,pn.y);
    vec2 pst=mix(vec2(pw.x+pw.z*.76,pw.y+pw.z*.10),pw.xz,ph);
    vec4 pStain=texture2D(worldTexture,pst*vec2(.085,mix(.038,.085,ph)));
    vec4 pDrip=texture2D(worldTexture,vec2(pw.x+pw.z,pw.y)*vec2(.48,.024));
    vec4 pGrime=texture2D(worldTexture,pst*.26);
    float pStreak=(pDrip.b*.34+pStain.r*.46+pGrime.g*.20)*(1.-ph);
    float pBase=smoothstep(-.3,.45,1.05-mod(max(0.,pw.y),3.6)*.55+pStain.b*.35);
    float pMoss=smoothstep(.56,.78,pStain.g*.38+pGrime.r*.26+pBase*.18+pUp*.28);
    diffuseColor.rgb*=clamp(1.06-.34*pStreak-.18*pBase+(pGrime.b-.5)*.16,.44,1.18);
    ${isWood?'':'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.064,.024)*(.65+pGrime.g*.5),pMoss*.62);'}
   `).replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    float pWet=clamp(pBase*.42+smoothstep(.52,.82,pStreak)*.36${isFloor?'+.28':''},0.,1.)*(1.-pMoss);
    roughnessFactor=clamp(roughnessFactor+pMoss*.16-pWet*.26,.16,.96);
   `);
  };
  assets.bindMaterial(m,name,{
   useTinted:!!opts.useTinted,
   normalScale:opts.normalScale??1.12,
   roughness:opts.roughness??(name==='wet_stone_floor'?.88:1.0),
   aoIntensity:opts.aoIntensity??.80
  });
  pbrCache.set(key,m);
  return m;
 }
 const signs=new Map();
 function sign(text,w,h,bg,fg){
 const cacheKey=JSON.stringify([text,w,h,bg,fg]);
 if(signs.has(cacheKey))return signs.get(cacheKey);
 const H=384,W=Math.max(256,Math.min(2048,Math.round(w/h*H )));
 // Keep layout in design units. Render the lettering directly at its final density.
 const scale=w>6||text.length>14?.625:.5;
 const p=paper(Math.ceil(W*scale),Math.round(H*scale));
 p.scale(p.canvas.width/W,p.canvas.height/H);
 let hash=2166136261;
 for(let i=0;i<text.length;i++)hash=Math.imul(hash^text.charCodeAt(i),16777619);
 hash=(hash^Math.round(w*37)^Math.round(h*91))>>>0;
 const r=seed(hash||1337),s=String(text||'');
 // Pick authentic era/material archetype from text semantics, aspect ratio & deterministic hash (8 bespoke schools).
 const isNote=h>=w*.72||/[记志条纸示]|手记|碑记|通知|单/.test(s);
 const isTemple=!isNote&&/[庙神戏渡楼亭澜堂茶药巷桥仙居苑阁轩]/.test(s);
 const isEnamel=!isNote&&!isTemple&&/[厂船坞电车泵货库站线梯号F入出通煤气水厂道街路]/.test(s);
 const isHazard=!isNote&&/(?:避难|禁止|小心|应急|停水|水尺|危险|高压)/.test(s);
 const isNeon=!isNote&&!isTemple&&!isEnamel&&/[影歌酒咖夜舞理发面馆烧烤饭店冰室茶楼]/.test(s);
 const isShop=!isNote&&!isTemple&&!isEnamel&&!isNeon&&/[市铺店百货照相糖果粉食糕点底片维修样张钟表五金书]/.test(s);
 const isCivic=!isNote&&!isTemple&&!isEnamel&&!isShop&&!isNeon&&/[上都广场礼堂穹顶巨像纪念登记庭园水街博物]/.test(s);
 const style=isNote?2:isHazard?6:isTemple?0:isEnamel?1:isNeon?7:isShop?3:isCivic?4:(hash%4===0?5:hash%4===1?7:hash%4===2?1:3);

 // Base fill with directional age patina gradient so no sign looks flat.
 const g0=p.createLinearGradient(0,0,0,H);
 g0.addColorStop(0,bg);g0.addColorStop(1,bg);
 p.fillStyle=g0;p.fillRect(0,0,W,H);
 const fadeTop=p.createLinearGradient(0,0,0,H);
 fadeTop.addColorStop(0,'rgba(255,248,230,.14)');fadeTop.addColorStop(.42,'rgba(0,0,0,0)');fadeTop.addColorStop(1,'rgba(10,12,10,.28)');
 p.fillStyle=fadeTop;p.fillRect(0,0,W,H);

 const clean=s.trim();
 // Measure and proportionally scale font size so long text NEVER gets horizontally squashed!
 const measureFit=(txt,maxW,baseFs,family,weight='700')=>{
  p.font=weight+' '+baseFs+'px '+family;
  const w0=p.measureText(txt).width;
  const fs=w0>maxW?Math.max(16,Math.floor(baseFs*maxW/w0)):baseFs;
  p.font=weight+' '+fs+'px '+family;
  return fs;
 };
 const fitText=(txt,x,y,maxW,baseFs,family,weight='700',shadow=null,col=fg)=>{
  measureFit(txt,maxW,baseFs,family,weight);
  if(shadow){p.fillStyle=shadow[0];p.fillText(txt,x+shadow[1],y+shadow[2]);}
  p.fillStyle=col;p.fillText(txt,x,y);
 };
 // 3D extruded isometric shadow lettering for authentic 1980s-90s Chinese graphic art signs
 const fitExtruded=(txt,x,y,maxW,baseFs,family,weight,depth,shadeCol,col=fg,strokeCol=null)=>{
  measureFit(txt,maxW,baseFs,family,weight);
  p.fillStyle=shadeCol;
  for(let d=depth;d>=1;d--)p.fillText(txt,x+d*1.3,y+d*1.3);
  if(strokeCol){p.lineWidth=6;p.strokeStyle=strokeCol;p.lineJoin='round';p.strokeText(txt,x,y);}
  p.fillStyle=col;p.fillText(txt,x,y);
 };

 if(style===0){
  // 0: Carved gold-leaf heritage timber plaque (古匾额/老字号) — plank grain, corner fretwork (回纹), vermilion seal + est. stamp.
  for(let y=0;y<H;y+=5){p.fillStyle=y%10?'rgba(16,10,6,.12)':'rgba(248,236,204,.045)';p.fillRect(0,y,W,2)}
  p.strokeStyle=fg;p.globalAlpha=.82;p.lineWidth=8;p.strokeRect(16,16,W-32,H-32);
  p.lineWidth=2.5;p.strokeRect(30,30,W-60,H-60);
  // Traditional corner fretwork (回纹)
  for(const [cx,cy,dx,dy] of [[30,30,1,1],[W-30,30,-1,1],[30,H-30,1,-1],[W-30,H-30,-1,-1]]){
   p.fillStyle=fg;p.globalAlpha=.68;
   p.fillRect(cx,cy,dx*38,dy*6);p.fillRect(cx,cy,dx*6,dy*38);
   p.fillRect(cx+dx*14,cy+dy*14,dx*24,dy*4);p.fillRect(cx+dx*14,cy+dy*14,dx*4,dy*24);
  }
  p.globalAlpha=1;p.textAlign='center';p.textBaseline='middle';
  const spaced=clean.length<=5&&!/\s/.test(clean)?clean.split('').join(' '):clean;
  fitExtruded(spaced,W/2,H/2+2,W*.74,Math.round(H*.50),'"KaiTi","STKaiti","FangSong","SimSun",serif','700',5,'rgba(12,8,6,.62)',fg);
  // Vermilion square seal + vertical heritage date mark on margin
  if(W>420){
   const sx=hash&1?54:W-94;
   p.fillStyle='rgba(156,42,30,.86)';p.fillRect(sx,H*.52,38,62);
   p.strokeStyle='rgba(242,226,188,.72)';p.lineWidth=2.5;p.strokeRect(sx+4,H*.52+4,30,54);
   p.fillStyle='rgba(242,226,188,.82)';p.font='700 18px "KaiTi",serif';p.fillText('临',sx+19,H*.52+20);p.fillText('川',sx+19,H*.52+44);
   const ox=hash&1?W-72:72;
   p.fillStyle=fg;p.globalAlpha=.55;p.font='600 22px "FangSong",serif';
   for(const [k,ch] of ['老','字','号'].entries())p.fillText(ch,ox,H*.28+k*32);
   p.globalAlpha=1;
  }
 }else if(style===1){
  // 1: Vintage rounded-frame riveted enamel transit/street plate (老式搪瓷路牌)
  const rad=28;
  p.strokeStyle=fg;p.globalAlpha=.88;p.lineWidth=7;
  p.beginPath();p.roundRect(18,18,W-36,H-36,rad);p.stroke();
  p.lineWidth=2;p.globalAlpha=.45;p.beginPath();p.roundRect(30,30,W-60,H-60,rad-8);p.stroke();
  p.globalAlpha=1;
  const hasBadge=W>680;
  if(hasBadge){
   p.fillStyle='rgba(0,0,0,.24)';p.beginPath();p.roundRect(42,50,118,H-100,14);p.fill();
   p.strokeStyle=fg;p.lineWidth=3;p.stroke();
   p.fillStyle=fg;p.textAlign='center';p.textBaseline='middle';
   p.font='900 46px "Arial Narrow",Arial,sans-serif';p.fillText(String((hash%89)+10),101,H/2-22);
   p.fillRect(62,H/2+8,78,2);
   p.font='700 20px monospace';p.fillText('LCN',101,H/2+34);
  }
  p.textAlign='center';p.textBaseline='middle';
  const tx=hasBadge?(W+162)/2:W/2,tw=hasBadge?W-236:W*.82;
  fitText(clean,tx,H*.46,tw,Math.round(H*.44),'"SimHei","Microsoft YaHei",sans-serif','900',['rgba(0,0,0,.38)',3,3]);
  // Crisp sub-band with geometric tracking
  p.globalAlpha=.72;p.font='700 22px "Georgia",sans-serif';
  p.fillText('L I N C H U A N   ·   S E C T O R  '+String((hash%12)+1).padStart(2,'0'),tx,H*.79,tw);
  p.globalAlpha=1;
  // 4 corner rivets + rust drips
  for(const [rx,ry] of [[42,46],[W-42,46],[42,H-46],[W-42,H-46]]){
   p.fillStyle='#2e231a';p.beginPath();p.arc(rx,ry,9,0,6.283);p.fill();
   p.fillStyle='#968974';p.beginPath();p.arc(rx-2,ry-2,4,0,6.283);p.fill();
   const rg=p.createLinearGradient(0,ry,0,ry+110);
   rg.addColorStop(0,'rgba(116,48,20,.62)');rg.addColorStop(1,'rgba(116,48,20,0)');
   p.fillStyle=rg;p.fillRect(rx-6,ry+5,12,110);
  }
 }else if(style===2){
  // 2: Weathered paper notice / pinned archival sheet (手写旧纸告示)
  for(let y=60;y<H-26;y+=36){p.fillStyle='rgba(70,62,48,.16)';p.fillRect(24,y,W-48,2)}
  p.fillStyle='rgba(150,44,34,.22)';p.fillRect(24,44,W-48,4);
  for(const [tx,ang] of [[44,-.36],[W-44,.36]]){
   p.save();p.translate(tx,28);p.rotate(ang);
   p.fillStyle='rgba(222,206,162,.68)';p.fillRect(-38,-14,76,28);p.restore();
  }
  p.textAlign='center';p.textBaseline='middle';
  fitText(clean,W/2,H*.34,W*.82,Math.min(Math.round(H*.23),Math.round(W*.19)),'"FangSong","KaiTi","SimSun",serif','700');
  p.fillStyle=fg;p.globalAlpha=.44;
  for(let k=0;k<4;k++)p.fillRect(38,H*.54+k*30,(W-76)*(.55+r()*.40),4);
  p.globalAlpha=.52;p.strokeStyle='#9b3328';p.lineWidth=4;
  p.beginPath();p.arc(W*.76,H*.76,34,0,6.283);p.stroke();
  p.font='700 14px "SimSun",serif';p.fillStyle='#9b3328';p.fillText('临川印',W*.76,H*.76);
  p.globalAlpha=1;
 }else if(style===3){
  // 3: 1980s Retro Commercial 3D-Block Signboard (八十年代立体美术字商铺牌) — split color band + vector emblem + extruded 3D lettering!
  p.fillStyle='rgba(0,0,0,.18)';p.fillRect(0,H*.74,W,H*.26);
  for(let x=0;x<W;x+=24){p.fillStyle='rgba(0,0,0,.06)';p.fillRect(x,0,3,H)}
  p.strokeStyle=fg;p.globalAlpha=.76;p.lineWidth=5;p.strokeRect(14,14,W-28,H-28);
  // Retro geometric sunburst / lens emblem on left when wide
  const hasIcon=W>540;
  if(hasIcon){
   const ix=92,iy=H*.44;
   p.fillStyle=fg;p.globalAlpha=.22;p.beginPath();p.arc(ix,iy,54,0,6.283);p.fill();
   p.strokeStyle=fg;p.globalAlpha=.85;p.lineWidth=4;p.beginPath();p.arc(ix,iy,44,0,6.283);p.stroke();
   p.beginPath();p.arc(ix,iy,20,0,6.283);p.stroke();
   for(let k=0;k<8;k++){const a=k*.785;p.beginPath();p.moveTo(ix+Math.cos(a)*26,iy+Math.sin(a)*26);p.lineTo(ix+Math.cos(a)*42,iy+Math.sin(a)*42);p.stroke();}
  }
  p.globalAlpha=1;p.textAlign='center';p.textBaseline='middle';
  const tx=hasIcon?(W+134)/2:W/2,tw=hasIcon?W-210:W*.84;
  fitExtruded(clean,tx,H*.43,tw,Math.round(H*.46),'"Microsoft YaHei","SimHei",sans-serif','900',7,'rgba(12,14,12,.58)',fg,'rgba(18,16,14,.35)');
  // Bottom ribbon tagline
  p.fillStyle=fg;p.globalAlpha=.78;p.font='700 22px "Georgia",serif';
  p.fillText('E S T .  1 9 '+(72+(hash%26))+'   ·   L I N C H U A N   T R A D E',tx,H*.86,tw);
  p.globalAlpha=1;
 }else if(style===4){
  // 4: Brushed Architectural Bronze / Civic Monument Plaque (拉丝青铜石刻铭牌)
  for(let y=0;y<H;y+=2){p.fillStyle=y%4?'rgba(255,250,230,.045)':'rgba(0,0,0,.055)';p.fillRect(0,y,W,1)}
  p.strokeStyle=fg;p.globalAlpha=.56;p.lineWidth=3;
  p.strokeRect(24,24,W-48,H-48);
  p.beginPath();p.moveTo(56,52);p.lineTo(W-56,52);p.moveTo(56,H-52);p.lineTo(W-56,H-52);p.stroke();
  for(const [sx,sy] of [[38,38],[W-38,38],[38,H-38],[W-38,H-38]]){
   p.beginPath();p.arc(sx,sy,7,0,6.283);p.stroke();p.beginPath();p.moveTo(sx-5,sy-3);p.lineTo(sx+5,sy+3);p.stroke();
  }
  for(const dx of [58,W-58]){
   p.save();p.translate(dx,H/2);p.rotate(.785);p.fillStyle=fg;p.globalAlpha=.62;p.fillRect(-10,-10,20,20);p.restore();
  }
  p.globalAlpha=1;p.textAlign='center';p.textBaseline='middle';
  const wide=clean.length<=6&&!/\s/.test(clean)?clean.split('').join('  '):clean;
  fitText(wide,W/2,H/2+2,W*.74,Math.round(H*.42),'"SimSun","Songti SC",Georgia,serif','700',['rgba(0,0,0,.52)',3,3]);
 }else if(style===5){
  // 5: Asymmetric Swiss-Grid Indie Bookshop / Cultural Studio Sign (现代设计感独立书店/工作室标牌)
  const split=Math.min(180,W*.26);
  p.fillStyle='rgba(0,0,0,.22)';p.fillRect(0,0,split,H);
  p.fillStyle=fg;p.globalAlpha=.85;p.fillRect(split,28,4,H-56);
  // Circular Typographic Monogram on Left
  p.strokeStyle=fg;p.lineWidth=5;p.beginPath();p.arc(split/2,H/2,Math.min(54,split*.34),0,6.283);p.stroke();
  p.textAlign='center';p.textBaseline='middle';p.globalAlpha=1;
  fitText(clean[0]||'临',split/2,H/2+2,split*.52,66,'"KaiTi","Songti SC",serif','700');
  // Clean left-aligned editorial hierarchy on right
  p.textAlign='left';
  fitText(clean,split+34,H*.43,W-split-66,Math.round(H*.42),'"Microsoft YaHei","PingFang SC",sans-serif','700',['rgba(0,0,0,.32)',2,3]);
  p.globalAlpha=.72;p.font='italic 600 26px "Georgia",serif';
  p.fillStyle=fg;p.fillText('Riverfront Atelier  ·  No.'+((hash%48)+1),split+36,H*.74,W-split-68);
  p.globalAlpha=1;
 }else if(style===6){
  // 6: Stenciled Industrial / Dockyard Steel Plate (工业喷漆模板铁皮牌 — real stencil bridges!)
  p.save();p.beginPath();p.rect(0,0,62,H);p.rect(W-62,0,62,H);p.clip();
  p.fillStyle=fg;p.globalAlpha=.30;
  for(let k=-H;k<H*2;k+=36){p.beginPath();p.moveTo(0,k);p.lineTo(W,k-90);p.lineTo(W,k-72);p.lineTo(0,k+18);p.fill()}
  p.restore();
  p.strokeStyle=fg;p.globalAlpha=.78;p.lineWidth=5;p.strokeRect(72,22,W-144,H-44);
  p.globalAlpha=1;p.textAlign='center';p.textBaseline='middle';
  fitText(clean,W/2,H/2,W-192,Math.round(H*.44),'"SimHei","Arial Black",sans-serif','900');
  // Slice authentic horizontal stencil bridges across text
  p.fillStyle=bg;p.globalAlpha=.82;
  for(const by of [H*.39,H*.61])p.fillRect(82,by,W-164,5);
  p.globalAlpha=1;
 }else{
  // 7: 1990s Arcade Double-Outline Neon Lightbox (九十年代港风/骑楼霓虹灯箱 — double glass-tube strokes + Art-Deco speed lines!)
  const ng=p.createRadialGradient(W/2,H/2,20,W/2,H/2,W*.6);
  ng.addColorStop(0,'rgba(255,220,165,.14)');ng.addColorStop(1,'rgba(6,10,12,.38)');
  p.fillStyle=ng;p.fillRect(0,0,W,H);
  // Art-Deco triple speed lines flanking header
  p.strokeStyle=fg;p.globalAlpha=.68;p.lineWidth=3.5;
  p.beginPath();p.roundRect(18,18,W-36,H-36,22);p.stroke();
  for(const [k,yy] of [54,68,H-68,H-54].entries()){
   p.globalAlpha=k%2?.35:.62;p.fillStyle=fg;p.fillRect(44,yy,W-88,3);
  }
  p.globalAlpha=1;p.textAlign='center';p.textBaseline='middle';
  const fs=measureFit(clean,W*.80,Math.round(H*.46),'"Microsoft YaHei","SimHei",sans-serif','900');
  // Outer neon tube glow + dark inner glass gap + crisp core stroke
  p.lineWidth=11;p.strokeStyle='rgba(255,190,115,.22)';p.lineJoin='round';p.strokeText(clean,W/2,H/2+2);
  p.lineWidth=6;p.strokeStyle=fg;p.strokeText(clean,W/2,H/2+2);
  p.fillStyle=bg;p.fillText(clean,W/2,H/2+2);
  p.lineWidth=2;p.strokeStyle='rgba(255,248,225,.88)';p.strokeText(clean,W/2,H/2+2);
  // Dead-tube shadow band across one corner for 327-year decay
  const dg=p.createLinearGradient(0,0,W*.38,0);dg.addColorStop(0,'rgba(6,10,10,.46)');dg.addColorStop(1,'rgba(6,10,10,0)');
  p.fillStyle=dg;p.fillRect(0,0,W*.38,H);
 }

 // Shared 327-year weathering: vertical rain streaks, chipped paint, corner moss & surface speckles.
 for(let j=0;j<22;j++){
  const sx=r()*W,sw=4+r()*20,sh=36+r()*H*.82;
  const rg=p.createLinearGradient(0,0,0,sh);
  rg.addColorStop(0,r()<.6?'rgba(18,20,14,.30)':'rgba(96,50,22,.26)');rg.addColorStop(1,'rgba(18,20,14,0)');
  p.fillStyle=rg;p.fillRect(sx,0,sw,sh);
 }
 for(let j=0;j<16;j++){
  const mx=r()*W,my=r()<.7?r()*26:H-r()*26,mr=9+r()*24;
  const mg=p.createRadialGradient(mx,my,2,mx,my,mr);
  mg.addColorStop(0,'rgba(48,66,28,.44)');mg.addColorStop(1,'rgba(48,66,28,0)');
  p.fillStyle=mg;p.fillRect(mx-mr,my-mr,mr*2,mr*2);
 }
 for(let j=0;j<440;j++){
  p.fillStyle=r()<.55?'#181c12':'#d4d0b8';p.globalAlpha=r()*.26;
  p.fillRect(r()*W,r()*H,1+r()*3.5,1+r()**4*30);
 }
 p.globalAlpha=1;
 const rough=style===1?.38:style===7?.32:style===4?.46:style===3?.40:style===2?.92:.78;
 const metal=style===1?.28:style===4?.42:style===6?.26:style===7?.18:.04;
 const mapTex=texture(p,8);

 const label=new T.MeshStandardMaterial({map:mapTex,roughness:rough,metalness:metal,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})
 signs.set(cacheKey,label);return label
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
  const dx=(Math.abs(b.w*b.c)+Math.abs(b.d*b.s))*.5+1,dz=(Math.abs(b.d*b.c)+Math.abs(b.w*b.s))*.5+1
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
 b.p.push(V.x,V.y,V.z);b.n.push(Math.round(127*N.x),Math.round(127*N.y),Math.round(127*N.z));
 if(b.glass){
  if(geo.type==='BoxGeometry'){
   const fw=j<8?sz:sx,fh=j>=8&&j<16?sz:sy;
   b.uv.push(uv.getX(j),uv.getY(j));b.sz.push(fw,fh);b.sd.push(seedX,seedY);
  }else{
   const fw=Math.max(sx,sz),fh=sy;
   b.uv.push(uv.getX(j),uv.getY(j));b.sz.push(fw,fh);b.sd.push(seedX,seedY);
  }
 }else if((simple||m.userData?.worldUV)&&m.map){
 const tileM=m.userData?.worldUV?(m.userData.tileM||2.4):3.2;
 if(geo.type==='BoxGeometry'){let a=j<8?sz:sx,h=j>=8&&j<16?sz:sy;b.uv.push((uv.getX(j)*a+x*.25+z*.13)/tileM,(uv.getY(j)*h+y*.45)/tileM)}
 else if(geo.type==='RoundedBoxGeometry'){
  // Preserve RoundedBoxGeometry's continuous arc-length UVs per face (scaled by exact face meters) — eliminates barcode UV stretching on chamfered arches & rotated blocks!
  const face=geo.userData.face[j],p=geo.parameters;
  const fw=face<2?p.depth:p.width,fh=(face===2||face===3)?p.depth:p.height;
  b.uv.push((uv.getX(j)*fw+x*.25+z*.13)/tileM,(uv.getY(j)*fh+y*.45)/tileM);
 }
 else if(geo.userData?.boxUV){
  // Wedge / custom flat-faced geometry: use local face UVs scaled by world meters (never switch world axes per vertex!).
  const fu=j<12?sx:sz,fv=j<4?sz:j<8?sy:j<12?Math.hypot(sy,sz):sy;
  b.uv.push((uv.getX(j)*fu+x*.25+z*.13)/tileM,(uv.getY(j)*fv+y*.45)/tileM);
 }
 else b.uv.push(uv.getX(j)*Math.max(1,Math.round(sx*6.283/2.4)),uv.getY(j)*sy/2.6)
 }else b.uv.push(uv.getX(j),uv.getY(j));
 if(simple)b.col.push(Math.round(m.color.r*65535),Math.round(m.color.g*65535),Math.round(m.color.b*65535))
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
  if(!templates.has(k))templates.set(k,indexedBevel(w,h,d,r))
  batch(templates.get(k),m,x,y,z,1,1,1,Q.setFromEuler(rot.set(rx,ry,rz,'YXZ')))
 }
 function wedge(x,y,z,w,h,d,m,ry=0,rx=0,rz=0){if(w*h*d<=0)return;batch(wedgeGeo,m,x,y,z,w,h,d,Q.setFromEuler(rot.set(rx,ry,rz,'YXZ')))}
 function rod(x1,y1,z1,x2,y2,z2,r,m,n=7,rTop=r){
 const len=V.set(x2-x1,y2-y1,z2-z1).length();if(len<.0001||r<=0)return;
 let ratio=+(rTop/r).toFixed(2),k=n+'|'+ratio;
 if(!templates.has(k))templates.set(k,new T.CylinderGeometry(ratio,1,1,n));
 batch(templates.get(k),m,(x1+x2)/2,(y1+y2)/2,(z1+z2)/2,r,len,r,Q.setFromUnitVectors(Y,V.normalize()))
 }
 // Smooth 20-segment hollow rimmed planter vessel + recessed dark soil dome (replaces low-poly flat-top cylinder pots).
 const potGeo=(()=>{
  const pts=[[.001,0],[.72,0],[.78,.18],[.92,.72],[1.0,.90],[1.07,.95],[1.07,1.0],[.91,1.0],[.85,.91],[.81,.72],[.64,.70],[.001,.68]].map(([rx,ry])=>new T.Vector2(rx,ry));
  const g=new T.LatheGeometry(pts,20);g.computeVertexNormals();return g;
 })();
 const potSoilGeo=(()=>{
  const g=new T.SphereGeometry(.83,14,6,0,Math.PI*2,0,Math.PI*.48);
  g.scale(1,.22,1);g.translate(0,.78,0);g.computeVertexNormals();return g;
 })();
 const potSoilMat=mat(0x3a3225,'concrete');
 function pot(x,y,z,rad,h,m){
  if(rad<=0||h<=0)return;
  batch(potGeo,m,x,y,z,rad,h,rad,Q.identity());
  batch(potSoilGeo,potSoilMat,x,y,z,rad,h,rad,Q.identity());
 }
 // Organic folded-over-pole pleated fabric quilt & hanging shirt geometries (replaces stiff flat concrete-box laundry!).
 const quiltGeo=(()=>{
  // Continuous folded cloth sheet looping over the top pole (y=0) and hanging down both front & back with breeze pleats!
  const cols=10,rows=8,pos=[],uvs=[],idx=[];
  for(let r=0;r<=rows;r++){
   const t=r/rows,ang=t*Math.PI*2; // 0->0.5 front hanging down to fold? Let's trace -1 (front bottom) -> 0 (top pole) -> +1 (back bottom)
   const s=t*2-1,a=Math.abs(s);
   const y=a<.08?Math.cos(a/.08*Math.PI*.5)*.032:-((a-.08)/.92);
   const zBase=s<0?-.034:s>0?.034:0;
   const z=a<.08?Math.sin(s/.08*Math.PI*.5)*.034:zBase*(1-.22*a);
   for(let c=0;c<=cols;c++){
    const u=c/cols-.5;
    const pleat=Math.sin(u*Math.PI*5.5+a*1.4)*(.022+.038*a)*a;
    const billow=Math.sin(a*Math.PI)*.055*(1-.3*Math.abs(u));
    const hemDip=a>.7?-.045*(a-.7)/.3*Math.cos(u*Math.PI*2.2):0;
    const taper=1-.04*a+.03*Math.sin(a*Math.PI);
    pos.push(u*taper,y+hemDip,z+pleat+(s<0?-billow:billow));
    uvs.push(c/cols,a);
   }
  }
  const stride=cols+1;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
   const i=r*stride+c;
   idx.push(i,i+stride,i+1,i+1,i+stride,i+stride+1);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
  g.setIndex(idx);g.computeVertexNormals();return g;
 })();
 const shirtGeo=(()=>{
  // Draped hanging shirt/coat with tapered shoulders, hanging sleeves & soft pleated torso (never a flat rectangle!).
  const cols=12,rows=7,pos=[],uvs=[],idx=[];
  for(let side of [-1,1]){
   const base=pos.length/3;
   for(let r=0;r<=rows;r++){
    const v=r/rows; // 0=shoulders at top, 1=bottom hem
    const shoulder=v<.14?(.28+v/.14*.22):.5;
    const torsoW=v<.42?(v<.14?shoulder:.48-.12*(v-.14)/.28):.36+.03*v;
    const y=-v;
    for(let c=0;c<=cols;c++){
     const u=(c/cols-.5)*2; // -1..1
     // Sleeve silhouette for upper 42%, tucked torso below
     const x=u*torsoW;
     const inSleeve=Math.abs(u)>.68&&v<.42;
     const sleeveDrop=inSleeve?-.08*(Math.abs(u)-.68)/.32:0;
     const thick=(.028-.012*v)*(1-.45*u*u)*side;
     const fold=Math.sin(u*5.2+v*2.1)*.024*v;
     const sway=Math.sin(v*Math.PI)*.04;
     pos.push(x,y+sleeveDrop,thick+fold+sway);
     uvs.push(c/cols,v);
    }
   }
   const stride=cols+1;
   for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const i=base+r*stride+c;
    if(side>0)idx.push(i,i+stride,i+1,i+1,i+stride,i+stride+1);
    else idx.push(i,i+1,i+stride,i+1,i+stride+1,i+stride);
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
  g.setIndex(idx);g.computeVertexNormals();return g;
 })();
 const clothPalette=[0xc9bea6,0x7d3b32,0x335351,0x49545c,0x94794a,0x586352].map(c=>mat(c,'plain'));
 function drape(x,y,z,w,h,ry=0,m=null,shirt=false){
  if(w<=0||h<=0)return;
  const matUse=m||clothPalette[Math.abs(Math.round(x*7+z*11))%clothPalette.length];
  batch(shirt?shirtGeo:quiltGeo,matUse,x,y,z,w,h,1,Q.setFromEuler(rot.set(0,ry,0,'YXZ')));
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
 const m=new T.MeshStandardMaterial({vertexColors:true,map:src.map,normalMap:nMap,normalScale:new T.Vector2(nAmp,nAmp),metalness:hard?.28:.03,roughness:hard?.66:wood?.76:isMoss?.92:.84,envMapIntensity:hard?1.3:wood?1.05:.95});
 // Upgrade ALL 5 core city surface types asynchronously with real 2K seamless PBR packs in the browser!
 const pbrMap=wood?'weathered_wood':hard?'patina_metal':isMoss?'velvet_moss':kind==='concrete'?'weathered_concrete':'aged_plaster';
 assets.bindMaterial(m,pbrMap,{useTinted:true,normalScale:wood?1.15:hard?1.12:isMoss?1.25:kind==='concrete'?1.08:.92,useRoughness:true,roughness:hard?.78:wood?.88:isMoss?.96:.90,aoIntensity:wood?.72:hard?.68:isMoss?.80:.66});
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
 for(let [id,a,n]of [['position',b.p,3],['normal',b.n,3],['uv',b.uv,2],['aSize',b.sz,2],['aSeed',b.sd,2],['color',b.col,3]])if(a.length)g.setAttribute(id,
   id==='normal'?new T.Int8BufferAttribute(a,n,true):
   id==='color'?new T.Uint16BufferAttribute(a,n,true):new T.Float32BufferAttribute(a,n));
 g.setIndex(b.i);if(b.simple&&b.m.map){if(!aged.has(b.m.map))aged.set(b.m.map,ageSurface(b.m));b.m=aged.get(b.m.map)}const mesh=new T.Mesh(g,b.m);mesh.userData.fixedWorld=true;mesh.userData.civil=b.simple;mesh.castShadow=!b.m.transparent;mesh.receiveShadow=true;mesh.matrixAutoUpdate=false;scene.add(mesh);groups.delete(k)
 }}
 const outCtx={T,scene,rand,mat,pbr,assets,box,chamfer,wedge,rod,pot,drape,brokenEdge,block,globalBlock,sign,near,blocks,touches,occupied,finish,noise,normMaps:maps._norm,animate:fn=>cbs.push(fn),cbs};
 outCtx.streamer=createStreamer(outCtx);
 return outCtx
}

 // A rounded box repeats the same corners for adjacent triangles. Share
 // exact attribute tuples within a face, never across UV seams.
export function indexedBevel(w,h,d,r){
  const g=new RoundedBoxGeometry(w,h,d,1,r),seen=new Map(),index=[],faces=[],source=[]
  const {position:p,normal:n,uv:u}=g.attributes
  for(let i=0;i<p.count;i++){
   const face=Math.floor(i*6/p.count)
   const key=[face,p.getX(i),p.getY(i),p.getZ(i),n.getX(i),n.getY(i),n.getZ(i),u.getX(i),u.getY(i)].join(',')
   let j=seen.get(key)
   if(j===undefined){j=source.length;seen.set(key,j);source.push(i);faces.push(face)}
   index.push(j)
  }
  for(const [name,attr] of Object.entries(g.attributes)){
   const size=attr.itemSize,out=new Float32Array(size*source.length)
   for(let j=0;j<source.length;j++)for(let k=0;k<size;k++)out[j*size+k]=attr.array[source[j]*size+k]
   g.setAttribute(name,new T.BufferAttribute(out,size))
  }
  g.setIndex(index);g.userData.boxUV=true;g.userData.face=faces
  return g
 }
