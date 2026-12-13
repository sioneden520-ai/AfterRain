import {seed,paper,texture} from './core.js'

// Eastern aviation district. Cabin shells, apron canopies and the tower glass
// share indexed meshes per city block so empty grass fields cost very little.
export function air(ctx){
  const {T,box,rod,block,wild,mat,sign}=ctx,r=seed(779429),PI=Math.PI,H=PI*.5
  const ivory=mat(0xcfcab7,'concrete'),cement=mat(0x9c9f96,'concrete'),dark=mat(0x495052,'rust'),gray=mat(0x818c8a,'rust'),blue=mat(0x466772,'rust'),rust=mat(0x965139,'rust'),wood=mat(0x8c785a,'wood'),ochre=mat(0xb28839,'rust'),tire=mat(0x2e3332,'concrete'),glass=0x263839
  const faces=new Map(),paint=new T.MeshStandardMaterial({map:ivory.map,side:T.DoubleSide,roughness:.66,metalness:.26,vertexColors:true})
  paint.customProgramCacheKey=()=>'airAlloy'
  paint.onBeforeCompile=sh=>{
   sh.uniforms.aNoise={value:ctx.noise}
   sh.vertexShader='varying vec3 aPos;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\naPos=position;')
   sh.fragmentShader='varying vec3 aPos;uniform sampler2D aNoise;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 aw=vec2(aPos.x+aPos.z*.72,aPos.y+aPos.z*.18);
    vec4 aGrime=texture2D(aNoise,aw*.22);
    vec4 aDrip=texture2D(aNoise,vec2(aPos.x+aPos.z,aPos.y)*vec2(.32,.024));
    float aSoot=smoothstep(.48,.78,aDrip.b*.5+aGrime.r*.5);
    float aLuma=dot(diffuseColor.rgb,vec3(.299,.587,.114));
    diffuseColor.rgb*=clamp(1.12-.36*aSoot+(aGrime.b-.5)*.18,.38,1.28);
   `).replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+aSoot*.28-(aLuma-.4)*.18,.26,.95);
   `).replace('#include <metalnessmap_fragment>',`
    #include <metalnessmap_fragment>
    metalnessFactor*=clamp(1.-aSoot*.75,.05,1.);
   `)
  }
  const color=new T.Color()
  let vines=0
  function section(X,Z,a=0){
    const c=Math.cos(a),s=Math.sin(a)
    const p=(x,y,z)=>[X+x*c+z*s,y,Z+z*c-x*s]
    const b=(x,y,z,w,h,d,m,yaw=0,rx=0,rz=0)=>box(...p(x,y,z),w,h,d,m,a+yaw,rx,rz)
    const ch=(x,y,z,w,h,d,m,yaw=0,rx=0,rz=0,rad=.04)=>ctx.chamfer(...p(x,y,z),w,h,d,m,a+yaw,rx,rz,rad)
    function col(x,z,w,d,y0=.16,y1=2,angle=0) {
      let [u,,v]=p(x,0,z)
      block(u,v,w,d,y0,y1,a+angle)
    }
    function S(x,y,z,w,h,d,m,yaw=0,rx=0,rz=0) {
      b(x,y,z,w,h,d,m,yaw,rx,rz); col(x,z,w,d,y-h*.5,y+h*.5,yaw)
    }
    function R(x,y,z,u,v,w,rad,m,n=6,top=rad) {rod(...p(x,y,z),...p(u,v,w),rad,m,n,top)}
    const V=(x,y,z,l,w=1.5,ang=0)=>{if(vines<100){vines++;wild.vine(...p(x,y,z),l,w,a+ang)}}
    const sprout=(x,z,size=1,y=.16)=>{let [u,,v]=p(x,0,z);wild.bush(u,v,size,y)}
    const sub=(x,z,ry)=>{let [u,,v]=p(x,0,z);return section(u,v,a+ry)}
    function tile(m,...q){
      const k=(X|0)+1000*(Z|0)
      if(!faces.has(k))faces.set(k,{pos:[],uv:[],col:[],ind:[]})
      const {pos,uv,col,ind}=faces.get(k),o=pos.length/3,dim=.76+r()*.24
      color.set(m.color||m)
      for(let j=0;j<q.length;j++){
        let [u,y,v]=p(...q[j])
        pos.push(u,y,v);uv.push((u+v*.78)/2.3,(y+v*.39)/2.3)
        let f=dim*(j<2?.83:1)
        col.push(color.r*f,color.g*f,color.b*f)
      }
      ind.push(o,o+1,o+2)
      if(q.length===4)ind.push(o,o+2,o+3)
    }
    return {b,ch,S,col,R,V,sprout,sub,tile,p}
  }
  function caseBag(f,x,z,a,m,y=.16) {
    let {ch,col,b,R}=f.sub(x,z,a)
    ch(0,y+.34,0,.49,.68,.3,m,0,0,0,.045)
    col(0,0,.49,.3,y,y+.68)
    b(0,y+.34,.15,.41,.38,.064,m)
    b(0,y+.45,0,.51,.041,.33,tire)
    for(let s of [-1,1])R(s*.104,y+.68,0,s*.104,y+.88,0,.014,dark)
    R(-.104,y+.88,0,.104,y+.88,0,.023,tire)
  }
  function plane(X,Z,a,burnt){
    const f=section(X,Z,a),{b,S,R,V,col,sprout,tile}=f
    const stripe=burnt?rust:blue
    const ring=(z,j,t=0)=>{
      const w=z<-10?Math.max(.15,1-((-10-z)/6)**2):z>9?Math.max(.16,1-(z-9)*.117):1
      const kink=z>=5.6?(z-4)*.17:0
      return [2.26*w*Math.cos(j*PI/8)+kink,1.57+Math.max(0,z-9)*.2+2.18*w*Math.sin(j*PI/8)+t,z]
    }
    const panels=[[-16,-15],[-15,-13],[-13,-11],[-11,-8],[-8,-5],[-5,-2],[-2,1],[1,3.8],[5.6,8],[8,11],[11,14],[14,16]]
    for(let [z,u] of panels) {
      let side=ring(z,0),other=ring(u,0)
      for(let j=0;j<16;j++) {
        const panel=[ring(z,j),ring(u,j),ring(u,j+1),ring(z,j+1)]
        const front=z===-15||z===-13
        if((j===0||j===7)&&z===-8)continue
        if(j>=10&&j<=13&&z>=-11&&z<11)continue
        if(j>0&&j<7&&((z===1||z===5.6||burnt&&r()<.21)||r()<.05)){
          panel[1][1]-=.41
          if(r()>.49)tile(j%2?gray:rust,panel[0],panel[1],panel[3])
          if(j%2===0)R(...panel[0],...panel[1],.035,rust)
          continue
        }
        let m=(front&&j>=1&&j<=6&&z===-15)?glass:j===0||j===7?stripe:j>8?gray:ivory
        if(burnt&&z>1)m=dark
        tile(m,...panel)
        if(z===5.6||z===1||z===-11||z===-5)R(...panel[z===1?1:0],...panel[z===1?2:3],.056,dark)
      }
      if(z===-8||z===1||z===5.6)continue
      if(z>=-11&&u<=11)for(let s of [-1,1]){
        let x=(s>0?side[0]+other[0]:ring(z,8)[0]+ring(u,8)[0])*.5
        col(x,(u+z)*.5,.34,u-z,.16,3.44)
      }
    }
    S(0,.248,-3.69,3.82,.176,14.87,dark)
    S(.71,.248,8.33,3.82,.176,5.51,dark,-.154)
    col(0,-13.1,3.2,4.4,.15,3.1)
    col(1.69,13.07,2.56,4.5,.34,3.6)
    for(let s of [-1,1]) {
      for(let z=-10.64;z<10;z+=.91) {
        if(z>-8&&z<-5||z>3.44&&z<5.64)continue
        const [x,y]=ring(z,s>0?.46:7.54)
        b(x+.062*s,y,z,.086,.441,.358,glass,0,0,s*.156)
        if(z<-8.63||z>8.7||r()<.37)continue
        const u=(z>5.6?(z-4)*.17:0)+1.15*s
        S(u,.68,z,.99,.24,.66,blue)
        b(u,1.16,z+.29,.99,.95,.18,r()>.62?gray:dark,0,r()*.31)
        b(u,.47,z,.72,.26,.38,ironColor())
      }
      const A=[2*s,1.36,-4.32],B=[15.9*s,1.72,2.45],C=[15.9*s,1.8,4.14],D=[2*s,1.56,2.93]
      if(s===1||!burnt) {
        tile(ivory,A,B,C,D);tile(gray,[2*s,.91,-4.32],[15.9*s,1.56,2.45],B,A)
        tile(gray,[2*s,1.18,2.93],[15.9*s,1.59,4.14],C,D)
        tile(stripe,B,C,[16.35*s,3.22,4.13],[16.4*s,3.04,3.53])
        R(...A,...B,.14,gray,7,.096)
        for(let i=0;i<6;i++) {
          const u=2+i*2.31,v=u+2.29
          let z=2.92+i*.21
          tile(i%3===0?gray:ivory,[u*s,1.52,z],[v*s,1.59,z+.21],[v*s,1.24,z+.78],[u*s,1.2,z+.67])
          let mid=(u+v)*.5
          col(mid*s,(-4.3+i*1.12+z+.82)*.5,2.31,z+4.3-i*1.12+.6,1.22,1.81)
        }
      }else{
        tile(ironColor(),A,[s*7,.16,-1],[s*6,.3,1.91],D)
        col(s*4,-.54,4.29,3.71,.12,1.4)
      }
      const x=6.36*s
      R(x,1.01,-4.45,x,1.06,-.38,1.03,gray,16,.68)
      R(x,1.01,-4.57,x,1.01,-4.46,1.05,ivory,16)
      R(x,1.01,-4.6,x,1.01,-4.58,.91,tire,16)
      for(let j=0;j<15;j++){
        const a=j*PI*2/15
        tile(gray,[x,1.01,-4.64],[x+.83*Math.cos(a),1.01+.83*Math.sin(a),-4.64],[x+.76*Math.cos(a+.28),1.01+.76*Math.sin(a+.28),-4.71])
      }
      R(x,1.01,-4.62,x,1.01,-4.93,.246,dark,9,.071)
      col(x,-2.53,1.85,4.22,.16,2)
      tile(gray,[.98+1.57*s,3.16,11],[1.68+6.6*s,3.58,14.15],[1.68+6.56*s,3.64,15.5],[1.47+1.08*s,3.57,14.07])
      V(s*2.28,3.18,-10.33,2.91,1.45,s*H)
      sprout(s*4.25,-2.47,1.12)
    }
    for(let s of [-1,1]) {
      const o=.12*s
      tile(stripe,[1.17+o,3.61,8.2],[1.92+o,3.26,15.46],[2.43+o,10.22,16.29],[2.37+o,10.22,14.08])
      tile(ivory,[1.68+o,6.11,10.74],[1.99+o,4.83,15.57],[2.17+o,6.94,15.92],[2.07+o,7.77,12.28])
    }
    R(1.15,3.56,8.17,2.4,10.21,14.16,.11,gray)
    if(!burnt) {
      caseBag(f,-2.58,5.02,.68,ochre)
      caseBag(f,3.47,6.41,.84,rust)
    }
    for(let i=0;i<24;i++)b(r()*8-4,.21+r()*.16,3.91+r()*2.57,.14+r()*.42,.09,.55,r()>.68?dark:ivory,r()*PI,r(),r())
    function ironColor(){return burnt?rust:gray}
  }
  plane(308,364,.067,false)
  plane(420,252,-1.43,true)

  function flights(){
    const c=paper(768,448)
    c.fillStyle='#192224';c.fillRect(0,0,768,448)
    c.fillStyle='#cbb977';c.font='bold 34px Microsoft YaHei';c.fillText('出发  DEPARTURES         T 1',31,51)
    for(let i=0;i<8;i++){
      c.fillStyle='#283332';c.fillRect(21,67+46*i,728,39)
      c.font='bold 24px monospace';c.fillStyle='#a1aca2'
      c.fillText(['06:10  BH 271   江洲     B01','06:20  DT 103   金港     A02','06:35  CX 506   滨海     B05','06:45  LS 359   山城     A01','07:10  DT 119   云川     A03','07:15  ZG 626   明州     B06','07:30  LS 721   海林     A05','07:55  BH 654   北川     A06'][i],35,94+46*i)
      c.fillStyle=i>0?'#ce8664':'#c3af73';c.fillText(i>0?'取消   CNL':'延误   DLY',536,94+46*i)
    }
    for(let i=0;i<1420;i++){
      c.fillStyle=r()<.53?'#070a09':'#a3a289';c.globalAlpha=r()*.4;c.fillRect(r()*768,r()*448,1+r()*4,1+r()**4*66)
    }
    return new T.MeshLambertMaterial({map:texture(c,4)})
  }
  function terminal(){
    const f=section(364,420),{b,S,R,V,col,tile,sprout}=f
    const roof=(x,z)=>8.54+.019*x*x+z*.14
    for(let i=0;i<8;i++) {
      let x=-16+4*i,u=x+4
      for(let j=0;j<6;j++){
        let z=-15+j*5,v=z+5
        let q=[[x,roof(x,z),z],[u,roof(u,z),z],[u,roof(u,v),v],[x,roof(x,v),v]]
        R(...q[0],...q[1],.13,gray)
        R(...q[0],...q[3],.157,gray)
        if((i===4||i===5)&&j<4||r()<.21){
          if(j%2)tile(blue,q[0],q[1],[u,q[1][1]-1,z+2.7])
          V(...q[3],1.54+r()*3.4,1.52)
        }else tile(j%3===0?gray:ivory,...q)
      }
      R(x,roof(x,15),15,u,roof(u,15),15,.32,blue)
      for(let s of [-1,1]){
        const z=12*s,y=roof(x,z),h=roof(u,z)
        if(Math.abs(x+2)>4){
          S(x+2,.84,z,4,1.36,.34,cement)
          if(r()>.28){
            tile(glass,[x,1.52,z],[u,1.52,z],[u,4.4,z],[x,4.4,z])
            col(x+2,z,4,.34,1.52,4.4)
          }
          S(x,2.4,z,.15,4.44,.15,dark)
        }
        if(r()>.44)tile(blue,[x,4.4,z],[u,4.4,z],[u,h,z],[x,y,z])
        R(x,4.4,z,x,y,z,.117,dark)
      }
    }
    for(let s of [-1,1]){
      b(0,4.39,12*s,32,.32,.54,dark)
      for(let z of [-11,-3,5,11]){
        const x=11*s
        R(x,.16,z,x,6.42,z,.4,cement,9,.29)
        col(x,z,.81,.81,.16,6.42)
        for(let t of [-1,1]) {
          R(x,4.27,z,x+t*4,roof(x+t*4,z),z,.23,ivory)
          R(x,5.2,z,x,roof(x,z+t*3),z+t*3,.173,cement)
        }
        V(x+.35,6.65,z,2+r()*3,1.5,s*H)
      }
      for(let j=0;j<6;j++){
        let z=-12+j*4,x=16*s
        if(j!==3)S(x,2.45,z+2,.47,4.57,4,cement)
        if(j!==5&&r()>.3)tile(blue,[x,4.7,z],[x,4.7,z+4],[x,roof(x,z+4),z+4],[x,roof(x,z),z])
        R(x,.16,z,x,roof(x,z),z,.13,gray)
      }
      for(let j=0;j<4;j++)sprout(s*(9+r()*5),8+r()*4,1.12)
    }
    b(0,6.21,12.37,12.52,2.08,.27,sign('东 湾 国 际 机 场    T1',12.52,2.08,'#314450','#cfb77e'))
    b(0,4.12,-11.72,7.27,1.29,.19,sign('登机口   A 1 – 6    ↑',7.27,1.29,'#253638','#cbbd8c'))
    b(-8.31,4.15,-7.68,6.61,3.83,.24,flights())
    for(let x of [-10.76,-5.89])R(x,5.98,-7.68,x,roof(x,-7.68),-7.68,.041,dark)
    for(let j=0;j<4;j++){
      const x=-5.45-2.76*j
      S(x,.72,-5.65,1.89,1.13,1.29,blue)
      b(x,1.3,-5.67,1.93,.16,1.36,wood)
      b(x,1.61,-5.47,.66,.49,.22,dark,.08,0,r()*.31)
      S(x-1.37,.46,-6,.76,.59,3,tire)
      if(j!==0)caseBag(f,x-1.36,-5.65,.18,j%2===0?ochre:wood,.77)
      for(let i=0;i<3;i++){
        R(x,.16,-2.61+i*2.47,x,1.15,-2.61+i*2.47,.042,dark)
        R(x,.16,-2.61+i*2.47,x,.24,-2.61+i*2.47,.21,dark)
        col(x,-2.61+i*2.47,.15,.15,.16,1.15)
      }
    }
    for(let j=0;j<3;j++){
      const z=1+j*3.12
      S(8.13,.53,z,7.68,.12,.49,dark)
      for(let i=0;i<9;i++){
        const x=4.81+i*.83
        if(r()>.12)b(x,.61,z,.78,.11,.62,blue)
        if(r()>.26)b(x,1.01,z+.33,.78,.82,.08,blue,0,.19)
        R(x-.39,.59,z+.33,x-.39,.91,z-.13,.034,gray)
      }
      for(let x of [5,8,11])b(x,.34,z,.15,.38,.38,dark)
    }
    for(let x of [5.45,8.75,12.05]) {
      for(let s of [-1,1])S(x+s*.71,1.38,-5.88,.18,2.45,.69,gray)
      b(x,2.64,-5.88,1.6,.33,.79,blue)
    }
    for(let i=0;i<4;i++)caseBag(f,6.68+r()*4,1.66+r()*4,r()*PI,i%2?rust:wood)
    for(let i=0;i<29;i++)b(-4-r()*6,.178+r()*.02,3+r()*5,.22,.006,.31,0xb6b099,r()*PI)
  }
  terminal()
  function control(){
    const f=section(420,420),{b,S,R,col,V,tile,sprout}=f
    R(0,.16,0,0,26.8,0,3.86,cement,12,2.76)
    col(0,0,6.83,6.83,.16,26.8)
    for(let i=0;i<6;i++)R(0,4.2*i+.25,0,0,4.2*i+.59,0,4.02-.176*i,i%2===0?rust:dark,12)
    R(0,23.72,0,0,27,0,2.92,ivory,12,7.01)
    R(0,27.04,0,0,27.56,0,7.31,dark,12)
    R(0,31.25,0,0,32.02,0,6.94,gray,12)
    R(0,32.02,0,0,33.05,0,6.46,blue,12,3.1)
    for(let i=0;i<12;i++){
      const P=(j,y,t)=>[Math.cos(j*PI/6)*t,y,Math.sin(j*PI/6)*t]
      let q=[P(i,27.5,4.91),P(i+1,27.5,4.91),P(i+1,31.29,6.42),P(i,31.29,6.42)]
      if(i%4!==2)tile(glass,...q)
      R(...q[0],...q[3],.109,dark)
      R(...P(i,27.47,7.23),...P(i,28.59,7.23),.038,rust)
      if(i%4!==1)R(...P(i,28.59,7.23),...P(i+1,28.59,7.23),.047,rust)
      if(i%2===0)V(...P(i,27.36,7.3),3+r()*6,1.44,H-i*PI/6)
    }
    R(0,32.44,0,1.27,41.48,-.31,.25,rust,7,.097)
    R(-4,38.73,-.24,5.91,38.13,-.29,.113,dark)
    for(let i=0;i<9;i++)b(-3.12+i,38.51-i*.06,-.29,.089,.092,2.13,dark)
    for(let s of [-1,1]){
      S(s*9.58,2.16,-4,4.74,4,14.31,cement)
      b(s*9.58,4.19,-4,5.44,.3,14.94,dark)
      b(s*9.58,1.35,3.19,1.63,2.39,.14,blue)
      for(let j=0;j<4;j++){V(s*(7.63+r()*3.91),4.4,3.54,2+r()*2,1.33);sprout(s*(6+r()*6),6+r()*2,1.4)}
      wild.tree(420+s*12,431,10,.16)
    }
  }
  control()

  function hangar(X,Z,a,half){
    const f=section(X,Z,a),{b,S,R,col,tile,V,sprout}=f
    const roof=x=>4.61+Math.sqrt(1-(x/14.51)**2)*7.24
    for(let i=0;i<6;i++) {
      const z=5*i-12.5
      for(let j=0;j<10;j++){
        const x=-14.5+2.9*j,u=x+2.9
        if(half&&j<5&&i>2)continue
        const y=roof(x),v=roof(u)
        R(x,y,z,u,v,z,.16,gray)
        if(i%2===0)R(x,y,z,u,v-.7,z,.066,rust)
        if(i<5){
          if(r()>.26)tile(j%3===0?gray:blue,[x,y,z],[u,v,z],[u,v,z+5],[x,y,z+5])
          else if(j%2===0)tile(gray,[x,y,z],[u,v,z],[u,v-1.42,z+3.41])
        }
        if(i===0||i===5&&r()>.3)tile(blue,[x,4.87,z],[u,4.87,z],[u,v,z],[x,y,z])
      }
      for(let s of [-1,1]){
        S(14.5*s,2.52,z,.47,4.81,.59,gray)
        if(i!==5&&!(half&&s===-1&&i>2)) {
          S(14.5*s,1.52,z+2.5,.42,2.72,5,cement)
          if(r()>.35)tile(glass,[14.5*s,2.88,z],[14.5*s,2.88,z+5],[14.5*s,4.81,z+5],[14.5*s,4.81,z])
        }
      }
      if(!half||i<=2)R(-14.53,4.87,z,14.53,4.87,z,.136,gray)
    }
    for(let s of [-1,1]){
      S(s*10.88,2.53,-12.5,7.22,4.71,.56,blue)
      S(s*11.54,2.53,12.5,5.92,4.71,.56,blue)
      for(let j=0;j<7;j++){
        const x=s*(2+r()*10)
        V(x,roof(x),12.8,r()*4+2,1.4)
      }
      for(let i=0;i<5;i++){
        const x=s*(6+r()*6),z=5+r()*4
        S(x,.71,z,1.22,1.1,1.44,wood,r()*.31)
        sprout(x,z+1.36,.71)
      }
    }
    R(0,7.24,-11,0,7.24,2.52,.157,ochre)
    R(0,7.18,-.21,.13,3.83,-.2,.047,rust)
    S(-9,.61,-3,3.41,.92,2.76,dark)
    R(-9,1.97,-4.32,-9,1.97,-2.16,.94,gray,11)
    R(-9,1.97,-4.41,-9,1.97,-4.32,.81,tire,11)
    for(let i=0;i<3;i++)S(6.41+i*2.18,1.19,-9.41,1.98,2.05,.94,blue)
    if(!half)b(0,6.51,12.7,7.83,1.49,.21,sign('机 务   04',7.83,1.49,'#43555a','#d7ccaa'))
  }
  hangar(196,252,H,false)
  hangar(476,364,-H,true)
  hangar(252,420,0,true)
  function apron(X,Z,a,n) {
    const f=section(X,Z,a),{b,S,R,col,V,sprout}=f
    for(let j=0;j<n;j++){
      const v=f.sub(-10.68+j*8,2+r()*3,r()*.37)
      v.S(0,.71,0,2.43,.47,5.2,gray)
      for(let s of [-1,1]){
        for(let k of [-1,1]){
          v.R(s*1.14,.55,k*1.57,s*1.35,.55,k*1.57,.42,tire,10)
          v.R(s*1.35,.55,k*1.57,s*1.41,.55,k*1.57,.17,ironTone(),8)
          v.R(s*1.14,.89,k*2.53,s*1.14,2.79,k*2.53,.08,gray)
        }
        v.b(s*1.16,1.38,0,.1,.91,4.96,blue)
      }
      if(j%2===0)v.b(0,2.83,0,2.49,.17,5.31,ivory,0,.04)
      else v.R(-1.07,2.74,2.51,.91,1.46,2.54,.065,rust)
      for(let k=0;k<3;k++)caseBag(v,r()*1.3-.64,-1.34+k*1.27,r()*1.74,k%2===0?wood:ochre,.96)
      sprout(-11+j*8,9,1.42)
    }
    for(let s of [-1,1]) {
      S(11.48*s,1.26,-9.47,3.36,2.22,3.87,cement)
      b(11.48*s,2.41,-9.47,3.77,.25,4.31,gray)
      b(11.48*s,1.34,-7.48,1.84,1.23,.1,blue)
      R(11.48*s,2.53,-9.47,11.48*s+.11,8.35,-9.7,.089,dark)
      V(11.48*s+.5,2.42,-7.29,1.86,1.5)
      wild.tree(X+13.31*s,Z+12.85,9+r()*4,.16)
    }
    function ironTone(){return r()<.5?rust:gray}
  }
  apron(364,476,PI,4)
  apron(364,364,0,3)
  apron(308,252,-H,2)
  apron(420,364,H,4)

  // Keep the remaining grass lots open, with threshold bars, approach lights
  // and a row of ruined navigation masts visible from the river.
  for(let X=196;X<=476;X+=56){
    const {S,b,R,col,sprout}=section(X,196)
    for(let s of [-1,1]){
      b(0,.183,12.7*s,33.2,.022,.28,ivory)
      for(let j=-15;j<=15;j+=6){
        R(j,.16,14*s,j,.56,14*s,.132,dark)
        R(j,.56,14*s,j,.76,14*s,.119,ochre)
      }
      if(X===196||X===476)for(let j=0;j<6;j++)b(0,.183,(j*1.76+1.52)*s,14.41,.03,1.09,ivory)
      else{
        b(8.67*s,.184,0,7.18,.029,.35,ivory)
        b(11.28*s,.183,7.53*s,5.72,.026,1.22,ivory)
      }
      sprout(11.21*s,13.66*s,1.06)
    }
  }
  function signal(X,Z,tall){
    const f=section(X,Z),{b,S,R,V,col,sprout}=f,h=tall?18.41:8.71
    S(0,.54,0,4.3,.77,4.3,cement)
    for(let i=0;i<4;i++){
      const a=i*H,x=Math.cos(a)*2,z=Math.sin(a)*2
      R(x,.87,z,x*.41,h,z*.41,.134,rust)
      for(let j=0;j<6;j++){
        const y=.86+j*(h-.86)/6,u=1-j*.098,v=u-.098
        R(x*u,y,z*u,-z*v,y+(h-.86)/6,x*v,.067,j%2===0?ivory:rust)
        R(x*u,y,z*u,-z*u,y,x*u,.066,gray)
      }
      if(tall)R(x*.49,h*.88,z*.49,x*5,.22,z*5,.027,dark)
      col(x, z,.24,.24,.16,h)
      sprout(x*1.55,z*1.55,1.22)
    }
    if(tall){
      S(0,h,0,4.09,.49,3.63,dark)
      for(let i=-6;i<=6;i++){
        let z=i*i*.06
        R(i,h+.36,z,i,h+4.81,z+.42,.091,rust)
        if(i!==6)for(let j=0;j<4;j++)R(i,h+.59+j*1.14,z+j*.11,i+1,h+.59+j*1.14,(i+1)**2*.06+j*.11,.044,gray)
      }
      R(0,h+2.13,0,0,h+2.13,4.92,.17,dark)
    }else{
      R(0,h,0,0,h+3.7,0,.12,dark)
      for(let j=0;j<6;j++)R(j*.81,h+3.64-j*.23,.17*j,(j+1)*.81,h+3.41-j*.23,.17*(j+1),.59-j*.058,j%2===0?rust:ivory,9,.54-j*.058)
    }
  }
  signal(196,420,true)
  signal(476,252,true)
  signal(252,252,false)
  signal(420,476,false)
  signal(196,364,false)
  for(const [x,z] of [[196,476],[252,476],[308,476],[476,420],[476,476],[252,364],[364,252],[308,420]]) {
    const f=section(x,z)
    for(let i=0;i<4;i++){
      const X=-13.21+i*8.81,h=3.74+r()*2
      f.R(X,.16,-11,X,h,-11,.14,gray)
      f.col(X,-11,.33,.33,.16,h)
      f.b(X,h,-11,5.44,.23,.26,rust)
      for(let j=0;j<4;j++)f.b(X-2.24+j*1.48,h+.19,-11,.44,.33,.39,dark)
      f.sprout(X,-11,1.2)
    }
    if(x===196||x===476)wild.tree(x+11.47,z+8.41,11.96,.16)
  }
  for(const {pos,uv,col,ind} of faces.values()){
    const g=new T.BufferGeometry()
    for(let [k,d,size] of [['position',pos,3],['uv',uv,2],['color',col,3]])g.setAttribute(k,new T.Float32BufferAttribute(d,size))
    g.setIndex(ind);g.computeVertexNormals()
    const m=new T.Mesh(g,paint)
    m.castShadow=true;m.receiveShadow=true;m.matrixAutoUpdate=false
    ctx.scene.add(m)
  }
}

