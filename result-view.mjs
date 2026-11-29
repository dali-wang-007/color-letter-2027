import {METHOD} from './quiz-core.mjs?v=3';
import {objectSVG,objectImageSVG} from './object-icons.mjs?v=3';
export function resultHTML(r,number,preview){
 const c=r.color;
 const objects=r.objects.map(o=>`<article class="lucky-object" data-object="${o.id}"><div class="object-art">${objectSVG(o.icon)}</div><span class="object-support">${o.support}</span><h3>${o.name}</h3><p class="object-scene">${o.scene}</p><p>${o.reason}</p></article>`).join('');
 return `<section class="result-wrap" style="--color:${c.hex};--color-ink:${c.ink};--color-light:${c.light}">
 <div class="result-intro"><p class="eyebrow">YOUR COLOR LETTER · 2027</p><h1 tabindex="-1">你的色彩来信，到了。</h1></div>
 <article class="letter"><div class="letter-top"><p class="letter-label">2027 · 属于你的幸运色</p><h2 class="color-name">${c.name}</h2><p class="color-english">${c.english}</p><p class="color-poem">${c.poem}</p><div class="result-palette" aria-label="你的日常配色">${c.palette.map(hex=>`<div class="palette-item"><i style="--swatch:${hex}"></i><span>${hex}</span></div>`).join('')}</div></div>
 <div class="letter-body"><div class="profile-intro"><span class="eyebrow">这次选择中的你</span><h2>${r.profile}</h2><p class="profile-insight">${r.interpretation}</p><span class="evidence-badge">${r.confidence}</span></div>
 <div class="result-section"><span class="eyebrow">你的偏好罗盘</span><p class="chart-explainer">展示本次选择的相对倾向，不是人群排名或喜欢概率。</p><div class="dimension-chart">${r.dimensions.map(d=>`<div class="dimension-row"><div><span>${d.name}</span><span>${d.label}</span></div><div class="dimension-track"><i style="width:${Math.max(5,d.value)}%"></i></div><p>${d.meaning}</p></div>`).join('')}</div></div>
 <div class="result-section"><span class="eyebrow">你怎样做取舍</span><p class="tradeoff-insight">${r.tradeoff}</p></div>
 <div class="result-section"><span class="eyebrow">属于你的4件幸运小物</span><h2>给2027，一点具体的好。</h2><p>放进你的日常灵感清单，看看最想先遇见哪一件。</p><div class="lucky-objects">${objects}</div><p class="object-footnote">${r.note} 小物不保证带来好运，也不代表已经确认的购买意愿。</p></div>
 <details class="method-details"><summary>这份解读怎么得来？</summary><h3>${METHOD.title}</h3><p>${METHOD.summary}</p><p>主判断同时看具体场景与多道题是否指向同类需要；已明确满意的用品会被避开。配色只影响视觉风格，不决定物件方向。这里的规则由作者设计，没有进行心理量表校准。</p><p>${METHOD.limit}</p><div class="method-sources">${METHOD.sources.map(x=>`<a href="${x.url}" target="_blank" rel="noopener noreferrer">${x.title}</a>`).join('')}</div></details>
 <div class="code-panel"><span class="code-label">${preview?'体验编号':'参与编号'}</span><code id="result-code">${number}</code><p class="code-note">同一浏览器复测沿用编号，更新为最新结果。</p></div></div></article>
 <div class="result-actions"><button class="primary" data-action="save">保存结果卡</button><button class="secondary" data-action="copy">复制参与编号</button></div><div class="result-links"><button class="text-button" data-action="edit">调整我的答案</button><button class="text-button" data-action="restart">重新测一次</button></div><p class="result-disclaimer">自编消费偏好探索，未经心理测量验证；幸运色不预测运势。<br>匿名选项与结果已保存，发起者可查看；不收集姓名和联系方式。</p></section>`;
}
export async function makeResultCard(r,number,preview){
 const c=r.color,canvas=document.createElement('canvas');canvas.width=900;canvas.height=2180;
 const ctx=canvas.getContext('2d'),font='"PingFang SC","Microsoft YaHei",sans-serif';
 const text=(s,x,y,size,color,weight=400)=>{ctx.font=`${weight} ${size}px ${font}`;ctx.fillStyle=color;ctx.fillText(s,x,y);};
 const wrap=(s,x,y,width,size,color,line=42,maxLines=100)=>{ctx.font=`400 ${size}px ${font}`;ctx.fillStyle=color;let row='',lines=0;for(const ch of s){if(ctx.measureText(row+ch).width>width&&!/[，。！？；：、）》】]/.test(ch)){ctx.fillText(row,x,y);y+=line;row=ch;if(++lines>=maxLines)return y;}else row+=ch;}if(row)ctx.fillText(row,x,y);return y+line;};
 ctx.fillStyle=c.light;ctx.fillRect(0,0,900,2180);
 const g=ctx.createRadialGradient(740,200,5,740,200,220);g.addColorStop(0,'#fff');g.addColorStop(.65,c.hex);g.addColorStop(1,c.light);ctx.fillStyle=g;ctx.beginPath();ctx.arc(740,200,210,0,Math.PI*2);ctx.fill();
 text('色彩来信 / COLOR LETTER',60,64,22,c.ink,500);text('2027',55,180,96,c.ink,250);text('属于你的幸运色',62,235,24,c.ink);text(c.name,55,322,68,c.ink,600);text(c.poem,60,383,29,c.ink);
 c.palette.forEach((hex,i)=>{ctx.fillStyle=hex;ctx.beginPath();ctx.roundRect(62+i*117,420,100,27,7);ctx.fill();});
 ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect(36,489,828,530,26);ctx.fill();
 text('这次选择中的你',65,540,22,'#8D789A');text(r.profile,62,603,42,'#352A40',600);wrap(r.interpretation,65,654,765,27,'#64596E',43,4);
 r.dimensions.forEach((d,i)=>{const y=850+i*37;text(d.name,66,y,23,'#64596E');ctx.fillStyle='#EFE9F4';ctx.beginPath();ctx.roundRect(231,y-17,421,12,6);ctx.fill();ctx.fillStyle=c.hex;ctx.beginPath();ctx.roundRect(231,y-17,Math.max(12,421*d.value/100),12,6);ctx.fill();text(d.label,680,y,21,'#8D789A');});
 text('属于你的4件幸运小物',60,1083,32,c.ink,600);text('从日常偏好出发，给生活一点小小的升级。',62,1127,23,'#756779');
 const imgs=await Promise.all(r.objects.map(o=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(objectImageSVG(o.icon,c.ink));})));
 for(let i=0;i<4;i++){
  const o=r.objects[i],x=42+(i%2)*416,y=1160+Math.floor(i/2)*353;
  ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect(x,y,400,333,21);ctx.fill();ctx.fillStyle=c.light;ctx.beginPath();ctx.roundRect(x+20,y+18,360,91,14);ctx.fill();ctx.drawImage(imgs[i],x+160,y+21,80,80);
  text(o.name,x+24,y+154,30,'#352A40',600);wrap(o.scene,x+24,y+198,350,25,'#64596E',36,3);text(o.support,x+24,y+300,20,'#8D789A');
 }
 text(preview?'体验编号':'参与编号',63,1940,24,c.ink);text(number,58,2032,84,c.ink,500);text('10个生活小选择，遇见一点好颜色。',63,2082,24,c.ink);text('自编偏好探索，未经心理测量验证。幸运色不预测运势。',63,2130,19,'#756779');
 return canvas.toDataURL('image/png');
}
