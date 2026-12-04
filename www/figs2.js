// Critica v0.3 extra original figures
(function(){
const F=(w,h,inner)=>`<svg viewBox="0 0 ${w} ${h}" style="direction:ltr" xmlns="http://www.w3.org/2000/svg" font-family="Cairo,sans-serif"><rect width="${w}" height="${h}" rx="14" fill="#0f1c33"/>${inner}</svg>`;
const AR=/[\u0600-\u06FF]/;
const T=(x,y,t,o={})=>{const ar=AR.test(t);let a=o.a||'middle';if(ar&&a==='start')a='end';else if(ar&&a==='end')a='start';return `<text x="${x}" y="${y}" fill="${o.c||'#e9eff9'}" font-size="${o.s||12}" font-weight="${o.w||600}" text-anchor="${a}"${ar?' direction="rtl" style="unicode-bidi:plaintext"':''}>${t}</text>`};
const R=(x,y,w,h,c,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r||8}" fill="${c}" opacity="${o.o||1}"${o.s?` stroke="${o.s}" stroke-width="${o.sw||1.5}"`:''}/>`;
const L=(x1,y1,x2,y2,c,w,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||'#9db0cc'}" stroke-width="${w||1.5}"${d?` stroke-dasharray="${d}"`:''} stroke-linecap="round"/>`;
const P=(d,c,w,f)=>`<path d="${d}" fill="${f||'none'}" stroke="${c||'#e9eff9'}" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round"/>`;
const TT=(t)=>T(180,22,t,{s:14,w:800,c:'#e2b865'});
// Shock types
SVG.shock=()=>{let o=TT('Types of shock');
const b=[['Hypovolaemic','نقص حجم','نزيف، جفاف','#5aa9f0'],['Cardiogenic','قلبي','القلب لا يضخ','#e2b865'],['Distributive','توزيعي','إنتان، حساسية','#2cc5b1'],['Obstructive','انسدادي','جلطة، استرواح','#38bdf8']];
b.forEach((x,i)=>{const cx=(i%2)*170+20,cy=36+Math.floor(i/2)*110;o+=R(cx,cy,150,98,'#15253f',{s:x[3]})+T(cx+75,cy+22,x[0],{s:13,w:800,c:x[3]})+T(cx+75,cy+42,x[1],{s:12,c:'#e9eff9'})+T(cx+75,cy+62,x[2],{s:11,c:'#9db0cc'})});
const sy=[`M40 90 q10 -20 20 0 t20 0`];
return F(360,258,o)};
// ECG strips
SVG.strips=()=>{let o=TT('Rhythm strips (schematic)');
const row=(y,label,d,c)=>R(14,y,332,52,'#0b1527',{s:'#1d3150',r:6})+T(20,y+13,label,{s:10,a:'start',c:'#9db0cc'})+P(d,c,1.8);
const sin=(y,gap)=>{let d=`M20 ${y}`;for(let x=20;x<340;x+=gap){d+=` h${gap/2-12} l3 -3 l3 3 h4 l3 5 l4 -26 l4 31 l3 -10 h6 q6 -9 12 0`;}return d};
o+=row(34,'Sinus rhythm',sin(70,64),'#37c88f');
o+=row(90,'Atrial fibrillation (irregular)','M20 126 l10 -4 l8 6 l6 -22 l8 26 l22 -3 l8 -2 l5 -25 l7 28 l25 1 l6 -18 l8 18 l30 0 l6 -24 l6 26 l40 0 l8 -22 l8 24 l40 0 H340','#e2b865');
o+=row(146,'Ventricular fibrillation','M20 182 l8 -10 l6 18 l8 -22 l6 24 l8 -16 l6 14 l8 -24 l8 26 l6 -12 l8 10 l8 -20 l6 18 l8 -10 l8 16 l6 -22 l8 20 l6 -8 l8 6 l8 -18 l6 16 l8 -14 l8 12 l8 -8 l6 6 l8 -4 l8 4 H340','#5aa9f0');
o+=row(202,'Asystole','M20 238 h100 q6 -2 12 0 h40 q10 2 20 0 h60 q8 -2 16 0 h86','#7fd3e8');
return F(360,262,o)};
// ABG
SVG.abg2=()=>{let o=TT('ABG: خطوات القراءة');
const st=[['1','pH','حمضي أقل من 7.35، قلوي أكثر من 7.45','#5aa9f0'],['2','PaCO2','الجانب التنفسي','#e2b865'],['3','HCO3','الجانب الأيضي','#2cc5b1'],['4','مين فسّر الـ pH؟','ROME للربط','#38bdf8'],['5','تعويض؟','pH رجع ولا لأ','#a78bfa'],['6','PaO2 مع FiO2','الأكسجة','#fb923c']];
st.forEach((x,i)=>{const y=34+i*42;o+=R(18,y,324,36,'#15253f',{s:x[3]})+`<circle cx="40" cy="${y+18}" r="12" fill="${x[3]}"/>`+T(40,y+23,x[0],{s:13,w:800,c:'#0a1322'})+T(66,y+16,x[1],{s:12,w:800,a:'start'})+T(66,y+30,x[2],{s:10.5,c:'#9db0cc',a:'start'})});
return F(360,292,o)};
// Pressure injury
SVG.pi=()=>{let o=TT('Pressure injury stages');
const s=[['1','احمرار ثابت','#7cc0f5'],['2','فقد جزئي','#5aa9f0'],['3','فقد كامل','#d94b64'],['4','عضل أو عظم','#8f1d36']];
s.forEach((x,i)=>{const cx=24+i*84;o+=R(cx,40,72,96,'#e9c9b0',{r:10,o:.95})+`<ellipse cx="${cx+36}" cy="88" rx="${12+i*5}" ry="${10+i*5}" fill="${x[2]}"/>`+(i>=2?`<ellipse cx="${cx+36}" cy="88" rx="${6+i*2}" ry="${5+i*2}" fill="#5c1020"/>`:'')+(i==3?`<ellipse cx="${cx+36}" cy="88" rx="6" ry="5" fill="#f3e9d8"/>`:'')+T(cx+36,34,'Stage '+x[0],{s:11,w:800,c:'#e2b865'})+T(cx+36,156,x[1],{s:11,c:'#e9eff9'})});
o+=T(180,184,'ابدأ الوقاية من أول علامة: غيّر الوضعية وافحص الجلد',{s:11,c:'#9db0cc'});
return F(360,200,o)};
// Hand hygiene
SVG.hh=()=>{let o=TT('5 Moments of hand hygiene');
const m=[['1','قبل لمس المريض'],['2','قبل إجراء نظيف'],['3','بعد سوائل الجسم'],['4','بعد لمس المريض'],['5','بعد لمس محيطه']];
m.forEach((x,i)=>{const y=34+i*38;o+=R(18,y,324,32,'#15253f',{s:'#2cc5b1'})+`<circle cx="40" cy="${y+16}" r="11" fill="#2cc5b1"/>`+T(40,y+21,x[0],{s:12,w:800,c:'#0a1322'})+T(330,y+21,x[1],{s:13,w:700,a:'end'})});
return F(360,232,o)};
// Vent waveform
SVG.vwave=()=>{let o=TT('Ventilator pressure curve (schematic)');
o+=L(30,40,30,190,'#9db0cc',1)+L(30,190,340,190,'#9db0cc',1);
o+=P('M30 180 L60 180 Q70 60 120 62 L150 80 L190 80 Q200 180 215 180 L240 180 Q250 60 300 62 L330 80','#2cc5b1',2.4);
o+=L(60,62,330,62,'#5aa9f0',1,'4 3')+T(40,58,'Peak',{s:10,c:'#5aa9f0',a:'start'});
o+=L(150,80,330,80,'#e2b865',1,'4 3')+T(40,88,'Plateau',{s:10,c:'#e2b865',a:'start'});
o+=L(30,180,330,180,'#38bdf8',1,'2 4')+T(40,174,'PEEP',{s:10,c:'#38bdf8',a:'start'});
o+=T(180,210,'Peak يرتفع مع الانسداد، والـ Plateau يرتفع مع تصلب الرئة',{s:10.5,c:'#9db0cc'});
return F(360,222,o)};
// Hs and Ts
SVG.hts=()=>{let o=TT('Reversible causes: Hs and Ts');
const h=['Hypoxia','Hypovolaemia','H+ (acidosis)','K+ imbalance','Hypothermia'],t=['Tension PTX','Tamponade','Toxins','Thrombosis'];
o+=T(100,46,'Hs',{s:14,w:800,c:'#5aa9f0'})+T(260,46,'Ts',{s:14,w:800,c:'#2cc5b1'});
h.forEach((x,i)=>{o+=R(20,56+i*34,160,28,'#15253f',{s:'#5aa9f0'})+T(100,75+i*34,x,{s:12,w:700})});
t.forEach((x,i)=>{o+=R(190,56+i*34,150,28,'#15253f',{s:'#2cc5b1'})+T(265,75+i*34,x,{s:12,w:700})});
return F(360,236,o)};
// Cannula sizes
SVG.cann=()=>{let o=TT('Cannula gauge colours');
const c=[['14G','#f59e0b'],['16G','#9ca3af'],['18G','#22c55e'],['20G','#f472b6'],['22G','#38bdf8']];
c.forEach((x,i)=>{const y=40+i*34;o+=R(40,y,80+ (4-i)*4,16,x[1],{r:5})+L(40+80+(4-i)*4,y+8,300,y+8,'#9db0cc',2*(5-i)/2+.5)+T(30,y+13,x[0],{s:12,w:800,a:'end'})});
o+=T(180,224,'رقم أقل = قطر أكبر = تدفق أعلى',{s:11,c:'#9db0cc'});
return F(360,236,o)};
// compression quality
SVG.cpr2=()=>{let o=TT('High-quality compressions');
const k=[['العمق','5 إلى 6 سم','#5aa9f0'],['السرعة','100 إلى 120 / د','#e2b865'],['الارتداد','كامل','#2cc5b1'],['الانقطاع','أقل ما يمكن','#38bdf8'],['التبديل','كل دقيقتين','#a78bfa']];
k.forEach((x,i)=>{const y=34+i*38;o+=R(18,y,324,32,'#15253f',{s:x[2]})+T(330,y+21,x[0],{s:13,w:800,a:'end'})+T(30,y+21,x[1],{s:13,w:800,c:x[2],a:'start'})});
return F(360,232,o)};
})();
