/* بيانات المرجع الهندسي — روابط رسمية */
window.HUB_WA = "966507766852";
/* ==========================================================
   REFERENCE LIBRARY — مكتبة المرجع الهندسي
   كل الروابط رسمية (gov.sa) أو من جهات معتمدة، تم التحقق منها في نوفمبر 2026.
   لإضافة رابط: انسخ عنصراً وعدّل الحقول.  cat يجب أن يكون أحد مفاتيح REF_CATS.
   ========================================================== */
window.REF_CATS = {
  code:      { ar: "كود البناء السعودي", en: "Saudi Building Code", icon: "📘" },
  permits:   { ar: "بلدي والتراخيص",      en: "Balady & Permits",     icon: "🏛️" },
  municipal: { ar: "الاشتراطات البلدية",   en: "Municipal Requirements", icon: "📑" },
  identity:  { ar: "العمارة السعودية والهوية", en: "Saudi Architecture & Identity", icon: "🕌" },
  profession:{ ar: "المهنة والاعتماد",     en: "Profession & Accreditation", icon: "🎓" },
  safety:    { ar: "السلامة والدفاع المدني", en: "Safety & Civil Defense", icon: "🧯" },
  sustain:   { ar: "الاستدامة",            en: "Sustainability", icon: "🌿" },
  legal:     { ar: "الأنظمة والجريدة الرسمية", en: "Legislation", icon: "⚖️" },
  intl:      { ar: "مراجع دولية",          en: "International", icon: "🌍" }
};

