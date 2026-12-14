/* =========================================================
   بيانات الموقع — عدّل هنا بسهولة دون لمس التصميم
   ========================================================= */
window.SITE = {
  phone: "+966126124414",
  phoneTxt: "012 612 4414",
  mobile: "+966507766852",
  mobileTxt: "050 776 6852",
  wa: "966507766852",
  email: "office@firstphase.net",
  cr: "4030415206",
  sce: "5100001025",
  chamber: "7023330512",
  founded: "1442",
  mapsQ: "Amr Ibn Abi Waqqas, Al Rahmaniyah, Jeddah 23763",
  guides: ""
};

/* ---------- الخدمات ---------- */
window.SERVICES = [
 { id:"design", cat:"design", ic:"pencil",
   ar:{t:"التصميم المعماري والمخططات الهندسية", s:"مخططات متكاملة لكل التخصصات",
       d:"نصمم مشروعك من الفكرة الأولى حتى المخططات التنفيذية: معماري، إنشائي، كهربائي، ميكانيكي وصحي، وفق كود البناء السعودي واشتراطات الأمانة.",
       need:["صك الملكية","القرار المساحي (إن وُجد)","فكرتك واحتياجاتك"]},
   en:{t:"Architectural Design & Engineering Drawings", s:"Full multi-discipline drawing sets",
       d:"From first concept to construction drawings — architecture, structure, electrical, mechanical and plumbing — compliant with the Saudi Building Code and municipal requirements.",
       need:["Title deed","Survey decision (if any)","Your brief"]}},
 { id:"facade", cat:"design", ic:"facade",
   ar:{t:"تصميم الواجهات والهوية العمرانية", s:"واجهات تجمع الجمال والنظام",
       d:"واجهات معاصرة أو كلاسيكية أو بطابع حجازي، مطابقة للموجهات التصميمية لخريطة العمارة السعودية وجاهزة للاعتماد، مع إظهار ثلاثي الأبعاد واقعي.",
       need:["مخطط المبنى","صور الموقع","الطراز المفضل"]},
   en:{t:"Facade Design & Urban Identity", s:"Beautiful, compliant facades",
       d:"Contemporary, classic or Hejazi facades aligned with the Saudi Architecture Map guidelines, approval-ready, with photorealistic 3D renders.",
       need:["Building plans","Site photos","Preferred style"]}},
 { id:"interior", cat:"design", ic:"sofa",
   ar:{t:"التصميم الداخلي", s:"مساحات تعيشها بتفاصيلها",
       d:"تصميم داخلي متكامل: توزيع الأثاث، لوحات المواد والألوان، الإضاءة، الأسقف والجدران، مع لقطات واقعية قبل التنفيذ.",
       need:["مخطط الدور","أبعاد الفراغات","ذوقك وميزانيتك"]},
   en:{t:"Interior Design", s:"Spaces designed to be lived in",
       d:"Complete interiors: layouts, material & colour boards, lighting, ceilings and wall treatments, with realistic renders before you build.",
       need:["Floor plan","Room dimensions","Taste & budget"]}},
 { id:"permit", cat:"permits", ic:"doc",
   ar:{t:"رخص البناء", s:"من الطلب حتى الطباعة عبر بلدي",
       d:"نتولى إصدار رخصة البناء أو التسوير كاملة عبر منصة بلدي: إعداد المخططات، الرفع، متابعة الأمانة والجهات، حتى تفعيل الرخصة.",
       need:["الصك","هوية المالك","القرار المساحي"]},
   en:{t:"Building Permits", s:"End-to-end via Balady",
       d:"We handle building or fencing permits on Balady: drawings, submission, follow-up with the municipality and authorities until activation.",
       need:["Title deed","Owner ID","Survey decision"]}},
 { id:"supervision", cat:"site", ic:"helmet",
   ar:{t:"الإشراف الهندسي", s:"عينٌ هندسية على كل مرحلة",
       d:"إشراف معتمد على التنفيذ: زيارات دورية، تقارير مصورة، مطابقة الأعمال للمخططات والكود، واستلام المراحل حتى تسليم المبنى.",
       need:["رخصة البناء","المخططات المعتمدة","عقد المقاول"]},
   en:{t:"Engineering Supervision", s:"Expert eyes on every stage",
       d:"Licensed site supervision: periodic visits, photo reports, conformity with drawings and code, and stage hand-overs until completion.",
       need:["Building permit","Approved drawings","Contractor agreement"]}},
 { id:"occupancy", cat:"permits", ic:"key",
   ar:{t:"شهادة الإشغال", s:"الخطوة الأخيرة قبل السكن",
       d:"نعد التقرير الهندسي ونرفعه على بلدي لإصدار شهادة الإشغال للمبنى، وتتبعها شهادة امتثال المباني.",
       need:["رخصة البناء","صور المبنى المنفذ"]},
   en:{t:"Occupancy Certificate", s:"The last step before moving in",
       d:"We prepare and upload the engineering report on Balady to issue the occupancy certificate, followed by the building compliance certificate.",
       need:["Building permit","Photos of the completed building"]}},
 { id:"compliance", cat:"permits", ic:"shield",
   ar:{t:"شهادة امتثال المباني", s:"إثبات مطابقة المبنى",
       d:"نجهز متطلبات شهادة امتثال المباني ونعالج الملاحظات حتى صدورها.",
       need:["بيانات المبنى","الرخص السابقة"]},
   en:{t:"Building Compliance Certificate", s:"Proof your building conforms",
       d:"We prepare the compliance certificate requirements and resolve any remarks until it is issued.",
       need:["Building data","Previous permits"]}},
 { id:"report", cat:"site", ic:"clipboard",
   ar:{t:"التقارير الهندسية", s:"تقييم فني موثوق",
       d:"تقارير هندسية لحالة المباني وسلامتها الإنشائية، ولأغراض الرخص والتصحيح والجهات الرسمية.",
       need:["عنوان المبنى","الغرض من التقرير"]},
   en:{t:"Engineering Reports", s:"Reliable technical assessment",
       d:"Engineering reports on building condition and structural safety, for permits, corrections and official bodies.",
       need:["Building address","Purpose of report"]}},
 { id:"survey", cat:"survey", ic:"compass",
   ar:{t:"الأعمال المساحية والقرارات المساحية", s:"دقة تبدأ من حدود أرضك",
       d:"الرفع المساحي، إصدار القرارات والتقارير المساحية، وحساب كميات القطع والردم.",
       need:["الصك","موقع الأرض"]},
   en:{t:"Surveying & Survey Decisions", s:"Precision from the boundary up",
       d:"Land surveys, survey decisions and reports, and cut-and-fill quantity calculations.",
       need:["Title deed","Plot location"]}},
 { id:"subdivision", cat:"survey", ic:"grid",
   ar:{t:"فرز الوحدات العقارية", s:"صك مستقل لكل وحدة",
       d:"فرز الشقق والوحدات العقارية وإعداد المخططات المطلوبة لإصدار صكوك مستقلة.",
       need:["صك المبنى","رخصة البناء","المخططات"]},
   en:{t:"Real-Estate Unit Subdivision", s:"A separate deed for every unit",
       d:"Subdividing apartments and units and preparing the drawings required to issue separate deeds.",
       need:["Building deed","Permit","Drawings"]}},
 { id:"merge", cat:"survey", ic:"merge",
   ar:{t:"فرز ودمج الأراضي", s:"أرضك بالشكل الذي تحتاجه",
       d:"إعداد مخططات تجزئة الأراضي ودمجها ومتابعة اعتمادها لدى الجهات المختصة.",
       need:["الصكوك","القرار المساحي"]},
   en:{t:"Land Division & Merging", s:"Your land, shaped as you need",
       d:"Preparing land division and merger plans and following up their approval.",
       need:["Title deeds","Survey decision"]}},
 { id:"deeds", cat:"survey", ic:"refresh",
   ar:{t:"تحديث الصكوك الورقية (إحكام)", s:"من الورق إلى السجل الإلكتروني",
       d:"تجهيز الأعمال الهندسية والمساحية المطلوبة لتحديث الصكوك الورقية عبر منصة إحكام.",
       need:["الصك الورقي","هوية المالك"]},
   en:{t:"Paper Deed Update (Ehkaam)", s:"From paper to digital record",
       d:"The engineering and survey work needed to update paper deeds through the Ehkaam platform.",
       need:["Paper deed","Owner ID"]}},
 { id:"electric", cat:"permits", ic:"bolt",
   ar:{t:"بيان الأحمال الكهربائية", s:"لعداد الكهرباء دون تعطيل",
       d:"حساب الأحمال الكهربائية وإعداد البيان المعتمد للتقديم على الشركة السعودية للكهرباء.",
       need:["المخطط الكهربائي أو المعماري","نوع الاستخدام"]},
   en:{t:"Electrical Load Statement", s:"For your meter, without delays",
       d:"Calculating electrical loads and preparing the approved statement for Saudi Electricity Company.",
       need:["Electrical or architectural plan","Usage type"]}},
 { id:"commercial", cat:"permits", ic:"store",
   ar:{t:"الرخص التجارية", s:"افتح نشاطك بثقة",
       d:"المتطلبات الهندسية لرخص الأنشطة التجارية واللوحات ومطابقة المحلات للاشتراطات.",
       need:["عقد الإيجار أو الصك","السجل التجاري"]},
   en:{t:"Commercial Licences", s:"Open your business with confidence",
       d:"Engineering requirements for commercial activity licences, signage and shop compliance.",
       need:["Lease or deed","Commercial register"]}},
 { id:"pm", cat:"site", ic:"chart",
   ar:{t:"إدارة المشاريع", s:"الوقت والتكلفة والجودة تحت السيطرة",
       d:"تخطيط الجداول الزمنية، ضبط التكاليف، تنسيق المقاولين والموردين، وتقارير دورية للمالك.",
       need:["نطاق المشروع","الميزانية المتوقعة"]},
   en:{t:"Project Management", s:"Time, cost and quality under control",
       d:"Scheduling, cost control, coordinating contractors and suppliers, with regular owner reports.",
       need:["Project scope","Expected budget"]}},
 { id:"build", cat:"site", ic:"crane",
   ar:{t:"التنفيذ والمقاولات", s:"من الورق إلى أرض الواقع",
       d:"تنفيذ المشاريع عبر الذراع التنفيذي للمكتب بإشراف هندسي مباشر، من الهيكل حتى التشطيب.",
       need:["المخططات المعتمدة","رخصة البناء"]},
   en:{t:"Construction & Contracting", s:"From paper to reality",
       d:"Delivery through the office's contracting arm under direct engineering supervision, from structure to finishes.",
       need:["Approved drawings","Building permit"]}}
];

