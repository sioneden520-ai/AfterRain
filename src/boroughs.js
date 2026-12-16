import {reserved} from './access.js'
import {seed,paper,texture,makeNormalMap} from './core.js'
import {altitude} from './relief.js'

// Repeating 4-bay elevations at 2048x2048 (512x512 px per storey bay) with crisp masonry,
// recessed casings, glimpsed ruined home interiors, hairline glass cracks, and detailed AC/balconies.
function skin(k){
 const S=2048,B=512,c=paper(S),r=seed(523+k);
 const rect=(color,...args)=>{c.fillStyle=color;c.fillRect(...args)};
 const line=(color,w,x0,y0,x1,y1)=>{c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()};
 rect(['#b3a38d','#8d5b49','#556d75','#a4a08f','#7e7b6f'][k],0,0,S,S);

 // High-resolution wall cladding per building archetype (k=0..4)
 if(k===1){
  // Crisp kiln-fired red-brick masonry with recessed mortar joints & tonal brick variation.
  const bCols=['#7d4b3b','#8e5745','#6d4234','#97604c','#754739','#643d32','#865240'];
  rect('#4e473e',0,0,S,S);
  for(let y=0;y<S;y+=16){
   const off=(y/16)%2?21:0;
   for(let x=-42;x<S+42;x+=42){
    const bx=x+off,col=bCols[r()*bCols.length|0];
    rect(col,bx+2,y+2,39,13);
    rect('rgba(245,222,190,.14)',bx+2,y+2,39,2);
    rect('rgba(20,12,8,.28)',bx+2,y+13,39,2);
    if(r()<.08)rect('rgba(36,28,22,.45)',bx+4,y+3,18+r()*18,10); // chipped/darkened brick
   }
  }
 }else if(k===3){
  // 1980s Chinese exterior glazed mosaic ceramic tiles with occasional popped-off tiles exposing cement.
  rect('#67655c',0,0,S,S);
  for(let y=0;y<S;y+=24){
   for(let x=0;x<S;x+=14){
    if(r()<.035){rect('#55534a',x+1,y+1,12,22);continue}
    const v=152+(r()-.5)*22;
    rect(`rgb(${v+6|0},${v+3|0},${v-12|0})`,x+1,y+1,12,22);
    rect('rgba(255,250,235,.15)',x+1,y+1,12,2);
    rect('rgba(25,28,24,.22)',x+1,y+21,12,2);
   }
  }
 }else if(k===0){
  // Weathered plaster/stucco with concrete formwork bands & peeling limewash patches.
  for(let y=0;y<S;y+=64){rect('rgba(36,32,26,.18)',0,y,S,2);rect('rgba(255,248,228,.12)',0,y+2,S,2)}
  for(let p=0;p<85;p++){
   const px=r()*S,py=r()*S,pw=24+r()*92,ph=18+r()*72;
   rect(r()<.5?'rgba(116,104,86,.24)':'rgba(218,208,186,.16)',px,py,pw,ph);
  }
 }else if(k===2){
  // Modernist anodized aluminum curtain-wall spandrel panels & rivet seams.
  for(let y=0;y<S;y+=128){rect('#2d3c40',0,y,S,5);rect('#7b9299',0,y+5,S,2)}
  for(let x=0;x<S;x+=128){rect('#2c3a3e',x,0,4,S);rect('#7c9197',x+4,0,2,S)}
 }else if(k===4){
  // Precast architectural concrete panels with subtle vertical shadow joints.
  for(let x=0;x<S;x+=32){
   rect('rgba(16,20,18,.18)',x,0,3,S);
   rect('rgba(240,234,216,.09)',x+3,0,2,S);
  }
 }

 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
  const x=i*B,y=j*B;
  const w=[346,256,492,432,380][k],h=[274,340,436,214,152][k],u=x+(B-w)/2,v=y+52;
  // Floor slab overhang cornice & shadow line
  rect('#29262278',x,y,B,10);rect('#fff3d444',x,y+10,B,5);
  // Concrete lintel beam above window (brick/plaster styles)
  if(k===1||k===0){
   rect('#8e897b',u-16,v-22,w+32,18);rect('#c5beaa',u-16,v-22,w+32,4);rect('#1d1e1a99',u-14,v-4,w+28,6);
  }
  // Deep recessed window box & outer stone/concrete sill with underside shadow
  rect('#1a211f',u-10,v-10,w+20,h+20);
  rect('#565952',u-6,v-6,w+12,h+12);
  rect('#d2cbb6',u-14,v+h+8,w+28,13);
  rect('#25272195',u-14,v+h+21,w+28,12);
  // Moss creeping along window sill
  for(let m=0;m<10;m++){
   const mx=u+r()*w,mw=12+r()*36;
   rect('rgba(52,72,30,.52)',mx,v+h+4,mw,10);
  }

  // 3 window sash panes with glimpsed ruined home interiors, curtains, blinds & realistic glass cracks!
  const panes=k===2?4:3;
  for(let a=0;a<panes;a++){
   const q=u+a*w/panes,pw=w/panes-6,px=q+4;
   // Aluminum/timber vertical sash mullion with bevel
   rect('#3b3f3c',q,v,6,h);rect('#868a80',q+1,v,2,h);
   // Interior room backdrop (dimly lit ceiling, warm/cool wallpaper, furniture silhouettes)
   const ig=c.createLinearGradient(0,v,0,v+h);
   const warm=r()<.45;
   ig.addColorStop(0,warm?'#2a2822':'#1f282a');
   ig.addColorStop(.55,warm?'#1e211c':'#172022');
   ig.addColorStop(1,'#111615');
   rect(ig,px,v,pw,h);
   // Subtle interior wall/shelf/furniture silhouettes behind the glass
   if(r()<.65){
    rect(warm?'rgba(96,86,66,.26)':'rgba(68,84,86,.24)',px+pw*.1,v+h*.42,pw*.78,h*.54);
    for(let sy=v+h*.52;sy<v+h-12;sy+=24)rect('rgba(20,24,22,.45)',px+pw*.12,sy,pw*.74,4);
   }
   // Curtains or half-drawn Venetian blinds
   const decor=r();
   if(decor<.36){
    // Drawn-aside dusty curtain drape with vertical folds
    const side=r()<.5?0:pw*.58,cw=pw*.42;
    rect('rgba(168,156,130,.36)',px+side,v+4,cw,h-8);
    for(let fx=0;fx<cw;fx+=8)rect('rgba(32,28,22,.22)',px+side+fx,v+4,3,h-8);
   }else if(decor<.68){
    // Half-drawn Venetian blinds (sometimes tilted crooked!)
    const bh=h*(.28+r()*.48);
    for(let by=v+6;by<v+bh;by+=9){rect('rgba(182,174,152,.36)',px+2,by,pw-4,4);rect('rgba(24,28,26,.28)',px+2,by+4,pw-4,2)}
   }

   // Translucent tinted glass reflection overlay vs shattered open pane
   const broken=r()<.24;
   if(!broken){
    const gg=c.createLinearGradient(px,v,px+pw,v+h);
    gg.addColorStop(0,['rgba(116,144,148,.46)','rgba(86,118,124,.44)','rgba(132,148,144,.40)'][r()*3|0]);
    gg.addColorStop(.52,'rgba(44,64,68,.26)');
    gg.addColorStop(1,'rgba(24,34,34,.42)');
    rect(gg,px,v,pw,h);
    // Diagonal sky reflection band
    c.fillStyle='rgba(208,228,232,.14)';
    c.beginPath();c.moveTo(px,v+h*.18);c.lineTo(px+pw,v);c.lineTo(px+pw,v+h*.22);c.lineTo(px,v+h*.42);c.closePath();c.fill();
    // Hairline spiderweb crack on ~30% of intact panes
    if(r()<.30){
     const cx=px+pw*(.25+r()*.5),cy=v+h*(.25+r()*.5);
     for(let s=0;s<6;s++){
      const ang=s*1.04+r()*.6,len=16+r()*Math.min(pw,h)*.65;
      line('rgba(210,228,224,.48)',1.2,cx,cy,cx+Math.cos(ang)*len,cy+Math.sin(ang)*len);
     }
    }
   }else{
    // Shattered open dark pane with crisp translucent pale-teal glass shards clinging to frame edges!
    rect('rgba(10,14,14,.58)',px,v,pw,h);
    c.fillStyle='rgba(148,176,178,.42)';c.strokeStyle='rgba(218,236,232,.62)';c.lineWidth=1.4;
    // Top-left & bottom-right jagged shards
    c.beginPath();c.moveTo(px,v);c.lineTo(px+pw*(.3+r()*.35),v);c.lineTo(px+pw*(.1+r()*.18),v+h*(.22+r()*.2));c.lineTo(px,v+h*(.34+r()*.2));c.closePath();c.fill();c.stroke();
    c.beginPath();c.moveTo(px+pw,v+h);c.lineTo(px+pw*(.45+r()*.3),v+h);c.lineTo(px+pw*(.72+r()*.2),v+h*(.68+r()*.18));c.lineTo(px+pw,v+h*(.55+r()*.25));c.closePath();c.fill();c.stroke();
   }
   // Top lintel shadow inside pane & dusty grime along bottom sill
   const sh=c.createLinearGradient(0,v,0,v+34);sh.addColorStop(0,'rgba(8,12,10,.72)');sh.addColorStop(1,'rgba(8,12,10,0)');
   rect(sh,px,v,pw,34);
   const gr=c.createLinearGradient(0,v+h-44,0,v+h);gr.addColorStop(0,'rgba(52,48,36,0)');gr.addColorStop(1,'rgba(52,48,36,.42)');
   rect(gr,px,v+h-44,pw,44);
  }
  // Horizontal transom bar
  rect('#292d29',u,v+h*.29,w,10);rect('#7b8077',u,v+h*.29+1,w,2);

  // Detailed 2K balcony railing + outdoor AC unit on residential bays (k=0, k=3)
  if(k===0||k===3){
   // Recessed balcony shadow cavity
   rect('#161c1ca8',x+10,y+348,B-20,126);
   // Subtle silhouette of drying pole or potted plant behind railing
   if(r()<.42)rect('rgba(48,68,32,.65)',x+48+r()*120,y+384,38,56);
   // Double-bar wrought-iron railing with vertical pickets & specular edge
   rect('#d0c6ae',x+8,y+316,B-16,10);rect('#5e594d',x+8,y+326,B-16,4);
   rect('#847d6d',x+8,y+444,B-16,58);rect('#3c3932',x+8,y+444,B-16,6);
   for(let a=18;a<B-18;a+=26){
    rect('#3a3e3a',x+a+3,y+324,4,124);
    rect('#a8a38e',x+a,y+324,5,124);
   }
   // Detailed rusted outdoor AC condenser unit (recessed circular fan grille + blades + copper pipes + rust bleed!)
   if(r()<.52){
    const ax=x+336,ay=y+338,aw=144,ah=106;
    rect('#1c1e1cb8',ax+8,ay+10,aw,ah); // drop shadow
    rect('#c4beac',ax,ay,aw,ah);rect('#e0dac6',ax,ay,aw,5);rect('#706c60',ax,ay+ah-5,aw,5);
    rect('#8a8576',ax+96,ay+4,3,ah-8); // service panel seam
    // Recessed circular fan shroud & 3 blades
    const fx=ax+48,fy=ay+53,fr=37;
    c.fillStyle='#242826';c.beginPath();c.arc(fx,fy,fr,0,6.283);c.fill();
    c.fillStyle='#3d4240';
    for(let b=0;b<3;b++){
     const ang=b*2.094+r();c.beginPath();c.moveTo(fx,fy);
     c.arc(fx,fy,fr-5,ang,ang+.72);c.closePath();c.fill();
    }
    // Fine horizontal louver grille bars over fan
    for(let ly=ay+14;ly<ay+ah-14;ly+=6)rect('#9c9888',ax+10,ly,78,2);
    // Side intake louvers & rust drips under mounting brackets
    for(let ly=ay+22;ly<ay+ah-20;ly+=9)rect('#494e4a',ax+106,ly,28,3);
    for(const rx of [ax+18,ax+aw-24]){
     const rg=c.createLinearGradient(0,ay+ah,0,ay+ah+64);
     rg.addColorStop(0,'rgba(116,52,22,.62)');rg.addColorStop(1,'rgba(116,52,22,0)');
     rect(rg,rx-6,ay+ah,14,64);
    }
   }
  }
  // Top eaves ambient occlusion gradient & bay divider pilaster
  const g=c.createLinearGradient(0,y,0,y+136);g.addColorStop(0,'#141b19b2');g.addColorStop(1,'#111a1800');
  rect(g,x,y,B,136);
  if(k!==2){rect('#1b1a1554',x+8,y,14,B);rect('#c2baa4',x,y,10,B)}
 }
 // Rain streaks & fine mineral weathering grain at 2048px
 for(let i=0;i<260;i++){
  const sx=r()*S,sy=r()*S,sw=3+r()*14,sh=30+r()*240;
  const sg=c.createLinearGradient(0,sy,0,sy+sh);
  sg.addColorStop(0,r()<.65?'rgba(24,22,16,.28)':'rgba(92,50,24,.22)');sg.addColorStop(1,'rgba(24,22,16,0)');
  rect(sg,sx,sy,sw,sh);
 }
 for(let i=0;i<90000;i++)rect(r()<.62?'#1d181320':'#e2decb1e',S*r(),S*r(),1+r()*3.5,1+r()**8*44);
 return {map:texture(c,16),norm:makeNormalMap(c,k===1||k===3?1.85:1.35,1024)}
}
export function boroughs(ctx,sites){
 const {scene,T,block,roof,occupied}=ctx,r=seed(735),R=(a,b)=>a+r()*(b-a),ads=ctx.prints
 const borPack=['aged_plaster','moss_brick','patina_metal','ashlar_stone','weathered_concrete'];
 const mats=[0,1,2,3,4].map(k=>{
  const sk=skin(k)
  const uBorPbr={value:ctx.noise},uBorPbrN={value:ctx.noise},uHasBorPbr={value:0};
  if(ctx.assets)ctx.assets.loadPBR(borPack[k],tex=>{
   if(tex.mapTinted){uBorPbr.value=tex.mapTinted;uHasBorPbr.value=1;}
   if(tex.normalMap)uBorPbrN.value=tex.normalMap;
  });
  const m=new T.MeshStandardMaterial({map:sk.map,normalMap:sk.norm,normalScale:new T.Vector2(.72,.72),vertexColors:true,roughness:.82,metalness:.06,envMapIntensity:1.35})
  m.customProgramCacheKey=()=>'boroughSkin2K'
  m.onBeforeCompile=sh=>{
   sh.uniforms.cityNoise={value:ctx.noise}
   sh.uniforms.uBorPbr=uBorPbr;sh.uniforms.uBorPbrN=uBorPbrN;sh.uniforms.uHasBorPbr=uHasBorPbr;
   sh.vertexShader='varying vec3 bPos,bNorm;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbPos=position;bNorm=normal;')
   sh.fragmentShader='varying vec3 bPos,bNorm;uniform sampler2D cityNoise;uniform sampler2D uBorPbr;uniform sampler2D uBorPbrN;uniform float uHasBorPbr;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
    #ifdef USE_MAP
     vec2 cell=floor(vMapUv*4.);
     float h1=fract(sin(dot(cell,vec2(127.1,311.7)))*43758.5453);
     float h2=fract(sin(dot(cell,vec2(269.5,183.3)))*43758.5453);
     vec2 perm=vec2(floor(h1*4.),floor(h2*4.));
     vec2 loc=fract(vMapUv*4.);
     vec2 uPerm=(perm+clamp(loc,.008,.992))*.25;
     vec4 sampledDiffuseColor=textureGrad(map,uPerm,dFdx(vMapUv),dFdy(vMapUv));
     float winShade=.80+.28*fract(h1*17.3);
     sampledDiffuseColor.rgb*=winShade;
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
    if(uHasBorPbr>.5&&length(vViewPosition)<38.){
     vec3 bor2k=texture2D(uBorPbr,bw*.28).rgb;
     diffuseColor.rgb*=mix(vec3(1.),bor2k*1.08,(1.-bGlass)*.64*smoothstep(38.,14.,length(vViewPosition)));
    }
    diffuseColor.rgb*=clamp(1.16-.44*bStreak-.22*bBase+(bGrit.b-.5)*.22,.36,1.34);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.048,.066,.025)*(.65+bGrit.g*.6),bMoss*.78);
   `).replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(mix(roughnessFactor+(bGrit.a-.5)*.16+bMoss*.2-bStreak*.22,.16,bGlass),.14,.97);
   `).replace('#include <normal_fragment_maps>',`
    #ifdef USE_NORMALMAP_TANGENTSPACE
     vec3 bMapN=textureGrad(normalMap,uPerm,dFdx(vMapUv),dFdy(vMapUv)).xyz*2.-1.;
     bMapN.xy*=normalScale*(1.-bGlass*.92);
     if(uHasBorPbr>.5&&length(vViewPosition)<24.){
      vec3 bor2n=texture2D(uBorPbrN,bw*.28).xyz*2.-1.;
      bMapN.xy+=bor2n.xy*.50*(1.-bGlass*.92)*smoothstep(24.,6.,length(vViewPosition));
     }
     normal=normalize(tbn*bMapN);
    #endif
    float bFade=smoothstep(34.,5.,length(vViewPosition));
    normal=normalize(normal+mat3(viewMatrix)*vec3(bGrit.a-.5,bGrit.b-.5,bStain.b-.5)*.055*bFade*(1.-bGlass));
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
 const trimMat=new T.MeshStandardMaterial({map:ctx.mat(0xffffff,'concrete').map,normalMap:ctx.normMaps?.concrete||null,normalScale:new T.Vector2(.75,.75),vertexColors:true,roughness:.85,metalness:.05,envMapIntensity:1.15})
 if(ctx.assets)ctx.assets.bindMaterial(trimMat,'weathered_concrete',{useTinted:true,normalScale:.95,aoIntensity:.72});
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
 // Reusable multi-part 3D residential unit entrance (granite steps, stone surround, recessed vestibule, framed glass double doors, transom, brass handles, intercom & canopy).
 function addEntrance(cx,cy,cz,w,d,dir,paint,entStyle,withCanopy=true){
  const f=cz+dir*d*.5,o=u=>f+dir*u,dw=Math.min(2.64,w-1.4),hw=dw*.5
  if(dw<1.4)return
  // Stepped granite threshold
  box(cx,cy+.01,o(.56),dw+1.02,.16,1.08,0x7d7a70)
  box(cx,cy+.16,o(.34),dw+.64,.16,.64,0x8e8b80)
  // Thick stone portal surround jambs + lintel header
  for(let s of [-1,1])box(cx+s*(hw+.14),cy+.16,o(.19),.28,2.92,.38,0x848075)
  box(cx,cy+2.92,o(.19),dw+.58,.28,.40,0x848075)
  // Dark vestibule back + glazed upper transom bar
  box(cx,cy+.32,o(.06),dw,2.60,.10,0x1a2120)
  box(cx,cy+2.36,o(.12),dw-.04,.52,.08,0x354d52)
  box(cx,cy+2.30,o(.18),dw,.09,.18,0x555852)
  // Twin framed steel-and-glass unit doors + brass vertical pull handles
  const lw=hw-.04
  for(let s of [-1,1]){
   const dx=cx+s*(hw*.5)
   box(dx,cy+.32,o(.14),lw,.64,.10,paint)
   box(dx,cy+.96,o(.14),lw,1.32,.07,0x2b3e42)
   box(dx-s*(lw*.46),cy+.32,o(.16),.09,1.98,.11,0x5a5d56)
   box(dx+s*(lw*.46),cy+.32,o(.16),.09,1.98,.11,0x5a5d56)
   box(dx,cy+.94,o(.16),lw,.08,.11,0x5a5d56)
   box(dx+s*(lw*.32),cy+1.06,o(.23),.045,.42,.06,0xb89652)
  }
  // Wall-mounted intercom keypad + blue unit number plate on right jamb
  box(cx+hw+.40,cy+1.34,o(.14),.20,.30,.08,0x363b39)
  box(cx+hw+.40,cy+2.32,o(.14),.42,.22,.05,0x274c5c)
  if(!withCanopy)return
  if(entStyle===0){
   box(cx,cy+3.14,o(.62),dw+1.22,.22,1.26,0x585244)
   box(cx,cy+3.36,o(.62),dw+1.34,.08,1.34,0x8a8474)
   for(let s of [-1,1])box(cx+s*(hw+.26),cy+2.76,o(.62),.10,.38,1.16,0x6e695e)
  }else if(entStyle===1){
   box(cx,cy+3.18,o(.58),dw+1.42,.26,1.18,paint)
   for(let s of [-1,1]){
    box(cx+s*(hw+.42),cy+.01,o(.86),.28,3.18,.28,0x827d70)
    box(cx+s*(hw+.42),cy+.01,o(.86),.42,.38,.42,0x5a574f)
   }
  }else{
   box(cx,cy+3.08,o(.54),dw+.92,.18,1.06,0x6d4736)
   for(let j=-2;j<=2;j++)box(cx+j*(dw*.25),cy+2.96,o(.56),.08,.12,.98,0x3f3c36)
  }
 }
 function wing(x,z,w,d,n,k,ad=false){
 const y=altitude(z)+.15,h=n*3.45,t=y+h,tone=[0xbeb8ab,0xb2b3a8,0x9ca19b,0xc9c3b2,0xb4a79d,0xbbb3a2,0xa6a79d][r()*7|0],paint=[0x5c584f,0x6e695c,0x454c4b,0x765c4d,0x525e58,0x6b5246][r()*6|0]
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
 // Horizontal concrete stringcourse rain-drip bands every 3 storeys break up vertical slab monotony
 for(let fl=3;fl<n;fl+=3)box(x,y+fl*3.45,z,w+.24,.18,d+.24,0x7d7b71)
 // Multi-part 3D residential unit entrances on BOTH South & North street fronts!
 addEntrance(x,y,z,w,d,1,paint,seedId%3,true)
 if(w>=8&&d>=8)addEntrance(x,y,z,w,d,-1,paint,seedId%3,true)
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
 if(Math.max(Math.abs(x),Math.abs(z))<169||z===308||(z>=196&&x>140)||(z>=196&&x<=-196)||r()<.075)continue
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
  if(z===308||Math.max(Math.abs(x),Math.abs(z))<169||(z>=196&&x>140)||(z>=196&&x<=-196)||Math.abs(x)===364&&z< -280)continue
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
   addEntrance(u,Y,v,w,d,1,paint,num%3,false)
   addEntrance(u,Y,v,w,d,-1,paint,num%3,true)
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
 let m=new T.Mesh(g,mats[k]);m.userData.fixedWorld=true;m.name='Linchuan / '+k;m.receiveShadow=true;scene.add(m)
 }
}