window.REFERENCES = [
  // ---------- Saudi Building Code ----------
  { cat: "code", url: "https://www.sbc.gov.sa", type: "site",
    ar: { t: "المركز الوطني لكود البناء السعودي", d: "الموقع الرسمي لمنظومة كود البناء السعودي (SBC) والإصدارات والتحديثات." },
    en: { t: "Saudi Building Code (SBC) — official", d: "Official home of the SBC series, editions and updates." } },
  { cat: "code", url: "https://momah.gov.sa/sites/default/files/2025-10/nzam%20ttbyq%20kwd%20albna%20als%60wdy1.pdf", type: "pdf",
    ar: { t: "نظام تطبيق كود البناء السعودي", d: "النظام الصادر بالمرسوم الملكي (م/43) — نسخة وزارة البلديات والإسكان." },
    en: { t: "SBC Application Law", d: "Royal Decree M/43 — MOMAH published copy." } },
  { cat: "code", url: "https://momah.gov.sa/sites/default/files/2025-10/allayht%20altnfydhyt%20lnzam%20ttbyq%20kwd%20albna%20als%60wdy.pdf", type: "pdf",
    ar: { t: "اللائحة التنفيذية لنظام تطبيق الكود", d: "التعريفات ومهام الجهات وإصدار التراخيص والتفتيش ومراحل التطبيق." },
    en: { t: "SBC Implementing Regulations", d: "Definitions, authority roles, permits, inspection and phasing." } },
  { cat: "code", url: "https://saudieng.sa/English/RegulationsAndProcedures/Pages/SBCGuidelines.aspx", type: "site",
    ar: { t: "الأدلة الاسترشادية لكود المباني السكنية (SBC 1101 / 1102)", d: "أدلة الهيئة السعودية للمهندسين لتطبيق كود المباني السكنية فئة R3." },
    en: { t: "SBC Residential Guidelines (SBC 1101 / 1102)", d: "SCE guidance for R3 residential buildings." } },

  // ---------- Balady & permits ----------
  { cat: "permits", url: "https://balady.gov.sa", type: "platform",
    ar: { t: "منصة بلدي", d: "رخص البناء، القرار المساحي، شهادات الإشغال، تصحيح الأوضاع وخدمات الأمانات." },
    en: { t: "Balady platform", d: "Building permits, survey decisions, occupancy, regularisation and municipal e-services." } },
  { cat: "permits", url: "https://balady.gov.sa/ar/all-products/10544", type: "site",
    ar: { t: "خدمات اعتماد المخططات", d: "الاعتماد الابتدائي والتفصيلي والنهائي لمخططات تقسيمات الأراضي." },
    en: { t: "Subdivision plan approvals", d: "Preliminary, detailed and final approval services." } },
  { cat: "permits", url: "https://momah.gov.sa/sites/default/files/2026-02/dlyl_ajraat_shhadt_amtthal_almbany_.pdf", type: "pdf",
    ar: { t: "دليل إجراءات شهادة امتثال المباني", d: "إجراءات ومتطلبات شهادة امتثال المباني — الإصدار 3." },
    en: { t: "Building Compliance Certificate guide", d: "Procedures and requirements — v3." } },
  { cat: "permits", url: "https://www.balady.gov.sa/ar/help-and-support/amana", type: "site",
    ar: { t: "دليل فروع الأمانات (بلدي)", d: "مواقع فروع الأمانات وأوقات العمل." },
    en: { t: "Amanat branch directory (Balady)", d: "Branch locations and working hours." } },

  // ---------- Municipal requirements ----------
  { cat: "municipal", url: "https://momah.gov.sa", type: "site",
    ar: { t: "وزارة البلديات والإسكان", d: "المرجع الرسمي لجميع الاشتراطات والأدلة البلدية." },
    en: { t: "Ministry of Municipalities & Housing (MOMAH)", d: "Official source for municipal requirements and guides." } },
  { cat: "municipal", url: "https://momah.gov.sa/sites/default/files/2024-07/ashtratat%20a%27nsha%20almbany%20alsknyt%20almnshwrt%20%60ly%20mwq%60%20alwzart%20.pdf", type: "pdf",
    ar: { t: "اشتراطات إنشاء المباني السكنية (2024)", d: "تصنيف المباني السكنية والمتطلبات التخطيطية والمعمارية." },
    en: { t: "Residential Building Requirements (2024)", d: "Classification, planning and architectural requirements." } },
  { cat: "municipal", url: "https://momah.gov.sa/sites/default/files/2025-07/alashtratat%20albldyt%20%20llmsan%60%2001.07.2025.pdf", type: "pdf",
    ar: { t: "الاشتراطات البلدية للمصانع (2025)", d: "متطلبات الترخيص والموقع والمتطلبات الفنية للمصانع." },
    en: { t: "Municipal Requirements for Factories (2025)", d: "Licensing, siting and technical requirements." } },
  { cat: "municipal", url: "https://momah.gov.sa/sites/default/files/2025-04/ashtratat%20almstwd%60at%20walmkhazn.pdf", type: "pdf",
    ar: { t: "اشتراطات المستودعات والمخازن (2025)", d: "النطاق والاستثناءات والمتطلبات المكانية والفنية." },
    en: { t: "Warehouses & Storage Requirements (2025)", d: "Scope, exemptions, spatial and technical rules." } },
  { cat: "municipal", url: "https://momah.gov.sa/sites/default/files/2024-10/ashtratat24_trkyb_a%27lwah_altaqt_alshmsyt_balmbany_walmnshat_mswdt_nskht_alakhyr1.3.pdf", type: "pdf",
    ar: { t: "اشتراطات تركيب ألواح الطاقة الشمسية بالمباني", d: "الإصدار الأول 2024." },
    en: { t: "Solar Panels on Buildings — Requirements", d: "First edition, 2024." } },
  { cat: "municipal", url: "https://momah.gov.sa/sites/default/files/2025-01/ashtratat%20alkhdmat%20alajtma%60yt.pdf", type: "pdf",
    ar: { t: "اشتراطات الخدمات الاجتماعية", d: "متطلبات مباني الخدمات الاجتماعية." },
    en: { t: "Social Services Facilities Requirements", d: "Requirements for social-service buildings." } },
  { cat: "municipal", url: "https://momah.gov.sa/sites/default/files/2026-06/alashtratat%20albldyt%20lmrakz%20albyanat%20altjaryt%20%2B%20qrar%20ala%60tmad_0.pdf", type: "pdf",
    ar: { t: "الاشتراطات البلدية لمراكز البيانات التجارية (2026)", d: "مع قرار الاعتماد." },
    en: { t: "Commercial Data Centres Requirements (2026)", d: "Including the approval decision." } },
  { cat: "municipal", url: "https://momah.gov.sa/sites/default/files/2024-09/ashtratat%20mhlat%20by%60%20mwad%20albna.pdf", type: "pdf",
    ar: { t: "اشتراطات محلات بيع مواد البناء", d: "المتطلبات المكانية والفنية والتشغيلية." },
    en: { t: "Building Materials Shops Requirements", d: "Spatial, technical and operational rules." } },
  { cat: "municipal", url: "https://momah.gov.sa/sites/default/files/2025-08/ashtratat%20tsryh%20ashghal%20rsyf%20m%60tmd.pdf", type: "pdf",
    ar: { t: "اشتراطات تصريح إشغال الأرصفة", d: "تنظيم استخدام الأرصفة للأنشطة التجارية." },
    en: { t: "Sidewalk Occupancy Permit Requirements", d: "Rules for commercial use of sidewalks." } },

  // ---------- Saudi Architecture ----------
  { cat: "identity", url: "https://architsaudi.dasc.gov.sa/ar", type: "platform",
    ar: { t: "العِمارة السعودية — الموقع الرسمي", d: "خريطة العمارة السعودية والطرز الـ19 والموجهات التصميمية." },
    en: { t: "Saudi Architecture — official site", d: "The architecture map, 19 styles and design guidelines." } },
  { cat: "identity", url: "https://architsaudi.dasc.gov.sa/ar/design-guidelines", type: "site",
    ar: { t: "الموجهات التصميمية لكل طراز", d: "صفحة كل طراز مع الأدلة التطبيقية (فلل، مبانٍ منخفضة) وخرائط التوزيع." },
    en: { t: "Design guidelines by style", d: "Per-style handbooks (villas, low-rise) and distribution maps." } },
  { cat: "identity", url: "https://architsaudi.dasc.gov.sa/ar/guides", type: "site",
    ar: { t: "أدلة العمارة السعودية", d: "مكتبة الأدلة والكتيبات الرسمية للتحميل." },
    en: { t: "Saudi Architecture guides", d: "Official handbooks library." } },
  { cat: "identity", url: "https://architsaudi.dasc.gov.sa/ar/design-studios", type: "site",
    ar: { t: "استديوهات التصميم", d: "الاستديوهات التابعة للأمانات وهيئات التطوير لمراجعة تطبيق الموجهات." },
    en: { t: "Design studios", d: "Studios that review guideline compliance." } },
  { cat: "identity", url: "https://architsaudi.dasc.gov.sa/ar/faqs", type: "site",
    ar: { t: "الأسئلة الشائعة — العمارة السعودية", d: "متطلبات الإرفاق مع الرخصة والتطبيق على المباني القائمة." },
    en: { t: "Saudi Architecture FAQs", d: "Submission attachments, existing buildings and more." } },
  { cat: "identity", url: "https://www.rcmc.gov.sa", type: "site",
    ar: { t: "عمارة مكة المكرمة والمشاعر المقدسة", d: "طراز معماري خاص — الهيئة الملكية لمدينة مكة المكرمة والمشاعر المقدسة." },
    en: { t: "Makkah & Holy Sites architecture", d: "Special style — Royal Commission for Makkah City and Holy Sites." } },

  // ---------- Profession ----------
  { cat: "profession", url: "https://saudieng.sa", type: "site",
    ar: { t: "الهيئة السعودية للمهندسين", d: "الاعتماد المهني والعضويات والاستعلام عن المكاتب، ومنصة «معتمد» للتعاملات الهندسية." },
    en: { t: "Saudi Council of Engineers (SCE)", d: "Accreditation, membership, firm lookup and the Mutamad platform." } },
  { cat: "profession", url: "https://saudieng.sa/Admin/NPDepartmentsDocs/Professional-Accreditation-Guide-for-Engineering-Categories.pdf", type: "pdf",
    ar: { t: "دليل الاعتماد المهني للفئات الهندسية (2024)", d: "معايير التسجيل والتصنيف المهني." },
    en: { t: "Professional Accreditation Guide (2024)", d: "Registration and classification criteria." } },

  // ---------- Safety ----------
  { cat: "safety", url: "https://998.gov.sa", type: "site",
    ar: { t: "المديرية العامة للدفاع المدني", d: "اللوائح والاشتراطات والخدمات." },
    en: { t: "General Directorate of Civil Defense", d: "Regulations, requirements and services." } },
  { cat: "safety", url: "https://salama.998.gov.sa", type: "platform",
    ar: { t: "منصة سلامة", d: "تراخيص السلامة وشهادات تركيب أنظمة الوقاية من الحريق." },
    en: { t: "Salama platform", d: "Safety licences and fire-protection certificates." } },

  // ---------- Sustainability ----------
  { cat: "sustain", url: "https://momah.gov.sa/ar/news/sustainable-building-entails", type: "site",
    ar: { t: "برنامج البناء المستدام — نظام تقييم الاستدامة", d: "تقييم المباني السكنية والتجارية والمجتمعات بخمسة مستويات." },
    en: { t: "Sustainable Building Program", d: "Five-level sustainability rating for buildings and communities." } },

  // ---------- Legislation ----------
  { cat: "legal", url: "https://www.uqn.gov.sa", type: "site",
    ar: { t: "جريدة أم القرى", d: "الجريدة الرسمية للأنظمة واللوائح والقرارات." },
    en: { t: "Umm Al-Qura Gazette", d: "Official gazette for laws and regulations." } },
  { cat: "legal", url: "https://open.data.gov.sa/ar/home", type: "platform",
    ar: { t: "منصة البيانات المفتوحة", d: "بيانات حكومية مفتوحة للتخطيط والتحليل." },
    en: { t: "Open Data platform", d: "Government open data for planning and analysis." } },

  // ---------- International ----------
  { cat: "intl", url: "https://www.iccsafe.org", type: "site",
    ar: { t: "International Code Council (ICC)", d: "الأكواد الدولية التي بُني عليها كود البناء السعودي 2018." },
    en: { t: "International Code Council (ICC)", d: "The I-Codes that the SBC 2018 is based on." } },
  { cat: "intl", url: "https://www.iso.org/standard/68078.html", type: "site",
    ar: { t: "ISO 19650 — إدارة المعلومات بـ BIM", d: "المعيار الدولي لتنظيم ورقمنة معلومات المباني." },
    en: { t: "ISO 19650 — BIM information management", d: "International standard for BIM information." } },
 {cat:"permits",type:"pdf",url:"https://momah.gov.sa/sites/default/files/2025-06/GetFileAttachment-17.pdf",ar:{t:"الدليل الإجرائي لتأهيل المكاتب والشركات الاستشارية الهندسية (2025)",d:"إجراءات ومتطلبات تأهيل المكاتب الهندسية لدى الوزارة."},en:{t:"Procedural guide for qualifying engineering consultancies (2025)",d:"MOMAH requirements and steps for qualifying engineering offices."}},
 {cat:"intl",type:"site",url:"https://www.dm.gov.ae/municipality-business/building-publications/",ar:{t:"بلدية دبي — منشورات اشتراطات البناء",d:"أدلة واشتراطات ومواصفات البناء في دبي، منها كود دبي للبناء والمباني الخضراء."},en:{t:"Dubai Municipality — building regulation publications",d:"Dubai building regulations, specifications, Dubai Building Code and green building rules."}},
 {cat:"intl",type:"site",url:"https://www.iccsafe.org/about/overview/international-code-adoption-tool/",ar:{t:"أداة الأكواد العالمية (ICC)",d:"تعرّف على كود البناء المعتمد في كل دولة ومصدره الرسمي."},en:{t:"Global Building Codes tool (ICC)",d:"Which building code each country uses, and where to find it."}}

];