/* ---------- المشاريع ---------- */
window.PROJECTS = [
 {"id": "tahlia", "vid": "vid/tahlia.mp4", "img": "pr/tahlia/01", "th": "pr/tahlia/t/01", "more": ["pr/tahlia/02", "pr/tahlia/03", "pr/tahlia/04", "pr/tahlia/05", "pr/tahlia/06", "pr/tahlia/07"], "cat": "com", "tags": [], "yr": "2026", "feat": true, "ar": {"t": "مركز التحلية سكوير التجاري", "l": "طريق التحلية، جدة", "ty": "مركز تجاري", "sc": "تصحيح وضع على منصة بلدي + إعادة تصميم الواجهات + المخطط العام والمواقف", "d": "مشروع تصحيح وضع لمركز تجاري قائم على طريق التحلية: رفع الوضع القائم بالطبيعة وإعداد المخططات المعدلة، ثم إعادة تصميم الواجهات بلغة معاصرة هادئة تعتمد على الكسوات الحجرية الفاتحة والشرائح الرأسية، مع إعادة تنظيم الموقع العام ومواقف السيارات والتشجير والتصريف.", "ar": ""}, "en": {"t": "Tahlia Square Shopping Centre", "l": "Tahlia Road, Jeddah", "ty": "Shopping centre", "sc": "Balady status regularisation · facade redesign · site & parking plan", "d": "As-built regularisation of an operating mall on Tahlia Road, with a full facade redesign and a reorganised site, parking and landscape plan.", "ar": ""}},
  {"id": "shiraa_rest", "vid": "vid/shiraa_rest.mp4", "img": "pr/shiraa_rest/f1", "th": "pr/shiraa_rest/t/f1", "more": ["pr/shiraa_rest/f2", "pr/shiraa_rest/f3", "pr/shiraa_rest/f4", "pr/shiraa_rest/f5", "pr/shiraa_rest/f6", "pr/shiraa_rest/01", "pr/shiraa_rest/02", "pr/shiraa_rest/03", "pr/shiraa_rest/04", "pr/shiraa_rest/05"], "cat": "com", "tags": ["hej"], "yr": "2026", "feat": true, "ar": {"t": "مبنى محلات تجارية — طابع حجازي ساحلي", "l": "حي الشراع، جدة", "ty": "مبنى تجاري", "sc": "التصميم المعماري + ملف الهوية العمرانية + معالجة ملاحظات الأمانة + الإظهار النهاري والليلي", "d": "مبنى تجاري بالنمط الحجازي الساحلي المعاصر: واجهة بيج فاتحة وواجهات زجاجية عريضة مؤطرة بالخشب، ساحة أمامية للمواقف والجلسات، وإضاءة تبرز إيقاع الفتحات ليلاً.", "ar": ""}, "en": {"t": "Coastal Hejazi Retail Block", "l": "Al-Shiraa, Jeddah", "ty": "Commercial building", "sc": "Architecture · urban-identity file · Amanah comments · day & night visuals", "d": "Retail and dining in the contemporary coastal Hejazi style: light beige facade, wide glazed shopfronts framed in timber, and a front plaza for parking and seating.", "ar": ""}, "ev": "shiraa_rest"},
 {"id": "addmod", "vid": "vid/addmod.mp4", "img": "pr/addmod/01", "th": "pr/addmod/t/01", "more": ["pr/addmod/02", "pr/addmod/03", "pr/addmod/04", "pr/addmod/05", "pr/addmod/06", "pr/addmod/07", "pr/addmod/08"], "cat": "res", "tags": [], "yr": "2026", "feat": true, "ar": {"t": "إضافة وتعديل فيلا قائمة", "l": "جدة", "ty": "فيلا سكنية — إضافة وتعديل", "sc": "رفع الوضع القائم + تصميم الإضافة + دراسات المدخل والمواقف + الواجهات + المخطط المعدل", "d": "مشروع إضافة دور وتعديل واجهات لفيلا قائمة: بدأنا بمقترح بكاسرات مخرمة، ثم درسنا المدخل وباب المواقف مع المالك على النموذج ثلاثي الأبعاد خطوة بخطوة، حتى وصلنا لواجهة حجرية دافئة بشرائح خشبية وإضاءة مدروسة.", "ar": ""}, "en": {"t": "Existing Villa — Addition & Remodel", "l": "Jeddah", "ty": "Villa addition & remodel", "sc": "As-built survey · addition design · entrance & parking studies · facades", "d": "A storey addition and facade remodel, refined step by step with the owner on the 3D model until the final warm-stone and timber facade.", "ar": ""}},
 {"id": "twin_hej", "img": "pr/twin_hej/01", "th": "pr/twin_hej/t/01", "more": ["pr/twin_hej/02", "pr/twin_hej/03", "pr/twin_hej/04"], "cat": "res", "tags": ["hej"], "yr": "2026", "feat": false, "ar": {"t": "فيلتان متلاصقتان — واجهة حجازية", "l": "جدة", "ty": "فيلتان سكنيتان متماثلتان", "sc": "تصميم الواجهة الحجازية + الإظهار المعماري", "d": "واجهة حجازية لفيلتين متماثلتين: رواشين خشبية بارزة، ومشربيات منحوتة، وأبواب خشبية مقوسة، على قاعدة حجرية وتشطيب أبيض. مع مناظير من زوايا مختلفة ولقطة مسائية تُظهر الإضاءة خلف الرواشين.", "ar": ""}, "en": {"t": "Twin Villas — Hejazi Facade", "l": "Jeddah", "ty": "Twin residential villas", "sc": "Hejazi facade design · architectural visuals", "d": "A Hejazi facade for twin villas: projecting timber rawashin, carved mashrabiya and arched wooden doors over a stone base, shown from several angles and at dusk.", "ar": ""}},
  {"id": "fanar", "vid": "vid/fanar.mp4", "img": "pr/fanar/f1", "th": "pr/fanar/t/f1", "more": ["pr/fanar/f2", "pr/fanar/f3", "pr/fanar/f4", "pr/fanar/f5", "pr/fanar/01", "pr/fanar/02", "pr/fanar/03", "pr/fanar/04", "pr/fanar/05", "pr/fanar/p1", "pr/fanar/p2", "pr/fanar/p3"], "cat": "res", "tags": ["hej"], "yr": "2026", "feat": true, "ar": {"t": "فيلا سكنية — طراز حجازي بالرواشين", "l": "حي الفنار، جدة", "ty": "فيلا سكنية (أرضي + أول + ملحق)", "sc": "التصميم المعماري + ملف تطبيق موجهات العمارة السعودية + المساقط الثلاثية الأبعاد + المخططات الإنشائية والكهربائية والميكانيكية + الإظهار", "d": "فيلا بثلاثة مستويات بتشطيب رملي فاتح يناسب البيئة الساحلية، رواشين خشبية بارزة ومداخل مقوسة وإفريز علوي بفتحات مقوسة مستوحى من البيت الجداوي. مرّ التصميم بمراحل تطوير مع المالك حتى الصيغة المعتمدة، مع إعداد ملفات الرخصة كاملة: المعماري والإنشائي والكهرباء والميكانيكا والطاقة.", "ar": ""}, "en": {"t": "Hejazi Villa with Rawashin", "l": "Al-Fanar, Jeddah", "ty": "Villa (G + 1 + annex)", "sc": "Architecture · Saudi guidelines file · structural & MEP drawings · visuals", "d": "A balanced sand-toned mass suited to the coastal climate, timber rawashin and arched solid-wood entrances, crowned by a frieze of repeated arched openings drawn from Hejazi ornament.", "ar": ""}, "ev": "fanar"},
  {"id": "salhiya_hj", "vid": "vid/salhiya_hj.mp4", "img": "pr/salhiya_hj/f1", "th": "pr/salhiya_hj/t/f1", "more": ["pr/salhiya_hj/f2", "pr/salhiya_hj/f3", "pr/salhiya_hj/01", "pr/salhiya_hj/02", "pr/salhiya_hj/03", "pr/salhiya_hj/04", "pr/salhiya_hj/05", "pr/salhiya_hj/06", "pr/salhiya_hj/07", "pr/salhiya_hj/08", "pr/salhiya_hj/09", "pr/salhiya_hj/10", "pr/salhiya_hj/11", "pr/salhiya_hj/12", "pr/salhiya_hj/13", "pr/salhiya_hj/14", "pr/salhiya_hj/15", "pr/salhiya_hj/16", "pr/salhiya_hj/17"], "cat": "res", "tags": ["hej"], "yr": "2026", "feat": true, "ar": {"t": "فيلا سكنية – طراز حجازي معاصر", "l": "حي الصالحية، جدة", "ty": "فيلا سكنية (أرضي + أول + ملحق)", "sc": "التصميم + ملف الهوية العمرانية + لوحة الألوان والخامات", "d": "تطبيق للنمط الحجازي المعاصر للمدن الساحلية: كتلة بسيطة بتشطيب ترابي فاتح، شرائح خشبية رأسية تؤدي دور الرواشين، وإفريز علوي بفتحات مربعة متكررة، مع حل متكامل للمواقف والتشجير.", "ar": ""}, "en": {"t": "Contemporary Hejazi Villa", "l": "Al-Salhiya, Jeddah", "ty": "Villa (G + 1 + annex)", "sc": "Design · urban-identity file · colour & material board", "d": "Contemporary coastal Hejazi: a simple earth-toned volume, vertical timber louvres in the role of rawashin and a frieze of square openings, with integrated parking and planting.", "ar": ""}, "ev": "salhiya_hj"},
  {"id": "fadeela_v", "vid": "vid/fadeela_v.mp4", "img": "pr/fadeela_v/q1", "th": "pr/fadeela_v/t/q1", "more": ["pr/fadeela_v/q2", "pr/fadeela_v/q3", "pr/fadeela_v/q4", "pr/fadeela_v/q5", "pr/fadeela_v/01", "pr/fadeela_v/02", "pr/fadeela_v/03", "pr/fadeela_v/04"], "cat": "res", "tags": [], "yr": "2026", "feat": true, "ar": {"t": "فيلا سكنية معاصرة بسطح مفتوح", "l": "حي الفضيلة، جدة", "ty": "فيلا سكنية", "sc": "التصميم المعماري + المساقط الثلاثية الأبعاد + الواجهات + ملف الأمانة", "d": "المالك ما ارتاح للهوية الساحلية، فصممنا له بديلاً يرضي ذوقه ويطابق الهوية العمرانية المعاصرة: واجهات حجرية فاتحة وتكسيات خشبية ومظلة خشبية على السطح المفتوح. حوّلنا المساقط الثنائية إلى مساقط ثلاثية الأبعاد مفروشة، فشاف المالك توزيع كل غرفة وحركته داخل البيت قبل البناء، ثم جهزنا ملف الأمانة.", "ar": ""}, "en": {"t": "Contemporary Villa with Roof Terrace", "l": "Al-Fadeela, Jeddah", "ty": "Villa", "sc": "Architecture · 3D floor plans · facades · Amanah file", "d": "Light-stone and timber villa with a pergola-covered roof terrace; 2D plans turned into furnished 3D plans so the owner could walk through every room before construction.", "ar": ""}},
 {"id": "bath", "img": "pr/bath/01", "th": "pr/bath/t/01", "more": ["pr/bath/02", "pr/bath/03", "pr/bath/04", "pr/bath/05", "pr/bath/06", "pr/bath/07", "pr/bath/08", "pr/bath/09", "pr/bath/10", "pr/bath/11", "pr/bath/12"], "cat": "int", "tags": [], "yr": "2026", "feat": false, "ar": {"t": "تصميم داخلي – حمام رئيسي", "l": "جدة", "ty": "تصميم داخلي", "sc": "التصميم الداخلي + اختيار الخامات والتجهيزات + الإظهار الواقعي", "d": "حمام رئيسي بحوض مستقل وكسوة جدارية مضلعة وتجهيزات بلون ذهبي مطفي.", "ar": ""}, "en": {"t": "Master Bathroom Interior", "l": "Jeddah", "ty": "Interior design", "sc": "Interior design · materials & fittings · photoreal visuals", "d": "Master bathroom with a freestanding tub, ribbed wall cladding and brushed-gold fittings.", "ar": ""}},
 {img:"furusiyah", cat:"res", ar:{t:"فيلا سكنية كلاسيكية", l:"حي الفروسية، جدة"}, en:{t:"Classic Residential Villa", l:"Al-Furusiyah, Jeddah"}},
 {img:"salhiya22", cat:"res", ar:{t:"فيلا سكنية معاصرة", l:"حي الصالحية، جدة"}, en:{t:"Contemporary Villa", l:"Al-Salhiyah, Jeddah"}},
 {img:"cx1", vid:"vid/cx1.mp4", cat:"com", ar:{t:"مجمع سكني تجاري", l:"جدة"}, en:{t:"Mixed-Use Residential Complex", l:"Jeddah"}, more:["cx_street","cx_court","cx_night","cx_real","cx_plan"]},
 {img:"salhiya21", cat:"res", ar:{t:"فيلا سكنية بمسبح خاص", l:"حي الصالحية، جدة"}, en:{t:"Villa with Private Pool", l:"Al-Salhiyah, Jeddah"}},
 {img:"fadeela", cat:"res", ar:{t:"عمارة سكنية", l:"حي الفضيلة، جدة"}, en:{t:"Residential Building", l:"Al-Fadeelah, Jeddah"}},
 {img:"salhiya", cat:"res", ar:{t:"فيلا سكنية على زاوية", l:"حي الصالحية، جدة"}, en:{t:"Corner Villa", l:"Al-Salhiyah, Jeddah"}},
 {img:"buhairat", cat:"res", ar:{t:"فيلتان دوبلكس", l:"حي البحيرات، جدة"}, en:{t:"Twin Duplex Villas", l:"Al-Buhairat, Jeddah"}},
 {img:"palace", cat:"res", ar:{t:"قصر بطابع كلاسيكي", l:"جدة"}, en:{t:"Classical Palace Villa", l:"Jeddah"}, more:["palace_gate","palace_hall","palace_majlis","palace_night","palace_air"]},
 {img:"villa_classic", cat:"res", ar:{t:"فيلا بطابع نيوكلاسيكي", l:"جدة"}, en:{t:"Neo-Classical Villa", l:"Jeddah"}},
 {img:"townhouses", cat:"res", ar:{t:"فلل متلاصقة", l:"جدة"}, en:{t:"Townhouses", l:"Jeddah"}},
 {img:"bld_a1", cat:"res", ar:{t:"عمارة سكنية بواجهة حجرية", l:"جدة"}, en:{t:"Stone-Clad Residential Building", l:"Jeddah"}, more:["bld_a2"]},
 {img:"bld_i", cat:"res", ar:{t:"عمارة سكنية", l:"جدة"}, en:{t:"Residential Building", l:"Jeddah"}},
 {img:"villa_z", cat:"res", ar:{t:"فيلا حديثة", l:"جدة"}, en:{t:"Modern Villa", l:"Jeddah"}},
 {img:"showrooms", cat:"com", ar:{t:"معارض تجارية — منفذ", l:"جدة"}, en:{t:"Commercial Showrooms — Built", l:"Jeddah"}},
 {img:"villa_a", cat:"fac", ar:{t:"تصميم واجهة فيلا", l:"جدة"}, en:{t:"Villa Facade Design", l:"Jeddah"}},
 {img:"villa_m", cat:"fac", ar:{t:"واجهة فيلا بالحجر", l:"جدة"}, en:{t:"Stone Villa Facade", l:"Jeddah"}},
 {img:"fac1", cat:"fac", ar:{t:"واجهة عمارة سكنية", l:"جدة"}, en:{t:"Residential Facade", l:"Jeddah"}, more:["fac2"]},
 {img:"fac3", cat:"fac", ar:{t:"واجهة فيلا معاصرة", l:"جدة"}, en:{t:"Contemporary Villa Facade", l:"Jeddah"}},
 {img:"int1", cat:"int", ar:{t:"مجلس رئيسي", l:"تصميم داخلي"}, en:{t:"Main Majlis", l:"Interior design"}, more:["int2"]},
 {img:"int3", cat:"int", ar:{t:"صالة جلوس", l:"تصميم داخلي"}, en:{t:"Living Room", l:"Interior design"}},
 {img:"int5", cat:"int", ar:{t:"صالة عائلية", l:"تصميم داخلي"}, en:{t:"Family Lounge", l:"Interior design"}},
 {img:"int4", cat:"int", ar:{t:"مدخل رئيسي", l:"تصميم داخلي"}, en:{t:"Main Entrance", l:"Interior design"}},
 {img:"str_model", cat:"str", ar:{t:"التصميم الإنشائي — فيلا سكنية", l:"نمذجة وتحليل ETABS · جدة"}, en:{t:"Structural Design — Villa", l:"ETABS modelling & analysis · Jeddah"}, more:["str_stress","str_disp","str_frame","str_moment"]}
];

