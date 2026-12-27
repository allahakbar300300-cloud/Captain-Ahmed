/* AY Nutrition — شاشات النموذج التجريبي. البيانات كلها من window.AYData (demo/data.js). */
(function () {
  "use strict";
  var LANG = "ar";
  try { LANG = localStorage.getItem("ay-lang") === "en" ? "en" : "ar"; } catch (e) {}
  var EN = LANG === "en";

  var T = {
    ar: {
      badge: "نسخة تجريبية · بيانات وهمية",
      "signin.h1": "دخول العميل",
      "signin.lead": "شكل الشاشة اللي العميل هيشوفها. مفيش حسابات حقيقية هنا.",
      "signin.email": "الإيميل",
      "signin.pass": "كلمة السر",
      "signin.btn": "دخول",
      "signin.note": "أي إيميل وأي كلمة سر بتفتح — كل الأرقام والأسماء على الصفحة دي وهمية.",
      "signin.coach": "دخول لوحة المدرب",
      "home.hello": "أهلا، عميل تجريبي",
      "home.sub": "برنامج التحول الكامل",
      "home.weight": "الوزن الحالي",
      "home.water": "الماء النهارده",
      "home.sleep": "النوم النهارده",
      "home.waterUnit": "كوب",
      "home.sleepUnit": "ساعة",
      "home.chart": "الوزن على مدار الأسابيع",
      "home.chartHint": "كل نقطة = تسجيل",
      "home.cta": "سجّل النهارده",
      "log.h1": "تسجيل النهارده",
      "log.lead": "الأرقام دي بتتحدث في الصفحة على طول — تجربة الشكل بس.",
      "log.weight": "الوزن (كجم)",
      "log.water": "الماء",
      "log.cups": "كوب (250 مل)",
      "log.sleep": "النوم (ساعات)",
      "log.photo": "صورة تقدّم النهارده",
      "log.save": "حفظ التسجيل",
      "log.saved": "اتسجل — شوف الصفحة الرئيسية اتحدثت.",
      "photos.h1": "صور التقدم",
      "photos.lead": "صور توضيحية للنموذج، مش صور عميل حقيقي.",
      "plan.h1": "خطتك",
      "plan.kicker": "البرنامج الحالي",
      "plan.note": "ده شكل عرض الخطة جوه حساب العميل.",
      "plan.meals": "الأكل النهارده",
      "coach.h1": "لوحة المدرب",
      "coach.total": "إجمالي العملاء",
      "coach.today": "تسجيلات النهارده",
      "coach.list": "العملاء",
      "coach.last": "آخر تسجيل",
      "client.back": "رجوع للعملاء",
      "how.h1": "إيه اللي محتاج يتحقق عشان ده يبقى حقيقي",
      "how.lead": "النموذج ده شكله بس. تشغيله بجد محتاج الحاجات دي.",
      "how.screens": "لكل شاشة: السيرفر لازم يوفر إيه",
      "how.note": "الموقع الحالي ستاتيك — مش بيسجل دخول ولا بيخزن أي بيانات ولا صور. مفيش أي بيانات عميل حقيقية في النموذج ده.",
      "tab.home": "الرئيسية", "tab.log": "تسجيل", "tab.photos": "الصور", "tab.plan": "الخطة", "tab.coach": "المدرب",
      howTitle: "إيه اللي محتاج يتحقق",
      before: "قبل", week4: "أسبوع 4", after: "بعد", today: "النهارده",
      kg: "كجم", years: "سنة", cm: "سم",
      savedOk: "اتسجل", notSaved: "مقدرتش أسجل، جرب تاني"
    },
    en: {
      badge: "Preview · sample data",
      "signin.h1": "Client sign in",
      "signin.lead": "This is the screen a client would see. There are no real accounts here.",
      "signin.email": "Email",
      "signin.pass": "Password",
      "signin.btn": "Sign in",
      "signin.note": "Any email and any password opens it — every number and name here is sample data.",
      "signin.coach": "Open the coach side",
      "home.hello": "Hi, sample client",
      "home.sub": "Full transformation plan",
      "home.weight": "Current weight",
      "home.water": "Water today",
      "home.sleep": "Sleep today",
      "home.waterUnit": "cups",
      "home.sleepUnit": "hours",
      "home.chart": "Weight over the weeks",
      "home.chartHint": "each point is a check-in",
      "home.cta": "Log today",
      "log.h1": "Log today",
      "log.lead": "These numbers update the page right away — this is a shape to react to.",
      "log.weight": "Weight (kg)",
      "log.water": "Water",
      "log.cups": "cups (250 ml)",
      "log.sleep": "Sleep (hours)",
      "log.photo": "Today's progress photo",
      "log.save": "Save today's log",
      "log.saved": "Saved — the home screen updated.",
      "photos.h1": "Progress photos",
      "photos.lead": "Illustrative photos for the prototype, not a real client.",
      "plan.h1": "Your plan",
      "plan.kicker": "Current program",
      "plan.note": "This is how the plan would look inside the client's account.",
      "plan.meals": "Today's food",
      "coach.h1": "Coach side",
      "coach.total": "Clients registered",
      "coach.today": "Check-ins today",
      "coach.list": "Clients",
      "coach.last": "Last check-in",
      "client.back": "Back to clients",
      "how.h1": "What it takes to make this real",
      "how.lead": "This prototype is only the shape. Running it for real needs the following.",
      "how.screens": "Per screen: what the backend must provide",
      "how.note": "The current site is static — it has no sign-in and stores no data or photos. Nothing here is a real client's data.",
      "tab.home": "Home", "tab.log": "Log", "tab.photos": "Photos", "tab.plan": "Plan", "tab.coach": "Coach",
      howTitle: "What it takes",
      before: "Before", week4: "Week 4", after: "After", today: "today",
      kg: "kg", years: "years", cm: "cm",
      savedOk: "Saved", notSaved: "Could not save, try again"
    }
  };
  var S = T[LANG];

  var HOW = EN ? [
    "Real accounts: each client signs in with their own login, and a coach account for you.",
    "A database that keeps every client's data separate, so a client only ever sees his own file.",
    "A place to store photos (they are heavy files, not text), with access control.",
    "Server-side code that saves a check-in, updates the chart, and lets the coach see all clients.",
    "Privacy and safety: who can see what, a way to delete a client's file, and a backup.",
    "Ongoing running cost and maintenance (hosting, database, storage) — a static site cannot do any of it."
  ] : [
    "حسابات حقيقية: كل عميل بيدخل بإيميله وكلمة سره، وحساب مدرب ليك.",
    "قاعدة بيانات بتخلي بيانات كل عميل منفصلة، فالعميل بيشوف ملفه هو بس.",
    "مكان لتخزين الصور (ملفات تقيلة مش نص) بصلاحيات وصول.",
    "كود على سيرفر بيسجل التسجيل ويحدّث الشارت ويخلي المدرب يشوف كل العملاء.",
    "الخصوصية والأمان: مين يشوف إيه، طريقة لمسح ملف عميل، ونسخة احتياطية.",
    "تكلفة تشغيل وصيانة مستمرة (استضافة، قاعدة بيانات، تخزين) — والموقع الحالي ستاتيك مش بيعمل حاجة من ده."
  ];

  var HOW_SCREENS = EN ? [
    "Sign in: accounts with email + password, a session that survives a refresh, and a password reset.",
    "Client home: read this client's own record, his last check-ins and his plan name — nothing else.",
    "Daily log: write one check-in per day per client, and accept a photo upload.",
    "Progress photos: list this client's photos and serve each one through a private link that expires.",
    "Plan: read the plan assigned to this client only.",
    "Coach list: read all clients of this coach, with their last check-in and current weight.",
    "Client file: the coach reads one client's record, check-ins and photos.",
    "Every screen: the server checks who is asking on every request and refuses anything outside that person's own rows."
  ] : [
    "الدخول: حسابات بإيميل وكلمة سر، وجلسة تفضل بعد الريفريش، وطريقة لاسترجاع كلمة السر.",
    "الرئيسية: السيرفر يرجع للعميل سجله هو وتسجيلاته وخطته — ومفيش أي عميل تاني.",
    "تسجيل النهارده: يقبل تسجيل واحد لكل عميل في اليوم، ويقبل رفع صورة.",
    "صور التقدم: يرجع صور العميل هو بس، وكل صورة بلينك خاص بينتهي.",
    "الخطة: يرجع الخطة المخصصة للعميل ده بس.",
    "لوحة المدرب: يرجع كل عملاء المدرب ده بآخر تسجيل ووزن كل واحد.",
    "ملف العميل: المدرب يقرأ سجل عميل واحد وتسجيلاته وصوره.",
    "كل شاشة: السيرفر بيتأكد مين اللي بيسأل في كل طلب، ويرفض أي حاجة برة سجلات الشخص نفسه."
  ];

  var state = { client: null, checkins: [], photos: [], plan: null, clients: [], summary: { totalClients: 0, checkinsToday: 0 }, cur: null, water: 0 };
  var selectedClientId = null;

  function q(s, r) { return (r || document).querySelector(s); }
  function qa(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function setText(el, v) { if (el) el.textContent = v; }
  function fmt(n) { return (Math.round(Number(n) * 10) / 10).toFixed(1); }
  function labelOf(lb) {
    return lb === "before" ? S.before : lb === "week4" ? S.week4 : lb === "after" ? S.after : S.today;
  }
  function relDate(d) {
    if (!d) return "—";
    var t = new Date().toISOString().slice(0, 10);
    if (d === t) return S.today;
    return d;
  }

  function initChrome() {
    qa("[data-t]").forEach(function (el) {
      var k = el.getAttribute("data-t");
      if (S[k] != null) el.textContent = S[k];
    });
    qa("[data-t-attr]").forEach(function (el) {
      var k = el.getAttribute("data-t-attr");
      if (S[k] != null) el.setAttribute("placeholder", S[k]);
    });
    qa("[data-theme-toggle]").forEach(function (b) {
      b.addEventListener("click", function () {
        var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", cur);
        try { localStorage.setItem("ay-theme", cur); } catch (e) {}
      });
    });
    qa("[data-lang-toggle]").forEach(function (b) {
      b.textContent = EN ? "ع" : "EN";
      b.addEventListener("click", function () {
        try { localStorage.setItem("ay-lang", EN ? "ar" : "en"); } catch (e) {}
        location.reload();
      });
    });
  }

  function chart(host, arr) {
    if (!host) return;
    if (!arr || !arr.length) { host.innerHTML = ""; return; }
    var w = 320, h = 140, pad = 18;
    var min = Math.min.apply(null, arr), max = Math.max.apply(null, arr);
    if (max - min < 1) max = min + 1;
    var stepX = (w - pad * 2) / Math.max(1, arr.length - 1);
    var pts = arr.map(function (v, i) {
      return [pad + i * stepX, pad + (h - pad * 2) * (1 - (v - min) / (max - min))];
    });
    var line = pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");
    var area = "M" + pts[0][0] + "," + (h - pad) + " L" + line.replace(/ /g, " L") + " L" + pts[pts.length - 1][0] + "," + (h - pad) + " Z";
    var dots = pts.map(function (p) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3" fill="#8BCB35"/>'; }).join("");
    host.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + S["home.chart"] + '">' +
      '<path d="' + area + '" fill="rgba(139,203,53,.16)"/>' +
      '<polyline points="' + line + '" fill="none" stroke="#285A32" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>' + dots +
      '<text x="' + pad + '" y="' + (h - 4) + '" font-size="9" fill="currentColor" opacity=".6">' + fmt(max) + "</text>" +
      '<text x="' + pad + '" y="' + (pad + 8) + '" font-size="9" fill="currentColor" opacity=".6">' + fmt(min) + "</text></svg>";
  }

  function photoGrid(host, list) {
    if (!host) return;
    host.innerHTML = "";
    list.forEach(function (p) {
      var fig = document.createElement("figure");
      fig.className = "dphoto";
      var img = document.createElement("img");
      img.src = p.storagePath; img.alt = labelOf(p.label); img.loading = "lazy";
      var cap = document.createElement("figcaption");
      cap.textContent = labelOf(p.label);
      fig.appendChild(img); fig.appendChild(cap);
      host.appendChild(fig);
    });
  }

  /* ---------- loading + rendering ---------- */
  function loadClient() {
    return window.AYData.getClient().then(function (c) {
      state.client = c;
      return Promise.all([window.AYData.listCheckins(c.id), window.AYData.listPhotos(c.id), window.AYData.getPlan(c.id)]);
    }).then(function (res) {
      state.checkins = res[0] || [];
      state.photos = res[1] || [];
      state.plan = res[2] || null;
      renderHome();
      renderPhotos();
      renderPlan();
    });
  }

  function renderHome() {
    var c = state.client || {};
    var w = state.checkins.map(function (x) { return x.weightKg; });
    var last = w[w.length - 1], first = w[0];
    setText(q('[data-hook="homeName"]'), (S["home.hello"].split(",")[0] || "") + (c.name ? "" : ""));
    setText(q('[data-hook="homeName"]'), c.name ? (EN ? "Hi, " : "أهلا، ") + c.name : S["home.hello"]);
    var sub = [];
    if (c.age) sub.push(c.age + " " + S.years);
    if (c.heightCm) sub.push(c.heightCm + " " + S.cm);
    if (state.plan) sub.push(state.plan.name);
    setText(q('[data-hook="homeSub"]'), sub.join(" · "));
    setText(q('[data-hook="curWeight"]'), last != null ? fmt(last) + " " + S.kg : "—");
    setText(q('[data-hook="weightDelta"]'), (last != null && first != null) ? (last - first > 0 ? "+" : "") + fmt(last - first) + " " + S.kg : "—");
    var todayRow = state.checkins.filter(function (x) { return x.date === new Date().toISOString().slice(0, 10); })[0];
    state.water = todayRow ? todayRow.waterCups : 0;
    setText(q('[data-hook="water"]'), state.water);
    setText(q('[data-hook="sleep"]'), todayRow ? fmt(todayRow.sleepHours) : "0");
    chart(q('[data-hook="chart"]'), w);
    setText(q('[data-hook="inWater"]'), state.water);
    var si = q('[data-hook="inSleep"]');
    if (si && todayRow) si.value = todayRow.sleepHours;
  }

  function renderPhotos() { photoGrid(q('[data-hook="photos"]'), state.photos); }

  function renderPlan() {
    if (!state.plan) return;
    setText(q('[data-hook="planName"]'), state.plan.name);
    var pl = q('[data-hook="planList"]');
    if (pl) pl.innerHTML = (state.plan.items || []).map(function (x) { return "<li>" + x + "</li>"; }).join("");
    var pm = q('[data-hook="planMeals"]');
    if (pm) pm.innerHTML = (state.plan.meals || []).map(function (x) { return "<li>" + x + "</li>"; }).join("");
  }

  function renderCoach() {
    return Promise.all([window.AYData.coachSummary(), window.AYData.listClients()]).then(function (res) {
      state.summary = res[0];
      state.clients = res[1];
      setText(q('[data-hook="coachTotal"]'), state.summary.totalClients);
      setText(q('[data-hook="coachToday"]'), state.summary.checkinsToday);
      var list = q('[data-hook="clients"]');
      if (!list) return;
      list.innerHTML = "";
      state.clients.forEach(function (c) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "dclient";
        b.setAttribute("data-client-id", c.id);
        b.innerHTML = '<span><span class="dn">' + c.name + '</span><br><span class="dm">' + c.age + " " + S.years + " · " + c.heightCm + " " + S.cm + "</span></span>" +
          '<span class="dd">' + S["coach.last"] + ": " + relDate(c.lastCheckinDate) + "</span>";
        b.addEventListener("click", function () { selectedClientId = c.id; location.hash = "client"; });
        list.appendChild(b);
      });
    });
  }

  function renderClient() {
    var id = selectedClientId || (state.clients[0] && state.clients[0].id);
    if (!id) return Promise.resolve();
    return Promise.all([window.AYData.getClient(id), window.AYData.listCheckins(id), window.AYData.listPhotos(id)]).then(function (res) {
      var c = res[0] || {}, cks = res[1] || [], ph = res[2] || [];
      setText(q('[data-hook="cName"]'), c.name || "—");
      setText(q('[data-hook="cMeta"]'), (c.age || "") + " " + S.years + " · " + (c.heightCm || "") + " " + S.cm);
      var w = cks.map(function (x) { return x.weightKg; });
      var last = w[w.length - 1], first = w[0];
      setText(q('[data-hook="cWeight"]'), last != null ? fmt(last) + " " + S.kg : "—");
      setText(q('[data-hook="cDelta"]'), (last != null && first != null) ? (last - first > 0 ? "+" : "") + fmt(last - first) + " " + S.kg : "—");
      setText(q('[data-hook="cLast"]'), relDate(cks.length ? cks[cks.length - 1].date : null));
      chart(q('[data-hook="cChart"]'), w);
      photoGrid(q('[data-hook="cPhotos"]'), ph.slice(0, 2));
    });
  }

  function renderHow() {
    var ul = q('[data-hook="howList"]');
    if (ul) ul.innerHTML = HOW.map(function (x) { return "<li>" + x + "</li>"; }).join("");
    var ul2 = q('[data-hook="howScreens"]');
    if (ul2) ul2.innerHTML = HOW_SCREENS.map(function (x) { return "<li>" + x + "</li>"; }).join("");
  }

  /* ---------- routing ---------- */
  var SCREENS = ["signin", "home", "log", "photos", "plan", "coach", "client", "how"];
  function route() {
    var h = (location.hash || "#signin").replace("#", "");
    if (SCREENS.indexOf(h) < 0) h = "signin";
    qa(".screen").forEach(function (s) { s.classList.toggle("is-on", s.getAttribute("data-screen") === h); });
    qa(".dtab a").forEach(function (a) { a.classList.toggle("is-on", a.getAttribute("data-tab") === h); });
    var tabs = q(".dtab");
    if (tabs) tabs.hidden = (h === "signin");
    window.scrollTo(0, 0);
    if (h === "coach") renderCoach();
    if (h === "client") renderClient();
  }

  /* ---------- interactions ---------- */
  function init() {
    initChrome();
    renderHow();
    loadClient().then(function () { renderCoach(); route(); });

    qa("[data-go]").forEach(function (b) {
      b.addEventListener("click", function () {
        var to = b.getAttribute("data-go");
        if (to === "home" && b.getAttribute("data-signin") !== null) window.AYData.signIn();
        location.hash = to;
      });
    });
    window.addEventListener("hashchange", route);

    qa("[data-water]").forEach(function (b) {
      b.addEventListener("click", function () {
        var d = parseInt(b.getAttribute("data-water"), 10);
        state.water = Math.max(0, Math.min(20, state.water + d));
        setText(q('[data-hook="inWater"]'), state.water);
        setText(q('[data-hook="water"]'), state.water);
      });
    });

    var pi = q('[data-hook="inPhoto"]');
    if (pi) {
      pi.addEventListener("change", function () {
        var box = q('[data-hook="preview"]');
        box.innerHTML = "";
        [].slice.call(pi.files || []).forEach(function (f) {
          var img = document.createElement("img");
          try { img.src = URL.createObjectURL(f); } catch (e) {}
          box.appendChild(img);
        });
      });
    }

    var save = q('[data-hook="saveLog"]');
    if (save) {
      save.addEventListener("click", function () {
        var wv = parseFloat(q('[data-hook="inWeight"]').value);
        var sv = parseFloat(q('[data-hook="inSleep"]').value);
        var note = q('[data-hook="saved"]');
        var done = function (okFlag) {
          if (note) { note.hidden = false; note.textContent = okFlag ? S["log.saved"] : S.notSaved; }
        };
        window.AYData.addCheckin(null, {
          weightKg: isNaN(wv) ? (state.checkins.length ? state.checkins[state.checkins.length - 1].weightKg : 0) : wv,
          waterCups: state.water, sleepHours: isNaN(sv) ? 0 : sv
        }).then(function () {
          var f = pi && pi.files && pi.files[0];
          if (f) return window.AYData.addPhoto(null, f, "today");
        }).then(function () {
          return loadClient();
        }).then(function () { done(true); }).catch(function () { done(false); });
      });
    }

    var coach = q('[data-screen="coach"]');
    if (coach) {
      var card = document.createElement("div");
      card.className = "card";
      card.style.marginTop = "12px";
      card.innerHTML = '<b>' + S.howTitle + '</b><p class="muted small" style="margin:6px 0 10px">' + S["how.lead"] + "</p>" +
        '<button class="btn btn--ghost btn--block" type="button" data-go="how">' + S["how.h1"] + "</button>";
      coach.appendChild(card);
      qa("[data-go]", card).forEach(function (b) {
        b.addEventListener("click", function () { location.hash = b.getAttribute("data-go"); });
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
