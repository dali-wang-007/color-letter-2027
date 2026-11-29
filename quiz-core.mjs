export const VERSION = 1;
export const questions = [
  { title:'如果给2027年的第一天选一张背景，你会选？', note:'不用想太久，选第一眼最喜欢的。', options:['晨光里的奶油白和浅杏色','雨后树叶的深浅绿色','海边天空的雾蓝色','傍晚街头的玫瑰粉和酒红色'], palettes:[['#F4D8B1','#EBDCC7','#AA7758'],['#B9CCAA','#E1E6D5','#617550'],['#ADC8DF','#E4ECF4','#677E99'],['#D5A9B5','#EAD8DD','#864457']] },
  { title:'突然多出一个没有安排的下午，哪件事最吸引你？', options:['逛小店，发现漂亮又有意思的小东西','待在舒服的地方，看剧、听歌、放空','出门走走，换一条平时不走的路线','整理自己的小角落，解决几个日常小麻烦'] },
  { title:'看到一款没喝过的限定饮品，什么最可能让你下单？', options:['配料组合很奇特，想知道是什么味道','正好是喜欢的口味，换了新搭配','包装太漂亮，拿在手里心情就会很好','看过真实评价，大家都说值得试'] },
  { title:'出门时，哪种情况最容易让你烦？', options:['包里找个东西，要翻半天','东西太多，又重又占地方','手机快没电，没有方便的充电办法','这些都还好，我出门通常挺省心'] },
  { title:'经常待的桌面，只能改善一件事，你选？', options:['灯光舒服一点','手机摆放、看屏幕方便一点','零碎小物都有固定的位置','已经很顺手，不太想添东西'] },
  { title:'忙了一天，哪种回到自己世界的感觉最舒服？', options:['换上舒服的衣服，窝起来看喜欢的内容','洗漱整理完，整个人清清爽爽','出门散散步，吃点喝点喜欢的东西','身边收拾妥当，不用再找东找西'] },
  { title:'一个每天都会用的小物件，你更喜欢什么样子？', options:['简洁耐看，没有太多装饰','圆润柔和，颜色温柔','有点复古，材质和细节特别','带点古怪的小创意，让人看了会笑'] },
  { title:'一个东西很新奇，但你没用过，你通常会？', options:['喜欢就试试，体验本身就有意思','先想想能不能经常用，能才考虑','先看看别人实际用起来怎么样','大多继续用自己熟悉的东西'] },
  { title:'如果能让一个日常小麻烦消失，你最想选？', options:['阴晴不定，带伞和用伞都麻烦','各种线、充电和手机摆放不顺手','小件东西总散着，拿取不方便','休息时，总觉得还差一点舒服劲儿'] },
  { title:'逛一家集合店，哪个区域最容易让你停下来？', options:['镜子、梳子、随身小包等日常小物','台灯、支架、小工具等桌面用品','轻便的出行用品和通勤小物','摸起来舒服的织物和放松用品'] },
  { title:'什么最容易让你对原本喜欢的东西失去兴趣？', options:['清洗、保养太麻烦','太占地方，不知道放哪里','看着好看，却很少有机会用','用起来没有想象中舒服、顺手'] },
  { title:'哪组颜色，你愿意让它长期出现在日常用品里？', note:'可以和第一题不同。这一次，想想每天都会看到的颜色。', options:['奶油白、浅杏、暖棕','鼠尾草绿、米白、橄榄绿','雾蓝、浅灰、藏蓝','灰粉、豆沙、酒红'], palettes:[['#F6ECDD','#E3B787','#986B4E'],['#A6B59B','#EEEFE7','#687B55'],['#A3BBD4','#E0E3E9','#354A66'],['#D2ADB7','#B98090','#773D52']] },
  { title:'今天可以免费升级一处生活细节，你最想升级？', options:['整理自己时，用到的镜子、梳子或收纳','经常待的桌面：灯光、手机摆放或充电','出门时的轻便程度：遮雨、携带、取用','休息时的舒适程度：触感、遮光、放松'] },
  { title:'哪些东西已经很顺手，短期完全不想换？', note:'可多选。没有也没关系，按真实情况来。', multi:true, options:['梳子或镜子','化妆包、随身收纳包','桌面灯','手机支架或充电设备','雨伞','毯子或眼罩','暂时没有完全不想换的'] },
  { title:'给2027年的日常许个小愿望，你更希望？', options:['想找的东西，都能一下找到','每天多一点舒服、松弛的时间','出门更轻便，少一点手忙脚乱','常用的东西更顺手，少被小问题打断'] }
];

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