/* 19 styles of the Saudi Architecture map + the special Makkah style */
window.STYLES = [
  { ar: "العِمارة النجدية", en: "Central Najdi", region: "central", url: "https://architsaudi.dasc.gov.sa/ar/central-najdi-architecture" },
  { ar: "العِمارة النجدية الشمالية", en: "Northern Najdi", region: "north", url: "https://architsaudi.dasc.gov.sa/ar/northern-najdi-architecture" },
  { ar: "العِمارة النجدية الشرقية", en: "Eastern Najdi", region: "east", url: "https://architsaudi.dasc.gov.sa/ar/eastern-najdi-architecture" },
  { ar: "العِمارة الحجازية الساحلية", en: "Hejazi Coastal", region: "west", url: "https://architsaudi.dasc.gov.sa/ar/hejazi-coastal-architecture" },
  { ar: "عِمارة المدينة المنورة", en: "Madinah", region: "west", url: "https://architsaudi.dasc.gov.sa/ar/inner-city-architecture" },
  { ar: "عِمارة ريف المدينة المنورة", en: "Rural Madinah", region: "west", url: "https://architsaudi.dasc.gov.sa/ar/rural-medina-architecture" },
  { ar: "عِمارة الطائف", en: "Taif Highlands", region: "west", url: "https://architsaudi.dasc.gov.sa/ar/taif-highlands-architecture" },
  { ar: "عِمارة ساحل تبوك", en: "Tabuk Coast", region: "north", url: "https://architsaudi.dasc.gov.sa/ar/design-guidelines/%D8%B9%D9%90%D9%85%D9%8E%D8%A7%D8%B1%D9%8E%D8%A9-%D8%B3%D8%A7%D8%AD%D9%84-%D8%AA%D8%A8%D9%88%D9%83" },
  { ar: "عِمارة جبال السروات", en: "Sarawat Mountains", region: "south", url: "https://architsaudi.dasc.gov.sa/ar/sarawat-mountains-architecture" },
  { ar: "عِمارة أصدار عسير", en: "Asdar Asir", region: "south", url: "https://architsaudi.dasc.gov.sa/ar/asdar-asir-architecture" },
  { ar: "عِمارة مرتفعات أبها", en: "Abha Highlands", region: "south", url: "https://architsaudi.dasc.gov.sa/ar/design-guidelines/%D8%B9%D9%90%D9%85%D9%8E%D8%A7%D8%B1%D9%8E%D8%A9-%D9%85%D8%B1%D8%AA%D9%81%D8%B9%D8%A7%D8%AA-%D8%A3%D8%A8%D9%87%D8%A7" },
  { ar: "عِمارة ساحل تهامة", en: "Tihamah Coast", region: "south", url: "https://architsaudi.dasc.gov.sa/ar/tihamah-coastal-architecture" },
  { ar: "عِمارة سفوح تهامة", en: "Tihamah Foothills", region: "south", url: "https://architsaudi.dasc.gov.sa/ar/tihamah-hills-architecture" },
  { ar: "عِمارة بيشة الصحراوية", en: "Bisha Desert", region: "south", url: "https://architsaudi.dasc.gov.sa/ar/design-guidelines/%D8%B9%D9%90%D9%85%D9%8E%D8%A7%D8%B1%D9%8E%D8%A9-%D8%A8%D9%8A%D8%B4%D8%A9-%D8%A7%D9%84%D8%B5%D8%AD%D8%B1%D8%A7%D9%88%D9%8A%D8%A9" },
  { ar: "عِمارة جزر فرسان", en: "Farasan Islands", region: "south", url: "https://architsaudi.dasc.gov.sa/ar/farsan-islands-architecture" },
  { ar: "عِمارة نجران", en: "Najran", region: "south", url: "https://architsaudi.dasc.gov.sa/ar/najran-architecture" },
  { ar: "عِمارة القطيف", en: "Qatif", region: "east", url: "https://architsaudi.dasc.gov.sa/ar/design-guidelines/%D8%B9%D9%90%D9%85%D9%8E%D8%A7%D8%B1%D9%8E%D8%A9-%D8%A7%D9%84%D9%82%D8%B7%D9%8A%D9%81-0" },
  { ar: "عِمارة واحات الأحساء", en: "Al-Ahsa Oases", region: "east", url: "https://architsaudi.dasc.gov.sa/ar/Al-Ahsa-oasis-architecture" },
  { ar: "عِمارة الساحل الشرقي", en: "Eastern Coast", region: "east", url: "https://architsaudi.dasc.gov.sa/ar/design-guidelines/%D8%B9%D9%90%D9%85%D9%8E%D8%A7%D8%B1%D9%8E%D8%A9-%D8%A7%D9%84%D8%B3%D8%A7%D8%AD%D9%84-%D8%A7%D9%84%D8%B4%D8%B1%D9%82%D9%8A" },
  { ar: "عِمارة مكة المكرمة والمشاعر المقدسة (طراز خاص)", en: "Makkah & Holy Sites (special)", region: "west", url: "https://www.rcmc.gov.sa", special: true }
];

