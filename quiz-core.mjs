export const VERSION=3;
export const questions=[
 {title:'逛生活小店，哪一区最让你停下来？',options:['有质感的镜梳、梳妆小物','追剧、桌面上的便捷小工具','漂亮又轻巧的小包、整理用品','没见过的新口味、新奇小设计']},
 {title:'忙完一天，哪份小奖励最对胃口？',options:['洗漱打理好，清清爽爽地变漂亮','找个舒服姿势，看几集轻松短剧','尝一点喜欢的口味的新搭配','窝进柔软的小角落，安静放松']},
 {title:'每天用的小东西，你最愿意为哪点升级？',options:['外形、颜色、细节更有质感','真的省事，用起来特别顺手','触感和使用感受更舒服','有巧思，能带来一点新鲜感']},
 {title:'东西好看又新鲜，什么会让你放弃？',options:['清洗、保养太麻烦','又重又占地方，放着也费事','口味、尺寸或适配不确定','很心动，但很少有机会用']},
 {title:'刷视频或追剧时，哪点最想改善？',options:['老拿着手机，手有点累','想换个姿势，屏幕却不好摆','坐着躺着，都差一点舒服','目前挺顺手，不需要添设备']},
 {title:'梳妆和出门准备，哪处最值得改善？',options:['镜子和光线，看得更清楚','梳头打理，舒服又顺手','小物分类，想拿的立刻找到','这些都很满意，不想再添']},
 {title:'看到没尝过的限定饮品，你更可能？',options:['喜欢的老口味有新搭配，就试试','颜值、包装很漂亮，会有点心动','组合越奇特，越想尝尝看','先看真实评价，值得才试']},
 {title:'只能留一份日常小升级，你会选？',options:['漂亮又好用的梳妆小物','让看剧、放松更舒服的小搭档','每天出门都用得上的随身小物','一份能尝到新鲜感的小享受']},
 {title:'2027，想让哪组颜色陪你过日常？',note:'想想会长期使用的小物，选最喜欢的配色。',options:['奶油白、浅杏、暖棕','鼠尾草绿、米白、橄榄绿','雾蓝、浅灰、藏蓝','灰粉、豆沙、酒红'],palettes:[['#F6ECDD','#E3B787','#986B4E'],['#A6B59B','#EEEFE7','#687B55'],['#A3BBD4','#E0E3E9','#354A66'],['#D2ADB7','#B98090','#773D52']]},
 {title:'身边常用的小物件，你偏爱哪种风格？',options:['简洁素色，少装饰、耐看','温柔圆润，淡淡的颜色','带点复古，材质细节特别','有趣的小巧思，但不过分夸张']}
];
export const METHOD={
 title:'消费偏好分析，不是人格诊断',
 summary:'借鉴消费研究对享乐价值与实用价值的区分，同时考虑使用便利性。通过具体场景、重复出现的线索与排除条件，生成日常物件灵感。',
 limit:'这10道自编情境题未经心理测量效度验证；维度只描述本次选择，匹配规则不代表喜欢概率。幸运色用于趣味呈现，不预测运势。',
 sources:[{title:'Batra & Ahtola（1991）：享乐价值与实用价值',url:'https://doi.org/10.1007/BF00436035'},{title:'Baskin 等（2014）：物品的吸引力与实际使用便利性',url:'https://doi.org/10.1086/675737'}]
};
export const getQuestions=()=>questions;
export const getRoute=()=> 'v3';
export function validatePartial(a){return Array.isArray(a)&&a.length===10&&Array.from(a).every(v=>v===null||Number.isInteger(v)&&v>=0&&v<4);}
export function validateAnswers(a){return validatePartial(a)&&a.every(v=>v!==null);}
export const colors = [
  {id:'apricot',name:'暖杏',english:'APRICOT GLOW',hex:'#DBAA75',ink:'#67452C',light:'#FBF0E2',palette:['#DBAA75','#F7EADA','#98755B'],poem:'把平常的日子，过得有滋有味。',description:'暖杏是晨光和温热面包之间的颜色。你在日常配色里选了奶油白、浅杏与暖棕：温暖、有质感，也适合长久相处。',ritual:'留一点时间给认真吃饭、慢慢出门，和那些微小但确定的快乐。'},
  {id:'green',name:'鼠尾草绿',english:'SAGE WHISPER',hex:'#9CAB88',ink:'#46583B',light:'#EDF2E7',palette:['#9CAB88','#E7E8D9','#697557'],poem:'照自己的步调，慢慢长出新叶。',description:'鼠尾草绿是雨后叶片上安静的颜色。你在日常配色里选了绿、米白与橄榄绿：自然、舒展，适合给生活留一点呼吸。',ritual:'找一条喜欢的小路，或给窗边留一点绿。允许生活偶尔慢半拍。'},
  {id:'blue',name:'雾蓝',english:'MISTY BLUE',hex:'#9FB9D3',ink:'#3D5772',light:'#ECF2FA',palette:['#9FB9D3','#E4E8EF','#526985'],poem:'留一点空白，好事会慢慢靠近。',description:'雾蓝是天空刚放晴时的颜色。你在日常配色里选了雾蓝、浅灰与藏蓝：清爽、耐看，像替忙碌的日常开了一扇窗。',ritual:'整理一个经常待的角落，让视线清爽一点，也给自己留一段不被打扰的时间。'},
  {id:'rose',name:'豆沙玫瑰',english:'DUSTY ROSE',hex:'#C998AA',ink:'#784458',light:'#F9EBF1',palette:['#C998AA','#EEDDE2','#8F566B'],poem:'温柔有自己的颜色，也有自己的光。',description:'豆沙玫瑰是花瓣和傍晚之间的颜色。你在日常配色里选了灰粉、豆沙与酒红：柔和而不寡淡，一点细节就能带来好心情。',ritual:'让一个常用的小物件换上喜欢的颜色，把一点美感放进每天都会遇到的地方。'}
];


