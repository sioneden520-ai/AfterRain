import {seed,paper,texture} from './core.js'
import {artifacts} from './memories.js'
export function counters(ctx){
 const {scene,T,box,rod,mat,block}=ctx,pi=Math.PI,r=seed(451),c=mat(0x995932,'wood'),d=mat(0x5b3c2b,'wood'),bronze=mat(0xd0a76e,'concrete'),iron=mat(0x535751,'concrete'),light=mat(0xaba493,'concrete'),coal=mat(0x252928,'concrete'),rubber=mat(0x393834),paperMat=mat(0xe4d2a4,'concrete');
 const rustColor=mat(0x76513a,'rust'),rr=(a,b)=>a+r()*(b-a),inkColors=[0x4b6c71,0x802b32,0xc3a848,0x282c2e,0x797267];let labels=['底 片   0614','本 店 借 书','钟 表 维 修','老 式 糕 点','样 张 待 取'];
 function photo(j){
 let g=paper(256,210);
 g.fillStyle='#ddceab';g.fillRect(0,0,256,210);
 let a=g.createLinearGradient(0,10,0,175);a.addColorStop(0,'#767a6e');a.addColorStop(.7,'#eee0ba');a.addColorStop(1,'#535441');
 g.fillStyle=a;g.fillRect(10,9,236,167);
 for(let i=0;i<32;i++){
 let h=r()*56+23;g.fillStyle=r()>.5?'#686859':'#8c8974';g.fillRect(i*7+10,176-h,9,h)
 }
 for(let k=0;k<j+1;k++){
 let x=128+(k-j*.5)*51,y=(k===2?121:82)+r()*11;
 g.fillStyle=k===1?'#564736':'#252821';g.fillRect(x-21,y+25,42,150-y);
 g.beginPath();g.ellipse(x,y+25,21,11,0,0,pi*2);g.fill();g.beginPath();g.ellipse(x,y-4,17,22,0,0,pi*2);g.fill()
 }
 for(let k=0;k<10000;k++){g.fillStyle=r()<.5?'#251d171c':'#f9edd825';g.fillRect(r()*256,r()*210,r()*2,1.3)}
 g.fillStyle='#574735';g.font='14px Georgia';g.fillText('14    JUN    2026',132,197);
 return new T.MeshStandardMaterial({map:texture(g,4),roughness:.7,side:T.DoubleSide})
 }
 const photos=[photo(1),photo(2)];
 for(let i=0;i<5;i++){
 let s=artifacts[i+1],x=s.x,z=s.z,y=.235,a=[-pi/2,0,-pi/2,pi/2,pi][i],C=Math.cos(a),S=Math.sin(a);
 const X=(u,v)=>x+u*C+v*S,Z=(u,v)=>z+v*C-u*S;
 const B=(u,b,v,w,h,l,m,rot=0,tilt=0,roll=0)=>box(X(u,v),b+y,Z(u,v),w,h,l,m,a+rot,tilt,roll);
 const R=(u,b,v,U,Y,V,w,m,n=10,t=w)=>rod(X(u,v),b+y,Z(u,v),X(U,V),Y+y,Z(U,V),w,m,n,t);
 const wall=i===0||i===2?iron:d;
 const panel=(m,u,b,v,w,h,ang=0,flat=false)=>{
 const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(X(u,v),y+b,Z(u,v));q.rotation.set(flat?-pi/2:0,a+ang,0,'YXZ');q.receiveShadow=true;scene.add(q)
 };
 block(x,z,1.82,.77,y,y+.827,a);
 for(let k of [-1,1]){
 for(let l of [-1,1]){B(k*.828,.403,l*.302,.062,.805,.067,wall);B(k*.828,.074,l*.302,.077,.146,.086,iron)}
 B(k*.828,.22,0,.068,.063,.612,wall);
 }
 B(0,.788,0,1.88,.078,.811,d);B(0,.65,0,1.672,.219,.55,wall);B(0,.245,0,1.69,.041,.641,c);
 for(let k=0;k<3;k++){
 const u=(k-1)*.534,v=k===i%3?.43:.286;
 B(u,.648,v-.184,.52,.163,.36,d);B(u,.649,v,.528,.174,.031,c);
 B(u,.641,v+.026,.145,.062,.029,bronze);B(u,.64,v+.041,.109,.034,.01,coal);B(u,.648,v+.046,.113,.014,.024,bronze)
 }
 s.y=y+.83;
 for(let j=0;j<7;j++){
 let q=1+r()*.4;B(.51,.831+j*.006,-.047,.31*q,.005,.22,paperMat,.45*r());
 if(j<5)B(r()*1.41-.72,.008+j*.003,.48+r()*.74,.17,.003,.238,j%3?paperMat:light,pi*r())
 }
 B(.51,.864,.033,.24,.011,.015,0x6a2f25,-.36);
 B(.498,.12+.827,-.322,.428,.21,.03,wall);
 B(.498,.949,-.304,.383,.119,.012,ctx.sign(labels[i],.383,.119,'#d7c698','#392d23'));
 for(let j=0;j<4;j++){let v=r()*.29,h=.1+.19*r();B(r()-.47,.272+j*.04,v-.1,h,.038,.209,[iron,d,0x795948,0x826b41][j],.53*r())}
 if(i===0){
 // Optical enlarger, developer bottles, clipped prints, and a shallow processing tray.
 B(-.615,.851,-.04,.417,.047,.542,iron);R(-.68,.862,-.234,-.68,1.64,-.234,.024,light,16);
 B(-.689,1.441,-.143,.127,.072,.258,coal);R(-.676,1.38,.001,-.676,1.508,.001,.108,coal,32,.081);R(-.676,1.505,.001,-.676,1.552,.001,.085,iron,32,.046);
 B(-.676,1.359,.001,.197,.038,.192,iron);
 for(let k=0;k<5;k++)R(-.676,1.339-k*.027,.001,-.676,1.355-k*.027,.001,.074,rubber,16,.061);
 R(-.676,1.181,.001,-.676,1.348,.001,.049,coal,20);R(-.676,1.176,.001,-.676,1.209,.001,.052,light,22);
 for(let k=0;k<3;k++){
 const u=-.419+k*.096;
 R(u,.829,-.259,u,.971,-.259,.041,k===0?0x4c5d39:0x5f361d,16);R(u,.97,-.259,u,1.002,-.259,.041,iron,16,.024);
 R(u,1.002,-.259,u,1.03,-.259,.023,coal,12);R(u,.868,-.259,u,.925,-.259,.042,paperMat,16);
 }
 for(let k of [-1,1]){R(k*.857,.82,-.353,k*.857,1.87,-.353,.016,rustColor,7)}
 for(let j=0;j<10;j++){let u=-.857+j*.1714,F=t=>1.83-.072*Math.cos(t*1.833);R(u,F(u),-.353,u+.1714,F(u+.1714),-.353,.004,d,5)}
 for(let j=0;j<5;j++){
 const u=-.388+.272*j,v=1.829-.072*Math.cos(u*1.833);
 panel(photos[j%2],u,v-.084,-.346,.215,.176,rr(-.25,.25));B(u,v,-.335,.019,.058,.021,bronze,0,0,-.17)
 }
 panel(photos[1],-.63,.877,.02,.254,.201,.18,true);
 panel(photos[0],.49,.871,-.04,.202,.169,-.2,true)
 }else if(i===1||i===4){
 for(let k=0;k<7;k++){
 let u=-.526+(r()-.5)*.043,v=(r()-.5)*.063,a=r()*.44;
 let base=.842+k*.055;
 B(u,base,v,.35,.052,.271,[0x485240,0x5b3329,0x485163,0x856339][k%4],a);
 B(u,base,v,.334,.036,.275,paperMat,a)
 }
 if(i===4)for(let k=0;k<5;k++){
 const u=-.273+k*.175;R(u,.836,-.278,u,.938,-.278,.056,inkColors[k],18);R(u,.938,-.278,u,.953,-.278,.057,light,18)
 }
 }else if(i===2){
 B(-.57,1.08,-.09,.498,.504,.21,d);
 for(let k=0;k<5;k++)for(let j=0;j<5;j++){
 const u=-.77+k*.1,t=.898+j*.091;
 B(u,t,.029,.094,.084,.061,c);B(u,t,.069,.021,.022,.028,bronze)
 }
 for(let k=0;k<4;k++){
 let u=-.735+.143*k,v=.186+r()*.13;R(u,.831,v,u,.846,v,.049,bronze,24);R(u,.846,v,u,.85,v,.042,iron,24);
 for(let j=0;j<10;j++)B(u+.047*Math.sin(j*.628),.841,v+.047*Math.cos(j*.628),.013,.018,.016,bronze,j*.628)
 }
 }else{
 for(let k=0;k<3;k++)for(let j=0;j<2;j++){let u=-.78+k*.184,v=-.154+.226*j;
 R(u,.829,v,u,1.073,v,.082,k?0x764331:0x58683f,24);
 R(u,.87,v,u,1.023,v,.084,k?0xd4a652:0xcdc6a9,24);
 R(u,1.07,v,u,1.111,v,.085,iron,24,.062)
 }
 }
 }
 const bounce=new T.PointLight(0xffe6c1,0,4.7,1.5);scene.add(bounce);
 ctx.animate((t,dt,camera)=>{
 const {x,z}=camera.position;
 let nearest=null,d=19;
 for(const s of artifacts.slice(1,6)){
 let f=Math.hypot(s.x-x,s.z-z);if(f<d){nearest=s;d=f}
 }
 if(!nearest){bounce.intensity=0;return}
 bounce.position.set(nearest.x,2.95,nearest.z);
 bounce.intensity=Math.max(0,Math.min(1,(14-d)*.31))*(ctx.hour===2?.18:3.85)
 })
}
