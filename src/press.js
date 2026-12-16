import {paper,seed} from './core.js'
import {altitude} from './relief.js'

const EDITIONS=[
 {id:0,name:'《临川晚报》2026年6月14日号外',photo:'photo_tram',accent:'#852e23',bg:'#eee6ce'},
 {id:1,name:'《临川晨报 · 滨江副刊》2026年6月11日',photo:'photo_family',accent:'#244b66',bg:'#ebe6d4'},
 {id:2,name:'《江岸工报 · 船坞与水厂专刊》2026年5月29日',photo:'photo_group',accent:'#7a4c21',bg:'#e8dec6'}
]

function drawHalftonePhoto(g,img,x,y,w,h,tint,r){
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 if(img&&img.width){
  // Cover-fit real photograph and apply authentic newsprint monochrome/duotone + halftone screen
  const ir=img.width/img.height,tr=w/h;
  let sx=0,sy=0,sw=img.width,sh=img.height;
  if(ir>tr){sw=img.height*tr;sx=(img.width-sw)*.5;}else{sh=img.width/tr;sy=(img.height-sh)*.5;}
  g.filter='grayscale(78%) contrast(116%) sepia(22%)';
  g.drawImage(img,sx,sy,sw,sh,x,y,w,h);
  g.filter='none';
  g.fillStyle=tint+'1f';g.fillRect(x,y,w,h);
  for(let yy=y;yy<y+h;yy+=4){g.fillStyle='rgba(24,22,18,.085)';g.fillRect(x,yy,w,1)}
  for(let xx=x;xx<x+w;xx+=5){g.fillStyle='rgba(245,238,218,.06)';g.fillRect(xx,y,1,h)}
 }else{
  // Crisp woodcut relief fallback when headless or before photo pack loads
  g.fillStyle='#d7d0b9';g.fillRect(x,y,w,h);
  const ln=(a,b,c,d,lw,col='#22241f')=>{g.strokeStyle=col;g.lineWidth=lw;g.beginPath();g.moveTo(x+a,y+b);g.lineTo(x+c,y+d);g.stroke()};
  for(let j=0;j<52;j++){const hh=35+r()*153;g.fillStyle='#8e8d7e';g.fillRect(x+j*19,y+312-hh,18,hh)}
  for(let xx of [48,300,552,804]){g.fillStyle='#22241f';g.fillRect(x+xx,y+261,53,157);ln(xx+22,340,xx+102,263,19);ln(xx+22,340,xx-53,263,19)}
  g.fillStyle='#22241f';g.fillRect(x,y+230,w,52);g.fillStyle='#eee6ce';g.fillRect(x,y+238,w,5);
  for(let xx of [129,462]){
   g.fillStyle='#22241f';g.fillRect(x+xx,y+138,326,91);g.fillStyle='#eee6ce';g.fillRect(x+xx+6,y+143,314,75);
   g.fillStyle=tint;g.fillRect(x+xx+6,y+196,314,16);
   for(let k=0;k<11;k++){g.fillStyle='#22241f';g.fillRect(x+xx+12+k*28,y+152,21,35)}
  }
  for(let yy=1;yy<h;yy+=4){g.fillStyle='#eee6ce55';g.fillRect(x,y+yy,w,1)}
 }
 g.strokeStyle='#22241f';g.lineWidth=3;g.strokeRect(x+1.5,y+1.5,w-3,h-3);
 g.restore();
}

