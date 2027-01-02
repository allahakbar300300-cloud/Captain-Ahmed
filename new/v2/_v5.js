
  /* ---------- routing ---------- */
  var ROUTES = { signin: 1, coach: 1, home: 1, log: 1, photos: 1, plan: 1, client: 1, progress: 1, sub: 1, day: 1, how: 1 };
  var RAILMAP = { client: "coach", sub: "coach", day: "home" };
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