/* ---------- الفريق (أكمل الأسماء والمسميات) ---------- */
window.TEAM = [
 {img:"team_younis", ar:{n:"م. يونس أسعد الفيفي", r:"المدير العام"}, en:{n:"Eng. Younis Al-Faifi", r:"General Manager"}},
 {img:"team_mojtaba", ar:{n:"م. مجتبى محمد إدريس", r:"مدير قسم التصميم المعماري"}, en:{n:"Eng. Mojtaba Idris", r:"Head of Architectural Design"}},
 {img:"team_adel", ar:{n:"م. عادل حسين الحربي", r:"الرئيس التنفيذي", d:"استشاري هندسة مدنية · PMP · مساح معتمد"}, en:{n:"Eng. Adel Hussain Al-Harbi", r:"CEO", d:"Civil Engineering Consultant · PMP · Certified Surveyor"}},
 {img:"team_yobi", ar:{n:"م. عبدالله نافع اليوبي", r:"مدير العمليات الإدارية", d:"هندسة كهربائية · PMP · P3O · OSHA30"}, en:{n:"Eng. Abdullah Nafea Al-Youbi", r:"Administrative Operations Manager", d:"Electrical Engineering · PMP · P3O · OSHA30"}},
 {img:"team_zahrani", ar:{n:"م. سعد عبدالله الزهراني", r:"مدير المشاريع", d:"إدارة البناء والتشييد · مشتريات دولية · Primavera"}, en:{n:"Eng. Saad Abdullah Al-Zahrani", r:"Projects Manager", d:"Construction Management · Intl. Procurement · Primavera"}},
 {img:"team_hafyan", ar:{n:"م. تركي الحفيان", r:"مدير الجودة", d:"استشاري · TQM · مدقق ISO 9001:2015"}, en:{n:"Eng. Turki Al-Hefyan", r:"QA/QC Manager", d:"Consultant · TQM · ISO 9001:2015 Auditor"}},
 {img:"team_jamal", ar:{n:"م. جمال عبدالرحمن الشريف", r:"مدير التخطيط", d:"هندسة مدنية · PMP · RMP"}, en:{n:"Eng. Jamal Abdulrahman Al-Sharif", r:"Planning Manager", d:"Civil Engineering · PMP · RMP"}},
 {img:"team_hijazi", ar:{n:"م. تركي إبراهيم حجازي", r:"مصمم إنشائي", d:"استشاري · +17 سنة في المنشآت المعدنية"}, en:{n:"Eng. Turki Ibrahim Hejazi", r:"Structural Designer", d:"Consultant · 17+ yrs in steel structures"}}
];

