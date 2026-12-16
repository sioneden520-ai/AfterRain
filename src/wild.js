import {reserved} from './access.js'
import {altitude,ruptured} from './relief.js'
import {makeNormalMap} from './core.js'
// World-space foliage.  All masks, branch systems and bark are made locally.
export function makeWild(ctx) {
 const { T, scene, animate, block, rand }=ctx;
  const { PI, sin, cos, sqrt, abs, floor, max, min } = Math, TAU=2*PI;
  let state=(rand()*4294967296|0)||13276175;
  const rnd=()=>{state^=state<<13;state^=state>>>17;state^=state<<5;return (state>>>0)/4294967296};
  const vary=(a,b)=>a+rnd()*(b-a), pick=a=>a[floor(a.length*rnd())];
  const byte=v=>max(0,min(255,v|0)), rgb=(r,g,b)=>'rgb('+byte(r)+','+byte(g)+','+byte(b)+')';
  const canvas=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a.getContext('2d',{willReadFrequently:false})};
  const texture=(p,name)=>{const a=new T.CanvasTexture(p.canvas);a.colorSpace=T.SRGBColorSpace;a.name=name;return a};
  function leafAtlas(){
    const p=canvas(2048,2048);
    function stick(x,y,x1,y1,w,col){
      p.strokeStyle=col;p.lineWidth=w;p.beginPath();p.moveTo(x,y);p.lineTo(x1,y1);p.stroke()
    }
    // Local +X is the midrib. Opposed faces of a folded leaf catch different light.
    function leaf(x,y,a,l,w,v,k=0){
      const tone=v*vary(.68,1.18),g=148*tone;
      const r=g*vary(.64,.87)+k*29,b=g*vary(.4,.68)-k*14;
      const bend=vary(-.46,.46)*w, flare=vary(.78,1.32);
      p.save();p.translate(x,y);p.rotate(a);
      p.beginPath();p.moveTo(0,0);
      p.bezierCurveTo(l*.18,-w*.96,l*.52,-w*flare,l,bend);
      p.bezierCurveTo(l*.57,w*.81+bend,l*.16,w,0,0);
      p.fillStyle=rgb(r*.83,g*.85,b*.91);p.fill();
      p.beginPath();p.moveTo(0,0);p.bezierCurveTo(l*.18,-w*.96,l*.52,-w*flare,l,bend);
      p.quadraticCurveTo(l*.52,bend*.21,0,0);
      p.fillStyle=rgb(r*1.14,g*1.1,b*1.12);p.fill();
      if(l>24){
        p.lineWidth=max(.48,w*.054);p.strokeStyle='rgba(243,237,164,.36)';
        p.beginPath();p.moveTo(0,0);p.quadraticCurveTo(l*.5,bend*.21,l*.94,bend*.9);
        if(l>45)for(let j=1;j<=4;j++){
          let u=j*.16;p.moveTo(l*u,bend*u*u);p.lineTo(l*(u+.19),bend*u-w*.45);
          p.moveTo(l*u,bend*u*u);p.lineTo(l*(u+.17),bend*u+w*.39)
        }
        p.stroke();
      }
      p.restore()
    }
    function spray(x,y,a,l,n,s,v,wide,warm=0) {
      const bend=vary(-.5,.5), step=l/n;
      for(let j=0;j<n;j++){
        const t=(j+1)/n;a+=bend/n+vary(-.12,.12);
        const nx=x+cos(a)*step,ny=y+sin(a)*step;
        stick(x,y,nx,ny,max(.9,3*(1-t)),'#675c37');
        x=nx;y=ny;
        const size=s*vary(.68,1.33)*(1-.18*t);
        for(let side of [-1,1])if(rnd()>.075){
          const angle=a+side*vary(.42,1.42);
          leaf(x,y,angle,size,size*wide,v*(.8+.28*t),warm);
        }
      }
      leaf(x,y,a,s,s*wide,v*1.12,warm);
    }
    function bough(id) {
      const shrub=id>=4,wide=[.27,.38,.31,.19,.41,.31,.36,.25][id];
      const lsize=[27,30,25,34,46,42,43,41][id], n=shrub?9:11;
      let x=256,y=504;
      for(let j=0;j<n;j++){
        const v=(j+1)/n, nx=x+vary(-19,19),ny=y-(shrub?42:36);
        stick(x,y,nx,ny,(shrub?5:9)*(1-v)+1,'#615135');
        x=nx;y=ny;
        for(const side of [-1,1]) {
          if(j===0&&!shrub&&side===1)continue;
          const span=max(.15,min(1,1.4-v))*vary(.76,1);
          const tip=x+(side>0?405-x:106-x)*span;
          const ty=y-vary(10,148)*(1-v*.62);
          let ax=x,ay=y+vary(0,11);
          const count=shrub?2:3;
          for(let k=1;k<=count;k++){
            let t=k/count,bx=x+(tip-x)*t,by=y+(ty-y)*t+vary(-18,18);
            stick(ax,ay,bx,by,(1-t)*3+.9,'#5b4b32');ax=bx;ay=by;
            const a=-PI*.5+side*(k===count?vary(.56,1.55):vary(-.35,1.0));
            const length=vary(30,68)*min(1,max(0,(ay-56)/96))*min(1,max(0,(min(ax,512-ax)-48)/110));
            spray(ax,ay,a,length,shrub?3:4,lsize*.92,.73+v*.39+vary(-.18,.16),wide,id===2?.7:0)
          }
        }
      }
      spray(x,y,-1.58,37,4,lsize,1.23,wide);
    }
    function fern(){
      for(let k=0;k<7;k++){
        let x=256+vary(-9,9),y=504, yaw=(k-3)*.258;
        const l=(432-abs(yaw)*205)*vary(.89,1.09);
        const shade=vary(.73,1.04);
        for(let j=0;j<20;j++){
          const t=j/20, a=-PI*.5+yaw*(.3+t*2.35);
          const nx=x+cos(a)*l/20,ny=y+sin(a)*l/20;
          stick(x,y,nx,ny,4-3*t,'#93a151');x=nx;y=ny;
          if(t<.15)continue;
          const w=(1.03-t)*l*.18+4;
          leaf(x,y,a-1.11,w,6-3*t,(.74+t*.55)*shade);
          leaf(x,y,a+1.11,w,6-3*t,(.72+t*.45)*shade);
        }
      }
    }
    function meadow(id){
      const reed=id===10, pale=id===9, flower=id===11;
      for(let i=0;i<86;i++){
        const x=vary(113,399), y=508;
        const tipX=max(14,min(498,x+(x-256)*vary(.08,.99)+vary(-105,105)));
        const off=abs(tipX-256)/250;
        let h=vary(110,461)*(1-.57*off)*((reed||flower)?.71:1);
        const midx=x+vary(-97,62)+(tipX-x)*.31,midy=y-h*vary(.78,1.31);
        const w=vary(.84,4.7)*(pale?.72:1.04),v=vary(.43,1.13),gold=pale||rnd()<.1;
        const g=p.createLinearGradient(x,y,tipX,y-h);
        g.addColorStop(0,'#222612');g.addColorStop(.51,rgb((gold?144:98)*v,129*v,65*v));
        g.addColorStop(1,rgb((gold?202:159)*v,179*v,103*v));
        p.fillStyle=g;p.beginPath();p.moveTo(x-w,y);p.quadraticCurveTo(midx-w,midy,tipX,y-h);
        p.quadraticCurveTo(midx+w,midy+3,x+w,y);p.fill()
      }
      if(reed||flower)for(let i=0;i<6;i++){
        const x=vary(146,366),y=504,tx=vary(53,459),ty=vary(92,239);
        p.beginPath();p.moveTo(x,y);p.quadraticCurveTo(x+(tx-x)*.12,ty+56,tx,ty);p.lineWidth=1.97;
        p.strokeStyle='#8c9646';p.stroke();
        if(reed){
          const a=-1.52+(tx-x)*.002;
          for(let j=0;j<24;j++){
            const t=j/24,px=tx+cos(a)*t*76,py=ty+sin(a)*t*76;
            const ang=a+(j%2?1:-1)*vary(.23,.77),l=vary(9,24)*(1-.41*t);
            stick(px,py,px+l*cos(ang),py+l*sin(ang),vary(2.2,5.5),pick(['#c8af70','#e9d39d','#f6e2b6','#b69a61']))
          }
        }else{
          for(let j=0;j<5;j++){
            const px=tx+vary(-24,24),py=ty+vary(-19,15);
            stick(tx,ty+3,px,py,1,'#7c873f');
            for(let k=0;k<6;k++){
              const a=k*TAU/6;
              p.fillStyle=pick(['#f8f6df','#e7e8d2','#e1dfc7','#fff6cf']);
              p.beginPath();p.ellipse(px+6*cos(a),py+6*sin(a),6,3,a,0,TAU);p.fill()
            }
            p.fillStyle='#dfa235';p.beginPath();p.arc(px,py,3.8,0,TAU);p.fill();
          }
        }
      }
    }
    function hanging(id){
      // Organic arched root height so hanging willow & vine tops NEVER form a flat ruler-straight cut!
      for(let k=0;k<(id===15?6:14);k++){
        let x=48+(k+.5)*(416/(id===15?6:14))+vary(-16,16);
        const edgeOff=abs(x-256)/210;
        let y=492-edgeOff*edgeOff*82-vary(0,42);
        const drift=vary(-.18,.18),n=k===2?21:floor(vary(6,21)*(1-edgeOff*.45));
        const v=vary(.62,1.16);
        for(let j=0;j<n;j++){
          const nx=x+20*(drift+vary(-.66,.66)+(256-x)*.00089),ny=y-19;
          stick(x,y,nx,ny,1.6+3*(1-j/n),'#5f5738');x=nx;y=ny;
          const s=vary(20,46)*(id===13?1.27:.95)*(1-.43*j/n);
          const side=(j%2===0?1:-1);
          for(let l=0;l<(id===15?1:2);l++){
            const a=-1.6+side*(l===0?vary(.51,1.6):vary(-1,.11));
            leaf(x,y,a,s,s*(id===12?.47:.36),v*vary(.69,1.18),id===14?.7:0);
          }
          if(id===14&&j%4===0)spray(x,y,-1.6-side*.81,41,3,28,v,.31,.7)
        }
      }
    }
    for(let i=0;i<16;i++){
      p.save();p.translate((i%4)*512,(i>>2)*512);
      p.beginPath();p.rect(9,9,494,494);p.clip();
      if(i===5)fern();else if(i<8)bough(i);else if(i<12)meadow(i);else hanging(i);
      p.restore()
    }
    const grain=canvas(128,128),data=grain.createImageData(128,128);
    for(let i=0;i<data.data.length;i+=4){
      data.data[i]=data.data[i+1]=data.data[i+2]=rnd()*245;data.data[i+3]=24
    }
    grain.putImageData(data,0,0);
    p.globalCompositeOperation='source-atop';p.fillStyle=p.createPattern(grain.canvas,'repeat');
    p.fillRect(0,0,2048,2048);
    const tex=texture(p,'Riparian canopy & understory');tex.anisotropy=8;
    const norm=makeNormalMap(p,1.15,512);
    return {map:tex,normalMap:norm}
  }
  function bark(){
    const w=512,h=1024,p=canvas(w,h),data=p.createImageData(w,h);
    const table=Float32Array.from({length:65536},rnd);
    function sample(x,y,n,m){
      x*=n;y*=m;let a=floor(x),b=floor(y),u=x-a,v=y-b;
      a&=n-1;b&=m-1;
      const j=(a+1)&(n-1),k=(b+1)&(m-1);
      return (table[a+256*b]*(1-u)+table[j+256*b]*u)*(1-v)+(table[a+256*k]*(1-u)+table[j+256*k]*u)*v
    }
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      let y=j/h,x=i/w;
      let wave=x+.095*sample(x,y,4,4)+.036*sample(x,y,8,16)+.014*sample(x,y,16,32)+.008*sample(x,y,64,64);
      let ridge=abs(sample(wave,y,32,8)-.5),l=sample(wave,y,64,16),speck=table[(j%256)*256+(i%256)];
      let m=sample(x,y,8,8)*.62+sample(wave,y,16,32)*.24+speck*.14;
      let a=25+min(1,ridge*11)*33+27*l+24*sample(wave,y,128,64)+29*speck-27*sample(wave,y,8,4)+20*sample(wave,y,256,64);
      if(m>.69)a+=32;
      const ix=(i+w*j)*4;
      data.data[ix]=a*(m>.68?.91:1.09);data.data[ix+1]=a*(m>.68?1.04:.94);data.data[ix+2]=a*(m>.68?.55:.78);data.data[ix+3]=255;
    }
    p.putImageData(data,0,0);
    const tex=texture(p,'Fissured bark');tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=8;
    const norm=makeNormalMap(p,2.35,512);
    return {map:tex,normalMap:norm}
  }
  const cells=new Map(),cellSize=54;
  function group(x,z,kind){
    const sx=floor(x/cellSize+.5),sz=floor(z/cellSize+.5),id=kind+'/'+sx+'/'+sz;
    let g=cells.get(id);
    if(!g){
      g={x:sx*cellSize,z:sz*cellSize,kind,p:[],n:[],c:[],uv:[],i:[],wind:[]};
      cells.set(id,g);
    }
    return g
  }
  let anchor=0;
  function vertex(g,x,y,z,nx,ny,nz,u,v,tint,shade,wind){
    g.p.push(x,y+anchor,z);
    const l=127/(sqrt(nx*nx+ny*ny+nz*nz)||1);
    g.n.push(nx*l,ny*l,nz*l);g.uv.push(u,v);
    // A little headroom for sunlit shoots. The material restores this factor.
    const f=shade*171;
    g.c.push(byte(tint[0]*f),byte(tint[1]*f),byte(tint[2]*f));
    if(g.kind!==0)g.wind.push(byte(wind*1250))
  }
  function card(g,x,y,z,w,h,angle,tilt,roll,tile,tint,light,wind,rootWind=0){
    const base=g.p.length/3, a=sin(angle),b=cos(angle),s=sin(tilt),c=cos(tilt);
    const cr=cos(roll)*w*.5,sr=sin(roll)*w*.5;
    const rx=b*cr-a*c*sr,ry=s*sr,rz=-a*cr-b*c*sr;
    const dx=h*a*s, dy=h*c, dz=h*b*s;
    const u=(tile%4)*.25+.002,v=(3-(tile>>2))*.25+.002;
    const reversed=rnd()<.5,u0=reversed?u:u+.246,u1=reversed?u+.246:u;
    const cover=tile>=8&&tile<=11,drip=tile>=12;
    const ambient=cover?.39:drip?.79:.61;
    const ny=cover?.95:drip?.51:.83;
    const nx=a*(cover?.35:.63),nz=b*(cover?.35:.63);
    if(reserved(x+dx*.5,z+dz*.5,Math.min(y,y+dy)-Math.abs(ry),Math.max(y,y+dy)+Math.abs(ry),Math.hypot(w*.5,dx*.5,dz*.5)+.12))return;
    // 2026 3D Curved Arched Frond (6 vertices / 4 tris) instead of stiff flat 2-tri paper board!
    const arch=(cover?.09:drip?.08:.17)*w;
    const ax=nx*arch,ay=ny*arch*(drip?-.35:.55),az=nz*arch;
    const droop=drip?0:(cover?-.04*h:-.07*h);
    const midWind=(rootWind+wind)*.52;
    const midLight=light*(ambient*.42+.58);
    vertex(g,x-rx,y-ry,z-rz,nx-.38*b,ny-.28,nz+.38*a,u0,v,tint,light*ambient,rootWind);
    vertex(g,x+rx,y+ry,z+rz,nx+.38*b,ny-.28,nz-.38*a,u1,v,tint,light*ambient,rootWind);
    vertex(g,x-rx*.92+dx*.5+ax,y-ry*.92+dy*.5+ay,z-rz*.92+dz*.5+az,nx-.26*b,ny+.14,nz+.26*a,u0,v+.123,tint,midLight,midWind);
    vertex(g,x+rx*.92+dx*.5+ax,y+ry*.92+dy*.5+ay,z+rz*.92+dz*.5+az,nx+.26*b,ny+.14,nz-.26*a,u1,v+.123,tint,midLight,midWind);
    vertex(g,x+rx*.86+dx,y+ry*.86+dy+droop,z+rz*.86+dz,nx+.42*b,ny-.08,nz-.42*a,u1,v+.246,tint,light,wind);
    vertex(g,x-rx*.86+dx,y-ry*.86+dy+droop,z-rz*.86+dz,nx-.42*b,ny-.08,nz+.42*a,u0,v+.246,tint,light,wind);
    g.i.push(base,base+1,base+3,base+3,base+2,base, base+2,base+3,base+4,base+4,base+5,base+2);
  }
  const vec=(x,y,z)=>new T.Vector3(x,y,z);
  const offset=(p,a,r,h)=>vec(p.x+r*sin(a),p.y+h,p.z+r*cos(a));
  // Parallel transport keeps the texture aligned through a branching, bent trunk.
  function wood(g,path,radii,sides,tint,main=false){
    let side=vec(1,0,0),v=rnd(),u=rnd(),base;
    const furrows=Array.from({length:sides},()=>vary(.85,1.14));
    for(let i=0;i<path.length;i++){
      const p=path[i],a=path[max(0,i-1)],b=path[min(path.length-1,i+1)];
      const dir=b.clone().sub(a).normalize();
      if(abs(dir.dot(side))>.994)side=vec(0,0,1);
      const cross=dir.clone().cross(side).normalize();
      side=cross.clone().cross(dir).normalize();
      let prev=base;base=g.p.length/3;
      if(i)v+=p.distanceTo(a)*.56;
      const f=main?(i===0?.34:i===1?.59:i===2?.8:1):.94;
      for(let j=0;j<=sides;j++){
        const t=j*TAU/sides,x=cos(t),z=sin(t),r=radii[i]*furrows[j%sides];
        const nx=x*side.x+z*cross.x,ny=x*side.y+z*cross.y,nz=x*side.z+z*cross.z;
        vertex(g,p.x+r*nx,p.y+r*ny,p.z+r*nz,nx,ny+.10,nz,u+j/sides,v,tint,f,0);
        if(i&&j<sides)g.i.push(prev+j,prev+j+1,base+j,base+j,prev+j+1,base+j+1)
      }
    }
  }
  function tree(x,z,h=10,y=0){
    if((y<40&&ruptured(z,8.96))||reserved(x,z,y,y+h,Math.min(4.8,1.3+h*.21)))return;
    anchor=altitude(z,x);
    const trunk=group(x,z,0),canopy=group(x,z,1),theta=TAU*rnd();
    // 5 Distinct Chinese Urban Tree Species to eliminate visual repetition:
    // 0: Plane Tree (老悬铃木/法国梧桐 — broad umbrella), 1: Weeping Willow (江畔垂柳 — draping curtains),
    // 2: Ginkgo/Osmanthus (银杏/桂树 — warm golden/jade fan tiers), 3: Dawn Redwood/Cypress (水杉 — tall columnar),
    // 4: Multi-Stem Gnarled Banyan/Fig (古榕/多干虬枝 — twin trunks + aerial hanging vines).
    const spRoll=rnd();
    const nearWater=abs(z-308)<72||(Math.hypot(x-28,z-84)<38);
    const species=nearWater&&spRoll<.46?1:spRoll<.28?0:spRoll<.48?1:spRoll<.66?2:spRoll<.84?3:4;
    const slender=species===3, willow=species===1, ginkgo=species===2, banyan=species===4;
    const width=slender?vary(.46,.66):willow?vary(1.05,1.38):banyan?vary(1.12,1.42):ginkgo?vary(.78,1.02):vary(.94,1.28);
    const dead=rnd()<.03,kind=slender?3:willow?0:ginkgo?2:banyan?1:floor(rnd()*3);
    const palettes=[
      [[.78,.98,.86],[.88,.97,.82],[.74,.91,.89]], // 0 Plane tree deep damp greens
      [[.84,1.08,.76],[.76,1.02,.72],[.90,1.05,.79]], // 1 Willow fresh yellow-green
      [[1.24,1.12,.68],[1.14,1.04,.74],[.98,1.06,.72]], // 2 Ginkgo / Osmanthus warm gold-olive
      [[.68,.84,.78],[.78,.88,.84],[.84,.92,.76]], // 3 Redwood / Cypress cool blue-green
      [[.72,.92,.74],[.82,.95,.80],[.66,.86,.78]]  // 4 Ancient Banyan lush dark emerald
    ];
    const baseT=pick(palettes[species]);
    const tint=[baseT[0]*vary(.91,1.09),baseT[1]*vary(.91,1.09),baseT[2]*vary(.91,1.09)];
    const barkTone=species===0?[1.32,1.29,1.16]:species===3?[1.14,.84,.72]:species===1?[.78,.80,.74]:pick([[.86,.87,.83],[1.02,1.0,.95],[.82,.92,.82]]);
    const r=h*vary(.017,.026)*sqrt(width)*(banyan?1.16:1),n=h>=7?(slender?11:9):7;
    block(x,z,1.93*r,1.93*r,y,y+h*.42);
    const path=[vec(x,y-.05,z),vec(x,y+h*.025,z)],radii=[r*1.68,r*1.22];
    let lean=vary(.006,willow?.072:banyan?.058:.042)*h;
    for(let i=0;i<7;i++){
      const p=offset(path[path.length-1],theta+i*(banyan?.72:.46)+vary(-1.2,1.2),lean*vary(.35,1.32),h*(i?.094:.155+.05*sin(theta*8)));
      path.push(p);radii.push(r*[1,.87,.78,.63,.47,.30,.11][i])
    }
    wood(trunk,path,radii,slender?7:9,barkTone,true);
    // Banyan / Fig species grows a picturesque secondary diverging trunk from low crotch!
    if(banyan&&h>6){
      const a2=theta+vary(1.4,2.8),p2=[path[1],offset(path[2],a2,h*.11,h*.14),offset(path[2],a2+.3,h*.22,h*.34),offset(path[2],a2+.1,h*.28,h*.54)];
      wood(trunk,p2,[r*.78,r*.58,r*.36,r*.14],6,barkTone);
      if(!dead)crown(p2[3],a2,1.05,.85);
    }
    if(h>5.5)for(let i=0;i<(banyan?7:5);i++){
      const a=i*TAU/(banyan?7:5)+theta+vary(-.5,.5);
      const tip=offset(path[0],a,vary(2.3,banyan?5.1:4.2)*r,-.025);
      wood(trunk,[path[1],offset(path[0],a+.16,r*1.63,r*.48),tip],[r*.67,r*.42,.015],4,barkTone)
    }
    function crown(p,a,span,top,lush=1){
      const size=h*(slender?.155:willow?.195:.215)*vary(.80,1.20)*span;
      const cards=willow?4:3;
      for(let j=0;j<cards;j++){
        const yaw=a+(j-1)*vary(1.02,1.76);
        const tilt=j===1?vary(.04,.56):vary(.56,1.22)*(slender?.74:1);
        const tw=rnd()<.85?kind:floor(rnd()*4);
        const w=size*vary(.88,1.32)*(slender?.82:1);
        card(canopy,p.x,p.y-.016*h,p.z,w,size*vary(.88,1.18),yaw,tilt,vary(-.7,.7),
          tw,tint,vary(.84,1.18)*(.74+top*.47)*lush,min(.11,.027*size),.009);
      }
      // Weeping Willow: long graceful cascading foliage curtains from branch tips!
      if(willow&&!dead&&rnd()<.82){
        const dropLen=h*vary(.22,.42);
        for(let wj=0;wj<2;wj++){
          const wa=a+wj*1.55+vary(-.4,.4);
          card(canopy,p.x+sin(wa)*.12,p.y-.08,p.z+cos(wa)*.12,vary(.62,1.02),dropLen,wa,PI-vary(.02,.10),0,
            pick([12,13,15]),tint,vary(.88,1.14),.055,.012);
        }
      }
    }
    // Each lateral branches twice. The foliage starts at its living twigs.
    if(!dead)crown(path[8],theta,slender?.85:1.22,1);
    for(let i=0;i<n;i++){
      const j=(slender?2:3)+floor((slender?6:5)*i/n),p=path[j],top=i/n;
      const a=theta+2.39996*i+vary(-.42,.42);
      const spread=h*width*vary(.145,.255)*(slender?1-.55*top:1-.38*top);
      const rise=h*vary(willow?.05:.096,ginkgo?.25:.215)*(slender?1.08:1)*(1-.32*top);
      const fork=.51+.23*sin(i*1.72+theta);
      const elbow=offset(p,a+vary(-.53,.53),spread*.47,rise*fork);
      const tip=offset(elbow,a,spread*.53,willow?-rise*.22:rise*(1-fork));
      const rr=r*(.45-.25*top);
      const startBend=p.clone().lerp(elbow,.69),endBend=elbow.clone().lerp(tip,.27);
      wood(trunk,[p,startBend,endBend,tip],[rr,rr*.76,rr*.54,rr*.17],5,barkTone);
      if(!dead && (i%2===0||rnd()<.66))crown(tip,a,.96,top);
      for(let k=0;k<2;k++){
        const angle=a+(k?1:-1)*vary(.54,1.29);
        const start=k?elbow:tip;
        const end=offset(start,angle,spread*vary(.29,.64),willow?rise*vary(-.18,.26):rise*vary(.09,.58));
        const mid=offset(start.clone().lerp(end,.58),angle+k*PI+1.57,.026*h,.009*h);
        wood(trunk,[start,mid,end],[rr*.35,rr*.245,rr*.065],3,barkTone);
        if(!dead&&rnd()>.067)crown(end,angle,vary(.66,1.04),top)
      }
    }
    if(!dead&&(banyan||rnd()<.42)&&h>6){
      // Ivy / aerial roots clinging down trunk
      for(let j=3;j>0;j--){
        const q=offset(path[j],theta,radii[j],0);
        card(canopy,q.x,q.y+.12,q.z,r*2.7,path[j].distanceTo(path[j-1])*1.22,theta,PI-.065,.12,12,tint,.86,.011)
      }
    }
  }
  const contacts=[];
  function bush(x,z,size=1,y=0){
    anchor=altitude(z,x);
    if(ruptured(z)&&Math.abs(altitude(z+.42,x)-altitude(z-.42,x))>.64)return;
    if(Math.abs(y)<1.2)contacts.push(x,y+anchor+.017,z,size*.91);
    const g=group(x,z,1),fern=rnd()<.36;
    const tint=pick([[.91,1,.85],[.72,.92,.89],[1.06,1.04,.94],[1.09,.9,.71]]);
    const tile=fern?5:pick([4,6,7]),start=rnd()*TAU;
    // Root woody shrub stems into the soil so bush foliage never floats as detached cards.
    if(!fern&&size>.45&&!reserved(x,z,y-.08*size,y+.38*size,.24*size)){
      const trunk=group(x,z,0);
      for(let s=0;s<3;s++){
        const sa=start+s*2.094+vary(-.25,.25),sr=.16*size,sh=.34*size;
        wood(trunk,[vec(x,y-.06*size,z),vec(x+sin(sa)*sr*.55,y+sh*.52,z+cos(sa)*sr*.55),vec(x+sin(sa)*sr,y+sh,z+cos(sa)*sr)],[.030*size,.018*size,.008*size],4,[.56,.49,.39]);
      }
    }
    for(let j=0;j<7;j++){
      const a=start+2.4*j,d=j*.022*size;
      const s=size*vary(.81,1.26)*(fern?.91:1),tilt=j*.148+vary(.01,.17);
      card(g,x+d*sin(a),y-.055*size,z+d*cos(a),s*vary(.83,1.09),s,a,tilt,vary(-.31,.31),
        tile,tint,vary(.76,1.18),.043*size)
    }
  }
  function grass(x,z,size=1,y=0){
    const g=group(x,z,2),start=TAU*rnd(),id=pick([8,8,8,8,9,10,10,11]);
    const h=size*vary(.31,.59)*(id>=10?1.23:1),w=size*vary(.65,1.06);
    anchor=altitude(z,x);
    if(ruptured(z)&&Math.abs(altitude(z+.42,x)-altitude(z-.42,x))>.64)return;
    contacts.push(x,y+.014,z,w*.55);
    const tint=pick([[1.1,.95,.82],[.86,1,.78],[.88,.97,1],[1.15,1.08,.94]]);
    for(let j=0;j<3;j++){
      const a=start+2.0944*j,d=.083*size;
      const tile=j===0?id:pick([8,9,8]);
      card(g,x+d*sin(a),y-.034*size,z+d*cos(a),w*vary(.71,1.13),h*(j?vary(.64,.99):1.24),
        a,vary(.06,.42),0,tile,tint,vary(.9,1.18),.074*h)
    }
  }
  function vine(x,y,z,length=4,width=1,rotationY){
    if(length<=0||width<=0)return;anchor=altitude(z,x);
    const g=group(x,z,1), f=rotationY==null?TAU*rnd():rotationY;
    const tint=pick([[.79,.94,.82],[.91,1,.87],[1.14,.99,.67],[1.13,1.18,1]]);
    const strips=max(1,Math.ceil(width/1.82));
    for(let k=0;k<strips;k++){
      const offset=width*((k+.5)/strips-.5),w=width/strips;
      const len=length*(k===0?1:vary(.63,1.15));
      const rows=max(1,Math.ceil(len/max(1.77,2.4*w)));
      const tile=pick([12,12,12,13,14,15]);
      const px=x+cos(f)*offset,pz=z-sin(f)*offset;
      for(let i=0;i<rows;i++){
        const h=len/rows,t=i/rows,dy=y-i*h+h*.021;
        const jitter=vary(-.057,.057)*w;
        const cx=px+jitter*cos(f),cz=pz-jitter*sin(f);
        const a=f+vary(-.19,.19)*(rotationY==null?1:.21),r=w*(1-.38*t)*vary(.99,1.22);
        card(g,cx,dy,cz,r,h*(i+1===rows?1.15:1.55),a,PI-vary(.002,.057),0,
          i+1===rows?tile:pick([12,13,14]),tint,vary(.91,1.23),.022+t*.017,.011*t);
        if(i===0){
          const cache=state;
          for(let side of [-1,1]){
            const s=r*side*.21;
            card(g,cx+s*cos(f),dy-.061,cz-s*sin(f),r*.78,min(.53,r*.35),
              a+side*.4,vary(.84,1.52),vary(-.41,.41),pick([4,7,6]),tint,1.09,.017,.003)
          }
          state=cache;
        }
        if(i===0||rnd()<.43){
          const free=rotationY==null;
          card(g,cx+.066*sin(f),dy,cz+.066*cos(f),r*(free?.95:.76),h*vary(.67,1.26),
            a+(free?1.56:pick([-.23,.23])),PI-vary(.09,.21),0,pick([12,13,15]),tint,vary(.9,1.25),.037,.007*t)
        }
      }
    }
  }
  function finish(){
    if(!cells.size)return;
    const time={value:0},visible=[];
    const barkSet=bark();
    const woodMat=new T.MeshStandardMaterial({map:barkSet.map,normalMap:barkSet.normalMap,normalScale:new T.Vector2(1.12,1.12),roughness:.88,metalness:.02,envMapIntensity:.42,vertexColors:true});
    woodMat.color.setRGB(1.08,1.08,1.08);
    const leafSet=leafAtlas();
    // Matte organic PBR foliage: NO normalMap (avoids NaN tangent-frame white flashes on double-sided curved cards!)
    const foliage=new T.MeshStandardMaterial({map:leafSet.map,vertexColors:true,
      roughness:.94,metalness:.0,envMapIntensity:.14,alphaTest:.325,side:T.DoubleSide,shadowSide:T.DoubleSide});
    foliage.color.setRGB(.92,.92,.92);
    foliage.onBeforeCompile=shader=>{
      shader.uniforms.uLeafTime=time;shader.uniforms.month=ctx.seasonU;
      shader.vertexShader='varying vec3 shoot;uniform float uLeafTime; attribute float breeze;\n'+shader.vertexShader.replace(
        '#include <begin_vertex>',`
          #include <begin_vertex>
          shoot=position;float phase = position.x*.49 + position.z*.38;
          float gust = sin(phase-1.54*uLeafTime) * .55 + sin(phase*1.77 - 2.26*uLeafTime)*.23
                     + sin(dot(position,vec3(3.2,2.4,1.5))-4.1*uLeafTime)*.17;
          transformed.xz += vec2(gust, gust*.4 + .20*cos(phase+2.7*uLeafTime)) * breeze*.204;
        `);
      // Foliage normals describe the volume of a spray and do not flip on backfaces.
      shader.fragmentShader="varying vec3 shoot;uniform float month;\n"+shader.fragmentShader
        .replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;',''))
        .replace('#include <map_fragment>',`
          #include <map_fragment>
          diffuseColor.rgb *= 1.0/max(.46,diffuseColor.a);
          vec2 tx = dFdx(vMapUv), ty = dFdy(vMapUv);
          float facing = abs(tx.x*ty.y-tx.y*ty.x)/max(.00000001,dot(tx,tx)+dot(ty,ty));
          diffuseColor.a *= smoothstep(.032,.119,facing);
          float warmth=.5+.24*sin(shoot.x*.51+shoot.z*.21)+.23*sin(shoot.z*.75-shoot.y*.28);
          float microVar=sin(shoot.x*.13-shoot.z*.17)*.07;
          float lum=dot(diffuseColor.rgb,vec3(.32,.54,.14));
          if(month<.5){
            diffuseColor.rgb*=vec3(1.00+microVar,1.06,.95-microVar*.4);
            if(vMapUv.y>.75)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.18,.84,.88)*lum*1.08,smoothstep(.71,.81,warmth));
          }else if(month>2.5){
            if(vMapUv.y>.75&&warmth>.32) discard;
            diffuseColor.rgb=mix(vec3(.72,.64,.55)*lum,vec3(1.04,1.12,1.20)*lum,smoothstep(.41,.78,sin(shoot.y*3.)*.28+.52+warmth*.25));
          }else if(month>1.5){
            diffuseColor.rgb=lum*mix(vec3(.94,.86,.46),vec3(1.56,.44,.14),warmth);
          }else diffuseColor.rgb*=vec3(.88+microVar,1.01,.91-microVar*.4);
          diffuseColor.rgb=clamp(diffuseColor.rgb,vec3(.02),vec3(.88));
        `)
        .replace('#include <lights_physical_pars_fragment>',T.ShaderChunk.lights_physical_pars_fragment
          .replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );',`
            float dotNL = max(.12,.72*dot(geometryNormal,directLight.direction)+.20);
            float sssBack = pow(saturate(dot(geometryViewDir,-directLight.direction)),3.8);
            reflectedLight.directDiffuse += min(vec3(.24), directLight.color * material.diffuseColor * RECIPROCAL_PI * (sssBack*.22 + .02) * vec3(1.02,1.10,.76));
          `)
          .replace('reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );',
            'reflectedLight.directSpecular += min(vec3(.06), irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material ) * .22);'))
        .replace('#include <opaque_fragment>',`
          outgoingLight=min(outgoingLight,vec3(1.22));
          #include <opaque_fragment>
        `);
    };
    for(let [key,g] of cells){
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(g.p,3));
      geo.setAttribute('normal',new T.Int8BufferAttribute(g.n,3,true));
      geo.setAttribute('color',new T.Uint8BufferAttribute(g.c,3,true));
      geo.setAttribute('uv',new T.Float32BufferAttribute(g.uv,2));
      if(g.wind.length)geo.setAttribute('breeze',new T.Uint8BufferAttribute(g.wind,1,true));
      geo.setIndex(g.i);geo.computeBoundingSphere();geo.boundingSphere.radius+=.35;
      const mesh=new T.Mesh(geo,g.kind?foliage:woodMat);
      mesh.userData.fixedWorld=true;mesh.userData.absolute=true;mesh.name='Flora/'+key;
      mesh.receiveShadow=true;mesh.castShadow=g.kind!==2;
      scene.add(mesh);
      visible.push({mesh,x:g.x,z:g.z,reach:g.kind===2?108:245});
    }
    cells.clear();
    if(contacts.length){
      const p=canvas(128,128),gradient=p.createRadialGradient(64,64,0,64,64,64);
      gradient.addColorStop(0,'rgba(15,18,8,.68)');gradient.addColorStop(.4,'rgba(21,24,12,.37)');
      gradient.addColorStop(1,'rgba(26,30,18,0)');p.fillStyle=gradient;p.fillRect(0,0,128,128);
      const mat=new T.MeshBasicMaterial({map:texture(p,'Understory occlusion'),transparent:true,
        depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
      // Preserve every contact. Each tile has independent bounds.
      const bins=new Map(),plane=new T.PlaneGeometry(2,2).rotateX(-PI*.5)
      const transform=new T.Matrix4()
      for(let i=0;i<contacts.length;i+=4){
        const id=Math.floor(contacts[i]/144)*1024+Math.floor(contacts[i+2]/144)
        if(!bins.has(id))bins.set(id,[])
        bins.get(id).push(i)
      }
      for(const rows of bins.values()){
        const mesh=new T.InstancedMesh(plane,mat,rows.length)
        for(let j=0;j<rows.length;j++){
          const i=rows[j],r=contacts[i+3]
          mesh.setMatrixAt(j,transform.makeScale(r,1,r).setPosition(contacts[i],contacts[i+1],contacts[i+2]))
        }
        mesh.computeBoundingBox()
        mesh.userData.passBox=mesh.boundingBox.clone().expandByScalar(.005)
        mesh.matrixAutoUpdate=false
        mesh.name='Flora/ground contacts';scene.add(mesh)
      }
      contacts.length=0
    }
    animate((t,dt,camera)=>{
      time.value=t;
      if(!camera?.position)return;
      const {x,z}=camera.position;
      for(const b of visible){
        const dx=b.x-x,dz=b.z-z;
        b.mesh.visible=dx*dx+dz*dz<(b.reach+(b.reach>155?Math.max(0,Math.min(100,camera.position.y-35)):0))**2;
      }
    })
  }
  return {tree,bush,grass,vine,finish}
}
