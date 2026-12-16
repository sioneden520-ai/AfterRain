// Western riverbank athletic park, abandoned refuge and the last floodlit pitch.
import {seed,paper,texture} from './core.js'
export function sport(ctx){
  const {T,mat,wild,sign}=ctx, F=.16, r=seed(3381005),R=(a,b)=>a+r()*(b-a),pick=a=>a[Math.floor(r()*a.length)],pi=Math.PI,half=pi/2,both=[-1,1];
  const grey=mat(0x918b7c,'concrete'), plaster=mat(0xb9b098,'concrete'),ash=mat(0x70695e,'concrete'),rust=mat(0x835338,'rust'),char=mat(0x322c26,'rust'),iron=mat(0x67665c,'rust'),oak=mat(0x765741,'wood'),red=mat(0x873727,'wood'),jade=mat(0x4e6d66,'rust'),white=mat(0xd0c8b0,'concrete'),glass=mat(0x6d8e8c,'glass'), canvas=mat(0x8c8460,'concrete');
  let X,Z,s,c,rot;
  function site(x,z,a=0){X=x;Z=z;rot=a;s=Math.sin(a);c=Math.cos(a)}
  const xx=(x,z)=>X+c*x+s*z, zz=(x,z)=>Z+c*z-s*x;
  function B(x,y,z,w,h,d,m,a=0,b=0,t=0){ctx.box(xx(x,z),y+F,zz(x,z),w,h,d,m,rot+a,b,t)}
  function A(x,y,z,u,v,t,w,m,n=6,w2=w){ctx.rod(xx(x,z),y+F,zz(x,z),xx(u,t),v+F,zz(u,t),w,m,n,w2)}
  function H(x,z,w,d,h,a=0,y=0){ctx.block(xx(x,z),zz(x,z),w,d,y+F,y+F+h,rot+a)}
  function solid(x,z,w,h,d,m,a=0){B(x,h/2,z,w,h,d,m,a);H(x,z,w,d,h,a)}
  function V(x,y,z,l,w=1.27,a=0){wild.vine(xx(x,z),y+F,zz(x,z),l,w,a+rot)}
  function tree(x,z,h){wild.tree(xx(x,z),zz(x,z),h,F)}
  function bush(x,z,size){wild.bush(xx(x,z),zz(x,z),size,F)}
  function floor(kind){
    let p=paper(768,1024),g=seed(7102+kind);
    const line=(x,y,u,v)=>{p.beginPath();p.moveTo(x,y);p.lineTo(u,v);p.stroke()};
    const circle=(x,y,t,a=0,b=pi*2)=>{p.beginPath();p.arc(x,y,t,a,b);p.stroke()};
    p.fillStyle=['#575941','#7b4836','#3c5a51','#467270'][kind];p.fillRect(0,0,768,1024);
    p.lineWidth=4;p.strokeStyle='#c0b995';p.fillStyle='#774934';
    if(kind===3){
      p.strokeStyle='#a1b5a2';p.lineWidth=.73;
      for(let x=0;x<768;x+=16)line(x,0,x,1024);
      for(let z=0;z<1024;z+=16)line(0,z,768,z);
      p.strokeStyle='#203c43';p.lineWidth=14;
      for(let x=64;x<768;x+=128){
        line(x,52,x,972);line(x-32,52,x+32,52);line(x-32,972,x+32,972)
      }
    }else{
      p.strokeRect(54,48,660,928);line(54,512,714,512);
      if(kind!==2)circle(384,512,103);
      if(kind===2){p.strokeRect(133,48,502,928);p.strokeRect(133,253,502,518);line(384,253,384,771)}
      else for(let j=0;j<2;j++){
        p.save();if(j){p.translate(768,1024);p.rotate(pi)}
        if(kind===1){
          p.fillRect(276,48,216,185);p.strokeRect(276,48,216,185);
          circle(384,233,72);circle(384,93,277,0,pi);line(107,48,107,93);line(661,48,661,93)
        }else{
          p.strokeRect(187,48,394,154);p.strokeRect(287,48,194,61);circle(384,147,77,pi*.255,pi*.745)
        }
        p.restore()
      }
    }
    for(let i=0;i<393;i++){
      let x=g()*768,y=g()*1024,t=3+g()*76;
      p.fillStyle=pick(['#35371e4a','#302b1e49','#5757346b','#a89b6638']);
      for(let j=0;j<21;j++){
        p.fillRect(x,y,1+g()**2*t*.5,1+g()**2*t*.34);
        x+=g()*t*.5-t*.25;y+=g()*t*.5-t*.25
      }
    }
    for(let j=0;j<46;j++){
      let x=g()*768,y=g()*1024,a=g()*2*pi;
      p.strokeStyle='#191912ad';p.lineWidth=.62+g()*2.2;
      for(let i=0;i<37;i++){
        let u=x+g()*7*Math.sin(a),v=y+g()*7*Math.cos(a);
        line(x,y,u,v);x=u;y=v;a+=g()-.5
      }
    }
    let img=p.getImageData(0,0,768,1024);
    for(let i=0;i<img.data.length;i+=4){let a=g()*42-21;img.data[i]+=a;img.data[i+1]+=a;img.data[i+2]+=a}
    p.putImageData(img,0,0);
    const matCourt=new T.MeshStandardMaterial({map:texture(p,8),roughness:kind===3?.38:.94});
    matCourt.customProgramCacheKey=()=>'sportCourt'+kind;
    if(ctx.noise)matCourt.onBeforeCompile=sh=>{
      sh.uniforms.cNoise={value:ctx.noise};
      sh.vertexShader='varying vec3 cPos;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\ncPos=(modelMatrix*vec4(transformed,1.)).xyz;');
      sh.fragmentShader='varying vec3 cPos;uniform sampler2D cNoise;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        vec4 cA=texture2D(cNoise,cPos.xz*.068);
        vec4 cB=texture2D(cNoise,cPos.xz*.29);
        float cMoss=smoothstep(.50,.72,cA.g*.46+cB.r*.34+cA.r*.20);
        float cDamp=smoothstep(.44,.76,cA.b*.58+cB.g*.42);
        diffuseColor.rgb*=clamp(1.06-.28*cDamp+(cB.b-.5)*.22,.42,1.18);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.052,.072,.024)*(.65+cB.g*.6),cMoss*.78);
      `).replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor+cMoss*.22-cDamp*.34,.22,.97);
      `).replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        float cFade=smoothstep(32.,4.,length(vViewPosition));
        normal=normalize(normal+mat3(viewMatrix)*vec3(cB.a-.5,0.,cB.b-.5)*.09*cFade);
      `);
    };
    return matCourt
  }
  const courts=[0,1,2,3].map(floor);
  const refugeBoard=sign('临 川 市 应 急 避 难 场 所',9,1.19,'#384a40','#c3c0a3');
  function bench(x,z,a=0){
    B(x,.49,z,3.47,.16,.51,oak,a);
    B(x+.23*Math.sin(a),.83,z+.23*Math.cos(a),3.46,.51,.096,oak,a,-.17);
    for(let i of both)B(x+i*1.41*Math.cos(a),.21,z-i*1.41*Math.sin(a),.17,.43,.45,iron,a);
    H(x,z,3.47,.6,1.13,a)
  }
  function debris(x,z,rad,n=10){
    for(let j=0;j<n;j++){
      const a=R(-pi,pi),t=r()**.57,dx=x+Math.sin(a)*t*rad,dz=z+Math.cos(a)*t*rad;
      const sz=R(.42,1.04)*(1.14-.75*t)*Math.min(rad,2);
      B(dx,sz*.28*(1-t),dz,sz,R(.21,.57)*sz,sz*R(.31,.91),pick([ash,oak,grey,plaster,rust]),R(-pi,pi),R(-.68,.64),R(-.42,.73))
    }
    if(rad>1.3)H(x,z,rad*.93,rad*.98,.63);
    bush(x+.34,z,.87)
  }
  function flood(x,z,h=18){
    const t=R(-.63,.32),u=x+t;
    A(x,0,z,u,h,z,.29,iron,9,.16);H(x,z,.63,.63,h);
    A(x,0,z,x,.94,z,.52,grey,8,.39);
    B(u,h,z,3.64,1.63,.19,char,0,.24);
    for(let i=-2;i<=2;i++)for(let j of both){
      if(r()<.25)continue;
      let y=h+j*.38;
      A(u+i*.67,y,z+.08,u+i*.67,y-.086,z+.36,.213,iron,8,.298);
      A(u+i*.67,y-.087,z+.37,u+i*.67,y-.091,z+.41,.26,r()<.43?glass:char,8)
    }
    V(x,3.32,z+.41,3.27,.91)
  }
  function stadium(){
    B(0,.011,0,16.9,.027,30.92,courts[0]);
    const agedSeat=seed(75165);
    for(let f of both){
      const x=f*9.38;
      for(let j=0;j<9;j++){
        const y=.44+.518*j,u=x+f*j*.82;
        for(let l of both){
          const z=7.21*l;
          if(f>0&&l===-1&&j>5)continue;
          B(u,y*.5,z,.86,y,12.85,grey);
          B(u,y+.17,z,.49,.21,12.43,j<4?jade:red);
          for(let k=-8;k<=8;k++){
            let a=agedSeat();
            if(a<.14||k===1)continue;
            B(u+.21*f,y+.46,z+k*.71,.137,.49,.607,a<.2?grey:j<4?jade:red,a<.27?.16:0,0,a<.21?.92:-f*.12);
          }
          if(j===0)H(f*12.69,z,7.44,12.96,5.1)
        }
      }
      for(let j=0;j<5;j++){
        const z=-13.63+j*6.79;
        if(f===1&&j===0)continue;
        solid(f*16.02,z,.39,8.52,.46,iron);
        A(f*16.02,6.12,z,f*11.37,9.43,z,.115,rust);
        A(f*16.02,8.19,z,f*7.42,10.06,z,.154,iron);
        if(f===1&&j===1)continue;
        if(j>0){
          B(f*12.19,9.44,z-3.39,9.48,.21,6.83,j===4?jade:iron,0,0,-.196*f);
          A(f*7.58,10.21,z-6.81,f*7.58,10.21,z,.116,jade);
          V(f*7.61,10.23,z-1.42,R(2.18,7.46),1.96,-f*half)
        }
      }
      flood(f*15.61,15.22,22.17);flood(f*12.41,-15.08,f<0?23.41:11.42)
    }
    for(let f of both){
      solid(f*3.66,-15.1,.38,11.02,.37,iron);
      solid(f*2.39,-12.99,.113,2.38,.12,white);
      A(f*2.39,2.38,-12.99,f*2.39,0,-14.54,.063,iron);
      A(f*3.66,4.14,-15.11,0,8.02,-15.11,.132,rust)
    }
    B(0,2.38,-12.99,4.94,.137,.12,white);
    B(0,8.95,-15.09,12.34,5.16,.54,char);
    B(-.07,10.72,-14.8,11.99,1.32,.08,sign('临 川 市 体 育 中 心',11.99,1.32,'#334640','#d2c997'));
    B(0,8.34,-14.793,11.59,2.18,.12,sign('主 场   2   :   1   客 场',11.59,2.18,'#222622','#c6a168'));
    for(let i=0;i<5;i++)V(R(-6.07,5.88),11.51,-14.52,R(2.14,8.28),R(.88,2.11));
    B(10.73,2.39,-8.13,8.43,.31,5.2,iron,.15,.13,.53);
    debris(8.69,-8.43,2.42,17);tree(4.93,8.51,12.13);
    for(let i of both){
      B(6.91*i,1.62,14.61,2.22,3.24,2.14,grey);H(6.91*i,14.61,2.22,2.14,3.24);
      B(6.91*i,2.03,15.72,1.68,.88,.13,char);B(6.91*i,3.26,14.61,3.01,.26,2.92,jade);
      B(6.91*i,1.61,15.81,1.76,.12,.43,iron)
    }
  }


  function ballpark(kind){
    let basket=kind===1;
    B(0,.01,0,17.92,.025,30.77,courts[kind]);
    for(let i of both){
      if(basket){
        solid(0,i*15.32,.19,2.96,.21,jade);
        A(0,2.39,i*15.32,0,3.54,i*13.72,.094,iron);
        B(0,3.44,i*13.71,1.96,1.27,.13,white,0,i*.16);
        B(0,3.49,i*13.59,.66,.54,.11,jade,0,i*.16);
        for(let l=0;l<9;l++){
          const at=j=>[.249*Math.sin(j*pi*2/9),3.08,i*(13.31+.249*Math.cos(j*pi*2/9))];
          A(...at(l),...at(l+1),.027,rust)
        }
      }else{
        solid(i*7.68,0,.097,1.13,.098,jade);
        for(let n=0;n<3;n++)A(i*7.68,1.11-n*.19,0,i*(n===0?.73:2.16),.32-n*.14,.28,.014,char);
        for(let j=0;j<12;j++){
          let x=i*(7.51-.51*j),h=1.09-.059*j;
          A(x,h,0,x-.32*i,.08,.28,.011,iron)
        }
        H(i*5.26,0,5.21,.17,.85)
      }
      bench(i*11.21,-4.47*i,i*half);
      if(r()<.7)flood(11.9*i,13.43*i,R(7.74,11.02));
      let n=pick([3,5,7]);
      for(let j=0;j<n;j++){
        let z=4.34*j-13.01;
        solid(14.03*i,z,.13,3.14,.13,jade);
        if(j>0){
          B(14.03*i,2.99,z-2.17,.085,.084,4.41,iron);
          B(14.03*i,.31,z-2.17,.21,.6,4.41,grey);H(14.03*i,z-2.17,.21,4.41,.63)
        }
        if(j%3===0)V(13.86*i,3.14,z,3.08,1.83,-i*half)
      }
    }
    debris(-8.31,11.07,1.61,8);tree(9.89,-9.41,10.41)
  }
  function pool(tower){
    B(0,.019,0,15.4,.046,25.69,courts[3]);
    for(let f of both){
      for(let j=0;j<6;j++){
        let x=-6.42+2.56*j,z=13.1*f;
        if(r()<.21)continue;
        solid(x,z,.37,.45,.37,grey);
        B(x,.51,z,.73,.11,.73,jade,0,-.076*f)
      }
      B(f*7.92,.13,0,.47,.29,25.8,plaster);
      for(let j=0;j<3;j++){
        let z=-7.42+j*7.81;
        for(let l of both){
          A(7.54*f,0,z+.31*l,7.54*f,.79,z+.31*l,.04,iron);
          A(7.54*f,.79,z+.31*l,8.35*f,.79,z+.31*l,.04,iron);
          A(8.35*f,.79,z+.31*l,8.35*f,.02,z+.31*l,.04,iron)
        }
        H(7.92*f,z,.8,.69,.79)
      }
      bench(12.1*f,-5.27*f,f*half);
      for(let j=0;j<6;j++)bush(R(6.39,7.18)*f,R(-12,12),R(.51,1.39))
    }
    if(tower){
      solid(0,-14.96,1.32,10.61,1.93,grey);
      for(let i=0;i<3;i++){
        let y=3.48+i*3.48;
        B(0,y,-13.02,2.36,.34,5.98,plaster);
        for(let f of both){
          B(f,y+.99,-13.28,.071,.071,4.91,jade);
          for(let j=0;j<4;j++)B(f,y+.51,-15.66+j*1.58,.073,1.03,.073,iron);
          A(.41*f,y-1.11,-14.12,.41*f,y,-12.1,.14,grey)
        }
        V(.86,y+.11,-10.07,3.01)
      }
      for(let i=0;i<21;i++)B(0,.42+i*.48,-16.07,1.06,.062,.28,rust);
      for(let i of both)solid(i*.52,-16.1,.064,10.93,.071,rust)
    }
    debris(3.21,6.31,2.35);tree(9.71,8.04,12.76)
  }
  function refuge(clinic){
    for(let f of both){
      let x=9.55*f,z=-5.01;
      for(let j=0;j<4;j++){
        let u=-14.22+j*6.14;
        for(let l of both){
          solid(x+l*4.43,u,.12,3.67,.12,iron);
          A(x+l*4.43,3.54,u,x,5.91,u,.091,iron);
          if(j<3&&(r()<.83||j===2))B(x+l*2.39,4.74,u+3.06,5.83,.083,6.17,canvas,0,0,-.481*l)
        }
        if(j<3&&r()<.71)solid(x+f*4.44,u+3.06,.11,3.59,6.13,jade);
        if(j%2)V(x-f*4.36,3.63,u,3.52)
      }
      solid(x,-14.18,8.86,3.61,.12,canvas);
      for(let j=0;j<5;j++){
        let u=-12.03+j*3.37,a=R(-.27,.3);
        if(clinic){
          B(x,.53,u,3.08,.24,1.31,plaster,a);
          B(x+f*.94,.69,u,.66,.17,.96,ash,a);
          B(x-.91*f,.69,u,1.14,.13,1.34,jade,a);
          for(let i of both)B(x+i*1.17,.21,u-i*1.17*a,.19,.43,1.21,iron,a);
          H(x,u,3.08,1.31,.72,a)
          if(j%2===0){
            const dx=x+1.66*f;
            A(dx,0,u,dx,2.13,u,.027,iron);
            B(dx,.07,u,.44,.07,.45,char);
            B(dx-f*.14,2.1,u,.37,.036,.034,iron);
            B(dx-f*.28,1.83,u,.166,.41,.091,glass);
            A(dx-f*.28,1.63,u,dx-.71*f,.81,u,.011,ash)
          }
        }else{
          solid(x,u,2.47,.85,1.5,oak,a);
          B(x-.24,1.28,u,1.19,.88,1.31,ash,a);
          B(x-.24,1.28,u,.18,.91,1.36,rust,a)
        }
      }
      solid(f*4.59,11.62,.17,4.26,.19,rust);
      bench(f*8.01,12.84);debris(9*f,8.21,2.41,8)
    }
    B(0,3.77,11.62,9.41,1.31,.2,refugeBoard,0,0,.018);
    if(clinic){
      B(-9.51,3.16,4.34,2.66,2.71,.13,white);
      B(-9.51,3.16,4.44,.55,2.12,.13,red);B(-9.51,3.16,4.44,2.12,.55,.13,red)
    }
  }
  function garden(kind){
    const l=pick(both);
    tree(-8.22*l,-4.76,R(9.32,15.3));tree(9.81*l,9.67,R(6.5,13.89));
    for(let i=0;i<10;i++)bush(R(-15,15),R(-15,15),R(.93,2.11));
    bench(-8.12*l,-2.61);bench(9.66*l,7.31,pi);
    if(kind===1){
      for(let i=0;i<6;i++){
        let z=-12.68+i*4.96;
        for(let f of both)solid(3.19*f,z,.29,3.61,.29,oak);
        B(0,3.74,z,7.56,.31,.36,oak,0,0,R(-.09,.09));
        if(i!==5)for(let f of both)B(3.12*f,3.52,z+2.48,.41,.29,4.99,char);
        if(i%2!==0)V(-3,3.81,z+.28,3.72,1.61);
        if(r()<.63)V(3,3.81,z,3.72,2.64)
      }
      for(let j=0;j<22;j++)if(r()<.76)B(.12,3.96,-12.37+j*1.13,7.31,.21,.19,oak,R(-.12,.08))
    }else if(kind===2){
      solid(0,0,5.12,.72,5.12,ash);
      for(let i=0;i<3;i++){
        let a=i*pi*2/3;
        let pt=t=>[Math.cos(a)*2.12*Math.sin(t)+Math.sin(a)*t*.26,.71+i*1.25+(1-Math.cos(t))*2.41,Math.sin(a)*2.12*Math.sin(t)-Math.cos(a)*t*.26];
        for(let j=0;j<15;j++)A(...pt(j*.39),...pt((j+1)*.39),.21,i===2?jade:rust)
      }
      V(0,7.74,-.71,6.41,2.11);debris(-2.51,-3.22,1.86)
    }else{
      for(let f of both){
        let x=10*f,z=-10*f;
        A(x,.01,z,x,.59,z,2.11,ash,10);H(x,z,3.91,3.91,.63);
        bush(x,z,2.28);bush(x+.89,z-.37,1.78)
      }
      if(kind===4){
        // Old exercise frames. A torn chain still hangs from the last beam.
        for(let l of both){
          const x=6*l,z=-3*l;
          for(let f of both){
            const u=x+2.32*f;
            A(u-.12,3.12,z,u,.02,z-1.11,.087,rust);
            A(u-.12,3.12,z,u,.02,z+1.11,.087,rust);
            for(let k of both)H(u,z+k*.78,.21,.76,2.53)
          }
          B(x-.12,3.12,z,5.13,.14,.14,jade);
          for(let f of both){
            if(l===1&&f===-1){
              A(x-.84,3.1,z,x-.83,1.96,z+.17,.02,char);continue
            }
            for(let k of both)A(x+f+.27*k-.12,3.11,z,x+f+.27*k-.12,.51,z+.22,.022,char);
            B(x+f-.12,.47,z+.22,.79,.087,.44,oak);
            H(x+f-.12,z+.22,.79,.44,.59)
          }
        }
      }else if(kind===3){
        solid(0,0,2.38,.94,2.38,grey);
        for(let f of both){
          A(f*.66,.93,0,f*2.81,10.12,0,.37,jade,8,.13);
          A(f*.66,.93,0,f*1.89,7.61,-2.71,.27,rust,8,.14);
          A(f*.66,.93,0,f*1.71,5.93,2.6,.27,iron,8,.19)
        }
      }
    }
  }
  const plan=[
    ['swing','refuge','garden','tennis','basket','trail'],
    ['trail','clinic','garden','swing','pool','garden'],
    ['garden','sculpture','stadium','trail','swing','tennis'],
    ['dive','garden','basket','sculpture','refuge','basket'],
    ['garden','trail','spire','garden','tennis','garden']
  ];
  for(let j=0;j<5;j++)for(let i=0;i<6;i++){
    let name=plan[j][i];
    const dir=name==='stadium'?0:pick([0,pi,-half,half]);
    if((j===1&&(i===5||i===2||i===3))||(j===0&&(i===2||i===5))||(j===3&&i===1)||(j===2&&i===0)||(j===4&&i===3))continue; // Reserved for market.js, depot.js, villa.js, clocktower.js, courtyard.js, cinema.js, shrine.js, drydock.js
    site(-476+i*56,[196,252,364,420,476][j],dir);
    switch(name){
      case 'stadium':stadium();break;
      case 'refuge':case 'clinic':refuge(name==='clinic');break;
      case 'basket':case 'tennis':ballpark(name==='basket'?1:2);break;
      case 'pool':case 'dive':pool(name==='dive');break;
      default:garden(name==='trail'?1:name==='sculpture'?2:name==='spire'?3:name==='swing'?4:0)
    }
  }
}

