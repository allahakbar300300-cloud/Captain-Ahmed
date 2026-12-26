/* app.js — بيقرا content.js ويرسمه على الصفحات. مش محتاج تعدل فيه حاجة. */
(function () {
  var C = window.CONTENT || {};
  var ICONS = {check:"M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z",
    wa:"M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2z",
    flame:"M13 2s1 4-2 6.5S7 13 7 15.5A5 5 0 0 0 12 21a5 5 0 0 0 5-5.5c0-3-2-4.5-3-6.5-1 1.5-2 2-2 2s2-4-1-9z",
    book:"M4 4h7v16H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm9 0h7a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-7V4z",
    people:"M16 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-8 0a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-2.7 0-8 1.3-8 4v3h16v-3c0-2.7-5.3-4-8-4z",
    bowl:"M4 11h16a8 8 0 0 1-8 8 8 8 0 0 1-8-8zm8-8a5 5 0 0 1 5 5h-2a3 3 0 0 0-3-3V3z",
    scale:"M12 2a3 3 0 0 1 1 5.8V9h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h6V7.8A3 3 0 0 1 12 2z",
    clock:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v5.4l4 2.3-1 1.7-5-2.9V7h2z",
    list:"M3 5h18v2H3V5zm0 6h18v2H3v-2zm0 6h12v2H3v-2z",
    leaf:"M20 3C10 3 4 8 4 15c0 2 .6 4 1.6 5.4L8 18c-1-1.3-1.5-2.7-1.5-4C6.5 9.4 11 6 18 5.2 16 9 13 12 9 14l1.6 1.6C16 12.6 19 8.6 20 3z",
    move:"M12 2 8 6h3v5H6V8l-4 4 4 4v-3h5v5H8l4 4 4-4h-3v-5h5v3l4-4-4-4v3h-5V6h3l-4-4z",
    body:"M12 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm-1 7h2l5 4-1.4 1.5L13 12v4l3 6h-2.2L11 17l-2.8 5H6l3-6v-4l-3.6 2.5L4 13l5-4z",
    star:"M12 2l2.2 6.3L21 10l-5.4 3.6L17 21l-5-3.6L7 21l1.4-7.4L3 10l7.8-1.7L12 2z"};
  function iconSvg(n){ return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(ICONS[n]||ICONS.check)+'"/></svg>'; }
  function get(path, root) {
    if (path == null) return undefined;
    var parts = String(path).split('.');
    if (root && typeof root === 'object' && !Array.isArray(root) && parts[0] in root) {
      return dig(root, parts);
    }
    var v = dig(C, parts);
    return v === undefined && root ? dig(root, parts) : v;
  }
  function dig(o, parts) {
    for (var i = 0; i < parts.length; i++) {
      if (o == null) return undefined;
      o = o[parts[i]];
    }
    return o;
  }
  function txt(v) { return v == null ? '' : String(v); }

  function waLink(number, msg) {
    return 'https://wa.me/' + String(number).replace(/[^0-9]/g, '') + '?text=' + encodeURIComponent(msg || '');
  }

  /* ---------- رسالة الطلب ----------
     بتتبني من بيانات الباقة أو الكورس نفسها (content.js)، مش مكتوبة بإيد حد.
     تعدّل السعر أو المميزات في content.js، الرسالة تتعدل معاها. */
  function lineOf(k, v) { return v ? txt(k) + ' ' + txt(v) : ''; }
  function money(v) { return v ? txt(v) + ' ' + txt(get('plans.currency')) : ''; }
  function bullets(arr, field) {
    if (!Array.isArray(arr)) return [];
    return arr.map(function (x) {
      var v = field ? (x && typeof x === 'object' ? x[field] : '') : x;
      return txt(v);
    }).filter(function (v) { return v; }).map(function (v) { return '\u2022 ' + v; });
  }
  function orderMsg(item, L, isCourse) {
    if (!item) return '';
    L = L || {};
    var out = [txt(item.wa) || txt(L.head)];
    [lineOf(L.name, item.name),
     lineOf(L.price, money(item.price)),
     lineOf(L.dur, item.per || item.dur),
     isCourse ? lineOf(L.level, item.level) : ''
    ].forEach(function (l) { if (l) out.push(l); });
    var feats = isCourse ? bullets(item.learn, 'title') : bullets(item.features);
    if (feats.length) {
      out.push('');
      if (L.feats) out.push(txt(L.feats));
      out = out.concat(feats);
    }
    if (L.from) { out.push(''); out.push(txt(L.from)); }
    return out.join('\n');
  }
  function orderLink(item, isCourse) {
    var body = orderMsg(item, isCourse ? get('courses.msg') : get('plans.msg'), isCourse);
    var num = txt(get('site.whatsapp'));
    return { body: body, href: (num && body) ? waLink(num, body) : '' };
  }

  /* ---------- render ---------- */
  function render(scope, root) {
    scope.querySelectorAll('[data-list]').forEach(function (box) {
      if (box.__done) return;
      box.__done = 1;
      var arr = get(box.getAttribute('data-list'), root);
      if (!Array.isArray(arr)) arr = [];
      var only = box.getAttribute('data-only');
      var tpl = document.getElementById(box.getAttribute('data-tpl') || '');
      if (!tpl) { var t = box.querySelector('template'); if (t) tpl = t; }
      if (!tpl) return;
      box.innerHTML = '';
      var items = arr;
      if (only != null) items = [arr[parseInt(only, 10)]];
      else if (box.getAttribute('data-limit')) items = arr.slice(0, parseInt(box.getAttribute('data-limit'), 10));
      items.forEach(function (item, idx) {
        if (item == null) return;
        var wrap = document.createElement('div');
        wrap.appendChild(tpl.content.cloneNode(true));
        if (typeof item === 'string' || typeof item === 'number') {
          var tgt = wrap.querySelector('[data-c="."]') || wrap.firstElementChild;
          if (tgt) { tgt.textContent = item; tgt.__done = 1; }
        } else {
          render(wrap, item);
        }
        wrap.querySelectorAll('[data-idx]').forEach(function (e) { e.textContent = String(idx + 1); e.__done = 1; });
        while (wrap.firstChild) box.appendChild(wrap.firstChild);
      });
    });

    scope.querySelectorAll('[data-c],[data-href],[data-src],[data-wa],[data-wa-plan],[data-wa-course],[data-social],[data-email],[data-app],[data-ico],[data-img],[data-ph],[data-cls]').forEach(function (el) {
      if (el.__done) return;
      el.__done = 1;
      var c = el.getAttribute('data-c');
      if (c) el.textContent = txt(get(c, root));
      var h = el.getAttribute('data-href');
      if (h) el.setAttribute('href', txt(get(h, root)));
      var s = el.getAttribute('data-src');
      if (s) el.setAttribute('src', txt(get(s, root)));
      if (el.hasAttribute('data-social')) {
        var u = txt(get('social.' + el.getAttribute('data-social')));
        if (!u) { el.hidden = true; } else { el.setAttribute('href', u); }
      }
      if (el.hasAttribute('data-email')) {
        var m = txt(get('site.email'));
        el.textContent = m;
        el.setAttribute('href', 'mailto:' + m);
        if (!m) el.hidden = true;
      }
      if (el.hasAttribute('data-app')) el.setAttribute('href', txt(get('site.appUrl')) || '#');
      var planRef = el.getAttribute('data-wa-plan');
      var courseRef = el.getAttribute('data-wa-course');
      if (planRef != null || courseRef != null) {
        var isCourse = courseRef != null;
        var ref = isCourse ? courseRef : planRef;
        var item = (ref === '.' || ref === '') ? root : get(ref, root);
        var link = orderLink(item, isCourse);
        el.setAttribute('href', link.href || '#');
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener');
        if (!link.href) {
          el.addEventListener('click', function (e) {
            e.preventDefault();
            toast(link.body ? 'ضيف رقم الواتساب في ملف content.js في خانة site.whatsapp' : 'مفيش بيانات للباقة دي في ملف content.js');
          });
        }
      } else if (el.hasAttribute('data-wa')) {
        var msg = el.getAttribute('data-msg');
        msg = msg ? get(msg, root) : get('wa.general');
        var num = txt(get('site.whatsapp'));
        el.setAttribute('href', num ? waLink(num, msg) : '#');
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener');
        if (!num) {
          el.addEventListener('click', function (e) {
            e.preventDefault();
            toast('ضيف رقم الواتساب في ملف content.js في خانة site.whatsapp');
          });
        }
      }
      if (el.hasAttribute('data-ico')) el.innerHTML = iconSvg(get(el.getAttribute('data-ico'), root));
      if (el.hasAttribute('data-img')) {
        var im = txt(get(el.getAttribute('data-img'), root));
        if (im) { el.style.backgroundImage = 'url(' + im + ')'; el.classList.add('ph--img'); }
      }
      if (el.hasAttribute('data-ph')) el.setAttribute('placeholder', txt(get(el.getAttribute('data-ph'), root)));
      if (el.hasAttribute('data-cls')) {
        var cond = el.getAttribute('data-cls-if');
        if (!cond || get(cond, root)) el.getAttribute('data-cls').split(' ').forEach(function (c) { el.classList.add(c); });
      }
      if (el.hasAttribute('data-hide-empty')) {
        var val = el.textContent.trim();
        if (!val) el.hidden = true;
      }
    });
  }

  /* معرض بيقرا الصور من فولدر: results/1.jpg أو certs/1.jpg ... لحد 6 */
  function mountGallery(box) {
    var dirName = box.getAttribute('data-gallery');
    var dir = dirName + '/';
    var max = parseInt(box.getAttribute('data-gallery-max') || '6', 10);
    var exts = ['jpg', 'jpeg', 'png', 'webp'];
    var found = [];

    function load(src) {
      return new Promise(function (resolve) {
        var im = new Image();
        im.onload = function () { resolve(src); };
        im.onerror = function () { resolve(null); };
        im.src = src;
      });
    }

    /* اسم ممكن يكون فيه امتداد، وممكن من غيره */
    function probeName(name) {
      if (/\.(jpe?g|png|webp)$/i.test(name)) return load(dir + name);
      var k = 0;
      function next() {
        if (k >= exts.length) return Promise.resolve(null);
        return load(dir + name + '.' + exts[k++]).then(function (s) { return s || next(); });
      }
      return next();
    }

    /* list.txt: كل سطر اسم صورة، والترتيب هو ترتيب العرض */
    function readList() {
      if (!window.fetch) return Promise.resolve([]);
      return fetch(dir + 'list.txt', { cache: 'no-store' }).then(function (r) {
        if (!r.ok) return '';
        return r.text();
      }).then(function (t) {
        return String(t).split(/\r?\n/).map(function (line) { return line.trim(); })
          .filter(function (line) { return line && line.charAt(0) !== '#'; });
      }).catch(function () { return []; });
    }

    function numericNames() {
      var out = [];
      for (var i = 1; i <= max; i++) out.push(String(i));
      return out;
    }

    function run(names) {
      return names.reduce(function (p, name) {
        return p.then(function () {
          return probeName(name).then(function (src) { if (src) found.push(src); });
        });
      }, Promise.resolve());
    }

    function render() {
      if (!found.length) {
        var sec = box.closest('[data-gallery-section]') || box;
        sec.hidden = true;
        return;
      }
      box.innerHTML = '';
      var certs = dirName === 'certs';
      found.forEach(function (src) {
        var item = document.createElement('div');
        item.className = certs ? 'cert-item' : 'gal__item';
        var img = document.createElement('img');
        img.className = 'gal__img';
        img.src = src;
        img.loading = 'lazy';
        img.alt = '';
        item.appendChild(img);
        box.appendChild(item);
      });
    }

    readList().then(function (list) {
      return run(list.length ? list : numericNames());
    }).then(render).catch(function () {
      found = [];
      render();
    });
  }

  function toast(text) {
    var d = document.querySelector('.toast');
    if (!d) { d = document.createElement('div'); d.className = 'toast'; document.body.appendChild(d); }
    d.textContent = text;
    d.classList.add('toast--on');
    clearTimeout(d.__t);
    d.__t = setTimeout(function () { d.classList.remove('toast--on'); }, 4200);
  }
  window.__toast = toast;

  document.addEventListener('DOMContentLoaded', function () {
    /* روابط عامة */
    document.querySelectorAll('[data-brand]').forEach(function (e) { e.textContent = txt(get('site.brand')); });
    document.querySelectorAll('[data-tagline]').forEach(function (e) { e.textContent = txt(get('site.tagline')); });
    document.querySelectorAll('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });
    document.title = (document.body.getAttribute('data-title') || document.title).replace('{brand}', txt(get('site.brand')));

    var ci = parseInt(new URLSearchParams(location.search).get('c') || '1', 10);
    if (Array.isArray(get('courses.items'))) C.courses.current = C.courses.items[ci - 1] || C.courses.items[0];
    render(document, null);

    /* معاينة الرسالة اللي هتتبعت على واتساب */
    document.querySelectorAll('[data-wa-prev]').forEach(function (box) {
      var ref = box.getAttribute('data-wa-prev');
      var isCourse = String(ref).indexOf('courses.') === 0;
      var item = get(ref, null);
      var out = box.querySelector('[data-wa-prev-text]');
      var body = orderMsg(item, isCourse ? get('courses.msg') : get('plans.msg'), isCourse);
      if (!out || !body) { box.hidden = true; return; }
      out.textContent = body;
    });

    document.querySelectorAll('[data-gallery]').forEach(mountGallery);
    document.querySelectorAll('[data-hide-if-empty]').forEach(function (sec) {
      var v = get(sec.getAttribute('data-hide-if-empty'));
      if (!Array.isArray(v) || !v.length) { var s = sec.closest('section') || sec; s.hidden = true; }
    });

    /* وضع المراجعة */
    if (get('site.draft') !== true) {
      document.querySelectorAll('.draft-only').forEach(function (e) { e.hidden = true; });
    }

    /* قائمة الموبايل */
    var burger = document.querySelector('.burger');
    var mnav = document.getElementById('mobileNav');
    if (burger && mnav) {
      burger.addEventListener('click', function () {
        var on = mnav.classList.toggle('open');
        burger.setAttribute('aria-expanded', on ? 'true' : 'false');
      });
      mnav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mnav.classList.remove('open');
          burger.setAttribute('aria-expanded', 'false');
        });
      });
    }

    /* الأكورديون */
    document.querySelectorAll('.acc__head').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var acc = btn.closest('.acc');
        acc.classList.toggle('acc--open');
        btn.setAttribute('aria-expanded', acc.classList.contains('acc--open'));
      });
    });

    /* معرض الصور */
    document.querySelectorAll('.gal').forEach(function (gal) {
      var track = gal.querySelector('.gal__track');
      gal.querySelectorAll('[data-dir]').forEach(function (b) {
        b.addEventListener('click', function () {
          var step = Math.max(240, track.clientWidth * 0.8);
          track.scrollBy({ left: (b.getAttribute('data-dir') === 'next' ? -step : step), behavior: 'smooth' });
        });
      });
    });

    /* اختيار الباقة */
    var ch = document.getElementById('chooser');
    if (ch) {
      ch.addEventListener('change', function () {
        var picks = ['q1', 'q2', 'q3'].map(function (n) {
          var r = ch.querySelector('input[name="' + n + '"]:checked');
          return r ? parseInt(r.value, 10) : -1;
        });
        var out = document.getElementById('chooserResult');
        if (!out) return;
        if (picks.indexOf(-1) > -1) { out.innerHTML = ''; return; }
        var score = picks[0] + picks[1] + picks[2];
        var key = score <= 2 ? 'p1' : (score <= 4 ? 'p2' : 'p3');
        var text = get('plans.chooser.res.' + key);
        out.innerHTML = '';
        var h = document.createElement('p');
        h.className = 'chooser__pick';
        h.textContent = get('plans.chooser.resTitle') + ' ' + text;
        var note = document.createElement('p');
        note.className = 'small muted';
        note.textContent = get('plans.chooser.resNote');
        var a = document.createElement('a');
        a.className = 'btn';
        a.setAttribute('data-wa-plan', 'plans.items.' + (key === 'p1' ? 0 : key === 'p2' ? 1 : 2));
        a.textContent = get('plans.chooser.resCta');
        out.appendChild(h); out.appendChild(note); out.appendChild(a);
        render(out, null);
      });
    }

    /* فورم التواصل */
    var f = document.getElementById('waForm');
    if (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var n = (document.getElementById('f-name') || {}).value || '';
        var g = (document.getElementById('f-goal') || {}).value || '';
        var m = (document.getElementById('f-msg') || {}).value || '';
        var body = get('wa.ask') + '\n' + get('contact.fName') + ': ' + n + '\n' + get('contact.fGoal') + ': ' + g + '\n' + m;
        var num = txt(get('site.whatsapp'));
        if (!num) { toast('ضيف رقم الواتساب في ملف content.js'); return; }
        window.open(waLink(num, body), '_blank', 'noopener');
      });
    }

    /* ظهر تدريجي */
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px' });
      document.querySelectorAll('.rv').forEach(function (e) { io.observe(e); });
    } else {
      document.querySelectorAll('.rv').forEach(function (e) { e.classList.add('in'); });
    }

    /* الشريط اللاصق */
    var sticky = document.querySelector('.sticky-cta');
    if (sticky) {
      var onScroll = function () {
        var on = window.scrollY > 420;
        sticky.classList.toggle('on', on);
        document.body.classList.toggle('has-sticky', on);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  });
})();