window.CLIENTS = ["10","13","14","15","16","bakheet","alsaad"];

/* =========================================================
   نوف — إعدادات المستشارة الذكية
   ========================================================= */
window.NOUF = {
  name: "نوف",
  // رابط خادم الذكاء الاصطناعي (Claude) — يُفعَّل لاحقاً. إذا تُرك فارغاً تعمل نوف بقاعدة المعرفة المدمجة
  aiEndpoint: "",
  // المفتاح العام (anon public) من Supabase فقط — آمن للنشر. لا تضع service_role أبداً
  aiKey: "",
  // إشعارات العملاء الفوريين لجوال المكتب عبر تطبيق ntfy (اكتب اسم قناة سرية لتفعيلها)
  ntfyTopic: "",
  vatNote: "الأسعار غير شاملة ضريبة القيمة المضافة 15%",
  quoteValidDays: 7,
  // شروط عرض السعر — عدّلها حسب سياسة المكتب
  terms: "العرض صالح 7 أيام من تاريخه · الدفعات: 50% عند التعاقد و50% عند الرفع على بلدي · لا يشمل الرسوم الحكومية ووثيقة التأمين وأعمال التربة والمساحة إلا إذا ذُكرت · يُستكمل العقد الرسمي بعد الاعتماد."
};

