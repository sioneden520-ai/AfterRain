import {districts,builders} from './generated.js'
import {altitude} from '../relief.js'
import {leaf} from '../writing.js'
import {seed} from '../core.js'
export function buildCommunity(ctx){
 const titles=new Set(ctx.scraps.map(s=>s.entry[1]))
 districts.forEach((district,i)=>{
  const [x0,y0,z0,x1,y1,z1]=district.bounds
  function inside(x,y,z){
   if(![x,y,z].every(Number.isFinite)||x<x0||x>x1||y<y0||y>y1||z<z0||z>z1)throw Error('越过街区边界 '+district.id)
  }
  function box(x,y,z,w,h,d,color,material='concrete'){
   if(![w,h,d].every(n=>Number.isFinite(n)&&n>0))throw Error('模型尺寸无效')
   inside(x-w/2,y,z-d/2);inside(x+w/2,y+h,z+d/2)
   ctx.box(x,y+h/2,z,w,h,d,ctx.mat(color,material))
   ctx.globalBlock(altitude,x,z,w,d,y,y+h)
   ctx.coverBlock(x,z,w,d,y+h)
  }
  function letter(x,floor,z,entry){
   inside(x,floor,z);inside(x,floor+1.86,z)
   if(!Array.isArray(entry)||entry.length!==5||entry.some(t=>typeof t!=='string'||!t.trim())||titles.has(entry[1]))throw Error('留言缺失或同名 '+district.id)
   titles.add(entry[1]);leaf(ctx,x,floor+1.4,z,0,entry,.65)
   const a=ctx.scraps.at(-1);a.floor=floor;a.y-=altitude(z,x)
  }
  builders[i]({ctx,box,letter,altitude,random:seed([...district.id].reduce((n,c)=>Math.imul(n,31)+c.charCodeAt(0),17))},district)
 })
 ctx.finish()
}
export function credits(container){
 const rows=[['临川旧城','余城项目组','城市、故事与程序'],...districts.map(a=>[a.name,a.credit,a.description])]
 for(const [name,author,work]of rows){
  const row=document.createElement('p');row.textContent=name+'　／　'+author+'　·　'+work;container.appendChild(row)
 }
}
