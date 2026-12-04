ext('fluids',{
s:[
['tb','Crystalloid Solutions in Detail',['Solution','Composition idea','Typical use','Watch for'],[
['Normal saline 0.9%','Na 154، Cl 154','تعويض الحجم، تخفيف الأدوية','حموضة الكلور مع الكميات الكبيرة'],
['Ringer lactate (LR)','أملاح قريبة من البلازما + لاكتات','تعويض السوائل والجراحة','لا يتخلط مع بعض الأدوية، حذر مع البوتاسيوم العالي'],
['Ringer (acetate/balanced)','محلول متوازن','بدائل متوازنة حسب الوحدة','نفس حذر الأملاح'],
['Dextrose 5% (D5W)','سكر 5%','مصدر مية حرة، علاج السكر الواطي بتركيز أعلى','يوطي الصوديوم'],
['Dextrose-saline combos','سكر + ملح','صيانة','تقييم الأملاح']
]],
['tb','Colloids, Mannitol and Nutrition Solutions',['Solution','What it is','Idea','Watch for'],[
['Voluven (HES)','نشا هيدروكسي إيثيل','محلول غرواني بيفضل في الأوعية','قيود حديثة بسبب الكلى والنزيف، يستخدم بأمر وحذر شديد'],
['Albumin','بروتين من البلازما','يرفع الضغط الغرواني','تكلفة وحذر مع القلب'],
['Mannitol','مدر أسموزي','يقلل الضغط داخل الجمجمة وبيدر','تابع الصوديوم والبول والأسموزية، وقد يرجع الضغط'],
['Amino acid solution','أحماض أمينية','بروتين للتغذية الوريدية','تكوين المحلول بيتحدد بالصيدلية'],
['Lipid emulsion','دهون وريدية','سعرات عالية وأحماض دهنية','ممنوع تتخلط عشوائي، وتابع الدهون والكبد'],
['Blood and products','دم وبلازما وصفائح','حسب النقص','فحص هوية وتفاعلات']
]],
['t','IV Sets and Giving Devices','الأطقم أنواع: طقم عادي بقطرة 20 قطرة في المل تقريباً للمحاليل، وطقم دقيق (60 قطرة/مل) للأطفال والأدوية الدقيقة، وطقم دم بفلتر. مضخة التسريب أدق من الجاذبية في العناية. اكتب تاريخ فتح الطقم وغيّره حسب سياسة الوحدة.'],
['tb','Drop Rate and Pump Rate',['Item','Rule','Example idea'],[
['Drops per minute','(الحجم mL × معامل القطرة) ÷ الدقايق','معامل 20 قطرة/mL شائع'],
['mL per hour','الحجم ÷ الساعات','1000 mL على 8 ساعات = 125 mL/h'],
['Set change','حسب سياسة الوحدة','سجل التاريخ على الطقم'],
['Air in line','افصل وأخرج الهوا','خطر لو دخل الدورة الشريانية']
]],
['o','Priming and Starting an IV Set',['راجع المحلول واسمه وصلاحيته والمريض','اغسل الإيدين وعلق الكيس','افتح الطقم وأغلق المنظم','اخرق الكيس بتعقيم وامل غرفة التنقيط للنص','افتح المنظم واملأ الطقم من غير فقاعات','وصّل بالمريض بعد تطهير المدخل وظبط المعدل وسجل']],
['n','في المضخة: اكتب اسم المحلول على الخط من أول المدخل لآخره، عشان لما يتلخبط خط تعرف تتبع.'],
['terms','Key Fluid Terms']
],
terms:[
['Crystalloid','محلول بلوري','أملاح ومية تتوزع بين الأوعية والأنسجة.'],
['Colloid','محلول غرواني','جزيئات كبيرة بتفضل أطول في الأوعية.'],
['Mannitol','مانيتول','مدر أسموزي لضغط الجمجمة.'],
['Drop factor','معامل القطرة','عدد القطرات في المل.']
],
qa:[
['m','Which fluid is an osmotic diuretic used for raised intracranial pressure?',['Mannitol','Ringer lactate','Dextrose 5%','Albumin'],0,'بيسحب المية من المخ.'],
['m','1000 mL over 8 hours is about:',['125 mL/h','80 mL/h','250 mL/h','100 mL/h'],0,'1000 ÷ 8.'],
['m','Colloids such as albumin mainly:',['Stay longer in the vessels','Leave the vessels immediately','Lower sodium','Treat infection'],0,'جزيئات كبيرة.'],
['t','Lipid emulsions can be mixed freely with any drug.',false,'التوافق لازم يتأكد.']
]});
ext('drugs',{
s:[
['tb','Antibiotic Classes (Overview, No Doses)',['Class','Examples','Key safety point'],[
['Penicillins','Ampicillin، Piperacillin-tazobactam','تأكد من حساسية البنسلين'],
['Cephalosporins','Ceftriaxone، Cefepime','حساسية متقاطعة ممكنة'],
['Carbapenems','Meropenem','للعدوى الشديدة المقاومة، حذر مع التشنجات'],
['Aminoglycosides','Gentamicin، Amikacin','سمية كلى وسمع، متابعة مستوى الدواء'],
['Glycopeptides','Vancomycin','سمية كلى، تسريب بطيء، متابعة مستوى'],
['Fluoroquinolones','Ciprofloxacin، Levofloxacin','تتر وتر وعصب، تأثير على النظم'],
['Macrolides','Azithromycin','تأثير على فترة QT'],
['Antifungals','Fluconazole، Amphotericin','تفاعلات دوائية وسمية الكلى']
]],
['t','Culture First, Then Treat','قبل أول جرعة مضاد حيوي في الإنتان اسحب الزراعات (دم وبول وبلغم) من غير ما تأخر العلاج، عشان النتايج بتساعد الفريق يختار الدواء الصح. سجّل الوقت بدقة، وراقب الحساسية وتفاعلات الجلد والإسهال، وراجع الحاجة للدواء يومياً (Antibiotic stewardship).'],
['tb','Emergency Drugs on a Crash Cart (Names Only)',['Drug','Idea'],[
['Adrenaline (epinephrine)','يدعم الدورة في توقف القلب والحساسية الشديدة'],
['Amiodarone','مضاد لاضطراب النظم'],
['Atropine','لبطء القلب في حالات محددة'],
['Calcium','لبوتاسيوم عالي أو فشل قلب محدد'],
['Sodium bicarbonate','حسب حالات محددة'],
['Dextrose 50%','لنزول السكر الشديد'],
['Naloxone','عكس الأفيونات'],
['Lidocaine','بديل مضاد نظم في حالات معينة']
]],
['n','الجرعات والإعطاء بيحددها بروتوكول المستشفى (مثل ACLS) والأمر المباشر. التطبيق ده بيشرح الفكرة والمراقبة بس.'],
['tb','Narcotics and Controlled Drugs',['Topic','Rule'],[
['Storage','خزنة مقفولة بسجل'],
['Count','عد مع زميل عند التسليم والاستلام'],
['Waste','شاهد ثاني على أي كمية بتتهدر'],
['Documentation','الاسم والوقت والجرعة والمتبقي'],
['Monitoring','تنفس ووعي وألم قبل وبعد']
]],
['t','Syringe Labels and Preparation','كل سرنجة بتتحضر لازم تتكتب: اسم الدواء، التركيز، الوقت، واسمك، وبتقرا مع الأمبول مرتين. في الأنظمة اللي بتستخدم ألوان معيارية لفئات الدواء، الألوان بتساعد لكن مش بديل عن قراءة الاسم. متحضرش أكتر من دواء في نفس الوقت من غير تسميتهم، ومتسيبش سرنجة من غير ملصق.'],
['tb','Routes of Administration',['Route','Onset idea','Key point'],[
['IV','الأسرع','الأكثر خطورة، راقب الرد'],
['IM','متوسط','عضل كبير، تجنب لو نزف'],
['SC','أبطأ','إنسولين وهيبارين'],
['PO','أبطأ','مريض بيبلع ومعدة شغالة'],
['NG','عبر الأنبوبة','تأكد من الموضع واغسل بعد الدواء'],
['Inhalation','موضعي للرئة','نيبولايزر أو بخاخ'],
['Sublingual','سريع','تحت اللسان'],
['Topical','موضعي','لا تلمس بدون قفاز']
]],
['d',{t:'Insulin Infusion Principles',en:'Insulin infusion',ar:'مبادئ تسريب الإنسولين',w:'الإنسولين بالتنقيط بيخفض السكر بسرعة ومرونة، وبيتحكم فيه بروتوكول بالسكر الدوري.',y:'يتحضر بتركيز ثابت في محلول ملح. المعدل بيتغير بحسب السكر.',s:'نزول السكر ونزول البوتاسيوم وتغير الوعي.',n:'قيس السكر بانتظام، راقب البوتاسيوم، ولا توقف التسريب من غير أمر، وتأكد من التغذية.'},['What is it?','Preparation','Risks','Nurse role']],
['d',{t:'Lidocaine in the ICU',en:'Lidocaine',ar:'ليدوكايين',w:'مخدر موضعي ومضاد لبعض اضطرابات نظم البطين.',y:'مخدر قبل إجراءات، وتسريب في حالات محددة.',s:'تسمم: دوخة، طنين، تشنج، اضطراب نظم.',n:'راقب القلب والوعي، تأكد من الجرعة الإجمالية، واعرف أعراض التسمم.'},['What is it?','Use','Toxicity','Nurse role']],
['tb','Antidote Table',['Poison / drug','Antidote'],[
['Opioids','Naloxone'],
['Benzodiazepines','Flumazenil (بحذر مع تشنجات)'],
['Heparin','Protamine'],
['Warfarin','Vitamin K وبلازما أو مركبات التجلط'],
['Paracetamol','N-acetylcysteine'],
['Organophosphates','Atropine وPralidoxime'],
['Digoxin','Digoxin-specific antibody'],
['Rocuronium','Sugammadex'],
['Iron','Deferoxamine'],
['Methanol / ethylene glycol','Fomepizole']
]],
['terms','Key Drug Terms']
],
terms:[
['Antidote','ترياق','دواء بيعكس تأثير سم أو دواء.'],
['Stewardship','إدارة المضادات','استخدام المضاد الحيوي بحكمة.'],
['Route','طريق الإعطاء','المكان اللي بيدخل منه الدواء.'],
['Controlled drug','دواء مخدر خاضع للرقابة','بيتسجل ويتعد.']
],
qa:[
['m','Which antidote reverses paracetamol toxicity?',['N-acetylcysteine','Naloxone','Protamine','Atropine'],0,'ده الترياق.'],
['m','Which antibiotic class carries kidney and hearing toxicity risk?',['Aminoglycosides','Penicillins','Macrolides','Antifungals only'],0,'Gentamicin مثلاً.'],
['m','Opioid waste should be:',['Witnessed by a second nurse','Disposed secretly','Not recorded','Returned to the stock'],0,'الرقابة واجبة.'],
['t','Cultures should be drawn before starting antibiotics in suspected sepsis when it does not delay treatment.',true,'للاختيار الصح.'],
['m','Which drug reverses warfarin?',['Vitamin K','Protamine','Naloxone','Flumazenil'],0,'مع مركبات تجلط في الطوارئ.']
]});
ext('ecg',{
s:[
['t','How the Heart Conducts Electricity','الإشارة بتبدأ من العقدة الجيبية (SA) في الأذين الأيمن، وتعدي على الأذينين فتنقبضوا (موجة P)، وتتأخر لحظة في العقدة الأذينية البطينية (AV node) عشان البطينين يمتلوا، وبعدين بتنزل في حزمة هيس والفروع وألياف بركنجي فتنقبض البطينين (QRS). لو أي نقطة في الطريق ضعفت، بتشوف تغيير في الشكل أو التوقيت.'],
['tb','Conduction System and the ECG',['Structure','Role','What you see'],[
['SA node','الباعث الطبيعي','P قبل كل QRS'],
['AV node','تأخير','فترة PR'],
['Bundle of His','نقل للبطينين','بداية QRS'],
['Bundle branches','توزيع على اليمين واليسار','QRS ضيق أو عريض'],
['Purkinje fibers','نشر الانقباض','عرض QRS']
]],
['tb','Heart Block and Common Conduction Problems',['Type','Finding','Meaning'],[
['1st degree AV block','PR أطول من 0.20 ثانية ثابتة','غالباً بسيط'],
['2nd degree type I (Wenckebach)','PR بيطول لحد ما تتسقط QRS','عادة أبسط'],
['2nd degree type II','سقوط QRS فجأة بدون تغير PR','أخطر وقد يتطور'],
['3rd degree (complete)','P وQRS مش مرتبطين','طارئ ويحتاج Pacing'],
['Bundle branch block','QRS عريض','حسب المريض']
]],
['t','Electrical Axis','الـ axis هو اتجاه الكهرباء العام في البطينين. الطبيعي من حوالي -30 لـ +90 درجة. طريقة سريعة: بص على الـ QRS في lead I وlead aVF. لو الاتنين موجبين: محور طبيعي. لو I موجب وaVF سالب: انحراف لليسار. لو I سالب وaVF موجب: انحراف لليمين. لو الاتنين سالبين: انحراف شديد. الانحراف علامة بتتفسر مع الصورة الإكلينيكية مش لوحدها.'],
['f','Taking a 12-Lead ECG Correctly',['اشرح للمريض واحفظ الخصوصية','نضّف الجلد وقص الشعر لو لزم','حط الأقطاب الصدرية V1 إلى V6 في أماكنها بدقة','حط أقطاب الأطراف على الأطراف مش الجذع','اطلب من المريض يسكن ويتنفس عادي','اطبع وسجل الاسم والوقت وبلّغ الطبيب لو في شك']],
['terms','Key ECG Terms']
],
terms:[
['SA node','العقدة الجيبية','باعث القلب الطبيعي.'],
['AV node','العقدة الأذينية البطينية','بتأخر الإشارة قبل البطينين.'],
['Heart block','حصار القلب','مشكلة في توصيل الإشارة.'],
['Axis','محور القلب','اتجاه الكهرباء العام.']
],
qa:[
['m','Which structure is the natural pacemaker of the heart?',['SA node','AV node','Purkinje fibers','Bundle of His'],0,'الباعث الطبيعي.'],
['m','Complete heart block is characterised by:',['P waves and QRS complexes unrelated','Short PR','Narrow irregular rhythm','Peaked T waves'],0,'ممكن يحتاج pacing.'],
['m','Normal electrical axis is approximately:',['-30 to +90 degrees','+90 to +180','-90 to -180','0 only'],0,'تقريباً، مرجع عام تحقق من مصدر طبي.'],
['m','Lead I positive and aVF positive suggests:',['Normal axis','Left deviation','Right deviation','Extreme axis'],0,'وده الطبيعي.']
]});
ext('abg',{
s:[
['o','Taking an Arterial Blood Gas Sample',['راجع الأمر وقيّم الدورة في الشريان (Allen test لو كعبري)','اغسل الإيدين وجهّز سرنجة هيبارين وإبرة','حدد الشريان وطهّر الجلد','ادخل بزاوية 45 درجة وخذ العينة','اخرج الهوا من السرنجة وسدّ الغطاء','اضغط على الموضع 5 دقايق (أكتر مع مضادات التجلط)','اكتب FiO2 ودرجة الحرارة والوقت وسلّم للمعمل فوراً']],
['d',{t:'Delta Ratio',en:'Delta ratio',ar:'نسبة دلتا',w:'بتقارن الارتفاع في الفجوة الأنيونية بالنزول في البيكربونات لتكشف اضطراب مخبي تاني.',y:'الحساب: (الفجوة الأنيونية - 12) ÷ (24 - HCO3).',s:'أقل من 0.4: حموضة بفجوة طبيعية. من 0.4 لـ 0.8: مختلطة. من 1 لـ 2: حموضة بفجوة عالية بحتة. أكتر من 2: قلوية أيضية مصاحبة.',n:'استخدمه لتفهم النتيجة، والتفسير النهائي للفريق الطبي.'},['What is it?','Calculation','Reading','Note']],
['tb','Anion Gap Variants',['Concept','Formula or idea','Why it matters'],[
['Anion gap','Na - (Cl + HCO3)','يفرق أسباب الحموضة الأيضية'],
['Albumin-corrected gap','الفجوة + 2.5 × (4 - الألبومين)','ألبومين واطي بيخبي فجوة عالية'],
['Delta gap','AG المقاس - AG الطبيعي','يشوف أحماض مضافة'],
['Osmolar gap','المقاس - المحسوب','سموم زي الميثانول']
]],
['t','Mixed Disorders','المريض ممكن يكون عنده اضطرابين مع بعض، مثلاً حموضة أيضية مع حموضة تنفسية في مريض بيتعب. دليل ده: تعويض مش مناسب (أقل أو أكتر من المتوقع)، أو pH أبعد اللي تفسره حالة واحدة. لو الأرقام مش متسقة، افحص العينة والتاريخ، وراجع الفريق.'],
['terms','Key ABG Terms']
],
terms:[
['Delta ratio','نسبة دلتا','نسبة تغيّر الفجوة للبيكربونات.'],
['Allen test','اختبار ألين','يتأكد من تدفق الدم في اليد قبل شريان الكعب.'],
['Mixed disorder','اضطراب مختلط','أكتر من اضطراب في نفس الوقت.']
],
qa:[
['m','What is the usual first step before radial ABG sampling?',['Check collateral circulation (Allen test)','Give heparin IV','Remove the cannula','Take blood from vein only'],0,'للتأكد من إمداد اليد.'],
['m','A delta ratio above 2 suggests:',['Concurrent metabolic alkalosis','Pure non-gap acidosis','Normal','Respiratory acidosis'],0,'اضطراب مصاحب.'],
['m','Low albumin causes the anion gap to appear:',['Lower than the true value','Higher than the true value','Unchanged','Negative always'],0,'علشان كده بيتصحح.']
]});
ext('radio',{
s:[
['t','Ordering and Taking the Chest X-ray','الأشعة المحمولة بتتاخد في السرير: اللوح تحت ضهر المريض، والجهاز قدامه. المريض بيتقعد لو ينفع ويشهّق شهيق عميق (لو بيتنفس تلقائي). قبل التصوير شيل أي حاجة تغطي الصدر، وراجع الخطوط والكابلات، وحط وقاية للفريق، ونادي قبل الشعاع.'],
['f','Portable Chest X-ray Steps',['راجع الأمر والمريض وجهّز اللوح','ضبط الوضعية: قدر المستطاع جلوس أو راس مرفوعة','شيل الأجسام اللي بتغطي الصدر','شوف كل الأنابيب والخطوط والكابلات','إنذار للفريق وانسحاب لمسافة آمنة','التقاط الصورة في شهيق عميق لو ممكن','أعد الوضعية وسجل الوقت']],
['d',{t:'Brain CT Basics',en:'Brain CT',ar:'أشعة مقطعية للمخ',w:'بتصوّر شرائح للمخ وبتبين النزيف والجلطة الكبيرة والتورم.',y:'النزيف الحاد بيظهر أبيض، والتورم والجلطة القديمة بتظهر أغمق.',s:'محتاج نقل آمن ومريض ساكن، والمريض الحرج ممكن يتدهور في الأشعة.',n:'اصطحب المريض بكامل المراقبة، وسجل GCS قبل وبعد، وبلّغ الأخصائي بالتاريخ المختصر.'},['What is it?','What you see','Risk','Nurse role']],
['tb','Brain CT: Quick Orientation',['Finding','Typical look','Suggests'],[
['Acute blood','أبيض ساطع','نزيف'],
['Old infarct','أغمق','جلطة قديمة'],
['Midline shift','المنتصف مزاح','ضغط على جهة واحدة'],
['Hydrocephalus','البطينات متسعة','احتباس سائل'],
['Edema','تورم أغمق حوالين المنطقة','التهاب أو ورم أو جلطة']
]],
['terms','Key Imaging Terms']
],
terms:[
['CT','أشعة مقطعية','صور شرائح بالأشعة.'],
['Midline shift','إزاحة الخط الأوسط','علامة ضغط على جهة.'],
['Hydrocephalus','استسقاء الدماغ','تمدد البطينات بسائل.']
],
qa:[
['m','Acute intracranial bleeding on non-contrast CT looks:',['White (hyperdense)','Black','Dark grey','Invisible'],0,'النزيف الحاد أبيض.'],
['m','Before taking a portable chest X-ray you should:',['Remove objects overlying the chest and warn the team','Remove the ETT','Stop monitoring','Turn off the ventilator'],0,'جودة وسلامة.']
]});