/* 17 Amanat. url = official site where verified; otherwise the MOMAH amanat directory */
window.AMANAT = [
  { ar: "أمانة منطقة الرياض", en: "Riyadh Region", region: "central", url: "https://www.alriyadh.gov.sa" },
  { ar: "أمانة محافظة جدة", en: "Jeddah Governorate", region: "west", url: "https://www.jeddah.gov.sa" },
  { ar: "أمانة العاصمة المقدسة", en: "Holy Makkah", region: "west", url: "https://www.holymakkah.gov.sa" },
  { ar: "أمانة منطقة المدينة المنورة", en: "Madinah Region", region: "west", url: "https://www.amana-md.gov.sa" },
  { ar: "أمانة محافظة الطائف", en: "Taif Governorate", region: "west", url: "https://www.taifcity.gov.sa" },
  { ar: "أمانة المنطقة الشرقية", en: "Eastern Province", region: "east", url: "https://www.eamana.gov.sa" },
  { ar: "أمانة محافظة الأحساء", en: "Al-Ahsa Governorate", region: "east", url: "https://www.alhasa.gov.sa" },
  { ar: "أمانة محافظة حفر الباطن", en: "Hafr Al-Batin Governorate", region: "east", url: "https://momah.gov.sa/ar/branches-secretariat" },
  { ar: "أمانة منطقة القصيم", en: "Qassim Region", region: "central", url: "https://www.qassim.gov.sa" },
  { ar: "أمانة منطقة حائل", en: "Hail Region", region: "north", url: "https://www.amanathail.gov.sa" },
  { ar: "أمانة منطقة الجوف", en: "Al-Jouf Region", region: "north", url: "https://www.amanataljouf.gov.sa" },
  { ar: "أمانة منطقة الحدود الشمالية", en: "Northern Borders", region: "north", url: "https://momah.gov.sa/ar/branches-secretariat" },
  { ar: "أمانة منطقة تبوك", en: "Tabuk Region", region: "north", url: "https://momah.gov.sa/ar/branches-secretariat" },
  { ar: "أمانة منطقة عسير", en: "Asir Region", region: "south", url: "https://www.ars.gov.sa" },
  { ar: "أمانة منطقة الباحة", en: "Al-Baha Region", region: "south", url: "https://momah.gov.sa/ar/branches-secretariat" },
  { ar: "أمانة منطقة جازان", en: "Jazan Region", region: "south", url: "https://momah.gov.sa/ar/branches-secretariat" },
  { ar: "أمانة منطقة نجران", en: "Najran Region", region: "south", url: "https://momah.gov.sa/ar/branches-secretariat" }
];

