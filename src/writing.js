import {paper,texture,seed} from './core.js'
export function leaf(ctx,x,y,z,a,entry,w=.42){
 let index=ctx.scraps.length,r=seed(174+index),p=paper(384,480),{T}=ctx
 const [place,title,date,who,msg]=entry
 const k=index%5,ink=['#313b3d','#553020','#203e5c','#363a30','#e6ce9e'][k]
 p.fillStyle=['#eddcba','#dfb277','#d6d3bc','#b7c7bc','#28504d'][k];p.fillRect(0,0,384,480)
 p.fillStyle=ink
 p.font='bold 39px Microsoft YaHei';p.fillText(title,25,71,337);p.fillRect(23,91,337,3)
 p.font='bold 21px SimSun';p.fillText(who,25,125,325)
 p.font='bold 24px '+(k%2?'KaiTi':'SimSun')
 let j=0
 for(let l of msg.split('\n'))for(let line of l.match(/.{1,13}/gu)||[''])if(j<8){p.fillText(line,26,168+32*j,332);j++}
 p.font='bold 21px Georgia';p.fillText(date,155,450,205)
 for(let j=0;j<3200;j++){p.fillStyle='#37231721';p.fillRect(r()*384,r()*480,r()*4,r()*8)}
 p.fillStyle='#ab3823';p.fillRect(24,417,60,37);p.fillStyle='#fae5be';p.font='bold 21px SimSun';p.fillText('临川',32,444)
 const map=texture(p,8),m=new T.Mesh(new T.PlaneGeometry(w,w*1.25),new T.MeshLambertMaterial({map,emissiveMap:map,emissive:0x707070}))
 m.rotation.set(0,a,(r()-.5)*.084,'YXZ');m.position.set(x,y,z);m.name='纸页 '+title;ctx.scene.add(m)
 ctx.box(x,y+w*.596,z,w*.43,.057,.032,ctx.mat(0xac945e,'wood'),a,0,.065)
 ctx.scraps.push({x,y,z,a,entry})
}
