import {makeNormalMap} from './core.js';
import {parkBench} from './parkBench.js';
// The upland reserve. Angles in the local plan are measured from the south.
export function hills(ctx){
  const {T,box,rod,block,wild,scene,mat,sign}=ctx;
  let seed=10589;
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const {sin,cos,hypot,PI,max,min,abs,floor}=Math,TAU=2*PI;
  const stone=mat(0x998e7c,'concrete'),cement=mat(0xb3ada0,'concrete'),dark=mat(0x59594e,'concrete');
  const brass=mat(0xab8252,'rust'),iron=mat(0x414239,'rust'),copper=mat(0x547466,'rust'),rust=mat(0x85472e,'rust'),oak=mat(0x866344,'wood');
  const chart=document.createElement('canvas'),s=384;
  chart.width=s*4;chart.height=s*3;
  const c=chart.getContext('2d');
  function rect(col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function line(col,w,...pts){
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.stroke()
  }
  for(let i=0;i<12;i++){
    c.save();c.translate(i%4*s,(i>>2)*s);c.beginPath();c.rect(0,0,s,s);c.clip();
    rect(['#aaa590','#463c2e','#5c4437','#c5b495','#836e5c','#56736e','#1c323e','#223035','#d4c6a9','#4f4f45','#97826a','#474b43'][i],0,0,s,s);
    if(i===0){
      for(let j=0;j<68;j++){
        let y=r()*s,h=r()*16;
        line(r()<.65?'#3738364b':'#fcedbb56',r()*2+.47,[-3,y],[77,y-3],[149,y+h],[280,y+h*.85],[395,y+1]);
      }
    }else if(i===1){
      for(let j=0;j<9;j++)for(let k=-1;k<5;k++){
        const x=k*86+43*(j%2),y=j*43;
        rect(['#8b8272','#716b5e','#857f70','#787469'][floor(r()*4)],x,y,83,40);
        rect('#d9cfbb77',x+2,y,77,2);
        for(let l=0;l<11;l++)rect('#31292138',x+r()*81,y+r()*38,2+r()*13,1+r()*4);
      }
    }else if(i===2||i===4||i===5){
      const step=i===2?31:i===4?12:96;
      for(let j=0;j<384;j+=step){
        rect('#222119aa',j,0,3,s);rect('#dfd1af80',j+3,0,2,s);
        if(i===4)rect('#201b1a3b',j+5,0,4,s);
        for(let k=0;k<7;k++)rect('#231f19',j+4,58*k+5,2,2);
      }
      for(let j=0;j<1100;j++)rect(r()<.54?'#19171434':'#efeacc24',r()*s,r()*s,1+r()*3,r()**3*235);
    }else if(i===6){
      c.translate(192,192);
      for(let j=0;j<12;j++){
        c.strokeStyle='#ccba8a99';c.lineWidth=.85;c.beginPath();c.arc(0,0,13+j*13,0,TAU);c.stroke();
        line('#cdbe935a',.6,[0,0],[sin(j*PI/6)*156,cos(j*PI/6)*156]);
      }
      for(let j=0;j<370;j++){
        let a=r()*TAU,d=155*Math.sqrt(r()),k=.6+r()**4*3;
        rect('#e2d9be',d*cos(a),d*sin(a),k,k)
      }
      line('#c4b995',.91,[-80,-25],[-67,12],[-37,45],[8,60],[24,96],[46,83],[71,74]);
      line('#c4b995',.91,[21,-67],[36,-37],[78,-53],[113,-24],[128,-67]);
      c.fillStyle='#ddc99e';c.font='15px "Microsoft YaHei"';c.fillText('北 天 星 图    •    N O R T H',-94,178);c.translate(-192,-192);
    }else if(i===7){
      for(let j=0;j<4;j++)for(let k=0;k<3;k++){
        const x=96*j,y=128*k;
        rect(r()<.48?'#171d1d':'#586969',x+4,y+4,88,120);rect('#aea086',x,y,2,128);rect('#9b9074',x,y,94,2);
        if(r()<.45)line('#c9c7aa',1,[x+41,y+7],[x+30,y+39],[x+50,y+41],[x+33,y+82],[x+65,y+123])
      }
    }else if(i===8){
      rect('#6e5c43',40,36,240,12);rect('#9d6f54',271,20,78,87);
      for(let j=0;j<14;j++)rect('#675945',34,j*18+96,95+192*r(),5)
    }else if(i===11){
      rect('#1c2425',23,20,336,180);rect('#374941',35,33,312,157);
      for(let j=0;j<5;j++)for(let k=0;k<10;k++)rect(r()<.86?'#998e78':'#995745',25+34*k,222+28*j,19,14);
      line('#829382',3,[43,120],[82,112],[122,114],[145,75],[198,143],[270,98],[340,119])
    }
    for(let j=0;j<1050;j++)rect(r()<.6?'#1e1a1340':'#ede7d11f',r()*s,r()*s,r()*5+.3,r()**3*38+.8);
    c.restore()
  }
  const map=new T.CanvasTexture(chart);map.colorSpace=T.SRGBColorSpace;map.anisotropy=16;
  const hillNorm=makeNormalMap(chart,1.7,512);
  const surface=new T.MeshStandardMaterial({map,normalMap:hillNorm,normalScale:new T.Vector2(.70,.70),vertexColors:true,side:T.DoubleSide,roughness:.88,metalness:.04});
  surface.customProgramCacheKey=()=> 'hillSheet';
  surface.onBeforeCompile=sh=>{
    sh.uniforms.lichen={value:ctx.noise};
    sh.vertexShader='varying vec3 hillP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nhillP=position;');
    sh.fragmentShader='varying vec3 hillP;uniform sampler2D lichen;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 rockW=hillP;
      vec2 uvHill=vec2(rockW.x+rockW.z*.68,rockW.y+.31*rockW.z-.23*rockW.x);
      vec4 micro=texture2D(lichen,uvHill*.25);
      vec4 seep=texture2D(lichen,uvHill*vec2(.51,.029));
      vec4 pat=texture2D(lichen,vec2(rockW.x-rockW.z*.8,rockW.y+.72*rockW.x)*.094);
      float cliff=smoothstep(.35,.76,.35*pat.r+.21*pat.g+.24*seep.g+.20*seep.b);
      float moss=smoothstep(.56,.719,.41*pat.r+.23*pat.g+.24*micro.g+.12*micro.b+.096*(1.-smoothstep(.0,1.9,rockW.y)));
      float hLuma=dot(diffuseColor.rgb,vec3(.299,.587,.114));
      diffuseColor.rgb*=max(.28,1.27-cliff*.72+(micro.b-.5)*.49+(micro.a-.5)*.36);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.056,.076,.025)*(.45+micro.g),moss*.87);
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+moss*.16-cliff*.26+(micro.a-.5)*.14,.28,.98);
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      float hFade=smoothstep(32.,5.,length(vViewPosition));
      normal=normalize(normal+mat3(viewMatrix)*vec3(micro.a-.5,micro.b-.5,pat.b-.5)*.08*hFade);
    `);
  };
  let X,Z,p,uv,col,ix;
  const colors=new Map();
  function Q(a,b,d,e,tile=0,tint=0xffffff,f=1){
    const i=p.length/3, u=(tile%4+.006)/4,v=1-((tile>>2)+.006)/3;
    let q=colors.get(tint);if(!q){q=new T.Color(tint);colors.set(tint,q)}
    for(let pt of e?[a,b,d,e]:[a,b,d]){
      p.push(X+pt[0],pt[1],Z+pt[2]);col.push(q.r*f,q.g*f,q.b*f)
    }
    ix.push(i,i+1,i+2);uv.push(u,v-.329,u+.247,v-.329,u+.247,v);
    if(e){ix.push(i,i+2,i+3);uv.push(u,v)}
  }
  function finish(){
    if(!ix.length)return;
    const g=new T.BufferGeometry();
    for(let [name,a,size] of [['position',p,3],['uv',uv,2],['color',col,3]])g.setAttribute(name,new T.Float32BufferAttribute(a,size));
    g.setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();
    const m=new T.Mesh(g,surface);m.matrixAutoUpdate=false;m.receiveShadow=m.castShadow=true;scene.add(m)
  }
  const up=(a,h)=>[a[0],a[1]+h,a[2]];
  const angle=(a,b)=>-Math.atan2(b[2]-a[2],b[0]-a[0]);
  const mix=(a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t);
  const W=(a,b,h,tile,tint,f)=>Q(a,b,up(b,h),up(a,h),tile,tint,f);
  const B=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>box(X+x,y,Z+z,w,h,d,m,ry,rx,rz);
  const R=(a,b,q,m,n=6,q2=q)=>rod(X+a[0],a[1],Z+a[2],X+b[0],b[1],Z+b[2],q,m,n,q2);
  const C=(x,z,w,d,a=0,h=4)=>block(X+x,Z+z,w,d,.16,h,a);
  const vine=(a,l,w,ry=0)=>wild.vine(X+a[0],a[1],Z+a[2],l,w,ry);
  const tree=(x,z,h)=>wild.tree(X+x,Z+z,h,.16);
  function wall(a,b,h,tile,tint){
    W(a,b,h,tile,tint);
    const v=mix(a,b,.5);C(v[0],v[2],hypot(a[0]-b[0],a[2]-b[2]),.28,angle(a,b),h+.16)
  }
  function face(x,y,z,w,h,tile){W([x-w*.5,y,z],[x+w*.5,y,z],h,tile)}
  function scraps(x,z,n=6,y=.177){
    for(let i=0;i<n;i++){
      const a=r()*TAU,l=r()*.14+.1,X=x+r()*1.7-.85,Z=z+r()-.5;
      const t=(dx,dz)=>[X+(dx*cos(a)+dz*sin(a))*l,y+i*.003,Z+(dz*cos(a)-dx*sin(a))*l];
      Q(t(-.62,1),t(.62,1),t(.62,-1),t(-.62,-1),8)
    }
  }
  function hill(x,z,w,d,h,layers=4){
    // Wind-eroded blocks with recessed sediment beds, exposed quartz and a moss cap.
    const n=9,shift=r()*.7;
    const per=Array.from({length:n},()=>[.84+r()*.19,r()*.12,r()*.15]);
    let prev=null;
    for(let k=0;k<=layers;k++){
      const s=k/layers,pts=[];
      for(let j=0;j<n;j++){
        const a=j*TAU/n+shift,[wide,dy,tip]=per[j],scale=wide*(1-s*s*.47-r()*.11);
        pts.push([x+w*scale*sin(a)+s*.13*w,h*(s*(1-tip)+dy-.11),z+d*scale*cos(a)-.11*s*d]);
      }
      if(prev)for(let j=0;j<n;j++){
        let b=(j+1)%n;
        Q(prev[j],prev[b],pts[b],pts[j],0,k===layers?0x9ca086:0xbab5a8,.68+r()*.48);
        if(k===layers){
          Q(pts[j],pts[b],[x+.11*w,h*.902,z-.1*d],null,0,0x899563,.8+r()*.46)
        }else W(pts[j],pts[b],.069,0,0x716757,.6)
      }
      prev=pts
    }
    if(h>.52)C(x,z,w*1.41,d*1.42,0,h*.84)
  }
  function stones(x,z,n,dist){
    for(let i=0;i<n;i++){
      const t=TAU*r(),D=dist*r(),a=.22+r()**2*.91;
      hill(x+sin(t)*D,z+cos(t)*D,a,a*.82,a*(.42+r()*.47),2)
    }
  }

  function observatory(){
    const n=28,ring=(i,y,d=13)=>[d*sin(i*TAU/n),y,d*cos(i*TAU/n)];
    const dome=(i,j)=>{
      const a=j*PI/14,k=1-Math.max(0,1-abs(i-21)*.24)*.155;
      return ring(i,6.47+11.7*sin(a)*k,13.07*cos(a)*k)
    };
    for(let i=0;i<n;i++){
      const gap=i===0||i===n-1||(i>=6&&i<=7)||i===20;
      const a=ring(i,.16),b=ring(i+1,.16),A=ring(i,6.41),B=ring(i+1,6.41);
      if(!gap){
        wall(a,b,1.36,1);
        W(up(a,1.36),up(b,1.36),3.49,i%4===0?2:i%3===0?3:7);
        W(up(a,4.85),up(b,4.85),1.37,3);
        R(up(a,1.36),up(b,1.36),.128,stone,6);
      }else W(up(a,4.8),up(b,4.8),1.41,4);
      if(i!==0&&i!==7){
        R(a,A,.24,stone,8);C(a[0],a[2],.54,.54)
      }
      R(A,B,.235,copper,7);R(up(A,-1.34),up(B,-1.34),.125,iron,6);
      Q(A,B,ring(i+1,6.41,11.45),ring(i,6.41,11.45),4);
      if(i%4===1)vine(up(A,.2),3.8+r()*4,2.1,angle(A,B));
      for(let j=0;j<7;j++){
        const meridian=i===0||i===13||i===14||i===27;
        const rip=(i>=18&&i<=24&&j>=(i===21||i===22?0:1))||i===4&&j>=3;
        const broken=meridian||rip||r()<.107;
        const q=dome(i,j),t=dome(i+1,j),v=dome(i+1,j+1),u=dome(i,j+1);
        if(!broken&&j<6)Q(q,t,v,u,5,i%3?0xcadacf:0xb5c4ba);
        else if(!meridian&&j<5&&r()<.31)Q(q,t,mix(u,v,.28),null,5);
        if(!rip&&i!==0&&i!==14&&(i%2===1||j<3))R(q,u,.107,brass,5);
        if(!meridian&&(j===2||j===4||j===6)&&(!rip||r()<.38))R(q,t,.11,iron,6);
        if(rip&&j===1&&r()<.75)R(q,up(t,-1.65),.058,rust)
      }
    }
    // Sliding shutters straddle the meridian, one has lost its drive rack.
    for(let i of [1,27])for(let j=0;j<6;j++){
      R(up(dome(i,j),.12),up(dome(i,j+1),.12),.205,copper,8);
      R(up(dome(i,j),.12),dome(i,j),.14,brass,6)
    }
    B(0,4.75,12.95,7.88,1.19,.33,sign('栖 山 天 文 台    OBSERVATORY',7.88,1.19,'#384b4c','#dbc596'));
    B(0,4.05,13.44,8.48,.21,2.65,copper,0,-.061,-.017);
    for(let i of [-1,1])R([i*3.1,5.63,12.61],[i*3.1,4.01,14.48],.086,iron);
    const base=[-5.67,.16,-4.76];
    R(base,up(base,.66),2.16,stone,14,2.06);C(base[0],base[2],3.87,3.87);
    R(up(base,.66),up(base,3.58),1.37,cement,12,.84);
    R(up(base,3.58),up(base,4.04),1.21,brass,18);
    R(up(base,4.04),up(base,4.38),1.02,iron,18);
    for(let i=0;i<18;i++){
      const a=i*TAU/18;
      B(base[0]+sin(a)*1.23,3.83,base[2]+cos(a)*1.23,.16,.29,.2,brass,a);
    }
    const center=up(base,5.88);
    for(let i of [-1,1])R(up(base,4),[center[0],center[1],center[2]+i*1.14],.37,copper,8,.27);
    R([center[0],center[1],center[2]+1.6],[center[0],center[1],center[2]-1.6],.55,iron,14);
    const t=(a,v=0,z=0)=>[center[0]+.856*a-.515*v,center[1]+.515*a+.856*v,center[2]+z];
    R(t(-3.87),t(7.46),.76,cement,20,.96);
    for(let [a,len,radius,m] of [[-5.15,1.39,.24,iron],[-4.18,.59,.56,brass],[-3.67,.51,.92,copper],[-2.2,.23,.87,iron],[-.63,1.33,1.064,copper],[2.5,.24,.98,iron],[5.3,.25,1.04,copper],[6.68,1.13,1.09,brass],[7.81,.16,1.03,iron]])R(t(a),t(a+len),radius,m,20);
    R(t(7.93),t(7.988),.86,mat(0x263e42),20);
    R(t(1,1.23),t(5.78,1.23),.137,copper,9,.21);
    for(let a of [1.71,4.64])R(t(a,.85),t(a,1.25),.11,brass,5);
    R(t(-1.51,-.82),t(-1.51,-2.36),.16,brass,9);
    R(t(-1.51,-2.36),t(-1.51,-1.46),.38,iron,10);
    // Hand-tuned console, sky planisphere and log book.
    B(0,3.07,-11.78,5.35,5.29,.34,oak);C(0,-11.78,5.35,.34);
    face(0,.61,-11.597,5.03,5.01,6);
    B(5.97,.78,-6.29,4.72,1.23,1.06,oak);C(5.97,-6.29,4.72,1.06);
    B(5.93,1.42,-6.3,4.93,.13,1.24,iron);
    for(let i=0;i<3;i++){
      let x=4.46+i*1.49;
      B(x,2.04,-6.52,1.32,1.14,.47,iron);
      face(x,1.565,-6.27,1.22,.93,11);
      for(let j=0;j<4;j++)B(x-.4+j*.26,1.53,-6.02,.15,.11,.15,j%3?brass:copper);
    }
    for(let a of [4.1,7.27]){
      R([a,.16,-4.47],[a,.79,-4.47],.09,iron);
      R([a,.74,-4.47],[a,.87,-4.47],.43,oak,12);
      C(a,-4.47,.74,.74,0,.89);
    }
    B(7.57,.96,4.78,4.62,.16,1.49,oak);C(7.57,4.78,4.62,1.49);
    for(let i of [-1,1])B(7.57+i*2,.55,4.78,.14,.78,1.42,iron);
    scraps(7.05,4.8,7,1.05);scraps(7,6.17);
    B(8.82,1.29,4.69,.67,.5,.5,copper);
    R([8.82,1.54,4.69],[8.82,1.78,4.69],.094,brass);
    R([8.82,1.78,4.69],[8.82,2.02,4.69],.38,iron,10,.14);
    // The brass armillary sphere has slipped sideways on its stone plinth.
    const ox=6.69,oz=8.31;
    R([ox,.16,oz],[ox,1.44,oz],.68,stone,10,.49);
    R([ox,1.41,oz],[ox,1.49,oz],.65,brass,12);
    C(ox,oz,1.32,1.32,0,3.8);
    for(let i=0;i<4;i++){
      const q=j=>{
        let a=j*TAU/24,u=1.1*cos(a),v=1.1*sin(a),t=.41+i*.74;
        return [ox+u*cos(t)-v*.14,2.54+v*.981+u*.14,oz+u*sin(t)]
      };
      for(let j=0;j<24;j++)if(i<3||j%9>1)R(q(j),q(j+1),.023+i*.007,i%2?copper:brass,5)
    }
    R([ox-.37,1.19,oz],[ox+.37,3.8,oz],.044,iron);
    R([ox-.06,2.38,oz],[ox+.04,2.74,oz],.21,brass,10);
    B(3.84,.85,9.12,.92,.17,.57,oak,.15,.28);
    B(3.84,.52,9.12,.12,.72,.12,brass);
    C(3.84,9.12,.92,.57,.15,.99);
    for(let j=0;j<20;j++){
      let a=j*TAU/20,b=(j+1)*TAU/20;
      const mark=(a,r)=>[sin(a)*r,.179,cos(a)*r];
      if(j===8||j===16)continue;
      Q(mark(a,4.61),mark(b,4.61),mark(b,4.84),mark(a,4.84),10,0xc0ad82);
      if(j%5===0)Q(mark(a-.052,4.54),mark(a+.052,4.54),mark(a,3.74),null,10,0xb5ab96)
    }
    hill(-8.74,5.01,3.12,2.66,1.48);stones(-7.74,6.87,13,2.33);
    tree(-8.72,5.4,14.9);
    for(let j=0;j<5;j++)vine(dome(18+j,2),3.4+r()*5.13,2.1);
  }

  function tunnel(k){
    const ar=(i,z,r=5.28)=>[r*cos(i*PI/14),2.62+r*sin(i*PI/14),z];
    for(let i=0;i<14;i++){
      const lo=k===0?-14:-9;
      for(let j=lo;j<12;j+=4){
        let t=min(j+4,12);
        if(k===1&&i>8&&i<12&&j<0)continue;
        Q(ar(i,j),ar(i+1,j),ar(i+1,t),ar(i,t),1,0x928e7d,.57);
        Q(ar(i,j,6),ar(i+1,j,6),ar(i+1,t,6),ar(i,t,6),0,0x9b947f);
      }
      for(let z of [lo,12])Q(ar(i,z),ar(i+1,z),ar(i+1,z,6),ar(i,z,6),1);
      for(let z of [11.98,2,-5])R(ar(i,z),ar(i+1,z),.176,iron,5)
    }
    for(let j of [-1,1]){
      const x=5.44*j;
      for(let z=-13;z<12;z+=5)wall([x,.16,z],[x,.16,z+5],2.65,1);
      for(let i=0;i<3;i++)hill(10.03*j,-9.35+i*9.32,5.64,6.21,8.5+r()*6);
      B(x,2.4,-.81,.16,.28,25.72,iron);
      B(j*.89,.294,.6,.112,.166,29,iron);
      vine([x,7.83,11.4],6.2,2.74)
    }
    for(let i=-13;i<16;i+=1.38)if(r()>.12)B(r()*.18,.201,i,3.54,.18,.26,oak,(r()-.5)*.12);
    if(k){
      hill(-2,-8.12,6.01,5.29,8.39);hill(3.21,-8.05,3.81,5.61,6.76);
      stones(1.7,-3.36,9,3.22)
    }else{
      hill(-2.87,-7.59,2.74,2.99,2.94);stones(-3,-5,9,2);
    }
    B(3.55,.97,9.12,1.42,1.64,.8,rust);C(3.55,9.12,1.42,.8);
    face(3.55,.3,9.53,1.2,1.42,11);
    B(.13,8.18,12.41,6.61,.91,.35,sign(k?'旧 北 线    封 闭':'栖 山 隧 道    02',6.61,.91,'#57554b','#d5cab2'));
    tree(10,12.6,9.3);tree(-10.2,-11.3,14.4)
  }
  function dish(x,z,size,tilt){
    const a=tilt,co=cos(a),si=sin(a),h=1.44+size;
    const P=(i,d,b=0)=>{
      const u=i*PI/10,X=sin(u)*d,Z=cos(u)*d,Y=d*d/(2*size)+b;
      return [x+X,h+co*Y-si*Z,z+si*Y+co*Z]
    };
    R([x,.16,z],[x,1.04,z],size*.34,dark,10,size*.28);
    R([x,1.04,z],[x,h,z],.41,steelBlue,8);C(x,z,size*.59,size*.59);
    for(let j of [-1,1])R([x+j*size*.24,.65,z],[x+j*.25,h,z],.14,rust,5);
    for(let i=0;i<20;i++){
      if(i===4||i===5)continue;
      if(r()<.73)Q(P(i,size*.55),P(i+1,size*.55),P(i+1,size),P(i,size),i%4?3:4);
      Q(P(i,size*.55),P(i+1,size*.55),P(0,0),null,3);
      R(P(i,size),P(i+1,size),.068,iron,5);
      if(i%2===0)R(P(i,size),P(i,0),.082,copper,4);
      if(i%5===1)R(P(i,size*.79),P(i,0,size*.9),.065,iron)
    }
    R(P(0,0,size*.9),P(0,0,size*1.08),.3,brass,8)
  }
  const steelBlue=mat(0x69716c,'rust');
  function bench(x,z,len=3.48){
    parkBench(ctx,X+x,.16,Z+z,0,len,oak,iron,stone,brass)
  }
  function openPark(k){
    if(k===0){
      for(let t=0;t<5;t++){
        const d=4.61+t*2.35;
        for(let i=-4;i<4;i++){
          if((i===0||i===-1)&&t<4||r()<.08)continue;
          const p=i=>[sin(i*.33)*d,.16,cos(i*.33)*d];
          let a=p(i),b=p(i+1),mid=mix(a,b,.5),h=.67+t*.38;
          wall(a,b,h,1);B(mid[0],h+.14,mid[2],d*.334,.11,.76,stone,angle(a,b));
        }
      }
      B(0,.29,-7,14,.32,5.17,dark);C(0,-7,14,5.17,0,.49);
      for(let i=0;i<11;i++)B(-6.54+i*1.31,.48,-7,1.28,.074,5.27,oak,.016*r());
      for(let i of [-1,1]){
        R([i*6.27,.46,-9.27],[i*6.27,6.63,-9.27],.2,rust);
        R([i*6.27,6.63,-9.27],[i*6.27,5.43,-4.83],.18,rust);
      }
      Q([-6.27,5.43,-4.83],[6.27,5.43,-4.83],[6.27,6.63,-9.27],[-6.27,6.63,-9.27],4);
      scraps(-4.77,-6,7,.54)
    }else{
      // Keep the rear uprights in front of the pergola posts.
      for(let i=0;i<4;i++)bench(-9.13+6.11*i,k===1?-3.4:-4.21);
      if(k===1){
        for(let j of [-1,1])for(let i=-2;i<=2;i++){
          const x=5.4*i,z=j*4;
          B(x,2.33,z,.28,4.36,.28,oak);C(x,z,.3,.3);
          if(i!==2)B(x+2.7,4.5,z,5.48,.21,.23,oak);
          if(i%2)vine([x,4.52,z],3.4,1.71)
        }
        for(let x=-11;x<12;x+=1.2)if(r()<.71)B(x,4.69,.2,.26,.23,10,oak,0,r()*.03)
      }
    }
    tree(-12.2,-9.42,12);tree(12.13,-9.45,16);
    stones(-8.57,5.14,9,3.25)
  }
  function cabin(k,x,z,width,depth,roof,glass=false){
    const a=width/2,b=depth/2,H=glass?4.8:k%2?3.5:4.08,wallTile=glass?7:k%3?2:1;
    const P=(u,y,v)=>[x+u,y,z+v];
    for(let j of [-1,1]){
      for(let i=0;i<3;i++){
        const u=(i/3-.5)*depth;
        if(i!==1||k%2===0)wall(P(j*a,.16,u),P(j*a,.16,u+depth/3),H-.16,glass||i===1?7:wallTile);
        B(x+j*a,H*.52,z+u,.23,H,.25,glass?iron:oak);
        C(x+j*a,z+u,.23,.25)
      }
      wall(P(1.85*j,.16,b),P(a*j,.16,b),H-.16,k%3===0?1:7);
      wall(P(a*j,.16,-b),P(0,.16,-b),H-.16,wallTile);
      B(x+1.85*j,H*.51,z+b,.18,H,.32,oak);
      R(P(0,H+roof,-b),P(a*j,H,-b),.141,oak);
      for(let i=0;i<7;i++){
        const z0=(depth+1.44)*(i/7-.5),z1=z0+(depth+1.44)/7;
        if(i!==0&&(i===2&&j===1||r()<.18)){
          R(P(0,H+roof,z0),P(a*j*.78,H+.21,z0),.104,iron,4);
          continue
        }
        const A=P((a+.86)*j,H-.36,z0),B=P((a+.86)*j,H-.36,z1),C=P(0,H+roof,z1),D=P(0,H+roof,z0);
        Q(A,B,C,D,glass?7:k%3===1?5:4);
        R(A,D,.104,glass?iron:oak,5)
      }
    }
    Q(P(-a,H,b),P(a,H,b),P(0,H+roof,b),null,wallTile);
    Q(P(-a,H,-b),P(a,H,-b),P(0,H+roof,-b),null,wallTile);
    B(x,H-.14,z+b,width+.58,.42,.3,oak);
    B(x,H+roof,z,.32,.31,depth+1.86,glass?iron:oak);
    if(!glass){
      const h=H+roof*.73;
      B(x-a*.58,h*.5,z-b*.71,1.18,h,1.08,stone);
      B(x-a*.58,h,z-b*.71,1.43,.26,1.3,dark);
      C(x-a*.58,z-b*.71,1.18,1.08);
      bench(x+a*.42,z-b*.61,3.69);
      B(x-a*.45,.93,z+1.63,3.16,.11,1.42,oak);
      for(let s of [-1,1])B(x-a*.45+s*1.35,.53,z+1.63,.19,.8,1.39,iron);
      C(x-a*.45,z+1.63,3.16,1.42,0,.97);
      scraps(x-a*.45,z+1.5,6,1);
      B(x-a*.32,1.28,z-b+.43,1.83,2.24,.61,iron);
      face(x-a*.32,.24,z-b+.75,1.7,1.96,11);
      C(x-a*.32,z-b+.43,1.83,.61);
      B(x+a*.61,1.98,z-b+.08,2.7,2.7,.11,oak);
      face(x+a*.61,.72,z-b+.14,2.56,2.53,6)
    }else{
      for(let i of [-1,1]){
        B(x+i*a*.51,.6,z,a*.49,.82,depth*.76,stone);
        C(x+i*a*.51,z,a*.49,depth*.76,0,1.06);
        for(let j=-2;j<3;j++)wild.bush(X+x+i*a*.51,Z+z+depth*.14*j,1.8+r()*.73,1.02)
      }
    }
    vine(P(-a*.67,H+roof*.29,b+.14),4.4,2.3);
    vine(P(a*.82,H+.32,b+.14),3.7,1.81);
    stones(x+a*.8,z+b+2.2,7,2.25)
  }

  function lookout(k){
    const radio=k===2,h=radio?27:k?12:17;
    const P=(i,y)=>[(6.63-y/h*2.85)*sin(PI*.25+i*PI*.5),y,(6.63-y/h*2.85)*cos(PI*.25+i*PI*.5)];
    for(let i=0;i<4;i++){
      const p=P(i,.16);
      R(p,P(i,h),.31,radio?rust:oak,6,.22);
      C(p[0],p[2],.73,.73);
      B(p[0],.57,p[2],1.28,.91,1.28,stone);
      for(let j=0;j<4;j++){
        const lo=h*j/4+.37,hi=h*(j+1)/4;
        R(P(i,hi),P(i+1,hi),.128,iron,5);
        if(j>0||i===1){
          R(P(i,lo),P(i+1,hi),.115,rust,5);
          if(r()>.3)R(P(i+1,lo),P(i,hi),.098,iron,5)
        }
      }
      if(!radio){
        if(i!==3)W(P(i,h),P(i+1,h),3.3,7);
        R(P(i,h),P(i,h+3.45),.12,iron,5);
        Q(P(i,h+3.45),P(i+1,h+3.45),[0,h+5.88,0],null,5)
      }
    }
    B(0,h,0,6.17,.23,6.17,iron);
    if(radio){
      R([0,h,0],[1,h+11,0],.27,rust,7,.13);
      for(let i=0;i<4;i++){
        R([0,h+2+i*2,0],[2.5,h+2+i*2,0],.069,iron);
        B(2.42,h+2.6+i*2,0,.62,1.4,.22,cement)
      }
    }
    tree(-8,8,11);hill(10,-6,5.1,6.2,5.52);stones(-7,6,9,3.54)
  }
  function ruin(k){
    for(let j=0;j<4;j++){
      const d=(j-1.5)*5.62;
      for(let x of [-9.2,9.2]){
        const h=1.35+r()*6;
        B(x,h*.5,d,.81,h,.93,stone,r()*.12);C(x,d,.8,.93);
        for(let l=0;l<3;l++)R([x-.25+l*.21,h-.12,d],[x-.4+l*.36,h+.75+r()*.84,d+.21],.032,rust,4);
        if(j<3&&r()<.72)wall([x,.16,d],[x,.16,d+5.61],1.16+r()*1.34,1)
      }
    }
    B(-1,1.23,-8.51,16,2.14,.47,stone);C(-1,-8.51,16,.47);
    B(-5.3,.99,4.52,5.1,.64,2.13,dark,.31,.72,.26);C(-5.3,4.52,5.1,2.13,.31);
    stones(-6.43,3.6,14,4.25);stones(7,-6,9,4.25);
    tree(-5.72,-5.27,10.43);tree(6.6,6.2,12.41);
    if(k)bench(4,-4.27,4.66)
  }
  // 4 southeastern plots belong to the residential district.
  const layout=[
    'crag','ridge','tunnel','ridge','radio','pine',
    'pine','look','slide','lodge','dish','twin',
    'ridge','shed','dish','garden','rail','crag',
    'ruin','pine','obs','glass','roof','look',
    'town','garden','stage','shed',null,null,
    'crag','lodge','ruin','roof',null,null
  ];
  for(let k=0;k<36;k++){
    const name=layout[k];if(!name)continue;
    X=-476+56*(k%6);Z=-476+56*floor(k/6);seed=13655+994111*k;
    p=[];uv=[];col=[];ix=[];
    if(name==='obs')observatory();
    else if(name==='tunnel'||name==='rail')tunnel(name==='rail'?1:0);
    else if(name==='look'||name==='radio')lookout(name==='radio'?2:k%2);
    else if(name==='ruin')ruin(k%2);
    else if(name==='stage'||name==='garden')openPark(name==='stage'?0:k%2?1:2);
    else if(name==='dish'||name==='twin'){
      if(name==='dish'){
        dish(-4.37,-3.22,k===14?8.6:6.62,k===14?.92:.52);
        cabin(4,8.52,4.89,8.71,7.41,1.91)
      }else{
        dish(-7.21,6.23,5.44,.78);dish(7.21,-6.14,6.5,-.41);
        hill(-7.72,-7.42,5.32,4.86,3.12)
      }
    }else if(['crag','ridge','pine','slide'].includes(name)){
      const count=name==='pine'?2:name==='slide'?6:4,high=name==='ridge'?19:name==='pine'?4:12;
      for(let i=0;i<count;i++){
        const d=k%2?-1:1;
        const x=i%2?9.27:-9.27,z=d*((i>>1)*8.91-8.92);
        hill(x,z,5.77,6.56,high*(.65+r()*.65),5);
        if(i%2===0)hill(x+4.54,z+1.63,3.04,4.12,high*(.34+r()*.39))
      }
      stones(3.41,3,14,6.72);
      if(name==='pine'){
        tree(-6,7,17);tree(12,10,14);tree(-2,1.5,12);
        if(k===5)tree(-12.4,11.3,11)
      }else{tree(-8.1,-2.8,13.43);tree(6.72,10.93,12.56)}
    }else if(name==='town'){
      cabin(3,-7.6,2.82,11.17,11.32,4.33);
      cabin(2,7.6,-4.23,10.91,12.57,3.72);
      tree(8.42,10.49,11.7)
    }else{
      const glass=name==='glass',roof=name==='roof';
      const x=k%2?-2.8:1.9,z=k%2?-1.31:-3.67;
      cabin(k,x,z,glass?18.4:roof?15.6:17.3,glass?19.1:12.9,glass?4.13:name==='lodge'?7.74:roof?5.43:2.63,glass);
      if(k===9||k===21||k===31){
        const label=k===9?'山 林 管 理 站':k===21?'天 体 植 物 园':'栖 山 旅 舍';
        B(x,3.18,z+(glass?9.55:6.45)+.17,4.95,.82,.22,sign(label,4.95,.82,'#554c3c','#d5c499'),0,0,.037)
      }
      tree(-12.74,9.43,13.4);hill(10.24,-10.51,5.33,4.83,6.28)
    }
    finish()
  }
}
