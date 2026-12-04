// Critica: self-drawn figures (original, code-drawn)
(function(){
const F=(w,h,inner)=>`<svg viewBox="0 0 ${w} ${h}" style="direction:ltr" xmlns="http://www.w3.org/2000/svg" font-family="Cairo,sans-serif"><rect width="${w}" height="${h}" rx="14" fill="#0f1c33"/>${inner}</svg>`;
const AR=/[\u0600-\u06FF]/;
const T=(x,y,t,o={})=>{const ar=AR.test(t);let a=o.a||'middle';if(ar&&a==='start')a='end';else if(ar&&a==='end')a='start';return `<text x="${x}" y="${y}" fill="${o.c||'#e9eff9'}" font-size="${o.s||12}" font-weight="${o.w||600}" text-anchor="${a}"${ar?' direction="rtl" style="unicode-bidi:plaintext"':''}>${t}</text>`};
const R=(x,y,w,h,c,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r||8}" fill="${c}" opacity="${o.o||1}"${o.s?` stroke="${o.s}" stroke-width="${o.sw||1.5}"`:''}/>`;
const L=(x1,y1,x2,y2,c,w,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||'#9db0cc'}" stroke-width="${w||1.5}"${d?` stroke-dasharray="${d}"`:''} stroke-linecap="round"/>`;
const TT=(t)=>T(180,22,t,{s:14,w:800,c:'#e2b865'});
// GCS
SVG.gcs=()=>{let o=TT('Glasgow Coma Scale');
[['Eye','فتح العين',4,'#38bdf8'],['Verbal','الكلام',5,'#2cc5b1'],['Motor','الحركة',6,'#5aa9f0']].forEach((c,i)=>{const x=22+i*112,h=c[2]*22;o+=R(x,176-h,84,h,c[3],{o:.88})+T(x+42,176-h/2+8,c[2],{s:24,w:800,c:'#0a1322'})+T(x+42,194,c[0],{s:12,w:800})+T(x+42,210,c[1],{s:11,c:'#9db0cc'})});
o+=T(180,234,'المجموع من 3 (أسوأ) إلى 15 (واعي تماماً)',{s:11,c:'#9db0cc'});return F(360,246,o)};
// RASS
SVG.rass=()=>{let o=TT('RASS: مقياس الهياج والتهدئة');
const rows=[[4,'هايج وعدواني','#ff4d6d'],[3,'هياج شديد','#5aa9f0'],[2,'هياج','#7cc0f5'],[1,'قلقان ومش مرتاح','#ffc48c'],[0,'واعي وهادي','#37c88f'],[-1,'نعسان','#7fd3e8'],[-2,'تهدئة خفيفة','#5bb8e8'],[-3,'تهدئة متوسطة','#4a90e2'],[-4,'تهدئة عميقة','#4a6fd0'],[-5,'مبيصحاش','#4b4fb5']];
rows.forEach((r,i)=>{const y=34+i*24;o+=R(24,y,312,20,r[2],{o:.9,r:6})+T(48,y+15,(r[0]>0?'+':'')+r[0],{s:13,w:800,c:'#0a1322'})+T(190,y+15,r[1],{s:12,w:700,c:'#0a1322'})});
return F(360,284,o)};
// ABCDE
SVG.abcde=()=>{let o=TT('ABCDE: ترتيب التقييم السريع');
const r=[['A','Airway','المجرى الهوائي مفتوح؟','#5aa9f0'],['B','Breathing','التنفس والتشبع','#7cc0f5'],['C','Circulation','النبض والضغط والتروية','#e2b865'],['D','Disability','الوعي والـ GCS والسكر','#2cc5b1'],['E','Exposure','الكشف الكامل والحرارة','#38bdf8']];
r.forEach((x,i)=>{const y=34+i*44;o+=R(18,y,324,38,'#15253f',{s:x[3]})+`<circle cx="46" cy="${y+19}" r="15" fill="${x[3]}"/>`+T(46,y+25,x[0],{s:17,w:800,c:'#0a1322'})+T(78,y+17,x[1],{s:13,w:800,a:'start'})+T(78,y+33,x[2],{s:11,c:'#9db0cc',a:'start'})});
return F(360,262,o)};
// Fluid compartments
SVG.fluid=()=>{let o=TT('أين المية في جسم الكبير؟');
o+=R(20,40,320,34,'#243b63')+T(180,62,'مية الجسم الكلية ≈ 60% من وزن الجسم',{s:12,w:800});
o+=R(20,84,200,70,'#2cc5b1',{o:.85})+T(120,114,'داخل الخلايا ICF',{s:13,w:800,c:'#0a1322'})+T(120,134,'≈ 40% من الوزن',{s:11,w:700,c:'#0a1322'});
o+=R(226,84,114,70,'#38bdf8',{o:.85})+T(283,108,'خارج الخلايا ECF',{s:12,w:800,c:'#0a1322'})+T(283,126,'≈ 20% من الوزن',{s:11,w:700,c:'#0a1322'});
o+=R(226,164,84,46,'#6fa8e8',{o:.9})+T(268,184,'بين الخلايا',{s:11,w:800,c:'#0a1322'})+T(268,200,'≈ 15%',{s:11,c:'#0a1322'});
o+=R(316,164,24,46,'#5aa9f0',{o:.9,r:6});o+=T(278,228,'البلازما ≈ 5% (الجزء الأحمر)',{s:10.5,c:'#ff9aa8'});
o+=L(283,154,268,164,'#9db0cc',1.2)+L(283,154,328,164,'#9db0cc',1.2);
o+=T(120,186,'الصوديوم برّه الخلية',{s:11,c:'#9db0cc'})+T(120,202,'والبوتاسيوم جواها',{s:11,c:'#9db0cc'});
return F(360,240,o)};
// Rights ring
SVG.rights=()=>{let o=TT('الحقوق العشرة لإعطاء الدواء');const it=['المريض','الدواء','الجرعة','الطريق','الوقت','التوثيق','السبب','الاستجابة','التثقيف','حق الرفض'];
o+=`<circle cx="180" cy="140" r="26" fill="#15253f" stroke="#e2b865" stroke-width="1.5"/>`+T(180,145,'10',{s:20,w:800,c:'#e2b865'});
it.forEach((t,i)=>{const a=-Math.PI/2+i*2*Math.PI/10,x=180+Math.cos(a)*88,y=140+Math.sin(a)*88;o+=L(180+Math.cos(a)*27,140+Math.sin(a)*27,x-Math.cos(a)*18,y-Math.sin(a)*18,'#3a5280',1.2)+`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="19" fill="${i<5?'#5aa9f0':'#2cc5b1'}" opacity=".9"/>`+T(x.toFixed(1),(y+4).toFixed(1),t,{s:t.length>5?8.2:10,w:800,c:'#0a1322'})});
return F(360,262,o)};
// Airway schematic
SVG.airway=()=>{let o=TT('مسار الهوا وأنبوبة التنفس ETT');
o+=`<path d="M70 50h90v28H112v52h28v122" fill="none"/>`;
o+=R(60,44,120,32,'#243b63')+T(150,68,'الفم والبلعوم',{s:10,w:700,c:'#9db0cc'});
o+=R(104,76,46,44,'#3a5a8f')+T(127,96,'لسان المزمار',{s:8.5,w:700})+T(127,108,'Epiglottis',{s:8.5,w:700,c:'#9db0cc'});
o+=R(104,124,46,26,'#4a6ca3')+T(127,141,'الحنجرة',{s:10,w:700});
o+=R(113,152,28,86,'#2cc5b1',{o:.35,s:'#2cc5b1'})+T(84,198,'القصبة',{s:10,w:700})+T(84,212,'Trachea',{s:8.5,c:'#9db0cc'});
o+=`<path d="M127 238l-34 22M127 238l34 22" stroke="#2cc5b1" stroke-width="12" stroke-linecap="round" opacity=".5" fill="none"/>`+L(127,238,127,246,'#2cc5b1',1.5);
o+=T(127,278,'Carina',{s:10,w:700,c:'#e2b865'});
// ETT
o+=`<path d="M30 52H112Q127 52 127 72V222" fill="none" stroke="#5aa9f0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".95"/>`;
o+=R(120,176,14,22,'#ffd0d8',{o:.9,r:6});
o+=T(236,70,'الأنبوبة ETT',{s:12,w:800,c:'#5aa9f0',a:'middle'})+L(190,66,138,66,'#5aa9f0',1,'3 3');
o+=T(250,188,'الكفّ Cuff بيقفل المسار',{s:11,w:700})+L(204,184,138,188,'#9db0cc',1,'3 3');
o+=T(246,222,'طرف الأنبوبة ≈ 3 إلى 5 سم',{s:11,w:700,c:'#e2b865'})+T(246,238,'فوق الـ Carina',{s:11,w:700,c:'#e2b865'})+L(180,226,134,222,'#e2b865',1,'3 3');
o+=T(246,148,'الأحبال الصوتية',{s:11,w:700,c:'#9db0cc'})+L(190,144,152,136,'#9db0cc',1,'3 3');
return F(360,292,o)};
// O2 ladder
SVG.o2=()=>{let o=TT('سلم دعم الأكسجين من الأخف للأقوى');
const r=[['Nasal cannula','1-6 L/min','FiO2 ≈ 24-44%','#38bdf8',60],['Simple mask','6-10 L/min','FiO2 ≈ 35-50%','#4fc3d9',100],['Venturi mask','FiO2 محدد 24-60%','دقيق، للـ COPD','#2cc5b1',140],['Non-rebreather','10-15 L/min','FiO2 حتى ≈ 60-80%','#e2b865',180],['HFNC','حتى 60 L/min','FiO2 21-100%','#7cc0f5',220],['CPAP / BiPAP','ضغط موجب بقناع','NIV','#5aa9f0',260],['ETT + جهاز','تنفس صناعي','Invasive','#d6455d',300]];
r.forEach((x,i)=>{const y=34+i*36,w=150+i*26;o+=R(14,y,w+30,30,x[3],{o:.92,r:8})+T(24,y+13,x[0],{s:11,w:800,c:'#0a1322',a:'start'})+T(24,y+25,x[1]+' · '+x[2],{s:9,w:700,c:'#0a1322',a:'start'})});
return F(360,292,o)};
// Vent waveform
SVG.vent=()=>{let o=TT('موجة الضغط في الجهاز');
o+=L(30,40,30,200,'#3a5280',1.2)+L(30,200,340,200,'#3a5280',1.2);
o+=`<path d="M30 168H70L84 66H140L148 84H176L190 168H340" fill="none" stroke="#2cc5b1" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"></path><circle r="5" fill="#fff"><animateMotion dur="3s" repeatCount="indefinite" path="M30 168H70L84 66H140L148 84H176L190 168H340"/></circle>`;
o+=L(30,66,340,66,'#5aa9f0',.8,'4 4')+T(344,69,'PIP',{s:11,w:800,c:'#5aa9f0',a:'end'});
o+=L(30,84,340,84,'#e2b865',.8,'4 4')+T(344,87,'Pplat',{s:11,w:800,c:'#e2b865',a:'end'});
o+=L(30,168,340,168,'#38bdf8',.8,'4 4')+T(344,171,'PEEP',{s:11,w:800,c:'#38bdf8',a:'end'});
o+=T(110,60,'شهيق',{s:11,c:'#9db0cc'})+T(262,160,'زفير',{s:11,c:'#9db0cc'});
o+=T(180,222,'PIP − Pplat كبير = مقاومة المجرى (انسداد، إفرازات)',{s:10.5,c:'#9db0cc'})+T(180,238,'Pplat − PEEP كبير = الرئة صلبة (compliance قليل)',{s:10.5,c:'#9db0cc'});
return F(360,250,o)};
// ECG
SVG.ecg=()=>{let o=TT('نبضة ECG واحدة');
for(let x=20;x<=340;x+=20)o+=L(x,40,x,196,'#1d2f4f',1);for(let y=40;y<=196;y+=20)o+=L(20,y,340,y,'#1d2f4f',1);
o+=`<path d="M20 130H56Q64 130 70 114Q76 98 82 114Q88 130 96 130H112L120 140L132 52L144 156L152 130H176Q190 130 200 104Q210 78 222 104Q232 130 246 130H340" fill="none" stroke="#37c88f" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"></path><circle r="4.5" fill="#fff"><animateMotion dur="4s" repeatCount="indefinite" path="M20 130H56Q64 130 70 114Q76 98 82 114Q88 130 96 130H112L120 140L132 52L144 156L152 130H176Q190 130 200 104Q210 78 222 104Q232 130 246 130H340"/></circle>`;
o+=T(76,92,'P',{s:14,w:800,c:'#e2b865'})+T(132,44,'R',{s:14,w:800,c:'#e2b865'})+T(120,160,'Q',{s:12,w:800,c:'#e2b865'})+T(148,172,'S',{s:12,w:800,c:'#e2b865'})+T(210,96,'T',{s:14,w:800,c:'#e2b865'});
o+=L(56,186,120,186,'#38bdf8',2)+T(88,202,'PR',{s:11,w:800,c:'#38bdf8'});
o+=L(112,176,152,176,'#5aa9f0',2)+T(132,193,'QRS',{s:11,w:800,c:'#5aa9f0'});
o+=L(112,214,240,214,'#2cc5b1',2)+T(176,229,'QT',{s:11,w:800,c:'#2cc5b1'});
return F(360,240,o)};
// ABG matrix
SVG.abg=()=>{let o=TT('أربع حالات أساسية في غازات الدم');
o+=T(250,46,'pH أقل من 7.35 (حمضي)',{s:11,w:800,c:'#7cc0f5'})+T(100,46,'pH أعلى من 7.45 (قلوي)',{s:11,w:800,c:'#7fd3e8'});
const b=[[10,56,'Respiratory alkalosis','CO2 أقل (PaCO2 ↓)','#4fc3d9'],[180,56,'Respiratory acidosis','CO2 أكتر (PaCO2 ↑)','#5aa9f0'],[10,134,'Metabolic alkalosis','بيكربونات أكتر (HCO3 ↑)','#2cc5b1'],[180,134,'Metabolic acidosis','بيكربونات أقل (HCO3 ↓)','#e2b865']];
b.forEach(x=>{o+=R(x[0],x[1],170,70,x[4],{o:.9})+T(x[0]+85,x[1]+30,x[2],{s:12,w:800,c:'#0a1322'})+T(x[0]+85,x[1]+52,x[3],{s:10.5,w:700,c:'#0a1322'})});
o+=T(180,224,'ROME: Respiratory = Opposite · Metabolic = Equal',{s:11,w:800,c:'#e2b865'})+T(180,242,'اتجاه الـ pH عكس الـ CO2 في التنفسي، ونفس اتجاه الـ HCO3 في الأيضي',{s:10,c:'#9db0cc'});
return F(360,254,o)};
// Chest x-ray (stylized)
SVG.cxr=()=>{let o=`<rect width="360" height="290" rx="14" fill="#0a0e14"/>`;
o+=`<ellipse cx="128" cy="150" rx="62" ry="98" fill="#2b3340"/><ellipse cx="232" cy="150" rx="62" ry="98" fill="#2b3340"/>`;
for(let i=0;i<7;i++){const y=70+i*26;o+=`<path d="M70 ${y}Q128 ${y+16} 176 ${y+6}" fill="none" stroke="#c9d1dc" stroke-opacity=".28" stroke-width="3"/><path d="M290 ${y}Q232 ${y+16} 184 ${y+6}" fill="none" stroke="#c9d1dc" stroke-opacity=".28" stroke-width="3"/>`}
o+=`<path d="M70 52Q128 70 176 56M290 52Q232 70 184 56" fill="none" stroke="#e1e6ee" stroke-opacity=".55" stroke-width="4"/>`;
o+=`<rect x="172" y="30" width="16" height="230" rx="6" fill="#d3d9e3" opacity=".42"/>`;
o+=`<path d="M184 150Q250 120 246 200Q240 240 190 232Z" fill="#8a94a4" opacity=".5"/>`;
o+=`<rect x="174" y="40" width="12" height="120" fill="#06090d" opacity=".55" rx="5"/>`;
o+=`<path d="M180 20V148" stroke="#5aa9f0" stroke-width="3.5" stroke-linecap="round"/>`+`<path d="M158 30Q168 40 180 140" stroke="#37c88f" stroke-width="2.6" fill="none"/><circle cx="186" cy="118" r="3.4" fill="#37c88f"/>`;
o+=`<path d="M178 30V232" stroke="#38bdf8" stroke-width="2" stroke-dasharray="3 3" opacity=".8"/>`;
o+=`<path d="M172 160l-8 10 8 10" stroke="#e2b865" stroke-width="2" fill="none"/>`;
o+=R(150,3,200,17,'#0a0e14',{o:.85,r:4})+T(250,15,'ETT: الطرف 3-5 سم فوق الـ carina',{s:9.5,w:700,c:'#ff9aa8'});
o+=R(236,104,118,16,'#0a0e14',{o:.85,r:4})+T(295,116,'CVC: الطرف عند SVC',{s:9.5,w:700,c:'#8fe3b8'});
o+=R(226,250,128,16,'#0a0e14',{o:.85,r:4})+T(290,262,'NGT: تحت الحجاب الحاجز',{s:9.5,w:700,c:'#7fd3e8'});
o+=T(30,278,'R',{s:13,w:800,c:'#9db0cc'})+T(330,278,'L',{s:13,w:800,c:'#9db0cc'});
o+=T(180,282,'رسم توضيحي مبسط، مش أشعة حقيقية',{s:9,c:'#6b7a92'});
return o.replace('<rect width="360" height="290"','<svg viewBox="0 0 360 290" style="direction:ltr" xmlns="http://www.w3.org/2000/svg" font-family="Cairo,sans-serif"><rect width="360" height="290"')+'</svg>'};
// Insertion sites
SVG.sites=()=>{let o=TT('أماكن الخطوط المركزية والشريانية');
o+=`<circle cx="120" cy="66" r="22" fill="#2f4a7a"/><rect x="108" y="86" width="24" height="14" fill="#2f4a7a"/><path d="M70 100H170L182 190H158L152 150H88L82 190H58Z" fill="#2f4a7a"/><rect x="92" y="150" width="26" height="86" rx="10" fill="#2f4a7a"/><rect x="122" y="150" width="26" height="86" rx="10" fill="#2f4a7a"/>`;
const p=[[112,92,'#5aa9f0','Internal jugular (IJ)','الوداجي الداخلي',46],[96,106,'#e2b865','Subclavian','تحت الترقوة',74],[104,158,'#38bdf8','Femoral','الفخذي',152],[60,168,'#37c88f','Radial artery','الشريان الكعبري',186]];
p.forEach(x=>{o+=`<circle cx="${x[0]}" cy="${x[1]}" r="6" fill="${x[2]}"><animate attributeName="r" values="5;8;5" dur="2s" repeatCount="indefinite"/></circle>`+L(x[0]+7,x[1],200,x[5]+6,x[2],1,'3 3')+T(204,x[5]+2,x[3],{s:11,w:800,c:x[2],a:'start'})+T(204,x[5]+16,x[4],{s:10,c:'#9db0cc',a:'start'})});
return F(360,250,o)};
// CPR
SVG.cpr=()=>{let o=TT('دورة الإنعاش القلبي الرئوي CPR');
const cx=120,cy=140,r=78,C=2*Math.PI*r,a=30/32;
o+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#5aa9f0" stroke-width="18" stroke-dasharray="${C*a-4} ${C}" transform="rotate(-90 ${cx} ${cy})"/>`;
o+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#38bdf8" stroke-width="18" stroke-dasharray="${C*(1-a)-4} ${C}" stroke-dashoffset="${-C*a}" transform="rotate(-90 ${cx} ${cy})"/>`;
o+=T(cx,cy-4,'30 : 2',{s:26,w:800,c:'#e9eff9'})+T(cx,cy+20,'ضغطات : نفسين',{s:11,c:'#9db0cc'});
o+=R(222,60,122,56,'#15253f',{s:'#5aa9f0'})+T(283,82,'العمق 5-6 سم',{s:12,w:800})+T(283,102,'السرعة 100-120/د',{s:11,c:'#ff9aa8',w:700});
o+=R(222,126,122,46,'#15253f',{s:'#2cc5b1'})+T(283,146,'سيب الصدر يرجع كامل',{s:10.5,w:700})+T(283,162,'قلّل التوقف',{s:10.5,c:'#8fe3b8',w:700});
o+=R(222,182,122,46,'#15253f',{s:'#38bdf8'})+T(283,202,'بدّل المدلك كل دقيقتين',{s:10.5,w:700})+T(283,218,'تقريباً',{s:10,c:'#9db0cc'});
return F(360,248,o)};
})();
