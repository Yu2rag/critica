ext('ecg',{
s:[
['g','strips'],
['t','قراءة الشريط بنظام ثابت','اللخبطة في قراءة الشريط بتيجي من القفز على النتيجة. اتبع نفس الترتيب كل مرة: 1) المعدل 2) الانتظام 3) موجة P قبل كل QRS؟ 4) فترة PR 5) عرض QRS 6) ST وT. ولو الشريط بيقول حاجة مخيفة، بص على المريض الأول: ممكن يبقى تشويش من حركة أو قطب مفكوك.'],
['tb','حساب المعدل بسرعة',['الطريقة','إزاي','إمتى'],[
['300 على المربعات الكبيرة','300 ÷ عدد المربعات الكبيرة بين نبضتين','نظام منتظم'],
['عد QRS في 6 ثواني × 10','عد في شريط 6 ثواني واضرب في 10','نظام غير منتظم'],
['المونيتور','اقرأ الرقم لكن اتأكد من الشريط','دايماً']
]],
['tb','إيقاعات الإيقاف وغيرها',['الإيقاع','الشكل','قابل للصدمة؟','المعنى'],[
['Ventricular fibrillation','تموجات فوضوية بلا QRS','نعم','قلب بيرتعش، لا يضخ'],
['Pulseless VT','QRS عريض سريع بلا نبض','نعم','سريع جداً بلا ضخ'],
['Asystole','خط شبه مستقيم','لا','لا نشاط كهربائي'],
['PEA','شريط منظم لكن بلا نبض','لا','كهرباء بلا ضخ فعال']
]],
['t','الإيقاعات الشائعة في العناية','Sinus tachycardia معناه معدل أسرع من 100 بنظام طبيعي، وغالباً بسبب ألم أو حمى أو نزيف أو قلق، فعالج السبب. Atrial fibrillation معناه نظم غير منتظم ومن غير موجة P واضحة، وقد يحتاج التحكم في المعدل أو الصدمة. Heart block معناه الإشارة مش بتعدي كويس بين الأذين والبطين. الـ Ventricular tachycardia نظم عريض وسريع، وممكن يكون بنبض أو من غيره، والتصرف بيختلف.'],
['l','بوتاسيوم عالي على الشريط',['T مدببة وعالية','PR أطول','QRS بيتوسع','في الشديد: شكل موجة جيبية وبعدين توقف']],
['l','ألم صدر وتخطيط قلب 12 قطب',['ارتفاع ST في مجموعة أقطاب متجاورة يشير لانسداد حاد','هبوط ST أو T مقلوبة ممكن يدل على نقص تروية','اعمل التخطيط بسرعة وبلّغ الطبيب فوراً','قارن بتخطيط سابق لو موجود']],
['d',{t:'الصدمة الكهربائية',en:'Defibrillation vs cardioversion',ar:'صدمة غير متزامنة مقابل متزامنة',w:'Defibrillation صدمة بدون تزامن لإيقاف VF أو VT بلا نبض. Cardioversion صدمة متزامنة مع QRS لنظم سريع فيه نبض.',y:'التزامن بيمنع إنها تيجي على موجة T وتعمل VF.',s:'استخدام الغلط ممكن يضر. الفريق بيحدد النوع والطاقة.',n:'نظّف المنطقة، اتأكد إن مفيش حد لامس المريض أو السرير، وقول "ابعدوا".'},['إيه هو؟','ليه؟','المخاطر','دورك']],
['d',{t:'الباسمايكر',en:'Pacemaker',ar:'جهاز تنظيم ضربات',w:'جهاز بيبعت نبضة كهربائية لما القلب يبطأ.',y:'بتشوف سبايك قبل P أو QRS.',s:'فشل الالتقاط أو الاستشعار ممكن يظهر كسبايك من غير QRS.',n:'بلّغ لو في سبايك من غير استجابة، وحافظ على التوصيلات.'},['إيه هو؟','العلامات','المشاكل','دورك']],
['n','التشويش كتير في المونيتور: حركة، قطب مفكوك، جلد مبلول، أو شغل كهربائي قريب. لو الشريط غريب والمريض كويس، افحص الأقطاب قبل ما تتخض.'],
['c',[['مراقبة مستمرة','تأكد من الأقطاب ومكانها وإنذارات النبض العالي والواطي مضبوطة لمريضك.','Alarm','ضبط الإنذارات'],['الأقطاب','غيّر الأقطاب حسب البروتوكول وجهّز الجلد: نظافة وجفاف وشعر مقصوص لو لزم.','Electrodes','أقطاب']]]
],
terms:[
['Sinus rhythm','نظم جيبي','النظم الطبيعي من العقدة الجيبية.'],
['Tachycardia','سرعة قلب','أكتر من 100.'],
['Bradycardia','بطء قلب','أقل من 60.'],
['Cardioversion','تحويل متزامن','صدمة متزامنة لنظم سريع بنبض.'],
['Defibrillation','صدمة غير متزامنة','لـ VF أو VT بلا نبض.']
],
q:[
['m','The P wave represents:',['Atrial contraction','Ventricular contraction','Ventricular relaxation','Valves'],0,'كهربا الأذينين.'],
['m','Normal QRS duration:',['Less than 0.12 s','More than 0.5 s','0.3 s','Not important'],0,'عريض معناه توصيل بطيء.'],
['m','Which rhythm is a cardiac arrest rhythm?',['Ventricular fibrillation','Sinus tachycardia','Sinus bradycardia','Atrial fibrillation'],0,'VF بلا ضخ.'],
['t','Asystole is treated with an electric shock.',false,'Asystole مش قابل للصدمة.'],
['m','High potassium on the ECG typically causes:',['Peaked T waves and wide QRS','Flat T only','Short QT','No change'],0,'التغيرات دي ممكن تسبق اضطراب خطير.'],
['m','First step in reading an ECG:',['Rate','ST','Name','Colour'],0,'ابدأ بالمعدل.'],
['m','If two beats are 4 large squares apart, the rate is about:',['75','150','30','300'],0,'300 ÷ 4 = 75.'],
['t','A rhythm that looks like VF should be treated immediately without looking at the patient.',false,'اتأكد من المريض الأول عشان التشويش ممكن يشبهها.'],
['m','Atrial fibrillation is usually:',['Irregular with no clear P waves','Regular at 300','A straight line','Always wide QRS'],0,'غير منتظم بدون P.'],
['m','Cardioversion is a shock that is:',['Synchronised for a fast rhythm with a pulse','To stop the heart','For asystole','To give a drug'],0,'متزامنة مع QRS.'],
['m','ST elevation suggests:',['Acute myocardial injury','Always artefact','Dehydration','Nothing'],0,'ممكن يكون انسداد حاد.'],
['t','A pacemaker spike appears before the QRS when the device paces the heart.',true,'ده سلوك طبيعي.'],
['m','Which is a shockable rhythm?',['VF','Asystole','PEA','Sinus rhythm'],0,'VF وVT بلا نبض.'],
['m','Best way to count rate in an irregular rhythm:',['Count QRS in 6 seconds and multiply by 10','300 rule','Guess','Use the P wave'],0,'مفيد لما النظم غير منتظم.'],
['m','Which is a common cause of artefact?',['Patient movement or loose electrode','Higher potassium','Low sodium','Aspirin'],0,'اتأكد من الأقطاب.'],
['m','PR interval normal range:',['0.12 to 0.20 s','0.5 to 0.8 s','0.01 s','Over 1 s'],0,'الوقت بين الأذين والبطين.'],
['t','Sinus tachycardia should always be shocked.',false,'عالج السبب مش النظم.'],
['m','Before delivering a shock you must:',['Ensure everyone is clear of the patient and bed','Touch the patient','Turn the monitor off','Remove all electrodes'],0,'سلامة الفريق.'],
['m','PEA means:',['Organised rhythm without a pulse','Straight line','Fast chaotic rhythm','Normal pulse'],0,'كهرباء بلا ضخ.']
]});
