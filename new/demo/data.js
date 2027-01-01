/* =========================================================
   AY Nutrition — طبقة البيانات (نموذج تجريبي)
   ---------------------------------------------------------
   كل الشاشات بتتكلم مع window.AYData بس. الموديول ده هو المكان
   الوحيد اللي بيتغير لما يبقى فيه باك إند حقيقي: نفس الدوال، نفس
   شكل اللي بترجعه، بس جواها بقى fetch للـAPI بدل الذاكرة.

   كل الدوال بترجع Promise، فالشاشات مكتوبة أصلاً على إنها async
   ومش هتحتاج تتغير.

   AYData.MODE = "demo"  ← بيتحول لـ"live" لما يبقى فيه سيرفر.

   شكل البيانات (Data model) — التفاصيل الكاملة في demo/data-model.md:
     Client       { id, name, email, phone, age, heightCm, goal, planId, coachId, status, createdAt }
     Checkin      { id, clientId, date, weightKg, waterCups, sleepHours, note, createdAt }
     ProgressPhoto{ id, clientId, checkinId, takenAt, storagePath, label, contentType, byteSize, uploadedAt }
     Plan         { id, clientId, name, weeks, items[], meals[], updatedAt }
   ========================================================= */
window.AYDataDemo = (function () {
  "use strict";
  var MODE = "demo";

  /* ---------- بيانات وهمية (بتتمسح مع الريفريش) ---------- */
  var EN = false;
  try { EN = localStorage.getItem("ay-lang") === "en"; } catch (e) {}

  var IMG = ["../img/full-transformation.jpg", "../img/training-session.jpg", "../img/deadlift.jpg", "../img/food-bowl.jpg"];

  var db = {
    clients: [],
    checkins: [],
    photos: [],
    plans: []
  };

  function iso(d) { return new Date(d).toISOString().slice(0, 10); }
  function today() { return iso(Date.now()); }
  function daysAgo(n) { return iso(Date.now() - n * 86400000); }
  function uid(p) { return p + "-" + Math.random().toString(36).slice(2, 8); }

  function seed() {
    var names = EN
      ? ["Sample client 1", "Sample client 2", "Sample client 3", "Sample client 4", "Sample client 5"]
      : ["عميل تجريبي 1", "عميل تجريبي 2", "عميل تجريبي 3", "عميل تجريبي 4", "عميل تجريبي 5"];
    var ages = [27, 34, 22, 29, 41], heights = [178, 165, 181, 170, 176];
    var series = [
      [86.4, 85.9, 85.2, 84.8, 84.1, 83.6, 83.0, 82.6, 82.4],
      [70.3, 69.8, 69.1, 68.9, 68.2],
      [88.3, 89.0, 89.8, 90.6, 91.5],
      [74.6, 74.4, 74.3, 74.2, 74.0],
      [96.1, 96.0, 96.2, 96.1, 96.1]
    ];
    db = { clients: [], checkins: [], photos: [], plans: [] };
    names.forEach(function (n, i) {
      var id = "cl-" + (i + 1);
      db.clients.push({
        id: id, name: n, email: "client" + (i + 1) + "@example.com", phone: "+20100000000" + i,
        age: ages[i], heightCm: heights[i], goal: "recomp", planId: "plan-" + (i + 1),
        coachId: "coach-1", status: "active", createdAt: daysAgo(60)
      });
      var lastOffset = [0, 1, 2, 0, 3][i] || 0;
      series[i].forEach(function (w, k) {
        var back = (series[i].length - 1 - k) * 7 + (k === series[i].length - 1 ? lastOffset : 0);
        db.checkins.push({
          id: uid("ck"), clientId: id, date: daysAgo(back),
          weightKg: w, waterCups: 6, waterMl: 1500, sleepHours: 7, note: "", createdAt: daysAgo(back)
        });
      });
      var labels = ["before", "week4", "after"];
      labels.slice(0, i === 1 ? 2 : 3).forEach(function (lb, k) {
        db.photos.push({
          id: uid("ph"), clientId: id, checkinId: null, takenAt: daysAgo((2 - k) * 30),
          storagePath: IMG[(i + k) % IMG.length], label: lb,
          contentType: "image/jpeg", byteSize: 180000, uploadedAt: daysAgo((2 - k) * 30)
        });
      });
      db.plans.push({
        id: "plan-" + (i + 1), clientId: id, name: EN ? "Full transformation — 3 months" : "التحول الكامل — 3 شهور",
        weeks: 12,
        items: EN ? ["3 training days a week (full body)", "Calories fixed weekly from your weight", "One check-in a week with weight and photos", "Direct WhatsApp follow-up"]
                  : ["3 أيام تمرين في الأسبوع (فول بودي)", "السعرات بتتظبط كل أسبوع حسب الوزن", "تسجيل أسبوعي بالوزن والصور", "متابعة مباشرة على واتساب"],
        meals: EN ? ["Breakfast: eggs + oats + fruit", "Lunch: chicken + rice + salad", "Snack: yogurt + nuts", "Dinner: fish + vegetables"]
                  : ["فطار: بيض + شوفان + فاكهة", "غدا: فراخ + رز + سلطة", "سناك: زبادي + مكسرات", "عشا: سمك + خضار"],
        updatedAt: daysAgo(7)
      });
    });
  }
  seed();

  var session = { clientId: "cl-1" };  /* في النسخة الحقيقية: توكن/كوكي من السيرفر */

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function ok(v) { return Promise.resolve(clone(v)); }

  /* ---------- API ---------- */
  return {
    MODE: MODE,

    /* الحساب */
    signIn: function (email, password) {
      /* في الحقيقي: POST /auth/login → توكن + بيانات العميل */
      var c = db.clients[0];
      session.clientId = c.id;
      return ok({ clientId: c.id, name: c.name });
    },
    signOut: function () { session.clientId = null; return ok({ ok: true }); },
    currentClientId: function () { return ok(session.clientId); },

    /* العميل */
    /* في البيانات الوهمية مفيش تقييمات مربوطة بحساب */
    mySubmission: function () { return Promise.resolve(null); },
    updateClient: function (id, patch) {
      var c = db.clients.filter(function (x) { return x.id === id; })[0];
      if (c) { if (patch.name != null) c.name = patch.name; if (patch.age != null) c.age = Number(patch.age);
               if (patch.heightCm != null) c.heightCm = Number(patch.heightCm); if (patch.phone != null) c.phone = patch.phone; }
      return ok(c || null);
    },
    deletePhoto: function (p) {
      db.photos = db.photos.filter(function (x) { return x.id !== (p && p.id); });
      return ok(true);
    },
    deleteClient: function (id) {
      db.clients = db.clients.filter(function (x) { return x.id !== id; });
      db.checkins = db.checkins.filter(function (x) { return x.clientId !== id; });
      db.photos = db.photos.filter(function (x) { return x.clientId !== id; });
      db.plans = db.plans.filter(function (x) { return x.clientId !== id; });
      return ok({ photos: 1, checkins: 1, submissions: 0, client: 1 });
    },
    getClient: function (clientId) {
      var c = db.clients.filter(function (x) { return x.id === (clientId || session.clientId); })[0] || null;
      return ok(c);
    },
    listCheckins: function (clientId) {
      var id = clientId || session.clientId;
      var rows = db.checkins.filter(function (x) { return x.clientId === id; })
        .sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      return ok(rows);
    },
    addCheckin: function (clientId, data) {
      var id = clientId || session.clientId;
      var d = data.date || today();
      var row = {
        id: uid("ck"), clientId: id, date: d,
        weightKg: Number(data.weightKg),
      waterCups: Math.min(40, Math.round((Number(data.waterMl != null ? data.waterMl : (Number(data.waterCups || 0) * 250))) / 250)),
      waterMl: Math.max(0, Math.round(Number(data.waterMl != null ? data.waterMl : (Number(data.waterCups || 0) * 250)))),
        sleepHours: Number(data.sleepHours || 0), note: data.note || "", createdAt: new Date().toISOString()
      };
      /* سجل واحد لكل عميل في اليوم: لو موجود بنحدّثه */
      var existing = db.checkins.filter(function (x) { return x.clientId === id && x.date === d; })[0];
      if (existing) { Object.keys(row).forEach(function (k) { existing[k] = row[k]; }); return ok(existing); }
      db.checkins.push(row);
      return ok(row);
    },
    listPhotos: function (clientId) {
      var id = clientId || session.clientId;
      return ok(db.photos.filter(function (x) { return x.clientId === id; }).sort(function (a, b) { return a.takenAt < b.takenAt ? -1 : 1; }));
    },
    addPhoto: function (clientId, file, label) {
      var id = clientId || session.clientId;
      var src = "";
      try { src = file && file.src ? file.src : URL.createObjectURL(file); } catch (e) {}
      var row = {
        id: uid("ph"), clientId: id, checkinId: null, takenAt: today(),
        storagePath: src, label: label || "other",
        contentType: (file && file.type) || "image/jpeg", byteSize: (file && file.size) || 0,
        uploadedAt: new Date().toISOString()
      };
      db.photos.push(row);
      return ok(row);
    },
    getPlan: function (clientId) {
      var id = clientId || session.clientId;
      return ok(db.plans.filter(function (x) { return x.clientId === id; })[0] || null);
    },

    /* المدرب */
    coachSummary: function () {
      var mine = db.clients.filter(function (c) { return c.status !== "archived"; });
      var ids = mine.map(function (c) { return c.id; });
      var t = today();
      return ok({
        totalClients: mine.length,
        checkinsToday: db.checkins.filter(function (x) { return ids.indexOf(x.clientId) > -1 && x.date === t; }).length
      });
    },
    listClients: function () {
      return ok(db.clients.filter(function (c) { return c.status !== "archived"; }).map(function (c) {
        var cks = db.checkins.filter(function (x) { return x.clientId === c.id; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
        var first = cks[0], last = cks[cks.length - 1];
        return {
          id: c.id, name: c.name, age: c.age, heightCm: c.heightCm,
          currentWeightKg: last ? last.weightKg : null,
          startWeightKg: first ? first.weightKg : null,
          lastCheckinDate: last ? last.date : null,
          weights: cks.map(function (x) { return x.weightKg; })
        };
      }));
    }
  };
})();

/* الافتراضي: بيانات وهمية. لو الباك إند شغال، demo.js بيحوّل window.AYData لـAYDataLive. */
window.AYData = window.AYDataDemo;