export function frontPage(edition=0,photoImg=null){
 const ed=EDITIONS[edition%EDITIONS.length];
 const g=paper(1560,2160),r=seed(614+edition*911),black='#22241f',accent=ed.accent,bg=ed.bg,song='"Songti SC",SimSun,serif';
 const box=(x,y,w,h,c=black)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const type=(s,x,y,n,w=1440,c=black,b=400,f=song)=>{g.font=b+' '+n+'px '+f;g.textAlign='left';g.textBaseline='top';g.fillStyle=c;g.fillText(s,x,y,w)};
 function body(x,y,cols,parts,size=26,lh=38){
  for(let para of parts){
   let s='　　'+para;
   while(s){
    let n=cols;if('，。；、」？！：》'.includes(s[n]))n++;
    if('「《'.includes(s[n-1]))n--;
    type(s.slice(0,n),x,y,size,cols*size);s=s.slice(n);y+=lh;
   }
  }return y;
 }
 box(0,0,1560,2160,bg);

 if(edition===0){
  // Edition 0: 临川晚报 (2026年6月14日号外 — 东堤错位与末班电车)
  type('临川晚报',52,44,148,650,accent,900,'KaiTi,STKaiti,serif');
  type('L I N C H U A N   E V E N I N G   N E W S',68,200,25,612,accent,700,'Georgia');
  box(730,56,2,172);
  type('2026 年 6 月',772,56,35,350,black,700);type('14',768,98,96,135,black,900,'Georgia');
  type('星期日',915,145,30,158);type('本市晚刊 · 号外',774,204,23,280,accent,700);
  box(1094,56,2,172);type('本市今夜  ·  阵雨转阴',1133,60,30,375,black,700);
  type('东南风 3—4 级　21～26℃',1133,108,24,372);
  // Mini barometric trend sparkline in weather box
  g.strokeStyle=accent;g.lineWidth=3;g.beginPath();
  for(let k=0;k<8;k++){const px=1136+k*46,py=162+Math.sin(k*.9)*10+(k>4?8:0);if(k===0)g.moveTo(px,py);else g.lineTo(px,py);}
  g.stroke();
  type('总第 18372 期　气压 1003 hPa',1133,184,22,373);
  box(58,256,1444,8);box(58,270,1444,2);
  type('市防汛办发布第二号通告　　　　　山北供水车今晚分三路进城',85,304,38,1410,accent,700);
  type('东堤错位，临江四座水厂停取地下水',54,374,84,1450,black,900);
  type('各街道今夜开放临时取水点　　末班电车延后两小时　　请带好搪瓷桶和户口簿',68,496,34,1422);
  box(58,566,1444,3);box(1001,588,2,860);
  drawHalftonePhoto(g,photoImg,60,598,916,454,accent,r);
  type('摄 ／ 归班车　　午后雨歇，七路电车驶过东堤最后一段未封闭的高架桥面。　陈砚 摄',60,1068,24,916);
  box(60,1116,915,1);box(517,1138,1,306);
  body(60,1140,17,['本报讯（记者 许芦）凌晨四时许，东堤巡线员发现堤面两排白线错开了近半米。河水逆着排水沟往里流，值班室墙上的钟停在四时十六分。那时堤上还黑着，第一班送报的自行车险些掉进裂口。']);
  body(538,1140,16,['至截稿时，四座水厂仍未恢复取水。山北车队已调来十二辆运水车。夜班工人凭工牌可在次日清晨补领，街坊不必连夜排队。车队说，遇到楼里腿脚不便的住户，请把门牌写在桶盖上。']);
  type('夜班车改到哪儿开？',1028,598,43,465,black,900);
  type('记者在中央车站看到的新站牌',1030,674,27,468,accent,700);
  body(1032,740,17,['下午两点，老站长从梯子上下来，手里拿着一块写有「江南」的搪瓷牌。反面还是十年前的票价。他把牌子用布包好，放进售票室。','新站牌上只写了「换乘」。到站的乘客先交运行李，再按家属联上的号码乘梯下行。','记者问行李哪一天能取。一位穿蓝布衫的搬运工说，仓库里已经钉好了架子，每家都有一格。','站台上，广播一遍遍念着失物清单。排在头一件的是一只刚换过表带的手表。','五点一刻，一位老太太来领了表，站在窗口拨了好一阵。售票员提醒她，站里的钟已经停了。她说，我知道。家里那口子每天都把表拨快七分钟。'],26,36);
  box(1032,1396,464,2);type('本报记者　程舟　　十七时发稿',1037,1412,23,455);
  box(58,1483,1444,5);box(58,1494,1444,1);
  box(520,1514,1,516);box(1001,1514,1,516);
  type('末班时刻表',59,1530,42,430,black,900);type('仅限六月十四日夜间',60,1600,25,437,accent,700);
  for(let [i,s]of ['线路　　　发车站　　　末班','03　　 北苑温室　　22:40','07　　 西岸浴场　　23:15','12　　 南岸食堂　　23:50'].entries()){
   box(60,1660+i*66,434,i===0?4:1);type(s,65,1679+i*66,27,415,black,700);
  }
  box(60,1926,434,2);type('三线均在中央车站清客。',60,1955,25,434);
  type('寻　人',545,1530,42,423,black,900);
  body(545,1608,16,['林远，穿灰色工服，右袖口有一块蓝补丁。女儿小满在炉前夜校一班等你。','爸，下午他们来换门牌，我怕你认不出教室，把咱家的红伞挂在窗外了。从桥上就看得见。','你来晚了也不要紧。我跟老师说了，留一扇窗不关。'],26,36);
  type('街坊代登　免收费用',545,1989,23,425,accent);
  box(1028,1521,471,500);box(1034,1527,459,488,bg);
  type('华光照相馆',1057,1560,61,407,black,900,'KaiTi,serif');
  type('老 底 片  ·  即 日 可 取',1060,1658,28,409,accent,700);
  box(1056,1720,413,3);
  body(1059,1756,15,['搬迁在即，尚有二十三户全家福未领。凭姓名或底片编号到店领取。相框太重，照片可单取。没有收据的，请说出拍照那天穿的衣服。'],26,36);
  type('长街邮市西口　晚八时打烊',1053,1965,24,416);
  box(58,2054,1444,3);type('临川日报社主办　　印刷街二号轮转车间承印　　　　　夜班编辑 江禾　　　第 01 版 · 要闻',60,2080,26,1444,black,700);
 }else if(edition===1){
  // Edition 1: 临川晨报 · 滨江副刊 (2026年6月11日 — 生活画刊、江岸渡口、桂花苑随笔与老商铺广告)
  box(58,42,1444,10,accent);
  type('临川晨报',64,66,134,580,accent,900,'SimSun,"Songti SC",serif');
  box(664,74,6,140,accent);
  type('滨 江 副 刊',694,74,64,420,black,900,'KaiTi,STKaiti,serif');
  type('R I V E R S I D E   C U L T U R E   &   L I F E',696,156,22,430,accent,700,'Georgia');
  box(1148,68,2,150);
  type('2026 年 6 月 11 日',1174,72,30,320,black,700);
  type('星期四 · 农历四月廿六',1174,116,24,320);
  type('总第 9418 期　定价 1 元',1174,158,24,320);
  type('梅雨将至 · 桂花苑宜晾晒',1174,196,22,320,accent,700);
  box(58,240,1444,4,accent);box(58,250,1444,1);
  // Headline & Lead Photo on Right, Literary Column on Left
  type('入梅前的最后一个晴日：江畔长堤与青石渡剪影',60,280,62,1440,black,900);
  type('老洋楼修缮完工开放阅读角　·　桂花苑六月院落纪事　·　西桥钟楼整点校音公告',64,368,30,1430,accent,700);
  box(58,424,1444,2);
  drawHalftonePhoto(g,photoImg,580,450,922,580,accent,r);
  type('图 ／ 六月初的江畔石堤，梅雨前难得的柔光里，一家三口在柳荫下留影。　本报特约摄影 林昭',580,1046,23,922);
  box(548,448,2,990);
  type('桂花苑的梅雨笔记',62,452,48,464,accent,900,'KaiTi,serif');
  type('文 ／ 102 室 林清如',64,518,24,460,black,700);
  box(62,556,456,2);
  body(62,576,17,['今年入梅比往年迟了四天。院里两株老桂树还没开花，嫩叶却先抽了一寸。一楼 101 室的周婶趁着最后半天日头，把腌好的梅干菜摊在竹匾上，香气顺着楼梯井一直飘到二楼。','孩子们放学总爱绕去青石渡看修船坞的龙门吊。渡口新刷了暗青色的栏杆，雨一淋，石阶亮得像上了釉。','昨晚听收音机说，下周东堤要大修，江水可能会涨半尺。邻里们都在阳台收花盆，只有 202 室的周大姐还忙着给街坊修补校服，缝纫机哒哒响到十点。','临川这座城，好像总是在雨来之前最安静。江风把梧桐叶翻过来，露出一片银灰色的背，城里的每扇窗都知道要关拢了。'],26,38);
  // Mid-right 2-column city chronicle
  box(580,1096,922,2);box(1042,1118,1,320);
  type('苔石老洋楼书室重开',580,1118,36,440,black,900);
  body(580,1172,16,['位于临江西岸的苔石老洋楼近日完成二楼廊台木作加固，重新向街坊开放旧报刊与地方志借阅。二楼观江阳台可远眺西桥古钟楼与江面航标。'],25,36);
  type('西桥古钟楼本周校音',1066,1118,36,430,black,900);
  body(1066,1172,16,['钟表行老师傅将于周五上午九时登塔为老座钟上油校准。届时整点报时将短暂停歇两小时，午后恢复如常，请沿河商户周知。'],25,36);
  // Bottom 3-column classifieds, Tide Chart & Vintage Illustrated Ads
  box(58,1468,1444,5,accent);box(58,1479,1444,1);
  box(520,1500,1,528);box(1010,1500,1,528);
  type('临江渡口潮汐与渡船表',60,1512,38,440,accent,900);
  for(let [i,row] of ['渡口航线　　首班　　末班　　间隔','青石渡—南岸　05:40　22:30　15分','东埠—北辰港　06:00　21:45　20分','西桥—植物园　06:30　20:30　30分','夜航货运补给　23:00　04:00　按需'].entries()){
   box(60,1578+i*62,438,i===0?3:1);type(row,64,1594+i*62,24,432,black,i===0?700:400);
  }
  type('注：阵雨超过五级风时西桥支线改停东埠。',60,1924,23,438,accent);
  // Center vintage ad: Watchmaker & Bicycle shop
  box(544,1512,442,242);box(550,1518,430,230,bg);
  type('老 钟 表 维 修 行',580,1542,44,370,black,900,'KaiTi,serif');
  type('专修上海牌 · 机械挂钟 · 怀表校频',574,1606,22,380,accent,700);
  body(568,1648,15,['长街老店三十年，换游丝、配表蒙、洗油保养立等可取。'],23,32);
  box(544,1776,442,242,accent);box(550,1782,430,230,bg);
  type('青 禾 车 行',596,1802,46,340,accent,900,'SimHei,sans-serif');
  type('二八大杠翻新 · 补胎打气 · 链条上油',568,1866,22,390,black,700);
  body(568,1910,15,['梅雨季免费检查刹车皮，凭厂牌买铃铛九折。'],23,32);
  // Right column: Community Bulletin & Cinema schedule
  type('南岸露天影院六月片单',1036,1512,38,460,black,900);
  body(1036,1574,16,['六月十二日（周五）晚七点半：《城南旧事》（35mm 拷贝修复版）','六月十三日（周六）晚七点半：《江畔灯火》纪录片','六月十四日（周日）晚七点半：露天戏曲电影专场（如遇中雨改至下周）'],25,37);
  box(1036,1928,456,2);type('自带竹椅马扎，门口售卖冰镇青禾汽水。',1036,1948,24,456,accent,700);
  box(58,2054,1444,3,accent);type('临川晨报社出版　　发行部电话 6412-088　　　　　副刊主编 沈青　　　第 04 版 · 滨江画刊',60,2080,26,1444,black,700);
 }else{
  // Edition 2: 江岸工报 · 船坞与水厂专刊 (2026年5月29日 — 工业与基建双周刊)
  box(58,42,1444,186,black);box(66,50,1428,170,bg);
  box(74,58,210,154,accent);
  type('工报',102,82,78,160,'#f4e7c6',900,'SimHei,sans-serif');
  type('双 周 刊',116,166,26,140,'#f4e7c6',700);
  type('江 岸 工 报',326,64,116,660,black,900,'SimHei,"Microsoft YaHei",sans-serif');
  type('R I V E R F R O N T   W O R K S   &   S H I P Y A R D   G A Z E T T E',330,184,21,720,accent,700,'monospace');
  box(1090,64,2,142);
  type('2026 年 5 月 29 日',1120,70,30,350,black,700);
  type('第 412 期 · 内部赠阅',1120,114,24,350,accent,700);
  type('南岸船坞 / 水厂 / 电车局联办',1120,158,22,350);
  box(58,250,1444,4);
  type('三号干船坞龙门吊完成大修，今夏承担六艘渡轮检船任务',60,282,56,1440,black,900);
  type('高架环街四层电网例行巡检通报　　·　　东岭风电站新增两号测风塔',64,364,30,1430,accent,700);
  box(58,418,1444,2);
  drawHalftonePhoto(g,photoImg,60,444,900,564,accent,r);
  type('档 ／ 南岸渡口与修船坞班组在三号船台前合影留念。　船坞档案室供稿',60,1022,23,900);
  // Right sidebar: Technical Schematic Diagram of Elevated Ring Street & Water Works
  box(986,444,516,610);box(992,450,504,598,bg);
  type('临川水网与环街高程简图',1018,470,34,450,accent,900);
  box(1016,520,456,2);
  // Crisp geometric architectural elevation diagram
  g.strokeStyle=black;g.lineWidth=3;
  g.strokeRect(1024,548,440,260);
  for(const [yy,lbl] of [[600,'上城区 +115m'],[670,'下环街 +69m'],[745,'旧城街面 +0m'],[792,'地下水道 -18m']]){
   g.strokeStyle=accent;g.setLineDash([8,6]);g.beginPath();g.moveTo(1030,yy);g.lineTo(1456,yy);g.stroke();g.setLineDash([]);
   type(lbl,1036,yy-26,20,240,black,700,'monospace');
  }
  // Tower silhouette & viaduct piers in diagram
  g.fillStyle=black;g.fillRect(1260,556,36,248);g.fillRect(1140,670,12,134);g.fillRect(1360,670,12,134);
  type('天衡塔 237m',1304,562,20,150,accent,700);
  body(1018,832,16,['注：如遇汛期水位超警戒线，沿江四座泵站自动切入备用柴油机组，地下应急通道照明由北院变电所直供。'],24,34);
  // Middle 3-column work reports
  box(58,1084,1444,3);box(530,1106,1,420);box(1010,1106,1,420);
  type('高炉车间降温与轮班调整',60,1108,36,445,black,900);
  body(60,1164,16,['六月起进入高温季，南岸炼铁车间早中晚三班各缩短四十分钟，班中发放绿豆汤与盐汽水。炉前夜校仍照常于每晚七时开课，欢迎青工报名电工与制图基础班。'],25,36);
  type('东堤水位监测站读数异常',556,1108,36,430,accent,900);
  body(556,1164,16,['近一周以来，东堤三号水尺夜间出现轻微沉降波动。总工室已安排地质队复测桩基，并通知沿线电车减速至每小时二十五公里通行。'],25,36);
  type('职工食堂六月菜谱预告',1036,1108,36,450,black,900);
  body(1036,1164,16,['周一：红烧带鱼、清炒空心菜','周三：梅干菜扣肉、冬瓜排骨汤','周五：油焖茄子、手工葱油面','周日加餐：冰镇绿豆百合汤，凭饭票免费加汤一碗。'],25,36);
  // Bottom strip: Safety Rules & Lost Tools Notice
  box(58,1554,1444,5);box(58,1565,1444,1);
  box(760,1586,1,440);
  type('安全生产守则（防汛特别版）',60,1594,40,670,accent,900);
  body(60,1656,24,['一、雨天登高检修龙门吊与高架线缆，必须双绳系挂并佩戴绝缘手套。','二、各泵房值班记录每两小时手写归档，严禁空岗。','三、工具间借出扭力扳手、游标卡尺须当日签还，交接班清点无误后方可离厂。','四、发现堤坝渗水、路面裂缝立即拨打总调度室分机 402。'],25,38);
  type('失物招领 · 工会公告',790,1594,40,680,black,900);
  body(790,1656,24,['一、二号船台更衣室拾获棕色皮套游标卡尺一把，刻有「老陈」字样，请至门卫室认领。','二、电车库夜班拾得蓝色保温饭盒一个，内有铝勺。','三、下周六上午举办厂区跳蚤市场，旧书籍、收音机、自行车零件均可登记交换。'],25,38);
  box(58,2054,1444,3);type('江岸工业联委会编印　　南岸船坞印刷科排印　　　　　责任编辑 周铁军　　　双周专刊',60,2080,26,1444,black,700);
 }

 // Shared tactile newsprint fiber grain & center fold shadow
 for(let j=0;j<28000;j++)box(r()*1560,r()*2160,1+r()*3,1+r()*2,'#5e492414');
 for(let i=-9;i<10;i++)box(780+i,0,1,2160,i<0?'#28190705':'#fffdf11c');
 return g.canvas;
}

