/* AY Nutrition — app v2
   One route table, one render pass per screen, one data source (AYDataLive). */
(function () {
  "use strict";

  var S = {
    ar: {
      "nav.home": "الرئيسية", "nav.log": "سجل", "nav.photos": "الصور", "nav.plan": "الخطة",
      "nav.coach": "العملاء", "nav.progress": "التقدم", "nav.settings": "الإعدادات",
      "auth.out": "خروج", "signin.h1": "صحتك.\nتقدمك.\nرحلتك.",
      "signin.lead": "سجّل يومك، شوف تقدمك، وخلي الكوتش يتابعك خطوة بخطوة.",
      "signin.f1": "وزنك ومايتك ونومك في مكان واحد",
      "signin.f2": "صور تقدمك بالتاريخ",
      "signin.f3": "الكوتش بيشوف كل حاجه أول بأول",
      "signin.title": "تسجيل الدخول", "signin.hint": "بإيميلك وكلمة السر.",
      "signin.email": "الإيميل", "signin.pass": "كلمة السر", "signin.go": "دخول",
      "coach.kTotal": "العملاء", "coach.kTotalSub": "مسجلين على الموقع",
      "coach.kToday": "سجلوا النهارده", "coach.kWait": "مستنيين موافقة", "coach.kWaitSub": "محتاجين قرار منك",
      "coach.kInv": "دعوات شغالة", "coach.kInvSub": "لينكات لسه مستخدمتش",
      "coach.kAssess": "تقييمات وصلت", "coach.kAssessSub": "مستنية مراجعة",
      "coach.ledger": "دفتر العملاء", "coach.tClients": "العملاء", "coach.tPending": "الانتظار",
      "coach.tInvites": "الدعوات", "coach.tSubs": "التقييمات", "coach.newInvite": "دعوة",
      "coach.colName": "العميل", "coach.colLast": "آخر تسجيل", "coach.colWeight": "الوزن",
      "coach.colState": "الحالة",
      "coach.empty": "لسه مفيش حد هنا.",
      "coach.emptySearch": "مفيش حد بالاسم ده.",
      "coach.today": "النهارده", "coach.yesterday": "امبارح",
      "coach.daysAgo": "من {n} يوم", "coach.noLog": "لسه مسجلش",
      "coach.stateOn": "نشط", "coach.stateWait": "مستني موافقة",
      "coach.invUsed": "اتستخدم", "coach.invLive": "شغال", "coach.invDead": "متوقف",
      "coach.assessOpen": "افتح",
      "coach.foot": "{n} عميل · آخر تحديث النهارده",
      "coach.loading": "بيحمّل…",
      "err.auth": "الإيميل أو كلمة السر مش صح.",
      "err.generic": "حصلت مشكلة، جرب تاني."
    },
    en: {
      "nav.home": "Home", "nav.log": "Log", "nav.photos": "Photos", "nav.plan": "Plan",
      "nav.coach": "Clients", "nav.progress": "Progress", "nav.settings": "Settings",
      "auth.out": "Sign out", "signin.h1": "Your health.\nYour progress.\nYour journey.",
      "signin.lead": "Log your day, watch your progress, and let your coach follow every step.",
      "signin.f1": "Weight, water and sleep in one place",
      "signin.f2": "Progress photos by date",
      "signin.f3": "Your coach sees everything as it happens",
      "signin.title": "Sign in", "signin.hint": "With your email and password.",
      "signin.email": "Email", "signin.pass": "Password", "signin.go": "Sign in",
      "coach.kTotal": "Clients", "coach.kTotalSub": "registered on the site",
      "coach.kToday": "Logged today", "coach.kWait": "Awaiting approval", "coach.kWaitSub": "need your call",
      "coach.kInv": "Live invites", "coach.kInvSub": "links not used yet",
      "coach.kAssess": "Assessments", "coach.kAssessSub": "waiting review",
      "coach.ledger": "Client ledger", "coach.tClients": "Clients", "coach.tPending": "Waiting",
      "coach.tInvites": "Invites", "coach.tSubs": "Assessments", "coach.newInvite": "Invite",
      "coach.colName": "Client", "coach.colLast": "Last check-in", "coach.colWeight": "Weight",
      "coach.colState": "State",
      "coach.empty": "Nobody here yet.",
      "coach.emptySearch": "No one by that name.",
      "coach.today": "today", "coach.yesterday": "yesterday",
      "coach.daysAgo": "{n} days ago", "coach.noLog": "no check-ins yet",
      "coach.stateOn": "Active", "coach.stateWait": "Pending",
      "coach.invUsed": "used", "coach.invLive": "live", "coach.invDead": "off",
      "coach.assessOpen": "Open",
      "coach.foot": "{n} clients · updated today",
      "coach.loading": "Loading…",
      "err.auth": "That email or password is not right.",
      "err.generic": "Something went wrong, try again."
    }
  };

  var state = {
    lang: document.documentElement.getAttribute("lang") || "ar",
    theme: document.documentElement.getAttribute("data-theme") || "dark",
    route: "signin",
    coach: false,
    tab: "clients",
    q: "",
    clients: [],
    pending: [],
    invites: [],
    subs: [],
    summary: { totalClients: 0, checkinsToday: 0 },
    checkins: {},
    busy: false,
    clientId: null,
    dayDate: null,
    dayEdit: false,
    pgEdit: null,
    subId: null,
    modal: null,
    invite: null,
    period: "week",
    from: "",
    to: ""
  };

  function t(k, vars) {
    var s = (S[state.lang] && S[state.lang][k]) || (S2[state.lang] && S2[state.lang][k]) || (S2.ar[k]) || (S.ar[k] || k);
    if (vars) Object.keys(vars).forEach(function (v) { s = s.replace("{" + v + "}", vars[v]); });
    return s;
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function dmy(iso) {
    if (!iso) return "—";
    var p = String(iso).slice(0, 10).split("-");
    if (p.length !== 3) return "—";
    return (+p[2]) + "/" + (+p[1]) + "/" + p[0];
  }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function ago(iso) {
    if (!iso) return t("coach.noLog");
    var a = new Date(String(iso).slice(0, 10) + "T00:00:00");
    var b = new Date(todayISO() + "T00:00:00");
    var n = Math.round((b - a) / 86400000);
    if (!isFinite(n)) return "—";
    if (n <= 0) return t("coach.today");
    if (n === 1) return t("coach.yesterday");
    return t("coach.daysAgo", { n: n });
  }
  function initials(name) {
    var p = String(name || "?").trim().split(/\s+/);
    return ((p[0] || "?").charAt(0) + (p[1] ? p[1].charAt(0) : "")).toUpperCase();
  }
  function toast(msg) {
    var old = $(".toast"); if (old) old.remove();
    var d = el("div", "toast", esc(msg));
    document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 2600);
  }

  /* ---------------- i18n paint ---------------- */
  function paintText() {
    $$("[data-t]").forEach(function (n) {
      var k = n.getAttribute("data-t");
      var v = t(k);
      if (n.children.length === 0) n.textContent = v;
      else {
        // keep icons, replace the text node
        var txt = Array.prototype.filter.call(n.childNodes, function (c) { return c.nodeType === 3; })[0];
        if (txt) txt.textContent = v;
      }
    });
    document.documentElement.setAttribute("lang", state.lang);
    document.documentElement.setAttribute("dir", state.lang === "en" ? "ltr" : "rtl");
    $("#btnLang").textContent = state.lang === "ar" ? "EN" : "ع";
    var srch = $("#coachSearch");
    if (srch) srch.placeholder = t("coach.search");
  }

  /* ---------------- data ---------------- */
  var DB = window.AYDataLive;

  function loadAll() {
    return Promise.all([
      DB.listClients ? DB.listClients(false) : [],
      DB.listPending(),
      DB.listInvites(),
      DB.listSubmissions(),
      DB.coachSummary()
    ]).then(function (r) {
      state.clients = r[0] || [];
      state.pending = r[1] || [];
      state.invites = r[2] || [];
      state.subs = r[3] || [];
      state.summary = r[4] || { totalClients: 0, checkinsToday: 0 };
      return Promise.all(state.clients.map(function (c) {
        return DB.listCheckins(c.id).then(function (rows) {
          state.checkins[c.id] = (rows || []).slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
        }, function () { state.checkins[c.id] = []; });
      }));
    });
  }

  function lastCheckin(c) {
    var rows = state.checkins[c.id] || [];
    return rows.length ? rows[rows.length - 1] : null;
  }

  /* ---------------- coach console ---------------- */
  function renderCoach() {
    $("#kTotal").textContent = state.summary.totalClients || state.clients.length || 0;
    $("#kToday").textContent = state.summary.checkinsToday || 0;
    $("#kTodaySub").textContent = t("coach.today");
    $("#kWait").textContent = state.pending.length;
    $("#kInv").textContent = state.invites.filter(function (i) { return !i.used_at && !i.revoked; }).length;
    $("#kAssess").textContent = state.subs.length;
    $("#cClients").textContent = state.clients.length;
    $("#cPending").textContent = state.pending.length;
    $("#cInvites").textContent = state.invites.length;
    $("#cSubs").textContent = state.subs.length;
    $$("#coachTabs button").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-tab") === state.tab); });
    var nC = state.clients.length;
    $("#ledgerFoot").textContent = state.lang === "en" ? (nC + (nC === 1 ? " client" : " clients") + " · updated today") : t("coach.foot", { n: nC });
    paintLedger();
  }

  function match(s) {
    if (!state.q) return true;
    var q = state.q.toLowerCase();
    return String(s || "").toLowerCase().indexOf(q) >= 0;
  }

  function paintLedger() {
    var host = $("#ledgerBody");
    host.innerHTML = "";
    var head = $(".ledger__head");

    if (state.tab === "clients" || state.tab === "pending") {
      head.style.display = "grid";
      var rows = state.tab === "clients" ? state.clients : state.pending;
      var list = rows.filter(function (c) { return match(c.name) || match(c.phone); });
      if (!list.length) {
        host.appendChild(el("div", "empty", '<svg class="i"><use href="#i-coach"/></svg><p>' +
          esc(state.q ? t("coach.emptySearch") : t("coach.empty")) + "</p>"));
        return;
      }
      list.forEach(function (c) {
        var lc = lastCheckin(c);
        var row = el("div", "lrow");
        row.innerHTML =
          '<div class="lrow__who"><div class="avatar">' + esc(initials(c.name)) + "</div>" +
            '<div style="min-width:0"><div class="lrow__nm">' + esc(c.name || "—") + "</div>" +
            '<div class="lrow__mt">' + esc((c.age || "—") + " · " + (c.heightCm || "—") + " " + (state.lang === "ar" ? "سم" : "cm")) + "</div></div></div>" +
          '<div class="lrow__last"><span class="lrow__lb">' + esc(t("coach.colLast")) + "</span>" + esc(lc ? dmy(lc.date) : "—") +
            "<span>" + esc(ago(lc && lc.date)) + "</span></div>" +
          '<div class="lrow__w num"><span class="lrow__lb">' + esc(t("coach.colWeight")) + "</span>" +
            (lc && lc.weightKg ? esc(lc.weightKg) + " " + esc(t("ui.kg")) : "—") + "</div>" +
          '<div>' + (c.approved === false
            ? '<span class="chip chip--warn chip--dot">' + esc(t("coach.stateWait")) + "</span>"
            : '<span class="chip chip--acc chip--dot">' + esc(t("coach.stateOn")) + "</span>") + "</div>" +
          '<div class="lrow__acts"><button class="is-del" title="' + esc(t("coach.stateOn")) + '"><svg class="i"><use href="#i-more"/></svg></button></div>';
        row.addEventListener("click", function (ev) {
          if (ev.target.closest("button")) return;
          openClient(c.id);
        });
        host.appendChild(row);
      });
      return;
    }

    head.style.display = "none";
    if (state.tab === "invites") {
      var inv = state.invites.filter(function (i) { return match(i.name) || match(i.phone); });
      if (!inv.length) {
        host.appendChild(el("div", "empty", '<svg class="i"><use href="#i-link"/></svg><p>' + esc(t("coach.empty")) + "</p>"));
        return;
      }
      inv.forEach(function (i) {
        var live = !i.used_at && !i.revoked;
        var row = el("div", "lrow");
        row.style.gridTemplateColumns = "1.6fr 1fr .8fr .9fr 74px";
        row.innerHTML =
          '<div class="lrow__who"><div class="avatar">' + esc(initials(i.name)) + "</div>" +
            '<div style="min-width:0"><div class="lrow__nm">' + esc(i.name || "—") + "</div>" +
            '<div class="lrow__mt" dir="ltr">' + esc(i.phone || "") + "</div></div></div>" +
          '<div class="lrow__last"><span class="lrow__lb">' + esc(t("coach.colLast")) + "</span>" + esc(dmy(i.created_at)) + "</div>" +
          '<div class="lrow__w"></div>' +
          '<div><span class="chip ' + (live ? "chip--acc" : "") + ' chip--dot">' +
            esc(live ? t("coach.invLive") : (i.used_at ? t("coach.invUsed") : t("coach.invDead"))) + "</span></div>" +
          '<div class="lrow__acts"></div>';
        host.appendChild(row);
      });
      return;
    }

    // assessments
    var subs = state.subs.filter(function (s) { return match(s.name) || match(s.phone); });
    if (!subs.length) {
      host.appendChild(el("div", "empty", '<svg class="i"><use href="#i-doc"/></svg><p>' + esc(t("coach.empty")) + "</p>"));
      return;
    }
    subs.forEach(function (s) {
      var row = el("div", "lrow");
      row.innerHTML =
        '<div class="lrow__who"><div class="avatar"><svg class="i" style="width:14px;height:14px"><use href="#i-doc"/></svg></div>' +
          '<div style="min-width:0"><div class="lrow__nm">' + esc(s.name || "—") + "</div>" +
          '<div class="lrow__mt" dir="ltr">' + esc(s.phone || "") + "</div></div></div>" +
        '<div class="lrow__last"><span class="lrow__lb">' + esc(t("coach.colLast")) + "</span>" + esc(dmy(s.created_at)) + "</div>" +
        '<div class="lrow__w"></div>' +
        '<div><span class="chip">' + esc(s.lang === "en" ? "EN" : "AR") + "</span></div>" +
        '<div class="lrow__acts"><button><svg class="i"><use href="#i-back"/></svg></button></div>';
      host.appendChild(row);
    });
  }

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
  S2.ar = Object.assign(S2.ar, { "coach.search": "دوّر بالاسم أو الرقم" });
  S2.en = Object.assign(S2.en, { "coach.search": "Search by name or number" });
  S2.ar = Object.assign(S2.ar, {
    "invite.h1":"سجل بياناتك","invite.lead":"الكوتش بعتلك لينك، اكتب بياناتك عشان يفعّل حسابك.",
    "invite.phone":"الموبايل","invite.btn":"سجّل","invite.bad":"اللينك مش شغال أو اتستخدم.",
    "invite.need":"اكمل الاسم والإيميل وكلمة السر.","invite.done":"اتسجل، مستني موافقة الكوتش.",
    "invite.confirm":"افتح الإيميل وأكد الحساب، وبعدين ادخل.",
    "invite.email":"الإيميل","invite.pass":"كلمة السر","invite.name":"الاسم"
  });
  S2.en = Object.assign(S2.en, {
    "invite.h1":"Your details","invite.lead":"Your coach sent a link — fill this in and they will activate your account.",
    "invite.phone":"Phone","invite.btn":"Sign up","invite.bad":"This link is used or not valid.",
    "invite.need":"Fill in name, email and password.","invite.done":"Signed up — waiting for your coach.",
    "invite.confirm":"Open the email and confirm, then sign in.",
    "invite.email":"Email","invite.pass":"Password","invite.name":"Name"
  });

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
  function dateRange(rows) {
    if (!rows || !rows.length) return null;
    return [dmy(rows[0].date), dmy(rows[rows.length - 1].date)];
  }
  function chartHTML(vals, labels) {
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
      '<div dir="ltr" style="display:flex;justify-content:space-between;font-size:9.5px;font-weight:800;color:var(--mut-2);margin-top:6px">' +
      "<span>" + esc((labels && labels[0]) || num(Math.min.apply(null, v))) + "</span><span>" +
      esc((labels && labels[1]) || num(Math.max.apply(null, v))) + "</span></div>";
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

  /* ---------- home ---------- */
  function renderHome() {
    var host = q1("#page-home");
    var rows = C.checkins, last = rows[rows.length - 1] || null, first = rows[0] || null;
    var today = rows.filter(function (r) { return String(r.date) === todayISO(); })[0] || null;
    var goals = (C.pg && C.pg.goals) || {};
    var dW = (last && first) ? Number(last.weightKg) - Number(first.weightKg) : null;
    var wGoal = Number(goals.waterMl || goals.water || 2500) || 2500;
    var sGoal = Number(goals.sleep || 8) || 8;
    var inP = rowsInPeriod();
    var days = inP.slice(-4).reverse().map(function (r) {
      return '<div class="lrow" data-act="day" data-date="' + esc(r.date) + '" style="grid-template-columns:1fr auto auto auto;padding-inline:0">' +
        '<div><div class="lrow__nm">' + esc(dmy(r.date)) + "</div><div class=\"lrow__mt\">" + esc(ago(r.date)) + "</div></div>" +
        '<div class="lrow__w num" dir="ltr">' + esc(num(r.weightKg)) + " " + esc(t("ui.kg")) + "</div>" +
        '<div class="lrow__w num" dir="ltr">' + esc(num((r.waterMl || 0) / 1000)) + " L</div>" +
        '<div class="lrow__w num" dir="ltr">' + esc(num(r.sleepHours)) + " " + esc(t("ui.h")) + "</div></div>";
    }).join("");

    host.innerHTML =
      '<div class="ph"><div class="ph__t"><h1>' + esc(t("home.hi", { n: shortName(C.client.name) })) + "</h1>" +
        '<p class="ph__s">' + esc(last ? t("ui.lastLog", { d: dmy(last.date) }) : t("ui.noLog")) + "</p></div>" +
        '<div class="ph__a">' + segHTML() + "</div></div>" +
      customRangeHTML() +
      '<div class="stats stats--3">' +
        statHTML("i-scale", "home.kWeight", (last ? esc(num(last.weightKg)) + "<small>" + esc(t("ui.kg")) + "</small>" : "—"),
          (dW != null ? '<span dir="ltr">' + esc(signed(dW)) + "</span> " + esc(t("ui.kg")) : ""), true) +
        statHTML("i-drop", "home.kWater", today ? esc(num((today.waterMl || 0) / 1000)) + "<small>L</small>" : "—",
          esc(t("ui.of")) + " " + esc(num(wGoal / 1000)) + " L") +
        statHTML("i-moon", "home.kSleep", today ? esc(num(today.sleepHours)) + "<small>" + esc(t("ui.h")) + "</small>" : "—",
          esc(t("ui.of")) + " " + esc(num(sGoal)) + " " + esc(t("ui.h"))) +
      "</div>" +
      '<div class="card"><div class="card__h"><h3>' + esc(t("home.cWeight")) + "</h3><div class=\"sp\"></div><span class=\"muted small\">" +
        esc(t("period." + state.period)) + "</span></div><div class=\"card__b\">" + chartHTML(inP.map(function (r) { return r.weightKg; }), dateRange(inP)) + "</div></div>" +
      '<div class="grid2 grid2--even">' +
        '<div class="card"><div class="card__h"><h3>' + esc(t("home.cWater")) + "</h3></div><div class=\"card__b\">" +
          chartHTML(inP.map(function (r) { return (r.waterMl || 0) / 1000; }), dateRange(inP)) + "</div></div>" +
        '<div class="card"><div class="card__h"><h3>' + esc(t("home.cSleep")) + "</h3></div><div class=\"card__b\">" +
          chartHTML(inP.map(function (r) { return r.sleepHours; }), dateRange(inP)) + "</div></div>" +
      "</div>" +
      '<div class="card"><div class="card__h"><h3>' + esc(t("home.days")) + "</h3><div class=\"sp\"></div><span class=\"muted small\">" +
        esc(inP.length) + "</span></div><div class=\"card__b card__b--tight\">" +
        (days || '<div class="emptypage"><svg class="i"><use href="#i-log"/></svg><b>' + esc(t("period.empty")) + "</b></div>") + "</div></div>" +
      '<div><button class="btn btn--go btn--block" type="button" data-act="go" data-to="log"><svg class="i"><use href="#i-plus"/></svg>' +
        "<span>" + esc(t("home.cta")) + "</span></button></div>";
  }

  /* ---------- log ---------- */
  function renderLog() {
    var host = q1("#page-log");
    var today = C.checkins.filter(function (r) { return String(r.date) === todayISO(); })[0] || null;
    host.innerHTML =
      '<div class="ph"><div class="ph__t"><h1>' + esc(t("log.h1")) + "</h1><p class=\"ph__s\">" + esc(t("log.lead")) + "</p></div></div>" +
      '<div class="card"><div class="card__b"><div class="form">' +
        '<label class="field field--full"><label>' + esc(t("log.weight")) + '</label><input class="input input--ltr" id="inWeight" type="number" step="0.1" inputmode="decimal" value="' +
          esc(today ? today.weightKg : "") + '" placeholder="82.0"></label>' +
        '<label class="field field--full"><label>' + esc(t("log.water")) + "</label><div class=\"waterrow\">" +
          '<input class="input input--ltr" id="inWater" type="number" step="50" min="0" inputmode="numeric" value="' +
          esc(today ? (today.waterMl || 0) : "") + '">' +
          '<div class="chips"><button type="button" class="chip" data-act="water-set" data-v="250">+250</button>' +
          '<button type="button" class="chip" data-act="water-set" data-v="500">+500</button>' +
          '<button type="button" class="chip" data-act="water-set" data-v="750">+750</button></div></div></label>' +
        '<label class="field"><label>' + esc(t("log.sleep")) + '</label><input class="input input--ltr" id="inSleep" type="number" step="0.5" inputmode="decimal" value="' +
          esc(today ? today.sleepHours : "") + '" placeholder="7"></label>' +
        '<label class="field"><label>' + esc(t("log.photo")) + '</label><input class="input" id="inPhoto" type="file" accept="image/*"></label>' +
        '<label class="field field--full"><label>' + esc(t("log.note")) + '</label><textarea class="input" id="inNote" rows="2">' +
          esc(today ? today.note : "") + "</textarea></label>" +
      "</div></div>" +
      '<div class="card__f"><button class="btn btn--go" type="button" id="btnSaveLog"><svg class="i"><use href="#i-check"/></svg><span>' +
        esc(t("log.save")) + '</span></button><span class="note" id="logMsg"></span></div></div>';
    var save = q1("#btnSaveLog");
    save.addEventListener("click", function () {
      var w = Number(q1("#inWeight").value), ml = Number(q1("#inWater").value || 0);
      if (!w || isNaN(w)) { q1("#logMsg").textContent = t("err.generic"); return; }
      save.disabled = true;
      var file = q1("#inPhoto").files && q1("#inPhoto").files[0];
      DB.addCheckin(state.clientId, {
        date: todayISO(), weightKg: w, waterMl: ml,
        sleepHours: Number(q1("#inSleep").value || 0), note: q1("#inNote").value || ""
      }).then(function () {
        if (!file) return null;
        return DB.addPhoto(state.clientId, file, "other").catch(function () { return null; });
      }).then(function () {
        save.disabled = false;
        q1("#logMsg").textContent = t("log.saved");
        q1("#logMsg").className = "note note--ok";
        toast(t("log.saved"));
        return loadClient(state.clientId).then(function () { renderLog(); });
      }).catch(function (e) {
        save.disabled = false;
        q1("#logMsg").textContent = (e && e.message) || t("err.generic");
        q1("#logMsg").className = "note note--err";
      });
    });
    q1("#inPhoto").addEventListener("change", function () {
      var f = this.files && this.files[0];
      if (f) q1("#logMsg").textContent = f.name;
    });
  }

  /* ---------- photos ---------- */
  function renderPhotos() {
    var host = q1("#page-photos");
    var ph = C.photos.slice().sort(function (a, b) { return String(a.takenAt).localeCompare(String(b.takenAt)); });
    var latest = ph.slice(-3).reverse();
    var cmp = ph.length > 1 ? [ph[0], ph[ph.length - 1]] : [];
    host.innerHTML =
      '<div class="ph"><div class="ph__t"><h1>' + esc(t("photos.h1")) + "</h1><p class=\"ph__s\">" + esc(t("photos.lead")) + "</p></div>" +
        '<div class="ph__a"><label class="btn btn--ghost" style="cursor:pointer"><svg class="i"><use href="#i-photos"/></svg><span>' +
        esc(t("photos.add")) + '</span><input type="file" accept="image/*" id="phAdd" hidden></label></div></div>' +
      (latest.length ? '<div class="card"><div class="card__h"><h3>' + esc(t("photos.strip")) + '</h3></div><div class="card__b"><div class="photos photos--3">' +
        latest.map(function (p) { return photoTile(p, true); }).join("") + "</div></div></div>" : "") +
      (cmp.length ? '<div class="card"><div class="card__h"><h3>' + esc(t("photos.compare")) + '</h3><div class="sp"></div><span class="muted small">' +
        esc(t("photos.compareHint")) + '</span></div><div class="card__b"><div class="photos" style="grid-template-columns:repeat(2,1fr)">' +
        cmp.map(function (p) { return photoTile(p, false); }).join("") + "</div></div></div>" : "") +
      '<div class="card"><div class="card__h"><h3>' + esc(t("photos.h1")) + '</h3><div class="sp"></div><span class="muted small">' + esc(ph.length) + "</span></div>" +
        '<div class="card__b">' + (ph.length ? '<div class="photos">' + ph.slice().reverse().map(function (p) { return photoTile(p, true); }).join("") + "</div>" :
        '<div class="emptypage"><svg class="i"><use href="#i-photos"/></svg><b>' + esc(t("photos.empty")) + "</b></div>") + "</div></div>";
    q1("#phAdd").addEventListener("change", function () {
      var f = this.files && this.files[0]; if (!f) return;
      toast(t("ui.loading"));
      DB.addPhoto(state.clientId, f, "other").then(function () {
        return loadClient(state.clientId);
      }).then(function () { renderPhotos(); toast(t("ui.saved")); }).catch(function (e) { toast((e && e.message) || t("err.ui")); });
    });
  }

  /* ---------- plan ---------- */
  function renderPlan() {
    var host = q1("#page-plan"), p = C.plan;
    if (!p) {
      host.innerHTML = '<div class="ph"><div class="ph__t"><h1>' + esc(t("plan.h1")) + "</h1></div></div>" +
        '<div class="card"><div class="emptypage"><svg class="i"><use href="#i-plan"/></svg><b>' + esc(t("plan.empty")) + "</b></div></div>";
      return;
    }
    var items = (p.items || []).map(function (x, i) {
      return "<li><span class=\"n\">" + (i + 1) + "</span><span>" + esc(typeof x === "string" ? x : (x.text || x.title || "")) + "</span></li>";
    }).join("");
    var meals = (p.meals || []).map(function (x, i) {
      return "<li><span class=\"n\">" + (i + 1) + "</span><span>" + esc(typeof x === "string" ? x : (x.text || x.title || "")) + "</span></li>";
    }).join("");
    host.innerHTML =
      '<div class="ph"><div class="ph__t"><h1>' + esc(t("plan.h1")) + "</h1><p class=\"ph__s\">" +
        esc(p.updatedAt ? t("plan.updated", { d: dmy(p.updatedAt) }) : "") + "</p></div></div>" +
      '<div class="grid2"><div class="stack">' +
        '<div class="card"><div class="card__h"><h3>' + esc(p.name || t("plan.name")) + '</h3></div><div class="card__b">' +
          (items ? '<ul class="list">' + items + "</ul>" : '<p class="note">' + esc(t("ui.empty")) + "</p>") + "</div></div>" +
        '<div class="card"><div class="card__h"><h3>' + esc(t("plan.meals")) + '</h3></div><div class="card__b">' +
          (meals ? '<ul class="list">' + meals + "</ul>" : '<p class="note">' + esc(t("ui.empty")) + "</p>") + "</div></div>" +
      "</div>" +
      '<div class="card"><div class="card__b"><div class="stat__k"><svg class="i"><use href="#i-info"/></svg><span>' + esc(t("plan.name")) +
        '</span></div><div class="stat__v" style="font-size:17px">' + esc(p.name || "—") + "</div>" +
        '<p class="note" style="margin-top:8px">' + esc(p.weeks ? p.weeks + " " + (state.lang === "ar" ? "أسبوع" : "weeks") : "") + "</p></div></div>" +
      "</div>";
  }

  /* ---------- day ---------- */
  function renderDay() {
    var host = q1("#page-day");
    if (!state.dayDate) {
      var last = C.checkins[C.checkins.length - 1];
      state.dayDate = last ? String(last.date) : todayISO();
    }
    var d = state.dayDate;
    var row = C.checkins.filter(function (r) { return String(r.date) === d; })[0] || null;
    var inP = rowsInPeriod();
    var dayPhotos = C.photos.filter(function (p) { return String(p.takenAt || "").slice(0, 10) === d; });
    var idx = C.checkins.map(function (r) { return String(r.date); }).indexOf(d);
    host.innerHTML =
      '<div class="ph"><div class="ph__t"><button class="backlink" type="button" data-act="go" data-to="home"><svg class="i"><use href="#i-back"/></svg>' +
        esc(t("nav.home")) + "</button></div></div>" +
      '<div class="card"><div class="card__b"><div class="daynav">' +
        '<button type="button" data-act="day-step" data-n="-1" aria-label="' + esc(t("day.prev")) + '"><svg class="i"><use href="#i-back"/></svg></button>' +
        "<h1>" + esc(dmy(d)) + "</h1>" +
        '<button type="button" data-act="day-step" data-n="1" aria-label="' + esc(t("day.next")) + '"><svg class="i"><use href="#i-next"/></svg></button>' +
      "</div></div></div>" +
      '<div class="card"><div class="card__b">' +
        (row ? '<div class="kv"><span class="k"><svg class="i"><use href="#i-scale"/></svg><span>' + esc(t("log.weight")) + '</span></span><span class="v ltr">' + esc(num(row.weightKg)) + " " + esc(t("ui.kg")) + "</span></div>" +
          '<div class="kv"><span class="k"><svg class="i"><use href="#i-drop"/></svg><span>' + esc(t("log.water")) + '</span></span><span class="v ltr">' + esc(num(row.waterMl)) + " " + esc(t("ui.ml")) + "</span></div>" +
          '<div class="kv"><span class="k"><svg class="i"><use href="#i-moon"/></svg><span>' + esc(t("log.sleep")) + '</span></span><span class="v ltr">' + esc(num(row.sleepHours)) + " " + esc(t("ui.h")) + "</span></div>" +
          (row.note ? '<div class="kv"><span class="k"><svg class="i"><use href="#i-doc"/></svg><span>' + esc(t("log.note")) + '</span></span><span class="v">' + esc(row.note) + "</span></div>" : "") :
          '<p class="note">' + esc(t("day.empty")) + " " + esc(t("day.created")) + "</p>") +
        '<div style="margin-top:12px"><button class="btn btn--ghost" type="button" data-act="day-edit"><svg class="i"><use href="#i-edit"/></svg><span>' +
          esc(t("day.edit")) + "</span></button></div>" +
      "</div></div>" +
      (state.dayEdit ? '<div class="card"><div class="card__b"><div class="form">' +
        '<label class="field"><label>' + esc(t("log.weight")) + '</label><input class="input input--ltr" id="dayW" type="number" step="0.1" inputmode="decimal" value="' + esc(row ? row.weightKg : "") + '"></label>' +
        '<label class="field"><label>' + esc(t("log.water")) + '</label><input class="input input--ltr" id="dayMl" type="number" step="50" inputmode="numeric" value="' + esc(row ? row.waterMl : "") + '"></label>' +
        '<label class="field"><label>' + esc(t("log.sleep")) + '</label><input class="input input--ltr" id="dayS" type="number" step="0.5" inputmode="decimal" value="' + esc(row ? row.sleepHours : "") + '"></label>' +
        '<label class="field field--full"><label>' + esc(t("log.note")) + '</label><textarea class="input" id="dayN" rows="2">' + esc(row ? row.note : "") + "</textarea></label>" +
        "</div></div><div class=\"card__f\"><button class=\"btn btn--go\" type=\"button\" id=\"btnDaySave\"><svg class=\"i\"><use href=\"#i-check\"/></svg><span>" +
        esc(t("day.save")) + '</span></button><span class="note" id="dayMsg"></span></div></div>' : "") +
      '<div class="card"><div class="card__h"><h3>' + esc(t("home.cWeight")) + "</h3><div class=\"sp\"></div>" + segHTML() + "</div><div class=\"card__b\">" +
        chartHTML(inP.map(function (r) { return r.weightKg; }), dateRange(inP)) + "</div></div>" +
      '<div class="card"><div class="card__h"><h3>' + esc(t("day.photos")) + '</h3><div class="sp"></div>' +
        '<label class="btn btn--ghost btn--sm" style="cursor:pointer"><svg class="i"><use href="#i-plus"/></svg><span>' + esc(t("day.addPhoto")) +
        '</span><input type="file" accept="image/*" id="dayPh" hidden></label></div><div class="card__b">' +
        (dayPhotos.length ? '<div class="photos">' + dayPhotos.map(function (p) { return photoTile(p, true); }).join("") + "</div>" :
          '<p class="note">' + esc(t("photos.empty")) + "</p>") + "</div></div>";

    if (state.dayEdit) {
      q1("#btnDaySave").addEventListener("click", function () {
        var w = Number(q1("#dayW").value);
        if (!w || isNaN(w)) { q1("#dayMsg").textContent = t("err.generic"); return; }
        this.disabled = true;
        DB.addCheckin(state.clientId, {
          date: d, weightKg: w, waterMl: Number(q1("#dayMl").value || 0),
          sleepHours: Number(q1("#dayS").value || 0), note: q1("#dayN").value || ""
        }).then(function () {
          return loadClient(state.clientId);
        }).then(function () { state.dayEdit = false; renderDay(); toast(t("ui.saved")); })
          .catch(function (e) { q1("#dayMsg").textContent = (e && e.message) || t("err.generic"); });
      });
    }
    q1("#dayPh").addEventListener("change", function () {
      var f = this.files && this.files[0]; if (!f) return;
      DB.addPhoto(state.clientId, f, "other").then(function () { return loadClient(state.clientId); })
        .then(function () { renderDay(); toast(t("ui.saved")); })
        .catch(function (e) { toast((e && e.message) || t("err.generic")); });
    });
  }

  /* ---------- client file ---------- */
  function renderClient() {
    var host = q1("#page-client"), c = C.client || {};
    var rows = C.checkins, last = rows[rows.length - 1] || null, first = rows[0] || null;
    var dW = (last && first) ? Number(last.weightKg) - Number(first.weightKg) : null;
    var subs = (state.subs || []).filter(function (s) {
      return (s.client_id && s.client_id === c.id) || (s.phone && c.phone && String(s.phone).replace(/\D/g, "").slice(-9) === String(c.phone).replace(/\D/g, "").slice(-9));
    });
    var entries = rows.slice(-5).reverse().map(function (r) {
      return '<div class="lrow" data-act="day" data-date="' + esc(r.date) + '" style="grid-template-columns:1fr auto auto auto;padding-inline:0">' +
        '<div><div class="lrow__nm">' + esc(dmy(r.date)) + '</div><div class="lrow__mt">' + esc(ago(r.date)) + "</div></div>" +
        '<div class="lrow__w num" dir="ltr">' + esc(num(r.weightKg)) + " " + esc(t("ui.kg")) + "</div>" +
        '<div class="lrow__w num" dir="ltr">' + esc(num((r.waterMl || 0) / 1000)) + " L</div>" +
        '<div class="lrow__w num" dir="ltr">' + esc(num(r.sleepHours)) + " " + esc(t("ui.h")) + "</div></div>";
    }).join("");
    var subRows = subs.map(function (s) {
      return '<div class="lrow" data-act="sub" data-id="' + esc(s.id) + '" style="grid-template-columns:1fr auto auto;padding-inline:0">' +
        '<div><div class="lrow__nm">' + esc(dmy(s.created_at)) + '</div><div class="lrow__mt">' + esc(String(s.created_at || "").slice(11, 16)) + "</div></div>" +
        '<div><span class="chip">' + esc(s.lang === "en" ? "EN" : "AR") + "</span></div>" +
        '<div class="lrow__acts"><button type="button"><svg class="i"><use href="#i-next"/></svg></button></div></div>';
    }).join("");

    host.innerHTML =
      '<div class="ph"><div class="ph__t"><button class="backlink" type="button" data-act="go" data-to="coach"><svg class="i"><use href="#i-back"/></svg>' +
        esc(t("client.back")) + "</button></div></div>" +
      (c.approved === false ? '<div class="card stat--acc"><div class="card__b"><b>' + esc(t("client.pendingTitle")) +
        '</b><p class="note" style="margin:6px 0 12px">' + esc(t("client.pendingLead")) + "</p><div class=\"chips\">" +
        '<button class="btn btn--go" type="button" data-act="approve" data-id="' + esc(c.id) + '"><svg class="i"><use href="#i-check"/></svg><span>' + esc(t("client.approve")) + "</span></button>" +
        '<button class="btn btn--ghost" type="button" data-act="reject" data-id="' + esc(c.id) + '"><svg class="i"><use href="#i-x"/></svg><span>' + esc(t("client.reject")) + "</span></button>" +
        "</div></div></div>" : "") +
      '<div class="card"><div class="card__b" style="display:flex;align-items:center;gap:13px;flex-wrap:wrap">' +
        '<div class="avatar" style="width:52px;height:52px;border-radius:15px;font-size:15px">' + esc(initials(c.name)) + "</div>" +
        '<div style="min-width:0;flex:1"><div style="font-size:18px;font-weight:900">' + esc(c.name || "—") + "</div>" +
        '<div class="lrow__mt" style="margin-top:4px">' + esc([c.age ? c.age : null, c.heightCm ? c.heightCm + " " + (state.lang === "ar" ? "سم" : "cm") : null].filter(Boolean).join(" · ") || "—") + "</div></div>" +
        '<div class="chips">' +
          (subs.length ? '<button class="btn btn--ghost btn--sm" type="button" data-act="sub" data-id="' + esc(subs[0].id) + '"><svg class="i"><use href="#i-doc"/></svg><span>' + esc(t("client.assessShort")) + "</span></button>" : "") +
          '<button class="btn btn--sm" type="button" data-act="go" data-to="progress"><svg class="i"><use href="#i-progress"/></svg><span>' + esc(t("client.progress")) + "</span></button>" +
          '<button class="icon-btn" type="button" data-act="modal" data-m="edit" title="' + esc(t("client.editTitle")) + '"><svg class="i"><use href="#i-edit"/></svg></button>' +
          '<button class="icon-btn icon-btn--danger" type="button" data-act="modal" data-m="del" title="' + esc(t("client.deleteTitle")) + '"><svg class="i"><use href="#i-trash"/></svg></button>' +
        "</div></div></div>" +
      '<div class="stats stats--3">' +
        statHTML("i-scale", "home.kWeight", last ? esc(num(last.weightKg)) + "<small>" + esc(t("ui.kg")) + "</small>" : "—",
          dW != null ? '<span dir="ltr">' + esc(signed(dW)) + "</span> " + esc(t("ui.kg")) : "", true) +
        statHTML("i-log", "client.entries", esc(rows.length), esc(last ? t("ui.lastLog", { d: dmy(last.date) }) : t("ui.noLog"))) +
        statHTML("i-photos", "photos.h1", esc(C.photos.length), esc(t("photos.lead"))) +
      "</div>" +
      '<div class="grid2"><div class="stack">' +
        '<div class="card"><div class="card__h"><h3>' + esc(t("client.details")) + '</h3></div><div class="card__b card__b--tight">' +
          '<div class="kv"><span class="k">' + esc(t("client.name")) + '</span><span class="v">' + esc(c.name || "—") + "</span></div>" +
          '<div class="kv"><span class="k">' + esc(t("client.age")) + '</span><span class="v ltr">' + esc(c.age || "—") + "</span></div>" +
          '<div class="kv"><span class="k">' + esc(t("client.height")) + '</span><span class="v ltr">' + esc(c.heightCm ? c.heightCm + " cm" : "—") + "</span></div>" +
          '<div class="kv"><span class="k">' + esc(t("client.phone")) + '</span><span class="v ltr">' + esc(c.phone || "—") + "</span></div>" +
          '<div class="kv"><span class="k">' + esc(t("client.email")) + '</span><span class="v ltr">' + esc(c.email || "—") + "</span></div>" +
        "</div></div>" +
        '<div class="card"><div class="card__h"><h3>' + esc(t("client.linkTitle")) + '</h3><div class="sp"></div><span class="muted small">' +
          esc(t("client.linkHint")) + '</span></div><div class="card__b">' +
          '<input class="input input--ltr" id="clLink" readonly placeholder="' + esc(t("ui.loading")) + '">' +
          '<p class="note" id="clState" style="margin-top:8px"></p>' +
          '<div class="chips" style="margin-top:10px"><button class="btn btn--ghost btn--sm" type="button" id="clCopy" hidden><svg class="i"><use href="#i-link"/></svg><span>' +
            esc(t("client.copy")) + '</span></button><button class="btn btn--ghost btn--sm" type="button" id="clNew" hidden><svg class="i"><use href="#i-plus"/></svg><span>' +
            esc(t("client.newInvite")) + "</span></button></div>" +
        "</div></div>" +
        '<div class="card"><div class="card__h"><h3>' + esc(t("client.entries")) + '</h3><div class="sp"></div><span class="muted small">' +
          esc(t("client.entriesHint")) + '</span></div><div class="card__b card__b--tight">' +
          (entries || '<p class="note" style="padding:10px 0">' + esc(t("ui.noLog")) + "</p>") + "</div></div>" +
      "</div><div class=\"stack\">" +
        '<div class="card"><div class="card__h"><h3>' + esc(t("home.cWeight")) + '</h3></div><div class="card__b">' +
          chartHTML(rows.map(function (r) { return r.weightKg; }), dateRange(rows)) + "</div></div>" +
        '<div class="card"><div class="card__h"><h3>' + esc(t("client.assess")) + "</h3></div><div class=\"card__b card__b--tight\">" +
          (subRows || '<p class="note" style="padding:10px 0">' + esc(t("ui.empty")) + "</p>") + "</div></div>" +
        '<div class="card"><div class="card__h"><h3>' + esc(t("photos.h1")) + '</h3><div class="sp"></div><label class="btn btn--ghost btn--sm" style="cursor:pointer"><svg class="i"><use href="#i-plus"/></svg><span>' +
          esc(t("client.addPhoto")) + '</span><input type="file" accept="image/*" id="clPh" hidden></label></div><div class="card__b">' +
          (C.photos.length ? '<div class="photos photos--3">' + C.photos.slice(-6).reverse().map(function (p) { return photoTile(p, true); }).join("") + "</div>" :
            '<p class="note">' + esc(t("photos.empty")) + "</p>") + "</div></div>" +
      "</div></div>" +
      (state.modal ? '<div class="modal" id="clientModal"><div class="modal__box">' +
        '<div class="modal__h"><b>' + esc(t(state.modal === "del" ? "client.deleteTitle" : "client.editTitle")) +
          '</b><button class="icon-btn" type="button" data-act="modal" data-m=""><svg class="i"><use href="#i-x"/></svg></button></div>' +
        '<div class="modal__b">' +
          (state.modal === "del"
            ? '<p class="note">' + esc(t("client.deleteLead")) + "</p>" +
              '<div id="delStep1" style="margin-top:14px"><button class="btn btn--danger btn--block" type="button" id="btnDelStart"><svg class="i"><use href="#i-trash"/></svg><span>' +
                esc(t("client.deleteStart")) + "</span></button></div>" +
              '<div id="delStep2" hidden style="margin-top:14px"><p class="note">' + esc(t("client.deleteAsk")) + '</p><div class="chips" style="margin-top:10px">' +
                '<button class="btn btn--danger" type="button" id="btnDelGo"><span>' + esc(t("client.deleteGo")) + "</span></button>" +
                '<button class="btn btn--ghost" type="button" id="btnDelNo"><span>' + esc(t("ui.cancel")) + "</span></button></div></div>"
            : '<div class="form">' +
                '<label class="field field--full"><label>' + esc(t("client.name")) + '</label><input class="input" id="ceName" type="text" value="' + esc(c.name || "") + '"></label>' +
                '<label class="field"><label>' + esc(t("client.age")) + '</label><input class="input input--ltr" id="ceAge" type="number" inputmode="numeric" value="' + esc(c.age || "") + '"></label>' +
                '<label class="field"><label>' + esc(t("client.height")) + '</label><input class="input input--ltr" id="ceHeight" type="number" step="0.5" inputmode="decimal" value="' + esc(c.heightCm || "") + '"></label>' +
                '<label class="field field--full"><label>' + esc(t("client.phone")) + '</label><input class="input input--ltr" id="cePhone" type="tel" inputmode="tel" value="' + esc(c.phone || "") + '"></label>' +
              "</div>") +
        '</div><div class="modal__f">' +
          (state.modal === "del" ? "" :
            '<button class="btn btn--go" type="button" id="btnCeSave"><svg class="i"><use href="#i-check"/></svg><span>' + esc(t("client.save")) + "</span></button>") +
          '<button class="btn btn--ghost" type="button" data-act="modal" data-m=""><span>' + esc(t("ui.cancel")) + "</span></button>" +
          '<span class="note" id="ceMsg"></span>' +
        "</div></div></div>" : "");

    /* link */
    DB.clientInvite(c.id, c.phone).then(function (inv) {
      var inp = q1("#clLink"); if (!inp) return;
      if (!inv) { inp.value = ""; inp.placeholder = t("client.linkNone"); q1("#clNew").hidden = false; return; }
      inp.value = location.origin + location.pathname + "?invite=" + inv.token;
      var used = !!inv.used_at, off = !!inv.revoked;
      q1("#clState").textContent = off ? t("client.linkOff") : used ? t("client.linkUsed") : t("client.linkLive");
      q1("#clCopy").hidden = false;
      q1("#clNew").hidden = !(used || off);
      q1("#clCopy").addEventListener("click", function () {
        var v = q1("#clLink").value;
        var done = function () { toast(t("ui.copied")); };
        try { if (navigator.clipboard) navigator.clipboard.writeText(v).then(done, done); else { q1("#clLink").select(); document.execCommand("copy"); done(); } }
        catch (e) { q1("#clLink").select(); }
      });
      q1("#clNew").addEventListener("click", function () {
        DB.createInvite(c.name, c.phone).then(function () { renderClient(); }).catch(function (e) { toast((e && e.message) || t("err.generic")); });
      });
    }).catch(function () { q1("#clState").textContent = t("client.linkNone"); q1("#clNew").hidden = false; });

    q1("#clPh").addEventListener("change", function () {
      var f = this.files && this.files[0]; if (!f) return;
      DB.addPhoto(c.id, f, "other").then(function () { return loadClient(c.id); })
        .then(function () { renderClient(); toast(t("ui.saved")); }).catch(function (e) { toast((e && e.message) || t("err.generic")); });
    });

    if (q1("#btnCeSave")) q1("#btnCeSave").addEventListener("click", function () {
      var patch = {
        name: q1("#ceName").value.trim() || c.name,
        age: q1("#ceAge").value ? Number(q1("#ceAge").value) : null,
        heightCm: q1("#ceHeight").value ? Number(q1("#ceHeight").value) : null,
        phone: q1("#cePhone").value.trim() || c.phone
      };
      this.disabled = true;
      DB.updateClient(c.id, patch).then(function () {
        C.client = Object.assign({}, c, patch);
        q1("#ceMsg").textContent = t("ui.saved"); q1("#ceMsg").className = "note note--ok";
        return loadAll().then(function () { renderClient(); });
      }).catch(function (e) {
        q1("#ceMsg").textContent = (e && e.message) || t("err.generic"); q1("#ceMsg").className = "note note--err";
      });
    });

    if (q1("#btnDelStart")) q1("#btnDelStart").addEventListener("click", function () {
      q1("#delStep1").hidden = true; q1("#delStep2").hidden = false;
    });
    if (q1("#btnDelNo")) q1("#btnDelNo").addEventListener("click", function () {
      q1("#delStep1").hidden = false; q1("#delStep2").hidden = true;
    });
    if (q1("#btnDelGo")) q1("#btnDelGo").addEventListener("click", function () {
      this.disabled = true;
      DB.deleteClient(c.id).then(function () {
        state.clientId = null; C.loaded = false;
        return loadAll().then(function () { toast(t("ui.saved")); go("coach"); });
      }).catch(function (e) { toast((e && e.message) || t("err.generic")); });
    });
  }

  /* ---------- sub (assessment result) ---------- */
  function renderSub() {
    var host = q1("#page-sub");
    host.innerHTML = '<div class="emptypage">' + esc(t("ui.loading")) + "</div>";
    if (!state.subId) { host.innerHTML = '<div class="emptypage"><b>' + esc(t("sub.empty")) + "</b></div>"; return; }
    DB.getSubmission(state.subId).then(function (res) {
      if (!res) { host.innerHTML = '<div class="emptypage"><b>' + esc(t("sub.empty")) + "</b></div>"; return; }
      var sm = res.submission, answers = sm.answers || {};
      var steps = (window.ASSESSMENT && window.ASSESSMENT.steps) || [];
      var labels = {};
      steps.forEach(function (st) { (st.qs || []).forEach(function (x) { labels[x.id] = x.label; }); });
      var order = [];
      steps.forEach(function (st) { (st.qs || []).forEach(function (x) { if (answers[x.id] != null && answers[x.id] !== "") order.push(x.id); }); });
      Object.keys(answers).forEach(function (k) { if (order.indexOf(k) < 0 && k.indexOf("_") !== 0) order.push(k); });
      var ansHTML = order.map(function (k) {
        var v = answers[k];
        var txt = Array.isArray(v) ? v.join(" · ") : (typeof v === "object" ? JSON.stringify(v) : String(v));
        var ltr = /^[\d.,\s+\-/]+$/.test(txt);
        return '<div class="ans"><div class="ans__q">' + esc(labels[k] || k) + '</div><div class="ans__a' + (ltr ? " ltr" : "") + '">' +
          esc(txt || t("sub.none")) + "</div></div>";
      }).join("");
      var photos = (res.photos || []).filter(function (p) { return p.url; });
      host.innerHTML =
        '<div class="ph"><div class="ph__t"><button class="backlink" type="button" data-act="go" data-to="client"><svg class="i"><use href="#i-back"/></svg>' +
          esc(t("client.back")) + "</button></div></div>" +
        '<div class="card"><div class="card__b" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">' +
          '<div class="avatar" style="width:44px;height:44px;border-radius:13px">' + esc(initials(sm.name)) + "</div>" +
          '<div style="flex:1;min-width:0"><div style="font-size:16px;font-weight:900">' + esc(sm.name || "—") + "</div>" +
          '<div class="lrow__mt">' + esc(dmy(sm.created_at)) + " · " + esc(String(sm.created_at || "").slice(11, 16)) +
          (sm.phone ? ' · <span dir="ltr">' + esc(sm.phone) + "</span>" : "") + "</div></div>" +
          '<span class="chip">' + esc(sm.lang === "en" ? "EN" : "AR") + "</span></div></div>" +
        (photos.length ? '<div class="card"><div class="card__h"><h3>' + esc(t("sub.photos")) + "</h3></div><div class=\"card__b\"><div class=\"photos\">" +
          photos.map(function (p) { return '<a class="photo" href="' + esc(p.url) + '" target="_blank" rel="noopener"><img src="' + esc(p.url) + '" alt=""></a>'; }).join("") +
          "</div></div></div>" : "") +
        '<div class="card"><div class="card__h"><h3>' + esc(t("sub.result")) + '</h3><div class="sp"></div><span class="muted small">' +
          esc(order.length) + "</span></div><div class=\"card__b\"><div class=\"answers\">" +
          (ansHTML || '<p class="note">' + esc(t("ui.empty")) + "</p>") + "</div></div></div>";
    }).catch(function (e) {
      host.innerHTML = '<div class="emptypage"><b>' + esc((e && e.message) || t("err.generic")) + "</b></div>";
    });
  }

  /* ---------- how ---------- */
  function renderHow() {
    var host = q1("#page-how");
    var list = (HOW[state.lang] || HOW.ar).map(function (x, i) {
      return '<li><span class="n">' + (i + 1) + "</span><span>" + esc(x) + "</span></li>";
    }).join("");
    host.innerHTML =
      '<div class="ph"><div class="ph__t"><h1>' + esc(t("how.h1")) + '</h1><p class="ph__s">' + esc(t("how.lead")) + "</p></div></div>" +
      '<div class="card"><div class="card__b"><ul class="list">' + list + "</ul></div></div>" +
      '<p class="note">' + esc(t("how.note")) + "</p>";
  }

  /* ---------- progress ---------- */
  function pgData() {
    var d = C.pg || {};
    return {
      meas: d.meas || {},
      goals: d.goals || {},
      intake: (d.intake && String(d.intake.date) === todayISO()) ? d.intake : {}
    };
  }
  function pgSave(patch) {
    var cur = C.pg || {};
    var next = {
      meas: Object.assign({}, cur.meas || {}, (patch && patch.meas) || {}),
      goals: Object.assign({}, cur.goals || {}, (patch && patch.goals) || {}),
      intake: (patch && patch.intake) || (cur.intake && String(cur.intake.date) === todayISO() ? cur.intake : { date: todayISO() })
    };
    C.pg = next;
    return DB.saveProgress(state.clientId, next).then(function () { pgNoTable = false; return true; },
      function (e) {
        if (e && e.code === "no_progress_table") { pgNoTable = true; return false; }
        throw e;
      });
  }
  function renderProgress() {
    var host = q1("#page-progress"), c = C.client || {};
    var d = pgData(), meas = d.meas, goals = d.goals, intake = d.intake;
    var rows = C.checkins, last = rows[rows.length - 1] || null, first = rows[0] || null;
    var today = rows.filter(function (r) { return String(r.date) === todayISO(); })[0] || null;
    var waterGoal = Number(goals.waterMl || 2500) || 2500, sleepGoal = Number(goals.sleep || 8) || 8;
    var calGoal = Number(goals.cal || 0), calNow = Number(intake.cal || 0);
    var waterNow = today ? Number(today.waterMl || 0) : 0, sleepNow = today ? Number(today.sleepHours || 0) : 0;
    var bmi = (last && c.heightCm) ? (Number(last.weightKg) / Math.pow(Number(c.heightCm) / 100, 2)) : null;
    var dW = (last && first) ? Number(last.weightKg) - Number(first.weightKg) : null;
    var pctW = Math.min(100, Math.round(waterNow / waterGoal * 100));
    var pctS = Math.min(100, Math.round(sleepNow / sleepGoal * 100));
    var pctC = calGoal ? Math.min(100, Math.round(calNow / calGoal * 100)) : 0;
    function bar(v, goal, col) {
      var p = goal ? Math.min(100, Math.round(Number(v || 0) / Number(goal) * 100)) : 0;
      return '<div class="meter"><i style="width:' + p + "%;background:" + col + '"></i></div>';
    }
    var macro = function (label, v, g, col) {
      return '<div class="macro"><span>' + esc(t(label)) + '</span><em dir="ltr">' + esc(num(v || 0)) + (g ? " / " + esc(num(g)) : "") + "</em>" + bar(v, g, col) + "</div>";
    };
    var measRow = function (label, v) {
      return '<div class="kv"><span class="k">' + esc(t(label)) + '</span><span class="v ltr">' + (v != null && v !== "" ? esc(num(v)) + " cm" : "—") + "</span></div>";
    };
    var insight = function (icon, txt) {
      return '<p style="display:flex;gap:8px;margin:0 0 9px;font-size:11.5px;font-weight:700;line-height:1.6"><svg class="i" style="width:15px;height:15px;color:var(--acc);flex:0 0 auto"><use href="#' + icon + '"/></svg><span>' + esc(txt) + "</span></p>";
    };
    var ins = [];
    ins.push(insight("i-drop", (state.lang === "ar" ? "المايه: " : "Water: ") + num(waterNow) + " " + t("ui.of") + " " + num(waterGoal) + " " + t("ui.ml")));
    ins.push(insight("i-moon", (state.lang === "ar" ? "النوم: " : "Sleep: ") + num(sleepNow) + " " + t("ui.of") + " " + num(sleepGoal) + " " + t("ui.h")));
    if (calGoal) ins.push(insight("i-flame", (state.lang === "ar" ? "السعرات: " : "Calories: ") + num(calNow) + " " + t("ui.of") + " " + num(calGoal)));
    ins.push(insight("i-check", t("progress.keepGoing")));

    host.innerHTML =
      '<div class="ph"><div class="ph__t"><h1>' + esc(t("progress.h1")) + "</h1><p class=\"ph__s\">" + esc(c.name || "") + "</p></div>" +
        '<div class="ph__a"><span class="chip">' + esc(t("period." + state.period)) + "</span></div></div>" +
      (pgNoTable ? '<div class="card"><div class="card__b"><p class="note">' + esc(t("progress.setup")) +
        '</p><a class="btn btn--ghost btn--sm" style="margin-top:10px" href="../demo/sql/progress-setup.html" target="_blank" rel="noopener">' +
        esc(t("progress.setupBtn")) + "</a></div></div>" : "") +
      '<div class="stats stats--5">' +
        statHTML("i-scale", "progress.weight", last ? esc(num(last.weightKg)) + "<small>" + esc(t("ui.kg")) + "</small>" : "—",
          dW != null ? '<span dir="ltr">' + esc(signed(dW)) + "</span> " + esc(t("ui.kg")) : "", true) +
        statHTML("i-ruler", "progress.waist", meas.waist ? esc(num(meas.waist)) + "<small>cm</small>" : "—", "") +
        statHTML("i-drop", "progress.water", esc(num(waterNow)) + "<small>" + esc(t("ui.ml")) + "</small>", pctW + "% " + esc(t("progress.onTarget"))) +
        statHTML("i-moon", "progress.sleep", esc(num(sleepNow)) + "<small>" + esc(t("ui.h")) + "</small>", pctS + "% " + esc(t("progress.onTarget"))) +
        statHTML("i-flame", "progress.cal", esc(num(calNow)), calGoal ? pctC + "% " + esc(t("progress.onTarget")) : esc(t("progress.noGoal"))) +
      "</div>" +
      '<div class="grid2">' +
        '<div class="card"><div class="card__h"><h3>' + esc(t("progress.calTitle")) + '</h3><div class="sp"></div>' +
          '<button class="btn btn--ghost btn--sm" type="button" data-act="pg-edit" data-w="goal"><svg class="i"><use href="#i-cog"/></svg><span>' + esc(t("progress.goals")) + '</span></button>' +
          '<button class="btn btn--ghost btn--sm" type="button" data-act="pg-edit" data-w="nut"><svg class="i"><use href="#i-plus"/></svg><span>' + esc(t("progress.addIntake")) + "</span></button></div>" +
          '<div class="card__b" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">' +
            '<div class="donut" style="background:conic-gradient(var(--acc) ' + pctC + '%, var(--surface-3) ' + pctC + '%)">' +
              '<div class="donut__mid"><b>' + (calGoal ? pctC + "%" : "—") + "</b><span>" + esc(t("progress.onTarget")) + "</span></div></div>" +
            '<div class="macros">' +
              macro("progress.protein", intake.protein, goals.protein, "linear-gradient(90deg,#1e9ad0,#5fc8ef)") +
              macro("progress.carbs", intake.carbs, goals.carbs, "linear-gradient(90deg,#e07d12,#f8c873)") +
              macro("progress.fats", intake.fats, goals.fats, "linear-gradient(90deg,#5c3fbb,#a68bea)") +
            "</div></div></div>" +
        '<div class="card"><div class="card__h"><h3>' + esc(t("progress.measTitle")) + '</h3><div class="sp"></div>' +
          '<button class="btn btn--ghost btn--sm" type="button" data-act="pg-edit" data-w="meas"><svg class="i"><use href="#i-edit"/></svg><span>' + esc(t("progress.editMeas")) + "</span></button></div>" +
          '<div class="card__b card__b--tight">' +
            measRow("progress.chest", meas.chest) + measRow("progress.waistM", meas.waist) + measRow("progress.hips", meas.hips) +
            measRow("progress.arms", meas.arms) + measRow("progress.thighs", meas.thighs) +
            '<div class="kv"><span class="k">' + esc(t("progress.fat")) + '</span><span class="v ltr">' + (meas.fat ? esc(num(meas.fat)) + "%" : "—") + "</span></div>" +
            '<div class="kv"><span class="k">' + esc(esc(state.lang === "ar" ? "BMI" : "BMI")) + '</span><span class="v ltr">' + (bmi ? esc(num(bmi)) : "—") + "</span></div>" +
            '<div class="kv"><span class="k">' + esc(t("progress.height")) + '</span><span class="v ltr">' + (c.heightCm ? esc(num(c.heightCm)) + " cm" : "—") + "</span></div>" +
          "</div></div>" +
      "</div>" +
      '<div class="grid2">' +
        '<div class="card"><div class="card__h"><h3>' + esc(t("progress.waterTitle")) + '</h3></div><div class="card__b" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">' +
          '<div class="ring" style="background:conic-gradient(#5fc8ef ' + pctW + '%, var(--surface-3) ' + pctW + '%)"><span>' + pctW + "%</span></div>" +
          '<div style="flex:1;min-width:120px"><div class="stat__v" style="font-size:20px" dir="ltr">' + esc(num(waterNow)) + " " + esc(t("ui.ml")) + "</div>" +
          '<div class="chips" style="margin-top:10px"><button class="btn btn--sm" type="button" data-act="pg-water" data-add="250">+250</button>' +
          '<button class="btn btn--sm" type="button" data-act="pg-water" data-add="500">+500</button></div></div></div></div>' +
        '<div class="card"><div class="card__h"><h3>' + esc(t("progress.sleepTitle")) + '</h3></div><div class="card__b" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">' +
          '<div class="ring" style="background:conic-gradient(#a68bea ' + pctS + '%, var(--surface-3) ' + pctS + '%)"><span>' + pctS + "%</span></div>" +
          '<div style="flex:1;min-width:120px"><div class="waterrow"><input class="input input--ltr" id="pgSleep" type="number" step="0.5" min="0" max="24" inputmode="decimal" value="' + esc(sleepNow || "") + '" placeholder="7">' +
          '<button class="btn btn--sm" type="button" id="btnSleepSave">' + esc(t("ui.save")) + "</button></div></div></div></div>" +
      "</div>" +
      '<div class="grid2 grid2--even">' +
        '<div class="card"><div class="card__h"><h3>' + esc(t("progress.insights")) + '</h3></div><div class="card__b">' + ins.join("") + "</div></div>" +
        '<div class="card"><div class="card__h"><h3>' + esc(t("progress.weightChart")) + "</h3></div><div class=\"card__b\">" +
          chartHTML(rowsInPeriod().map(function (r) { return r.weightKg; }), dateRange(rowsInPeriod())) + "</div></div>" +
      "</div>" +
      (state.pgEdit === "meas" ? '<div class="card"><div class="card__h"><h3>' + esc(t("progress.editMeas")) + '</h3><div class="sp"></div>' +
        '<button class="btn btn--ghost btn--sm" type="button" data-act="pg-close"><span>' + esc(t("ui.cancel")) + "</span></button></div><div class=\"card__b\"><div class=\"form\">" +
        [["chest", "progress.chest"], ["waist", "progress.waistM"], ["hips", "progress.hips"], ["arms", "progress.arms"], ["thighs", "progress.thighs"], ["fat", "progress.fat"]].map(function (x) {
          return '<label class="field"><label>' + esc(t(x[1])) + '</label><input class="input input--ltr" data-meas="' + x[0] + '" type="number" step="0.5" inputmode="decimal" value="' + esc(meas[x[0]] || "") + '"></label>';
        }).join("") +
        '</div></div><div class="card__f"><button class="btn btn--go" type="button" id="btnMeasSave"><svg class="i"><use href="#i-check"/></svg><span>' + esc(t("ui.save")) + "</span></button></div></div>" : "") +
      (state.pgEdit === "nut" ? '<div class="card"><div class="card__h"><h3>' + esc(t("progress.addIntake")) + '</h3><div class="sp"></div>' +
        '<button class="btn btn--ghost btn--sm" type="button" data-act="pg-close"><span>' + esc(t("ui.cancel")) + "</span></button></div><div class=\"card__b\"><div class=\"form\">" +
        [["cal", "progress.calGoal"], ["protein", "progress.proteinGoal"], ["carbs", "progress.carbsGoal"], ["fats", "progress.fatsGoal"]].map(function (x) {
          return '<label class="field"><label>' + esc(t(x[1])) + '</label><input class="input input--ltr" data-nut="' + x[0] + '" type="number" inputmode="numeric" value="' + esc(intake[x[0]] || "") + '"></label>';
        }).join("") +
        '</div></div><div class="card__f"><button class="btn btn--go" type="button" id="btnNutSave"><svg class="i"><use href="#i-check"/></svg><span>' + esc(t("ui.save")) + "</span></button></div></div>" : "") +
      (state.pgEdit === "goal" ? '<div class="card"><div class="card__h"><h3>' + esc(t("progress.goals")) + '</h3><div class="sp"></div>' +
        '<button class="btn btn--ghost btn--sm" type="button" data-act="pg-close"><span>' + esc(t("ui.cancel")) + "</span></button></div><div class=\"card__b\"><div class=\"form\">" +
        [["cal", "progress.calGoal"], ["protein", "progress.proteinGoal"], ["carbs", "progress.carbsGoal"], ["fats", "progress.fatsGoal"], ["waterMl", "progress.waterGoal"], ["sleep", "progress.sleepGoal"]].map(function (x) {
          return '<label class="field"><label>' + esc(t(x[1])) + '</label><input class="input input--ltr" data-goal="' + x[0] + '" type="number" step="0.5" inputmode="decimal" value="' + esc(goals[x[0]] || "") + '"></label>';
        }).join("") +
        '</div></div><div class="card__f"><button class="btn btn--go" type="button" id="btnGoalSave"><svg class="i"><use href="#i-check"/></svg><span>' + esc(t("ui.save")) + "</span></button></div></div>" : "") +
      "";

    q1("#btnSleepSave").addEventListener("click", function () {
      var v = Number(q1("#pgSleep").value || 0);
      this.disabled = true;
      DB.addCheckin(state.clientId, { date: todayISO(), weightKg: last ? last.weightKg : 0, waterMl: waterNow, sleepHours: v, note: today ? today.note : "" })
        .then(function () { return loadClient(state.clientId); })
        .then(function () { renderProgress(); toast(t("ui.saved")); })
        .catch(function (e) { toast((e && e.message) || t("err.generic")); });
    });
    if (state.pgEdit === "meas") {
      q1("#btnMeasSave").addEventListener("click", function () {
        var patch = {};
        Array.prototype.forEach.call(document.querySelectorAll("[data-meas]"), function (inp) {
          if (inp.value !== "") patch[inp.getAttribute("data-meas")] = Number(inp.value);
        });
        pgSave({ meas: patch }).then(function (ok) {
          state.pgEdit = null; renderProgress(); toast(ok ? t("ui.saved") : t("progress.setup"));
        }).catch(function (e) { toast((e && e.message) || t("err.generic")); });
      });
    }
    if (state.pgEdit === "nut") {
      q1("#btnNutSave").addEventListener("click", function () {
        var intake2 = { date: todayISO() };
        Array.prototype.forEach.call(document.querySelectorAll("[data-nut]"), function (inp) {
          if (inp.value !== "") intake2[inp.getAttribute("data-nut")] = Number(inp.value);
        });
        pgSave({ intake: intake2 }).then(function (ok) {
          state.pgEdit = null; renderProgress(); toast(ok ? t("ui.saved") : t("progress.setup"));
        }).catch(function (e) { toast((e && e.message) || t("err.generic")); });
      });
    }
    if (state.pgEdit === "goal") {
      q1("#btnGoalSave").addEventListener("click", function () {
        var patch = {};
        Array.prototype.forEach.call(document.querySelectorAll("[data-goal]"), function (inp) {
          if (inp.value !== "") patch[inp.getAttribute("data-goal")] = Number(inp.value);
        });
        pgSave({ goals: patch }).then(function (ok) {
          state.pgEdit = null; renderProgress(); toast(ok ? t("ui.saved") : t("progress.setup"));
        }).catch(function (e) { toast((e && e.message) || t("err.generic")); });
      });
    }
  }

  /* ---------- routing ---------- */
  var ROUTES = { signin: 1, coach: 1, home: 1, log: 1, photos: 1, plan: 1, client: 1, progress: 1, sub: 1, day: 1, how: 1 };
  var RAILMAP = { client: "coach", sub: "coach", day: "home" };
  var RENDER = { home: renderHome, log: renderLog, photos: renderPhotos, plan: renderPlan, client: renderClient,
    progress: renderProgress, sub: renderSub, day: renderDay, how: renderHow };
  function crumb() {
    var r = state.route;
    var names = { home: "nav.home", log: "nav.log", photos: "nav.photos", plan: "nav.plan", coach: "nav.coach",
      progress: "nav.progress", how: "how.h1", client: "client.back", sub: "sub.h1", day: "day.h1" };
    var node = q1("#crumb"); if (!node) return;
    var who = (C.client && C.client.name && r !== "coach" && r !== "how") ? " · " + C.client.name : "";
    node.innerHTML = "<span>" + esc(t(names[r] || "nav.home")) + "</span>" + (who ? "<b>" + esc(who) + "</b>" : "");
  }
  function paintRoute() {
    var r = state.route;
    if (r === "coach") { renderCoach(); crumb(); return; }
    if (r === "signin") { crumb(); return; }
    if (r === "how") { renderHow(); crumb(); return; }
    var host = q1("#page-" + r);
    if (!host) return;
    if (!state.clientId) { host.innerHTML = needClient(); crumb(); return; }
    if (!C.loaded || C.client.id !== state.clientId) {
      host.innerHTML = '<div class="emptypage">' + esc(t("ui.loading")) + "</div>";
      loadClient(state.clientId).then(function () { paintRoute(); }, function () { host.innerHTML = needClient(); });
      return;
    }
    if (RENDER[r]) RENDER[r]();
    crumb();
  }
  function go(route) {
    if (!ROUTES[route]) route = state.coach ? "coach" : "home";
    if (!state.coach && (route === "coach" || route === "sub" || route === "progress")) route = "home";
    state.route = route;
    if (route !== "day") state.dayEdit = false;
    if (route !== "progress") state.pgEdit = null;
    $$(".screen").forEach(function (s) { s.classList.toggle("is-on", s.getAttribute("data-screen") === route); });
    var active = RAILMAP[route] || route;
    $$(".rail__item").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-nav") === active); });
    var out = q1("#btnSignOut"); if (out) out.hidden = !state.coach;
    if (location.hash.slice(1) !== route) history.replaceState(null, "", "#" + route);
    paintRoute();
  }

  /* ---------- actions ---------- */
  function shiftDay(n) {
    var d = new Date((state.dayDate || todayISO()) + "T00:00:00");
    d.setDate(d.getDate() + n);
    state.dayDate = isoOf(d); state.dayEdit = false;
    renderDay();
  }
  function todayRow() { return C.checkins.filter(function (r) { return String(r.date) === todayISO(); })[0] || null; }
  function addWater(ml) {
    var t0 = todayRow(), last = C.checkins[C.checkins.length - 1] || null;
    DB.addCheckin(state.clientId, {
      date: todayISO(), weightKg: t0 ? t0.weightKg : (last ? last.weightKg : 0),
      waterMl: (t0 ? Number(t0.waterMl || 0) : 0) + ml, sleepHours: t0 ? t0.sleepHours : 0, note: t0 ? t0.note : ""
    }).then(function () { return loadClient(state.clientId); })
      .then(function () { paintRoute(); toast(t("ui.saved")); })
      .catch(function (e) { toast((e && e.message) || t("err.generic")); });
  }
  function onAct(ev) {
    var el = ev.target.closest("[data-act]");
    if (!el) return;
    var a = el.getAttribute("data-act"), id = el.getAttribute("data-id");
    if (a === "go") go(el.getAttribute("data-to"));
    else if (a === "client") openClient(id);
    else if (a === "sub") { state.subId = id; go("sub"); }
    else if (a === "day") { state.dayDate = el.getAttribute("data-date"); state.dayEdit = false; go("day"); }
    else if (a === "day-step") shiftDay(Number(el.getAttribute("data-n")));
    else if (a === "day-edit") { state.dayEdit = true; renderDay(); }
    else if (a === "period") { state.period = el.getAttribute("data-p"); paintRoute(); }
    else if (a === "water-set") {
      var wi = q1("#inWater");
      if (wi) wi.value = Number(wi.value || 0) + Number(el.getAttribute("data-v"));
    } else if (a === "photo-del") {
      var p = C.photos.filter(function (x) { return String(x.id) === String(id); })[0];
      if (!p) return;
      if (!window.confirm(t("client.deleteAsk"))) return;
      DB.deletePhoto(p).then(function () { return loadClient(state.clientId); })
        .then(function () { paintRoute(); toast(t("ui.saved")); })
        .catch(function (e) { toast((e && e.message) || t("err.generic")); });
    } else if (a === "pg-edit") { state.pgEdit = el.getAttribute("data-w"); renderProgress(); }
    else if (a === "pg-close") { state.pgEdit = null; renderProgress(); }
    else if (a === "pg-water") addWater(Number(el.getAttribute("data-add")));
    else if (a === "modal") { state.modal = el.getAttribute("data-m") || null; renderClient(); }
    else if (a === "approve" || a === "reject") {
      DB.setApproved(id, a === "approve").then(function () { return loadAll(); })
        .then(function () { C.loaded = false; return loadClient(id); })
        .then(function () { renderClient(); toast(t("ui.saved")); })
        .catch(function (e) { toast((e && e.message) || t("err.generic")); });
    }
  }

  /* ---------- invite link (?invite=) ---------- */
  function inviteBoot() {
    var m = /[?&]invite=([^&]+)/.exec(location.search);
    if (!m) return false;
    var tok = decodeURIComponent(m[1]);
    state.invite = tok;
    var card = q1("#inviteCard"), login = q1("#loginCard");
    if (login) login.hidden = true;
    if (card) card.hidden = false;
    DB.inviteStatus(tok).then(function (s) {
      var lbl = q1("#invName");
      if (lbl) lbl.textContent = s && s.valid ? (s.label || "") : t("invite.bad");
      var go2 = q1("#btnInvite");
      if (go2) go2.disabled = !(s && s.valid);
    }).catch(function () {});
    var btn = q1("#btnInvite");
    if (btn) btn.addEventListener("click", function () {
      var name = q1("#invFullName").value.trim(), phone = q1("#invPhone").value.trim();
      var email = q1("#invEmail").value.trim(), pass = q1("#invPass").value;
      var msg = q1("#invMsg");
      if (!name || !email || !pass) { msg.hidden = false; msg.textContent = t("invite.need"); return; }
      btn.disabled = true;
      DB.signUp(email, pass).then(function (r) {
        if (r && r.needsConfirm) { msg.hidden = false; msg.textContent = t("invite.confirm"); return null; }
        return DB.claimInvite(tok, name, phone).then(function (res) {
          if (!res || !res.ok) throw new Error(t("invite.bad"));
          return DB.signIn(email, pass).then(function () { return DB.refreshRole(); }).then(function () {
            state.coach = false;
            return DB.currentClientId().then(function (cid) {
              state.clientId = cid; C.loaded = false;
              msg.hidden = false; msg.textContent = t("invite.done");
              return loadClient(cid).then(function () { go("home"); });
            });
          });
        });
      }).catch(function (e) {
        btn.disabled = false;
        msg.hidden = false;
        msg.textContent = (e && e.message) || t("err.generic");
      });
    });
    return true;
  }

  /* ---------------- auth ---------------- */
  function signIn() {
    var email = $("#authEmail").value.trim();
    var pass = $("#authPass").value;
    var msg = $("#authMsg");
    msg.hidden = true;
    if (!email || !pass) { msg.hidden = false; msg.textContent = t("err.auth"); return; }
    var btn = $("#btnSignIn");
    btn.disabled = true;
    DB.signIn(email, pass).then(function () {
      return DB.refreshRole();
    }).then(function (isCoach) {
      state.coach = !!isCoach;
      if (state.coach) return loadAll();
      return DB.currentClientId().then(function (cid) {
        state.clientId = cid; C.loaded = false;
        return cid ? loadClient(cid) : null;
      });
    }).then(function () {
      btn.disabled = false;
      go(state.coach ? "coach" : (state.clientId ? "home" : "signin"));
    }).catch(function (e) {
      btn.disabled = false;
      msg.hidden = false;
      msg.textContent = (e && e.message) || t("err.auth");
    });
  }

  function signOut() {
    DB.signOut().then(function () {
      state.coach = false; state.clients = []; state.pending = []; state.invites = []; state.subs = [];
      go("signin");
    });
  }

  /* ---------------- bind ---------------- */
  function bind() {
    $$("#railNav .rail__item").forEach(function (b) {
      b.addEventListener("click", function () { go(b.getAttribute("data-nav")); });
    });
    $("#btnSettings").addEventListener("click", function () { toast(t("nav.settings")); });
    $("#btnMe").addEventListener("click", function () {
      if (state.coach) signOut(); else go("signin");
    });
    $("#btnSignOut").addEventListener("click", signOut);
    $("#btnSignIn").addEventListener("click", signIn);
    $("#authPass").addEventListener("keydown", function (e) { if (e.key === "Enter") signIn(); });
    $("#authEmail").addEventListener("keydown", function (e) { if (e.key === "Enter") $("#authPass").focus(); });
    $("#btnLang").addEventListener("click", function () {
      state.lang = state.lang === "ar" ? "en" : "ar";
      try { localStorage.setItem("ay2-lang", state.lang); } catch (e) {}
      paintText(); if (state.route === "coach") renderCoach();
    });
    $("#btnTheme").addEventListener("click", function () {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.theme);
      try { localStorage.setItem("ay2-theme", state.theme); } catch (e) {}
      $("#btnTheme").querySelector("use").setAttribute("href", state.theme === "dark" ? "#i-moon" : "#i-sparkle");
    });
    $$("#coachTabs button").forEach(function (b) {
      b.addEventListener("click", function () { state.tab = b.getAttribute("data-tab"); renderCoach(); });
    });
    $("#coachSearch").addEventListener("input", function (e) { state.q = e.target.value; paintLedger(); });
    $("#btnInvNew").addEventListener("click", function () { toast(t("coach.newInvite")); });
    document.addEventListener("click", onAct);
    window.addEventListener("hashchange", function () {
      var h = location.hash.slice(1);
      if (ROUTES[h] && h !== state.route) go(h);
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    paintText();
    bind();
    if (inviteBoot()) return;
    $("#btnTheme").querySelector("use").setAttribute("href", state.theme === "dark" ? "#i-moon" : "#i-sparkle");
    if (!DB || !DB.init || !DB.init()) { go("signin"); return; }
    DB.probe().then(function (r) {
      if (!r || !r.ok || !r.session) { go("signin"); return; }
      state.coach = !!r.coach;
      if (!state.coach) {
        return DB.currentClientId().then(function (cid) {
          if (!cid) { go("signin"); return; }
          state.clientId = cid; C.loaded = false;
          return loadClient(cid).then(function () { go("home"); });
        });
      }
      return loadAll().then(function () { go("coach"); });
    }).catch(function () { go("signin"); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
