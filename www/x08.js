ext('radio',{
s:[
['t','قراءة الأشعة بنظام','في العناية بتتعامل مع أشعة صدر محمولة كل يوم. مش مطلوب منك تشخّص، لكن مطلوب إنك تلاحظ مشاكل الأنابيب والخطوط، وتلاحظ التغير مقارنة بالأشعة السابقة، وتبلّغ بدري. اتبع ترتيب ثابت: جودة الصورة، الأنابيب والخطوط، المجرى، الرئتين، الغشاء الجنبي، القلب والمنصف، العظام، والمعدة تحت الحجاب.'],
['tb','مواضع الأنابيب والخطوط الصح',['الجهاز','الموضع المتوقع','لو غلط'],[
['ETT','3 إلى 5 سم فوق الـ carina','لو عميق: شعبة واحدة، لو سطحي: خطر خروج'],
['NGT','طرفه تحت الحجاب في المعدة','لو في الرئة: متديش تغذية وبلّغ'],
['Central line (IJ/subclavian)','طرفه في الوريد الأجوف العلوي','لو في مكان تاني: بلّغ قبل الاستخدام'],
['Chest drain','طرفه جوه الغشاء الجنبي','لو بره: بلّغ'],
['Pacing wire','في البطين الأيمن','لو غير مستقر: بلّغ']
]],
['tb','علامات شائعة على أشعة الصدر',['العلامة','المعنى المحتمل','ليه بتهمك'],[
['Consolidation + air bronchogram','التهاب رئوي أو امتلاء الحويصلات','يتابع التحسن أو التدهور'],
['Pleural effusion (ضباب في القاع)','سائل في الغشاء الجنبي','قد يحتاج صرف'],
['Pneumothorax (خط الرئة مرفوع وبلا أوعية بره)','هوا حول الرئة','طارئ لو متوتر'],
['Pulmonary oedema','وذمة رئة بتبان كضباب حول السرة','بتأثر على السوائل والجهاز'],
['Atelectasis','انهيار جزء من الرئة','إفرازات أو أنبوبة عميقة']
]],
['t','الـ CT والمواد الملونة','فحص الـ CT المخ بيبين النزيف كمنطقة بيضا. المادة الملونة بتساعد في إظهار الأوعية لكن ممكن تسبب حساسية وتأثر على الكلى. قبل الفحص اتأكد من وظائف الكلى والحساسية والاستفسارات اللي الأخصائي محتاجها، واتأكد إن كل أنبوبة وخط مثبتين.'],
['f','نقل مريض العناية للأشعة بأمان',['راجع الأمر وجهّز الأخصائي والمكان','ثبّت الخطوط والأنابيب وجهّز أكسجين وشفاط','فعّل المونيتور المتنقل وجهّز الأدوية الطارئة','اتفق على مرافقة كفاية','رجّع المريض وسجّل الحالة بعد النقل']],
['d',{t:'الاسترواح المتوتر',en:'Tension pneumothorax',ar:'استرواح بيضغط على القلب',w:'هوا محبوس بيزيد ويضغط على الرئة والقلب.',y:'نزول ضغط مفاجئ، تشبع واطي، ارتفاع ضغط الجهاز، غياب صوت جانب واحد.',s:'ده تشخيص إكلينيكي طارئ والأشعة مش دايماً بتتنظر.',n:'بلّغ فوراً وجهّز المعدات حسب بروتوكول الفريق.'},['إيه هو؟','العلامات','الخطر','دورك']],
['n','الأشعة المحمولة جودتها بتتأثر بوضع المريض وعمق الشهيق والتعريض. قارن دايماً بنفس الوضع لو أمكن.'],
['c',[['الأمان الإشعاعي','قلّل التعرض: ابعد عن الشعاع وارتدي الرصاص لو قريب، وخلي الزوار بعيد.','Radiation','إشعاع'],['الإبلاغ','لو الأنبوبة أو الخط في موضع غلط، بلّغ الطبيب قبل الاستخدام، ومتحاولش تعدّله من غير بروتوكول.','Reporting','إبلاغ']]]
],
terms:[
['Carina','نتوء الشعبتين','المكان اللي القصبة بتتفرع فيه.'],
['Consolidation','تصلّب رئوي','امتلاء الحويصلات بسائل أو صديد.'],
['Effusion','انصباب','سائل زايد في الغشاء الجنبي.'],
['Atelectasis','انخماص','انهيار جزء من الرئة.'],
['Contrast','مادة ملونة','مادة بتظهر الأوعية في الأشعة.']
],
q:[
['m','The ETT tip should be about:',['3 to 5 cm above the carina','In the right main bronchus','In the stomach','Outside the mouth'],0,'ده بيسمح بتهوية الرئتين.'],
['m','Before NG feeding you must confirm the tip is:',['Below the diaphragm in the stomach','In the lung','In the throat','In the nose'],0,'التأكد قبل التغذية.'],
['t','You should wait for an X-ray before reporting a suspected tension pneumothorax.',false,'تشخيص إكلينيكي طارئ.'],
['m','The clearest sign of bleeding on a brain CT is:',['A white area','A black area','A grey area','Nothing'],0,'النزيف حاد بيبان أبيض.'],
['m','Using ABCDE-style order on X-rays helps you:',['Review systematically','Ignore tubes','Replace the specialist','Shorten time'],0,'نظام بيقلل الفوات.'],
['m','Pleural effusion typically appears as:',['Haze at the lung base','A raised lung line','A small heart','Complete darkness'],0,'السائل بيتجمع تحت.'],
['t','Contrast can cause allergy and affect the kidneys.',true,'اتأكد قبل الفحص.'],
['m','First step before transport to radiology:',['Secure lines, prepare oxygen and monitor','Remove the monitor','Disconnect tubes','Stop sedation'],0,'سلامة النقل.'],
['m','An air bronchogram suggests:',['Consolidation','Pneumothorax','Normal lung','Fracture'],0,'امتلاء الحويصلات حوالين الشعب.'],
['m','Portable chest X-ray quality is affected by:',['Positioning and depth of breath','Room colour','Only time of day','Nurse age'],0,'عوامل فنية.'],
['t','You are responsible for interpreting X-rays instead of the specialist.',false,'دورك الملاحظة والإبلاغ.'],
['m','If an ETT is in one bronchus on X-ray, you:',['Report to the doctor immediately','Ignore','Change the ventilator','Stop oxygen'],0,'بتهوي رئة واحدة.'],
['m','A central line IJ tip should lie in:',['Superior vena cava','Right atrium wall always','Aorta','Stomach'],0,'الوريد الأجوف العلوي.'],
['m','Which finding suggests pulmonary oedema?',['Perihilar haze','Raised lung line','Black chest','Normal heart size always'],0,'ضباب حول السرة الرئوية.'],
['t','Comparing with a previous film helps detect change.',true,'التغير هو المهم.'],
['m','Atelectasis can be caused by:',['Secretions or a deep ETT','High oxygen only','Low potassium','Fever'],0,'انهيار جزء من الرئة.'],
['m','Which is a good radiation safety practice?',['Stay clear of the beam and use shielding','Stand next to the tube','Hold the film','Remove shields'],0,'الابتعاد.'],
['m','A chest drain tip should be:',['Inside the pleural space','Outside the chest','In the stomach','In the heart'],0,'لازم يصرف الغشاء.'],
['t','A pacing wire is expected in the right ventricle.',true,'ده الموضع الصح.'],
['m','Before IV contrast you should check:',['Kidney function and allergy','Shoe size','Room temperature','Only name'],0,'سلامة المريض.']
]});