export function newspaper(ctx,mode,resume){
 const $=id=>document.getElementById(id),view=$('pageScroll'),page=$('newsPage');
 let scale=1,currentEd=0;
 const photos=new Map(),canvases=[ctx.frontPage,null,null];
 function renderEd(ed){
  currentEd=((ed%EDITIONS.length)+EDITIONS.length)%EDITIONS.length;
  const spec=EDITIONS[currentEd];
  const img=photos.get(spec.photo)||null;
  if(!canvases[currentEd]||img)canvases[currentEd]=frontPage(currentEd,img);
  page.getContext('2d').drawImage(canvases[currentEd],0,0);
  // Lazily load real vintage photograph for halftone newsprint rendering!
  if(!img&&ctx.assets){
   ctx.assets.loadPBR(spec.photo,tex=>{
    if(tex?.map?.image){
     photos.set(spec.photo,tex.map.image);
     canvases[currentEd]=frontPage(currentEd,tex.map.image);
     if(document.body.dataset.state==='news'&&currentEd===spec.id){
      page.getContext('2d').drawImage(canvases[currentEd],0,0);
     }
    }
   });
  }
 }
 function zoom(k){const ratio=k/scale,x=(view.scrollLeft+view.clientWidth/2)*ratio,y=(view.scrollTop+view.clientHeight/2)*ratio;
  scale=k;page.style.width=Math.round(k*100)+'%';view.scrollLeft=x-view.clientWidth/2;view.scrollTop=y-view.clientHeight/2}
 $('newsIn').onclick=()=>zoom(Math.min(5,scale*1.35));$('newsOut').onclick=()=>zoom(Math.max(1,scale/1.35));
 if($('newsPrev'))$('newsPrev').onclick=()=>{renderEd(currentEd-1);zoom(1);view.scrollTop=view.scrollLeft=0};
 if($('newsNext'))$('newsNext').onclick=()=>{renderEd(currentEd+1);zoom(1);view.scrollTop=view.scrollLeft=0};
 let start;
 view.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||scale===1)return;start=[e.clientX,e.clientY,view.scrollLeft,view.scrollTop];view.setPointerCapture(e.pointerId)});
 view.addEventListener('pointermove',e=>{if(start){view.scrollLeft=start[2]+start[0]-e.clientX;view.scrollTop=start[3]+start[1]-e.clientY}});
 view.addEventListener('lostpointercapture',()=>start=null);
 $('fold').onclick=()=>resume();
 function findNear(p){
  const h=p.y+altitude(p.z,p.x);
  return ctx.papers.findIndex(([x,y,z])=>Math.abs(h-y)<2&&Math.hypot(p.x-x,p.z-z)<2.06);
 }
 return {
  near(p){return findNear(p)>=0},
  title(p){const idx=findNear(p);return EDITIONS[idx>=0?idx%EDITIONS.length:0].name},
  open(p){
   const idx=p?findNear(p):0;
   mode('news');renderEd(idx>=0?idx%EDITIONS.length:0);zoom(1);view.scrollTop=view.scrollLeft=0;
  }
 }
}
