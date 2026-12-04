ext('abg',{
s:[
['g','abg2'],
['t','قراءة غازات الدم بخطوات','غازات الدم بتوضح التوازن بين الحموضة والتنفس والكلى. اتبع نفس الخطوات كل مرة وهتوصل لإجابة: 1) pH: حمضي أو قلوي؟ 2) PaCO2: الجانب التنفسي. 3) HCO3: الجانب الأيضي. 4) أي واحد بيفسر الـ pH؟ 5) في تعويض؟ 6) الأكسجة PaO2 مع FiO2. لو بتحفظ الأرقام بس هتتلخبط، فاتبع الخطوات.'],
['tb','القيم المرجعية التقريبية',['القيمة','الطبيعي تقريباً'],[
['pH','7.35 إلى 7.45'],
['PaCO2','35 إلى 45 mmHg'],
['HCO3','22 إلى 26 mEq/L'],
['PaO2','80 إلى 100 mmHg على هواء الغرفة'],
['Base excess','-2 إلى +2'],
['Lactate','أقل من 2 mmol/L']
]],
['tb','أربع اضطرابات أساسية',['الاضطراب','pH','CO2','HCO3','أمثلة أسباب'],[
['Respiratory acidosis','واطي','عالي','طبيعي أو عالي','تنفس ضعيف، انسداد، مهدئات'],
['Respiratory alkalosis','عالي','واطي','طبيعي أو واطي','قلق، ألم، حمى، تهوية زايدة'],
['Metabolic acidosis','واطي','طبيعي أو واطي','واطي','DKA، لاكتات، فشل كلوي، إسهال'],
['Metabolic alkalosis','عالي','طبيعي أو عالي','عالي','قيء شديد، مدرّات']
]],
['t','ROME وقاعدة سريعة','ROME: Respiratory Opposite, Metabolic Equal. في المشكلة التنفسية الـ pH والـ CO2 بيمشوا عكس بعض. في المشكلة الأيضية الـ pH والـ HCO3 بيمشوا مع بعض. القاعدة دي بتسرّع معرفة النوع.'],
['d',{t:'الفجوة الأنيونية',en:'Anion gap',ar:'الفجوة الأنيونية',w:'بتتحسب: Na ناقص (Cl + HCO3). بتفرق بين أسباب الحموضة الأيضية.',y:'قيمتها الطبيعية حوالي 8 إلى 12 حسب المعمل.',s:'لو عالية: أسباب فيها أحماض مضافة زي DKA واللاكتات والسموم والفشل الكلوي.',n:'اتأكد من القيم من نفس العينة وبلّغ الصورة كاملة.'},['إيه هي؟','المرجع','العلامات','دورك']],
['d',{t:'اللاكتات',en:'Lactate',ar:'لاكتات الدم',w:'ناتج الأيض بدون أكسجين كفاية، وبيرتفع في نقص التروية والإنتان.',y:'الاتجاه بعد العلاج أهم من الرقم الواحد.',s:'ارتفاعه مع ضغط واطي علامة خطر.',n:'بلّغ النتيجة وأعد القياس حسب الأمر.'},['إيه هو؟','معلومة','العلامات','دورك']],
['tb','تحاليل مهمة في العناية',['التحليل','بيقول إيه','ملحوظة'],[
['Creatinine / Urea','وظائف الكلى','بيرتفع مع الجفاف أو الفشل الكلوي'],
['Potassium','الكهارل والقلب','أي رقم بعيد ممكن يغير النظم'],
['Sodium','التوازن المائي','التغير السريع خطر على المخ'],
['Troponin','أذى عضلة القلب','يفسر مع الأعراض والتخطيط'],
['INR / aPTT','التجلط','قبل الإجراءات أو مع مضادات التجلط'],
['WBC / CRP / Procalcitonin','الالتهاب والعدوى','يفسروا مع الحالة'],
['Glucose','السكر','قيسه مع أي تغير في الوعي']
]],
['n','سجّل FiO2 وطريقة العينة (شريانية أو وريدية) مع نتيجة الغازات، عشان PaO2 من غير FiO2 بلا معنى.'],
['c',[['DKA: متابعة بحذر','بنراقب السكر والبوتاسيوم والكيتونات والوعي والبول. البوتاسيوم ممكن يهبط بسرعة مع العلاج.','DKA','حموضة كيتونية سكرية'],['عينة صح','عينة الشريان بتتاخد بدون فقاعات هوا، وتتحلل بسرعة. التأخير بيغير النتائج.','Sampling','أخذ العينة']]]
],
terms:[
['Acidosis','حموضة','pH أقل من 7.35.'],
['Alkalosis','قلوية','pH أكبر من 7.45.'],
['Compensation','تعويض','الجسم بيحاول يرجّع التوازن.'],
['Anion gap','فجوة أنيونية','حساب بيحدد سبب الحموضة الأيضية.'],
['Base excess','فائض القاعدة','مقياس الجانب الأيضي.']
],
q:[
['m','Normal arterial pH:',['7.35 to 7.45','6.8 to 7.0','7.8 to 8.0','7.0 to 7.2'],0,'ده المدى الطبيعي.'],
['m','High PaCO2 with low pH indicates:',['Respiratory acidosis','Metabolic alkalosis','Respiratory alkalosis','Normal'],0,'CO2 عالي بيخلي الدم حمضي.'],
['m','Low HCO3 with low pH is:',['Metabolic acidosis','Respiratory acidosis','Metabolic alkalosis','Respiratory alkalosis'],0,'HCO3 واطي والـ pH بيمشوا مع بعض.'],
['m','ROME stands for:',['Respiratory Opposite, Metabolic Equal','Rate Of Mean Error','Read Only Memory','Rest Of Mean Effects'],0,'قاعدة سريعة.'],
['m','Anion gap equals:',['Na - (Cl + HCO3)','Na + K','Ca - Mg','Cl x HCO3'],0,'بتحدد سبب الحموضة الأيضية.'],
['m','Normal potassium:',['3.5 to 5.0','7 to 9','1 to 2','10 to 12'],0,'mmol/L تقريباً.'],
['t','A high lactate can reflect poor tissue perfusion.',true,'ومش دايماً هو السبب الوحيد.'],
['m','PaO2 is:',['Arterial oxygen pressure','Carbon dioxide','Sugar','Bicarbonate'],0,'ضغط الأكسجين الشرياني.'],
['m','Which test reflects kidney function?',['Creatinine','Troponin','INR','ALT'],0,'والبولينا كمان.'],
['m','Troponin rises in:',['Myocardial injury','Intestinal inflammation','Low glucose','Dehydration'],0,'مع الأعراض والتخطيط.'],
['t','You must record FiO2 with an ABG sample.',true,'من غيره PaO2 مش بيتفسر.'],
['m','In DKA you monitor closely:',['Potassium and glucose','Weight only','Temperature only','Air pressure'],0,'البوتاسيوم بيتغير بسرعة.'],
['m','Respiratory alkalosis typically shows:',['High pH and low CO2','Low pH and high CO2','Low pH and low HCO3','Normal everything'],0,'تهوية زايدة.'],
['m','A cause of metabolic alkalosis is:',['Severe vomiting','Diarrhoea','DKA','Sepsis with lactate'],0,'فقد حمض المعدة.'],
['t','A delay in analysing an ABG sample can change the result.',true,'الخلايا بتستهلك الأكسجين.'],
['m','High anion gap metabolic acidosis may be caused by:',['DKA or lactic acidosis','Diarrhoea only','Vomiting only','Diuretics only'],0,'أحماض مضافة.'],
['m','Which lab is checked before many procedures or with anticoagulants?',['INR and aPTT','Sodium only','Glucose only','Troponin'],0,'تجلط الدم.'],
['m','Base excess mainly reflects:',['The metabolic component','The respiratory component','Oxygen only','Temperature'],0,'جانب أيضي.'],
['t','Rapid sodium change has no risk to the brain.',false,'التغير السريع خطر.'],
['m','Compensation means:',['The body tries to restore pH balance','The sample is wrong','The patient is cured','The test failed'],0,'الكلى والرئة بيعوضوا.']
]});