window.JOURNEY = [
  { ar: ["الصك والقرار المساحي", "تأكد من سريان الصك وحداثة القرار المساحي ومطابقته للطبيعة؛ منه تُستخرج الارتدادات ونسبة البناء وعدد الأدوار المسموح."], en: ["Deed & survey decision", "Check the deed is valid and the survey decision is recent and matches the site; setbacks, coverage and floors come from it."], u: "https://balady.gov.sa" },
  { ar: ["التصميم وفق الكود والاشتراطات", "صمّم وفق كود البناء السعودي والاشتراطات البلدية لنوع المبنى، وراجع متطلبات الوقاية من الحريق للاستخدام."], en: ["Design to the code", "Design to the Saudi Building Code and the municipal requirements for the building type, including fire-protection by occupancy."], u: "https://www.sbc.gov.sa" },
  { ar: ["تطبيق موجهات العمارة السعودية", "حدد الطراز المعتمد لمدينتك، وطبّق موجهاته في الواجهات، وجهّز ملف تطبيق الموجهات ولوحة الألوان والخامات."], en: ["Apply Saudi Architecture guidelines", "Identify your city's approved style, apply its guidelines to the facades and prepare the guideline file and material board."], u: "https://architsaudi.dasc.gov.sa/ar/design-guidelines" },
  { ar: ["المخططات الإنشائية والكهروميكانيكية", "مخططات إنشائية مع تقرير التربة، ومخططات الكهرباء والصحي والتكييف، منسّقة مع المعماري دون تعارضات."], en: ["Structural & MEP drawings", "Structural drawings with the soil report and coordinated MEP drawings, free of clashes with the architecture."], u: "https://www.sbc.gov.sa" },
  { ar: ["الفحص الآلي / شهادة المطابقة", "في الأمانات التي تطبّق الفحص الآلي للتصاميم (مثل جدة)، تُرفع الملفات بالمعايير المطلوبة حتى تجتاز وتصدر شهادة مطابقة التصاميم."], en: ["Automated check / compliance certificate", "Where the Amanah runs automated design checking (e.g. Jeddah), files are uploaded to its standards until they pass and the certificate is issued."], u: "https://www.jeddah.gov.sa" },
  { ar: ["الرفع على منصة بلدي", "يرفع المكتب الهندسي المؤهل الطلب على خدمة رخصة البناء، ثم تُعالج الملاحظات حتى الاعتماد وسداد الرسوم وإصدار الرخصة."], en: ["Submit on Balady", "The qualified engineering office submits the building-permit request, resolves comments, pays the fees and the permit is issued."], u: "https://balady.gov.sa/ar/all-products/10544" },
  { ar: ["الإشراف على التنفيذ", "مكتب إشراف معتمد يتابع التنفيذ وفق المخططات المعتمدة والكود، ويلتزم بموجهات الهوية في الواجهات المنفذة."], en: ["Construction supervision", "An accredited supervising office follows construction against the approved drawings, the code and the identity guidelines."], u: "https://saudieng.sa" },
  { ar: ["الإشغال وشهادة الامتثال", "بعد اكتمال التنفيذ: شهادات الإشغال والسلامة، وشهادة امتثال المباني للمباني الواقعة على الشوارع التجارية المشمولة."], en: ["Occupancy & compliance certificate", "After completion: occupancy and safety certificates, and the building-compliance certificate for buildings on covered commercial streets."], u: "https://momah.gov.sa/sites/default/files/2026-02/dlyl_ajraat_shhadt_amtthal_almbany_.pdf" }
];

