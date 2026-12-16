import {shardProfile} from './shardProfile.js'
// Three landmarks. Local +Z points towards the main entrance, local Y=0 is the pavement.
export function buildPlaces(ctx) {
  const { T, scene, box, rod, block, mat, wild } = ctx;
  const PI = Math.PI, H = PI / 2, F = .16;
  let seed = 2591203;
  function R() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296 }
  const rr = (a,b) => a+(b-a)*R(), pick = a => a[Math.floor(R()*a.length)], both = [-1,1];
  const stone = c => mat(c,'concrete'), iron = c => mat(c,'rust'), wood = c => mat(c,'wood');
  const patina = iron(0x536559), teal = iron(0x36554d), copper = iron(0x886142), steel = iron(0x57534a),
    dark = iron(0x353931), gold = iron(0xbe9652), lime = stone(0xbeb9a3), grey = stone(0x918d7e),
    shade = stone(0x68665d), darkWood = wood(0x593a29), walnut = wood(0x815b3a), cream = iron(0xb9b49c);
  const canvas = (w,h) => {
    let c = document.createElement('canvas'); c.width = w; c.height = h;
    return c.getContext('2d');
  };
  function tex(g) {
    const m = new T.CanvasTexture(g.canvas);
    m.colorSpace = T.SRGBColorSpace; m.anisotropy = 4;
    return m;
  }
  function line(g,x,y,x1,y1,w,c) {
    g.beginPath(); g.strokeStyle=c; g.lineWidth=w; g.moveTo(x,y); g.lineTo(x1,y1); g.stroke();
  }
  function text(g,s,x,y,n,c,align='center',family='Microsoft YaHei',weight='bold',max=2000) {
    g.textBaseline='middle'; g.textAlign=align;
    g.font=weight+' '+n+'px "'+family+'",Arial,sans-serif';
    g.fillStyle=c; g.fillText(s,x,y,max);
  }
  function circle(g,x,y,r,c) {
    g.beginPath(); g.arc(x,y,r,0,PI*2); g.fillStyle=c; g.fill();
  }
  function dirty(g,w,h,count,alpha=1) {
    g.save();
    for(let i=0;i<count;i++) {
      const x=R()*w, y=R()*h, k=rr(.3,2);
      g.globalAlpha=rr(.04,.31)*alpha;
      g.fillStyle=R()<.8?'#231808':'#f6edd1';
      g.fillRect(x,y,k*rr(.8,2.4),k*rr(.5,2));
      if(i%42===0) g.fillRect(x,R()<.5?0:y,k*rr(.2,2),rr(.04,.68)*h);
    }
    g.restore();
  }
  // Wayfinding signs, paintings, clock faces and book spines share one atlas.
  const atlas=canvas(2048,2048), ivory='#e9e3ca';
  let cursorX=0,cursorY=0,row=0;
  function tile(w,h,draw) {
    if(cursorX+w>2048) {cursorX=0; cursorY+=row; row=0}
    if(cursorY+h>2048) throw new Error('Landmark sign atlas is full');
    let x=cursorX,y=cursorY; cursorX+=w; row=Math.max(row,h);
    const g=atlas;
    g.save(); g.translate(x,y); g.beginPath(); g.rect(0,0,w,h); g.clip();
    draw(g,w,h); g.restore();
    return [(x+1.5)/2048,1-(y+h-1.5)/2048,(x+w-1.5)/2048,1-(y+1.5)/2048];
  }
  function plaque(title,sub,bg,fg=ivory,large=false) {
    return tile(large?1024:512,large?224:128,(g,w,h)=>{
      g.fillStyle=bg; g.fillRect(0,0,w,h);
      g.strokeStyle=fg; g.lineWidth=h*.008; g.strokeRect(8,8,w-16,h-16);
      const sz=large?111:54;
      text(g,title,w/2+2,h*.403+3,sz,'#16150f9e','center','Microsoft YaHei','bold',w*.9);
      text(g,title,w/2,h*.403,sz,fg,'center','Microsoft YaHei','bold',w*.9);
      text(g,sub,w/2,h*.785,h*.135,fg,'center','Arial','normal',w*.88);
      for(let x of [18,w-18]) for(let y of [18,h-18]) {
        circle(g,x,y,4,'#291810'); circle(g,x-1,y-1,2.8,'#918270');
      }
      const grad = g.createLinearGradient(0,0,0,h);
      grad.addColorStop(0,'#1b1203af'); grad.addColorStop(.2,'#dab89b10');
      grad.addColorStop(.8,'#ffffff00'); grad.addColorStop(1,'#31261655');
      g.fillStyle=grad; g.fillRect(0,0,w,h);
      dirty(g,w,h,w*3.1);
      const state=seed;
      // Rust creeps outwards from exposed bolt heads and chips in the enamel.
      for(let j=0;j<w/7;j++){
        const x=R()*w, y=R()<.56?7:h-7, n=rr(1.3,9);
        for(let l=0;l<14;l++){
          g.fillStyle=pick(['#6e3e1a88','#291c1494','#2b1d0f96','#a1592e97']);
          g.fillRect(x+rr(-n,n),y+rr(-.65,.65)*n,rr(.6,3),rr(.6,2.4));
        }
        if(j%9===0) {
          const d=g.createLinearGradient(0,y,0,y+h*.45);
          d.addColorStop(0,'#2b1d1094');d.addColorStop(1,'#77432400');
          g.fillStyle=d;g.fillRect(x,y,rr(2,7),h*.45);
        }
      }
      seed=state;
    });
  }
  const greenSign = plaque('植 物 园 温 室','B O T A N I C A L    C O N S E R V A T O R Y','#1e453e',ivory,true);
  const librarySign = plaque('市 立 图 书 馆','M U N I C I P A L    L I B R A R Y','#343935','#ddba75',true);
  const stationSign = plaque('中 央 车 站','C E N T R A L    S T A T I O N','#543d32',ivory,true);
  const timetable=tile(1024,352,(g,w,h)=>{
    g.fillStyle='#192624';g.fillRect(0,0,w,h); g.fillStyle='#475148';g.fillRect(0,0,w,64);
    const headings=['车次 TRAIN','终到 DESTINATION','开车 TIME','检票口 GATE','状态 STATUS'];
    const trips=[
      ['D 5207','东港北','16:37','1 A','停运'],['G 804','云岭南','17:20','3 B','停运'],
      ['C 2162','滨江','17:45','2 A','停运'],['G 9330','西山','18:10','2 B','停运'],
      ['K 812','鹿原东','19:02','1 B','停运']
    ];
    for(let i=0;i<5;i++){
      const xx=[106,312,544,740,926][i];
      text(g,headings[i],xx,33,21,ivory);
      line(g,0,64+i*56,w,64+i*56,2,'#63756999');
      trips.forEach((v,j)=>text(g,v[i],xx,92+j*56,31,i===4?'#c16d42':'#d7c38c','center','Consolas'));
    }
    for(let i=0;i<120;i++)line(g,0,i*3,w,i*3,1,'#10191377');
    dirty(g,w,h,3300);
  });
  const clock=tile(512,512,(g,w,h)=>{
    circle(g,256,256,254,'#272d27');circle(g,256,256,248,'#827153');
    circle(g,256,256,238,'#3b4037');circle(g,256,256,224,'#d7cfaf');
    g.save();g.translate(256,256);
    for(let i=0;i<60;i++){
      const a=i/30*PI, x=Math.sin(a), y=-Math.cos(a);
      line(g,x*210,y*210,x*(i%5?200:184),y*(i%5?200:184),i%5?3:8,'#272d27');
      if(i%5===0) text(g,String(i?i/5:12),x*156,y*156,43,'#31362f','center','Arial');
    }
    text(g,'CENTRAL',0,-74,15,'#60523d');
    line(g,0,0,98,36,19,'#22291f');line(g,0,0,117,-141,12,'#22291f');
    line(g,-32,-34,139,145,4,'#7e3020');circle(g,0,0,17,'#604533');
    g.restore();
    g.save();g.beginPath();g.arc(256,256,224,0,PI*2);g.clip();
    dirty(g,w,h,3600);g.restore();
  });
  const leafPoster=tile(384,512,(g,w,h)=>{
    g.fillStyle='#c1ba9c';g.fillRect(0,0,w,h);
    text(g,'雨 林 植 物 志',w/2,50,37,'#244438');
    text(g,'FLORA    •    FERN COLLECTION',w/2,91,16,'#3c4c35');
    for(let j=0;j<3;j++){
      g.save();g.translate(175,436);g.rotate([-.56,.014,.61][j]);
      let n=j===1?305:224;
      line(g,0,0,-13,-n,3,'#554c23');
      for(let i=0;i<19;i++)for(let s of both){
        let u=i/19, y=-n*(.17+.83*u), l=48*Math.sin((u*.84+.15)*PI);
        g.beginPath();g.ellipse(y*.04+s*l*.8,y-10,l,6,-.49*s,0,PI*2);
        g.fillStyle=pick(['#586435','#3c5a35','#6c743c','#455930']);g.fill();
      }
      g.restore();
    }
    text(g,'03       /       蕨  类  植  物       /       FILICOPSIDA',w/2,470,16,'#3b4229');
    dirty(g,w,h,1500);
  });
  const counter = plaque('咨 询 服 务','INFORMATION     /    01','#3c493f');
  const waiting = plaque('第 一 候 车 室','WAITING ROOM    /    01','#2a4945');
  const spines=[];
  for(let k=0;k<2;k++)spines.push(tile(1024,640,(g,w,h)=>{
    g.fillStyle='#231d15';g.fillRect(0,0,w,h);
    for(let i=0;i<5;i++){
      let x=0,y=(i+1)*128;
      while(x<w-6){
        let bw=rr(9,24),bh=rr(81,119);
        x+=R()<.06?rr(28,92):1.6;
        g.save();g.translate(x,y-8);g.rotate(R()<.095?.155:0);
        const col=pick(['#5c634a','#957957','#9f785c','#525e68','#785240','#61634b','#bcaa89','#384b50','#814f36','#949378']);
        g.fillStyle=col;g.fillRect(0,-bh,bw,bh);
        g.fillStyle='#ffffff2b';g.fillRect(1,-bh,1.5,bh);
        g.fillStyle='#22170960';g.fillRect(bw-3,-bh,3,bh);
        g.fillStyle='#c8b58f';g.fillRect(2,-16,bw-5,10);
        if(R()>.5) {g.fillRect(2,7-bh,bw-5,2);g.fillRect(2,10-bh,bw-5,1)}
        for(let l=0;l<7;l++){g.fillStyle=R()<.7?'#d6c092':'#302515';g.fillRect(3,19+l*4-bh,rr(2,bw-6),rr(.6,2))}
        g.restore();x+=bw;
      }
      const grad=g.createLinearGradient(0,y-128,0,y);
      grad.addColorStop(0,'#130f0ae6');grad.addColorStop(.26,'#130f0a52');grad.addColorStop(.78,'#0804000a');grad.addColorStop(1,'#1b160d70');
      g.fillStyle=grad;g.fillRect(0,y-128,w,128);g.fillStyle='#543c25';g.fillRect(0,y-8,w,8);
    }
    dirty(g,w,h,3500);
  }));
  const reading = plaque('自 然 科 学','SCIENCE    /    03','#573c29');
  const gate = plaque('检 票 口    2 A','TICKET GATE   →   PLATFORM 2','#2a4945');
  const herb = plaque('桫 椤','ALSOPHILA   SPINULOSA','#244639');
  const palm = plaque('苏 铁','CYCAS   REVOLUTA','#244639');
  const desk = plaque('图 书 归 还','BOOK    RETURN','#5b4030');
  const ticket = plaque('售 票 处','TICKETS     /     01','#364647');
  const ivySeed=seed;
  const growth = tile(1024,128,(g,w,h)=>{
    for(let i=0;i<170;i++){
      const x=rr(10,w-10),l=(.16+.84*Math.pow(R(),2))*(.48+.38*Math.cos(x*.023)+.13*Math.sin(x*.063));
      const step=rr(-.35,.35),n=Math.max(2,Math.floor(l*21));
      line(g,x,0,x+step*n*5,n*5,1.8,'#382e18');
      for(let k=0;k<n;k++){
        const u=x+step*k*5+rr(-4,4),v=k*5+rr(-1,1);
        for(let side of both){
          const a=rr(.31,1.09)*side, size=rr(4,8);
          g.fillStyle=pick(['#2c4221','#47592b','#657434','#40582d','#3a4721','#53602a','#29371a','#3e5629']);
          g.beginPath();g.ellipse(u+side*3,v+2,size,size*.62,a,0,PI*2);g.fill();
          line(g,u,v,u+side*7,v+5,.67,'#b1aa5d94');
        }
      }
    }
  });
  seed=ivySeed;
  const decals = new T.MeshLambertMaterial({map:tex(atlas),alphaTest:.47,side:T.DoubleSide});
  const glassG=canvas(384,384);
  const grad=glassG.createLinearGradient(40,0,130,390);
  grad.addColorStop(0,'#dcebf0');grad.addColorStop(.39,'#97b3af');grad.addColorStop(.43,'#bed1c9');
  grad.addColorStop(.56,'#9baca5');grad.addColorStop(1,'#435850');
  glassG.fillStyle=grad;glassG.fillRect(0,0,384,384);dirty(glassG,384,384,2100,1.2);
  // Separate stream so grime never moves story props.
  let grain=93495;const nextDrop=()=>((grain=Math.imul(grain,1664525)+1013904223>>>0)/4294967296);
  glassG.save();
  for(let i=0;i<220;i++){
   const x=nextDrop()*384,v=nextDrop(),len=18+v*v*335;
   glassG.fillStyle=i%3?'rgba(75,60,37,.23)':'rgba(217,215,173,.22)';
   glassG.fillRect(x,0,1+nextDrop()*2,len);
   glassG.fillStyle='rgba(62,71,35,.44)';
   glassG.fillRect(x,384-v*v*55,1+nextDrop()*4,55);
  }
  glassG.restore();
  const panes=new T.MeshPhongMaterial({map:tex(glassG),specular:0x768583,shininess:15,opacity:.38,transparent:true,side:T.DoubleSide,depthWrite:false});
  panes.forceSinglePass=true;
  function batch() {return {p:[],uv:[]}}
  function push(q,p,u,v){q.p.push(...p);q.uv.push(u,v)}
  function quad(q,a,b,c,d,uv=[0,0,1,1]) {
    const [u,v,U,V]=uv;
    push(q,a,u,v);push(q,b,U,v);push(q,d,u,V);
    push(q,d,u,V);push(q,b,U,v);push(q,c,U,V);
  }
  let ox,oz,rot,cos,sin,labels,windows,floor,floorH;
  const xx=(x,z)=>ox+cos*x+sin*z, zz=(x,z)=>oz+cos*z-sin*x;
  function B(x,y,z,w,h,d,m,a=0,b=0,c=0) {box(xx(x,z),y+F,zz(x,z),w,h,d,m,a+rot,b,c)}
  function C(x,y,z,w,h,d,m,a=0,b=0,c=0,rad=.032) {ctx.chamfer(xx(x,z),y+F,zz(x,z),w,h,d,m,a+rot,b,c,rad)}
  function P(x,y,z,X,Y,Z,r,m,n=6,r2=r) {rod(xx(x,z),y+F,zz(x,z),xx(X,Z),Y+F,zz(X,Z),r,m,n,r2)}
  function tree(x,z,h,y=0){wild.tree(xx(x,z),zz(x,z),h,y+F)}
  function bush(x,z,s,y=0){wild.bush(xx(x,z),zz(x,z),s,y+F)}
  function grass(x,z,s,y=0){wild.grass(xx(x,z),zz(x,z),s,y+F)}
  function vine(x,y,z,l,w,a=0){wild.vine(xx(x,z),y+F,zz(x,z),l,w,a+rot)}
  function collide(x,z,w,d,h,a=0){
    block(xx(x,z),zz(x,z),w,d,F,F+h,a+rot);
    floor.save();floor.translate(x*32+512,z*32+512);floor.rotate(-a);
    floor.fillStyle='#241f1752';
    for(let i=1;i<=5;i++){
      floor.globalAlpha=.5/i;floor.fillRect(-w*16-i*3,-d*16-i*3,w*32+6*i,d*32+6*i);
    }
    floor.restore();
  }
  function solid(x,z,w,h,d,m,a=0){B(x,h/2,z,w,h,d,m,a);collide(x,z,w,d,h,a)}
  function label(img,x,y,z,w,h,a=0){
    const u=w*.5*Math.cos(a),v=-w*.5*Math.sin(a);
    quad(labels,[x-u,y-h/2,z-v],[x+u,y-h/2,z+v],[x+u,y+h/2,z+v],[x-u,y+h/2,z-v],img);
  }
  function board(img,x,y,z,w,h,m=dark,a=0,d=.13){
    C(x,y,z,w+.12,h+.12,d,m,a,0,0,.028);
    label(img,x+Math.sin(a)*(d*.5+.013),y,z+Math.cos(a)*(d*.5+.013),w,h,a);
  }
  function glazed(a,b,c,d,chance=.44) {
    const k=R();
    if(k<chance){quad(windows,a,b,c,d);return}
    if(k>chance+.38)return;
    const state=seed
    const mix=(l,r,s)=>l.map((n,j)=>n+(r[j]-n)*s)
    shardProfile(R,(k-chance)/.38,(...pts)=>{
      for(const [u,v] of pts)push(windows,mix(mix(a,b,u),mix(d,c,u),v),u,v)
    })
    seed=state
    for(let j=0;j<4;j++)if(R()<.57){R();R()}
  }
  function windowAt(x,y,z,w,h,a=0,chance=.4) {
    const u=w*.5*Math.cos(a),v=-w*.5*Math.sin(a);
    glazed([x-u,y,z-v],[x+u,y,z+v],[x+u,y+h,z+v],[x-u,y+h,z-v],chance);
  }
  function start(x,z,a,type){
    ox=x;oz=z;rot=a;cos=Math.cos(a);sin=Math.sin(a);
    windows=batch(); labels=batch(); floor=canvas(1024,1024); floorH=type;
    const g=floor;
    g.fillStyle='#504d41';g.fillRect(0,0,1024,1024);
    const tileW=[22,32,28][type], tileH=[11,32,19][type];
    for(let j=0;j*tileH<1024;j++)for(let i=-1;i*tileW<1024;i++){
      const x=(i+(type===1?0:(j%2)*.5))*tileW,y=j*tileH;
      const base=type===1?148:128, tone=Math.round(base+rr(-13,13)-(type===1&&i%7===1?26:0));
      g.fillStyle='rgb('+(tone+9)+','+(tone-2)+','+(tone-16)+')';
      g.fillRect(x+.35,y+.3,tileW-.7,tileH-.66);
      if(R()<.25)line(g,x+1,y+1,x+tileW-1,y+1,.65,'#faf1ce44');
    }
    for(let x of [-2.5,2.5]) {
      g.fillStyle=['#7b573e','#49382c','#8c7841'][type];
      g.fillRect(512+x*32,0,6,1024);
      g.fillRect(0,512+x*32,1024,6);
      if(type===2) for(let d=-3;d<6;d+=3)line(g,512+x*32+d,0,512+x*32+d,1024,1,'#594e30');
    }
    for(let i=0;i<730;i++){
      const x=R()*1024,y=R()*1024,r=rr(5,84);
      const gr=g.createRadialGradient(x,y,0,x,y,r);
      gr.addColorStop(0,R()<.76?'#2a291b37':'#a7ac6541'); gr.addColorStop(1,'#493f2a00');
      g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r);
    }
    for(let i=0;i<65;i++){
      let x=R()*1024,y=R()*1024,a=R()*PI*2;
      for(let j=0;j<20;j++){
        a+=rr(-.9,.9);
        const X=x+rr(2,14)*Math.cos(a),Y=y+rr(3,14)*Math.sin(a);
        line(g,x+1,y+1,X+1,Y+1,1,'#e1cd9b36');line(g,x,y,X,Y,1.7-j*.06,'#251e1887');
        x=X;y=Y;
      }
    }
    for(let i=0;i<2150;i++){
      const x=R()*1024,y=R()*1024;g.beginPath();g.ellipse(x,y,rr(1.2,3.8),rr(.45,1.5),R()*PI,0,PI*2);
      g.fillStyle=pick(['#716335','#302518','#544125','#7e5426','#a18d4e','#54502e']);g.fill();
    }
    for(let i=0;i<12800;i++){
      g.fillStyle=R()<.8?'#332a1754':'#f0e2b451';g.fillRect(R()*1024,R()*1024,rr(.3,1.7),rr(.3,1.5));
    }
  }
  function finish(){
    const name=['Conservatory','Library','Station'][floorH];
    function send(data,m,suffix) {
      let geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(data.p,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(data.uv,2));
      geo.computeVertexNormals();
      const obj=new T.Mesh(geo,m);obj.name=name+' '+suffix;
      obj.position.set(ox,F,oz);obj.rotation.y=rot;
      obj.receiveShadow=m!==panes;scene.add(obj);
    }
    send(labels,decals,'fixtures');
    send(windows,panes,'glass');
    let b=batch();
    quad(b,[-15.98,.017,15.98],[15.98,.017,15.98],[15.98,.017,-15.98],[-15.98,.017,-15.98]);
    const stones=tex(floor);
    stones.anisotropy=12;
    const surface=new T.MeshStandardMaterial({map:stones,roughness:.88});
    // Fine-grained aggregate stays legible at walking distance. The large
    // texture above carries only the pattern, cracks and contact shadows.
    if(ctx.noise) surface.onBeforeCompile=shader=>{
      shader.uniforms.pavingGrain={value:ctx.noise};
      shader.fragmentShader='uniform sampler2D pavingGrain;\n'+shader.fragmentShader
        .replace('#include <map_fragment>',`
          #include <map_fragment>
          vec4 pavingA=texture2D(pavingGrain,vMapUv*1.73);
          vec4 pavingB=texture2D(pavingGrain,vMapUv*4.79);
          vec4 pavingC=texture2D(pavingGrain,vMapUv*10.47);
          float algae=smoothstep(.57,.74,pavingA.r*.22+pavingA.g*.44+pavingB.b*.26+pavingC.a*.08);
          diffuseColor.rgb*=mix(vec3(1.),vec3(.39,.54,.22),algae);
          diffuseColor.rgb*=.46+.33*pavingA.b+.31*pavingB.g+.27*pavingC.b+.19*pavingC.a;
        `).replace('#include <normal_fragment_maps>',`
          #include <normal_fragment_maps>
          vec2 sand=(pavingC.ba-.5)*.24+(pavingB.gb-.5)*.09;
          normal=normalize(normal+mat3(viewMatrix)*vec3(sand.x,0.,sand.y));
        `);
    };
    send(b,surface,'paving');
  }
  function cable(x,y,z,X,Y,Z,sag,r=.024) {
    let p=[x,y,z];
    for(let i=1;i<=9;i++){
      const t=i/9,q=[x+(X-x)*t,y+(Y-y)*t-4*t*(1-t)*sag,z+(Z-z)*t];
      P(...p,...q,r,dark,5);p=q;
    }
  }
  function eroded(points){
    const state=seed,g=floor;
    // Grass and dirt share the same fissure under the heaved paving stones.
    for(let [x,z,r] of points){
      for(let i=0;i<36;i++){
        const a=R()*2*PI,d=rr(0,r),u=x+Math.sin(a)*d,v=z+Math.cos(a)*d*.69,
          X=512+u*32,Y=512+v*32,R0=rr(.21,.56)*r*32;
        const gr=g.createRadialGradient(X,Y,0,X,Y,R0);
        gr.addColorStop(0,pick(['#25220fb8','#384022c4','#4241209d','#3c3921bf']));
        gr.addColorStop(1,'#3f351c00');
        g.fillStyle=gr;g.fillRect(X-R0,Y-R0,R0*2,R0*2);
        for(let j=0;j<21;j++){
          g.fillStyle=pick(['#392c18b3','#554220a8','#8e8344b5','#45351eba','#61552f72']);
          g.fillRect(X+rr(-12,12),Y+rr(-12,12),rr(.35,2.4),rr(.31,2.01));
        }
        if(i<5)grass(u,v,rr(.64,1.53));
        if(i===5)bush(u,v,rr(.52,1.04));
        if(i>5&&i<12){
          const w=rr(.12,.52);
          B(u,.023+rr(.01,.05),v,w,.062,w*rr(.41,1.1),pick([grey,lime,shade]),rr(-.6,.6),rr(-.27,.27),rr(-.27,.26));
        }
      }
      // Tiny shards carry scattered highlights close to the camera.
      for(let i=0;i<11;i++){
        const u=x+rr(-r,r),v=z+rr(-r,r),d=rr(.028,.24);
        push(windows,[u,.029,v],0,0);
        push(windows,[u+d,.036,v+d*.31],1,0);
        push(windows,[u+d*.39,.048,v+d*.74],.5,1);
      }
    }
    seed=state;
  }
  function perimeter() {
    for(let i=0;i<54;i++) {
      const d=pick(both)*rr(12.9,15.7),along=pick(both)*rr(3.9,15.6);
      const [x,z]=R()<.5?[d,along]:[along,d];
      grass(x,z,rr(.44,1.1));if(i%5===0)bush(x,z,rr(.55,1.65));
    }
    for(let i=0;i<42;i++){
      const d=pick(both)*rr(2.4,11.8),along=rr(-12,12);
      const [x,z]=R()<.5?[d,along]:[along,d];
      const s=rr(.06,.38);
      B(x,.02+s*.09,z,s,.22*s,s*rr(.55,1.6),pick([grey,lime,shade,copper]),R()*PI,rr(-.11,.11),rr(-.12,.12));
      if(i%3===0)grass(x,z,rr(.24,.56));
    }
  }
  function planter(x,z,w,d,h,stoneMat=grey) {
    solid(x,z,w,h,d,stoneMat);
    B(x,h+.013,z,w-.19,.06,d-.19,stone(0x443928));
    for(let s of both){
      C(x+s*(w/2-.05),h+.05,z,.17,.12,d+.085,lime,0,0,0,.028);
      C(x,h+.05,z+s*(d/2-.05),w-.28,.12,.17,lime,0,0,0,.028);
    }
    for(let i=0;i<7;i++) {
      const u=x+rr(-.42,.42)*w,v=z+rr(-.42,.42)*d;
      if(i<4)bush(u,v,rr(.68,1.48),h+.04);
      else grass(u,v,rr(.8,1.53),h+.04);
    }
  }
  function parkBench(x,z,w,a=0) {
    const cs=Math.cos(a),sn=Math.sin(a);
    function plank(dx,y,dz,u,v,t,m){C(x+dx*cs+dz*sn,y,z-dx*sn+dz*cs,u,v,t,m,a,0,0,.018)}
    for(let s of both){
      plank(s*(w/2-.28),.24,0,.1,.48,.54,teal);
      plank(s*(w/2-.28),.63,-.23,.064,.67,.06,teal);
    }
    for(let i=0;i<4;i++)plank(0,.48,i*.14-.21,w,.07,.124,walnut);
    for(let i=0;i<3;i++)plank(0,.66+i*.14,-.2,w,.115,.045,darkWood);
    collide(x,z,w,.56,.98,a);
  }

  // Victorian-style iron ribs joined to a modern glass-and-steel conservatory.
  start(-28,28,H,0);
  {
    const W=11.6, L=12.8,E=4.46,A=7.85,N=16;
    const arch=(i,z,k=0)=>[-(W-k)*Math.cos(i*PI/N),E+(A-k)*Math.sin(i*PI/N),z];
    const join=(p,q,r,m,n=5)=>P(...p,...q,r,m,n);
    for(let j=0;j<=10;j++){
      const z=-L+j*2.56;
      for(let i=0;i<N;i++){
        const p=arch(i,z),q=arch(i+1,z);
        if(j===4&&i>=4&&i<=6) continue;
        join(p,q,j%2?.065:.114,j%2?patina:teal);
        if(!(j%2)){
          join(arch(i,z,.43),arch(i+1,z,.43),.045,copper);
          join(i%2?p:q,arch(i+1-i%2,z,.43),.034,steel);
        }
        if(j<10 && !(j>1&&j<7&&i>2&&i<7) && !(j===7&&i>9&&i<14))
          glazed(p,q,arch(i+1,z+2.56),arch(i,z+2.56),.52);
      }
      for(let s of both){
        B(s*W,E/2,z,.16,E,.16,teal);
        if(!(j%2)){
          B(s*(W-.15),.9,z,.54,1.8,.47,grey);
          B(s*(W-.15),1.81,z,.6,.16,.53,lime);
          P(s*W,3,z,s*(W-1.6),7.2,z,.074,patina);
        }
        if(j<10)for(let i=0;i<2;i++)windowAt(s*W,.85+i*1.81,z+1.28,2.55,1.8,H,.62);
      }
    }
    for(let i=0;i<=N;i++)join(arch(i,-L-.11),arch(i,L+.11),i===8?.119:.064,i%2?copper:teal);
    for(let s of both){
      solid(s*W,0,.35,.82,2*L,grey);
      B(s*W,.85,0,.46,.12,2*L,lime);
      B(s*W,2.67,0,.13,.09,2*L,patina);
      P(s*(W+.15),E, -L,s*(W+.15),E,L,.16,patina,8);
      for(let z of [-L+.3,L-.3])P(s*(W+.23),.24,z,s*(W+.23),E,z,.092,copper,7);
      const z=s*L;
      for(let k of both){
        solid(k*7.28,z,8.64,.92,.4,grey);
        B(k*7.28,.97,z,8.72,.13,.49,lime);
        B(k*7.28,2.64,z,8.65,.094,.12,patina);
        solid(k*3.03,z,.51,4.52,.62,teal);
        B(k*3.03,.6,z,.74,1.2,.82,grey);
        for(let i=0;i<5;i++){
          const x=k*(3+i*1.72);
          B(x,2.68,z,.108,3.55,.14,teal);
          windowAt(x+k*.86,1,z,1.7,1.6,0,.58);windowAt(x+k*.86,2.67,z,1.7,1.8,0,.6);
        }
      }
      B(0,E,z,2*W,.28,.33,teal);
      for(let i=0;i<N;i++){
        const p=arch(i,z), q=arch(i+1,z);
        if(i>0) P(p[0],E,z,...p,.061,patina);
        glazed([p[0],E,z],[q[0],E,z],q,p,.43);
      }
      for(let i=0;i<20;i++){
        const ring=(j,r)=>[r*Math.sin(j*PI/10),8.43+r*Math.cos(j*PI/10),z+s*.17];
        join(ring(i,2.56),ring(i+1,2.56),.106,teal);
        join(ring(i,.95),ring(i+1,.95),.065,copper);
        if(i%2===0)join(ring(i,.18),ring(i,2.56),.046,patina);
      }
      P(0,8.43,z,0,8.43,z+s*.34,.28,copper,12);
      B(0,3.48,z,6.11,.18,.23,patina);
    }
    for(let s of both){
      solid(s*3.05,15.03,.2,3.54,.2,teal);
      P(s*3.05,2.37,15.03,s*3.05,3.57,13.3,.069,copper);
      C(s*3.05,.37,15.03,.42,.74,.42,grey,0,0,0,.04);
      C(s*3.05,.76,15.03,.5,.1,.5,lime,0,0,0,.025);
      P(s*4.24,3.71,15.1,s*4.24,4.8,12.85,.04,dark);
      board(leafPoster,s*4.26,1.95,13.04,1.43,1.92,teal);
      bush(s*4.92,13.42,1.28);
      for(let j=0;j<3;j++){
        const z=7.72-j*7.24;
        planter(s*7.47,z,6.78,4.7,.53,stone(0x856047));
        if(j!==1)tree(s*7.6,z,rr(7.5,13.83),.54);
        else {
          for(let k=0;k<4;k++)bush(s*rr(5.1,9.3),z+rr(-1.6,1.65),rr(1.66,2.22),.55);
        }
        let x=s*4.47;
        P(x,.56,z,x,1.29,z,.036,teal);
        board((s+j)%2?palm:herb,x,1.3,z,.94,.33,patina,-s*1.11,.07);
      }
      parkBench(s*7.2,4.13,3.03,0);
      parkBench(s*7.2,-2.99,2.65,PI);
      tree(s*13.97,s*8.46,rr(9.7,14.4));
      for(let j=0;j<12;j++){
        const k=pick([1,2,3,4,5,6]);
        const [x,y,z]=arch(s===1?N-k:k,rr(-12.2,12.2));
        vine(x,y,z,rr(1.25,4.58),rr(.33,1.26),rr(-1.65,1.65));
      }
      for(let i=0;i<6;i++)vine(s*rr(3.8,11.62),E,13.04,rr(1.18,3.74),rr(.38,1.16));
      vine(s*2.97,10.96,12.99,rr(2,4.91),.72);
    }
    B(0,3.66,13.98,9.34,.14,2.8,patina);
    B(0,3.6,15.36,9.48,.24,.14,copper);
    label(growth,-3.15,3.26,15.44,3.08,.82);
    label(growth,3.54,3.34,15.44,2.21,.64);
    label(growth,0,5.23,15.49,8.94,.76);
    for(let s of both){
      label(growth,s*7.47,.54,13.08,8.32,.96);
      label(growth,s*8.01,3.94,13.02,6.65,1.26);
      label(growth,s*11.88,3.94,0,22.72,1.16,H);
      label(growth,s*11.71,4.14,-3.24,15.41,.76,H);
      label(growth,s*11.96,4.08,7.77,8.09,.97,H);
    }
    for(let i=-6;i<=6;i++)B(i*.736,3.74,13.98,.061,.11,2.81,teal);
    board(greenSign,0,4.64,15.32,8.85,1.72,teal);
    // Disused tiered Victorian water feature in the rear atrium.
    P(0,.016,-8.2,0,.52,-8.2,2.56,grey,20,2.61);
    P(0,.51,-8.2,0,.62,-8.2,2.72,lime,20,2.66);
    P(0,.52,-8.2,0,.555,-8.2,2.37,stone(0x36554a),20);
    for(let k=0;k<8;k++){
      const fa=k*PI/4,fx=Math.sin(fa)*2.48,fz=-8.2+Math.cos(fa)*2.48;
      C(fx,.34,fz,.32,.56,.34,lime,fa,0,0,.04);
    }
    P(0,.53,-8.2,0,1.59,-8.2,.48,lime,12,.25);
    P(0,1.48,-8.2,0,1.62,-8.2,.28,copper,16,1.18);
    P(0,1.6,-8.2,0,1.97,-8.2,.3,grey,18,1.32);
    P(0,1.97,-8.2,0,2.42,-8.2,.26,copper,12,.14);
    P(0,2.4,-8.2,0,2.68,-8.2,.56,patina,14,.1);
    P(0,2.66,-8.2,0,2.94,-8.2,.09,gold,8,.03);
    for(let j=-2;j<3;j++)collide(j*.93,-8.2,.98,2*Math.sqrt(6.6-j*j*.86),.55);
    for(let i=0;i<7;i++)grass(rr(-1.68,1.66),rr(-9.46,-6.8),rr(.49,.86),.55);
    // The broken fourth rib has buckled down across one raised planting bed.
    for(let d of [0,.28]){
      P(-9.48,8.94,-2.56+d,-6.84,4.76,-1.47+d,.088,patina);
      P(-6.84,4.76,-1.47+d,-4.13,.77,.21+d,.076,copper);
      P(-4.13,.77,.21+d,-2.8,.12,2.52+d,.073,teal);
    }
    P(-6.84,4.76,-1.36,-6.52,6.09,2.53,.042,steel);
    cable(-8.24,10.05,-5.14,-4.12,11.73,-.03,5.91,.039);
    cable(10.82,7.44,7.76,-7.99,9.92,10.12,3.54,.034);
    vine(-6.86,4.89,-1.34,3.83,.88,H);
    vine(-4.32,11.74,-.04,6.22,1.63,.67);
    vine(5.04,11.52,-5.11,4.65,1.41,.2);
    for(let s of both) for(let j=0;j<3;j++)
      label(growth,s*4.02,.37,7.72-j*7.24,4.7,.58,H);
    eroded([[-2.58,2,1.65],[-3.14,8,1.42],[3.23,6.17,1.24],[3.33,-.72,1.72],[-1.88,-5.93,1.08],[1.87,-6.22,1.29],[4.12,14.53,1.66],[-4.67,14.6,1.76]]);
    perimeter();
  }
  finish();

  // Stacked stone reading rooms surround a collapsed skylight.
  start(28,-28,0,1);
  {
    const travertine=stone(0xc9bca1), bronze=iron(0x816645);
    // Two perpendicular entrances. The central crossing stays clear on both axes.
    for(let side of [0,1]){
      const a=side?-H:0;
      const X=(x,z)=>side?-z:x, Z=(x,z)=>side?x:z;
      function slab(x,y,z,w,h,d,m){B(X(x,z),y,Z(x,z),w,h,d,m,a)}
      for(let s of both){
        slab(s*7.95,.49,12.58,9.52,.98,.46,shade);
        collide(X(s*7.95,12.58),Z(s*7.95,12.58),9.52,.46,1,a);
        slab(s*7.95,1.04,12.58,9.6,.13,.69,travertine);
        for(let i=0;i<5;i++){
          const x=s*(3.28+1.88*i);
          slab(x,2.88,12.56,.14,3.8,.26,dark);
          windowAt(X(x+s*.94,12.57),1.09,Z(x+s*.94,12.57),1.87,3.53,a,.45);
        }
        slab(s*3.23,2.45,12.73,.63,4.9,.82,lime);
        collide(X(s*3.23,12.73),Z(s*3.23,12.73),.63,.82,4.9,a);
        slab(s*3.23,1.74,13.16,.41,3.48,.052,bronze);
        slab(s*3.23,3.35,14.4,.083,.46,2.78,bronze);
        slab(s*7.99,2.88,12.62,9.53,.1,.22,dark);
        for(let x of [6.9,10.8]){
          slab(s*x,2.42,12.89,.44,4.84,.56,travertine);
          collide(X(s*x,12.9),Z(s*x,12.9),.43,.56,4.86,a);
        }
      }
      slab(0,3.59,13.96,9.6,.24,3.26,dark);
      slab(0,3.6,15.56,9.63,.25,.13,bronze);
      slab(0,4.88,12.67,25.9,.59,.78,shade);
      slab(0,5.63,12.92,26.26,1.49,.73,travertine);
      slab(0,6.37,12.93,26.46,.21,1.01,lime);
      board(librarySign,X(0,13.39),5.18,Z(0,13.39),10.57,2.05,dark,a,.22);
      for(let i=-6;i<=6;i++){
        const x=i*1.98;
        if(i!==3&&i!==4)slab(x,8.52,12.57,1.92,4.3,.27,dark);
        slab(x-.82,8.46,12.84,.27,4.27,1.17,bronze);
        if(i!==-4)slab(x+.18,8.46,12.84,.16,4.27,.83,bronze);
        windowAt(X(x,12.76),6.53,Z(x,12.76),1.96,3.79,a,.68);
        if(i%2===0)vine(X(x,13.55),10.74,Z(x,13.55),rr(1.71,5.75),rr(.64,1.52),a);
      }
      slab(0,10.66,12.41,26.66,.66,2.21,travertine);
      slab(0,11.02,12.4,26.74,.116,2.34,shade);
      for(let s of both){
        label(growth,X(s*6.37,13.62),10.18,Z(s*6.37,13.62),12.8,1.81,a);
        label(growth,X(s*9.34,13.48),5.91,Z(s*9.34,13.48),7.3,1.1,a);
        label(growth,X(s*7.91,13.06),.76,Z(s*7.91,13.06),9.48,.74,a);
      }
      for(let i=0;i<7;i++){
        const x=rr(-11.5,11.5);
        bush(X(x,12.94),Z(x,12.94),rr(.61,1.36),11.04);
        if(Math.abs(x)>5.5)vine(X(x,13.28),6.38,Z(x,13.28),rr(2.31,5.82),rr(.37,.99),a);
      }
    }
    // The north and east walls have deep concrete reveals and an intact upper floor.
    for(let k=0;k<2;k++){
      const x=k?12.62:0,z=k?0:-12.62,a=k?H:0;
      solid(x,z,25.65,11,.59,grey,a);
      B(x,1.04,z,25.74,2.08,.75,shade,a);
      B(x,5,z,25.94,.53,1.02,travertine,a);
      B(x,10.57,z,26.03,1.08,.96,lime,a);
      for(let i=-6;i<=6;i++){
        B(x+(k?0:i*1.98)+(k?.35:0),7.64,z+(k?i*1.98:0)-(k?0:.35),1.6,3.92,.17,dark,a);
        B(x+(k?0:i*1.98)+(k?.41:0),7.27,z+(k?i*1.98:0)-(k?0:.41),1.62,.12,.19,bronze,a);
      }
    }
    B(3.21,12.9,-8.71,17.42,3.98,7.86,grey);
    B(3.21,14.91,-8.71,17.68,.37,8.08,travertine);
    for(let i=-2;i<6;i++) {
      B(i*2.15+.41,12.62,-4.75,1.7,2.43,.25,dark);
      B(i*2.15-.2,12.62,-4.51,.1,2.43,.5,bronze);
    }
    B(9.4,15.7,-9.6,3.1,1.46,3.7,shade);
    for(let j=0;j<8;j++)B(9.4,15.26+j*.13,-7.69,2.88,.063,.17,dark);
    for(let s of both){
      B(0,4.89,s*10.54,25.3,.59,4.83,grey);
      B(s*10.58,4.89,0,4.85,.59,16.26,grey);
      label(growth,0,4.57,s*8.01,16.04,1.16);
      label(growth,s*8.04,4.47,0,16.04,1.43,H);
      B(0,10.51,s*10.13,25.2,.56,5.66,grey);
      B(s*10.12,10.51,0,5.66,.56,14.72,grey);
      for(let j=-4;j<=4;j++){
        const x=j*1.9;
        B(x,5.76,s*8.15,.077,1.16,.072,bronze);
        B(s*8.15,5.76,x,.077,1.16,.072,bronze);
      }
      for(let h of [5.66,6.29]){
        B(0,h,s*8.15,16.36,.091,.11,bronze);
        B(s*8.15,h,0,.11,.091,16.38,bronze);
      }
      B(0,10.63,s*7.36,14.92,.68,.39,shade);
      B(s*7.36,10.63,0,.39,.68,14.92,shade);
      for(let k of both){
        solid(8.43*s,k*8.43,.73,10.56,.73,travertine);
        B(8.43*s,.54,k*8.43,.86,1.08,.86,shade);
        for(let j=0;j<2;j++) {
          let x=rr(2.61,7.43)*s;
          bush(x,k*8.21,rr(.86,1.57),5.21);
          vine(x,5.38,k*7.96,rr(1.4,4.71),rr(.47,1.32));
          vine(k*7.23,10.59,x,rr(1.87,6.1),rr(.4,1.08),H);
        }
      }
    }
    for(let i=0;i<=6;i++){
      const x=i*2.42-7.26;
      if(i!==4)B(x,10.56,0,.169,.33,14.6,steel);
      B(0,10.48,x,14.6,.18,.11,steel);
      if(i<6)for(let k=0;k<6;k++){
        const z=k*2.42-7.26;
        if(k===0||k===5||i===0||i===5)
          glazed([x,10.57,z],[x+2.42,10.57,z],[x+2.42,10.57,z+2.42],[x,10.57,z+2.42],.42);
      }
    }
    P(2.42,10.58,7.25,2.88,7.81,2.23,.113,steel);
    P(2.42,10.58,-7.25,3,9.08,-1.7,.113,steel);
    // Open stacks with textured spines and proud timber rails.
    function shelf(x,z,a,y=0){
      const w=3.12,h=2.19,cs=Math.cos(a),sn=Math.sin(a);
      B(x,y+h/2,z,w,h,.114,darkWood,a);
      ctx.stock.library(xx(x,z),y+F,zz(x,z),a+rot,Math.floor(Math.abs(x+z))%5);
      if(!y)collide(x,z,w,.64,h,a);
      for(let s of both){
        B(x+s*(w/2-.04)*cs,y+h/2,z-s*(w/2-.04)*sn,.09,h,.72,walnut,a);
        const img=pick(spines);if(s<0)label(img,x+s*.064*sn,y+h/2,z+s*.064*cs,w-.15,h-.15,a+PI);
      }
      for(let k=0;k<=5;k++)B(x,y+.075+(h-.15)*k/5,z,w,.053,.695,walnut,a);
      C(x,y+h,z,w+.16,.11,.76,darkWood,a,0,0,.025);
    }
    for(let x of [-10.49,-7.28,-4.08,5.76,9.05]){
      shelf(x,-11.54,0);
      shelf(x,-11.48,0,5.22);
      shelf(x,11.3,PI,5.22);
    }
    for(let z of [-8.05,-5.24])for(let x of [-8.02,-4.65])shelf(x,z,0);
    for(let z of [-7.35,-4.13,4.7,7.86])shelf(11.39,z,-H);
    board(reading,-6.32,2.61,-8.05,2.46,.68,walnut);
    for(let s of both)B(-6.32+s,2.21,-8.05,.053,.43,.048,bronze);
    board(leafPoster,1.02,2.76,-12.18,2.46,3.28,bronze);
    board(desk,7.14,2.92,11.94,2.64,.68,dark,PI);
    for(let s of both)B(7.14+s,3.94,11.94,.038,2,.038,dark);
    solid(6.07,8.69,4.23,1.01,1.09,walnut);
    C(6.07,1.03,8.69,4.44,.1,1.28,grey,0,0,0,.03);
    board(counter,6.07,.59,9.25,2.2,.51,bronze,0,.05);
    // Wrought-iron ring chandelier dangling slightly crooked beneath the collapsed library skylight.
    {
      const chY=7.45,chR=2.15;
      P(0,10.52,0,0,chY+.65,0,.045,iron(0x49443b),6);
      for(let k=0;k<12;k++){
        const a0=k*PI/6,a1=(k+1)*PI/6;
        const x0=Math.sin(a0)*chR,z0=Math.cos(a0)*chR,y0=chY+Math.sin(a0)*.22;
        const x1=Math.sin(a1)*chR,z1=Math.cos(a1)*chR,y1=chY+Math.sin(a1)*.22;
        P(x0,y0,z0,x1,y1,z1,.048,bronze,6);
        if(k%3===0)P(0,chY+.65,0,x0,y0,z0,.024,iron(0x49443b),5);
        if(k%2===0){
          P(x0,y0,z0,x0,y0+.26,z0,.085,gold,8,.055);
          P(x0,y0+.24,z0,x0,y0+.42,z0,.055,cream,8,.04);
        }
      }
    }
    B(5.3,1.2,8.65,.084,.34,.094,dark);B(5.3,1.49,8.65,.69,.45,.071,dark);
    B(5.3,1.49,8.61,.62,.374,.043,0x243330);
    const covers=[wood(0x70442a),wood(0x87744a),wood(0x515e4d),wood(0x4b5560)];
    function book(x,y,z,a){
      const c=pick(covers);
      B(x,y+.024,z,.285,.044,.21,c,a);
      B(x,y+.026,z+Math.cos(a)*.009,.257,.027,.207,0xbfb598,a);
    }
    for(let i=0;i<8;i++)book(7.21,1.076+i*.047,8.74,rr(-.5,.56));
    for(let i=0;i<59;i++){
      const x=rr(-9.85,8.18),z=rr(-9.42,6.36);
      if(i%3===0)book(x,.019,z,R()*PI);
      else B(x,.023+i*.00007,z,.236,.004,.293,pick([0x998e74,0xb1a78c,0x766c57]),R()*PI);
    }
    for(let j=0;j<3;j++){
      const x=[-6.49,-6.49,5.46][j],z=[4.13,7.42,-4.48][j];
      C(x,.82,z,3.62,.14,1.26,walnut,0,0,0,.032);collide(x,z,3.6,1.24,.88);
      B(x,.71,z,3.3,.09,1.02,darkWood);
      for(let s of both) {
        C(x+s*1.55,.37,z,.18,.76,1.12,darkWood,0,0,0,.025);
        // Vintage brass banker's lamp with stepped base, curved arm and emerald cowl shade.
        P(x+s*.98,.89,z,x+s*.98,.95,z,.12,bronze,10,.085);
        P(x+s*.98,.95,z,x+s*.98,1.36,z,.026,gold,8);
        C(x+s*.98,1.38,z,.54,.17,.26,teal,0,0,0,.055);
        book(x+s*.83,.89,z+.38,rr(-.5,.5));
      }
      parkBench(x,z+1.14,2.86,PI);
    }
    planter(5.44,-7.75,4.19,4.08,.55);tree(4.97,-7.48,13.24,.56);
    tree(-4.81,10.06,9.72);tree(-14.59,-8.61,11.95);
    tree(10.24,14.24,12.65);tree(14.55,-4.6,8.94);
    for(let k=0;k<8;k++)grass(rr(-10,-2.5),rr(-7.23,-4.17),rr(.32,.68));
    // Broken skylight stays and a dislodged book trolley.
    cable(2.42,10.48,7.27,2.88,7.81,2.23,4.27,.035);
    cable(-5.1,10.52,-3.04,3,9.08,-1.7,3.48,.022);
    vine(2.82,7.83,2.26,3.34,.86,.3);
    B(3.77,.44,3.64,1.63,.18,.98,darkWood,-.33,0,.47);
    B(3.62,.31,3.57,1.63,.1,.92,walnut,-.33,0,.47);
    for(let side of both)B(3.77,.52,3.64+side*.47,1.63,.47,.074,walnut,-.33,0,.47);
    collide(3.77,3.64,1.68,1.14,1.02,-.33);
    for(let i=0;i<18;i++)book(3.04+Math.sin(i*2.7)*1.48,.026+i*.0016,3.86+Math.cos(i*1.04)*1.42,i*.93);
    eroded([[-2.66,-3.1,1.07],[-3.01,6.39,1.55],[4.11,4.15,1.1],[4.64,-5.41,1.63],[-8.31,-3.92,1.57],[5.16,11.24,1.65],[-14.56,4.29,1.57]]);
    perimeter();
  }
  finish();

  // The station clock survives above a roof of buckled steel and missing panels.
  start(-84,-28,H,2);
  {
    const brick=stone(0x9b6246), warm=stone(0xb28969), roof=iron(0x697772),
      trim=iron(0x776540), sandstone=stone(0xbda381);
    solid(-9.74,10.38,4.52,18.42,4.61,brick);
    C(-9.74,1.21,10.38,4.88,2.41,4.88,shade,0,0,0,.08);
    for(let i=0;i<6;i++)C(-9.74,2.48+i*1.91,10.38,4.72,.19,4.78,warm,0,0,0,.04);
    for(let x of [-11.76,-7.72])for(let z of [8.36,12.41])
      C(x,8.06,z,.64,16.12,.64,lime,0,0,0,.05);
    for(let i=0;i<4;i++){
      const a=i*H,dx=Math.sin(a),dz=Math.cos(a);
      C(-9.74+dx*2.35,15.79,10.38+dz*2.35,4.18,4.24,.26,sandstone,a,0,0,.05);
      label(clock,-9.74+dx*2.49,15.79,10.38+dz*2.49,3.8,3.8,a);
      label(growth,-9.74+dx*2.88,18.05,10.38+dz*2.88,5.62,1.33,a);
      label(growth,-9.74+dx*2.54,13.22,10.38+dz*2.54,4.93,1.14,a);
      for(let j=-1;j<=1;j++){
        B(-9.74+dx*2.34+dz*j*.91,10.84,10.38+dz*2.34-dx*j*.91,.63,4.18,.15,dark,a);
        for(let l=0;l<5;l++)
          B(-9.74+dx*2.43+dz*j*.91,9.3+l*.69,10.38+dz*2.43-dx*j*.91,.69,.14,.12,trim,a);
      }
    }
    C(-9.74,13.55,10.38,4.94,.39,4.94,lime,0,0,0,.06);
    C(-9.74,18.06,10.38,5.2,.5,5.2,lime,0,0,0,.07);
    C(-9.74,18.52,10.38,5.66,.46,5.66,teal,0,0,0,.07);
    C(-9.74,19.03,10.38,3.92,.6,3.94,roof,0,0,0,.07);
    P(-9.74,19.13,10.38,-9.74,22.07,10.38,2.16,teal,8,.27);
    P(-9.74,21.98,10.38,-9.74,24.5,10.38,.128,copper,7,.046);
    for(let i=0;i<5;i++){
      vine(-9.74+rr(-2.01,2.01),18.62,13.19,rr(2.42,7.14),rr(.39,.89));
      vine(-12.15,13.58,10.38+rr(-1.95,1.92),rr(3.54,8.32),rr(.51,1.17),H);
    }
    // The local western edge and front facade have two independent walk-in doors.
    const L=12.72;
    for(let side of [0,1]){
      const a=side?-H:0;
      const X=(x,z)=>side?-z:x, Z=(x,z)=>side?x:z;
      function slab(x,y,z,w,h,d,m){B(X(x,z),y,Z(x,z),w,h,d,m,a)}
      const lower=side?5.39:4.19;
      for(let s of both){
        slab(s*7.9,.51,L,9.63,1.02,.52,brick);
        collide(X(s*7.9,L),Z(s*7.9,L),9.63,.52,1.02,a);
        slab(s*7.9,1.07,L,9.72,.15,.68,lime);
        slab(s*3.1,lower/2,L,.54,lower,.67,grey);
        collide(X(s*3.1,L),Z(s*3.1,L),.54,.67,lower,a);
        slab(s*3.1,1.51,L+.4,.31,3.02,.19,copper);
        for(let j=0;j<6;j++){
          const x=s*(3.25+j*1.57);
          slab(x,2.54,L,.12,3.34,.18,steel);
          windowAt(X(x+s*.785,L),1.14,Z(x+s*.785,L),1.56,3.01,a,.42);
        }
        slab(s*7.86,3.14,L,9.63,.13,.26,steel);
      }
      slab(0,4.26,L,25.89,.46,.91,lime);
      slab(0,3.99,13.87,14.4,.23,3.04,roof);
      slab(0,3.88,15.34,14.62,.19,.28,copper);
      label(growth,X(0,15.53),3.49,Z(0,15.53),14.63,1.19,a);
      for(let s of both)label(growth,X(s*7.96,13.14),.7,Z(s*7.96,13.14),9.3,.86,a);
      for(let i=-6;i<=6;i++)slab(i*1.06,3.83,13.88,.086,.16,2.97,steel);
      for(let s of both){
        P(X(s*5,12.81),2.52,Z(s*5,12.81),X(s*5,15),3.93,Z(s*5,15),.082,copper);
        for(let i=0;i<3;i++)vine(X(s*rr(3.31,7.18),15.43),4.09,Z(s*5,15.43),rr(.86,2.29),rr(.29,1.14),a);
      }
      const img=side?waiting:stationSign;
      board(img,X(0,13.18),side?5.17:5.76,Z(0,13.18),side?6.74:11.24,side?1.46:2.31,iron(0x67432a),a,.23);
      for(let i=-7;i<=7;i++){
        const x=i*1.68;
        const top=side?7.22:7.22+3.36*(1-Math.abs(x)/L);
        slab(x,(top+4.3)/2,L,.149,top-4.3,.27,copper);
        windowAt(X(x+.83,L),4.3,Z(x+.83,L),1.66,top-4.47,a,.47);
      }
      slab(0,6.53,L,25.66,.19,.32,steel);
    }
    solid(12.69,0,.62,7.28,25.4,brick);
    solid(0,-12.68,25.78,7.21,.66,warm);
    B(0,2.15,-12.32,25.81,.32,.24,lime);
    B(0,6.19,-12.32,25.81,.26,.26,shade);
    for(let i=-6;i<=6;i++){
      const x=i*1.89;
      B(x,4.98,-12.28,1.57,1.93,.19,dark);
      B(x,4.59,-12.17,1.57,.087,.11,steel);
      B(12.34,4.33,x,.15,3.51,1.53,dark);
      B(12.24,3.83,x,.16,.12,1.62,patina);
      const h=7.21+3.33*(1-Math.abs(x)/12.7);
      B(x,(h+7.13)/2,-12.67,.17,h-7.13,.14,teal);
      windowAt(x+.94,7.16,-12.68,1.86,h-7.14);
    }
    for(let i=0;i<=6;i++){
      const z=-12.69+i*4.23;
      for(let s of both){
        if(i>0&&i<6&&Math.abs(z)>3.2){
          solid(s*11.54,z,.64,7.29,.62,grey);
          B(s*11.54,.6,z,.82,1.2,.81,shade);
          P(s*11.54,4.37,z,s*8.46,7.76,z,.15,copper);
        }
        P(0,10.63,z,s*13.47,7.09,z,.145,copper);
        P(0,7.1,z,s*13.36,7.1,z,.118,steel);
        for(let j=0;j<5;j++){
          const x=2.57*j;
          P(x*s,7.1,z,(x+1.285)*s,10.58-(x+1.285)*.262,z,.063,patina);
          P((x+1.285)*s,10.58-(x+1.285)*.262,z,(x+2.57)*s,7.1,z,.061,patina);
          if(i<6){
            const u=x+1.285,y=10.72-u*.263;
            if((s===1&&i===2&&j<4)||(s===-1&&i===3&&j<3)||R()<.13)continue;
            if(j===1||j===2) {
              const edge=(x,z)=>[x*s,10.69-x*.262,z];
              glazed(edge(x,z),edge(x+2.57,z),edge(x+2.57,z+4.23),edge(x,z+4.23),.53);
            } else B(u*s,y,z+2.11,2.68,.115,4.21,pick([roof,patina,steel]),0,0,-s*.257);
          }
        }
        if(i===2||i===4){
          for(let offset of [-1,1])P(s*6+offset,7.14,z,s*6+offset,5.87,z,.021,dark);
          B(s*6,5.85,z,2.65,.21,.37,steel);
          B(s*6,5.74,z,2.36,.097,.3,cream);
        }
      }
    }
    for(let k=-5;k<=5;k++){
      const x=k*2.57;
      B(x,10.61-Math.abs(x)*.262,0,.2,.26,26.93,steel);
      if(k!==0){
        const z=rr(-10.52,10.34);
        vine(x,10.7-Math.abs(x)*.26,z,rr(2.87,6.34),rr(.37,1.25),H);
      }
    }
    board(timetable,0,4.71,-9.74,8.19,2.78,steel);
    for(let s of both){
      B(s*3.77,6.61,-9.74,.092,1.17,.089,steel);
      P(s*3.77,7.1,-12.67,s*3.77,7.1,-8.46,.091,steel);
    }
    board(gate,0,2.71,-11.89,3.68,.78,patina);
    B(0,1.23,-12.15,7.86,2.42,.34,steel);
    for(let i=0;i<19;i++)B(0,.134*i+.04,-11.96,7.69,.097,.113,patina);
    for(let s of both){
      B(s*3.93,1.36,-11.93,.26,2.68,.55,shade);
      B(s*1.92,1.1,-11.82,4.29,.19,.093,walnut,0,0,.33*s);
      B(s*1.92,.94,-11.71,4.08,.16,.092,darkWood,0,0,-.27*s);
      B(s*1.89,1.21,-11.72,.094,2.39,.068,teal);
      label(growth,s*7.86,5.88,-12.09,7.21,.86);
      vine(s*4.04,6.13,-9.6,rr(2.01,3.73),.57);
    }
    B(0,2.51,-12.07,8.25,.25,.65,shade);
    for(let i=-2;i<=2;i++){
      const x=i*1.37;
      solid(x,-10.65,.44,1.09,1.79,patina);
      B(x,1.11,-10.65,.46,.12,1.82,cream);
      B(x,1.18,-10,.32,.062,.36,dark);
      if(i<2&&i!==0){
        P(x+.25,.82,-10.51,x+1.09,.82,-10.51,.045,steel);
        collide(x+.68,-10.51,.91,.08,.82);
      }
    }
    // Ticket booths, luggage, and rows of pressed-steel seats.
    solid(10.65,5.99,3.12,3.71,7.4,warm);
    board(ticket,9.02,3.08,6.03,4.32,.93,patina,-H);
    for(let i=0;i<3;i++){
      const z=3.76+2.22*i;
      B(9.03,1.78,z,.15,1.54,1.75,dark);
      windowAt(8.93,1.09,z,1.73,1.45,-H,.83);
      B(8.78,1.09,z,.68,.13,1.96,grey);
      collide(8.78,z,.68,1.96,1.12);
      for(let j=-2;j<=2;j++)B(8.88,1.82,z+.32*j,.063,1.48,.038,steel);
    }
    function rowSeats(x,z,count,s){
      const w=count*.69;
      B(x,.36,z,w,.16,.174,steel);
      for(let k of both){
        B(x+k*(w/2-.49),.22,z,.112,.44,.49,steel);
        B(x+k*(w/2-.49),.057,z,.286,.093,.65,steel);
      }
      for(let i=0;i<count;i++){
        const u=x+(i-(count-1)/2)*.69;
        if(R()<.12)continue;
        const seat=pick([patina,teal,patina,copper]);
        B(u,.463,z,.647,.063,.52,seat);
        B(u,.743,z-.28*s,.645,.59,.071,seat,0,-s*.136);
        B(u,.994,z-.314*s,.653,.077,.081,steel);
      }
      collide(x,z,w,.672,1.04);
    }
    for(let s of both){
      for(let j=0;j<3;j++)rowSeats(s*6.66,-3.22-j*2.53,7,j===1?-1:1);
      rowSeats(s*4.93,4.63,5,1);
      planter(s*5.13,7.04,4.04,1.59,.48,brick);
      tree(s*13.81,-7.54,rr(10.3,14.56));
      for(let k=0;k<6;k++){
        const z=rr(-11.74,11.86);
        vine(s*13.06,7.18,z,rr(3.17,6.27),rr(.5,1.44),H);
        bush(s*12.98,z,rr(.73,1.41));
      }
    }
    for(let i=0;i<6;i++){
      const x=pick(both)*rr(3.61,7.76),z=pick([-1.81,-6.93,3.46]),a=rr(-1.07,1.08);
      B(x,.29,z,.72,.52,.33,pick([darkWood,copper,patina]),a);
      B(x,.58,z,.27,.11,.08,dark,a);
      for(let s of both)B(x+.233*s*Math.cos(a),.291,z-.233*s*Math.sin(a),.049,.541,.343,steel,a);
      collide(x,z,.72,.33,.57,a);
    }
    tree(10.34,-5.22,10.92);tree(-8.87,2.54,9.28);tree(14.55,9.49,13.62);
    for(let i=0;i<14;i++){
      const s=pick(both);
      grass(s*rr(3.03,10.37),rr(-9.17,8.83),rr(.51,1.24));
    }
    P(9.61,8.09,-4.22,6.61,4.62,-2.05,.13,copper);
    P(6.61,4.62,-2.05,3.6,.38,-1.28,.14,steel);
    P(7.23,5.57,-2.38,4.36,2.46,.24,.069,iron(0x98603f));
    cable(2.58,9.98,-4.23,6.61,4.62,-2.05,2.28,.04);
    cable(-6.27,7.14,4.23,6.27,7.14,4.23,2.73,.032);
    cable(-6.27,7.14,4.23,6.27,7.14,4.23,2.41,.025);
    collide(4.14,-1.51,1.38,.46,1.62,.27);
    vine(6.64,4.63,-2.09,3.16,1.03,-.39);
    vine(-5.21,9.36,-4.19,6.72,1.1,.09);
    eroded([[4.27,-1.45,1.49],[3.62,-4.74,1.87],[-3.12,-6.86,1.68],[-2.98,3.44,1.39],[3.26,7.31,1.41],[-4.07,9.21,1.67],[3.08,14.54,1.68],[-5.66,14.31,1.76]]);
    perimeter();
  }
  finish();
}
