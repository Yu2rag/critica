(function(){
// animated figures placed by keyword
function put(name,en,cap,kws){for(const c of CHAPTERS){const i=c.sections.findIndex(s=>{const h=String(s.h||'').toLowerCase();return kws.some(k=>h.includes(k))&&s.k!=='img'});if(i>=0){c.sections.splice(i,0,{k:'img',src:'svg:'+name,en,cap,ref:'Original animation'});return 1}}return 0}
window.ANIM_PLACED=[
put('ecgSweep','Animated ECG sweep','موجة القلب بتتحرك زي على الشاشة: P ثم QRS ثم T.',['ecg basics','ecg waves','normal ecg','ecg interpretation','p wave'])||put('ecgSweep','Animated ECG sweep','موجة القلب بتتحرك زي على الشاشة: P ثم QRS ثم T.',['ecg']),
put('breathCycle','Animated ventilator breath cycle','الضغط بيطلع في الشهيق وينزل في الزفير.',['breath','ventilator waveform','waveforms','modes']),
put('cprAnim','Animated CPR compressions','الضغطات بسرعة 100-120 في الدقيقة وعمق 5 سم على الأقل.',['cpr','cardiac arrest','bls']),
put('dripAnim','Animated IV drip rate','عدد النقط في الدقيقة بيتحسب من الحجم ومعامل النقط والوقت.',['drip','drop','infusion rate','iv fluid']),
put('handHygiene','Animated hand hygiene steps','خطوات تعقيم الإيد بالترتيب، كل خطوة بتنور لحظتها.',['hand hygiene','hand wash']),
put('allenAnim',"Animated Allen's test",'الشريانين بيتضغطوا، اللون يروح، وبعدين يرجع لما نفك الشريان الزندي.',['allen']),
put('abgSeesaw','Animated ABG compensation','الجسم بيوازن بين الحمض والقاعدة عشان يرجع الـ pH طبيعي.',['compensation','acid-base','acid base']),
put('defibAnim','Animated defibrillation','نقول clear، نبعد الإيدين، وبعدين نصدم.',['defibrillation','shockable']),
put('posAnim','Animated Fowler positions','راس السرير بتترفع تدريجي من نص جلسة لجلسة كاملة.',['fowler','positions'])].filter(Boolean).length;
// auto illustration for every content section without one
let auto=0,k=0;
CHAPTERS.forEach(c=>{const out=[];const S=c.sections;
 for(let i=0;i<S.length;i++){const s=S[i];out.push(s);
  if(['text','points','steps','table','topic','cards','flow'].includes(s.k)&&s.h){
   const nx=S[i+1],pv=S[i-1];
   if((nx&&nx.k==='img')||(pv&&pv.k==='img'&&pv._for!==false&&false))continue;
   if(s.k==='note'||s.k==='terms')continue;
   const nm='auto'+(k++);const txt=[s.p||'',(s.items||[]).join(' '),(s.rows||[]).map(r=>r.join(' ')).join(' ')].join(' ');const seen=new Set();const chips=[];(txt.match(/\b[A-Z][A-Za-z0-9]{1,7}\b|\b\d+(?:\.\d+)?(?:\s?[-–]\s?\d+(?:\.\d+)?)?\s?(?:mmHg|mL|ml|%|cm|mg|mcg|L|min|kg|J|mEq|mmol|h|°)/g)||[]).forEach(m=>{const kk=m.toLowerCase();if(!seen.has(kk)&&!/^(The|And|For|If|In|On|Is|It|To|We|An|Of|Or)$/.test(m)){seen.add(kk);chips.push(m)}});const hc=(typeof HE==='function'?HE(s.h):s.h);const cs0=window.AUTO_CAT(hc);const cs1=cs0==='monitor'?window.AUTO_CAT(hc+' '+chips.join(' ')):cs0;SVG[nm]=()=>SVG.__auto(hc,cs1,chips);
   const ct=cs1;
   if(0)out.push({k:'img',src:'svg:'+nm,en:'Illustration: '+hc,cap:window.AUTO_CAP[ct],ref:'Original drawing',auto:1,_h:s.h,_chips:chips});auto++}}
 c.sections=out});
window.AUTO_COUNT=auto;
})();
