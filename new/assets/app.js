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

  /* ---------------- assessment ---------------- */
  function initAssessment() {
    var box = el("[data-assess]");
    if (!box) return;
    var D = (LANG === "en" ? window.ASSESSMENT_EN : window.ASSESSMENT) || window.ASSESSMENT || window.ASSESSMENT_EN;
    if (!D || !D.steps) return;
    var U = D.ui || {};
    var T = function (k, d) { return U[k] != null ? U[k] : (d || ""); };
    var answers = {};
    var photos = [];          /* {qid, file, url} — في المتصفح بس */
    var step = 0;

    /* ---------- رفع الصور على الموقع (bucket خاص) ---------- */
    var SB = null;
    try {
      if (window.supabase && window.AYConfig && window.AYConfig.mode === "live") {
        SB = window.supabase.createClient(window.AYConfig.url, window.AYConfig.key);
      }
    } catch (e) { SB = null; }
    var SUB_ID = (function () {
      try { return crypto.randomUUID(); } catch (e) {}
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
        var r = Math.random() * 16 | 0;
        return (c === "x" ? r : (r & 3 | 8)).toString(16);
      });
    })();
    /* لو التقييم اتفتح من داخل حساب العميل في البوابة، اللينك بيبقى فيه رقم حسابه.
       ساعتها التقييم بيتربط بحسابه هو، مش بيتطابق بالاسم والرقم. */
    var CLIENT_ID = (function () {
      try {
        var v = (new URLSearchParams(location.search)).get("cid") || "";
        return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v) ? v.toLowerCase() : "";
      } catch (e) { return ""; }
    })();
    var UPLOAD_BUCKET = "assessment-photos";
    var MAX_BYTES = (window.AYConfig && window.AYConfig.maxPhotoBytes) || 12582912;

    function qEl(id) { return document.querySelector('[data-q="' + id + '"]'); }
    function rnd() { return Math.random().toString(36).slice(2, 8); }

    function photoAlert(text) {
      var box2 = document.getElementById("photoAlert");
      if (!box2) {
        box2 = document.createElement("div");
        box2.id = "photoAlert";
        box2.className = "photoalert";
        box2.setAttribute("role", "alert");
        document.body.appendChild(box2);
      }
      box2.innerHTML = "";
      var sp = document.createElement("span");
      sp.textContent = text;
      var bt = document.createElement("button");
      bt.type = "button";
      bt.textContent = T("goToPhotos");
      bt.addEventListener("click", function () {
        var target = document.querySelector(".photo");
        if (target) target.scrollIntoView({ block: "center", behavior: "smooth" });
      });
      box2.appendChild(sp);
      box2.appendChild(bt);
      box2.hidden = false;
      clearTimeout(box2._t);
      box2._t = setTimeout(function () { box2.hidden = true; }, 12000);
    }

    function uploadPhoto(q, p) {
      var wrap = qEl(q.id);
      if (!SB) { p.state = "error"; p.err = T("uploadNoBackend"); drawThumbs(q, wrap); return; }
      if (p.file.size > MAX_BYTES) { p.state = "error"; p.err = T("uploadTooBig"); drawThumbs(q, wrap); return; }
      p.state = "uploading";
      p.err = "";
      drawThumbs(q, wrap);
      var ext = (p.file.name.split(".").pop() || "jpg").toLowerCase();
      if (["jpg", "jpeg", "png", "webp", "heic"].indexOf(ext) < 0) ext = "jpg";
      var slot = Math.max(0, photosOf(q.id).indexOf(p));
      var path = SUB_ID + "/" + q.id + "-" + slot + "-" + rnd() + "." + ext;
      p.path = path;
      SB.storage.from(UPLOAD_BUCKET).upload(path, p.file, { contentType: p.file.type || "image/jpeg", upsert: false })
        .then(function (r) {
          if (r && r.error) throw r.error;
          p.state = "done";
        })
        .catch(function (e) {
          p.state = "error";
          var m = (e && e.message) || "";
          /* أي نص خطأ من السيرفر بيتحوّل لرسالة عربية مفهومة — مفيش إنجليزي للعميل */
          if (/failed to fetch|networkerror|load failed|timeout|aborted/i.test(m)) p.err = T("uploadNet");
          else if (/exceeded the maximum|too large|payload/i.test(m)) p.err = T("uploadTooBig");
          else if (/row-level security|policy|unauthorized|jwt/i.test(m)) p.err = T("uploadDenied");
          else p.err = T("uploadFailed");
        })
        .then(function () { drawThumbs(q, qEl(q.id)); });
    }

    function uploadsSettled() {
      var busy = photos.filter(function (p) { return p.state === "uploading"; }).length;
      var bad = photos.filter(function (p) { return p.state === "error"; }).length;
      if (busy) { photoAlert(T("uploadWait").replace("{n}", busy)); return false; }
      if (bad) { photoAlert(T("uploadFix").replace("{n}", bad)); return false; }
      return true;
    }

    function insertSubmission(payload) {
      return SB.from("submissions").insert(payload).then(function (r) {
        if (r && r.error) throw r.error;
        return r;
      }).catch(function (e) {
        var m = (e && (e.message || e.details || e.hint)) || "";
        /* قاعدة البيانات لسه مفيهاش عمود client_id: نبعت التقييم من غيره،
           ورقم الحساب بيفضل محفوظ جوه الإجابات فمفيش حاجة بتضيع. */
        if (payload.client_id && /client_id/i.test(m)) {
          var p2 = Object.assign({}, payload);
          delete p2.client_id;
          return SB.from("submissions").insert(p2).then(function (r2) {
            if (r2 && r2.error) throw r2.error;
            return r2;
          });
        }
        throw e;
      });
    }

    function saveSubmission() {
      if (!SB) return;
      var payload = {
        id: SUB_ID,
        lang: LANG,
        name: (txt(answers["q1"]) || "").trim() || null,
        phone: (txt(answers["q3"]) || "").trim() || null,
        answers: answers
      };
      if (CLIENT_ID) {
        payload.client_id = CLIENT_ID;
        payload.answers = Object.assign({}, answers, { _client: CLIENT_ID });
      }
      insertSubmission(payload).then(function (r) {
        var rows = photos.filter(function (p) { return p.state === "done" && p.path; }).map(function (p) {
          var mine = photosOf(p.qid);
          return {
            submission_id: SUB_ID, question_id: p.qid, slot: Math.max(0, mine.indexOf(p)),
            storage_path: p.path, content_type: p.file.type || "image/jpeg", byte_size: p.file.size
          };
        });
        if (!rows.length) return null;
        return SB.from("submission_photos").insert(rows);
      }).then(function (r) {
        if (r && r.error) throw r.error;
        saveStatus(T("savedOnline"), false);
      }).catch(function (e) {
        saveStatus(T("saveFailed"), true);
      });
    }

    function saveStatus(text, bad) {
      if (!doneBox) return;
      var n = doneBox.querySelector("[data-save-status]");
      if (!n) {
        n = document.createElement("p");
        n.className = "note";
        n.setAttribute("data-save-status", "");
        doneBox.appendChild(n);
      }
      n.textContent = text;
      n.style.color = bad ? "#d9534f" : "";
    }

    function addPhoto(qid, file) {
      if (!file) return false;
      var dup = photos.some(function (p) { return p.qid === qid && p.file.name === file.name && p.file.size === file.size && p.file.lastModified === file.lastModified; });
      if (dup) return false;
      var url = "";
      try { url = URL.createObjectURL(file); } catch (e) {}
      var entry = { qid: qid, file: file, url: url, state: "uploading", err: "", path: "" };
      photos.push(entry);
      var q = null;
      D.steps.forEach(function (st) { st.qs.forEach(function (x) { if (x.id === qid) q = x; }); });
      if (q) uploadPhoto(q, entry);
      return true;
    }
    function dropPhoto(qid, i) {
      photos = photos.filter(function (p, k) { return !(p.qid === qid && k === i); });
    }
    function photosOf(qid) {
      return photos.filter(function (p) { return p.qid === qid; });
    }
    function allFiles() {
      return photos.map(function (p) { return p.file; });
    }
    function drawThumbs(q, wrap) {
      var grid = wrap.querySelector(".slots");
      var cnt = wrap.querySelector(".pcount");
      if (!grid) return;
      var mine = photosOf(q.id);
      var labels = (q.photos || []).slice();
      var total = Math.max(labels.length, mine.length, 1);
      grid.innerHTML = "";
      for (var i = 0; i < total; i++) {
        var cell = document.createElement("div");
        var p = mine[i];
        if (p) {
          cell.className = "slot slot--full";
          var img = document.createElement("img");
          img.alt = p.file.name;
          img.src = p.url;
          cell.appendChild(img);
          var rm = document.createElement("button");
          rm.type = "button";
          rm.className = "slot__rm";
          rm.setAttribute("aria-label", T("remove") + " " + p.file.name);
          rm.textContent = "×";
          rm.addEventListener("click", function (ph2) {
            return function () {
              if (ph2.url) try { URL.revokeObjectURL(ph2.url); } catch (e) {}
              photos = photos.filter(function (x) { return x !== ph2; });
              drawThumbs(q, wrap);
            };
          }(p));
          cell.appendChild(rm);
        } else {
          cell.className = "slot slot--empty";
          var cam = document.createElement("span");
          cam.className = "slot__cam";
          cam.setAttribute("aria-hidden", "true");
          cam.textContent = "📷";
          cell.appendChild(cam);
        }
        var tag = document.createElement("span");
        tag.className = "slot__tag";
        tag.textContent = labels[i] || T("extraSlot");
        cell.appendChild(tag);
        if (p && p.state === "uploading") {
          cell.className += " slot--busy";
          var st = document.createElement("span");
          st.className = "slot__state";
          st.textContent = "…";
          cell.appendChild(st);
        } else if (p && p.state === "error") {
          cell.className += " slot--bad";
          var st2 = document.createElement("span");
          st2.className = "slot__state";
          st2.textContent = "!";
          cell.appendChild(st2);
        } else if (p && p.state === "done") {
          var st3 = document.createElement("span");
          st3.className = "slot__state slot__state--ok";
          st3.textContent = "✓";
          cell.appendChild(st3);
        }
        grid.appendChild(cell);
      }
      var done = mine.filter(function (x) { return x.state === "done"; }).length;
      var busy = mine.filter(function (x) { return x.state === "uploading"; }).length;
      var bad = mine.filter(function (x) { return x.state === "error"; });
      if (cnt) {
        cnt.className = "pcount" + (bad.length ? " is-bad" : "");
        cnt.textContent = mine.length + " " + T("of") + " " + total +
          (busy ? " · " + T("uploading") : "") +
          (bad.length ? " · " + T("uploadFailedShort") : "");
      }
      var stt = wrap.querySelector(".photo__status");
      if (!stt) {
        stt = document.createElement("p");
        stt.className = "photo__status";
        wrap.querySelector(".photo").appendChild(stt);
      }
      if (bad.length) {
        stt.hidden = false;
        stt.className = "photo__status is-bad";
        stt.textContent = T("uploadFixOne") + " " + (bad[0].err || T("uploadFailed"));
      } else if (busy) {
        stt.hidden = false;
        stt.className = "photo__status";
        stt.textContent = T("uploadWaitOne");
      } else {
        stt.hidden = true;
        stt.textContent = "";
      }
      var conf = wrap.querySelector(".photo__confirm");
      if (conf) conf.hidden = mine.length === 0;
    }

    var form = el("[data-assess-form]", box);
    var titleEl = el("[data-assess-title]", box);
    var descEl = el("[data-assess-desc]", box);
    var countEl = el("[data-assess-stepno]", box);
    var barEl = el("[data-assess-bar]", box);
    var prevBtn = el("[data-assess-prev]", box);
    var nextBtn = el("[data-assess-next]", box);
    var doneBox = el("[data-assess-done]", box);
    var doneNote = el("[data-assess-done-note]", box);
    var waBtn = el("[data-assess-wa]", box);
    var copyBtn = el("[data-assess-copy]", box);
    var prevSum = el("[data-assess-prev-sum]", box);
    var prevBody = el("[data-assess-prev-body]", box);

    /* =========================================================
       GOOGLE FORM HOOK  ← المكان الوحيد اللي هيتوصل بيه فورم جوجل
       ---------------------------------------------------------
       فورم جوجل بتاع التقييم رافض الردود من غير تسجيل دخول، فمش متوصل دلوقتي.
       لما يبقى متاح: خد لينك الفورم، وحط مكانه FORM_ENDPOINT بالشكل ده:
         https://docs.google.com/forms/d/e/<FORM_ID>/formResponse
       وبعدين حط لكل سؤال رقم الـ entry بتاعه في FORM_ENTRIES، مثال:
         { q1: "entry.123456789", q7: "entry.987654321", ... }
       (المفاتيح q1..q76 هي نفس ids الأسئلة في assets/assessment.js،
        وأسئلة الاختيار المتعدد تتبعت أكتر من مرة بنفس الـ entry.)
       بعد ما تحطهم، الدالة postToGoogle بتبعت الإجابات لوحدها مع زرار الإرسال.
       سيبها فاضية = مفيش أي إرسال لجوجل، وواتساب بس هو اللي بيشتغل.
       ========================================================= */
    var FORM_ENDPOINT = "";
    var FORM_ENTRIES = {};

    function postToGoogle() {
      if (!FORM_ENDPOINT) return;
      try {
        var fd = new FormData();
        Object.keys(FORM_ENTRIES).forEach(function (id) {
          var a = answers[id];
          if (a == null || a === "" || a === false) return;
          if (Array.isArray(a)) a.forEach(function (v) { if (txt(v).trim()) fd.append(FORM_ENTRIES[id], v); });
          else fd.append(FORM_ENTRIES[id], a);
        });
        fetch(FORM_ENDPOINT, { method: "POST", mode: "no-cors", body: fd }).catch(function () {});
      } catch (e) {}
    }

    function clearErr(w) {
      if (!w) return;
      w.classList.remove("q--err");
      var e = w.querySelector(".q__err");
      if (e) e.parentNode.removeChild(e);
    }

    function answered(q) {
      var a = answers[q.id];
      if (q.type === "photo") {
        if (photosOf(q.id).length) return true;
        return q.required ? a === true : true;
      }
      if (q.type === "measures") {
        var n = (q.options || []).length;
        return Array.isArray(a) && a.length === n && a.every(function (v) { return txt(v).trim(); });
      }
      if (q.type === "checkbox" && q.single !== true) return Array.isArray(a) && a.length > 0;
      return txt(a).trim().length > 0;
    }

    function answerText(q) {
      var a = answers[q.id];
      if (q.type === "photo") return "";
      if (q.type === "measures") {
        if (!Array.isArray(a)) return "";
        return a.map(function (v, i) { return (i + 1) + "- " + q.options[i] + ": " + txt(v); })
                .filter(function (s) { return !/:\s*$/.test(s); }).join(" / ");
      }
      if (Array.isArray(a)) return a.join("، ");
      return txt(a).trim();
    }

    function figFor(src, alt, tall) {
      var fig = document.createElement("figure");
      fig.className = "q__fig" + (tall ? " q__fig--tall" : "");
      var img = document.createElement("img");
      img.src = src;
      img.alt = alt || "";
      fig.appendChild(img);
      return fig;
    }

    function field(q) {
      var wrap = document.createElement("div");
      wrap.className = "q";
      wrap.setAttribute("data-q", q.id);

      var head = document.createElement("label");
      head.className = "q__label";
      head.textContent = q.label;
      if (q.required) {
        var star = document.createElement("span");
        star.className = "q__req";
        star.textContent = " *";
        head.appendChild(star);
      }
      var group = (q.type === "radio" || q.type === "checkbox" || q.type === "measures" || q.type === "photo");
      if (group) {
        var p = document.createElement("p");
        p.className = "q__label";
        p.textContent = q.label;
        if (q.required) {
          var st = document.createElement("span");
          st.className = "q__req";
          st.textContent = " *";
          p.appendChild(st);
        }
        wrap.appendChild(p);
      } else {
        var id = "a-" + q.id;
        head.setAttribute("for", id);
        wrap.appendChild(head);
      }

      if (q.help) {
        var help = document.createElement("p");
        help.className = "q__help";
        help.textContent = q.help;
        wrap.appendChild(help);
      }

      /* صور الفورم الأصلي: بتتحط مكانها بالظبط، بعد نص السؤال وقبل الإجابة */
      if (q.image) wrap.appendChild(figFor(q.image, q.label, q.imageTall));

      if (q.type === "text" || q.type === "textarea") {
        var inp = document.createElement(q.type === "textarea" ? "textarea" : "input");
        inp.id = "a-" + q.id;
        if (q.type === "text") inp.type = "text";
        if (q.inputmode) inp.setAttribute("inputmode", q.inputmode);
        inp.value = txt(answers[q.id]);
        inp.addEventListener("input", function () { answers[q.id] = inp.value; clearErr(wrap); });
        wrap.appendChild(inp);
      } else if (q.type === "radio" || q.type === "checkbox") {
        /* سؤال اختيار واحد: إما type="radio"، أو أي سؤال عليه single: true في ملف البيانات.
           لما تيجي قايمة الأسئلة اللي تفضل متعددة، بتتضاف كلمة single: true للسؤال وخلاص — البيانات زي ما هي. */
        var single = q.type === "radio" || q.single === true;
        var hint = document.createElement("p");
        hint.className = "q__hint";
        hint.textContent = single ? T("chooseOne") : T("chooseMany");
        wrap.appendChild(hint);
        var opts = document.createElement("div");
        opts.className = "opts";
        (q.options || []).forEach(function (o, i) {
          var l = document.createElement("label");
          l.className = "opt";
          var rb = document.createElement("input");
          rb.type = single ? "radio" : "checkbox";
          rb.name = q.id;
          rb.value = o;
          var cur = answers[q.id];
          if (single) rb.checked = (cur === o);
          else rb.checked = Array.isArray(cur) && cur.indexOf(o) > -1;
          rb.addEventListener("change", function () {
            if (single) answers[q.id] = o;
            else {
              var arr = Array.isArray(answers[q.id]) ? answers[q.id].slice() : [];
              var k = arr.indexOf(o);
              if (rb.checked && k < 0) arr.push(o);
              if (!rb.checked && k > -1) arr.splice(k, 1);
              answers[q.id] = arr;
            }
            clearErr(wrap);
          });
          var sp = document.createElement("span");
          sp.textContent = o;
          l.appendChild(rb);
          l.appendChild(sp);
          if (q.optionImages && q.optionImages[i]) {
            /* صورة الخيار في صف لوحدها بنفس مقاس كل الخيارات التانية */
            var ow = document.createElement("span");
            ow.className = "opt__imgrow";
            var oi = document.createElement("img");
            oi.className = "opt__img";
            oi.src = q.optionImages[i];
            oi.alt = "";
            ow.appendChild(oi);
            l.appendChild(ow);
          }
          opts.appendChild(l);
        });
        wrap.appendChild(opts);
      } else if (q.type === "measures") {
        var grid = document.createElement("div");
        grid.className = "fields";
        (q.options || []).forEach(function (o, i) {
          var f = document.createElement("div");
          f.className = "field";
          var lb = document.createElement("label");
          lb.setAttribute("for", "a-" + q.id + "-" + i);
          lb.textContent = (i + 1) + "- " + o;
          var mi = document.createElement("input");
          mi.type = "text";
          mi.inputMode = "numeric";
          mi.id = "a-" + q.id + "-" + i;
          mi.value = Array.isArray(answers[q.id]) ? txt(answers[q.id][i]) : "";
          mi.addEventListener("input", function () {
            var arr = Array.isArray(answers[q.id]) ? answers[q.id].slice() : [];
            arr[i] = mi.value;
            answers[q.id] = arr;
            clearErr(wrap);
          });
          f.appendChild(lb);
          f.appendChild(mi);
          grid.appendChild(f);
        });
        wrap.appendChild(grid);
      } else if (q.type === "photo") {
        var slotsLabels = (q.photos || []).slice();
        var ph = document.createElement("div");
        ph.className = "photo";
        var b = document.createElement("b");
        b.className = "photo__title";
        b.textContent = slotsLabels.length > 1
          ? T("pickTitleMany").replace("{n}", slotsLabels.length)
          : T("pickTitleOne");
        ph.appendChild(b);

        var grid = document.createElement("div");
        grid.className = "slots";
        ph.appendChild(grid);

        /* زرارين: الجاليري، والكاميرا مباشرة. الاتنين بيختاروا من جهاز العميل — مفيش رفع لأي مكان */
        var acts = document.createElement("div");
        acts.className = "photo__acts";

        function makePicker(capture, text, cls) {
          var lb = document.createElement("label");
          lb.className = "btn " + cls + " photo__btn";
          var inp = document.createElement("input");
          inp.type = "file";
          inp.accept = "image/*";
          if (capture) { inp.setAttribute("capture", capture); } else { inp.multiple = true; }
          inp.addEventListener("change", function () {
            var n = 0;
            for (var i = 0; i < inp.files.length; i++) {
              if (addPhoto(q.id, inp.files[i])) n++;
            }
            inp.value = "";
            if (n) clearErr(wrap);
            drawThumbs(q, wrap);
          });
          var sp = document.createElement("span");
          sp.textContent = text;
          lb.appendChild(inp);
          lb.appendChild(sp);
          return lb;
        }
        acts.appendChild(makePicker("", T("pickGallery"), "btn--block"));
        acts.appendChild(makePicker("environment", T("pickCamera"), "btn--ghost btn--block"));
        ph.appendChild(acts);

        var cnt = document.createElement("p");
        cnt.className = "pcount";
        ph.appendChild(cnt);
        var note = document.createElement("p");
        note.className = "q__hint";
        note.textContent = T("photoNote");
        ph.appendChild(note);
        wrap.appendChild(ph);

        if (q.required) {
          var cw = document.createElement("div");
          cw.className = "opts photo__confirm";
          cw.hidden = true;
          var cl = document.createElement("label");
          cl.className = "opt";
          var cb = document.createElement("input");
          cb.type = "checkbox";
          cb.checked = answers[q.id] === true;
          cb.addEventListener("change", function () {
            answers[q.id] = cb.checked;
            clearErr(wrap);
          });
          var cs = document.createElement("span");
          cs.textContent = T("confirmPhotos");
          cl.appendChild(cb);
          cl.appendChild(cs);
          cw.appendChild(cl);
          wrap.appendChild(cw);
        }
        drawThumbs(q, wrap);
      }
      return wrap;
    }

    function renderStep() {
      var s = D.steps[step];
      if (!s) return;
      titleEl.textContent = s.title;
      descEl.textContent = s.desc || "";
      descEl.hidden = !s.desc;
      countEl.textContent = T("step") + " " + (step + 1) + " " + T("of") + " " + D.steps.length;
      barEl.style.width = Math.round(((step + 1) / D.steps.length) * 100) + "%";
      form.innerHTML = "";
      s.qs.forEach(function (q) { form.appendChild(field(q)); });
      prevBtn.textContent = T("prev");
      prevBtn.hidden = step === 0;
      nextBtn.textContent = step === D.steps.length - 1 ? T("submit") : T("next");
      if (doneBox) doneBox.hidden = true;
    }

    function compose() {
      var lines = [T("waHeader"), ""];
      D.steps.forEach(function (s, si) {
        var body = [];
        s.qs.forEach(function (q) {
          if (q.type === "photo") return;
          if (!answered(q) && !answerText(q)) return;
          var v = answerText(q);
          if (!v) return;
          body.push("• " + q.label + ": " + v);
        });
        if (!body.length) return;
        lines.push((si + 1) + ") " + s.title);
        lines = lines.concat(body);
        lines.push("");
      });
      var photos = [];
      D.steps.forEach(function (s) {
        s.qs.forEach(function (q) {
          if (q.type !== "photo" || !q.photos) return;
          photos.push("• " + q.label + " — " + q.photos.join("، "));
        });
      });
      if (photos.length) {
        lines.push(T("photoTitle") + ":");
        lines = lines.concat(photos);
        lines.push("");
      }
      if (SB) {
        var base = location.pathname.replace(/assessment\.html$/i, "");
        lines.push(T("siteLinkLabel") + ":");
        lines.push(location.origin + base + "demo/#sub/" + SUB_ID);
        lines.push("");
      }
      return lines.join("\n");
    }

    /* ---------- ورقة الإجابات: صورة PNG + طباعة/PDF ---------- */
    var sheetHost = el("[data-assess-sheet]", box);
    var sheetBoxEl = el("[data-assess-sheetbox]", box);
    var pngBtn = el("[data-assess-png]", box);
    var printBtn = el("[data-assess-print]", box);
    var sheetNoteEl = el("[data-assess-sheet-note]", box);
    var sheetSum = el("[data-assess-sheet-sum]", box);
    var shareAllBtn = el("[data-assess-share-all]", box);
    var sheetPngs = [];
    var sheetReady = false;

    function todayStr() {
      try {
        return new Date().toLocaleDateString(LANG === "en" ? "en-GB" : "ar-EG", { day: "numeric", month: "long", year: "numeric" });
      } catch (e) { return new Date().toISOString().slice(0, 10); }
    }
    function mk(tag, cls, txt) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (txt != null) n.textContent = txt;
      return n;
    }
    function labelOf(qid) {
      var found = "";
      D.steps.forEach(function (s) { s.qs.forEach(function (q) { if (q.id === qid) found = q.label; }); });
      return found;
    }

    /* الصورة اللي بتتحط جنب الإجابة: صورة الخيار اللي اختاره، أو صورة السؤال نفسها */
    function sheetImageFor(q) {
      if (q.optionImages) {
        var pick = answers[q.id];
        var idx = (q.options || []).indexOf(pick);
        if (idx > -1 && q.optionImages[idx]) return { src: q.optionImages[idx], tall: false };
        return null;
      }
      if (q.image) return { src: q.image, tall: !!q.imageTall };
      return null;
    }

    function thumbFor(im) {
      var box = mk("div", "sheet__thumb" + (im.tall ? " sheet__thumb--tall" : ""));
      var img = document.createElement("img");
      img.src = im.src;
      img.alt = "";
      box.appendChild(img);
      return box;
    }

    function whenSheetImagesReady() {
      if (!sheetHost) return Promise.resolve();
      var imgs = [].slice.call(sheetHost.querySelectorAll("img"));
      return Promise.all(imgs.map(function (i) {
        if (i.complete && i.naturalWidth) return Promise.resolve();
        return new Promise(function (res) {
          i.onload = res;
          i.onerror = res;
          setTimeout(res, 3000);
        });
      }));
    }

    function buildSheet() {
      if (!sheetHost) return;
      sheetHost.innerHTML = "";
      sheetPngs = [];
      var pages = [];
      function newPage() {
        var page = mk("div", "sheet__page");
        var inner = mk("div", "sheet__inner");
        page.appendChild(inner);
        sheetHost.appendChild(page);
        pages.push(page);
        return { page: page, inner: inner };
      }
      var cur = newPage();
      function put(node) {
        cur.inner.appendChild(node);
        if (cur.page.scrollHeight > cur.page.clientHeight + 2) {
          cur.inner.removeChild(node);
          cur = newPage();
          cur.inner.appendChild(node);
        }
      }

      /* رأس الورقة */
      var head = mk("div", "sheet__head");
      var logo = document.createElement("img");
      logo.src = "assets/logo.png";
      logo.alt = "";
      logo.className = "sheet__logo";
      head.appendChild(logo);
      var brand = mk("div", "sheet__brand");
      brand.appendChild(mk("b", null, "AY Nutrition"));
      brand.appendChild(mk("span", null, T("sheetHead")));
      head.appendChild(brand);
      var meta = mk("div", "sheet__meta");
      meta.appendChild(mk("span", null, T("sheetDate") + ": " + todayStr()));
      var nm = txt(answers["q1"]).trim();
      if (nm) meta.appendChild(mk("span", null, T("sheetName") + ": " + nm));
      head.appendChild(meta);
      put(head);

      /* الأسئلة والأجوبة */
      D.steps.forEach(function (s, si) {
        var any = s.qs.some(function (q) { return answerText(q) || photosOf(q.id).length; });
        if (!any) return;
        put(mk("div", "sheet__sec", (si + 1) + ") " + s.title));
        s.qs.forEach(function (q) {
          if (q.type === "photo") {
            var pf = photosOf(q.id);
            if (!pf.length) return;
            var pr = mk("div", "sheet__row");
            pr.appendChild(mk("div", "sheet__q", q.label));
            pr.appendChild(mk("div", "sheet__a", pf.map(function (p) { return p.file.name; }).join("، ")));
            put(pr);
            return;
          }
          var v = answerText(q);
          if (!v) return;
          var row = mk("div", "sheet__row");
          row.appendChild(mk("div", "sheet__q", q.label));
          row.appendChild(mk("div", "sheet__a", v));
          var im = sheetImageFor(q);
          if (im) {
            row.classList.add("sheet__row--img");
            if (im.tall) row.classList.add("sheet__row--tall");
            row.appendChild(thumbFor(im));
          }
          put(row);
        });
      });

      /* الصور اللي اختارها */
      put(mk("div", "sheet__sec", T("sheetPhotos")));
      if (photos.length) {
        var seen = [];
        photos.forEach(function (p) {
          if (seen.indexOf(p.qid) > -1) return;
          seen.push(p.qid);
          var row = mk("div", "sheet__row");
          row.appendChild(mk("div", "sheet__q", labelOf(p.qid)));
          row.appendChild(mk("div", "sheet__a", photosOf(p.qid).map(function (x) { return x.file.name; }).join("، ")));
          put(row);
        });
      } else {
        put(mk("div", "sheet__a sheet__a--wide", T("sheetNoPhotos")));
      }

      /* تذييل كل صفحة */
      pages.forEach(function (p, i) {
        var foot = mk("div", "sheet__foot");
        foot.appendChild(mk("span", null, "AY Nutrition"));
        foot.appendChild(mk("span", null, T("sheetPage") + " " + (i + 1) + " " + T("of") + " " + pages.length));
        p.appendChild(foot);
      });
      if (sheetSum) sheetSum.textContent = T("sheetTitle") + " (" + pages.length + " " + T("sheetPages") + ")";
      return pages.length;
    }

    function dataUrlToFile(url, name) {
      var parts = String(url).split(",");
      var mime = (parts[0].match(/:(.*?);/) || [])[1] || "image/png";
      var bin = atob(parts[1]);
      var arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return new File([arr], name, { type: mime });
    }

    function makePngs() {
      if (!window.htmlToImage || !sheetHost) return Promise.resolve([]);
      var pgs = [].slice.call(sheetHost.querySelectorAll(".sheet__page"));
      var out = [];
      return whenSheetImagesReady().then(function () {
        return pgs.reduce(function (chain, pg, i) {
        return chain.then(function () {
          return window.htmlToImage.toPng(pg, { pixelRatio: 2, backgroundColor: "#ffffff", cacheBust: true })
            .then(function (url) {
              out.push({ url: url, file: dataUrlToFile(url, "assessment-sheet-" + (i + 1) + ".png") });
            })
            .catch(function () {});
        });
        }, Promise.resolve()).then(function () { return out; });
      });
    }

    function downloadAll() {
      if (!sheetPngs.length) return;
      sheetPngs.forEach(function (x, i) {
        var a = document.createElement("a");
        a.href = x.url;
        a.download = "assessment-sheet-" + (i + 1) + ".png";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      });
    }

    function submit() {
      /* مفيش إرسال والصور لسه بترفع أو واحدة فشلت */
      if (!uploadsSettled()) return;
      saveSubmission();
      var body = compose();
      /* الخطوة الجوجل (لو اتفعّلت فوق) بتتبعت قبل واتساب */
      postToGoogle();
      var href = waLink(body);
      var files = allFiles();
      var canShareFiles = false;
      if (files.length && navigator.canShare) {
        try { canShareFiles = navigator.canShare({ files: files }); } catch (e) { canShareFiles = false; }
      }
      if (canShareFiles) {
        /* الصور بتروح بشيت المشاركة (المستخدم يختار واتساب)، والنص لسه متاح من زرار واتساب تحت */
        try {
          /* النص مع المشاركة قصير عن قصد: واتساب بيسقط الكابشن الطويل.
             الإجابات الكاملة بتروح من زرار «افتح واتساب» اللي تحت. */
          navigator.share({ files: files, text: T("waHeader") }).then(function () {}, function () {});
        } catch (e) {}
      } else if (href) {
        window.open(href, "_blank", "noopener");
      }
      if (waBtn) { waBtn.setAttribute("href", href || "#"); waBtn.textContent = T("open"); }
      if (doneNote) doneNote.textContent = canShareFiles ? T("shareOk") : (files.length ? T("shareNo") : T("done"));
      if (copyBtn) copyBtn.textContent = T("copy");
      if (prevSum) prevSum.textContent = T("preview");
      if (prevBody) prevBody.textContent = body;
      if (pngBtn) pngBtn.textContent = T("png");
      if (printBtn) printBtn.textContent = T("print");
      var hintEl = el("[data-assess-print-hint]", box);
      if (hintEl) hintEl.textContent = T("printHint");
      var shHint = el("[data-assess-sheet-hint]", box);
      if (shHint) shHint.textContent = T("sheetHint");
      /* ورقة الإجابات + صورها — لازم الصندوق يبان الأول علشان تتقاس صح */
      if (doneBox) doneBox.hidden = false;
      if (sheetBoxEl) sheetBoxEl.open = true;
      buildSheet();
      if (shareAllBtn) {
        shareAllBtn.hidden = false;
        shareAllBtn.disabled = true;
        shareAllBtn.textContent = T("pngBusy");
      }
      if (sheetNoteEl) sheetNoteEl.textContent = "";
      makePngs().then(function (list) {
        sheetPngs = list;
        sheetReady = list.length > 0;
        if (shareAllBtn) {
          shareAllBtn.disabled = false;
          shareAllBtn.textContent = sheetReady ? T("shareAll") : T("shareAll");
        }
        if (sheetNoteEl) sheetNoteEl.textContent = sheetReady ? T("sheetNote") : T("pngFail");
      });
      if (doneBox) {
        doneBox.hidden = false;
        setTimeout(function () { doneBox.scrollIntoView({ behavior: "smooth", block: "center" }); }, 60);
      }
    }

    function validate() {
      var s = D.steps[step];
      var bad = null;
      s.qs.forEach(function (q) {
        if (!q.required) return;
        if (answered(q)) return;
        var node = form.querySelector('[data-q="' + q.id + '"]');
        if (node) {
          node.classList.add("q--err");
          if (!node.querySelector(".q__err")) {
            var msg = document.createElement("p");
            msg.className = "q__err";
            msg.textContent = T("required");
            node.appendChild(msg);
          }
          if (!bad) bad = node;
        }
      });
      if (bad) {
        bad.scrollIntoView({ behavior: "smooth", block: "center" });
        var f = bad.querySelector("input,textarea");
        if (f) try { f.focus({ preventScroll: true }); } catch (e) {}
        return false;
      }
      return true;
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var body = compose();
        var done = function () { copyBtn.textContent = T("copied"); setTimeout(function () { copyBtn.textContent = T("copy"); }, 2200); };
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(body).then(done, done);
          else {
            var ta = document.createElement("textarea");
            ta.value = body; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
            document.body.appendChild(ta); ta.select();
            try { document.execCommand("copy"); } catch (e) {}
            document.body.removeChild(ta); done();
          }
        } catch (e) { done(); }
      });
    }

    if (shareAllBtn) {
      shareAllBtn.addEventListener("click", function () {
        var files = allFiles().concat(sheetPngs.map(function (x) { return x.file; }));
        var ok = false;
        if (files.length && navigator.canShare) {
          try { ok = navigator.canShare({ files: files }); } catch (e) { ok = false; }
        }
        if (ok) {
          try { navigator.share({ files: files, text: T("waHeader") }).then(function () {}, function () {}); return; } catch (e) {}
        }
        if (sheetNoteEl) sheetNoteEl.textContent = T("shareBlocked");
      });
    }
    if (pngBtn) {
      pngBtn.addEventListener("click", function () {
        if (sheetPngs.length) { downloadAll(); return; }
        pngBtn.disabled = true;
        makePngs().then(function (list) {
          sheetPngs = list;
          pngBtn.disabled = false;
          if (list.length) downloadAll();
          else if (sheetNoteEl) sheetNoteEl.textContent = T("pngFail");
        });
      });
    }
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        if (!sheetHost || !sheetHost.querySelector(".sheet__page")) buildSheet();
        if (sheetBoxEl) sheetBoxEl.open = true;
        window.print();
      });
    }

    nextBtn.addEventListener("click", function () {
      if (!validate()) return;
      if (step === D.steps.length - 1) { submit(); return; }
      step += 1;
      renderStep();
      box.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    prevBtn.addEventListener("click", function () {
      if (step === 0) return;
      step -= 1;
      renderStep();
      box.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    var priv = el("[data-assess-privacy]", box);
    if (priv) priv.textContent = T("privacy");
    renderStep();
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
    initAssessment();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
