import {seed,paper,texture,makeNormalMap} from './core.js'
import {faults,altitude,bed,escarpment,groundGLSL} from './relief.js'

// The asphalt terminates at the crests. Broken fill, rock beds, fissures and loose
// debris vary per fault line so every seismic scarp & crossing has its own geological
// and structural identity, with real tangent-space normal relief and world-space weathering.
export function buildFaults(ctx,road){
 const {scene,T}=ctx,r=seed(912430),R=(a,b)=>a+r()*(b-a),PI=Math.PI;
 function add(g,m,shadow=true){
  const o=new T.Mesh(g,m);o.userData.absolute=true;
  o.receiveShadow=true;o.castShadow=shadow;o.matrixAutoUpdate=false;scene.add(o);return o
 }
 const ridgeMat=new T.MeshLambertMaterial({vertexColors:true})
 for(let v=-582;v<582;v+=194)for(let u=-582;u<582;u+=194){
 if(Math.max(Math.abs(u+97),Math.abs(v+97))<415)continue
 const ridge=new T.BufferGeometry(),verts=[],idx=[],colors=[],pts=new Map()
 function ridgePoint(x,z){
  const k=x*2000+z;if(pts.has(k))return pts.get(k)
  const n=verts.length/3,dh=escarpment(z,x),t=R(.68,1.11),c=new T.Color(dh<3?0x67704a:dh>16?0x636257:0x928976)
  verts.push(x,bed(z,x)+dh-(dh<.01?.19:0),z);colors.push(c.r*t,c.g*t,c.b*t);pts.set(k,n);return n
 }
 for(let z=v;z<v+194;z+=2)for(let x=u;x<u+194;x+=2){
  if(Math.max(Math.abs(x+1),Math.abs(z+1))<514)continue
  const i=ridgePoint(x,z),j=ridgePoint(x+2,z),k=ridgePoint(x,z+2),l=ridgePoint(x+2,z+2)
  idx.push(i,k,j,j,k,l)
 }
 ridge.setAttribute('position',new T.Float32BufferAttribute(verts,3));ridge.setAttribute('color',new T.Float32BufferAttribute(colors,3));ridge.setIndex(idx);ridge.computeVertexNormals()
 add(ridge,ridgeMat,false)
 }
 let edge=-1190;
 for(const f of [...faults,{z:735}]){
  const end=f.z-9,y=altitude((end+edge)/2);
  const g=new T.PlaneGeometry(1452,end-edge).rotateX(-PI/2).translate(0,y,(edge+end)/2);
  add(g,road,false);edge=f.z+9
 }
 // High-detail 1024px stratified rock & concrete fracture map + real mipmapped tangent-space normalMap.
 const S=1024,p=paper(S),raw=ctx.noise.image.data,data=p.createImageData(S,S);
 const samp=(x,y,ch)=>raw[4*(((y&511)*512)+(x&511))+ch];
 for(let y=0;y<S;y++){
  for(let x=0;x<S;x++){
   const nx=x>>1,ny=y>>1;
   const r0=samp(nx,ny,0),r1=samp(nx,ny,1),r2=samp(nx,ny,2),r3=samp(nx,ny,3);
   const fine=samp(x*2+31,y*2+67,3)-128,micro=samp(x*3+13,y*3+97,2)-128;
   const m=r0*.30+r1*.44+r2*.26;
   const v0=Math.floor(y+.58*r0+.25*r1+.11*r2);
   const u0=Math.floor(x+.24*r1+.12*r2);
   const hCrack=Math.min(Math.abs(v0%96-7),Math.abs((v0+x*.05)%67-15));
   const vJoint=Math.abs((u0+Math.floor(v0/96)*43)%137-11);
   const crackCut=(hCrack<2.4?72:hCrack<5.5?22:0)+(vJoint<1.9?46:vJoint<4?14:0);
   const a=Math.max(24,Math.min(242,184+(m-120)*.65+(r3-127)*.28+fine*.22+micro*.12-crackCut));
   const k=(y*S+x)*4;
   data.data[k]=a;data.data[k+1]=a*.982;data.data[k+2]=a*.944;data.data[k+3]=255;
  }
 }
 p.putImageData(data,0,0);
 const map=texture(p,16);
 const rockNorm=makeNormalMap(p,2.3,512);
 const fFlatN=new T.DataTexture(new Uint8Array([128,128,255,255]),1,1);fFlatN.needsUpdate=true;
 const fPbr={uFPave:{value:ctx.noise},uFPaveN:{value:fFlatN},uHasFPave:{value:0}};
 if(ctx.assets)ctx.assets.loadPBR('wet_stone_floor',tex=>{if(tex.map){fPbr.uFPave.value=tex.map;fPbr.uHasFPave.value=1;}if(tex.normalMap)fPbr.uFPaveN.value=tex.normalMap;});
 const rock=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,metalness:.03,map,normalMap:rockNorm,normalScale:new T.Vector2(1.05,1.05),side:T.DoubleSide});
 rock.customProgramCacheKey=()=>'faultRockPBRv2';
 rock.onBeforeCompile=sh=>{
  Object.assign(sh.uniforms,{fNoise:{value:ctx.noise}},fPbr);
  sh.vertexShader='varying vec3 fPos,fNrm;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfPos=position;fNrm=normal;');
  sh.fragmentShader='varying vec3 fPos,fNrm;uniform sampler2D fNoise,uFPave,uFPaveN;uniform float uHasFPave;\n'+groundGLSL+'\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 fn=normalize(fNrm);
   float fUp=smoothstep(.42,.86,fn.y);
   vec2 fuv=vec2(fPos.x+fPos.z*.65,fPos.y*.85);
   vec4 fA=texture2D(fNoise,fuv*vec2(.048,.075));
   vec4 fB=texture2D(fNoise,fuv*.24);
   vec4 fC=texture2D(fNoise,fPos.xz*.36);
   vec4 fDrip=texture2D(fNoise,vec2(fPos.x+fPos.z*.3,fPos.y)*vec2(.32,.025));
   float fRem=max(0.,9.-faultDist(fPos.z));
   float fApron=(1.-smoothstep(0.,4.2,fRem+(fA.r-.5)*2.1+(fB.g-.5)*1.1))*fUp;
   float fMoss=smoothstep(.50,.78,fA.g*.42+fB.r*.32+fUp*.34)*(1.-smoothstep(.75,.95,abs(fn.z))*.35);
   float fSeep=smoothstep(.48,.82,fDrip.b*.55+fA.r*.45)*(1.-fUp);
   vec3 fMossCol=mix(vec3(.048,.066,.024),vec3(.138,.162,.056),fB.g)*(.72+.48*fC.b);
   diffuseColor.rgb*=clamp(1.06-.34*fSeep+(fB.b-.5)*.26,.36,1.26);
   diffuseColor.rgb=mix(diffuseColor.rgb,fMossCol,fMoss*.54);
   if(uHasFPave>.5&&fUp>.25){
    vec3 f2k=texture2D(uFPave,fPos.xz*.28).rgb;
    vec3 fBlend=mix(vec3(.135,.132,.112),fMossCol,.42+.28*fB.g)*(.74+.42*fC.b);
    fBlend=mix(fBlend,f2k*vec3(.52,.56,.44),.48);
    diffuseColor.rgb=mix(diffuseColor.rgb,fBlend,max(fApron*.86,fUp*.28));
   }
  `).replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+fMoss*.14-fSeep*.36-fApron*.14,.28,.96);
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   if(uHasFPave>.5&&fUp>.25&&length(vViewPosition)<45.){
    vec3 f2n=texture2D(uFPaveN,fPos.xz*.28).xyz*2.-1.;
    float fNFade=smoothstep(45.,8.,length(vViewPosition))*fUp;
    normal=normalize(normal+mat3(viewMatrix)*vec3(f2n.x,0.,f2n.y)*.42*fNFade);
   }
  `);
 };
 const steel=new T.MeshStandardMaterial({vertexColors:true,roughness:.76,metalness:.36,map:ctx.mat(0xffffff,'rust').map,normalMap:ctx.normMaps?.rust||null,normalScale:new T.Vector2(1.3,1.3),side:T.DoubleSide});
 const tone=new T.Color(),up=new T.Vector3(0,1,0);
 // 9 distinct fault-zone strata palettes so north hills, downtown cuts, riverside cliffs and southern scarps all look different!
 const palettes=[
  // 0 (-448): Northern slate & cool dark granite
  [0x62686c,0x575d61,0x51575b,0x6a6e70,0x666b6d,0x2e3236,0x5e6265,0x858a88,0x4c5154,0x737876,0x494d4f,0x282b2e,0x3a3e40,0x6e726d,0x676b66,0x5b5f5c],
  // 1 (-336): Red-clay & shattered kiln-brick terrace
  [0x7b6a5d,0x835c4a,0x735243,0x786d63,0x7e6d5e,0x3b312d,0x896452,0xab8c74,0x6d4a3c,0x916e59,0x61463a,0x362823,0x483830,0x8c7662,0x7d6c5d,0x6b5f55],
  // 2 (-280): Pale limestone & buff concrete retaining cut
  [0x8d887b,0x837e72,0x7a766b,0x948f82,0x8c877a,0x44423c,0x9b927f,0xb8ae97,0x787162,0xa29884,0x6d6759,0x3d3a33,0x524e45,0x9d947f,0x8c887c,0x77746a],
  // 3 (-168): Downtown subway-wall poured concrete shear
  [0x727470,0x696b67,0x61635f,0x777874,0x70726e,0x303335,0x6b6c68,0x8b8b84,0x585a57,0x7a7b75,0x505350,0x2b2d2e,0x3d3f3d,0x767770,0x6d6f6a,0x5f615d],
  // 4 (-112): Mossy sandstone & ochre earth cut
  [0x79745f,0x6d6c56,0x666651,0x7e7964,0x76745e,0x36362c,0x847a5e,0xa89b78,0x69614a,0x8f8465,0x5d5744,0x333025,0x454234,0x897f62,0x7a7763,0x656455],
  // 5 (56): Mid-city dark asphalt & gravel bedding
  [0x5e6062,0x595a58,0x535452,0x656665,0x606260,0x2a2c2f,0x6d6960,0x948c7a,0x5a554c,0x7b7568,0x524d45,0x292724,0x393733,0x7a7467,0x6e6c63,0x5d5d58],
  // 6 (168): Riverside warm sandstone & brick rubble embankment
  [0x807464,0x766858,0x6e6355,0x847868,0x7c7162,0x3a3530,0x8d7963,0xb09b80,0x715e4d,0x96826b,0x655547,0x372f29,0x4a4037,0x917f6a,0x817565,0x6d6559],
  // 7 (224): River-silt dark shale & mossy cobble bank
  [0x5c625c,0x535954,0x4c524d,0x616760,0x585f59,0x272d2b,0x5a6158,0x7c8274,0x495047,0x686f64,0x434942,0x232824,0x343a34,0x676d61,0x5d635b,0x4f554e],
  // 8 (448): Southern oxidized iron-slag & dark basalt scarp
  [0x655d57,0x5d524c,0x564c47,0x6b615b,0x635954,0x2d2827,0x775b4c,0x967560,0x5c463b,0x816453,0x544138,0x2c221e,0x3e322c,0x7a6050,0x6c5e55,0x5b524c]
 ];
 const cube=new T.BoxGeometry().toNonIndexed(),grit=new T.DodecahedronGeometry(1,0),tube=new T.CylinderGeometry(1,1,1,7,1,true).toNonIndexed();
 // Irregular angular rock slab geometry (replaces monotonous identical dodecahedron bumps).
 const slabGeo=new T.BoxGeometry(1,1,1,2,2,2).toNonIndexed();
 {
  const sp=slabGeo.attributes.position;
  for(let i=0;i<sp.count;i++){
   const sx=sp.getX(i),sy=sp.getY(i),sz=sp.getZ(i);
   sp.setXYZ(i,sx*(1+.16*Math.sin(sy*5+sz*7)),sy*(1+.14*Math.cos(sx*6-sz*4)),sz*(1+.18*Math.sin(sx*5+sy*4)));
  }
 }
 const q=new T.Quaternion(),m=new T.Matrix4(),point=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),sc=new T.Vector3();
 function batch(){return {p:[],uv:[],rgb:[]}}
 function emit(g){
  if(!g.p.length)return;
  const geo=new T.BufferGeometry();
  for(let [n,v,s] of [['position',g.p,3],['color',g.rgb,3],['uv',g.uv,2]])geo.setAttribute(n,new T.Float32BufferAttribute(v,s));
  geo.computeVertexNormals();add(geo,g.metal?steel:rock)
 }
 function detail(g,geo,X,Y,Z,sx,sy,sz,color){
  m.compose(a.set(X,Y,Z),q,sc.set(sx,sy,sz));
  let pos=geo.attributes.position;const col=tone.set(color).multiplyScalar(R(.76,1.14));
  for(let j=0;j<pos.count;j++){
   point.fromBufferAttribute(pos,j).applyMatrix4(m);
   const {x,y,z}=point;
   g.p.push(x,y,z);g.rgb.push(col.r,col.g,col.b);g.uv.push((x+z*.51)*.52,(y+z*.76)*.48)
  }
 }
 function pipe(g,x,y,z,X,Y,Z,d,color){
  b.set(X-x,Y-y,Z-z);let len=b.length();if(len<.01)return;
  q.setFromUnitVectors(up,b.normalize());
  detail(g,tube,(x+X)/2,(y+Y)/2,(z+Z)/2,d,len,d,color)
 }
 function turn(yaw,pitch,roll){q.setFromEuler(new T.Euler(pitch,yaw,roll,'YXZ'))}

 for(let fi=0;fi<faults.length;fi++){
  const f=faults[fi],beds=palettes[fi%palettes.length],dir=f.dir;
  const at=(c,j)=>[c.x,c.row[j][1],f.z+dir*c.row[j][0]];
  const rampCols=[beds[0],beds[6],beds[7],beds[9],beds[13]];
  for(let start=0;start<f.lines.length-1;start+=66){
   const g=batch(),metal=batch();metal.metal=true;
   const near=Math.abs(f.z)<=240&&Math.abs(start-726)<360;
   function triangle(A,B,C,col,v,shade){
    tone.set(col).multiplyScalar(shade);
    for(const pt of (dir>0?[A,B,C]:[A,C,B])){
     let [x,y,z]=pt;
     g.p.push(x,y,z);g.rgb.push(tone.r,tone.g,tone.b);
     g.uv.push((x+.27*z)*.34,(y+z*(v?.13:.84))*.38)
    }
   }
   for(let j=start;j<Math.min(start+66,f.lines.length-1);j++){
    const L=f.lines[j],H=f.lines[j+1],x=L.x;
    const c=(L.u+H.u)*.5;
    for(let k=0;k<16;k++){
     const A=at(L,k),B=at(H,k),C=at(L,k+1),D=at(H,k+1);
     let strata=k>=5&&k<13;
     // Wave-shifted strata index per fault so bands undulate organically instead of straight stripes
     const shift=(k>=6&&k<12)?Math.round(Math.sin(x*.045+fi*1.7)*.9):0;
     const bk=Math.max(0,Math.min(15,k+shift));
     const color=c>.52?beds[bk]:rampCols[(k+j*3+fi)%5];
     let v=R(.80,1.14)*(1+.09*Math.sin(x*.63+k+fi));
     if(c<.67&&(k===5||k===11))v*=.62;
     triangle(A,C,D,color,strata,v);triangle(A,D,B,color,strata,v*R(.89,1.11));
     if(k===5||k===11||k===2&&r()<.36){
      let s=R(.045,.275),u=[A[0],A[1]+.008,A[2]],v0=[B[0],B[1]+.008,B[2]];
      let pt=[A[0],A[1]+(C[1]-A[1])*s+.009,A[2]+(C[2]-A[2])*s*1.03];
      triangle(u,pt,v0,0x272623,false,.61)
     }
    }
    if(Math.abs(x)>520)continue;
    // Upper lip broken road slabs & rebar overhangs (varied per fault & section)
    if(c>.77&&r()<(near?.78:.36)){
     const [u,h,v]=at(L,5);
     const overhang=R(.42,1.35);
     turn(R(-.26,.26),dir*R(-.28,.16),R(-.16,.16));
     detail(g,r()<.55?cube:slabGeo,u+.38,h-.16,v+dir*overhang*.22,.78+r()*1.1,R(.16,.34),overhang,beds[0]);
     if(r()<.36)for(let l=0;l<(near?4:2);l++){
      let fx=u+.1+l*.21,fy=h-R(.14,.43),fz=v+dir*R(.85,1.72);
      const y2=fy-R(.13,.72);
      pipe(metal,fx,fy,v-dir*.3,fx+.09,y2,fz,.018,0x8f4c32);
      pipe(metal,fx+.09,y2,fz,fx+R(-.2,.3),y2-R(.12,.77),fz+dir*.21,.016,0x6e3d2b)
     }
    }
    // 5 diverse mid-cliff architectural & geological features (replaces repeating identical boulders & orange pipes!)
    if(c>.84&&((j+fi*7)%9===2)){
     const feat=(fi*3+Math.floor(j/9))%5;
     const [u,ym,v]=at(L,9);
     const [uTop,yTop,vTop]=at(L,6);
     const [uBot,yBot,vBot]=at(L,12);
     if(feat===0){
      // Ruptured concrete retaining-wall buttress pilaster embedded in the scarp
      const bh=Math.max(1.8,(yTop-yBot)*R(.55,.88));
      turn(R(-.12,.12),dir*R(-.14,.04),R(-.08,.08));
      detail(g,cube,u,yBot+bh*.48,v+dir*.18,R(.58,1.15),bh,R(.48,.92),beds[7]);
      detail(g,cube,u,yBot+bh*.96,v+dir*.22,R(.72,1.28),.22,R(.62,1.02),beds[3]);
      if(r()<.65)pipe(metal,u-.2,yBot+bh,v,u-.15,yBot+bh+R(.4,.9),v+dir*.4,.024,0x7d452f);
     }else if(feat===1){
      // Sheared concrete storm-drain box culvert with recessed dark mouth & collar
      const cw=R(.95,1.55),ch=R(.72,1.15),cy=ym+R(-.4,.7);
      turn(R(-.08,.08),dir*R(-.06,.06),0);
      detail(g,cube,u,cy,v+dir*.32,cw,ch,.95,beds[3]);
      detail(g,cube,u,cy,v+dir*.72,cw*.72,ch*.66,.22,0x1d1f1d);
      detail(g,cube,u,cy+ch*.52,v+dir*.38,cw+.18,.14,1.04,beds[7]);
     }else if(feat===2){
      // Twin corroded utility pipes / storm outfall with rusted flange rings (varied colors & diameters)
      const py=yTop-f.drop*R(.24,.52),pz=v+dir*R(1.1,2.05);
      const pCol=[0x7d5846,0x4f6360,0x6e5441,0x8d5239][fi%4],rad=R(.11,.22);
      pipe(metal,u,py+.18,v-dir*.65,u+.18,py,pz,rad,pCol);
      pipe(metal,u+.16,py+.02,pz-dir*.16,u+.18,py,pz,rad*1.22,0x9e744e);
      pipe(metal,u+.18,py,pz,u+.36,py-.42,pz+dir*.38,rad*.94,pCol);
      pipe(g,u+.18,py,pz,u+.36,py-.42,pz+dir*.38,rad*.82,0x1e1a17);
      if(r()<.55)pipe(metal,u+.48,py-.22,v-dir*.5,u+.56,py-.30,pz-dir*.35,rad*.58,0x555b56);
     }else if(feat===3){
      // Multi-part angular stratified rock & fractured masonry ledge (never a single geometric dodecahedron)
      for(let s=0;s<3;s++){
       turn(R(-.6,.6),R(-.35,.35),R(-.4,.4));
       detail(g,slabGeo,u+R(-.9,.9),ym+R(-.7,.7),v+dir*R(-.15,.45),R(.75,1.85),R(.35,.95),R(.42,1.05),beds[(7+s*2)%16]);
      }
     }else{
      // Steel I-beam shoring / timber cribbing remnant pinned against the slope
      const shH=Math.min(f.drop*.75,R(2.2,4.4));
      turn(R(-.15,.15),dir*R(.12,.34),R(-.12,.12));
      detail(metal,cube,u,yBot+shH*.5,v+dir*.34,.18,shH,.24,0x6c4330);
      detail(g,cube,u+.65,yBot+shH*.35,v+dir*.26,1.4,.28,.22,beds[9]);
      detail(g,cube,u+.65,yBot+shH*.65,v+dir*.20,1.3,.26,.22,beds[8]);
     }
    }
    // Varied crossing-edge markers (timber curb / rusted guard plate strictly on steep flanks, never blocking ramp center!)
    if(c>.44&&c<.62&&j%3===0){
     const [u,h,v]=at(L,8);
     turn(R(-.3,.3),dir*R(-.2,.2),R(-.2,.2));
     if(fi%3===0)detail(g,cube,u,h+.08,v,R(.65,1.25),.16,R(.24,.38),0x6b5642);
     else if(fi%3===1)detail(metal,cube,u,h+.06,v,R(.7,1.3),.07,R(.45,.75),0x7c513a);
     else detail(g,slabGeo,u,h+.12,v,R(.5,.95),.28,R(.4,.7),beds[7]);
    }
    // Scattered talus & fractured debris along the cliff foot and ramp margins
    const count=c>.64?(near?5:3):near?3:1;
    for(let l=0;l<count;l++){
     const u=x+r(),d=c>.64?L.row[13][0]+R(.02,3.8):R(-7,7),v=f.z+dir*d;
     let s=c>.64?.06+r()**3*.48:R(.04,.17);
     let h=altitude(v,u);if(Math.abs(h-altitude(v+.22,u))>.64)continue;
     turn(r()*PI,R(-.33,.33),R(-.42,.42));
     detail(g,l%3===0?slabGeo:l%3===1?cube:grit,u,h+.047*s,v,s*1.45,s*.55,s*.96,rampCols[(l+fi)%rampCols.length])
    }
   }
   emit(g);emit(metal)
  }
 }
}
