import {paper,seed} from './core.js'
import {altitude} from './relief.js'
export function frontPage(){
 const g=paper(1560,2160),r=seed(614),black='#22241f',red='#852e23',bg='#eee6ce',song='"Songti SC",SimSun,serif'
 function box(x,y,w,h,c=black){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function type(s,x,y,n,w=1440,c=black,b=400,f=song){g.font=b+' '+n+'px '+f;g.textAlign='left';g.textBaseline='top';g.fillStyle=c;g.fillText(s,x,y,w)}
 function body(x,y,cols,parts,size=26,lh=39){
  for(let para of parts){
   let s='　　'+para
   while(s){
    let n=cols;if('，。；、」？！：'.includes(s[n]))n++
    if('「《'.includes(s[n-1]))n--
    type(s.slice(0,n),x,y,size,cols*size);s=s.slice(n);y+=lh
   }
  }return y
 }
 box(0,0,1560,2160,bg)
 type('临川晚报',52,48,147,650,red,900,'KaiTi,STKaiti,serif')
 type('L I N C H U A N    E V E N I N G    N E W S',69,202,26,611,red,700,'Georgia')
 box(730,56,2,172)
 type('2026 年 6 月',772,56,35,350,black,700)
 type('14',768,98,96,135,black,900,'Georgia')
 type('星期日',915,145,30,158);type('本市晚刊',774,204,23)
 box(1094,56,2,172);type('本市今夜  ·  阵雨转阴',1133,62,30,375,black,700)
 type('东南风  3—4  级　 21～26℃',1133,119,24,372)
 type('总第 18372 期　零售 1 元',1133,175,25,373)
 box(58,258,1444,8);box(58,272,1444,2)
 type('市防汛办发布第二号通告　　　　　山北供水车今晚分三路进城',85,308,38,1410,red,700)
 type('东堤错位，临江四座水厂停取地下水',54,380,84,1450,black,900)
 type('各街道今夜开放临时取水点　　末班电车延后两小时　　请带好搪瓷桶和户口簿',68,503,34,1422)
 box(58,571,1444,3);box(1001,592,2,853)
 // Two-colour relief print, viaduct and elevated tram at the river mouth.
 g.save();g.translate(60,600);g.beginPath();g.rect(0,0,916,454);g.clip()
 box(0,0,916,454,'#d7d0b9')
 function line(x,y,a,b,w,c=black){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()}
 for(let j=0;j<52;j++){
  const h=35+r()*153,x=j*19
  box(x,312-h,18,h,'#8e8d7e');for(let i=0;i<h;i+=10)box(x+2,312-h+i,12,2,'#bfbba8')
 }
 for(let x of [70,119,769,821]){box(x,60,14,244,'#505249');for(let j=0;j<4;j++)box(x,62+j*12,14,4,bg)}
 for(let i=0;i<6;i++)line(0,390+i*14,919,334+i*14,4,'#95917f')
 for(let x of [48,300,552,804]){box(x,261,53,157);line(x+22,340,x+102,263,19);line(x+22,340,x-53,263,19)}
 box(0,230,920,52);box(0,238,920,5,bg)
 for(let x=0;x<920;x+=39)box(x,254,21,9,'#767466')
 for(let x of [129,462]){
  box(x,138,326,91);box(x+6,143,314,75,bg);box(x+6,196,314,16,red)
  for(let k=0;k<11;k++)box(x+12+k*28,152,21,35)
  line(x+94,138,x+134,108,5);line(x+134,108,x+186,138,5)
 }
 for(let x of [28,872]){box(x,30,9,204);box(x-42,70,95,6)}
 line(0,106,916,106,4);line(0,31,916,87,2)
 for(let y=1;y<454;y+=4)box(0,y,916,1,'#eee6ce55')
 for(let j=0;j<9000;j++)box(r()*916,r()*454,2,2,r()<.5?'#13181944':'#f6edd955')
 g.restore()
 type('木刻 ／ 归班车　　午后，七路电车驶过东堤最后一段未封闭的桥面。　陈砚 作',60,1072,24,916)
 box(60,1121,915,1);box(517,1143,1,306)
 body(60,1144,17,['本报讯（记者 许芦）凌晨四时许，东堤巡线员发现堤面两排白线错开了近半米。河水逆着排水沟往里流，值班室墙上的钟停在四时十六分。那时堤上还黑着，第一班送报的自行车险些掉进裂口。'])
 body(538,1144,16,['至截稿时，四座水厂仍未恢复取水。山北车队已调来十二辆运水车。夜班工人凭工牌可在次日清晨补领，街坊不必连夜排队。车队说，遇到楼里腿脚不便的住户，请把门牌写在桶盖上。'])
 type('夜班车改到哪儿开？',1028,601,43,465,black,900)
 type('记者在中央车站看到的新站牌',1030,678,27,468,red,700)
 body(1032,746,17,['下午两点，老站长从梯子上下来，手里拿着一块写有「江南」的搪瓷牌。反面还是十年前的票价。他把牌子用布包好，放进售票室。','新站牌上只写了「换乘」。到站的乘客先交运行李，再按家属联上的号码乘梯下行。','记者问行李哪一天能取。一位穿蓝布衫的搬运工说，仓库里已经钉好了架子，每家都有一格。','站台上，广播一遍遍念着失物清单。排在头一件的是一只刚换过表带的手表。','五点一刻，一位老太太来领了表，站在窗口拨了好一阵。售票员提醒她，站里的钟已经停了。她说，我知道。家里那口子每天都把表拨快七分钟。'],26,36)
 box(1032,1396,464,2);type('本报记者　程舟　　十七时发稿',1037,1412,23,455)
 box(58,1483,1444,5);box(58,1494,1444,1)
 box(520,1514,1,516);box(1001,1514,1,516)
 type('末班时刻表',59,1530,42,430,black,900)
 type('仅限六月十四日夜间',60,1600,25,437,red,700)
 for(let [i,s]of ['线路　　　发车站　　　末班','03　　 北苑温室　　22:40','07　　 西岸浴场　　23:15','12　　 南岸食堂　　23:50'].entries()){
  box(60,1660+i*66,434,i===0?4:1);type(s,65,1679+i*66,27,415,black,700)
 }
 box(60,1926,434,2);type('三线均在中央车站清客。',60,1955,25,434)
 type('寻　人',545,1530,42,423,black,900)
 body(545,1608,16,['林远，穿灰色工服，右袖口有一块蓝补丁。女儿小满在炉前夜校一班等你。','爸，下午他们来换门牌，我怕你认不出教室，把咱家的红伞挂在窗外了。从桥上就看得见。','你来晚了也不要紧。我跟老师说了，留一扇窗不关。'],26,36)
 type('街坊代登　免收费用',545,1989,23,425,red)
 box(1028,1521,471,500);box(1034,1527,459,488,bg)
 type('华光照相馆',1057,1560,61,407,black,900,'KaiTi,serif')
 type('老 底 片  ·  即 日 可 取',1060,1658,28,409,red,700)
 box(1056,1720,413,3)
 body(1059,1756,15,['搬迁在即，尚有二十三户全家福未领。凭姓名或底片编号到店领取。相框太重，照片可单取。没有收据的，请说出拍照那天穿的衣服。'],26,36)
 type('长街邮市西口　晚八时打烊',1053,1965,24,416)
 box(58,2054,1444,3);type('临川日报社主办　　印刷街二号轮转车间承印　　　　　　　　夜班编辑　江禾　　　01　要闻',60,2080,26,1444,black,700)
 for(let j=0;j<33000;j++)box(r()*1560,r()*2160,1+r()*3,1+r()*2,'#5e492414')
 for(let i=-9;i<10;i++)box(780+i,0,1,2160,i<0?'#28190704':'#fffdf119')
 return g.canvas
}
export function newspaper(ctx,mode,resume){
 const $=id=>document.getElementById(id),view=$('pageScroll'),page=$('newsPage')
 let scale=1
 function zoom(k){const ratio=k/scale,x=(view.scrollLeft+view.clientWidth/2)*ratio,y=(view.scrollTop+view.clientHeight/2)*ratio
  scale=k;page.style.width=Math.round(k*100)+'%';view.scrollLeft=x-view.clientWidth/2;view.scrollTop=y-view.clientHeight/2}
 $('newsIn').onclick=()=>zoom(Math.min(5,scale*1.35));$('newsOut').onclick=()=>zoom(Math.max(1,scale/1.35))
 let start
 view.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||scale===1)return;start=[e.clientX,e.clientY,view.scrollLeft,view.scrollTop];view.setPointerCapture(e.pointerId)})
 view.addEventListener('pointermove',e=>{if(start){view.scrollLeft=start[2]+start[0]-e.clientX;view.scrollTop=start[3]+start[1]-e.clientY}})
 view.addEventListener('lostpointercapture',()=>start=null)
 $('fold').onclick=()=>resume()
 return {near(p){const h=p.y+altitude(p.z,p.x);return ctx.papers.some(([x,y,z])=>Math.abs(h-y)<2&&Math.hypot(p.x-x,p.z-z)<2.06)},
 open(){mode('news');page.getContext('2d').drawImage(ctx.frontPage,0,0);zoom(1);view.scrollTop=view.scrollLeft=0}}
}
