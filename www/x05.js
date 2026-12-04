ext('vent',{
s:[
['g','vwave'],
['t','الجهاز بيعمل إيه بالظبط؟','جهاز التنفس الصناعي بيدفع هوا للرئة بضغط، بدل العضلات كلها أو بعضها. فيه قرارين أساسيين: كام نفس في الدقيقة وحجم كل نفس (وده بيتحكم في ثاني أكسيد الكربون CO2)، وكمية الأكسجين FiO2 والـ PEEP (وده بيتحكم في الأكسجين). فهم الربط ده بيخليك تفهم ليه الطبيب بيغيّر إعداد معين.'],
['tb','الإعدادات الأساسية',['الإعداد','معناه','بيأثر في إيه'],[
['Tidal volume (Vt)','حجم النفس الواحد','CO2 وحماية الرئة'],
['Respiratory rate','عدد الأنفاس في الدقيقة','CO2'],
['FiO2','نسبة الأكسجين','الأكسجين'],
['PEEP','ضغط ثابت في نهاية الزفير بيمنع انهيار الحويصلات','الأكسجة'],
['Inspiratory time / I:E','مدة الشهيق ونسبته للزفير','التوزيع والراحة'],
['Pressure support','مساعدة بضغط لنفس المريض','راحة العضلات']
]],
['tb','أوضاع التهوية الشائعة',['الوضع','الفكرة','تناسب'],[
['Assist-control (AC)','كل نفس بيتدي بحجم أو بضغط مضبوط','مريض محتاج دعم كامل'],
['SIMV','أنفاس مضبوطة وأنفاس تلقائية','انتقال تدريجي'],
['Pressure support (PSV)','المريض بيبدأ والجهاز بيساعد','مريض بيبدأ الفصل'],
['CPAP','ضغط ثابت بدون أنفاس مضبوطة','اختبار قبل الفصل']
]],
['t','التهوية الواقية للرئة','الرئة المصابة (ARDS مثلاً) بتتأذى من الأحجام الكبيرة. فبنستخدم حجم صغير حوالي 6 مل لكل كجم من الوزن المتوقع (مش الوزن الفعلي)، ونراقب ضغط الـ plateau عشان يفضل تحت 30 cmH2O، ونستخدم PEEP حسب البروتوكول. الوزن المتوقع بيتحسب من الطول والجنس، فاحرص إن الطول مسجل صح.'],
['l','لو الإنذار عالي الضغط',['مريض بيكح أو بيعاند الجهاز','إفرازات في الأنبوبة','التواء أو عض الأنبوبة','استرواح صدري','تشنج الشعب الهوائية']],
['l','لو الإنذار واطي الضغط أو الحجم',['تسريب في الدايرة أو الكفّ','فصل الدايرة','أنبوبة طلعت جزئياً','مشكلة في الجهاز']],
['f','أول خطوات لما الجهاز ينذر',['بص على المريض الأول مش الشاشة','لو في خطر حقيقي: افصله وهوّيه بكيس وناديلهم','شوف الأنبوبة والدايرة والإفرازات','اسمع الصدر واتأكد من الكابنوجراف','شغّل الإنذار مرة تانية لو بسيط وبلّغ لو مستمر']],
['d',{t:'الـ Auto-PEEP',en:'Auto-PEEP / air trapping',ar:'احتباس هوا',w:'الزفير مش بيخلص قبل النفس الجديد فالهوا بيتراكم وبيرفع الضغط جوه الصدر.',y:'بيحصل مع معدل تنفس عالي أو زفير قصير أو انسداد شعبي.',s:'بيوطي الضغط وبيتعب المريض. بيبان في موجة التدفق إن الزفير ما بيرجعش للصفر.',n:'بلّغ، وممكن الطبيب يقلل المعدل أو يطوّل الزفير.'},['إيه هو؟','ليه؟','العلامات','دورك']],
['d',{t:'الاسترواح الصدري',en:'Pneumothorax',ar:'هوا في غشاء الرئة',w:'هوا بيتجمع بين الرئة والجدار وبيضغط على الرئة.',y:'بيزيد خطره مع الضغط العالي في الجهاز.',s:'نزول ضغط وتشبع مع ارتفاع ضغط الجهاز وغياب صوت جانب واحد.',n:'بلّغ فوراً. لو متوتر ده طارئ ولا تنتظر الأشعة بحسب حالة المريض وبروتوكول الفريق.'},['إيه هو؟','ليه؟','العلامات','دورك']],
['n','قبل الفصل نقيّم: السبب الأصلي اتحسن؟ المريض صاحي؟ الأكسجة كويسة بدعم قليل؟ إفرازات قليلة؟ سعال كويس؟ بعدين تجربة تنفس تلقائي. مؤشر RSBI أقل من حوالي 105 بيدل على فرصة أحسن، لكنه مش القرار الوحيد.'],
['c',[['أمان المريض على الجهاز','رفع الراس، عناية الفم، فحص الدايرة، تسجيل الإعدادات كل ساعة، وتأكد من الإنذارات شغالة ومسموعة.','Safety','أمان'],['الراحة والتواصل','المريض الواعي على الجهاز خايف. اشرح ليه، اديله وسيلة تواصل، واسأله عن الألم والعطش.','Comfort','راحة']]]
],
terms:[
['Tidal volume','حجم النفس','كمية الهوا في كل نفس.'],
['PEEP','ضغط نهاية الزفير الموجب','بيمنع انهيار الحويصلات.'],
['Plateau pressure','ضغط الهضبة','ضغط الحويصلات في نهاية الشهيق.'],
['Compliance','مطاطية الرئة','قد إيه الرئة بتتمدد بسهولة.'],
['Weaning','الفصل التدريجي','تقليل دعم الجهاز.']
],
q:[
['m','PEEP mainly improves:',['Oxygenation','Temperature','Digestion','Glucose'],0,'بيمنع انهيار الحويصلات.'],
['m','If CO2 is high you consider increasing:',['Ventilation (rate or tidal volume)','Warmth','Fluids','FiO2 only'],0,'CO2 بيتحكم فيه التهوية.'],
['m','Reference tidal volume for lung-protective ventilation:',['About 6 mL/kg predicted body weight','20 mL/kg actual weight','1 litre for all','50 mL'],0,'الوزن المتوقع مش الفعلي، والنص كاتب للمنفس 6 إلى 10 مل/كجم، تحقق من مصدر طبي.'],
['m','A reference plateau pressure is below:',['30 cmH2O','60 cmH2O','5 cmH2O','100 cmH2O'],0,'حماية للحويصلات.'],
['t','On an alarm the first step is to look at the screen only.',false,'بص على المريض الأول.'],
['m','Disconnecting and bagging the patient is appropriate when:',['The cause is unclear and the patient is in danger','The patient is asleep','The alarm is minor','The screen annoys'],0,'ده بيحل أغلب مشاكل الجهاز بسرعة.'],
['m','An RSBI below about 105 suggests:',['Better chance of weaning success','Certain failure','Low potassium','Infection'],0,'مش وحده كفاية للقرار.'],
['m','High pressure alarm may be caused by:',['Secretions or kinked tube','Circuit leak','Disconnection','Cuff leak'],0,'الانسداد بيرفع الضغط.'],
['t','Pneumothorax can cause low blood pressure and sudden rise in ventilator pressure.',true,'ده طارئ.'],
['m','Auto-PEEP happens when:',['Expiration is not complete before the next breath','The patient is asleep','The cuff is empty','Ventilator is disconnected'],0,'الهوا بيتراكم.'],
['m','Heated humidifier and HME:',['Should not be used together','Always used together','Are the same','Do not matter'],0,'الاتنين مع بعض بيسدوا الدايرة.'],
['t','The ventilator treats the underlying disease itself.',false,'بيدعم بس لحد ما العلاج يشتغل.'],
['m','Predicted body weight is calculated from:',['Height and sex','Actual weight','Age only','BMI only'],0,'وعشان كده لازم الطول يكون صح.'],
['m','Which mode lets the patient start every breath with support?',['Pressure support','Controlled full support','Paralysed mode','Standby'],0,'المريض هو اللي بيبدأ.'],
['m','FiO2 mainly affects:',['Oxygen level','CO2 level only','Temperature','Urine'],0,'نسبة الأكسجين.'],
['m','Low-pressure alarm may suggest:',['Leak or disconnection','Secretions','Biting the tube','Bronchospasm'],0,'التسريب بيوطي الضغط.'],
['t','You should record ventilator settings regularly.',true,'علشان نراقب التغير.'],
['m','Which is a weaning readiness item?',['Underlying cause improving','Rising oxygen need','Heavy secretions','Unstable shock'],0,'السبب لازم يتحسن.'],
['m','A patient fighting the ventilator may need:',['Assessment of cause, not only more sedation','Disconnect alarms','Ignoring','Less monitoring'],0,'ممكن يكون ألم أو إفرازات أو استرواح.'],
['m','Breath stacking indicates:',['Air trapping','Better oxygenation','Normal expiration','Low rate'],0,'ويرفع الضغط الداخلي.']
]});
