/* =========================================================
   AY Nutrition — app
   الرسم من content.js + الترجمة للتفاعلات والحاسبات
   ========================================================= */
(function () {
  "use strict";
  var LANG = "ar";
  try { LANG = localStorage.getItem("ay-lang") === "en" ? "en" : "ar"; } catch (e) {}
  var C = (LANG === "en" ? window.CONTENT_EN : window.CONTENT) || window.CONTENT || {};

  /* ---------------- helpers ---------------- */
  function get(path, root) {
    if (path === "." || path === "") return root;
    var parts = String(path).split(".");
    var cur = root == null ? C : root;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }
  function txt(v) { return v == null ? "" : String(v); }
  function el(sel, root) { return (root || document).querySelector(sel); }
  function els(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function waLink(body) {
    var num = txt(get("site.whatsapp")).replace(/[^0-9]/g, "");
    return num && body ? "https://wa.me/" + num + "?text=" + encodeURIComponent(body) : "";
  }
  function money(v) { return v ? txt(v) + " " + txt(get("programs.items.0.currency") || get("ui.egp") || "") : ""; }

  /* ---------------- icons (lucide-style) ---------------- */
  var P = {
    apple: '<path d="M12 7c-1.5-2-4-2.5-5.5-1C4.5 7.8 5 12 7 15c1 1.5 2 2 3 2s2-.5 2-.5 1 .5 2 .5 2-.5 3-2c2-3 2.5-7.2.5-9C16 4.5 13.5 5 12 7z"/><path d="M12 7c0-1.5.5-3 2-4"/>',
    flame: '<path d="M12 2c1.5 3 4.5 4.5 4.5 8a4.5 4.5 0 0 1-9 0c0-1.5.5-2.5 1.5-3.5.2 1.4.8 2.2 1.5 2.5C10 6.5 10.5 4 12 2z"/><path d="M7.5 14a4.5 4.5 0 0 0 9 0"/>',
    dumbbell: '<path d="M6.5 6.5v11M3 9v6M17.5 6.5v11M21 9v6M6.5 12h11"/>',
    scale: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 9a4 4 0 0 1 8 0"/><path d="M12 9l2.5 3"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    activity: '<path d="M3 12h4l2.5-7 5 14L17 12h4"/>',
    message: '<path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3"/><path d="M7 15h10"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-6 6-9 16-9 0 10-3 16-9 16z"/><path d="M4 21c2-6 6-9 12-11"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    arrow: '<path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>',
    arrowLeft: '<path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    heart: '<path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
    clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h4"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M9 16l2 2 4-4"/>',
    utensils: '<path d="M4 3v7a3 3 0 0 0 6 0V3M7 10v11"/><path d="M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    book: '<path d="M12 7c-1.5-1.3-3.5-2-6-2H3v14h3c2.5 0 4.5.7 6 2 1.5-1.3 3.5-2 6-2h3V5h-3c-2.5 0-4.5.7-6 2z"/><path d="M12 7v14"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3"/><path d="M12 13v4M9 21h6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/>',
    whatsapp: '<path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2z"/><path d="M8.5 8.6c.3-.7 1-1 1.4-.4l.8 1.3c.2.3.2.6 0 .9l-.5.6c.6 1.2 1.5 2.1 2.7 2.7l.6-.5c.3-.2.6-.2.9 0l1.3.8c.6.4.4 1.1-.3 1.4-1.9.8-4.3-.6-5.7-2s-2.2-3.6-1.2-4.8z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    facebook: '<path d="M14 9V7a2 2 0 0 1 2-2h2V2h-3a5 5 0 0 0-5 5v2H7v4h3v9h4v-9h3l1-4z"/>',
    tiktok: '<path d="M15 4c.4 2.2 1.8 3.6 4 4v3c-1.6 0-3-.5-4-1.3V15a5 5 0 1 1-5-5c.3 0 .7 0 1 .1v3.2A2 2 0 1 0 12 15V4z"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>'
  };
  function icon(name) {
    var p = P[name] || P.leaf;
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + "</svg>";
  }

  /* ---------------- whatsapp order message ---------------- */
  function lineOf(k, v) { return v ? txt(k) + " " + txt(v) : ""; }
  function bullets(arr, field) {
    if (!Array.isArray(arr)) return [];
    return arr.map(function (x) {
      var v = field ? (x && typeof x === "object" ? x[field] : "") : x;
      return txt(v);
    }).filter(Boolean).map(function (v) { return "• " + v; });
  }
  function orderMsg(item, L, isCourse) {
    if (!item) return "";
    L = L || {};
    var out = [txt(L.head)];
    [lineOf(L.name, item.name),
     lineOf(L.price, item.price ? item.price + " " + txt(item.currency || get("ui.egp") || "") : (item.priceNote || "")),
     lineOf(L.dur, item.per || item.dur),
     isCourse ? lineOf(L.level, item.level) : ""
    ].forEach(function (l) { if (l) out.push(l); });
    var feats = isCourse ? bullets(item.learn, "title") : bullets(item.features);
    if (feats.length) {
      out.push("");
      if (L.feats) out.push(txt(L.feats));
      out = out.concat(feats);
    }
    if (L.from) { out.push(""); out.push(txt(L.from)); }
    return out.join("\n");
  }

  /* ---------------- render ---------------- */
  function fillTpl(tpl, item, root) {
    var node = tpl.content ? tpl.content.cloneNode(true) : null;
    if (!node) return null;
    var frag = document.createDocumentFragment();
    frag.appendChild(node);
    render(frag, item);
    return frag;
  }

  function render(scope, root) {
    els("[data-list]", scope).forEach(function (box) {
      var arr = get(box.getAttribute("data-list"), root);
      if (!Array.isArray(arr)) return;
      var tpl = document.getElementById(box.getAttribute("data-tpl"));
      if (!tpl) return;
      box.innerHTML = "";
      arr.forEach(function (item, i) {
        var frag = fillTpl(tpl, item, root);
        if (!frag) return;
        var before = box.children.length;
        box.appendChild(frag);
        var node = box.children[before];
        if (!node) return;
        if (item && item.hot && node.classList.contains("prog")) node.classList.add("prog--hot");
        var al = node.querySelector("[data-article-link]");
        if (al) al.setAttribute("href", "article-" + (i + 1) + ".html");
        var cl = node.querySelector("[data-course-link]");
        if (cl) cl.setAttribute("href", "course.html?c=" + (i + 1));
        if (item && item.cat) node.setAttribute("data-cat", item.cat);
        var chip = node.querySelector(".prog__pricechip");
        if (chip && item && !item.price) chip.hidden = true;
      });
    });

    els("[data-c],[data-c-aria],[data-href],[data-ico],[data-img],[data-ph],[data-show],[data-c-ph],[data-c-alt],[data-date],[data-wa-plan],[data-wa-course],[data-wa-msg]", scope).forEach(function (node) {
      if (node.__done) return;
      node.__done = 1;
      var c = node.getAttribute("data-c");
      if (c !== null) {
        var v = get(c, root);
        if (v === undefined && root) v = get(c);           /* نصوص عامة زي ui.more */
        if (Array.isArray(v)) v = v.join(" · ");
        node.textContent = txt(v);
        if (node.tagName === "OPTION") node.value = node.textContent;
      }
      var ar = node.getAttribute("data-c-aria");
      if (ar) node.setAttribute("aria-label", txt(get(ar, root)) || "");
      var h = node.getAttribute("data-href");
      if (h) {
        var hv = get(h, root);
        if (hv === undefined && root) hv = get(h);
        node.setAttribute("href", txt(hv) || "#");
      }
      var ico = node.getAttribute("data-ico");
      if (ico) {
        var icoName = get(ico, root);
        if (icoName === undefined && root) icoName = get(ico);
        node.innerHTML = icon(txt(icoName) || ico);
      }
      var img = node.getAttribute("data-img");
      if (img) {
        var src = txt(get(img, root));
        if (src) { node.setAttribute("src", src); node.removeAttribute("data-img"); }
      }
      var alt = node.getAttribute("data-c-alt");
      if (alt) node.setAttribute("alt", txt(get(alt, root)));
      var ph = node.getAttribute("data-c-ph");
      if (ph) node.setAttribute("placeholder", txt(get(ph, root)));
      var dt = node.getAttribute("data-date");
      if (dt) {
        var dv = txt(get(dt, root));
        var m = dv.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        var months = get("ui.months") || [];
        if (m) node.textContent = parseInt(m[3], 10) + " " + (months[parseInt(m[2], 10) - 1] || "") + " " + m[1];
        else node.textContent = dv;
      }
      var show = node.getAttribute("data-show");
      if (show) {
        var val = get(show, root);
        node.hidden = !val;
      }
      var planRef = node.getAttribute("data-wa-plan");
      var courseRef = node.getAttribute("data-wa-course");
      var msgRef = node.getAttribute("data-wa-msg");
      if (planRef != null || courseRef != null) {
        var isCourse = courseRef != null;
        var item = get(isCourse ? courseRef : planRef, root);
        var body = orderMsg(item, get(isCourse ? "courses.msg" : "programs.msg"), isCourse);
        var href = waLink(body);
        node.setAttribute("href", href || "#");
        node.setAttribute("target", "_blank");
        node.setAttribute("rel", "noopener");
      } else if (msgRef != null) {
        node.setAttribute("href", waLink(txt(get(msgRef, root))) || "#");
        node.setAttribute("target", "_blank");
        node.setAttribute("rel", "noopener");
      }
    });
  }

  /* ---------------- stars ---------------- */
  function initStars() {
    var star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.6 5.6 6.1.8-4.5 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.3 9.4l6.1-.8z"/></svg>';
    els("[data-stars]").forEach(function (box) {
      var n = parseInt(txt(get(box.getAttribute("data-stars"))), 10) || 0;
      var html = "";
      for (var i = 1; i <= 5; i++) html += '<span class="star' + (i <= n ? " is-on" : "") + '">' + star + "</span>";
      box.innerHTML = html;
      box.setAttribute("aria-label", n ? n + "/5" : get("ui.noRating") || "");
    });
  }

  /* ---------------- count up ---------------- */
  function initCounters() {
    var items = els("[data-count]");
    if (!items.length) return;
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var run = function (node) {
      var target = parseInt(node.textContent.replace(/[^0-9]/g, ""), 10);
      if (!isFinite(target) || target <= 0) return;
      if (reduce) return;
      var start = null, dur = 1100;
      var step = function (ts) {
        if (!start) start = ts;
        var k = Math.min(1, (ts - start) / dur);
        var eased = 1 - Math.pow(1 - k, 3);
        node.textContent = String(Math.round(target * eased));
        if (k < 1) requestAnimationFrame(step); else node.textContent = String(target);
      };
      requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) { items.forEach(run); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: .5 });
    items.forEach(function (n) { io.observe(n); });
  }

  /* ---------------- language ---------------- */
  function initLang() {
    var H = document.documentElement;
    H.setAttribute("lang", LANG);
    H.setAttribute("dir", LANG === "en" ? "ltr" : "rtl");
    els("[data-lang-toggle]").forEach(function (b) {
      b.textContent = LANG === "en" ? "ع" : "EN";
      b.setAttribute("aria-label", LANG === "en" ? "العربية" : "English");
      b.addEventListener("click", function () {
        try { localStorage.setItem("ay-lang", LANG === "en" ? "ar" : "en"); } catch (e) {}
        location.reload();
      });
    });
    var h1 = el("h1");
    if (h1 && h1.textContent.trim()) document.title = h1.textContent.trim() + " | AY Nutrition";
    var lead = el(".phero .lead") || el(".hero__lead");
    var md = document.querySelector('meta[name="description"]');
    if (lead && md && lead.textContent.trim()) md.setAttribute("content", lead.textContent.trim());
  }

  /* ---------------- theme ---------------- */
  var THEME_KEY = "ay-theme";
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    els("[data-theme-toggle]").forEach(function (b) {
      b.setAttribute("aria-label", t === "dark" ? get("ui.themeLight") : get("ui.themeDark"));
    });
  }
  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    setTheme(saved === "dark" ? "dark" : "light");
    els("[data-theme-toggle]").forEach(function (b) {
      b.addEventListener("click", function () {
        var now = document.documentElement.getAttribute("data-theme");
        setTheme(now === "dark" ? "light" : "dark");
      });
    });
  }

  /* ---------------- header / nav ---------------- */
  function initNav() {
    var hdr = el(".hdr");
    if (hdr) {
      var onScroll = function () { hdr.classList.toggle("is-stuck", window.scrollY > 8); };
      onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    }
    var burger = el(".hdr__burger"), mnav = el(".mnav");
    if (burger && mnav) {
      var open = function (on) {
        mnav.classList.toggle("is-open", on);
        burger.setAttribute("aria-expanded", on ? "true" : "false");
        document.body.style.overflow = on ? "hidden" : "";
      };
      burger.addEventListener("click", function () { open(!mnav.classList.contains("is-open")); });
      els(".mnav__backdrop, .mnav__close", mnav).forEach(function (b) {
        b.addEventListener("click", function () { open(false); });
      });
      els(".mnav__link", mnav).forEach(function (a) {
        a.addEventListener("click", function () { open(false); });
      });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") open(false); });
    }
    var here = location.pathname.split("/").pop() || "index.html";
    els(".hdr__link, .mnav__link").forEach(function (a) {
      var href = (a.getAttribute("href") || "").split("#")[0];
      if (href && href === here) a.setAttribute("aria-current", "page");
    });
  }

  /* ---------------- reveal ---------------- */
  function initReveal() {
    var items = els(".rv");
    if (!items.length) return;
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduce) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var n = e.target;
        var delay = Array.prototype.indexOf.call(n.parentNode.children, n) % 6 * 70;
        setTimeout(function () { n.classList.remove("rv--wait"); n.classList.add("is-in"); }, delay);
        io.unobserve(n);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    items.forEach(function (n) {
      var top = n.getBoundingClientRect().top;
      if (top > window.innerHeight * 0.92) { n.classList.add("rv--wait"); io.observe(n); }
    });
  }

  /* ---------------- faq ---------------- */
  function initFaq() {
    els(".faq__item").forEach(function (item) {
      var btn = el(".faq__q", item), panel = el(".faq__a", item);
      if (!btn || !panel) return;
      btn.addEventListener("click", function () {
        var open = item.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        panel.style.maxHeight = open ? panel.scrollHeight + "px" : "0px";
        els(".faq__item", item.parentNode).forEach(function (other) {
          if (other !== item && other.classList.contains("is-open")) {
            other.classList.remove("is-open");
            el(".faq__q", other).setAttribute("aria-expanded", "false");
            el(".faq__a", other).style.maxHeight = "0px";
          }
        });
      });
    });
  }

  /* ---------------- carousel ---------------- */
  function initCarousel() {
    els("[data-carousel]").forEach(function (box) {
      var track = el(".carousel__track", box);
      if (!track) return;
      var step = function () {
        var card = el(".quote", track);
        return card ? card.getBoundingClientRect().width + 18 : 320;
      };
      els("[data-dir]", box).forEach(function (b) {
        b.addEventListener("click", function () {
          var dir = b.getAttribute("data-dir");
          var rtl = document.documentElement.getAttribute("dir") === "rtl";
          var sign = dir === "next" ? 1 : -1;
          track.scrollBy({ left: sign * step() * (rtl ? -1 : 1), behavior: "smooth" });
        });
      });
    });
  }

  /* ---------------- before/after slider ---------------- */
  function initBA() {
    els("[data-ba]").forEach(function (stage) {
      var set = function (pct) {
        pct = Math.max(2, Math.min(98, pct));
        stage.style.setProperty("--cut", pct + "%");
        stage.setAttribute("aria-valuenow", Math.round(pct));
      };
      var fromEvent = function (ev) {
        var r = stage.getBoundingClientRect();
        var x = (ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left;
        var pct = (x / r.width) * 100;
        if (document.documentElement.getAttribute("dir") === "rtl") pct = 100 - pct;
        set(pct);
      };
      var dragging = false;
      stage.addEventListener("pointerdown", function (e) { dragging = true; stage.setPointerCapture(e.pointerId); fromEvent(e); });
      stage.addEventListener("pointermove", function (e) { if (dragging) fromEvent(e); });
      stage.addEventListener("pointerup", function () { dragging = false; });
      stage.addEventListener("pointercancel", function () { dragging = false; });
      stage.addEventListener("keydown", function (e) {
        var cur = parseFloat(stage.getAttribute("aria-valuenow") || "50");
        if (e.key === "ArrowLeft") { set(cur + 4); e.preventDefault(); }
        if (e.key === "ArrowRight") { set(cur - 4); e.preventDefault(); }
      });
      set(50);
    });
  }

  /* ---------------- filters ---------------- */
  function initFilters() {
    els("[data-filter-group]").forEach(function (group) {
      var targetSel = group.getAttribute("data-filter-target");
      var cards = els(targetSel);
      var apply = function (val) {
        cards.forEach(function (card) {
          var cat = card.getAttribute("data-cat") || "";
          card.hidden = !(val === "" || val === get("ui.all") || cat === val);
        });
      };
      els(".chip", group).forEach(function (chip) {
        chip.addEventListener("click", function () {
          els(".chip", group).forEach(function (c) { c.classList.remove("is-on"); c.setAttribute("aria-pressed", "false"); });
          chip.classList.add("is-on"); chip.setAttribute("aria-pressed", "true");
          apply(chip.getAttribute("data-cat") || "");
        });
      });
    });

    var search = el("[data-search]");
    if (search) {
      var list = els(search.getAttribute("data-search-target"));
      var run = function () {
        var q = search.value.trim().toLowerCase();
        list.forEach(function (card) {
          var hay = (card.textContent || "").toLowerCase();
          card.hidden = q && hay.indexOf(q) === -1;
        });
        var empty = el("[data-search-empty]");
        if (empty) empty.hidden = list.some(function (c) { return !c.hidden; });
      };
      search.addEventListener("input", run);
    }
  }

  /* ---------------- calculators ---------------- */
  function num(id) { var n = el("#" + id); return n ? parseFloat(n.value) : NaN; }
  function val(id) { var n = el("#" + id); return n ? n.value : ""; }
  function out(id, big, small) {
    var box = el("#" + id);
    if (!box) return;
    box.classList.add("is-on");
    box.innerHTML = "<b>" + big + "</b><small>" + (small || "") + "</small>";
  }
  function valid(x, lo, hi) { return isFinite(x) && x >= lo && x <= hi; }

  function calcCalories() {
    var w = num("cal-w"), h = num("cal-h"), a = num("cal-a"), sex = val("cal-sex"), act = parseFloat(val("cal-act")), goal = val("cal-goal");
    if (!valid(w, 30, 250) || !valid(h, 120, 230) || !valid(a, 14, 90)) {
      out("cal-out", "—", "اكتب وزن وطول وسن بين الأرقام المعقولة");
      return;
    }
    var bmr = 10 * w + 6.25 * h - 5 * a + (sex === "female" ? -161 : 5);
    var tdee = bmr * (act || 1.375);
    var target = goal === "lose" ? tdee * 0.85 : goal === "gain" ? tdee * 1.1 : tdee;
    out("cal-out", Math.round(target).toLocaleString("en-US") + " سعر/يوم",
      "احتياجك للثبات حوالي " + Math.round(tdee).toLocaleString("en-US") + " سعر. ابدأ بالرقم ده أسبوعين وقيس.");
  }

  function calcBmi() {
    var w = num("bmi-w"), h = num("bmi-h");
    if (!valid(w, 30, 250) || !valid(h, 120, 230)) { out("bmi-out", "—", "اكتب وزن وطول صحيحين"); return; }
    var bmi = w / Math.pow(h / 100, 2);
    var cat = bmi < 18.5 ? "أقل من الطبيعي" : bmi < 25 ? "داخل المدى الطبيعي" : bmi < 30 ? "زيادة في الوزن" : "سمنة";
    out("bmi-out", bmi.toFixed(1) + " — " + cat, "BMI مؤشر عام، مش بيقيّم نسبة الدهون أو العضل.");
  }

  function calcProtein() {
    var w = num("pro-w"), goal = val("pro-goal");
    if (!valid(w, 30, 250)) { out("pro-out", "—", "اكتب وزنك"); return; }
    var r = goal === "lose" ? [1.8, 2.2] : goal === "gain" ? [1.6, 2.2] : [1.4, 1.8];
    out("pro-out", Math.round(w * r[0]) + "–" + Math.round(w * r[1]) + " جم/يوم",
      "اتقسم على 3-4 وجبات، حوالي " + Math.round(w * r[0] / 4) + "–" + Math.round(w * r[1] / 3) + " جم في الوجبة.");
  }

  function calcWater() {
    var w = num("wat-w"), act = parseFloat(val("wat-act"));
    if (!valid(w, 30, 250)) { out("wat-out", "—", "اكتب وزنك"); return; }
    var base = w * 35;
    var extra = act >= 1.55 ? 600 : act >= 1.375 ? 350 : 0;
    out("wat-out", ((base + extra) / 1000).toFixed(1) + " لتر/يوم",
      "تقدير مبدئي. الجو الحار أو التمرين الطويل بيزوّدوا الاحتياج.");
  }

  function initQuiz() {
    var box = el("#quiz");
    if (!box) return;
    var qs = get("tools.quiz.questions") || [];
    var answers = {};
    var html = qs.map(function (q, i) {
      return '<div class="quiz__block" data-q="' + i + '"' + (i ? " hidden" : "") + '>' +
        '<div class="quiz__step">' + (i + 1) + " / " + qs.length + "</div>" +
        '<p class="quiz__q">' + q.q + "</p>" +
        '<div class="quiz__opts">' + q.a.map(function (a, j) {
          return '<label class="quiz__opt"><input type="radio" name="q' + i + '" value="' + j + '"><span>' + a + "</span></label>";
        }).join("") + "</div></div>";
    }).join("");
    box.innerHTML = '<div class="quiz__body">' + html + '</div>' +
      '<div class="btnrow" style="margin-top:14px"><button class="btn btn--sm" type="button" data-quiz-next></button>' +
      '<button class="btn btn--sm btn--ghost" type="button" data-quiz-reset></button></div>' +
      '<div class="tool__out" id="quiz-out"></div>';
    var idx = 0;
    var show = function (i) {
      els("[data-q]", box).forEach(function (b, k) { b.hidden = k !== i; });
    };
    var next = el("[data-quiz-next]", box), reset = el("[data-quiz-reset]", box);
    next.textContent = txt(get("ui.next")) || "التالي";
    reset.textContent = txt(get("tools.labels.reset")) || "مسح";
    next.addEventListener("click", function () {
      var picked = el('input[name="q' + idx + '"]:checked', box);
      if (!picked) { next.textContent = txt(get("tools.quiz.pick")) || "اختار إجابة"; return; }
      next.textContent = txt(get("ui.next")) || "التالي";
      answers[idx] = parseInt(picked.value, 10);
      if (idx < qs.length - 1) { idx++; show(idx); return; }
      var goal = answers[0], train = answers[1], follow = answers[3];
      var key = "p1";
      if (goal === 2) key = "p4";
      else if (follow === 1) key = "p3";
      else if (goal === 1 || train >= 2) key = "p2";
      out("quiz-out", get("tools.quiz.results." + key), txt(get("tools.quiz.explain")) || "");
      next.hidden = true;
    });
    reset.addEventListener("click", function () {
      answers = {}; idx = 0; show(0); next.hidden = false; next.textContent = txt(get("ui.next")) || "التالي";
      el("#quiz-out").classList.remove("is-on");
    });
  }

  function initCalcs() {
    var bind = function (id, fn) {
      var b = el("#" + id);
      if (b) b.addEventListener("click", fn);
    };
    bind("cal-btn", calcCalories);
    bind("bmi-btn", calcBmi);
    bind("pro-btn", calcProtein);
    bind("wat-btn", calcWater);
    initQuiz();
  }

  /* ---------------- contact form ---------------- */
  function initContact() {
    var form = el("#contact-form");
    if (!form) return;
    var showErr = function (id, msg) {
      var f = el("#" + id);
      if (!f) return;
      var wrap = f.closest(".field");
      if (wrap) wrap.classList.toggle("field--err", !!msg);
      var e = el('[data-err="' + id + '"]');
      if (e) e.textContent = msg || "";
    };
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = val("c-name").trim();
      var phone = val("c-phone").replace(/\s/g, "");
      var goal = val("c-goal");
      var program = val("c-program");
      var msg = val("c-msg").trim();
      var ok = true;
      if (name.length < 2) { showErr("c-name", get("contact.errors.name")); ok = false; } else showErr("c-name", "");
      if (!/^01\d{9}$/.test(phone)) { showErr("c-phone", get("contact.errors.phone")); ok = false; } else showErr("c-phone", "");
      if (!goal) { showErr("c-goal", get("contact.errors.goal")); ok = false; } else showErr("c-goal", "");
      if (!ok) return;
      var body = [
        txt(get("contact.h2")) + ":",
        get("contact.name") + ": " + name,
        get("contact.phone") + ": " + phone,
        get("contact.goalLabel") + ": " + goal,
        program ? get("contact.programLabel") + ": " + program : "",
        msg ? get("contact.message") + ": " + msg : "",
        "",
        "رسالة من على الموقع"
      ].filter(Boolean).join("\n");
      var href = waLink(body);
      if (href) window.open(href, "_blank", "noopener");
    });
  }

  /* ---------------- course page ---------------- */
  function initCoursePage() {
    if (!document.body.hasAttribute("data-page-course")) return;
    var items = get("courses.items") || [];
    var idx = parseInt(new URLSearchParams(location.search).get("c") || "1", 10) - 1;
    var cur = items[idx] || items[0];
    if (!cur) return;
    C.courses.current = cur;
    var title = el("[data-course-title]");
    if (title) title.textContent = cur.name;
    document.title = cur.name + " | AY Nutrition";
  }

  /* ---------------- article page ---------------- */
  function initArticle() {
    var id = document.body.getAttribute("data-article");
    if (!id) return;
    var list = get("knowledge.articles") || [];
    var art = list.filter(function (a) { return a.id === id; })[0];
    if (!art) return;
    document.title = art.title + " | AY Nutrition";
    var set = function (sel, v) { var n = el(sel); if (n) n.textContent = txt(v); };
    set("[data-article-cat]", art.cat);
    set("[data-article-title]", art.title);
    set("[data-article-meta]", art.cat + " · " + art.mins + " " + txt(get("ui.minutes")));
    var body = el("[data-article-body]");
    if (body) body.innerHTML = (art.body || []).map(function (p) { return "<p>" + p + "</p>"; }).join("");
  }

  /* ---------------- whatsapp message preview ---------------- */
  function initWaPreview() {
    els("[data-wa-prev-text]").forEach(function (box) {
      var isCourse = document.body.hasAttribute("data-page-course");
      var item = isCourse ? get("courses.current") : null;
      if (!item) { var holder = box.closest(".wa-prev"); if (holder) holder.hidden = true; return; }
      var body = orderMsg(item, get(isCourse ? "courses.msg" : "programs.msg"), isCourse);
      box.textContent = body;
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    initTheme();
    initLang();
    render(document, null);
    initCoursePage();
    if (document.body.hasAttribute("data-page-course")) render(document, null);
    initNav();
    initReveal();
    initFaq();
    initCarousel();
    initBA();
    initFilters();
    initStars();
    initLang();
    initCounters();
    initCalcs();
    initContact();
    initArticle();
    initWaPreview();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