/* ---------- قاموس المصطلحات ---------- */
window.GLOSSARY = [
  ["كود البناء السعودي", "Saudi Building Code (SBC)", "مجموعة الأكواد الملزمة للتصميم والتنفيذ في المملكة، ومنها SBC 201 (العام) و1101/1102 (السكني)."],
  ["القرار المساحي", "Survey decision", "وثيقة تحدد أبعاد القطعة وحدودها ومساحتها على الطبيعة وفق المخطط المعتمد."],
  ["الصك", "Title deed", "وثيقة إثبات الملكية العقارية."],
  ["نسبة البناء", "Building coverage", "نسبة مسطح الدور الأرضي إلى مساحة الأرض."],
  ["معامل البناء", "Floor Area Ratio (FAR)", "إجمالي المسطحات المبنية مقسوماً على مساحة الأرض."],
  ["الارتداد", "Setback", "المسافة الإلزامية بين حد الملكية وخط البناء."],
  ["الملحق العلوي", "Roof annex", "بناء جزئي على السطح بنسبة محددة من مسطح الدور الذي تحته."],
  ["الطراز المعماري", "Architectural style", "أحد طرز العمارة السعودية الـ19 المعتمدة حسب المنطقة."],
  ["الموجهات التصميمية", "Design guidelines", "قواعد تطبيق الطراز: الكتلة، الفتحات، الزخارف، الألوان والخامات."],
  ["الروشان", "Rawshan", "مشربية خشبية بارزة مميزة للعمارة الحجازية."],
  ["المشربية", "Mashrabiya", "شبك خشبي للتهوية والخصوصية."],
  ["الطابع العمراني", "Urban character", "الصورة البصرية المميزة لمنطقة أو مدينة."],
  ["رخصة البناء", "Building permit", "الترخيص النظامي لبدء أعمال البناء."],
  ["تصحيح الوضع", "Status regularisation", "معالجة وضع مبنى قائم مخالف أو غير مرخص."],
  ["شهادة الامتثال", "Compliance certificate", "شهادة تؤكد التزام المبنى القائم بالاشتراطات، خاصة على الشوارع التجارية."],
  ["شهادة الإشغال", "Occupancy certificate", "شهادة صلاحية المبنى للاستخدام بعد التنفيذ."],
  ["المكتب المصمم", "Design office", "المكتب الهندسي المؤهل المسؤول عن المخططات."],
  ["المكتب المشرف", "Supervising office", "المكتب المسؤول عن الإشراف على التنفيذ وفق المعتمد."],
  ["الاستخدام / الإشغال", "Occupancy group", "تصنيف المبنى حسب استخدامه (سكني، تجاري، صناعي...)."],
  ["مخرج الطوارئ", "Means of egress", "مسار آمن ومستمر للخروج من المبنى عند الطوارئ."],
  ["مسافة الوصول للمخرج", "Travel distance", "أقصى مسافة يقطعها الشخص للوصول إلى مخرج."],
  ["الوصول الشامل", "Universal access", "تصميم يتيح استخدام المبنى لذوي الإعاقة وكبار السن."],
  ["العزل الحراري", "Thermal insulation", "متطلبات كفاءة الطاقة في الغلاف الخارجي (SBC 601/602)."],
  ["نمذجة معلومات البناء", "BIM", "نموذج رقمي ثلاثي الأبعاد غني بالبيانات للمبنى طوال دورة حياته."],
  ["IFC", "Industry Foundation Classes", "صيغة مفتوحة لتبادل نماذج BIM بين البرامج والمنصات."],
  ["كشف التعارضات", "Clash detection", "اكتشاف تعارض العناصر بين التخصصات قبل التنفيذ."],
  ["LOD", "Level of Development", "مستوى تفصيل واعتمادية عناصر النموذج."],
  ["تقرير التربة", "Geotechnical report", "دراسة خصائص التربة لتصميم الأساسات."],
  ["المسقط الأفقي", "Floor plan", "رسم أفقي يوضح توزيع الفراغات في دور."],
  ["الواجهة", "Elevation", "رسم يوضح المظهر الخارجي لجهة من المبنى."],
  ["القطاع", "Section", "رسم رأسي يقطع المبنى ليظهر الارتفاعات والطبقات."],
  ["الموقع العام", "Site plan", "رسم يوضح المبنى داخل حدود الأرض والشوارع والمواقف."],
  ["جدول المساحات", "Area schedule", "حصر مسطحات كل دور ومقارنتها بالمسموح."],
  ["لوحة الألوان والخامات", "Colour & material board", "لوحة توضح الألوان والمواد المعتمدة للواجهات."],
  ["الدور الميزانين", "Mezzanine", "دور وسيط جزئي داخل ارتفاع دور."],
  ["المخطط التفصيلي", "Detailed layout plan", "مخطط تقسيم الأراضي واستعمالاتها وشبكة الطرق."]
];

