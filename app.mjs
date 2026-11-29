import { questions, getQuestions, getRoute, validatePartial, validateAnswers, encodeResult, decodeResult, analyze } from './quiz-core.mjs?v=2';
const TOTAL=questions.length;
const app=document.querySelector('#app');
const STORAGE_KEY='color-letter-2027-v2';
let state={view:'home',index:0,answers:Array(TOTAL).fill(null),code:null};
let toastTimer,cardURL;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function persist(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch{}}
function restore(){
  try{
    const s=JSON.parse(localStorage.getItem(STORAGE_KEY));
    if(!s||!['home','quiz','result'].includes(s.view)||!Number.isInteger(s.index)||s.index<0||s.index>=TOTAL||!Array.isArray(s.answers)||s.answers.length!==TOTAL)return;
    const partial=validatePartial(s.answers);
    if(!partial)return;
    if(s.view==='result'){
      if(!validateAnswers(s.answers)||JSON.stringify(decodeResult(s.code).answers)!==JSON.stringify(s.answers))return;
    }
    state=s;
  }catch{}
}
function toast(s){const el=document.querySelector('#toast');el.textContent=s;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),2900);}
function showDialog(id){document.querySelector(id).showModal();}
function moveFocus(){window.scrollTo({top:0,behavior:'instant'});requestAnimationFrame(()=>app.querySelector('h1,h2')?.focus({preventScroll:true}));}
function home(){
  app.innerHTML=`<section class="home"><div class="home-copy"><p class="edition">2027 年度色彩探索</p><h1 tabindex="-1">2027，你会被<br><em>哪种颜色偏爱？</em></h1><p class="home-description">有些颜色，像是写给你的悄悄话。<br>跟着10个生活小选择，<br>收一封来自未来的色彩来信。</p><div class="home-meta"><span>10 道轻松小题</span><span>约 1—2 分钟</span><span>无需登录</span></div><button class="primary start-button" data-action="start">开始寻找我的颜色</button><p class="privacy-note">趣味探索，非运势预测。进度仅存本机。<br>结果编号可还原选项，分享卡片即分享这些选择。<button data-action="about">了解说明</button></p></div><div class="color-art" aria-hidden="true"><div class="art-panel"></div><div class="orb-main"></div><div class="orbit"></div><div class="orbit orbit-two"></div><div class="tiny-orb blue"></div><div class="tiny-orb green"></div><div class="tiny-orb rose"></div><span class="art-year">2027</span><span class="star">✧</span><span class="star small">✧</span><span class="art-caption">A COLOR THAT FEELS LIKE YOU</span></div></section>`;
}
function quiz(){
  const i=state.index,q=getQuestions(state.answers)[i],a=state.answers[i],selected=q.multi?new Set(a??[]):new Set(a===null?[]:[a]);
  const phase=i<3?'日常切片':i<6?'心动偏好':'未来的你';
  app.innerHTML=`<section class="quiz-wrap" data-question-index="${i}"><div class="quiz-meta"><span>${phase}</span><span class="step-count"><strong>${String(i+1).padStart(2,'0')}</strong> / ${TOTAL}</span></div><div class="progress-track" role="progressbar" aria-label="答题进度" aria-valuenow="${i+1}" aria-valuemin="0" aria-valuemax="${TOTAL}"><div class="progress-fill" style="width:${(i+1)/TOTAL*100}%"></div></div><div class="question-card"><h2 class="question-heading" tabindex="-1" id="question-title">${q.title}</h2><p class="question-note">${q.note??'按真实想法选，可以随时返回修改。'}</p><div class="options ${q.multi?'multi-options':''}" role="group" aria-labelledby="question-title">${q.options.map((text,n)=>`<button class="option" data-option="${n}" role="${q.multi?'checkbox':'radio'}" aria-checked="${selected.has(n)}"><span class="option-indicator" aria-hidden="true">${selected.has(n)?'✓':''}</span><span>${text}</span>${q.palettes?`<span class="swatches" aria-hidden="true">${q.palettes[n].map(c=>`<i style="background:${c}"></i>`).join('')}</span>`:''}</button>`).join('')}</div></div><div class="quiz-actions"><button class="secondary" data-action="previous">${i===0?'返回首页':'上一题'}</button><button class="primary" data-action="next" ${a===null?'disabled':''}>${i===TOTAL-1?'查看我的幸运色':'下一题'}</button></div></section>`;
}
function result(){
  const r=analyze(state.answers),c=r.color;
  app.innerHTML=`<section class="result-wrap" style="--color:${c.hex};--color-ink:${c.ink};--color-light:${c.light}"><div class="result-intro"><p class="eyebrow">YOUR COLOR LETTER · 2027</p><h1 tabindex="-1">你的色彩来信，到了。</h1></div><article class="letter"><div class="letter-top"><p class="letter-label">2027 · 属于你的幸运色</p><h2 class="color-name">${c.name}</h2><p class="color-english">${c.english}</p><p class="color-poem">${c.poem}</p><div class="result-palette" aria-label="你的日常配色">${c.palette.map(hex=>`<div class="palette-item"><i style="--swatch:${hex}"></i><span>${hex}</span></div>`).join('')}</div></div><div class="letter-body"><p class="color-description">${c.description}</p><div class="result-section"><span class="eyebrow">你的生活关键词</span><h2>${r.routine.title}</h2><div class="keyword-list">${r.routine.keyword.split(' · ').map(k=>`<span>${k}</span>`).join('')}<span>${r.style}</span></div><p>${r.insight}</p><p>${r.novelty}对你来说，${r.limits}。</p></div><div class="result-section"><span class="eyebrow">写给2027的你</span><p>${r.routine.tip}</p><p>${c.ritual}</p></div><div class="code-panel"><span class="code-label">这封来信的专属编号</span><code id="result-code">${esc(state.code)}</code><p class="code-note">编号可复现本次选项与结果，请完整保留。</p></div></div></article><div class="result-actions"><button class="primary" data-action="save">保存结果卡</button><button class="secondary" data-action="copy">复制结果编号</button></div><div class="result-links"><button class="text-button" data-action="edit">调整我的答案</button><button class="text-button" data-action="restart">重新测一次</button></div><p class="result-disclaimer">依据本次选择生成的趣味解读，不代表心理测量或真实运势。<br>答案仅存本机；分享卡片或编号，即分享这些选择。</p></section>`;
}
function render(focus=false){document.body.classList.toggle('is-quiz',state.view==='quiz');document.body.dataset.quizVersion='2';syncViewport();if(state.view==='home')home();else if(state.view==='quiz')quiz();else result();if(focus)moveFocus();}
function select(n){
  const q=getQuestions(state.answers)[state.index],before=getRoute(state.answers),scrollTop=app.querySelector('.question-card')?.scrollTop??0;
  if(q.multi){let a=[...(state.answers[state.index]??[])];if(n===3)a=a.includes(3)?[]:[3];else{a=a.filter(x=>x!==3);a=a.includes(n)?a.filter(x=>x!==n):[...a,n];}state.answers[state.index]=a.length?a.sort((a,b)=>a-b):null;}
  else state.answers[state.index]=n;
  if(state.index<=6&&getRoute(state.answers)!==before){state.answers[7]=null;state.answers[8]=null;}
  state.code=null;persist();quiz();app.querySelector('.question-card').scrollTop=scrollTop;app.querySelector(`[data-option="${n}"]`)?.focus({preventScroll:true});
}
async function copyText(text,success){
  try{await navigator.clipboard.writeText(text);toast(success);}
  catch{const ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;left:-9999px';document.body.append(ta);ta.select();const ok=document.execCommand('copy');ta.remove();toast(ok?success:'复制未成功，请长按编号或保存结果卡');}
}
app.addEventListener('click',async e=>{
  const opt=e.target.closest('[data-option]');if(opt){select(Number(opt.dataset.option));return;}
  const action=e.target.closest('[data-action]')?.dataset.action;
  if(action==='start'){state.view='quiz';render(true);persist();}
  if(action==='about')showDialog('#about-dialog');
  if(action==='previous'){if(state.index===0)state.view='home';else state.index--;render(true);persist();}
  if(action==='next'){
    if(state.answers[state.index]===null)return;
    if(state.index<TOTAL-1)state.index++;else{
      if(!validateAnswers(state.answers)){toast('还有题目没有完成');state.index=state.answers.findIndex(x=>x===null);render(true);return;}
      state.code=encodeResult(state.answers);state.view='result';
    }
    render(true);persist();
  }
  if(action==='copy')await copyText(state.code,'结果编号已复制，可以发给朋友');
  if(action==='save'){try{cardURL=makeCard();document.querySelector('#card-image').src=cardURL;showDialog('#image-dialog');}catch{toast('图片生成暂未成功，可以先截图或复制编号');}}
  if(action==='edit'){state.view='quiz';state.index=TOTAL-1;render(true);persist();}
  if(action==='restart')showDialog('#restart-dialog');
});
document.querySelector('#about-button').addEventListener('click',()=>showDialog('#about-dialog'));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}}));
document.querySelector('#confirm-restart').addEventListener('click',()=>{document.querySelector('#restart-dialog').close();state={view:'home',index:0,answers:Array(TOTAL).fill(null),code:null};persist();render(true);});
document.querySelector('#share-link').addEventListener('click',()=>{const u=new URL('./',location.href);u.searchParams.set('v','2');copyText(u.href,'测试链接已复制');});
document.querySelector('#download-image').addEventListener('click',()=>{const a=document.createElement('a');a.href=cardURL;a.download=`2027色彩来信-${state.code}.png`;a.click();toast('若未自动下载，可长按上方图片保存');});
document.querySelector('#native-share').addEventListener('click',async()=>{
  try{const blob=await(await fetch(cardURL)).blob();const file=new File([blob],'2027色彩来信.png',{type:'image/png'});if(navigator.canShare?.({files:[file]}))await navigator.share({files:[file],title:'我的2027色彩来信'});else toast('长按图片保存，或下载后分享给朋友');}catch(e){if(e.name!=='AbortError')toast('可以长按图片保存，再分享给朋友');}
});

