// Critica v0.5 original figures for labs / misc / procedures
(function(){
const F=(w,h,inner)=>`<svg viewBox="0 0 ${w} ${h}" style="direction:ltr" xmlns="http://www.w3.org/2000/svg" font-family="Cairo,sans-serif"><rect width="${w}" height="${h}" rx="14" fill="#0f1c33"/>${inner}</svg>`;
const AR=/[\u0600-\u06FF]/;
const T=(x,y,t,o={})=>{const ar=AR.test(t);let a=o.a||'middle';if(ar&&a==='start')a='end';else if(ar&&a==='end')a='start';return `<text x="${x}" y="${y}" fill="${o.c||'#e9eff9'}" font-size="${o.s||12}" font-weight="${o.w||600}" text-anchor="${a}"${ar?' direction="rtl" style="unicode-bidi:plaintext"':''}>${t}</text>`};
const R=(x,y,w,h,c,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r===undefined?8:o.r}" fill="${c}" opacity="${o.o||1}"${o.s?` stroke="${o.s}" stroke-width="${o.sw||1.5}"`:''}/>`;
const L=(x1,y1,x2,y2,c,w,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||'#9db0cc'}" stroke-width="${w||1.5}"${d?` stroke-dasharray="${d}"`:''} stroke-linecap="round"/>`;
const P=(d,c,w,f)=>`<path d="${d}" fill="${f||'none'}" stroke="${c||'#e9eff9'}" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round"/>`;
const C=(x,y,r,f,s)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s?` stroke="${s}" stroke-width="2"`:''}/>`;
const TT=(t)=>T(180,22,t,{s:14,w:800,c:'#e2b865'});
const EL=(x,y,rx,ry,f,o)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" opacity="${o||1}"/>`;
const bag=(x,y,w,h,lab,l1,l2,o)=>{o=o||{};let s=`<path d="M${x+6} ${y+8} Q${x+w/2} ${y} ${x+w-6} ${y+8} L${x+w} ${y+h-12} Q${x+w} ${y+h} ${x+w-10} ${y+h} L${x+10} ${y+h} Q${x} ${y+h} ${x} ${y+h-12}Z" fill="#dbe9f7" fill-opacity=".22" stroke="#b8c6dc" stroke-width="1.4"/>`;
s+=`<path d="M${x+4} ${y+h*.42} L${x+w-4} ${y+h*.42} L${x+w-4} ${y+h-6} Q${x+w-4} ${y+h-3} ${x+w-10} ${y+h-3} L${x+10} ${y+h-3} Q${x+4} ${y+h-3} ${x+4} ${y+h-12}Z" fill="${o.liq||'#9fc5ee'}" opacity=".35"/>`;
s+=R(x+w/2-7,y-6,14,8,'#8793a8',{r:3})+C(x+w/2,y+3,2.6,'#0f1c33')+R(x+w/2-6,y+h-1,12,10,lab,{r:2});
s+=R(x+5,y+h*.28,w-10,h*.34,'#f3f6fb',{r:3})+R(x+5,y+h*.28,w-10,7,lab,{r:2});
s+=T(x+w/2,y+h*.28+20,l1,{s:o.s1||9,w:800,c:'#1b2740'})+(l2?T(x+w/2,y+h*.28+32,l2,{s:8,w:700,c:'#46526a'}):'');return s};
const cap=(x,y,t,c)=>T(x,y,t,{s:9,w:800,c:c||'#e9eff9'});
const sub=(x,y,t)=>T(x,y,t,{s:8.5,w:500,c:'#9db0cc'});
SVG.bRinger=()=>{let o=TT('Three Ringer solutions');[['#fb923c','Ringer\'s Injection','Orange label'],['#ef4444','Ringer Lactate','Red label'],['#3b82f6','Ringer Acetate','Blue label']].forEach((b,i)=>{const x=24+i*112;o+=bag(x,46,84,120,b[0],'RINGER','solution')+cap(x+42,186,b[1],b[0])+sub(x+42,200,b[2])});return F(360,214,o)};
SVG.bSaline=()=>{let o=TT('Three saline solutions');[['#a5b4fc','Hypotonic','half saline  0.45 %'],['#facc15','Isotonic','normal saline  0.9 %'],['#fbbf24','Hypertonic','triple saline  3 %']].forEach((b,i)=>{const x=24+i*112;o+=R(x,34,84,18,'#2f9e6e',{r:4})+T(x+42,47,b[1],{s:9.5,w:800,c:'#fff'})+bag(x,58,84,112,b[0],'NaCl',['0.45%','0.9%','3%'][i])+R(x,180,84,18,'#8a7cd6',{r:4})+T(x+42,192,b[2],{s:8,w:800,c:'#fff'})});return F(360,210,o)};
SVG.bGlucose=()=>{let o=TT('Three glucose solutions');[['#34d399','5 %','500 mL = 25 g','85 kcal (as printed)',84,120,'#f9c9d6'],['#34d399','10 %','500 mL = 50 g','170 kcal (as printed)',84,120,'#cfe9f7'],['#2dd4bf','25 %','500 mL = 125 g','425 kcal (as printed)',66,100,'#bfeedd']].forEach((b,i)=>{const x=24+i*112,w=b[4],h=b[5];o+=bag(x+(84-w)/2,44+(120-h),w,h,b[0],'GLUCOSE',b[1],{liq:b[6]})+cap(x+42,182,'Glucose '+b[1],'#e2b865')+sub(x+42,196,b[2])+sub(x+42,208,b[3])});return F(360,220,o)};
const NB=(arr,cols,title,H)=>{let o=TT(title);arr.forEach((b,i)=>{const c=i%cols,r=Math.floor(i/cols),W=Math.floor(340/cols),x=10+c*W+(W-62)/2,y=40+r*H;o+=bag(x,y,62,86,b[1],b[0].split(' ')[0],b[2]||'',{s1:8.5})+cap(x+31,y+104,b[0],b[1])+(b[3]?sub(x+31,y+116,b[3]):'')});return F(360,40+Math.ceil(arr.length/cols)*H+6,o)};
SVG.bNut1=()=>NB([['Voluven','#38bdf8','6% HES','130/0.4 in 0.9% NaCl'],['Mannitol','#f472b6','10 / 20 %','osmotic diuretic'],['Pk Merz','#a78bfa','Amantadine','200 mg / 500 mL'],['Kidmin','#fb923c','7.2 % AA','for renal failure']],4,'Volume expander, mannitol and amino acids (1)',130);
SVG.bNut2=()=>NB([['Aminoleban','#ec4899','8 % AA','hepatic encephalopathy'],['Amiparen','#ef4444','10 % AA','BCAA rich'],['Panamin G','#f59e0b','27 g/L AA','50 g/L sorbitol']],3,'Amino acid solutions (2)',130);
SVG.bNut3=()=>{let o=TT('Dipeptiven, Smoflipid and Fresubin');
o+=R(40,56,40,70,'#e8eef8',{r:8,o:.2,s:'#b8c6dc'})+R(46,46,28,14,'#c9a24a',{r:3})+R(46,84,28,26,'#f3f6fb',{r:2})+cap(60,142,'Dipeptiven','#e2b865')+sub(60,156,'glass vial, 100 mL')+sub(60,168,'glutamine + alanine');
o+=R(150,40,56,104,'#f6ecd6',{r:12,s:'#b8c6dc'})+R(158,30,40,14,'#9ca3af',{r:3})+R(156,76,44,30,'#c084fc',{r:3})+cap(178,160,'Smoflipid 20 %','#e2b865')+sub(178,174,'soya, MCT, olive, fish oil');
o+=`<path d="M274 60 L330 50 L336 130 L280 140Z" fill="#b8a48a" stroke="#d9c7a8"/>`+R(296,40,18,14,'#6b7280',{r:3})+cap(305,160,'Fresubin','#e2b865')+sub(305,174,'via Ryle (NG) tube, not IV');return F(360,190,o)};
// IV sets
const setX=(x,y,o)=>{o=o||{};let s='';const c=o.tube||'#bcd0ea';
s+=R(x-5,y,10,26,o.spike||'#f5c542',{r:3});if(o.vent)s+=R(x+3,y+4,7,10,'#1b2740',{r:2});
if(o.wide)s+=R(x-14,y+28,28,40,'#f1f5f9',{r:6,o:.35,s:'#b8c6dc'});else s+=R(x-9,y+28,18,36,'#f1f5f9',{r:6,o:.3,s:'#b8c6dc'});
s+=P(`M${x} ${y+64} V${y+84}`,c,2);
if(o.dial)s+=C(x,y+92,9,'#d1d5db','#6b7280')+L(x,y+92,x+5,y+88,'#374151',1.5);else if(o.y)s+=P(`M${x} ${y+76} L${x+16} ${y+66}`,c,2)+R(x+13,y+60,6,8,'#9ca3af',{r:2});else s+=R(x-6,y+80,12,14,o.clamp||'#3b82f6',{r:3});
if(o.filter)s+=EL(x,y+108,8,12,'#fda4af',.9);if(o.burette){}
s+=P(`M${x} ${y+(o.dial?101:94)} V${y+(o.filter?96:110)} ${o.filter?'':''}`,c,2)+P(`M${x} ${y+(o.filter?120:100)} V${y+130}`,c,2)+R(x-4,y+130,8,10,'#fb923c',{r:2});return s};
const SETP=(items,cols,title)=>{let o=TT(title);const W=340/cols,H=150;items.forEach((it,i)=>{const c=i%cols,r=Math.floor(i/cols),L0=10+c*W,y=36+r*H,tx=L0+(it.fn?52:40);
o+=(it.fn?it.fn(L0+28,y):setX(L0+20,y,it.o))+T(tx,y+14,it.name,{s:9,w:800,c:'#e2b865',a:'start'})+(it.l1?T(tx,y+30,it.l1,{s:8,c:'#e9eff9',a:'start'}):'')+(it.l2?T(tx,y+43,it.l2,{s:8,c:'#9db0cc',a:'start'}):'')+(it.l3?T(tx,y+56,it.l3,{s:8,c:'#9db0cc',a:'start'}):'')+R(tx-2,y+66,112,16,'#3b2f5c',{r:4})+T(tx+54,y+78,it.d,{s:8,w:800,c:'#fde68a'})});
return F(360,36+Math.ceil(items.length/cols)*H+4,o)};
SVG.sets1=()=>SETP([{name:'(1) Polyfusion',l1:'with air vent',l2:'rigid glass bottles',l3:'closed system',o:{vent:1},d:'20 drops = 1 mL'},{name:'(1) Polyfusion',l1:'without air vent',l2:'soft plastic bags',l3:'',o:{},d:'20 drops = 1 mL'},{name:'(2) Microfusion',l1:'micro drip',l2:'for paediatrics',o:{clamp:'#3b82f6'},d:'60 drops = 1 mL'},{name:'(3) Polytrol',l1:'flow regulator',l2:'dial flow shows the rate',o:{dial:1},d:'20 drops = 1 mL'}],2,'IV administration sets (1 to 3)');
SVG.sets2=()=>SETP([{name:'(4) Novofusion',l1:'with / without air vent',l2:'Y injection port for',l3:'multiple injections',o:{y:1,spike:'#fb7185'},d:'20 drops = 1 mL'},{name:'(5) Oncofusion',l1:'0.2 micron filter',l2:'stops particles, air,',l3:'bacteria and fungi',o:{filter:1,spike:'#fb7185'},d:'20 drops = 1 mL'},{name:'(6) Polytrol-micro',l1:'micro drip + flow regulator',l2:'for paediatrics',o:{dial:1},d:'60 drops = 1 mL'},{name:'(7) Photofusion',l1:'amber tube blocks UV light',l2:'for photosensitive drugs',l3:'(e.g. anti-cancer)',o:{tube:'#d9822b',spike:'#d9822b'},d:'20 drops = 1 mL'}],2,'IV administration sets (4 to 7)');
SVG.sets3=()=>SETP([{name:'(8) Blood transfusion set',l1:'200 micron filter in the',l2:'drip chamber catches clots',o:{wide:1,spike:'#f5c542'},d:'10 drops = 1 mL'},{name:'(9) Burette set / Soluset',l1:'100 or 150 mL chamber',l2:'line 50 to 100 cm',l3:'injection port, micro drip',fn:(x,y)=>R(x-24,y+2,18,70,'#f1f5f9',{r:6,o:.3,s:'#b8c6dc'})+R(x-22,y+40,14,30,'#9fc5ee',{r:3,o:.5})+L(x-22,y+20,x-14,y+20,'#9db0cc',1)+L(x-22,y+32,x-14,y+32,'#9db0cc',1)+L(x-22,y+44,x-14,y+44,'#9db0cc',1)+R(x-18,y+72,10,10,'#3b82f6',{r:2})+P('M'+(x-13)+' '+(y+82)+' V'+(y+130),'#bcd0ea',2),d:'60 drops = 1 mL'}],2,'IV administration sets (8 and 9)');
SVG.elast=()=>{let o=TT('Elastomeric infusion pump (PCA pump)');
o+=EL(70,100,34,50,'#f1f5f9',.85)+EL(70,100,34,50,'none')+`<ellipse cx="70" cy="100" rx="34" ry="50" fill="none" stroke="#b8c6dc" stroke-width="2"/>`+R(60,48,20,10,'#a78bfa',{r:3})+T(70,104,'balloon',{s:9,c:'#1b2740',w:700})+T(70,116,'100 to 300 mL',{s:8,c:'#1b2740'})+P('M70 150 Q90 170 130 160 L170 160','#bcd0ea',2.5)+R(128,152,18,16,'#d1d5db',{r:3})+C(190,160,10,'#ef4444')+T(190,185,'bolus button',{s:8,c:'#9db0cc'});
[['Fill by syringe through the valve',50],['Balloon recoils and pushes the drug',72],['Flow restrictor: steady 5 mL/hr',94],['Button gives a 5 mL bolus (varies by maker)',116],['Used for: chemo, pain, chelation, sedation',138]].forEach(x=>o+=T(150,x[1]+12,'- '+x[0],{s:8.5,a:'start'}));return F(360,200,o)};
SVG.pumps=()=>{let o=TT('Infusion pump and syringe pump');
o+=R(40,40,100,120,'#e2e8f0',{r:8})+R(52,50,76,22,'#86efac',{r:3})+R(54,82,72,26,'#111827',{r:3})+T(90,102,'80',{s:20,w:800,c:'#ef4444'})+[0,1,2,3].map(i=>C(58+i*18,130,5,i%2?'#fb923c':'#34d399')).join('')+L(90,160,90,190,'#9db0cc',3)+cap(90,206,'Infusion pump','#e2b865')+sub(90,220,'connects to fluid bags');
o+=R(200,60,120,60,'#e2e8f0',{r:8})+R(208,40,104,14,'#f1f5f9',{r:4,s:'#9db0cc'})+R(212,70,50,22,'#111827',{r:3})+T(237,86,'0.1',{s:12,w:800,c:'#34d399'})+C(284,104,5,'#60a5fa')+C(300,104,5,'#9ca3af')+cap(260,144,'Syringe pump','#e2b865')+sub(260,158,'connects to a syringe');
o+=T(180,246,'Same use: exact rate by pressure, e.g. 0.1 mL/hr, repeated boluses (PCA)',{s:8.5,c:'#9db0cc'});return F(360,256,o)};
SVG.cannulas=()=>{let o=TT('Peripheral venous cannulas');const r=[['#fb923c','Orange','14 G',45,'45 mm',305,'Adult'],['#9ca3af','Grey','16 G',45,'45 mm',220,'Adult'],['#34d399','Green','18 G',45,'45 / 32 mm',105,'Adult'],['#f9a8d4','Pink','20 G',32,'32 mm',65,'Adult'],['#60a5fa','Blue','22 G',25,'25 mm',36,'Adult'],['#facc15','Yellow','24 G',19,'19 mm',23,'Pediatric'],['#a78bfa','Violet','26 G',19,'19 mm',17,'Pediatric']];
o+=T(14,40,'Cannula',{s:8.5,c:'#9db0cc',a:'start'})+T(112,40,'Colour',{s:8.5,c:'#9db0cc',a:'start'})+T(160,40,'Size',{s:8.5,c:'#9db0cc',a:'start'})+T(198,40,'Length',{s:8.5,c:'#9db0cc',a:'start'})+T(256,40,'Flow (mL/min)',{s:8.5,c:'#9db0cc',a:'start'});
r.forEach((x,i)=>{const y=48+i*38;const L=x[3]*1.35;o+=R(8,y,344,34,'#15253f',{r:6})+R(14,y+13,L,8,x[0],{r:4})+R(14+L,y+9,12,16,x[0],{r:3,o:.85})+R(14+L+12,y+12,5,10,'#8793a8',{r:2})
+T(112,y+21,x[1],{s:10,w:700,a:'start',c:x[0]})+T(160,y+21,x[2],{s:11,w:800,a:'start'})+T(198,y+16,x[4],{s:9,a:'start'})+T(198,y+28,x[6],{s:8,a:'start',c:i>4?'#facc15':'#fb923c'})
+R(256,y+8,Math.max(4,x[5]/305*86),8,x[0],{r:3})+T(256,y+29,x[5]+' mL/min',{s:9,w:700,a:'start'})});
return F(360,352,o+T(180,332,'Bigger G number = smaller cannula = slower flow',{s:9.5,c:'#e2b865'})+T(180,346,'Length and flow differ a little between makers',{s:8.5,c:'#9db0cc'}))};
SVG.bodyWater=()=>{let o=TT('Where body water sits');
o+=R(20,40,320,36,'#15253f',{r:8})+R(20,40,320*.6,36,'#2563eb',{r:8})+T(110,63,'Total body water 60 %',{s:10.5,w:800})+T(270,63,'solids 40 %',{s:10,c:'#9db0cc'});
o+=T(180,92,'Adult woman about 55 % (more fat). Children about 75 %.',{s:9,c:'#e2b865'});
o+=R(20,106,150,46,'#0ea5e9',{r:8})+T(95,126,'Intracellular',{s:11,w:800})+T(95,142,'inside the cells',{s:9});
o+=R(180,106,160,46,'#14b8a6',{r:8})+T(260,126,'Extracellular',{s:11,w:800})+T(260,142,'outside the cells',{s:9});
o+=P('M260 152 V166','#9db0cc',1.5)+R(180,168,76,44,'#6366f1',{r:8})+T(218,186,'Intravascular',{s:9.5,w:800})+T(218,200,'(plasma)',{s:8.5})+R(264,168,76,44,'#8b5cf6',{r:8})+T(302,186,'Interstitial',{s:9.5,w:800})+T(302,200,'between cells',{s:8.5});
return F(360,228,o)};
SVG.hypov=()=>{let o=R(60,30,10,150,'#8b5a2b',{r:3})+R(70,36,200,86,'#c58a4a',{r:6})+R(80,46,180,66,'#f8fafc',{r:5})+C(78,48,3,'#0f1c33');
o+=T(170,62,'Hypovolemia means:',{s:10,w:800,c:'#1b2740'})+T(170,78,'BP down   HR up',{s:10,c:'#1b2740',w:700})+T(170,94,'Urine output down   CVP down',{s:10,c:'#1b2740',w:700});
return F(360,196,TT('Hypovolemia: the four signs')+o)};
SVG.drop=()=>{let o=TT('Drop factor: drops per mL');[['Ordinary set','20 drops = 1 mL','#3b82f6'],['Blood set','10 drops = 1 mL','#ef4444'],['Micro set (Soluset)','60 drops = 1 mL','#34d399']].forEach((x,i)=>{const cx=60+i*120;o+=R(cx-36,44,72,86,'#15253f',{r:10,s:x[2],sw:1.5});for(let k=0;k<[2,1,3][i];k++)o+=`<path d="M${cx-10+k*10} 70 q4 8 0 12 q-4 -4 0 -12Z" fill="${x[2]}"/>`;o+=T(cx,106,x[1],{s:8.5,w:800})+T(cx,146,x[0],{s:9,w:700,c:'#e2b865'})});
return F(360,164,o)};
})();
