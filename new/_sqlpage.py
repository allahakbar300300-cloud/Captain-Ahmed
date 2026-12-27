#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يولّد demo/sql/index.html من demo/sql/ay-portal.sql.

الصفحة دي بتعرض السكربت كله في مربع واحد، وفوقه زرار واحد بينسخه كله.
شغّله تاني بعد أي تعديل على الـSQL:  python3 _sqlpage.py
"""
import html
import pathlib
import sys

here = pathlib.Path(__file__).resolve().parent
# python3 _sqlpage.py [source.sql] [output.html] [عنوان] [وصف]
sql_path = here / (sys.argv[1] if len(sys.argv) > 1 else "demo/sql/ay-portal.sql")
out_path = here / (sys.argv[2] if len(sys.argv) > 2 else "demo/sql/index.html")
TITLE = sys.argv[3] if len(sys.argv) > 3 else "سكربت قاعدة البيانات"
INTRO = sys.argv[4] if len(sys.argv) > 4 else "السكربت ده بيعمل جداول الحسابات والصلاحيات ومخزن الصور. بيتشغّل مرة واحدة بس، وتقدر تشغّله تاني من غير أي ضرر."

sql = sql_path.read_text(encoding="utf-8")

page = """<!doctype html>
<html lang="ar" dir="rtl" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AY Nutrition — سكربت قاعدة البيانات</title>
<meta name="robots" content="noindex">
<link rel="icon" href="../../assets/logo.png" type="image/png">
<link rel="stylesheet" href="../../assets/style.css">
<style>
  body { background: var(--bg); color: var(--ink); }
  .sqlwrap { max-width: 820px; margin: 0 auto; padding: 18px 16px 40px; }
  .sqlhead { display: flex; align-items: center; gap: 10px; margin: 6px 0 18px; }
  .sqlhead img { width: 38px; height: 38px; object-fit: contain; }
  .sqlhead b { font-size: 1.05rem; }
  .sqlwrap h1 { font-size: 1.35rem; margin: 0 0 8px; line-height: 1.5; }
  .sqlwrap p { line-height: 1.9; margin: 0 0 12px; }
  .muted { color: var(--muted); }
  .small { font-size: .86rem; }
  .copybar { position: sticky; top: 0; z-index: 5; padding: 10px 0; background: var(--bg); }
  .copybar .btn { width: 100%; }
  #copy { font-size: 1.05rem; padding: 16px 18px; }
  #copymsg { margin: 8px 0 0; min-height: 1.4em; font-size: .9rem; }
  #copymsg.ok { color: var(--green); }
  #copymsg.bad { color: #d9534f; }
  textarea#sql {
    width: 100%; height: 56vh; min-height: 320px; box-sizing: border-box; display: block;
    direction: ltr; text-align: left; unicode-bidi: plaintext;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 12.5px; line-height: 1.65; white-space: pre; overflow: auto;
    padding: 14px; border: 1px solid var(--line); border-radius: 12px;
    background: #fff; color: #1c1c1c; resize: vertical;
  }
  [data-theme="dark"] textarea#sql { background: #111; color: #e8e8e8; border-color: #333; }
  .steps { margin: 0 0 16px; padding: 0 18px 0 0; line-height: 2; }
  .steps li { margin: 0 0 2px; }
  a.dl { color: var(--green); font-weight: 700; text-decoration: none; }
</style>
</head>
<body>
<div class="sqlwrap">
  <div class="sqlhead">
    <img src="../../assets/logo.png" alt="">
    <b>AY Nutrition</b>
  </div>

  <h1>@@TITLE@@</h1>
  <p>@@INTRO@@</p>

  <div class="copybar">
    <button class="btn" id="copy" type="button">انسخ السكربت كله</button>
  </div>
  <p id="copymsg" role="status"></p>

  <ol class="steps small muted">
    <li>اضغط الزرار اللي فوق — بيتنسخ السكربت كله مرة واحدة.</li>
    <li>افتح Supabase، ومن القايمة اختار SQL Editor، وبعدين New query.</li>
    <li>اضغط جوه المربع الكبير والصق (Paste)، وبعدين اضغط Run.</li>
    <li>هتلاقي تحت نتيجة صغيرة فيها ٤ سطور — اتأكد إن photo bucket مكتوب قدامها private.</li>
  </ol>

  <textarea id="sql" readonly spellcheck="false" aria-label="SQL">@@SQL@@</textarea>

  <p class="small muted">لو زرار النسخ مشتغلش عندك: اضغط جوه المربع، اختار الكل (Select all)، وبعدين نسخ (Copy).</p>
  <p class="small muted">الملف الخام موجود هنا لو احتجته: <a class="dl" href="@@RAW@@">@@RAW@@</a></p>
</div>

<script>
(function () {
  "use strict";
  var box = document.getElementById("sql");
  var btn = document.getElementById("copy");
  var msg = document.getElementById("copymsg");
  function say(t, ok) { msg.textContent = t; msg.className = ok ? "ok" : "bad"; }

  function legacyCopy() {
    box.removeAttribute("readonly");
    box.focus();
    box.select();
    box.setSelectionRange(0, box.value.length);
    var done = false;
    try { done = document.execCommand("copy"); } catch (e) { done = false; }
    box.setAttribute("readonly", "readonly");
    box.blur();
    return done;
  }

  function done(ok) {
    if (ok) say("اتنسخ كله ✓ — افتح SQL Editor والصقه واضغط Run.", true);
    else say("مقدرتش أنسخ تلقائي. اضغط جوه المربع واختار الكل ثم نسخ.", false);
  }

  btn.addEventListener("click", function () {
    var text = box.value;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacyCopy()); });
    } else {
      done(legacyCopy());
    }
  });
})();
</script>
</body>
</html>
""".replace("@@SQL@@", html.escape(sql)).replace("@@TITLE@@", html.escape(TITLE)).replace("@@INTRO@@", html.escape(INTRO)).replace("@@RAW@@", sql_path.name)

out_path.write_text(page, encoding="utf-8")
print("wrote", out_path, len(page), "bytes")