export function validateAnswers(a) {
  return Array.isArray(a)&&a.length===15&&a.every((v,i)=>i===13
    ? Array.isArray(v)&&v.length>0&&new Set(v).size===v.length&&v.every(x=>Number.isInteger(x)&&x>=0&&x<=6)&&!(v.includes(6)&&v.length>1)
    : Number.isInteger(v)&&v>=0&&v<4);
}
const alphabet='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
function base32(n,width){let s='';do{s=alphabet[Number(n&31n)]+s;n>>=5n;}while(n>0n);return s.padStart(width,'0');}
function from32(s){let n=0n;for(const c of s){const v=alphabet.indexOf(c);if(v<0)throw new Error('编号格式不正确');n=(n<<5n)|BigInt(v);}return n;}
function checksum(s){let crc=0xFFFF;for(let i=0;i<s.length;i++){crc^=s.charCodeAt(i)<<8;for(let j=0;j<8;j++)crc=(crc&0x8000)?((crc<<1)^0x1021)&0xFFFF:(crc<<1)&0xFFFF;}return crc.toString(16).toUpperCase().padStart(4,'0');}
export function encodeResult(a){
  if(!validateAnswers(a))throw new Error('请先完成全部题目');
  let n=0n;for(let i=0;i<15;i++){const v=i===13?a[i].reduce((s,x)=>s|(1<<x),0):a[i];n=(n<<BigInt(i===13?7:2))|BigInt(v);}
  const bytes=globalThis.crypto.getRandomValues(new Uint8Array(6));let random=0n;for(const b of bytes)random=(random<<8n)|BigInt(b);
  const body=`LC27-1-${base32(n,7)}-${base32(random,10)}`;
  return `${body}-${checksum(body)}`;
}
export function decodeResult(input){
  const code=String(input).trim().toUpperCase();
  if(!/^LC27-1-[0-9A-HJKMNP-TV-Z]{7}-[0-9A-HJKMNP-TV-Z]{10}-[0-9A-F]{4}$/.test(code))throw new Error('结果编号格式不正确或版本不支持');
  const body=code.slice(0,-5);if(checksum(body)!==code.slice(-4))throw new Error('结果编号校验未通过，请核对完整编号');
  let n=from32(code.split('-')[2]);const answers=Array(15);
  for(let i=14;i>=0;i--){const bits=i===13?7:2;const v=Number(n&((1n<<BigInt(bits))-1n));n>>=BigInt(bits);answers[i]=i===13?Array.from({length:7},(_,j)=>j).filter(j=>v&(1<<j)):v;}
  if(!validateAnswers(answers))throw new Error('结果编号中的选项无效');return {version:1,code,answers};
}
export function analyze(a){
  if(!validateAnswers(a))throw new Error('请先完成全部题目');
  const scores={order:0,desk:0,travel:0,comfort:0};
  const maps=[ [1,1,['order','comfort','travel','order']], [3,2,['order','travel','desk',null]], [4,2,['desk','desk','order',null]], [5,1,['comfort','comfort','travel','order']], [8,3,['travel','desk','order','comfort']], [9,3,['order','desk','travel','comfort']], [12,4,['order','desk','travel','comfort']], [14,3,['order','comfort','travel','desk']] ];
  for(const [q,w,keys]of maps){const key=keys[a[q]];if(key)scores[key]+=w;}
  const priority=['order','desk','travel','comfort'][a[12]];
  const ranked=Object.keys(scores).sort((x,y)=>scores[y]-scores[x]||(x===priority?-1:y===priority?1:0));
  const routine=routines[ranked[0]], close=scores[ranked[0]]-scores[ranked[1]]<=2;
  const style=['简洁耐看','柔和圆润','复古细节','趣味巧思'][a[6]];
  const novelty=['你愿意为新鲜体验留一点位置。','你愿意尝鲜，也希望它能融入日常。','你更愿意先看实际体验，再决定要不要尝试。','你更珍惜已经熟悉、用着顺手的东西。'][a[7]];
  const limits=['少一点清洗与保养负担，会轻松很多','给生活留一点空间很重要','喜欢的东西也要真正用得起来','舒服与顺手，和好看同样重要'][a[10]];
  const owned=a[13].filter(x=>x!==6).map(x=>questions[13].options[x]);
  return {color:colors[a[11]],accent:colors[a[0]],routine,scores,close,secondary:routines[ranked[1]],style,novelty,limits,owned,
    insight:close?`你同时在意「${routine.title}」与「${routines[ranked[1]].title}」。这次的选择没有明显只偏向一边，可以给两种需要都留一点空间。`:routine.summary};
}
