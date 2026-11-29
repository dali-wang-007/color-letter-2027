export const VERSION = 2;
export const questions = [
 {title:'2027，想让哪组颜色陪你过日常？',note:'选你愿意经常看到、长期使用的颜色。',options:['奶油白、浅杏、暖棕','鼠尾草绿、米白、橄榄绿','雾蓝、浅灰、藏蓝','灰粉、豆沙、酒红'],palettes:[['#F6ECDD','#E3B787','#986B4E'],['#A6B59B','#EEEFE7','#687B55'],['#A3BBD4','#E0E3E9','#354A66'],['#D2ADB7','#B98090','#773D52']]},
 {title:'哪个日常小麻烦，你最想解决？',options:['小东西总散着，找起来费劲','充电、灯光或手机摆放不顺手','出门带东西，又重又不方便','休息时，还差一点舒服劲儿']},
 {title:'逛集合店，你最容易在哪儿停下？',options:['镜梳、小包、整理小物','台灯、支架、便捷小工具','轻便的通勤和出行用品','柔软织物、放松休息用品']},
 {title:'每天用的小物件，你喜欢什么样？',options:['简洁耐看，装饰少一点','圆润柔和，颜色温柔','有复古感，材质细节特别','带点新奇巧思，看着有趣']},
 {title:'遇到没用过的新奇小东西，你会？',options:['喜欢就试，体验本身就有意思','先看能不能经常用，再决定','先看真实评价，少踩点坑','通常继续用熟悉、顺手的东西']},
 {title:'什么最容易让你对好东西失去兴趣？',options:['清洗、保养太麻烦','太占地方，不知道放哪儿','好看，却很少有机会用','用着不够舒服、不够顺手']},
 {title:'能免费升级一处生活细节，你选？',options:['整理自己和收好随身小物','常待的桌面，用起来更方便','日常出门，轻便又省心','休息的时候，更舒服一点']},
 {title:'整理自己的时候，最想改善什么？',options:['随身小物，分类更好找','梳头照镜子，舒服又好用','出门的包，装得轻巧有序','这些目前都挺满意']},
 {title:'下面哪些已经顺手，暂时不想换？',note:'可多选；都没有就选最后一项。',multi:true,options:['化妆包、随身收纳包','梳子或镜子','包中包、分装小袋','暂时没有特别满意的']},
 {title:'给2027许个小愿望，你更希望？',options:['东西好找，生活更有序','每天多一点舒服的休息','出门轻便，少手忙脚乱','常用的东西顺手，少点打断']}
];
const routes=['order','desk','travel','comfort'];
const followups={
 order:{title:'整理自己的时候，最想改善什么？',options:['随身小物，分类更好找','梳头照镜子，舒服又好用','出门的包，装得轻巧有序','这些目前都挺满意'],owned:['化妆包、随身收纳包','梳子或镜子','包中包、分装小袋','暂时没有特别满意的']},
 desk:{title:'桌面上，哪个细节最想变顺手？',options:['手机摆放和看屏幕','灯光和桌面照明','充电、续航和线材整理','这些目前都挺满意'],owned:['手机支架','桌面灯','充电器或移动电源','暂时没有特别满意的']},
 travel:{title:'出门的时候，最想轻松一点的是？',options:['遮阳挡雨，轻便又好带','东西分装，拿取更方便','手机有电，出门更安心','这些目前都挺满意'],owned:['轻便雨伞','随身收纳或分装小包','移动电源','暂时没有特别满意的']},
 comfort:{title:'给休息加一点舒适，你更在意？',options:['遮光好，眼睛能安静休息','盖着或摸着，柔软又舒服','久坐的时候，身体有支撑','这些目前都挺满意'],owned:['眼罩','柔软的盖毯','靠垫或坐垫','暂时没有特别满意的']}
};
export function getRoute(a=[]){
 if(Number.isInteger(a[6])&&a[6]>=0&&a[6]<4)return routes[a[6]];
 const scores={order:0,desk:0,travel:0,comfort:0};
 for(const [i,w]of [[1,3],[2,2],[6,4]])if(Number.isInteger(a[i])&&a[i]>=0&&a[i]<4)scores[routes[a[i]]]+=w;
 const priority=routes[a[6]]??'order';
 return routes.slice().sort((x,y)=>scores[y]-scores[x]||(x===priority?-1:y===priority?1:0))[0];
}
export function getQuestions(a=[]){
 const f=followups[getRoute(a)];
 return questions.map((q,i)=>i===7?{...q,title:f.title,options:f.options}:i===8?{...q,options:f.owned}:q);
}
export function validatePartial(a){
 return Array.isArray(a)&&a.length===10&&a.every((v,i)=>v===null||(i===8
 ?Array.isArray(v)&&v.length>0&&new Set(v).size===v.length&&v.every(x=>Number.isInteger(x)&&x>=0&&x<4)&&!(v.includes(3)&&v.length>1)
 :Number.isInteger(v)&&v>=0&&v<4));
}
export function validateAnswers(a){return validatePartial(a)&&a.every(v=>v!==null);}
export const colors = [
  {id:'apricot',name:'暖杏',english:'APRICOT GLOW',hex:'#DBAA75',ink:'#67452C',light:'#FBF0E2',palette:['#DBAA75','#F7EADA','#98755B'],poem:'把平常的日子，过得有滋有味。',description:'暖杏是晨光和温热面包之间的颜色。你在日常配色里选了奶油白、浅杏与暖棕：温暖、有质感，也适合长久相处。',ritual:'留一点时间给认真吃饭、慢慢出门，和那些微小但确定的快乐。'},
  {id:'green',name:'鼠尾草绿',english:'SAGE WHISPER',hex:'#9CAB88',ink:'#46583B',light:'#EDF2E7',palette:['#9CAB88','#E7E8D9','#697557'],poem:'照自己的步调，慢慢长出新叶。',description:'鼠尾草绿是雨后叶片上安静的颜色。你在日常配色里选了绿、米白与橄榄绿：自然、舒展，适合给生活留一点呼吸。',ritual:'找一条喜欢的小路，或给窗边留一点绿。允许生活偶尔慢半拍。'},
  {id:'blue',name:'雾蓝',english:'MISTY BLUE',hex:'#9FB9D3',ink:'#3D5772',light:'#ECF2FA',palette:['#9FB9D3','#E4E8EF','#526985'],poem:'留一点空白，好事会慢慢靠近。',description:'雾蓝是天空刚放晴时的颜色。你在日常配色里选了雾蓝、浅灰与藏蓝：清爽、耐看，像替忙碌的日常开了一扇窗。',ritual:'整理一个经常待的角落，让视线清爽一点，也给自己留一段不被打扰的时间。'},
  {id:'rose',name:'豆沙玫瑰',english:'DUSTY ROSE',hex:'#C998AA',ink:'#784458',light:'#F9EBF1',palette:['#C998AA','#EEDDE2','#8F566B'],poem:'温柔有自己的颜色，也有自己的光。',description:'豆沙玫瑰是花瓣和傍晚之间的颜色。你在日常配色里选了灰粉、豆沙与酒红：柔和而不寡淡，一点细节就能带来好心情。',ritual:'让一个常用的小物件换上喜欢的颜色，把一点美感放进每天都会遇到的地方。'}
];

