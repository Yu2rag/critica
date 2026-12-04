const $=s=>document.querySelector(s),app=$('#app');
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
const I=(d,c='currentColor',sw=2.2)=>`<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const IC={

home:c=>I('<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',c),
bolt:c=>I('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',c),
chart:c=>I('<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',c),
gear:c=>I('<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',c),
back:c=>I('<path d="M9 5l7 7-7 7"/>',c,2.8),
x:c=>I('<path d="M6 6l12 12M18 6L6 18"/>',c,3),
flame:()=>I('<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-3 1-5 1-8z"/>','currentColor',1.9),
bolt2:()=>I('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>','currentColor',1.9),
star:()=>I('<path d="M12 3l2.700 5.800 6.300.8-4.600 4.300 1.200 6.300L12 17.200 6.400 20.200l1.200-6.300L3 9.600l6.300-.8z"/>','currentColor',1.7),
bulb:()=>I('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.200 1 2.100h5c0-.9.4-1.600 1-2.100A6 6 0 0 0 12 3z"/>','currentColor',1.8),
lungs:()=>I('<path d="M12 3v9M12 11c-2 1-3.500 2.500-4.500 5M12 11c2 1 3.500 2.500 4.500 5"/><path d="M9 7c-3.500 0-6 4.500-5.500 9.500.2 2 2.500 2 4 1.200 1.500-.8 2.500-2.500 2.500-4.700V7zM15 7c3.500 0 6 4.500 5.500 9.500-.2 2-2.500 2-4 1.200-1.500-.8-2.500-2.500-2.500-4.700V7z"/>','currentColor',1.7),
drop:()=>I('<path d="M12 3c4 5 6.500 8 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 11 8 8 12 3z"/><path d="M9.500 15a2.700 2.700 0 0 0 2.500 2.700"/>','currentColor',1.7),
bolt3:()=>I('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>','currentColor',2),
rev:()=>I('<path d="M3 12a9 9 0 1 0 3-6.700L3 8M3 3v5h5"/>','currentColor',2.2),
check:()=>I('<path d="M5 12.500l5 5L20 7"/>','currentColor',3),
rdg:c=>I('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19a2 2 0 0 1 2-2h13"/>',c),
trophy:()=>I('<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4c0 3 1.500 5 4 5M16 6h4c0 3-1.500 5-4 5M12 14v4M8 21h8M9 18h6"/>','currentColor',1.7),
};
const ART=new Proxy({},{get:(_,id)=>id==='breath'?SVG.lungs:id==='jaundice'?SVG.hero2:()=>artFor(CHAPTERS.find(x=>x.id===id))});
const CH=new Proxy({},{get:(_,id)=>{const c=CHAPTERS.find(x=>x.id===id);return {d:c.col,i:()=>icn(c.ic,'currentColor',1.7)}}});
const gradOf=id=>id==='breath'?'var(--cb)':id==='jaundice'?'var(--cj)':CHAPTERS.find(x=>x.id===id).col;
const BADGES=[['أول اختبار','star',s=>s.quizzes>=1],['نتيجة 80%+','trophy',s=>Object.values(s.best).some(v=>v>=80)],['100%','star',s=>Object.values(s.best).some(v=>v>=100)],['3 أيام متتالية','flame',s=>s.streak>=3],['100 XP','bolt2',s=>s.xp>=100],['قرأت كل الفصول','bulb',s=>Object.keys(s.read).length>=CHAPTERS.length]];
const today=()=>new Date().toISOString().slice(0,QUICK_N);
const yest=()=>new Date(Date.now()-864e5).toISOString().slice(0,QUICK_N);
const S=()=>{const s=store.get('cr_state',{});return Object.assign({xp:0,streak:0,last:'',day:'',dn:0,wrong:[],quizzes:0,best:{},read:{},fs:1,theme:'royal',goal:10,rm:false},s)};
const save=s=>store.set('cr_state',s);
function applyPrefs(){const s=S();document.body.dataset.theme=s.theme||'royal';document.documentElement.style.setProperty('--fs',s.fs);document.body.classList.toggle('rm',!!s.rm);document.documentElement.style.setProperty('--afs',s.afs||1);document.documentElement.style.setProperty('--lh',s.lh||1.8);{const A={purple:['#b9a5ff','rgba(185,165,255,.15)','#150f33'],teal:['#3fd0c0','rgba(63,208,192,.15)','#03231f'],blue:['#6ea8ff','rgba(110,168,255,.15)','#06142e'],gold:['#e2b865','rgba(226,184,101,.16)','#2a1c04'],rose:['#ff8fb1','rgba(255,143,177,.15)','#34091a']};const a=A[s.ac];const st=document.body.style;if(a){st.setProperty('--pri',a[0]);st.setProperty('--pri2',a[1]);st.setProperty('--prx',a[2])}else{['--pri','--pri2','--prx'].forEach(k=>st.removeProperty(k))}}document.querySelector('meta[name=theme-color]').content={midnight:'#0a1322',oled:'#000000',ocean:'#06202b',clinical:'#f4f5fa',sand:'#f3ede1',royal:'#120f26',arctic:'#eef5fb'}[s.theme||'midnight']}
applyPrefs();
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const escb=s=>esc(s).replace(/[A-Za-z][A-Za-z0-9\-\/\.%+]*(?: [A-Za-z0-9][A-Za-z0-9\-\/\.%+]*)*/g,'<bdi dir="ltr">$&</bdi>');
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const ring=(pct,c,sz=54,w=6)=>{const r=(sz-w)/2,C=2*Math.PI*r;return `<svg viewBox="0 0 ${sz} ${sz}"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${c[0]}" stroke-width="${w}"/><circle class="rg" cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${c[1]}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-pct/100)}" style="transition:stroke-dashoffset 1s ease"/></svg>`};
function nav(tab){
 const _t=(typeof T9==='function'?T9:(x,y)=>y);const t=[['home',_t('تعلّم','Learn'),IC.home],['practice',_t('تمرين','Practice'),IC.bolt],['glossary',_t('مصطلحات','Terms'),IC.rdg],['progress',_t('تقدّمي','Progress'),IC.chart],['settings',_t('إعدادات','Settings'),IC.gear]];
 $('#nav').innerHTML=t.map(x=>`<button class="${tab===x[0]?'on':''}" onclick="location.hash='#${x[0]==='home'?'':x[0]}'">${x[2]()}${x[1]}</button>`).join('')
}
function mode(m){document.body.classList.toggle('sub',m==='sub');document.body.classList.toggle('quiz',m==='quiz');window.onscroll=null;$('#rd i').style.width='0'}
function stats(){const s=S();return `<div class="chips"><div class="chip f">${IC.flame()}${s.streak}</div><div class="chip b">${IC.bolt2()}${s.xp}</div></div>`}
function done(c){const v=S().best[c.id];return v==null?0:v}
function home(){
 mode('main');nav('home');const s=S();const goal=Math.min(100,Math.round((s.day===today()?s.dn:0)/(s.goal||10)*100));
 const next=CHAPTERS.find(c=>!s.read[c.id])||CHAPTERS.slice().sort((a,b)=>done(a)-done(b))[0];
 app.innerHTML=`<div class="view"><div class="top"><div><small>أهلاً بيك</small><h1>Critica</h1></div>${stats()}<button class="ib" onclick="location.hash='#about'" aria-label="عن التطبيق">${icn('shield')}</button></div>
 <div class="hero" style="display:flex;align-items:center;justify-content:center;padding:18px"><img src="icon.png" alt="Critica" style="width:150px;height:150px;border-radius:24%;box-shadow:0 14px 34px rgba(0,0,0,.45)"></div><div class="card" style="padding:12px"><div style="display:flex;justify-content:space-between;font-weight:800"><span>مستوى ${Math.floor(s.xp/100)+1}</span><span>${s.xp%100}/100 XP</span></div><div style="height:8px;border-radius:8px;background:var(--card2);margin-top:6px;overflow:hidden"><i style="display:block;height:100%;width:${s.xp%100}%;background:linear-gradient(90deg,var(--gold),color-mix(in srgb,var(--gold) 60%,#fff));float:right;border-radius:8px"></i></div></div>
 <button class="btn gr" onclick="location.hash='#c/${next.id}'">${IC.bolt3()} ${(typeof T9==='function'?T9:(x,y)=>y)('كمّل','Continue')}: ${next.en||next.title}</button>
 <div class="card goal"><div class="ring">${ring(goal,['var(--bd)','var(--gr)'],72,8)}<span>${s.day===today()?s.dn:0}/${s.goal||10}</span></div><div><b>هدف اليوم</b><div class="lead">جاوب على ${s.goal||10} أسئلة النهاردة وحافظ على سلسلتك.</div></div></div>
 `+
 Object.keys(CATS).map(k=>{const l=CHAPTERS.filter(c=>c.part===k);return l.length?`<div class="sec-t">${CATS[k]}</div>`+l.map(c=>`<div class="chp" style="--cc:${gradOf(c.id)}" onclick="location.hash='#c/${c.id}'"><div class="ic">${CH[c.id].i()}</div><div class="tx"><b class="en">${c.en}</b><div class="s">${c.title}</div><div class="mini"><span>مذاكرة</span><span onclick="event.stopPropagation();location.hash='#q/${c.id}'">اختبار · ${c.quiz.length}</span></div></div><div class="ring">${ring(done(c),['var(--bd)',gradOf(c.id)])}<span style="white-space:nowrap;direction:ltr;flex:none;padding:0 10px">${done(c)}%</span></div></div>`).join(''):''}).join('')+`</div>`;
}
function chapter(id){
 const c=CHAPTERS.find(x=>x.id===id);mode('sub');$('#ttl').textContent=c.en;
 const s=S();s.read[id]=1;save(s);
 const sec=x=>{const h=x.h?`<h2>${HE(x.h)}${HA(x.h)}</h2>`:'';
 if(x.k==='flow')return `${h}<div class="card flw" style="--n:${x.items.length}">${x.items.map((t,i)=>`<div class="fs" style="--i:${i}"><span class="fn">${i+1}</span><span class="ft">${t}</span></div>`).join('')}</div>`;
 if(x.k==='cmp')return `${h}<div class="cmp">${x.cols.map((c,ci)=>`<div class="card cc c${ci}"><b>${c[0]}</b><ul>${c[1].map(i=>`<li>${i}</li>`).join('')}</ul></div>`).join('')}</div>`;
 if(x.k==='svg')return `<div class="card fig">${SVG[x.v]()}</div>`;
 if(x.k==='img')return `<figure class="bimg">${x.src.startsWith('svg:')?`<div class="svgf">${SVG[x.src.slice(4)]()}</div>`:`<img src="${x.src}" alt="${x.en}" loading="lazy" onclick="this.parentNode.classList.toggle('zm')">`}<figcaption><b>${x.en}</b><span>${x.cap}</span>${x.ref?`<small>${x.ref}</small>`:''}</figcaption></figure>`;
 if(x.k==='text')return `${h}<p>${x.p}</p>`;
 if(x.k==='points')return `${h}<ul class="pts">${x.items.map(i=>`<li>${i}</li>`).join('')}</ul>`;
 if(x.k==='steps')return `${h}<ol class="st">${x.items.map(i=>`<li>${i}</li>`).join('')}</ol>`;
 if(x.k==='note')return `<div class="note">${IC.bulb()}<div>${x.v}</div></div>`;
 if(x.k==='terms')return `<h2>${HE(x.h)}${HA(x.h)}</h2><div class="tm">${termIdx(x.ch,x.keys).map(t=>`<div class="t"><div class="e">${t.en}</div><div class="a">${t.ar}</div><div class="x">${t.ex}</div></div>`).join('')}</div>`;
 if(x.k==='topic')return `<div class="card tp"><b class="h">${HE(x.t)}</b>${x.en?`<div class="tpn"><span class="e">${x.en}</span><span class="a">${x.ar}</span></div>`:''}${x.v?`<div class="fig" style="padding:0;margin:8px 0">${SVG[x.v]()}</div>`:''}${(L=>`${x.w?`<div class="r"><i>${L[0]}</i>${x.w}</div>`:''}${x.y?`<div class="r"><i>${L[1]}</i>${x.y}</div>`:''}${x.s?`<div class="r"><i>${L[2]}</i>${x.s}</div>`:''}${x.n?`<div class="r"><i>${L[3]}</i>${x.n}</div>`:''}`)(x.L||['إيه هو؟','ليه بيحصل؟','إزاي تعرفه؟','دورك التمريضي'])}</div>`;
 if(x.k==='cards')return x.items.map(i=>`<div class="card cd"><b>${HE(i[0])}</b>${i[2]?`<div class="tpn"><span class="e">${i[2]}</span><span class="a">${i[3]}</span></div>`:''}<p>${i[1]}</p></div>`).join('');
 if(x.k==='table')return `${h}<div class="rcs">${x.rows.map(r=>`<div class="rc"><div class="rt">${r[0]}</div>${r.slice(1).map((y,i)=>`<div class="rl"><span class="lb">${x.head[i+1]||''}</span><span class="lv">${y}</span></div>`).join('')}</div>`).join('')}</div>`;return (window.SECX&&SECX[x.k])?SECX[x.k](x,h):''};
 app.style.setProperty('--acc',CH[id].d);
 app.innerHTML=`<div class="view" style="--acc:${CH[id].d}"><div class="cv"><div class="art">${ART[id]().replace("<svg ","<svg preserveAspectRatio=\"xMidYMid slice\" ")}</div><div class="tag">${c.quiz.length} Questions</div><h1 class="en">${c.en}</h1></div><p class="lead"><b>${c.title}</b> · ${c.sub}</p>`+c.sections.filter(x=>!(x.k==='svg'&&(x.v==='lungs'||x.v==='hero2'))).map(sec).join('')+
 `<button class="btn gr" onclick="location.hash='#q/${id}'">${IC.bolt3()} ابدأ الاختبار</button></div>`;
 scrollTo(0,0);window.onscroll=()=>{const h=document.documentElement;$('#rd i').style.width=Math.min(100,scrollY/(h.scrollHeight-h.clientHeight)*100)+'%'};
}
let Q=null;
function startQuiz(items,label,meta){
 Q={label,meta,n:0,picks:[],qs:shuffle(items).map(({ch,i})=>{const q=CHAPTERS.find(c=>c.id===ch).quiz[i];if(q.t==='tf')return {...q,ch,i,opts:['True','False'],ans:q.a};const o=shuffle(q.o.map((t,j)=>({t,c:j===q.a})));return {...q,ch,i,opts:o.map(x=>x.t),ans:o.findIndex(x=>x.c)}})};showQ();
}
function showQ(){
 mode('quiz');const {qs,n}=Q,q=qs[n];
 app.innerHTML=`<div class="qwrap"><div class="qtop"><button class="qx" onclick="nnQuit()">${IC.x()}</button><div class="pbar"><i style="width:${n/qs.length*100}%"></i></div><div class="chip" style="font-size:.85rem">${n+1}/${qs.length}</div></div><div class="qb" key="${n}"><span class="qtag">${q.t==='tf'?'صح أو خطأ':'اختيار من متعدد'}</span><div class="qq" dir="auto" style="text-align:start">${escb(q.q)}</div>`+
 q.opts.map((o,i)=>`<button class="opt" data-i="${i}"><b>${q.t==='tf'?(i?'✕':'✓'):'ABCD'[i]}</b><span>${escb(o)}</span></button>`).join('')+`</div><div class="qf"><button class="btn" id="nx" disabled>${n+1===qs.length?'إنهاء وعرض النتيجة':'اللي بعده'}</button></div></div>`;
 let pick=null;document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{pick=+b.dataset.i;document.querySelectorAll('.opt').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');const nx=$('#nx');nx.disabled=false;nx.classList.add('gr')});
 requestAnimationFrame(()=>{const pb=document.querySelector('.pbar i');if(pb)pb.style.width=((n+1)/qs.length*100)*0+n/qs.length*100+'%'});
 $('#nx').onclick=()=>{Q.picks[n]=pick;if(n+1<qs.length){Q.n++;showQ()}else result()};
}
function confetti(){const d=document.createElement('div');d.className='cf';const cs=['#e2b865','#2cc5b1','#8da2c0','#ffffff','#4338ca'];for(let i=0;i<46;i++){const e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.background=cs[i%5];e.style.animationDelay=Math.random()*.6+'s';e.style.animationDuration=1.8+Math.random()*1.4+'s';d.appendChild(e)}document.body.appendChild(d);setTimeout(()=>d.remove(),4000)}
function result(){
 const {qs,picks}=Q;const ok=qs.filter((q,i)=>picks[i]===q.ans).length,pct=Math.round(ok/qs.length*100);
 const s=S();const gain=ok*10+(pct>=80?20:0);s.xp+=gain;s.quizzes++;
 if(s.last!==today()){s.streak=s.last===yest()?s.streak+1:1;s.last=today()}
 if(s.day!==today()){s.day=today();s.dn=0}s.dn+=qs.length;
 qs.forEach((q,i)=>{const k=q.ch+':'+q.i,ix=s.wrong.indexOf(k);if(picks[i]!==q.ans){if(ix<0)s.wrong.push(k)}else if(ix>=0)s.wrong.splice(ix,1)});
 if(Q.meta&&Q.meta.ch)s.best[Q.meta.ch]=Math.max(s.best[Q.meta.ch]||0,pct);
 save(s);mode('sub');$('#ttl').textContent='Results';
 const msg=pct>=90?'أداء رائع!':pct>=70?'كويس جداً، كمّل':pct>=50?'قريب، راجع الغلط':'محتاج مراجعة، ارجع للفصل وجرب تاني';
 const wrong=qs.map((q,i)=>picks[i]!==q.ans?{ch:q.ch,i:q.i}:null).filter(Boolean);
 app.innerHTML=`<div class="view"><div class="card rsl"><div class="big">${ring(0,['var(--bd)','var(--gr)'],170,14)}<span id="pc">0%</span></div><h2 style="justify-content:center;margin:6px 0">${msg}</h2><div>${ok} صح من ${qs.length}</div><div class="xp">${IC.bolt2()} +${gain} XP</div><div class="xp" >${IC.flame()} ${s.streak} يوم</div></div>
 <div class="row">${wrong.length?`<button class="btn sec" id="rw">راجع الغلط (${wrong.length})</button>`:''}<button class="btn" id="ra">اختبار جديد</button></div><div class="sec-t">Answers & Explanations</div>`+
 qs.map((q,i)=>{const g=picks[i]===q.ans;return `<div class="card rvw ${g?'':'x'}"><div class="q">${i+1}. ${escb(q.q)}</div><div class="a"><b>الصحيح:</b> <bdi dir="ltr">${escb(q.opts[q.ans])}</bdi><br>${escb(q.e)}</div>${g?'':`<div class="y">إجابتك: ${picks[i]==null?'-':'<bdi dir="ltr">'+esc(q.opts[picks[i]])+'</bdi>'}</div>`}</div>`}).join('')+`</div>`;
 setTimeout(()=>{const rg=document.querySelector('.big .rg');if(rg){const C=+rg.getAttribute('stroke-dasharray');rg.style.strokeDashoffset=C*(1-pct/100)}let k=0;const t=setInterval(()=>{k+=Math.max(1,Math.round(pct/25));if(k>=pct){k=pct;clearInterval(t)}const pe=$('#pc');if(!pe){clearInterval(t);return}pe.textContent=k+'%'},35)},60);
 if(pct>=80)confetti();
 const m=Q.meta,label=Q.label;if(wrong.length)$('#rw').onclick=()=>startQuiz(wrong,'غلط',{});
 $('#ra').onclick=()=>{if(m.all)startQuiz(m.all(),label,m);else history.back()};
 scrollTo(0,0);
}
function practice(){
 mode('main');nav('practice');const s=S();
 app.innerHTML=`<div class="view"><div class="top"><div><small>ذاكر بذكاء</small><h1>Practice</h1></div>${stats()}</div>
 <div class="chp" style="--cc:var(--pri)" onclick="location.hash='#qp'"><div class="ic">${IC.bolt3()}</div><div class="tx"><b>Quick Practice</b><div class="s">10 أسئلة مختلطة من كل الفصول</div></div></div>
 <div class="chp" style="--cc:var(--gold);${s.wrong.length?'':'opacity:.55'}" onclick="${s.wrong.length?"location.hash='#qw'":''}"><div class="ic">${IC.rev()}</div><div class="tx"><b>Review Mistakes</b><div class="s">${s.wrong.length?s.wrong.length+' سؤال غلطت فيهم قبل كده':'مفيش أخطاء متسجلة لسه'}</div></div></div>
 <div class="chp" style="--cc:var(--gold)" onclick="location.hash='#qx'"><div class="ic">${IC.trophy()}</div><div class="tx"><b>Exam Mode</b><div class="s">20 سؤال مختلط من كل الفصول</div></div></div>
 <div class="sec-t">Chapter Quizzes</div>`+CHAPTERS.map(c=>`<div class="card" style="display:flex;align-items:center;gap:12px" onclick="location.hash='#q/${c.id}'"><div class="ic" style="width:48px;height:48px;border-radius:16px;display:grid;place-items:center;background:color-mix(in srgb,${gradOf(c.id)} 18%,transparent);color:${gradOf(c.id)};flex:none"><div style="width:30px;height:30px">${CH[c.id].i()}</div></div><div style="flex:1"><b class="en">${c.en}</b><div class="lead" style="margin:0">${(typeof T9==='function'?T9:(x,y)=>x)(c.title+' · '+c.quiz.length+' سؤال',c.quiz.length+' questions')}</div></div><div style="color:var(--mut);width:24px">${IC.back()}</div></div>`).join('')+`</div>`;
}
function progress(){
 mode('main');nav('progress');const s=S();
 app.innerHTML=`<div class="view"><div class="top"><div><small>إنجازاتك</small><h1>My Progress</h1></div>${stats()}</div>
 <div class="stat"><div class="card"><b>${Math.floor(s.xp/100)+1}</b><span>المستوى</span></div><div class="card"><b>${s.xp}</b><span>نقاط XP</span></div><div class="card"><b>${s.streak}</b><span>أيام متتالية</span></div><div class="card"><b>${s.quizzes}</b><span>اختبارات</span></div></div>
 <div class="sec-t">Chapters</div>`+CHAPTERS.map(c=>`<div class="card"><div style="display:flex;justify-content:space-between;font-weight:800"><span class="en">${c.en}</span><span style="white-space:nowrap;direction:ltr;flex:none;padding:0 10px">${done(c)}%</span></div><div style="height:8px;border-radius:8px;background:var(--card2);margin-top:8px;overflow:hidden"><i style="display:block;height:100%;width:${done(c)}%;background:${gradOf(c.id)};float:right;border-radius:8px"></i></div></div>`).join('')+
 `<div class="sec-t">Badges</div><div class="bdg">${BADGES.map(b=>`<div class="bd ${b[2](s)?'':'off'}">${IC[b[1]]()}<div>${b[0]}</div></div>`).join('')}</div></div>`;
}
const THEMES=[['oled','OLED','#000000','#3fd0c0','#0d0d0d'],['ocean','Ocean','#06202b','#38d0e8','#0b3140'],['midnight','Midnight','#0a1322','#4cc3d9','#101d34'],['clinical','Clinical','#f2f7fa','#0b6e8a','#ffffff'],['sand','Sand','#f3ede1','#0f7a63','#fffcf6'],['royal','Royal','#120f26','#b9a5ff','#1b1736'],['arctic','Arctic','#eef5fb','#0b6fb8','#ffffff']];
function settings(){
 mode('main');nav('settings');const s=S();
 app.innerHTML=`<div class="view"><div class="top"><div><small>خصص تجربتك</small><h1>Settings</h1></div></div>
 <div class="card"><b>Appearance</b><div class="themes">${THEMES.map(t=>`<button class="th ${s.theme===t[0]?'on':''}" data-t="${t[0]}"><div class="pv" style="background:${t[2]}"><i style="inset:8px 8px auto 8px;height:12px;background:${t[4]};border:1px solid rgba(128,128,128,.25)"></i><i style="inset:26px 8px auto 8px;height:12px;width:55%;background:${t[3]}"></i><i style="inset:44px 8px 8px 8px;background:${t[4]};border:1px solid rgba(128,128,128,.25)"></i></div>${t[1]}</button>`).join('')}</div>
 <div class="set" style="margin-top:8px"><span>حجم الخط</span><div class="seg">${[[.9,'صغير'],[1,'عادي'],[1.12,'كبير']].map(a=>`<button class="${s.fs===a[0]?'on':''}" data-f="${a[0]}">${a[1]}</button>`).join('')}</div></div></div>
 <div class="card"><b>Study</b><div class="set" style="margin-top:8px"><span>هدف اليوم (أسئلة)</span><div class="seg">${[5,10,20,30].map(a=>`<button class="${(s.goal||10)===a?'on':''}" data-g="${a}">${a}</button>`).join('')}</div></div><div class="set" style="margin-top:8px"><span>تقليل الحركة والأنيميشن</span><div class="seg"><button class="${s.rm?'':'on'}" data-rm="0">عادي</button><button class="${s.rm?'on':''}" data-rm="1">مخفض</button></div></div></div>
 <div class="card"><b>Reading</b>
 <div class="set" style="margin-top:8px"><span>حجم النص العربي</span><div class="seg">${[[.9,'صغير'],[1,'عادي'],[1.15,'كبير'],[1.3,'كبير جداً']].map(a=>`<button class="${(s.afs||1)===a[0]?'on':''}" data-af="${a[0]}">${a[1]}</button>`).join('')}</div></div>
 <div class="set" style="margin-top:8px"><span>تباعد الأسطر</span><div class="seg">${[[1.55,'ضيق'],[1.8,'عادي'],[2.1,'واسع']].map(a=>`<button class="${(s.lh||1.8)===a[0]?'on':''}" data-lh="${a[0]}">${a[1]}</button>`).join('')}</div></div>
 <div class="set" style="margin-top:8px"><span>لون التمييز</span><div class="seg">${[['','تلقائي'],['purple','بنفسجي'],['teal','تركواز'],['blue','أزرق'],['gold','ذهبي'],['rose','وردي']].map(a=>`<button class="${(s.ac||'')===a[0]?'on':''}" data-ac="${a[0]}">${a[1]}</button>`).join('')}</div></div>
 <div class="set" style="margin-top:8px"><span>تلميح المصطلحات الطبية</span><div class="seg"><button class="${s.notip?'':'on'}" data-tip="0">يظهر</button><button class="${s.notip?'on':''}" data-tip="1">مخفي</button></div></div></div>
 <div class="card ab" onclick="store.set('cr_onb',0);location.reload()"><b>Replay Intro</b><span style="color:var(--mut);font-size:.8rem">شاشات الترحيب</span></div>
 <div class="card ab" onclick="location.hash='#about'"><b>عن التطبيق</b><span>المطور · الإصدار · حقوق النشر</span><i>${IC.back()}</i></div>
 <button class="btn sec" id="rs" style="color:var(--bad)">مسح التقدم</button><p class="lead" style="text-align:center">الإصدار ${window.CRITICA_VERSION||'—'}</p></div>`;
 document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const t=S();t.theme=b.dataset.t;save(t);applyPrefs();settings()});
 document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const t=S();t.goal=+b.dataset.g;save(t);settings()});
 document.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{const t=S();t.rm=b.dataset.rm==='1';save(t);applyPrefs();settings()});
document.querySelectorAll('[data-af]').forEach(b=>b.onclick=()=>{const t=S();t.afs=+b.dataset.af;save(t);applyPrefs();settings()});
 document.querySelectorAll('[data-lh]').forEach(b=>b.onclick=()=>{const t=S();t.lh=+b.dataset.lh;save(t);applyPrefs();settings()});
 document.querySelectorAll('[data-ac]').forEach(b=>b.onclick=()=>{const t=S();t.ac=b.dataset.ac;save(t);applyPrefs();settings()});
 document.querySelectorAll('[data-tip]').forEach(b=>b.onclick=()=>{const t=S();t.notip=b.dataset.tip==='1';save(t);settings()});
 document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const t=S();t.fs=+b.dataset.f;save(t);applyPrefs();settings()});
 $('#rs').onclick=()=>{const d=document.createElement('div');d.id='rsd';d.style.cssText='position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:20px';d.innerHTML='<div class="card" style="max-width:340px;width:100%;text-align:center;margin:0"><b style="font-size:18px">تمسح كل التقدم؟</b><p class="lead">هيتم مسح النقاط XP والمستوى والأيام المتتالية والأوسمة ونتائج الاختبارات والأخطاء وتقدم الفصول. مينفعش ترجعهم.</p><div style="display:flex;gap:10px"><button class="btn sec" id="rsn" style="flex:1">إلغاء</button><button class="btn" id="rsy" style="flex:1;background:var(--bad);color:#fff">مسح</button></div></div>';document.body.appendChild(d);$('#rsn').onclick=()=>d.remove();$('#rsy').onclick=()=>{const t=S();save({theme:t.theme,fs:t.fs});d.remove();settings()}};
}
function glossary(){
 mode('main');nav('glossary');
 const draw=q=>{q=(q||'').trim().toLowerCase();let out='';CHAPTERS.forEach(c=>{const l=TERMS.filter(t=>t.ch===c.id&&(!q||(t.en+' '+t.ar+' '+t.ex).toLowerCase().includes(q)));if(l.length)out+=`<div class="gtag">${c.title}</div><div class="tm">`+l.map(t=>`<div class="t"><div class="e">${t.en}</div><div class="a">${t.ar}</div><div class="x">${t.ex}</div></div>`).join('')+'</div>'});return out||'<p class="lead" style="text-align:center;margin-top:30px">مفيش نتائج</p>'};
 app.innerHTML=`<div class="view"><div class="top"><div><small>${TERMS.length} مصطلح</small><h1>Medical Glossary</h1></div></div><input class="srch" id="sq" placeholder="ابحث بالإنجليزي أو بالعربي">${'<div id="gl">'+draw('')+'</div>'}</div>`;
 $('#sq').oninput=e=>{$('#gl').innerHTML=draw(e.target.value)};
}
function about(){
 mode('sub');$('#ttl').textContent='About';const nq=CHAPTERS.reduce((n,c)=>n+c.quiz.length,0);
 app.innerHTML=`<div class="view abt"><div class="alogo">${SVG.logo()}</div><h1 class="en" style="text-align:center;margin:6px 0 0">Critica</h1><p class="lead" style="text-align:center">رفيقك لمذاكرة تمريض العناية المركزة للكبار</p>
 <div class="card"><p class="lead" style="margin:0">Critica تطبيق بيشرح تمريض العناية المركزة للكبار من الأساس بالعامية المصرية المبسطة، ومعاه المصطلح الطبي بالإنجليزي واسمه العربي. رسومات توضيحية، بطاقات مصطلحات، وأسئلة تدريب بتتصحح في الآخر مع الشرح. شغال بالكامل بدون إنترنت.</p></div>
 <div class="stat"><div class="card"><b>${CHAPTERS.length}</b><span>فصل</span></div><div class="card"><b>${nq}</b><span>سؤال</span></div><div class="card"><b>${TERMS.length}</b><span>مصطلح</span></div><div class="card"><b>${window.CRITICA_VERSION||'—'}</b><span>الإصدار</span></div></div>
 <div class="sec-t">Developer</div><div class="card dev"><div class="av">Y</div><div><b class="en">Yusuf Abd El-hamid</b><div class="lead" style="margin:2px 0 0">مطور التطبيق</div></div></div>
 <a class="btn" style="text-decoration:none" href="mailto:yusufabdelhamid489@gmail.com">${icn('clip','currentColor',2)} yusufabdelhamid489@gmail.com</a>
