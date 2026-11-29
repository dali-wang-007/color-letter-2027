import { questions, getQuestions, validatePartial, validateAnswers, analyze } from './quiz-core.mjs?v=3';
import {resultHTML,makeResultCard} from './result-view.mjs?v=3';
const API_BASE=location.hostname.endsWith('github.io')?'https://color-letter-2027.dali-wang-007.workers.dev':'';
const TOTAL=questions.length;
const app=document.querySelector('#app');
const STORAGE_KEY='color-letter-2027-v3';
const PARTICIPANT_KEY='color-letter-participant-v3';
let busy=false,participantId;
function participant(){
 if(participantId)return participantId;
 try{participantId=localStorage.getItem(PARTICIPANT_KEY);}catch{}
 if(!/^[a-f0-9]{32}$/.test(participantId??'')){
  participantId=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
  try{localStorage.setItem(PARTICIPANT_KEY,participantId);}catch{}
 }
 return participantId;
}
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
      if(!validateAnswers(s.answers)||!/^\d{2,}$/.test(s.code??''))return;
    }
    state=s;
  }catch{}
}
function toast(s){const el=document.querySelector('#toast');el.textContent=s;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),2900);}
function showDialog(id){document.querySelector(id).showModal();}
function moveFocus(){window.scrollTo({top:0,behavior:'instant'});requestAnimationFrame(()=>app.querySelector('h1,h2')?.focus({preventScroll:true}));}
function home(){
  app.innerHTML=`<section class="home"><div class="home-copy"><p class="edition">2027 年度色彩探索</p><h1 tabindex="-1">2027，你会被<br><em>哪种颜色偏爱？</em></h1><p class="home-description">有些颜色，像是写给你的悄悄话。<br>跟着10个生活小选择，<br>收下你的色彩来信与4件幸运小物。</p><div class="home-meta"><span>10 道轻松小题</span><span>约 1—2 分钟</span><span>无需登录</span></div><button class="primary start-button" data-action="start">开始寻找我的颜色</button><p class="privacy-note">趣味探索，非运势预测。无需姓名。<br>选项与结果将匿名保存，供发起者查看。<button data-action="about">了解说明</button></p></div><div class="color-art" aria-hidden="true"><div class="art-panel"></div><div class="orb-main"></div><div class="orbit"></div><div class="orbit orbit-two"></div><div class="tiny-orb blue"></div><div class="tiny-orb green"></div><div class="tiny-orb rose"></div><span class="art-year">2027</span><span class="star">✧</span><span class="star small">✧</span><span class="art-caption">A COLOR THAT FEELS LIKE YOU</span></div></section>`;
}
function quiz(){
  const i=state.index,q=getQuestions(state.answers)[i],a=state.answers[i],selected=q.multi?new Set(a??[]):new Set(a===null?[]:[a]);
  const phase=i<3?'日常切片':i<6?'心动偏好':'未来的你';
  app.innerHTML=`<section class="quiz-wrap" data-question-index="${i}"><div class="quiz-meta"><span>${phase}</span><span class="step-count"><strong>${String(i+1).padStart(2,'0')}</strong> / ${TOTAL}</span></div><div class="progress-track" role="progressbar" aria-label="答题进度" aria-valuenow="${i+1}" aria-valuemin="0" aria-valuemax="${TOTAL}"><div class="progress-fill" style="width:${(i+1)/TOTAL*100}%"></div></div><div class="question-card"><h2 class="question-heading" tabindex="-1" id="question-title">${q.title}</h2><p class="question-note">${q.note??'按真实想法选，可以随时返回修改。'}</p><div class="options ${q.multi?'multi-options':''}" role="group" aria-labelledby="question-title">${q.options.map((text,n)=>`<button class="option" data-option="${n}" role="${q.multi?'checkbox':'radio'}" aria-checked="${selected.has(n)}"><span class="option-indicator" aria-hidden="true">${selected.has(n)?'✓':''}</span><span>${text}</span>${q.palettes?`<span class="swatches" aria-hidden="true">${q.palettes[n].map(c=>`<i style="background:${c}"></i>`).join('')}</span>`:''}</button>`).join('')}</div></div><div class="quiz-actions"><button class="secondary" data-action="previous" ${busy?'disabled':''}>${i===0?'返回首页':'上一题'}</button><button class="primary" data-action="next" ${a===null||busy?'disabled':''}>${busy?'正在生成来信…':i===TOTAL-1?'生成我的色彩来信':'下一题'}</button></div></section>`;
}
function result(){app.innerHTML=resultHTML(analyze(state.answers),state.code,state.preview);}
function render(focus=false){document.body.classList.toggle('is-quiz',state.view==='quiz');document.body.dataset.quizVersion='3';syncViewport();if(state.view==='home')home();else if(state.view==='quiz')quiz();else result();if(focus)moveFocus();}
function select(n){
 if(busy)return;const scrollTop=app.querySelector('.question-card')?.scrollTop??0;
 state.answers[state.index]=n;state.code=null;persist();quiz();app.querySelector('.question-card').scrollTop=scrollTop;app.querySelector(`[data-option="${n}"]`)?.focus({preventScroll:true});
}
async function submit(){
 busy=true;quiz();const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
 try{
  const response=await fetch(API_BASE+'/api/submissions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({version:3,participantId:participant(),answers:state.answers}),signal:controller.signal});
  const result=await response.json();
  if(!response.ok||!/^\d{2,}$/.test(result.number??''))throw new Error(result.error||'保存暂未成功');
  state.code=result.number;state.preview=result.preview===true;state.view='result';persist();render(true);
 }catch(e){quiz();toast(e.name==='AbortError'?'网络有点慢，答案已保留，请再点一次生成':e.message||'网络暂未连接，请重试生成');}
 finally{clearTimeout(timer);busy=false;if(state.view==='quiz')quiz();}
}
async function copyText(text,success){
  try{await navigator.clipboard.writeText(text);toast(success);}
  catch{const ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;left:-9999px';document.body.append(ta);ta.select();const ok=document.execCommand('copy');ta.remove();toast(ok?success:'复制未成功，请长按编号或保存结果卡');}
}
app.addEventListener('click',async e=>{
  const opt=e.target.closest('[data-option]');if(opt){select(Number(opt.dataset.option));return;}
  const action=e.target.closest('[data-action]')?.dataset.action;if(busy&&action!=='about')return;
  if(action==='start'){state.view='quiz';render(true);persist();}
  if(action==='about')showDialog('#about-dialog');
  if(action==='previous'){if(state.index===0)state.view='home';else state.index--;render(true);persist();}
  if(action==='next'){
    if(state.answers[state.index]===null)return;
    if(state.index<TOTAL-1)state.index++;else{
      if(!validateAnswers(state.answers)){toast('还有题目没有完成');state.index=state.answers.findIndex(x=>x===null);render(true);return;}
      await submit();return;
    }
    render(true);persist();
  }
  if(action==='copy')await copyText(state.code,'参与编号已复制');
  if(action==='save'){try{cardURL=await makeResultCard(analyze(state.answers),state.code,state.preview);document.querySelector('#card-image').src=cardURL;showDialog('#image-dialog');}catch{toast('图片生成暂未成功，可以先截图或复制编号');}}
  if(action==='edit'){state.view='quiz';state.index=TOTAL-1;render(true);persist();}
  if(action==='restart')showDialog('#restart-dialog');
});
document.querySelector('#about-button').addEventListener('click',()=>showDialog('#about-dialog'));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}}));
document.querySelector('#confirm-restart').addEventListener('click',()=>{document.querySelector('#restart-dialog').close();state={view:'home',index:0,answers:Array(TOTAL).fill(null),code:null};persist();render(true);});
document.querySelector('#share-link').addEventListener('click',()=>{const u=new URL('./',location.href);u.searchParams.set('v','3');copyText(u.href,'测试链接已复制');});
document.querySelector('#download-image').addEventListener('click',()=>{const a=document.createElement('a');a.href=cardURL;a.download=`2027色彩来信-${state.code}.png`;a.click();toast('若未自动下载，可长按上方图片保存');});
document.querySelector('#native-share').addEventListener('click',async()=>{
  try{const blob=await(await fetch(cardURL)).blob();const file=new File([blob],'2027色彩来信.png',{type:'image/png'});if(navigator.canShare?.({files:[file]}))await navigator.share({files:[file],title:'我的2027色彩来信'});else toast('长按图片保存，或下载后分享给朋友');}catch(e){if(e.name!=='AbortError')toast('可以长按图片保存，再分享给朋友');}
});

function syncViewport(){document.documentElement.style.setProperty('--viewport-height',`${Math.round(window.visualViewport?.height??innerHeight)}px`);}
window.addEventListener('resize',syncViewport);window.visualViewport?.addEventListener('resize',syncViewport);
restore();render();