const routines = {
  order:{id:'order',title:'把日常整理得刚刚好',keyword:'有序 · 轻巧 · 顺手',summary:'你的选择多次落在整理、收纳和方便取用上。对你来说，东西好找、日常省心，是很实在的幸福感。',tip:'给经常找不到的小东西留一个固定位置，少一次翻找，就多一点轻松。'},
  desk:{id:'desk',title:'让常用的东西更顺手',keyword:'便捷 · 清爽 · 省心',summary:'你的选择多次指向桌面、手机使用和日常便利。你在意的是，小细节能否真正解决麻烦，让每一天少一点打断。',tip:'先解决一个反复出现的小麻烦。一次舒服的照明，或顺手的摆放，也能改变每天的体验。'},
  travel:{id:'travel',title:'轻装出门，随心走走',keyword:'轻便 · 自在 · 流动',summary:'你的选择更多落在出门、携带和行动方便上。能轻一点、少一点负担，往往比多添一件东西更让你心动。',tip:'出门前减掉一件不常用的东西，给偶然遇见的新鲜事留一点空间。'},
  comfort:{id:'comfort',title:'给自己留一块舒服的地方',keyword:'松弛 · 柔软 · 充电',summary:'你的选择多次指向休息、舒适和放松。忙碌之后，一个真正舒服的片刻，是你希望留给自己的小小奖励。',tip:'在一天里留一段不用完成任何任务的时间，认真感受喜欢的触感、光线和安静。'}
};