const signals=[
 [[3,1,0,0],[0,2,1,0],[2,2,0,0],[1,0,3,0]],
 [[2,0,0,1],[0,1,0,2],[0,0,2,1],[0,0,0,3]],
 [[3,0,0,0],[0,3,0,0],[0,0,0,3],[0,0,3,0]],
 [[0,3,0,1],[0,3,0,0],[0,2,0,0],[0,3,0,0]],
 [[0,3,0,1],[0,2,0,2],[0,0,0,3],[0,0,0,0]],
 [[3,2,0,0],[0,2,0,2],[1,3,0,0],[0,1,0,0]],
 [[0,2,1,0],[3,0,1,0],[0,0,3,0],[0,3,0,0]],
 [[2,2,0,0],[0,2,0,2],[0,3,0,0],[0,0,3,1]],
 [[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],
 [[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]
];
const dimensionInfo=[['aesthetic','悦己审美','外观、细节与精致感'],['utility','实用省心','顺手、轻便与日常频率'],['novelty','尝新探索','新口味、新设计与好奇心'],['comfort','舒适松弛','触感、放松与使用感受']];
const catalogue=[
 {id:'mirror',name:'便携补光小镜',group:'beauty',icon:'mirror',qualities:[3,2,1,1],scene:'出门前随手整理，也能照顾到细节',reason:'把喜欢的精致感放进每天都会遇到的梳妆场景，小巧款更容易融入日常。'},
 {id:'comb',name:'轻巧气垫梳',group:'beauty',icon:'comb',qualities:[2,3,0,3],scene:'给每天的梳头打理做一点升级',reason:'日常打理的顺手感和舒适感都有价值，优先看轻巧、好握、易清洁的款式。'},
 {id:'makeup',name:'分隔化妆小包',group:'beauty',icon:'pouch',qualities:[3,3,0,1],scene:'梳妆小物各有位置，出门更轻松',reason:'用清晰分区承接对精致与顺手的双重偏好，颜色和材质可以按你的风格来选。'},
 {id:'stand',name:'折叠看剧支架',group:'digital',icon:'stand',qualities:[1,3,1,3],scene:'让屏幕有个位置，双手可以休息',reason:'把轻松看剧变得更方便，选择折叠后不占地方、角度好调的简单款式。'},
 {id:'pouch',name:'轻薄随身整理包',group:'carry',icon:'pouch',qualities:[2,3,0,1],scene:'把常带的小东西轻巧地收在一起',reason:'让好看落在随身实用的小细节里，分区别太复杂，拿取和清洁都更省心。'},
 {id:'tray',name:'趣味桌面归位盒',group:'carry',icon:'box',qualities:[3,2,2,1],scene:'常用的小物，有一个看着开心的位置',reason:'给新鲜感一个实际用途；用一个小巧的归位点，承接你喜欢的颜色和设计细节。'},
 {id:'mask',name:'轻柔遮光眼罩',group:'comfort',icon:'mask',qualities:[1,2,0,3],scene:'给自己的安静休息留一点仪式感',reason:'把舒适感做成轻便的小物，重点看不勒、好清洗；是否习惯戴眼罩仍可以慢慢确认。'},
 {id:'throw',name:'柔软午休小毯',group:'comfort',icon:'throw',qualities:[2,1,0,3],scene:'窝着看剧或午休时，多一点柔软',reason:'把喜欢的颜色和舒服的触感放在一起，更适合家里或办公室固定使用的小尺寸款。'},
 {id:'cushion',name:'轻巧支撑靠垫',group:'comfort',icon:'cushion',qualities:[1,2,0,3],scene:'给常坐的小角落添一点舒服的支撑',reason:'从经常使用的坐姿场景出发，先确认大小和软硬喜好，再挑易拆洗、不过分厚重的款式。'},
 {id:'drink',name:'限定口味饮品体验',group:'experience',icon:'drink',qualities:[2,1,3,2],scene:'给熟悉的生活，尝一口小小的新鲜',reason:'把好奇心用在一次轻量体验上，可以先从喜欢的口味的新搭配开始，不必押注整套陌生味道。'}
];
function categoryCues(a){
 const c={beauty:[],digital:[],carry:[],comfort:[],experience:[]};
 const add=(group,q,w)=>c[group].push({q:q+1,w});
 add(['beauty','digital','carry','experience'][a[0]],0,3);
 add(['beauty','digital','experience','comfort'][a[1]],1,2);
 if(a[4]<2)add('digital',4,5);else if(a[4]===2)add('comfort',4,4);
 if(a[5]<3)add('beauty',5,4);
 if(a[6]===0)add('experience',6,1);else if(a[6]===2)add('experience',6,3);
 if(a[7]===0)add('beauty',7,6);else if(a[7]===1){add('digital',7,3);add('comfort',7,3);}else add(a[7]===2?'carry':'experience',7,6);
 return c;
}
export function analyze(a){
 if(!validateAnswers(a))throw new Error('请先完成全部题目');
 const raw=[0,0,0,0],max=[0,0,0,0],evidence=[[],[],[],[]];
 for(let q=0;q<10;q++)for(let j=0;j<4;j++){raw[j]+=signals[q][a[q]][j];max[j]+=Math.max(...signals[q].map(v=>v[j]));if(signals[q][a[q]][j]>=2)evidence[j].push(q+1);}
 const dimensions=dimensionInfo.map(([id,name,meaning],j)=>({id,name,meaning,value:Math.round(raw[j]/max[j]*100),evidence:evidence[j],label:raw[j]/max[j]>=.53&&evidence[j].length>=2?'较明显':raw[j]/max[j]>=.25?'有一些':'暂不明显'}));
 const d=Object.fromEntries(dimensions.map(x=>[x.id,x.value]));
 let profile,interpretation;
 if(d.aesthetic>=45&&d.utility>=45){profile='精致实用派';interpretation='你更愿意让好看进入每天会用的东西里：颜色、材质和细节带来愉悦，顺手与使用频率决定它能否长久留下。适合你的，是日常用品的一点质感升级。';}
 else if(d.novelty>=45&&d.novelty>=d.utility){profile='轻量尝鲜派';interpretation='新鲜感会让你愿意停下来多看一眼。你的日常灵感可以从新口味、小设计和有巧思的物件开始；先用小体量体验探索，再决定哪些值得长期留下。';}
 else if(d.comfort>=40&&d.comfort>d.aesthetic){profile='松弛悦己派';interpretation='你更在意一个东西实际用起来的感受。能让身体放松、让追剧或休息少一点负担的小升级，更容易成为生活里经常想起的存在。';}
 else if(d.utility>=d.aesthetic){profile='省心升级派';interpretation='你对物件的判断更贴近日常：拿取是否方便、能否减少麻烦、是否经常用得到。清晰、轻巧、好上手的小物，更容易给你持续的满足感。';}
 else{profile='细节心动派';interpretation='你会被外观、触感和设计细节打动，也愿意让生活保留一点轻盈的乐趣。适合先从常看见、常接触的小物入手，让心动有一个具体的落点。';}
 const tradeoff=[
 '你愿意让日常更有质感，也明确不想增加清洗和保养的任务。适合优先选择结构简单、容易清洁的小物，把精致感留在使用里。',
 '你会考虑物件进入生活之后的空间和携带负担。小巧、轻便、能收起来的设计，更有机会让新鲜感变成长期的陪伴。',
 '你对口味、尺寸和适配的不确定性比较在意。适合先从可调节、好适配，或熟悉基础上的小变化开始，让尝试更轻松。',
 '你的心动会经过“能不能经常用”的筛选。更适合升级已有的日常场景，让新物件有明确用途，减少买来后闲置的机会。'
 ][a[3]]+(a[6]===0?' 你对饮品的选择也偏向熟悉口味上的小变化，尝鲜可以循序渐进。':a[6]===2?' 在饮品场景里你又愿意探索奇特组合，好奇心可以先放在低负担的小体验上。':'');
 const cues=categoryCues(a);
 let objects=catalogue.filter(o=>!(a[5]===3&&o.group==='beauty')&&!(a[4]===3&&o.id==='stand')).map(o=>{
  let bonus=0;if(o.id===['mirror','comb','makeup'][a[5]])bonus+=5;if(o.id==='cushion'&&a[4]===2)bonus+=4;
  if(a[3]===1&&['throw','cushion'].includes(o.id))bonus-=5;if(a[6]===3&&o.id==='drink')bonus-=3;
  const ev=cues[o.group].map(x=>x.q),aff=cues[o.group].reduce((s,x)=>s+x.w,0);
  const fit=o.qualities.reduce((sum,v,j)=>sum+v*dimensions[j].value/100,0);
  return {...o,score:aff*3+fit+bonus,evidence:ev.length?[...new Set(ev)]:[3],support:ev.length>=2?'多条线索支持':ev.length===1?'单一场景线索':'探索灵感'};
 }).sort((x,y)=>y.score-x.score||x.id.localeCompare(y.id));
 const selected=[],counts={},families=new Set();for(const o of objects){const family=['makeup','pouch'].includes(o.id)?'bag':o.id;if((counts[o.group]??0)>=2||families.has(family))continue;selected.push(o);families.add(family);counts[o.group]=(counts[o.group]??0)+1;if(selected.length===4)break;}
 const confidence=selected[0].support==='多条线索支持'?'主要方向有多条线索支持':'这次偏好适合继续探索';
 const note=a[5]===3?'你已表示梳妆用品很满意，这次的小物灵感避开了镜梳与化妆包。':a[4]===3?'你表示看剧设备已经顺手，这次不再推荐看剧支架。':'物件只是偏好灵感，是否已有、具体规格与实际使用习惯仍需确认。';
 return {color:colors[a[8]],profile,interpretation,tradeoff,dimensions,objects:selected,confidence,note,style:['简洁素色','温柔圆润','复古细节','有趣巧思'][a[9]],method:METHOD};
}
