/* AY Nutrition — نموذج تجريبي / prototype. بيانات وهمية بالكامل، مفيش حسابات ولا سيرفر. */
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
      "home.sub": "27 سنة · 178 سم · برنامج التحول الكامل",
      "home.weight": "الوزن الحالي",
      "home.water": "الماء النهارده",
      "home.sleep": "النوم النهارده",
      "home.waterUnit": "كوب",
      "home.sleepUnit": "ساعة",
      "home.chart": "الوزن على مدار 9 أسابيع",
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
      "how.note": "الموقع الحالي ستاتيك — مش بيسجل دخول ولا بيخزن أي بيانات ولا صور. مفيش أي بيانات عميل حقيقية في النموذج ده.",
      "tab.home": "الرئيسية",
      "tab.log": "تسجيل",
      "tab.photos": "الصور",
      "tab.plan": "الخطة",
      "tab.coach": "المدرب",
      howTitle: "إيه اللي محتاج يتحقق",
      before: "قبل",
      week4: "أسبوع 4",
      after: "بعد",
      kg: "كجم",
      today: "النهارده",
      sample: "بيانات تجريبية"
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
      "home.sub": "27 years · 178 cm · Full transformation plan",
      "home.weight": "Current weight",
      "home.water": "Water today",
      "home.sleep": "Sleep today",
      "home.waterUnit": "cups",
      "home.sleepUnit": "hours",
      "home.chart": "Weight over 9 weeks",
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
      "how.note": "The current site is static — it has no sign-in and stores no data or photos. Nothing here is a real client's data.",
      "tab.home": "Home",
      "tab.log": "Log",
      "tab.photos": "Photos",
      "tab.plan": "Plan",
      "tab.coach": "Coach",
      howTitle: "What it takes",
      before: "Before",
      week4: "Week 4",
      after: "After",
      kg: "kg",
      today: "today",
      sample: "sample data"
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

  var PLAN = EN ? {
    name: "Full transformation — 3 months",
    items: ["3 training days a week (full body)", "Calories fixed weekly from your weight", "One check-in a week with weight and photos", "Direct WhatsApp follow-up"],
    meals: ["Breakfast: eggs + oats + fruit", "Lunch: chicken + rice + salad", "Snack: yogurt + nuts", "Dinner: fish + vegetables"]
  } : {
    name: "التحول الكامل — 3 شهور",
    items: ["3 أيام تمرين في الأسبوع (فول بودي)", "السعرات بتتظبط كل أسبوع حسب الوزن", "تسجيل أسبوعي بالوزن والصور", "متابعة مباشرة على واتساب"],
    meals: ["فطار: بيض + شوفان + فاكهة", "غدا: فراخ + رز + سلطة", "سناك: زبادي + مكسرات", "عشا: سمك + خضار"]
  };

  var IMGS = ["../img/full-transformation.jpg", "../img/training-session.jpg", "../img/deadlift.jpg", "../img/food-bowl.jpg"];

  var me = {
    name: EN ? "Sample client" : "عميل تجريبي",
    age: 27, height: 178,
    weights: [86.4, 85.9, 85.2, 84.8, 84.1, 83.6, 83.0, 82.6, 82.4],
    water: 6, sleep: 7,
    photos: [{ src: IMGS[0], label: S.before }, { src: IMGS[1], label: S.week4 }, { src: IMGS[2], label: S.after }]
  };

  var clients = EN ? [
    { name: "Sample client 1", meta: "27 y · 178 cm", last: "today", w: 82.4, d: -4.0, weights: [86.4, 85.2, 84.1, 83.0, 82.4], img: IMGS[0] },
    { name: "Sample client 2", meta: "34 y · 165 cm", last: "yesterday", w: 68.2, d: -2.1, weights: [70.3, 69.8, 69.1, 68.9, 68.2], img: IMGS[1] },
    { name: "Sample client 3", meta: "22 y · 181 cm", last: "2 days ago", w: 91.5, d: 3.2, weights: [88.3, 89.0, 89.8, 90.6, 91.5], img: IMGS[2] },
    { name: "Sample client 4", meta: "29 y · 170 cm", last: "today", w: 74.0, d: -0.6, weights: [74.6, 74.4, 74.3, 74.2, 74.0], img: IMGS[3] },
    { name: "Sample client 5", meta: "41 y · 176 cm", last: "3 days ago", w: 96.1, d: 0.0, weights: [96.1, 96.0, 96.2, 96.1, 96.1], img: IMGS[0] }
  ] : [
    { name: "عميل تجريبي 1", meta: "27 سنة · 178 سم", last: "النهارده", w: 82.4, d: -4.0, weights: [86.4, 85.2, 84.1, 83.0, 82.4], img: IMGS[0] },
    { name: "عميل تجريبي 2", meta: "34 سنة · 165 سم", last: "امبارح", w: 68.2, d: -2.1, weights: [70.3, 69.8, 69.1, 68.9, 68.2], img: IMGS[1] },
    { name: "عميل تجريبي 3", meta: "22 سنة · 181 سم", last: "من يومين", w: 91.5, d: 3.2, weights: [88.3, 89.0, 89.8, 90.6, 91.5], img: IMGS[2] },
    { name: "عميل تجريبي 4", meta: "29 سنة · 170 سم", last: "النهارده", w: 74.0, d: -0.6, weights: [74.6, 74.4, 74.3, 74.2, 74.0], img: IMGS[3] },
    { name: "عميل تجريبي 5", meta: "41 سنة · 176 سم", last: "من 3 أيام", w: 96.1, d: 0.0, weights: [96.1, 96.0, 96.2, 96.1, 96.1], img: IMGS[0] }
  ];

  var cur = null;

  function q(s, r) { return (r || document).querySelector(s); }
  function qa(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function setText(el, v) { if (el) el.textContent = v; }
  function fmt(n) { return (Math.round(n * 10) / 10).toFixed(1); }

  /* ---------- language / theme ---------- */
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

  /* ---------- chart ---------- */
  function chart(host, arr) {
    if (!host) return;
    var w = 320, h = 140, pad = 18;
    var min = Math.min.apply(null, arr), max = Math.max.apply(null, arr);
    if (max - min < 1) { max = min + 1; }
    var stepX = (w - pad * 2) / Math.max(1, arr.length - 1);
    var pts = arr.map(function (v, i) {
      var x = pad + i * stepX;
      var y = pad + (h - pad * 2) * (1 - (v - min) / (max - min));
      return [x, y];
    });
    var line = pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");
    var area = "M" + pts[0][0] + "," + (h - pad) + " L" + line.replace(/ /g, " L") + " L" + pts[pts.length - 1][0] + "," + (h - pad) + " Z";
    var dots = pts.map(function (p) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3" fill="#8BCB35"/>'; }).join("");
    host.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + S["home.chart"] + '">' +
      '<path d="' + area + '" fill="rgba(139,203,53,.16)"/>' +
      '<polyline points="' + line + '" fill="none" stroke="#285A32" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>' +
      dots +
      '<text x="' + pad + '" y="' + (h - 4) + '" font-size="9" fill="currentColor" opacity=".6">' + fmt(max) + "</text>" +
      '<text x="' + pad + '" y="' + (pad + 8) + '" font-size="9" fill="currentColor" opacity=".6">' + fmt(min) + "</text>" +
      "</svg>";
  }

  /* ---------- render ---------- */
  function renderMe() {
    var w = me.weights, curW = w[w.length - 1], delta = curW - w[0];
    setText(q('[data-hook="curWeight"]'), fmt(curW) + " " + S.kg);
    setText(q('[data-hook="weightDelta"]'), (delta > 0 ? "+" : "") + fmt(delta) + " " + S.kg);
    setText(q('[data-hook="water"]'), me.water);
    setText(q('[data-hook="sleep"]'), fmt(me.sleep));
    chart(q('[data-hook="chart"]'), w);
    var grid = q('[data-hook="photos"]');
    if (grid) {
      grid.innerHTML = "";
      me.photos.forEach(function (p) {
        var fig = document.createElement("figure");
        fig.className = "dphoto";
        var img = document.createElement("img");
        img.src = p.src; img.alt = p.label; img.loading = "lazy";
        var cap = document.createElement("figcaption");
        cap.textContent = p.label;
        fig.appendChild(img); fig.appendChild(cap);
        grid.appendChild(fig);
      });
    }
    setText(q('[data-hook="planName"]'), PLAN.name);
    var pl = q('[data-hook="planList"]');
    if (pl) pl.innerHTML = PLAN.items.map(function (x) { return "<li>" + x + "</li>"; }).join("");
    var pm = q('[data-hook="planMeals"]');
    if (pm) pm.innerHTML = PLAN.meals.map(function (x) { return "<li>" + x + "</li>"; }).join("");
    var saved = q('[data-hook="saved"]');
    if (saved) saved.hidden = true;
    var wi = q('[data-hook="inWeight"]'); if (wi) wi.value = "";
    var si = q('[data-hook="inSleep"]'); if (si) si.value = me.sleep;
    var wv = q('[data-hook="inWater"]'); if (wv) wv.textContent = me.water;
  }

  function renderCoach() {
    setText(q('[data-hook="coachTotal"]'), clients.length);
    setText(q('[data-hook="coachToday"]'), clients.filter(function (c) { return c.last === S.today; }).length);
    var list = q('[data-hook="clients"]');
    if (!list) return;
    list.innerHTML = "";
    clients.forEach(function (c, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "dclient";
      b.innerHTML = '<img src="' + c.img + '" alt=""><span><span class="dn">' + c.name + '</span><br><span class="dm">' + c.meta + "</span></span>" +
        '<span class="dd">' + S["coach.last"] + ": " + c.last + "</span>";
      b.addEventListener("click", function () { cur = c; location.hash = "client"; });
      list.appendChild(b);
    });
  }

  function renderClient() {
    if (!cur) cur = clients[0];
    var av = q('[data-hook="cAvatar"]'); if (av) av.src = cur.img;
    setText(q('[data-hook="cName"]'), cur.name);
    setText(q('[data-hook="cMeta"]'), cur.meta);
    setText(q('[data-hook="cWeight"]'), fmt(cur.w) + " " + S.kg);
    setText(q('[data-hook="cDelta"]'), (cur.d > 0 ? "+" : "") + fmt(cur.d) + " " + S.kg);
    setText(q('[data-hook="cLast"]'), cur.last);
    chart(q('[data-hook="cChart"]'), cur.weights);
    var g = q('[data-hook="cPhotos"]');
    if (g) {
      g.innerHTML = "";
      [S.before, S.after].forEach(function (lab, i) {
        var fig = document.createElement("figure");
        fig.className = "dphoto";
        fig.innerHTML = '<img src="' + cur.img + '" alt=""><figcaption>' + lab + "</figcaption>";
        g.appendChild(fig);
      });
    }
  }

  function renderHow() {
    var ul = q('[data-hook="howList"]');
    if (ul) ul.innerHTML = HOW.map(function (x) { return "<li>" + x + "</li>"; }).join("");
  }

  /* ---------- routing ---------- */
  var SCREENS = ["signin", "home", "log", "photos", "plan", "coach", "client", "how"];
  function route() {
    var h = (location.hash || "#signin").replace("#", "");
    if (SCREENS.indexOf(h) < 0) h = "signin";
    qa(".screen").forEach(function (s) {
      s.classList.toggle("is-on", s.getAttribute("data-screen") === h);
    });
    qa(".dtab a").forEach(function (a) {
      a.classList.toggle("is-on", a.getAttribute("data-tab") === h);
    });
    var tabs = q(".dtab");
    if (tabs) tabs.hidden = (h === "signin");
    window.scrollTo(0, 0);
    if (h === "client") renderClient();
    if (h === "coach") renderCoach();
  }

  /* ---------- interactions ---------- */
  function init() {
    initChrome();
    renderMe();
    renderCoach();
    renderHow();
    route();

    qa("[data-go]").forEach(function (b) {
      b.addEventListener("click", function () { location.hash = b.getAttribute("data-go"); });
    });
    window.addEventListener("hashchange", route);

    /* water stepper */
    qa("[data-water]").forEach(function (b) {
      b.addEventListener("click", function () {
        var d = parseInt(b.getAttribute("data-water"), 10);
        me.water = Math.max(0, Math.min(20, me.water + d));
        setText(q('[data-hook="inWater"]'), me.water);
        setText(q('[data-hook="water"]'), me.water);
      });
    });

    /* photo preview */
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

    /* save log */
    var save = q('[data-hook="saveLog"]');
    if (save) {
      save.addEventListener("click", function () {
        var wv = parseFloat(q('[data-hook="inWeight"]').value);
        var sv = parseFloat(q('[data-hook="inSleep"]').value);
        if (!isNaN(wv) && wv > 20 && wv < 400) me.weights.push(wv);
        if (!isNaN(sv) && sv >= 0 && sv <= 24) me.sleep = sv;
        var f = pi && pi.files && pi.files[0];
        if (f) {
          var u = "";
          try { u = URL.createObjectURL(f); } catch (e) {}
          if (u) me.photos.push({ src: u, label: S.today });
        }
        renderMe();
        var n = q('[data-hook="saved"]');
        if (n) { n.hidden = false; }
      });
    }

    /* how link inside coach */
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