/* أسعار تقديرية للبناء (ريال/م² من مسطحات البناء) — يحدّثها المكتب أو ذراع المقاولات */
window.COST = {
  updated: "ديسمبر 2026",
  levels: [
    {id:"shell", ar:"عظم فقط", en:"Shell only", min:650, max:900},
    {id:"eco", ar:"تسليم مفتاح — اقتصادي", en:"Turnkey — economy", min:1400, max:1600},
    {id:"std", ar:"تسليم مفتاح — ستاندرد", en:"Turnkey — standard", min:1700, max:2000},
    {id:"lux", ar:"تسليم مفتاح — فاخر", en:"Turnkey — luxury", min:2200, max:3200}
  ]
};

/* «حدّد سعرك»: الحد الأدنى مخفي (يُنقل للخادم عند التفعيل) — القيم مرمّزة */
window.PRICING = [
  {id:"permit_villa", ar:"رخصة بناء فيلا (تصميم معماري + إنشائي + كهروميكانيكي + هوية عمرانية + رفع على بلدي)", f:"MTgwMDA=",
   /* التسعير حسب المساحة: الحد الأدنى لأرض حتى baseArea، ثم perM2 لكل متر إضافي، ومعامل للأحياء المميزة */
   scale:{baseArea:400, perM2:30, premium:["أبحر","ابحر","الشاطئ","الشاطي","المحمدية","النعيم","الزهراء","الروضة","الخالدية","البساتين"], premiumFactor:1.35},
   gold:["جولة ثلاثية الأبعاد داخل فيلتك قبل البناء (Unreal Engine)","جلسة نظارة الواقع الافتراضي VR في المكتب مع عائلتك","تصور داخلي مبدئي للمجلس والصالة الرئيسية","أولوية في جدولة المهندس والرفع"],
   incl:["التصميم المعماري الكامل مع الواجهات وفق الموجهات الحجازية","المخططات الإنشائية والكهربائية والميكانيكية والصحية","تجهيز الملف لمنصة معتمد والفحص الآلي","الرفع على بلدي ومتابعة الأمانة حتى الإصدار","تعديلات التصميم في مرحلة المفهوم","مهندس مسؤول يتابع معك حتى الرخصة"]},
  {id:"permit_building", ar:"رخصة بناء عمارة سكنية", f:"", incl:[]},
  {id:"occupancy", ar:"شهادة إشغال", f:"", incl:[]},
  {id:"facade", ar:"تصميم واجهات وهوية عمرانية", f:"", incl:[]},
  {id:"interior", ar:"تصميم داخلي", f:"", incl:[]}
];

