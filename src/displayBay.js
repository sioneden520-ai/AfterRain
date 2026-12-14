import {paper,texture,seed} from './core.js'
import {MeshStandardMaterial} from 'three'
const bindings=[]
function books(id){
 if(bindings[id])return bindings[id]
 const g=paper(512,512),r=seed(918+id)
 const titles=['临川志','山水画谱','古城街巷','河流与湖泊','桥梁图说','建筑年鉴','北线纪行','春汛','草木志','水利手册','摄影集','车站日记']
 const inks=['#71513d','#31595a','#83633e','#49382d','#803f2d','#535f46','#ad9164','#534845']
 g.fillStyle='#2c241f';g.fillRect(0,0,512,512)
 const count=5+id,w=512/count
 for(let i=0;i<count;i++){
  const x=i*w
  g.fillStyle=inks[Math.floor(r()*8)];g.fillRect(x+2,0,w-4,512)
  const grad=g.createLinearGradient(x,0,x+w,0)
  for(const [at,col] of [[0,'#110900ad'],[.13,'#ffe5aa32'],[.77,'#ffe6ca04'],[1,'#130d07a8']])grad.addColorStop(at,col)
  g.fillStyle=grad;g.fillRect(x,0,w,512)
  g.fillStyle='#d2b988';for(const y of [18,25,373,483])g.fillRect(x+7,y,w-14,2)
  g.textAlign='center';g.font='bold 34px serif'
  const title=titles[Math.floor(r()*titles.length)]
  for(let j=0;j<title.length;j++)g.fillText(title[j],x+w/2,95+42*j,w-11)
  if(r()<.7){
   g.fillStyle='#c5b495';g.fillRect(x+6,408,w-12,54)
   g.fillStyle='#3d342d';g.font='20px monospace';g.fillText(String(120+id*23+i),x+w/2,440,w-12)
  }
 }
 for(let i=0;i<4200;i++){g.fillStyle=i%2?'#241b143b':'#f9e9c931';g.fillRect(r()*512,r()*512,1+r()*2,r()*4)}
 return bindings[id]=new MeshStandardMaterial({map:texture(g,8),roughness:.82})
}
// Coordinates are metres across, above floor and inward from the masonry face.
// The back, sides and soffit close the room independently of the thin glazing.
export function displayBay(P,w,h,depth,key,{wall,stone,wood,trim,dark,glass,colors}){
 const n=w>4?3:2, sill=h*.144, top=h*.84, rail=h*.65
 const span=w/n, type=key%4, back=depth-.11
 P(0,sill/2,depth/2,w,sill,depth,wall)
 P(0,(h+top)/2,depth/2,w,h-top,depth,wall)
 P(0,sill-.067,.12,w+.23,.131,.72,stone)
 P(0,sill-.147,-.157,w+.124,.034,.098,trim)
 P(0,top-.038,.17,w,.076,.26,dark)
 for(let i=0;i<=n;i++){
  const u=(i-n/2)*span
  P(u,(top+sill)/2,.235,.093,top-sill,.141,dark)
  P(u,(top+sill)/2,.154,.038,top-sill,.029,trim)
  if(i===n)continue
  const c=u+span/2
  for(const [a,b] of [[sill,rail],[rail,top]]){
   P(c,(a+b)/2,.252,span-.09,b-a-.082,.012,glass)
  }
  if(i===key%n){
   for(const d of [-1,1]){
    P(c+d*(span/2-.155),top-.21,.185,.021,.34,.026,trim)
    P(c+d*(span/2-.205),top-.27,.185,.32,.022,.026,trim)
   }
  }
 }
 for(const v of [sill+.041,rail,top-.044])P(0,v,.228,w,.088,.141,trim)
 P(0,sill+.022,depth*.56,w,.043,depth*.85,wood)
 const shelf=type===1?-.22*w:.17*w,sw=w*(type===2?.76:.51)
 for(const d of [-1,1])P(shelf+d*sw*.5,sill+1.23,back-.28,.077,2.46,.46,wood)
 for(let j=0;j<4;j++){
  const y=sill+.06+j*.586
  P(shelf,y,back-.27,sw,.057,.48,wood)
  if(type===1&&j===2)continue
  const num=w>4?6:4
  for(let l=0;l<num;l++){
   const k=(key*19+j*13+l*7)%23,bh=.295+k*.008
   if(k===1||k===9)continue
   P(shelf+((l+.5)/num-.5)*sw*.8,y+.029+bh/2,back-.31,sw*.79/num,bh,.24+k*.004,books(k%4))
  }
 }
 const desk=type===1?.17*w:-.13*w
 P(desk,sill+.29,.97,w*.61,.077,.69,wood)
 for(const d of [-1,1])P(desk+d*w*.27,sill+.144,.97,.087,.288,.52,dark)
 for(let j=0;j<3;j++)P(desk-.15*w+j*.033,sill+.358+j*.062,.899,.388,.058,.259,colors[(key+j)%colors.length])
 if(type===0||type===3){
  for(let j=0;j<type+4;j++)P(0,top-.199-j*.15,.446,w-.22,.083,.086,wood)
 }else{
  P(desk+.13*w,sill+.36,1,.28,.066,.26,trim)
  P(desk+.13*w,sill+.627,1,.038,.49,.038,dark)
  P(desk+.13*w,sill+.9,1,.36,.226,.32,colors[2])
 }
}
