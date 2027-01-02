
  /* ---------- client file ---------- */
  function renderClient() {
    var host = q1("#page-client"), c = C.client || {};
    var rows = C.checkins, last = rows[rows.length - 1] || null, first = rows[0] || null;
    var dW = (last && first) ? Number(last.weightKg) - Number(first.weightKg) : null;
    var subs = (state.subs || []).filter(function (s) {
      return (s.client_id && s.client_id === c.id) || (s.phone && c.phone && String(s.phone).replace(/\D/g, "").slice(-9) === String(c.phone).replace(/\D/g, "").slice(-9));
    });
    var entries = rows.slice().reverse().map(function (r) {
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
          chartHTML(rows.map(function (r) { return r.weightKg; })) + "</div></div>" +
        '<div class="card"><div class="card__h"><h3>' + esc(t("client.assess")) + "</h3></div><div class=\"card__b card__b--tight\">" +
          (subRows || '<p class="note" style="padding:10px 0">' + esc(t("ui.empty")) + "</p>") + "</div></div>" +
        '<div class="card"><div class="card__h"><h3>' + esc(t("photos.h1")) + '</h3><div class="sp"></div><label class="btn btn--ghost btn--sm" style="cursor:pointer"><svg class="i"><use href="#i-plus"/></svg><span>' +
          esc(t("client.addPhoto")) + '</span><input type="file" accept="image/*" id="clPh" hidden></label></div><div class="card__b">' +
          (C.photos.length ? '<div class="photos photos--3">' + C.photos.slice(-6).reverse().map(function (p) { return photoTile(p, true); }).join("") + "</div>" :
            '<p class="note">' + esc(t("photos.empty")) + "</p>") + "</div></div>" +
      "</div></div>" +
      '<div class="grid2 grid2--even">' +
        '<div class="card"><div class="card__h"><h3>' + esc(t("client.editTitle")) + '</h3></div><div class="card__b"><div class="form">' +
          '<label class="field field--full"><label>' + esc(t("client.name")) + '</label><input class="input" id="ceName" type="text" value="' + esc(c.name || "") + '"></label>' +
          '<label class="field"><label>' + esc(t("client.age")) + '</label><input class="input input--ltr" id="ceAge" type="number" inputmode="numeric" value="' + esc(c.age || "") + '"></label>' +
          '<label class="field"><label>' + esc(t("client.height")) + '</label><input class="input input--ltr" id="ceHeight" type="number" step="0.5" inputmode="decimal" value="' + esc(c.heightCm || "") + '"></label>' +
          '<label class="field field--full"><label>' + esc(t("client.phone")) + '</label><input class="input input--ltr" id="cePhone" type="tel" inputmode="tel" value="' + esc(c.phone || "") + '"></label>' +
        '</div></div><div class="card__f"><button class="btn btn--go" type="button" id="btnCeSave"><svg class="i"><use href="#i-check"/></svg><span>' +
          esc(t("client.save")) + '</span></button><span class="note" id="ceMsg"></span></div></div>' +
        '<div class="card danger"><div class="card__h"><h3>' + esc(t("client.deleteTitle")) + '</h3></div><div class="card__b">' +
          '<p class="note">' + esc(t("client.deleteLead")) + "</p>" +
          '<div id="delStep1" style="margin-top:12px"><button class="btn btn--danger btn--block" type="button" id="btnDelStart"><svg class="i"><use href="#i-trash"/></svg><span>' +
            esc(t("client.deleteStart")) + "</span></button></div>" +
          '<div id="delStep2" hidden style="margin-top:12px"><p class="note">' + esc(t("client.deleteAsk")) + "</p><div class=\"chips\" style=\"margin-top:10px\">" +
            '<button class="btn btn--danger" type="button" id="btnDelGo"><span>' + esc(t("client.deleteGo")) + "</span></button>" +
            '<button class="btn btn--ghost" type="button" id="btnDelNo"><span>' + esc(t("ui.cancel")) + "</span></button></div></div>" +
        "</div></div>" +
      "</div>";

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

    q1("#btnCeSave").addEventListener("click", function () {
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

    q1("#btnDelStart").addEventListener("click", function () {
      q1("#delStep1").hidden = true; q1("#delStep2").hidden = false;
    });
    q1("#btnDelNo").addEventListener("click", function () {
      q1("#delStep1").hidden = false; q1("#delStep2").hidden = true;
    });
    q1("#btnDelGo").addEventListener("click", function () {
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
