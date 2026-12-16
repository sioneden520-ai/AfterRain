import {seed,paper,texture} from './core.js'

// South basin. One locally painted atlas for flaking marine enamel, dock sheds,
// container doors, glazed walls and the two remaining stripes of the beacon.
function saltAir(T,ctx) {
  const c=paper(1024),r=seed(456762)
  const tones=['#a15031','#406868','#847955','#364e56','#78442d','#5f6c64','#9d7840','#485455','#5b6866','#814b39','#a8a99a','#282f2e','#b6ad92','#844035','#324346','#747d6d']
  for(let n=0;n<16;n++) {
    c.save(); c.translate((n%4)*256,(n>>2)*256); c.beginPath(); c.rect(0,0,256,256); c.clip()
    function fill(t,x,y,w,h,a=1){c.globalAlpha=a;c.fillStyle=t;c.fillRect(x,y,w,h)}
    fill(tones[n],0,0,256,256)
    if(n<10){
      for(let x=3;x<256;x+=n<4?12:19) {
        fill('#110f09',x,3,5,250,.43);fill('#cfd6bb',x+5,3,1.9,250,.46)
      }
      for(let j=0;j<2;j++){fill('#1e1915',0,246*j,256,10,.64);fill('#e1d3bb',0,246*j+6,256,2,.56)}
      if(n<4) {
        c.fillStyle='#d5ccab';c.font='bold 45px Georgia'; c.fillText(['RH','TPC','S • 7','058'][n],18,75)
        fill('#e2d4b8',189,111,50,62,.81)
        for(let i=0;i<9;i++)fill('#2e2621',192,115+i*6,20+r()*22,2,.65)
      }
      if(n>=4&&n<8){
        fill('#251f18',125,0,6,256)
        for(let x of [25,100,154,229]){
          fill('#291f18',x-6,9,13,236);fill('#97907a',x-2,9,4,236)
          for(let y of [20,160,230])fill('#5b4e3d',x-10,y,21,6)
        }
        fill('#cec3a6',148,59,57,38)
        c.fillStyle='#241e0d';c.font='bold 14px monospace';c.fillText('22 G1',150,76)
      }
    }
    if(n===11){
      for(let x=0;x<256;x+=64)for(let y=0;y<256;y+=85){
        fill(r()<.4?'#14211f':'#587077',x+4,y+3,60,79,r()*.34+.32)
        if(r()<.6){
          c.beginPath();c.moveTo(x+4,y+4)
          for(let j=0;j<8;j++) c.lineTo(x+4+j*8,y+r()*48+23)
          c.lineTo(x+60,y+5);c.fillStyle='#101615';c.fill()
        }
        fill('#736956',x+3,y,2,85)
      }
    }
    if(n>11||n===10){
      for(let i=0;i<4;i++){
        fill('#1d1b14',0,i*64,256,2,.42);fill('#cab897',0,i*64+2,256,2,.26)
        for(let j=0;j<13;j++)fill('#181511',5+j*20,i*64+4,2,3,.6)
      }
      if(n===14){fill('#833726',0,188,256,68);fill('#20160e',0,233,256,23,.7)}
    }
    for(let i=0;i<345;i++){
      let x=r()*256,y=r()**1.5*266,t=r()<.66?'#2d2117':'#9e4621',k=r()**4*9
      fill(t,x,y,k*.5+.2,r()**3*138,.25*r())
      for(let j=0;j<7;j++)fill(t,x+r()*k,y+r()*k,1+r()*k*.6,1+r()**3*17,.32*r()+.12)
    }
    for(let i=0;i<1850;i++)fill(r()<.62?'#120f09':'#ddd8ba',r()*256,r()*256,.5+r()*2,r()**2*5+1,r()*.36)
    const g=c.createLinearGradient(0,0,0,256)
    g.addColorStop(0,'rgba(14,14,9,0.27)');g.addColorStop(.21,'rgba(24,22,10,0)');g.addColorStop(.78,'rgba(15,21,9,0.12)');g.addColorStop(1,'rgba(18,21,10,0.67)')
    fill(g,0,0,256,256)
    c.restore()
  }
  const m=new T.MeshStandardMaterial({map:texture(c,4),roughness:.76,metalness:.14,vertexColors:true,side:T.DoubleSide})
  m.customProgramCacheKey=()=>'dockSaltAir'
  m.onBeforeCompile=sh=>{
   sh.uniforms.dNoise={value:ctx.noise}
   sh.vertexShader='varying vec3 dPos,dNorm;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ndPos=position;dNorm=normal;')
   sh.fragmentShader='varying vec3 dPos,dNorm;uniform sampler2D dNoise;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 dw=vec2(dPos.x+dPos.z*.81,dPos.y+dPos.z*.11);
    vec4 dSalt=texture2D(dNoise,dw*vec2(.08,.025));
    vec4 dDrip=texture2D(dNoise,vec2(dPos.x+dPos.z,dPos.y)*vec2(.35,.017));
    vec4 dGrit=texture2D(dNoise,dw*.27);
    float dHoriz=smoothstep(.45,.82,abs(normalize(dNorm).y));
    float dStreak=smoothstep(.46,.76,dDrip.b*.48+dSalt.r*.52)*(1.-dHoriz);
    float dTide=smoothstep(-.2,.45,1.25-dPos.y*.3+dSalt.b*.35);
    float dMoss=smoothstep(.54,.76,dSalt.g*.32+dGrit.r*.28+dTide*.26+smoothstep(.45,.9,normalize(dNorm).y)*.22);
    float dOxide=smoothstep(.04,.16,diffuseColor.r-diffuseColor.b);
    diffuseColor.rgb*=clamp(1.14-.42*dStreak-.22*dTide+(dGrit.b-.5)*.20,.34,1.30);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.065,.03)*(.65+dGrit.g*.6),dMoss*.78);
   `).replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+dOxide*.22+dMoss*.2-dStreak*.26-dTide*.24,.22,.97);
   `).replace('#include <metalnessmap_fragment>',`
    #include <metalnessmap_fragment>
    metalnessFactor*=clamp((1.-dMoss)*(1.-dOxide*.75),.0,1.);
   `).replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    float dFade=smoothstep(32.,5.,length(vViewPosition));
    normal=normalize(normal+mat3(viewMatrix)*vec3(dGrit.a-.5,dGrit.b-.5,dSalt.b-.5)*.08*dFade);
   `)
  }
  return m
}

export function docks(ctx) {
  const {T,box,rod,mat,block,sign,wild}=ctx,PI=Math.PI,H=PI*.5,r=seed(978321)
  const rust=mat(0x9d5539,'rust'),iron=mat(0x63544a,'rust'),tar=mat(0x363836,'rust'),gold=mat(0xc39645,'rust'),blue=mat(0x617b77,'rust'),chalk=mat(0xc3bba4,'concrete'),stone=mat(0x979991,'concrete'),silt=mat(0x70766a,'concrete'),moss=mat(0x76804e,'moss'),wood=mat(0x94755a,'wood')
  const plates=new Map(),paint=saltAir(T,ctx)
  function addPanel(q,i,v=1){
    const k=Math.floor((q[0][0]+168)/84)*8+Math.floor((q[0][2]-168)/84)
    if(!plates.has(k)) plates.set(k,{p:[],uv:[],col:[],idx:[]})
    const {p,uv,col,idx}=plates.get(k),o=p.length/3
    for(let j=0;j<q.length;j++){
      p.push(...q[j])
      uv.push(((i%4)*256+(j===0||j===3?2:254))/1024,1-((i>>2)*256+(j<2?254:2))/1024)
      let f=v*(j<2?.7:1)
      col.push(f,f,f)
    }
    idx.push(o,o+1,o+2)
    if(q.length===4)idx.push(o,o+2,o+3)
  }
  let vineCount=0
  function frame(X,Z,a=0,Y=0){
    const c=Math.cos(a),s=Math.sin(a)
    const pt=(x,y,z)=>[X+c*x+s*z,y+Y,Z+c*z-s*x]
    const b=(x,y,z,w,h,d,m,ry=0,rx=0,rz=0)=>box(...pt(x,y,z),w,h,d,m,a+ry,rx,rz)
    function col(x,z,w,d,y0=0,y1=2,ry=0){
      const [u,,v]=pt(x,0,z)
      block(u,v,w,d,y0+Y,y1+Y,ry+a)
    }
    function solid(x,y,z,w,h,d,m,ry=0,rx=0,rz=0){
      b(x,y,z,w,h,d,m,ry,rx,rz)
      col(x,z,w,d,y-h*.5,y+h*.5,ry)
    }
    function R(x,y,z,u,v,w,rad,m,n=6,top=rad){rod(...pt(x,y,z),...pt(u,v,w),rad,m,n,top)}
    function tile(n,q,f=1){addPanel(q.map(t=>pt(...t)),n,f)}
    function vine(x,y,z,l,w,ang=0){
      if(vineCount>=376)return
      vineCount++;wild.vine(...pt(x,y,z),l,w,a+ang)
    }
    function sprout(x,y,z,h=1){let [u,t,v]=pt(x,y,z);wild.bush(u,v,h,t)}
    function sub(x,z,ry=0,y=0){let [u,t,v]=pt(x,y,z);return frame(u,v,a+ry,t)}
    return {b,col,solid,R,tile,vine,sprout,sub}
  }
  const main=frame(0,308),deckRoad=mat(0x525756,'concrete')
  const {solid,b,R,vine,col}=main
  for(const s of [-1,1]){
    // Smooth sloped approach ramp + riveted steel expansion joint linking the asphalt road onto the bridge deck!
    const seamZ=308+s*30.6,rampLen=3.8,rampZ=seamZ+s*rampLen*.5,ry=s>0?0:PI
    ctx.wedge(0,.16,rampZ,11.58,.32,rampLen,deckRoad,ry)
    b(0,.325,s*30.6,11.2,.022,.44,iron)
    for(let k=0;k<6;k++){
     const f=(k+.5)/6,sz=s*(30.6+(k+.5)*(rampLen/6))
     col(0,sz,11.4,rampLen/6+.06,-.05,.32*(1-f))
    }
    solid(5.72*s,.23,0,1.08,.46,61.5,stone)
    b(s*4.86,.328,0,.09,.01,60,0xa69865)
    const x=s*5.7
    const h=z=>.42+16*(1-z*z/900)
    for(let z=-30;z<30;z+=3){
      const y=h(z),y2=h(z+3)
      R(x,y,z,x,y2,z+3,.39,rust,8)
      R(x,y+.67,z,x,y2+.67,z+3,.18,iron)
      R(x,y,z,x,y2+.67,z+3,.097,rust)
      if(z>-30){
        if(z!==-12*s)R(x,.42,z,x,y,z,.091,iron)
        if(r()<.51)vine(x-s*.19,y,z,1+r()*4,1.25,-s*H)
        if(z%6===0&&s===1&&y>5) {
          R(x,y,z,-x,y,z,.22,rust)
          if(z<22)R(x,y,z,-x,h(z+6),z+6,.114,iron)
        }
      }
      if(Math.abs(z+1.5)>22||r()<.72) {
        R(x,.46,z,x,1.55,z,.057,rust)
        R(x,1.55,z,x,1.55,z+3,.06,iron)
        R(x,.92,z,x,.92,z+3,.038,iron)
        col(x,z+1.5,.18,3,.45,1.55)
      }
    }
    for(let z of [-29,29]){
      solid(x,1.16,z,1.35,2.32,2.3,stone)
      b(x,2.28,z,1.56,.26,2.5,moss)
      for(let i=0;i<3;i++)vine(x-.72*s,2.4,z+r()*1.7-.85,1.5+r(),.62,-s*H)
    }
    for(let i=0;i<30;i++) {
      const z=r()*56-28
      b(s*(3.92+r()),.343,z,.1+r(),.045,.22+r()*.45,r()<.6?moss:silt,r()*PI)
      if(i%3===0)main.sprout(s*5.1,.38,z,.55)
    }
  }
  solid(0,.09,0,11.58,.46,61.2,deckRoad)
  for(let z=-29;z<=29;z+=4) if(r()>.24)b(0,.334,z,.14,.012,1.75,0xb7a675,.01)
  b(0,8.52,-21,5.25,.94,.13,sign('临 港 大 桥    07',5,.9,'#354f48','#c4bc95'))
  for(let x of [-2,2])R(x,8.58,-21,x,9.7,-21,.053,iron)
  R(-5.65,9.62,-21,5.65,9.62,-21,.17,iron)
  for(const s of [-1,1]){
    const f=frame(-112,308,s===1?0:PI),{b,solid,R,vine,col,tile}=f
    solid(0,.06,19.5,9.1,.52,23,deckRoad)
    ctx.wedge(-112,.16,308+s*32.8,9.1,.32,3.6,deckRoad,s>0?0:PI)
    b(0,.325,31,8.9,.022,.38,iron)
    for(let k=0;k<6;k++)col(0,31+(k+.5)*.6,8.9,.65,-.05,.32*(1-(k+.5)/6))
    for(let j=0;j<11;j++){
      let x=(j-5)*.8,z=5+r()*2.9
      tile(10,[[x-.4,.32,8.1],[x+.4,.32,8.1],[x+.4,-.14,z-.2],[x-.4,.18,z+.5]])
      R(x,.22,8,x+r()-.5,r()*.85-.4,z-.8,.044,rust)
    }
    for(const side of [-1,1]){
      const x=side*4.24
      for(let j=0;j<5;j++){
        let z=31-j*4.5,u=z-4.5,y=6.9-Math.max(j-2,0)**2*.52,v=6.9-Math.max(j-1,0)**2*.52
        R(x,y,z,x,v,u,.265,blue)
        R(x,y,z,x,.32,u,.14,rust)
        R(x,.32,z,x,y,z,.18,blue)
        R(x,1.1,z,x,1.1,u,.069,rust)
        col(x,(z+u)*.5,.3,4.5,.3,1.14)
        if(side===1&&j<4)R(-x,y,z,x,y,z,.18,blue)
        if(r()<.8)vine(x,y,z,1+r()*4,1.56,side*H)
      }
      R(x,2.22,8.5,x+side*2,-.4,3.8,.16,iron)
      solid(x,1.08,9.7,1.2,2.16,2,stone)
      for(let i=0;i<6;i++)b(x+side*(1+r()*2),r()*.3,6+r()*7,1+r()*1.5,.7,1+r(),silt,r(),r(),r())
    }
  }

  function bag(f,x,z,a,m,y=.16){
    let {solid,b,R}=f.sub(x,z,a,y)
    solid(0,.27,0,.7,.54,.27,m)
    for(let s of [-1,1]){
      b(s*.24,.27,0,.041,.56,.29,iron)
      R(s*.1,.55,0,s*.1,.64,0,.018,tar)
    }
    R(-.1,.64,0,.1,.64,0,.023,wood)
    b(.04,.31,-.141,.135,.08,.008,0xb9aa7e,0,0,.28)
  }
  function bench(f,x,z,a,n){
    const {b,solid,R}=f.sub(x,z,a)
    solid(0,.56,0,n*.72,.12,.52,iron)
    for(let s of [-1,1]) {
      R(s*n*.29,.16,0,s*n*.29,.56,0,.056,iron)
      b(s*n*.29,.21,0,.11,.08,.64,iron)
    }
    for(let i=0;i<n;i++){
      const X=(i-(n-1)*.5)*.72
      if(r()>.21)b(X,.67,0,.68,.11,.56,blue)
      if(r()>.26)b(X,.94,.27,.68,.58,.087,blue,0,.16,r()*.12)
      else R(X,.55,.26,X+.15,1.1,.36,.027,rust)
    }
  }
  function scatter(f,x,z,n=8){
    for(let i=0;i<n;i++) {
      let a=r()*6.28,d=.38+r()*1.36
      f.b(x+Math.cos(a)*d,.178+r()*.08,z+Math.sin(a)*d,.14+r()*.47,.055+r()*.17,.12+r()*.5,r()>.6?moss:silt,a,r()*.33,r()*.29)
    }
    f.sprout(x,.16,z,.86)
  }
  function ferry(){
    const f=frame(28,252),{solid,b,R,tile,vine,col}=f
    // Broken barrel vault. A whole bay has been peeled away on the inland side.
    const h=x=>5.3+4.4*Math.cos(x*PI/32)
    for(let x=-16;x<16;x+=2){
      const a=h(x),c=h(x+2)
      for(let z=-15;z<15;z+=5) {
        R(x,a,z,x+2,c,z,.122,blue)
        let q=[[x,a,z],[x+2,c,z],[x+2,c,z+5],[x,a,z+5]]
        if((x>=2&&x<=8&&z<0)||r()<.12) {
          if(r()<.34)tile(8,[q[0],q[1],[x+2,c-.68,z+2]])
          if(r()<.6)vine(x,a,z,1.9+r()*4,1.4)
          if(r()<.5)R(x,a,z,x,a-.38,z+2.7,.04,rust)
        }else tile(x%6===0?10:8,q)
      }
      R(x,a,15,x+2,c,15,.139,blue)
      for(let s of [-1,1]){
        const z=15*s
        if(r()<.66)tile(11,[[x,4.7,z],[x+2,4.7,z],[x+2,c,z],[x,a,z]])
        R(x,4.7,z,x,a,z,.065,iron)
        if(r()<.23)vine(x,a,z+s*.24,1.2+r()*3,1.55,s<0?PI:0)
      }
    }
    for(let s of [-1,1]){
      solid(12.42*s,1.71,0,.52,3.16,18.3,stone)
      for(let z=-15;z<=15;z+=5){
        solid(12.5*s,2.77,z,.65,5.25,.78,stone)
        R(s*12.5,4.06,z,s*15.8,5.35,z,.21,stone)
        R(s*12.5,4.06,z,s*9.5,h(9.5),z,.17,stone)
        if(z===15)continue
        tile(11,[[s*12.46,3.3,z],[s*12.46,3.3,z+5],[s*12.46,6.6,z+5],[s*12.46,6.6,z]])
      }
      b(0,4.56,15*s,32,.44,.47,stone)
      for(let j=0;j<3;j++){
        const u=(4.45+j*3)*s
        solid(u,1.97,-13,.15,3.77,.17,iron)
        if(j!==1)tile(11,[[u,.19,-13],[u+2.91*s,.19,-13],[u+s*2.91,3.85,-13],[u,3.85,-13]])
      }
      b(0,3.98,s<0?-13:13,23.7,.38,.31,iron)
      for(let j=0;j<4;j++)solid((4.6+j*2.24)*s,.78,12.41,.23,1.24,2,blue)
      for(let j=0;j<3;j++){
        const u=(5.74+j*2.24)*s
        R(u-1.11,1.07,12.34,u-.37,1.07,12.34,.04,iron)
        if(r()<.46)R(u+1.11,1.07,12.34,u+.41,.94,12.32,.04,iron)
      }
      scatter(f,s*10.4,-9,10);scatter(f,s*13.8,8,7)
      for(let j=0;j<2;j++)bench(f,7*s,4.55+j*3.23,PI,7)
    }
    bench(f,7.66,-3.15,PI,6)
    bag(f,8.52,-2.36,.4,rust)
    bag(f,5.24,5.37,.11,gold)
    bag(f,6.2,5.72,.47,blue)
    bag(f,-9,7.7,.13,wood,.73)
    b(-6.48,.24,6.83,.77,.15,.46,wood,.53)
    for(let i=0;i<18;i++)b(-5-r()*4,.174+r()*.004,5+r()*4,.16,.006,.24,r()>.4?0xaaa18b:0x717562,r()*PI)
    solid(-8.08,.72,-3.61,7.34,1.12,.84,wood)
    solid(-4.65,.72,-5,.43,1.12,3,wood)
    for(let j=0;j<4;j++)R(-11.6+2.32*j,1.28,-3.58,-11.6+2.32*j,3.26,-3.58,.043,iron)
    for(let j=0;j<3;j++){
      b(-10.52+2.37*j,1.56,-3.8,.47,.38,.16,tar,.04,0,r()*.4)
      b(-10.44+2.37*j,1.34,-3.32,.46,.106,.23,0xa2957c,.12)
    }
    b(-8.18,3.54,-3.58,7.52,.79,.43,sign('船 票   •   TICKETS',7.4,.8,'#314845','#d6c9a0'))
    b(0,5.39,-15.31,11.74,1.55,.29,sign('渡 轮 候 船 厅     2',11.7,1.55,'#375351','#e4debf'))
    R(-9.45,3.92,-12.58,-9.45,3.06,-12.58,.045,iron)
    R(-9.45,2.47,-12.71,-9.45,2.47,-12.48,.64,iron,18)
    R(-9.45,2.47,-12.75,-9.45,2.47,-12.72,.54,chalk,18)
    R(-9.45,2.47,-12.79,-9.56,2.94,-12.79,.019,tar)
    R(-9.45,2.47,-12.79,-9.2,2.28,-12.79,.025,tar)
  }
  ferry()

  function beacon(){
    const f=frame(-84,420),{b,solid,R,tile,vine,col}=f
    // Keep two full-width passages through the tapered tower.
    const rad=y=>7.42-y*.135
    const t=(i,y)=>[Math.sin(i*PI/8)*rad(y),y,Math.cos(i*PI/8)*rad(y)]
    for(let i=0;i<16;i++){
      let a=(i+.5)*PI/8,s=Math.sin(a),c=Math.cos(a)
      let passage=Math.abs(s)<.5
      for(let j=0;j<7;j++){
        const y=.16+j*4,v=y+4
        const q=[t(i,y),t(i+1,y),t(i+1,v),t(i,v)]
        if(j===0&&passage)continue
        if(j===0)col(s*6.96,c*6.96,2.89,.79,.1,4.1,a)
        if((i>=3&&i<=6&&j>=3&&j<=5)||(j>0&&r()<.08)) {
          if(r()<.75)tile(12,[q[0],q[1],t(i+r(),y+2.7)])
          R(...q[0],...q[3],.065,iron)
          if(r()<.6)vine(...q[3],2+r()*3,1.37,a)
        }else {
          tile(j===1||j===4||j===6?13:12,q)
          if(j===0){
            let p=q.map(v=>[v[0]*.91,v[1],v[2]*.91])
            tile(10,p,.64);tile(10,[p[0],q[0],q[3],p[3]])
            tile(10,[p[1],q[1],q[2],p[2]])
          }
          if(r()<.14)vine(...q[2],3+r()*4,1.42,a)
        }
        if(j===0||j===5)R(...q[3],...q[2],.145,silt)
      }
      const top=f.sub(4.44*s,4.44*c,a)
      if(i<3||i>5){
        top.R(-.88,29.52,0,.88,29.52,0,.065,iron)
        top.R(.88,28.26,0,.88,29.52,0,.056,iron)
        R(3.43*s,26.24,3.43*c,4.5*s,28.13,4.5*c,.123,rust)
      }
      if(i%3===0)vine(4.45*s,28.45,4.45*c,3+r()*5,2,a)
    }
    R(0,28.09,0,0,28.48,0,4.58,stone,16)
    R(0,28.44,0,0,29.34,0,2.61,blue,12)
    for(let i=0;i<12;i++){
      const a=i*PI/6
      const u=[2.5*Math.sin(a),29.31,2.5*Math.cos(a)],v=[2.5*Math.sin(a+PI/6),29.31,2.5*Math.cos(a+PI/6)]
      R(...u,u[0],32.5,u[2],.091,blue)
      if(i%3===0)tile(11,[u,v,[v[0],32.5,v[2]],[u[0],32.5,u[2]]])
    }
    R(0,29.33,0,0,32.36,0,1.02,mat(0xb3a775,'rust'),12)
    for(let y=29.4;y<32.45;y+=.31)R(0,y,0,0,y+.12,0,1.25,iron,14)
    R(0,32.31,0,.45,34.63,0,3.12,blue,12,.55)
    R(.45,34.21,0,.74,37.92,.1,.139,rust,7,.065)
    R(.69,36.69,.13,2.55,36.33,-.28,.074,tar)
    b(0,4.62,-6.47,5.7,.86,.27,sign('南 汀 灯 塔',5.7,.86,'#833c2c','#d4cead'))
    for(let s of [-1,1]){
      scatter(f,s*5.2,1.3,8)
      solid(s*8.46,1.57,0,1.08,2.82,2.16,stone)
      R(s*8.5,2.73,0,s*5.58,8.8,0,.37,stone)
      for(let j=0;j<5;j++)vine(s*(3.28+r()*1.21),5.9+r()*3,-5.7,2+r()*3,1.35,PI)
    }
    // Remnants of the spiral stair, beginning above head height.
    for(let j=0;j<37;j++){
      let a=PI*.61+j*.218,y=3.46+.218*j,d=rad(y)-1.11
      if(j%9!==4)b(d*Math.sin(a),y,d*Math.cos(a),1.27,.117,2.27,wood,a)
      if(j%2===0)R((d-1)*Math.sin(a),y,(d-1)*Math.cos(a),(d-1)*Math.sin(a),y+1.13,(d-1)*Math.cos(a),.046,rust)
    }
    for(let s of [-1,1]){
      for(let j=0;j<4;j++)solid(s*13,.63,-8+j*4,1.03,1.21,3.95,stone)
      scatter(f,s*11.6,-10,8)
      wild.tree(-84+s*11.29,431,10+r()*3,.16)
    }
    bench(f,-4,.14,-H,3)
    bag(f,4.4,-.7,.7,blue)
  }
  beacon()

  function crate(f,x,z,a,y,n,len=6) {
    const {tile,solid,R}=f.sub(x,z,a,y),w=len/2,d=1.22
    solid(0,1.26,0,len-.12,2.52,2.34,tar)
    for(let s of [-1,1]){
      tile(n,[[-w,0,s*d],[w,0,s*d],[w,2.54,s*d],[-w,2.54,s*d]])
      tile(n+4,[[w*s,0,d],[w*s,0,-d],[w*s,2.54,-d],[w*s,2.54,d]])
    }
    tile(n===0?9:8,[[-w,2.54,d],[w,2.54,d],[w,2.54,-d],[-w,2.54,-d]])
    if(y<.3&&r()<.32)f.vine(x,y+2.55,z+1.24,2.04,1.7)
  }
  function wreck(X,Z,a,L,B,deck) {
    const f=frame(X,Z,a),{b,solid,R,col,tile,vine}=f,small=L<45
    const width=i=>B*.5*[.74,.94,1,1,1,1,1,1,.95,.77,.39,.01][i]
    const profile=i=>deck+(i>8?(i-8)*.49:0)-(small?.22*i:0)
    const v=(i,s=1,y=1)=>[L*(i/11-.5),y?profile(i):-.78,s*width(i)*(y?1:.8)]
    for(let i=0;i<11;i++){
      const left=L*(i/11-.5),right=left+L/11
      if(profile(i)>.08)col((left+right)*.5,0,L/11,(width(i)+width(i+1))*.9,-.6,profile(i))
      tile(9,[v(i),v(i+1),v(i+1,-1),v(i,-1)])
      for(let s of [-1,1]) {
        const p=[v(i,s,0),v(i+1,s,0),v(i+1,s),v(i,s)]
        if(i===5||i===8&&s===1) {
          tile(14,[p[0],p[1],[right-1,profile(i)*.56,p[2][2]]])
          R(...p[0],...p[3],.19,rust)
          R(...p[3],right-1,profile(i)-1.4,p[3][2]+s,.08,rust)
        }else tile(14,p)
        R(...p[2],...p[3],.15,iron)
        if(r()<.7){
          let u=v(i,s),w=v(i+1,s)
          u[1]+=.93;w[1]+=.93
          R(...p[3],...u,.044,iron)
          R(...u,...w,.048,rust)
        }
        if(r()<.33)vine(...p[2],1.3+r()*3,1.62,s<0?PI:0)
      }
    }
    tile(14,[v(0,-1,0),v(0,1,0),v(0),v(0,-1)])
    const x=-L*.31,y=profile(1),d=B*.72
    solid(x,y+1.34,0,L*.194,2.68,d,chalk)
    for(let s of [-1,1]){
      b(x,y+2.74,s*d*.49,L*.23,.21,1.3,iron)
      b(x+.2,y+3.68,s*d*.5,L*.163,1.73,.14,blue)
      for(let j=0;j<4;j++) b(x+L*(j-1.6)*.039,y+3.83,s*d*.516,L*.032,.84,.16,0x1c2727)
      for(let j=0;j<5;j++)R(x+L*(j-2.1)*.036,y+1.71,s*d*.49,x+L*(j-2.1)*.036,y+1.71,s*(d*.5+.07),.218,tar,9)
      vine(x-1,y+4.78,s*d*.52,3.8,1.2,s<0?PI:0)
    }
    b(x,y+4.67,0,L*.194,.27,d*1.14,iron,0,.048)
    b(x+L*.081,y+3.68,0,.3,1.82,d,tar)
    R(x-1,y+4.5,0,x+.62,y+11.47,-.37,.136,iron)
    R(x-.31,y+8.66,-2,x-.31,y+8.66,2,.079,rust)
    R(x-2,y+4.52,0,x-.2,y+9.34,0,.039,iron)
    R(x-L*.127,y,0,x-L*.148,y+6.46,.13,B*.087,iron,12)
    R(x-L*.143,y+5.1,.1,x-L*.146,y+5.82,.12,B*.09,rust,12)
    if(!small){
      b(-L*.287,2.45,-B*.495,6.42,1.21,.38,sign('东 海    612',6.42,1.21,'#303a3b','#b9ac8c'))
      for(let j=-1;j<2;j++){
        for(let i=0;i<3;i++)if(i!==2||j<0){
          const u=-8+i*7,t=j*3.1
          crate(f,u,t,.04*r(),deck+.02,(j+i+1)%4)
          if(r()<.5)crate(f,u,t,.08*r(),deck+2.56,j+1)
        }
      }
      R(15,deck,0,15.2,deck+9,0,.25,gold)
      R(15,deck+1,0,24,deck+4,3.8,.21,iron)
      R(15.2,deck+9,0,24,deck+4,3.8,.057,tar)
      R(15.2,deck+9,0,7,deck+4,-1,.064,iron)
      for(let s of [-1,1]) {
        R(25,4,s*3,25,5.75,s*3,.32,iron)
        R(25,5.74,s*3,25,5.96,s*3,.47,rust)
      }
    }else{
      R(1,.44,0,5.1,7.44,3.21,.134,wood)
      R(5.1,7.44,3.21,11,.16,1,.04,iron)
      R(5.1,7.44,3.21,-4,2.44,-1,.03,iron)
      for(let j=0;j<6;j++)b(3+r()*7,.23,r()*3-1.5,.4,.32,2.19,wood,r()*.34,.25)
    }
  }
  wreck(60,308,.115,66,13.2,4.24)
  wreck(-56,304,-.4,34,8.5,1.84)
  wreck(132,314,.67,24,6.5,1.41)

  function crane(X,Z,a,height,span,fallen=false){
    const f=frame(X,Z,a),{b,R,solid,tile,vine}=f
    for(let s of [-1,1]){
      solid(5*s,.52,0,1.38,.88,12.4,iron)
      for(let k of [-1,1]){
        R(s*5,.74,k*4,s*2.7,height,k*2,.46,gold,7,.34)
        R(s*5,.74,k*4,s*3,height*.62,-k*2,.18,rust)
        f.col(s*4.77,k*3.85,1.33,1.34,.5,4)
        R(s*4,height*.52,k*3,-s*2.7,height,k*2,.163,iron)
      }
      R(s*4,height*.52,-3,s*4,height*.52,3,.32,rust)
    }
    b(0,height,0,7.35,1.29,6.68,gold)
    R(0,height+.63,0,0,height+1.61,0,3.28,iron,12)
    b(0,height+2.33,-2.36,5.43,1.59,11.44,rust)
    b(0,height+3.89,-6,5.3,2.24,4.18,silt)
    b(-2.87,height+3.93,2.68,2.17,2.6,3.5,blue)
    b(-2.87,height+4.22,4.44,1.8,1.42,.09,tar)
    b(-3.99,height+4.22,2.92,.1,1.42,2.6,tar)
    b(-2.88,height+5.28,2.78,2.64,.21,3.89,iron,0,.083)
    vine(-2.14,height+3.14,-7.97,5,1.34,PI)
    const tip=fallen?1.12:height+span*.43
    const y=t=>t<.51?height+3.21+t*span*.45:(height+3.21+span*.225)*(2-2*t)+tip*(t*2-1)
    for(let s of [-1,1]){
      R(s*1.69,height+2.66,-6,s*.86,height+13.8,-1,.24,iron)
      R(s*1.69,height+2.66,2,s*.86,height+13.8,-1,.22,gold)
      R(s*.89,height+13.8,-1,s*.79,y(fallen?.5:1)+1.4,2+span*(fallen?.5:1),.064,tar)
      for(let j=0;j<8;j++){
        const t=j/8,v=(j+1)/8,p=2+t*span,q=2+v*span,u=y(t),w=y(v),x=s*(1.55-t*.79),z=s*(1.55-v*.79)
        R(x,u,p,z,w,q,.153,gold)
        R(x,u+1.53,p,z,w+1.53,q,.13,rust)
        R(x,u+(j%2)*1.53,p,z,w+(1-j%2)*1.53,q,.094,gold)
        if(s===1)R(x,u,p,-x,u,p,.11,iron)
      }
      if(!fallen)R(s*.66,tip+.6,span+2,s*.06,height*.51,span+2,.039,tar)
    }
    if(!fallen){
      b(0,height*.51,span+2,.42,.71,.67,iron)
      R(0,height*.51-.19,span+2,0,height*.51-1.14,span+2.26,.08,rust)
      R(0,height*.51-1.12,span+2.26,0,height*.51-.88,span+2.57,.08,rust)
    }
    vine(3.21,height+1.27,1.96,5.62,1.69,H)
  }
  crane(-82,260,.27,13,28)
  crane(86,258,-.3,15,34)
  crane(-140,356,PI-.18,12,29,true)
  crane(142,358,PI+.44,11,26)
  // Finger piers separated from the coastal road by short slipways.
  for(let x of [-151,-128,-90,-71,-31,22,34,46,74,108,151]){
    const south=[-128,-71,-31,46,108].includes(x)
    const f=frame(x,south?336:280,south?PI:0)
    let L=9+r()*8
    for(let z=0;z<L;z+=.91){
      if(r()>.12)f.solid(0,.177,z,3.63,.24,.89,wood,r()*.031,0,(r()-.5)*.045)
      if(z%3<.91)for(let s of [-1,1]){
        f.R(s*1.95,-.74,z,s*1.95,.42+r(),z,.19,r()<.5?wood:iron)
        f.col(s*1.95,z,.38,.38,0,.79)
      }
    }
    for(let s of [-1,1])f.b(s*1.51,.1,L*.5,.34,.23,L,iron)
    f.sprout(1.43,.22,.46,1.1)
  }

  function locker(f,x,z,a) {
    const {b,solid,R}=f.sub(x,z,a)
    solid(0,1.14,0,2.1,1.96,.68,blue)
    for(let i=0;i<3;i++){
      const X=(i-1)*.68
      if(i===1){
        b(X,1.14,-.348,.63,1.87,.02,tar)
        b(X-.5,1.17,-.637,.63,1.87,.061,blue,1.11)
        b(X,1.71,-.51,.59,.056,.4,iron)
        b(X+.05,1.86,-.47,.36,.25,.27,wood,.21)
        R(X,.16,-.71,X,.37,-.73,.14,iron,9)
      }else{
        b(X,1.14,-.35,.631,1.88,.053,blue)
        for(let j=0;j<3;j++)b(X,1.73+j*.06,-.38,.35,.024,.016,tar)
        b(X+.21,1.21,-.39,.064,.175,.057,rust)
      }
    }
  }
  function workbench(f,x,z,a) {
    const {b,solid,R}=f.sub(x,z,a)
    solid(0,1.09,0,3.8,.14,.95,wood)
    for(let s of [-1,1]) {
      b(1.64*s,.62,0,.2,.91,.86,iron)
      b(1.64*s,1.72,.44,.081,1.28,.071,rust)
    }
    b(0,2.29,.43,3.43,.12,.42,iron)
    for(let j=0;j<6;j++){
      R(-1.28+j*.27,1.16,.19,-1.28+j*.27,1.23+r()*.24,.19,.083,r()<.5?rust:blue)
    }
    b(.96,1.35,.06,.55,.39,.51,tar,.23)
    b(.96,1.37,-.215,.35,.22,.031,0x787858,.23)
    for(let j=0;j<5;j++)b(-.43+r(),1.17+j*.005,-.19,.25,.004,.3,0xa49982,r()*PI)
    bag(f,x-1.42,z-.86,.26,wood)
  }
  function shed(X,Z,a,style,number=0){
    const f=frame(X,Z,a),{b,R,solid,tile,vine,col}=f
    const roof=style%4,W=roof===3?10:12.9,h=[7.27,5.75,8.9,5.21][roof]
    let line=x=>h+([.44*(W-Math.abs(x)),4.36*Math.cos(x*H/W),x>0?.23*(W-x):.23*(-x),x*.172][roof])
    for(let j=0;j<5;j++) {
      let z=(j-2)*6.19
      for(let s of [-1,1]){
        solid(s*W,h*.5,z,.44,h,.66,roof===2?stone:iron)
        if(roof===3)b(s*W,h+s*W*.086,z,.37,Math.abs(W*.172),.6,iron)
        if(j===4)continue
        const x=s*W,l=line(x)
        if(j!==1||s===1){
          solid(x,1.11,z+3.095,.35,1.9,6.17,silt)
          if(r()>.12){
            tile(11,[[x,2.06,z],[x,2.06,z+6.19],[x,3.89,z+6.19],[x,3.89,z]])
            col(x,z+3.095,.31,6.16,2,3.89)
          }
          if(r()>.14&&l>3.9)tile(8+(style%2),[[x,3.89,z],[x,3.89,z+6.19],[x,l,z+6.19],[x,l,z]])
        }
        R(x,h,z,x*.41,h+.3,z,.136,rust)
        if(r()>.38)vine(x+.24*s,l,z+2,1.3+r()*4,1.73,s*H)
      }
      R(-W,h,z,W,h,z,.129,iron)
      for(let i=0;i<8;i++){
        const x=(i/4-1)*W,u=x+W*.25,y=line(x),v=roof===2&&i===4?h+W*.23:line(u)
        const y0=roof===2&&i===4?h+W*.23:y,v0=roof===2&&i===3?h:v
        R(x,y0,z,u,v0,z,.114,rust)
        R(x,y0,z,u,h,z,.068,iron)
        if(j===4)continue
        let quad=[[x,y0,z],[u,v0,z],[u,v0,z+6.19],[x,y0,z+6.19]]
        if(r()>.21)tile(8+(style%2),quad)
        else{
          if(r()<.59)tile(9,[quad[0],quad[1],[u,v0-1,z+2.17]])
          R(x,y0,z,x,y0-1.59,z+4,.053,rust)
          vine(x,y0,z,r()*3.8+1,1.17)
        }
      }
      if(roof===2&&j!==4)tile(11,[[0,h,z],[0,h,z+6.18],[0,h+W*.23,z+6.18],[0,h+W*.23,z]])
    }
    for(let s of [-1,1]){
      const z=12.4*s
      for(let k of [-1,1]){
        const u=(W+4)*.5*k
        solid(u,1.25,z,W-4,2.18,.38,stone)
        tile(11,[[k*4,2.34,z],[k*W,2.34,z],[k*W,4.27,z],[k*4,4.27,z]])
        tile(10,[[k*4,4.27,z],[k*W,4.27,z],[k*W,line(k*W),z],[k*4,line(k*4),z]])
        solid(4*k,2.36,z,.33,4.43,.64,iron)
      }
      b(0,4.55,z,W*1.98,.33,.46,iron)
      if(s===-1){
        if(number){
          const label=['','东港修造厂','冷藏库    3','渔货交易厅','船舶电气'][number]
          b(0,5.46,z-.31,6.24,1.24,.16,sign(label,6.24,1.24,'#773d2f','#ddd1a9'))
        }
        for(let i=0;i<4;i++)vine(-4+r()*8,h,z-.41,1.49+r()*2,1.01,PI)
      }
      if(r()>.38){
        solid(3.13,2.41,z+s*.51,1.7,4.49,.21,blue)
        for(let y=.4;y<4.5;y+=.32)b(3.13,y,z+s*.66,1.7,.044,.09,tar)
      }
    }
    workbench(f,-W+1,7.44,H)
    locker(f,W-.72,-6.23,-H)
    scatter(f,W-2.24,5.84)
    scatter(f,-W+3,-8.6)
    if(roof===1||roof===2) {
      crate(f,6.68,5.72,H-.23,.16,style%4)
      for(let i=0;i<5;i++){
        let x=5+r()*3.4,z=-1.24+r()*2.94
        R(x,.16,z,x,1.07,z,.37,i%2===0?rust:blue,10)
        col(x,z,.71,.71,.16,1.07)
        R(x,.47,z,x,.53,z,.39,iron,10)
      }
    }else{
      for(let j=0;j<4;j++) {
        let v=f.sub(-6.07,-5+j*2.6,r()*.31)
        v.solid(0,.71,0,1.68,1.1,1.57,wood)
        for(let s of [-1,1])v.b(.54*s,.71,0,.11,1.13,1.61,iron)
      }
      bench(f,5.71,6.11,H,4)
    }
    wild.tree(X+13.67,Z+13.51,7.4+r()*5,.16)
  }
  function stacked(f,n=3){
    const {b,solid,R,vine,col}=f
    for(let i=0;i<n;i++)for(let j=0;j<3;j++){
      let x=-11.2+11.2*j,z=-10.7+4.4*i
      if(i===1&&j===1)continue
      const h=1+Math.floor(r()*3)
      for(let k=0;k<h;k++){
        crate(f,x+r()*.31,z+r()*.32,r()*.076-.038,.16+2.54*k,Math.floor(r()*4),8.65)
      }
      if(i===0)vine(x,2.53*h,z-1.26,h*1.71,1.75,PI)
    }
    if(n===1)return
    for(let i=0;i<4;i++){
      const x=-13.6+i*9,z=6.83+r()*3
      if(i===2)continue
      crate(f,x,z,.49*r(),.16,Math.floor(r()*4))
      scatter(f,x,z+2.57,5)
    }
    // A gutted mobile loading frame.
    for(let s of [-1,1]){
      solid(s*6.67,4.08,4.46,.44,8,.69,iron)
      R(s*6.67,2.68,4.46,s*6.67,.33,7.86,.19,rust)
      R(s*6.67,2.68,4.46,s*6.67,.33,1.06,.19,rust)
    }
    b(0,8.12,4.46,14,.67,.67,gold)
    b(2.16,7.63,4.46,1.3,.68,.94,iron)
    R(2.16,7.42,4.44,2.16,4.98,4.41,.054,tar)
  }
  function cylinders(X,Z,a,n=4) {
    const f=frame(X,Z,a),{b,R,solid,col,vine}=f
    for(let i=0;i<n;i++){
      let x=i%2?7:-7,z=i>1?6.29:-7.9,h=(n===4?8:14)+r()*9
      R(x,.16,z,x,h,z,4.91,i%3===0?blue:chalk,16)
      col(x,z,8.97,8.97,.16,h)
      R(x,h,z,x+.3,h+1.79,z+.19,5.14,iron,16,.47)
      R(x,h+1.67,z,x+.3,h+2.85,z+.29,.37,rust)
      for(let j=0;j<5;j++)R(x,.42+h*.21*j,z,x,.58+h*.21*j,z,4.98,j===3?rust:iron,16)
      for(let j=0;j<4;j++){
        let a=r()*PI*2
        vine(x+Math.sin(a)*5,h,z+Math.cos(a)*5,2+r()*h*.62,1.9,a)
      }
      for(let s of [-1,1])R(x+s*.36,.16,z-5.06,x+s*.36,h+.8,z-5.06,.067,iron)
      for(let y=.39;y<h;y+=.71)R(x-.36,y,z-5.06,x+.36,y,z-5.06,.034,rust)
      R(x,.72,z+5,x,4.42,z+5,.31,rust)
      R(x,4.42,z+5,0,4.42,z+5,.33,rust)
      col(x,z+5,.62,.62,.16,4.42)
    }
    if(n===2){
      crate(f,-6,9.1,.71,.16,1)
      for(let j=0;j<5;j++) {
        R(4+j*1.64,.82,4.23,4+j*1.64,.82,13.3,.68,j%2===0?rust:iron,10)
        col(4+j*1.64,8.7,1.37,9.1,.16,1.46)
      }
      scatter(f,1,7.74)
    }
  }
  function shipyard(X,Z,a) {
    const f=frame(X,Z,a),{solid,R,tile,vine,b,col}=f
    for(let s of [-1,1]){
      solid(s*5.45,.49,0,.72,.69,26.8,stone)
      for(let j=-12;j<=12;j+=3){
        solid(s*5.45,3.32,j,.33,6.35,.43,iron)
        R(s*5.45,6.38,j,s*3.1,8.46,j,.204,rust)
        R(s*3.1,8.46,j,0,9.12,j,.16,rust)
        const d=1-(j/13)**4
        R(0,.31,j,s*d*3.44,2.74,j,.117,wood)
        if(j!==12&&r()<.72) {
          tile(9,[[0,.31,j],[0,.31,j+3],[s*(1-((j+3)/13)**4)*3.44,2.74,j+3],[s*d*3.44,2.74,j]])
          col(s*d*1.53,j+1.5,2.48*d,3,.2,2.23)
        }
        if(j!==12&&r()<.44) {
          tile(8,[[s*5.45,6.38,j],[s*5.45,6.38,j+3],[s*3.1,8.46,j+3],[s*3.1,8.46,j]])
          vine(s*5.45,6.38,j,2+r()*3,1.53,s*H)
        }
      }
      for(let y of [2.41,6.4])R(s*5.45,y,-12.56,s*5.45,y,12.56,.091,iron)
      scatter(f,s*8,-7.2)
    }
    workbench(f,-9,4.4,0)
    crate(f,10.77,3.14,H,.16,2,8)
    crate(f,-10.03,9,.24,.16,1,6)
    locker(f,9.64,-11,0)
  }
  function quayYard(X,Z,a) {
    const f=frame(X,Z,a)
    for(let s of [-1,1]){
      crate(f,10.74*s,-8.1,H,.16,r()>.5?0:3,8.04)
      scatter(f,9.16*s,-2.61)
      for(let j=0;j<3;j++){
        let x=s*(4.4+j*1.37)
        f.R(x,.72,-12,x,.72,-5,.56,rust,8)
        f.col(x,-8.52,1.12,7,.16,1.28)
      }
      f.solid(8.76*s,2.62,-14.1,.33,5,.44,iron)
      f.R(8.76*s,5.03,-14.1,0,4.13,-14.1,.063,iron)
      f.vine(8.7*s,4.87,-14.1,3.82,1.26,PI)
    }
  }

  shed(-140,196,-H,0,1)
  stacked(frame(-84,196,H))
  shed(-28,196,PI,1,3)
  shipyard(28,196,-H)
  cylinders(84,196,0,4)
  stacked(frame(140,196,PI))
  shed(-140,252,PI,3)
  quayYard(-84,252,0)
  shipyard(-28,252,0)
  quayYard(84,252,0)
  shed(140,252,H,2,2)

  quayYard(-140,364,PI)
  shed(-84,364,0,2,4)
  stacked(frame(-28,364,-H))
  cylinders(28,364,H,2)
  shipyard(84,364,PI)
  quayYard(140,364,PI)
  shed(-140,420,H,1)
  shipyard(-28,420,H)
  shed(28,420,0,3)
  stacked(frame(84,420,0))
  cylinders(140,420,-H)
  shipyard(-140,476,-H)
  shed(-84,476,-H,3)
  cylinders(-28,476,PI,2)
  stacked(frame(28,476,H))
  shed(84,476,0,2)
  shed(140,476,PI,0)

  for(const {p,uv,col,idx} of plates.values()){
    const g=new T.BufferGeometry()
    for(let [k,d,size] of [['position',p,3],['uv',uv,2],['color',col,3]])g.setAttribute(k,new T.Float32BufferAttribute(d,size))
    g.setIndex(idx);g.computeVertexNormals()
    const m=new T.Mesh(g,paint)
    m.castShadow=true;m.receiveShadow=true;m.matrixAutoUpdate=false
    ctx.scene.add(m)
  }
}

