(function(){
if(store.get('cr_onb',0))return;
const A=(b)=>`<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const ecg='<path d="M10 120h60l12-34 18 70 14-50 8 14h40" fill="none" stroke="#5aa9f0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
const art=[
 A('<image href="icon.png" x="60" y="0" width="180" height="180"/><text x="150" y="205" fill="#e2b865" font-size="15" font-weight="800" text-anchor="middle" letter-spacing="3">ICU STUDY COMPANION</text>'),
 A('<rect x="30" y="20" width="240" height="180" rx="22" fill="#15253f" stroke="#2cc5b1" stroke-width="2"/><rect x="50" y="42" width="200" height="30" rx="10" fill="#0f1c33"/><text x="150" y="63" fill="#e2b865" font-size="16" font-weight="800" text-anchor="middle">10+ Modules</text>'+[0,1,2].map(i=>`<rect x="50" y="${86+i*34}" width="200" height="26" rx="9" fill="#0f1c33"/><circle cx="66" cy="${99+i*34}" r="7" fill="${['#5aa9f0','#2cc5b1','#e2b865'][i]}"/><rect x="82" y="${95+i*34}" width="${[120,96,140][i]}" height="8" rx="4" fill="#9db0cc" opacity=".6"/>`).join('')),
 A('<rect x="60" y="14" width="180" height="190" rx="18" fill="#15253f" stroke="#e2b865" stroke-width="2"/><text x="150" y="60" fill="#e2b865" font-size="20" font-weight="800" text-anchor="middle">PEEP</text><line x1="84" y1="78" x2="216" y2="78" stroke="#9db0cc" stroke-opacity=".5"/><text x="150" y="116" fill="#e9eff9" font-size="22" font-weight="700" text-anchor="middle" direction="rtl">ضغط نهاية الزفير</text><path d="M110 160l20 10 40-30" fill="none" stroke="#37c88f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'),
 A('<rect x="40" y="20" width="220" height="180" rx="22" fill="#15253f"/>'+[0,1,2,3].map(i=>`<rect x="62" y="${44+i*38}" width="176" height="28" rx="10" fill="${i==2?'#5aa9f0':'#0f1c33'}" stroke="#2cc5b1" stroke-opacity="${i==2?0:.6}"/><text x="76" y="${63+i*38}" fill="${i==2?'#2a0610':'#e9eff9'}" font-size="13" font-weight="700">${['A. Airway','B. Breathing','C. Correct answer','D. Circulation'][i]}</text>`).join('')),
 A('<path d="M150 14l112 38v62c0 48-48 76-112 92C86 190 38 162 38 114V52z" fill="#15253f" stroke="#5aa9f0" stroke-width="3"/><path d="M150 62v70M115 97h70" stroke="#5aa9f0" stroke-width="16" stroke-linecap="round"/>')
];
const sl=[
['Welcome to Critica','أهلاً بيك في Critica','تطبيق مذاكرة تمريض العناية المركزة للكبار. شرح مبسط بالعامية المصرية، والمصطلحات الطبية بالإنجليزي زي ما بتتقال في الشغل.'],
['Learn by Module','اتعلم وحدة وحدة','كل وحدة فيها دروس قصيرة، جداول بالأرقام المهمة، ورسومات توضيحية. اضغط على أي مصطلح مميّز يظهرلك معناه.'],
['Flip Flashcards','بطاقات المصطلحات','اقلب البطاقة تشوف معنى المصطلح بالمصري، وعلّم اللي حافظه واللي محتاج تراجعه.'],
['Quizzes with Answers','أسئلة بإجاباتها','أسئلة بالإنجليزي في آخر كل وحدة، وبعد ما تخلص بتشوف كل إجابة مع شرحها. ذاكر وراجع أخطاءك.'],
['Please Read','مهم قبل ما تبدأ','المحتوى للمذاكرة والفهم فقط، مش بديل للبروتوكول وأوامر الطبيب، وفيه جرعات وأرقام زي ما هي في المصدر الأصلي. لسه ما اتراجعش من طبيب أو ممارس إكلينيكي.']
];
const en=['An adult ICU nursing study app. Simple Egyptian Arabic explanations, with medical terms in English as they are used at work.','Short lessons, tables of the key numbers, and illustrations. Tap any highlighted term to see its meaning.','Flip the card to see the meaning in Egyptian Arabic, then mark what you know and what needs review.','English questions at the end of each unit, then every answer with its explanation. Study and review your mistakes.','For study and understanding only. Not a substitute for protocol or doctor orders. Doses and numbers are as printed in the source. Not yet reviewed by a doctor or clinician.'];
const d=document.createElement('div');d.id='onb';let n=0;
d.innerHTML=sl.map((s,i)=>`<div class="sl" data-i="${i}"><div class="art">${art[i]}</div><h1>${s[0]}</h1><h3>${s[1]}</h3><p class="ar">${s[2]}</p><p class="en">${en[i]||''}</p></div>`).join('')+`<div class="ft"><button class="sk">Skip</button><div class="dots">${sl.map(()=>'<i></i>').join('')}</div><button class="nx">Next</button></div>`;
function show(){d.querySelectorAll('.sl').forEach((e,i)=>e.classList.toggle('on',i===n));d.querySelectorAll('.dots i').forEach((e,i)=>e.classList.toggle('on',i===n));d.querySelector('.nx').textContent=n===sl.length-1?'Get Started':'Next';d.querySelector('.sk').style.visibility=n===sl.length-1?'hidden':'visible'}
function done(){store.set('cr_onb',1);d.remove()}
d.querySelector('.nx').onclick=()=>{if(n<sl.length-1){n++;show()}else done()};
d.querySelector('.sk').onclick=done;
let x0=null;d.addEventListener('touchstart',e=>x0=e.touches[0].clientX);d.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50){if(dx<0&&n<sl.length-1)n++;else if(dx>0&&n>0)n--;show()}x0=null});
document.body.appendChild(d);show();
})();
