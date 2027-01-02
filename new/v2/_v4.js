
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
            '<div class="kv"><span class="k">' + esc(t("progress.bmi")) + '</span><span class="v ltr">' + (bmi ? esc(num(bmi)) : "—") + "</span></div>" +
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
          chartHTML(rowsInPeriod().map(function (r) { return r.weightKg; })) + "</div></div>" +
      "</div>" +
      (state.pgEdit === "meas" ? '<div class="card"><div class="card__h"><h3>' + esc(t("progress.editMeas")) + '</h3><div class="sp"></div>' +
        '<button class="btn btn--ghost btn--sm" type="button" data-act="pg-close"><span>' + esc(t("ui.cancel")) + "</span></button></div><div class=\"card__b\"><div class=\"form\">' +
        [["chest", "progress.chest"], ["waist", "progress.waistM"], ["hips", "progress.hips"], ["arms", "progress.arms"], ["thighs", "progress.thighs"], ["fat", "progress.fat"]].map(function (x) {
          return '<label class="field"><label>' + esc(t(x[1])) + '</label><input class="input input--ltr" data-meas="' + x[0] + '" type="number" step="0.5" inputmode="decimal" value="' + esc(meas[x[0]] || "") + '"></label>';
        }).join("") +
        '</div></div><div class="card__f"><button class="btn btn--go" type="button" id="btnMeasSave"><svg class="i"><use href="#i-check"/></svg><span>' + esc(t("ui.save")) + "</span></button></div></div>" : "") +
      (state.pgEdit === "nut" ? '<div class="card"><div class="card__h"><h3>' + esc(t("progress.addIntake")) + '</h3><div class="sp"></div>' +
        '<button class="btn btn--ghost btn--sm" type="button" data-act="pg-close"><span>' + esc(t("ui.cancel")) + "</span></button></div><div class=\"card__b\"><div class=\"form\">' +
        [["cal", "progress.calGoal"], ["protein", "progress.proteinGoal"], ["carbs", "progress.carbsGoal"], ["fats", "progress.fatsGoal"]].map(function (x) {
          return '<label class="field"><label>' + esc(t(x[1])) + '</label><input class="input input--ltr" data-nut="' + x[0] + '" type="number" inputmode="numeric" value="' + esc(intake[x[0]] || "") + '"></label>';
        }).join("") +
        '</div></div><div class="card__f"><button class="btn btn--go" type="button" id="btnNutSave"><svg class="i"><use href="#i-check"/></svg><span>' + esc(t("ui.save")) + "</span></button></div></div>" : "") +
      (state.pgEdit === "goal" ? '<div class="card"><div class="card__h"><h3>' + esc(t("progress.goals")) + '</h3><div class="sp"></div>' +
        '<button class="btn btn--ghost btn--sm" type="button" data-act="pg-close"><span>' + esc(t("ui.cancel")) + "</span></button></div><div class=\"card__b\"><div class=\"form\">' +
        [["cal", "progress.calGoal"], ["protein", "progress.proteinGoal"], ["carbs", "progress.carbsGoal"], ["fats", "progress.fatsGoal"], ["waterMl", "progress.waterGoal"], ["sleep", "progress.sleepGoal"]].map(function (x) {
          return '<label class="field"><label>' + esc(t(x[1])) + '</label><input class="input input--ltr" data-goal="' + x[0] + '" type="number" step="0.5" inputmode="decimal" value="' + esc(goals[x[0]] || "") + '"></label>';
        }).join("") +
        '</div></div><div class="card__f"><button class="btn btn--go" type="button" id="btnGoalSave"><svg class="i"><use href="#i-check"/></svg><span>' + esc(t("ui.save")) + "</span></button></div></div>" : "") +
      '<div><button class="btn btn--ghost btn--sm" type="button" data-act="pg-edit" data-w="goal"><svg class="i"><use href="#i-cog"/></svg><span>' +
        esc(t("progress.goals")) + "</span></button></div>";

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
