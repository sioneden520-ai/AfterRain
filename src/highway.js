import {upperCity} from './upperCity.js'
import {seed} from './core.js'
export function highway(ctx){
 const {T,scene,box,rod,block,mat,sign,wild}=ctx,r=seed(141);
 const rust=mat(0x935633,'rust'),metal=mat(0x787970,'concrete'),beam=mat(0x524941,'rust'),gold=mat(0xf4b153,'concrete'),white=mat(0xe4dec4,'concrete'),slate=mat(0x37423e,'concrete'),wall=mat(0xb2ad9d,'concrete');
 const h=9.24,B=18.48,C=27.72;
 const slab=(x,z,w,d,y,m=metal,t=.35)=>{box(x,y-t*.5,z,w,t,d,m);block(x,z,w,d,y-t,y)};
 function rail(x,z,X,Z,y){
 let n=Math.ceil(Math.hypot(X-x,Z-z)/2.3);
 for(let i=0;i<=n;i++){let u=x+(X-x)*i/n,v=z+(Z-z)*i/n;rod(u,y,v,u,y+1.23,v,.043,beam,7);box(u,y+.088,v,.137,.216,.139,rust)}
 for(let i of [.22,.64,1.18])rod(x,y+i,z,X,y+i,Z,i===1.18?.052:.028,i===1.18?gold:beam,7);
 block((x+X)/2,(z+Z)/2,Math.abs(X-x)+.077,Math.abs(Z-z)+.077,y,y+1.29)
 }
 function stairs(x,z,dx,dz,y){
 let a=dx?0:1,w=dx?.40:2.33,d=dx?2.33:.40;
 for(let j=0;j<42;j++){
 const t=(j+.5)*.4,u=x+t*dx,v=z+t*dz,b=y+(j+1)*.22;
 slab(u,v,w,d,b,j%2?metal:wall,.24);
 box(u-dx*.169,b+.005,v-dz*.169,dx?.063:2.24,.012,dx?2.24:.063,j%7?beam:gold)
 }
 for(let k of [-1,1]){
 let u=x+dz*1.13*k,v=z+dx*1.13*k;
 for(let j=0;j<=42;j+=3){
 let X=u+.4*j*dx,Z=v+.4*j*dz,Y=y+.22*j;
 rod(X,Y-.07,Z,X,Y+1.16,Z,.042,rust);
 if(j<42)block(X+dx*.6,Z+dz*.6,dx?1.2:.11,dx?.11:1.2,Y,Y+1.69)
 }
 for(let off of [-.14,.65,1.17])rod(u,y+off,v,u+dx*16.8,y+h+off,v+dz*16.8,off<0?.132:.049,off>1?gold:beam,off<0?4:6)
 }
 }
 function column(x,z,y){
 if(ctx.occupied(x,z,.51))return;
 box(x,y/2-.2,z,.49,y-.4,.49,beam);box(x,.51,z,.73,1.02,.73,metal);
 block(x,z,.69,.69,0,y-.3);
 for(let j=1.4;j<y-.9;j+=3.8)box(x,j,z,.55,.13,.55,rust);
 if(r()<.59)wild.vine(x,y-.23,z+.34,Math.min(y,6.6),1.2)
 }
 function label(x,y,z,txt,a=0,w=2.16){
 box(x,y,z,w+.096,.609,.117,beam,a);box(x+.064*Math.sin(a),y,z+.064*Math.cos(a),w,.536,.018,sign(txt,w,.53,'#28443e','#ffe7b8'),a)
 }
 function landing(x,z,w,d,y){
 // Edge beams meet the inset deck at the seam, without overlapped top faces.
 block(x,z,w,d,y-.35,y);
 box(x,y-.175,z,w-.38,.35,d-.38,wall);
 for(let a of [-1,1]){
 box(x+a*(w*.5-.095),y-.251,z,.19,.54,d,beam);
 box(x,y-.251,z+a*(d*.5-.095),w-.38,.54,.19,beam)
 }}
 stairs(-4.6,27,0,-1,0);
 landing(-6.07,8.5,5.48,3.4,h);
 rail(-8.8,6.87,-3.36,6.87,h);for(let u of [-8.74,-3.4]){rail(u,6.9,u,10.12,h);column(u,7.17,h)}
 stairs(-7.54,10.2,0,1,h);
 landing(-4.1,29,9.46,4,B);rail(-8.8,30.94,.56,30.94,B);rail(-8.79,27,-8.79,30.91,B);rail(-6.28,27,-3.33,27,B);rail(.53,27,.53,30.84,B);
 column(-8.74,30.75,B);column(-3.39,30.78,B);
 for(let side of [-1,1]){
 const u=-4.6+side*1.32;
 rod(u,.01,27.23,u,3.64,27.23,.073,rust);block(u,27.23,.14,.14,.01,3.64)
 }
 label(-4.6,3.34,27.23,'↑  上 层 步 道   07',0,2.7);
 label(-6.12,h+.82,6.97,'02　换 层  ←');
 label(-4.64,B+.79,30.84,'03　向 北  ←',Math.PI);
 function catwalk(x,z,X,Z,y,w,post=true){
 let L=Math.hypot(X-x,Z-z),dx=(X-x)/L,dz=(Z-z)/L,n=Math.ceil(L/4.18);
 for(let i=0;i<n;i++){
 let u=x+dx*(i+.5)*L/n,v=z+dz*(i+.5)*L/n;
 block(u,v,dx?L/n:w,dz?L/n:w,y-.253,y);
 box(u,y-.1265,v,dx?L/n:w-.36,.253,dz?L/n:w-.36,i%3?metal:wall);
 for(let k of [-1,1]){
 let U=u+k*dz*(w*.5-.09),V=v+k*dx*(w*.5-.09);
 box(U,y-.284,V,dx?L/n:.18,.568,dz?L/n:.18,beam);
 box(U,y+.046,V,dx?L/n:.18,.092,dz?L/n:.18,rust);
 if(i%5===1&&post&&k<0&&Math.abs(v)>8)column(U,V,y);
 if(r()<.29)wild.vine(U,y+.37,V,1.47+r()*3,.86)
 }
 if(i%3===0)box(u,y+.012,v,dx?1.57:.083,.024,dz?1.57:.083,white)
 }
 for(let k of [-1,1])rail(x+dz*k*(w*.5-.07),z+dx*k*(w*.5-.07),X+dz*k*(w*.5-.07),Z+dx*k*(w*.5-.07),y)
 }
 catwalk(-1.43,27,-1.43,-44,B,3.77,false);
 for(let z of [18.8,-13.6,-33.5]){
 column(z===18.8?-2.87:-3.37,z,B);column(.53,z,B);
 box(-1.43,B-.6,z,4.62,.39,.39,rust);
 for(let side of [-1,1])rod(-1.43+side*1.95,B-3.26,z,-1.43,B-.6,z,.11,beam,5)
 }
 landing(-3.06,-46.5,10.12,5,B);
 rail(-8.04,-48.95,1.97,-48.95,B);rail(-8.04,-44.05,-3.26,-44.05,B);rail(.45,-44,1.97,-44,B);rail(1.97,-45.28,1.97,-44,B);
 rail(1.97,-48.98,1.97,-47.73,B);
 label(-2.87,B+.83,-48.87,'广播塔  ←    04 层  →',0,3.96);
 stairs(2,-46.5,1,0,B);
 catwalk(18.8,-46.5,50,-46.5,C,2.45,false);
 for(let x of [22.6,39.6,49.8]){column(x,-47.74,C);rod(x,C-4,-47.74,x,C-.4,-45.42,.21,beam,6)}
 landing(56,-46.5,12,5,C);
 rail(50,-49,52.1,-49,C);rail(55,-49,62,-49,C);rail(61.91,-49,61.91,-44,C);rail(53.22,-44,61.91,-44,C);rail(50,-44,50.75,-44,C);
 for(let u of [50.52,61.68])column(u,-48.54,C);
 label(59,C+.86,-48.91,'水街  ←   楼梯  ↓',0,3.41);
 stairs(52,-27.2,0,-1,B);landing(54,-25.5,6.58,3.4,B);
 rail(50.77,-23.88,57.22,-23.88,B);
 for(let x of [50.78,57.2]){rail(x,-23.88,x,-27.2,B);column(x,-24.12,B)}
 stairs(56,-44,0,1,h);landing(58,-45.6,6.54,3.2,h);
 rail(54.79,-47.12,61.21,-47.12,h);
 for(let x of [54.79,61.21])rail(x,-47.12,x,-44,h);
 stairs(60,-27.2,0,-1,0);
 label(60,3.49,-27.27,'↑　东 线 步 道',0,2.62);
 for(let u of [58.72,61.28]){rod(u,0,-27.3,u,3.52,-27.3,.069,rust);block(u,-27.3,.14,.14,0,3.52)}
 // Branch west to the broadcasting tower.
 landing(-9.45,-46.5,2.66,5,B);rail(-10.74,-48.91,-10.74,-47.68,B);rail(-10.74,-45.32,-10.74,-44.11,B);rail(-10.74,-44.11,-8.12,-44.11,B);
 catwalk(-9.38,-49,-9.38,-75.9,B,2.41,false);
 landing(-9.38,-77.2,2.8,2.6,B);rail(-10.75,-78.43,-8.04,-78.43,B);rail(-8.04,-78.43,-8.04,-75.92,B);
 catwalk(-10.78,-77.2,-21.8,-77.2,B,2.49,false);
 for(let z of [-46.58,-65,-77.2])column(-8.38,z,B);
 // A rain shelter overlooking the ravine.
 for(let x of [55.15,61.36])for(let z of [-48.36,-44.6]){
  rod(x,C,z,x,C+3.06,z,.062,rust,7);block(x,z,.129,.129,C,C+3.06)
 }
 for(let i=0;i<24;i++)box(55+i*.28,C+3.08+(i%2)*.032,-46.52,.283,.094,4.67,ironTone(i),0,-.061);
 function ironTone(i){return i%8===0?rust:metal}
 for(let i=0;i<5;i++)box(58.26,C+.49,-48.05+i*.13,3.51,.072,.118,beam);
 for(let v of [56.94,59.58])box(v,C+.245,-47.81,.17,.49,.59,ironTone(2));
 block(58.26,-47.8,3.51,.62,C,C+.54);
 for(let u of [57.29,57.55]){rod(u,C+.528,-47.74,u,C+.672,-47.74,.073,white,22,.079);rod(u,C+.672,-47.74,u,C+.681,-47.74,.082,rust,22);rod(u,C+.68,-47.74,u,C+.685,-47.74,.071,slate,22)}
 rod(58.02,C+.52,-47.83,58.02,C+.91,-47.83,.102,slate,20);rod(58.02,C+.91,-47.83,58.02,C+1,-47.83,.085,white,20)
 upperCity(ctx,{rail,stairs,slab,label});
}
