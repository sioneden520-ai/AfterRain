// 示例使用世界坐标，先核对街区、地形及通行位置。不要改动其他区域的随机数。
export default function build({box,letter},district){
 const [x0,y,z0,x1,,z1]=district.bounds,x=(x0+x1)/2,z=(z0+z1)/2
 box(x,y,z,1.8,2.1,.2,0x44615c,'wood')
 letter(x,y,z+.13,[district.name,'雨停之前','2026.06.14','值日生','窗台上还剩一把伞。最后一个走的人记得带上。'])
}
