import {joinery} from './joinery.js'
import {prints} from './prints.js'
import {makeNormalMap} from './core.js'
// Streets of the drowned city. All dimensions in metres, all paint generated offline.
export function buildTowers(ctx) {
  const { T,scene,block,wild }=ctx;
  const join=joinery(ctx);ctx.prints=prints(T);let seed = 1260783;
  const R = () => ((seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 4294967296);
  const range = (a,b) => a+(b-a)*R(), pick = a => a[Math.floor(R()*a.length)], pi = Math.PI;
  // Keep the street layout and tree seed independent of the amount of surface detail.
  let detailSeed=919301;
  function ornament(fn){const s=seed;seed=detailSeed;fn();detailSeed=seed;seed=s;}
  const W=2048, H=3584, canvas=(w,h)=>{const a=document.createElement('canvas'); a.width=w; a.height=h; return a;};
  const paint=canvas(W,H), p=paint.getContext('2d',{alpha:false});
  const fill=(c,x,y,w,h)=>{p.fillStyle=c;p.fillRect(x,y,w,h);};
  const line=(c,wt,...q)=>{p.strokeStyle=c;p.lineWidth=wt;p.beginPath();p.moveTo(q[0],q[1]);for(let i=2;i<q.length;i+=2)p.lineTo(q[i],q[i+1]);p.stroke();};
  function fade(x,y,w,h,a,b,across=false){
    const grad=p.createLinearGradient(x,y,x+(across?w:0),y+(across?0:h));grad.addColorStop(0,a);grad.addColorStop(1,b);fill(grad,x,y,w,h);
  }
  function clip(x,y,w,h){p.save();p.beginPath();p.rect(x,y,w,h);p.clip();}
  function label(msg,x,y,w,h,col,zh=false,fam=null){
    p.save();p.fillStyle=col;p.textBaseline='middle';p.textAlign='center';
    const f=fam||(zh?'"Microsoft YaHei", Arial, sans-serif':'Arial, sans-serif');
    const wt=zh?'700 ':'600 ';
    p.font=wt+h+'px '+f;
    const m=p.measureText(msg).width;
    const fs=m>w?Math.max(9,Math.floor(h*w/m)):h;
    p.font=wt+fs+'px '+f;p.fillText(msg,x,y);p.restore();
  }
  // Blotches from capillary water and mineral runoff.
  function streaks(x,y,w,h,n){
    for(let i=0;i<n;i++){
      const a=range(x,x+w),len=h*range(.11,1),wid=range(1,12),color=pick(['#30291d44','#201e1666','#54371b55','#33372077','#11191450']);
      fade(a,y-1,wid,len,color,'#161a1200');fade(a+wid*.2,y,1.3,len*1.52,color,'#0e130d00');
    }
  }
  function crack(x,y,d,n){
    for(let i=0;i<n;i++){
      const x1=x+Math.sin(d)*range(4,15), y1=y+Math.cos(d)*range(4,17);
      line('#f4dec042',1,x+1,y+1,x1+1,y1+1);line('#1d1b1486',range(.5,2.4),x,y,x1,y1);
      if(i%5===0 && n>7)crack(x1,y1,d+pick([.8,-1.2]),4);
      x=x1;y=y1;d+=range(-.88,.88);
    }
  }
  function lichen(x,y,r,n){
    let ax=x,ay=y;
    for(let i=0;i<n;i++){
      const a=range(0,pi*2),rad=R()*r,size=range(.5,6);
      fill(pick(['#1b281586','#2027166a','#39431ad1','#66622c72','#281e15ae','#484d21a6']),ax+Math.sin(a)*rad,ay+Math.cos(a)*rad*.58,size,size*range(1,2.5));
      ax+=range(-1.5,1.5);ay+=range(-.6,.6);
    }
  }
  // Broken and desilvered panes, each with a fragment of the opposite skyline.
  function glass(x,y,w,h,shop=false){
    const open=R()<(shop?.11:.22), dusty=R()<.28;
    clip(x,y,w,h);
    const tint=shop?pick(['#465b59','#313e3c','#364445']):pick(['#68838b','#56727a','#3e555a','#92a3a1','#476068','#577074','#596c70']);
    fade(x,y,w,h,tint,shop?'#161c1a':'#253233');
    let ax=x;
    while(ax<x+w){
      const len=w*range(.15,.55), top=y+h*range(.08,.72);
      fill('#0d151937',ax,top,len,h);fill('#090c0e35',ax+len*.6,top-5,len*.16,5);
      for(let j=top+3;j<y+h;j+=9)fill('#adbea71a',ax+1,j,len-2,2);
      ax+=len;
    }
    if(dusty){
      for(let j=0;j<w*range(.2,1.1);j+=4){fill('#d4c5a345',x+j,y,3,h);fill('#aca6941c',x+j,y,1,h);}
    }
    if(shop){
      for(let i=0;i<5;i++){
        const row=y+h*.3+i*31;
        fill('#0d151593',x,row,w,4);fill('#c1c6a124',x,row+4,w,1);
        for(let j=0;j<8;j++) fill('#92826235',x+R()*w,row-3,range(1,12),-range(4,19));
      }
    }
    if(open || R()<.33){
      const flip=R()<.5,vertical=R()<.5,scale=open?1:.27+R()*.57;
      if(open)R()
      const point=(u,v)=>[x+w*(flip?1-u:u),y+h*(vertical?1-v:v)]
      const edge=[[0,.56+R()*.42],[.17,.54],[.23,.63],[.39,.23+R()*.17],[.53,.39],[.75,.09],[.91,0]]
      for(let j=0;j<10;j++)R()
      p.beginPath();p.moveTo(...point(0,0))
      for(const [u,v] of edge)p.lineTo(...point(u*scale,v*scale))
      p.closePath();p.fillStyle=pick(['#111818','#141918','#161a19','#1d201e']);p.fill();p.strokeStyle='#c8e3d755';p.lineWidth=.75;p.stroke();
      if(!open){for(let j=0;j<10;j++)R()}
      else if(R()<.51){fill('#4a47432f',x,y+h*.32,w,h);fill('#0a0c0b9a',x+w*.74,y+h*.4,w*.19,h);}
    }
    fade(x,y,w,Math.min(26,h*.3),'#090f0ec9','#090f0e00');
    fade(x,y,w*.2,h,'#10171599','#10171500',true);
    p.restore();
  }
  const C=1024/6;
  for(let k=0;k<4;k++){
    const ox=k%2*1024, oy=Math.floor(k/2)*1024;
    clip(ox,oy,1024,1024);
    fill(['#515b58','#c4bcaa','#c3b59b','#91614a'][k],ox,oy,1024,1024);
    if(k===3)for(let y=0;y<1024;y+=6){
      fill('#191d1b65',ox,oy+y,1024,1);
      for(let x=0;x<1024;x+=15){const a=x+ox+((y/6)%2)*7;fill('#97877b88',a,y+oy,1,6);if(R()<.5)fill('#28160639',a+1,y+oy,14,5);}
    }
    for(let row=0;row<6;row++)for(let col=0;col<6;col++){
      const x=ox+C*col,y=oy+C*row;
      const a=[3,14,23,9][k],b=[7,18,19,24][k],h=[144,108,97,104][k],w=C-a*2;
      fill('#171b1855',x,y,C,1.7);
      if(k!==3){fill('#1c211f72',x,y,1.35,C);fill('#f8ebd324',x+1,y+2,1,C-3);}
      fill('#323631',x+a-2,y+b-2,w+4,h+5);
      const n=k===0?2:(k===2?2:3);
      for(let c=0;c<n;c++){
        const width=w/n;
        if(k===2&&R()<.14) {
          fill('#767064',x+a+width*c,y+b,width-2,h);
          for(let j=4;j<h;j+=5)fill('#2b262456',x+a+width*c,y+b+j,width-2,2);
        }else glass(x+a+width*c+1,y+b+1,width-3,h-2);
        fill('#a9a69a6b',x+a+width*c-1,y+b,1,h);
      }
      if(k!==2){fill('#222d2c',x+a,y+b+h*.77,w,3);fill('#b1b8a670',x+a,y+b+h*.77,w,1);}
      if(k===0){
        fill('#343f40',x,y+C-20,C,18);fill('#15201f',x,y+C-18,C,1.7);
        fill('#6d7670',x+1,y,2,C);
      }else{
        fill('#d2c8ab',x+a-4,y+b+h,w+8,3);
        fade(x+a-3,y+b+h+3,w+6,21,'#14150fbc','#14150f00');
        streaks(x+a-4,y+b+h+2,w,range(24,92),8);
        if(R()<.25)lichen(x+range(a,C-a),y+h+b,14,68);
      }
      if(R()<.22)crack(x+R()*C,y+R()*C,range(-1,1),12);
      fade(x,y,C,9,'#171a1670','#171a1600');
    }
    streaks(ox,oy,1024,650,80);
    p.restore();
  }
  const stores=[
    ['江岸印务','RIVERSIDE PRINT','#465049'],['北辰电器','BEICHEN SERVICES','#754838'],
    ['晨光食杂店','DAILY PROVISIONS','#535948'],['五金交电','HARDWARE & TOOLS','#484648'],
    ['江南面馆','NOODLE HOUSE','#643d2a'],['青禾便利','QINGHE MART','#375449'],
    ['西桥药房','XIQIAO PHARMACY','#434f4d'],['东街邮局','POST OFFICE','#40594c'],
    ['青岚眼镜','QINGLAN OPTICAL','#37474e'],['南方书店','SOUTHERN BOOKS','#64483d'],
    ['钟表维修','WATCH REPAIR','#534538'],['华光照相馆','HUAGUANG PHOTO','#3f4440']
  ];
  stores.forEach(([cn,en,tint],i)=>{
    const x=i%4*512,y=2048+Math.floor(i/4)*256;
    clip(x,y,512,256);p.translate(x,y);
    fill('#928b79',0,0,512,256);fill('#3a3b34',13,56,486,200);
    const closed=i%3===0;
    for(let j=0;j<6;j++){
      const a=17+80*j;
      if(closed || (j<2&&i%2===1)){
        fill(pick(['#666961','#777872','#706d61','#72736a']),a,61,79,197);
        for(let b=0;b<190;b+=5){fill('#13171088',a,62+b,80,2);fill('#cabfa770',a,64+b,79,1);}
        streaks(a,61,73,170,21);fill('#3c3b35',a,241,78,10);
      }else{
        glass(a,61,76,184,true);fill('#202721',a,96,76,4);fill('#575e56',a,97,76,1);
        if(j===2||j===3){fill('#2b312b',a,226,76,24);fill('#797364',j===2?a+66:a+6,150,3,33);}
        else fill('#1d2422',a,200,76,49);
      }
      fill('#acab965c',a-2,61,1,186);
    }
    for(let j=0;j<4;j++){
      if(R()<.38)continue;
      p.save();p.translate(range(27,465),range(113,200));p.rotate(range(-.16,.19));
      fill(pick(['#b2aa90','#7a7b67','#894134','#5f7571']),0,0,22,32);fill('#22251ab8',3,4,16,3);
      for(let t=12;t<30;t+=3)fill('#23261a96',4,t,range(7,15),1);
      p.restore();
    }
    // Distinct street-shop fascia sign styles with designer 3D shadow, outline neon, seal & emblem typography!
    const bgCols=['#d8ccb0','#723528','#d8c698','#323b42','#2c2019','#1f4d41','#e2dcc4','#1c4936','#1f3444','#5c2620','#3e2d22','#1b2528'];
    const inkCols=['#243532','#f1dcab','#562b20','#e5b848','#ebca84','#f0e2be','#1e453e','#eed99a','#c8e2e6','#f2ddb2','#ead29e','#dce6da'];
    const fams=['"SimHei",sans-serif','"Microsoft YaHei",sans-serif','"KaiTi","SimSun",serif','"Arial Black","SimHei",sans-serif','"KaiTi","STKaiti",serif','"Microsoft YaHei",sans-serif','"SimSun",serif','"SimHei",sans-serif','"Georgia","SimSun",serif','"SimSun","KaiTi",serif','"FangSong","SimSun",serif','"Microsoft YaHei","SimHei",sans-serif'];
    const ink=inkCols[i];
    const bold3D=(txt,cx,cy,maxW,sz,col,shade,fam)=>{
     let f=sz;p.font='900 '+f+'px '+fam;
     const w0=p.measureText(txt).width;if(w0>maxW)f=Math.max(10,Math.floor(f*maxW/w0));
     p.font='900 '+f+'px '+fam;p.textAlign='center';p.textBaseline='middle';
     p.fillStyle=shade;for(let d=3;d>=1;d--)p.fillText(txt,cx+d,cy+d);
     p.fillStyle=col;p.fillText(txt,cx,cy);
    };
    fill(bgCols[i],7,3,498,52);
    if(i===4||i===9){
      // Carved lacquered timber plaque with circular medallions + red chop seal (江南面馆 / 南方书店)
      for(let y0=5;y0<54;y0+=7)fill('rgba(0,0,0,.14)',7,y0,498,2);
      p.strokeStyle=ink;p.lineWidth=2;p.strokeRect(13,7,486,44);
      for(let j=0;j<4;j++){
        p.fillStyle=i===9?'#8d3729':'#b48a46';p.beginPath();p.arc(158+62*j,29,21,0,pi*2);p.fill();
        p.strokeStyle=ink;p.lineWidth=1.5;p.stroke();
        label(cn[j],158+62*j,30,36,30,i===9?'#f2ddb0':'#261912',true,fams[i]);
      }
      fill('#983226',48,13,28,32);label(i===4?'汤':'书',62,29,24,20,'#f2ddb0',true,fams[i]);
      label(i===4?'老 汤 手 擀':'文 史 旧 书',438,29,112,17,ink,true,fams[i]);
    }else if(i===10){
      // Watchmaker brushed-brass signboard with detailed clock-dial emblem & Roman ticks
      for(let y0=5;y0<54;y0+=4)fill('rgba(255,244,210,.05)',7,y0,498,1);
      p.strokeStyle='#caa158';p.lineWidth=3;p.strokeRect(12,6,488,46);
      p.strokeStyle='#caa158';p.lineWidth=2;p.beginPath();p.arc(58,29,19,0,pi*2);p.stroke();
      line('#caa158',2,58,29,58,15);line('#caa158',2,58,29,70,29);
      bold3D(cn.split('').join(' '),236,29,240,34,ink,'rgba(14,10,6,.68)',fams[i]);
      label('SWISS · 机械石英',428,29,124,15,'#d4b67c',true,'"Georgia",serif');
    }else if(i===5||i===6||i===7){
      // Pharmacy / Postal / Convenience store with Art-Deco bands & authentic emblems
      for(let j of [10,366])for(let n=0;n<3;n++)fill([ink,i===5?'#d07a32':'#89997c',ink][n],j,11+n*13,134,6);
      if(i===6){fill('#e6dfc8',36,6,48,46);fill('#a83526',54,11,12,36);fill('#a83526',42,23,36,12);}
      if(i===7){fill('#d6b458',12,48,488,5);}
      bold3D(cn,256,28,210,35,ink,'rgba(10,16,14,.55)',fams[i]);
    }else if(i===3||i===1){
      // Industrial corrugated hardware / electrical shop with 3D block shadow & bolted metal badge
      for(let bx=14;bx<500;bx+=24)fill('rgba(0,0,0,.15)',bx,4,4,50);
      fill('#c5882c',14,8,86,42);label(i===3?'五金':'电器',57,29,76,25,'#1f2321',true,fams[i]);
      bold3D(cn,248,28,236,35,ink,'rgba(10,12,12,.68)',fams[i]);label(en,432,29,122,13,'#d4c4a2');
    }else if(i===11){
      // Huaguang Photo Studio — retro double-outline neon film typography & shutter aperture emblem!
      p.strokeStyle='#72a29d';p.lineWidth=2.5;p.strokeRect(14,7,484,44);
      p.strokeStyle='#d4b882';p.lineWidth=2.5;p.strokeRect(24,12,52,34);
      p.beginPath();p.arc(50,29,12,0,pi*2);p.stroke();fill('#c85234',64,16,7,5);
      p.font='900 32px '+fams[i];p.textAlign='center';p.textBaseline='middle';
      p.lineWidth=4;p.strokeStyle='#e8cfa0';p.strokeText(cn.split('').join(' '),232,29);
      p.fillStyle='#243336';p.fillText(cn.split('').join(' '),232,29);
      label(en,428,29,128,14,'#d2c6a6',true,'"Georgia",serif');
    }else{
      // Print / Grocery / Optical with bespoke icons & 3D graphic typography
      if(i===0)for(let [n,color] of ['#1e7c84','#b85048','#d29c24','#232728'].entries())fill(color,22+n*16,11,13,35);
      else if(i===2){fill('#9e3a28',18,8,64,42);label('晨光',50,29,54,24,'#f4dfb2',true,fams[i]);}
      else if(i===8){for(let a of [38,76]){p.beginPath();p.arc(a,29,15,0,pi*2);p.lineWidth=4;p.strokeStyle=ink;p.stroke();}line(ink,4,53,29,61,29);}
      bold3D(cn.split('').join(' '),226,28,226,34,ink,'rgba(12,16,16,.48)',fams[i]);label(en,424,29,138,14,ink);
    }
    for(let j=0;j<18;j++){const a=R()*512;fill('#10191238',a,2,1,49);fill('#39392695',a,range(7,45),range(3,29),range(1,5));}
    fade(0,0,512,16,'#111411d9','#10120f00');fade(0,56,512,39,'#101612e6','#15191400');
    streaks(0,2,512,79,35);streaks(0,57,512,138,20);
    fade(0,182,512,74,'#131d1300','#14180fe5');fade(0,0,37,256,'#12170ecf','#12170e00',true);
    fade(477,0,35,256,'#12170e00','#12170ecf',true);
    for(let j=0;j<22;j++)lichen(range(0,512),range(225,255),range(7,30),48);
    crack(range(0,512),0,range(-1.2,1.2),13);
    p.restore();
  });
  fill('#c8c2b2',0,2816,2048,256);
  clip(0,2816,1024,256);
  // Keep concrete strip fine-grained (no oversized low-res blotches that turn blocky on 10m+ walls/ceilings!)
  for(let j=0;j<1800;j++)fill(j%2?'rgba(32,30,24,.06)':'rgba(244,240,228,.05)',R()*1024,2816+R()*256,2+R()*6,2+R()*8);
  p.restore();
  // Service yards replace some of the glass shopping frontage. Doors are inset below a rain hood.
  const paintSeed=seed;
  clip(512,2816,512,256);p.translate(512,2816);
  fill('#948f80',0,0,512,256);
  for(let y=0;y<256;y+=18){
    for(let x=-(y%36?0:34);x<512;x+=68){
      fill('#38372b71',x,y,68,1);fill('#c2b9a565',x,y+1,68,1);
      fill('#403d3660',x,y,1,18);fill('#312f2728',x+2,y+2,66,16);
    }
  }
  fill('#3942348c',0,147,512,109);
  fill('#b4ab957a',0,151,512,4);streaks(0,0,512,224,134);
  for(let j=0;j<7;j++)crack(R()*490,range(1,180),range(-1.1,1.1),12);
  for(let j=0;j<47;j++)lichen(range(0,512),range(181,255),range(14,32),48);
  fill('#242926',95,77,323,179);
  for(let j=0;j<33;j++){
    const y=79+j*5;
    fill('#60645d',98,y,317,4);fill('#aba78f',98,y,317,.75);
  }
  streaks(97,78,308,148,63);fade(97,78,318,51,'#10130fce','#18181100');
  fade(0,219,512,37,'#1b1b1300','#10140ce7');
  label('临 川 市 政',255,45,165,21,'#30332bbf',true);
  label('仓库重地',49,108,53,14,'#613a2aab',true);
  label('请勿泊车',49,129,53,14,'#613a2aab',true);
  p.restore();seed=paintSeed;
  ornament(()=>{
    // Rusted axial condenser, grille, service plate and rain-bleached sheet metal.
    clip(350,2816,160,103);p.translate(350,2816);
    fill('#b5b4a1',0,0,160,104);fade(0,0,160,20,'#fffada72','#68635622');
    function disk(r,col,edge=0){
      p.beginPath();p.arc(55,51,r,0,2*pi);
      if(edge){p.strokeStyle=col;p.lineWidth=edge;p.stroke()}else{p.fillStyle=col;p.fill()}
    }
    disk(47,'#d0ceb6');disk(45,'#4e4c40');disk(42,'#1f2421');
    for(let i=0;i<5;i++){
      p.save();p.translate(55,51);p.rotate(i*2*pi/5);p.fillStyle='#414643';
      p.beginPath();p.moveTo(-2,3);p.quadraticCurveTo(-31,-41,-3,-39);p.lineTo(13,-36);
      p.quadraticCurveTo(3,-30,2,0);p.fill();p.restore();
    }
    for(let i=0;i<13;i++)disk(6+i*3,'#999788',1);
    for(let i=0;i<12;i++)line('#9f9e8d',1.25,55,51,55+Math.sin(i*pi/6)*43,51+Math.cos(i*pi/6)*43);
    disk(7,'#747467');fill('#756e5e',108,3,1,96);fill('#4a5b53',116,12,35,11);fill('#727369',117,30,30,3);
    for(let j=0;j<7;j++)fill('#655e50',116,69+3*j,36,1.3);
    streaks(2,2,154,96,23);lichen(103,96,22,82);p.restore();
    clip(350,2928,160,130);p.translate(350,2928);
    fill('#302f28',0,0,160,130);
    for(let j=0;j<14;j++){
      const y=j*9+2;fill('#211f1a',2,y,156,6);fill('#86887d',2,y+5,156,3);fill('#c0b9a2',2,y+5,156,1);
    }
    for(let x of [3,56,104,155])fill('#5b6157',x,0,4,130);
    streaks(0,0,160,128,45);p.restore();
  });
  const blades=['远 东 百 货','金 江 宾 馆','城 南 旅 店','青 桐 商 场','东 海 影 城','花 园 酒 店','华 光 眼 镜','云 山 招 待 所'];
  const bladeFams=['"SimSun",serif','"KaiTi",serif','"SimHei",sans-serif','"Microsoft YaHei",sans-serif','"SimHei",sans-serif','"KaiTi",serif','"SimSun",serif','"FangSong",serif'];
  for(let i=0;i<8;i++){
    const x=1024+128*i,y=2816,a=blades[i].split(' ');
    clip(x,y,128,256);pick([0,1,2,3]);fill(['#792e24','#b39154','#1f3e4a','#295b54','#862d24','#dfd0ac','#9cb8b3','#2b3036'][i],x,y,128,256);
    for(let s of [x+6,x+118])fill(i%2?'#e6c082':'#172120',s,y,4,256)
    if(i===4||i===7)for(let u of [x+14,x+114])for(let n=0;n<19;n++)fill(n%4===1?'#3b352c':'#ebbd73',u,y+n*14,5,5) // some dead marquee bulbs
    if(i===0||i===2||i===5)for(let n=0;n<a.length;n++){
      p.fillStyle=i===5?'#7a312c':'#15191385';
      if(i===5){p.beginPath();p.arc(x+64,y+16+(n+.5)*224/a.length,24,0,pi*2);p.fill()}
      else fill(p.fillStyle,x+16,y+16+n*224/a.length,96,224/a.length-4);
    }
    for(let j=0;j<a.length;j++){
      p.save();p.translate(x+64,y+16+(j+.5)*224/a.length);p.scale(1.48,1);
      label(a[j],0,0,66,180/a.length,i===6||i===1?'#232a2e':'#f2dbb0',true,bladeFams[i]);p.restore();
    }
    streaks(x,y,128,230,25);lichen(x+65,y+245,51,189);p.restore();
  }
  // The last atlas strip is reserved for worn ceramic floors, printed shop
  // notices and the remnants of paper peeling off walls.
  const savedDetails=detailSeed;
  ornament(()=>{
    clip(0,3072,512,512);p.translate(0,3072);
    fill('#483e37',0,0,512,512);
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){
      const x=i*64,y=j*64,missing=R()<.07;
      const col=missing?'#625d4c':pick(['#c9bda4','#bfb49f','#c6bda8','#b6ad98']);
      fill(col,x+1,y+1,62,62);
      if(!missing){
        fill('#daceb7',x+2,y+2,61,1);
        fill('#40372860',x+61,y,2,63);
      }
      if(R()<.51)crack(x+R()*64,y+R()*64,range(-2,2),8);
      if(R()<.42)lichen(x+R()*64,y+R()*64,14,24);
      for(let m=0;m<13;m++)fill('#48372368',x+R()*64,y+R()*64,range(.7,3.8),range(.4,2));
    }
    p.restore();
    const ads=['彩色冲印','家电以旧换新','粮油供应','上门维修','今日例汤','开业优惠','夜间值班','信件收寄','视力检查','读书会','修表配件','毕业合影'];
    for(let i=0;i<12;i++){
      const x=512+i*128,tint=stores[i][2];
      clip(x,3072,128,256);p.translate(x,3072);
      fill('#695d43',0,0,128,256);fill('#c8b695',3,2,122,249);
      fill(tint,7,9,114,42);
      label(ads[i],64,30,102,19,'#e0cba6',true);
      if(i===11){
        fade(9,56,110,84,'#928473','#504c3f');
        for(let j=0;j<3;j++)for(let k=0;k<8;k++){
          const X=k*12+20,Y=j*22+72;
          fill('#282923',X-4,Y-6,9,11);fill('#b9a990',X-3,Y-3,7,7);
          fill(j%2?'#665b48':'#aaa18c',X-5,Y+5,11,15);
        }
      }else if(i===9||i===0){
        for(let j=0;j<5;j++){
          fill(j%2?'#724133':'#464d43',26+j*16,69+j*3,14,58-j*3);
          fill('#c4b995',29+j*16,77+j*3,8,2);
        }
      }else{
        for(let j=0;j<5;j++){
          fill(tint,12,65+j*14,range(46,80),7);
          fill('#955c40',97,65+j*14,18,6);
        }
      }
      if([0,2,4,5,7,9].includes(i)){
        const print=ctx.prints[[1,0,2,0,5,2,0,3,0,4][i]]
        p.drawImage(print.map.image,7,7,114,135)
      }
      label(stores[i][0],64,156,98,15,tint,true);
      for(let j=0;j<8;j++)fill('#504837a9',12,173+j*6,range(47,102),2.1);
      label('临川 · 09 月',64,234,98,11,'#574731',true);
      for(let j=0;j<11;j++)fill('#463a28a0',range(4,120),range(2,252),range(.3,2),range(1,9));
      streaks(0,0,126,180,18);lichen(89,249,29,53);p.restore();
      clip(x,3328,128,256);p.translate(x,3328);
      fill('#a69676',0,0,128,256);fill(tint,9,8,110,4);
      label(stores[i][0],64,35,102,21,'#514430',true);
      label(stores[i][1],64,58,98,10,tint);
      for(let k=0;k<2;k++)for(let j=0;j<17;j++){
        fill('#3d31268f',11+56*k,76+8*j,range(26,51),3.7);
      }
      fill('#493326ab',9,216,110,1);
      fill('#5b311983',88,222,22,22);
      streaks(0,0,126,210,21);lichen(23,214,21,31);p.restore();
    }
  });
  detailSeed=savedDetails;
  // Octaves of aggregate and broad corrosion. The same grain is sampled again in world space.
  const grain=canvas(256,256),gc=grain.getContext('2d'),px=gc.createImageData(256,256);
  for(let i=0;i<px.data.length;i+=4){const v=R()*255;px.data[i]=v;px.data[i+1]=v;px.data[i+2]=v;px.data[i+3]=255;}
  gc.putImageData(px,0,0);
  p.save();p.globalCompositeOperation='multiply';
  for(const [a,sz] of [[.18,256],[.11,1024],[.16,4096],[.21,16384]]){
    p.globalAlpha=a;
    for(let x=0;x<W;x+=sz)for(let y=0;y<H;y+=sz)p.drawImage(grain,x,y,sz,sz);
  }
  p.restore();
  const atlas=new T.CanvasTexture(paint);atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=16;
  const atlasNorm=makeNormalMap(paint,1.7,1024);
  // The deep wall carpet remains visible between the draping, three-dimensional runners.
  // Its RGB channels contain tiny ivy leaves, its alpha channel carries four-octave mask noise.
  function climbingCarpet(){
    const saved=seed, ivy=canvas(512,512),ctx=ivy.getContext('2d',{willReadFrequently:true});
    ctx.fillStyle='#25321e';ctx.fillRect(0,0,512,512);
    for(let i=0;i<450;i++){
      const x=R()*512,y=R()*512,light=R(),a=range(-1.6,1.6);
      for(let j=0;j<20;j++){
        const tx=x+range(-18,18),ty=y+range(-18,18),angle=a+range(-1.4,1.4);
        const size=range(3.2,9.3),dx=Math.sin(angle)*size,dy=Math.cos(angle)*size;
        const g=.55+.65*light+.44*R();
        ctx.fillStyle='rgb('+Math.floor(g*56)+','+Math.floor(g*73)+','+Math.floor(g*35)+')';
        for(let l of [tx,tx>486?tx-512:tx<26?tx+512:-999]){
          if(l===-999)continue;
          for(let t of [ty,ty>486?ty-512:ty<26?ty+512:-999]){
            if(t===-999)continue;
            ctx.beginPath();ctx.moveTo(l-dx,t-dy);ctx.lineTo(l-dy*.61,t+dx*.61);
            ctx.lineTo(l+dx,t+dy);ctx.lineTo(l+dy*.57-dx*.29,t-dx*.57-dy*.29);ctx.closePath();ctx.fill();
            ctx.save();ctx.fillStyle='rgba(16,23,13,.4)';ctx.beginPath();ctx.moveTo(l-dx,t-dy);ctx.lineTo(l-dy*.61,t+dx*.61);ctx.lineTo(l+dx,t+dy);ctx.fill();ctx.restore();
          }
        }
      }
    }
    const texels=ctx.getImageData(0,0,512,512).data;
    for(let i=3;i<texels.length;i+=4)texels[i]=Math.round(R()*255);
    const tex=new T.DataTexture(new Uint8Array(texels.buffer),512,512);
    tex.anisotropy=16;tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;
    tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true;
    seed=saved;return tex;
  }
  const detail=climbingCarpet();
  const reflectedSky={value:new T.Vector3(.73,.88,.92)};
  ctx.animate?.(()=>{
    if(ctx.hour===2)reflectedSky.value.set(.023,.055,.098);
    else if(ctx.hour===1)reflectedSky.value.set(.72,.39,.2);
    else reflectedSky.value.set(.73,.88,.92);
  });
  const pbrWall={value:ctx.noise},pbrWallN={value:ctx.noise},pbrWallR={value:ctx.noise},hasPbrWall={value:0};
  if(ctx.assets)ctx.assets.loadPBR('weathered_concrete',tex=>{
    if(tex.mapTinted){pbrWall.value=tex.mapTinted;hasPbrWall.value=1;}
    if(tex.normalMap)pbrWallN.value=tex.normalMap;
    if(tex.roughnessMap)pbrWallR.value=tex.roughnessMap;
  });
  const material=new T.MeshStandardMaterial({map:atlas,normalMap:atlasNorm,normalScale:new T.Vector2(.84,.84),vertexColors:true,roughness:.82,metalness:.06,envMapIntensity:1.35});
  material.customProgramCacheKey=()=>'towersPBR2K';
  material.onBeforeCompile=s=>{
    s.uniforms.grit={value:detail};
    s.uniforms.reflectedSky=reflectedSky;
    s.uniforms.uPbrWall=pbrWall;
    s.uniforms.uPbrWallN=pbrWallN;
    s.uniforms.uPbrWallR=pbrWallR;
    s.uniforms.uHasPbrWall=hasPbrWall;
    s.vertexShader='varying vec3 vStreet,vWallN;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vStreet=position;vWallN=normal;');
    s.fragmentShader='varying vec3 vStreet,vWallN; uniform sampler2D grit; uniform vec3 reflectedSky; uniform sampler2D uPbrWall; uniform sampler2D uPbrWallN; uniform sampler2D uPbrWallR; uniform float uHasPbrWall;\n'+s.fragmentShader.replace('#include <color_fragment>',`
      float glaze=smoothstep(.004,.032,diffuseColor.b-diffuseColor.r);
      #include <color_fragment>
      vec3 planeN=abs(normalize(vWallN));
      vec2 uvStreet=planeN.y>max(planeN.x,planeN.z)?vStreet.xz:(planeN.x>planeN.z?vStreet.zy:vStreet.xy);
      vec4 leaves=texture2D(grit,uvStreet*vec2(.33,.32));
      float speck=leaves.a-.5;
      float weather=texture2D(grit,uvStreet*vec2(.009,.0014)).a-.5;
      float stain=texture2D(grit,uvStreet*vec2(.0013,.00051)).a-.5;
      float broad=texture2D(grit,uvStreet*vec2(.00042,.00027)).a-.5;
      vec2 bayCell=floor(uvStreet*vec2(.32,.29));
      float bayHash=fract(sin(dot(bayCell,vec2(127.1,311.7)))*43758.5453);
      float bayTone=mix(.84,1.14,bayHash);
      float moss=.44*broad+.29*stain+.18*weather+.09*speck;
      float ivy=smoothstep(.042,.132,moss)*(.52+.44*smoothstep(2.2,6.,vStreet.y))*(1.-.78*planeN.y);
      float damp=1.-smoothstep(.08,1.53+1.79*stain,vStreet.y);
      float runoff=smoothstep(-.075,.031,moss)*.22+smoothstep(.007,.115,.3*stain+.5*weather)*.36;
      float drip=texture2D(grit,uvStreet*vec2(.024,.00068)).a;
      float seam=smoothstep(.54,.80,drip+.27*stain)*(.24+.26*weather)*(1.-planeN.y);
      if(uHasPbrWall>.5&&length(vViewPosition)<96.){
       vec3 wall2k=texture2D(uPbrWall,uvStreet*.34).rgb;
       float pbrNear=smoothstep(96.,18.,length(vViewPosition));
       diffuseColor.rgb*=mix(vec3(1.),wall2k*1.16,(1.-glaze)*.84*pbrNear);
      }
      diffuseColor.rgb*=bayTone*(1.21+.45*speck+.38*weather+.25*stain-runoff);
      diffuseColor.rgb=mix(diffuseColor.rgb,leaves.rgb*leaves.rgb*(.62+1.79*moss+.37*weather),ivy);
      diffuseColor.rgb*=(1.-.28*damp)*(1.-seam*vec3(.75,.95,1.07));
      diffuseColor.rgb*=1.+.42*(1.-smoothstep(2.,5.,vStreet.y));
      glaze*=(1.-ivy)*(1.-damp)*(.75+.45*fract(bayHash*9.7));
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      float w2r=uHasPbrWall>.5?texture2D(uPbrWallR,uvStreet*.34).g:.78;
      roughnessFactor=clamp(mix(roughnessFactor*(.72+.48*w2r)+ivy*.16-damp*.30-seam*.16,.14,glaze),.12,.97);
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      #ifdef USE_NORMALMAP_TANGENTSPACE
      if(uHasPbrWall>.5&&length(vViewPosition)<64.){
       vec3 w2n=texture2D(uPbrWallN,uvStreet*.34).xyz*2.-1.;
       w2n.xy*=.86*(1.-glaze*.92)*smoothstep(64.,10.,length(vViewPosition));
       normal=normalize(normal+tbn*vec3(w2n.xy,0.));
      }
      #endif
    `).replace('#include <opaque_fragment>',`
      vec3 eye=normalize(vStreet-cameraPosition);
      float fres=1.-abs(dot(normal,normalize(vViewPosition)));
      vec3 mirrorRay=reflect(eye,normalize(vWallN));
      float bearing=(mirrorRay.x+.83*mirrorRay.z)*18.+.03*stain;
      float skyline=fract(5.96*fract(floor(bearing)*.117))*.56+.1;
      float horizon=smoothstep(skyline-.04,skyline+.06,mirrorRay.y+.045*weather);
      float mullions=smoothstep(.66,.88,fract(24.*mirrorRay.y));
      float reflected=mix(.19+.11*mullions,.86+.18*stain,horizon);
      outgoingLight+=glaze*(.065+.18*fres*fres+.112*max(0.,eye.y))*reflectedSky*reflected;
      #include <opaque_fragment>
    `);
  };
  // Local batches have their own bounds so shadow and view frusta cull entire blocks.
  let pos=[],uv=[],rgb=[],idx=[];
  function flush(name){
    if(!idx.length)return;
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();
    const m=new T.Mesh(g,material);m.castShadow=true;m.receiveShadow=true;m.name='旧城 · '+name;scene.add(m);
    pos=[];uv=[];rgb=[];idx=[];
  }
  const colors=new Map();
  function face(A,B,D,E,t,col=0xffffff,shade=1){
    const base=pos.length/3;
    const [x,y,w,h]=t;
    const u=(x+1)/W,v=1-(y+h-1)/H,U=(x+w-1)/W,V=1-(y+1)/H;
    pos.push(...A,...B,...D,...E);uv.push(u,v,U,v,U,V,u,V);
    if(!colors.has(col))colors.set(col,new T.Color(col));
    const c=colors.get(col);
    for(let i=0;i<4;i++){const f=shade*(i<2?.92:1);rgb.push(c.r*f,c.g*f,c.b*f);}
    idx.push(base,base+1,base+2,base,base+2,base+3);
  }
  const stone=()=>[R()*64,2816,279,252];
  const iron=[323,3010,16,13],fan=[350,2816,160,103],louvre=[350,2928,160,130];
  const pane=(k,w,h)=>[k%2*1024+C*Math.floor(R()*(7-w)),Math.floor(k/2)*1024+C*Math.floor(R()*(7-h)),C*w,C*h];
  // A local datum can rotate about a failed joint. Wall panels, slabs, plants and
  // pipe ends are transformed together, including the sides of an inclined tower.
  let podium=0;
  function frame(x,z,a,parent=null,roll=0,pivot=0){
    const c=Math.cos(a),s=Math.sin(a),cr=Math.cos(roll),sr=Math.sin(roll);
    function at(u,y,v){
      const t=cr*u-sr*(y-pivot),Y=pivot+sr*u+cr*(y-pivot);
      const X=x+c*t+s*v,Z=z-s*t+c*v;
      return parent?parent.at(X,Y,Z):[X,Y+podium,Z];
    }
    function panel(u,b,v,w,h,text,color,shade=1){
      const l=u-w/2,r=u+w/2;
      face(at(l,b,v),at(r,b,v),at(r,b+h,v),at(l,b+h,v),text,color,shade);
    }
    function beam(u,y,v,w,h,d,color,drop=0,text=null){
      const l=u-w/2,r=u+w/2,b=y-h/2,t=y+h/2,F=v+d/2,B=v-d/2;
      const A=at(l,b,F),Q=at(r,b+drop,F),D=at(r,t+drop,F),E=at(l,t,F);
      const i=at(l,b,B),j=at(r,b+drop,B),k=at(r,t+drop,B),m=at(l,t,B);
      const tx=text||(w>1||h>2?stone():iron);
      face(A,Q,D,E,tx,color);face(j,i,m,k,tx,color,.89);
      face(i,A,E,m,tx,color,.84);face(Q,j,k,D,tx,color,.84);
      face(E,D,k,m,tx,color,1.04);face(i,j,Q,A,tx,color,.56);
    }
    // Thin steel or cast-iron runs in elevation-local coordinates.
    function pipe(A,B,r,col=truss,n=4){
      const P=new T.Vector3(...at(...A)),Q=new T.Vector3(...at(...B));
      const dir=Q.clone().sub(P).normalize(),u=new T.Vector3(0,1,0);
      if(Math.abs(dir.y)>.94)u.set(1,0,0);
      u.cross(dir).normalize();const v=dir.clone().cross(u);
      let a,b;
      for(let j=0;j<=n;j++){
        const ang=2*pi*j/n,delta=u.clone().multiplyScalar(r*Math.cos(ang)).addScaledVector(v,r*Math.sin(ang));
        const l=P.clone().add(delta).toArray(),m=Q.clone().add(delta).toArray();
        if(j)face(a,l,m,b,iron,col);
        a=l;b=m;
      }
    }
    return {at,panel,beam,pipe,a:a+(parent?parent.a:0)};
  }
  const rust=0x875338, truss=0x493d33, dark=0x373a35, steel=0x6a726b, ash=0xb3af9f, chalk=0xd4cab5;
  const tones=[0xfffffa,0xd3dbcf,0xffe6ce,0xe5e4d7,0xf5ebd7];
  const shrubs=(q,r=1)=>wild.bush(q[0],q[2],r,q[1]);
  function trail(f,a,u,y,v,len,w){
    const q=f.at(u,y,v);
    wild.vine(...q,len,w,a);
  }
  function condenser(f,u,h,v,wide=false){
    const b=f.beam,w=wide?1.38:1.04,H=w*.66,front=v+.59;
    b(u,h,v+.31,w,H,.52,0xb0aa99);
    f.panel(u,h-H*.47,front,w*.98,H*.95,fan,0xf6e9cf);
    b(u,h+H*.5,v+.3,w+.065,.061,.62,0x939181);
    for(let s of [-1,1]){
      const x=u+s*w*.37;
      b(x,h-H*.52,v+.29,.066,.094,.71,truss);
      f.pipe([x,h-H*.52-.39,v],[x,h-H*.52,front-.05],.034,rust);
    }
    const edge=u+w*.5;
    f.pipe([edge,h-.19,v+.24],[edge+.18,h-.28,v+.17],.038,steel);
    f.pipe([edge+.18,h-.28,v+.17],[edge+.21,h+.37,v+.06],.043,steel);
  }
  function services(f,L,v,ground,h,front){
    const u=L*(front?.418:-.41),b=f.beam;
    const drain=v+.32,lower=ground+.22;
    const end=ground+h;
    f.pipe([u,lower,drain],[u,end-.41,drain],.114,0x71624e,7);
    f.pipe([u,end-.41,drain],[u+.27,end-.2,drain+.09],.124,0x746e5f,7);
    f.pipe([u+.27,end-.2,drain+.09],[u+.27,end+.13,drain+.09],.13,0x746e5f,7);
    for(let y=lower+.42;y<end-.3;y+=3.48){
      b(u,y,v+.15,.23,.087,.33,truss);
      f.pipe([u,y-.07,drain],[u,y+.07,drain],.145,rust,7);
    }
    if(ground<1){
      f.pipe([u,lower,drain],[u,lower-.086,drain+.17],.121,0x544d42,7);
      const mid=front?-L*.17:L*.17;
      for(let j=0;j<2;j++){
        const k=3.12-j*.21;
        const start=[mid,k,v+.24],low=[.23*u,k-range(.36,1.04),v+.38];
        f.pipe(start,low,.024,truss);f.pipe(low,[u,k-.17,v+.27],.024,truss);
      }
      if(R()<.79)condenser(f,mid-1.08,2.77,v);
    }else{
      const count=Math.max(1,Math.min(3,Math.floor(h/5)));
      for(let k=0;k<count;k++)condenser(f,u+(front?-1.27:1.32),ground+.61+k*3.48,v,true);
    }
  }
  // Projecting shop blade, visible from both ends of a street.
  function blade(x,z,w,d,side,index,height){
    const a=side*pi/2,f=frame(x,z,a),F=(side%2?w:d)/2,L=side%2?d:w;
    const u=L*.29,q=f.at(u,0,F+.8),s=frame(q[0],q[2],a-pi/2);
    for(const dy of [-1.66,1.66])f.beam(u,height+dy,F+.05,.16,.15,3.05,truss);
    s.beam(0,height,0,1.24,4.89,.34,truss);
    for(let j of [-1,1]){
      const r=frame(q[0],q[2],a+j*pi/2);
      r.panel(0,height-2.37,.176,1.1,4.73,[1024+index*128,2816,128,256]);
      for(let k=0;k<7;k++)r.beam(-.56,height-2+k*.64,.195,.044,.055,.048,rust);
    }
    trail(s,a-pi/2,.27,height+2.55,.28,range(1.7,3.5),.69);
  }
  // Jagged masonry reveals, rust from the seam, and bent bars still buried in the lintel.
  function fracture(f,u,y,v,w,rise,brick,hero){
    const wall=brick?0xa3694a:0xbcb2a0,n=hero?13:7,dy=rise/n;
    for(let s of [-1,1]){
      const x=u+s*w*.5;
      let prev=range(.43,1.56);
      for(let j=0;j<n;j++){
        const yy=y+j*dy,profile=Math.abs((j+.5)/n-.5)*2;
        const reach=.04+Math.pow(profile,2)*range(.57,2.1)+range(0,.52);
        const left=s<0?x:x-prev,right=s<0?x+prev:x,upL=s<0?x:x-reach,upR=s<0?x+reach:x;
        const front=v+.105,back=v-.31;
        const A=f.at(left,yy,front),B=f.at(right,yy,front),D=f.at(upR,yy+dy,front),E=f.at(upL,yy+dy,front);
        face(A,B,D,E,[15,2890,130,54],wall,range(.66,1.12));
        if(s<0)face(B,f.at(right,yy,back),f.at(upR,yy+dy,back),D,iron,truss);
        else face(f.at(left,yy,back),A,E,f.at(upL,yy+dy,back),iron,truss);
        if(hero&&R()<.52)f.beam(x-s*prev,yy+.065,v+.04,.29,.135,.32,pick([ash,wall,0x76513d]),range(-.16,.11));
        prev=reach;
      }
    }
    const span=hero?6:3;
    for(let i=0;i<span;i++){
      const x=u+range(-.46,.46)*w,l=range(.28,1.33),q=[x+range(-.29,.29),y+rise-l,v+.23];
      f.pipe([x,y+rise-.08,v-.12],q,.024,rust,3);
      if(i%2===0)f.pipe(q,[q[0]+range(-.51,.51),q[1]-.31,v+.31],.023,rust,3);
    }
    const q=[u+w*.1,y+rise*.35,v+.19];
    f.pipe([u-w*.36,y+rise-.19,v],q,.023,truss,3);
    f.pipe(q,[u+w*.47,y+rise*.66,v],.023,truss,3);
    f.panel(u,y+.32,v-2.33,w*.64,rise*.71,louvre,0x47483f);
  }
  // Recessed rooms of the burst facade. Draw the inner darkness, floor plates, and surviving supports.
  function voidBay(f,a,u,y,v,w,rows,rise,tone,dense,brick,hero){
    const d=2.36,h=rows*rise, b=f.beam;
    f.panel(u,y,v-d,w+.08,h,stone(),0x241f19);
    for(const edge of [-1,1])b(u+edge*w*.5,y+h/2,v-d/2,.15,h,d,0x504f45);
    for(let j=0;j<rows;j++){
      const floor=y+j*rise, slump=R()<.56?-range(.52,2.83):0;
      b(u,floor+.1,v-d*.5,w+.08,.25,d+.32,tone);
      b(u,floor+rise-.09,v-d*.5,w+.04,.22,d+.05,steel);
      b(u-w*.37,floor+rise/2,v-.32,.36,rise,.4,tone);
      if(R()<.53)b(u+w*.21,floor+rise/2,v-.6,.28,rise,.36,steel);
      if(slump){
        const brokenLength=w*(j%2?.63:.45),s=j%2?1:-1;
        b(u+s*(w-brokenLength)*.5,floor+rise-.19+(s>0?slump:0),v+.07,brokenLength,.38,.84,ash,-s*slump);
        ornament(()=>{
          const end=u+s*(w*.5-brokenLength),dy=floor+rise+slump-.19;
          for(let k=0;k<4;k++){
            const pos=v-.18+.17*k;
            f.pipe([end+s*.14,dy,pos],[end-s*range(.19,.87),dy-range(.17,.8),pos+.11],.026,rust,3);
          }
        });
      }
      if(dense)ornament(()=>fracture(f,u,floor,v,w,rise,brick,hero));
      const n=dense?6:3;
      for(let k=0;k<n;k++){
        const len=range(.15,1.57),t=range(-.42,.45);
        if(k%2===0)b(u+t*w,floor+rise-len/2-.08,v-.02,.036,len,.045,rust);
        else b(u+t*w,floor+range(.23,.41),v-.2,range(.38,1.8),.25,range(.27,.96),ash,range(-.18,.49));
      }
      if(R()<.53)trail(f,a,u+w*range(-.38,.38),floor+.36,v+.32,range(1.3,5.1),range(1.5,3.7));
      if(R()<.24)shrubs(f.at(u+w*.17,floor+.25,v-.14),range(1.6,2.7));
    }
  }
  // Polygonal glazed stair bays and heavy brick pilasters stand forward of the base elevation.
  function skinDetail(f,L,v,y,roof,k,bays,rise,side,near,landmark){
    const h=roof-y,b=f.beam,bay=L/bays;
    if(near&&(k===3||k===2)&&y<13&&side%2===1)services(f,L,v,y,h,side===1);
    if(k===3){
      for(let j=0;j<=bays;j+=near?2:4){
        const x=(j/bays-.5)*L;
        b(x,(y+roof)*.5,v+.15,.52,h,.42,0x956146);
        b(x,roof-.57,v+.23,.76,.35,.64,0x97795d);
        if(near)b(x,y+.28,v+.21,.71,.51,.51,ash);
      }
      if(near){
        b(0,roof-.45,v+.43,L+.76,.17,.42,0x9d775c);
        const step=side%2?1.06:1.28;
        for(let x=-L*.5+.35;x<L*.5;x+=step)b(x,roof-.71,v+.33,.27,.39,.45,0x955f45);
        if(h>12){
          const x=side%2?-L*.25:L*.29;
          b(x,y+h*.5,v+.43,1.22,h,1.07,0x885742);
          b(x,roof-.08,v+.44,1.54,.48,1.26,0xa57452);
          for(let a=0;a<3;a++)f.panel(x,y+1.42+a*rise,v+.975,.81,1.36,louvre,0xa88865);
        }
      }
    }else if(k===0&&h>15&&(side%2===1||landmark)){
      const u=(side%2?-.22:.14)*L,rad=Math.min(3.92,L*.22),n=7;
      const steps=Math.round(h/rise);
      for(let j=0;j<n;j++){
        const at=i=>{const a=(i/n-.5)*pi;return [u+rad*Math.sin(a),v+.12+2.55*Math.cos(a)]};
        const [l,z]=at(j),[r,Z]=at(j+1);
        for(let k=0;k<steps;k+=5){
          const b=y+k*rise,rows=Math.min(5,steps-k),H=rows*rise;
          face(f.at(l,b,z),f.at(r,b,Z),f.at(r,b+H,Z),f.at(l,b+H,z),pane(0,1,rows),0xc7d7d1);
        }
        f.pipe([l,y,z],[l,roof+.37,z],.129,steel);
        for(let b=y;b<=roof+.7;b+=4*rise)f.pipe([l,b,z],[r,b,Z],.19,0x8e9790);
        const q=f.at(u,roof+.07,v);
        face(f.at(l,roof+.07,z),f.at(r,roof+.07,Z),q,q,iron,steel);
      }
    }else if(k===1&&h>12&&near){
      const u=L*(side%2?-.32:.31);
      for(let i=0;i<5;i++){
        const x=u+(i-2)*.48;
        b(x,(roof+y)*.5,v+.34,.15,h,.88,0xb8ab94);
      }
      if(side%2===1){
        const lo=y+rise*.66,hi=roof-.5;
        for(let j=0;j<2;j++)f.pipe([u+j*.82,lo,v+.98],[u+j*.82,hi,v+.98],.049,truss);
        for(let yy=lo;yy<hi;yy+=.39)f.pipe([u,yy,v+.98],[u+.82,yy,v+.98],.031,rust,3);
      }
    }
  }
  // A tier's street elevations. Each has a different rhythm of broken panes, piers and floor slabs.
  function tier(x,z,w,d,y,k,rows,rise,tint,ruin,detailLevel){
    const roof=y+rows*rise,base=frame(x,z,0),masonry=pick([ash,chalk,0xcac1ab,0xbfb8ab]);
    const ribs=pick([0x676863,0x485453,0x788079,0x989d91]);
    const step=k===1||k===0?1:2;
    block(x,z,w,d,y+podium,roof+podium);
    for(let side=0;side<4;side++){
      const a=side*pi/2,L=side%2?d:w,v=(side%2?w:d)*.5;
      const f=frame(x,z,a),b=f.beam;
      const bays=Math.max(2,Math.round(L/(k===0?2.83:3.64))),bay=L/bays;
      ornament(()=>skinDetail(f,L,v,y,roof,k,bays,rise,side,detailLevel,Math.hypot(x,z)<110));
      const severe=ruin&&(detailLevel||R()<.54);
      const gapStart=severe?Math.floor(rows*range(.09,.79)):-1;
      const gapEnd=gapStart+pick([1,2,2,3]);
      const gapCol=severe?Math.floor(bays*range(.25,.77)):-1;
      let j=0;
      while(j<bays){
        const span=Math.min(pick([2,2,3,4]),bays-j);
        const u=-L/2+(j+span*.5)*bay;
        let row=0;
        while(row<rows){
          const breach=severe&&j<=gapCol&&j+span>gapCol;
          const h=Math.min(pick([2,3,4,5,6]),rows-row,
            breach&&row<gapStart?gapStart-row:breach&&row<gapEnd?gapEnd-row:6);
          if((breach&&row>=gapStart&&row<gapEnd)||(ruin&&R()<.069&&j>0&&j+span<bays)){
            voidBay(f,a,u,y+row*rise,v,span*bay,h,rise,masonry,detailLevel,k===3,Math.hypot(x,z)<48);
          }else{
            const baseY=y+row*rise,ww=span*bay,rh=rise*h;
            const key=(side*3+j+Math.round(Math.abs(x+z)/56)+row)%5
            const out=key===0?2.54:key===1?1.32:key===2?-.96:.13;
            const paneDepth=v+out,pic=pane(k,span,h)
            f.panel(u,baseY,paneDepth,ww,rh,pic,tint,range(.86,1.06));
            const faceTx=[6,2816,280,254]
            for(let s of [-1,1]){
              const q=s*(ww*.5-.087)+u
              b(q,baseY+rh*.5,v+(out-1.11)*.5,.178,rh,1.11+out,masonry,0,faceTx)
              b(q,baseY+rh*.5,paneDepth+.096,.193,rh,.217,ribs,0,iron)
            }
            for(let a=0;a<=h;a++){
              let t=baseY+a*rise
              b(u,t-.105,v+(out-1.03)*.5,ww,.21,out+1.62,masonry,0,faceTx)
              if(a<h&&out<0){
               b(u,t+.66,v+.34,ww,.78,.18,steel,0,iron)
               b(u,t+1.19,v+.34,ww,.083,.086,truss,0,iron)
              }
            }
            for(let a=1;a<span;a++)b(u+(a-span*.5)*bay,baseY+rh*.5,paneDepth+.062,.12,rh,.249,ribs,0,iron);
          }
          row+=h;
        }
        j+=span;
      }
      if(k!==3){
        for(let i=0;i<=bays;i+=step){
          const u=-L*.5+i*bay;
          const pier=k===0?.15:k===1?.46:.31;
          if(severe&&Math.abs(i-gapCol)<2){
            const cutLo=y+Math.max(0,gapStart*rise-range(0,.69)),cutHi=Math.min(roof,y+gapEnd*rise+range(0,1.27));
            if(cutLo>y)b(u,(cutLo+y)*.5,v+.077,pier,cutLo-y,.31,k===0?ribs:masonry);
            if(roof>cutHi)b(u,(cutHi+roof)*.5,v+.077,pier,roof-cutHi,.31,k===0?ribs:masonry);
          }else b(u,(roof+y)*.5,v+.077,pier,rows*rise,.31,k===0?ribs:masonry);
        }
      }
      if(k===2&&rows>=2){
        const u=bay*pick([-1,1])*Math.max(0,Math.floor(bays*.5)-1.4);
        for(let j=0;j<rows;j++){
          if(R()<.2)continue;
          const h=y+j*rise;
          b(u,h+.11,v+.6,bay*1.72,.24,1.5,masonry);
          b(u,h+.66,v+1.28,bay*1.72,.81,.12,steel);
          b(u,h+1.19,v+1.32,bay*1.76,.055,.065,truss);
          for(const s of [-1,1])b(u+bay*.84*s,h+.72,v+.66,.085,1.12,1.25,ash);
          if(detailLevel && R()<.52){
            b(u+bay*.92,h+2.42,v+.26,.85,.58,.55,ash);
            b(u+bay*.92,h+2.42,v+.54,.63,.36,.04,steel);
          }
          if(R()<.4)trail(f,a,u+range(-2.1,2.1),h+1.19,v+1.43,range(1.1,3.8),range(.65,1.9));
        }
      }else{
        const interval=k===1?1:k===3?2:4;
        for(let j=interval;j<rows;j+=interval){
          if(severe&&j>gapStart&&j<=gapEnd){
            const left=-L*.5+bay*(gapCol-.55),right=left+bay*1.1;
            b((left-L*.5)*.5,y+j*rise,v+.11,left+L*.5+.2,.32,.49,masonry);
            b((right+L*.5)*.5,y+j*rise,v+.11,L*.5-right+.2,.32,.49,masonry);
          }else b(0,y+j*rise,v+.11,L+.3,k===1?.37:.22,k===1?.61:.3,k===0?ribs:masonry);
        }
      }
      if(detailLevel||rows>4){
        const u=range(-L*.4,L*.4),t=range(.6,1);
        for(let p=0;p<3;p++)trail(f,a,u+range(-3.3,3.3),roof+.2,v+.54,range(3.2,12)*t,range(1.8,4.9));
        if(ruin)trail(f,a,-u,y+Math.ceil(rows*.58)*rise,v+.43,range(3,10),range(1.8,5.2));
        if(detailLevel||R()<.33)shrubs(f.at(u,roof+.24,v-.31),range(1.62,3.26));
      }
    }
    base.beam(0,roof,0,w+.73,.39,d+.73,masonry);
    base.beam(0,roof+.24,0,w+.46,.17,d+.46,steel);
    return roof+.29;
  }
  function roofPlant(x,z,w,d,y,h,brick){
    const rear=frame(x,z,pi),f=frame(x,z,0),b=rear.beam;
    const u=.18*w,v=.43*d,high=y+h;
    // Brick elevator shaft and fluted mechanical screens apart from the shattered side.
    b(u+w*.083,high-.16,v+.08,w*.285,.43,.45,ash);
    b(u+w*.083,y+h*.48,v+.13,w*.272,h*.97,.31,brick?0xa06c50:0x85867a);
    const left=u-w*.164;
    b(left,y+h*.34,v+.14,w*.115,h*.69,.51,0x75614f);
    b(left,y+h*.69,v+.14,w*.13,.26,.79,ash);
    rear.panel(left,y+.18,v+.405,w*.083,Math.min(h*.59,2.44),louvre,0x998e7c);
    const height=h*.34;
    for(let i=0;i<3;i++){
      const X=u+w*(i*.082);
      b(X,high-h*.34,v+.32,w*.076,height+.22,.31,0x706b5c);
      rear.panel(X,high-h*.34-height*.5,v+.49,w*.071,height,louvre,0xafa59b);
    }
    b(u+w*.08,high-h*.55,v+.19,w*.29,.17,.79,ash);
    for(let i=0;i<3;i++)b(u+w*(i*.131-.046),y+h*.49,v+.28,.35,h*.97,.52,brick?0xa67352:ash);
    for(let s of [-1,1]){
      const X=u+w*.187+s*.33;
      rear.pipe([X,y+.49,v+.69],[X,high+.82,v+.69],.048,truss);
      rear.pipe([X,high+.82,v+.69],[X,high+.82,v-.21],.046,truss);
    }
    for(let i=y+.68;i<high+.82;i+=.39)rear.pipe([u+w*.187-.33,i,v+.69],[u+w*.187+.33,i,v+.69],.03,rust);
    const stacks=brick?3:2;
    for(let i=0;i<stacks;i++){
      const X=w*(i*.061-.045),Z=.24*d,top=high+range(-.16,1.71);
      f.pipe([X,y,Z*-1],[X,top,-Z],.32,0x6a5240,10);
      f.pipe([X,top-.32,-Z],[X,top-.15,-Z],.397,0x8a6e53,10);
      f.pipe([X,top-.12,-Z],[X,top,-Z],.345,steel,10);
    }
    // Perimeter coping and fragments of the old railing, stepped back from the cornice.
    for(let s=0;s<4;s++){
      const a=frame(x,z,s*pi/2),L=s%2?d:w,F=(s%2?w:d)*.5-.27;
      const len=L*range(.19,.62),X=(L-len)*pick([.45,-.45]);
      a.beam(X,y+.29,F,len,.62,.49,0x8f8475);
      a.beam(X,y+.63,F,len+.12,.097,.59,0xaaa18d);
      if(s===2||R()<.56){
        const pts=Math.floor(len/2);
        for(let i=0;i<=pts;i++){
          const t=X-len*.5+2*i;
          a.pipe([t,y+.39,F],[t,y+1.43,F],.054,truss);
        }
        a.pipe([X-len*.5,y+1.39,F],[X-len*.5+2*pts,y+1.39,F],.045,truss);
      }
    }
    if(brick){
      // Old cooling machinery, galvanized duct and return bends on the broadcast-facing roof.
      const X=-w*.23,F=d*.26;
      b(X,y+1.1,F,w*.28,2.23,d*.21,steel);
      b(X,y+2.28,F,w*.29,.19,d*.23,ash);
      for(let i=-1;i<2;i++)rear.panel(X+i*w*.092,y+.24,F+d*.106,w*.083,1.81,louvre,0xa7a090);
      b(X+w*.15,y+1.31,F,w*.17,.8,1.1,0x818076);
      b(X+w*.23,y+.65,F,1,1.37,1.1,0x8e9089);
      for(let i=0;i<4;i++)b(X+w*(.11+i*.034),y+1.31,F,.052,.86,1.16,dark);
    }
  }
  function top(x,z,w,d,y,broken,style){
    const f=frame(x,z,0),b=f.beam;
    if(broken){
      // The stair core outlived most of the structure.
      const h=range(3.6,7.8);
      b(-w*.18,y+h*.5,-d*.14,w*.43,h,d*.58,steel,-h*.31);
      if(Math.hypot(x,z)<109)ornament(()=>roofPlant(x,z,w,d,y,h,style===3));
      for(let j=0;j<4;j++){
        const u=(j-1.6)*w*.12, v=d*-.43;
        const a=h*(.93-j*.105);
        b(u-.16*w,y+a,v,.21,range(.92,3.8),.24,truss);
        if(j%2===0)trail(f,0,u-.16*w,y+a-.18,d*.156,a,.96);
      }
      const rear=frame(x,z,pi);
      rear.beam(.18*w,y+h*.48,d*.444,w*.43,.36,.91,ash);
      for(let j=0;j<2;j++)trail(rear,pi,(.09+j*.12)*w,y+.49*h,d*.46,h*.79,2.4);
      for(let j=0;j<5;j++){
        const u=(j-2)*w*.22,s=range(.3,1.3),sz=j<3?3.68:s;
        b(u,y+sz/2,d*.41,.59,sz,.54,ash);
        if(j<3)b(u+w*.11,y+3.46,d*.41,w*.22,.44,.49,ash,j===2?-2.45:0);
        for(let k=-1;k<=1;k++)b(u+k*.14,y+sz+.55,d*.41,.044,range(1.2,2.9),.051,rust);
      }
      b(-w*.25,y+3.55,d*.31,w*.53,.36,d*.36,ash);
      shrubs(f.at(-w*.25,y+3.71,d*.4),2.72);
      trail(f,0,-w*.31,y+3.77,d*.51,range(4.6,9.3),3.7);
      for(let j=0;j<10;j++)b(range(-w*.3,w*.31),y+.21,range(-d*.32,d*.34),range(.4,2.4),.35,range(.62,2.2),ash,range(-.26,.62));
    }else{
      b(0,y+1.66,0,w*.45,3.45,d*.38,steel);
      b(0,y+3.41,0,w*.46,.24,d*.39,ash);
      if(style===0 || R()<.45){
        const high=range(6.5,15);
        b(0,y+3+high/2,0,.2,high,.21,truss);
        for(let j=0;j<3;j++)b(.14,y+high-j*1.24,0,1.35-j*.15,.097,.14,dark);
      }else{
        // Old service tank with corroded bands on a short pipe stand.
        const X=x+w*.31,Z=z+d*.25;
        for(let i=0;i<10;i++){
          const r=frame(X,Z,i*pi/5),s=2.15*Math.tan(pi/10)*2;
          r.panel(0,y+1.15,2.15,s,3.5,stone(),0x98765b);
          for(let j of [1.29,4.55])r.panel(0,y+j,2.17,s+.02,.11,iron,dark);
          if(i%2===0)r.beam(0,y+.61,1.64,.2,1.45,.21,truss);
          const q=r.at(0,y+4.91,0);face(r.at(-s/2,y+4.64,2.15),r.at(s/2,y+4.64,2.15),q,q,iron,steel);
        }
      }
    }
    const u=w*pick([-.34,.34]),v=d*pick([-.32,.34]);
    wild.tree(x+u,z+v,range(4.5,8.7),y+podium);
    shrubs(f.at(u+1.5,y,v+.3),range(1.1,2.4));
  }
  // Crushed entrances and floor plates. Only actual walls, posts, fallen blocks
  // and reachable floors have ground collisions. Leave the openings clear.
  const concrete=0xc2b7a3, smoke=0x726f64, brick=0xa0654a;
  const half=pi/2;
  const local=(f,u,v,a=0,roll=0,pivot=0)=>frame(u,v,a,f,roll,pivot);
  const tie=(f,A,B,r=.031,col=rust)=>f.pipe(A,B,r,col,3);
  const trailing=(f,u,y,v,len,w)=>trail(f,f.a,u,y,v,Math.min(y-.21,len),w);
  function sapling(f,u,y,v,h){
    const q=f.at(u,y,v);wild.tree(q[0],q[2],h,q[1]);
  }
  function barrier(f,u,y,v,w,h,d){
    const q=f.at(u,y,v);
    block(q[0],q[2],w,d,q[1]-h/2,q[1]+h/2,f.a);
  }
  function solid(f,u,y,v,w,h,d,col=concrete){
    f.beam(u,y,v,w,h,d,col);barrier(f,u,y,v,w,h,d);
  }
  function scarp(f,u,y,v,w,d,h,n){
    const rubble=[ash,smoke,steel,brick,0x867c6e,0x62625b,0x947d65,0xac9f87];
    for(let i=0;i<n;i++){
      const r=Math.sqrt(R()),a=range(0,2*pi);
      const x=u+Math.cos(a)*w*r*.5,z=v+Math.sin(a)*d*r*.5;
      const s=(1-r)*h;
      const piece=local(f,x,z,range(-pi,pi)),b=piece.beam;
      const L=range(.22,.78)+.67*s,D=L*range(.28,.92),H=range(.11,.35)+s*.62;
      const slope=range(-.34,.4)*H;
      b(0,y+.34*H,0,L,H,D,pick(rubble),slope);
      if(y<1&&H>.38)barrier(piece,0,y+.35*H,0,L,H+slope*.78,D);
      if(i%4===0){
        const len=L*range(.51,.89),lift=range(-.54,.59)*len;
        const q=local(piece,0,0,range(-.25,.25));
        q.beam(0,y+.78*H-lift*.41,0,len,.16,D*.84,pick(rubble),lift);
        if(i%8===0)for(let k=0;k<2;k++){
          const t=y+.78*H+.59*lift,Z=k*.27-.13;
          tie(q,[len*.36,t-.06,Z],[len*.88,t+.14,Z],.026);
          tie(q,[len*.88,t+.14,Z],[len,t-.14,Z+.1],.026);
        }
      }
      if(i%6===0)shrubs(piece.at(0,y+.45*H,0),range(.5,1.34));
    }
  }
  // Polygonal exposed half slab, complete soffit and jagged end, fractured
  // aggregate, skewed rebar cage. The slope starts precisely at the support.
  function ledge(f,u,y,v,len,d,drop,hero=false,col=concrete){
    const n=hero?12:5,h=hero?.51:.38,T=stone(),Z=v+d*.5;
    const P=(x,z,t)=>f.at(u+x,y+x*drop/len+t,z);
    let z=Z,x=len;
    for(let j=1;j<=n;j++){
      const z1=Z-d*j/n,x1=j===n?len*.94:len+range(-1.06,.92);
      const A=P(0,z,0),B=P(x,z,0),D=P(x1,z1,0),E=P(0,z1,0);
      const a=P(0,z,-h),b=P(x,z,-h),q=P(x1,z1,-h),e=P(0,z1,-h);
      const stoneCol=pick([col,ash,0x958470,smoke]);
      face(A,B,D,E,T,col,1.11);face(e,q,b,a,T,smoke,.65);
      face(b,q,D,B,T,stoneCol);face(e,a,A,E,T,smoke,.78);
      if(j===1)face(a,b,B,A,T,col);
      if(j===n)face(q,e,E,D,T,col);
      if(!hero&&j%2===0){x=x1;z=z1;continue}
      const X=u+x,Y=y+x*drop/len-.21;
      const end=[X+range(.4,1.9),Y+range(-.64,.32),z+range(-.2,.23)];
      tie(f,[X-.29,Y,z],end,.04);
      if(hero||j===3)tie(f,end,[end[0]+range(-.16,.5),end[1]-range(.13,1.1),end[2]+.16]);
      if(hero&&j%2)f.beam(X-.17,Y,z,.58,.29,.26,stoneCol,range(-.33,.33));
      x=x1;z=z1;
    }
    f.beam(u+len*.5,y-.56,Z-.39,len,.31,.52,smoke,drop);
    if(hero){
      for(let j=0;j<8;j++){
        const dx=range(.25,len-.55),x=u+dx,z=Z-range(.26,2.7),Y=y+dx*drop/len;
        f.beam(x,Y+.09,z,range(.43,1.4),range(.13,.41),range(.21,.89),pick([smoke,col,brick]),range(-.27,.26));
      }
    }
  }
  // A snapped pier exposes its four longitudinal bars and the last stirrups.
  function stump(f,u,y,v,h,w){
    f.beam(u,y+h*.5,v,w,h,w,ash,range(-.26,.15));
    const k=w*.33;
    for(let dx of [-k,k])for(let dz of [-k,k]){
      const end=[u+dx*1.36,y+h+range(.61,1.7),v+dz*1.81];
      tie(f,[u+dx,y+h-.38,v+dz],end,.041);
      tie(f,end,[end[0]+range(-.33,.51),end[1]+range(.11,.74),end[2]+range(-.31,.26)]);
    }
    for(let s of [-1,1])tie(f,[u-k,y+h+.43,v+s*k],[u+k,y+h+.21,v+s*k*1.42],.03);
  }
  function brokenAC(f,u,y,v){
    const q=local(f,u,v,0,-.52,y);
    q.beam(0,y,0,1.3,.81,.62,0x8c806f);
    q.panel(0,y-.39,.324,1.27,.78,fan,0xddc0a1);
    q.beam(.09,y+.42,.12,1.39,.06,.77,0xb6a58f,-.2);
    tie(f,[u-.72,y+.71,v-.36],[u-.44,y+.19,v+.04],.078,truss);
    tie(f,[u+.51,y-.34,v],[u+.93,y-1.11,v+.18],.047);
    tie(f,[u+.93,y-1.11,v+.18],[u+1.23,y-.22,v-.34],.048,dark);
  }
  function hangingSign(f,u,y,v,index){
    const q=local(f,u,v,half,-.26,y+1.62);
    f.beam(u,y+1.66,v-1.09,.13,.14,5.13,rust);
    f.beam(u,y-1.56,v-.54,.14,.12,1.65,truss);
    q.beam(0,y,0,1.66,5.83,.24,0x483a2d);
    for(let side of [0,pi]){
      const r=local(q,0,0,side);
      r.panel(0,y-1.45,.125,1.51,4.27,[1024+index*128,2816,128,194],0xd4bea0);
      for(let s of [-1,1])r.beam(s*.72,y,.13,.066,5.91,.083,rust);
      for(let k=0;k<4;k++)r.beam(0,y-1.51-k*.36,.14,1.39,.06,.05,rust);
      const flap=local(r,0,.24,0,-.19,y-1.59);
      flap.beam(0,y-2.195,-.063,1.53,1.34,.101,steel,0,iron);flap.panel(0,y-2.85,0,1.51,1.31,[1024+index*128,3010,128,62],0xc49b7b);
      tie(r,[-.6,y-2.66,.22],[.2,y-3.61,.39]);
      tie(r,[.2,y-3.61,.39],[.57,y-2.4,.13]);
    }
    trailing(f,u,y+2.67,v,3.8,1.24);
  }
  function store(f,u,v,w,i){
    for(let k=0;k<7;k++)R()
    join.shop(f,u,v,w,i)
  }
  function basement(f,w,d,id){
    barrier(f,0,.19,0,w,.09,d);
    const tile=[0,3072,512,512],step=id%3===0?4:id%3===1?6:5;
    for(let j=0;j<step;j++)for(let i=0;i<step;i++){
      const x=w*(i/step-.5),z=d*(j/step-.5),W=w/step,D=d/step;
      const pts=[f.at(x,.235,z+D),f.at(x+W,.235,z+D),f.at(x+W,.235,z),f.at(x,.235,z)];
      const col=[0xbaa98c,0x909a94,0xafa69b,0x9a8b7b][id%4];
      const k=(i+j*3)%4;
      face(pts[k],pts[(k+1)%4],pts[(k+2)%4],pts[(k+3)%4],tile,col,.93);
    }
    for(let i=0;i<4;i++){
      const r=local(f,0,0,i*half);
      r.panel(0,.15,(i%2?w:d)*.5,i%2?d:w,.085,iron,smoke);
    }
    for(let i=-1;i<=1;i++)for(let j of [-1,0,1]){
      const u=i*(w*.5-.42),v=j*(d*.5-.42);
      solid(f,u,2.33,v,.72,4.54,.71,concrete);
      f.beam(u,.53,v,.86,.72,.84,0x656556);
      f.beam(u,4.19,v,1.07,.52,1.06,smoke);
    }
    for(let a of [0,pi]){
      const r=local(f,0,0,a);
      store(r,-w*.33,d*.5-.57,w*.32,a===0?(id+7)%12:(id+3)%12);
      const q=local(r,w*.5-.59,0,half);
      store(q,0,0,d*.46,Math.floor(R()*12));
      trailing(r,-w*.23,4.63,d*.5+.29,3.91,2.13);
      shrubs(r.at(-w*.24,4.66,d*.5-.41),2.6);
    }
    solid(f,-w*.17,2.24,2.6,w*.34,4.46,.24);
    solid(f,-w*.17,2.24,8,.28,4.46,10.6);
    solid(f,w*.19,2.24,-3.3,.31,4.46,9.3);
    f.panel(-w*.25,.73,2.733,w*.137,2.67,louvre,0xac9b7a);
    scarp(f,-w*.25,.24,5.6,5.3,4.8,1.32,14);
    shopInterior(f,w,d,id);join.room(f,id);
  }
  function shopInterior(f,w,d,id){
    const dense=Math.hypot(...f.at(0,0,0))<94,wood=0x71503d,F=d*.5,B=f.beam;
    const poster=[512+128*id,3072,128,256],notice=[512+128*id,3328,128,256];
    const rack=(u,v,a,h,stock)=>{
      const r=local(f,u,v,a),b=r.beam;
      solid(r,0,h*.5+.22,-.31,2.54,h,.124,0x554331);
      for(let x of [-.79,0,.79])b(x,h*.5+.22,-.404,.091,h,.095,wood,0,iron);
      b(0,.29,0,2.63,.163,.806,0x453526,0,iron);
      barrier(r,0,h*.5+.22,0,2.54,h,.68);
      for(let s of [-1,1])b(s*1.22,h*.5+.22,0,.091,h,.79,wood);
      for(let j=0;j<=4;j++){
        const Y=.29+j*(h-.1)*.25;
        b(0,Y,0,2.51,.076,.76,j===4?ash:wood);b(0,Y-.043,.392,2.53,.094,.038,truss,0,iron);
      }
      ctx.stock.shelf(id,r.at(0,0,0),r.a,h,stock?(a===0?1:0):2)
    };
    const seat=(u,v,a)=>{
      const r=local(f,u,v,a);
      solid(r,0,.72,0,.49,.092,.52,0x986a46);
      r.beam(0,1.06,-.22,.47,.29,.066,wood);
      for(let i of [-1,1])for(let j of [-1,1])tie(r,[i*.22,.24,j*.23],[i*.19,j===1?.71:1.19,j*.2],.04,truss);
    };
    const desk=(u,v,a)=>{
      const r=local(f,u,v,a);
      solid(r,0,1.012,0,2.29,.108,1.15,wood);
      for(let i of [-1,1])r.beam(i*.99,.63,0,.09,.78,.85,0x5c513e);
      r.beam(.62,.67,0,.56,.67,.91,0x725542);
      for(let j=0;j<3;j++){
        r.beam(.61,.46+j*.2,.46,.53,.18,.04,0x926b4a);
        r.beam(.61,.47+j*.2,.49,.17,.034,.051,truss);
      }
      r.beam(-.56,1.38,-.16,.71,.64,.59,0x958f76);
      r.beam(-.56,1.38,.139,.61,.52,.021,0x383c34);
      r.beam(-.56,1.38,.161,.56,.43,.037,0x304242);
      r.beam(-.42,1.092,.36,.63,.057,.23,0x958c76);
      for(let k=0;k<6;k++)local(r,.51+range(-.16,.16),.1,range(-.4,.4)).beam(0,1.074+.014*k,0,.37,.014,.29,0xb99f79);
    };
    // Hand-painted sign cleanly seated below porch() fascia beam (y=4.08..4.50) — zero top clipping!
    const u=id===9?6:4,sz=7.21,edge=F-.39;
    B(u,3.56,edge,sz+.24,.92,.39,0x4c3b2e);
    f.panel(u,3.14,edge+.218,sz,.84,[id%4*512+7,2051+Math.floor(id/4)*256,498,52],0xffedcd);
    B(u,4.04,edge+.24,sz+.36,.07,.58,truss);
    for(let i of [-1,1]){
      const x=u+i*sz*.48;
      solid(f,x,1.65,edge,.17,3.04,.21,steel);
      B(x+.13*i,.61,edge,.42,.71,.31,0x7d7462);
      tie(f,[x,4.02,edge],[x,3.16,edge+.52],.042,truss);
    }
    trailing(f,u+3.09,4.57,edge+.87,2.56,1.43);
    // Keep a route between the western/southern shop entrance and side exit.
    rack(.81,6.32,half,2.47,true);
    desk(7.81,4.31,-.23);
    seat(7.4,5.54,pi-.42);
    rack(6.23,1.78,0,2.17,true);
    solid(f,7.37,2.35,1.52,7.39,4.26,.23,0x8b877b);
    B(7.37,1.02,1.66,7.3,1.53,.1,0x536255);
    B(7.37,1.83,1.69,7.38,.089,.092,0x80744f);
    const board=local(f,9.82,1.727,0,-.074,2.59);
    board.beam(0,2.62,0,1.44,2.16,.19,wood);
    board.panel(0,1.62,.105,1.27,2,poster,0xe4ddca);
    f.panel(8.42,2.21,1.65,.53,.78,notice,0xbda381);
    f.panel(8.2,2.08,1.66,.47,.74,poster,0xd3c79f);
    const entry=local(f,u+sz*.48,edge+.11,0,.06,1.72);
    entry.beam(0,1.72,0,.49,.79,.07,0x674631);
    entry.panel(0,1.37,.043,.43,.69,notice,0xd8c6b0);
    if(id===10){
      for(let j=0;j<4;j++){
        const x=6+j*.87,Y=3+Math.sin(j)*.25;
        B(x,Y,1.72,.69,.74,.12,wood);
        B(x,Y,1.79,.62,.65,.055,0xc1ab7f);
        tie(f,[x,Y,1.85],[x+.11,Y+.13,1.85],.021,dark);
        tie(f,[x,Y,1.85],[x-.2,Y+.06,1.85],.017,dark);
      }
    }
    if(id===11){
      B(11.82,1.56,3.94,.52,.46,.49,dark);
      f.pipe([11.82,1.56,4.12],[11.82,1.56,4.63],.16,steel,8);
      B(11.82,1.56,4.64,.21,.21,.02,dark);
      for(let k=0;k<3;k++)tie(f,[11.82,1.4,3.94],[11.82+.57*Math.cos(k*2.09),.23,3.94+.57*Math.sin(k*2.09)],.047,truss);
      barrier(f,11.82,.91,3.94,.49,1.35,.49);
    }
    const l=local(f,3.6,5.1,.24,-.31,3);
    tie(f,[3,4.5,5],[2.98,2.83,5.04],.019,dark);
    tie(f,[4.38,4.5,5],[4.4,2.76,4.99],.018,dark);
    l.beam(0,2.86,0,1.86,.11,.44,steel);
    l.beam(0,2.79,0,1.77,.048,.29,0xb5ae96);
    const count=dense?34:14;
    for(let i=0;i<count;i++){
      const s=local(f,range(1.48,9.82),range(2.57,6.23),range(-1.54,1.54));
      const thick=R()>.61?.081:.012;
      const col=thick>.03?pick([wood,smoke,0x855047]):pick([0xae976e,0xc6bbaa,0x857867]);
      s.beam(0,.239+thick*.5,0,.31,thick,.24,col);
      const h=.242+thick;
      if(i%4===0)face(s.at(-.15,h,.11),s.at(.15,h,.11),s.at(.15,h,-.11),s.at(-.15,h,-.11),i%8?poster:notice,0xbfb5a1);
    }
    // The rear half of each shop has kept the fixtures of a different trade.
    // Its partitions and furniture sit clear of the two axes of the arcade.
    if(id===11){
      B(-8.1,2.12,-6.5,6.51,3.8,.22,0x6d756e);
      barrier(f,-8.1,2.12,-6.5,6.51,3.8,.22);
      B(-8.1,4.02,-6.35,7,.16,.47,0x3f433f);
      for(let j=0;j<4;j++)seat(-10.23+j*1.41,-5.22,.04*j);
      tie(f,[-2.2,3.11,-4.23],[-11.26,2.76,-3.86],.026,truss);
      for(let j=0;j<9;j++){
        const x=-2.83-j*.91,t=(x+2.2)/-9.06;
        const print=local(f,x,-4.23+t*.37,0,.13*Math.sin(j),3.12-t*.35);
        print.beam(0,2.91-t*.35,0,.28,.41,.018,0xa9a388);
        print.panel(0,2.74-t*.35,.011,.26,.31,[512+128*id+9,3128,110,84],0xddddc8);
      }
    }else if(id===9||id===2||id===5||id===6){
      for(let j=0;j<3;j++){
        rack(-10+j*3,-5,half,2.41,dense&&j===0);
        rack(-10+j*3,-8,half,2.41,false);
      }
      const fall=local(f,-7.2,-2.62,-.13,1.08,1.24);
      fall.beam(0,1.24,0,.61,2.44,2.34,wood);
      for(let i=0;i<5;i++)fall.beam(.24,.35+.42*i,0,.48,.086,2.37,ash);
      barrier(f,-7.2,1,-2.62,2.38,1.49,2.26);
    }else if(id===4){
      for(let i=0;i<2;i++)for(let j=0;j<2;j++){
        const x=-9.61+5.23*j,z=-8.43+4.26*i;
        solid(f,x,.96,z,1.87,.13,1.16,wood);
        B(x,.56,z,.62,.75,.49,smoke);
        seat(x+.37,z+1.23,pi-.16*j);
        seat(x-.39,z-1.11,.36*i);
        B(x,1.14,z,.14,.26,.21,ash);
      }
    }else if(id===0||id===3||id===1){
      for(let j=0;j<2;j++){
        const x=-9.42+4.51*j;
        solid(f,x,.76,-5.91,2.51,1.04,3.61,steel);
        B(x,1.74,-6.63,2.31,.91,1.63,0x6d786c);
        B(x,2.29,-6.31,2.38,.21,1.89,smoke);
        B(x,1.74,-5.79,1.78,.44,.03,dark);
        for(let k=0;k<4;k++){
          const z=-5.31+k*.33;
          f.pipe([x-.95,1.41,z],[x+.95,1.41,z],.14,k%2?truss:ash,8);
        }
        f.panel(x,.49,-4.09,1.88,.62,louvre,0xe5d9bb);
      }
    }else{
      rack(-3.77,-5.28,-half,1.93,false);
      desk(-6,-4,pi-.4);seat(-6.34,-5.24,.39);
      desk(-9,-7,.16);seat(-9.1,-5.68,pi+.36);
    }
    if(!dense)return;
    const back=local(f,0,0,pi);
    scarp(back,4.3,.24,11.38,6.51,3.44,1.07,24);
    for(let k of [-1,1]){
      const z=8.9*k;
      f.pipe([-13.8,3.93,z],[13.84,3.93,z],.081,truss);
      for(let i=-1;i<=1;i++)f.pipe([i*6,3.91,z],[i*6,4.51,z],.059,rust);
    }
  }
  function porch(f,hero,type){
    f.beam(0,4.54,0,29.24,.39,29.18,ash);
    for(let i=0;i<4;i++){
      const r=local(f,0,0,i*half);
      const brickwork=type==='mill'||type==='brick';
      const colour=brickwork?0x975e43:type==='lean'||type==='office'?0x566361:0x787264;
      r.beam(0,4.29,14.07,29.15,.42,.71,colour);
      r.beam(0,4.39,14.43,28.99,.09,.19,truss);
      r.beam(-6.48,4.75,14.62,13,.14,.23,ash);
      for(let x of [-13.88,0,13.88]){
        if(brickwork){
          r.beam(x,2.52,14.17,.77,3.54,.21,colour);
          r.beam(x,3.98,14.21,.94,.33,.32,ash);
          r.beam(x,.93,14.2,.91,.24,.31,0xb1a78f);
          for(let l=0;l<11;l++)r.beam(x,1.21+l*.23,14.28,.78,.024,.026,smoke);
        }else if(type==='round'){
          r.pipe([x,.72,13.88],[x,4.09,13.88],.53,0xb59372,10);
          for(let h of [1.01,3.8])r.pipe([x,h-.12,13.88],[x,h+.12,13.88],.61,ash,10);
        }else if(type==='lean'||type==='office'){
          for(let dx of [-.26,0,.26])r.beam(x+dx,2.39,14.32,.08,3.42,.3,steel);
        }else{
          r.beam(x,3.74,14.13,.91,.39,.61,ash);
          tie(r,[x-.31,3.65,14.35],[x-1.11,4.34,14.38],.117,truss);
          tie(r,[x+.32,3.65,14.41],[x+1.14,4.34,14.41],.113,rust);
        }
      }
      if(i!==0&&(type==='office'||type==='lean')){
        r.beam(8.67,3.81,14.66,9.3,.16,2.48,0x637976,-.23);
        for(let j=0;j<5;j++){
          const x=4.23+j*2.23;
          r.beam(x,3.74-j*.06,14.74,.07,.17,2.61,dark);
          tie(r,[x,4.51,14.21],[x,3.76-j*.06,16.04],.046,truss);
        }
      }
      if(i===2&&type==='mill'){
        r.beam(8.53,3.62,14.52,10.32,.19,1.32,truss);
        r.beam(8.52,3.72,14.49,10.36,1.29,.19,steel,0,iron);r.panel(8.52,3.12,14.6,10.31,1.26,[515,2819,502,64],0xc6b399);
        for(let j=0;j<11;j++)r.beam(4.05+j*.89,3.13,14.62,.21,.23,.09,0xbda552,-.19);
      }
      if(i===2||i===0)brokenAC(r,-11.33,3.05,14.23);
      if(i===1||i===3||hero){
        const x=i===0?-10.7:i===1?10.3:-5.5;
        trailing(r,x,4.78,14.91,range(1.7,4.48),2.64);
        shrubs(r.at(x,4.73,14.31),1.71);
      }
    }
  }
  // An old slab block with its southern shear wall gone. A narrow, deep service
  // core, staggered rooms and broken floor plates replace the old square mass.
  function carcass(f,rows,hero=false,bare=false){
    const rise=hero?3.92:3.64,Y=4.72,topY=Y+rows*rise,depth=hero?23.6:20.9;
    const B=f.beam,stack=local(f,-9.43,-1.7,0,hero?.036:-.024,Y);
    if(!bare){
      stack.beam(0,(Y+topY)*.5,0,7.44,topY-Y,depth-1.6,0x817e70);
      for(let j=0;j<rows;j++){
        const y=Y+j*rise,S=depth*.5-.8;
        stack.panel(0,y,S+.02,7.42,rise,pane(hero?1:3,2,1),0xd9ccb4);
        const rear=local(stack,0,0,pi);
        rear.panel(0,y,S+.02,7.4,rise,pane(1,2,1),0xb8b8b2);
        for(let side of [-1,1]){
          const r=local(stack,0,0,side*half);
          if(side<0||j%3)r.panel(0,y,3.73,depth-1.65,rise,pane(2,5,1),0xdad7c2);
          r.beam(0,y+.32,3.85,.99,rise*.89,.43,smoke);
          r.beam(-2,y+.46,3.84,.27,rise*.92,.28,concrete);
        }
        stack.beam(0,y+.12,S+.28,7.74,.44,.74,concrete);
        if(j%3===0)trailing(stack,2.1,y+.38,S+.68,range(4.3,9.4),2.97);
      }
      for(let i of [-1,1]){
        stack.beam(i*3.35,(Y+topY)*.5,depth*.5-.18,.63,topY-Y,.72,ash);
        stump(stack,i*3.31,topY,depth*.5-.14,range(.84,3.28),.64);
      }
      stack.beam(-2.31,topY+1.46,0,2.87,3.21,depth*.79,ash,-1.21);
      sapling(stack,.59,topY,3,7.31);
      shrubs(stack.at(.48,topY,6.1),2.6);
    }
    const floorN=bare?rows:rows-1;
    const tips=hero?[13.7,13.2,12.9,10.3,12.4,8.4,8.1,4.18,1.22,2.6,.64,-2.33]:null;
    const pitch=hero?[0,-.64,-.2,-2.3,-.48,-1.41,.03,-.21,-1.98,-.31,-.23,-1.87]:null;
    const left=bare?-12.61:-5.98;
    for(let j=0;j<floorN;j++){
      const y=Y+j*rise,fract=j/(floorN-1);
      const end=hero?tips[j]:12.2-fract*range(9,17),drop=hero?pitch[j]:range(-2.82,-.21);
      const z=hero?11.2:10.4,Z=-depth*.5;
      let s=bare?-12.5:-5.98;
      if(j>0){
        const seam=hero?-.27:bare?-6.34:-3.24;
        if(end>seam+2){
          B((left+seam)/2,y-.19,(z+Z)*.5,seam-left,.38,z-Z,ash);
          s=seam;
        }
        ledge(f,s,y,(z+Z)*.5,end-s,z-Z,drop,hero);
        const back=local(f,0,0,pi);
        if(!bare&&j<floorN*.72){
          const len=range(5.41,12.6);
          back.beam(-left-len*.5,y+rise*.47,-Z-.14,len,rise,.29,smoke);
          back.panel(-left-len*.5,y,-Z+.013,len,rise,pane(1,3,1),0xdbccb0);
        }
        if(hero&&j%3===1){
          const t=local(f,s,0,0,Math.atan(drop/(end-s)),y);
          t.beam((end-s)*.4,y+.52,z-.32,(end-s)*.8,1.08,.61,ash,-.71);
          brokenAC(t,.83,y+.42,z+.05);
        }
      }
      for(const x of (bare?[-11.8,-5.51,.44,7.2]:[-5.33,.16,7.8])){
        if(x>end-.24)continue;
        for(const v of [z-.36,-.64,Z+.45]){
          const yl=y+(j>0?drop*Math.max(0,(x-s)/(end-s)):0);
          const cut=j===floorN-1||x>(hero?tips[j+1]:12.2-(fract+.1)*13.2)-.14;
          if(cut){
            if(hero||v>0)stump(f,x,yl,v,range(.7,3.61),.65);
          }else{
            B(x,yl+rise*.48,v,.62,rise+.26,.68,concrete);
            B(x,y+rise-.58,v,.94,.33,.92,smoke);
            if(hero&&v>0)B(x+.09,yl+.7,v+.37,.09,1,.095,rust);
          }
        }
      }
      if(j>0){
        if(!bare||j<3){
          const n=hero?4:2;
          for(let k=0;k<n;k++){
            const t=range(.06,.92),X=s+t*(end-s),yy=y+t*drop;
            if(k===0||k===1)trailing(f,X,yy+.03,z+.31,range(2.94,8.75),range(1.77,3.6));
            shrubs(f.at(X,yy,z-.57),range(1.38,2.89));
          }
        }
        if(j%3===1&&j<8)sapling(f,s+(end-s)*.71,y+drop*.71,z-.44,range(4.44,7.76));
      }
      if((j===0||j===3||j===6)&&end>5){
        const r=local(f,end-.49,0,half);
        r.beam(-3.43,y+.42,0,6.87,1.2,.39,ash,-1.31);
        for(let k=0;k<8;k++)tie(r,[-k*.81,y+.62,0],[-k*.81+.1,y+range(.89,2.14),.17],.035);
      }
      if(hero&&j>=2&&j<=7){
        const q=[end-.31,y+drop-.46,z-.72];
        tie(f,q,[q[0]-.8,q[1]-2.76,z+.39],.092);
        tie(f,[q[0]-.8,q[1]-2.76,z+.39],[q[0]-5.47,q[1]-1.27,z+.21],.078);
      }
    }
    // A fallen roof section lies across the foundations on the first floor.
    const wreck=local(f,6.31,3.4,.11,-.59,8.26);
    wreck.beam(0,8.26,0,11.67,.61,14.29,0xada593);
    for(let k=-2;k<=2;k++)wreck.beam(0,8.61,k*2.7,11.83,.41,.42,smoke);
    scarp(f,8.79,4.75,8.79,10.86,8.21,2.96,32);
    scarp(f,-11.4,.24,10.97,7.31,7.44,1.68,27);
    sapling(f,9.88,4.72,-9.36,12.9);
    for(let k=0;k<4;k++){
      const z=k*3.9-2.6;shrubs(f.at(13.71,4.74,z),3.29);
      trailing(local(f,0,0,half),-z,4.77,14.64,4,3);
    }
    if(hero){
      hangingSign(f,-8.6,8.37,12.37,0);
      fracture(f,-2.1,4.74,11.45,7.16,3.67,false,true);
    }
  }
  // A collapsed brick tenement. On the street side the surviving apartments
  // have slipped into the light well. Iron rails still hang from the balconies.
  function tenement(f,rows,hero=false){
    const rise=3.64,Y=4.72,B=f.beam;
    const tilt=local(f,-7.42,-.33,0,hero?-.068:.046,Y);
    const h=rise*rows;
    tilt.beam(0,Y+h*.5,0,11.66,h,24.78,0x6a4838);
    for(let a=0;a<4;a++){
      const r=local(tilt,0,0,a*half),w=a%2?24.81:11.66,v=(a%2?5.84:12.41);
      for(let j=0;j<rows;j++){
        const y=Y+j*rise;
        r.panel(0,y,v,w,rise,pane(3,a%2?6:3,1),pick(tones));
        if(a===1||a===2){
         const len=w/(a===1?6:3),tx=[7,2816,281,251]
         for(let q=0;q<(a===1?6:3);q++){
          let x=(q+.5)*len-w/2
          if((q+j)%4===0)continue
          let D=q%2===0?1.49:.52
          for(let t of [-1,1])r.beam(x+t*len*.426,y+rise*.5,v+D/2,.27,rise,D+.1,brick,0,tx)
          r.beam(x,y+.51,v+D*.5,len*.81,1.02,D,0x95664b,0,tx)
          r.beam(x,y+1.04,v+D*.5,len*.9,.16,D+.29,ash,0,tx)
          r.beam(x,y+rise-.23,v+D*.5,len*.86,.43,D+.07,brick,0,tx)
          r.beam(x,y+2.25,v+D-.22,.088,2.25,.17,truss,0,iron)
         }
        }
        r.beam(0,y+.17,v+.14,w+.17,.24,.49,0x92745b);
        if(j%2===0&&a<3)trailing(r,w*.32,y+.34,v+.54,range(2.1,7.31),2.8);
        if(a===0||a===3){
          const x=j%2===1?w*.24:-w*.21;
          if(j%3===1)brokenAC(r,x,y+1.62,v+.46);
          else condenser(r,x,y+1.24,v,true);
          const t=local(r,-x*.69,v+.14,0,j%3===1?-.22:-.017,y);
          t.beam(0,y+.27,.89,4.54,.21,1.76,ash);
          t.beam(0,y+.56,1.74,4.59,.52,.14,brick);
          t.beam(0,y+1.41,1.84,4.58,.075,.096,rust,j%2===1?-.34:.03);
          for(let k=0;k<=9;k++){
            const l=k*.49-2.2;
            if(k===j+1)continue;
            tie(t,[l,y+.52,1.74],[l,y+1.41-(j%2===1?.037*k:0),1.84],.039,truss);
          }
          if(j%2===0)shrubs(t.at(-1,y+.34,1.06),1.88);
          trailing(t,1.23,y+.86,1.91,range(2.41,3.78),1.47);
        }
      }
      for(let i=0;i<=3;i++)r.beam(w*(i/3-.5),Y+h*.5,v+.15,.52,h,.41,brick);
    }
    tilt.beam(0,Y+h+.08,0,12.3,.24,25.24,smoke);
    tilt.beam(-3.7,Y+h+1.69,2.2,1.21,3.73,2.09,brick);
    tilt.beam(-3.7,Y+h+3.46,2.2,1.42,.22,2.41,ash);
    sapling(tilt,.47,Y+h+.17,10.4,7.23);
    trailing(tilt,3.14,Y+h+.24,12.92,8.2,4.17);
    const flank=local(f,5.16,-5.79,0,hero?.16:-.12,Y+1.7);
    const H=rise*(rows-1);
    flank.beam(0,Y+H*.5,0,14.28,H,11.87,0x5d4534);
    for(let i=0;i<4;i++){
      const r=local(flank,0,0,i*half),w=i%2?11.88:14.29,v=i%2?7.15:5.95;
      for(let j=0;j<rows-1;j++){
        r.panel(0,Y+rise*j,v,w,rise,pane(3,4,1),pick(tones));
        r.beam(0,Y+rise*j,v+.26,w+.32,.42,.82,ash);
      }
      trailing(r,1.6,Y+H+.09,v+.31,H*.76,3.86);
    }
    for(let j=0;j<rows;j++){
      const y=Y+rise*j;
      const len=j===0?13.46:Math.max(3,13.82-j*2.61),slip=j%2===0?-2.76:-.77;
      if(j>0)ledge(f,-2.41,y,6.52,len,12.76,slip,hero);
      if(j<rows-1){
        B(-1.02,y+1.59,12.42,.61,3.77,.67,brick);
        if(j===0){
          B(7.21,y+1.31,11.62,.59,3.31,.72,concrete);
          fracture(f,3.35,y,12.33,8.62,3.22,true,hero);
        }
      }
      const x=-2.41+len*.81,yy=y+(j===0?0:slip*.81);
      shrubs(f.at(x,yy+.09,12.21),2.78);
      trailing(f,x,yy+.23,13.23,range(1.81,5.57),3.34);
      if(j>0){
        const q=[len-2.48,y+slip,12.92];
        tie(f,q,[q[0]-.97,q[1]-1.97,13.84],.065);
        tie(f,[q[0]-.97,q[1]-1.97,13.84],[-1.3,y-.66,12.8],.05,truss);
      }
    }
    scarp(f,10.41,4.72,8.17,8.43,11.3,3.7,hero?49:22);
    scarp(f,-9.27,.24,11.82,8.32,6.46,1.78,hero?37:16);
    sapling(f,10.72,4.79,11.33,hero?12.62:17.44);
    sapling(f,8.67,4.72,4.32,7.29);
    for(let j=0;j<5;j++){
      const x=6.22+j*1.72;
      shrubs(f.at(x,4.76,13.4),range(1.26,3.36));
      trailing(f,x,4.78,14.68,range(1.77,4.24),1.49);
    }
    stump(f,13.12,4.73,12.41,2,1.24);
    hangingSign(f,-2.4,7.31,14.3,hero?4:6);
  }
  // A glass building rotated as one frame around its collapsed transfer storey.
  function leaning(f,rows,hero=false){
    const y=7.2,H=3.76*rows,top=y+H,w=15.9,d=22.36,tilt=hero?.308:pick([-.21,.17,-.28]);
    const q=local(f,tilt>0?4.8:-4.8,0,0,tilt,y);
    f.beam(0,5.73,0,25.9,1.98,24.73,0x948b7f);
    f.beam(0,6.88,0,24.2,.43,25.2,0xbeb9a9);
    for(let i=0;i<rows;i++){
      const lo=y+3.76*i,v=i>rows-4?Math.max(.5,1-(i-rows+4)*.13):1;
      const W=w*v;
      if(i<rows-2){
        q.beam(0,lo-.18,0,W+.41,.29,d+.42,steel);
        q.beam(-2.87,lo+1.78,-1.47,4.52,3.8,9.81,0x515951);
      }else{
        ledge(q,-W*.5,lo,0,W*range(.53,.87),d,-range(.62,2.1));
      }
      for(let j=0;j<4;j++){
        const r=local(q,0,0,j*half),L=j%2?d:W,F=(j%2?W:d)*.5;
        const tint=pick([0xc3e5e9,0xc0e2e7,0xbacacc,0xaacbcc]);
        for(let k=0;k<3;k++){
          const x=L*(k-1)/3,bad=i<3||i>rows-4||((i===4||i===5||i===11||i===10)&&j===0&&k===1);
          if((bad&&R()<.74)||(!bad&&R()<.13)){
            if(i<rows-1)r.beam(x+L*.13,lo+1.78,F-.31,.37,3.81,.36,ash);
            if(i%2===0){
              r.beam(x,lo+.91,F,L*.32,.24,.31,steel,-1.34);
              trailing(r,x+.14,lo,F+.41,range(1.31,7.47),2.68);
            }
          }else{
            r.panel(x,lo,F,L/3,3.76,pane(0,2,1),tint,range(.8,1.14));
            r.beam(x-L*.165,lo+1.86,F+.14,.12,3.76,.43,0x969b8e);
          }
        }
        if(i%5===1)trailing(r,-L*.23,lo,F+.46,range(3.43,8.61),3.7);
      }
    }
    for(let side of [-1,1]){
      const r=local(q,0,0,side===1?0:pi);
      for(let j=0;j<rows-3;j+=4){
        const x=side*6.79,m=Math.min(4,rows-3-j);
        tie(r,[x,y+3.76*j,d*.51],[x,y+3.76*(j+m),d*.51],.27,steel);
        tie(r,[x,y+3.76*j,d*.51],[-x,y+3.76*(j+m),d*.51],.17,0x8d8376);
      }
    }
    for(let i=0;i<6;i++)stump(q,-3+1.27*i,top-3.85,-8.6,range(3,8.6),.42);
    sapling(f,-9.6,6.92,10.48,10.6);
    scarp(f,-7.72,6.98,9.82,9.46,7,2.47,24);
    for(let x of [-10.2,-6.7,1.3,9.8]){
      shrubs(f.at(x,7.14,12.19),2.53);trailing(f,x,7.16,12.86,5.8,3.42);
    }
  }
  // Polygonal annular hotel. The broken arc opens views through to its core.
  function rotunda(f,rows){
    const n=16,base=4.75,R0=12.4,h=3.52,H=rows*h;
    f.beam(0,base+H*.5,0,6,H,5.8,0x90897b);
    const step=2*pi/n,strip=2*Math.tan(step*.5),start=range(-.55,.55);
    for(let i=0;i<n;i++){
      const r=local(f,0,0,i*step+start),breach=i<4||i===15;
      const count=breach?Math.max(3,rows-2-i%4):rows;
      r.beam(0,base+h*count*.5,8.46,.46,h*count,.56,ash);
      for(let j=0;j<count;j++){
        const y=base+h*j,dist=R0-(j>=rows-2?2.16:0),w=strip*dist;
        const broken=(breach&&(i===1||R()<.56))||R()<.07;
        if(!broken){
          r.panel(0,y,dist-1.42,w-.48,h,pane(0,2,1),0xdda88a);
          r.beam(-w*.5+.29,y+h*.5,dist-1.37,.15,h,.29,smoke);
        }
        const lift=broken?range(-2.47,-.33):0;
        const a=r.at(-w*.5,y,dist),b=r.at(w*.5,y+lift,dist),o=f.at(0,y,0);
        const A=r.at(-w*.5,y-.29,dist),B=r.at(w*.5,y+lift-.29,dist),O=f.at(0,y-.29,0);
        face(a,b,o,o,stone(),ash);face(A,O,B,B,stone(),smoke,.64);face(A,B,b,a,stone(),concrete);
        if(!broken){
          r.beam(0,y+.34,dist-.1,w,.68,.26,concrete,0,stone());
          r.beam(0,y+.87,dist-.022,w,.07,.092,truss,0,iron);
        }else if(j%2)trailing(r,-w*.23,y+.1,dist+.07,range(2,7.41),2.26);
      }
      if(!breach){
        r.beam(0,base+H+.695,10.19,10.25*strip,1.39,.19,ash,0,stone());
        tie(r,[0,base+H-2,10.13],[0,base+H+1.72,10.13],.091,truss);
      }else stump(r,0,base+h*count,8.47,range(.74,4.41),.53);
    }
    sapling(f,-9.38,4.73,10.33,10.29);
    sapling(f,9.75,4.73,9.36,8.32);
    hangingSign(f,-7.36,8,14.3,1);
  }
  function mill(f,chimney){
    const base=4.73;
    for(let s of [-1,1]){
      const r=local(f,0,0,s*half);
      for(let i=-2;i<=2;i++){
        const x=i*5.26;
        if(i!==s){
          r.panel(x,base,12.33,5.27,4.92,pane(3,2,1),0xeabf9f);
          r.beam(x,5.47,12.15,5.27,1.52,.34,brick);
        }else fracture(r,x,base,12.33,5.28,4.61,true,false);
        r.beam(x-2.52,7.29,12.39,.69,5.27,.68,brick);
        r.beam(x,9.58,12.38,5.3,.38,.84,0x966b4d);
        if(i%2===0)trailing(r,x,9.73,12.89,4.62,2.81);
      }
    }
    for(let k=0;k<3;k++){
      const x=-12.69+8.41*k,top=13.87-(k===1?1.14:0),base=9.51;
      for(let j=-2;j<=2;j++){
        const z=6.01*j;
        f.beam(x+4.25,base,z,8.51,.27,.25,truss);
        f.beam(x+4.25,base,z,8.51,.32,.27,rust,top-base);
        f.beam(x+8.44,(top+base)*.5,z,.24,top-base,.29,steel);
        tie(f,[x+3.76,base,z],[x+5.52,base+(top-base)*.6,z],.086,truss);
        tie(f,[x+5.52,base+(top-base)*.6,z],[x+8.46,base,z],.096,rust);
        if(j<2){
          const q=local(f,x,z,0,Math.atan((top-base)/8.5),base);
          for(let l=0;l<5;l++){
            if(R()<(k===1?.71:.23))continue;
            q.beam(.97+1.86*l,base+.14,3,1.83,.12,6,pick([0x776b59,0x725244,0x96644b,0x574b3e]),R()<.24?-.86:.06);
          }
          if(R()<.72)local(f,x+8.51,z+3,half).panel(0,base,0,6.01,top-base,pane(0,3,1),0xafa699);
        }
      }
    }
    for(let i=0;i<2;i++){
      const x=i?9.72:-10.78,z=i?-7.82:-6.24,h=i?chimney*.56:chimney;
      const q=local(f,x,z,0,i?-.19:.023,4.72);
      for(let j=0;j<14;j++){
        const r=local(q,0,0,j*pi/7),D=2.19*Math.tan(pi/14);
        const A=r.at(-D,4.71,2.19),B=r.at(D,4.71,2.19),Z=r.at(.64*D,h,1.4),Q=r.at(-.64*D,h,1.4);
        face(A,B,Z,Q,stone(),j%2?0x9e5942:0xb96e54);
        if(j<10)r.beam(0,h,1.42,D*1.25,range(.38,1.38),.41,brick);
      }
      for(let y=10;y<h;y+=2.72){
        const r=2.26-.84*(y-4.71)/(h-4.71);
        q.pipe([0,y,0],[0,y+.17,0],r,truss,14);
      }
    }
    for(let i=0;i<3;i++){
      const x=-10.64+i*9.43;
      sapling(f,x,4.76,11.31,range(6.26,14.46));
      trailing(f,x,4.78,14.82,3.72,4.21);
    }
  }
  function reclaimed(f){
    for(let i=0;i<3;i++){
      const x=-10.43+i*9.69;
      for(let k of [-12.32,1.26,11.89]){
        stump(f,x,4.69,k,range(.54,5.81),.83);
        shrubs(f.at(x,4.79,k),range(2.46,4.8));
      }
      sapling(f,x,4.73,range(4.5,10.8),range(12.5,19.51));
      sapling(f,x,4.78,range(-10.68,-3.62),range(7,12.6));
    }
    scarp(f,-3.82,4.77,-2.43,19,16,3.66,47);
    const q=local(f,-4.76,-.8,.24,-.39,7.51);
    q.beam(0,7.51,0,14.43,.67,11.28,concrete);
    q.beam(-4.52,8.91,2.22,5.62,2.39,.31,brick);
    for(let side=0;side<4;side++){
      const r=local(f,0,0,side*half);
      for(let j=0;j<7;j++){
        const x=j*4.01-12.31;
        shrubs(r.at(x,4.79,13.61),range(1.48,3.78));
        trailing(r,x,4.86,14.91,range(2.31,4.63),range(2.61,4.24));
      }
    }
  }
  // Survey grid, north to south. Null sites are the six expedition landmarks.
  // Each plan records the structure, surviving levels, front orientation and tenant.
  const lots=[
    [['office',18,1,7],['mill',32,0,1],['round',15,0,5],['bare',5,0,2],['lean',17,3,7],['brick',6,3,3]],
    [['shell',7,1,4],['office',17,0,8],null,['lean',16,0,5],['forest',0,3,1],['mill',25,3,0]],
    [['round',9,1,6],null,['shell',12,0,9],null,['brick',6,3,10],['office',17,3,3]],
    [['mill',32,1,0],['bare',6,1,2],null,['brick',4,3,11],null,['shell',9,3,7]],
    [['brick',5,1,6],['lean',12,1,1],['mill',29,2,0],null,['round',10,3,8],['forest',0,3,4]],
    [['forest',0,2,7],['shell',8,2,3],['office',15,2,5],['brick',4,2,6],['bare',4,2,1],['office',12,3,8]]
  ];
  for(let j=0;j<6;j++)for(let i=0;i<6;i++){
    const lot=lots[j][i];if(!lot)continue;
    const [type,n,side,id]=lot,x=i*56-140,z=j*56-140;
    const focal=Math.abs(x)===28&&Math.abs(z)===28,front=frame(x,z,side*half);
    // Keep details on other lots stable when editing a single scene.
    seed=930779+1733*(6*j+i);detailSeed=seed*3;
    basement(front,28.6,28.6,id);
    porch(front,focal,type);
    (ctx.upperLots??=[]).push({x,z,id,type,n,tenant:stores[id][0]});
    podium=8.4;
    if(x===84&&z===-84){flush(stores[id][0]);podium=0;continue}
    switch(type){
      case 'shell':carcass(front,n,focal);break;
      case 'bare':carcass(front,n,false,true);break;
      case 'mill':mill(front,n);break;
      case 'lean':leaning(front,n,z===-84);break;
      case 'forest':reclaimed(front);break;
      case 'brick':tenement(front,n,focal);break;
      case 'round':rotunda(front,n);break;
      case 'office': {
        const h=tier(x,z,27,26,4.73,1,2,3.54,pick(tones),true,false);
        const w=i%2?17.33:22.64,d=i%2?22.67:19.68;
        const dir=(i+j)%2?1:-1,n1=Math.floor((n-5)*.57);
        const t0=tier(x,z,w,d,h,i===5?2:0,n1,3.98,pick(tones),true,false);
        const X=x+dir*1.98,Z=z-dir*1.61
        const t=tier(X,Z,w*.81,d*.82,t0,0,n-5-n1,3.98,pick(tones),true,false);
        const y=tier(X+dir*1.26,Z,w*.54,d*.62,t,0,3,3.71,pick(tones),true,false);
        top(X+dir*1.26,Z,w*.54,d*.62,y,j%2===0,0);
        blade(x,z,28.6,28.6,side,id%8,7.31);
        break;
      }
    }
    podium=0;flush(stores[id][0]);
  }
}