${typeof refsHTML==='function'?refsHTML():''}
 <p class="lead" style="text-align:center;margin-top:18px">© 2026 Yusuf Abd El-hamid. كل الحقوق محفوظة.</p></div>`;scrollTo(0,0);
}
function route(){
 const h=location.hash.slice(1).split('/');document.querySelector('.cf')?.remove();
 $('#back').onclick=()=>history.back();$('#back').innerHTML=IC.back();
 if(h[0]==='c')return chapter(h[1]);
 if(h[0]==='fc')return flash(h[1]||'all');
 if(h[0]==='q'){const c=CHAPTERS.find(x=>x.id===h[1]);const all=()=>c.quiz.map((_,i)=>({ch:c.id,i}));return startQuiz(all(),c.en,{ch:c.id,all})}
 if(h[0]==='qp'){const all=()=>shuffle(CHAPTERS.flatMap(c=>c.quiz.map((_,i)=>({ch:c.id,i})))).slice(0,QUICK_N);return startQuiz(all(),'تدريب',{all})}
 if(h[0]==='qx'){const all=()=>shuffle(CHAPTERS.flatMap(c=>c.quiz.map((_,i)=>({ch:c.id,i})))).slice(0,EXAM_N);return startQuiz(all(),'امتحان',{all})}
 if(h[0]==='qw'){const w=S().wrong.map(k=>{const [ch,i]=k.split(':');return {ch,i:+i}});return w.length?startQuiz(w,'أخطاء',{}):(location.hash='#practice')}
 ({practice,progress,settings,glossary,about}[h[0]]||home)();reveal();
}
addEventListener('hashchange',()=>{if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches){try{const t=document.startViewTransition(()=>route());[t.ready,t.finished,t.updateCallbackDone].forEach(p=>p&&p.catch&&p.catch(()=>{}))}catch(e){route()}}else route()});route();
setTimeout(()=>$('#splash').classList.add('out'),3400);
$('#splash .lg').innerHTML=SVG.logo();

function reveal(){const els=document.querySelectorAll('.view > .card,.view > .chp,.view > h2,.view > .sec-t,.view > p,.view > .tm > .t,.view > .cmp');if(!('IntersectionObserver' in window))return;const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('rin');io.unobserve(e.target)}}),{threshold:.08});els.forEach(e=>{e.classList.add('rv');io.observe(e)})}

setInterval(()=>{document.querySelectorAll('.flw').forEach(f=>{const s=f.querySelectorAll('.fs');if(!s.length)return;let k=+(f.dataset.k||0);s.forEach((e,i)=>e.classList.toggle('on',i===k));f.dataset.k=(k+1)%s.length})},1300);

function nnQuit(){if(document.getElementById('qxd'))return;const d=document.createElement('div');d.id='qxd';d.style.cssText='position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:20px';d.innerHTML='<div class="card" style="max-width:340px;width:100%;text-align:center;margin:0"><b style="font-size:18px">تخرج من الاختبار؟</b><p class="lead">ستخسر تقدّم الاختبار ده</p><div style="display:flex;gap:10px"><button class="btn sec" id="qxn" style="flex:1">كمّل</button><button class="btn" id="qxy" style="flex:1;background:var(--bad);color:#fff">اخرج</button></div></div>';document.body.appendChild(d);document.getElementById('qxn').onclick=()=>d.remove();document.getElementById('qxy').onclick=()=>{d.remove();history.back()}}
