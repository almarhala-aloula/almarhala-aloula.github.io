/* =========================================================
   المرجع الهندسي السعودي — مركز المعرفة (مكتب المرحلة الأولى)
   ========================================================= */
(() => {
  if (!document.getElementById("hub")) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem("fp_" + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("fp_" + k, JSON.stringify(v)); } catch {} }
  };
  const T = { ar: {
 "all": "الكل",
 "ao_ai": "المراجعة الآلية الكاملة للمخططات بالذكاء الاصطناعي قادمة في الإصدار القادم — حالياً يراجعها مهندس فعلي.",
 "ao_check": "قائمة تدقيق ذاتي لمخططاتك",
 "ao_copy": "نسخ التقرير",
 "ao_far": "معامل البناء",
 "ao_fp": "مسطح الدور",
 "ao_hint": "علّم على كل بند تأكدت منه في مخططاتك. البنود غير المعلّمة تُرسل تلقائياً ضمن طلب المراجعة.",
 "ao_mk": "مكة المكرمة لها طراز خاص — تأكد من اشتراطات الهيئة الملكية.",
 "ao_print": "طباعة / PDF",
 "ao_refs": "المراجع الرسمية لحالتك",
 "ao_req": "اطلب مراجعة احترافية لمخططاتك",
 "ao_score": (a, b) => `اجتزت ${a} من ${b} بنداً`,
 "ao_title": "تقرير مشروعك",
 "ao_tot": "إجمالي تقريبي",
 "as_style_unknown": "لا أعرف / حدده لي",
 "c_an": "مسطح الملحق",
 "c_far": "معامل البناء (FAR)",
 "c_fp": "مسطح الدور",
 "c_tot": "إجمالي المسطحات",
 "chk": [
  "صك الملكية ساري ومطابق لبيانات المالك",
  "القرار المساحي حديث ومطابق للطبيعة",
  "المخطط المعماري: مساقط وواجهات وقطاعات وجدول مساحات",
  "تطبيق موجهات العمارة السعودية للطراز المعتمد",
  "لوحة الألوان والخامات وملف تطبيق الموجهات",
  "المخططات الإنشائية وتقرير التربة",
  "مخططات الكهرباء والصحي والتكييف",
  "متطلبات الوقاية من الحريق حسب الاستخدام",
  "مواقف السيارات وفق الاشتراطات",
  "تدقيق تسمية الطبقات والملفات وفق دليل الأمانة"
 ],
 "copied": "تم نسخ الرابط",
 "noResult": "لا توجد نتائج — جرّب كلمة أخرى.",
 "open": "فتح",
 "stages": {
  "new": "رخصة بناء جديدة",
  "reg": "تصحيح وضع مبنى قائم",
  "add": "إضافة / ترميم",
  "cert": "شهادة مطابقة التصاميم (الفحص الآلي)",
  "comp": "شهادة امتثال مبنى قائم",
  "ident": "واجهات وهوية عمرانية فقط"
 },
 "types": {
  "villa": "فيلا سكنية",
  "resb": "عمارة سكنية",
  "comm": "مبنى تجاري / معارض",
  "mixed": "متعدد الاستخدامات",
  "ind": "مصنع",
  "wh": "مستودع",
  "social": "خدمات اجتماعية",
  "dc": "مركز بيانات"
 },
 "vd_go": "شاهد على يوتيوب",
 "r_central": "الوسطى",
 "r_west": "الغربية",
 "r_east": "الشرقية",
 "r_north": "الشمالية",
 "r_south": "الجنوبية"
} };
  T.ar.wa_rev = (o) => `السلام عليكم، أرغب في *مراجعة مخططاتي* عن طريق ${o.name}.`;
  T.ar.copied = "تم نسخ الرابط";
  const L = "ar";
  const t = k => T[L][k] ?? k;
  const waLink = msg => `https://wa.me/${window.HUB_WA}?text=${encodeURIComponent(msg)}`;
  const TYPE_REF = { villa: [9], resb: [9], comm: [6, 26], mixed: [9, 6, 26], ind: [10, 26], wh: [11, 26], social: [13, 26], dc: [14, 26] };
  const R = i => REFERENCES[i];
  const byUrl = u => REFERENCES.find(r => r.url === u);
  const CHK = {
    ar: {
      base: ["الارتدادات ونسبة البناء وعدد الأدوار مطابقة للقرار المساحي واشتراطات المنطقة", "جدول المساحات يطابق المساقط ولا يتجاوز المسموح (بما فيه الملحق والبروزات)", "ارتفاعات الأدوار والدرج (القائمة والنائمة والعرض والدرابزين) وفق كود البناء", "مخارج الطوارئ ومسافات الوصول وعرض الممرات حسب الاستخدام", "التهوية والإضاءة الطبيعية للغرف والحمامات والمطابخ", "متطلبات الوصول الشامل لذوي الإعاقة حيث تنطبق", "العزل الحراري للغلاف وكفاءة الطاقة (SBC 601/602)", "مواقف السيارات بالعدد والأبعاد المطلوبة", "تنسيق المعماري مع الإنشائي والكهروميكانيكي دون تعارضات", "تسمية الطبقات والملفات وفق دليل الأمانة"],
      villa: ["خصوصية الجيران: ارتفاع الأسوار ومواقع النوافذ المطلة", "نسبة الملحق العلوي ومساحته من الدور الذي تحته"],
      resb: ["الفصل بين الوحدات ومتطلبات الحريق بين الشقق", "المصعد والدرج وعدد المخارج حسب عدد الأدوار", "خزانات المياه وغرف الخدمات والعدادات"],
      comm: ["الواجهات التجارية واللوحات وفق اشتراطات الأمانة", "متطلبات الدفاع المدني ومنصة سلامة للاستخدام التجاري", "مواقف العملاء ومداخل التحميل والتنزيل"],
      mixed: ["فصل مداخل ومسارات السكن عن التجاري", "فصل الحريق بين الاستخدامات المختلفة", "مواقف كل استخدام على حدة"],
      ind: ["الاشتراطات البلدية للمصانع: الارتدادات والمساحات المكشوفة", "تصنيف خطورة النشاط ومتطلبات الحريق", "المرافق العمالية والسلامة المهنية"],
      wh: ["اشتراطات المستودعات: الارتفاعات وأبواب التحميل", "تخزين المواد حسب خطورتها ومتطلبات الإطفاء"],
      social: ["اشتراطات الخدمات الاجتماعية الخاصة بالنشاط", "الوصول الشامل والمواقف"],
      dc: ["الاشتراطات البلدية لمراكز البيانات التجارية", "التبريد والطاقة الاحتياطية والسلامة"],
      ident: ["الواجهات بالطراز المعتمد: نسب الكتلة والفتحات والعناصر المميزة", "لوحة الألوان والخامات ضمن المسموح للطراز", "ملف تطبيق الموجهات التصميمية مكتمل البنود"],
      cert: ["الملف منظم وفق دليل الفحص الآلي للأمانة (الطبقات/العناصر/المعاملات)", "إزالة العناصر غير اللازمة والطبقات الفارغة قبل الرفع", "مراجعة تقرير الفحص السابق ومعالجة كل ملاحظة"],
      reg: ["رفع الوضع القائم بدقة ومطابقته للصك والقرار المساحي", "حصر المخالفات وطريقة معالجتها"],
      comp: ["مطابقة الواجهة لاشتراطات شهادة الامتثال على الشوارع التجارية", "اللوحات والمظلات والأرصفة وفق الاشتراطات"],
      add: ["أثر الإضافة على المسطحات المسموحة", "سلامة الإنشاء القائم لتحمل الإضافة (تقرير إنشائي)"]
    },
    en: {
      base: ["Setbacks, coverage and floors match the survey decision and zoning", "Area table matches the plans and stays within allowances (incl. annex & projections)", "Floor heights and stairs (riser, tread, width, guards) per the SBC", "Exits, travel distances and corridor widths per occupancy", "Natural light and ventilation for rooms, baths and kitchens", "Accessibility requirements where applicable", "Envelope insulation and energy efficiency (SBC 601/602)", "Parking count and dimensions", "Architecture coordinated with structure and MEP, no clashes", "Layer and file naming per the Amanah guide"],
      villa: ["Neighbour privacy: fence heights and overlooking windows", "Roof-annex ratio relative to the floor below"],
      resb: ["Separation and fire rating between apartments", "Lift, stairs and number of exits for the height", "Water tanks, service rooms and meters"],
      comm: ["Shopfronts and signage per Amanah requirements", "Civil Defense / Salama requirements for commercial use", "Customer parking and loading access"],
      mixed: ["Separate residential and commercial entrances", "Fire separation between uses", "Parking for each use"],
      ind: ["Municipal requirements for factories: setbacks and open areas", "Hazard classification and fire requirements", "Worker facilities and occupational safety"],
      wh: ["Warehouse requirements: heights and loading doors", "Storage by hazard and suppression requirements"],
      social: ["Social-services requirements for the activity", "Accessibility and parking"],
      dc: ["Municipal requirements for commercial data centres", "Cooling, backup power and safety"],
      ident: ["Facades in the approved style: massing, openings, signature elements", "Colours and materials within the style palette", "Guideline-application file complete"],
      cert: ["File organised per the Amanah automated-check guide (layers/elements/parameters)", "Remove unused elements and empty layers before upload", "Address every comment in the previous check report"],
      reg: ["Accurate as-built survey matching deed and survey decision", "List violations and how each is resolved"],
      comp: ["Facade meets compliance-certificate rules on commercial streets", "Signs, canopies and sidewalks per requirements"],
      add: ["Impact of the addition on allowed areas", "Existing structure can carry the addition (structural report)"]
    }
  };
  let asState = store.get("asState", { where: "ksa", am: 1, style: "", type: "villa", stage: "new", country: "ae-dxb", land: "", fl: "", cov: "" });
  let asChk = store.get("asChk", []), asFiles = [];
  function asInit() {
    $("#asAm").innerHTML = AMANAT.map((a, i) => `<option value="${i}">${L === "ar" ? a.ar : a.en + " Amanah"}</option>`).join("");
    $("#asType").innerHTML = Object.entries(t("types")).map(([k, v]) => `<option value="${k}">${v}</option>`).join("");
    $("#asStage").innerHTML = Object.entries(t("stages")).map(([k, v]) => `<option value="${k}">${v}</option>`).join("");
    $("#asCountry").innerHTML = INTL.map(c => `<option value="${c.k}">${c[L]}</option>`).join("");
    $("#asAm").value = asState.am; $("#asType").value = asState.type; $("#asStage").value = asState.stage; $("#asCountry").value = asState.country;
    $("#asLand").value = asState.land; $("#asFl").value = asState.fl; $("#asCov").value = asState.cov; $("#asCity").value = asState.city || "";
    asStyles(); asRender();
  }
  function asStyles() {
    const a = AMANAT[asState.am], list = STYLES.filter(s => s.region === a.region);
    $("#asStyle").innerHTML = `<option value="">${t("as_style_unknown")}</option>` + list.map(s => `<option value="${s.url}">${L === "ar" ? s.ar : s.en}</option>`).join("");
    if (list.some(s => s.url === asState.style)) $("#asStyle").value = asState.style; else asState.style = "";
  }
  $("#asWhere").addEventListener("click", e => { const v = e.target.dataset.v; if (!v) return; asState.where = v; asRender(); });
  $("#asForm").addEventListener("input", e => {
    const id = e.target.id;
    const map = { asAm: "am", asType: "type", asStage: "stage", asCountry: "country", asLand: "land", asFl: "fl", asCov: "cov", asStyle: "style", asCity: "city" };
    if (map[id]) asState[map[id]] = id === "asAm" ? +e.target.value : e.target.value;
    if (id === "asAm") asStyles();
    if (id === "asType" || id === "asStage") { asChk = []; store.set("asChk", asChk); }
    asRender();
  });
  $("#asFile").addEventListener("change", e => { asFiles = [...e.target.files].map(f => `${f.name} (${(f.size / 1048576).toFixed(1)} MB)`); $("#asFiles").innerHTML = asFiles.map(f => `<li>📎 ${f}</li>`).join(""); asRender(); });
  ["dragover", "dragleave", "drop"].forEach(ev => $("#asDrop").addEventListener(ev, e => $("#asDrop").classList.toggle("over", ev === "dragover")));
  function asItems() {
    const c = CHK[L], s = asState; let it = [...c.base, ...(c[s.type] || [])];
    if (s.where === "ksa") it.push(...c.ident);
    if (c[s.stage] && s.stage !== "ident") it.push(...c[s.stage]);
    if (s.stage === "ident") it = [...c.ident, ...c.base.slice(0, 2)];
    return it;
  }
  function asRender() {
    store.set("asState", asState);
    $$("#asWhere button").forEach(b => b.classList.toggle("on", b.dataset.v === asState.where));
    $(".as-ksa").hidden = asState.where !== "ksa"; $(".as-abroad").hidden = asState.where === "ksa";
    const s = asState, a = AMANAT[s.am];
    let refs = [];
    if (s.where === "ksa") {
      refs.push({ t: L === "ar" ? a.ar : a.en + " Amanah", d: L === "ar" ? "الموقع الرسمي لأمانتك — التعاميم والأدلة الخاصة بها" : "Your Amanah's official site — its circulars and guides", u: a.url, hot: 1 });
      refs.push(...[4, 5, 0, 3].map(R).map(r => ({ t: r[L].t, d: r[L].d, u: r.url })));
      (TYPE_REF[s.type] || []).forEach(i => { const r = R(i); refs.push({ t: r[L].t, d: r[L].d, u: r.url }); });
      if (s.stage === "comp") { const r = R(6); refs.push({ t: r[L].t, d: r[L].d, u: r.url }); }
      const st = STYLES.find(x => x.url === s.style);
      if (st) refs.push({ t: (L === "ar" ? "موجهات " : "Guidelines: ") + (L === "ar" ? st.ar : st.en), d: L === "ar" ? "الأدلة التطبيقية للطراز (فلل، مبانٍ منخفضة الارتفاع)" : "Style handbooks (villas, low-rise)", u: st.url, hot: 1 });
      else refs.push({ t: R(18)[L].t, d: R(18)[L].d, u: R(18).url });
      if (/مكة|makkah/i.test(a.ar + a.en)) refs.push({ t: R(22)[L].t, d: t("ao_mk"), u: R(22).url });
    } else {
      const c = INTL.find(x => x.k === s.country);
      c.l.forEach(([ar, en, u]) => refs.push({ t: L === "ar" ? ar : en, d: host(u), u }));
    }
    refs = refs.filter((r, i, arr) => arr.findIndex(x => x.u === r.u) === i);
    const items = asItems(), done = items.filter((_, i) => asChk.includes(i)).length;
    const land = +s.land, fl = +s.fl, cov = +s.cov;
    const area = land && cov ? (() => { const fp = land * cov / 100, tot = fp * (fl || 1), f = n => n.toLocaleString("en-US", { maximumFractionDigits: 0 });
      return `<div class="ao-area"><div><span>${t("ao_fp")}</span><b>${f(fp)} m²</b></div><div><span>${t("ao_tot")}</span><b>${f(tot)} m²</b></div><div><span>${t("ao_far")}</span><b>${(tot / land).toFixed(2)}</b></div></div>`; })() : "";
    const sum = s.where === "ksa" ? [L === "ar" ? a.ar : a.en, s.city, t("types")[s.type], t("stages")[s.stage]] : [INTL.find(x => x.k === s.country)[L], t("types")[s.type], t("stages")[s.stage]];
    $("#asOut").innerHTML = `<div class="card ao">
      <div class="ao-h"><span class="eyebrow">${t("ao_title")}</span><div class="ao-sum">${sum.filter(Boolean).map(x => `<span>${x}</span>`).join("")}</div></div>
      ${area}
      <h4>${t("ao_refs")}</h4><div class="ao-refs">${refs.map(r => `<a href="${r.u}" target="_blank" rel="noopener" class="${r.hot ? "hot" : ""}"><b>${r.t}</b><span>${r.d}</span><i>↗</i></a>`).join("")}</div>
      <h4>${t("ao_check")} <small>${t("ao_score")(done, items.length)}</small></h4><p class="muted sm">${t("ao_hint")}</p>
      <div class="bar"><i style="width:${items.length ? done / items.length * 100 : 0}%"></i></div>
      <ul class="check ao-chk">${items.map((x, i) => `<li data-i="${i}" class="${asChk.includes(i) ? "ok" : ""}"><i>${asChk.includes(i) ? "✓" : ""}</i><span>${x}</span></li>`).join("")}</ul>
      <div class="cta"><a class="btn gold" id="asReq" target="_blank" rel="noopener" data-srv="review">${t("ao_req")} ↗</a><button class="btn ghost sm" id="asCopy">${t("ao_copy")}</button><button class="btn ghost sm" id="asPrint">${t("ao_print")}</button></div>
      <p class="note">${t("ao_ai")}</p></div>`;
    $("#asReq").href = waLink(asReport(items, true));
  }
  function asReport(items, forWa) {
    const s = asState, a = AMANAT[s.am], A = L === "ar";
    const st = STYLES.find(x => x.url === s.style);
    const L1 = [forWa ? t("wa_rev")(OFFICE[L]) : t("ao_title"), ""];
    if (s.where === "ksa") { L1.push((A ? "الأمانة: " : "Amanah: ") + (A ? a.ar : a.en)); if (s.city) L1.push((A ? "المدينة/الحي: " : "City: ") + s.city); L1.push((A ? "الطراز: " : "Style: ") + (st ? (A ? st.ar : st.en) : t("as_style_unknown"))); }
    else L1.push((A ? "الدولة: " : "Country: ") + INTL.find(x => x.k === s.country)[L]);
    L1.push((A ? "نوع المبنى: " : "Type: ") + t("types")[s.type], (A ? "الطلب: " : "Request: ") + t("stages")[s.stage]);
    if (s.land) L1.push((A ? "مساحة الأرض: " : "Plot: ") + s.land + " m²"); if (s.fl) L1.push((A ? "الأدوار: " : "Floors: ") + s.fl);
    const open = items.filter((_, i) => !asChk.includes(i));
    if (open.length) { L1.push("", A ? "بنود أحتاج التأكد منها:" : "Items I need checked:"); open.forEach(x => L1.push("• " + x)); }
    if (asFiles.length) { L1.push("", A ? "الملفات (سأرسلها هنا):" : "Files (sending here):"); asFiles.forEach(f => L1.push("📎 " + f)); }
    return L1.join("\n");
  }
  $("#asOut").addEventListener("click", e => {
    const li = e.target.closest(".ao-chk li"); if (li) { const i = +li.dataset.i; asChk = asChk.includes(i) ? asChk.filter(x => x !== i) : [...asChk, i]; store.set("asChk", asChk); asRender(); return; }
    if (e.target.id === "asCopy") { navigator.clipboard?.writeText(asReport(asItems(), false)); toast(t("copied").replace(/الرابط|Link/, L === "ar" ? "التقرير" : "Report")); }
    if (e.target.id === "asPrint") { document.body.classList.add("print-ao"); print(); setTimeout(() => document.body.classList.remove("print-ao"), 500); }
  });

  /* ---------------- journey / glossary / videos ---------------- */
  function renderJourney() { $("#hubJourney").innerHTML = JOURNEY.map((j, i) => `<li class="reveal"><span class="jn">${String(i + 1).padStart(2, "0")}</span><div><h4>${j[L][0]}</h4><p>${j[L][1]}</p><a href="${j.u}" target="_blank" rel="noopener">${host(j.u)} ↗</a></div></li>`).join(""); }
  function renderGloss() {
    const list = GLOSSARY.filter(g => match(g[0], g[1], g[2]));
    $("#ggrid").innerHTML = list.map(g => `<div class="card gl"><b>${L === "ar" ? g[0] : g[1]}</b><em dir="auto">${L === "ar" ? g[1] : g[0]}</em><p>${g[2]}</p></div>`).join("") || `<p class="note">${t("noResult")}</p>`;
  }
  function renderVideos() {
    $("#vgrid").innerHTML = VIDEOS.filter(v => match(v.ar[0], v.en[0], v.q)).map(v => `<a class="card vd" href="https://www.youtube.com/results?search_query=${encodeURIComponent(v.q)}" target="_blank" rel="noopener"><span class="play">▶</span><div><b>${v[L][0]}</b><span>${v[L][1]}</span><em>${t("vd_go")} ↗</em></div></a>`).join("") || `<p class="note">${t("noResult")}</p>`;
  }


  /* ---------------- HUB ---------------- */
  let cat = "all", q = "", region = "all", saved = store.get("saved", []);
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
  const typeLabel = ty => ({ pdf: "PDF", site: L === "ar" ? "موقع" : "Site", platform: L === "ar" ? "منصة" : "Platform" }[ty]);
  const norm = s => (s || "").toLowerCase().replace(/[ًٌٍَُِّْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
  function refCard(r) {
    const d = r[L], on = saved.includes(r.url);
    return `<div class="card ref"><div class="top"><span>${REF_CATS[r.cat].icon} ${REF_CATS[r.cat][L]}</span><span class="ty ${r.type}">${typeLabel(r.type)}</span></div>
      <h4>${d.t}</h4><p>${d.d}</p>
      <div class="act"><a class="go" href="${r.url}" target="_blank" rel="noopener">${t("open")} ↗</a><span class="dom">${host(r.url)}</span>
      <span><button class="copy" data-u="${r.url}" title="copy">⧉</button> <button class="star ${on ? "on" : ""}" data-u="${r.url}" title="save">★</button></span></div></div>`;
  }
  function renderCats() {
    $("#cats").innerHTML = [`<button data-c="all" class="${cat === "all" ? "on" : ""}">${t("all")} (${REFERENCES.length})</button>`]
      .concat(Object.entries(REF_CATS).map(([k, v]) => `<button data-c="${k}" class="${cat === k ? "on" : ""}">${v.icon} ${v[L]}</button>`)).join("");
  }
  $("#cats").addEventListener("click", e => { const c = e.target.closest("button")?.dataset.c; if (!c) return; cat = c; renderCats(); renderRefs(); });
  const match = (...s) => !q || s.some(x => norm(x).includes(norm(q)));
  function renderRefs() {
    const list = REFERENCES.filter(r => (cat === "all" || r.cat === cat) && match(r.ar.t, r.ar.d, r.en.t, r.en.d, r.url, REF_CATS[r.cat].ar, REF_CATS[r.cat].en));
    $("#rgrid").innerHTML = list.map(refCard).join("") || `<p class="note">${t("noResult")}</p>`;
    const sv = REFERENCES.filter(r => saved.includes(r.url));
    $("#sgrid2").innerHTML = sv.map(refCard).join(""); $("#savedEmpty").style.display = sv.length ? "none" : "";
  }
  const PAT = { central: "repeating-linear-gradient(45deg,#c9a66b 0 2px,transparent 2px 14px)", west: "repeating-linear-gradient(90deg,#c9a66b 0 3px,transparent 3px 12px)", east: "radial-gradient(circle,#c9a66b 2px,transparent 2.5px) 0 0/14px 14px", north: "repeating-linear-gradient(0deg,#c9a66b 0 2px,transparent 2px 12px)", south: "repeating-linear-gradient(-45deg,#c9a66b 0 2px,transparent 2px 10px),repeating-linear-gradient(45deg,#c9a66b 0 2px,transparent 2px 10px)" };
  function renderRegions() {
    const rs = ["all", "central", "west", "east", "north", "south"];
    $("#regions").innerHTML = rs.map(r => `<button data-r="${r}" class="${r === region ? "on" : ""}">${r === "all" ? t("all") : t("r_" + r)}</button>`).join("");
  }
  $("#regions").addEventListener("click", e => { const r = e.target.dataset.r; if (!r) return; region = r; renderRegions(); renderStyles(); renderAmanat(); });
  function renderStyles() {
    $("#sgrid").innerHTML = STYLES.filter(s => (region === "all" || s.region === region) && match(s.ar, s.en)).map((s, i) =>
      `<a class="card style ${s.special ? "special" : ""}" href="${s.url}" target="_blank" rel="noopener" style="--pat:${PAT[s.region]}"><span class="rg">${s.special ? "★" : String(i + 1).padStart(2, "0")} · ${t("r_" + s.region)}</span><h4>${L === "ar" ? s.ar : s.en}</h4><em>${L === "ar" ? s.en : s.ar}</em></a>`).join("") || `<p class="note">${t("noResult")}</p>`;
  }
  function renderAmanat() {
    $("#agrid").innerHTML = AMANAT.filter(a => match(a.ar, a.en)).map(a =>
      `<a class="card am" href="${a.url}" target="_blank" rel="noopener"><span class="ic">${a.ar.replace(/^أمانة (منطقة|محافظة|المنطقة|العاصمة)?\s*/, "").trim().charAt(0)}</span><div><b>${L === "ar" ? a.ar : a.en + " Amanah"}</b><span>${host(a.url)} · ${t("r_" + a.region)}</span></div></a>`).join("") || `<p class="note">${t("noResult")}</p>`;
  }
  $("#hub").addEventListener("click", e => {
    const b = e.target.closest(".star, .copy"); if (!b) return; e.preventDefault();
    if (b.classList.contains("star")) { const u = b.dataset.u; saved = saved.includes(u) ? saved.filter(x => x !== u) : [...saved, u]; store.set("saved", saved); renderRefs(); }
    else { navigator.clipboard?.writeText(b.dataset.u); toast(t("copied")); }
  });
  $("#q").addEventListener("input", e => {
    q = e.target.value.trim(); renderRefs(); renderStyles(); renderAmanat(); renderGloss(); renderVideos();
    const cur = $(".tabs .on").dataset.tab; if (q && (cur === "saved" || cur === "assist" || cur === "journey" || cur === "tools")) setTab("links");
  });
  function setTab(k) { $$(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.tab === k)); $$(".pane").forEach(p => p.classList.toggle("on", p.id === "pane-" + k)); }
  $("#tabs").addEventListener("click", e => { const k = e.target.dataset.tab; if (k) setTab(k); });

  /* ---------------- tools ---------------- */
  function calc() {
    const land = +$("#c_land").value || 0, cov = +$("#c_cov").value || 0, fl = +$("#c_fl").value || 0, an = +$("#c_an").value || 0;
    const fp = land * cov / 100, ann = fp * an / 100, tot = fp * fl + ann, far = land ? tot / land : 0, f = n => n.toLocaleString("en-US", { maximumFractionDigits: 1 });
    $("#c_out").innerHTML = `<div><span>${t("c_fp")}</span><b>${f(fp)} m²</b></div><div><span>${t("c_an")}</span><b>${f(ann)} m²</b></div><div><span>${t("c_tot")}</span><b>${f(tot)} m²</b></div><div><span>${t("c_far")}</span><b>${far.toFixed(2)}</b></div>`;
  }
  $$("#pane-tools input, #pane-tools select").forEach(i => i.addEventListener("input", () => { calc(); conv(); }));
  let chk = store.get("chk", []);
  function renderCheck() {
    const items = t("chk");
    $("#checklist").innerHTML = items.map((s, i) => `<li data-i="${i}" class="${chk.includes(i) ? "ok" : ""}"><i>${chk.includes(i) ? "✓" : ""}</i><span>${s}</span></li>`).join("");
    $("#chkbar").style.width = (chk.length / items.length * 100) + "%";
  }
  $("#checklist").addEventListener("click", e => { const li = e.target.closest("li"); if (!li) return; const i = +li.dataset.i; chk = chk.includes(i) ? chk.filter(x => x !== i) : [...chk, i]; store.set("chk", chk); renderCheck(); });
  $("#chkReset").addEventListener("click", () => { chk = []; store.set("chk", chk); renderCheck(); });
  function conv() {
    const v = +$("#u_v").value || 0, k = { m2ft2: [10.7639, "ft²"], ft2m2: [1 / 10.7639, "m²"], mft: [3.28084, "ft"], ftm: [1 / 3.28084, "m"], kNkgf: [101.972, "kgf"], mpapsi: [145.038, "psi"] }[$("#u_t").value];
    $("#u_out").textContent = (v * k[0]).toLocaleString("en-US", { maximumFractionDigits: 3 }) + " " + k[1];
  }


  function toast(m) { let el = $("#toast"); if (!el) { el = document.createElement("div"); el.id = "toast"; document.body.append(el); } el.textContent = m; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 1600); }
  asInit(); renderJourney(); renderGloss(); renderVideos(); renderCats(); renderRefs(); renderRegions(); renderStyles(); renderAmanat(); renderCheck(); calc(); conv();
  const tab = new URLSearchParams(location.search).get("tab"); if (tab) setTab(tab);
  addEventListener("keydown", e => { if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { const r = $("#hub").getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) { e.preventDefault(); $("#q").focus(); } } });
})();
