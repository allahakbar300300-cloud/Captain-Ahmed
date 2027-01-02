  /* ================= v2 screens ================= */
  var S2 = {
    ar: {
      "ui.save":"حفظ","ui.cancel":"إلغاء","ui.edit":"تعديل","ui.delete":"حذف","ui.copy":"انسخ","ui.copied":"اتنسخ",
      "ui.needClient":"اختار عميل من الدفتر الأول.","ui.needClientSub":"اضغط على اسم أي حد في دفتر العملاء تشوف ملفه كامل.",
      "ui.noLog":"لسه مسجلش","ui.lastLog":"آخر تسجيل {d}","ui.needTwo":"محتاج تسجيلين على الأقل عشان يترسم",
      "ui.kg":"كجم","ui.ml":"مل","ui.h":"ساعة","ui.saved":"اتسجل","ui.err":"حصلت مشكلة، جرب تاني",
      "ui.empty":"مفيش حاجه هنا لسه.","ui.of":"من","ui.from":"من","ui.to":"لـ","ui.loading":"بيحمّل…",
      "home.hi":"أهلاً {n}","home.kWeight":"الوزن","home.kWater":"المايه النهارده","home.kSleep":"النوم النهارده",
      "home.cWeight":"الوزن","home.cWater":"المايه","home.cSleep":"النوم","home.days":"الأيام المسجلة",
      "home.cta":"سجّل النهارده","home.lead":"كل حاجه في مكان واحد: وزنك ومايتك ونومك وصورك.",
      "period.week":"الأسبوع","period.month":"الشهر","period.year":"السنة","period.custom":"مخصص",
      "period.empty":"مفيش تسجيلات في الفترة دي.",
      "log.h1":"سجل النهارده","log.lead":"الوزن والمايه والنوم، وصورة لو عندك.","log.weight":"الوزن (كجم)",
      "log.water":"المايه (مل)","log.sleep":"النوم (ساعات)","log.note":"ملاحظة","log.photo":"صورة النهارده",
      "log.save":"احفظ","log.saved":"اتسجل النهارده",
      "photos.h1":"الصور","photos.lead":"كل صورك بالتاريخ.","photos.compare":"قبل وبعد",
      "photos.compareHint":"أول صورة وآخر صورة.","photos.add":"ضيف صورة","photos.empty":"مفيش صور لسه.",
      "photos.strip":"آخر الصور",
      "plan.h1":"الخطة","plan.name":"الخطة الحالية","plan.items":"الخطوات","plan.meals":"الوجبات",
      "plan.empty":"مفيش خطة مكتوبة للعميل ده لسه.","plan.updated":"آخر تحديث {d}",
      "client.back":"العملاء","client.details":"بيانات العميل","client.name":"الاسم","client.age":"السن",
      "client.height":"الطول","client.phone":"الموبايل","client.email":"الإيميل","client.linkTitle":"لينك العميل",
      "client.linkHint":"اللينك اللي العميل يدخل منه ويسجل.","client.copy":"انسخ اللينك",
      "client.newInvite":"اعمل دعوة جديدة","client.assess":"التقييمات","client.addPhoto":"ضيف صورة",
      "client.editTitle":"تعديل البيانات","client.save":"احفظ","client.deleteTitle":"حذف العميل",
      "client.deleteLead":"بيتمسح كل حاجه: السجلات والصور والخطة.","client.deleteStart":"امسح العميل",
      "client.deleteAsk":"متأكد؟ مش هينفع نرجّع تاني.","client.deleteGo":"أيوه امسح",
      "client.pendingTitle":"مستني موافقتك","client.pendingLead":"لسه مسجل، وافق عليه عشان يبدأ.",
      "client.approve":"وافق","client.reject":"ارفض","client.entries":"السجلات",
      "client.entriesHint":"اضغط على أي يوم تشوف تفاصيله.","client.progress":"التقدم","client.assessShort":"التقييم",
      "client.linkNone":"مفيش لينك للعميل ده لسه","client.linkUsed":"اتستخدم","client.linkLive":"شغال",
      "client.linkOff":"متوقف",
      "progress.h1":"التقدم","progress.weight":"الوزن","progress.waist":"الوسط","progress.water":"المايه النهارده",
      "progress.sleep":"النوم النهارده","progress.cal":"السعرات النهارده","progress.calTitle":"السعرات",
      "progress.onTarget":"من الهدف","progress.protein":"بروتين","progress.carbs":"كارب","progress.fats":"دهون",
      "progress.addIntake":"سجّل أكل","progress.measTitle":"المقاسات","progress.editMeas":"عدّل المقاسات",
      "progress.chest":"الصدر","progress.waistM":"الوسط","progress.hips":"الأرداف","progress.arms":"الذراع",
      "progress.thighs":"الفخذ","progress.fat":"الدهون %","progress.height":"الطول","progress.insights":"ملاحظات",
      "progress.waterTitle":"المايه","progress.sleepTitle":"النوم","progress.weightChart":"الوزن",
      "progress.goals":"الأهداف","progress.calGoal":"سعرات","progress.proteinGoal":"بروتين",
      "progress.carbsGoal":"كارب","progress.fatsGoal":"دهون","progress.waterGoal":"مايه (مل)",
      "progress.sleepGoal":"نوم (ساعات)","progress.setup":"جدول التقدم محتاج يتعمل مرة واحدة من صفحة الإعداد.",
      "progress.setupBtn":"افتح صفحة الإعداد","progress.keepGoing":"كمّل تسجيل كل يوم.",
      "progress.noMeas":"لسه مفيش مقاسات.","progress.noGoal":"مفيش هدف محدد.",
      "sub.h1":"التقييم","sub.result":"الإجابات","sub.photos":"الصور","sub.empty":"مفيش تقييم.",
      "sub.none":"مش متسجل",
      "day.h1":"اليوم","day.edit":"عدّل","day.save":"احفظ","day.photos":"صور اليوم","day.addPhoto":"ضيف صورة",
      "day.prev":"اليوم السابق","day.next":"اليوم التالي","day.empty":"مفيش تسجيل في اليوم ده.",
      "day.created":"اضغط عدّل عشان تسجل اليوم ده.",
      "how.h1":"إزاي الموقع شغال","how.lead":"الموقع ده شغال بجد على بيانات حقيقية، مش نموذج.",
      "how.note":"كل حاجه على Supabase: الحسابات والسجلات والصور. مفيش بيانات تجريبية."
    },
    en: {
      "ui.save":"Save","ui.cancel":"Cancel","ui.edit":"Edit","ui.delete":"Delete","ui.copy":"Copy","ui.copied":"Copied",
      "ui.needClient":"Pick a client from the ledger first.","ui.needClientSub":"Tap any name in the client ledger to open their file.",
      "ui.noLog":"no check-ins yet","ui.lastLog":"last check-in {d}","ui.needTwo":"needs at least two check-ins to draw",
      "ui.kg":"kg","ui.ml":"ml","ui.h":"h","ui.saved":"Saved","ui.err":"Something went wrong, try again",
      "ui.empty":"Nothing here yet.","ui.of":"of","ui.from":"From","ui.to":"To","ui.loading":"Loading…",
      "home.hi":"Hi {n}","home.kWeight":"Weight","home.kWater":"Water today","home.kSleep":"Sleep today",
      "home.cWeight":"Weight","home.cWater":"Water","home.cSleep":"Sleep","home.days":"Logged days",
      "home.cta":"Log today","home.lead":"One place for your weight, water, sleep and photos.",
      "period.week":"Week","period.month":"Month","period.year":"Year","period.custom":"Custom",
      "period.empty":"No check-ins in that range.",
      "log.h1":"Log today","log.lead":"Weight, water and sleep — plus a photo if you have one.","log.weight":"Weight (kg)",
      "log.water":"Water (ml)","log.sleep":"Sleep (hours)","log.note":"Note","log.photo":"Today's photo",
      "log.save":"Save","log.saved":"Logged today",
      "photos.h1":"Photos","photos.lead":"Every photo, by date.","photos.compare":"Before and after",
      "photos.compareHint":"First photo and latest.","photos.add":"Add a photo","photos.empty":"No photos yet.",
      "photos.strip":"Latest",
      "plan.h1":"Plan","plan.name":"Current plan","plan.items":"Steps","plan.meals":"Meals",
      "plan.empty":"No plan written for this client yet.","plan.updated":"Updated {d}",
      "client.back":"Clients","client.details":"Client details","client.name":"Name","client.age":"Age",
      "client.height":"Height","client.phone":"Phone","client.email":"Email","client.linkTitle":"Client link",
      "client.linkHint":"The link the client signs up from.","client.copy":"Copy link",
      "client.newInvite":"New invite","client.assess":"Assessments","client.addPhoto":"Add photo",
      "client.editTitle":"Edit details","client.save":"Save","client.deleteTitle":"Delete client",
      "client.deleteLead":"Everything goes: check-ins, photos and plan.","client.deleteStart":"Delete client",
      "client.deleteAsk":"Sure? This cannot be undone.","client.deleteGo":"Yes, delete",
      "client.pendingTitle":"Waiting for your approval","client.pendingLead":"Just signed up — approve to let them start.",
      "client.approve":"Approve","client.reject":"Reject","client.entries":"Check-ins",
      "client.entriesHint":"Tap any day to see it.","client.progress":"Progress","client.assessShort":"Assessment",
      "client.linkNone":"No link for this client yet","client.linkUsed":"used","client.linkLive":"live",
      "client.linkOff":"off",
      "progress.h1":"Progress","progress.weight":"Weight","progress.waist":"Waist","progress.water":"Water today",
      "progress.sleep":"Sleep today","progress.cal":"Calories today","progress.calTitle":"Calories",
      "progress.onTarget":"of goal","progress.protein":"Protein","progress.carbs":"Carbs","progress.fats":"Fats",
      "progress.addIntake":"Log intake","progress.measTitle":"Measurements","progress.editMeas":"Edit measurements",
      "progress.chest":"Chest","progress.waistM":"Waist","progress.hips":"Hips","progress.arms":"Arm",
      "progress.thighs":"Thigh","progress.fat":"Body fat %","progress.height":"Height","progress.insights":"Notes",
      "progress.waterTitle":"Water","progress.sleepTitle":"Sleep","progress.weightChart":"Weight",
      "progress.goals":"Goals","progress.calGoal":"Calories","progress.proteinGoal":"Protein",
      "progress.carbsGoal":"Carbs","progress.fatsGoal":"Fat","progress.waterGoal":"Water (ml)",
      "progress.sleepGoal":"Sleep (h)","progress.setup":"The progress table needs setting up once from the setup page.",
      "progress.setupBtn":"Open setup page","progress.keepGoing":"Keep logging every day.",
      "progress.noMeas":"No measurements yet.","progress.noGoal":"No goal set.",
      "sub.h1":"Assessment","sub.result":"Answers","sub.photos":"Photos","sub.empty":"No assessment.",
      "sub.none":"not answered",
      "day.h1":"Day","day.edit":"Edit","day.save":"Save","day.photos":"Photos","day.addPhoto":"Add photo",
      "day.prev":"Previous day","day.next":"Next day","day.empty":"No check-in that day.",
      "day.created":"Tap edit to fill this day.",
      "how.h1":"How the site works","how.lead":"This site runs for real on live data, not a prototype.",
      "how.note":"Everything runs on Supabase: accounts, check-ins and photos. No sample data."
    }
  };
  var HOW = {
    ar: ["الكوتش بيدخل بإيميله وكلمة السر، وبيشوف كل العملاء في الدفتر.",
         "العميل بيدخل بلينكه، بيسجل بياناته، وبيستنى موافقة الكوتش.",
         "كل يوم بيسجل الوزن والمايه والنوم، وممكن يضيف صورة.",
         "الكوتش بيفتح ملف العميل، بيشوف السجلات والصور، وبيعدّل المقاسات والأهداف.",
         "التقييم بيوصل للكوتش بالصور، وبيتراجع من ملف العميل."],
    en: ["The coach signs in with an email and password and sees every client in the ledger.",
         "A client arrives through their invite link, signs up, and waits for the coach to approve.",
         "Every day they log weight, water and sleep, and can add a photo.",
         "The coach opens the client file, reads the check-ins and photos, and sets measurements and goals.",
         "Assessments arrive with their photos and are reviewed from the client file."]
  };

  /* ---------- small helpers ---------- */
  var C = { client: null, checkins: [], photos: [], plan: null, pg: {}, loaded: false };
  var pgNoTable = false;
  function q1(sel) { return document.querySelector(sel); }
  function n1(v) { return (v == null || v === "" || isNaN(v)) ? "—" : (Math.round(Number(v) * 10) / 10).toFixed(1); }
  function num(v) { return (v == null || v === "" || isNaN(v)) ? "—" : String(Math.round(Number(v) * 10) / 10); }
  function signed(d) { if (d == null || isNaN(d)) return "—"; return (d > 0 ? "+" : "") + (Math.round(d * 10) / 10); }
  function isoOf(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function shortName(n) { return String(n || "").trim().split(/\s+/)[0] || ""; }
  function esc2(s) { return esc(s); }
  function needClient() {
    return '<div class="emptypage"><svg class="i"><use href="#i-coach"/></svg><b>' + esc(t("ui.needClient")) +
      "</b><p>" + esc(t("ui.needClientSub")) + "</p></div>";
  }
  function statHTML(icon, key, val, sub, acc) {
    return '<div class="card stat' + (acc ? " stat--acc" : "") + '">' +
      '<div class="stat__k"><svg class="i"><use href="#' + icon + '"/></svg><span>' + esc(t(key)) + "</span></div>" +
      '<div class="stat__v">' + val + "</div>" +
      (sub ? '<div class="stat__d">' + sub + "</div>" : "") + "</div>";
  }
  function segHTML() {
    var p = state.period, out = ["week", "month", "year", "custom"].map(function (k) {
      return '<button type="button" data-act="period" data-p="' + k + '" class="' + (p === k ? "is-on" : "") + '">' + esc(t("period." + k)) + "</button>";
    }).join("");
    return '<div class="seg">' + out + "</div>";
  }
  function customRangeHTML() {
    if (state.period !== "custom") return "";
    return '<div class="chips" style="gap:8px;margin-top:2px">' +
      '<label class="field" style="flex:1"><label>' + esc(t("ui.from")) + '</label><input class="input input--ltr" type="date" data-act="from" value="' + esc(state.from) + '"></label>' +
      '<label class="field" style="flex:1"><label>' + esc(t("ui.to")) + '</label><input class="input input--ltr" type="date" data-act="to" value="' + esc(state.to) + '"></label>' +
      "</div>";
  }
  function periodRange() {
    var to = new Date(todayISO() + "T00:00:00"), from = new Date(to);
    if (state.period === "week") from.setDate(to.getDate() - 6);
    else if (state.period === "month") from.setDate(to.getDate() - 29);
    else if (state.period === "year") from.setDate(to.getDate() - 364);
    else return { from: state.from || "0000-01-01", to: state.to || todayISO() };
    return { from: isoOf(from), to: isoOf(to) };
  }
  function rowsInPeriod() {
    var r = periodRange();
    return C.checkins.filter(function (c) { return String(c.date) >= r.from && String(c.date) <= r.to; });
  }
  function chartHTML(vals) {
    var v = vals.filter(function (x) { return x != null && x !== "" && !isNaN(x); }).map(Number);
    if (v.length < 2) return '<div class="chart__empty">' + esc(t("ui.needTwo")) + "</div>";
    var min = Math.min.apply(null, v), max = Math.max.apply(null, v), pad = (max - min) || 1;
    min -= pad * 0.2; max += pad * 0.2;
    var W = 600, H = 172, P = 10;
    var pts = v.map(function (y, i) {
      return [P + i * (W - 2 * P) / (v.length - 1), H - P - (y - min) / (max - min) * (H - 2 * P)];
    });
    var d = pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" ");
    var area = d + " L" + pts[pts.length - 1][0].toFixed(1) + " " + (H - P) + " L" + pts[0][0].toFixed(1) + " " + (H - P) + " Z";
    return '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none">' +
      '<path class="chart__area" d="' + area + '"/>' +
      '<path class="chart__ln" d="' + d + '" vector-effect="non-scaling-stroke"/></svg>' +
      '<div style="display:flex;justify-content:space-between;font-size:9.5px;font-weight:800;color:var(--mut-2);margin-top:6px">' +
      "<span>" + esc(num(Math.min.apply(null, v))) + "</span><span>" + esc(num(Math.max.apply(null, v))) + "</span></div>";
  }
  function photoTile(p, del) {
    var cap = '<div class="photo__cap"><span>' + esc(dmy(p.takenAt || p.taken_at)) + "</span>" +
      (del ? '<button type="button" data-act="photo-del" data-id="' + esc(p.id) + '" aria-label="' + esc(t("ui.delete")) + '"><svg class="i"><use href="#i-trash"/></svg></button>' : "") + "</div>";
    return '<div class="photo">' + (p.storagePath ? '<img src="' + esc(p.storagePath) + '" alt="">' :
      '<div class="photo--empty" style="width:100%;height:100%;display:grid;place-items:center"><svg class="i"><use href="#i-photos"/></svg></div>') + cap + "</div>";
  }

  /* ---------- client data ---------- */
  function loadClient(id) {
    C.loaded = false;
    var known = (state.clients || []).concat(state.pending || []).filter(function (c) { return c.id === id; })[0];
    var p0 = known ? Promise.resolve(known) : (DB.getClient ? DB.getClient(id).catch(function () { return null; }) : Promise.resolve(null));
    return p0.then(function (cl) {
      C.client = cl || { id: id, name: "", approved: true };
      return Promise.all([
        DB.listCheckins(id).catch(function () { return []; }),
        DB.listPhotos(id).catch(function () { return []; }),
        DB.getPlan ? DB.getPlan(id).catch(function () { return null; }) : null,
        DB.getProgress ? DB.getProgress(id).catch(function (e) { pgNoTable = !!(e && e.code === "no_progress_table"); return {}; }) : {}
      ]);
    }).then(function (r) {
      C.checkins = (r[0] || []).slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
      C.photos = r[1] || [];
      C.plan = r[2] || null;
      C.pg = r[3] || {};
      C.loaded = true;
    });
  }
  function openClient(id) { state.clientId = id; state.dayDate = null; go("client"); }
