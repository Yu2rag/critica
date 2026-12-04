// v0.9: specific redrawn figures placed by heading keyword, then auto illustrations for every other section
(function(){
function place(src,en,cap,kws,chs){
 for(const c of CHAPTERS){ if(chs&&!chs.includes(c.id))continue;
  const i=c.sections.findIndex(s=>{const h=String(s.h||s.t||s.en||'').toLowerCase();return kws.some(k=>h.includes(k))&&['text','points','steps','table','topic','flow','cards'].includes(s.k)});
  if(i>=0){c.sections.splice(i,0,{k:'img',src:'svg:'+src,en,cap,ref:'Original drawing'});return true}}
 return false}
const P=[
['ironLung','Iron lung','الرئة الحديدية جهاز قديم بيشفط الهوا حوالين الجسم فصدره بيتفتح والهوا يدخل.',['ventilation','ventilator']],
['ventUnit','Ventilator main parts','الشاشة والتحكم، ووصلتين للمريض: شهيق وزفير.',['mechanical ventilator basic','ventilator basic','basic concepts']],
['humidifier','Heated humidifier','الهوا بيعدي على مية دافية عشان يوصل دافي ورطب للمريض.',['humidif']],
['tracheostomy','Tracheostomy tube','أنبوبة بتتحط في فتحة قدام الرقبة مباشرة في القصبة الهوائية.',['tracheostomy']],
['circuit','Ventilator circuit','الدايرة بتوصل الجهاز بالمريض: خط الشهيق وخط الزفير ومصيدة المية.',['ventilator circuit','circuit']],
['foley','Foley catheter','القسطرة البولية فيها بالونة بتتنفخ في المثانة وكيس تجميع تحت مستوى المثانة.',['urinary catheter','foley']],
['suction','Tracheal suction set-up','جهاز الشفط والكانستر والخرطوم والقسطرة الصغيرة، والتقنية معقمة.',['tracheal suction','suction catheter','suctioning']],
['closedSuction','Closed suction system','قسطرة جوه كم بلاستيك متوصل بالدايرة، فمش لازم نفصل المريض عن الجهاز.',['suction']],
['guedel','Guedel airway','مجرى هوائي فمّي بيمنع اللسان إنه يسد الحلق.',['oropharyngeal','guedel']],
['ettFix','ETT position and fixation','طرف الأنبوبة فوق الـ carina بـ 3-5 سم، وبتتثبت بشريط.',['ett fixation','endotracheal tube','proper tube']],
['nebulizer','Nebulizer','الدوا بيتحول لرذاذ بيتنفسه المريض من الماسك.',['nebuliz']],
['pressureStages','Pressure injury stages','4 مراحل من احمرار الجلد لحد ما الجرح يوصل للعضل أو العظم.',['stages of pressure','pressure injury']],
['pressureSites','Pressure injury sites','النقط اللي بتتعرض لضغط أكتر: ورا الراس والكتف والكوع والعصعص والكعب.',['top sites','risk factors for pressure','pressure injury risk']],
['positions','Patient positions','الاستلقاء على الضهر والبطن، Fowler وSims وTrendelenburg.',['patient positions','patient positioning','positioning']],
['painFaces','Pain face scale','وشوش من 0 لـ 10 للمريض الواعي يشاور على اللي حاسس بيه.',['pain scales','pain scale']],
['avpu','AVPU scale','أربع درجات لوعي المريض بسرعة: صاحي، بيرد على الصوت، على الألم، مفيش رد.',['avpu']],
['ipsg','International Patient Safety Goals','6 أهداف دولية لسلامة المريض.',['international patient safety','patient safety goals','ipsg']],
['gcsChart','GCS components','العين 4 والكلام 5 والحركة 6، المجموع من 3 لـ 15.',['glasgow coma scale (gcs)','glasgow coma']],
['rassScale','RASS scale','من +4 هياج لحد -5 غيبوبة، والصفر هادي وصاحي.',['rass: when','richmond']],
['bundles','Care bundles','مجموعة خطوات صغيرة بتتعمل مع بعض عشان تمنع عدوى معينة.',['what are bundles','vap bundle']],
['ahaArrest','Cardiac arrest algorithm','خطوات السكتة القلبية حسب الإيقاع: صدمة أو أدوية مع ضغطات صدر.',['adult cardiac arrest','cardiac arrest algorithm','cpr']],
['blsAlg','BLS steps','أساسيات الإنعاش للكبار خطوة بخطوة.',['bls','basic life support']],
['ahaBrady','Bradycardia algorithm','بطء القلب: لو في أعراض نعطي atropine وبعدها pacing.',['bradycardia']],
['ahaTachy','Tachycardia algorithm','سرعة القلب: غير مستقر يعني cardioversion، ومستقر يعني حسب الـ QRS.',['tachycardia with a pulse','tachycardia algorithm']],
['ahaPost','Post-arrest care','بعد رجوع النبض: تنفس وضغط وحرارة ومتابعة في العناية.',['post-cardiac','post cardiac']],
['capnoWave','Capnograph waveform','موجة ثاني أكسيد الكربون في الزفير، والطبيعي 35-45.',['capnograph']],
['arterialWave','Arterial line waveform','موجة الضغط الشرياني، والموجة المسطحة معناها فيه مشكلة في الخط.',['arterial waveform','arterial line']],
['spo2Probe','Pulse oximeter principle','ضوء أحمر وتحت الأحمر بيتقاس بيهم تشبع الأكسجين.',['pulse oximeter']],
['cvpSetup','CVP set-up','الـ transducer لازم في مستوى الأذين الأيمن ونصفره قبل القياس.',['cvp measurement','central venous pressure','cvp']],
['defibPads','Defibrillator pads','لاصقة تحت الترقوة اليمين والتانية على الجانب الأيسر.',['defibrillat','dc shock','cardioversion']],
['bloodGroup','Blood group compatibility','O سالب يدي الكل وAB موجب ياخد من الكل.',['blood group','blood transfusion']],
['ngtSteps','NGT insertion steps','قيس، دهّن، ادخل واطلب بلع، اتأكد من المكان، وثبّت.',['ngt insertion','nasogastric']],
['cptPercussion','Chest physiotherapy hands','إيد مقعّرة للضرب وإيد مفرودة للاهتزاز.',['chest physiotherapy']],
['isolationSigns','Isolation signs','4 أنواع احتياطات وإيه اللي بتلبسه في كل واحد.',['isolation']],
['codes','Emergency codes','ألوان الأكواد في المستشفى، وبتختلف من مكان لمكان.',['emergency codes']]
];
let n=0,miss=[];P.forEach(p=>{if(place(p[0],p[1],p[2],p[3]))n++;else miss.push(p[0])});window.FIG_PLACED=n;window.FIG_MISS=miss;
})();
