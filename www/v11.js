// v0.9.3: clearer animations: slower, play/pause, replay, speed toggle, one-step caption. Respect reduce-motion.
(function(){
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const L=()=>(typeof LANG==='function'?LANG():'ar');
const STEP={
 sites:['Pulsing dots = the four sites','النقط اللي بتنبض هي أماكن الوصلة: الوداجي الداخلي، تحت الترقوة، الفخذي، والشريان الكعبري.'],
 dripAnim:['One drop at a time','كل نقطة بتنزل في الـ drip chamber = جزء من الحجم. عدّ النقط في الدقيقة واضرب في معامل النقط.'],
 cprAnim:['One compression','الصدر بينزل ويطلع ضغطة ضغطة: 100-120 في الدقيقة، وعمق 5 سم على الأقل.'],
 vent:['The dot walks along the pressure curve','النقطة بتمشي على موجة الضغط: طلعة الشهيق لحد PIP، هضبة Pplat، وبعدين نزول لـ PEEP.'],
 breathCycle:['Pressure rises on inspiration, falls on expiration','الضغط بيطلع في الشهيق والرئة بتكبر، وبعدين ينزل في الزفير.'],
 ecg:['The dot traces one heartbeat','النقطة بترسم نبضة واحدة: P ثم QRS ثم T. اضغط إيقاف وشوف كل موجة.'],
 ecgSweep:['The trace sweeps across the screen','الخط بيتمسح من الشمال لليمين زي شاشة المونيتور: P ثم QRS ثم T.'],
 abgSeesaw:['The see-saw balances acid and base','الميزان بيميل ناحية الحمض أو القاعدة، والجسم بيعوّض عشان الـ pH يرجع طبيعي.'],
 posAnim:['Head of bed rises step by step','راس السرير بتترفع تدريجي من نص جلسة لجلسة كاملة.'],
 defibAnim:['Clear, then shock','نقول clear، الكل يبعد إيده عن المريض، وبعدين الصدمة.']};
const SLOW=1.7;
const scale=s=>s.replace(/dur="([\d.]+)s"/g,(m,a)=>'dur="'+(a*SLOW).toFixed(2)+'s"').replace(/(animation:[^;"}]*?\s)([\d.]+)s/g,(m,p,a)=>p+(a*SLOW).toFixed(2)+'s').replace(/animation-delay:([\d.]+)s/g,(m,a)=>'animation-delay:'+(a*SLOW).toFixed(2)+'s');

// ---- v0.9.3 redrawn animated figures (values from the Fluids source: drop factors 20/10/60 per mL; cannula flow table) ----
(function(){
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const X=(x,y,t,o={})=>`<text x="${x}" y="${y}" fill="${o.c||'#e9eff9'}" font-size="${o.s||10}" font-weight="${o.w||600}" text-anchor="${o.a||'middle'}">${esc(t)}</text>`;
const Rr=(x,y,w,h,c,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r===undefined?6:o.r}" fill="${c}"${o.s?` stroke="${o.s}" stroke-width="1.5"`:''}${o.x||''}/>`;
const FF=(w,h,i,css)=>`<svg viewBox="0 0 ${w} ${h}" style="direction:ltr" xmlns="http://www.w3.org/2000/svg" font-family="Cairo,sans-serif">${css?`<style>${css}</style>`:""}<rect width="${w}" height="${h}" rx="14" fill="#0f1c33"/>${i}</svg>`;
SVG.drop=()=>{const cols=[['Ordinary set','20 drops = 1 mL',20,'#38bdf8',1.5,5],['Blood set','10 drops = 1 mL',10,'#ef4444',3,7.5],['Micro set (Soluset)','60 drops = 1 mL',60,'#a78bfa',.5,3]];
let css='@keyframes dfall{0%{transform:translateY(0);opacity:0}8%{opacity:1}85%{transform:translateY(54px);opacity:1}100%{transform:translateY(58px);opacity:0}}.dfd{animation:dfall var(--p) linear infinite}';
let o=X(180,20,'Drop factor: same flow, different drop size',{s:12.5,w:800,c:'#e2b865'});
cols.forEach((c,i)=>{const x=10+i*116;const cx=x+54;
 o+=Rr(x,32,108,238,'#15253f',{r:10})+X(cx,48,c[0],{s:9.5,w:800})
 +Rr(cx-9,56,18,10,'#facc15',{r:3})+X(cx+14,64,'spike',{s:7.5,c:'#9db0cc',a:'start'})
 +Rr(cx-22,68,44,64,'#1b2f50',{r:9,s:c[3]})+X(cx+26,100,'drip',{s:7.5,c:'#9db0cc',a:'start'})+X(cx+26,109,'chamber',{s:7.5,c:'#9db0cc',a:'start'})
 +`<ellipse class="dfd" cx="${cx}" cy="76" rx="${c[5]*.62}" ry="${c[5]*.85}" fill="${c[3]}" style="--p:${c[4]}s;transform-box:fill-box"/>`
 +Rr(cx-18,118,36,12,c[3],{r:5,x:' opacity=".35"'})
 +Rr(cx-2,132,4,52,'#8fa3bd',{r:2})+Rr(cx-9,146,18,14,'#38bdf8',{r:3})+X(cx+14,157,'roller clamp',{s:7.5,c:'#9db0cc',a:'start'})
 +X(cx,206,c[2]+' drops/mL',{s:12,w:800,c:c[3]})+X(cx,222,c[1],{s:8.5,c:'#9db0cc'})
 +X(cx,242,c[2]==60?'tiny drops, falls fastest':c[2]==10?'big drops, falls slowest':'medium drops',{s:8.5})
 +X(cx,258,c[2]==60?'children (micro drip)':c[2]==10?'blood transfusion':'usual IV fluids',{s:8,c:'#e2b865'})});
return FF(360,298,o+X(180,288,'drops/min = volume (mL) x drop factor / time (min)',{s:9,c:'#9db0cc'}),css)};
SVG.flowGauge=()=>{const r=[['#fb923c','Orange','14 G',305],['#9ca3af','Grey','16 G',220],['#34d399','Green','18 G',105],['#f9a8d4','Pink','20 G',65],['#60a5fa','Blue','22 G',36],['#facc15','Yellow','24 G',23],['#a78bfa','Violet','26 G',17]];
let css='@keyframes fgf{0%{transform:scaleX(0)}85%,100%{transform:scaleX(1)}}.fgb{transform-box:fill-box;transform-origin:left;animation:fgf var(--p) linear infinite}';
let o=X(180,20,'Flow vs gauge: time to run 100 mL',{s:12.5,w:800,c:'#e2b865'})+X(14,40,'Cannula',{s:8,c:'#9db0cc',a:'start'})+X(190,40,'Time to run 100 mL at the listed flow',{s:8,c:'#9db0cc',a:'start'});
r.forEach((x,i)=>{const y=48+i*30;const mins=100/x[3];const t=mins<1?Math.round(mins*60)+' s':mins.toFixed(1)+' min';const p=(mins*60/6).toFixed(1);
 o+=Rr(8,y,344,26,'#15253f',{r:6})+Rr(14,y+9,30,8,x[0],{r:4})+X(52,y+17,x[2],{s:10,w:800,a:'start'})+X(84,y+17,x[1],{s:9,w:700,a:'start',c:x[0]})+X(140,y+17,x[3]+' mL/min',{s:8.5,a:'start',c:'#9db0cc'})
 +Rr(190,y+8,110,10,'#1b2f50',{r:5})+`<rect class="fgb" x="190" y="${y+8}" width="110" height="10" rx="5" fill="${x[0]}" style="--p:${Math.max(.8,p*1.0)}s"/>`+X(308,y+17,t,{s:9.5,w:800,a:'start'})});
return FF(360,272,o+X(180,262,'Calculated from the listed flow rates. Bar speed is sped up so slow cannulas can be compared.',{s:7.5,c:'#9db0cc'}),css)};
STEP.drop=['Same flow, three drop sizes','نفس سرعة الجريان: الطقم الدقيق نقطته صغيرة ونازلة بسرعة (60 نقطة في المل)، والعادي 20، وطقم الدم 10 نقط بس لأن نقطته كبيرة.'];
STEP.flowGauge=['A bigger cannula fills faster','كل شريط بيمتلي بسرعة الكانيولا: الأورانج 14G أسرع واحدة، والبنفسجي 26G أبطأ واحدة بكتير.'];
STEP.sites=STEP.sites;
const f=CHAPTERS.find(c=>c.id==='fluids');if(f){const i=f.sections.findIndex(s=>s.src==='svg:cannulas');if(i>=0)f.sections.splice(i+1,0,{k:'img',src:'svg:flowGauge',en:'Flow vs gauge (animated)',cap:'كل ما الكانيولا أكبر (رقم G أقل) الجريان أسرع. الأرقام من جدول الكانيولا، وبتختلف شوية من شركة لشركة.',ref:'Original animation'})}


SVG.parkland=()=>{let css='@keyframes pk{0%{transform:scaleX(0)}90%,100%{transform:scaleX(1)}}.pkb{transform-box:fill-box;transform-origin:left;animation:pk 8s linear infinite}';
let o=X(180,20,'Burns: Parkland formula (Ringer Lactate)',{s:12.5,w:800,c:'#e2b865'})
+Rr(14,34,332,52,'#15253f',{r:10})+X(180,54,'First 24 hours total = 4 mL x weight (kg) x % TBSA burned',{s:9.5,w:800})+X(180,72,'Example (calculated): 70 kg, 20% burn = 4 x 70 x 20 = 5600 mL',{s:9,c:'#e2b865'})
+X(14,112,'0 h',{s:9,a:'start',c:'#9db0cc'})+X(106,112,'8 h',{s:9,c:'#9db0cc'})+X(346,112,'24 h',{s:9,a:'end',c:'#9db0cc'})
+Rr(14,118,332,22,'#1b2f50',{r:6})+`<rect class="pkb" x="14" y="118" width="332" height="22" rx="6" fill="#38bdf8" opacity=".35"/>`
+Rr(14,118,92,22,'#38bdf8',{r:6,x:' opacity=".9"'})+Rr(110,118,236,22,'#0ea5e9',{r:6,x:' opacity=".55"'})
+X(60,133,'1/2 of total',{s:9.5,w:800,c:'#0a1322'})+X(228,133,'1/2 of total',{s:9.5,w:800})
+X(60,158,'2800 mL in 8 h',{s:9,c:'#e2b865'})+X(228,158,'2800 mL in the next 16 h',{s:9,c:'#e2b865'})
+Rr(14,176,332,44,'#15253f',{r:8})+X(180,194,'Half in the first 8 hours, the other half over the next 16 hours.',{s:9})+X(180,210,'Ringer Lactate is limited to severe diarrhea, poly-trauma and burns in the ICU.',{s:8.5,c:'#9db0cc'})
+X(180,238,'The line for the next 24 hours is cut in the source, so it is not shown.',{s:8,c:'#e2b865'});
return FF(360,252,o,css)};
SVG.hyperK=()=>{const b=[['1st step','IV calcium gluconate','If ECG changes or K+ above 6.5 mEq/L','#ef4444'],['Most effective way to remove K+ from the body','Hemodialysis','','#38bdf8'],['Most rapid way to lower serum K+','Insulin + glucose','Salbutamol nebulizer, sodium bicarbonate','#34d399']];
let o=X(180,20,'Management of hyperkalemia',{s:12.5,w:800,c:'#e2b865'});
b.forEach((x,i)=>{const y=34+i*82;o+=Rr(14,y,332,74,'#15253f',{r:10})+Rr(14,y,6,74,x[3],{r:3})+X(30,y+18,x[0],{s:9.5,w:700,a:'start',c:'#9db0cc'})+X(30,y+40,x[1],{s:14,w:800,a:'start',c:x[3]})+(x[2]?X(30,y+60,x[2],{s:9,a:'start'}):'')});
o+=X(180,290,'Why insulin + glucose: insulin moves glucose and potassium into the cells.',{s:8.5,c:'#9db0cc'});
return FF(360,304,o,'')};
STEP.parkland=['The first 8 hours get half','الشريط بيتملي على 24 ساعة: نص الكمية في أول 8 ساعات، والنص التاني في الـ 16 ساعة اللي بعدها. المثال حسبته أنا للتوضيح.'];
{const f=CHAPTERS.find(c=>c.id==='fluids');if(f){let i=f.sections.findIndex(s=>s.k==='topic'&&/Parkland/.test(s.t||s.h||''));if(i>=0)f.sections.splice(i+1,0,{k:'img',src:'svg:parkland',en:'Parkland formula (animated)',cap:'معادلة باركلاند: 4 مل × الوزن × نسبة الحرق، النص في أول 8 ساعات والنص التاني في 16 ساعة.',ref:'Original animation'});
 i=f.sections.findIndex(s=>/Management of Hyperkalemia/.test(s.h||''));if(i>=0)f.sections.splice(i+1,0,{k:'img',src:'svg:hyperK',en:'Management of hyperkalemia',cap:'ثلاث خطوات: كالسيوم وريدي الأول، وأسرع تخفيض بإنسولين + جلوكوز، وأقوى إزالة بالغسيل الكلوي.',ref:'Original drawing'})}}

SVG.insulinTypes=()=>{const r=[['Rapid acting','Onset 10-30 min','Duration 30-90 min',1.5,'Apidra (glulisine), Humalog (lispro)','#34d399'],['Short acting','Onset 30-60 min','Duration 2-5 h',5,'Actrapid, Humulin R, Novorapid','#38bdf8'],['Intermediate','Onset 1.5-4 h','Duration 12 h',12,'Humulin N, Insulatard','#facc15'],['Long acting','Onset 1-5 h','Duration 24 h',24,'Lantus (glargine), Levemir (detemir)','#a78bfa']];
let css='@keyframes ig{0%{transform:scaleX(0)}70%,100%{transform:scaleX(1)}}.igb{transform-box:fill-box;transform-origin:left;animation:ig 5s ease-out infinite}';
let o=X(180,20,'Insulin types: how long each lasts',{s:12.5,w:800,c:'#e2b865'})+X(14,40,'0 h',{s:8,a:'start',c:'#9db0cc'})+X(14+96,40,'6 h',{s:8,c:'#9db0cc'})+X(14+192,40,'12 h',{s:8,c:'#9db0cc'})+X(14+288,40,'24 h',{s:8,a:'end',c:'#9db0cc'}) ;
r.forEach((x,i)=>{const y=48+i*62;o+=Rr(8,y,344,56,'#15253f',{r:8})+X(16,y+14,x[0],{s:10.5,w:800,a:'start',c:x[5]})+X(344,y+14,x[1]+' | '+x[2],{s:8,a:'end',c:'#9db0cc'})
+Rr(16,y+22,328,9,'#1b2f50',{r:4})+`<rect class="igb" x="16" y="${y+22}" width="${328*x[3]/24}" height="9" rx="4" fill="${x[5]}"/>`+X(16,y+48,x[4],{s:8.5,a:'start'})});
o+=Rr(8,298,344,34,'#15253f',{r:8})+X(16,312,'Mixed insulins: a mix of short and intermediate acting',{s:9.5,w:800,a:'start',c:'#fb923c'})+X(16,326,'Novomix 30/70, Humalog Mix 25/75, Mixtard 30/100',{s:8.5,a:'start'});
return FF(360,356,o+X(180,348,'Bar length = printed duration. Times as printed; check your unit protocol.',{s:7.5,c:'#9db0cc'}),css)};
STEP.insulinTypes=['Longer bar = longer action','الشريط بيكبر على قد مدة تأثير كل نوع إنسولين: السريع أقل من ساعتين، والطويل 24 ساعة.'];
{const d=CHAPTERS.find(c=>c.id==='drugs');if(d){d.sections=d.sections.filter(s=>s.src!=='svg:dripAnim');const i=d.sections.findIndex(s=>/^Insulin types/.test(s.h||''));if(i>=0)d.sections.splice(i+1,0,{k:'img',src:'svg:insulinTypes',en:'Insulin types (animated)',cap:'أنواع الإنسولين الخمسة: السريع والقصير والمتوسط والطويل والمخلوط، ومدة تأثير كل واحد.',ref:'Original animation'})}}

SVG.o2=()=>{const d=[['Nasal cannula','24-50%','1-6 L/min',50,'#38bdf8'],['Simple face mask','40-60%','5-8 L/min',60,'#34d399'],['Non-rebreathing mask','90-100%','10-15 L/min',100,'#ef4444']];
const v=[['Blue','24%','2','#3b82f6'],['White','28%','4','#e5e7eb'],['Orange','31%','6','#fb923c'],['Yellow','35%','8','#facc15'],['Red','40%','10','#ef4444'],['Green','60%','15','#22c55e']];
let css='@keyframes of{0%{transform:scaleX(0)}70%,100%{transform:scaleX(1)}}.ofb{transform-box:fill-box;transform-origin:left;animation:of 5s ease-out infinite}';
let o=X(180,20,'Oxygen devices: best FiO2 and flow',{s:12.5,w:800,c:'#e2b865'});
d.forEach((x,i)=>{const y=32+i*42;o+=Rr(8,y,344,36,'#15253f',{r:8})+X(16,y+14,x[0],{s:10,w:800,a:'start'})+X(344,y+14,x[2],{s:9,a:'end',c:'#9db0cc'})+Rr(16,y+21,240,8,'#1b2f50',{r:4})+`<rect class="ofb" x="16" y="${y+21}" width="${240*x[3]/100}" height="8" rx="4" fill="${x[4]}"/>`+X(262,y+29,'FiO2 '+x[1],{s:9.5,w:800,a:'start',c:x[4]})});
o+=Rr(8,162,344,76,'#15253f',{r:8})+X(16,178,'Venturi mask: colour jet = fixed FiO2 at its flow',{s:10,w:800,a:'start'});
v.forEach((x,i)=>{const cx=40+i*55;o+=`<circle cx="${cx}" cy="204" r="12" fill="${x[3]}"/>`+X(cx,226,x[1],{s:9,w:800})+X(cx,236,x[2]+' L/min',{s:7.5,c:'#9db0cc'})+X(cx,191,x[0],{s:6.5,c:'#9db0cc'})});
o+=Rr(8,246,344,50,'#15253f',{r:8})+X(16,262,'Fill the humidifier between min and max with sterile (distilled) water.',{s:8.5,a:'start'})+X(16,278,'100% oxygen should not go over 6 hours: oxygen toxicity.',{s:8.5,a:'start',c:'#ef4444'})+X(16,291,'Flow = L/min on the flowmeter.',{s:8,a:'start',c:'#9db0cc'});
return FF(360,306,o,css)};
STEP.o2=['Longer bar = higher FiO2','الشريط بيكبر على قد نسبة الأكسجين اللي الجهاز بيوصلها، من الكانيولا لحد الماسك بالكيس.'];

SVG.abgHH=()=>{let css='@keyframes hh{0%,8%{opacity:0}20%,100%{opacity:1}}.hh1{animation:hh 9s infinite}.hh2{animation:hh 9s 1.5s infinite;animation-fill-mode:backwards}.hh3{animation:hh 9s 3s infinite;animation-fill-mode:backwards}';
let o=X(180,20,'Henderson-Hasselbalch: why pH stays 7.4',{s:12.5,w:800,c:'#e2b865'})
+Rr(10,32,340,58,'#15253f',{r:10})+X(180,52,'pH = pKa + log ( HCO3 / H2CO3 )',{s:12,w:800})+X(180,72,'pKa = 6.1 (fixed). Normal HCO3 : H2CO3 ratio = 20',{s:9,c:'#9db0cc'})
+`<g class="hh1">`+Rr(10,98,340,38,'#1b3a5c',{r:10})+X(180,114,'pH = 6.1 + log 20 = 6.1 + 1.3',{s:11,w:800,c:'#38bdf8'})+X(180,129,'= 7.4 (normal)',{s:11,w:800,c:'#34d399'})+`</g>`
+`<g class="hh2">`+Rr(10,144,166,62,'#15253f',{r:10})+Rr(10,144,5,62,'#fb923c',{r:2})+X(24,162,'HCO3 goes up',{s:10,w:800,a:'start'})+X(24,178,'ratio above 20, log above 1.3',{s:8.5,a:'start',c:'#9db0cc'})+X(24,196,'pH rises: alkalosis',{s:9.5,w:800,a:'start',c:'#fb923c'})+`</g>`
+`<g class="hh3">`+Rr(184,144,166,62,'#15253f',{r:10})+Rr(184,144,5,62,'#ef4444',{r:2})+X(198,162,'PCO2 goes up',{s:10,w:800,a:'start'})+X(198,178,'ratio below 20, log below 1.3',{s:8.5,a:'start',c:'#9db0cc'})+X(198,196,'pH falls: acidosis',{s:9.5,w:800,a:'start',c:'#ef4444'})+`</g>`
+Rr(10,214,340,34,'#15253f',{r:8})+X(180,228,'Lungs control PCO2, kidneys control HCO3.',{s:9})+X(180,242,'Keeping the ratio stable keeps the pH stable.',{s:9,c:'#9db0cc'});
return FF(360,260,o,css)};
SVG.abgComp=()=>{const r=[['Respiratory acidosis','PCO2 up','HCO3 up','#ef4444'],['Respiratory alkalosis','PCO2 down','HCO3 down','#38bdf8'],['Metabolic acidosis','HCO3 down','PCO2 down','#fb923c'],['Metabolic alkalosis','HCO3 up','PCO2 up','#a78bfa']];
let o=X(180,20,'Primary change and compensation',{s:12.5,w:800,c:'#e2b865'})+X(14,40,'Disorder',{s:8.5,a:'start',c:'#9db0cc'})+X(150,40,'Primary change',{s:8.5,a:'start',c:'#9db0cc'})+X(256,40,'Compensation',{s:8.5,a:'start',c:'#9db0cc'});
r.forEach((x,i)=>{const y=46+i*50;o+=Rr(8,y,344,44,'#15253f',{r:8})+Rr(8,y,5,44,x[3],{r:2})+X(20,y+26,x[0],{s:9.5,w:800,a:'start'})+X(150,y+26,x[1],{s:10,w:800,a:'start',c:x[3]})+X(236,y+26,'→',{s:12,c:'#9db0cc'})+X(256,y+26,x[2],{s:10,w:700,a:'start'})});
o+=X(180,260,'The lungs fix a metabolic problem by changing PCO2.',{s:8.5,c:'#9db0cc'})+X(180,273,'The kidneys fix a respiratory problem by changing HCO3.',{s:8.5,c:'#9db0cc'});
return FF(360,286,o,'')};
SVG.abgNormals=()=>{const r=[['pH','7.35 - 7.45','7.31 - 7.41'],['PCO2 (mmHg)','35 - 45','41 - 51'],['HCO3 (mEq/L)','22 - 26','22 - 26'],['PaO2 (mmHg)','80 - 100','35 - 40'],['O2 saturation','95 - 100 %','68 - 77 %']];
let o=X(180,20,'Normal values: arterial vs venous sample',{s:12.5,w:800,c:'#e2b865'})+X(14,42,'Value',{s:8.5,a:'start',c:'#9db0cc'})+X(150,42,'Arterial',{s:9,w:800,a:'start',c:'#34d399'})+X(262,42,'Venous',{s:9,w:800,a:'start',c:'#a78bfa'});
r.forEach((x,i)=>{const y=48+i*40;o+=Rr(8,y,344,34,'#15253f',{r:8})+X(16,y+21,x[0],{s:10,w:800,a:'start'})+Rr(146,y+8,100,18,'#34d399',{r:5,x:' opacity=".18"'})+X(196,y+21,x[1],{s:10,w:800,c:'#34d399'})+Rr(258,y+8,88,18,'#a78bfa',{r:5,x:' opacity=".18"'})+X(302,y+21,x[2],{s:10,w:800,c:'#a78bfa'})});
o+=X(180,262,'PaO2 below 80 mild hypoxemia, below 70 moderate (below 60 severe as printed).',{s:7.5,c:'#9db0cc'})+X(180,274,'Use the venous numbers when the sample is venous.',{s:8,c:'#9db0cc'});
return FF(360,284,o,'')};
STEP.abgHH=['Read the equation step by step','المعادلة بتظهر خطوة خطوة: النسبة الطبيعية 20 بتدّي pH 7.4، ولو الـ HCO3 زاد الـ pH يعلى، ولو الـ PCO2 زاد الـ pH ينزل.'];
{const a=CHAPTERS.find(c=>c.id==='abg');if(a){const add=(re,src,en,cap)=>{const i=a.sections.findIndex(s=>re.test(s.h||''));if(i>=0)a.sections.splice(i+1,0,{k:'img',src:'svg:'+src,en,cap,ref:src==='abgHH'?'Original animation':'Original drawing'})};
 add(/^Henderson-Hasselbalch/,'abgHH','Henderson-Hasselbalch (animated)','المعادلة: pH = 6.1 + log 20 = 7.4، وإزاي الـ HCO3 والـ PCO2 بيحركوا الـ pH.');
 add(/^Compensation table/,'abgComp','Primary change and compensation','كل اضطراب ليه تغيير أساسي وتعويض: الرئة بتعوّض الأيضي بالـ PCO2، والكلى بتعوّض التنفسي بالـ HCO3.');
 add(/^Venous values/,'abgNormals','Normal values: arterial vs venous','القيم الطبيعية للعينة الشريانية جنب الوريدية، استخدم الوريدية لو العينة وريدية.')}}


STEP.cprAnim[2]=[
['Check: unresponsive, no normal breathing, no pulse, within 10 seconds','اتأكد: مش مستجيب، مفيش تنفس طبيعي، ومفيش نبض، وكل ده في أقل من 10 ثواني.'],
['Push hard and fast: 100-120 per minute, at least 5 cm deep','اضغط قوي وسريع: من 100 لـ120 في الدقيقة، وعمق 5 سم على الأقل.'],
['Let the chest come all the way back up between compressions','سيب الصدر يرجع لفوق بالكامل بين الضغطات.'],
['30 compressions, then 2 breaths','30 ضغطة وبعدهم نفسين.'],
['Keep every interruption under 10 seconds','خلي أي قطع في الضغطات أقل من 10 ثواني.']];
STEP.vent[2]=[
['Inspiration: flow goes in and pressure climbs to PIP','الشهيق: الهوا داخل والضغط بيطلع لحد PIP.'],
['Flow stops and the pressure settles at the plateau (Pplat)','الجريان بيقف والضغط بيستقر عند الهضبة Pplat.'],
['Expiration: pressure falls back to PEEP','الزفير: الضغط بينزل لحد PEEP.'],
['High-pressure alarm: look at the patient and the circuit first','إنذار ضغط عالي: بص على المريض والدايرة الأول.']];
STEP.ecg[2]=[
['P wave: the atria depolarise','موجة P: تنشيط الأذين.'],
['QRS: the ventricles depolarise, and it should be narrow','QRS: تنشيط البطين، ولازم يكون ضيق.'],
['T wave: the ventricles repolarise','موجة T: إعادة استقطاب البطين.'],
['Rate: 300 divided by the big squares between two R waves','المعدل: 300 مقسومة على عدد المربعات الكبيرة بين R وR.']];
STEP.ecgSweep[2]=STEP.ecg[2];
STEP.defibAnim[2]=[
['Confirm the rhythm is one of the shockable ones','اتأكد إن الإيقاع من الأربعة القابلة للصدمة.'],
['Say clear: everyone off the bed, oxygen away','قول clear: الكل يبعد إيده عن السرير، والأكسجين بعيد.'],
['Shock, then resume compressions straight away','الصدمة، وبعدها ارجع للضغطات على طول.'],
['Biphasic 120-200 J; monophasic 360 J','Biphasic من 120 لـ200 جول، وMonophasic 360 جول.']];
STEP.abgHH[2]=[
['Normal HCO3 24 over PCO2 40 gives the ratio 20','الطبيعي: HCO3 24 على PCO2 40 بيدّي النسبة 20.'],
['pH = 6.1 + log 20 = 7.4','pH = 6.1 + لوغاريتم 20 = 7.4.'],
['More HCO3 makes the ratio bigger, so the pH rises','HCO3 لما يزيد النسبة تكبر فالـ pH يعلى.'],
['More CO2 makes the ratio smaller, so the pH falls','CO2 لما يزيد النسبة تصغر فالـ pH ينزل.']];

SVG.vitalsRanges=()=>{const r=[
['Pulse','60-100 /min',60,100,30,140,'#38bdf8'],
['Breathing','12-20 /min',12,20,6,30,'#34d399'],
['SpO2','94% or more',94,100,85,100,'#7dd3fc'],
['MAP','65 mmHg or more',65,110,50,110,'#e2b865'],
['Temperature','36.5-37.5 °C',36.5,37.5,35,40,'#fb923c'],
['Urine','0.5 mL/kg/h or more',0.5,1.5,0,1.5,'#a78bfa'],
['Capillary refill','under 2-3 seconds',0,3,0,6,'#f472b6']];
let o=X(180,20,'Adult vital signs: the usual ranges',{s:12.5,w:800,c:'#e2b865'})+X(14,38,'Value',{s:8,c:'#9db0cc',a:'start'})+X(120,38,'Usual range',{s:8,c:'#9db0cc',a:'start'});
r.forEach((x,i)=>{const y=44+i*30;const t0=(x[2]-x[4])/(x[5]-x[4])*150,t1=(x[3]-x[4])/(x[5]-x[4])*150;
 o+=Rr(8,y,344,26,'#15253f',{r:6})+X(16,y+17,x[0],{s:9,w:800,a:'start'})
 +Rr(120,y+9,110,8,'#1b2f50',{r:4})+Rr(120+t0*110/150,y+9,Math.max(6,(t1-t0)*110/150),8,x[6],{r:4})
 +X(238,y+17,x[1],{s:8.5,w:700,a:'start',c:x[6]})});
return FF(360,282,o+X(180,264,'مرجع عام للبالغ، مش من المادة المصدرية (تحقق من مصدر طبي)',{s:8.5,c:'#e2b865'}),'')};
{const a=CHAPTERS.find(c=>c.id==='assess');if(a){const i=a.sections.findIndex(s=>/أرقام العلامات الحيوية/.test(s.h||s.t||''));if(i>=0)a.sections.splice(i+1,0,{k:'img',src:'svg:vitalsRanges',en:'Adult vital signs ranges',cap:'المدى المعتاد للعلامات الحيوية للبالغ كمرجع عام، وكل صف بمقياسه.',ref:'Original drawing'})}}
SVG.sofaRisk=()=>{const r=[['0-6','< 10%',10,'#34d399'],['7-9','15-20%',20,'#4ade80'],['10-12','40-50%',50,'#facc15'],['13-14','50-60%',60,'#fb923c'],['15','> 80%',80,'#ef4444'],['15-24','> 90%',90,'#dc2626']];
let o=X(180,20,'SOFA total score and mortality risk',{s:12.5,w:800,c:'#e2b865'})+X(14,38,'Score',{s:8,c:'#9db0cc',a:'start'})+X(120,38,'Mortality risk',{s:8,c:'#9db0cc',a:'start'});
r.forEach((x,i)=>{const y=44+i*32;o+=Rr(8,y,344,28,'#15253f',{r:6})+X(60,y+18,x[0],{s:10.5,w:800})+Rr(120,y+10,150,9,'#1b2f50',{r:4})+Rr(120,y+10,150*x[2]/90,9,x[3],{r:4})+X(282,y+18,x[1],{s:10,w:800,a:'start',c:x[3]})});
return FF(360,290,o+X(180,240,'Bars drawn to the upper end of each risk band.',{s:8,c:'#9db0cc'})+X(180,256,'As printed: the 15 and the 15-24 rows overlap.',{s:8,c:'#9db0cc'})+X(180,274,'زي ما هو مطبوع: صف 15 وصف 15-24 متداخلين (تحقق من مصدر طبي)',{s:8.5,c:'#e2b865'}),'')};
SVG.sofaVars=()=>{const sys=[['Respiration','PaO2/FiO2',['≥400','<400','<300','<200','<100']],['Coagulation','Platelets x10^3',['≥150','<150','<100','<50','<20']],['Liver','Bilirubin mg/dl',['<1.2','1.2-1.9','2.0-5.9','6.0-11.9','>12']],['Cardiovascular','Hypotension',['None','MAP<70','Dopa ≤5','Dopa >5','Dopa >15']],['CNS','GCS',['15','13-14','10-12','6-9','<6']],['Renal','Creatinine mg/dl',['<1.2','1.2-1.9','2.0-3.4','3.5-4.9','>5.0']]];
const col=['#34d399','#4ade80','#facc15','#fb923c','#ef4444'];
let o=X(180,20,'SOFA: six systems, score 0 to 4',{s:12.5,w:800,c:'#e2b865'});
['0','1','2','3','4'].forEach((s,i)=>{o+=X(114+i*52,38,s,{s:8.5,w:800,c:'#9db0cc'})});
sys.forEach((r,i)=>{const y=46+i*44;
 o+=Rr(8,y,344,40,'#15253f',{r:6})+X(14,y+17,r[0],{s:9.5,w:800,a:'start'})+X(14,y+30,r[1],{s:7.5,a:'start',c:'#9db0cc'});
 r[2].forEach((c,j)=>{o+=Rr(90+j*52,y+6,48,28,col[j],{r:5,x:' opacity=".88"'})+X(114+j*52,y+24,c,{s:7.5,w:800,c:'#0a1322'})});
});
return FF(360,372,o+X(180,322,'Cardiovascular 2 = dopamine ≤5 or dobutamine any dose; 3 = dopamine >5, epinephrine ≤0.1,',{s:7,c:'#9db0cc'})+X(180,334,'or norepinephrine ≤0.1 µg/kg/min; 4 = dopamine >15, epinephrine >0.1, or norepinephrine >0.1.',{s:7,c:'#9db0cc'})+X(180,348,'Renal: creatinine, with urine output in brackets as printed. Platelets x10^3/mm^3.',{s:7,c:'#9db0cc'})+X(180,362,'درجات 1-3 في الجدول مختصرة، والنص الكامل تحت (تحقق من مصدر طبي)',{s:7.5,c:'#e2b865'}),'')};
{const e=CHAPTERS.find(c=>c.id==='emerg');if(e){const i=e.sections.findIndex(s=>/مقاييس الشدة/.test(s.h||''));if(i>=0){e.sections.splice(i+1,0,{k:'img',src:'svg:sofaRisk',en:'SOFA score and mortality risk',cap:'درجة SOFA الكلية وخطر الوفاة زي ما هو مطبوع في الجدول.',ref:'Original drawing'});e.sections.splice(i+2,0,{k:'img',src:'svg:sofaVars',en:'SOFA variables',cap:'الست أنظمة في SOFA ودرجاتها من صفر لأربعة.',ref:'Original drawing'})}}}

SVG.coagPanel=()=>{const c=[['PT','Prothrombin time','12-15 sec','speed of the clotting process','#38bdf8'],['PTT','Partial thromboplastin time','35-40 sec','activity of the clotting process','#34d399'],['INR','International normalized ratio','1-1.2','PT compared with international standards','#e2b865']];
let o=X(180,20,'Coagulation profile: the three printed values',{s:12.5,w:800,c:'#e2b865'});
c.forEach((x,i)=>{const y=34+i*62;
 o+=Rr(8,y,344,56,'#15253f',{r:8})+Rr(8,y,6,56,x[4],{r:3})+X(24,y+20,x[0],{s:12,w:800,a:'start',c:x[4]})+X(24,y+34,x[1],{s:8,a:'start',c:'#9db0cc'})+X(24,y+48,x[3],{s:8,a:'start'})
 +X(336,y+26,x[2],{s:13,w:800,a:'end'})+X(336,y+40,'normal',{s:7.5,a:'end',c:'#9db0cc'})});
return FF(360,246,o+X(180,236,'Values as printed in the labs table.',{s:8,c:'#9db0cc'}),'')};
SVG.cardiacEnz=()=>{const bars=[['CK','rises in the first 2-4 hours, falls over 3 days',4,72,'#38bdf8'],['Troponin','rises in the first 2-4 hours, stays for a week',4,168,'#ef4444']];
let o=X(180,20,'Cardiac enzymes: when each one rises',{s:12.5,w:800,c:'#e2b865'})+X(20,38,'hours after the event',{s:8,c:'#9db0cc',a:'start'});
[0,24,72,168].forEach((h,i)=>{const x=20+ (h/168)*300; o+=X(x,52,h+'h',{s:7.5,c:'#9db0cc'})+Rr(x-1,56,2,4,'#2b4467',{r:1})});
bars.forEach((b,i)=>{const y=64+i*66;
 o+=X(20,y+14,b[0],{s:11,w:800,a:'start',c:b[4]})+X(20,y+28,b[1],{s:7.5,a:'start',c:'#9db0cc'})
 +Rr(20,y+34,300,12,'#1b2f50',{r:6})+Rr(20+(b[2]/168)*300,y+34,((b[3]-b[2])/168)*300,12,b[4],{r:6})
 +X(20+(b[3]/168)*300+4,y+44,b[3]+'h',{s:8,w:800,a:'start',c:b[4]})});
return FF(360,272,o
 +Rr(8,200,344,64,'#15253f',{r:8})+X(18,218,'Cut-offs as printed:',{s:9,w:800,a:'start'})
 +X(18,232,'CK < 120 n/m   ·   CK-MB < 5% of CK   ·   Troponin < 0.1 nm/m',{s:8.5,a:'start'})
 +X(18,248,'No timing printed for CK-MB, so no bar is drawn for it.',{s:8,a:'start',c:'#9db0cc'})
 +X(180,266,'الأرقام زي ما هي مطبوعة (تحقق من مصدر طبي)',{s:8.5,c:'#e2b865'}),'')};
{const L2=CHAPTERS.find(c=>c.id==='labs');if(L2){const add=(re,src,en,cap)=>{const i=L2.sections.findIndex(s=>re.test(s.h||''));if(i>=0)L2.sections.splice(i+1,0,{k:'img',src:'svg:'+src,en,cap,ref:'Original drawing'})};
 add(/^Coagulation Profile/,'coagPanel','Coagulation profile','PT وPTT وINR والقيم المطبوعة لكل واحد.');
 add(/^Cardiac Enzymes/,'cardiacEnz','Cardiac enzymes timeline','إمتى كل إنزيم بيطلع وبيقعد قد إيه، والحدود المطبوعة.')}}

SVG.suctionPress=()=>{const r=[['Infant','50-80','#38bdf8',50,80],['Child, and over 75 years','80-120','#facc15',80,120],['Adult','120-150','#ef4444',120,150]];
let o=X(180,20,'Suction: negative pressure by patient',{s:12.5,w:800,c:'#e2b865'})+X(20,40,'mmHg on the suction machine',{s:8,c:'#9db0cc',a:'start'});
r.forEach((x,i)=>{const y=48+i*52;const w1=(x[3]/150)*300,w2=(x[4]/150)*300;
 o+=Rr(8,y,344,46,'#15253f',{r:8})+X(18,y+18,x[0],{s:10,w:800,a:'start'})+X(336,y+18,x[1]+' mmHg',{s:11,w:800,a:'end',c:x[2]})
 +Rr(18,y+26,300,10,'#1b2f50',{r:5})+Rr(18+w1,y+26,Math.max(6,w2-w1),10,x[2],{r:5})
 +X(18,y+40,'',{s:7})});
return FF(360,222,o+X(180,208,'الأرقام زي ما هي مطبوعة؛ صف الطفل وكبار السن مقصوص في الأصل (تحقق من مصدر طبي)',{s:8,c:'#e2b865'}),'')};
{const a=CHAPTERS.find(c=>c.id==='airway');if(a){const i=a.sections.findIndex(s=>/الأجهزة باختصار/.test(s.h||''));if(i>=0)a.sections.splice(i+1,0,{k:'img',src:'svg:suctionPress',en:'Suction pressure by patient',cap:'ضغط الشفط السلبي للرضيع والطفل والبالغ زي ما هو مطبوع.',ref:'Original drawing'})}}

})();
Object.keys(STEP).forEach(n=>{const o=SVG[n];if(typeof o!=='function')return;SVG[n]=function(){return scale(o.apply(this,arguments)).replace('<svg','<svg data-an="'+n+'"')}});
const pause=(svg,p)=>{svg.classList.toggle('anp',p);try{p?svg.pauseAnimations():svg.unpauseAnimations()}catch(e){}};
function decorate(){document.querySelectorAll('svg[data-an]:not([data-ok])').forEach(svg=>{svg.setAttribute('data-ok','1');const n=svg.getAttribute('data-an');const st=STEP[n];const host=svg.parentElement;
 const bar=document.createElement('div');bar.className='anc';
 const ar=L()!=='en';
 const steps=Array.isArray(st[2])?st[2]:null;
 bar.innerHTML='<div class="ans"><b>'+st[0]+'</b>'+(ar?'<span>'+st[1]+'</span>':'')+(steps?'<span class="stp"></span>':'')+'</div><div class="anb"><button data-a="p"></button><button data-a="r"></button><button data-a="s"></button></div>';
 host.appendChild(bar);
 const bp=bar.querySelector('[data-a=p]'),br=bar.querySelector('[data-a=r]'),bs=bar.querySelector('[data-a=s]');
 let paused=RM(),slow=false;
 const lab=()=>{bp.textContent=paused?(L()==='en'?'Play':'تشغيل'):(L()==='en'?'Pause':'إيقاف');br.textContent=L()==='en'?'Replay':'من الأول';bs.textContent=slow?(L()==='en'?'Slower: on':'أبطأ: شغال'):(L()==='en'?'Slower':'أبطأ')};
 const apply=()=>{pause(svg,paused);try{svg.getAnimations({subtree:true}).forEach(a=>a.playbackRate=slow?.5:1)}catch(e){}};
 bp.onclick=()=>{paused=!paused;apply();lab()};
 br.onclick=()=>{paused=false;if(typeof si==='number'){si=0;if(typeof paint==='function')paint()}const c=svg.cloneNode(true);c.removeAttribute('data-ok');svg.replaceWith(c);c.setAttribute('data-ok','1');svg=c;try{svg.setCurrentTime(0)}catch(e){}apply();lab()};
 bs.onclick=()=>{slow=!slow;apply();lab()};
 let si=0;const stepEl=bar.querySelector('.stp');
 const paint=()=>{if(!stepEl)return;const x=steps[si];stepEl.textContent=' '+(si+1)+'/'+steps.length+' — '+(ar?x[1]:x[0])};
 if(steps){paint();setInterval(()=>{if(!paused){si=(si+1)%steps.length;paint()}},Math.round(2600*SLOW))}
 lab();apply();
})}
setInterval(decorate,700);
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#langbtn,[data-lang]'))setTimeout(()=>document.querySelectorAll('.anc').forEach(x=>x.remove())||document.querySelectorAll('svg[data-ok]').forEach(s=>s.removeAttribute('data-ok')),50)});
const st=document.createElement('style');st.textContent='.ans .stp{display:block;margin-top:5px;color:#e2b865;font-weight:700}.anc{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:8px 10px;margin-top:6px;border-radius:12px;background:rgba(255,255,255,.05)}.ans{flex:1 1 100%;font-size:.8rem;line-height:1.5}.ans b{display:block;color:var(--gold,#e2b865);font-size:.78rem}.ans span{color:var(--mut,#9db0cc)}.anb{display:flex;gap:6px;flex-wrap:wrap}.anb button{border:0;border-radius:10px;padding:6px 12px;font:inherit;font-size:.78rem;background:rgba(167,139,250,.22);color:inherit;white-space:nowrap}svg.anp *{animation-play-state:paused!important}';document.head.appendChild(st);
})();