/* ---------- فيديوهات تعليمية (روابط بحث يوتيوب تبقى محدثة دائماً) ---------- */
window.VIDEOS = [
  { ic: "▶", ar: ["شرح كود البناء السعودي", "مقدمة وأجزاء الكود وكيف تقرأه"], en: ["Saudi Building Code explained", "Overview and how to read it"], q: "شرح كود البناء السعودي SBC" },
  { ic: "▶", ar: ["رخصة البناء على منصة بلدي", "خطوات الطلب والمرفقات والملاحظات"], en: ["Building permit on Balady", "Steps, attachments and comments"], q: "شرح اصدار رخصة بناء منصة بلدي" },
  { ic: "▶", ar: ["موجهات العمارة السعودية", "تطبيق الطرز الـ19 وملف الموجهات"], en: ["Saudi Architecture guidelines", "Applying the 19 styles"], q: "موجهات العمارة السعودية شرح تطبيق" },
  { ic: "▶", ar: ["العمارة الحجازية", "الرواشين والكتلة والتفاصيل"], en: ["Hejazi architecture", "Rawashin, massing and details"], q: "العمارة الحجازية الرواشين تصميم" },
  { ic: "▶", ar: ["شهادة امتثال المباني", "المتطلبات والإجراءات"], en: ["Building compliance certificate", "Requirements and steps"], q: "شهادة امتثال المباني بلدي شرح" },
  { ic: "▶", ar: ["الفحص الآلي للمخططات BIM", "تجهيز الملفات للفحص الآلي في الأمانات"], en: ["Automated BIM checking", "Preparing files for Amanah checks"], q: "منصة معتمد امانة جدة فحص المخططات BIM" },
  { ic: "▶", ar: ["Revit معماري بالعربي", "من الصفر حتى الإخراج"], en: ["Revit architecture (Arabic)", "From zero to sheets"], q: "دورة ريفيت معماري كاملة بالعربي" },
  { ic: "▶", ar: ["AutoCAD للمعماريين", "رسم ومعايير الطبقات"], en: ["AutoCAD for architects", "Drafting and layer standards"], q: "دورة اوتوكاد معماري كاملة بالعربي" },
  { ic: "▶", ar: ["Lumion إظهار واقعي", "إضاءة وخامات ولقطات"], en: ["Lumion photoreal rendering", "Lighting, materials, shots"], q: "شرح لوميون اظهار معماري احترافي" },
  { ic: "▶", ar: ["Unreal Engine للمعماريين", "Twinmotion وUnreal للإظهار"], en: ["Unreal Engine for architects", "Real-time visualisation"], q: "unreal engine architecture visualization tutorial" },
  { ic: "▶", ar: ["الدفاع المدني ومنصة سلامة", "اشتراطات الحماية من الحريق"], en: ["Civil Defense & Salama", "Fire-protection requirements"], q: "اشتراطات الدفاع المدني منصة سلامة شرح" },
  { ic: "▶", ar: ["الذكاء الاصطناعي في العمارة", "أدوات تسرّع التصميم والإظهار"], en: ["AI in architecture", "Tools that speed up design"], q: "الذكاء الاصطناعي في التصميم المعماري" },
  { ic: "▶", ar: ["حساب مسطحات البناء", "نسبة البناء والملاحق والارتدادات"], en: ["Built-up area calculation", "Coverage, annexes, setbacks"], q: "حساب مسطحات البناء نسبة البناء الملحق" },
  { ic: "▶", ar: ["اختبار الهيئة السعودية للمهندسين", "الاعتماد المهني والاختبار"], en: ["SCE accreditation exam", "Professional accreditation"], q: "اختبار الاعتماد المهني الهيئة السعودية للمهندسين" }
];