/* قاعدة معرفة نوف (مختصرة — تُستكمل من مكتبة الأدلة) */
window.KB_CATS = [["permit","📄 الرخص والشهادات"],["design","🎨 التصميم والواجهات"],["site","👷 الإشراف والمباني القائمة"],["survey","📐 المساحة والصكوك"],["cost","💰 التكلفة والأسعار"],["office","🏢 عن المكتب"]];
window.KB = [
 {c:"office", q:"تشتغلون خارج جدة؟", k:["خارج جدة","الرياض","مكة","المدينة","الطائف","رابغ","جازان","مدن ثانية","مدينة ثانية"], a:"مقرنا في جدة، ونفّذ المكتب أعمالاً مساحية في رابغ والليث وأضم والباحة وجازان. للمشاريع خارج جدة كلمنا ونحدد معك الإمكانية حسب نوع الخدمة 👌"},
 {c:"office", q:"وين موقع المكتب وكيف أتواصل معكم؟", k:["وين المكتب","مكتبكم","وين مكانكم","لوكيشن","موقعكم","عنوان","العنوان","رقم","جوال","واتساب","تواصل","ايميل","بريد"], a:"مكتبنا في **الرحمانية، جدة**.\n• هاتف: 012 612 4414\n• جوال وواتساب: 050 776 6852\n• بريد: office@firstphase.net\nوتقدر تحجز موعد استشارة من قسم «احجز موعد» في الموقع."},
 {c:"office", q:"هل المكتب مرخّص؟", k:["مرخص","مرخّص","ترخيص المكتب","معتمد المكتب","سجل تجاري","الهيئة السعودية للمهندسين"], a:"نعم، مكتب هندسي مرخّص في جدة منذ 1442هـ:\n• السجل التجاري 4030415206\n• ترخيص الهيئة السعودية للمهندسين 5100001025"},
 {c:"office", q:"وش الخدمات اللي يقدمها المكتب؟", k:["خدمات","خدماتكم","وش تسوون","ايش تقدمون"], a:"نغطي مشروعك من الفكرة للمفتاح:\n• التصميم المعماري ومخططات كل التخصصات\n• الواجهات والهوية العمرانية والتصميم الداخلي\n• رخص البناء وشهادة الإشغال والامتثال\n• الإشراف الهندسي على التنفيذ\n• الأعمال المساحية وفرز الوحدات وفرز ودمج الأراضي وتحديث الصكوك"},
 {c:"office", q:"كم سنة خبرة عندكم ووش مشاريعكم؟", k:["خبرة","خبرتكم","مشاريعكم","اعمالكم","أعمالكم","سابقة"], a:"فريقنا مهندسون بخبرات في مشاريع كبرى بالمملكة، وأنجز المكتب مشاريع سكنية وتجارية وحجازية في جدة. تقدر تتصفح أعمالنا وملف كل مشروع من قسم «أعمالنا» 👇", action:"projects"},
 {c:"design", q:"كم ياخذ التصميم من وقت؟", k:["كم ياخذ التصميم","وقت التصميم","مدة التصميم","متى يخلص التصميم","كم يوم","كم اسبوع","مدة"], a:"المدة تختلف حسب حجم المشروع وسرعة اعتماد المالك للمقترحات. نحدد لك جدول زمني واضح في عرض السعر قبل ما نبدأ، ونشاركك كل مرحلة عشان ما يضيع وقت في تعديلات متأخرة."},
 {c:"design", q:"أقدر أشوف التصميم 3D قبل البناء؟", k:["3d","ثلاثي","مجسم","مناظير","اظهار","إظهار","فيديو"], a:"أكيد 👌 نقدم مناظير واقعية للواجهات، ومساقط ثلاثية الأبعاد مفروشة لكل دور، وتقدر تشوف أمثلة في قسم «من 2D إلى 3D» بالموقع."},
 {c:"design", q:"كم مرة أقدر أعدّل على التصميم؟", k:["تعديل","تعديلات","اعدل","أعدل","ما عجبني"], a:"التعديل جزء طبيعي من التصميم، ونشتغل معك على مراحل لين توصل للصيغة اللي ترتاح لها. شوف قسم «رحلة التعديل» في الموقع، فيه أمثلة حقيقية لمشاريع تطورت مع ملاكها."},
 {c:"design", q:"تسوون تصميم داخلي؟", k:["داخلي","ديكور","انتيريور","اثاث","أثاث"], a:"نعم، تصميم داخلي متكامل: توزيع الأثاث، لوحات المواد والألوان، الإضاءة، الأسقف والجدران، مع لقطات واقعية قبل التنفيذ."},
 {c:"site", q:"وش يشمل الإشراف الهندسي؟", k:["اشراف","إشراف","متابعة التنفيذ","مقاول","زيارات"], a:"الإشراف المعتمد يشمل زيارات دورية للموقع، وتقارير مصورة، ومطابقة الأعمال للمخططات والكود، واستلام المراحل لين تسليم المبنى. الهدف إن اللي ينبني هو نفس اللي تصمم."},
 {c:"site", q:"عندي مبنى قائم وأبغى أضيف أو أعدل", k:["اضافة","إضافة","تعديل مبنى","مبنى قائم","ترميم","توسعة"], a:"نقدر نساعدك في الإضافة أو التعديل على مبنى قائم: نراجع الرخصة والوضع الراهن، ونصمم الإضافة بما يتوافق مع الاشتراطات، ونطلع لك الترخيص المطلوب. شوف مشروع «إضافة وتعديل فيلا قائمة» في أعمالنا كمثال."},
 {c:"site", q:"تسوون تقارير هندسية للمباني؟", k:["تقرير","تقارير","سلامة المبنى","فحص مبنى","تشققات"], a:"نعم، نعد تقارير هندسية لحالة المباني وسلامتها الإنشائية، ولأغراض الرخص والتصحيح والجهات الرسمية."},
 {c:"survey", q:"وش هو القرار المساحي ومتى أحتاجه؟", k:["قرار مساحي","القرار المساحي","رفع مساحي","مساحه","مساحة الارض","حدود"], a:"القرار المساحي يثبت حدود وأبعاد أرضك على الطبيعة، وهو أول خطوة قبل التصميم والرخصة. نتولى الرفع المساحي وإصدار القرار والتقارير المساحية."},
 {c:"survey", q:"أبغى أفرز شقق العمارة بصكوك مستقلة", k:["فرز","فرز وحدات","صك لكل شقة","صكوك مستقلة","وحدات عقارية"], a:"نجهز مخططات فرز الوحدات العقارية المطلوبة عشان تطلع لكل شقة أو وحدة صك مستقل، ونتابعها لين الاعتماد."},
 {c:"survey", q:"عندي صك ورقي قديم، كيف أحدّثه؟", k:["صك ورقي","تحديث الصك","احكام","إحكام","صك قديم"], a:"تحديث الصكوك الورقية يتم عبر منصة إحكام، ونجهز لك الأعمال الهندسية والمساحية المطلوبة له. للمكتب خبرة في رفع طلبات تملك العقار على المنصة."},
 {c:"survey", q:"أبغى أقسم أرضي أو أدمج أرضين", k:["دمج","تقسيم","تجزئة","اقسم","أقسم","فرز ارض","فرز الأراضي"], a:"نعد مخططات تجزئة الأراضي أو دمجها، ونتابع اعتمادها عند الجهات المختصة."},

 {c:"office", q:"مين صمم الموقع؟", k:["صمم الموقع","سوى الموقع","سوّى الموقع","مين صمم","من صمم","برمج الموقع","طور الموقع","مصمم الموقع"], a:"صمّم الموقع وطوّره **م. مجتبى محمد إدريس**، مدير قسم التصميم المعماري في المكتب 🌿\nللتواصل معه: 050 628 3420"},
 {c:"permit", q:"كيف أطلع رخصة بناء؟", k:["رخصة","رخصه","ترخيص","بلدي","تصريح بناء"], a:"رخصة البناء تصدر إلكترونياً عبر منصة بلدي، لكن عن طريق مكتب هندسي معتمد. الخطوات باختصار: القرار المساحي ← التصميم الكامل وفق الكود والاشتراطات ← الرفع على بلدي ومراجعة الأمانة ← اختيار مقاول مصنف ← وثيقة التأمين ضد العيوب الخفية (الرخصة لا تُفعّل بدونها). في جدة لازم الواجهة تلتزم بالموجهات الحجازية الساحلية.", link:"guides/building-permit-balady.html"},
 {c:"design", q:"كم نسبة البناء والارتدادات في الفلل؟", k:["نسبة البناء","نسبة","كم ابني","كم أبني","مساحة البناء","ارتداد","ارتدادات"], a:"للفلل: الدور الأرضي حتى 75% من مساحة الأرض، والأول 75%، والملحق العلوي 70% من الدور اللي تحته. الارتداد الأمامي خُمس عرض الشارع وبحد أدنى 3م (و6م للشوارع 30م فأكثر)، والجانبي والخلفي خُمس العرض بحد أدنى 2م. تبغى أحسبها لك على أرضك بالضبط؟", action:"calc"},
 {c:"design", q:"أقدر أسوي شقق للإيجار في أرضي السكنية؟", k:["شقق","شقة","فيلا وشقق","عمارة ورا","شقق ورا","تأجير","دخل"], a:"فكرة فيلا من الأمام وشقق من الخلف على نفس الأرض السكنية ما تمشي في الأمانة كاستخدام مختلط. لكن فيه حلول نظامية ذكية:\n• الملحق العلوي يجوز يكون وحدة سكنية مستقلة بشرط توفير موقف سيارة داخل حدود الأرض.\n• نصمم الفيلا بأجنحة مستقلة (مدخل خاص لكل جناح) وتكون مفتوحة على بعض من الداخل، فتمر نظامياً وتقدر تستفيد منها.\n• القبو مسموح للسكن بشرط التهوية والإضاءة الطبيعية.\nكل حالة لها تفاصيلها حسب المخطط، ومهندسنا يرتبها لك بطريقة تعتمدها الأمانة."},
 {c:"design", q:"هل القبو مسموح في الفلل؟", k:["قبو","بدروم"], a:"القبو مسموح في الفلل على كامل حدود الملكية، دور أو أكثر، ويجوز استخدامه للسكن بشرط توفير التهوية والإضاءة الطبيعية وفق كود البناء."},
 {c:"design", q:"كم مساحة الملحق العلوي؟", k:["ملحق","سطح"], a:"الملحق العلوي في الفلل حتى 70% من مساحة الدور اللي تحته، ويرتد 1.5م على الأقل من جهة الشوارع. إذا صار وحدة سكنية مستقلة يلزم موقف سيارة داخل الأرض."},
 {c:"permit", q:"متى أقدر أطلع شهادة الإشغال؟", k:["اشغال","إشغال","شهادة الاشغال"], a:"شهادة الإشغال تصدر عبر بلدي بعد مرور 6 أشهر على الأقل من إصدار رخصة البناء، بتقرير هندسي من مكتب معتمد، وبعدها تصدر شهادة امتثال المباني تلقائياً. ما تصدر لشقة منفصلة، تصدر للمبنى كامل.", link:"guides/occupancy-certificate.html"},
 {c:"permit", q:"وش هي وثيقة التأمين ضد العيوب الخفية؟", k:["تأمين","العيوب الخفية"], a:"وثيقة التأمين ضد العيوب الخفية إلزامية لتفعيل رخصة البناء، ومدة تغطيتها 10 سنوات، ويراجع الفاحص الفني المخططات ضمن إجراءاتها.", link:"guides/latent-defects-insurance.html"},
 {c:"design", q:"هل الواجهة الحجازية إلزامية في جدة؟", k:["حجازي","هوية","واجهة","واجهات","ألوان","الوان","طراز"], a:"في جدة صار تطبيق الموجهات التصميمية للعمارة الساحلية الحجازية إلزامي على رخص البناء السكني الجديدة وترميم الواجهات: تدرج البروزات، مواد محلية، خشب أو بدائل حديثة للرواشين، والألوان المعتمدة (الأبيض اللؤلؤي، الرملي، وألوان الرواشين). المخالفة فيها غرامات على المكتب والمقاول والمالك، فالأفضل تُصمم صح من البداية.", link:"guides/hejazi-coastal-architecture-jeddah.html"},
 {c:"permit", q:"وش هي منصة معتمد؟", k:["معتمد","bim","فحص آلي","الفحص الالي"], a:"منصة معتمد صارت جزء من مسار اعتماد المخططات في الأمانة، والملف لازم يكون مجهز بمعايير الفحص الآلي. هذي من الأشياء اللي نجهزها ضمن خدمة الرخصة."},
 {c:"permit", q:"أي إصدار من كود البناء السعودي مطبق؟", k:["كود","sbc","الكود السعودي"], a:"كود البناء السعودي منظومة أكواد لكل تخصص، والإصدار الإلزامي حالياً هو 2024 (إلزامي من 30 يونيو 2025).", link:"guides/saudi-building-code-map.html"},
 {c:"cost", q:"كم تكلفة البناء تقريباً؟", k:["تكلفة","تكلفه","كم يكلف","سعر المتر","ميزانية"], a:"أقدر أعطيك تقدير مبدئي لتكلفة البناء حسب مساحة أرضك ومستوى التشطيب. نبدأ؟", action:"calc"},
 {c:"cost", q:"كم أسعار خدمات المكتب؟", k:["سعر","اسعار","أسعار","كم السعر","كم تاخذون","عرض سعر"], a:"عندنا طريقة مختلفة شوي 😊 أنت تحدد السعر اللي تشوفه مناسب لخدمتك، وأنا أراجعه معك. تبغى نجرب؟", action:"price"},
 {c:"cost", q:"ناوي أشتري أرض، تنصحوني؟", k:["ارض","أرض","شراء ارض","اشتري"], a:"قبل ما تشتري أي أرض، نقدر نقول لك وش يتبنى عليها بالضبط وكم التكلفة التقريبية وأفضل استثمار لها. خلني أحسب لك المبدئي الآن.", action:"calc"}
];
