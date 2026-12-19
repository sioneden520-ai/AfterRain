// River west, the city's oldest inhabited terrace. Each plot uses its own
// walking geometry, with a second skin for fractured masonry and woodwork.
import {seed,paper,texture,makeNormalMap} from './core.js'

function oldAtlas(){
  const p=paper(2048), r=seed(78341), n=(a,b)=>a+r()*(b-a), one=a=>a[Math.floor(r()*a.length)];
  function rect(c,x,y,w,h){p.fillStyle=c;p.fillRect(x,y,w,h)}
  function path(c,a,fill=true,l=1){
    p.beginPath();for(let i=0;i<a.length;i+=2)p.lineTo(a[i],a[i+1]);
    if(fill){p.fillStyle=c;p.closePath();p.fill()}else{p.strokeStyle=c;p.lineWidth=l;p.stroke()}
  }
  function fade(a,b,x,y,w,h,across=false){
    const g=p.createLinearGradient(x,y,x+(across?w:0),y+(across?0:h));g.addColorStop(0,a);g.addColorStop(1,b);
    rect(g,x,y,w,h)
  }
  function plaster(c){
    rect(c,0,0,512,512);
    for(let i=0;i<30;i++){
      const x=r()*512,y=r()*512,s=n(7,76);
      for(let j=0;j<20;j++){
        rect(one(['#9b8a7539','#55443821','#d1c9a727','#574d4723']),x+n(-s,s),y+n(-s,s),n(3,s),n(4,s))
      }
    }
  }
  function bricks(kind){
    const grey=kind===1;
    rect(grey?'#8f897a':'#aea293',0,0,512,512);
    for(let j=0;j<32;j++)for(let i=-1;i<8;i++){
      let x=i*64+(j%2)*32,y=16*j;
      rect(grey?one(['#616867','#575e5b','#6f726e','#4e5652','#626660']):one(['#8d5943','#9e6650','#744c3c','#86533d','#936354']),x,y,62,14.4);
      fade('#1f161036','#160d0900',x,y,63,7);
      if(r()<.14)rect('#281b1366',x,y,61,14)
    }
    if(kind===1||kind===0)return;
    p.save();p.beginPath();p.rect(0,0,512,512);
    for(let j=0;j<10;j++){
      let x=r()*512,y=r()*512,s=n(6,89);p.moveTo(x+s,y);
      for(let i=0;i<26;i++){let a=i/25*6.283;p.lineTo(x+s*n(.68,1.31)*Math.cos(a),y+s*n(.47,1.14)*Math.sin(a))}
    }
    p.clip('evenodd');plaster(kind===2?'#b8b29d':kind===9?'#9ca5a0':'#b8a481');p.restore()
  }
  function window(x,y,w,h,bars=4){
    rect('#3f382b',x-11,y-13,w+22,h+27);
    rect('#171812',x-5,y-7,w+10,h+12);
    for(let i=0;i<bars;i++)for(let j=0;j<3;j++){
      let ww=w/bars,hh=h/3,u=x+ww*i,v=y+hh*j;
      if(r()<.31)continue;
      let c=one(['#82938c','#7d8988','#41534e','#655f4e','#6b7b76']);
      fade(c,'#222d2a',u,v,ww-5,hh-5);
      if(r()<.59){
        path('#191d19',[u+1,v+hh-5,u+n(.1,.6)*ww,v+n(.2,.6)*hh,u+ww*.62,v+hh*.75,u+ww-6,v+hh*.27,u+ww-4,v+hh-4]);
        path('#b3b4a483',[u+ww*.5,v+hh*.6,u+ww*.19,v+hh*.22,u+ww*.23,v],false,1.6)
      }
    }
    for(let i=1;i<bars;i++)rect('#645341',x+i*w/bars-6,y,6,h);
    rect('#b3a68e',x-18,y+h+6,w+36,9);fade('#22190eb3','#22190e00',x-22,y+h+15,w+44,46)
  }
  function lettering(s,x,y,size,c='#dbc59b'){
    p.fillStyle=c;p.font='bold '+size+'px "SimSun","Microsoft Yahei"';p.textAlign='center';p.textBaseline='middle';p.fillText(s,x,y,453)
  }
  for(let k=0;k<16;k++){
    p.save();p.translate(k%4*512,Math.floor(k/4)*512);p.beginPath();p.rect(0,0,512,512);p.clip();
    if(k<4)bricks(k);
    if(k===4||k===5){
      rect('#252725',0,0,512,512);
      for(let x=0;x<512;x+=32)for(let y=0;y<512;y+=32){
        const c=k===4?one(['#41494b','#505857','#495655','#4b5553']):one(['#814e35','#95543b','#93533c']);
        rect(c,x,y,31,31);fade('#07080685','#a8aba843',x,y,16,30,true);fade('#adb1a252','#181b1a99',x+16,y,15,30,true);
        path('#242727',[x,y+27,x+5,y+31,x+13,y+32,x+19,y+28,x+25,y+27,x+32,y+30],false,2);
      }
    }
    if(k===6||k===7||k===8||k===9){
      bricks(k===6?0:k===7?2:k===8?1:k);
      if(k===6||k===7)window(85,92,342,274,k===6?4:3);
      if(k===8){window(34,56,444,367,6);for(let x=45;x<499;x+=14)rect('#19150fc7',x,74,3,374)}
      if(k===9){window(31,83,275,239,3);rect('#2d2119',349,42,146,470);rect('#605442',354,50,136,450);window(367,63,110,93,2);rect('#1a1814',371,196,104,219)}
      fade('#1a1b159f','#1a1b1500',0,0,512,83)
    }
    if(k===10){
      rect('#574f41',0,0,512,512);
      for(let i=0;i<8;i++){
        let x=64*i;fade('#25170c75','#d5a46939',x,0,60,512,true);rect('#21180f',x,0,4,512);
        for(let l=0;l<26;l++)rect('#2a190d4e',x+r()*63,r()*512,n(1,3),n(10,203))
      }
    }
    if(k===11){
      rect('#636559',0,0,512,512);
      for(let y=0;y<512;y+=16)fade('#93978e','#222723',0,y,512,16);
      for(let i=0;i<210;i++)rect('#72381784',r()*512,r()*512,n(1,15),n(5,37));
      rect('#292b26',0,0,512,113);lettering('临 川 百 货',256,57,62);
      path('#151a18',[0,492,81,397,147,452,249,423,380,466,434,437,512,473,512,512,0,512])
    }
    if(k===12){
      rect('#6b3027',0,0,512,512);rect('#36534d',0,146,512,214);
      for(let k=0;k<6;k++){
        let a=k*80+48;
        p.beginPath();p.ellipse(a,256,39,88,0,0,6.29);p.strokeStyle='#c2a565';p.lineWidth=11;p.stroke();
        path('#bb984f',[a-17,263,a,206,a+17,263,a,301]);
      }
      for(let y of [62,106,389,438])rect('#b5985d',0,y,512,11)
    }
    if(k===13){
      fade('#909b8c','#dbd1ab',0,0,512,512);
      for(let n=0;n<3;n++){
        let pts=[-20,550];for(let x=-10;x<553;x+=7)pts.push(x,218+n*100+57*Math.sin(x*.021+n)+r()*21);
        path(['#7b8b7b','#55675b','#273f36'][n],[...pts,555,560])
      }
      rect('#8d332b',449,42,29,100);lettering('山',463,68,22);lettering('河',463,112,22)
    }
    if(k===14){
      plaster('#bcb7a1');
      rect('#264941',22,110,468,210);p.strokeStyle='#726147';p.lineWidth=10;p.strokeRect(17,105,478,220);
      lettering('毕业快乐',256,176,53,'#bcc2a6');lettering('二〇二六 · 夏',256,263,27,'#c7c9b2');rect('#686c5e',0,402,512,110)
    }
    if(k===15){
      plaster('#988c78');p.translate(256,256);
      for(let i=0;i<60;i++){
        p.rotate(Math.PI/30);rect('#292417',-3,-232,6,i%5===0?37:11)
      }
      for(let i=1;i<=12;i++)lettering(i+'',157*Math.sin(i*Math.PI/6),-157*Math.cos(i*Math.PI/6),38,'#292523');
      path('#242218',[-14,12,100,-18,0,-12,-68,-171,-9,-11]);p.translate(-256,-256)
    }
    // Rust wash, plaster delamination and deposits left by pooling water.
    for(let i=0;i<96;i++){
      let x=r()*512;fade('#2e281991','#16120900',x,n(-12,23),n(1,8),n(66,462))
    }
    for(let j=0;j<13;j++){
      let x=r()*512,y=r()*512;
      for(let i=0;i<14;i++){let u=x+n(-20,17),v=y+n(-6,16);path('#18130d93',[x,y,u,v],false,n(.8,2.1));x=u;y=v}
    }
    for(let j=0;j<93;j++){
      let x=r()*512,y=r()**3*512;
      for(let i=0;i<31;i++){
        rect(one(['#1c2b13a3','#38422590','#63693d81','#1a281581','#27191169']),x+n(-9,9),y+n(-12,12),n(1,13),n(1,9));
        x+=n(-3,4);y+=n(-1,4)
      }
    }
    p.restore()
  }
  const a=p.getImageData(0,0,2048,2048),d=a.data;
  for(let i=0;i<d.length;i+=4){let u=n(-16,16);d[i]+=u;d[i+1]+=u;d[i+2]+=u}
  p.putImageData(a,0,0);return {map:texture(p,4),norm:makeNormalMap(p,1.8,1024)}
}