/* ---------- خارج المملكة ---------- */
window.INTL = [
  { k: "ae-dxb", ar: "الإمارات — دبي", en: "UAE — Dubai", l: [
    ["منشورات اشتراطات البناء — بلدية دبي", "Building regulation publications — Dubai Municipality", "https://www.dm.gov.ae/municipality-business/building-publications/"],
    ["خطوات رخصة البناء — بلدية دبي", "Building permit steps — Dubai Municipality", "https://dm.gov.ae/building-permit-steps/"]] },
  { k: "ae-auh", ar: "الإمارات — أبوظبي وبقية الإمارات", en: "UAE — Abu Dhabi & other emirates", l: [
    ["أكواد الإمارات (ICC) — كل إمارة لها كودها", "UAE codes overview (ICC) — each emirate enforces its own", "https://www.iccsafe.org/international/global-building-codes/united-arab-emirates/"]] },
  { k: "gcc", ar: "قطر / الكويت / البحرين / عُمان", en: "Qatar / Kuwait / Bahrain / Oman", l: [
    ["أداة الأكواد العالمية: كود كل دولة ومصدره الرسمي (ICC)", "Global Building Codes tool: each country's code & source (ICC)", "https://www.iccsafe.org/about/overview/international-code-adoption-tool/"]] },
  { k: "other", ar: "دولة أخرى", en: "Another country", l: [
    ["أداة الأكواد العالمية حسب الدولة (ICC)", "Global Building Codes tool by country (ICC)", "https://www.iccsafe.org/about/overview/international-code-adoption-tool/"],
    ["مجلس الكود الدولي ICC (IBC وغيرها)", "International Code Council (IBC etc.)", "https://www.iccsafe.org"],
    ["ISO 19650 — إدارة معلومات BIM", "ISO 19650 — BIM information management", "https://www.iso.org/standard/68078.html"]] }
];

/* ==========================================================
   OFFICE — الجهة المرخصة التي تُقدَّم الخدمات من خلالها
   عند الانتقال لجهة جديدة: عدّل الاسم والأرقام هنا فقط.
   cr = رقم السجل التجاري · lic = رقم ترخيص المكتب الهندسي (يظهران فقط إذا عُبئا)
   contracting = true يُظهر خدمة التنفيذ (قسم المقاولات) عند موافقة المكتب
   ========================================================== */
window.OFFICE = {
  ar: { name: "مكتب المرحلة الأولى للاستشارات الهندسية", short: "مكتب المرحلة الأولى", city: "جدة", role: "مدير قسم التصميم المعماري" },
  en: { name: "ALMARHALA ALOULA Engineering Consultants", short: "ALMARHALA ALOULA", city: "Jeddah", role: "Head of Architectural Design" },
  wa: "966507766852",
  cr: "4030415206", lic: "5100001025",
  phone: "+966 12 612 4414", email: "office@firstphase.net", web: "https://firstphase.net/",
  addr: { ar: "عمرو بن أبي وقاص، حي الرحمانية، جدة 23763", en: "Amr Ibn Abi Waqqas St, Al-Rahmaniyah, Jeddah 23763" },
  contracting: true,
  contractor: { ar: "مؤسسة تجويد البناء للتعمير", en: "Tajweed Al-Binaa Construction Est.", web: "https://taajweed.com/" }
};

/* ==========================================================
   PARTNERS — مساحات الشركاء/الرعاة (مقاولون، موردون...)
   لا تُعرض إلا إذا أُضيفت عناصر هنا. ضعها فقط بعد عقد رسمي عبر جهة مرخصة.
   مثال:
   { ar:{n:"قسم المقاولات — مكتب المرحلة الأولى", d:"تنفيذ الفلل والمباني السكنية"}, en:{n:"...", d:"..."},
     url:"https://...", wa:"9665xxxxxxx", tag:"contracting", sponsored:true }
   ========================================================== */