function makeCard(){
  const r=analyze(state.answers),c=r.color,canvas=document.createElement('canvas');canvas.width=900;canvas.height=1480;const ctx=canvas.getContext('2d');
  const font='"PingFang SC","Microsoft YaHei",sans-serif';
  const text=(s,x,y,size,color,weight=400)=>{ctx.font=`${weight} ${size}px ${font}`;ctx.fillStyle=color;ctx.fillText(s,x,y);};
  const wrap=(s,x,y,width,size,color,line=46)=>{ctx.font=`400 ${size}px ${font}`;ctx.fillStyle=color;let row='';for(const ch of s){if(ctx.measureText(row+ch).width>width){ctx.fillText(row,x,y);y+=line;row=ch;}else row+=ch;}if(row)ctx.fillText(row,x,y);return y+line;};
  ctx.fillStyle=c.light;ctx.fillRect(0,0,900,1480);
  const g=ctx.createRadialGradient(705,235,10,715,250,235);g.addColorStop(0,'#FFFFFF');g.addColorStop(.6,c.hex);g.addColorStop(1,c.light);ctx.fillStyle=g;ctx.beginPath();ctx.arc(715,250,225,0,Math.PI*2);ctx.fill();
  text('色彩来信  /  COLOR LETTER',64,75,22,c.ink,500);
  text('2027',60,210,112,c.ink,250);
  text('属于你的幸运色',68,278,25,c.ink);
  text(c.name,62,374,72,c.ink,600);
  text(c.english,66,420,18,c.ink,500);
  wrap(c.poem,66,484,755,30,c.ink,45);
  c.palette.forEach((hex,i)=>{ctx.fillStyle=hex;ctx.beginPath();ctx.roundRect(66+i*118,550,102,34,9);ctx.fill();text(hex,66+i*118,613,17,c.ink);});
  ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.roundRect(38,660,824,660,28);ctx.fill();
  text('你的生活关键词',70,717,22,'#8C789A');
  text(r.routine.title,70,777,35,'#352A40',600);
  text(r.routine.keyword+' · '+r.style,70,829,23,'#796284');
  let y=wrap(r.insight,70,887,755,26,'#64596E',43);
  y=wrap(r.novelty,70,y+12,755,24,'#64596E',39);
  text('写给2027的你',70,1103,21,'#8C789A');
  wrap(r.routine.tip,70,1150,755,25,'#64596E',42);
  ctx.strokeStyle='#DFD5E6';ctx.beginPath();ctx.moveTo(70,1240);ctx.lineTo(830,1240);ctx.stroke();
  text('这封来信的专属编号 · 请完整保留',70,1275,18,'#8C789A');
  ctx.font='500 22px ui-monospace,Menlo,monospace';ctx.fillStyle='#44334F';ctx.fillText(state.code,70,1307);
  text('10个生活小选择，遇见一点好颜色。',64,1385,24,c.ink);
  text('趣味解读，非运势预测。编号可还原选项；分享卡片即分享这些选择。',64,1434,17,'#756779');
  return canvas.toDataURL('image/png');
}
function syncViewport(){document.documentElement.style.setProperty('--viewport-height',`${Math.round(window.visualViewport?.height??innerHeight)}px`);}
window.addEventListener('resize',syncViewport);window.visualViewport?.addEventListener('resize',syncViewport);
restore();render();
