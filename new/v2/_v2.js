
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
    var days = inP.slice().reverse().map(function (r) {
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
        esc(t("period." + state.period)) + "</span></div><div class=\"card__b\">" + chartHTML(inP.map(function (r) { return r.weightKg; })) + "</div></div>" +
      '<div class="grid2 grid2--even">' +
        '<div class="card"><div class="card__h"><h3>' + esc(t("home.cWater")) + "</h3></div><div class=\"card__b\">" +
          chartHTML(inP.map(function (r) { return (r.waterMl || 0) / 1000; })) + "</div></div>" +
        '<div class="card"><div class="card__h"><h3>' + esc(t("home.cSleep")) + "</h3></div><div class=\"card__b\">" +
          chartHTML(inP.map(function (r) { return r.sleepHours; })) + "</div></div>" +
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
        '<button type="button" data-act="day-step" data-n="-1" aria-label="' + esc(t("day.prev")) + '"><svg class="i"><use href="#i-next"/></svg></button>' +
        "<h1>" + esc(dmy(d)) + "</h1>" +
        '<button type="button" data-act="day-step" data-n="1" aria-label="' + esc(t("day.next")) + '"><svg class="i"><use href="#i-back"/></svg></button>' +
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
      '<div class="card"><div class="card__h"><h3>' + esc(t("period.week")) + "</h3><div class=\"sp\"></div>" + segHTML() + "</div><div class=\"card__b\">" +
        chartHTML(inP.map(function (r) { return r.weightKg; })) + "</div></div>" +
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
