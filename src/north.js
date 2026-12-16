// North exchange district. Each plot uses an independent, reproducible fracture field.
import {seed as makeSeed,makeNormalMap} from './core.js';
export function north(ctx){
  const {T,scene,box,rod,block,wild,sign}=ctx;
  let state=328137;
  const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
  const PI=Math.PI,TAU=PI*2,{cos,sin,abs,min,max,floor,hypot}=Math;
  const slab=ctx.mat(0x9a9689,'concrete'),dust=ctx.mat(0x68665b,'concrete'),marble=ctx.mat(0xbcb9a6,'concrete');
  const steel=ctx.mat(0x524c45,'rust'),copper=ctx.mat(0x966d48,'rust'),jade=ctx.mat(0x54746c,'rust'),iron=ctx.mat(0x373a38,'rust');

  // Window modules, opaque shards, lobby fronts and exposed concrete share a single sheet.
  const sheet=document.createElement('canvas'),S=384;
  sheet.width=S*4;sheet.height=S*6;
  const a=sheet.getContext('2d');
  function rect(c,x,y,w,h){a.fillStyle=c;a.fillRect(x,y,w,h)}
  function poly(c,points,line=0){
    a.beginPath();points.forEach(([x,y],i)=>i?a.lineTo(x,y):a.moveTo(x,y));
    if(line){a.lineWidth=line;a.strokeStyle=c;a.stroke()}else{a.fillStyle=c;a.fill()}
  }
  for(let id=0;id<16;id++){
    a.save();a.translate(id%4*S,(id>>2)*S);a.beginPath();a.rect(0,0,S,S);a.clip();
    const stone=id>=12,shop=id>=8&&!stone;
    let g=a.createLinearGradient(0,0,0,S);
    g.addColorStop(0,stone?'#968f81':'#191f22');
    g.addColorStop(.24,stone?'#d9d3c7':shop?'#535348':'#69777b');
    g.addColorStop(1,stone?'#eee8d8':'#2c3435');
    rect(g,0,0,S,S);
    if(!stone){
      let panels=shop?4:2+id%3;
      for(let j=0;j<panels;j++){
        const w=S/panels,x=j*w;
        rect('#161818',x,60,w,307);
        // Unlit interiors behind reflections. The exposed ceiling grid continues past the mullion.
        poly('#525250',[[x,58],[x+w,58],[x+w,88],[x,110]]);
        rect('#403e35',x+w*.69,96,w*.12,223);
        for(let l=0;l<9;l++)rect(l%3?'#2f312b':'#242625',x+rand()*w,202+rand()*120,rand()*13,rand()*41);
        const intact=rand()>(id<4?.36:.75);
        if(intact){
          let glass=a.createLinearGradient(0,63,0,363);
          glass.addColorStop(0,'#a8b8ba');glass.addColorStop(.7,shop?'#444b4c':'#657578');glass.addColorStop(1,'#51534e');
          a.globalAlpha=.6+.35*rand();rect(glass,x,61,w,305);a.globalAlpha=1;
          if(rand()<.43)for(let k=63,h=rand()*200+72;k<h;k+=5)rect('#aba99c4a',x,k,w,3);
          poly('#d4e6e821',[[x,231],[x+w,145],[x+w,175],[x,264]]);
          if(rand()<.65){
            let hit=[x+rand()*w,89+rand()*200];
            for(let k=0;k<8;k++){
              const end=[x+rand()*w,rand()*280+68];
              poly('#d3ded886',[hit,[(hit[0]+end[0])*.5+rand()*9,(hit[1]+end[1])*.5-5],end],.85)
            }
          }
        }else{
          for(let k=0;k<12;k++){
            const l=x+k*w/12,y=k%3?61:362;
            poly(k%2?'#687a7b':'#98aaaa',[[l,y],[l+w*.09,y],[l+w*(rand()-.25)*.37,y+(y===61?1:-1)*rand()**2*125]]);
          }
        }
        rect('#232c2e',x,52,9,325);rect('#9b9e8e',x,54,2,311);
        if(shop){rect('#938d7b',x+9,206,3,68);rect('#6f6b5d',x+6,202,9,4)}
      }
      if(id===1||id===5)for(let k=0;k<4;k++)rect('#94896f',0,8+k*11,S,4);
      if(id===3||id===7){rect('#aba596',0,264,S,112);rect('#4e4b46',0,253,S,13);rect('#78786b',0,257,S,3)}
      if(shop){
        rect(['#3f514f','#785046','#786d5e','#33434b'][id-8],0,0,S,59);
        a.fillStyle='#cec5a7';a.font='bold 31px "Microsoft YaHei",sans-serif';a.textAlign='center';
        a.fillText(['萍  岛    •    ISLE','香 草 集   herbier','D E P T .   03','东 陆  ｜  EAST'][id-8],192,40);
      }
      rect('#212725',0,52,S,8);rect('#4e514b',0,363,S,20);rect('#88897c',0,362,S,3);
    }else{
      if(id===12||id===14){
        for(let x=0;x<S;x+=96){
          rect('#383e3c',x,0,3,S);rect('#f8ebd8',x+3,0,2,S);
          for(let y=37;y<S;y+=143){rect('#7f7b71',x+18,y,5,5);rect('#7f7b71',x+74,y,5,5)}
        }
      }
      if(id===13){rect('#3d413d',0,0,S,S);for(let y=8;y<S;y+=15)rect('#989687',0,y,S,8)}
      if(id===14){rect('#3f4544',0,78,S,113);for(let x=0;x<S;x+=64){rect('#676b64',x+2,84,59,101);rect('#363c38',x,111,62,4)}}
      for(let i=0;i<6;i++){
        let x=rand()*S,y=rand()*S,pts=[[x,y]];
        for(let j=0;j<14;j++)pts.push([x+=rand()*26-15,y+=rand()*20]);
        poly('#494339bb',pts,1.3);
      }
    }
    for(let i=0;i<740;i++){
      const y=rand()**4*S;
      rect(rand()<.76?'#211d131f':'#eae8d218',rand()*S,y,rand()**3*6+.35,rand()**4*175+1);
    }
    a.restore();
  }

  // Fine detail on the walkable storeys: post office, conference room, eatery, bag shop.
  for(let id=16;id<24;id++){
    a.save();a.translate(id%4*S,(id>>2)*S);a.beginPath();a.rect(0,0,S,S);a.clip();
    rect(['#685648','#344038','#a59c7c','#584438','#c9bea0','#162124','#6a4730','#424b45'][id-16],0,0,S,S);
    if(id===16){
      for(let j=0;j<7;j++)for(let k=0;k<8;k++){
        const x=k*48,y=j*54;
        rect('#2b2820',x,y,46,52);rect(rand()<.4?'#73594a':'#695448',x+2,y+2,43,47);
        rect('#3d3128',x+6,y+11,31,5);rect('#b3aa8e',x+7,y+24,22,10);rect('#363632',x+35,y+24,5,8)
      }
    }else if(id===17){
      for(let j=0;j<5;j++){
        rect('#191c18',0,j*77+69,384,13);
        for(let x=0;x<360;x+=15){
          const h=35+rand()*35;
          if(rand()<.19)continue;
          rect(['#776659','#a79c83','#525955','#777e76','#64403c'][floor(rand()*5)],x,70+j*77-h,14,h);
          rect('#a99c83',x+4,74+j*77-h,6,16);rect('#393732',x+4,j*77+56,6,6)
        }
      }
    }else if(id===18){
      rect('#211e1a',13,17,358,350);rect('#d7cb9e',24,25,336,324);
      a.fillStyle='#594336';a.font='bold 34px "Microsoft YaHei"';a.fillText('今日供应',44,88);
      a.font='19px "Microsoft YaHei"';
      ['05   芋儿小排饭          ¥28','13   紫苏牛肉饭          ¥25','27   豆乳冰茶               ¥8','29   冻柠水                   ¥6'].forEach((t,i)=>a.fillText(t,46,145+i*46));
    }else if(id===19||id===23){
      for(let i=0;i<500;i++)rect(rand()<.5?'#1318151c':'#d6bd8b10',rand()*S,rand()*S,rand()*72,1+rand()*3);
    }else if(id===20){
      rect('#8c5445',254,28,95,88);rect('#6f7460',265,34,73,71);
      a.lineWidth=7;a.strokeStyle='#604b43';a.beginPath();a.arc(270,120,66,0,TAU);a.stroke();
      for(let i=0;i<13;i++)rect('#645948',34,i*17+138,rand()*258+50,4);
    }else if(id===21){
      rect('#728686',0,0,S,37);rect('#263534',0,332,S,52);
      poly('#7990955c',[[0,231],[384,43],[384,102],[0,315]]);
      for(let i=0;i<8;i++)poly('#7d8780',[[105,220],[105+rand()*130-54,203-rand()*64],[rand()*308,rand()*345]],2);
    }else if(id===22){
      for(let x of [25,274]){rect('#4d3323',x,0,41,S);rect('#ab8757',x,288,41,38)}
      rect('#cab591',64,47,105,73);rect('#8d7a5a',72,58,87,9)
    }
    for(let i=0;i<1100;i++)rect(rand()<.6?'#15171640':'#ece5cc2b',rand()*S,rand()*S,rand()*4+.5,1+rand()**3*37);
    a.restore()
  }
  const atlas=new T.CanvasTexture(sheet);atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=16;
  const atlasNorm=makeNormalMap(sheet,1.65,1024);
  const skin=new T.MeshStandardMaterial({map:atlas,normalMap:atlasNorm,normalScale:new T.Vector2(.68,.68),vertexColors:true,side:T.DoubleSide,roughness:.84,metalness:.06});
  skin.customProgramCacheKey=()=> 'northWeatheredPBR';
  skin.onBeforeCompile=shader=>{
    shader.uniforms.decayMap={value:ctx.noise};
    shader.vertexShader='varying vec3 cityPos,cityNorm;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncityPos=position;cityNorm=normal;');
    shader.fragmentShader='varying vec3 cityPos,cityNorm;uniform sampler2D decayMap;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 wp=cityPos;
      float nHoriz=smoothstep(.45,.82,abs(normalize(cityNorm).y));
      vec2 uvDrip=mix(vec2(wp.x+wp.z*.86,wp.y+wp.z*.07),wp.xz,nHoriz);
      vec4 age=texture2D(decayMap,uvDrip*vec2(.34,mix(.019,.34,nHoriz)));
      vec4 silt=texture2D(decayMap,mix(vec2(wp.x-wp.z*.79,wp.y+wp.z*.36),wp.xz,nHoriz)*.084);
      vec4 spore=texture2D(decayMap,uvDrip*.198);
      float stain=smoothstep(.36,.74,age.r*.29+age.g*.26+age.b*.15+silt.r*.3)*(1.-nHoriz*.65);
      float fern=smoothstep(.52,.70,silt.g*.28+silt.r*.28+spore.g*.21+spore.b*.17+age.b*.09+nHoriz*.14);
      vec2 paneCell=floor(vec2((wp.x+wp.z)*.24,wp.y*.27));
      float paneVar=fract(sin(dot(paneCell,vec2(127.1,311.7)))*43758.5453);
      float northGlass=step(.667,vMapUv.y)*clamp((diffuseColor.b-.025)*6.,0.,1.)*(1.-fern);
      diffuseColor.rgb*=mix(.82,1.15,paneVar)*max(.26,1.22-stain*.82+(spore.b-.5)*.46+(spore.a-.5)*.28);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.048,.066,.022)*(.45+spore.r*.9),fern*.88);
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(mix(roughnessFactor+(spore.a-.5)*.16+fern*.18-stain*.18,.24+.46*stain+.2*fern,northGlass),.14,.97);
    `).replace('#include <opaque_fragment>',`
      if(northGlass>.05){
        vec3 n=normalize(normal+vec3((age.b-.5)*.043,(silt.b-.5)*.048,0.));
        vec3 ray=reflect(-normalize(vViewPosition),n)*mat3(viewMatrix);
        float fresnel=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
        float skyline=texture2D(decayMap,ray.xz*.54).g;
        float crest=smoothstep(.01,.37,ray.y+.38*skyline-.235);
        float salt=smoothstep(.35,.8,.42*stain+.28*spore.r+.30*silt.g);
        outgoingLight=mix(outgoingLight,outgoingLight*.59+vec3(.078,.062,.032),northGlass*salt);
        outgoingLight+=vec3(.54,.71,.76)*(.014+crest*(.082+fresnel*.42))*northGlass*(1.-salt*.85);
      }
      #include <opaque_fragment>
    `);
  };

  let X,Z,p,nUV,co,idx;
  const palette=new Map();
  function quad(A,B,C,D,tile=15,tint=0xffffff,brightness=1){
    const u=(tile%4+.007)*.25,v=1-((tile>>2)+.007)/6,w=.2465,h=.986/6;
    let c=palette.get(tint);if(!c){c=new T.Color(tint);palette.set(tint,c)}
    const i=p.length/3,tri=!D;
    for(const P of tri?[A,B,C]:[A,B,C,D]){
      p.push(P[0]+X,P[1],P[2]+Z);co.push(brightness*c.r,brightness*c.g,brightness*c.b);
    }
    nUV.push(u,v-h,u+w,v-h,u+w,v);idx.push(i,i+1,i+2);
    if(!tri){nUV.push(u,v);idx.push(i,i+2,i+3)}
  }
  const P=(x,y,z)=>[x,y,z],lift=(v,h)=>[v[0],v[1]+h,v[2]],lerp=(a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t);
  const B=(x,y,z,w,h,d,m,r=0,rx=0,rz=0)=>box(X+x,y,Z+z,w,h,d,m,r,rx,rz);
  const R=(u,v,r,m,j=6,r2=r)=>rod(X+u[0],u[1],Z+u[2],X+v[0],v[1],Z+v[2],r,m,j,r2);
  const C=(x,z,w,d,r=0,y1=4.8)=>block(X+x,Z+z,w,d,.16,y1,r);
  const pole=(q,y,r,m)=>{R(P(q[0],.16,q[2]),lift(q,y-q[1]),r,m,8);C(q[0],q[2],r*2,r*2)};
  const cling=(q,l,w,ry)=>wild.vine(X+q[0],q[1],Z+q[2],l,w,ry);
  const angle=(a,b)=>-Math.atan2(b[2]-a[2],b[0]-a[0]);
  const span=(a,b)=>hypot(a[0]-b[0],a[2]-b[2]);
  const round=(r,t,y)=>[sin(t)*r,y,cos(t)*r];
  function edge(A,B,H,tile,tint=0xffffff,brightness=1){quad(A,B,lift(B,H),lift(A,H),tile,tint,brightness)}
  function deepBay(a,b,h,tile,tint=0xffffff,brightness=1){
    const ang=angle(a,b),w=span(a,b),sinA=sin(ang),cosA=cos(ang)
    const at=(u,d,y)=>[a[0]+u*cosA+d*sinA,a[1]+y,a[2]-u*sinA+d*cosA]
    function part(u,y,d,W,H,D,m){const q=at(u,d,y);B(q[0],q[1],q[2],W,H,D,m,ang)}
    const ad=at(0,-.268,0),bd=at(w,-.268,0)
    edge(a,b,h,tile,tint,brightness);edge(bd,ad,h,13,0xaaa79c,.63)
    edge(ad,a,h,15,0x79746a);edge(b,bd,h,15,0x79746a)
    quad(lift(a,h),lift(b,h),lift(bd,h),lift(ad,h),15)
    for(let u of [.071,w-.071])part(u,h*.5,-.106,.132,h,.46,steel)
    part(w*.5,.271,-.083,w,.54,.546,slab)
    part(w*.5,h-.157,-.15,w,.309,.59,dust)
    for(let d of [.046,-.332]){
     part(w*.5,h*.72,d,w,.099,.149,steel)
     part(w*.5,h*.5,d,.069,h,.143,steel)
     for(let u of [w*.5-.129,w*.5+.129]){part(u,1.27,d+(d>0?.159:-.159),.034,.612,.048,copper)
      for(let y of [1.01,1.52])part(u,y,d+(d>0?.08:-.08),.035,.037,.16,copper)}
    }
  }
  function fallen(x,z,w,d,h,ry,metal=false){
    B(x,.12+h*.36,z,w,h,d,metal?steel:slab,ry,rand()*.33-.16,rand()*.46-.23);
    if(h>.41)C(x,z,w*.94,d*.94,ry,h+1);
    if(rand()<.52)for(let i=0;i<4;i++){
      let d1=(rand()-.5)*d*.8,dx=cos(ry)*w*.36+sin(ry)*d1,dz=cos(ry)*d1-sin(ry)*w*.36;
      R(P(x+dx,h*.64,z+dz),P(x+dx+cos(ry)*.9,h*.88+rand()*.59,z+dz-sin(ry)*.9),.022,steel,4)
    }
  }
  function wreck(x,z,r){
    fallen(x,z,2.4*r,1.4*r,r*.91,rand()*PI);
    for(let j=0;j<13;j++){
      const t=rand()*TAU,d=.6+rand()*1.25,b=rand()**2*r*.6+.09;
      B(x+sin(t)*d,.17+b*.21,z+cos(t)*d,b*1.6,b,b*.9,j%2?dust:slab,t,rand()*.7,rand()*.9)
    }
  }
  function seal(){
    const geo=new T.BufferGeometry();
    for(const [attr,arr,sz] of [['position',p,3],['uv',nUV,2],['color',co,3]])geo.setAttribute(attr,new T.Float32BufferAttribute(arr,sz));
    geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingSphere();
    const mesh=new T.Mesh(geo,skin);
    mesh.castShadow=mesh.receiveShadow=true;mesh.matrixAutoUpdate=false;
    scene.add(mesh);
  }

  // Superelliptic plans vary by storey. A sheared seam removes the outer frame
  // while retaining a battered lift shaft, reinforcing bars and fractured floor plates.
  function tower(kind,floors,w,d,cladding,options={}){
    const {off=0,base=5.1,steps=20,dir=1,hero=false,spanZ=0,shade=0xffffff,seed=0}=options;
    const H=options.h||3.62;
    const cut=1.6+rand()*2.9,split=kind==='lean'||kind==='hinge',seam=floor(floors*(hero?.32:.52));
    const broken=kind==='frame',rounding=kind==='egg'||kind==='drum'||kind==='spire'||kind==='fan';
    const staggered=kind==='step'||kind==='terrace';
    const bad=rand()*TAU;
    const drift=(i)=>split?max(0,(i-seam)/(floors-seam)):0;
    const profile=(i,f,y=base+f*H)=>{
      const t=i*TAU/steps;
      let u=f/floors,s=sin(t),c=cos(t),rho=1/max(abs(c),abs(s)),sx=w,sz=d,x=off,z=spanZ;
      if(rounding)rho=1;
      if(kind==='egg'){sx*=.61+.39*sin(PI*u);sz*=.77+.23*sin(PI*u)}
      if(kind==='spire'){sx*=1-.56*u;sz*=1-.5*u}
      if(kind==='blade'){sx*=1-.58*u;x+=dir*u*w*.42;sz*=1-.18*u}
      if(kind==='step'){sx*=1-.13*floor(u*4);x+=dir*w*.105*floor(u*4);sz*=1-.06*floor(u*4)}
      if(kind==='terrace'){sz*=1-.135*floor(u*4);z-=d*.135*floor(u*4)}
      if(kind==='stack'){x+=dir*(floor(f/4)%2?2.45:-2.45);sz*=1-.05*(floor(f/4)%2)}
      if(kind==='fan'){const a=u*1.05*dir;s=sin(t+a);c=cos(t+a);let X=s*sx,Z=c*sz;return [off+cos(a)*X-sin(a)*Z,y,spanZ+sin(a)*X+cos(a)*Z]}
      if(kind==='hinge'){z+=dir*drift(f)*(15-d*.59);sz*=1-.17*u-.25*drift(f)}
      if(kind==='lean'){x+=dir*((16.6-w*.54)*drift(f)-2.9);sx*=1-.46*drift(f);z-=drift(f)*2.1}
      const dx=sx*s*rho,dz=sz*c*rho;
      if(split)y-=dir*(kind==='lean'?dx:dz)*min(1,max(0,f-seam))*min(.34,(16-min(w,d))/((floors-seam)*H)+.18);
      if(kind==='frame'||kind==='ruin')y+=min(1,u*2)*(.73*sin(t*2.5+seed)-.64);
      return [x+dx,y,z+dz];
    }
    const bays=Array.from({length:steps},(_,i)=>{
      const t=i*TAU/steps;
      const dip=max(0,cos(t-bad))**3;
      return max(1,floors-floor(rand()**2*cut+dip*floors*(broken?.62:.35)+(kind==='blade'?.22*floors*(.5-sin(t)*.5):0)));
    });
    let count=0;
    const isBay=(i,f)=>f<bays[(i+steps)%steps];
    const core=(q)=>{
      const shift=drift((q[1]-base)/H);
      const cx=kind==='lean'?off+dir*((16.6-w*.54)*shift-2.9):off;
      const cz=kind==='hinge'?spanZ+dir*shift*(15-d*.59):spanZ;
      return lerp([cx,q[1],cz],q,.30)
    };
    for(let i=0;i<steps;i++){
      const lo=profile(i,0),hi=profile(i+1,0),gp=lift(lo,.16-lo[1]),gq=lift(hi,.16-hi[1]);
      let mid=lerp(gp,gq,.5);
      const post=i%2===0&&abs(lo[0])>1.8&&abs(lo[2])>1.8;
      if(post){
        pole(lo,base+.04,hero?.52:.32,hero?marble:slab);
        ctx.chamfer(X+lo[0],.46,Z+lo[2],.92,.62,.92,dust,angle(lo,hi),0,0,.06);
        ctx.chamfer(X+lo[0],base-.18,Z+lo[2],.86,.34,.86,slab,angle(lo,hi),0,0,.05);
      }
      if(min(abs(gp[0]),abs(gq[0]))>1.65&&min(abs(gp[2]),abs(gq[2]))>1.65&&gp[0]*gq[0]>0&&gp[2]*gq[2]>0&&hypot(...[mid[0],mid[2]])>4.7&&rand()<(hero?.55:broken?.16:.68)){
        deepBay(gp,gq,base-.17,hero?13:8+floor(rand()*4),0xf0ead8,.83);
        C(mid[0],mid[2],span(gp,gq),.62,angle(gp,gq));
        R(lift(gp,base-.48),lift(gq,base-.48),.13,steel,4)
      }else if(!hero&&rand()<.3&&abs(mid[0])>3&&abs(mid[2])>3){
        B(mid[0],base*.90,mid[2],span(gp,gq),.82,.38,slab,angle(gp,gq),0,rand()*.16-.08);
      }
      let end=bays[i];
      for(let f=0;f<=end;f++){
        let A=profile(i,f),B1=profile(i+1,f),D=profile(i,f+1),E=profile(i+1,f+1);
        const abrupt=split&&(f===seam||f===seam-1);
        const damaged=(end-f<3)||abrupt||broken||kind==='ruin'||(floor(f/4)%2===1&&kind==='stack');
        const stress=max(0,cos(i*TAU/steps+f*.092-bad))**2;
        const voided=abrupt||broken||rand()<(damaged?.37:.065)+stress*.47;
        const shatter=voided&&(damaged||rand()<.38);
        const edgeA=core(A),edgeB=core(B1);
        let J=shatter?lerp(A,edgeA,rand()**3*.62):A,K=shatter?lerp(B1,edgeB,rand()**3*.51):B1;
        if(!f){J=A;K=B1}
        const top=f===end;
        const lip=top||voided||!f||staggered||cladding===3;
        if(lip||f%2===0){
          quad(edgeA,edgeB,K,J,15,0x948f82,.70);
          if(top||!f)quad(edgeA,edgeB,lerp(edgeA,edgeB,.5).map((v,k)=>k===1?v:(k===0?off:spanZ)),null,15,0x88877a,.65);
          edge(lift(J,-.265),lift(K,-.265),.27,15,0xcac6b9);
          if(shatter){
            quad(edgeA,J,lift(J,-.265),lift(edgeA,-.265),15,0x978e7e);
            quad(K,edgeB,lift(edgeB,-.265),lift(K,-.265),15,0x978e7e);
            // Exposed rebar and spalled concrete chunks along shattered floor slabs.
            const lR=makeSeed(19101+i*53+f*97+Math.abs(Math.round(X+Z)));
            if(f>0&&f<12&&lR()<.68){
              const rN=hero?4:2;
              for(let k=0;k<rN;k++){
                const t=(k+.25+lR()*.5)/rN,p0=lerp(J,K,t),out=lerp(A,B1,t);
                const dir=lerp(p0,out,.35+lR()*.55);
                const tip=[dir[0]+(lR()-.5)*.32,p0[1]-.16-lR()*.65,dir[2]+(lR()-.5)*.32];
                R(lift(p0,-.12),tip,.022+lR()*.012,k%2?steel:copper,4);
              }
              const sp=lerp(J,K,.2+lR()*.6);
              B(sp[0],sp[1]-.06,sp[2],.32+lR()*.48,.24+lR()*.16,.28+lR()*.38,dust,angle(J,K)+(lR()-.5)*.5,lR()*.3-.15,lR()*.3-.15);
            }
          }
        }
        if(top){
          const l=rand()*2.8+.22;
          if(i%2===0)R(J,lift(J,l),.095,iron,5,.068);
          if(rand()<.4)R(K,lift(lerp(K,J,rand()*.43),l*.68),.044,copper,4);
          continue;
        }
        if(voided||!isBay(i-1,f)||!isBay(i+1,f)){
          quad(edgeA,edgeB,core(E),core(D),f%4===0?13:12,0x958f83,.48);
          if(!shatter||rand()<.47){
            const x1=lerp(A,B1,.07),x2=lerp(D,E,.07);
            quad(A,x1,x2,D,15,0xb6b0a1,.84);
            quad(A,lerp(A,edgeA,.07),lerp(D,core(D),.07),D,15,0x827d72,.69);
          }
          if(rand()<.12)R(J,lerp(K,E,rand()*.56),.052,steel,5);
          // Interior office remnants: dangling ceiling ducts, conduits and partition desks in exposed bays.
          const vR=makeSeed(27301+i*71+f*131+Math.abs(Math.round(X-Z)));
          if(voided&&f>0&&f<8&&i%2===0&&vR()<.44){
            const inA=lerp(edgeA,J,.52),inB=lerp(edgeB,K,.52),ang=angle(J,K);
            const ductY=H-.55-vR()*.55;
            if(vR()<.58){
              const midIn=lerp(inA,inB,.5);
              B(midIn[0],midIn[1]+ductY,midIn[2],span(inA,inB)*.78,.28,.38,steel,ang,0,(vR()-.5)*.28);
              R(lift(inA,H-.25),lift(inA,ductY+.12),.025,iron,4);
              if(vR()<.5)R(lift(inB,H-.25),lift(inB,ductY-.3),.024,copper,4);
            }else{
              const dk=lerp(inA,inB,.35+vR()*.3);
              B(dk[0],dk[1]+.42,dk[2],1.35,.74,.68,dust,ang+(vR()-.5)*.4);
              B(dk[0],dk[1]+.82,dk[2],1.42,.08,.74,slab,ang+(vR()-.5)*.4);
            }
          }
        }
        if(!voided){
          let tile=cladding;
          if(cladding<=3&&rand()<(damaged?.72:.32))tile+=4;
          else if(cladding===14&&f%4===1)tile=13;
          const light=.82+rand()*.27;
          const bay=(i+2*floor(f/3))%7,projection=bay<2?1.19:bay===3?-.79:.04
          const v=angle(A,B1),sn=sin(v),cs=cos(v)
          const shift=(p,l)=>[p[0]+l*sn,p[1],p[2]+l*cs]
          let a=shift(A,projection),b=shift(B1,projection),c=shift(E,projection),d=shift(D,projection)
          quad(a,b,c,d,tile,shade,light)
          if(projection!==.04){
           quad(shift(A,-.86),a,d,shift(D,-.86),15,0x928879,.82)
           quad(b,shift(B1,-.86),shift(E,-.86),c,15,0x928879,.77)
           quad(shift(A,-.87),shift(B1,-.87),b,a,15,0x686966,.67)
           quad(shift(E,-.87),shift(D,-.87),d,c,15,0x989d99)
           R(lift(a,.084),lift(b,.084),.136,slab,4)
           if(f<10)R(a,d,.078,steel,4)
          }
          if(f<=3&&span(a,b)>2.1){
           R(lerp(a,d,.71),lerp(b,c,.71),.064,steel,5)
           R(lerp(a,b,.5),lerp(d,c,.5),.084,steel,4)
          }
        }else if(!broken&&rand()<.21){
          quad(A,B1,lerp(E,B1,.1+rand()*.68),null,cladding<4?cladding+4:cladding,shade,.9);
        }
        if((staggered||kind==='stack')&&f%4===3){
          R(lift(J,.66),lift(K,.66),.044,iron,4);
          if(i%2===0)R(J,lift(J,.68),.04,iron,4);
        }
        if(count<(hero?13:7)&&f<6&&rand()<.092&&abs(J[0])>1.9&&abs(J[2])>1.9){
          cling(lift(J,.25),min(J[1]-.3,3+rand()*8),1.2+rand()*2.4,angle(A,B1));count++;
        }
      }
      if((kind==='spire'||kind==='egg'||hero)&&i%2===0){
        for(let j=0;j<end-3;j+=4){
          if(split&&j<=seam&&j+4>seam)continue;
          let b=profile(i,j),v=profile(i+2,j+4);
          R(b,v,.13,hero?copper:marble,6);
          if(isBay(i+1,j+3))R(profile(i+2,j),profile(i,j+4),.117,hero?copper:marble,6)
        }
      }else if((kind==='drum'||kind==='blade')&&i%2===0){
        R(lo,lift(profile(i,end),rand()*1.8),.16,marble,7)
      }
    }
    if(floors>8){
      const height=base+(floors-.6)*H,q=core(profile(0,floors)),cx=q[0],cz=q[2];
      B(cx,height-3.1,cz,3.8,6.6,3.35,dust);
      for(let i=0;i<5;i++){
        const s=i*1.27,l=rand()**2*11+1.6;
        R(P(cx+cos(s),height,cz+sin(s)),P(cx+cos(s)+rand()*.4,height+l,cz+sin(s)),.091,steel,5,.033)
      }
    }
  }

  // Small props are part of the same mesh so the number of draws stays constant.
  function item(x,y,z,w,h,d,tile=19,r=0,front=tile,tint=0xffffff){
    const q=(s,t)=>[x+s*cos(r)*w*.5+t*sin(r)*d*.5,y-h*.5,z+t*cos(r)*d*.5-s*sin(r)*w*.5];
    const corners=[q(-1,1),q(1,1),q(1,-1),q(-1,-1)];
    for(let k=0;k<4;k++)edge(corners[k],corners[(k+1)%4],h,k?tile:front,tint,k?.77:1);
    quad(...corners.map(v=>lift(v,h)),tile,tint);
    quad(...corners,tile,tint,.48)
  }
  function luggage(x,z,r=0,y=.16){
    item(x,y+.24,z,.77,.48,.31,19,r,22);
    const pt=(u,h)=>[x+cos(r)*u,y+h,z-sin(r)*u];
    R(pt(-.12,.47),pt(-.12,.56),.019,iron);
    R(pt(.12,.47),pt(.12,.56),.019,iron);R(pt(-.12,.56),pt(.12,.56),.022,copper);
  }
  function desk(x,z,w,d,y){
    item(x,y-.05,z,w,.1,d);C(x,z,w,d,0,y);
    for(const s of [-1,1])item(x+s*(w*.5-.17),y*.5,z,.1,y-.14,d*.92,23)
  }
  function chair(x,z,r,cafe=false){
    item(x,.61,z,.51,.077,.5,cafe?19:23,r);
    item(x-sin(r)*.23,.84,z-cos(r)*.23,.51,.50,.07,cafe?19:23,r);
    for(const s of [-1,1])item(x+s*cos(r)*.18,.37,z-s*sin(r)*.18,.055,.44,.407,23,r);
    C(x,z,.51,.51,r,1.08)
  }
  function papers(x,y,z,n){
    for(let i=0;i<n;i++){
      const X=x+rand()*1.23-.615,Z=z+rand()*.55-.275;
      item(X,y+.005+.003*i,Z,.24,.005,.17,20,rand()*PI)
    }
  }
  function interior(mode,x,z,hero=false){
    const s=(z>=0?1:-1),facing=s>0?0:PI;
    if(mode===0){
      desk(x,z,hero?4.8:3.26,1.27,.91);papers(x-.78*s,.916,z,5);
      for(let i=-1;i<=1;i++)for(let j of [-1,1]){
        if(hero&&j===1&&i===0)continue;
        chair(x+i*1.24,z+j*(1.15+rand()*.39),j>0?PI+rand()*.59:rand()*.51)
      }
      item(x+.97*s,.945,z-.10*s,.52,.06,.36,23,facing);
      item(x+.97*s,1.12,z-.28*s,.52,.35,.042,23,facing,21);
      luggage(x-1.6*s,z+1.5*s,-.62);
      if(hero||rand()<.52){
        for(let i=-1;i<=1;i++){
          item(x+1.47*i,1.38,z-2.61*s,1.46,2.44,.45,23,facing,17);
          C(x+1.47*i,z-2.61*s,1.46,.45);
        }
        B(x,3.8,z,2.8,.14,.67,dust,0,0,.19);
        for(let i of [-1,1])R([x+i,3.8+i*.19,z],[x+i,5.1,z],.02,iron)
      }
    }else if(mode===1){
      item(x,.63,z,3.85,.94,.71,19,0,23);item(x,1.055,z,3.97,.085,.8,23);
      C(x,z,3.97,.8,0,1.09);
      for(let i of [-1,1]){
        item(x+i*.89,1.44,z-1.82*s,1.78,2.54,.48,19,facing,16);
        C(x+i*.89,z-1.82*s,1.78,.48);
      }
      papers(x+1.02,1.099,z,4);
      item(x-1.32,1.3,z,.39,.42,.29,23,0,21);
      luggage(x+2.42,z-.13,-.31);
      if(hero){
        B(x,3.26,z-1.79,4.27,.72,.24,sign('邮  政    POST  OFFICE',4.27,.72,'#3b5349','#d1c5a5'));
        B(x-2.57,1.07,z-1.41,.84,1.82,.76,jade);
        C(x-2.57,z-1.41,.84,.76);
        B(x-2.57,1.48,z-1,.57,.086,.084,iron);
        B(x-2.57,1.99,z-1.41,.94,.11,.84,copper)
      }
    }else if(mode===2){
      for(let i of [-1,1]){
        desk(x+1.36*i,z,1.15,1.15,.88);
        chair(x+1.36*i,z-.92,.25+rand()*.32,true);
        chair(x+1.39*i,z+.91,PI-rand()*.72,true);
        let k=x+1.36*i;
        R([k,.885,z],[k,.939,z],.225,slab,12,.21);
        R([k+.29,.89,z+.25],[k+.29,1.07,z+.25],.078,jade,10,.087)
      }
      item(x,1.36,z-2.16*s,2.05,2.4,.15,19,facing,18);
      C(x,z-2.16*s,2.05,.15);
    }else{
      item(x,.53,z,3.44,.74,.72,19,facing,17);C(x,z,3.44,.72,0,.9);
      luggage(x-.82,z,.09,.905);luggage(x+.43,z,-.11,.905);
      for(let j of [-1,1])item(x+1.66*j,1.5,z,.078,1.34,.66,23);
      item(x,2.16,z,3.47,.084,.74,23);
      luggage(x-1.5,z+.75,.26);
      item(x+1.83,.54,z+1.1,.65,.76,.53,19,.74,22);
      C(x+1.83,z+1.1,.65,.53,.74)
    }
    papers(x+.5,.164,z+1.67*s,5)
  }

  function liftHall(x,z,base,door){
    // Fractured hollow elevator, one door partly open and the cab missing.
    const gap=door?.92:1.55;
    item(x,1.99,z-1.11,4.52,3.7,.24,23,0,13);C(x,z-1.11,4.52,.24);
    for(let i of [-1,1]){
      item(x+2.17*i,1.99,z,.18,3.7,2.25,15);
      C(x+2.17*i,z,.18,2.25);
      item(x+1.79*i,1.99,z+1.07,.83,3.7,.33,15);
      C(x+1.79*i,z+1.07,.83,.33);
      item(x+i*(1.38-gap*.5),1.53,z+.91,gap,2.73,.124,23);
      C(x+i*(1.38-gap*.5),z+.91,gap,.124);
      R([x+i*.67,.18,z-.54],[x+i*.67,3.8,z-.54],.053,steel,4)
    }
    item(x,3.37,z+1.07,2.76,.94,.33,15,0,13);
    item(x-1.85,1.43,z+1.246,.21,.76,.04,23,0,21);
    item(x,3.15,z+1.246,.61,.26,.04,23,0,21);
    for(let i=0;i<5;i++){
      const a=[x-1.54+i*.38,base-.17,z+.35],b=[x+.14+i*.3,3.47-i*.19,z+1.57];
      R(a,b,.023,copper,4);R(b,lift(b,-.29-i*.12),.021,iron,4)
    }
    item(x,3.97,z,4.58,.29,2.42,15,0,13)
  }
  function waiting(x,z){
    // Connected seats, a jacket left on the bench, and an overturned coffee table.
    B(x,.39,z,4.22,.13,.21,steel);
    for(let i=0;i<6;i++){
      if(i===2)continue;
      const k=x-1.78+i*.714;
      B(k,.59,z,.647,.114,.59,jade,0,-.074);
      B(k,.93,z-.326,.647,.73,.11,jade,0,-.22);
      B(k,.35,z,.12,.38,.44,steel)
    }
    C(x,z,4.37,.8,0,1.21);
    B(x+1.1,.71,z,.52,.125,.73,copper,.26,.13);
    B(x+1.1,.92,z-.24,.55,.72,.127,copper,.09,-.25);
    B(x-.67,.51,z+1.64,.96,.08,.66,dust,.4,.83,.24);
    B(x-.75,.39,z+1.88,.18,.52,.4,iron,.4,.83,.24);
    C(x-.67,z+1.64,.96,.81,.4,.78);
    luggage(x-1.73,z+1.21,.19)
  }
  function duct(x,z,l,base){
    const y=base-.92;
    B(x,y,z,l,.61,.83,dust,.0,.0,.014);
    for(let i=-1;i<=1;i++){
      const k=x+.37*i*l;
      B(k,y+i*.05,z,.118,.673,.88,steel);
      R([k,y,z+.38],[k,base+.04,z+.38],.032,iron,4);
      R([k,y,z-.38],[k,base+.04,z-.38],.032,iron,4)
    }
    for(let i=0;i<4;i++){
      const u=x-l*.42+l*.22*i;
      R([u,y+.33,z+.52],[u+.27,y-.3-i*.13,z+.72],.024,copper,5);
      R([u+.27,y-.3-i*.13,z+.72],[u+.22*l,y+.33,z+.52],.024,iron,5)
    }
  }
  function exchange(){
    tower('lean',26,12.4,12.75,0,{steps:24,hero:true,off:1.55,base:5.35,shade:0xd9f2ee,h:3.85});
    interior(0,7,6,true);interior(3,-7,7);
    liftHall(7,-7,5.35,true);
    duct(-5,6.51,8.52,5.35);duct(6,-6.8,8.26,5.35);
    // Detached clock bezel and spokes hang over a double height bank counter.
    B(-.7,1.36,-9.6,10.8,2.4,.62,dust);C(-.7,-9.6,10.8,.62);
    B(-1,.72,-7.3,8.35,1.12,1.1,jade);B(-1,1.28,-7.3,8.64,.15,1.26,marble);C(-1,-7.3,8.64,1.26);
    for(let i=0;i<4;i++){
      const x=-4+i*2;
      item(x,1.63,-7.51,.68,.57,.13,23,0,21);
      item(x,1.4,-7.12,.6,.075,.22,23);
      item(x+.71,2.04,-7.19,.052,1.41,.84,19)
    }
    const hub=[-1.11,3.54,-8.51];
    const clock=(i,r,z=0)=>[hub[0]+sin(i*PI/12)*r,hub[1]+cos(i*PI/12)*r,hub[2]+z];
    for(let i=0;i<24;i++){
      if(i>=16&&i<19)continue;
      R(clock(i,1.57),clock(i+1,1.57),.085,copper,6);
      if(i%2===0)R(clock(i,1.45),clock(i,1.2),.052,marble,4);
      quad(clock(i,1.5),clock(i+1,1.5),hub,null,23,0x75837a)
    }
    R(clock(0,0,.07),clock(5,1.18,.07),.054,marble,4);R(clock(0,0,.09),clock(13,.88,.09),.072,copper,4);
    B(0,4.42,12.87,8.27,1.27,.28,sign('东 陆 信 托   EASTLAND',8.27,1.27,'#40433c','#cdc6a9'),0,0,.105);
    B(-.1,4.87,13.21,12.77,.27,2.45,jade,0,-.045,.108);
    for(let i=0;i<6;i++)R([6+i*.79,33,-12.49],[3.3+i,23+rand()*6,-12.92],.048,steel,4);
    fallen(-7,-5,4.5,2.78,1.48,.61);
    wreck(11.9,11.8,1.26);
    wild.tree(X-9.9,Z-7.3,8,.16)
  }
  function arcade(){
    const n=24,P=(i,r,y)=>round(r,i*TAU/n,y);
    for(let i=0;i<n;i++){
      const opening=i%6===0||i%6===5;
      if(i%6!==0)pole(P(i,13.7,.16),i>=14&&i<=18?8.7:14.5,.38,marble);
      if(!opening){
        deepBay(P(i,14,.16),P(i+1,14,.16),4.6,8+i%4);
        const mid=P(i+.5,13.9,.16);
        C(mid[0],mid[2],3.71,.59,angle(P(i,14,0),P(i+1,14,0)))
      }
      for(let f=1;f<=3;f++){
        if((i>=14&&i<19&&f>=2)||(i>=7&&i<9&&f===3))continue;
        const h=f*4.68,v=(i+1)%n;
        let r=i>=14&&i<21?6+rand()*4:7.7;
        const A=P(i,r,h),B=P(v,r,h),K=P(i,14.4,h),J=P(v,14.4,h);
        quad(A,B,J,K,15,0xc0b89f);quad(lift(A,-.32),lift(B,-.32),lift(J,-.32),lift(K,-.32),12,0x98907b,.67);
        edge(lift(A,-.32),lift(B,-.32),.34,15);edge(lift(K,-.32),lift(J,-.32),.34,15);
        if(f===3&&rand()<.52)R(K,J,.16,jade);
        if(f<3){
          if(rand()<.68)edge(K,J,4.36,rand()<.5?1:6);
          if(rand()<.86)edge(P(i,11.78,h),P(v,11.78,h),4.36,rand()<.72?8+(i+f)%4:13,0xddd4bc);
          if(rand()<.85){
            R(A,lift(A,1.03),.045,steel);
            R(lift(A,1.03),lift(B,1.03),.052,copper);
            edge(A,B,.52,15,0x788476)
          }
        }
        if(rand()<.16)cling(A,3+rand()*4,2+rand(),angle(A,B));
      }
      // A section of the barrel-vault lattice has folded inward.
      function glass(v,j){
        const t=j*.299,F=Math.max(0,1-abs(v-17)*.25);
        const q=P(v,14.3*cos(t),14.05+9*sin(t));
        q[1]-=F*(6.78+1.6*j);q[0]+=F*(j*.72);return q
      }
      for(let j=0;j<5;j++){
        if((i>=14&&i<20&&j>=2)||(i>1&&i<5&&j>2)||rand()<.057)continue;
        const A=glass(i,j),B=glass(i+1,j),C=glass(i+1,j+1),D=glass(i,j+1);
        R(A,D,.117,jade,6);R(A,B,j===0?.19:.084,jade,6);
        if(rand()<.61)R(A,C,.053,copper,5);
        if(rand()<.47)quad(A,B,C,rand()<.55?D:null,rand()<.35?0:5,0xabceca);
        if(j===4)R(C,D,.088,steel,6)
      }
    }
    // Cracked helical walkway, narrowing as it nears the broken balcony.
    const ramp=(k,r)=>round(r,PI*.56+k*.128,.58+k*.17);
    for(let i=0;i<43;i++){
      if(i>=12&&i<=15||i>27&&i<32)continue;
      let A=ramp(i,5.67),B=ramp(i+1,5.67),K=ramp(i,7.53),J=ramp(i+1,7.53);
      if(i<11){ // keep axial routes through the ground-floor rotunda clear
        const m=lerp(A,J,.5);if(abs(m[0])<2.8||abs(m[2])<2.6)continue;
        C(m[0],m[2],.91,1.86,angle(A,B),m[1]+1.06);
      }
      quad(A,B,J,K,15,0xc6bda8);edge(lift(A,-.32),lift(B,-.32),.33,15);edge(lift(K,-.32),lift(J,-.32),.33,15);
      quad(lift(A,-.32),lift(B,-.32),lift(J,-.32),lift(K,-.32),15,0x908f7f);
      R(lift(A,.91),lift(B,.91),.046,copper,5);if(i%2===0)R(A,lift(A,.91),.038,steel,5);
    }
    interior(1,-7,6,true);interior(2,7,6);interior(3,-7,-7);
    B(7.43,3.54,4,3.78,.76,.19,sign('食 堂    CANTEEN',3.78,.76,'#664733','#d7c79e'));
    B(0,4.57,14.37,8.75,1.03,.22,sign('中   庭      G A L L E R I A',8.75,1.03,'#3f514c','#dfd1a9'),0,0,-.034);
    B(0,4.01,14.23,9.78,.17,2.8,jade,0,-.056,-.034);
    for(let s of [-1,1]){
      R([-7+s*1.72,3.58,4.21],[-7+s*1.72,4.69,4.21],.046,copper,4);
      R([7.43+s*1.58,3.86,4],[7.43+s*1.58,4.61,4],.046,steel,4)
    }
    for(let i=0;i<6;i++)R([-4.4+i*1.72,4.29,13.4],[-4.4+i*1.72,4.93,14.95],.058,copper,5);
    wreck(-12,-5.7,1.45);wreck(10.1,-7.4,1.42);fallen(-7.74,-11.2,5.67,1.88,1.13,-.46);
    wild.tree(X-9.3,Z-3.68,15,.16);wild.tree(X+11.68,Z-6.57,8,.16)
  }

  function plaza(variant){
    const t=variant===1?-.61:.25;
    for(let i=0;i<3;i++){
      const radius=7.21+i*.94;
      const center=variant===1?[.3,9.3,-4.8]:[0,10.8,-7.2];
      const q=(j,r)=>{
        const a=j*TAU/32;
        return [center[0]+sin(a)*cos(t+i*.32)*r,center[1]+cos(a)*r,center[2]+sin(a)*sin(t+i*.32)*r]
      };
      for(let j=0;j<32;j++){
        if((i===2&&j>22&&j<27)||(i===1&&j<4))continue;
        R(q(j,radius),q(j+1,radius),.224,i===1?copper:jade,7);
        if(i<2&&j%3===0)R(q(j,radius),q(j,radius+.92),.078,steel,4)
      }
    }
    B(0,1.34,-5.61,4.14,2.38,4.6,dust);C(0,-5.61,4.14,4.6);
    B(0,2.47,-5.61,4.25,.25,4.66,marble);
    for(let i of [-1,1]){
      const x=10*i;
      wild.tree(X+x,Z-9,11+rand()*4,.16);
      wild.tree(X+x,Z+10,8+rand()*2,.16);
      for(let k=0;k<3;k++){
        const z=4.64+k*2.7;
        B(x,.49,z,4.3,.46,.74,slab);C(x,z,4.3,.74,0,.74);
        for(let l=0;l<3;l++)item(x,.76,z-.24+l*.24,4.2,.09,.19,19)
      }
    }
    luggage(-9,2.8,.22);papers(-9.4,.167,2.4,6);
    wreck(7,-7,1.6);wreck(-7.12,-6.8,1.26)
  }
  // Bespoke skyline layout, from the northern quays down to the old centre.
  const lots=[
    ['step',11,14,12,3],['drum',14,11,11,2],['frame',8,14,12,14],['blade',22,12,13,1],['terrace',7,13,13,14],['stack',12,11,13,3],
    ['ruin',6,11,14,14],['exchange'],['terrace',7,14,12,3],['spire',19,14,14,0],['plaza',1],['hinge',17,12,9,3],
    ['egg',15,14,12,1],['step',9,14,12,14],['plaza',2],['frame',7,13,13,14],['fan',18,13,8,2],['blade',8,13,11,3],
    ['frame',7,13,12,3],['hinge',10,14,9,1],['drum',6,13,12,3],['arcade'],['ruin',8,14,11,3],['spire',17,13,13,2],
    ['blade',19,13,10,2],['terrace',8,14,14,3],['stack',15,10,11,0],['lean',13,10,11,3],['egg',14,11,14,2],['step',8,14,13,14],
    ['stack',10,11,12,1],['ruin',5,13,13,14],['fan',16,13,9,0],['frame',6,14,11,3],['hinge',11,12,9,2],['terrace',6,14,12,14]
  ];
  for(let k=0;k<lots.length;k++){
    state=519307+k*99439;
    X=-140+56*(k%6);Z=-476+56*floor(k/6);p=[];nUV=[];co=[];idx=[];
    const [kind,f,w,d,tile]=lots[k];
    if(kind==='arcade')arcade();
    else if(kind==='exchange')exchange();
    else if(kind==='plaza')plaza(f);
    else{
      const tone=[0xc0e1e3,0xf5dad0,0xd3d9db,0xd1c4a6,0xc3d1be,0xcbcac3];
      tower(kind,f,w,d,tile,{seed:k,dir:k%2?1:-1,shade:tone[k%6],steps:f>17?20:16,h:3.47+rand()*.65});
      const dr=k%2?-1:1;
      interior((k+floor(k/6))%4,dr*5.58,5.67);
      if(k%3===0)interior((k+1)%4,-dr*6,-5.78);
      else if(k%3===1)liftHall(-dr*5.97,-5.89,5.1,k%2===0);
      else waiting(-dr*6.53,-5.79);
      if(k%2===0||k%7===1)duct(dr*4.85,4.4,8.3,5.1);
      wreck(-dr*10.4,9.9,.86+rand()*.76);
      fallen(dr*9.5,-9.6,4.6,2.1,1.35,rand()*2);
      if(k%5===0)wild.tree(X-12*dr,Z-9.78,10+rand()*4,.16);
      if(k===27||k===14||k===34||k===10){
        const title=k===27?'海 港 酒 店    H A R B O R':k===34?'洲 际 百 货    DEPT.':k===10?'公   馆':'东陆中心';
        B(-.9,3.98,d+.24,7.23,1.03,.22,sign(title,7.23,1.03,'#46423c','#d3c4a3'),0,0,.054);
      }
    }
    seal();
  }
}
