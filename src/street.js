import {shardProfile} from './shardProfile.js'
import {reserved} from './access.js'
import {altitude,ruptured} from './relief.js'
import {makeNormalMap} from './core.js'
// All street furniture uses a single locally drawn material atlas.  Distances in metres.
function makeAtlas(T, R) {
  const c=document.createElement('canvas'), g=c.getContext('2d',{alpha:false})
  c.width=c.height=2048
  const cols=[
    // sound steel; rust; dry wood; rubber; glass; abandoned fabric; enamel; concrete
    [[102,108,102],.52],[[143,91,55],.83],[[129,100,72],.41],[[52,50,45],.04],
    [[63,83,82],0],[[87,93,83],.42],[[178,173,149],.24],[[152,151,131],.4],
    // faded paint, variants A to H
    [[163,87,58],.59],[[114,143,150],.5],[[194,190,166],.46],[[94,100,93],.66],
    [[106,132,110],.5],[[161,141,100],.68],[[57,137,123],.4],[[209,206,171],.37],
    // signal, gold, lenses, highlights, moss, road furniture and metals
    [[170,57,32],.35],[[218,154,53],.31],[[176,175,149],0],[[180,188,183],.41],
    [[88,100,47],.16],[[62,90,77],.51],[[48,48,42],.42],[[183,108,52],.69]
  ]
  // Tiled multi-scale noise; each patch has its own peeling boundary and rust blooms.
  const N=512, field=new Float32Array(N*N)
  for(let i=0;i<field.length;i++)field[i]=R()-.5
  function noise(x,y) {
    let a=x|0,b=y|0,f=x-a,h=y-b
    a&=511;b&=511;let i=b*N,j=((b+1)&511)*N,t=(a+1)&511
    return (field[i+a]*(1-f)+field[i+t]*f)*(1-h)+(field[j+a]*(1-f)+field[j+t]*f)*h
  }
  const a=g.createImageData(2048,768), data=a.data
  for(let y=0;y<768;y++) for(let x=0;x<2048;x++) {
    const id=(x>>8)+(y>>8)*8, [rgb,k]=cols[id], X=x&255,Y=y&255
    const rough=R()-.5, n=noise(x*.015,y*.015)*.85+noise(x*.067,y*.067)*.53+noise(x*.16,y*.16)*.35+noise(x*.33,y*.33)*.26+rough*.25
    const streak=noise(x*.125,y*.014)*.5+noise(x*.45,y*.025)*.33+noise(x*.02,y*.01)*.6
    const edge=Math.max(0,1-Math.min(X,Y,255-X,255-Y)/15)
    const f=n*.69+streak*.32+edge*.21+(Y/255-.5)*.11
    let gain=1+.22*rough+.35*n-.24*streak-.22*edge
    let color=rgb
    if(k>0) {
      if(f>.63-k*.82) {
        color=f>.79-k*.82 ? ([79,49,31]) : ([138,77,39])
        gain+=rough*.49+noise(x*.29,y*.25)*.46-n*.35
      } else if (f>.589-k*.82) {
        color=[158,124,83];gain+=.16
      }
      if(id===20 || (n-streak*.86+Y*.0003<-.42 && id!==3)) {
        color=[93,101,46];gain+=rough*.68+.2
      }
    } else if(id===4) {
      gain=.65+(.6-Y/255)*.8+rough*.11+streak*.3
      if((X+.47*Y)%176<18)gain+=.24
      if((X+.47*Y)%176<2)gain+=.37
    } else if(id===18) gain=.95+rough*.10+Math.cos(X*.67)*.14+Math.cos(Y*.1)*.06
    if(id===2)gain+=noise(x*.011,y*.76)*.76
    const p=(x+2048*y)*4
    data[p]=color[0]*gain;data[p+1]=color[1]*gain;data[p+2]=color[2]*gain;data[p+3]=255
  }
  g.putImageData(a,0,0)
  // Exposed primer around seams and darker oxidation running down the sill.
  function line(color,w,...ps) {
    g.beginPath();g.strokeStyle=color;g.lineWidth=w
    for(let i=0;i<ps.length;i+=2) i===0 ? g.moveTo(ps[i],ps[i+1]) : g.lineTo(ps[i],ps[i+1])
    g.stroke()
  }
  function rect(x,y,w,h,color) {g.fillStyle=color;g.fillRect(x,y,w,h)}
  function disk(x,y,r,c) {g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
  function text(s,x,y,size,color='#e7e2c6',align='center',weight=700) {
    g.fillStyle=color;g.font=weight+' '+size+'px "Microsoft YaHei", Arial, sans-serif';g.textAlign=align;g.fillText(s,x,y)
  }
  g.save()
  g.translate(512,256);g.beginPath();g.rect(0,0,256,256);g.clip()
  for(let i=0;i<570;i++){
    const x=(i*17.754)%256,y=(i*13)%93,h=(.5+.5*Math.sin(i*47+.871))**5
    g.globalAlpha=.12+h*.28
    const tint=i%6?'#5c3223':'#392f23'
    rect(x,y,.5+h,24*h,tint)
    if(i%4===0)disk(x,225-105*h,1+h*4.3,tint)
    disk(x,245-i%27,(i%7)*2,tint)
    if(i%5===0)line(tint,.3+h,x,y,x+1,y+127*h)
  }
  g.restore()
  // Cracks in patches of surviving laminated glass.
  g.save();g.translate(1024,0);g.beginPath();g.rect(0,0,256,256);g.clip()
  for(let i=0;i<13;i++) {
    let x=185,y=72,ang=R()*Math.PI*2
    for(let j=0;j<8;j++){
      const u=x+Math.sin(ang)*R()*42,v=y+Math.cos(ang)*R()*42
      line('rgba(195,216,195,.48)',1.7-j*.18,x,y,u,v)
      if(R()<.45)line('rgba(190,201,170,.28)',1,x,y,x+13,y+R()*28)
      x=u;y=v;ang+=R()-.46
    }
  }
  g.restore()
  const uv=cols.map((_,i)=>[(i%8)*256,(i>>3)*256,256,256])
  function tile(id,x,y,w,h,base,paint) {
    uv[id]=[x,y,w,h]
    g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip()
    rect(0,0,w,h,base);paint(w,h)
    g.globalAlpha=.115;g.drawImage(c,0,0,256,256,0,0,w,h)
    for(let i=0;i<w*h*.003;i++) {
      g.globalAlpha=.16+R()*.38
      const px=R()*w, py=R()*h, edge= Math.min(px,w-px,py,h-py)
      const col=R()<.33?'#352712':R()<.48?'#b29975':'#523a26'
      disk(px,py,R()*(edge<14?11:3),col)
      if(R()>.83) rect(px,py,R()*4,R()*h*.32,col)
    }
    g.restore()
  }
  tile(24,0,768,1024,512,'#28576a',(w,h)=>{
    g.strokeStyle='#e3debf';g.lineWidth=7;g.strokeRect(12,12,w-24,h-24)
    text('广 播 塔',510,94,68);text('Radio Tower',510,138,33)
    line('#eee7cc',21,512,447,512,177);line('#eee7cc',20,464,232,512,177,560,232)
    line('#eee7cc',21,264,346,512,346,764,346)
    line('#eee7cc',21,307,300,252,346,307,392);line('#eee7cc',21,717,300,772,346,717,392)
    text('温室',145,307,66);text('Glasshouse',145,362,31)
    text('图书馆',888,307,62);text('Library',888,362,31)
    rect(52,54,164,76,'#ad7f37');text('S  04',134,110,49)
    text('北   N',899,108,46)
    for(const x of [38,983])for(const y of [38,469])disk(x,y,10,'#48372b')
  })
  tile(25,1024,768,1024,512,'#d4cbae',()=>{
    rect(0,0,1024,104,'#24564d'); text('临 川 公 交    ｜    乘 车 指 南',510,70,53)
    for(let j=0;j<3;j++){
      let y=135+j*115
      rect(32,y,172,78,['#a1573c','#495e76','#445949'][j]);text(['103','608','K7'][j],117,y+59,55)
      line('#485547',7,245,y+17,975,y+17)
      const stops=['水岸公园','市民广场','植物园','临川图书馆','文化东路','钟楼街','汽车总站','广播中心']
      for(let i=0;i<8;i++){
        const x=260+i*100;disk(x,y+17,10,i===2?'#b0522f':'#565744')
        text(stops[(i+j)%8],x,y+58,16,'#444a39')
      }
      line('#867861',1,21,y+93,995,y+93)
    }
  })
  tile(26,0,1280,1024,256,'#252c26',()=>{
    text('103',158,190,155,'#e1bd70');text('水岸公园  ›  汽车总站',670,154,68,'#cfb482');text('LINCHUAN      CITY      TRANSIT',654,218,30,'#ae9662')
  })
  tile(27,1024,1280,512,256,'#28495b',()=>{
    g.strokeStyle='#e8dfcb';g.lineWidth=8;g.strokeRect(12,12,488,232)
    text('临 A·7C31',254,171,91)
  })
  tile(28,1536,1280,512,256,'#e4d7ae',()=>{
    rect(0,0,512,154,'#31535a');text('长  青  路',256,118,92)
    text('南    CHANGQING  LU    北',256,215,34,'#424d44')
  })
  tile(29,0,1536,512,512,'#383532',()=>{
    for(let i=0;i<20;i++)disk(256,256,249-i*4,i%2?'#3e3a34':'#292924')
    disk(256,256,176,'#7d715a');disk(256,256,159,'#464038');disk(256,256,150,'#8e795d')
    for(let i=0;i<10;i++){
      const x=Math.sin(i*Math.PI/5),y=Math.cos(i*Math.PI/5)
      disk(256+116*x,256+116*y,27,'#262525')
      if(i%2===0)disk(256+48*x,256+48*y,11,'#453a2e')
    }
    disk(256,256,26,'#59422b')
  })
  tile(30,512,1536,512,512,'#b4a577',()=>{
    for(let i=-1;i<5;i++)line('#2a302c',82,-124+i*192,514,126+i*192,-2)
  })
  tile(31,1024,1536,1024,256,'#375c55',()=>{
    text('临 川 公 交',513,149,111);text('LINCHUAN PUBLIC TRANSPORT',513,220,43)
  })
  tile(32,1024,1792,1024,256,'#2d4d55',()=>{
    text('植  物  园',510,152,127);text('BOTANICAL  GARDEN',510,218,41)
  })
  const tex=new T.CanvasTexture(c)
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  return {tex,uv:uv.map(([x,y,w,h])=>[(x+3)/2048,1-(y+h-3)/2048,(w-6)/2048,(h-6)/2048])}
}

export function buildStreet(ctx) {
  const {T,scene,block,wild,animate}=ctx
  let seed=81286271
  function R() { seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296 }
  const {tex,uv}=makeAtlas(T,R)
  const streetNorm=makeNormalMap(tex.image,1.45,1024)
  const material=new T.MeshPhysicalMaterial({map:tex,normalMap:streetNorm,normalScale:new T.Vector2(.88,.88),bumpMap:tex,bumpScale:.14,roughness:.74,metalness:.10,clearcoat:.72,clearcoatRoughness:.24,envMapIntensity:1.1,vertexColors:true,side:T.DoubleSide})
  const distantMaterial=new T.MeshStandardMaterial({map:tex,roughness:.82,metalness:.06,vertexColors:true,side:T.DoubleSide})
  // The atlas encodes bare hardware, mineral deposits, old paint and cracked glazing.
  // Reduce the polished component where the pigment is warm oxide, or damp lichen.
  const localHour={value:0}
  material.onBeforeCompile=shader=>{
    shader.uniforms.streetHour=localHour
    shader.uniforms.streetNoise={value:ctx.noise||tex}
    shader.fragmentShader='uniform float streetHour;uniform sampler2D streetNoise;\n'+shader.fragmentShader
      .replace('#include <metalnessmap_fragment>',`
        #include <metalnessmap_fragment>
        float tile=floor(vMapUv.x*8.)+8.*floor((1.-vMapUv.y)*8.);
        float glass=tile==4.?1.:0.,lens=tile==18.?1.:0.;
        float coat=step(7.5,tile)*(1.-step(15.5,tile));
        float plating=tile==19.||tile==0.?1.:0.;
        float rust=smoothstep(.011,.118,sampledDiffuseColor.r-sampledDiffuseColor.b);
        float wear=smoothstep(.012,.091,sampledDiffuseColor.g-sampledDiffuseColor.b);
        float stain=clamp(rust*.92+wear*.28,0.,1.);
        float intact=(1.-stain)*(coat+.93*plating);
        float grime=sampledDiffuseColor.g;
        roughnessFactor=mix(.86,.32+.09*(1.-grime),intact);
        roughnessFactor=mix(roughnessFactor,.12+grime*.16,glass+.8*lens);
        metalnessFactor=.05+.32*intact+.22*plating*(1.-rust)+.34*lens;
        float streetCoat=clamp((.86*intact+.92*glass+.85*lens)*(1.-rust*.75),0.,1.);
        float streetCoatRough=mix(.14,.42,stain);
        if(tile==3.||tile==5.||tile==20.){metalnessFactor=.01;streetCoat=.04;}
        if(tile==1.||tile==22.){metalnessFactor=.19;streetCoat=.12;}
        if(glass>.5)diffuseColor.rgb*=.69;
      `)
      .replace('#include <lights_physical_fragment>',`
        #include <lights_physical_fragment>
        #ifdef USE_CLEARCOAT
          material.clearcoat*=streetCoat;
          material.clearcoatRoughness=max(streetCoatRough,0.0525);
        #endif
      `)
      .replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        normal=perturbNormalArb(-vViewPosition,normal,dHdxy_fwd()*mix(.62-.38*intact-.32*lens,.012,glass),faceDirection);
      `)
      .replace('#include <opaque_fragment>',`
        if(glass+lens+intact>.01){
          vec3 V=normalize(vViewPosition);
          vec3 R=inverseTransformDirection(reflect(-V,normal),viewMatrix);
          vec3 coord=cameraPosition-mat3(transpose(viewMatrix))*vViewPosition;
          float facing=clamp(dot(normal,V),0.,1.);
          float fresnel=pow(1.-facing,4.5);
          float u=atan(R.z,R.x)*.15915494+.5;
          vec2 loca=vec2(u,R.y*.23)+vec2(coord.x+coord.z*.64,coord.y)*.00154;
          vec3 skyline=texture2D(streetNoise,vec2(loca.x,.29)).rgb;
          vec3 canopy=texture2D(streetNoise,loca*2.7).rgb;
          float edge=.13+skyline.x*.28+canopy.b*.18-.112*abs(R.z);
          float sky=smoothstep(edge-.046,edge+.042,R.y);
          vec2 lines=fract(vec2(u*109.,R.y*18.)+vec2(coord.z*.05,coord.y*.09));
          float windows=smoothstep(.03,.17,min(lines.x,1.-lines.x))*smoothstep(.06,.22,min(lines.y,1.-lines.y))*smoothstep(.026,.06,R.y);
          windows*=1.-smoothstep(4.,38.,length(vViewPosition));
          vec3 reflection=mix(vec3(.054,.062,.047),vec3(.11,.155,.13),canopy.g);
          reflection+=vec3(.16,.18,.186)*windows*(.33+.67*skyline.r);
          reflection=mix(reflection,vec3(.858,.96,1.08)*(.81+.32*canopy.r),sky);
          reflection*=streetHour>1.5?vec3(.079,.122,.186):streetHour>.5?vec3(.87,.421,.207):vec3(1.);
          float varnish=(.024+.115*fresnel)*intact;
          float optics=(.123+.39*fresnel)*glass+(.226+.29*fresnel)*lens;
          optics*=.54+.32*canopy.g+clamp(grime*3.2,0.,.61);
          if(glass>.5)outgoingLight+=vec3(.39,.42,.36)*smoothstep(.073,.33,grime)*.63;
          outgoingLight+=reflection*(varnish+optics);
        }
        #include <opaque_fragment>
      `)
  }
  const cells=new Map(), pi=Math.PI, cs=Math.cos,sn=Math.sin
  let x=0,y=0,z=0,c=1,s=0,angle=0,cell=null,detail=false
  let discard=false,baseY=0;
  function locate(X,Y,Z,rot=0,margin=8.95) {
    discard=ruptured(Z,margin)||reserved(X,Z,0,3.8,1.33);
    baseY=altitude(Z,X)
    x=X;y=Y;z=Z;c=cs(rot);s=sn(rot);angle=rot
    const key=Math.floor((x+28)/56)+':'+Math.floor((z+28)/56)
    if(!cells.has(key))cells.set(key,[0,1].map(()=>({p:[],i:[],t:[],col:[],weld:[]})))
    cell=discard?[0,1].map(()=>({p:[],i:[],t:[],col:[],weld:[]})):cells.get(key);detail=false
  }
  const pos=(u,h,v)=>[x+u*c+v*s,y+h,z+v*c-u*s]
  function solid(u,v,w,d,h,bot=0,rot=0) {
    const [X,Y,Z]=pos(u,bot,v)
    if(!discard)block(X,Z,w,d,Y,Y+h,angle+rot)
  }
  function vine(u,h,v,len,width,rot=0) {
    const [X,Y,Z]=pos(u,h,v)
    if(!discard)wild.vine(X,Y,Z,len,width,angle+rot)
  }
  function tufts(u,h,v,r,n,bush=false) {
    const [X,Y,Z]=pos(u,h,v)
    if(!discard&&bush)wild.bush(X,Z,r,Y)
    for(let i=0;i<n;i++)if(!discard)wild.grass(X+(R()-.5)*r,Z+(R()-.5)*r,r*(.5+R()*.6),Y)
  }
  function vert(b,p,a,U,V,q) {
    const [u,h,v]=p
    b.p.push(x+u*c+v*s,y+h+baseY,z+v*c-u*s)
    b.t.push(a[0]+a[2]*U,a[1]+a[3]*V)
    b.col.push(q,q,q)
  }
  function quad(a,b,d,e,m,q=1,t=q) {
    const B=cell[+detail],idx=B.p.length/3,at=uv[m]
    vert(B,a,at,0,0,q);vert(B,b,at,1,0,q);vert(B,d,at,1,1,t);vert(B,e,at,0,1,t)
    B.i.push(idx,idx+1,idx+2,idx,idx+2,idx+3)
  }
  function panel(a,b,d,e,m,u0,v0,u1,v1,q=1,t=q){
    const B=cell[+detail],idx=B.p.length/3,at=uv[m]
    vert(B,a,at,u0,v0,q);vert(B,b,at,u1,v0,q);vert(B,d,at,u1,v1,t);vert(B,e,at,u0,v1,t)
    B.i.push(idx,idx+1,idx+2,idx,idx+2,idx+3)
  }
  function tri(a,b,d,m,q=1) {
    const B=cell[+detail],idx=B.p.length/3,at=uv[m]
    vert(B,a,at,0,0,q);vert(B,b,at,1,0,q);vert(B,d,at,.5,1,q)
    B.i.push(idx,idx+1,idx+2)
  }
  function box(u,h,v,w,H,d,m,q=1) {
    const l=u-w/2,r=u+w/2,b=h-H/2,t=h+H/2,f=v+d/2,k=v-d/2
    quad([l,b,f],[r,b,f],[r,t,f],[l,t,f],m,q*.78,q)
    quad([r,b,k],[l,b,k],[l,t,k],[r,t,k],m,q*.78,q)
    quad([l,b,k],[l,b,f],[l,t,f],[l,t,k],m,q*.78,q)
    quad([r,b,f],[r,b,k],[r,t,k],[r,t,f],m,q*.78,q)
    quad([l,t,f],[r,t,f],[r,t,k],[l,t,k],m,q)
    if(b>.05)quad([l,b,k],[r,b,k],[r,b,f],[l,b,f],m,q*.57)
  }
  function span(a,b,r,m,n=5,top=r,q=1) {
    const [X,Y,Z]=a,A=b[0]-X,B=b[1]-Y,C=b[2]-Z,len=Math.hypot(A,B,C)
    if(len<.0001)return
    const l=Math.hypot(A,C)
    let ux=l>1e-5?C/l:1,uz=l>1e-5?-A/l:0
    const vx=B*uz/len,vy=(C*ux-A*uz)/len,vz=-B*ux/len
    let p=null,q2=null
    for(let j=0;j<=n;j++){
      const ca=cs(j*2*pi/n),sa=sn(j*2*pi/n),U=ux*ca+vx*sa,V=vy*sa,W=uz*ca+vz*sa
      const p1=[X+U*r,Y+V*r,Z+W*r],p2=[b[0]+U*top,b[1]+V*top,b[2]+W*top]
      if(j)quad(p,p1,p2,q2,m,q*.84,q)
      p=p1;q2=p2
    }
  }
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
  function soften(start) {
    const b=cell[+detail]
    b.weld.push([start,b.p.length])
  }
  function joinNormals(b,geo) {
    const n=geo.attributes.normal.array,p=b.p
    for(let [lo,hi] of b.weld) {
      const positions=new Map()
      for(let j=lo;j<hi;j+=3) {
        const key=Math.round(p[j]*1e4)+':'+Math.round(p[j+1]*1e4)+':'+Math.round(p[j+2]*1e4)
        const matches=positions.get(key)
        if(matches)matches.push(j)
        else positions.set(key,[j])
      }
      for(let indices of positions.values()){
        if(indices.length===1)continue
        let u=0,v=0,w=0
        for(let j of indices){u+=n[j];v+=n[j+1];w+=n[j+2]}
        const l=Math.hypot(u,v,w)
        if(l<indices.length*.675)continue
        for(let j of indices){n[j]=u/l;n[j+1]=v/l;n[j+2]=w/l}
      }
    }
  }
  function glass(a,b,d,e,ratio=.4,featured=false) {
    // Missing panes expose dark seats. Irregular surviving shards follow the window plane.
    const f=(t,h)=>mix(mix(a,b,t),mix(e,d,t),h)
    const count=Math.floor(3+ratio*10)
    if(ratio>=.91){quad(a,b,d,e,4,.72,1.35);return}
    const state=seed,B=cell[+detail]
    shardProfile(R,ratio,(...pts)=>{
      const idx=B.p.length/3
      for(const pt of pts)vert(B,f(...pt),uv[4],pt[0],pt[1],featured?1.03:.91)
      B.i.push(idx,idx+1,idx+2)
    })
    seed=state
    for(let i=0;i<count*3+4;i++)R()
  }
  function projector(u,h,v,r,k,smashed=false) {
    const n=14
    const at=(t,rad,depth)=>[u+rad*r*cs(t),h+rad*r*sn(t),v+depth*r*k]
    for(let i=0;i<n;i++){
      const a=i*2*pi/n,b=(i+1)*2*pi/n
      quad(at(a,1.16,-.21),at(b,1.16,-.21),at(b,1.04,.061),at(a,1.04,.061),22,.57)
      quad(at(a,1.04,.061),at(b,1.04,.061),at(b,.93,.079),at(a,.93,.079),19,.92)
      quad(at(a,.93,.079),at(b,.93,.079),at(b,.39,-.06),at(a,.39,-.06),smashed?22:18,.46+.28*cs(a),.84)
      if(smashed&&i>1&&i<11)continue
      quad(at(a,.902,.074),at(b,.902,.074),at(b,.496,.208),at(a,.496,.208),18,.43+.26*sn(a))
      tri(at(a,.496,.208),at(b,.496,.208),[u,h,v+r*.253*k],18,.62+.29*sn(a))
    }
    if(smashed)span([u,h,v],at(.75,.734,.14),.005,1,4)
  }
  function wheel(u,h,v,r,w,side,flat=.78,near=false) {
    if(near){
      // Separate carcass, bead, pressed steel rim and recessed hub. The tread meets
      // the ground in a compressed footprint rather than scaling the whole wheel.
      const n=28, B=cell[0]
      const pt=(t,radius,depth)=>{
        const yy=sn(t)*r*radius,low=Math.max(0,-yy/r-.51)
        const crush=Math.max(.018,h+yy*(.86+.11*flat))
        return [u+side*(depth*w+low*low*r*.372),crush,v+r*radius*cs(t)]
      }
      const roll=(profile,m,q=1)=>{
        const start=B.p.length
        for(let l=0;l<profile.length-1;l++){
          const [rr,d0,k0]=profile[l],[rs,d1,k1]=profile[l+1]
          for(let j=0;j<n;j++){
            let a=j*2*pi/n,b=(j+1)*2*pi/n
            quad(pt(a,rr,d0),pt(b,rr,d0),pt(b,rs,d1),pt(a,rs,d1),m,q*k0,q*k1)
          }
        }
        soften(start)
      }
      roll([[.64,-.53,.39],[.93,-.47,.56],[1,-.38,.67],[1,.34,.7],[.96,.452,.85],[.85,.538,.91],[.705,.527,.72],[.648,.465,.52]],3)
      roll([[.664,.451,.56],[.651,.518,.95],[.62,.542,1.24],[.584,.46,.88],[.536,.366,.5]],1)
      roll([[.595,.446,.72],[.575,.397,1.06],[.55,.381,.64]],0)
      for(let j=0;j<n;j++){
        let a=j*2*pi/n,b=(j+1)*2*pi/n
        const tread=[pt(a+.003,1.004,-.374),pt(b-.068,1.004,-.376),pt(b-.017,1.004,.34),pt(a+.066,1.004,.34)]
        quad(...tread,22,.55)
        quad(pt(a,.832,.546),pt(b,.832,.546),pt(b,.819,.549),pt(a,.819,.549),3,1.28)
        for(let off of [-.187,.135])quad(pt(a,1.013,off),pt(b,1.013,off),pt(b,1.013,off+.049),pt(a,1.013,off+.049),3,.28)
      }
      const pivot=pt(0,0,.373)
      const at=uv[29],ctr=B.p.length/3
      vert(B,pivot,at,.5,.5,.56)
      for(let j=0;j<=n;j++){
        let t=j*2*pi/n
        vert(B,pt(t,.571,.377),at,.5+.272*cs(t),.5+.272*sn(t),.76+.15*sn(t))
        if(j)B.i.push(ctr,ctr+j,ctr+j+1)
      }
      roll([[.341,.366,.83],[.27,.454,1.02],[.176,.482,1.16],[.09,.486,.67]],1)
      for(let i=0;i<5;i++){
        const t=2*pi*(i+.1)/5,pp=pt(t,.222,.421),end=pt(t,.222,.525)
        span(pp,end,r*.049,0,6,r*.046,.95)
        const face=t=>[end[0],end[1]+r*.044*sn(t),end[2]+r*.044*cs(t)]
        for(let j=0;j<6;j++)tri(end,face(j*pi/3),face((j+1)*pi/3),19,.66)
      }
      const hub=pt(0,0,.483)
      for(let i=0;i<10;i++)tri(hub,pt(i*pi/5,.12,.485),pt((i+1)*pi/5,.12,.485),0,.41)
      return
    }
    // Keep a round steel rim inside the compressed tyre. The outer tread
    // flattens at ground level even when the axle sits high on a light van.
    const n=16,B=cell[0],at=uv[29]
    const pt=(j,t,d)=>{
      const a=j*2*pi/n,sy=sn(a),flatSpot=Math.max(0,-sy-.58)
      const ry=t>.8?Math.max(h+.006,r*(.75+flat*.25)):r*.955
      return [u+side*w*(d+Math.sign(d)*flatSpot*flatSpot*(t>.8?.24:0)),
       Math.max(.001,h+ry*t*sy),v+r*t*cs(a)]
    }
    const ring=(t,d,q)=>Array.from({length:n},(_,j)=>{
      const i=B.p.length/3,a=j*2*pi/n
      vert(B,pt(j,t,d),at,.5+.48*t*cs(a),.5+.48*t*sn(a),q)
      return i
    })
    const inside=ring(.56,.292,.72),lip=ring(.643,.493,1.08)
    const ctr=B.p.length/3
    vert(B,[u+side*w*.292,h,v],at,.5,.5,.75)
    for(let j=0;j<n;j++){
      const k=(j+1)%n
      B.i.push(ctr,inside[j],inside[k],inside[j],lip[j],lip[k],inside[j],lip[k],inside[k])
      quad(pt(j,.643,.493),pt(k,.643,.493),pt(k,.896,.513),pt(j,.896,.513),3,.84)
      quad(pt(j,.896,.513),pt(k,.896,.513),pt(k,1,.369),pt(j,1,.369),3,.81,.65)
      quad(pt(j,1,.369),pt(k,1,.369),pt(k,1,-.421),pt(j,1,-.421),3,.61)
      tri([u-side*w*.42,h,v],pt(j,1,-.421),pt(k,1,-.421),22,.39)
    }
    detail=true
    span([u+side*w*.29,h,v],[u+side*w*.55,h,v],r*.246,1,8,r*.162,.7)
    for(let j=0;j<8;j++)tri([u+side*w*.55,h,v],pt(j*2,.17,.55),pt(j*2+2,.17,.55),0,.87)
    detail=false
  }
  function seat(U,H,V,w,high) {
    // Folded seat pan, tilted back with separate padded bolsters, and
    // steel headrest posts visible from the rear through broken glass.
    const back=V-.206,top=H+high
    section(U,w,[[H-.057,V-.211],[H-.067,V+.171],[H+.03,V+.223],
      [H+.076,V+.162],[H+.061,V-.205]],5,.74)
    section(U,w*.91,[[H,back-.056],[H+.023,back+.079],[top-.047,back-.008],
      [top,back-.071],[top-.018,back-.15]],5,.67)
    for(const d of [-1,1]){
      box(U+d*w*.31,H-.103,V,.036,.087,.33,22)
      span([U+d*w*.177,top-.041,back-.081],[U+d*w*.177,top+.086,back-.081],.012,19,5)
    }
    section(U,w*.53,[[top+.046,back-.144],[top+.047,back+.008],
      [top+.161,back+.017],[top+.211,back-.031],[top+.19,back-.16]],22,.74)
  }
  function wreck(X,Z,ang,paint,van=false,hero=false) {
    locate(X,0,Z,ang,10.82)
    const W=van?1:.94, F=van?2.54:2.27, h=van?1.06:.84
    const L=van?1.68:1.425,hood=van?1.92:1.10
    const C=van?1.99:1.391, roofL=van?-2.28:-.90,roofR=van?1.44:.355,A=van?-.54:-.24
    solid(0,0,W*2,F*2,C)
    // Rocker panels terminate at the arches. Rear and front corners taper in plan and elevation.
    // Recess the footwells between axle housings so the seats sit above the floor.
    box(0,.206,0,2*W-.51,.118,2*F-.228,22,.44)
    for(const k of [-1,1]){
      box(0,.372,k*(L+.087),2*W-.558,.31,.996,22,.54)
      box(k*(W-.201),.412,0,.151,.343,2*L-.759,3,.62)
      for(const axle of [-L,L]){
        box(k*(W-.286),.497,axle,.179,.324,.767,22,.58)
        box(k*(W-.162),.666,axle,.326,.047,.79,22,.68)
      }
    }
    box(0,.311,0,.192,.172,2*L,3,.71)
    box(0,h*.564,hood-.031,1.56,h*.76,.194,22,.72)
    const edge=[
      [-F,.245,h-.073,W-.268],[-F+.079,.213,h-.023,W-.103],[-F+.177,.165,h+.011,W-.051],[-L-.40,.148,h+.013,W-.016],
      [-L-.375,.345,h+.018,W-.012],[-L-.263,.553,h+.011,W-.006],[-L,.642,h+.009,W],
      [-L+.25,.539,h+.006,W],[-L+.387,.323,h+.002,W],[-L+.40,.169,h,W],
      [-.68,.16,h-.01,W-.012],[A,.158,h-.018,W-.012],[.237,.147,h-.019,W-.025],[.736,.154,h-.02,W-.014],
      [L-.40,.157,h-.02,W],[L-.38,.34,h-.019,W],[L-.276,.531,h-.022,W],
      [L,.642,h-.036,W],[L+.255,.536,h-.066,W],[L+.393,.32,h-.104,W-.013],
      [L+.404,.171,h-.11,W-.018],[F-.204,.2,h-.158,W-.047],[F-.081,.205,h-.208,W-.124],[F,.216,h-.263,W-.27]
    ]
    const back=van?-2.4:-1.519, rail=W-.073,topW=W-(van?.115:.244)
    for(const k of [-1,1]){
      function sideLine(e,t) {
        const [v,b,u,w]=e
        let dent=hero&&k>0?.108*Math.exp(-((v-.236)**2)*13)*(1-t)*t*4:0
        let v1=v, width=w-.035*(1-t)+.041*sn(t*pi)-dent
        if(hero&&k===1&&v>L+.5) {
          width-=.112*sn(t*pi)*Math.min(1,(v-L-.5)*7)
          v1-=.086*(1-t)*sn(t*pi)*2
        }
        return [k*width,b+t*(u-b),v1]
      }
      const bands=[0,.18,.72,.92,1],values=[.42,.65,.79,.96,.93]
      const flank=cell[0].p.length
      for(let j=1;j<edge.length;j++){
        const [v,b,t,w]=edge[j-1],[v1,b1,t1,w1]=edge[j]
        for(let l=0;l<bands.length-1;l++){
          const B=cell[0],idx=B.p.length/3,at=uv[paint]
          for(let [e,m] of [[j-1,l],[j,l],[j,l+1],[j-1,l+1]]) {
            const p=sideLine(edge[e],bands[m])
            vert(B,p,at,(p[2]+F)/(2*F),Math.max(0,(p[1]-.123)/h),values[m])
          }
          B.i.push(idx,idx+1,idx+2,idx,idx+2,idx+3)
        }
        quad([k*w,t,v],[k*w1,t1,v1],[k*(w1-.101),t1+.051,v1],[k*(w-.101),t+.051,v],paint,.964)
      }
      if(hero)soften(flank)
      for(const axle of [-L,L]){
        wheel(k*(W-.111),hero&&axle<0?.287:.255,axle,.354,.218,k,hero&&axle>0?.714:.795,hero)
        detail=true
        let last
        const arches=hero?18:7
        for(let j=0;j<=arches;j++){
          const a=j*pi/arches,p=[k*(W+.005),.276+.36*sn(a),axle+.393*cs(a)]
          if(j){
            span(last,p,hero?.011:.017,1,hero?5:3)
            if(hero){
              const rim=t=>[k*(W-.098),.276+.376*sn(t),axle+.408*cs(t)]
              quad(last,p,rim(a),rim(a-pi/arches),22,.39)
            }
          }
          last=p
        }
        detail=false
      }
      const p=[k*rail,h+.061,back],a=[k*rail,h+.032,hood],r=[k*topW,C-.05,roofL],t=[k*topW,C-.057,roofR]
      const b=[k*rail,h+.04,A],u=[k*(topW+.018),C,A+.016]
      const ap=mix(a,t,.578);ap[1]+=.024;ap[0]+=k*.017
      const cp=mix(p,r,.485);cp[1]+=.052;cp[0]+=k*.036
      span(p,cp,van?.066:.091,paint,6,.067);span(cp,r,.066,paint,6,.045)
      span(a,ap,.049,paint,6,.041);span(ap,t,.041,paint,6,.035)
      span(r,u,.04,paint,5);span(u,t,.037,paint,5);span(b,u,.042,22,5);span(p,a,.026,3,5)
      span([k*(rail+.028),h+.032,back],[k*(rail+.028),h+.018,hood],.013,19,4)
      tri(p,cp,r,paint,.91);tri(a,ap,t,paint,.81)
      glass(p,b,u,r,hero?.45:R()*.96,hero)
      glass(b,a,t,u,hero?.27:R()*.85,hero)
      if(van){
        const y0=mix(p,b,.57),y1=mix(r,u,.57)
        span(y0,y1,.053,paint)
      }
      detail=true
      for(const idx of [8,10,13]){
        let last=sideLine(edge[idx],0)
        last[0]+=k*.004
        for(let j=1;j<bands.length;j++){
          const p=sideLine(edge[idx],bands[j]);p[0]+=k*.004
          span(last,p,.007,3,3);last=p
        }
      }
      for(const v of [A+.18,Math.max(back+.24,-.81)]){
        const depth=hero&&k>0&&v>A?.02:0
        box(k*(W+.006-depth),h-.117,v,.032,.038,.186,22)
        box(k*(W+.025-depth),h-.109,v,.028,.022,.15,19)
      }
      span([k*(W-.015),.194,-1.015],[k*(W-.016),.175,.995],.038,1,5)
      if(k===1||R()<.52){
        span([k*(W-.062),h+.024,hood-.28],[k*(W+.125),h+.106,hood-.25],.022,1,4)
        if(hero){
          const shell=cell[1].p.length
          const point=(t,r,v)=>[k*(W+.143+r*.104*cs(t)),h+.123+r*.056*sn(t),hood+v]
          for(let j=0;j<12;j++){
            let a=j*pi/6,b=(j+1)*pi/6
            panel(point(a,1,-.28),point(b,1,-.28),point(b,.93,-.213),point(a,.93,-.213),paint,j/12,.23,(j+1)/12,.49)
            panel(point(a,.93,-.213),point(b,.93,-.213),point(b,.55,-.179),point(a,.55,-.179),paint,j/12,.49,(j+1)/12,.64)
            tri(point(a,.55,-.179),point(b,.55,-.179),point(0,0,-.165),paint)
            quad(point(a,1,-.28),point(b,1,-.28),point(b,.872,-.302),point(a,.872,-.302),22)
          }
          soften(shell)
          for(let j=0;j<12;j++)tri(point(j*pi/6,.872,-.302),point((j+1)*pi/6,.872,-.302),point(0,0,-.304),4,.87)
        }else{
          box(k*(W+.143),h+.12,hood-.231,.171,.09,.126,paint)
          box(k*(W+.142),h+.12,hood-.3,.138,.066,.016,4)
        }
      }
      detail=false
    }
    for(const k of [-1,1]){
      const v=k*F, b=k>0?hood:back,t=k>0?roofR:roofL, endH=k>0?h-.263:h-.073
      const winH=h+(k>0?.034:.064),winC=C-(k>0?.057:.05)
      glass([-rail,winH,b],[rail,winH,b],[topW,winC,t],[-topW,winC,t],hero?(k>0?.47:.28):R()*.98,hero)
      const cross=[-1,-.82,-.63,-.17,.23,.49,.65,.82,1]
      const stations=[[b,0,winH-.05,rail+.101],...edge.filter(a=>k*(a[0]-b)>.001).sort((a,b)=>k*(a[0]-b[0]))]
      function upper(e,u) {
        const [v,z0,t,w]=e
        let y=t+.051+(1-u*u)*.027
        if(hero&&k>0){
          const d=Math.min(1,Math.max(0,(v-hood)*2))
          y+=d*(Math.exp(-((u-.23)**2)*20)*.048-Math.exp(-((u-.49)**2)*41)*.098+Math.exp(-((u-.65)**2)*60)*.07)
        }
        return [u*(w-.101),y,v]
      }
      const lid=cell[0].p.length
      for(let j=1;j<stations.length;j++)for(let m=1;m<cross.length;m++){
        const u=cross[m-1],r=cross[m],s1=stations[j-1],s2=stations[j]
        const pts=[upper(s1,u),upper(s1,r),upper(s2,r),upper(s2,u)]
        const B=cell[0],idx=B.p.length/3,at=uv[paint]
        for(let p of pts)vert(B,p,at,(p[0]+W)/(2*W),.12+.857*(p[2]-b)/(v-b),.95)
        B.i.push(idx,idx+1,idx+2,idx,idx+2,idx+3)
      }
      soften(lid)
      const end=stations[stations.length-1]
      for(let j=1;j<cross.length;j++){
        const u=cross[j-1],r=cross[j]
        quad([(W-.27)*u,.194,v],[(W-.27)*r,.194,v],upper(end,r),upper(end,u),paint,.34,.81)
      }
      // Compound bumper curve; the right front corner has pulled away from the crash bar.
      const nose=t=>[t*(W-.034),hero&&k>0?.275-.099*Math.max(0,t)**2:.275,v+k*(.064-.289*Math.abs(t)**5)]
      let prev=nose(-1)
      for(let j=1;j<=10;j++){
        const p=nose(-1+j*.2)
        const q=(p,dy,dz)=>[p[0],p[1]+dy,p[2]+k*dz]
        quad(q(prev,-.084,-.014),q(p,-.084,-.014),q(p,.04,.016),q(prev,.04,.016),1,.54,.91)
        quad(q(prev,.04,.016),q(p,.04,.016),q(p,.071,-.059),q(prev,.071,-.059),paint,.85)
        if(j===1||j===10){
          const end=j===1?prev:p
          quad(q(end,-.084,-.014),q(end,.04,.016),q(end,.071,-.059),q(end,-.051,-.063),22,.57)
          span(q(end,.005,-.032),[end[0]*.91,.261,k*(F-.361)],.022,1,5)
        }
        prev=p
      }
      box(0,.426,v+k*.017,.765,.166,.059,22,.61)
      for(const j of [-1,1]){
        const a=[j*.402,endH-.097,v+k*.042],d=[j*(W-.274),endH-.105,v+k*.039],e=[j*(W-.127),endH-.017,v-.046*k]
        const p=(a,h)=>[a[0],a[1]+h,a[2]]
        const m=k>0?(hero&&j===1?22:18):16
        quad(a,d,p(d,.132),p(a,.091),m)
        quad(d,e,p(e,.092),p(d,.132),m)
        const endcap=[j*(W-.075),endH+.019,v-k*.202]
        quad(e,endcap,p(endcap,.077),p(e,.092),k>0?17:16)
        if(hero){
          span(a,d,.014,22,6,.012,.63)
          span(p(a,.091),p(d,.132),.012,19,6,.013,.81)
          span(p(d,.132),p(e,.092),.012,19,6,.009,.81)
          span(d,e,.012,22,6,.011,.59)
          span(e,endcap,.012,22,6,.011,.58)
          if(k>0) {
            projector(j*.482,endH-.046,v+.056,.048,k,j===1)
            projector(j*.605,endH-.036,v+.058,.055,k)
            for(let f=0;f<6;f++) {
              const loc=mix(e,endcap,(f+.4)/6)
              span(loc,p(loc,.072),.0075,17,4,.006,.88+f*.08)
            }
          }else{
            for(let f=0;f<3;f++){
              const p0=p(a,.023+f*.023),p1=p(d,.024+f*.032)
              span(p0,p1,.013,16,5,.013,.73+f*.23)
            }
          }
        }
        if(hero&&j===1&&k>0) {
          span([.435,endH-.084,v+.049],[.553,endH+.01,v+.053],.013,1,4)
          tri(p(d,.132),p(a,.091),[.537,endH-.033,v+.059],18)
          cable([.485,.463,v+.05],[.728,.404,v+.071],.292,.009)
        }
      }
      detail=true
      for(let j=0;j<4;j++)box(0,.37+.044*j,v+k*.056,.706,.009,.017,19,.74)
      quad([-.197*k,.219,v+k*.091],[.197*k,.193,v+k*.107],[.197*k,.321,v+k*.088],[-.197*k,.347,v+k*.086],27,.8)
      if(k>0)for(let j of [-1,1])span([j*.469,h+.036,hood+.01],[j*.469+.243,h+.089,hood-.032],.012,22,3)
      detail=false
    }
    const sag=hero?.181:R()*.168
    const roof=(u,d)=>{
      const m=d*2-1,w=topW+.018*(1-m*m)
      const dent=sag*(1-u*u)*(1-m*m)*Math.exp(-6*(u-.21)**2-7*(d-.57)**2)
      return [u*w,C+.059*(1-u*u)-.055*m*m-dent,roofL+(roofR-roofL)*d]
    }
    if(hero){
      // The plane tree in aftermath.js grew through this particular saloon.
      // Run the roof skin up to a torn opening, leaving the trunk and fork clear.
      const perimeter=[],corners=[[-1,0],[1,0],[1,1],[-1,1],[-1,0]]
      for(let side=0;side<4;side++)for(let j=0;j<8;j++){
        const [u,d]=mix(corners[side],corners[side+1],j/8)
        const out=roof(u,d),a=(side+j/8)*pi/2-pi*.75
        const v=-.27+(.522+.024*sn(a*7))*sn(a)
        const fork=.241*Math.exp(-((v+.41)**2)*31)
        const x=Math.max(-.681,-.282+(.465+fork+.019*sn(a*11))*cs(a))
        const tip=[x,C+.049+.163*(.5+.5*cs(13*a)),v]
        const bend=mix(out,tip,.69)
        bend[1]=C+.037+.023*sn(a*5)
        const fold=mix(tip,bend,.145);fold[1]-=.033
        perimeter.push({out,tip,bend,fold})
      }
      for(let j=0;j<perimeter.length;j++){
        const p=perimeter[j],q=perimeter[(j+1)%perimeter.length]
        quad(p.out,q.out,q.bend,p.bend,paint,.86,.97)
        quad(p.bend,q.bend,q.tip,p.tip,paint,.94,.71)
        quad(p.tip,q.tip,q.fold,p.fold,1)
        quad(p.fold,q.fold,q.bend,p.bend,22,.58)
        span(p.out,q.out,.021,paint,5)
      }
      for(const d of [0,1])for(let i=0;i<8;i++){
        const u=i*.25-1,v=u+.25
        const bottom=a=>[a*topW,C-.057,d?roofR:roofL]
        quad(bottom(u),bottom(v),roof(v,d),roof(u,d),22)
      }
    }else for(let i=0;i<6;i++)for(let j=0;j<4;j++){
      const u=i/3-1,v=(i+1)/3-1,p=j/4,q=(j+1)/4
      panel(roof(u,p),roof(v,p),roof(v,q),roof(u,q),paint,i/6,p,(i+1)/6,q)
      if(j===0||j===3){
        const k=j===0?0:1
        span(roof(u,k),roof(v,k),.029,paint,4)
        const bottom=a=>[a*topW,C-.057,k===0?roofL:roofR]
        quad(bottom(u),bottom(v),roof(v,k),roof(u,k),22)
      }
    }
    box(0,h-.081,hood-.214,1.69,.2,.401,22,.83)
    if(hero){
      span([0,C-.034,roofR],[0,C-.114,roofR-.044],.013,22,5)
      box(0,C-.134,roofR-.056,.217,.061,.041,22,.73)
      quad([-.094,C-.158,roofR-.081],[.094,C-.158,roofR-.081],[.094,C-.111,roofR-.081],[-.094,C-.111,roofR-.081],4)
      for(let i=0;i<11;i++)box(-.568+i*.027,h+.026,hood-.156,.018,.009,.132,0,.54)
    }
    for(let k of [-1,1]){
      if(hero&&k<0){
        // Only the forward edge and bent slider remain under the tree.
        box(-.411,.414,.237,.62,.129,.143,5,.54)
        span([-.67,.354,.258],[-.726,.562,-.071],.023,1,6)
      }else seat(k*.407,.419,van?.67:.08,.65,.545)
    }
    if(!van){
      box(0,.712,-1.173,1.51,.542,.21,5,.58)
      section(0,1.412,[[.312,-1.11],[.318,-.66],[.455,-.614],[.492,-.717],[.471,-1.11]],5,.73)
      for(const k of [-1,1])box(k*.433,1.037,-1.142,.279,.152,.147,22)
    }
    detail=true
    for(let k of [-1,1]){
      const u=k*(W-.134)
      box(u,h-.148,(hood+back)/2,.05,.342,hood-back-.18,5,.65)
      box(u-k*.057,h-.189,A+.574,.091,.057,.389,22)
      box(u-k*.064,h-.088,A+.755,.048,.045,.112,19)
      span([k*.57,.264,van?.67:.08],[k*.57,.402,van?.67:.08],.043,22,6)
    }
    const gearZ=van?.79:.365
    box(0,.462,gearZ,.137,.14,.356,22)
    span([0,.516,gearZ],[0,.635,gearZ-.039],.018,19,6)
    box(0,.637,gearZ-.039,.063,.064,.059,22)
    const wh=van?1.23:.86
    span([-.419,h-.031,wh],[.154-.57,h+.051,wh-.233],.038,22,5)
    for(let j=0;j<9;j++){
      const pt=t=>[-.41+.183*cs(t),h+.067+.139*sn(t),wh-.23-.084*sn(t)]
      span(pt(j*2*pi/9),pt((j+1)*2*pi/9),.015,22,4)
    }
    detail=false
    if(hero||R()<.37){
      tufts(.017,h-.05,hood-.384,.79,2,true)
      tufts(-.26,C-.02,roofL+.191,.48,1)
      vine(W+.063,C-.159,roofL+.115,.98,.537,pi/2)
    }
    if(hero||R()<.57)tufts(W+.291,0,L-.208,.88,2,hero)
    if(hero&&!discard){
      tufts(-.351,h-.017,hood+.169,.561,2)
      tufts(.314,C-.013,roofL+.492,.684,2,true)
      tufts(-.921,0,-1.54,1.282,3,true)
      vine(.359,h+.013,F+.041,.65,.445)
      vine(W+.04,h+.012,hood-.512,.632,.418,pi/2)
    }
  }
  function bus(X,Z,a,hero=false) {
    locate(X,0,Z,a,14.4)
    solid(0,0,2.52,10.36,3.015)
    // Narrow the frame at the axles; a full-width floor used to cut through the tyres.
    const axles=[-3.02,3.19],well=.592
    box(0,.449,0,1.76,.39,10.05,22,.55)
    box(0,.682,0,1.808,.154,10.2,3)
    for(const z of axles)span([-.98,.443,z],[.98,.443,z],.086,22,8)
    for(const s of [-1,1]){
      for(const [a,b] of [[-5.04,axles[0]-well],[axles[0]+well,axles[1]-well],[axles[1]+well,5.04]]){
        const mid=(a+b)/2
        box(s*1.065,.692,mid,.33,.134,b-a,3)
        const cuts=s<0?[[a,b]]:b<=0?[[a,b]]:a<0?[[a,0],[1.26,b]]:[]
        for(const [u,v] of cuts){
          box(s*1.225,.599,(u+v)/2,.078,.796,v-u,14,.91)
          box(s*1.242,.233,(u+v)/2,.07,.063,v-u,22)
        }
      }
    }
    box(0,2.95,0,2.19,.195,10.14,15)
    const roofRoot=cell[0].p.length
    for(let k of [-1,1])for(let i=0;i<6;i++) {
      const arc=(t,v)=>[k*(1.043+.258*cs(t)),2.864+.182*sn(t),v]
      const a=i*pi/12,b=(i+1)*pi/12
      panel(arc(a,-4.974),arc(a,4.974),arc(b,4.974),arc(b,-4.974),15,0,i/6,1,(i+1)/6,.82,1)
    }
    soften(roofRoot)
    // Folded condenser fairing with a sloping nose, inset fan wells and service grilles.
    box(0,3.086,-1.44,1.97,.103,4.84,22)
    box(0,3.167,-1.67,1.894,.128,4.18,15)
    for(const s of [-1,1]){
      quad([s*.947,3.231,.42],[s*.947,3.103,.42],[s*.918,3.103,.884],[s*.918,3.155,.884],15)
      box(s*.73,3.247,-1.67,.426,.032,4.139,0)
    }
    quad([-.947,3.231,.42],[.947,3.231,.42],[.918,3.155,.884],[-.918,3.155,.884],15)
    quad([-.918,3.155,.884],[.918,3.155,.884],[.918,3.103,.884],[-.918,3.103,.884],15)
    detail=true
    for(let i=0;i<3;i++){
      const z=-3.036+i*1.361,pt=(a,r,y)=>[cs(a)*r,y,z+sn(a)*r]
      for(let j=0;j<20;j++){
        const a=j*pi/10,b=a+pi/10
        tri([0,3.235,z],pt(a,.48,3.235),pt(b,.48,3.235),22,.39)
        quad(pt(a,.441,3.236),pt(b,.441,3.236),pt(b,.477,3.281),pt(a,.477,3.281),1)
        if(j%2===0)quad(pt(a,.084,3.255),pt(a+.5,.43,3.26),pt(a+.84,.42,3.248),pt(a+.34,.084,3.249),0)
      }
      for(let j=-4;j<=4;j++){
        const t=j*.095,d=Math.sqrt(.471**2-t*t)
        quad([-d,3.283,z+t],[d,3.283,z+t],[d,3.283,z+t+.012],[-d,3.283,z+t+.012],19)
      }
      for(const s of [-1,1])for(let j=-5;j<=5;j++){
        const t=z+j*.104
        quad([s*.568,3.267,t],[s*.892,3.267,t],[s*.892,3.267,t+.055],[s*.568,3.267,t+.055],22,.54)
      }
    }
    detail=false
    for(let k of [-1,1]) {
      for(let j=0;j<8;j++){
        const v=-5.04+j*1.26,v2=v+1.26
        const door=k>0&&(j===4||j===7)
        if(!door){
          box(k*1.226,1.175,v+.63,.076,.362,1.26,15)
          const pane=1.233*k
          glass([pane,1.412,v+.038],[pane,1.412,v2-.038],[pane,2.245,v2-.038],[pane,2.245,v+.038],j%4===0?.95:R()*.68,hero&&k<0&&j%2===1)
          // Vent glass slides in a second channel, with some panes left ajar.
          const gap=(j+Math.round(X)+k)%3===0?.293:.012
          for(const [x,a,b] of [[pane,v+.038,v+.646],[pane+.019*k,v+.618+gap,v2-.038]]){
            quad([x,2.271,a],[x,2.271,b],[x,2.61,b],[x,2.61,a],4,.95)
            box(x,2.44,a,.037,.34,.026,22)
          }
          box(k*1.231,2.259,v+.63,.094,.045,1.26,1)
          box(k*1.197,1.373,v+.63,.173,.077,1.26,22)
          box(k*1.167,1.66,v+.635,.03,.046,1.261,17,.72)
        }else{
          // Twin leaves sit in rubber gaskets. Keep the door closed to match the hull.
          for(const center of [v+.337,v+.923]){
            for(const s of [-1,1])box(1.256,1.424,center+s*.267,.093,2.342,.057,22)
            box(1.251,.488,center,.076,.461,.482,14)
            box(1.251,2.539,center,.076,.143,.482,22)
            box(1.247,1.336,center,.086,.102,.492,17)
            for(const [lo,hi] of [[.704,1.298],[1.381,2.48]]){
              quad([1.239,lo,center-.243],[1.239,lo,center+.243],[1.239,hi,center+.243],[1.239,hi,center-.243],4,.63,1.06)
            }
          }
          box(1.278,.206,v+.63,.113,.081,1.246,22)
          box(1.254,2.631,v+.63,.126,.153,1.26,0)
        }
        box(1.232*k,2.082,v,.128,1.698,.088,22)
        box(1.236*k,2.732,v+.63,.113,.268,1.26,15)
        if(!door&&j!==7){
          // Suspended seat pan, inclined backrest and grab loop.
          const u=.786*k,z=v+.48,lift=j===1||j===2||j===6?.15:0
          box(u,.899+lift,z,.634,.116,.442,5,.79)
          const back=(s,t,d)=>[u+s*(.317-t*.043),.911+lift+t*.596,z-.175-t*.094+d]
          for(const s of [-1,1])
            quad(back(s,0,0),back(s,1,0),back(s,1,-.068),back(s,0,-.091),14)
          quad(back(-1,0,0),back(1,0,0),back(1,1,0),back(-1,1,0),5)
          quad(back(1,0,-.091),back(-1,0,-.091),back(-1,1,-.068),back(1,1,-.068),21)
          quad(back(-1,1,0),back(1,1,0),back(1,1,-.068),back(-1,1,-.068),14)
          box(u,.807+lift*.5,z,.193,.115+lift,.28,22)
          detail=true
          for(const s of [-1,1])span(back(s*.57,1,-.034),back(s*.57,1.17,-.034),.018,17,5)
          span(back(-.59,1.17,-.034),back(.59,1.17,-.034),.019,17,5)
        }
        detail=true
        if(j%2===0)span([.52*k,.75,v+.46],[.52*k,2.84,v+.46],.027,17)
        if(j<7&&j!==3) {
          for(let dv of [.205,.822]){
            const u=.506*k,t=v+dv,d=(dv>.5?1:-1)*.047
            span([u,2.589,t],[u+d,2.4,t-.032],.016,0,4)
            span([u+d,2.4,t-.032],[u+d,2.265,t-.12],.015,17,4)
            span([u+d,2.4,t-.032],[u+d,2.265,t+.052],.015,17,4)
            span([u+d,2.265,t+.052],[u+d,2.265,t-.12],.019,1,4)
          }
        }
        detail=false
      }
      span([.513*k,2.59,-4.88],[.513*k,2.59,4.59],.028,17,6)
      span([.282*k,1.16,4.697],[.282*k,2.575,4.697],.021,19,6)
      span([k*1.14,1.154,4.012],[k*1.14,1.875,4.012],.024,17,6)
      span([k*1.14,1.875,4.012],[k*.328,1.875,4.012],.024,17,6)
      span([k*.328,1.875,4.012],[k*.328,1.044,4.012],.024,17,6)
      for(const e of axles){
        wheel(1.087*k,.443,e,.502,.338,k,.885,hero)
        // A rolled return joins the outer skin to a curved dark inner wheel housing.
        const rim=(angle,x)=>[x*k,.443+.531*sn(angle),e+well*cs(angle)]
        const sections=hero?18:12
        const start=cell[0].p.length
        for(let j=0;j<sections;j++){
          const a=j*pi/sections,b=(j+1)*pi/sections
          const A=rim(a,1.264),B=rim(b,1.264)
          const lip=t=>[k*1.289,.443+.501*sn(t),e+(well-.027)*cs(t)]
          panel(A,B,[B[0],.997,B[2]],[A[0],.997,A[2]],14,j/sections,0,(j+1)/sections,1,.59,.95)
          quad(A,B,lip(b),lip(a),1,.92,.73)
          quad(lip(a),lip(b),rim(b,.886),rim(a,.886),22,.53,.27)
        }
        soften(start)
        for(const q of [-1,1])box(k*1.089,.324,e+q*well,.35,.24,.048,22)
        detail=true
        for(let j=0;j<8;j++){
          const t=j*pi/4
          span([k*1.254,.443+.107*sn(t),e+.107*cs(t)],[k*1.286,.443+.107*sn(t),e+.107*cs(t)],.017,0,6)
        }
        detail=false
      }
      for(const [a,b] of (k<0?[[-5.04,5.04]]:[[-5.04,0],[1.26,3.78]]))
        box(k*1.274,.999,(a+b)/2,.026,.067,b-a,17)
      if(k<0)quad([-1.28,.533,-1.66],[-1.28,.533,1.66],[-1.28,.956,1.66],[-1.28,.956,-1.66],31)
      for(const dir of [-1,1]){
        const corner=(t,h,r=.235)=>[k*(1.052+r*sn(t)),h,dir*(4.957+(r-.015*Math.max(0,h-1.13))*cs(t))]
        for(let [lo,hi,r0,r1,mat] of [[.214,1.164,.235,.235,14],[1.164,2.91,.236,.241,15],[.239,.462,.254,.273,1],[.462,.494,.273,.221,0],[.96,1.017,.247,.245,17]]){
          const begin=cell[0].p.length
          for(let j=0;j<7;j++){
            const a=j*pi/14,b=(j+1)*pi/14
            panel(corner(a,lo,r0),corner(b,lo,r0),corner(b,hi,r1),corner(a,hi,r1),mat,j/7,0,(j+1)/7,1,.67,.95)
          }
          soften(begin)
        }
        const cornerCap=cell[0].p.length
        for(let j=0;j<7;j++){
          const a=j*pi/14,b=(j+1)*pi/14
          panel(corner(a,2.901,.251),corner(b,2.901,.251),corner(b,3.012,.179),corner(a,3.012,.179),15,j/7,.18,(j+1)/7,.54)
          panel(corner(a,3.012,.179),corner(b,3.012,.179),corner(b,3.048,.065),corner(a,3.048,.065),15,j/7,.54,(j+1)/7,.79)
          tri(corner(a,3.048,.065),corner(b,3.048,.065),[k*1.051,3.047,dir*4.953],15)
        }
        soften(cornerCap)
        span(corner(.62,1.2,.237),corner(.62,2.898,.248),.024,1,5)
        span(corner(.024,1.15,.237),corner(.024,2.898,.245),.026,22,6)
        span(corner(1.46,1.158,.236),corner(1.46,2.89,.246),.023,22,6)
      }
      span([1.173*k,2.683,5.07],[1.457*k,2.727,5.509],.031,0)
      const drop=hero&&k>0?.116:0
      span([1.457*k,2.727,5.509],[1.463*k,2.655-drop,5.52],.026,1)
      box(1.463*k,2.502-drop,5.52,.178,.464,.126,22)
      box(1.463*k,2.537-drop,5.45,.149,.335,.021,4)
      box(1.463*k,2.323-drop,5.45,.149,.067,.022,19,.74)
      const end=5.115*k
      box(0,.68,end,2.108,.948,.144,14)
      box(0,.349,end,2.108,.201,.235,1)
      box(0,2.725,end,2.108,.423,.157,22)
      box(0,1.166,end,2.108,.136,.143,15)
      span([-1.052,2.941,k*5.128],[1.052,2.941,k*5.128],.064,15,8)
      span([-1.052,2.897,k*5.153],[1.052,2.897,k*5.153],.032,22,8)
      span([-1.052,.481,k*5.208],[1.052,.481,k*5.208],.026,0,6)
      span([-1.052,1.205,k*5.185],[1.052,1.205,k*5.185],.015,22,6)
      box(0,.702,5.206*k,1.23,.331,.056,22)
      for(let i=0;i<5;i++)box(0,.556+.072*i,5.242*k,1.243,.021,.022,0)
      for(const j of [-1,1]){
        box(.888*j,.714,5.202*k,.436,.243,.085,k>0?22:16,.71)
        box(1.073*j,.708,5.237*k,.078,.195,.053,17)
        if(k>0){
          projector(.779*j,.715,5.257,.079,k)
          projector(.953*j,.715,5.257,.063,k,j===1)
          for(let i=0;i<4;i++)span([1.034*j,.644+i*.046,5.267],[1.107*j,.644+i*.046,5.264],.011,17,5)
        }else{
          for(let i=0;i<3;i++)span([.689*j,.646+i*.057,-5.248],[1.019*j,.646+i*.057,-5.248],.017,16,5)
        }
        span([.681*j,.825,5.245*k],[1.092*j,.825,5.245*k],.016,0,5)
        span([.681*j,.59,5.245*k],[1.092*j,.59,5.245*k],.013,22,5)
        for(let i=0;i<3;i++)box(j*(.456+i*.248),.355,k*5.241,.039,.043,.039,0)
      }
      quad([-1.035*k,2.539,5.198*k],[1.035*k,2.539,5.198*k],[1.035*k,2.914,5.198*k],[-1.035*k,2.914,5.198*k],26,1.25)
      quad([-.238*k,.268,5.243*k],[.238*k,.268,5.243*k],[.238*k,.447,5.243*k],[-.238*k,.447,5.243*k],27)
      glass([-1.082,1.211,5.149*k],[1.082,1.211,5.149*k],[1.082,2.54,5.082*k],[-1.082,2.54,5.082*k],k>0?.58:.93,hero)
      for(let j of [-1,1]){
        span([1.063*j,1.181,5.148*k],[1.063*j,2.541,5.089*k],.055,22,6)
        span([1.119*j,1.181,5.148*k],[1.114*j,2.541,5.089*k],.014,19,6)
      }
    }
    box(0,1.135,4.684,2.44,.233,.797,3)
    span([-.218,1.231,5.123],[-.098,2.639,5.048],.027,0,5)
    // Keep the driver's station opposite the boarding door.
    seat(-.631,1.024,4.223,.598,.64)
    box(-.631,.869,4.223,.284,.221,.313,22)
    span([-.694,1.157,4.907],[-.694,1.338,4.611],.043,0,5)
    box(-.694,1.338,4.611,.12,.08,.096,3)
    for(let i=0;i<11;i++){
      const p=a=>[-.694+.238*cs(a),1.338+.133*sn(a),4.614-.141*sn(a)]
      span(p(i*2*pi/11),p((i+1)*2*pi/11),.017,22,4)
      if(i===0||i===5||i===8)span([-.694,1.338,4.611],p(i*2*pi/11),.019,3,4)
    }
    // Missing engine access hatch, louvres and corroded seams.
    box(-1.273,.638,-4.431,.034,.624,.982,22,.55)
    for(let i=0;i<8;i++)box(-1.303,.412+i*.067,-4.427,.024,.021,.927,0,.91)
    quad([-1.292,.312,-4.924],[-1.33,.312,-3.946],[-1.589,.681,-4.018],[-1.464,.788,-4.911],14,.8)
    for(let i=1;i<8;i++){
      const v=-5.04+i*1.26
      if(i!==6)span([-1.272,.247,v],[-1.272,1.009,v],.009,3,4)
      box(-1.281,.926,v+.334,.02,.025,.165,0)
    }
    for(let k of [-1,1]){
      span([.52*k,1.215,5.184],[.52*k+.452,1.57,5.151],.018,22,4)
      span([.52*k-.097,1.574,5.152],[.52*k+.601,1.571,5.159],.023,3,4)
    }
    for(let j=0;j<9;j++) {
      const v=R()*10-5
      vine(-1.32,3.014,v,.418+R()*2,.25+R()*.664,-pi/2)
      tufts(-.84,3.018,v,.67+R()*.44,2,j%3===0)
    }
    vine(.818,2.977,5.24,2.019,.739)
    vine(-.956,2.988,5.252,.989,.46)
    tufts(.312,3.023,4.54,.881,2,true)
    tufts(-1.45,0,2.554,1.23,3,true)
    if(hero){
      tufts(-.553,1.2,4.716,.824,2,true)
      tufts(1.044,0,5.339,.81,2,true)
      tufts(-1.348,0,-1.415,1.313,2,true)
      const [tx,ty,tz]=pos(.198,3.052,-3.95)
      wild.tree(tx,tz,6.1,ty)
    }
  }
  // Extruded convex section in the local height/depth plane. Keep the end
  // grain and the underside on public furniture visible from either pavement.
  function section(u,w,path,m,q=1){
    const side=(i,k)=>[u+k*w/2,...path[i]]
    for(let i=0;i<path.length;i++){
      const j=(i+1)%path.length
      quad(side(i,-1),side(i,1),side(j,1),side(j,-1),m,q*.84,q)
      if(i>0&&j!==0)for(const k of [-1,1])tri(side(0,k),side(i,k),side(j,k),m,q*.76)
    }
  }
  function bench(X,Z,rot) {
    locate(X,.16,Z,rot);solid(0,0,1.74,.591,.847)
    for(let k of [-1,1]){
      const u=.67*k
      box(u,.025,0,.135,.05,.535,22)
      for(const d of [-1,1])span([u,.043,d*.194],[u,.375,d*.088],.044,1,6,.028)
      box(u,.372,0,.082,.064,.502,22)
      span([u,.36,-.217],[u,.918,-.371],.032,1,6,.025)
      span([u,.386,.168],[u,.597,.186],.026,0)
      span([u,.597,.186],[u,.663,.135],.026,0)
      span([u,.663,.135],[u,.654,-.271],.026,0)
      box(u,.686,-.05,.081,.035,.347,2)
    }
    box(0,.298,-.087,1.34,.039,.037,22)
    for(let i=-2;i<=2;i++)box(0,.426+.003*i*i,.11*i,1.862,.056,.092,2)
    for(let i=0;i<3;i++)if(i!==1||R()<.8){
      const h=.596+i*.129,v=-.231-i*.035
      section(0,1.86,[[h-.056,v-.008],[h-.044,v+.036],[h+.055,v+.009],[h+.043,v-.036]],2)
      detail=cell[1].p.length>0
      for(let d of [-1,1])box(d*.67,h,v+.024,.022,.021,.014,19)
      detail=false
    }
    if(R()<.51)tufts(.571,0,.19,.723,2)
  }
  function shelter(X,Z,rot,hero=false) {
    locate(X,.16,Z,rot)
    solid(0,-.55,5.41,.148,2.51)
    // Rolled standing-seam canopy: crown, folded front lip and a rear gutter.
    const crown=v=>2.664-.16*(v-.115)**2
    const sheet=(s,v,dy=0)=>[s*2.845,crown(v)+dy,v]
    for(let i=0;i<8;i++){
      const a=-.79+.209*i,b=a+.209
      quad(sheet(-1,a),sheet(1,a),sheet(1,b),sheet(-1,b),21)
      for(const s of [-1,1])quad(sheet(s,a),sheet(s,b),sheet(s,b,-.065),sheet(s,a,-.065),21)
    }
    for(const v of [-.79,.882])quad(sheet(-1,v),sheet(1,v),sheet(1,v,-.065),sheet(-1,v,-.065),21)
    // Broad inner panels register as shelter in the rain height map. Narrow
    // ribs and seams alone fall below the rasterizer's coverage threshold.
    for(let i=0;i<4;i++){
      const a=-.79+.418*i,b=a+.418
      quad(sheet(-1,b,-.065),sheet(1,b,-.065),sheet(1,a,-.065),sheet(-1,a,-.065),21,.77)
    }
    section(0,5.72,[[2.509,.788],[2.593,.833],[2.563,.936],[2.285,.936],[2.271,.85]],14)
    box(0,2.315,.94,5.68,.029,.017,19)
    box(0,2.491,-.809,5.71,.045,.214,0)
    box(0,2.536,-.903,5.71,.101,.027,21)
    for(let j=-1;j<=1;j++){
      const u=2.62*j
      box(u,1.261,-.544,.107,2.522,.113,21)
      box(u,.066,-.544,.19,.132,.163,1)
      box(u,2.426,.078,.115,.129,1.49,21)
      span([u,2.011,-.521],[u,2.405,.685],.043,0,8)
      detail=cell[1].p.length>0
      box(u,2.016,-.475,.122,.163,.052,0)
      box(u,2.348,.672,.129,.054,.21,0)
      for(let i=0;i<6;i++){
        const a=-.78+.273*i,b=a+.273
        span([u,crown(a),a],[u,crown(b),b],.018,0,5)
      }
      detail=false
    }
    span([-2.63,2.48,-.809],[-2.63,2.29,-.65],.041,0,8)
    span([-2.63,2.29,-.65],[-2.63,.19,-.65],.041,0,8)
    span([-2.63,.19,-.65],[-2.63,.103,-.771],.041,0,8)
    for(let k of [-1,1]){
      const u=k*1.311
      box(u,1.424,-.554,2.536,1.444,.059,22,.58)
      quad([u-1.226,.758,-.518],[u+1.226,.758,-.518],[u+1.226,2.09,-.518],[u-1.226,2.09,-.518],25)
      for(const d of [-1,1]){
        box(u,1.424+d*.701,-.543,2.539,.073,.135,0)
        box(u+d*1.238,1.424,-.543,.06,1.392,.137,0)
        box(u+d*.681,1.424,-.601,.063,1.374,.041,21)
        const leg=u+d*.847
        box(leg,.041,-.151,.179,.082,.463,22)
        span([leg,.058,-.151],[leg,.376,-.151],.061,21,8,.044)
        box(leg,.397,-.151,.112,.058,.452,0)
      }
      // Separate seat slats with a rolled leading edge and fixed arm rests.
      for(let i=0;i<3;i++)box(u,.454,-.326+i*.117,2.46,.061,.105,2)
      section(u,2.46,[[.425,-.033],[.485,-.033],[.485,.039],[.462,.083],[.425,.083]],2)
      detail=cell[1].p.length>0
      for(let i of [-1,0,1]){
        if(hero&&k>0&&i===0)continue // two cases rest on this bench
        const a=u+i*1.144
        span([a,.455,.018],[a,.652,.018],.022,0,7)
        span([a,.652,.018],[a,.708,-.058],.022,0,7)
        span([a,.708,-.058],[a,.708,-.366],.022,0,7)
        span([a,.708,-.366],[a,.455,-.366],.022,0,7)
      }
      box(u,2.529,.154,1.494,.069,.17,0)
      box(u,2.486,.154,1.383,.038,.12,18)
      detail=false
      solid(k*1.318,-.147,2.48,.441,.48)
    }
    if(hero){
      box(0,2.435,.963,1.537,.335,.072,22)
      quad([-.736,2.294,1.002],[.736,2.294,1.002],[.736,2.576,1.002],[-.736,2.576,1.002],32)
    }
    tufts(.87,crown(.241),.241,.77,2,true)
    vine(-2.328,2.574,.945,1.89,.824)
    vine(1.461,2.56,.94,.736,.665)
    if(hero)tufts(2.181,0,-.05,1.015,2,true)
  }
  function cable(p,q,dip,r=.018) {
    let prev=p
    for(let j=1;j<=13;j++){
      const t=j/13,a=mix(p,q,t)
      a[1]-=dip*4*t*(1-t)
      span(prev,a,r,3,3)
      prev=a
    }
  }
  ctx.streetLights=[];ctx.crossings=[];
  function lamp(X,Z,rot,lean=.212) {
    locate(X,.16,Z,rot)
    const h=7.42+R()*1.23
    solid(0,0,.218,.221,h)
    box(0,.112,0,.358,.224,.356,7)
    box(0,.247,0,.324,.049,.317,1)
    span([0,.222,0],[lean*.201,h*.22,0],.122,1,6,.086)
    span([lean*.201,h*.22,0],[lean,h,0],.089,0,6,.062)
    span([lean,h,0],[lean,h+.29,.774],.058,0,6,.055)
    span([lean,h+.29,.774],[lean,h+.385,1.876],.054,0,6,.044)
    section(lean,.405,[[h+.312,1.718],[h+.308,2.462],[h+.36,2.526],
      [h+.452,2.318],[h+.475,1.927],[h+.409,1.718]],0)
    section(lean,.312,[[h+.301,1.791],[h+.25,1.908],[h+.25,2.351],[h+.303,2.431],[h+.317,1.791]],18,.72)
    detail=cell[1].p.length>0
    for(let d of [-1,1]){
      box(d*.111,.287,d*.11,.042,.044,.042,19)
      box(lean+d*.187,h+.312,2.104,.036,.048,.722,1)
    }
    box(lean*.048,.61,.104,.105,.385,.026,22,.86)
    box(lean*.048,.61,.122,.089,.34,.017,0)
    detail=false
    if(!discard&&Math.abs(X)<12&&Math.abs(Z)<80)ctx.streetLights.push([...pos(lean,h+.25,2.109),rot]);
    if(R()<.14)vine(lean,h+.381,2.144,1.425,.427)
    return pos(lean,h,0)
  }
  function wayfinding(anchor) {
    locate(-9.46,.16,33.52,-.042)
    solid(0,0,.352,.35,7.36)
    box(0,.204,0,.586,.41,.562,7)
    span([0,.337,0],[.294,7.518,0],.181,0,9,.128)
    for(const h of [5.45,6.899]){
      span([.222,h,0],[7.141,h-.336,0],.091,0,8,.066)
      span([.219,h-.459,0],[1.945,h-.084,0],.051,1,6)
    }
    const a=1.703,b=7.004
    quad([a,4.968,.141],[b,4.693,.141],[b,7.188,.141],[a,7.454,.141],24,1.27)
    quad([b,4.693,.087],[a,4.968,.087],[a,7.454,.087],[b,7.188,.087],0)
    span([a,4.968,.134],[b,4.693,.134],.042,0)
    span([a,7.454,.136],[b,7.188,.136],.042,0)
    vine(1.934,7.47,.225,3.531,1.071)
    vine(2.829,7.404,.209,1.221,.94)
    vine(6.76,7.214,.196,1.162,.446)
    vine(.278,6.875,.164,4.341,.845)
    const dx=anchor[0]-x,dz=anchor[2]-z,ex=dx*c-dz*s,ez=dx*s+dz*c
    cable([.298,7.333,0],[ex,anchor[1]-y-.142,ez],2.639,.026)
    cable([.298,7.373,0],[ex,anchor[1]-y,ez],1.466,.014)
  }
  function signal(X,Z,rot,long=false) {
    locate(X,.16,Z,rot)
    solid(0,0,.219,.225,5.97)
    span([0,0,0],[.138,6.123,0],.128,0,6,.089)
    if(long)span([.143,5.804,0],[5.117,5.582,0],.092,0,6,.069)
    const u=long?4.71:.124,Y=long?5.299:3.331
    if(!discard&&Math.abs(X)<13&&Math.abs(Z)<78)ctx.crossings.push([...pos(u,Y,.309),rot]);
    box(u,Y,.107,.489,1.354,.22,22)
    for(let j=0;j<3;j++){
      const h=Y+.387-j*.404
      span([u,h,.179],[u,h,.3],.168,3,8)
      box(u,h+.154,.358,.331,.041,.354,22)
      for(let k=0;k<8;k++){
        const p=t=>[u+.149*cs(t),h+.149*sn(t),.295]
        tri([u,h,.295],p(k*pi/4),p((k+1)*pi/4),[16,17,14][j],.24)
      }
    }
    if(R()<.41)vine(u,Y+.68,.348,1.465,.487)
    if(long) {
      box(.316,2.438,.094,1.157,.526,.072,0)
      quad([-.232,2.196,.139],[.864,2.196,.139],[.864,2.674,.139],[-.232,2.674,.139],28)
    }
  }
  function bike(X,Z,rot,y0=.16) {
    locate(X,y0,Z,rot)
    const axle=[0,.105,0],stem=[.086,.16,.438],seat=[.171,.143,-.21]
    for(let k of [-1,1]){
      const p=a=>[.328*cs(a),.054,k*.559+.328*sn(a)]
      for(let j=0;j<16;j++){
        let a=j*pi/8
        span(p(a),p(a+pi/8),.019,3,4)
        if(j%2===0)span([0,.076,k*.559],p(a),.005,0,3)
      }
      span([0,.086,.559*k],k>0?stem:seat,.017,1)
    }
    span([0,.079,-.559],axle,.018,1)
    span(stem,seat,.023,17);span(stem,axle,.021,17);span(seat,axle,.021,1)
    box(.203,.149,-.221,.133,.079,.226,3)
    span(stem,[.262,.19,.319],.022,1)
    span([.232,.026,.325],[.279,.369,.315],.018,22)
  }
  function hydrant(X,Z,rot) {
    locate(X,.16,Z,rot);solid(0,0,.308,.304,.796)
    // Cast-iron hydrant, stepped flanges, two outlets and a chained hose cap.
    const stack=[[0,.155],[.056,.155],[.089,.117],[.541,.111],[.565,.148],
      [.584,.148],[.593,.126],[.603,.147],[.632,.147],[.694,.126],[.747,.072],[.75,.034]]
    for(let i=1;i<stack.length;i++){
      const [a,r]=stack[i-1],[b,t]=stack[i]
      span([0,a,0],[0,b,0],r,i===1||i===6?1:16,12,t)
    }
    box(0,.773,0,.066,.059,.067,1)
    for(const k of [-1,1]){
      span([k*.06,.424,0],[k*.173,.424,0],.085,16,10,.072)
      span([k*.159,.424,0],[k*.209,.424,0],.093,1,10,.091)
      span([k*.209,.424,0],[k*.224,.424,0],.091,16,10,.038)
      box(k*.23,.424,0,.039,.061,.061,0)
      detail=cell[1].p.length>0
      cable([k*.201,.415,.073],[k*.088,.55,.09],.172,.006)
      for(const d of [-1,1])box(k*.089,.64,d*.089,.025,.033,.025,19)
      detail=false
    }
    span([0,.333,.06],[0,.333,.172],.096,16,12,.089)
    span([0,.333,.172],[0,.333,.22],.102,1,12)
    span([0,.333,.22],[0,.333,.246],.102,16,12,.027)
    box(0,.333,.254,.06,.06,.053,19)
  }
  function bin(X,Z,rot) {
    locate(X,.16,Z,rot);solid(0,0,.97,.448,1.022)
    box(0,.075,0,.953,.066,.422,22)
    for(const d of [-1,1]){
      box(d*.34,.031,0,.114,.062,.395,0)
      const u=d*.224
      box(u,.373,-.187,.417,.533,.047,21)
      box(u,.693,-.146,.422,.53,.024,22,.38)
      box(u,.366,.185,.411,.519,.038,21)
      // Recessed mouth with visible throat and rolled rim.
      section(u,.411,[[.592,.161],[.637,.227],[.689,.221],[.553,-.113],[.511,-.112]],0,.73)
      box(u,.683,.213,.416,.037,.056,19)
      detail=cell[1].p.length>0
      for(const s of [-1,1]){
        box(u+d*.18,.375+s*.158,.217,.022,.09,.028,1)
        box(u,.375+s*.222,.212,.318,.021,.029,0)
      }
      box(u-d*.106,.481,.229,.083,.024,.044,19)
      for(let j=-2;j<=2;j++)box(u+j*.057,.321,.209,.017,.127,.013,22)
      detail=false
    }
    for(let i of [-1,0,1])box(i*.461,.489,0,.042,.845,.447,1)
    section(0,1.043,[[.892,-.251],[.875,.251],[.924,.263],[1.013,.081],
      [1.013,-.089],[.935,-.265]],0)
    box(0,.907,.26,1.028,.028,.018,19)
    if(R()<.51)tufts(.231,.915,0,.45,1)
  }
  function barricade(X,Z,rot) {
    locate(X,0,Z,rot);solid(0,0,1.836,.309,.815)
    for(let k of [-1,1]){
      box(k*.708,.425,0,.068,.822,.094,1)
      box(k*.708,.094,0,.217,.126,.666,7)
    }
    box(0,.632,0,1.874,.339,.099,30)
    box(0,.337,0,1.824,.107,.081,2)
  }
  function fallen(X,Z,rot) {
    locate(X,0,Z,rot)
    span([0,.103,-2.61],[0,.103,2.67],.089,0,7,.051)
    box(0,.142,-2.608,.311,.286,.118,1)
    box(.132,.137,2.501,.564,.258,.476,22)
    span([0,.103,2.612],[1.624,.105,3.535],.054,1,6)
    tufts(.635,0,3.241,.771,1)
  }
  function looseDoor(X,Z,rot,paint) {
    locate(X,0,Z,rot)
    box(0,.071,0,.967,.093,.611,paint)
    box(-.283,.126,-.118,.168,.029,.045,0)
    span([-.46,.08,-.27],[-.415,.14,-.837],.028,paint)
    span([.46,.08,-.27],[.21,.116,-.837],.028,paint)
    span([-.415,.14,-.837],[.21,.116,-.837],.021,22)
    glass([-.46,.107,-.27],[.46,.107,-.27],[.21,.116,-.837],[-.415,.14,-.837],.52)
  }
  function microvan(X,Z,rot,paint=10) {
    locate(X,0,Z,rot)
    solid(0,0,1.62,3.92,1.88)
    const W=.77,roof=1.82,front=1.24,rear=-1.22,well=.366
    // A narrow spine, four wheel wells and folded arch lips.
    box(0,.306,0,1.096,.222,3.58,22,.62)
    box(0,.443,0,1.12,.085,3.69,3,.78)
    for(const z of [front,rear]){
      span([-.63,.29,z],[.63,.29,z],.057,22,6)
      for(const s of [-1,1]){
        box(s*.541,.503,z,.038,.432,.733,22,.6)
        box(s*.63,.689,z,.176,.057,.733,22,.6)
        const arc=(a,r,u)=>[s*u,.29+r*sn(a),z+r*cs(a)]
        for(let i=0;i<8;i++){
          const a=i*pi/8,b=a+pi/8
          const A=arc(a,well,W),B=arc(b,well,W),C=arc(a,.34,.792),D=arc(b,.34,.792)
          quad(A,B,[B[0],.721,B[2]],[A[0],.721,A[2]],paint,.74,.96)
          quad(A,B,D,C,paint,1.08)
          quad(C,D,arc(b,.34,.56),arc(a,.34,.56),3,.43)
        }
      }
    }
    for(const [a,b] of [[-1.833,rear-well],[rear+well,front-well],[front+well,1.833]]){
      for(const s of [-1,1]){
        box(s*.671,.5055,(a+b)*.5,.198,.431,b-a,paint,.93)
        box(s*.673,.274,(a+b)*.5,.203,.053,b-a,22,.86)
      }
    }
    // The front and rear glazing sit in actual openings.
    for(const s of [-1,1]){
      box(0,.659,s*1.862,1.342,.789,.114,paint)
      box(0,.356,s*1.946,1.574,.203,.143,22,.89)
      for(const k of [-1,1]){
        const p=[k*W,.31,s*1.833],q=[k*.671,.31,s*1.919]
        quad(p,q,[q[0],1.054,q[2]],[p[0],1.054,p[2]],paint)
        box(k*.743,.35,s*1.83,.112,.206,.209,22)
      }
    }
    box(0,.703,1.925,.859,.294,.058,22,.64)
    for(let j=0;j<4;j++)box(0,.612+.063*j,1.961,.817,.021,.023,19,.86)
    box(0,.966,1.891,1.34,.101,.097,paint,1.08)
    box(0,.966,1.666,1.353,.185,.36,22,.69)
    glass([-.677,1.056,1.877],[.677,1.056,1.877],[.606,1.756,1.558],[-.606,1.756,1.558],.48)
    glass([-.62,1.074,-1.879],[.62,1.074,-1.879],[.59,1.76,-1.795],[-.59,1.76,-1.795],.52)
    box(0,1.035,1.89,1.422,.076,.083,3)
    box(0,1.033,-1.88,1.41,.096,.097,paint)
    box(0,.681,-1.926,.532,.19,.031,22,.76)
    box(0,.861,-1.943,.33,.06,.085,19,.69)
    box(0,1.793,-.121,1.382,.085,3.418,paint)
    for(const s of [-1,1]){
      projector(s*.563,.714,1.936,.105,1,s<0)
      box(s*.56,.525,1.932,.19,.071,.04,17,.75)
      box(s*.6,.722,-1.931,.148,.468,.042,22)
      for(const [y,m] of [[.577,16],[.722,18],[.867,17]])
        box(s*.6,y,-1.969,.129,.125,.043,m)
      const pillar=(a,b,w)=>span([s*.72,1.024,a],[s*.636,1.793,b],w,paint,6,w*.91)
      pillar(1.863,1.544,.073);pillar(.55,.55,.062)
      pillar(-.568,-.568,.049);pillar(-1.833,-1.77,.102)
      box(s*.719,.889,0,.102,.336,3.666,paint)
      box(s*.766,1.056,0,.046,.039,3.603,22)
      box(s*.69,1.811,-.117,.039,.037,3.417,19,.87)
      glass([s*.735,1.061,1.818],[s*.735,1.061,.55],[s*.648,1.764,.55],[s*.648,1.764,1.529],.44)
      glass([s*.735,1.061,.53],[s*.735,1.061,-1.8],[s*.648,1.764,-1.77],[s*.648,1.764,.53],.62)
      box(s*.777,.765,0,.023,.051,3.667,15,.85)
      span([s*.737,1.09,1.65],[s*.898,1.255,1.59],.019,22,5)
      box(s*.898,1.314,1.59,.138,.215,.08,22,.78)
      box(s*.898,1.314,1.543,.117,.192,.019,19)
      seat(s*.334,.72,1.05,.544,.54)
      seat(s*.315,.722,-.173,.606,.43)
      detail=true
      for(const z of [.545,-.58])box(s*.773,.684,z,.012,.734,.018,22)
      for(const z of [.73,.35])box(s*.795,.932,z,.05,.048,.161,22)
      box(s*.789,.864,-1.112,.045,.057,1.422,1)
      box(s*.451,1.758,-1.844,.164,.063,.071,22)
      span([s*.255,1.055,1.924],[s*.255-.195,1.178,1.846],.014,22,5)
      span([s*.255-.406,1.157,1.853],[s*.255+.096,1.192,1.838],.015,22,5)
      detail=false
    }
    // Seat bases, stepped cargo floor and two strapped cases.
    box(0,.568,1.05,1.14,.18,.39,22)
    box(0,.568,-.173,1.14,.18,.39,22)
    box(0,.726,-1.17,1.37,.092,1.266,2,.77)
    for(const s of [-1,1]){
      box(s*.324,.962,-1.15,.585,.38,.746,s<0?2:5)
      box(s*.324,.964,-1.15,.051,.391,.751,6)
    }
    span([-.36,.969,1.561],[-.36,1.167,1.295],.03,22,6)
    const rim=a=>[-.36+.19*cs(a),1.167+.144*sn(a),1.295+.124*sn(a)]
    for(let j=0;j<12;j++){
      span(rim(j*pi/6),rim((j+1)*pi/6),.016,3,4)
      if(j%4===0)span(rim(j*pi/6),[-.36,1.167,1.295],.018,22,4)
    }
    for(const s of [-1,1]){
      for(const z of [1.25,-1.45]){
        box(s*.6,1.856,z,.125,.048,.182,3)
        span([s*.6,roof+.04,z],[s*.6,roof+.16,z],.033,1,5,.023)
      }
      span([s*.6,roof+.16,1.3],[s*.6,roof+.16,-1.5],.024,1,5)
    }
    for(let zR of [1.2,.4,-.4,-1.2])span([-.6,roof+.16,zR],[.6,roof+.16,zR],.02,1,5)
    for(const s of [-1,1])for(const z of [front,rear])wheel(s*.673,.29,z,.3,.186,s,.972)
    detail=true
    tufts(W+.18,0,.4,.52,2,true);vine(-.55,roof+.15,-.6,1.45,.72)
  }
  function trike(X,Z,rot,paint=9) {
    // Classic Chinese three-wheeled cargo tricycle (sanlunche) with open flatbed and crates.
    locate(X,0,Z,rot)
    solid(0,0,1.32,2.84,1.42)
    const bedW=.62,bedL=.88
    // Steel chassis frame and wooden-slat cargo bed.
    box(0,.44,-.48,bedW*2,.12,bedL*2,1,.78)
    for(let s of [-1,1]){
      box(s*(bedW-.03),.78,-.48,.06,.56,bedL*2,paint,.88)
      for(let zP of [.34,-.18,-.72,-1.32])box(s*(bedW+.01),.82,zP,.045,.66,.055,1,.72)
    }
    box(0,.78,-1.33,bedW*2,.56,.06,paint,.86)
    box(0,.88,.38,bedW*2,.78,.06,paint,.84)
    // Slatted bed side extension rails + cargo crates & rusted fuel drum.
    for(let s of [-1,1])span([s*bedW,1.14,.38],[s*bedW,1.14,-1.32],.022,2,5)
    box(-.22,.72,-.68,.54,.44,.64,2,.88)
    box(.24,.66,-.92,.44,.34,.52,6,.84)
    span([.24,.5,-.22],[.24,1.02,-.22],.19,14,10,.19,.86)
    // Exposed front saddle, leg shield, tubular handlebars and single front fork.
    box(0,.78,.72,.38,.16,.44,3,.64)
    box(0,.78,1.12,.92,.72,.08,paint,.9)
    span([0,.42,.38],[0,.74,1.18],.045,1,6)
    span([0,.32,1.26],[0,1.08,1.02],.034,0,6)
    for(let s of [-1,1])span([0,1.04,1.02],[s*.36,1.08,.94],.02,0,5)
    projector(0,.96,1.17,.10,1,false)
    // One front wheel + twin rear cargo wheels.
    wheel(0,.28,1.28,.29,.14,1,.84)
    for(let s of [-1,1])wheel(s*.64,.30,-.56,.31,.18,s,.78)
    detail=true
    tufts(.48,0,.62,.42,2)
  }
  function mailbox(X,Z,rot) {
    // Vintage Chinese cast-iron green pillar postbox (youtong) with domed cap and hooded slot.
    const saved=seed; seed=Math.imul(Math.round(X*73+Z*131)^0x5a17,1664525)|0
    locate(X,.16,Z,rot)
    solid(0,0,.48,.48,1.38)
    // Stepped concrete pad + cast-iron flared base skirt.
    box(0,.045,0,.52,.09,.52,7,.85)
    span([0,.09,0],[0,.24,0],.22,21,10,.18,.84)
    // Main postal-green cylindrical column with twin molded trim collars.
    span([0,.22,0],[0,1.08,0],.175,14,12,.175,.92)
    span([0,.42,0],[0,.465,0],.192,15,12,.192,.96)
    span([0,.95,0],[0,1.01,0],.196,21,12,.196,.88)
    // Domed mushroom roof cap + brass finial knob.
    span([0,1.06,0],[0,1.16,0],.235,21,12,.21,.88)
    span([0,1.16,0],[0,1.28,0],.21,14,12,.06,.92)
    span([0,1.27,0],[0,1.34,0],.042,17,8,.025,.95)
    // Projecting hooded letter slot + recessed aperture + front collection-time placard.
    box(0,.88,.175,.21,.055,.09,21,.9)
    box(0,.83,.175,.16,.045,.04,22,.45)
    box(0,.62,.172,.17,.22,.026,15,.92)
    box(0,.62,.188,.13,.15,.012,1,.78)
    detail=true
    tufts(.18,0,.16,.34,1)
    seed=saved
  }
  function payphone(X,Z,rot) {
    // Weathered street corner aluminum & glass public telephone booth with dangling handset.
    const saved=seed; seed=Math.imul(Math.round(X*97+Z*53)^0x2c91,1664525)|0
    locate(X,.16,Z,rot)
    solid(0,0,.94,.86,2.28)
    const W=.43,D=.38,H=2.14
    // Concrete curb plinth.
    box(0,.06,0,W*2+.12,.12,D*2+.12,7,.82)
    // Four structural mullions + lower kickplates.
    for(let sx of [-1,1])for(let sz of [-1,1])box(sx*W,H*.5+.06,sz*D,.065,H,.065,21,.86)
    box(0,.42,-D,W*2,.64,.05,21,.82)
    for(let sx of [-1,1])box(sx*W,.42,0,.05,.64,D*2,21,.82)
    // Back & side laminated glass panels.
    glass([-W+.04,.74,-D],[W-.04,.74,-D],[W-.04,H-.14,-D],[-W+.04,H-.14,-D],.38,true)
    for(let sx of [-1,1])glass([sx*W,.74,-D+.04],[sx*W,.74,D-.04],[sx*W,H-.14,D-.04],[sx*W,H-.14,-D+.04],sx<0?.22:.58)
    // Cantilevered fascia canopy with teal & cream stripes.
    box(0,H+.09,0,W*2+.16,.18,D*2+.18,14,.92)
    box(0,H+.09,D+.095,W*2+.12,.11,.025,15,.94)
    box(0,H+.20,0,W*2+.06,.06,D*2+.08,1,.75)
    // Interior steel shelf + payphone housing + keypad + dangling handset cord.
    box(0,1.04,-D+.14,W*1.65,.045,.26,19,.84)
    box(0,1.38,-D+.10,.26,.38,.15,19,.86)
    box(0,1.34,-D+.18,.16,.18,.025,22,.62)
    box(.05,1.46,-D+.18,.05,.04,.02,17,.85)
    cable([-.08,1.24,-D+.17],[-.16,.92,-D+.22],.18,.012)
    span([-.19,.98,-D+.21],[-.13,.79,-D+.24],.024,22,6)
    detail=true
    vine(-W,H+.12,D+.06,1.15,.54)
    tufts(W+.12,0,-D,.36,1)
    seed=saved
  }
  function scooter(X,Z,rot,paint=9) {
    // Abandoned urban electric moped/scooter parked on the curb.
    const saved=seed; seed=Math.imul(Math.round(X*41+Z*89)^0x7f3d,1664525)|0
    locate(X,.16,Z,rot)
    solid(0,0,.58,1.56,1.08)
    // Front & rear wheels.
    wheel(0,.22,.58,.22,.11,1,.82)
    wheel(0,.22,-.56,.22,.12,1,.80)
    // Flat rubber step-through deck + underbody fairing.
    box(0,.26,.02,.38,.09,.78,3,.68)
    box(0,.22,.02,.42,.08,.74,paint,.86)
    // Front leg-shield apron & fender.
    quad([-.21,.28,.48],[.21,.28,.48],[.19,.92,.32],[-.19,.92,.32],paint,.88,.94)
    quad([-.19,.28,.42],[.19,.28,.42],[.17,.90,.28],[-.17,.90,.28],22,.64,.72)
    box(0,.39,.56,.15,.06,.34,paint,.86)
    // Steering fork, handlebars, grips & round chrome headlight.
    span([0,.22,.58],[0,.96,.36],.03,0,6)
    for(let s of [-1,1]){
      span([0,.95,.36],[s*.31,.97,.28],.018,0,5)
      span([s*.22,.965,.30],[s*.33,.975,.27],.024,3,5)
      span([s*.14,.96,.33],[s*.18,1.11,.31],.01,19,4)
      box(s*.19,1.13,.31,.08,.05,.02,19,.85)
    }
    projector(0,.84,.45,.075,1,false)
    // Rear body cowl, padded saddle & weathered delivery cargo box.
    box(0,.52,-.40,.36,.32,.66,paint,.88)
    box(0,.73,-.36,.31,.12,.58,22,.62)
    box(0,.88,-.74,.38,.32,.36,15,.9)
    box(0,1.04,-.74,.40,.04,.38,16,.84)
    box(0,.62,-.74,.14,.09,.04,16,.78)
    // Side kickstand.
    span([-.15,.22,-.10],[-.32,0,-.18],.014,1,4)
    detail=true
    tufts(.26,0,-.24,.34,1)
    seed=saved
  }
  // The approach along Changqing Road.
  wreck(-2.21,38.72,-.245,10,false,true)
  looseDoor(-.596,36.16,-.164,10)
  bus(6.10,24.5,.215,true)
  shelter(10.576,24.54,-pi/2,true)
  lamp(9.516,10.06,-pi/2,.194)
  lamp(-9.689,35.87,pi/2,.894);wayfinding(lamp(9.659,40.927,-pi/2,-.373))
  signal(-9.653,10.443,0,true)
  bike(7.793,34.937,.725,0);bin(9.61,30,-pi/2)
  bench(-10.626,21.616,pi/2);hydrant(-9.769,32.61,pi/2)
  mailbox(-9.72,26.8,pi/2);payphone(-10.52,16.4,pi/2)
  wreck(-5.548,13.473,2.012,8)
  barricade(5.52,10.877,.564)
  // Each leg of the grid is generated once. Keep intersections and landmark entries unobstructed.
  for(let axis=0;axis<2;axis++)for(let i=-3;i<=3;i++)for(let j=-3;j<3;j++){
    if(axis===0&&i===0&&j===0)continue
    const a=axis*pi/2,w=i*56,v=56*j+28
    const pt=(u,t,turn=0)=>axis?[v+t,w-u,a+turn]:[w+u,v+t,a+turn]
    const k=R()>.5?1:-1
    const roadside=(side,t)=>pt(side*9.671,t,-side*pi/2)
    if(!(axis&&i===0)){
      if(R()<.885)lamp(...roadside(k,-11.8),R()*1.259-.74)
      if(R()<.602)lamp(...roadside(-k,11.46),R()*1.485-.74)
      const n=R()
      const propHash=((i*17+j*31+axis*13)&15)
      if(n<.276)bench(...pt(k*10.562,7,-k*pi/2))
      else if(n<.52)bin(...roadside(k,8.5))
      else if(n<.75)hydrant(...roadside(k,9.21))
      else if(propHash===1||propHash===7||propHash===12)mailbox(...roadside(k,8.6))
      else if(propHash===4||propHash===10)payphone(...pt(k*10.48,8.6,-k*pi/2))
      if(R()<.136){
        const [bx,bz,br]=pt(-k*10.379,-10.97,R()-.51)
        if(((i*5+j*7+axis)&3)===1)scooter(bx,bz,br,8+(Math.abs(i*3+j)%6))
        else bike(bx,bz,br)
      }
      if(R()<.131)shelter(...pt(k*10.544,-6.84,-k*pi/2))
    }
    if((axis&&i===0)||Math.abs(i)===3&&R()<.68)continue
    const turn=R()<.5?0:pi
    const busy=R()
    if(busy<.045&&Math.abs(i)<3)bus(...pt(5.976*k,1.72,turn+(R()-.5)*.49))
    else if(busy<.602){
      const p=8+Math.floor(R()*6),vKind=((i*7+j*13+axis*5)&7)
      const [vx,vz,vr]=pt(k*(3.25+R()*3.04),-7+R()*3,turn+(R()-.5)*1.324),isT=R()<.233
      if(vKind===1||vKind===5)microvan(vx,vz,vr,p)
      else if(vKind===3)trike(vx,vz,vr,p)
      else wreck(vx,vz,vr,p,isT)
      if(R()<.2)looseDoor(...pt(k*2.712,-2.815,R()*pi),p)
    }
    if(busy<.234||busy>.85){
      const [vx,vz,vr]=pt(-k*(4+R()*2.2),6.4+R()*5.17,R()*pi),p=8+Math.floor(R()*6),isT=R()<.323
      if(((i*5+j*11+axis)&3)===0)trike(vx,vz,vr,p)
      else wreck(vx,vz,vr,p,isT)
    }
    if(busy>.728&&busy<.81)barricade(...pt(2.932*k,11.632,R()-.5))
    if(busy>.61&&busy<.74)fallen(...pt(-k*5.377,-5.821,R()*pi))
  }
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
    if(i===0&&j===0)continue
    if(R()<.667)signal(i*56-9.562,j*56+9.698,0,R()>.34)
    if(j!==0&&R()<.671)signal(i*56+9.823,j*56-9.819,pi,R()>.47)
    if(j!==0&&R()<.386&&!ruptured(j*56)){
      locate(i*56,0,j*56)
      for(let k of [-1,1]){
        const u=k*10.871,v=-k*11.255,h=k<0?8.405:9.362
        span([u,.16,v],[u,h+.817,v],.126,0,7,.074)
        solid(u,v,.211,.211,h+.591)
        for(let l=0;l<=1;l++)box(u,h+l*.567,v,.368,.086,.128,22)
      }
      for(let k=0;k<2;k++)cable([-10.871,8.405+k*.567,11.255],[10.871,9.362+k*.567,-11.255],2.152+R()*1.718)
    }
  }

  // Remnants of evacuation traffic in the four outer districts.
  for(let axis=0;axis<2;axis++)for(let i=-9;i<=9;i++)for(let j=-9;j<9;j++){
    if(Math.abs(i)<=3&&j>=-3&&j<3)continue;
    let a=axis*pi/2,w=i*56,v=56*j+28
    const pt=(u,t,turn=0)=>axis?[v+t,w-u,a+turn]:[w+u,v+t,a+turn]
    let [x,z]=pt(0,0),rural=Math.min(Math.abs(x),Math.abs(z))>167;
    if(Math.abs(z-308)<39||rural&&R()<.73)continue;
    const k=R()>.5?1:-1
    if(R()<.51)lamp(...pt(9.58*k,12.4,-k*pi/2),R()*1.7-.85)
    if(R()<.24){
      const [vx,vz,vr]=pt(k*(3.88+R()*2.2),-7-R()*4,R()*pi),p=8+Math.floor(R()*6),isT=R()<.38
      const vk=((i*11+j*7+axis*3)&3)
      if(vk===1)microvan(vx,vz,vr,p)
      else if(vk===2)trike(vx,vz,vr,p)
      else wreck(vx,vz,vr,p,isT)
    }
    if(R()<.039)bus(...pt(-k*5.7,7,R()*.36-.18))
    if(R()<.073){
      const [bx,bz,br]=pt(-k*10.34,-10.97,R()-.51)
      if(((i*7+j*13+axis)&3)===2)scooter(bx,bz,br,8+(Math.abs(i+j*3)%6))
      else bike(bx,bz,br)
    }
    else if(R()<.21)bench(...pt(-k*10.5,8,k*pi/2))
    else if(((i*11+j*5+axis)&7)===3)mailbox(...pt(-k*9.72,8,k*pi/2))
    else if(((i*11+j*5+axis)&15)===9)payphone(...pt(-k*10.48,8,k*pi/2))
    if(R()<.13)fallen(...pt(-k*5.377,-6.8,R()*pi))
    if(R()<.08)bin(...pt(-k*9.7,-9,k*pi/2))
  }
  const meshes=[]
  for(const [key,pair] of cells)for(let k=0;k<2;k++){
    const b=pair[k]
    if(!b.i.length)continue
    const geo=new T.BufferGeometry()
    geo.setIndex(b.i)
    geo.setAttribute('position',new T.Float32BufferAttribute(b.p,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(b.t,2))
    geo.setAttribute('color',new T.Float32BufferAttribute(b.col,3))
    geo.computeVertexNormals();joinNormals(b,geo);geo.computeBoundingSphere()
    const m=new T.Mesh(geo,material)
    m.userData.absolute=true;m.name='Changqing/'+key+(k?'/detail':'')
    m.castShadow=!k;m.receiveShadow=true;m.matrixAutoUpdate=false
    scene.add(m)
    meshes.push({m,base:geo.boundingSphere.center,reach:geo.boundingSphere.radius+(k?96:235)})
  }
  cells.clear()
  animate((t,dt,camera)=>{
    if(!camera?.position)return
    localHour.value=ctx.hour||0
    for(const {m,base,reach} of meshes){
      const dist=base.distanceToSquared(camera.position)
      m.visible=dist<(reach+(reach>165?Math.max(0,camera.position.y-34):0))**2
      if(m.visible)m.material=dist<(m.geometry.boundingSphere.radius+115)**2?material:distantMaterial
    }
  })
}
