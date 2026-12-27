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
      "coach.subs": "التقييمات اللي وصلت من الموقع",
      "coach.subsHint": "كل تقييم بيوصل بإجاباته وصوره. دوس على أي واحد تشوفه كامل.",
      "sub.photos": "صور التقييم",
      "sub.answers": "الإجابات",
      "sub.empty": "لسه مفيش تقييمات واصلة من الموقع.",
      "sub.noPhotos": "التقييم ده مفيش معاه صور.",
      "sub.open": "افتح بالحجم الكامل",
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
      savedOk: "اتسجل", notSaved: "مقدرتش أسجل، جرب تاني",
      badgeLive: "نسخة تجريبية · متصلة بقاعدة بيانات",
      "auth.h1": "دخول العميل",
      "auth.lead": "الحساب هنا حقيقي: إيميل وكلمة سر، والبيانات بتتخزن في قاعدة البيانات.",
      "auth.email": "الإيميل",
      "auth.pass": "كلمة السر",
      "auth.signin": "دخول",
      "auth.signup": "حساب جديد",
      "auth.note": "الحساب ده لسه في نسخة تجريبية — مفيش فيه خطط ولا متابعة كاملة من المدرب لحد دلوقتي.",
      "auth.demo": "افتح الشاشات بالبيانات الوهمية",
      "auth.signedH1": "انت داخل",
      "auth.continue": "كمّل للشاشات",
      "auth.out": "خروج",
      "auth.who": "مسجل دخول كـ",
      authBusy: "لحظة…",
      authNeedEmail: "اكتب الإيميل الأول.",
      authNeedPass: "اكتب كلمة السر.",
      authBadEmail: "الإيميل ده شكله مش مظبوط — راجع الحروف اللي بعد @.",
      authShort: "كلمة السر قصيرة — ٦ حروف على الأقل.",
      authErr: "حصلت مشكلة، جرب تاني.",
      authWrong: "الإيميل أو كلمة السر غلط.",
      authRate: "محاولات كتير في وقت قصير — استنى دقيقة وجرب تاني.",
      authExists: "الإيميل ده متسجل قبل كده — ادخل بيه بدل ما تعمل حساب جديد.",
      authConfirm: "الحساب اتعمل ✓ بعتنا رسالة تأكيد على {email}. افتح الإيميل، اضغط اللينك، وبعدين ارجع ادخل.",
      authConfirmResend: "لو الرسالة مجتش في دقيقة، اضغط الزرار اللي تحت.",
      "auth.resend": "ابعت رسالة التأكيد تاني",
      authResent: "بعتناها تاني على {email}. شوف الإيميل (وكمان الـSpam).",
      authCoach: "انت داخل كمدرب — هتشوف كل العملاء.",
      authClient: "انت داخل كعميل — هتشوف بياناتك انت بس.",
      noticeSignin: "مفيش حساب مفتوح دلوقتي. سجّل دخول أو اعمل حساب جديد، أو افتح الشاشات بالبيانات الوهمية.",
      noticeFallback: "قاعدة البيانات مش جاهزة لسه، فالصفحة فتحت بالبيانات الوهمية.",
      noticeDemo: "بتتفرج على البيانات الوهمية. الأرقام والأسماء كلها أمثلة.",
      howNoteLive: "الصفحة دي متصلة بقاعدة بيانات حقيقية: أي حساب بتعمله دلوقتي بيبقى حساب حقيقي وبياناته بتتخزن. اللي لسه ناقص إن المدرب يكتب الخطط، وإن فيه شاشة إدارة للعملاء.",
      photoTooBig: "الصورة أكبر من 10 ميجا"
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
      "coach.subs": "Assessments submitted on the site",
      "coach.subsHint": "Each assessment arrives with its answers and photos. Tap one to open it.",
      "sub.photos": "Assessment photos",
      "sub.answers": "Answers",
      "sub.empty": "No assessments have arrived from the site yet.",
      "sub.noPhotos": "This assessment has no photos.",
      "sub.open": "Open full size",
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
      savedOk: "Saved", notSaved: "Could not save, try again",
      badgeLive: "Preview · connected to a database",
      "auth.h1": "Client sign in",
      "auth.lead": "This account is real: an email and a password, and the data is stored in the database.",
      "auth.email": "Email",
      "auth.pass": "Password",
      "auth.signin": "Sign in",
      "auth.signup": "Create an account",
      "auth.note": "This account is still a preview — there are no plans in it and no full coach follow-up yet.",
      "auth.demo": "Open the screens with sample data",
      "auth.signedH1": "You are signed in",
      "auth.continue": "Go to the screens",
      "auth.out": "Sign out",
      "auth.who": "Signed in as",
      authBusy: "One moment…",
      authNeedEmail: "Enter your email first.",
      authNeedPass: "Enter your password.",
      authBadEmail: "That email does not look right — check what comes after the @.",
      authShort: "The password is too short — at least 6 characters.",
      authErr: "Something went wrong, try again.",
      authWrong: "The email or the password is wrong.",
      authRate: "Too many tries in a short time — wait a minute and try again.",
      authExists: "That email is already registered — sign in with it instead.",
      authConfirm: "Account created ✓ We sent a confirmation email to {email}. Open it, tap the link, then come back and sign in.",
      authConfirmResend: "If it has not arrived in a minute, use the button below.",
      "auth.resend": "Send the confirmation email again",
      authResent: "Sent again to {email}. Check the inbox and the spam folder.",
      authCoach: "You are signed in as the coach — you see every client.",
      authClient: "You are signed in as a client — you see your own data only.",
      noticeSignin: "No account is open. Sign in or create one, or open the screens with sample data.",
      noticeFallback: "The database is not ready yet, so the page opened with sample data.",
      noticeDemo: "You are looking at sample data. Every name and number is an example.",
      howNoteLive: "This page is connected to a real database: any account you create now is real and its data is stored. What is still missing is the coach writing plans, and an admin screen for managing clients.",
      photoTooBig: "The photo is larger than 10 MB"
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

  var state = { client: null, checkins: [], photos: [], plan: null, clients: [], summary: { totalClients: 0, checkinsToday: 0 }, cur: null, water: 0, subs: [], sub: null, mode: "demo", session: null, coach: false };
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

  /* ---------- وضع التشغيل: بيانات وهمية / قاعدة بيانات ---------- */
  function setMode(which) {
    state.mode = which;
    document.body.setAttribute("data-mode", which);
    var badge = document.querySelector('[data-t="badge"]');
    if (badge) badge.textContent = which === "live" ? S.badgeLive : S.badge;
  }

  function showNotice(msg) {
    var n = q('[data-hook="modeNotice"]');
    if (!n) return;
    if (!msg) { n.hidden = true; n.textContent = ""; return; }
    n.hidden = false;
    n.textContent = msg;
  }

  function useDemo(msg) {
    window.AYData = window.AYDataDemo;
    setMode("demo");
    showNotice(msg || "");
  }

  function applyMode() {
    var live = state.mode === "live";
    var signedIn = !!(state.session && state.session.user);
    qa("[data-demo-only]").forEach(function (el) { el.hidden = live; });
    qa("[data-live-only]").forEach(function (el) { el.hidden = !live || signedIn; });
    qa("[data-live-session]").forEach(function (el) { el.hidden = !live || !signedIn; });
    var coachTab = q('[data-tab="coach"]');
    if (coachTab) coachTab.hidden = live && !state.coach;
    var who = q('[data-hook="authWho"]');
    if (who) who.textContent = (state.session && state.session.email ? state.session.email + " · " : "") + (state.coach ? S.authCoach : S.authClient);
  }

  /* ---------- الدخول الحقيقي ---------- */
  function focusField(el) { if (el) { try { el.focus(); } catch (e) {} } }

  function authBusyUI(on, which) {
    var bIn = q('[data-hook="authSignIn"]'), bUp = q('[data-hook="authSignUp"]');
    if (bIn) { bIn.disabled = !!on; bIn.textContent = (on && which === "in") ? S.authBusy : S["auth.signin"]; }
    if (bUp) { bUp.disabled = !!on; bUp.textContent = (on && which === "up") ? S.authBusy : S["auth.signup"]; }
  }

  /* الرسالة بتظهر تحت الزراير على طول، وبتتقري من قارئ الشاشة، وبتنزل في نص الشاشة */
  function showMsg(text, kind) {
    var msg = q('[data-hook="authMsg"]');
    if (!msg) return;
    msg.hidden = false;
    msg.textContent = text;
    msg.className = "authmsg " + (kind === "err" ? "is-err" : "is-ok");
    try { msg.scrollIntoView({ block: "center", behavior: "smooth" }); }
    catch (e) { try { msg.scrollIntoView(); } catch (e2) {} }
  }

  function authDo(kind) {
    var em = q('[data-hook="authEmail"]'), pw = q('[data-hook="authPass"]');
    var email = ((em && em.value) || "").trim(), pass = (pw && pw.value) || "";
    var resendBtn = q('[data-hook="authResend"]');
    if (resendBtn) resendBtn.hidden = true;

    if (!email) { showMsg(S.authNeedEmail, "err"); focusField(em); return; }
    if (email.indexOf("@") < 1 || email.indexOf(".") < 1 || /\s/.test(email)) { showMsg(S.authBadEmail, "err"); focusField(em); return; }
    if (!pass) { showMsg(S.authNeedPass, "err"); focusField(pw); return; }
    if (pass.length < 6) { showMsg(S.authShort, "err"); focusField(pw); return; }

    authBusyUI(true, kind);
    var p = kind === "up" ? window.AYDataLive.signUp(email, pass) : window.AYDataLive.signIn(email, pass);
    p.then(function (r) {
      if (r && r.needsConfirm) {
        authBusyUI(false);
        showMsg(S.authConfirm.replace("{email}", email) + " " + S.authConfirmResend, "ok");
        if (resendBtn) { resendBtn.hidden = false; resendBtn.setAttribute("data-email", email); }
        return;
      }
      state.session = { user: { id: r.clientId }, email: email };
      return window.AYDataLive.refreshRole().then(function (isCoach) {
        state.coach = !!isCoach;
        applyMode();
        var m = q('[data-hook="authMsg"]');
        if (m) m.hidden = true;
        return loadClient();
      }).then(function () {
        renderCoach();
        location.hash = (state.coach && !state.client) ? "coach" : "home";
        route();
        authBusyUI(false);
      });
    }).catch(function (e) {
      authBusyUI(false);
      var m = (e && e.message) || "";
      if (/invalid login credentials/i.test(m)) showMsg(S.authWrong, "err");
      else if (/rate limit|too many|only request this/i.test(m)) showMsg(S.authRate, "err");
      else if (/already registered|already been registered/i.test(m)) showMsg(S.authExists, "err");
      else showMsg(m || S.authErr, "err");
    });
  }

  function boot() {
    var canLive = window.AYDataLive && window.AYConfig && window.AYConfig.mode === "live" && window.AYDataLive.init();
    if (!canLive) { setMode("demo"); return Promise.resolve("demo"); }
    return window.AYDataLive.probe().then(function (res) {
      if (!res.ok) { useDemo(S.noticeFallback); return "demo"; }
      window.AYData = window.AYDataLive;
      state.session = res.session || null;
      state.coach = !!res.coach;
      setMode("live");
      showNotice(state.session ? "" : S.noticeSignin);
      return "live";
    }).catch(function () { useDemo(S.noticeFallback); return "demo"; });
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
      /* حساب المدرب مالوش سجل عميل، فمفيش داعي نطلب تسجيلات وهو مش موجود */
      if (!c) return null;
      return Promise.all([window.AYData.listCheckins(c.id), window.AYData.listPhotos(c.id), window.AYData.getPlan(c.id)]);
    }).then(function (res) {
      state.checkins = (res && res[0]) || [];
      state.photos = (res && res[1]) || [];
      state.plan = (res && res[2]) || null;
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
      renderSubs();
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

  function qLabel(qid) {
    var out = qid;
    try {
      var A = window.ASSESSMENT;
      if (A && A.steps) A.steps.forEach(function (st) { st.qs.forEach(function (q) { if (q.id === qid) out = q.label; }); });
    } catch (e) {}
    return out;
  }

  function renderSubs() {
    var host = q('[data-hook="subs"]');
    if (!host) return Promise.resolve();
    if (state.mode !== "live" || !state.coach) { host.innerHTML = '<p class="muted small">' + S["sub.empty"] + "</p>"; return Promise.resolve(); }
    return window.AYData.listSubmissions().then(function (rows) {
      state.subs = rows || [];
      host.innerHTML = "";
      if (!state.subs.length) { host.innerHTML = '<p class="muted small">' + S["sub.empty"] + "</p>"; return; }
      state.subs.forEach(function (r) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "dclient";
        b.innerHTML = '<span><span class="dn">' + (r.name || "—") + '</span><br><span class="dm">' + (r.phone || "") + "</span></span>" +
          '<span class="dd">' + (r.created_at || "").slice(0, 10) + "</span>";
        b.addEventListener("click", function () { location.hash = "sub/" + r.id; });
        host.appendChild(b);
      });
    }).catch(function () { host.innerHTML = '<p class="muted small">' + S["sub.empty"] + "</p>"; });
  }

  function renderSub(id) {
    var nameEl = q('[data-hook="subName"]'), metaEl = q('[data-hook="subMeta"]');
    var ph = q('[data-hook="subPhotos"]'), an = q('[data-hook="subAnswers"]');
    if (an) an.innerHTML = "";
    if (ph) ph.innerHTML = "";
    if (!id) return Promise.resolve();
    return window.AYData.getSubmission(id).then(function (res) {
      if (!res) { if (nameEl) nameEl.textContent = S["sub.empty"]; return; }
      state.sub = res;
      var sm = res.submission;
      if (nameEl) nameEl.textContent = sm.name || "—";
      if (metaEl) metaEl.textContent = (sm.created_at || "").slice(0, 16).replace("T", " ") + (sm.phone ? " · " + sm.phone : "");
      if (ph) {
        if (!res.photos.length) ph.innerHTML = '<p class="muted small">' + S["sub.noPhotos"] + "</p>";
        res.photos.forEach(function (p) {
          var a = document.createElement("a");
          a.href = p.url || "#";
          a.target = "_blank";
          a.rel = "noopener";
          a.className = "dphoto";
          a.innerHTML = '<img src="' + (p.url || "") + '" alt="">';
          ph.appendChild(a);
        });
      }
      if (an) {
        var ans = sm.answers || {};
        Object.keys(ans).forEach(function (k) {
          var v = ans[k];
          if (v == null || v === "" || (Array.isArray(v) && !v.length)) return;
          var row = document.createElement("div");
          row.className = "danswer";
          var qq = document.createElement("div"); qq.className = "dq"; qq.textContent = qLabel(k);
          var aa = document.createElement("div"); aa.className = "da"; aa.textContent = Array.isArray(v) ? v.join(" · ") : String(v);
          row.appendChild(qq); row.appendChild(aa);
          an.appendChild(row);
        });
      }
    }).catch(function () { if (nameEl) nameEl.textContent = S["sub.empty"]; });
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
    var note = q('[data-screen="how"] .note');
    if (note) note.textContent = state.mode === "live" ? S.howNoteLive : S["how.note"];
  }

  /* ---------- routing ---------- */
  var SCREENS = ["signin", "home", "log", "photos", "plan", "coach", "client", "sub", "how"];
  function route() {
    var h = (location.hash || "#signin").replace("#", "");
    var subId = null;
    if (h.indexOf("sub/") === 0) { subId = h.slice(4); h = "sub"; }
    if (SCREENS.indexOf(h) < 0) h = "signin";
    if (state.mode === "live" && !state.session) h = "signin";
    if (h === "coach" && state.mode === "live" && !state.coach) h = "home";
    qa(".screen").forEach(function (s) { s.classList.toggle("is-on", s.getAttribute("data-screen") === h); });
    qa(".dtab a").forEach(function (a) { a.classList.toggle("is-on", a.getAttribute("data-tab") === h); });
    var tabs = q(".dtab");
    if (tabs) tabs.hidden = (h === "signin");
    window.scrollTo(0, 0);
    if (h === "coach") renderCoach();
    if (h === "client") renderClient();
    if (h === "sub") {
      if (state.mode === "live" && !state.coach) { location.hash = "home"; return; }
      renderSub(subId);
    }
  }

  /* ---------- interactions ---------- */
  function init() {
    initChrome();
    renderHow();
    boot().then(function (mode) {
      applyMode();
      renderHow();
      if (mode === "live" && !state.session) { renderHow(); route(); return; }
      return loadClient().then(function () {
        renderCoach();
        /* المدرب بيفتح على لوحة العملاء على طول */
        if (state.mode === "live" && state.coach && !state.client) location.hash = "coach";
        route();
      });
    });

    qa("[data-go]").forEach(function (b) {
      b.addEventListener("click", function () {
        var to = b.getAttribute("data-go");
        if (to === "home" && b.getAttribute("data-signin") !== null) window.AYData.signIn();
        location.hash = to;
      });
    });
    window.addEventListener("hashchange", route);

    var bIn = q('[data-hook="authSignIn"]'), bUp = q('[data-hook="authSignUp"]');
    var bDemo = q('[data-hook="authDemo"]'), bOut = q('[data-hook="authOut"]');
    if (bIn) bIn.addEventListener("click", function () { authDo("in"); });
    if (bUp) bUp.addEventListener("click", function () { authDo("up"); });
    if (bDemo) bDemo.addEventListener("click", function () { useDemo(S.noticeDemo); renderHow(); location.hash = "home"; });
    var bRes = q('[data-hook="authResend"]');
    if (bRes) bRes.addEventListener("click", function () {
      var em2 = bRes.getAttribute("data-email") || "";
      if (!em2) return;
      bRes.disabled = true;
      window.AYDataLive.resend(em2).then(function () {
        showMsg(S.authResent.replace("{email}", em2), "ok");
      }).catch(function (e) {
        var mm = (e && e.message) || "";
        if (/rate limit|too many|only request this/i.test(mm)) showMsg(S.authRate, "err");
        else showMsg(S.authErr, "err");
      }).then(function () { bRes.disabled = false; });
    });
    if (bOut) bOut.addEventListener("click", function () {
      window.AYDataLive.signOut().then(function () {
        state.session = null; state.coach = false;
        applyMode(); location.hash = "signin"; route();
      });
    });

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
        }).then(function () { done(true); }).catch(function (e) {
          if (note) { note.hidden = false; note.textContent = (e && /too big/i.test(e.message || "")) ? S.photoTooBig : S.notSaved; }
        });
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