export function oldtown(ctx){
  const {T,scene,mat,sign,wild}=ctx, F=.16, r=seed(4726), R=(a,b)=>a+r()*(b-a),pick=a=>a[Math.floor(r()*a.length)],pi=Math.PI,half=pi/2,both=[-1,1];
  const grey=mat(0x85837a,'concrete'), plaster=mat(0xb9b098,'concrete'),ash=mat(0x716c5e,'concrete'),iron=mat(0x76513b,'rust'),char=mat(0x342f28,'wood'),tile=mat(0x475356,'concrete'),oak=mat(0x775541,'wood'),red=mat(0x873727,'wood'),gold=mat(0xbe9d57,'rust');
  const oa=oldAtlas();
  const uOldPbr={value:ctx.noise},uOldPbrN={value:ctx.noise},uHasOldPbr={value:0};
  if(ctx.assets)ctx.assets.loadPBR('ashlar_stone',tex=>{
    if(tex.mapTinted){uOldPbr.value=tex.mapTinted;uHasOldPbr.value=1;}
    if(tex.normalMap)uOldPbrN.value=tex.normalMap;
  });
  const skin=new T.MeshStandardMaterial({map:oa.map,normalMap:oa.norm,normalScale:new T.Vector2(.82,.82),side:T.DoubleSide,roughness:.88,vertexColors:true,envMapIntensity:1.30});
  skin.customProgramCacheKey=()=>'oldtownPBR2K';
  skin.onBeforeCompile=sh=>{
    sh.uniforms.westNoise={value:ctx.noise};
    sh.uniforms.uOldPbr=uOldPbr;sh.uniforms.uOldPbrN=uOldPbrN;sh.uniforms.uHasOldPbr=uHasOldPbr;
    sh.vertexShader='varying vec3 westPos;attribute vec2 cell;varying vec2 tileCorner;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwestPos=(modelMatrix*vec4(position,1.)).xyz;tileCorner=cell;');
    sh.fragmentShader='varying vec3 westPos;varying vec2 tileCorner;uniform sampler2D westNoise;uniform sampler2D uOldPbr;uniform sampler2D uOldPbrN;uniform float uHasOldPbr;\n'+sh.fragmentShader.replace('#include <map_fragment>',[
      'vec2 uOld=(fract(vMapUv)*.992+.004+tileCorner)*.25;',
      'vec2 ddxx=dFdx(vMapUv)*.248;vec2 ddyy=dFdy(vMapUv)*.248;',
      'vec4 surfaceOld=textureGrad(map,uOld,ddxx,ddyy);',
      'vec2 lineOld=vec2(westPos.x+westPos.z*.862,westPos.y+westPos.z*.111-westPos.x*.089);',
      'vec4 ageOld=texture2D(westNoise,lineOld*vec2(.17,.064));',
      'vec4 rainOld=texture2D(westNoise,lineOld*vec2(.53,.027));',
      'float shadeOld=clamp(1.46-ageOld.r*.56-rainOld.g*.32+ageOld.b*.26-.34*smoothstep(-1.,1.,1.-westPos.y),.28,1.4);',
      'float mossOld=smoothstep(.57,.74,ageOld.r*.36+ageOld.g*.36+rainOld.b*.28);',
      'float lumaOld=dot(surfaceOld.rgb,vec3(.299,.587,.114));',
      'float wetOld=clamp(smoothstep(-.4,.4,1.-westPos.y)*.5+smoothstep(.55,.84,rainOld.g)*.45,0.,1.)*(1.-mossOld);',
      'vec3 baseOld=surfaceOld.rgb;',
      'if(uHasOldPbr>.5&&length(vViewPosition)<38.){vec3 o2k=texture2D(uOldPbr,lineOld*.26).rgb;baseOld*=mix(vec3(1.),o2k*1.08,.64*smoothstep(38.,14.,length(vViewPosition)));}',
      'diffuseColor.rgb*=mix(baseOld,vec3(.039,.057,.024)*(.57+rainOld.b),mossOld*.76)*shadeOld;'
    ].join('\n')).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+mossOld*.16-wetOld*.32-(lumaOld-.5)*.12,.24,.98);').replace('#include <normal_fragment_maps>',[
      '#ifdef USE_NORMALMAP_TANGENTSPACE',
      'vec3 oMapN=textureGrad(normalMap,uOld,ddxx,ddyy).xyz*2.-1.;',
      'oMapN.xy*=normalScale;',
      'if(uHasOldPbr>.5&&length(vViewPosition)<24.){vec3 o2n=texture2D(uOldPbrN,lineOld*.26).xyz*2.-1.;oMapN.xy+=o2n.xy*.52*smoothstep(24.,6.,length(vViewPosition));}',
      'normal=normalize(tbn*oMapN);',
      '#endif',
      'float oldFade=smoothstep(34.,5.,length(vViewPosition));',
      'normal=normalize(normal+mat3(viewMatrix)*vec3(ageOld.b-.5,rainOld.b-.5,ageOld.a-.5)*.11*oldFade);'
    ].join('\n'));
  }
  let X,Z,rot,s,c,P,U,I,C,K;
  function start(x,z,a=0){X=x;Z=z;rot=a;s=Math.sin(a);c=Math.cos(a);P=[];U=[];I=[];C=[];K=[]}
  function finish(){
    if(!P.length)return;
    const g=new T.BufferGeometry();
    for(let [key,arr,n] of [['position',P,3],['uv',U,2],['color',C,3],['cell',K,2]])g.setAttribute(key,new T.Float32BufferAttribute(arr,n));
    g.setIndex(I);g.computeVertexNormals();
    let m=new T.Mesh(g,skin);m.position.set(X,F,Z);m.rotation.y=rot;m.castShadow=true;m.receiveShadow=true;m.updateMatrix();m.matrixAutoUpdate=false;scene.add(m)
  }
  const xx=(x,z)=>X+c*x+s*z, zz=(x,z)=>Z+c*z-s*x;
  function B(x,y,z,w,h,d,m,a=0,b=0,t=0){ctx.box(xx(x,z),y+F,zz(x,z),w,h,d,m,rot+a,b,t)}
  function A(x,y,z,u,v,t,w,m,n=6,w2=w){ctx.rod(xx(x,z),y+F,zz(x,z),xx(u,t),v+F,zz(u,t),w,m,n,w2)}
  function H(x,z,w,d,h,a=0,y=0){ctx.block(xx(x,z),zz(x,z),w,d,y+F,y+F+h,rot+a)}
  function solid(x,z,w,h,d,m,a=0){B(x,h/2,z,w,h,d,m,a);H(x,z,w,d,h,a)}
  function V(x,y,z,l,w=1.27,a=0){wild.vine(xx(x,z),y+F,zz(x,z),l,w,a+rot)}
  function tree(x,z,h,y=0){wild.tree(xx(x,z),zz(x,z),h,y+F)}
  function bush(x,z,size,y=0){wild.bush(xx(x,z),zz(x,z),size,y+F)}
  function Q(p,q,u,v,k,repeat=1,rows=1,br=1,shade=.85){
    const i=P.length/3;
    P.push(...p,...q,...u,...v);U.push(0,0,repeat,0,repeat,rows,0,rows);I.push(i,i+1,i+2,i,i+2,i+3);
    for(let j=0;j<4;j++){
      const l=j<2?br*shade:br;C.push(l,l,l);K.push(k%4,3-Math.floor(k/4))
    }
  }
  function panel(x,y,z,w,h,k,a=0,u=1,v=1,br=1){
    const dx=Math.cos(a)*w/2,dz=-Math.sin(a)*w/2;
    Q([x-dx,y,z-dz],[x+dx,y,z+dz],[x+dx,y+h,z+dz],[x-dx,y+h,z-dz],k,u,v,br)
  }
  function wall(x,z,w,d,h,k,a=0,y=0,hit=true){
    const rows=Math.max(1,Math.round(h/3.2)),len=k>=6?3.48:3.1;
    for(let i=0;i<4;i++){
      const b=a+half*i,span=i%2?d:w,e=i%2?w:d;
      panel(x+Math.sin(b)*e/2,y,z+Math.cos(b)*e/2,span,h,k,b,Math.max(1,Math.round(span/len)),rows,R(.77,1.1))
    }
    if(w>5&&h>3&&d>2){
     const n=Math.max(2,Math.round(w/3.5))
     const trim=(u,b,v,W,H,D,m)=>B(x+u*Math.cos(a)+v*Math.sin(a),y+b,z+v*Math.cos(a)-u*Math.sin(a),W,H,D,m,a)
     for(let q of [-1,1]){
      for(let j=0;j<=n;j++){
       let u=w*(j/n-.5)
       trim(u,h*.5,q*(d*.5+.106),.281,h,.36,k%2?char:grey)
       if(j<n&&j%3===0)for(let l=0;l<rows;l++){
        let unit=h/rows,b=l*unit,v=d*.5+.18,W=w/n-.25
        trim(u+w/n*.5,b+unit*.29,q*(v+.273),W,.18,1.121,ash)
        trim(u+w/n*.5,b+unit*.89,q*(v+.31),W,.201,1.262,tile)
        for(let side of [-1,1])trim(u+w/n*.5+side*(W*.5-.096),b+unit*.59,q*(v+.317),.174,unit*.62,1.03,oak)
       }
      }
      for(let j=1;j<rows;j++)trim(0,j*h/rows,q*(d*.5+.18),w+.24,.29,.51,ash)
     }
    }
    B(x,y+h-.09,z,w+.14,.21,d+.14,ash,a);
    if(hit)H(x,z,w,d,h,a,y)
  }
  function debris(x,z,rad,n=14){
    for(let j=0;j<n;j++){
      const a=R(-pi,pi),t=r()**.57,dx=x+Math.sin(a)*t*rad,dz=z+Math.cos(a)*t*rad;
      const sz=R(.42,1.04)*(1.14-.75*t)*Math.min(rad,2);
      B(dx,sz*.28*(1-t),dz,sz,R(.21,.57)*sz,sz*R(.31,.91),pick([ash,oak,grey,plaster,iron,tile]),R(-pi,pi),R(-.68,.64),R(-.42,.73))
    }
    if(rad>1.3)H(x,z,rad*.93,rad*.98,.63);
    bush(x+.34,z,.87)
  }
  function ruin(x,z,length,height,a=0,kind=1,thick=.54){
    const n=Math.ceil(length/1.82),w=length/n,cx=Math.cos(a),sz=-Math.sin(a),flip=pick(both);
    let bump=r();
    for(let i=0;i<n;i++){
      let t=(i+.5)/n,u=x+cx*(t-.5)*length,v=z+sz*(t-.5)*length;
      let h=Math.max(.31,Math.round(height*(.16+.65*(flip>0?t:1-t)+.19*Math.sin(i*1.14+bump*5)+R(-.11,.15))/.18)*.18);
      wall(u,v,w-.008,thick,h,kind,a);
      B(u+cx*w*R(-.22,.22),h+.065,v+sz*w*R(-.22,.22),w*R(.35,.91),.16,thick*.92,pick([grey,ash,oak]),a,0,R(-.1,.12));
      if(h>1.8&&r()<.21)V(u-sz*thick*.55,h+.14,v+cx*thick*.55,h*.94,.81,a)
    }
  }
  function roof(x,z,y,w,d,h,k=4,turn=false,damage=.27,sweep=.28){
    const n=Math.max(6,Math.ceil(w/2.0)),step=w/n;
    const at=(u,v,t)=>turn?[x+t,y+v,z-u]:[x+u,y+v,z+t];
    const up=(u)=>sweep*.48*Math.pow(Math.abs(2*u/w),3);
    const minE=w<9?.82:.24;
    for(let i=0;i<n;i++){
      const l=i*step-w/2,b=l+step,L=up(l),Rr=up(b);
      for(let f of both){
        let e=d*f/2,bad=r()<damage;
        let e1=e*(bad?R(minE,.92):1),e2=e*(bad?R(minE,.92):1),pt=(u,v,a)=>at(u,v+h*(1-a/e),a);
        let edge1=pt(l,L,e1),edge2=pt(b,Rr,e2);
        Q(edge1,edge2,at(b,h+Rr,0),at(l,h+L,0),k,step/2.4,d/5,.91);
        const drop=p=>[p[0],p[1]-.21,p[2]];
        Q(drop(edge1),drop(edge2),edge2,edge1,k,step/2.4,.18,.76);
        // Exposed timber eaves rafters (chuanzi) and purlins under the overhang.
        if(bad||i===0||i===n-1)A(...at(l,L-.08,e),...at(l,h+L-.08,0),.092,oak);
        for(let sub=0;sub<2;sub++){
          const uu=l+(sub+.35)*step*.5,uuUp=up(uu),rrE=e*(bad?.55:1.03);
          A(...pt(uu,uuUp-.12,rrE),...pt(uu,uuUp-.12,e*.32),.052,char,5);
        }
        if(!bad)A(...pt(l,L-.18,e*.82),...pt(b,Rr-.18,e*.82),.068,oak,6);
        // Hip/gable bargeboards (chuiji) on end slopes.
        if(i===0)A(...pt(l,L+.1,e1),...at(l,h+L+.12,0),.125,tile,6);
        if(i===n-1)A(...pt(b,Rr+.1,e2),...at(b,h+Rr+.12,0),.125,tile,6);
        // Decorative wooden bracket clusters (dougong) on high-sweep ceremonial roofs.
        if(sweep>.55&&i>0&&i<n){
          const bp=pt(l,L-.32,e*.68);
          B(bp[0],bp[1],bp[2],turn?.36:.44,.16,turn?.44:.36,red);
          B(bp[0],bp[1]+.14,bp[2],turn?.54:.64,.14,turn?.64:.54,gold);
        }
      }
      if(sweep>.4){
        A(...at(l,h+.12+L,0),...at(b,h+.12+Rr,0),.21,tile);
        A(...at(l,h+.28+L,0),...at(b,h+.28+Rr,0),.09,ash,6);
      }
    }
    if(sweep<=.4){
      A(...at(-w*.5,h+.14,0),...at(w*.5,h+.14,0),.2,tile);
      A(...at(-w*.5,h+.28,0),...at(w*.5,h+.28,0),.085,ash,6);
    }
    // Ornamental upturned ridge finials (chiwen) seated squarely at both ends of the main ridge.
    for(let s of both){
      const endU=s*w*.485,endY=h+up(endU)+.14;
      const fp=at(endU,endY,0);
      ctx.chamfer(xx(fp[0],fp[2]),fp[1]+F+.22,zz(fp[0],fp[2]),turn?.28:.42,.44,turn?.42:.28,tile,rot,0,s*-.08,.05);
      ctx.chamfer(xx(fp[0],fp[2]),fp[1]+F+.42,zz(fp[0],fp[2]),turn?.20:.28,.22,turn?.28:.20,ash,rot,0,s*-.10,.035);
    }
  }
  function tank(x,z,y,sz=1.51){
    for(let i of both)for(let f of both)B(x+i*sz*.6,y+.69,z+f*sz*.6,.19,1.39,.19,iron);
    A(x,y+1.27,z,x,y+1.27+sz*1.77,z,sz,grey,14);
    for(let t of [0,.9,1.73])A(x,y+1.25+t*sz,z,x,y+1.35+t*sz,z,sz+.07,iron,14);
    A(x+sz,y-.61,z,x+sz,y+1.66,z,.079,iron);
    A(x,y+1.33+sz*1.77,z,x,y+1.33+sz*2.08,z,sz+.1,tile,14,.62);
    V(x,y+1.4+sz*1.77,z+sz+.1,sz*1.8)
  }


  const paperWhite=mat(0xcfc39c,'concrete'),jade=mat(0x677f74,'concrete'),lamp=mat(0x839593,'rust');
  function table(x,z,w=1.35,d=.65,h=.75,m=oak){
    B(x,h-.046,z,w,.092,d,m);
    for(let i of both)B(x+i*(w*.5-.076),h*.46,z,.082,h*.92,d*.82,char);
    H(x,z,w,d,h)
  }
  function book(x,y,z,a=0){
    B(x,y+.027,z,.24,.055,.32,paperWhite,a);
    B(x,y+.057,z,.256,.013,.331,pick([jade,red,tile]),a)
  }
  function chair(x,z,a=0){
    const c=Math.cos(a),s=Math.sin(a);
    B(x,.39,z,.44,.084,.44,oak,a);
    for(let i of both)B(x+i*.174*c,.188,z-i*.174*s,.057,.376,.39,iron,a);
    B(x+.2*s,.62,z+.2*c,.41,.42,.054,oak,a,-.125);H(x,z,.44,.46,.86,a)
  }
  function crock(x,y,z,s=.19){
    A(x,y,z,x,y+s*1.36,z,s*.73,jade,10,s);
    A(x,y+s*1.36,z,x,y+s*1.8,z,s,jade,10,s*.54);
    A(x,y+s*1.8,z,x,y+s*1.89,z,s*.6,char,10)
  }
  function home(x,z,type){
    if(type===0){
      B(x,.27,z,2.1,.54,1.48,char);
      B(x,.59,z,2.04,.14,1.39,jade);
      B(x-.72,.74,z,.44,.16,.9,paperWhite,.135);
      B(x-1.04,.61,z,.073,1.11,1.56,oak);H(x,z,2.14,1.52,1.14);
      solid(x+1.53,z-.35,.67,.67,.61,oak);book(x+1.5,.67,z-.37,.28);
      B(x+.48,.695,z,.92,.097,1.42,ash,.026)
    }else if(type===1){
      table(x,z,1.83,.92);chair(x-.48,z+.83,-.18);book(x-.43,.75,z+.12,.2);crock(x+.56,.75,z-.07);
      A(x+.1,.75,z+.15,x+.1,.84,z+.15,.073,plaster,10,.126)
    }else{
      solid(x,z,2,.81,.82,tile);
      for(let f of both){
        B(x+f*.92,1.32,z,.082,1.16,.83,oak);
        B(x,1.32+f*.61,z,1.92,.1,.76,oak)
      }
      B(x,1.43,z,1.87,.079,.76,oak);
      crock(x+.49,.81,z,.26);crock(x-.33,1.47,z,.163);crock(x-.64,1.47,z,.134);book(x+.65,1.47,z)
    }
  }
  function school(){
    B(0,.021,-10.3,30,.056,10.48,grey);
    wall(0,-15.08,30,.49,3.54,2);
    panel(-8,.45,-14.8,7.88,2.79,14);
    for(let x of [-14.74,-2.61,4.14,14.74])wall(x,-10.64,.42,8.85,3.6,7);
    for(let x of [-12.01,-4.39,.69,9.44]){
      let w=x<0?3.13:3.58;wall(x,-6.49,w,.35,1.28,2);
      B(x,2.86,-6.49,w,.24,.38,grey);
      B(x-w/2,1.79,-6.49,.21,3.58,.44,grey)
    }
    for(let x of [-14.6,-10.42,-5.62,-2.61,1.93,6.51,11.31,14.45])solid(x,-6.45,.31,3.58,.55,plaster);
    let st=[[-8,-9],[-11.12,-9],[-11.12,-11.2],[-8,-11.2],[-5.29,-11.2],[-5.29,-9]];
    for(let [x,z] of st){
      table(x,z,1.32,.68);if(z<-10||x!==-8)chair(x+R(-.12,.32),z+.53,R(-.21,.32));
      if(z!==-9||x!==-8)book(x-.16,.75,z,R(-.43,.22))
    }
    B(-8.66,.077,-10.04,.51,.035,.29,paperWhite,.46);
    table(-9.67,-13.78,1.88,.72,.92);book(-9.56,.92,-13.78);crock(-10.31,.92,-13.72,.126);
    for(let i=0;i<5;i++)B(-7.74+i*.11,.93,-13.88,.074,.026,.032,paperWhite,i*1.91);
    for(let x of [6.24,7.63,9.02,10.41,11.8]){
      solid(x,-14.09,1.31,2.18,.74,jade);
      for(let i=0;i<3;i++)B(x,1.86+i*.068,-13.708,.56,.028,.023,char);
      B(x+.43,.97,-13.68,.041,.19,.079,iron)
    }
    debris(12.37,-9.41,2.92,20);
    for(let i=0;i<3;i++){
      const y=3.56+i*3.34,l=-14.82,rgt=[13.72,7.23,1.91][i],w=rgt-l,m=(rgt+l)*.5;
      wall(m,-11.68,w,7.06,3.34,7,0,y);
      panel(m,y,-8.126,w,3.34,9,0,Math.round(w/4.28));
      B(m,y,-9.95,w+.41,.29,10.7,grey);
      for(let j=0;j<w-1;j+=4.24){
        let x=l+j+.23;
        if(j<w-4)B(x,y+1.69,-5.14,.34,3.44,.34,plaster);
        let d=Math.min(4.23,w-j);
        if(r()<.74){
          B(x+d*.5,y+.59,-5.14,d,.82,.16,jade);
          B(x+d*.5,y+1.03,-5.14,d,.11,.21,grey)
        }
        if(r()<.56)V(x,y+1.24,-4.87,R(2.14,5.8),R(.8,2.64))
      }
      B(m,y+3.33,-10,w+.54,.31,10.63,ash);
      B(rgt+.91,y-.67,-9.18,3.03,.22,6.22,grey,.1,.16,-.49);
      for(let j=0;j<6;j++)A(rgt,y+3.31,-5-j,rgt+R(.27,2.37),y+R(2.04,3.58),-5-j,.036,iron)
    }
    wall(-9.55,-8.71,5.06,5.83,4.87,2,0,13.69);
    panel(-9.55,14.05,-5.762,3.93,3.93,15);
    B(-9.55,18.64,-8.71,5.6,.33,6.36,grey);
    B(-9,6.61,-4.62,8.68,.99,.24,sign('临 川 市 老 城 中 学',8.68,.99,'#394e4c','#d9ce9d'));
    tank(-3.33,-12.1,13.78,1.13);
    for(let z of [1.71,9.65]){
      let x=11.77,a=z<5?.07:.44;
      solid(x,z,.18,2.98,.18,iron);
      A(x,2.11,z,x-.94,3.36,z,.085,iron);
      B(x-.94,3.46,z,.11,1.22,1.83,plaster,a);
      B(x-1,3.55,z,.03,.53,.77,jade,a);
      for(let j=0;j<10;j++){
        let at=t=>[x-1.3+.247*Math.cos(t*pi/5),3.05,z+.247*Math.sin(t*pi/5)];
        A(...at(j),...at(j+1),.023,iron)
      }
    }
    for(let z of [-1.57,13.23])B(4,.011,z,18,.024,.088,plaster);
    for(let x of [-4.94,13])B(x,.011,5.83,.088,.024,14.78,plaster);
    for(let f of both){
      ruin(9.71*f,15.17,11.8,2.21,0,0);
      solid(3.84*f,15.18,.92,3.31,.95,0x76513b);
      B(3.84*f,3.36,15.18,1.14,.17,1.17,grey)
    }
    tree(-12.4,6.87,13.01);debris(-10.74,9.18,2.43);bush(-13.74,7.31,1.91);
    B(-9.81,.49,5.1,3.27,.17,.57,oak);for(let x of [-10.99,-8.56])solid(x,5.1,.31,.44,.56,ash);
    H(-9.81,5.1,3.27,.57,.53)
  }


  function opera(){
    // The fly loft has fallen through, leaving a roof fragment over the backcloth.
    B(-.41,.03,-9.41,29.52,.083,11.31,ash);
    wall(-3.85,-14.86,21.22,.55,7.63,1);
    panel(0,1.14,-14.56,11.76,5.97,13);
    for(let i of both){
      wall(i*6.5,-11.63,.37,6.45,6.74,10);
      B(i*6.45,3.54,-8.37,.47,7.13,.54,red);
      B(i*6.31,3.74,-14.52,.54,7.48,.67,red)
    }
    for(let i=0;i<11;i++)B(-5.41+1.09*i,.096,-9.28,1.08,.087,10.43,i%3?oak:char);
    for(let i of both)for(let f of [-4.71,-8.18]){
      const x=7.65*i;
      A(x,0,f,x,7.61,f,.32,red,12,.26);H(x,f,.63,.63,7.61);
      for(let j=0;j<3;j++)B(x,6.88+.291*j,f,1.28+.47*j,.27,1.28+.47*j,j===1?gold:red,0);
      A(x,0,f,x,.67,f,.49,grey,10,.39);
      A(x,5.6,f,x-i*1.95,7.41,f,.126,oak,7)
    }
    B(0,7.27,-4.75,16.91,1.1,.42,char);panel(0,6.89,-4.522,16.7,.76,12,0,9);
    B(-.51,7.83,-4.38,4.76,1.12,.28,sign('水 月 台',4.76,1.12,'#40281f','#d4af69'),0,0,-.071);
    roof(0,-9.71,7.94,19.93,11.14,3.3,4,false,.41,1.16);
    for(let j=0;j<6;j++){
      let x=-5.84+j*2.23;A(x,7.75,-14.57,x,7.75,-4.47,.17,oak);
      if(j%2)V(x,7.97,-4.31,R(1.11,4.18),1.6)
    }
    // A mirror in the dressing room, rows of brass pegs and pigment pots.
    wall(-11.04,-11.71,5.68,.37,3.81,10);
    table(-11,-11,2.52,.84,.85);
    B(-11,1.53,-11.44,1.66,1.55,.14,oak);
    B(-11,1.58,-11.351,1.42,1.24,.05,lamp);
    A(-11.67,1.98,-11.28,-10.73,1.23,-11.28,.014,char);
    A(-11.21,1.59,-11.28,-11.14,2.21,-11.28,.017,char);
    for(let x of [-11.9,-10.11]){
      for(let i=0;i<4;i++)A(x,1.01+i*.38,-11.36,x,1.01+i*.38,-11.26,.049,gold,7);
      crock(x,.85,-11.18,.13)
    }
    chair(-12.27,-9.85,.61);
    for(let j=0;j<5;j++)A(-8.14-j*.38,1.72,-11.56,-8.14-j*.38,1.72,-11.34,.04,gold);
    roof(-11.36,-10.27,3.79,7.72,7.34,1.48,4,false,.58);
    ruin(11.57,-14.86,8,6.41,0,1);debris(11.45,-11.31,3.79,27);
    B(11.8,1.83,-11.16,4.2,.23,7.55,char,.48,.52,-.17);
    for(let f of both){
      ruin(14.86*f,.65,19.3,f<0?6.18:3.51,half,1);
      const n=f<0?6:3;
      for(let j=0;j<n;j++){
        let z=-3.3+j*2.41;
        A(11.81*f,0,z,11.81*f,4.93,z,.181,red);H(11.81*f,z,.41,.41,4.93);
        A(11.81*f,4.82,z,14.62*f,4.82,z,.16,char);
        if(j%2===0)V(11.62*f,4.94,z,R(2.1,4.8),1.21,-f*half)
      }
      roof(13.16*f,-4.48+n*1.21,4.98,n*2.41,4.6,1.2,4,true,.38,.38);
      for(let j=0;j<6;j++){
        let x=f*(j===0||j===1?6.6:5.48),z=-.61+j*2.11;
        if(f===1&&j===3){debris(7.21,z,2.18);continue}
        let a=R(-.12,.12),w=R(3.21,5.13);
        B(x,.46,z,w,.135,.55,oak,a);
        B(x+.23*Math.sin(a),.73,z+.23,w,.48,.089,red,a,-.21);
        for(let l of both)B(x+l*w*.38,.21,z-l*w*.38*Math.sin(a),.11,.42,.52,char);
        H(x,z,w,.59,.94,a)
      }
      wall(11.52*f,13.43,7.18,.6,3.82,1);
      wall(5.68*f,13.43,3.94,.76,5.42,1);
      // Stone plinths, brick corner pilasters, and chamfered coping caps on the gateway walls.
      ctx.chamfer(xx(11.52*f,13.43),.24+F,zz(11.52*f,13.43),7.36,.48,.82,ash,rot,0,0,.05);
      ctx.chamfer(xx(11.52*f,13.43),3.86+F,zz(11.52*f,13.43),7.42,.24,.88,grey,rot,0,0,.05);
      ctx.chamfer(xx(5.68*f,13.43),.28+F,zz(5.68*f,13.43),4.14,.56,1.0,ash,rot,0,0,.06);
      ctx.chamfer(xx(5.68*f,13.43),5.46+F,zz(5.68*f,13.43),4.22,.28,1.06,grey,rot,0,0,.06);
      for(let px of [7.68*f,14.96*f]){
        ctx.chamfer(xx(px,13.43),1.92+F,zz(px,13.43),.54,3.84,.88,grey,rot,0,0,.05);
        ctx.chamfer(xx(px,13.43),3.96+F,zz(px,13.43),.68,.22,1.02,ash,rot,0,0,.04);
      }
      // Carved drum stone base, lacquered column, stepped dougong capital and spandrel bracket.
      A(3.8*f,0,13.98,3.8*f,.52,13.98,.48,ash,12,.38);
      A(3.8*f,.5,13.98,3.8*f,.66,13.98,.38,grey,12,.33);
      A(3.8*f,.64,13.98,3.8*f,5.67,13.98,.32,red,12,.29);H(3.8*f,13.98,.69,.69,5.67);
      for(let st=0;st<3;st++)ctx.chamfer(xx(3.8*f,13.98),5.12+st*.2+F,zz(3.8*f,13.98),.72+st*.3,.18,.78+st*.26,st===1?gold:red,rot,0,0,.03);
      ctx.wedge(xx(3.12*f,13.98),4.55+F,zz(3.12*f,13.98),.18,.72,.82,gold,rot+(f>0?-half:half));
      V(3.47*f,5.43,14.32,4.57,1.36);
      roof(11.66*f,13.44,3.83,7.94,3.88,1.17,4,false,.4,.58)
    }
    B(0,5.26,13.43,15.92,.76,.76,red);
    panel(0,4.97,13.832,15.88,.53,12,0,10);
    roof(0,13.16,5.69,16.28,4.82,2.3,4,false,.22,1.21);
    ctx.chamfer(xx(.16,13.93),5.08+F,zz(.16,13.93),6.36,1.48,.22,char,rot,0,.043,.04);
    B(.16,5.08,13.98,6.12,1.28,.17,sign('临 川 戏 院',6.12,1.28,'#462c1f','#ceb276'),0,0,.043);
    tree(10.49,8.29,11.15);debris(-10.2,11,2.08)
  }
  function pagoda(){
    // Octagonal bell tower torn open towards the old theatre.
    const facet=pi/4;
    for(let tier=0;tier<7;tier++){
      let y=tier*5.06,radius=6.01-tier*.446,web=2*radius*Math.tan(pi/8);
      for(let j=0;j<8;j++){
        let a=j*facet,sa=Math.sin(a),ca=Math.cos(a),u=radius*sa,v=radius*ca;
        if((tier===0&&(j===0||j===4))||(tier===6&&j<5)||(tier===5&&j===2))continue;
        let h=tier===6?R(1.53,6.4):5.06;
        wall(u,v,web+.13,.59,h,tier<1?1:tier%2?2:0,a,y);
        if(h>4.1)panel(u+.307*sa,y+1.06,v+.307*ca,web*.47,2.24,8,a);
        B(u+ca*web*.5,y+h*.5,v-sa*web*.5,.34,h,.69,red,a);
        if(tier===6){
          A(u,y+h,v,u+R(-1.3,1.9),y+h+R(1.51,4.48),v+R(-1.3,1.4),.15,iron);
          continue
        }
        let outer=radius+1.77,outerw=outer*Math.tan(pi/8),pt=(rad,span,h)=>[rad*sa+span*ca,y+h,rad*ca-span*sa];
        if(!(r()<.21&&tier>0)){
          const t=pt(outer,-outerw,3.91),b=pt(outer,outerw,3.91);
          Q(t,b,pt(radius,web*.5,5.13),pt(radius,-web*.5,5.13),4,2,1);
          A(...t,...b,.115,tile);A(...b,...pt(radius,web*.5,5.13),.177,tile);
          A(...b,...pt(outer+.58,outerw+.23,4.36),.174,tile,6,.089);
          if(r()<.27)V(outer*sa,y+3.91,outer*ca,R(2.81,6.19),1.55,a)
        }else A(...pt(outer,outerw,3.38),...pt(radius,web*.5,4.93),.131,char)
      }
    }
    for(let f of both)A(f*1.34,4.72,0,f*4.97,5.12,1.42,.156,char);
    A(0,4.84,0,0,6.43,0,1.43,iron,14,.62);A(0,4.61,0,0,4.82,0,1.53,iron,14);
    A(-2.01,6.53,0,2.01,6.53,0,.17,char);
    for(let f of both){
      ruin(f*14,0,24,3.41,half,1);ruin(f*9.68,13.4,8.76,2.54);
      debris(10.96*f,f*5.59,3.11,21)
    }
    tree(-10.36,8.61,14.39)
  }


  const shopGlass=mat(0x5b797c,'glass');
  // Keep the four masonry faces and their original RNG draws. The window now
  // occupies a real opening between the brick plinth and the timber lintel.
  function streetBay(x,z,len,f,k,mode){
    const hatch=mode===2,base=hatch?1.06:.84;
    wall(x,z,len,.41,base,k,0,0,false);
    H(x,z,len,.41,hatch?base:3.48);
    const u=x-.11*f,span=len-.42,halfSpan=span*.5;
    const end=x+f*(len*.5-.16);
    const timber=mode===1?red:oak;
    B(u,base-.027,z,span+.16,.094,.52,grey);
    B(u,base+.039,z+.032,span+.1,.061,.55,timber);
    if(hatch){
      // Outward-opening service hatch. Its underside is exposed from the yard.
      const pitch=.31,depth=1.19;
      const y=2.91-Math.sin(pitch)*depth*.5,v=z+.14+Math.cos(pitch)*depth*.5;
      B(u,y,v,span+.06,.075,depth,oak,0,pitch);
      B(u,2.91-Math.sin(pitch)*depth,z+.14+Math.cos(pitch)*depth,span+.11,.12,.074,char);
      for(const s of both){
        const q=u+s*(halfSpan-.11);
        B(q,y-.066,v,.084,.093,depth,char,0,pitch);
        A(q,2.965,z+.19,q,2.965,z+.337,.048,iron,8);
        A(q,3.32,z+.227,q,2.61,z+1.16,.024,iron);
      }
      return
    }
    B(end,1.91,z,.32,2.1,.41,ash);
    const n=Math.max(3,Math.round(span/(mode===0?.81:1.04))),pitch=span/n;
    // Glazing sits behind the masonry face. The narrow clerestory is in a
    // second rebate so the upper and lower panes have distinct silhouettes.
    for(let i=0;i<=n;i++){
      const q=u-halfSpan+i*pitch;
      B(q,1.937,z,.077,2.06,.146,timber);
      if(i===n)continue;
      const mid=q+pitch*.5;
      B(mid,1.675,z-.043,pitch-.068,1.452,.025,shopGlass);
      B(mid,2.675,z+.019,pitch-.068,.453,.024,shopGlass);
      if(mode===0)B(mid,1.666,z+.084,.027,1.422,.038,char);
    }
    for(const y of [.943,2.426,2.912])B(u,y,z,span+.07,.093,.173,timber);
    B(u,2.445,z+.123,span+.09,.042,.09,char,0,.19);
    B(u,2.888,z+.169,span+.14,.12,.102,char);
    for(let i=1;i<n;i+=2){
      const q=u-halfSpan+i*pitch;
      B(q,1.66,z-.086,.043,.19,.031,iron);
      B(q+.034*f,1.654,z-.115,.104,.028,.034,gold);
    }
  }
  function entryLeaf(x,z){
    // Retain the old door pivot, passage and collision envelope. Recess each
    // panel into the stiles on both sides, including the face seen from inside.
    const a=-1.01,ca=Math.cos(a),sa=Math.sin(a);
    const pt=(u,v)=>[x+ca*u+sa*v,z+ca*v-sa*u];
    function piece(u,y,v,w,t,d,m){
      const [px,pz]=pt(u,v);B(px,y,pz,w,t,d,m,a)
    }
    for(const s of both)piece(s*.558,1.48,0,.124,2.92,.133,oak);
    for(const [y,t] of [[.132,.224],[1.121,.158],[2.847,.186]])piece(0,y,0,.992,t,.133,oak);
    for(const [lo,hi] of [[.244,1.042],[1.2,2.754]]){
      piece(0,(lo+hi)/2,0,.992,hi-lo,.055,char);
      piece(0,(lo+hi)/2,0,.861,hi-lo-.133,.089,oak);
    }
    for(const y of [.32,1.54,2.7]){
      const [px,pz]=pt(.595,.014);
      A(px,y-.08,pz,px,y+.08,pz,.044,iron,8);
      for(const s of both)piece(.492,y,.072*s,.209,.071,.019,iron);
    }
    for(const s of both){
      piece(-.553,1.137,s*.075,.086,.243,.021,iron);
      piece(-.553,1.16,s*.105,.036,.034,.057,gold);
      piece(-.487,1.16,s*.136,.165,.029,.031,gold);
    }
    H(x,z,1.24,.17,2.94,a)
  }
  // Ground-storey rooms are physical, with an open bay towards the street.
  function room(x,z,w,d,k,mode){
    let h=3.48;
    B(x,.021,z,w,.049,d,mode===0?oak:ash);
    wall(x,z-d/2,w,.42,h,k);
    for(let f of both){
      wall(x+f*(w/2-.16),z,.34,d,h,k);
      let len=w*.5-1.42;
      streetBay(x+f*(w*.5-len/2),z+d/2,len,f,k,mode);
      B(x+f*1.41,1.71,z+d/2,.22,3.42,.51,oak);
      if(mode===2)H(x+f*1.41,z+d/2,.22,.51,3.42)
    }
    B(x,3.22,z+d/2,w,.52,.45,mode===0?oak:ash);
    if(w>6.2)home(x-1.28,z-d*.5+1.61,mode);
    if(w>9.2){
      const f=mode===0?1:0;home(x+w*.5-1.94,z+.28,f)
    }
    if(mode===1){
      panel(x,.84,z-d*.5+.227,2.4,1.75,13);
      B(x,2.86,z-d*.5+.245,2.61,.14,.12,char)
    }
    if(mode===0)entryLeaf(x+1.01,z+d*.5-.51);
  }
  function yard(mode){
    const c=mode===1?2:0,dx=R(-2.01,1.41),w=R(14.68,19.1),f=pick(both);
    room(dx,-9.41,w,8.41,pick([0,2,1,3]),c);
    const floor=mode===2?3.11:0;
    if(floor)wall(dx,-9.41,w,8.41,floor,8,0,3.5);
    roof(dx,-9.41,3.47+floor,w+2.6,10.72,R(1.95,3.28),pick([4,4,5]),false,R(.21,.56),.48);
    for(let j=0;j<4;j++)V(dx-w*.5+r()*w,3.68+floor,-4.73,R(1.21,3.69+floor),R(.81,2.21));
    if(mode===1)tank(dx,-8.07,5.51,1.07);
    for(let t of both){
      let x=t*12.23;
      if(t===f||mode===1){
        let len=R(11.45,17.1);
        wall(x+2.71*t,3.4,.43,len,3.42,0);
        wall(x,3.42-len/2,5.52,.36,3.42,1);
        for(let i=0;i<4;i++)solid(x-2.37*t,3.4+len*(i/3-.5),.26,3.43,.26,oak);
        roof(x,3.4,3.49,len+1.06,6.53,1.52,4,true,.46);
        home(x,3.27,mode===0?2:1);
        debris(x,8.16,1.83,8)
      }else{
        ruin(x,3.81,17.72,3.53,half,0);debris(x,4.47,2.37,9)
      }
      ruin(t*8.46,14.61,11.91,R(1.68,3.52),0,pick([0,1,2]));
      solid(t*2.39,14.61,.81,3.61,.73,grey)
    }
    B(0,3.31,14.61,5.61,.61,.74,char);panel(0,3.14,15.01,5.33,.34,12,0,4);
    roof(0,14.61,3.58,6.55,3.03,1.22,4,false,0,.26);
    if(mode===1)tree(3.92,4.91,R(7.21,12.41));
    else{
      for(let j=0;j<9;j++){
        let a=j*pi*2/9;
        B(5.52+Math.sin(a),.38,4.78+Math.cos(a),.74,.76,.35,ash,a)
      }
      H(5.52,4.78,2.24,2.24,.73);
      A(5.52,.024,4.78,5.52,.099,4.78,.91,tile,9);
      bush(4.79,4.32,.81)
    }
  }
  function arcade(mode){
    const h=mode===1?9.81:6.62;
    for(let k=0;k<3;k++){
      let x=(k-1)*9.6,z=k===1&&mode===2?-6.34:-4.13,n=k===2?3.26:k===1&&mode===1?h+3.26:h;
      room(x,z,9.23,14.19,pick([1,0,2,3]),k===0?1:k===1?2:0);
      wall(x,z+.93,9.32,16.76,n,pick([6,7,8]),0,3.44);
      B(x,3.47,z+8.64,9.54,.34,2.15,ash);
      for(let f of both){
        let u=x+f*4.09;
        solid(u,z+9.01,.57,3.39,.59,grey);
        B(u,3.02,z+9.01,.89,.76,.91,plaster);
        B(u,3.32+n*.5,z+9.36,.41,n,.36,plaster);
        A(u,3.04,z+9.1,u-f*1.31,3.54,z+9.1,.14,iron)
      }
      for(let y=3.57;y<3.41+n;y+=3.29){
        B(x,y,z+9.33,9.39,.19,.57,plaster);
        if(k===1||r()<.32){
          B(x,y+.01,z+9.88,6.19,.17,1.21,ash);
          B(x,y+.88,z+10.41,6.19,.081,.081,iron);
          for(let f=-3;f<=3;f++)B(x+f,y+.43,z+10.41,.054,.87,.054,iron)
        }
      }
      for(let j=0;j<3;j++)V(x+R(-4,4),3.49+n,z+9.64,R(2.17,n+3),R(.91,2.21));
      if(k===2){
        B(x+.88,.98,z+12.09,4.81,.51,5.27,grey,.71,.37,.11);debris(x,z+11.91,3.41,14)
      }
      if(mode===1&&k===1)tank(x,z,n+3.47,1.74);
      else if(k!==2||mode===2)roof(x,z+.84,n+3.49,18.48,10.42,R(1.41,2.8),k===1?5:4,true,.51)
    }
    ruin(-8.1,13.43,12.14,2.06,0,0);
    if(mode===1)panel(-12.61,.19,3.21,2.81,2.81,11)
  }
  function tenement(high){
    const n=high?pick([7,9]):pick([3,4,5]),floors=n*3.13,h=3.48+floors;
    const k=pick([6,7,8]),gap=pick(both),x=gap*4.91,w=19.01,z=R(-7.31,-4.21);
    room(x-4.76,z,9.35,12.6,k===6?0:2,0);
    room(x+4.76,z,9.35,12.6,1,1);
    wall(x,z,w,12.92,floors,k,0,3.47);
    wall(x+gap*2.11,z-5.86,5.16,3.74,floors+1.85,1,0,3.47);
    const l=pick([1,2]);
    for(let i=0;i<=n;i++){
      let y=3.46+i*3.13;
      B(x,y,z,w+.59,.21,13.27,grey);
      if(i!==n){
        let len=R(7.51,12.67);
        B(x,y,z+7.13,len,.24,1.76,grey);
        B(x,y+.59,z+7.93,len,.97,.18,i%2?ash:plaster);
        if(i%2===0){
          A(x-3.49,y+2.03,z+8.14,x+3.61,y+1.91,z+8.14,.033,iron);
          A(x+3.61,y+1.91,z+8.14,x+3.61,y+.93,z+7.89,.035,iron)
        }
        V(x+R(-4.05,4.38),y+1.06,z+8.14,R(1.45,4.74),R(.84,2.26))
      }
      if(i<=l)B(-gap*9.39,y,z,9.64,.31,12.81,ash,0,0,i===l?gap*.18:0);
      else{
        let d=R(.67,2.71);
        B(-gap*(4.59+d*.5),y-.13,z,d,.27,R(2.71,11.09),grey,.052,0,gap*.19);
        for(let j=0;j<4;j++)A(-gap*4.57,y-.1,z+j*1.47,-gap*R(5.03,7.46),y-R(.14,1.37),z+j*1.47,.038,iron)
      }
    }
    for(let f of both)for(let k=0;k<3;k++){
      let u=-gap*(5.17+4.22*k),v=z+f*5.2;
      solid(u,v,.47,3.41+l*3.11+(k===2?-.81:1.04),.47,grey)
    }
    if(r()<.7)tank(x,z+1.48,h+.19,1.64);
    else roof(x,z,h+.17,20.23,14.27,2.6,5,false,.58);
    const u=-gap*10.08;
    ruin(u,z-6.15,8.76,5.63,0,0);debris(u,z+3.17,3.47,19);
    B(u,2.19,z+4.61,6.14,.36,7.98,grey,.12,.58,-.16);H(u,z+5.73,5.71,4.11,1.26,.12);
    ruin(gap*12.82,9.31,10.18,2.52,half,0);debris(12.13*gap,6.61,2.86,10);
    if(high)tree(-7*gap,9.76,11.54)
  }


  const marketSign=sign('西 关 农 贸 市 场',8.43,1.14,'#5b3325','#d7c296');
  function market(large){
    for(let i of both){
      let x=i*7.77,h=i>0?5.51:4.63;
      let n=i>0?4:pick([2,3,4]);
      for(let j=0;j<=n;j++){
        let z=-13.63+j*6.66;
        for(let l of both){
          solid(x+l*5.68,z,.26,h,.26,iron);
          A(x+l*5.68,h,z,x,h+2.32,z,.119,iron);
          A(x+l*5.68,h,z,x,h,z,.098,iron);
          A(x+l*2.99,h,z,x,h+2.32,z,.068,iron);
          if(r()<.59)V(x+l*5.63,h,z+.19,R(1.48,h),R(1.01,2.31))
        }
        if(j===n)continue;
        table(x-i*4.21,z+3.33,1.32,4.28,.97,grey);
        for(let a=0;a<3;a++){
          if(r()<.5)crock(x-i*4.36,.97,z+1.91+a*1.14,R(.15,.43));
          else B(x-i*4.11,1.11,z+1.91+a*1.14,.91,.28,.67,oak,.26)
        }
        if(large&&i===1){
          const base=z<-1?.09:1.04,h=z<-1?4.87:3.91;
          B(x+5.6,base+h/2,z+3.24,.33,h,6.42,oak);
          panel(x+5.78,base,z+3.24,6.42,h,11,half*i);
          for(let t=0;t<=6;t++)B(x+5.6,base+h*.5,z+.05+t*1.061,.48,h,.101,char)
          for(let t of [.18,1.14,h-.18])B(x+5.6,base+t,z+3.24,.53,.14,6.42,iron)
          panel(x+5.415,base,z+3.24,6.42,h,11,-half*i);
          H(x+5.6,z+3.24,.5,6.47,4.99)
        }
      }
      roof(x,-13.63+n*3.33,h,n*6.66+1.56,13.21,2.37,large?5:4,true,.45,0);
      if(n===2)debris(x,6.11,3.54,16)
    }
    B(0,4.38,13.31,8.43,1.14,.21,marketSign,0,0,-.071);
    for(let i of both)solid(i*4.18,13.31,.24,4.71,.24,iron);
    ruin(0,-14.55,27.34,3.51,0,1)
  }
  function wreck(mode){
    const l=pick(both),h=mode===2?9.61:4.27;
    ruin(-3.33,-12.1,21.2,h,0,0);
    ruin(12.1*l,1.12,26.67,h*.84,half,1);
    ruin(-9.28*l,-4.42,14.01,h*.91,half,2);
    ruin(7.43*l,12.77,12.34,h*.51,0,1);
    ruin(-7.93*l,6.74,11.31,h*.68,0,0);
    for(let f of both){
      debris(8.42*f,-7.2*f,3.42,21);
      debris(3.21*f,-10.77,2.87,14);
      B(8.35*f,.98,-7.4*f,5.67,.31,3.22,grey,R(-1.3,1.3),R(.19,.57),R(.13,.25))
    }
    if(mode===2){
      let x=-l*4.07;
      H(x,-4.63,3.43,3.43,19.71);
      for(let j=0;j<7;j++){
        let a=1.84-j*.13;
        A(x,j*3.45,-4.63,x,j*3.45+3.51,-4.63,a,red,12,a-.13);
        A(x,j*3.45,-4.63,x,j*3.45+.21,-4.63,a+.12,iron,12)
      }
      V(x,16.3,-3.11,9.25,2.23);
      for(let j=0;j<6;j++){
        let u=x+Math.sin(j*.72),v=-4.63+Math.cos(j*.72);
        B(u,24.36,v,.45,R(.45,1.23),.37,oak,.72*j)
      }
      for(let j=0;j<4;j++)solid(10.27*l,j*5.76-8.74,.47,R(3,8.5),.47,grey)
    }else{
      tree(-3.32,2.17,R(10.11,16.27));home(3.84,-9.41,2)
    }
  }
  const plan=[
    ['wreck','yard','block','market','arcade','walkup'],
    ['block','school','hall','court','high','yard'],
    ['mill','market','yard','arcade','pagoda','ruins'],
    ['court','ruins','walkup','opera','yard','block'],
    ['yard','arcade','mill','ruins','hall','arcade'],
    ['high','market','yard','walkup','block','court']
  ];
  for(let j=0;j<6;j++)for(let i=0;i<6;i++){
    const name=plan[j][i],fixed=['school','opera','pagoda'].includes(name);
    start(-476+i*56,-140+j*56,fixed?0:pick([0,pi,-half,half]));
    switch(name){
      case 'opera':opera();break;
      case 'school':school();break;
      case 'pagoda':pagoda();break;
      case 'market':market(i===1);break;
      case 'arcade':arcade(j%3);break;
      case 'block':case 'high':tenement(name==='high');break;
      case 'mill':case 'ruins':case 'wreck':wreck(name==='mill'?2:1);break;
      default:yard(name==='walkup'?2:name==='court'?1:0)
    }
    finish()
  }
}