const alphabet='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
function base32(n,width){let s='';do{s=alphabet[Number(n&31n)]+s;n>>=5n;}while(n>0n);return s.padStart(width,'0');}
function from32(s){let n=0n;for(const c of s){const v=alphabet.indexOf(c);if(v<0)throw new Error('编号格式不正确');n=(n<<5n)|BigInt(v);}return n;}
function checksum(s){let crc=0xFFFF;for(let i=0;i<s.length;i++){crc^=s.charCodeAt(i)<<8;for(let j=0;j<8;j++)crc=(crc&0x8000)?((crc<<1)^0x1021)&0xFFFF:(crc<<1)&0xFFFF;}return crc.toString(16).toUpperCase().padStart(4,'0');}
export function encodeResult(a){
 if(!validateAnswers(a))throw new Error('请先完成全部题目');
 let n=0n;for(let i=0;i<10;i++){const v=i===8?a[i].reduce((s,x)=>s|(1<<x),0):a[i];n=(n<<BigInt(i===8?4:2))|BigInt(v);}
 const bytes=globalThis.crypto.getRandomValues(new Uint8Array(6));let random=0n;for(const b of bytes)random=(random<<8n)|BigInt(b);
 const body=`LC27-2-${base32(n,5)}-${base32(random,10)}`;return `${body}-${checksum(body)}`;
}
export function decodeResult(input){
 const code=String(input).trim().toUpperCase();
 if(!/^LC27-2-[0-9A-HJKMNP-TV-Z]{5}-[0-9A-HJKMNP-TV-Z]{10}-[0-9A-F]{4}$/.test(code))throw new Error('结果编号格式不正确或版本不支持');
 const body=code.slice(0,-5);if(checksum(body)!==code.slice(-4))throw new Error('结果编号校验未通过，请核对完整编号');
 let n=from32(code.split('-')[2]);const answers=Array(10);
 for(let i=9;i>=0;i--){const bits=i===8?4:2,v=Number(n&((1n<<BigInt(bits))-1n));n>>=BigInt(bits);answers[i]=i===8?[0,1,2,3].filter(j=>v&(1<<j)):v;}
 if(n!==0n||!validateAnswers(answers))throw new Error('结果编号中的选项无效');return {version:2,code,answers};
}
export function analyze(a){
 if(!validateAnswers(a))throw new Error('请先完成全部题目');
 const scores={order:0,desk:0,travel:0,comfort:0};
 for(const [i,w,keys]of [[1,3,routes],[2,2,routes],[6,4,routes],[9,2,['order','comfort','travel','desk']]])scores[keys[a[i]]]+=w;
 const priority=routes[a[6]],ranked=routes.slice().sort((x,y)=>scores[y]-scores[x]||(x===priority?-1:y===priority?1:0));
 const routine=routines[ranked[0]],close=scores[ranked[0]]-scores[ranked[1]]<=2;
 const style=['简洁耐看','柔和圆润','复古细节','趣味巧思'][a[3]];
 const novelty=['你愿意为新鲜体验留一点位置。','你愿意尝鲜，也希望它能融入日常。','你更愿意先看实际体验，再决定要不要尝试。','你更珍惜已经熟悉、用着顺手的东西。'][a[4]];
 const limits=['少一点清洗与保养负担，会轻松很多','给生活留一点空间很重要','喜欢的东西也要真正用得起来','舒服与顺手，和好看同样重要'][a[5]];
 const qs=getQuestions(a),owned=a[8].filter(x=>x!==3).map(x=>qs[8].options[x]);
 return {color:colors[a[0]],routine,scores,close,secondary:routines[ranked[1]],style,novelty,limits,owned,route:getRoute(a),detail:qs[7].options[a[7]],detailSatisfied:a[7]===3,
 insight:close?`你同时在意「${routine.title}」与「${routines[ranked[1]].title}」。这次的选择没有明显只偏向一边，可以给两种需要都留一点空间。`:routine.summary};
}
