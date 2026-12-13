import {reserved} from './access.js'
import {seed,paper,texture} from './core.js'
import {altitude} from './relief.js'

// Repeating 4-bay elevations with recessed reveals, blackout panes, weather bands and service ducts.
function skin(k){
 const c=paper(1024),r=seed(523+k),rect=(color,...args)=>{c.fillStyle=color;c.fillRect(...args)}
 rect(['#af9e87','#936353','#587179','#a39f8e','#807c70'][k],0,0,1024,1024)
 if(k===1)for(let y=0;y<1024;y+=8)for(let x=0;x<1040;x+=21)rect(r()<.5?'#46261635':'#cba77940',x-(y%16?10:0),y,20,7)
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
 let x=i*256,y=j*256,w=[173,125,249,218,191][k],h=[138,172,221,104,72][k],u=x+(256-w)/2,v=y+26;
 rect('#2f29266a',x,y,256,5);rect('#fff4d04c',x,y+5,256,3)
 if(k===4)for(let a=0;a<256;a+=8)rect('#13181634',x+a,y,2,256)
 rect('#1c2421',u-4,v-6,w+8,h+11);rect('#dbd6c48c',u-6,v+h+5,w+12,6)
 for(let a=0;a<3;a++){
 let q=u+a*w/3,b=w/3-4
 rect('#747671',q,v,3,h);rect(['#374648','#536466','#263534','#424748','#192121'][r()*5|0],q+3,v,b,h)
 if(r()<.38)rect('#b5aa9288',q+3,v,b,h*r())
 if(r()<.26){c.fillStyle='#151917';c.beginPath();c.moveTo(q+2,v);for(let n=0;n<10;n++)c.lineTo(q+2+b*r(),v+r()*h);c.lineTo(q+2,v+h);c.fill()}
 }
 rect('#292c28',u,v+h*.29,w,6)
 if(k===0||k===3){
 rect('#171d1ea0',x+5,y+174,246,64);for(let a=9;a<252;a+=13)rect('#a19c87',x+a,y+161,3,68)
 rect('#ccc1a9',x+4,y+158,248,5);rect('#786e5e',x+4,y+223,248,28)
 if(r()<.52){rect('#2a2828af',x+175,y+177,70,53);rect('#bbb5a5',x+171,y+171,69,51);for(let m=0;m<10;m++)rect('#3c4243',x+181,y+177+4*m,42,2)}
 }
 const g=c.createLinearGradient(0,y,0,y+77);g.addColorStop(0,'#151c1aae');g.addColorStop(1,'#111a1800');rect(g,x,y,256,77)
 if(k!==2){rect('#19181358',x+4,y,9,256);rect('#c4bca7',x,y,6,256)}
 }
 for(let i=0;i<38000;i++)rect(r()<.65?'#201b1623':'#e0dcca22',1024*r(),1024*r(),r()*4,r()**9*54+1)
 return texture(c,8)
}
export function boroughs(ctx,sites){
 const {scene,T,block,roof,occupied}=ctx,r=seed(735),R=(a,b)=>a+r()*(b-a),ads=ctx.prints
 const mats=[0,1,2,3,4].map(k=>{
  const m=new T.MeshStandardMaterial({map:skin(k),vertexColors:true,roughness:.85,metalness:.06})
  m.customProgramCacheKey=()=>'boroughSkin'
  m.onBeforeCompile=sh=>{
   sh.uniforms.cityNoise={value:ctx.noise}
   sh.vertexShader='varying vec3 bPos,bNorm;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbPos=position;bNorm=normal;')
   sh.fragmentShader='varying vec3 bPos,bNorm;uniform sampler2D cityNoise;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
    #ifdef USE_MAP
     vec2 cell=floor(vMapUv*4.);
     vec2 bSlot=floor(bPos.xz*.045);
     float h1=fract(sin(dot(cell+bSlot*13.7,vec2(127.1,311.7)))*43758.5453);
     float h2=fract(sin(dot(cell+bSlot*7.3,vec2(269.5,183.3)))*43758.5453);
     vec2 perm=vec2(floor(h1*4.),floor(h2*4.));
     vec2 loc=fract(vMapUv*4.);
     if(h2>.52)loc.x=1.-loc.x;
     vec2 uPerm=(perm+clamp(loc,.012,.988))*.25;
     vec4 sampledDiffuseColor=textureGrad(map,uPerm,dFdx(vMapUv),dFdy(vMapUv));
     float winShade=.76+.34*fract(h1*17.3);
     float brokenBay=step(.84,h1)*smoothstep(.16,.3,loc.x)*smoothstep(.16,.3,1.-loc.x)*smoothstep(.18,.32,loc.y)*smoothstep(.18,.32,1.-loc.y);
     sampledDiffuseColor.rgb*=winShade*(1.-.62*brokenBay);
     diffuseColor*=sampledDiffuseColor;
    #endif
   `).replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 bw=vec2(bPos.x+bPos.z*.79,bPos.y+bPos.z*.12);
    vec4 bStain=texture2D(cityNoise,bw*vec2(.043,.017));
    vec4 bDrip=texture2D(cityNoise,vec2(bPos.x+bPos.z,bPos.y)*vec2(.28,.014));
    vec4 bGrit=texture2D(cityNoise,bw*.19);
    float bHoriz=smoothstep(.45,.82,abs(normalize(bNorm).y));
    float bUp=smoothstep(.4,.88,normalize(bNorm).y);
    float bBase=smoothstep(-.2,.35,1.2-bPos.y*.22+bStain.b*.35);
    float bMoss=smoothstep(.54,.76,bStain.g*.34+bGrit.r*.28+bDrip.b*.14*(1.-bHoriz)+bBase*.22+bUp*.26);
    float bGlass=smoothstep(.018,.07,diffuseColor.b-diffuseColor.r)*(1.-bMoss);
    float bStreak=smoothstep(.46,.78,bDrip.b*.45+bStain.r*.55)*(1.-bHoriz);
    diffuseColor.rgb*=clamp(1.16-.44*bStreak-.22*bBase+(bGrit.b-.5)*.22,.36,1.34);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.048,.066,.025)*(.65+bGrit.g*.6),bMoss*.78);
   `).replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(mix(roughnessFactor+(bGrit.a-.5)*.16+bMoss*.2-bStreak*.22,.16,bGlass),.14,.97);
   `).replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    float bFade=smoothstep(32.,5.,length(vViewPosition));
    normal=normalize(normal+mat3(viewMatrix)*vec3(bGrit.a-.5,bGrit.b-.5,bStain.b-.5)*.08*bFade*(1.-bGlass));
   `).replace('#include <opaque_fragment>',`
    if(bGlass>.08){
     vec3 bV=normalize(vViewPosition);
     vec3 bR=inverseTransformDirection(reflect(-bV,normal),viewMatrix);
     float bFr=pow(1.-clamp(dot(normal,bV),0.,1.),3.8);
     vec3 bRef=mix(vec3(.09,.12,.12),vec3(.62,.74,.78),smoothstep(-.05,.38,bR.y));
     outgoingLight+=bRef*(.10+.36*bFr)*bGlass;
    }
    #include <opaque_fragment>
   `)
  }
  return m
 })
 const trimMat=new T.MeshStandardMaterial({map:ctx.mat(0xffffff,'concrete').map,vertexColors:true,roughness:.87,metalness:.05})
 trimMat.customProgramCacheKey=()=>'boroughTrim'
 trimMat.onBeforeCompile=sh=>{
  sh.uniforms.cityNoise={value:ctx.noise}
  sh.vertexShader='varying vec3 bPos,bNorm;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbPos=position;bNorm=normal;')
  sh.fragmentShader='varying vec3 bPos,bNorm;uniform sampler2D cityNoise;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 tw=vec2(bPos.x+bPos.z*.76,bPos.y+bPos.z*.19);
   vec4 tStain=texture2D(cityNoise,tw*vec2(.062,.024));
   vec4 tDrip=texture2D(cityNoise,vec2(bPos.x+bPos.z,bPos.y)*vec2(.34,.019));
   vec4 tGrit=texture2D(cityNoise,tw*.27);
   float tHoriz=smoothstep(.45,.82,abs(normalize(bNorm).y));
   float tUp=smoothstep(.45,.9,normalize(bNorm).y);
   float tBase=smoothstep(-.3,.3,1.-bPos.y*.3+tStain.b*.32);
   float tMoss=smoothstep(.54,.76,tStain.g*.32+tGrit.r*.28+tDrip.b*.14*(1.-tHoriz)+tUp*.28+tBase*.16);
   float tStreak=smoothstep(.46,.76,tDrip.b*.45+tStain.r*.55)*(1.-tHoriz);
   diffuseColor.rgb*=clamp(1.14-.38*tStreak-.18*tBase+(tGrit.b-.5)*.24,.36,1.30);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.068,.026)*(.65+tGrit.g*.6),tMoss*.78);
  `).replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+(tGrit.a-.5)*.16+tMoss*.18-tStreak*.24-tBase*.18,.26,.97);
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   float tFade=smoothstep(32.,5.,length(vViewPosition));
   normal=normalize(normal+mat3(viewMatrix)*vec3(tGrit.a-.5,tGrit.b-.5,tStain.b-.5)*.08*tFade);
  `)
 }
 mats.push(trimMat)
 const groups=new Map(),col=new T.Color()
 let local=false,num=0
 function quad(a,b,c,d,k,color,w=1,h=1){
 const id=k+10*Math.floor((a[0]+1200)/280)+1000*Math.floor((a[2]+1200)/280)
 if(!groups.has(id))groups.set(id,{k,p:[],uv:[],rgb:[],ix:[]})
 let {p,uv,rgb,ix}=groups.get(id),n=p.length/3
 p.push(...a,...b,...c,...d);uv.push(0,0,w,0,w,h,0,h);col.set(color)
 for(let j=0;j<4;j++)rgb.push(col.r,col.g,col.b)
 ix.push(n,n+1,n+2,n,n+2,n+3)
 }
 function box(x,y,z,w,h,d,color,k=5,cap=color){
 let a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2,t=y+h,U=Math.max(1,Math.round(w/3))/4,V=Math.max(1,Math.round(d/3))/4,H=Math.max(1,Math.round(h/3.45))/4
 quad([a,y,e],[b,y,e],[b,t,e],[a,t,e],k,color,U,H)
 quad([b,y,c],[a,y,c],[a,t,c],[b,t,c],k,color,U,H)
 quad([a,y,c],[a,y,e],[a,t,e],[a,t,c],k,color,V,H)
 quad([b,y,e],[b,y,c],[b,t,c],[b,t,e],k,color,V,H)
 quad([a,t,e],[b,t,e],[b,t,c],[a,t,c],5,cap)
 if(local||y>0)quad([a,y,c],[b,y,c],[b,y,e],[a,y,e],5,0x514f47)
 }
 function roofDecor(x,z,w,d,t,k,paint,seedId,detailed){
  const kind=Math.abs(seedId)%5,ironCol=0x4c443c,rustCol=0x7a4c36,paleCol=0xa8a393
  // Stepped parapet with weathered gaps on aged buildings.
  const pH=kind===2?.34:.58
  for(let j of [-1,1]){
   box(x,t,z+j*(d/2-.15),w,pH,.3,0x928c7d)
   box(x,t+pH,z+j*(d/2-.15),w+.12,.09,.38,paleCol)
   box(x+j*(w/2-.15),t,z,.3,pH,d-.62,0x928c7d)
   box(x+j*(w/2-.15),t+pH,z,.38,.09,d-.78,paleCol)
  }
  if(kind===0){
   // Elevated cistern water tower + tilted solar collector rows.
   const wx=x-w*.22,wz=z-d*.18,rW=Math.min(w,d)*.16
   for(let a of [-1,1])for(let b of [-1,1])box(wx+a*rW*.65,t,wz+b*rW*.65,.22,2.1,.22,ironCol)
   box(wx,t+2.05,wz,rW*1.9,.22,rW*1.9,0x635d54)
   box(wx,t+2.27,wz,rW*1.55,2.2,rW*1.55,0x858379)
   box(wx,t+4.47,wz,rW*1.75,.28,rW*1.75,0x4e4b45)
   box(wx,t+3.3,wz,rW*1.66,.14,rW*1.66,rustCol)
   if(detailed||w>11){
    for(let row of [-1,1]){
     const sx=x+w*.18,sz=z+row*d*.17
     box(sx,t,sz,w*.3,.55,.22,ironCol)
     box(sx,t+.52,sz+.22,w*.3,.14,1.15,0x2b3e47)
     box(sx,t,sz-.32,w*.26,.92,.2,ironCol)
     box(sx,t+.9,sz-.32,w*.28,.38,.38,0xb8b29d)
    }
   }
  }else if(kind===1){
   // Stepped mechanical penthouse + grounded HVAC ducting + exhaust stacks.
   box(x-w*.16,t,z-d*.14,w*.38,2.9,d*.36,0x78776c)
   box(x-w*.16,t+2.9,z-d*.14,w*.38+.36,.32,d*.36+.36,0x4c4943)
   box(x-w*.16,t+3.22,z-d*.14,w*.2,1.15,d*.2,0x64625a)
   box(x+w*.16,t,z-d*.12,w*.32,.92,.76,0x8c8a7e)
   box(x+w*.26,t,z+d*.14,1.9,1.35,1.55,0x949182)
   box(x+w*.26,t+1.35,z+d*.14,1.55,.14,1.12,0x343936)
   for(let j=0;j<2;j++)box(x-w*.32+j*1.05,t,z+d*.24,.42,1.65+j*.55,.42,rustCol)
  }else if(kind===2&&w>=12&&d>=12&&w<26&&d<26){
   // Gabled sloped attic cap tucked cleanly inside parapet + brick chimney + aerial mast.
   const ridgeH=Math.min(3.1,Math.min(w,d)*.22),halfD=d*.44,halfW=w*.45
   const L0=[x-halfW,t+pH,z+halfD],R0=[x+halfW,t+pH,z+halfD]
   const L1=[x-halfW,t+pH,z-halfD],R1=[x+halfW,t+pH,z-halfD]
   const T0=[x-halfW,t+pH+ridgeH,z],T1=[x+halfW,t+pH+ridgeH,z]
   quad(L0,R0,T1,T0,5,paint);quad(R1,L1,T0,T1,5,paint)
   quad(L1,L0,T0,T0,5,0x757065);quad(R0,R1,T1,T1,5,0x757065)
   box(x,t+pH+ridgeH-.04,z,w*.95,.28,.36,0x494740)
   box(x-w*.24,t+pH,z-d*.18,1.15,ridgeH+1.7,1.15,0x825542)
   box(x-w*.24,t+pH+ridgeH+1.7,z-d*.18,1.36,.22,1.36,0x57524a)
   box(x+w*.22,t+pH+ridgeH*.5,z+d*.1,.14,4.2,.14,ironCol)
   box(x+w*.22,t+pH+ridgeH*.5+3.4,z+d*.1,1.8,.08,.08,ironCol)
  }else if(kind===3){
   // Industrial twin cooling stacks + steel communications mast.
   for(let s of [-1,1]){
    const cx=x+s*w*.2,cz=z-d*.12,cw=Math.min(3.4,w*.24)
    box(cx,t,cz,cw,2.6,cw,0x77766b)
    box(cx,t+2.6,cz,cw*.84,.58,cw*.84,0x363b39)
    box(cx,t+1.2,cz,cw+.22,.16,cw+.22,rustCol)
   }
   const mx=x-w*.24,mz=z+d*.22,mh=k===2||k===4?R(6,15):R(3.5,8)
   box(mx,t,mz,2.1,.85,2.1,0x5c5951)
   box(mx,t+.85,mz,.34,mh,.34,rustCol)
   for(let s of [-1,1])box(mx,t+mh*.72,mz+s*.65,2.2,.1,.1,ironCol)
  }else{
   // Overgrown concrete pergola terrace + stair bulkhead + concrete planters.
   box(x-w*.24,t,z-d*.2,w*.28,2.75,d*.28,0x7d7a6f)
   box(x-w*.24,t+2.75,z-d*.2,w*.28+.3,.26,d*.28+.3,0x4b4842)
   const px=x+w*.14,pz=z+d*.08,pw=w*.46,pd=d*.48
   for(let a of [-1,1])for(let b of [-1,1])box(px+a*pw*.45,t,pz+b*pd*.45,.32,2.65,.32,0x8a877b)
   for(let b of [-1,1])box(px,t+2.55,pz+b*pd*.45,pw,.28,.34,0x8e8b7f)
   for(let j=-2;j<=2;j++)box(px+j*pw*.2,t+2.72,pz,.18,.22,pd+.36,0x7b786d)
   box(x-w*.22,t,z+d*.26,w*.34,.68,1.15,0x747064)
   box(x-w*.22,t+.68,z+d*.26,w*.3,.14,.88,0x4d5935)
  }
 }
 function wing(x,z,w,d,n,k,ad=false){
 const y=altitude(z)+.15,h=n*3.45,t=y+h,tone=[0xddd6c9,0xcacbc1,0xa9aea8,0xf6f0dc,0xc8bab0,0xd4cab8,0xb8b8ad][r()*7|0],paint=[0x645f55,0x787263,0x484e4d,0x826453,0x59655f,0x75594b][r()*6|0]
 if(local){block(x,z,w,d,.14,h+.16);ctx.coverBlock(x,z,w,d,t);num++}
 const seedId=num*13+Math.abs(Math.round(x*.37+z*.53))+k*7
 const terraces=!local&&n>6&&w>11&&d>11
 if(terraces){
  const first=Math.floor(n*(.52+(seedId%3)*.1))*3.45,sgn=(seedId%2)?1:-1
  box(x,local?y:y-94,z,w,local?first:first+94,d,tone,k,paint)
  box(x+sgn*w*.087,y+first-.024,z-d*.106,w*.775,h-first+.024,d*.727,tone,k,paint)
  for(let direction of [-1,1]){
   box(x,y+first,z+direction*(d/2-.12),w,.49,.24,0x777973)
   box(x+direction*(w/2-.12),y+first,z,.24,.49,d-.48,0x70695c)
  }
  w*=.775;d*=.727
  x+=sgn*w*.087/.775;z-=d*.106/.727
 }else box(x,local?y:y-94,z,w,local?h:h+94,d,tone,k,paint)
 if(local){
 box(x,y+.014,z,w+.96,.038,d+.96,0x383c32)
 box(x,y,z,w+.16,1.15,d+.16,0x484941)
 box(x,y+1.14,z,w+.28,.16,d+.28,0x878478)
 const f=z+d*.5,entStyle=seedId%3
 box(x,y+.01,f+.13,2.7,2.87,.29,0x212928)
 if(entStyle===0){
  box(x,y+2.9,f+.52,3.74,.24,1.22,0x585244)
  box(x,y+3.14,f+.52,3.88,.08,1.32,0x8a8474)
  for(let i=-1;i<2;i++)box(x+i*1.32,y,f+.34,.11,2.9,.11,0x807970)
 }else if(entStyle===1){
  box(x,y+2.96,f+.48,3.96,.28,1.14,paint)
  for(let s of [-1,1]){
   box(x+s*1.66,y,f+.74,.28,2.96,.28,0x827d70)
   box(x+s*1.66,y,f+.74,.42,.38,.42,0x5a574f)
  }
 }else{
  box(x,y+2.84,f+.44,3.4,.18,1.02,0x6d4736)
  for(let j=-2;j<=2;j++)box(x+j*.66,y+2.72,f+.46,.08,.12,.96,0x3f3c36)
  for(let i of [-1,1])box(x+i*1.48,y,f+.28,.16,2.86,.18,0x736e64)
 }
 if(ad&&n>=4){
 const sz=Math.min(d*.75,10),az=x>0?-1:1,ax=x+az*(w*.5+.32)
 box(ax,y+3.4,z,.39,sz+.45,sz+.45,0x342f2b)
 const m=new T.Mesh(new T.PlaneGeometry(sz,sz),ads[num%ads.length]);m.position.set(ax+az*.23,y+3.625+sz/2,z);m.rotation.y=az*Math.PI/2;scene.add(m)
 for(let a of [-.35,0,.35])box(ax+az*.31,y+sz+3.88,z+a*sz,.7,.16,.41,0x433d36)
 }
 }
 roofDecor(x,z,w,d,t,k,paint,seedId,local||r()<.42)
 if(local){
   const balcStyle=seedId%4
   for(let dir of [-1,1]){
    for(let j=-1;j<=1;j++){
     let u=x+j*w*.29,v=z+dir*(d/2+.44),top=y+3.45*(n-1)
     if(j===0&&dir===1)continue
     for(let i=1;i<n;i++){
      if((i+j+num)%5===0)continue
      const H=y+i*3.45,depth=k===2?.77:balcStyle===2?1.22:1.55
      box(u,H,v,w*.25,.225,depth,0x979488)
      if(balcStyle===1&&(i+j)%2===0){
       // Open iron rail balcony with slim balusters.
       box(u,H+1.02,v+dir*(depth*.5-.06),w*.25,.08,.09,0x49453e)
       for(let p=-2;p<=2;p++)box(u+p*w*.05,H+.22,v+dir*(depth*.5-.06),.045,.82,.045,0x5e4a3d)
      }else if(balcStyle===3&&(i+seedId)%3===0){
       // Enclosed aged sunroom / louver loggia kept cleanly below upper corbels.
       box(u,H+.225,v+dir*(depth*.5-.09),w*.25,1.02,.17,paint)
       box(u,H+1.25,v+dir*(depth*.5-.07),w*.22,1.4,.1,0x2b393b)
       for(let p of [-1,1])box(u+p*w*.07,H+1.25,v+dir*(depth*.5-.05),.07,1.44,.12,0x7d7a6f)
      }else{
       box(u,H+.225,v+dir*(depth*.5-.083),w*.25,.78,.157,paint)
       box(u,H+1.0,v+dir*(depth*.5-.083),w*.25+.06,.07,.2,0x9e9a8d)
      }
      for(let t of [-1,1])box(u+t*w*.086,H-.48,v,.16,.48,.78,0x635e53)
      for(let side of [-1,1])box(u+side*(w*.125-.073),H+.225,v,.146,1.04,depth,0x807b68)
      if((i*3+j+seedId)%7===0&&depth>=1.2){
       // Grounded AC compressor resting cleanly inside the balcony floor slab.
       box(u+w*.02,H+.225,v-dir*.14,.64,.48,.3,0xaba797)
      }
     }
     box(u,top+3.18,v,w*.25,.26,1.34,paint)
    }
    if(!ad||dir===Math.sign(x)){
     const u=x+dir*(w*.5+.29)
     box(u,y+2.9,z-d*.22,.71,h-2.8,d*.28,0x706c64)
     for(let i=1;i<n;i++)box(u+dir*.39,y+i*3.45,z-d*.22,.12,2.38,d*.18,0x364141)
    }
   }
  }
 if(k===3||k===2)for(let i=1;i<n;i+=k===3?1:5)box(x,y+i*3.45,z,w+.48,.24,d+.48,0x958f80)
 }
 // Reserve existing footprints, navigation points, river, runways and paths.
 local=true
 function free(x,z,w,d){
 for(let a=x-w/2-1;a<=x+w/2+1;a+=1)for(let b=z-d/2-1;b<=z+d/2+1;b+=1){
 if((roof(a,b)>altitude(b)+1.6&&roof(a,b)<58)||ctx.near(a,b).some(q=>!q.world&&q.y1>1.55&&q.y0<140&&ctx.touches(q,a,b,.56)))return false
 }
 return !sites.some(s=>Math.abs(x-s.x)<w/2+5&&Math.abs(z-s.z)<d/2+5)
 }
 for(let x=-476;x<=476;x+=56)for(let z=-476;z<=476;z+=56){
 if(Math.max(Math.abs(x),Math.abs(z))<169||z===308||z>=196&&x>140||r()<.075)continue
 let k=x<-185?(z<0?1:3):z<0?(x>195?4:2):z>330?0:4
 const n=Math.floor(k===2?R(12,40):k===4?R(3,8):R(5,16))
 let count=0
 for(let [a,b,w,d] of [[0,0,26,24],[-7,-6,14,16],[7,7,13,14],[-7,8,14,11],[8,-7,11,15],[0,0,12,12],[0,-10,24,8],[0,10,24,8],[10,0,8,22],[-10,0,8,22]]){
 if(free(x+a,z+b,w,d)){
 wing(x+a,z+b,w,d,count?Math.max(3,n-4):n,k,!count&&r()<.58)
 if(++count>=2||w>20)break
 }
 }
 }
 // Narrow residential infill on the flanks of abandoned sites.
 const rs=seed(4802)
 for(let z=-476;z<=476;z+=56)for(let x=-476;x<=476;x+=56){
  if(z===308||Math.max(Math.abs(x),Math.abs(z))<169||z>=196&&x>140||Math.abs(x)===364&&z< -280)continue
  let i=0
  for(let [a,b,w,d]of [[-12,-11,6,9],[11,-11,8,7],[-12,11,6,9],[11,11,7,9],[0,11,11,6],[12,0,6,11]]){
   const u=x+a,v=z+b
   if(!free(u,v,w,d)||rs()<.21)continue
   let floors=4+Math.floor(rs()*11),Y=altitude(v)+.16,paint=[0x756252,0x72817e,0x675651,0x646355][num%4]
   if(Math.min(Math.abs(v-168),Math.abs(v+224),Math.abs(u+336),Math.abs(u-336))<30)floors=4+Math.floor(rs()*4)
   let h=floors*3.45,k=Math.floor(rs()*5)
   block(u,v,w,d,.15,h+.18);ctx.coverBlock(u,v,w,d,Y+h);num++
   box(u,Y,v,w,h,d,0xb7b8b2,k,paint)
   if(num%3===0)box(u,Y+h,v,w*.72,3.8,d*.72,paint,1)
   else box(u-.71,Y+h,v,w*.37,2.4,d*.47,paint)
   box(u,Y+3.1,v+d*.5,w+.08,.17,1.53,paint)
   for(let s of [-1,1]){
    for(let edge of [-1,1])box(u+s*(w*.5+.033),Y,v+edge*(d*.5-.11),.21,h+.86,.263,paint)
    box(u+s*(w*.5-.28),Y,v,.36,h+.84,d+.32,paint)

    for(let j=2;j<floors;j+=2)box(u,Y+j*3.45,v+s*d*.5,w+.124,.38,.76,paint)
   }
   if(++i>=1)break
  }
 }
 ctx.newWings=num;local=false
 // Mount selected large hoardings only where the existing roof supports both feet.
 let boards=0
 for(let x=-140;x<=140;x+=56)for(let z=-140;z<=140;z+=56){
 if((x===84||x===-28)&&z===-84||boards>=8)continue
 for(let v of [-7,6,-3,10]){
 const y=roof(x,v+z)
 if(y<16||y>118||Math.abs(roof(x-4,v+z)-y)>.6||Math.abs(roof(x+4,v+z)-y)>.6)continue
 let safe=true
 for(let i=-5;i<=5;i++)if(reserved(x+i,v+z,0,150,1.3)||roof(x+i,v+z)>y+.5||roof(x+i,v+z+1)>y+.6)safe=false
 if(!safe)continue
 const w=boards%3===0?10:7.5,h=w*.86,u=z+v,dir=z<0?1:-1
 for(let j of [-1,1]){
 box(x+j*4,y-.6,u,.29,h+2.55,.37,0x523c30)
 box(x+j*4,y-.6,u,.88,1.06,1.12,0x736b5b)
 }
 for(let q of [2,2+h*.5,2+h])box(x,y+q,u,Math.max(8.5,w+.37),.19,.44,0x4e3e32)
 box(x,y+1.9,u+dir*.27,w+.25,h+.2,.14,0x362f27)
 let m=new T.Mesh(new T.PlaneGeometry(w,h),ads[boards++%6])
 m.position.set(x,y+2+h*.5,u+dir*.39);m.rotation.y=dir===1?0:Math.PI;scene.add(m)
 break
 }
 }
 ctx.roofAds=boards
 // Four independent ridgelines beyond the flood wall. Radial streets converge on high-rise nodes.
 for(let i=-16;i<=16;i++)for(let j=-16;j<=16;j++){
 if(Math.max(Math.abs(i),Math.abs(j))<10||Math.hypot(i,j)>19||r()<.14)continue
 let x=i*56+R(-6,6),z=j*56+R(-6,6)+(j>=10?58:0)
 if(Math.abs(z-308)<44||z< -520&&Math.abs(x)<375||Math.max(Math.abs(x),Math.abs(z))<597)continue
 let cluster=Math.max(0,1-Math.min(Math.hypot(x-315,z-655),Math.hypot(x+590,z-110),Math.hypot(x-590,z+340),Math.hypot(x+240,z+630))/229)
 let k=cluster>.27?2:x<0?(r()<.54?1:3):z>0?0:4,n=Math.floor(R(3,13)+cluster**1.55*R(19,54))
 let w=R(19,31),d=R(16,28)
 wing(x,z,w,d,n,k)
 if(k===2){
 let y=altitude(z)+n*3.45+.13
 box(x,y,z,w*.69,R(6,15),d*.69,0x879391,2,0x424749)
 }else if(r()<.88)wing(x,z-20,30,9,Math.floor(R(3,8)),k)
 if(r()<.65)wing(x+20,z+4,8,31,Math.floor(R(3,10)),k===2?3:k)
 }
 // The old estuary expressway: two decks on a sweeping bend, broken at the north approach.
 function road(t,l=0){
  const a=Math.max(0,Math.min(Math.PI/2,(t-380)/174))
  return [112+174*(1-Math.cos(a))+Math.max(0,t-380-Math.PI*87)+l*Math.cos(a),Math.min(380,t)+(174-l)*Math.sin(a)]
 }
 function strip(t,a,b,y,h,paint){
 const at=(u,l,v)=>{let [x,z]=road(u,l);return [x,v,z]}
 let A=at(t,a,y),B=at(t+4,a,y),C=at(t+4,b,y),D=at(t,b,y)
 quad(A,B,C,D,5,paint)
 if(h){
 const E=at(t,a,y-h),F=at(t+4,a,y-h),G=at(t+4,b,y-h),H=at(t,b,y-h)
 quad(E,F,B,A,5,0x635f55);quad(H,D,C,G,5,0x6a6862);quad(E,H,G,F,5,0x383d3a)
 quad(E,A,D,H,5,0x656458);quad(F,G,C,B,5,0x656458)
 }
 }
 for(let t=140;t<916;t+=4){
 for(let side of [-1,1]){
 if(t<172&&side===1||t>=254&&t<336&&side<0||t>=712&&t<728)continue
 let l=side*4.43,y=54+side*1.72
 strip(t,l-4.24,l+4.24,y,2.1,0x454947)
 for(let b of [l-4.1,l+4.1])strip(t,b-.13,b+.13,y+.85,.85,0xa39a87)
 if(t%12===0)strip(t,l-.09,l+.09,y+.055,0,0xbfb8a0)
 if(t%40===0||t===340&&side<0){
 let [x,z]=road(t,l)
 if(z<518){
 let ok=true
 for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(roof(x+a,z+b)>altitude(z+b)+2||occupied(x+a,z+b,1.3,96))ok=false
 if(!ok||Math.abs(z-308)<28)continue
 block(x,z,2.46,2.46,-1,y-altitude(z))
 }
 let base=z>518?-47:altitude(z)-1
 box(x,base,z,2.46,y-base-4.1,2.46,0x7c7668)
 box(x,y-4.1,z,5.2,2.02,4.4,0x88867b)
 }
 }
 }
 // Tall cable stays on the surviving downstream carriageway.
 for(let x of [112.63,120.23]){
  box(x,55.72,360,.74,37,2.1,0x985e45)
  for(let n=1;n<=10;n++)for(let side of [-1,1]){
   let z=360+side*n*5.9,y=79+n*1.27
   const a=[x,y,360],b=[x,56.44,z],c=[x,56.83,z],d=[x,y+.39,360]
   quad(a,b,c,d,5,0xa7947a);quad(d,c,b,a,5,0xa7947a)
  }
 }
 box(116.43,89,360,7.05,1.46,1.7,0x914e36)
 // The far shore closes the view below the horizon.
 for(let i=0;i<320;i++){
  const point=(j,k)=>{let a=j*Math.PI/160,d=940+155*k+42*Math.sin(a*7)
   return [Math.sin(a)*d,k?105+68*Math.cos(a*5)+23*Math.sin(a*17)+12*Math.cos(a*41):-65,Math.cos(a)*d]}
  quad(point(i+1,0),point(i,0),point(i,1),point(i+1,1),5,0x48564a)
 }
 quad([-1120,-46,1120],[1120,-46,1120],[1120,-46,-1120],[-1120,-46,-1120],5,0x414844)
 for(let {p,uv,rgb,k,ix} of groups.values()){
 let g=new T.BufferGeometry()
 for(let [name,v,l]of [['position',p,3],['uv',uv,2],['color',rgb,3]])g.setAttribute(name,new T.Float32BufferAttribute(v,l))
 g.setIndex(ix);g.computeVertexNormals()
 let m=new T.Mesh(g,mats[k]);m.name='Linchuan / '+k;m.receiveShadow=true;scene.add(m)
 }
}
