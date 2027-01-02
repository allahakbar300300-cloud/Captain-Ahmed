/* AY Nutrition — شاشات النموذج التجريبي. البيانات كلها من window.AYData (demo/data.js). */
(function () {
  "use strict";
  var LANG = "ar";
  try {
    var savedLang = localStorage.getItem("ay-lang");
    if (savedLang === "en" || savedLang === "ar") LANG = savedLang;
    else LANG = ((navigator.language || "ar") + "").toLowerCase().indexOf("ar") === 0 ? "ar" : "en";
  } catch (e) {}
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
      "log.savedEdit": "اتعدل سجل النهاردة ✓",
      "log.note": "ملاحظة (اختياري)",
      "log.notePh": "مثال: نمت متأخر، أو الجو كان حر",
      "log.editBtn": "احفظ التعديل",
      "log.saveBtn": "احفظ سجل النهاردة",
      "today.title": "سجل النهاردة",
      "today.edit": "تعديل سجل النهاردة",
      "trend.water": "الماء آخر ٧ أيام",
      "trend.sleep": "النوم آخر ٧ أيام",
      "photos.strip": "شريط التطور",
      "photos.stripHint": "صورك بالترتيب بالتاريخ. دوس على صورة عشان تقارنها بتانية.",
      "photos.compareHint": "دوس على صورة تانية عشان تتحط جنبها",
      "photos.unitMl": "مل",
      "photos.unitL": "لتر",
      "photos.unitCup": "كوب",
      "water.cupEq": "(250 مل)",
      "photos.unitG": "جرام",
      "water.now": "الماء",
      "water.pick": "اختار الوحدة",
      "water.errInvalid": "اكتب رقم صح",
      "water.errRange": "الرقم ده بره المدى المسموح — من {min} لـ {max} {unit}",
      "water.errStep": "الرقم ده مش من مضاعفات {step} — أقرب رقم ينفع {nearest} {unit}",
      "water.warnBig": "خد بالك: الكمية كبيرة أوي في يوم واحد، وشرب مية زيادة عن اللزوم ممكن يضر",
      "photos.compare": "المقارنة",
      "photos.first": "أول صورة",
      "photos.last": "آخر صورة",
      "photos.leadLive": "صورك عبر الأسابيع، بالأيام. تحت كل صورة تاريخها.",
      "days.title": "الأيام اللي سجلتها",
      "days.back": "رجوع",
      "days.photos": "صور اليوم",
      "days.addPhoto": "أضف صورة لليوم",
      "days.empty": "لسه مفيش أيام مسجلة.",
      "day.saved": "اتحفظ اليوم ده ✓",
      "photos.delete": "امسح الصورة",
      "photos.confirm": "متأكد؟ المسح مش بيرجع.",
      "client.editTitle": "بيانات العميل",
      "client.name": "الاسم",
      "client.age": "السن",
      "client.height": "الطول (سم)",
      "client.phone": "الموبايل",
      "client.email": "الإيميل",
      "client.assessShort": "التقييم",
      "day.edit": "تعديل بيانات اليوم",
      "pg.short": "بروجريس",
      "pg.weight": "الوزن",
      "pg.waist": "الوسط",
      "pg.waterToday": "مايه النهاردة",
      "pg.sleepToday": "نوم النهاردة",
      "pg.calToday": "كالوري النهاردة",
      "pg.measTitle": "مقاسات الجسم",
      "pg.chest": "الصدر (سم)",
      "pg.hips": "الأرداف (سم)",
      "pg.arms": "الذراع (سم)",
      "pg.thighs": "الفخذ (سم)",
      "pg.fat": "نسبة الدهون",
      "pg.bmi": "BMI",
      "pg.editMeas": "عدّل المقاسات",
      "pg.calTitle": "الكالوري والماكروز",
      "pg.protein": "بروتين",
      "pg.carbs": "كارب",
      "pg.fats": "دهون",
      "pg.calories": "كالوري",
      "pg.addIntake": "سجّل أكل النهاردة",
      "pg.goals": "الأهداف",
      "pg.calGoal": "هدف الكالوري",
      "pg.proteinGoal": "هدف البروتين (جرام)",
      "pg.carbsGoal": "هدف الكارب (جرام)",
      "pg.fatsGoal": "هدف الدهون (جرام)",
      "pg.waterGoal": "هدف المايه",
      "pg.sleepGoal": "هدف النوم (ساعات)",
      "pg.waterTitle": "المايه",
      "pg.sleepTitle": "النوم",
      "pg.insights": "ملاحظات",
      "pg.weightChart": "تاريخ الوزن",
      "pg.save": "احفظ",
      "pg.saved": "اتحفظ.",
      "pg.setupLead": "شغّل صفحة الإعداد مرة واحدة عشان بيانات البروجريس تتحفظ على السيرفر لكل عميل.",
      "pg.setupBtn": "افتح صفحة الإعداد",
      "pg.bmiLow": "ناقص",
      "pg.bmiOk": "طبيعي",
      "pg.bmiHigh": "زيادة",
      "pg.bmiObese": "سمنة",
      "pg.waterLeft": "فاضل {x} على هدف المايه.",
      "pg.waterDone": "وصلت لهدف المايه.",
      "pg.sleepLeft": "ناقص {x} ساعة نوم على الهدف.",
      "pg.sleepDone": "وصلت لهدف النوم.",
      "pg.calLeft": "فاضل {x} كالوري في هدف النهاردة.",
      "pg.calDone": "وصلت لهدف الكالوري النهاردة.",
      "pg.calNoGoal": "لسه محددناش هدف الكالوري — حدده من التفاصيل.",
      "pg.noWeight": "لسه مفيش وزن مسجل.",
      "pg.tagline": "كُل صح · عيش أحسن",
      "pg.script": "صحتك.\nتقدمك.\nرحلتك.",
      "pg.sideMeta": "عميل · متابعة كاملة",
      "pg.menuOverview": "نظرة عامة",
      "pg.menuNutrition": "التغذية",
      "pg.menuMeas": "المقاسات",
      "pg.menuProgress": "البروجريس",
      "pg.menuGoals": "الأهداف",
      "pg.menuSettings": "الإعدادات",
      "pg.hello": "صباح الخير،",
      "pg.helloSub": "خلّي كل يوم خطوة ناحية هدفك",
      "pg.hint": "دوس على أي رقم تعدله في مكانه",
      "pg.onTarget": "على الهدف",
      "pg.ofGoal": "من الهدف",
      "pg.streak": "{x} يوم متواصل",
      "pg.goalPill": "هدفك {x}",
      "pg.noRange": "مفيش تسجيلات",
      "pg.lastMeasure": "آخر قياس مسجل",
      "pg.noMeasure": "لسه مفيش قياس",
      "pg.kcal": "كالوري",
      "pg.height": "الطول",
      "pg.chestShort": "الصدر",
      "pg.hipsShort": "الأرداف",
      "pg.armsShort": "الذراع",
      "pg.thighsShort": "الفخذ",
      "pg.addWeight": "+ سجّل وزنك",
      "pg.photoTitle": "عادات صغيرة كل يوم بتعمل فرق كبير",
      "pg.photoSub": "نازل {x} من أول الرحلة · كمّل بنفس الروتين",
      "pg.photoSubNone": "كمّل بنفس الروتين وكل يوم بيفرق",
      "pg.keepGoing": "كمّل كده وكمّل نفس الروتين",
      "pg.keepGoingBtn": "يلا نكمل",
      "period.week": "أسبوع",
      "period.month": "شهر",
      "period.year": "سنة",
      "period.custom": "مخصص",
      "period.from": "من",
      "period.to": "إلى",
      "period.empty": "مفيش تسجيلات في الفترة دي.",
      "period.weight": "الوزن",
      "period.waterShort": "الماء",
      "period.sleepShort": "النوم",
      "client.save": "احفظ البيانات",
      "client.saved": "اتحفظت ✓",
      "client.dangerTitle": "حذف العميل",
      "client.dangerLead": "ده بيمسح العميل وكل اللي ليه على الموقع: السجلات، الصور، والتقييم. مش بيرجع تاني. حساب الدخول بتاعه في Supabase بيفضل موجود ومش بيتشال من هنا.",
      "client.deleteStart": "امسح العميل",
      "client.deleteAsk": "متأكد؟ ده بيمسح العميل وكل اللي ليه على الموقع: السجلات والصور والتقييم. مش بيرجع تاني.",
      "client.typeName": "اكتب اسم العميل بالظبط عشان تتأكد",
      "client.deleteGo": "امسح نهائيًا",
      "client.deleted": "اتمسح:",
      "client.deleteNo": "الاسم مش مطابق — لسه ممسحش حاجة.",
      "client.deleteDone": "اتمسح العميل. لسه حساب الدخول بتاعه موجود في Supabase.",
      "client.deletedLine": "اتمسح العميل: {photos} صورة و{checkins} سجل. حساب الدخول بتاعه لسه موجود في Supabase ومش بيتشال من هنا.",
      "photos.h1": "صور التقدم",
      "photos.lead": "صور توضيحية للنموذج، مش صور عميل حقيقي.",
      "plan.h1": "خطتك",
      "plan.kicker": "البرنامج الحالي",
      "plan.note": "ده شكل عرض الخطة جوه حساب العميل.",
      "plan.meals": "الأكل النهارده",
      "coach.h1": "لوحة المدرب",
      "dk.title": "العملاء",
      "dk.wait": "في انتظار الموافقة",
      "dk.invites": "دعوات مفتوحة",
      "dk.ledger": "سجل العملاء",
      "dk.colWho": "العميل",
      "dk.colWhen": "آخر تسجيل",
      "dk.colActs": "أدوات",
      "dk.today": "النهاردة",
      "dk.yesterday": "امبارح",
      "dk.daysAgo": "من {n} أيام",
      "dk.totalLine": "{n} حساب على المنصة",
      "dk.todayLine": "{p}% من العملاء سجّلوا",
      "dk.waitLine": "محتاجين قرارك",
      "dk.waitLineOk": "كله متفق عليه",
      "dk.invLine": "{n} دعوة شغالة",
      "dk.invLineNone": "لسه مفيش دعوات",
      "dk.subLine": "{a} عميل على حساباتهم · {b} سجّلوا النهاردة · {c} مستنيين موافقتك",
      "dk.shown": "بتشوف {n} من {m}",
      "dk.subsPill": "{n} تقييمات",
      "dk.chip": "{n} جديد",
      "dk.empty": "لسه مفيش حاجة هنا.",
      "dk.noteTitle": "رسالة واحدة في اليوم بتفرق أكتر من أي خطة.",
      "dk.noteSub": "{n} عملاء ماجاش من 5 أيام. ابعت لللي محتاج متابعة.",
      "coach.total": "إجمالي العملاء",
      "coach.today": "تسجيلات النهارده",
      "coach.list": "العملاء",
      "invite.h1": "تسجيل عميل جديد",
      "invite.lead": "اللينك ده من أحمد ياسر. اكتب رقم الموبايل اللي وصلك عليه، وبعدين إيميلك وكلمة سر.",
      "invite.phone": "رقم الموبايل",
      "invite.btn": "سجّل",
      "invite.nameFor": "الدعوة دي لـ",
      "invite.badPhone": "اللينك ده مش للرقم اللي كتبته. اتأكد من الرقم اللي وصلك عليه الدعوة، أو كلّم أحمد.",
      "invite.badLink": "اللينك ده مش صالح. اطلب من أحمد لينك جديد.",
      "invite.used": "اللينك ده اتستخدم خلاص. لو انت اللي سجلت، ادخل من صفحة الدخول.",
      "invite.expired": "اللينك ده انتهت صلاحيته. اطلب من أحمد لينك جديد.",
      "invite.needPhone": "اكتب رقم الموبايل اللي وصلك عليه اللينك.",
      "invite.done": "تم التسجيل. حسابك مستني موافقة أحمد ياسر.",
      "pending.h1": "لسه مستني موافقة المدرب",
      "pending.lead": "حسابك اتسجل تمام. أحمد ياسر هيراجعه ويوافق عليه، وبعدها هتلاقي بياناتك وخطتك هنا.",
      "coach.signin": "لوحة المدرب بتفتح بحساب المدرب بس. سجّل دخول الأول.",
      "coach.signinBtn": "دخول بحساب المدرب",
      "coach.invites": "دعوات العملاء",
      "coach.invitesHint": "اكتب اسم العميل ورقمه، وابعتله اللينك. اللينك بيشتغل مرة واحدة وبس على الرقم ده.",
      "coach.invName": "اسم العميل",
      "coach.invPhone": "رقم موبايله",
      "coach.invCreate": "اعمل لينك دعوة",
      "coach.invCopy": "انسخ اللينك",
      "coach.invCopied": "اتنسخ ✓",
      "coach.invRevoke": "الغي اللينك",
      "coach.invUnused": "متستخدمش",
      "coach.invUsed": "اتستخدم",
      "coach.invExpired": "انتهى",
      "coach.invRevoked": "ملغي",
      "coach.pending": "مستنيين موافقتك",
      "coach.search": "دوّر على عميل بالاسم",
      "coach.noMatch": "مفيش عميل بالاسم ده.",
      "coach.pendingBadge": "مستني موافقة",
      "coach.approvedNow": "اتوافق عليه ✓",
      "client.pendingTitle": "العميل ده مستني موافقتك",
      "client.pendingLead": "لسه مش قادر يدخل بياناته ولا يملا التقييم. وافق عليه عشان يبدأ.",
      "coach.noPending": "مفيش حد مستني.",
      "coach.approve": "وافق",
      "coach.reject": "ارفض",
      "coach.noInvites": "لسه مفيش دعوات.",
      "coach.subs": "التقييمات اللي وصلت من الموقع",
      "coach.subsHint": "كل تقييم بيوصل بإجاباته وصوره. دوس على أي واحد تشوفه كامل.",
      "sub.deleteAsk": "متأكد إنك عايز تمسح تقييم {name} خالص؟ ده بيمسح إجاباته وصوره.",
      "client.assessTitle": "تقييم العميل",
      "client.linkTitle": "لينك العميل",
      "client.linkHint": "ده اللينك اللي العميل بيدخل منه ويسجل بياناته. انسخه وابعتهوله على واتساب.",
      "client.linkCopy": "نسخ",
      "client.linkCopied": "اتنسخ",
      "client.linkEdit": "تعديل",
      "client.linkDel": "مسح",
      "client.linkNew": "اعمل لينك جديد",
      "client.linkReady": "جاهز، مستخدمش",
      "client.linkUsed": "اتستخدم خلاص ومش هيفتح تاني",
      "client.linkExpired": "انتهت صلاحيته",
      "client.linkOff": "موقوف",
      "client.linkUntil": "لحد {d}",
      "client.linkNone": "مفيش لينك للعميل ده لسه",
      "client.linkLoading": "بنقرا اللينك...",
      "client.linkEditHint": "غيّر الاسم أو الرقم اللي اللينك مقفول عليه، وبعدها احفظ.",
      "client.linkSaved": "اتحفظ.",
      "client.linkDeleted": "اللينك اتمسح.",
      "client.linkCreated": "اتعمل لينك جديد.",
      "client.linkDelAsk": "تمسح لينك العميل ده؟ اللي معاه اللينك مش هيعرف يسجل بيه.",
      "client.linkDelYes": "امسح اللينك",

      "sub.none": "العميل ده مابعتش تقييم لسه.",
      "sub.openOne": "افتح التقييم",
      "sub.deletedLine": "اتمسح التقييم: {photos} صورة معاه. مش هيرجع تاني.",
      "sub.photos": "صور التقييم",
      "sub.answers": "الإجابات",
      "sub.empty": "لسه مفيش تقييمات واصلة من الموقع.",
      "sub.noPhotos": "التقييم ده مفيش معاه صور.",
      "sub.photoMissing": "الصورة مش موجودة",
      "sub.open": "افتح بالحجم الكامل",
      "sub.slotEmpty": "لسه ماجاش",
      "sub.measures": "المقاسات",
      "sub.photosFor": "صور",
      "sub.result": "نتيجة التقييم",
      "coach.last": "آخر تسجيل",
      "coach.edit": "عدّل البيانات",
      "coach.delete": "امسح خالص",
      "coach.deleteAsk": "متأكد إنك عايز تمسح {name} خالص؟ ده بيمسح سجلاته وصوره.",
      "coach.deleteYes": "امسح خالص",
      "del.blocked": "قاعدة البيانات رفضت المسح، فمفيش حاجة اتشالت. شغّل صفحة صلاحيات المسح مرة واحدة وجرب تاني.",
      "coach.hide": "اخفي من القوايم",
      "coach.hideAsk": "تخفي {name} من القوايم؟ مش هيتمسح، وتقدر ترجعه من المخفي.",
      "coach.hidden": "المخفي",
      "coach.restore": "رجّع",
      "coach.hiddenEmpty": "مفيش حاجة مخفية.",
      "coach.backList": "رجوع للقايمة",
      "coach.hideInvite": "اخفي الدعوة",
      "del.fix": "افتح صفحة صلاحيات المسح",
      "del.blockedShort": "مفيش حاجة اتشالت — صلاحية المسح ناقصة.",
      "build": "نسخة الموقع",
      "coach.editShort": "عدّل",
      "cancel": "إلغاء",
      "client.date": "التاريخ",
      "client.waterMl": "الماء (مل)",
      "client.note": "ملاحظة",
      "client.entryEdit": "عدّل اليوم",
      "client.entrySaved": "اتحفظ ✓",
      "photos.zoomIn": "كبّر",
      "photos.zoomOut": "صغّر",
      "photos.close": "اقفل",
      "photos.open": "افتح الصورة كبيرة",
      "coach.invDel": "امسح",
      "coach.invEdit": "عدّل",
      "coach.invNameShort": "الاسم",
      "coach.invPhoneShort": "الرقم",
      "coach.tabClients": "العملاء",
      "coach.tabPending": "قايمة الانتظار",
      "coach.tabInvites": "الدعوات",
      "coach.searchPending": "دوّر في قايمة الانتظار بالاسم أو الرقم",
      "coach.searchInvites": "دوّر في الدعوات بالاسم أو الرقم",
      "coach.noMatchPending": "مفيش حد بالاسم ده في قايمة الانتظار.",
      "coach.noMatchInvite": "مفيش دعوة بالاسم ده.",
      "client.detailsTitle": "بيانات العميل",
      "client.entries": "كل اللي العميل سجله",
      "client.entriesHint": "كل يوم بسجله، دوس عليه تشوف تفاصيله.",
      "client.noEntries": "لسه مسجلش حاجة.",
      "client.addPhoto": "ضيف صورة للعميل",
      "client.photoAdded": "اتضافت الصورة ✓",
      "client.photoNo": "الصورة مطلعش تتحفظ — جرب تاني.",
      "pass.show": "إظهار كلمة السر",
      "pass.hide": "إخفاء كلمة السر",
      "assess.title": "التقييم بتاعك",
      "assess.lead": "ده أول حاجة محتاجها منك: الأسئلة كلها عن أكلك ونومك وتدريبك، وتقدر ترفع صورك معاها. أول ما تخلصها بتوصل لأحمد ياسر على طول.",
      "assess.btn": "افتح التقييم",
      "assess.done": "وصل التقييم ✓ — أحمد ياسر هيراجعه ويكتب لك البرنامج.",
      "assess.openAgain": "افتح التقييم تاني",
      "assess.pending": "التقييم هو أول خطوة قبل ما البرنامج يتكتب.",
      "coach.linked": "متوصل بحساب",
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
      "acct.in": "تسجيل الدخول",
      "acct.coach": "مدرب",
      "avatar.saving": "بنرفع الصورة…",
      "save.blocked": "البيانات ماتحفظتش:",
      "avatar.saved": "صورة العميل اتغيرت.",
      "avatar.failed": "الصورة ماترفعتش:",
      "acct.client": "عميل",
      "acct.out": "تسجيل الخروج",
      "acct.switch": "تبديل الحساب",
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
      "log.savedEdit": "Today’s entry updated ✓",
      "log.note": "Note (optional)",
      "log.notePh": "e.g. slept late, or a hot day",
      "log.editBtn": "Save changes",
      "log.saveBtn": "Save today’s entry",
      "today.title": "Today’s entry",
      "today.edit": "Edit today’s entry",
      "trend.water": "Water, last 7 days",
      "trend.sleep": "Sleep, last 7 days",
      "photos.strip": "Progress strip",
      "photos.stripHint": "Your photos in date order. Tap one to compare it with another.",
      "photos.compareHint": "Tap another photo to put it beside it",
      "photos.unitMl": "ml",
      "photos.unitL": "L",
      "photos.unitCup": "cup",
      "water.cupEq": "(250 ml)",
      "photos.unitG": "g",
      "water.now": "Water",
      "water.pick": "Choose the unit",
      "water.errInvalid": "Type a valid number",
      "water.errRange": "That is outside the allowed range — {min} to {max} {unit}",
      "water.errStep": "That is not a step of {step} — the nearest allowed value is {nearest} {unit}",
      "water.warnBig": "Careful: that is a very large amount for one day, and drinking far too much water can be harmful",
      "photos.compare": "Compare",
      "photos.first": "First photo",
      "photos.last": "Latest photo",
      "photos.leadLive": "Your photos over the weeks, by date. Each one is captioned with its day.",
      "days.title": "Days you logged",
      "days.back": "Back",
      "days.photos": "Photos from this day",
      "days.addPhoto": "Add a photo to this day",
      "days.empty": "No days logged yet.",
      "day.saved": "This day is saved ✓",
      "photos.delete": "Delete photo",
      "photos.confirm": "Sure? Deleting cannot be undone.",
      "client.editTitle": "Client details",
      "client.name": "Name",
      "client.age": "Age",
      "client.height": "Height (cm)",
      "client.phone": "Phone",
      "client.email": "Email",
      "client.assessShort": "Assessment",
      "day.edit": "Edit this day",
      "pg.short": "Progress",
      "pg.weight": "Weight",
      "pg.waist": "Waist",
      "pg.waterToday": "Water today",
      "pg.sleepToday": "Sleep today",
      "pg.calToday": "Calories today",
      "pg.measTitle": "Body measurements",
      "pg.chest": "Chest (cm)",
      "pg.hips": "Hips (cm)",
      "pg.arms": "Arms (cm)",
      "pg.thighs": "Thighs (cm)",
      "pg.fat": "Body fat",
      "pg.bmi": "BMI",
      "pg.editMeas": "Edit measurements",
      "pg.calTitle": "Calories and macros",
      "pg.protein": "Protein",
      "pg.carbs": "Carbs",
      "pg.fats": "Fats",
      "pg.calories": "Calories",
      "pg.addIntake": "Log today's intake",
      "pg.goals": "Goals",
      "pg.calGoal": "Calorie goal",
      "pg.proteinGoal": "Protein goal (g)",
      "pg.carbsGoal": "Carbs goal (g)",
      "pg.fatsGoal": "Fats goal (g)",
      "pg.waterGoal": "Water goal",
      "pg.sleepGoal": "Sleep goal (hours)",
      "pg.waterTitle": "Water",
      "pg.sleepTitle": "Sleep",
      "pg.insights": "Insights",
      "pg.weightChart": "Weight history",
      "pg.save": "Save",
      "pg.saved": "Saved.",
      "pg.setupLead": "Run the setup page once so progress data can be saved on the server for each client.",
      "pg.setupBtn": "Open the setup page",
      "pg.bmiLow": "Low",
      "pg.bmiOk": "Normal",
      "pg.bmiHigh": "High",
      "pg.bmiObese": "Obese",
      "pg.waterLeft": "{x} left to reach the water goal.",
      "pg.waterDone": "Water goal reached.",
      "pg.sleepLeft": "{x} more hours of sleep to reach the goal.",
      "pg.sleepDone": "Sleep goal reached.",
      "pg.calLeft": "{x} kcal left in today's target.",
      "pg.calDone": "Calorie target reached today.",
      "pg.noWeight": "No weight logged yet.",
      "pg.tagline": "Eat smart · live better",
      "pg.script": "Your health.\nYour progress.\nYour journey.",
      "pg.sideMeta": "Client · full follow-up",
      "pg.menuOverview": "Overview",
      "pg.menuNutrition": "Nutrition",
      "pg.menuMeas": "Measurements",
      "pg.menuProgress": "Progress",
      "pg.menuGoals": "Goals",
      "pg.menuSettings": "Settings",
      "pg.hello": "Good morning,",
      "pg.helloSub": "Keep every day a step towards your goal",
      "pg.hint": "Tap any number to edit it here",
      "pg.onTarget": "on target",
      "pg.ofGoal": "of goal",
      "pg.streak": "{x} days in a row",
      "pg.goalPill": "Goal {x}",
      "pg.noRange": "No check-ins yet",
      "pg.lastMeasure": "Last measurement",
      "pg.noMeasure": "No measurement yet",
      "pg.kcal": "kcal",
      "pg.height": "Height",
      "pg.chestShort": "Chest",
      "pg.hipsShort": "Hips",
      "pg.armsShort": "Arms",
      "pg.thighsShort": "Thighs",
      "pg.addWeight": "+ Log weight",
      "pg.photoTitle": "Small daily habits make a big difference",
      "pg.photoSub": "Down {x} since the start · keep the same routine",
      "pg.photoSubNone": "Keep the same routine, every day counts",
      "pg.keepGoing": "Keep going, same routine",
      "pg.keepGoingBtn": "Keep going",
      "period.week": "Week",
      "period.month": "Month",
      "period.year": "Year",
      "period.custom": "Custom",
      "period.from": "From",
      "period.to": "To",
      "period.empty": "No entries in this period.",
      "period.weight": "Weight",
      "period.waterShort": "Water",
      "period.sleepShort": "Sleep",
      "client.save": "Save details",
      "client.saved": "Saved ✓",
      "client.dangerTitle": "Delete client",
      "client.dangerLead": "This removes the client and everything of theirs on the site: entries, photos and the assessment. It cannot be undone. Their sign-in account stays in Supabase; this screen cannot remove it.",
      "client.deleteStart": "Delete client",
      "client.deleteAsk": "Sure? This deletes the client and everything of theirs on the site: entries, photos and assessment. It cannot be undone.",
      "client.typeName": "Type the client\u2019s name exactly to confirm",
      "client.deleteGo": "Delete permanently",
      "client.deleted": "Deleted:",
      "client.deleteNo": "The name does not match — nothing was deleted.",
      "client.deleteDone": "Client deleted. Their sign-in account still exists in Supabase.",
      "client.deletedLine": "Client deleted: {photos} photos and {checkins} entries. Their sign-in account still exists in Supabase and cannot be removed here.",
      "photos.h1": "Progress photos",
      "photos.lead": "Illustrative photos for the prototype, not a real client.",
      "plan.h1": "Your plan",
      "plan.kicker": "Current program",
      "plan.note": "This is how the plan would look inside the client's account.",
      "plan.meals": "Today's food",
      "coach.h1": "Coach side",
      "dk.title": "Clients",
      "dk.wait": "Awaiting approval",
      "dk.invites": "Open invites",
      "dk.ledger": "Client ledger",
      "dk.colWho": "Client",
      "dk.colWhen": "Last check-in",
      "dk.colActs": "Actions",
      "dk.today": "today",
      "dk.yesterday": "yesterday",
      "dk.daysAgo": "{n} days ago",
      "dk.totalLine": "{n} accounts",
      "dk.todayLine": "{p}% checked in",
      "dk.waitLine": "need your decision",
      "dk.waitLineOk": "all settled",
      "dk.invLine": "{n} live invites",
      "dk.invLineNone": "no invites yet",
      "dk.subLine": "{a} clients · {b} checked in today · {c} awaiting approval",
      "dk.shown": "Showing {n} of {m}",
      "dk.subsPill": "{n} assessments",
      "dk.chip": "{n} new",
      "dk.empty": "Nothing here yet.",
      "dk.noteTitle": "One message a day beats any plan.",
      "dk.noteSub": "{n} clients haven't checked in for 5 days.",
      "coach.total": "Clients registered",
      "coach.today": "Check-ins today",
      "coach.list": "Clients",
      "invite.h1": "New client sign-up",
      "invite.lead": "This link is from Ahmed Yasser. Enter the phone number it reached you on, then your email and a password.",
      "invite.phone": "Phone number",
      "invite.btn": "Sign up",
      "invite.nameFor": "This invite is for",
      "invite.badPhone": "This link is not for the number you entered. Check the number the invite came to, or contact Ahmed.",
      "invite.badLink": "This link is not valid. Ask Ahmed for a new one.",
      "invite.used": "This link has already been used. If that was you, sign in instead.",
      "invite.expired": "This link has expired. Ask Ahmed for a new one.",
      "invite.needPhone": "Enter the phone number the link reached you on.",
      "invite.done": "Registered. Your account is waiting for Ahmed's approval.",
      "pending.h1": "Waiting for the coach to approve",
      "pending.lead": "Your account is created. Ahmed will review it and approve it, and then your data and plan appear here.",
      "coach.signin": "The coach screen opens with the coach account only. Sign in first.",
      "coach.signinBtn": "Sign in as the coach",
      "coach.invites": "Client invites",
      "coach.invitesHint": "Type the client's name and phone, then send him the link. It works once, and only for that number.",
      "coach.invName": "Client name",
      "coach.invPhone": "His phone",
      "coach.invCreate": "Create an invite link",
      "coach.invCopy": "Copy the link",
      "coach.invCopied": "Copied ✓",
      "coach.invRevoke": "Revoke",
      "coach.invUnused": "unused",
      "coach.invUsed": "used",
      "coach.invExpired": "expired",
      "coach.invRevoked": "revoked",
      "coach.pending": "Waiting for your approval",
      "coach.search": "Search a client by name",
      "coach.noMatch": "No client with that name.",
      "coach.pendingBadge": "Waiting for approval",
      "coach.approvedNow": "Approved ✓",
      "client.pendingTitle": "This client is waiting for your approval",
      "client.pendingLead": "They cannot open their data or fill the assessment yet. Approve them to start.",
      "coach.noPending": "Nobody is waiting.",
      "coach.approve": "Approve",
      "coach.reject": "Reject",
      "coach.noInvites": "No invites yet.",
      "coach.subs": "Assessments submitted on the site",
      "coach.subsHint": "Each assessment arrives with its answers and photos. Tap one to open it.",
      "sub.deleteAsk": "Delete this assessment completely? This removes the answers and the photos.",
      "client.assessTitle": "Client assessment",
      "client.linkTitle": "Client link",
      "client.linkHint": "This is the link the client opens to come in and record his data. Copy it and send it to him on WhatsApp.",
      "client.linkCopy": "Copy",
      "client.linkCopied": "Copied",
      "client.linkEdit": "Edit",
      "client.linkDel": "Delete",
      "client.linkNew": "Make a new link",
      "client.linkReady": "Ready, not used yet",
      "client.linkUsed": "Already used, it will not open again",
      "client.linkExpired": "Expired",
      "client.linkOff": "Switched off",
      "client.linkUntil": "until {d}",
      "client.linkNone": "No link for this client yet",
      "client.linkLoading": "Reading the link...",
      "client.linkEditHint": "Change the name or the number the link is locked to, then save.",
      "client.linkSaved": "Saved.",
      "client.linkDeleted": "Link deleted.",
      "client.linkCreated": "New link made.",
      "client.linkDelAsk": "Delete this client link? Whoever has it will not be able to sign up with it.",
      "client.linkDelYes": "Delete the link",

      "sub.none": "This client has not sent an assessment yet.",
      "sub.openOne": "Open the assessment",
      "sub.deletedLine": "Assessment deleted: {photos} photos went with it. It cannot be undone.",
      "sub.photos": "Assessment photos",
      "sub.answers": "Answers",
      "sub.empty": "No assessments have arrived from the site yet.",
      "sub.noPhotos": "This assessment has no photos.",
      "sub.photoMissing": "Photo missing",
      "sub.open": "Open full size",
      "sub.slotEmpty": "Not sent yet",
      "sub.measures": "Measurements",
      "sub.photosFor": "Photos",
      "sub.result": "Assessment result",
      "coach.last": "Last check-in",
      "coach.edit": "Edit details",
      "coach.delete": "Delete",
      "coach.deleteAsk": "Delete {name} completely? This removes their entries and photos.",
      "coach.deleteYes": "Delete",
      "del.blocked": "The database refused the delete, so nothing was removed. Run the delete-permissions page once and try again.",
      "coach.hide": "Hide from the lists",
      "coach.hideAsk": "Hide {name} from the lists? Nothing is deleted, and you can bring it back from Hidden.",
      "coach.hidden": "Hidden",
      "coach.restore": "Restore",
      "coach.hiddenEmpty": "Nothing is hidden.",
      "coach.backList": "Back to the list",
      "coach.hideInvite": "Hide this invite",
      "del.fix": "Open the delete-permissions page",
      "del.blockedShort": "Nothing was deleted - the delete permission is missing.",
      "build": "Site build",
      "coach.editShort": "Edit",
      "cancel": "Cancel",
      "client.date": "Date",
      "client.waterMl": "Water (ml)",
      "client.note": "Note",
      "client.entryEdit": "Edit this day",
      "client.entrySaved": "Saved ✓",
      "photos.zoomIn": "Zoom in",
      "photos.zoomOut": "Zoom out",
      "photos.close": "Close",
      "photos.open": "Open the photo full size",
      "coach.invDel": "Delete",
      "coach.invEdit": "Edit",
      "coach.invNameShort": "Name",
      "coach.invPhoneShort": "Number",
      "coach.tabClients": "Clients",
      "coach.tabPending": "Waiting list",
      "coach.tabInvites": "Invites",
      "coach.searchPending": "Search the waiting list by name or number",
      "coach.searchInvites": "Search invites by name or number",
      "coach.noMatchPending": "Nobody on the waiting list matches that.",
      "coach.noMatchInvite": "No invite matches that.",
      "client.detailsTitle": "Client details",
      "client.entries": "Everything the client logged",
      "client.entriesHint": "One row per day; tap it to open that day.",
      "client.noEntries": "Nothing logged yet.",
      "client.addPhoto": "Add a photo for the client",
      "client.photoAdded": "Photo added ✓",
      "client.photoNo": "The photo did not save — try again.",
      "pass.show": "Show password",
      "pass.hide": "Hide password",
      "assess.title": "Your assessment",
      "assess.lead": "This is the first thing I need from you: the full set of questions about food, sleep and training, with your photos if you like. It reaches Ahmed as soon as you finish.",
      "assess.btn": "Open the assessment",
      "assess.done": "Assessment received ✓ Ahmed will review it and write your plan.",
      "assess.openAgain": "Open the assessment again",
      "assess.pending": "The assessment is the first step before the plan is written.",
      "coach.linked": "Linked account",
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
      "acct.in": "Sign in",
      "acct.coach": "Coach",
      "avatar.saving": "Uploading the photo…",
      "save.blocked": "The data was not saved:",
      "avatar.saved": "Client photo updated.",
      "avatar.failed": "The photo was not uploaded:",
      "acct.client": "Client",
      "acct.out": "Sign out",
      "acct.switch": "Switch account",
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

  var state = { client: null, checkins: [], photos: [], plan: null, clients: [], summary: { totalClients: 0, checkinsToday: 0 }, cur: null, water: 0, waterMl: 0, dayWaterMl: 0, cmpA: null, cmpB: null, subs: [], sub: null, invite: null, inviteState: "", approved: true, mode: "demo", session: null, coach: false };
  var selectedClientId = null;
  var editFocus = false;
  var showHiddenClients = false;
  var showHiddenInvites = false;
  /* رقم النسخة اللي شغالة فعلا في المتصفح — بيتعرض في لوحة المدرب عشان نتأكد إنه على آخر نسخة */
  var BUILD = window.AY_BUILD || "20270102w";

  /* الماء بأي وحدة: بنحسبه بالملي جوه، وبينعرض بالوحدة اللي هو اختارها */
  /* إعدادات الماء اللي أحمد كتبها بنفسه — المدى والخطوة والتحذير */
  var WATER_CONFIG = {
    cupInMl: 250,
    limits: {
      liter: { min: 0.25, max: 12, step: 0.25 },
      ml: { min: 50, max: 12000, step: 50 },
      gram: { min: 50, max: 12000, step: 50 },
      cup: { min: 1, max: 48, step: 1 }
    },
    warningLimitMl: 8000
  };
  /* اللتر الأول، وبعده باقي الوحدات — واللتر هو الافتراضي */
  /* الفترة اللي بتتحكم في رسومات شاشة اليوم */
  var dayPeriod = { mode: "week", from: "", to: "" };
  var homePeriod = { mode: "week", from: "", to: "" };

  var WATER_UNITS = [
    { k: "liter", ml: 1000, key: "photos.unitL" },
    { k: "ml", ml: 1, key: "photos.unitMl" },
    { k: "cup", ml: WATER_CONFIG.cupInMl, key: "photos.unitCup" },
    { k: "gram", ml: 1, key: "photos.unitG" }
  ];

  /* نفس قواعد التحقق بتاعته، بس الرسايل بالمصري */
  function validateWater(value, unit) {
    var number = Number(value);
    var rule = WATER_CONFIG.limits[unit];
    if (value === "" || value == null || !rule || !isFinite(number)) {
      return { valid: false, code: "invalid" };
    }
    if (number < rule.min || number > rule.max) {
      return { valid: false, code: "range", min: rule.min, max: rule.max };
    }
    var steps = (number - rule.min) / rule.step;
    if (Math.abs(steps - Math.round(steps)) > 0.000001) {
      return { valid: false, code: "step", step: rule.step, nearest: Math.round((rule.min + Math.round(steps) * rule.step) * 100) / 100 };
    }
    var amountMl;
    if (unit === "liter") amountMl = number * 1000;
    else if (unit === "ml") amountMl = number;
    else if (unit === "gram") amountMl = number;   /* تقريب للمية الصافية */
    else amountMl = number * WATER_CONFIG.cupInMl;
    return { valid: true, amountMl: amountMl, warning: amountMl > WATER_CONFIG.warningLimitMl };
  }
  function waterUnit() {
    var k = "liter";
    try { k = localStorage.getItem("ay-water-unit") || "liter"; } catch (e) {}
    for (var i = 0; i < WATER_UNITS.length; i++) if (WATER_UNITS[i].k === k) return WATER_UNITS[i];
    return WATER_UNITS[0];
  }
  function setWaterUnit(k) { try { localStorage.setItem("ay-water-unit", k); } catch (e) {} }
  function addDaysISO(iso, days) {
    var d = new Date(iso + "T00:00:00");
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }
  function mlToUnit(ml, u) { return Math.round((Number(ml) || 0) / u.ml * 10) / 10; }
  function unitToMl(v, u) { return Math.max(0, Math.round((Number(v) || 0) * u.ml)); }
  function fmtWater(ml) {
    var u = waterUnit();
    return mlToUnit(ml, u) + " " + S[u.key];
  }
  /* خانة الوحدة: زرار واحد بيفتح قايمة، مش أربع اختيارات جنب بعض */
  function renderWaterUnits(host, onPick) {
    if (!host) return;
    var u = waterUnit();
    host.innerHTML = "";
    var wrap = document.createElement("div");
    wrap.className = "dunit";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dunit__btn";
    btn.setAttribute("aria-haspopup", "listbox");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", S["water.pick"]);
    btn.innerHTML = '<span>' + S[u.key] + '</span><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>';

    var menu = document.createElement("div");
    menu.className = "dunit__menu";
    menu.setAttribute("role", "listbox");
    menu.hidden = true;

    WATER_UNITS.forEach(function (x) {
      var o = document.createElement("button");
      o.type = "button";
      o.className = "dunit__opt" + (x.k === u.k ? " is-on" : "");
      o.setAttribute("role", "option");
      o.setAttribute("aria-selected", x.k === u.k ? "true" : "false");
      /* جنب كلمة كوب بنكتب إن الكوباية = 250 مل عشان تبقى واضحة */
      o.textContent = S[x.key] + (x.k === "cup" ? " " + S["water.cupEq"] : "");
      o.addEventListener("click", function () {
        setWaterUnit(x.k);
        menu.hidden = true;
        btn.setAttribute("aria-expanded", "false");
        onPick();
      });
      menu.appendChild(o);
    });

    btn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var open = menu.hidden;
      menu.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    wrap.appendChild(btn);
    wrap.appendChild(menu);
    host.appendChild(wrap);

    if (!document.__ayUnitOutside) {
      document.__ayUnitOutside = true;
      document.addEventListener("click", function () {
        qa(".dunit__menu").forEach(function (m) { m.hidden = true; });
        qa(".dunit__btn").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
      });
    }
  }

  /* الرقم لازم يمشي على قواعد الوحدة: لو مش مناسب بنقول له ومبنحفظش.
     لو الكمية كبيرة أوي بنحذّره بس ومنسيبلهش يحفظ لو عايز. */
  function waterFieldCheck(hook, errHook) {
    var inp = q('[data-hook="' + hook + '"]');
    var box = q('[data-hook="' + errHook + '"]');
    var u = waterUnit();
    var raw = inp ? String(inp.value || "").trim() : "";
    if (raw === "") {
      if (box) box.hidden = true;
      return { ok: true, amountMl: 0 };
    }
    var r = validateWater(raw, u.k);
    if (!r.valid) {
      var msg = r.code === "range"
        ? S["water.errRange"].replace("{min}", r.min).replace("{max}", r.max).replace("{unit}", S[u.key])
        : r.code === "step"
          ? S["water.errStep"].replace("{step}", r.step).replace("{nearest}", r.nearest).replace("{unit}", S[u.key])
          : S["water.errInvalid"];
      if (box) { box.hidden = false; box.className = "dwater__err"; box.textContent = msg; }
      return { ok: false, amountMl: 0 };
    }
    if (box) {
      if (r.warning) { box.hidden = false; box.className = "dwater__err is-warn"; box.textContent = S["water.warnBig"]; }
      else box.hidden = true;
    }
    return { ok: true, amountMl: r.amountMl, warning: !!r.warning };
  }

  /* تاريخ النهاردة بتوقيت الجهاز نفسه — toISOString بيحسب UTC، وبعد نص الليل في مصر
     بيبقى لسه يوم فات، فتسجيل النهاردة كان بيتكتب على يوم تاني */
  /* التواريخ بتتكتب يوم/شهر — 2/1 — والسنة لوحدها تحتها */
  function dm(iso) {
    var p = String(iso || "").slice(0, 10).split("-");
    if (p.length < 3) return String(iso || "");
    return String(parseInt(p[2], 10)) + "/" + String(parseInt(p[1], 10));
  }
  function yr(iso) {
    var p = String(iso || "").slice(0, 10).split("-");
    return p.length >= 1 ? p[0] : "";
  }
  function dmy(iso) { return dm(iso) + "/" + yr(iso); }

  function todayLocal() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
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
    return dmy(d);
  }

  function initChrome() {
    qa('[data-hook="buildStamp"]').forEach(function (el) { el.textContent = (S.build || "build") + " " + BUILD; });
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
    /* الشاشات بتقرا من window.AYData. لو خليناه على البيانات الوهمية في الوضع الحقيقي،
       بيانات النموذج (عملاء وصور تجريبية) بتظهر جوه ملف عميل حقيقي. */
    if (which === "live" && window.AYDataLive) window.AYData = window.AYDataLive;
    else if (which === "demo" && window.AYDataDemo) window.AYData = window.AYDataDemo;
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

  function inviteToken() {
    try {
      var q2 = location.search.replace(/^\?/, "");
      var m = q2.match(/invite=([0-9a-fA-F-]{36})/);
      if (m) return m[1];
      var h2 = location.hash.match(/invite=([0-9a-fA-F-]{36})/);
      if (h2) return h2[1];
    } catch (e) {}
    return null;
  }

  function checkInvite() {
    var t = inviteToken();
    if (!t || state.mode !== "live" || !window.AYDataLive) return Promise.resolve();
    state.invite = t;
    return window.AYDataLive.inviteStatus(t).then(function (st) {
      if (st && st.valid) {
        state.inviteState = "valid";
        var nm = q('[data-hook="inviteName"]');
        if (nm) nm.textContent = st.label ? S["invite.nameFor"] + " " + st.label : "";
      } else {
        state.inviteState = "invalid";
        var msg = q('[data-hook="invMsg"]');
        if (msg) { msg.hidden = false; msg.className = "authmsg is-err"; msg.textContent = S["invite.badLink"]; }
      }
      applyMode();
    });
  }

  function inviteSignUp() {
    var ph = (q('[data-hook="invPhone"]') || {}).value || "";
    var em = (q('[data-hook="invEmail"]') || {}).value || "";
    var pw = (q('[data-hook="invPass"]') || {}).value || "";
    var msg = q('[data-hook="invMsg"]');
    function say(t, bad) { if (!msg) return; msg.hidden = false; msg.textContent = t; msg.className = "authmsg " + (bad ? "is-err" : "is-ok"); try { msg.scrollIntoView({ block: "center" }); } catch (e) {} }
    if (!ph.trim()) return say(S["invite.needPhone"], true);
    if (!em.trim() || em.indexOf("@") < 1) return say(S.authBadEmail, true);
    if (pw.length < 6) return say(S.authShort, true);
    say(S.authBusy, false);
    window.AYDataLive.signUp(em.trim(), pw).then(function (r) {
      if (r && r.needsConfirm) { say(S.authConfirm.replace("{email}", em.trim()), false); return; }
      state.session = { user: { id: r.clientId }, email: em.trim() };
      return window.AYDataLive.claimInvite(state.invite, "", ph.trim()).then(function (res) {
        if (!res || !res.ok) {
          var reason = (res && res.reason) || "unknown";
          if (reason === "phone_mismatch") return say(S["invite.badPhone"], true);
          if (reason === "used") return say(S["invite.used"], true);
          if (reason === "expired") return say(S["invite.expired"], true);
          if (reason === "revoked") return say(S["invite.badLink"], true);
          return say(S["invite.badLink"], true);
        }
        state.approved = false;
        say(S["invite.done"], false);
        /* نقرا بيانات الحساب الجديد نفسه وبعدها على شاشته */
        selectedClientId = null;
        state.clients = [];
        return window.AYDataLive.refreshRole().then(function () {
          state.coach = false;
          return loadClient();
        }).then(function () {
          var who = q('[data-hook="pendingWho"]');
          if (who) who.textContent = em.trim();
          location.hash = "pending";
          route();
        }, function () { location.hash = "pending"; route(); });
      });
    }).catch(function () { say(S.authErr, true); });
  }

  function gateApproval() {
    if (state.mode !== "live" || !state.session || !window.AYDataLive.myApproval) return Promise.resolve(true);
    /* المدرب مش عميل، ومش مستني موافقة حد — بيدخل على طول */
    if (state.coach) { state.approved = true; return Promise.resolve(true); }
    return window.AYDataLive.myApproval().then(function (row) {
      /* مفيش سجل عميل خالص = الحساب ده مش حساب عميل، فمش بنحجزه على شاشة الانتظار */
      state.approved = row ? !!row.approved : true;
      return state.approved;
    }).catch(function () { return true; });
  }

  function renderInvites() {
    var host = q('[data-hook="invList"]');
    if (!host) return Promise.resolve();
    if (state.mode !== "live" || !state.coach) { host.innerHTML = ""; return Promise.resolve(); }
    return window.AYDataLive.listInvites().then(function (rows) {
      host.innerHTML = "";
      rows = rows || [];
      var hiddenInv = rows.filter(function (r) { return r.revoked; });
      var shownInv = rows.filter(function (r) { return showHiddenInvites ? r.revoked : !r.revoked; });
      var tog = q('[data-hook="hiddenInvToggle"]');
      if (tog) {
        tog.hidden = !hiddenInv.length && !showHiddenInvites;
        tog.textContent = showHiddenInvites ? S["coach.backList"] : (S["coach.hidden"] + " (" + hiddenInv.length + ")");
      }
      if (!shownInv.length) { host.innerHTML = '<p class="muted small">' + (showHiddenInvites ? S["coach.hiddenEmpty"] : S["coach.noInvites"]) + "</p>"; return; }
      shownInv.forEach(function (r) {
        var used = !!r.used_at, exp = new Date(r.expires_at) < new Date();
        var stt = r.revoked ? S["coach.invRevoked"] : used ? S["coach.invUsed"] : exp ? S["coach.invExpired"] : S["coach.invUnused"];
        var url = location.origin + location.pathname + "?invite=" + r.token;
        var row = document.createElement("div");
        row.className = "invrow";
        row.setAttribute("data-row-name", (r.label || "") + " " + (r.phone || ""));
        row.innerHTML = '<div class="invmeta"><b>' + (r.label || "—") + '</b><span class="dm">' + (r.phone || "") + " · " + stt + "</span></div>";
        var acts = document.createElement("div");
        acts.className = "invacts";
        acts.appendChild(rowActions(
          function () { editInviteRow(row, r); },
          function () {
            askDelete(row, (r.label || r.phone || ""), function (box) {
              window.AYDataLive.deleteInvite(r.token).then(function () {
                if (box.parentNode) box.parentNode.removeChild(box);
                renderInvites();
              }, function (err) { deleteFailed(box, err); });
            });
          },
          showHiddenInvites
            ? function () {
                window.AYDataLive.setInviteRevoked(r.token, false).then(function () { showHiddenInvites = false; renderInvites(); },
                  function (err) { coachNotice((err && err.message) || S["del.blockedShort"]); });
              }
            : function () {
                askHide(row, (r.label || r.phone || S["coach.invites"]), function (box) {
                  window.AYDataLive.setInviteRevoked(r.token, true).then(function () {
                    if (box.parentNode) box.parentNode.removeChild(box);
                    renderInvites();
                  }, function (err) {
                    if (box.parentNode) box.parentNode.removeChild(box);
                    coachNotice((err && err.message) || S["del.blockedShort"]);
                  });
                });
              },
          showHiddenInvites ? "restore" : null
        ));
        if (!used && !r.revoked) {
          var cp = document.createElement("button");
          cp.type = "button"; cp.className = "btn btn--ghost"; cp.textContent = S["coach.invCopy"];
          cp.addEventListener("click", function () {
            try { navigator.clipboard.writeText(url).then(function () { cp.textContent = S["coach.invCopied"]; }, function () { cp.textContent = url; }); }
            catch (e) { cp.textContent = url; }
          });
          acts.appendChild(cp);
          var rv = document.createElement("button");
          rv.type = "button"; rv.className = "btn btn--ghost"; rv.textContent = S["coach.invRevoke"];
          rv.addEventListener("click", function () {
            rv.disabled = true;
            window.AYDataLive.revokeInvite(r.token).then(renderInvites, function () { rv.disabled = false; });
          });
          acts.appendChild(rv);
        }
        row.appendChild(acts);
        host.appendChild(row);
      });
    }).catch(function () {});
  }

  function setCoachBadge(n) {
    var b = q('[data-hook="coachN"]');
    if (!b) return;
    b.textContent = n;
    b.hidden = !n;
  }

  function renderPendingList() {
    var host = q('[data-hook="pendingList"]');
    if (!host) return Promise.resolve();
    if (state.mode !== "live" || !state.coach) { host.innerHTML = ""; return Promise.resolve(); }
    return window.AYDataLive.listPending().then(function (rows) {
      host.innerHTML = "";
      setCoachBadge(rows.length);
      if (!rows.length) { host.innerHTML = '<p class="muted small">' + S["coach.noPending"] + "</p>"; return; }
      rows.forEach(function (r) {
        var row = document.createElement("div");
        row.className = "dclient";
        row.setAttribute("data-row-name", (r.name || "") + " " + (r.phone || ""));
        row.innerHTML = '<span><span class="dn">' + (r.name || "—") + '</span><br><span class="dm">' + (r.phone || "") + " · " + dmy(r.created_at) + "</span></span>";
        var acts = document.createElement("span");
        acts.className = "invacts";
        acts.appendChild(rowActions(
          function () { editPendingRow(row, r); },
          function () {
            askDelete(row, r.name, function (box) {
              window.AYDataLive.deleteClient(r.id).then(function (res) {
                if (box.parentNode) box.parentNode.removeChild(box);
                coachNotice(S["client.deletedLine"].replace("{photos}", res.photos || 0).replace("{checkins}", res.checkins || 0));
                renderPendingList(); renderCoach();
              }, function (err) { deleteFailed(box, err); });
            });
          }
        ));
        var ok = document.createElement("button");
        ok.type = "button"; ok.className = "btn"; ok.textContent = S["coach.approve"];
        ok.addEventListener("click", function () { ok.disabled = true; window.AYDataLive.setApproved(r.id, true).then(function () { renderPendingList(); renderCoach(); }); });
        var no = document.createElement("button");
        no.type = "button"; no.className = "btn btn--ghost"; no.textContent = S["coach.reject"];
        no.addEventListener("click", function () { no.disabled = true; window.AYDataLive.setApproved(r.id, false).then(renderPendingList); });
        acts.appendChild(ok); acts.appendChild(no);
        row.appendChild(acts);
        host.appendChild(row);
      });
    }).catch(function () {});
  }

  /* ---------- معاينة شاشة المدرب بالشكل الغامق (?skin=dark) ---------- */
  var dkTab = "clients";
  function dkEl(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function dkInit(name) {
    var parts = String(name || "").trim().split(/\s+/).filter(function (x) { return x; });
    return ((parts[0] || "?").charAt(0) + (parts[1] ? parts[1].charAt(0) : "")).toUpperCase();
  }
  function dkIcon(kind) {
    var paths = {
      edit: '<path d="M4 20h4l10-10-4-4L4 16z"/><path d="M14 6l4 4"/>',
      hide: '<path d="M3 3l18 18"/><path d="M10.6 5.2A10.9 10.9 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.3 4.1"/><path d="M6.2 6.4A16.6 16.6 0 0 0 2 12s3.6 7 10 7a10.7 10.7 0 0 0 4.3-.9"/>',
      eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
      del: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/>',
      ok: '<path d="M4 12.5 9 17l11-11"/>',
      no: '<path d="M5 5l14 14M19 5 5 19"/>',
      doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/>',
      link: '<path d="M10 14a4 4 0 0 1 0-5.6l2.4-2.4a4 4 0 0 1 5.6 5.6L16.6 13"/><path d="M14 10a4 4 0 0 1 0 5.6L11.6 18a4 4 0 0 1-5.6-5.6L7.4 11"/>'
    };
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (paths[kind] || "") + "</svg>";
  }
  function dkBtn(kind, title, fn, danger) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "dkib" + (danger ? " r" : "");
    b.title = title; b.setAttribute("aria-label", title);
    b.innerHTML = dkIcon(kind);
    b.addEventListener("click", fn);
    return b;
  }
  function dkAgo(iso) {
    if (!iso) return "";
    var d = new Date(String(iso).slice(0, 10) + "T00:00:00");
    var t = new Date(todayLocal() + "T00:00:00");
    var n = Math.round((t - d) / 86400000);
    if (!isFinite(n)) return "";
    if (n <= 0) return S["dk.today"];
    if (n === 1) return S["dk.yesterday"];
    return S["dk.daysAgo"].replace("{n}", n);
  }
  function dkRowBase(name, meta, when, whenSub) {
    var row = dkEl("div", "dkrow");
    row.innerHTML = '<div class="dkwho2"><div class="dkav">' + dkInit(name) + '</div><div><div class="dknm">' + name + '</div><div class="dkmt">' + meta + "</div></div></div>" +
      '<div class="dkdate">' + when + (whenSub ? "<span>" + whenSub + "</span>" : "") + "</div>" +
      '<div class="dkacts"></div>';
    return row;
  }

  function dkPaintClients() {
    var host = q('[data-hook="dkClients"]');
    if (!host) return;
    host.innerHTML = "";
    var rows = showHiddenClients ? (state.hiddenClients || []) : (state.clients || []);
    if (!rows.length) { host.innerHTML = '<p class="dkempty">' + (showHiddenClients ? S["coach.hiddenEmpty"] : S["dk.empty"]) + "</p>"; return; }
    rows.forEach(function (c) {
      var pending = c.approved === false;
      var meta = (c.age || "—") + " " + S.years + " · " + (c.heightCm || "—") + " " + S.cm;
      var row = dkRowBase(c.name || "—", meta, dmy(c.lastCheckinDate), dkAgo(c.lastCheckinDate));
      if (pending) row.querySelector(".dknm").innerHTML = c.name + ' <em>' + S["coach.pendingBadge"] + "</em>";
      row.querySelector(".dkwho2 .dkav").className = "dkav" + (pending ? "" : " g");
      var acts = row.querySelector(".dkacts");
      if (showHiddenClients) {
        acts.appendChild(dkBtn("eye", S["coach.restore"], function () {
          window.AYDataLive.updateClient(c.id, { status: "active" }).then(function () { showHiddenClients = false; renderCoachDark(); },
            function (err) { coachNotice((err && err.message) || S["del.blockedShort"]); });
        }));
      } else {
        acts.appendChild(dkBtn("edit", S["coach.editShort"], function () { selectedClientId = c.id; editFocus = true; location.hash = "client"; route(); }));
        acts.appendChild(dkBtn("hide", S["coach.hide"], function () {
          askHide(row, c.name, function (box) {
            window.AYDataLive.updateClient(c.id, { status: "archived" }).then(function () {
              if (box.parentNode) box.parentNode.removeChild(box);
              renderCoachDark();
            }, function (err) {
              if (box.parentNode) box.parentNode.removeChild(box);
              coachNotice((err && err.message) || S["del.blockedShort"]);
            });
          });
        }));
        acts.appendChild(dkBtn("del", S["coach.delete"], function () {
          askDelete(row, c.name, function (box) {
            window.AYDataLive.deleteClient(c.id).then(function (res) {
              if (box.parentNode) box.parentNode.removeChild(box);
              coachNotice(S["client.deletedLine"].replace("{photos}", res.photos || 0).replace("{checkins}", res.checkins || 0));
              renderCoachDark();
            }, function (err) { deleteFailed(box, err); });
          });
        }, true));
      }
      row.querySelector(".dkwho2").addEventListener("click", function () { selectedClientId = c.id; location.hash = "client"; });
      host.appendChild(row);
    });
    var tog = q('[data-hook="dkHiddenToggle"]');
    if (tog) {
      tog.hidden = !(state.hiddenClients || []).length && !showHiddenClients;
      tog.textContent = showHiddenClients ? S["coach.backList"] : (S["coach.hidden"] + " (" + (state.hiddenClients || []).length + ")");
    }
  }

  function dkPaintSubs() {
    var host = q('[data-hook="dkSubs"]');
    if (!host) return Promise.resolve();
    if (state.mode !== "live" || !state.coach || typeof window.AYData.listSubmissions !== "function") {
      host.innerHTML = '<p class="dkempty">' + S["sub.empty"] + "</p>";
      return Promise.resolve();
    }
    return window.AYData.listSubmissions().then(function (rows) {
      state.subs = rows || [];
      host.innerHTML = "";
      if (!state.subs.length) { host.innerHTML = '<p class="dkempty">' + S["sub.empty"] + "</p>"; return; }
      var byId = {};
      (state.clients || []).forEach(function (c) { byId[c.id] = c; });
      state.subs.forEach(function (r) {
        var linked = (r.client_id && byId[r.client_id]) ? byId[r.client_id].name : "";
        var row = dkEl("div", "dksrow",
          '<div class="dksi">' + dkIcon("doc") + "</div>" +
          '<div class="dksin"><b>' + (r.name || "—") + "</b><span>" + (r.phone || "") + (linked ? " · <i>" + S["coach.linked"] + ": " + linked + "</i>" : "") + "</span></div>" +
          '<div class="dksd">' + dmy(r.created_at) + "</div>");
        row.addEventListener("click", function () { location.hash = "sub/" + r.id; });
        host.appendChild(row);
      });
    }).catch(function () { host.innerHTML = '<p class="dkempty">' + S["sub.empty"] + "</p>"; });
  }

  function dkPaintInvites() {
    var host = q('[data-hook="dkInvites"]');
    if (!host) return Promise.resolve();
    if (state.mode !== "live" || !state.coach) { host.innerHTML = '<p class="dkempty">' + S["coach.noInvites"] + "</p>"; return Promise.resolve(); }
    return window.AYDataLive.listInvites().then(function (rows) {
      rows = (rows || []).filter(function (r) { return !r.revoked; });
      host.innerHTML = "";
      if (!rows.length) { host.innerHTML = '<p class="dkempty">' + S["coach.noInvites"] + "</p>"; return; }
      rows.forEach(function (r) {
        var used = !!r.used_at, exp = new Date(r.expires_at) < new Date();
        var stt = used ? S["coach.invUsed"] : exp ? S["coach.invExpired"] : S["coach.invUnused"];
        var row = dkRowBase(r.label || "—", (r.phone || "") + " · " + stt, dmy(r.created_at), "");
        var acts = row.querySelector(".dkacts");
        acts.appendChild(dkBtn("link", S["coach.invCopy"] || "copy", function () {
          var url = location.origin + location.pathname + "?invite=" + r.token;
          try { navigator.clipboard.writeText(url); } catch (e) {}
          coachNotice(S["coach.invCopied"] || url);
        }));
        acts.appendChild(dkBtn("del", S["coach.delete"], function () {
          askDelete(row, (r.label || r.phone || ""), function (box) {
            window.AYDataLive.deleteInvite(r.token).then(function () {
              if (box.parentNode) box.parentNode.removeChild(box);
              renderCoachDark();
            }, function (err) { deleteFailed(box, err); });
          });
        }, true));
        host.appendChild(row);
      });
    }).catch(function () {});
  }

  function dkPaintPending() {
    var host = q('[data-hook="dkPending"]');
    if (!host) return Promise.resolve();
    if (state.mode !== "live" || !state.coach) { host.innerHTML = '<p class="dkempty">' + S["coach.noPending"] + "</p>"; return Promise.resolve(); }
    return window.AYDataLive.listPending().then(function (rows) {
      rows = rows || [];
      host.innerHTML = "";
      if (!rows.length) { host.innerHTML = '<p class="dkempty">' + S["coach.noPending"] + "</p>"; return; }
      rows.forEach(function (r) {
        var row = dkRowBase(r.name || "—", (r.phone || "") + " · " + dmy(r.created_at), "", "");
        var acts = row.querySelector(".dkacts");
        acts.appendChild(dkBtn("ok", S["coach.approve"], function () {
          window.AYDataLive.setApproved(r.id, true).then(function () { renderCoachDark(); });
        }));
        acts.appendChild(dkBtn("no", S["coach.reject"], function () {
          window.AYDataLive.setApproved(r.id, false).then(function () { renderCoachDark(); });
        }, true));
        host.appendChild(row);
      });
    }).catch(function () {});
  }

  function dkCounts() {
    var total = (state.clients || []).length;
    var pend = (state.clients || []).filter(function (c) { return c.approved === false; }).length;
    var invN = qa('[data-hook="dkInvites"] .dkrow').length;
    var subsN = qa('[data-hook="dkSubs"] .dksrow').length;
    var today = Number(state.summary && state.summary.checkinsToday) || 0;
    var pct = total ? Math.round(today / total * 100) : 0;
    setText(q('[data-hook="dkTotal"]'), total);
    setText(q('[data-hook="dkToday"]'), today);
    setText(q('[data-hook="dkWait"]'), pend);
    setText(q('[data-hook="dkInv"]'), invN);
    setText(q('[data-hook="dkTotalLine"]'), S["dk.totalLine"].replace("{n}", total));
    setText(q('[data-hook="dkTodayLine"]'), S["dk.todayLine"].replace("{p}", pct));
    setText(q('[data-hook="dkWaitLine"]'), pend ? S["dk.waitLine"] : S["dk.waitLineOk"]);
    setText(q('[data-hook="dkInvLine"]'), invN ? S["dk.invLine"].replace("{n}", invN) : S["dk.invLineNone"]);
    setText(q('[data-hook="dkTabClients"]'), total);
    setText(q('[data-hook="dkTabPending"]'), pend);
    setText(q('[data-hook="dkTabInvites"]'), invN);
    setText(q('[data-hook="dkSubsChip"]'), S["dk.chip"].replace("{n}", subsN));
    setText(q('[data-hook="dkSubsPill"]'), S["dk.subsPill"].replace("{n}", subsN));
    setText(q('[data-hook="dkSub"]'), S["dk.subLine"].replace("{a}", total).replace("{b}", today).replace("{c}", pend));
    setText(q('[data-hook="dkNoteSub"]'), S["dk.noteSub"].replace("{n}", 3));
    setText(q('[data-hook="dkDate"]'), dmy(todayLocal()));
    setText(q('[data-hook="dkShown"]'), S["dk.shown"].replace("{n}", qa('[data-hook="dkClients"] .dkrow').length).replace("{m}", total));
    setText(q('[data-hook="dkBuild"]'), (S.build || "build") + " " + BUILD + " · dark preview");
  }

  function dkSetTab(name) {
    dkTab = name;
    try { localStorage.setItem("ay-dk-tab", name); } catch (e) {}
    qa("[data-dk-tab]").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-dk-tab") === name); });
    [["clients", "dkClients"], ["pending", "dkPending"], ["invites", "dkInvites"]].forEach(function (pair) {
      var el = q('[data-hook="' + pair[1] + '"]');
      if (el) el.hidden = pair[0] !== name;
    });
  }

  function dkBind() {
    qa("[data-dk-tab]").forEach(function (b) {
      if (b.getAttribute("data-bound") === "1") return;
      b.setAttribute("data-bound", "1");
      b.addEventListener("click", function () { dkSetTab(b.getAttribute("data-dk-tab")); });
    });
    var inp = q('[data-hook="dkSearch"]');
    if (inp && inp.getAttribute("data-bound") !== "1") {
      inp.setAttribute("data-bound", "1");
      inp.placeholder = S["coach.search"];
      inp.addEventListener("input", function () {
        var term = (inp.value || "").trim().toLowerCase();
        qa('[data-hook="dkClients"] .dkrow').forEach(function (row) {
          row.hidden = term && row.textContent.toLowerCase().indexOf(term) < 0;
        });
      });
    }
    var tog = q('[data-hook="dkHiddenToggle"]');
    if (tog && tog.getAttribute("data-bound") !== "1") {
      tog.setAttribute("data-bound", "1");
      tog.addEventListener("click", function () { showHiddenClients = !showHiddenClients; dkPaintClients(); dkCounts(); });
    }
  }

  function renderCoachDark() {
    if (state.mode === "live" && !state.coach) { location.hash = "home"; return Promise.resolve(); }
    dkBind();
    var tab = "clients";
    try { tab = localStorage.getItem("ay-dk-tab") || "clients"; } catch (e) {}
    if (["clients", "pending", "invites"].indexOf(tab) < 0) tab = "clients";
    dkSetTab(tab);
    var sumP = (window.AYData && window.AYData.coachSummary) ? window.AYData.coachSummary() : Promise.resolve({});
    var clP = (window.AYData && window.AYData.listClients) ? window.AYData.listClients(true) : Promise.resolve([]);
    return Promise.all([sumP.catch(function () { return {}; }), clP.catch(function () { return []; })]).then(function (res) {
      state.summary = res[0] || {};
      var all = res[1] || [];
      state.hiddenClients = all.filter(function (c) { return c.status === "archived"; });
      state.clients = all.filter(function (c) { return c.status !== "archived"; });
      dkPaintClients();
      dkCounts();
      return Promise.all([dkPaintSubs(), dkPaintInvites(), dkPaintPending()]).then(dkCounts);
    });
  }

  function applyMode() {
    var live = state.mode === "live";
    var signedIn = !!(state.session && state.session.user);
    qa("[data-demo-only]").forEach(function (el) { el.hidden = live; });
    var inv = state.inviteState === "valid" && !signedIn;
    qa("[data-live-only]").forEach(function (el) { el.hidden = !live || signedIn || inv; });
    qa("[data-invite-only]").forEach(function (el) { el.hidden = !live || signedIn || !inv; });
    qa("[data-live-session]").forEach(function (el) { el.hidden = !live || !signedIn; });
    var coachTab = q('[data-tab="coach"]');
    if (coachTab) coachTab.hidden = live && !state.coach;
    var coachBtn = q('[data-hook="coachBtn"]');
    if (coachBtn) coachBtn.hidden = !(live && state.coach);
    var who = q('[data-hook="authWho"]');
    if (who) who.textContent = (state.session && state.session.email ? state.session.email + " · " : "") + (state.coach ? S.authCoach : S.authClient);
    renderAcct();
  }

  /* ---------- حساب المستخدم في الشريط العلوي ---------- */
  function closeAcctMenu() {
    var m = q('[data-hook="acctMenu"]'), b = q('[data-hook="acctBtn"]');
    if (m) m.hidden = true;
    if (b) b.setAttribute("aria-expanded", "false");
  }

  function acctGoSignin() {
    /* خروج كامل ثم رجوع لشاشة الدخول عشان يدخل حساب تاني من الأول */
    closeAcctMenu();
    var done = function () {
      try { sessionStorage.removeItem("ay-reloaded-for"); } catch (e) {}
      location.hash = "signin";
      location.reload();
    };
    if (window.AYDataLive && window.AYDataLive.signOut) window.AYDataLive.signOut().then(done, done);
    else done();
  }

  function renderAcct() {
    var box = q('[data-hook="acct"]'), btnIn = q('[data-hook="acctIn"]');
    if (!box || !btnIn) return;
    var live = state.mode === "live";
    var signedIn = !!(state.session && state.session.user);
    box.hidden = !(live && signedIn);
    btnIn.hidden = !(live && !signedIn);
    if (!live) { closeAcctMenu(); return; }
    if (signedIn) {
      var email = (state.session && state.session.email) || "";
      var short = email ? email.split("@")[0] : (state.coach ? S["acct.coach"] || "coach" : "");
      var lab = q('[data-hook="acctLabel"]'), who = q('[data-hook="acctWho"]'), b = q('[data-hook="acctBtn"]');
      if (lab) lab.textContent = short || "—";
      if (who) who.textContent = email || short;
      var role = q('[data-hook="acctRole"]');
      if (role) role.textContent = state.coach ? S["acct.coach"] : S["acct.client"];
      if (b) { b.setAttribute("aria-label", (email || short) + " · " + S["acct.switch"]); b.title = email || short; }
    } else {
      closeAcctMenu();
    }
  }

  function bindAcct() {
    var b = q('[data-hook="acctBtn"]'), m = q('[data-hook="acctMenu"]');
    var btnIn = q('[data-hook="acctIn"]');
    var out = q('[data-hook="acctOut"]'), sw = q('[data-hook="acctSwitch"]');
    if (btnIn) btnIn.addEventListener("click", function () {
      location.hash = "signin";
      route();
      var em = q('[data-hook="authEmail"]');
      if (em) { try { em.focus(); } catch (e) {} }
    });
    if (b && m) b.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var open = m.hidden;
      m.hidden = !open;
      b.setAttribute("aria-expanded", open ? "true" : "false");
    });
    if (out) out.addEventListener("click", acctGoSignin);
    if (sw) sw.addEventListener("click", acctGoSignin);
    document.addEventListener("click", function (ev) {
      if (!m || m.hidden) return;
      if (m.contains(ev.target) || (b && b.contains(ev.target))) return;
      closeAcctMenu();
    });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") closeAcctMenu(); });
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
        return gateApproval();
      }).then(function (ok2) {
        authBusyUI(false);
        if (!ok2) { location.hash = "pending"; route(); return; }
        renderCoach();
        location.hash = state.coach ? "coach" : "home";
        route();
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

  /* ---------- إظهار وإخفاء كلمة السر ---------- */
  function initPasswordToggles() {
    var EYE = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3.2"/></svg>';
    var EYE_OFF = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 3l18 18"/><path d="M10.6 6.2A9.9 9.9 0 0 1 12 6c6.4 0 10 6 10 6a17.6 17.6 0 0 1-3.2 3.9"/><path d="M6.3 7.8A17.4 17.4 0 0 0 2 12s3.6 6 10 6a9.6 9.6 0 0 0 4.2-.9"/><path d="M9.9 9.9a3.2 3.2 0 0 0 4.3 4.3"/></svg>';
    qa('input[type="password"]').forEach(function (inp) {
      if (inp.getAttribute("data-eye") === "1") return;
      var wrap = document.createElement("div");
      wrap.className = "pwrap";
      inp.parentNode.insertBefore(wrap, inp);
      wrap.appendChild(inp);
      var b = document.createElement("button");
      b.type = "button";
      b.className = "peye";
      b.setAttribute("aria-label", S["pass.show"]);
      b.setAttribute("aria-pressed", "false");
      b.innerHTML = EYE;
      b.addEventListener("click", function () {
        var shown = inp.getAttribute("type") === "text";
        inp.setAttribute("type", shown ? "password" : "text");
        b.innerHTML = shown ? EYE : EYE_OFF;
        b.setAttribute("aria-pressed", shown ? "false" : "true");
        b.setAttribute("aria-label", shown ? S["pass.show"] : S["pass.hide"]);
        try { inp.focus(); var n = inp.value.length; inp.setSelectionRange(n, n); } catch (e) {}
      });
      inp.setAttribute("data-eye", "1");
      wrap.appendChild(b);
    });
  }

  function boot() {
    var canLive = window.AYDataLive && window.AYConfig && window.AYConfig.mode === "live" && window.AYDataLive.init();
    if (!canLive) { setMode("demo"); return Promise.resolve("demo"); }
    return window.AYDataLive.probe().then(function (res) {
      if (!res.ok) {
        /* الباك إند مش جاهز: منعرضش بيانات وهمية لوحدنا — نسيب شاشة الدخول ونقول السبب */
        setMode("live");
        showNotice(S.noticeFallback);
        return "live";
      }
      window.AYData = window.AYDataLive;
      state.session = res.session || null;
      state.coach = !!res.coach;
      setMode("live");
      showNotice(state.session ? "" : S.noticeSignin);
      return checkInvite().then(function () {
        /* لينك دعوة جديد وانت داخل بحساب عميل تاني: بنخرج من الحساب القديم
           عشان اللينك ميفتحش على بيانات حد تاني خالص */
        if (state.session && !state.coach && state.inviteState === "valid") {
          return window.AYDataLive.signOut().then(function () {
            state.session = null; state.coach = false; state.approved = true;
            selectedClientId = null; state.clients = []; state.client = null;
            applyMode();
            return true;
          }, function () { return true; });
        }
        return state.session ? gateApproval() : true;
      }).then(function () { return "live"; });
    }).catch(function () { setMode("live"); showNotice(S.noticeFallback); return "live"; });
  }

  /* رسم بياني بالتواريخ: كل نقطة عليها تاريخها، والدوس على نقطة أو تاريخها بيفتح اليوم.
     المحور الرأسي متظبط: الأعلى هو أعلى رقم، والأقل هو أقل رقم، فالاتجاه باين صح فوق وتحت. */
  function chart(host, arr, opts) {
    if (!host) return;
    opts = opts || {};
    var labels = opts.labels || [];
    var onPick = opts.onPick || null;
    if (!arr || !arr.length) { host.innerHTML = ""; return; }

    var W = opts.w || 340, H = opts.h || 190, padL = 34, padR = 10, padT = 14, padB = 46;
    var min = Math.min.apply(null, arr), max = Math.max.apply(null, arr);
    if (max - min < 1) { var mid = (max + min) / 2; min = mid - 0.5; max = mid + 0.5; }
    var span = max - min;
    min = min - span * 0.12; max = max + span * 0.12;
    var plotW = W - padL - padR, plotH = H - padT - padB;
    var xOf = function (i) { return padL + (arr.length === 1 ? plotW / 2 : (plotW * i) / (arr.length - 1)); };
    var yOf = function (v) { return padT + plotH * (1 - (v - min) / (max - min)); };

    var pts = arr.map(function (v, i) { return [xOf(i), yOf(v)]; });
    var line = pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");
    var baseY = (padT + plotH).toFixed(1);
    var area = "M" + pts[0][0].toFixed(1) + "," + baseY + " L" + line.replace(/ /g, " L") + " L" + pts[pts.length - 1][0].toFixed(1) + "," + baseY + " Z";

    var grid = "", dots = "", xlab = "", vlab = "", lastLabX = -999;
    [max, (max + min) / 2, min].forEach(function (v) {
      var y = yOf(v).toFixed(1);
      grid += '<line x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y + '" stroke="currentColor" stroke-opacity=".12" stroke-width="1"/>' +
        '<text x="' + (padL - 6) + '" y="' + (parseFloat(y) + 3.2).toFixed(1) + '" font-size="9" fill="currentColor" fill-opacity=".55" text-anchor="end">' + fmt(v) + "</text>";
    });

    /* نقاط كتير = نكتب رقم وتاريخ كل نقطة قد إيه عشان مايتلخبطوش */
    /* كل ما النقط تزيد، المسافة بينها بالبكسل تقل: نكتبش تاريخ إلا لو فيه مساحة */
    var pxPerPt = arr.length > 1 ? plotW / (arr.length - 1) : plotW;
    var minGap = 34;
    var labStep = Math.max(1, Math.ceil(minGap / Math.max(pxPerPt, 1)));
    var labIdx = {}, lastI = arr.length - 1;
    for (var li = 0; li < arr.length; li += labStep) labIdx[li] = 1;
    var prevLab = lastI - (lastI % labStep);
    if (!labIdx[lastI] && (lastI - prevLab) * pxPerPt >= minGap) labIdx[lastI] = 1;
    var showLab = function (i) { return !!labIdx[i]; };
    pts.forEach(function (p, i) {
      dots += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4.2" fill="#8BCB35" stroke="#fff" stroke-width="1.6"/>';
      if (!showLab(i)) {
        if (onPick) {
          dots += '<circle class="cpt" data-i="' + i + '" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) +
            '" r="14" fill="transparent" style="cursor:pointer"><title>' + (labels[i] || "") + " · " + fmt(arr[i]) + "</title></circle>";
        }
        return;
      }
      /* الرقم مكتوب جنب النقطة نفسها */
      var flip = (p[0] - lastLabX) < 26;
      var vy = flip ? p[1] + 15 : p[1] - 9;
      if (vy < padT + 9) vy = p[1] + 15;
      if (vy > padT + plotH + 6) vy = p[1] - 9;
      lastLabX = p[0];
      vlab += '<text class="cval" x="' + p[0].toFixed(1) + '" y="' + vy.toFixed(1) + '" font-size="9.5" font-weight="800" fill="currentColor" fill-opacity=".9" text-anchor="middle">' + fmt(arr[i]) + "</text>";
      if (onPick) {
        dots += '<circle class="cpt" data-i="' + i + '" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) +
          '" r="14" fill="transparent" style="cursor:pointer"><title>' + (labels[i] || "") + " · " + fmt(arr[i]) + "</title></circle>";
      }
      if (labels[i]) {
        var lx = p[0].toFixed(1);
        var lab = '<text x="' + lx + '" y="' + (H - 20) + '" font-size="11" font-weight="700" fill="currentColor" fill-opacity=".75" text-anchor="middle">' + dm(labels[i]) + "</text>" +
          '<text x="' + lx + '" y="' + (H - 8) + '" font-size="8" fill="currentColor" fill-opacity=".45" text-anchor="middle">' + yr(labels[i]) + "</text>";
        /* التاريخ نفسه زرار: مساحة دوس كبيرة حواليه وحالة ضغط واضحة */
        var hitW = Math.max(30, Math.min(56, plotW / Math.max(1, arr.length)));
        xlab += onPick
          ? '<g class="clabel" data-i="' + i + '" role="button" tabindex="0" aria-label="' + dmy(labels[i]) + '">' +
            '<rect class="clabel__hit" x="' + (p[0] - hitW / 2).toFixed(1) + '" y="' + (H - 44) + '" width="' + hitW.toFixed(1) + '" height="44" rx="11" fill="transparent"/>' +
            lab + "</g>"
          : lab;
      }
    });

    host.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + (opts.title || S["home.chart"]) + '">' +
      grid + '<path d="' + area + '" fill="rgba(139,203,53,.16)"/>' +
      '<polyline points="' + line + '" fill="none" stroke="#285A32" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>' +
      dots + vlab + xlab + "</svg>";

    /* كل تاريخ تحت الرسم زرار لوحده */
    if (onPick) {
      host.querySelectorAll(".clabel").forEach(function (g) {
        var idx = parseInt(g.getAttribute("data-i"), 10);
        var fire = function (ev) {
          if (ev) { ev.preventDefault(); ev.stopPropagation(); }
          if (labels[idx]) onPick(labels[idx], idx);
        };
        g.addEventListener("click", fire);
        g.addEventListener("pointerdown", function () { g.classList.add("is-press"); });
        ["pointerup", "pointercancel", "pointerleave"].forEach(function (t) {
          g.addEventListener(t, function () { g.classList.remove("is-press"); });
        });
        g.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") fire(ev);
        });
      });
    }

    /* الدوس في أي حتة تانية في الرسم بيفتح أقرب يوم */
    if (onPick) {
      var svgEl = host.querySelector("svg");
      if (svgEl) {
        svgEl.style.cursor = "pointer";
        svgEl.style.touchAction = "manipulation";
        svgEl.addEventListener("click", function (ev) {
          var r = svgEl.getBoundingClientRect();
          if (!r.width) return;
          var vx = ((ev.clientX - r.left) / r.width) * W;
          var best = 0, bd = Infinity;
          pts.forEach(function (p, i) { var d = Math.abs(p[0] - vx); if (d < bd) { bd = d; best = i; } });
          if (labels[best]) onPick(labels[best], best);
        });
      }
    }
  }

  function photoGrid(host, list, onDelete) {
    if (!host) return;
    host.innerHTML = "";
    (list || []).forEach(function (p) {
      var fig = document.createElement("figure");
      fig.className = "dphoto" + (onDelete ? " dphoto--acts" : "");
      var img = document.createElement("img");
      img.src = p.storagePath; img.alt = labelOf(p.label); img.loading = "lazy";
      img.style.cursor = "zoom-in";
      img.setAttribute("title", S["photos.open"]);
      var cap = document.createElement("figcaption");
      var dt = p.takenAt ? dmy(p.takenAt) : "";
      cap.textContent = (dt ? dt + " · " : "") + labelOf(p.label);
      img.addEventListener("click", function () { openLightbox(p.storagePath, (cap.textContent || "")); });
      fig.appendChild(img); fig.appendChild(cap);
      if (onDelete) {
        var del = document.createElement("button");
        del.type = "button";
        del.className = "dphoto__del";
        del.setAttribute("aria-label", S["photos.delete"]);
        del.title = S["photos.delete"];
        del.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h16"/><path d="M9 7V5h6v2"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v6M14 11v6"/></svg>';
        del.addEventListener("click", function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          if (!window.confirm(S["photos.confirm"])) return;
          del.disabled = true;
          onDelete(p);
        });
        fig.appendChild(del);
      }
      host.appendChild(fig);
    });
  }

  /* مسح صورة ثم تحديث الشاشة اللي إحنا فيها */
  function deletePhotoHandler(p) {
    return window.AYData.deletePhoto(p).then(function () {
      return loadClient();
    }).then(function () {
      var h = (location.hash || "").replace("#", "");
      if (h.indexOf("day/") === 0) renderDay(h.slice(4));
      else if (h === "photos") renderPhotos();
      else if (h === "client") renderClient();
    }).catch(function () {});
  }

  /* ---------- loading + rendering ---------- */
  function loadClient() {
    return window.AYData.getClient().then(function (c) {
      /* أي سجل مش بتاع الحساب المفتوح بيترمي */
      if (c && state.session && state.session.user && !state.coach && c.id && c.id !== state.session.user.id) c = null;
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

  function assessmentURL() {
    var uid = (state.session && state.session.user && state.session.user.id) || (state.client && state.client.id) || "";
    var c = state.client || {};
    var qs = [];
    if (uid) qs.push("cid=" + encodeURIComponent(uid));
    if (c.name) qs.push("n=" + encodeURIComponent(c.name));
    if (c.phone) qs.push("p=" + encodeURIComponent(c.phone));
    return "../assessment.html" + (qs.length ? "?" + qs.join("&") : "");
  }

  /* العميل اللي اتحط في حسابه: أول حاجة يشوفها هي التقييم */
  function renderAssessCard() {
    var card = q('[data-hook="assessCard"]');
    if (!card) return;
    var show = state.mode === "live" && !!state.session && !state.coach;
    card.hidden = !show;
    if (!show) return;
    setText(q('[data-hook="assessTitle"]'), S["assess.title"]);
    setText(q('[data-hook="assessLead"]'), S["assess.lead"]);
    var btn = q('[data-hook="assessBtn"]');
    if (btn) { btn.setAttribute("href", assessmentURL()); setText(btn, S["assess.btn"]); }
    var hint = q('[data-hook="assessHint"]');
    if (hint) setText(hint, S["assess.pending"]);
    var done = q('[data-hook="assessDone"]');
    if (done) done.hidden = true;
    if (!window.AYData || !window.AYData.mySubmission) return;
    window.AYData.mySubmission().then(function (row) {
      if (!row) return;
      if (done) { done.hidden = false; setText(done, S["assess.done"]); }
      if (btn) setText(btn, S["assess.openAgain"]);
      if (hint) setText(hint, "");
    }).catch(function () {});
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
    var todayRow = state.checkins.filter(function (x) { return x.date === todayLocal(); })[0];
    state.water = todayRow ? todayRow.waterCups : 0;
    state.waterMl = todayRow ? (todayRow.waterMl != null ? todayRow.waterMl : (todayRow.waterCups || 0) * 250) : 0;
    setText(q('[data-hook="water"]'), fmtWater(state.waterMl));
    var wIn = q('[data-hook="inWaterVal"]');
    if (wIn) wIn.value = state.waterMl ? mlToUnit(state.waterMl, waterUnit()) : "";
    renderWaterUnits(q('[data-hook="waterUnits"]'), function () { renderHome(); });
    setText(q('[data-hook="sleep"]'), todayRow ? fmt(todayRow.sleepHours) : "0");
    /* الفترة على شاشة العميل: أسبوع / شهر / سنة / مخصص، زي ملف المدرب */
    var hpAnchor = todayLocal();
    var hpFrom = "", hpTo = hpAnchor;
    var allCk = state.checkins.filter(function (x) { return !!x.date; });
    if (homePeriod.mode === "week") hpFrom = addDaysISO(hpAnchor, -6);
    else if (homePeriod.mode === "month") hpFrom = addDaysISO(hpAnchor, -29);
    else if (homePeriod.mode === "year") hpFrom = addDaysISO(hpAnchor, -364);
    else {
      hpFrom = homePeriod.from || (allCk.length ? allCk[0].date : addDaysISO(hpAnchor, -29));
      hpTo = homePeriod.to || hpAnchor;
    }
    if (hpFrom > hpTo) { var hpSw = hpFrom; hpFrom = hpTo; hpTo = hpSw; }
    var inRangeH = allCk.filter(function (x) { return x.date >= hpFrom && x.date <= hpTo; });
    qa('[data-hook="homePeriodSeg"] .dseg__btn').forEach(function (b) {
      var on = b.getAttribute("data-period") === homePeriod.mode;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    var hpCust = q('[data-hook="homePeriodCustom"]');
    if (hpCust) hpCust.hidden = homePeriod.mode !== "custom";
    var hpF = q('[data-hook="homeFrom"]'), hpT = q('[data-hook="homeTo"]');
    if (hpF) hpF.value = hpFrom;
    if (hpT) hpT.value = hpTo;
    var hpEmpty = q('[data-hook="homePeriodEmpty"]');
    if (hpEmpty) hpEmpty.hidden = inRangeH.length > 0;
    var homeDates = inRangeH.map(function (x) { return x.date; });
    chart(q('[data-hook="chart"]'), inRangeH.map(function (x) { return Number(x.weightKg) || 0; }),
      { labels: homeDates, onPick: function (d) { location.hash = "day/" + d; route(); } });
    setText(q('[data-hook="inWater"]'), state.water);
    var si = q('[data-hook="inSleep"]');
    if (si && todayRow) si.value = todayRow.sleepHours;
    var wi = q('[data-hook="inWeight"]');
    if (wi) wi.value = todayRow ? todayRow.weightKg : (last != null ? last : "");
    var ni = q('[data-hook="inNote"]');
    if (ni) ni.value = todayRow ? (todayRow.note || "") : "";
    var saveBtn = q('[data-hook="saveLog"]');
    if (saveBtn) saveBtn.textContent = todayRow ? S["log.editBtn"] : S["log.saveBtn"];

    /* سجل النهاردة: سطر واضح + زرار تعديل بشكل ترس */
    var bar = q('[data-hook="todayBar"]');
    if (bar) {
      bar.hidden = !todayRow;
      if (todayRow) {
        var tMl = todayRow.waterMl != null ? todayRow.waterMl : (todayRow.waterCups || 0) * 250;
        setText(q('[data-hook="todayText"]'), S["today.title"] + " · " + fmt(todayRow.weightKg) + " " + S.kg +
          " · " + fmtWater(tMl) + " · " + fmt(todayRow.sleepHours) + " " + S["home.sleepUnit"]);
      }
    }

    /* ترند الماء والنوم */
    var recent = inRangeH;
    /* عنوان كل رسم بيقول الفترة اللي معروضة */
    var perName = homePeriod.mode === "week" ? S["period.week"]
      : homePeriod.mode === "month" ? S["period.month"]
      : homePeriod.mode === "year" ? S["period.year"]
      : "\u2066" + dmy(hpFrom) + " – " + dmy(hpTo) + "\u2069";
    setText(q('[data-hook="homeChartTitle"]'), S["period.weight"] + " · " + perName);
    setText(q('[data-hook="waterTrendTitle"]'), S["period.waterShort"] + " · " + perName);
    setText(q('[data-hook="sleepTrendTitle"]'), S["period.sleepShort"] + " · " + perName);
    var recentDates = recent.map(function (x) { return x.date; });
    var pickDay = function (d) { location.hash = "day/" + d; route(); };
    var wu = waterUnit();
    chart(q('[data-hook="waterChart"]'), recent.map(function (x) {
      var ml = x.waterMl != null ? x.waterMl : (Number(x.waterCups) || 0) * 250;
      return mlToUnit(ml, wu);
    }), { labels: recentDates, onPick: pickDay, title: S["period.waterShort"] + " (" + S[wu.key] + ")" });
    chart(q('[data-hook="sleepChart"]'), recent.map(function (x) { return Number(x.sleepHours) || 0; }), { labels: recentDates, onPick: pickDay, title: S["period.sleepShort"] });

    /* قايمة الأيام: كل يوم مسجل بتاريخه، والدوس عليه بيفتح تفاصيله */
    var dl = q('[data-hook="dayList"]');
    var dcard = q('[data-hook="dayListCard"]');
    if (dl) {
      dl.innerHTML = "";
      var days = state.checkins.slice().reverse();
      if (dcard) dcard.hidden = !days.length;
      if (!days.length) dl.innerHTML = '<p class="muted small">' + S["days.empty"] + "</p>";
      days.forEach(function (x) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "dday";
        b.setAttribute("data-day", x.date);
        var rowMl = x.waterMl != null ? x.waterMl : (Number(x.waterCups) || 0) * 250;
        b.innerHTML = '<span class="dday__d">' + dmy(x.date) + "</span>" +
          '<span class="dday__m">' + fmt(x.weightKg) + " " + S.kg + " · " + fmtWater(rowMl) +
          " · " + fmt(x.sleepHours) + " " + S["home.sleepUnit"] + "</span>";
        b.addEventListener("click", function () { location.hash = "day/" + x.date; route(); });
        dl.appendChild(b);
      });
    }
    renderAssessCard();
  }

  function renderPhotos() {
    photoGrid(q('[data-hook="photos"]'), state.photos, state.mode === "live" && !state.coach ? deletePhotoHandler : null);
    /* في الوضع الحقيقي الكلام عن صورك إنت، مش عن النموذج */
    var lead = q('[data-screen="photos"] .muted.small');
    if (lead && state.mode === "live") lead.textContent = S["photos.leadLive"];

    var list = (state.photos || []).slice().sort(function (a, b) {
      return String(a.takenAt || "") < String(b.takenAt || "") ? -1 : 1;
    });
    var stripCard = q('[data-hook="photoStripCard"]');
    var strip = q('[data-hook="photoStrip"]');
    if (stripCard) stripCard.hidden = list.length < 2;
    if (strip) {
      strip.innerHTML = "";
      if (list.length >= 2) {
        list.forEach(function (ph) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "dstrip__item" +
            (state.cmpA === ph.id || state.cmpB === ph.id ? " is-picked" : "");
          var im = document.createElement("img");
          im.src = ph.storagePath; im.alt = ""; im.loading = "lazy";
          var dt = document.createElement("span");
          dt.textContent = dmy(ph.takenAt);
          b.appendChild(im); b.appendChild(dt);
          b.addEventListener("click", function () {
            if (!state.cmpA) { state.cmpA = ph.id; }
            else if (!state.cmpB && ph.id !== state.cmpA) { state.cmpB = ph.id; }
            else { state.cmpA = ph.id; state.cmpB = null; }
            renderPhotos();
          });
          strip.appendChild(b);
        });
      }
    }

    var card = q('[data-hook="photosCompare"]');
    var host = q('[data-hook="photosCompareGrid"]');
    if (!card || !host) return;
    host.innerHTML = "";
    if (list.length < 2) { card.hidden = true; return; }
    card.hidden = false;
    var byId = {};
    list.forEach(function (x) { byId[x.id] = x; });
    var A = byId[state.cmpA] || list[0];
    var B = byId[state.cmpB] || list[list.length - 1];
    [[S["photos.first"], A], [S["photos.last"], B]].forEach(function (pair) {
      var fig = document.createElement("figure");
      fig.className = "dphoto";
      var img = document.createElement("img");
      img.src = pair[1].storagePath; img.alt = pair[0]; img.loading = "lazy";
      var cap = document.createElement("figcaption");
      var dt = pair[1].takenAt ? dmy(pair[1].takenAt) : "";
      var kg = "";
      (state.checkins || []).forEach(function (c) {
        if (c.date === String(pair[1].takenAt || "").slice(0, 10)) kg = " · " + fmt(c.weightKg) + " " + S.kg;
      });
      cap.textContent = (dt ? dt : pair[0]) + kg;
      fig.appendChild(img); fig.appendChild(cap);
      host.appendChild(fig);
    });
    var hint = q('[data-hook="photosCompareHint"]');
    if (hint) hint.textContent = (state.cmpA && state.cmpB) ? "" : S["photos.compareHint"];
  }

  function renderPlan() {
    if (!state.plan) return;
    setText(q('[data-hook="planName"]'), state.plan.name);
    var pl = q('[data-hook="planList"]');
    if (pl) pl.innerHTML = (state.plan.items || []).map(function (x) { return "<li>" + x + "</li>"; }).join("");
    var pm = q('[data-hook="planMeals"]');
    if (pm) pm.innerHTML = (state.plan.meals || []).map(function (x) { return "<li>" + x + "</li>"; }).join("");
  }

  /* تابات لوحة المدرب: العملاء / قايمة الانتظار / الدعوات */
  function setCoachTab(name) {
    qa("[data-coach-tab]").forEach(function (b) {
      var on = b.getAttribute("data-coach-tab") === name;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    qa("[data-coach-panel]").forEach(function (p) {
      p.hidden = p.getAttribute("data-coach-panel") !== name;
    });
    try { localStorage.setItem("ay-coach-tab", name); } catch (e) {}
  }
  function coachTabNow() {
    var t = "clients";
    try { t = localStorage.getItem("ay-coach-tab") || "clients"; } catch (e) {}
    if (["clients", "pending", "invites"].indexOf(t) < 0) t = "clients";
    return t;
  }
  /* بحث بسيط جوه أي قايمة: بيفلتر الصفوف بالاسم أو الرقم */
  function filterList(inputHook, rowSel, emptyHook, emptyKey) {
    var inp = q('[data-hook="' + inputHook + '"]');
    if (!inp) return;
    var term = (inp.value || "").trim().toLowerCase();
    var shown = 0;
    qa(rowSel).forEach(function (row) {
      var nm = (row.getAttribute("data-row-name") || "").toLowerCase();
      var hit = !term || nm.indexOf(term) >= 0;
      row.hidden = !hit;
      if (hit) shown++;
    });
    var empty = q('[data-hook="' + emptyHook + '"]');
    if (empty) {
      if (term && !shown) { empty.hidden = false; empty.textContent = S[emptyKey]; }
      else { empty.hidden = true; empty.textContent = ""; }
    }
  }

  /* أزرار صغيرة جوه أي صف: تعديل ومسح */
  function rowActions(onEdit, onDelete, onHide, hideIcon) {
    var box = document.createElement("div");
    box.className = "drowacts";
    if (onEdit) {
      var e = document.createElement("button");
      e.type = "button"; e.className = "diconbtn";
      e.title = S["coach.editShort"]; e.setAttribute("aria-label", S["coach.editShort"]);
      e.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
      e.addEventListener("click", onEdit);
      box.appendChild(e);
    }
    if (onHide) {
      var h = document.createElement("button");
      h.type = "button"; h.className = "diconbtn";
      h.title = S["coach.hide"]; h.setAttribute("aria-label", S["coach.hide"]);
      h.innerHTML = hideIcon === "restore"
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.2A10.9 10.9 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.3 4.1"/><path d="M6.2 6.4A16.6 16.6 0 0 0 2 12s3.6 7 10 7a10.7 10.7 0 0 0 4.3-.9"/></svg>';
      h.addEventListener("click", onHide);
      box.appendChild(h);
    }
    if (onDelete) {
      var d = document.createElement("button");
      d.type = "button"; d.className = "diconbtn diconbtn--danger";
      d.title = S["coach.delete"]; d.setAttribute("aria-label", S["coach.delete"]);
      d.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>';
      d.addEventListener("click", onDelete);
      box.appendChild(d);
    }
    return box;
  }

  /* تأكيد المسح جوه القايمة نفسها */
  function askHide(host, name, onYes) {
    var old = q(".dconfirm--row");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var box = document.createElement("div");
    box.className = "dconfirm dconfirm--row";
    var p2 = document.createElement("p");
    p2.className = "small";
    p2.textContent = S["coach.hideAsk"].replace("{name}", name || "");
    var yes = document.createElement("button");
    yes.type = "button"; yes.className = "btn"; yes.textContent = S["coach.hide"];
    var no = document.createElement("button");
    no.type = "button"; no.className = "btn btn--ghost"; no.textContent = S.cancel;
    no.addEventListener("click", function () { if (box.parentNode) box.parentNode.removeChild(box); });
    yes.addEventListener("click", function () { yes.disabled = true; no.disabled = true; onYes(box); });
    var acts = document.createElement("div");
    acts.className = "invacts";
    acts.appendChild(yes); acts.appendChild(no);
    box.appendChild(p2); box.appendChild(acts);
    host.parentNode.insertBefore(box, host.nextSibling);
    return box;
  }

  function askDelete(host, name, onYes) {
    var old = q(".dconfirm--row");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var box = document.createElement("div");
    box.className = "dconfirm dconfirm--row";
    var p2 = document.createElement("p");
    p2.className = "small";
    p2.textContent = S["coach.deleteAsk"].replace("{name}", name || "");
    var yes = document.createElement("button");
    yes.type = "button"; yes.className = "btn ddanger__go"; yes.textContent = S["coach.deleteYes"];
    var no = document.createElement("button");
    no.type = "button"; no.className = "btn btn--ghost"; no.textContent = S.cancel;
    no.addEventListener("click", function () { if (box.parentNode) box.parentNode.removeChild(box); });
    yes.addEventListener("click", function () { yes.disabled = true; no.disabled = true; onYes(box); });
    var acts = document.createElement("div");
    acts.className = "invacts";
    acts.appendChild(yes); acts.appendChild(no);
    box.appendChild(p2); box.appendChild(acts);
    host.parentNode.insertBefore(box, host.nextSibling);
    return box;
  }

  /* المسح فشل: بنقول له ليه وبنوديه على صفحة الصلاحيات، مش بنسكت */
  function deleteFailed(box, err) {
    if (!box || !box.parentNode) return;
    var old = box.querySelector(".dconfirm__err");
    if (old) return;
    var p3 = document.createElement("p");
    p3.className = "small dconfirm__err";
    p3.textContent = S["del.blocked"];
    box.appendChild(p3);
    /* نص الخطأ زي ما رجع من قاعدة البيانات — ده اللي بيقولنا السبب الحقيقي */
    var raw = (err && (err.message || err.error_description)) || "";
    if (raw) {
      var pre = document.createElement("p");
      pre.className = "small dconfirm__raw";
      pre.textContent = raw;
      box.appendChild(pre);
    }
    var a2 = document.createElement("a");
    a2.className = "btn btn--ghost";
    a2.href = "../demo/sql/coach-delete.html";
    a2.textContent = S["del.fix"];
    box.appendChild(a2);
    var yes = box.querySelector(".ddanger__go");
    if (yes) yes.disabled = false;
    var no = box.querySelector(".btn--ghost");
    if (no) no.disabled = false;
  }

  /* صورة كبيرة: تتكبّر وتتصغّر وتتسحب */
  function openLightbox(src, caption) {
    var ov = document.createElement("div");
    ov.className = "dlb";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.innerHTML = '<div class="dlb__bar"><span class="dlb__cap"></span>' +
      '<button type="button" class="dlb__btn" data-lb="out" aria-label="' + S["photos.zoomOut"] + '">−</button>' +
      '<button type="button" class="dlb__btn" data-lb="in" aria-label="' + S["photos.zoomIn"] + '">+</button>' +
      '<button type="button" class="dlb__btn" data-lb="close" aria-label="' + S["photos.close"] + '">×</button></div>' +
      '<div class="dlb__stage"><img class="dlb__img" alt=""></div>';
    var img = ov.querySelector(".dlb__img");
    img.src = src;
    setText(ov.querySelector(".dlb__cap"), caption || "");
    var scale = 1, tx = 0, ty = 0, pinch = null, drag = null;
    function apply() { img.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + scale + ")"; }
    function zoom(d) { scale = Math.min(6, Math.max(1, scale + d)); if (scale === 1) { tx = 0; ty = 0; } apply(); }
    function dist(t) { var dx = t[0].clientX - t[1].clientX, dy = t[0].clientY - t[1].clientY; return Math.max(1, Math.sqrt(dx * dx + dy * dy)); }
    function close() {
      if (ov.parentNode) ov.parentNode.removeChild(ov);
      document.removeEventListener("keydown", onKey);
    }
    function onKey(ev) { if (ev.key === "Escape") close(); }
    ov.querySelector('[data-lb="in"]').addEventListener("click", function () { zoom(0.5); });
    ov.querySelector('[data-lb="out"]').addEventListener("click", function () { zoom(-0.5); });
    ov.querySelector('[data-lb="close"]').addEventListener("click", close);
    ov.addEventListener("click", function (ev) { if (ev.target === ov || ev.target.className === "dlb__stage") close(); });
    document.addEventListener("keydown", onKey);
    img.addEventListener("pointerdown", function (ev) {
      if (scale <= 1) return;
      drag = { x: ev.clientX, y: ev.clientY, tx: tx, ty: ty };
      try { img.setPointerCapture(ev.pointerId); } catch (e) {}
    });
    img.addEventListener("pointermove", function (ev) {
      if (!drag) return;
      tx = drag.tx + (ev.clientX - drag.x); ty = drag.ty + (ev.clientY - drag.y); apply();
    });
    img.addEventListener("pointerup", function () { drag = null; });
    img.addEventListener("pointercancel", function () { drag = null; });
    ov.addEventListener("wheel", function (ev) { ev.preventDefault(); zoom(ev.deltaY < 0 ? 0.3 : -0.3); }, { passive: false });
    ov.addEventListener("touchstart", function (ev) { if (ev.touches.length === 2) pinch = { d: dist(ev.touches), s: scale }; }, { passive: true });
    ov.addEventListener("touchmove", function (ev) {
      if (ev.touches.length === 2 && pinch) {
        ev.preventDefault();
        scale = Math.min(6, Math.max(1, pinch.s * (dist(ev.touches) / pinch.d)));
        if (scale === 1) { tx = 0; ty = 0; }
        apply();
      }
    }, { passive: false });
    ov.addEventListener("touchend", function () { pinch = null; }, { passive: true });
    document.body.appendChild(ov);
    apply();
  }

  /* بحث في عملاء المدرب: بيفلتر القايمة وبيفتح ملف العميل */
  function applyClientSearch() {
    var inp = q('[data-hook="coachSearch"]');
    var res = q('[data-hook="coachSearchRes"]');
    if (!inp) return;
    var term = (inp.value || "").trim().toLowerCase();
    qa(".dclientrow").forEach(function (row) {
      var b = row.querySelector(".dclient");
      var nm = ((b && b.getAttribute("data-client-name")) || "").toLowerCase();
      row.hidden = !!(term && nm.indexOf(term) < 0);
    });
    if (!res) return;
    res.innerHTML = "";
    if (!term) return;
    var hits = (state.clients || []).filter(function (c) {
      return ((c.name || "") + " " + (c.phone || "")).toLowerCase().indexOf(term) >= 0;
    }).slice(0, 6);
    if (!hits.length) { res.innerHTML = '<p class="muted small">' + S["coach.noMatch"] + "</p>"; return; }
    hits.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "dday";
      b.innerHTML = '<span class="dday__d">' + c.name + "</span><span class=\"dday__m\">" +
        (c.age || "") + " " + S.years + " · " + (c.heightCm || "—") + " " + S.cm + "</span>";
      b.addEventListener("click", function () { selectedClientId = c.id; location.hash = "client"; route(); });
      res.appendChild(b);
    });
  }

  function bindCoachSearch() {
    var inp = q('[data-hook="coachSearch"]');
    if (!inp || inp.getAttribute("data-bound") === "1") { applyClientSearch(); return; }
    inp.setAttribute("data-bound", "1");
    inp.setAttribute("aria-label", S["coach.search"]);
    inp.setAttribute("placeholder", S["coach.search"]);
    inp.addEventListener("input", applyClientSearch);
    applyClientSearch();
  }

  /* رسالة تفضل ظاهرة فوق لوحة المدرب (زي نتيجة المسح) */
  function coachNotice(text) {
    var n = q('[data-hook="coachNotice"]');
    if (!n) return;
    n.hidden = false;
    n.textContent = text;
    try { n.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {}
  }

  /* تعديل صف في قايمة الانتظار: الاسم والرقم */
  function editPendingRow(row, r) {
    var old = q(".dedit--pending");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var box = document.createElement("div");
    box.className = "dedit dedit--pending";
    box.innerHTML = '<label class="dlabel">' + S["client.name"] + '</label>' +
      '<input class="dinput" type="text" data-e="name">' +
      '<label class="dlabel">' + S["client.phone"] + '</label>' +
      '<input class="dinput" type="tel" inputmode="tel" data-e="phone">' +
      '<div class="invacts"><button type="button" class="btn" data-e="save">' + S["client.save"] + '</button>' +
      '<button type="button" class="btn btn--ghost" data-e="cancel">' + S.cancel + '</button></div>';
    row.parentNode.insertBefore(box, row.nextSibling);
    box.querySelector('[data-e="name"]').value = r.name || "";
    box.querySelector('[data-e="phone"]').value = r.phone || "";
    box.querySelector('[data-e="cancel"]').addEventListener("click", function () { box.parentNode && box.parentNode.removeChild(box); });
    box.querySelector('[data-e="save"]').addEventListener("click", function (ev) {
      ev.currentTarget.disabled = true;
      window.AYDataLive.updateClient(r.id, {
        name: (box.querySelector('[data-e="name"]').value || "").trim(),
        phone: (box.querySelector('[data-e="phone"]').value || "").trim()
      }).then(function () {
        box.parentNode && box.parentNode.removeChild(box);
        renderPendingList(); renderCoach();
      }, function () { ev.currentTarget.disabled = false; });
    });
  }

  /* تعديل دعوة: الاسم والرقم */
  function editInviteRow(row, r) {
    var old = q(".dedit--invite");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var box = document.createElement("div");
    box.className = "dedit dedit--invite";
    box.innerHTML = '<label class="dlabel">' + S["coach.invNameShort"] + '</label>' +
      '<input class="dinput" type="text" data-e="label">' +
      '<label class="dlabel">' + S["coach.invPhoneShort"] + '</label>' +
      '<input class="dinput" type="tel" inputmode="tel" data-e="phone">' +
      '<div class="invacts"><button type="button" class="btn" data-e="save">' + S["client.save"] + '</button>' +
      '<button type="button" class="btn btn--ghost" data-e="cancel">' + S.cancel + '</button></div>';
    row.parentNode.insertBefore(box, row.nextSibling);
    box.querySelector('[data-e="label"]').value = r.label || "";
    box.querySelector('[data-e="phone"]').value = r.phone || "";
    box.querySelector('[data-e="cancel"]').addEventListener("click", function () { box.parentNode && box.parentNode.removeChild(box); });
    box.querySelector('[data-e="save"]').addEventListener("click", function (ev) {
      ev.currentTarget.disabled = true;
      window.AYDataLive.updateInvite(r.token, {
        label: (box.querySelector('[data-e="label"]').value || "").trim(),
        phone: (box.querySelector('[data-e="phone"]').value || "").trim()
      }).then(function () {
        box.parentNode && box.parentNode.removeChild(box);
        renderInvites();
      }, function () { ev.currentTarget.disabled = false; });
    });
  }

  /* تعديل يوم من أيام العميل: التاريخ والوزن والماء والنوم والملاحظة */
  function openEntryEditor(host, x, clientId, after) {
    var old = q(".dedit--entry");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var box = document.createElement("div");
    box.className = "dedit dedit--entry";
    box.innerHTML =
      '<label class="dlabel">' + S["client.date"] + '</label>' +
      '<input class="dinput" type="date" data-e="date">' +
      '<label class="dlabel">' + S["log.weight"] + '</label>' +
      '<input class="dinput" type="number" step="0.1" inputmode="decimal" data-e="weight">' +
      '<label class="dlabel">' + S["log.water"] + '</label>' +
      '<div class="dwater"><input class="dinput dwater__val" type="number" step="0.1" min="0" inputmode="decimal" data-e="water">' +
      '<div class="dwater__units" data-e="waterUnits"></div></div>' +
      '<p class="dwater__err" data-e="waterErr" role="alert" hidden></p>' +
      '<label class="dlabel">' + S["log.sleep"] + '</label>' +
      '<input class="dinput" type="number" step="0.5" inputmode="decimal" data-e="sleep">' +
      '<label class="dlabel">' + S["client.note"] + '</label>' +
      '<input class="dinput" type="text" data-e="note">' +
      '<div class="invacts"><button type="button" class="btn" data-e="save">' + S["client.save"] + '</button>' +
      '<button type="button" class="btn btn--ghost" data-e="cancel">' + S.cancel + '</button></div>' +
      '<p class="note" data-e="msg" hidden></p>';
    host.parentNode.insertBefore(box, host.nextSibling);
    var rowMl = x.waterMl != null ? x.waterMl : (Number(x.waterCups) || 0) * 250;
    box.querySelector('[data-e="date"]').value = x.date || "";
    box.querySelector('[data-e="weight"]').value = x.weightKg != null ? x.weightKg : "";
    box.setAttribute("data-ml", String(rowMl || 0));
    box.querySelector('[data-e="water"]').value = rowMl ? mlToUnit(rowMl, waterUnit()) : "";
    renderWaterUnits(box.querySelector('[data-e="waterUnits"]'), function () {
      var ml = Number(box.getAttribute("data-ml")) || 0;
      box.querySelector('[data-e="water"]').value = ml ? mlToUnit(ml, waterUnit()) : "";
      var err = box.querySelector('[data-e="waterErr"]');
      if (err) err.hidden = true;
    });
    var wIn = box.querySelector('[data-e="water"]');
    wIn.addEventListener("input", function () {
      var err = box.querySelector('[data-e="waterErr"]');
      if (err) err.hidden = true;
    });
    box.querySelector('[data-e="sleep"]').value = x.sleepHours != null ? x.sleepHours : "";
    box.querySelector('[data-e="note"]').value = x.note || "";
    box.querySelector('[data-e="cancel"]').addEventListener("click", function () { box.parentNode && box.parentNode.removeChild(box); });
    box.querySelector('[data-e="save"]').addEventListener("click", function (ev) {
      var btn = ev.currentTarget;
      var msg = box.querySelector('[data-e="msg"]');
      if (msg) msg.hidden = true;
      /* الماء بالوحدة اللي اختارها، وبيتحفظ مللي في قاعدة البيانات */
      var wVal = box.querySelector('[data-e="water"]').value;
      var u = waterUnit();
      var amountMl = 0;
      if (String(wVal).trim() !== "") {
        var wc = validateWater(wVal, u.k);
        if (!wc.valid) {
          var eBox = box.querySelector('[data-e="waterErr"]');
          if (eBox) {
            eBox.hidden = false;
            eBox.textContent = wc.code === "range"
              ? S["water.errRange"].replace("{min}", wc.min).replace("{max}", wc.max).replace("{unit}", S[u.key])
              : wc.code === "step"
                ? S["water.errStep"].replace("{step}", wc.step).replace("{nearest}", wc.nearest).replace("{unit}", S[u.key])
                : S["water.errInvalid"];
          }
          return;
        }
        amountMl = wc.amountMl;
      }
      btn.disabled = true;
      var newDate = box.querySelector('[data-e="date"]').value || x.date;
      var data = {
        date: newDate,
        weightKg: parseFloat(box.querySelector('[data-e="weight"]').value),
        waterMl: amountMl,
        sleepHours: parseFloat(box.querySelector('[data-e="sleep"]').value) || 0,
        note: (box.querySelector('[data-e="note"]').value || "").trim()
      };
      window.AYData.addCheckin(clientId, data).then(function () {
        /* لو التاريخ اتغير، السجل القديم بيتشال عشان ميبقاش فيه يومين */
        if (newDate !== x.date && x.id && window.AYDataLive && window.AYDataLive.deleteCheckin) {
          return window.AYDataLive.deleteCheckin(x.id);
        }
        return null;
      }).then(function () {
        box.parentNode && box.parentNode.removeChild(box);
        if (typeof after === "function") after();
        else renderClient();
      }, function (err) {
        btn.disabled = false;
        var m2 = box.querySelector('[data-e="msg"]');
        if (m2) {
          m2.hidden = false;
          m2.textContent = "";
          var l1 = document.createElement("span");
          l1.textContent = S["save.blocked"] || "";
          var l2 = document.createElement("span");
          l2.setAttribute("dir", "ltr");
          l2.style.display = "block";
          l2.style.textAlign = "left";
          l2.style.fontSize = ".78rem";
          l2.style.opacity = ".85";
          l2.style.marginTop = "4px";
          l2.textContent = (err && err.message) || "";
          m2.appendChild(l1);
          m2.appendChild(l2);
        }
      });
    });
  }

  function renderCoach() {
    /* لوحة المدرب لل مدرب بس: أي حد تاني يشوف سطر واحد يقول له سجّل دخول */
    if (state.mode === "live" && !state.coach) {
      var host0 = q('[data-screen="coach"]');
      if (host0) {
        host0.innerHTML = '<div class="card"><p class="muted" style="margin:0 0 12px">' + S["coach.signin"] + "</p>" +
          '<button class="btn btn--block" type="button" id="coachSigninBtn">' + S["coach.signinBtn"] + "</button></div>";
        var b0 = document.getElementById("coachSigninBtn");
        if (b0) b0.addEventListener("click", function () { location.hash = "signin"; route(); });
      }
      return Promise.resolve();
    }
    return Promise.all([window.AYData.coachSummary(), window.AYData.listClients(true)]).then(function (res) {
      state.summary = res[0];
      var allClients = res[1] || [];
      state.hiddenClients = allClients.filter(function (c) { return c.status === "archived"; });
      state.clients = allClients.filter(function (c) { return c.status !== "archived"; });
      setText(q('[data-hook="coachTotal"]'), state.summary.totalClients);
      setText(q('[data-hook="coachToday"]'), state.summary.checkinsToday);
      var list = q('[data-hook="clients"]');
      if (!list) return;
      list.innerHTML = "";
      renderSubs();
      renderInvites();
      renderPendingList();
      var tog = q('[data-hook="hiddenToggle"]');
      if (tog) {
        tog.hidden = !state.hiddenClients.length && !showHiddenClients;
        tog.textContent = showHiddenClients ? S["coach.backList"] : (S["coach.hidden"] + " (" + state.hiddenClients.length + ")");
      }
      var rowsToShow = showHiddenClients ? state.hiddenClients : state.clients;
      if (!rowsToShow.length) {
        list.innerHTML = '<p class="muted small">' + (showHiddenClients ? S["coach.hiddenEmpty"] : "") + "</p>";
      }
      rowsToShow.forEach(function (c) {
        var wrap = document.createElement("div");
        wrap.className = "dclientrow";
        var b = document.createElement("button");
        b.type = "button";
        b.className = "dclient";
        b.setAttribute("data-client-id", c.id);
        b.setAttribute("data-client-name", c.name || "");
        var pending = c.approved === false;
        b.innerHTML = '<span><span class="dn">' + c.name + (pending ? ' <span class="dbadge">' + S["coach.pendingBadge"] + "</span>" : "") +
          '</span><br><span class="dm">' + (c.age || "—") + " " + S.years + " · " + (c.heightCm || "—") + " " + S.cm + "</span></span>" +
          '<span class="dd">' + S["coach.last"] + ": " + relDate(c.lastCheckinDate) + "</span>";
        b.addEventListener("click", function () { selectedClientId = c.id; location.hash = "client"; });
        wrap.appendChild(b);
        wrap.appendChild(rowActions(
          showHiddenClients ? null : function () { selectedClientId = c.id; editFocus = true; location.hash = "client"; route(); },
          showHiddenClients ? null : function () {
            askDelete(wrap, c.name, function (box) {
              window.AYDataLive.deleteClient(c.id).then(function (res) {
                if (box.parentNode) box.parentNode.removeChild(box);
                coachNotice(S["client.deletedLine"].replace("{photos}", res.photos || 0).replace("{checkins}", res.checkins || 0));
                renderCoach();
              }, function (err) { deleteFailed(box, err); });
            });
          },
          showHiddenClients
            ? function () {
                window.AYDataLive.updateClient(c.id, { status: "active" }).then(function () { showHiddenClients = false; renderCoach(); },
                  function (err) { coachNotice((err && err.message) || S["del.blockedShort"]); });
              }
            : function () {
                askHide(wrap, c.name, function (box) {
                  window.AYDataLive.updateClient(c.id, { status: "archived" }).then(function () {
                    if (box.parentNode) box.parentNode.removeChild(box);
                    renderCoach();
                  }, function (err) {
                    if (box.parentNode) box.parentNode.removeChild(box);
                    coachNotice((err && err.message) || S["del.blockedShort"]);
                  });
                });
              },
          showHiddenClients ? "restore" : null
        ));
        if (pending) wrap.appendChild(approveButton(c.id, function () { renderCoach(); renderPendingList(); }));
        list.appendChild(wrap);
      });
      bindCoachSearch();
      qa('[data-hook="buildStamp"]').forEach(function (el) { el.textContent = (S.build || "build") + " " + BUILD; });
      bindCoachTabs();
      setCoachTab(coachTabNow());
      filterList("pendingSearch", '[data-hook="pendingList"] .dclient', "pendingNoMatch", "coach.noMatchPending");
      filterList("inviteSearch", '[data-hook="invList"] .invrow', "inviteNoMatch", "coach.noMatchInvite");
    });
  }

  function bindCoachTabs() {
    var t1 = q('[data-hook="hiddenToggle"]');
    if (t1 && t1.getAttribute("data-bound") !== "1") {
      t1.setAttribute("data-bound", "1");
      t1.addEventListener("click", function () { showHiddenClients = !showHiddenClients; renderCoach(); });
    }
    var t2 = q('[data-hook="hiddenInvToggle"]');
    if (t2 && t2.getAttribute("data-bound") !== "1") {
      t2.setAttribute("data-bound", "1");
      t2.addEventListener("click", function () { showHiddenInvites = !showHiddenInvites; renderInvites(); });
    }
    qa("[data-coach-tab]").forEach(function (b) {
      if (b.getAttribute("data-bound") === "1") return;
      b.setAttribute("data-bound", "1");
      b.addEventListener("click", function () { setCoachTab(b.getAttribute("data-coach-tab")); });
    });
    [["pendingSearch", '[data-hook="pendingList"] .dclient', "pendingNoMatch", "coach.noMatchPending"],
     ["inviteSearch", '[data-hook="invList"] .invrow', "inviteNoMatch", "coach.noMatchInvite"]].forEach(function (cfg) {
      var inp = q('[data-hook="' + cfg[0] + '"]');
      if (!inp || inp.getAttribute("data-bound") === "1") return;
      inp.setAttribute("data-bound", "1");
      inp.addEventListener("input", function () { filterList(cfg[0], cfg[1], cfg[2], cfg[3]); });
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

  /* فهرس أسئلة التقييم: الترتيب والصياغة زي الفورم الأصلي بالظبط */
  function assessForm() {
    var byId = {}, order = [];
    try {
      var A = window.ASSESSMENT;
      if (A && A.steps) A.steps.forEach(function (st) {
        (st.qs || []).forEach(function (q) {
          if (!q || !q.id || byId[q.id]) return;
          byId[q.id] = q;
          order.push(q.id);
        });
      });
    } catch (e) {}
    return { byId: byId, order: order };
  }

  function renderSubs() {
    var host = q('[data-hook="subs"]');
    if (!host) return Promise.resolve();
    if (state.mode !== "live" || !state.coach) { host.innerHTML = '<p class="muted small">' + S["sub.empty"] + "</p>"; return Promise.resolve(); }
    return window.AYData.listSubmissions().then(function (rows) {
      state.subs = rows || [];
      host.innerHTML = "";
      if (!state.subs.length) { host.innerHTML = '<p class="muted small">' + S["sub.empty"] + "</p>"; return; }
      var byId = {};
      (state.clients || []).forEach(function (c) { byId[c.id] = c; });
      state.subs.forEach(function (r) {
        var wrap = document.createElement("div");
        wrap.className = "dclientrow";
        var b = document.createElement("button");
        b.type = "button";
        b.className = "dclient";
        var linked = (r.client_id && byId[r.client_id]) ? byId[r.client_id].name : "";
        var meta = (r.phone || "") + (linked ? " · " + S["coach.linked"] + ": " + linked : "");
        b.innerHTML = '<span><span class="dn">' + (r.name || "—") + '</span><br><span class="dm">' + meta + "</span></span>" +
          '<span class="dd">' + dmy(r.created_at) + "</span>";
        b.addEventListener("click", function () { location.hash = "sub/" + r.id; });
        wrap.appendChild(b);
        wrap.appendChild(rowActions(null, function () {
          askDelete(wrap, (r.name || S["coach.subs"]), function (box) {
            window.AYDataLive.deleteSubmission(r.id).then(function (res) {
              if (box.parentNode) box.parentNode.removeChild(box);
              coachNotice(S["sub.deletedLine"].replace("{photos}", (res && res.photos) || 0));
              renderSubs();
            }, function (err) { deleteFailed(box, err); });
          });
        }));
        host.appendChild(wrap);
      });
    }).catch(function () { host.innerHTML = '<p class="muted small">' + S["sub.empty"] + "</p>"; });
  }

  /* ---------- البروجريس: شاشة لكل عميل ---------- */
  function pgNum(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function pgProg() {
    var p = state.pgData || {};
    return {
      meas: p.meas || {},
      goals: p.goals || {},
      intake: (p.intake && p.intake.date === todayLocal()) ? p.intake : { date: todayLocal(), cal: 0, protein: 0, carbs: 0, fats: 0 }
    };
  }
  function pgPct(v, goal) { return goal > 0 ? Math.max(0, Math.min(100, (v / goal) * 100)) : 0; }
  function pgBar(sel, v, goal) { var el = q(sel); if (el) el.style.width = pgPct(v, goal).toFixed(1) + "%"; }
  function pgRing(sel, pct) { var el = q(sel); if (el) el.style.setProperty("--pct", Math.round(pct) + "%"); }

  function renderProgress() {
    if (state.mode === "live" && !state.coach) { location.hash = "home"; return Promise.resolve(); }
    var id = selectedClientId || (state.coach && state.clients[0] && state.clients[0].id);
    if (!id) return Promise.resolve();
    var setup = q('[data-hook="pgSetup"]'); if (setup) setup.hidden = true;
    var msg = q('[data-hook="pgMsg"]'); if (msg) { msg.hidden = true; msg.textContent = ""; }
    var readProg = (window.AYData && window.AYData.getProgress) ? window.AYData.getProgress(id) : Promise.resolve({});
    return Promise.all([window.AYData.getClient(id), window.AYData.listCheckins(id).catch(function () { return []; }), readProg.catch(function (e) {
      if (e && e.code === "no_progress_table") { state.pgNoTable = true; return {}; }
      state.pgNoTable = false; return {};
    })]).then(function (res) {
      var c = res[0] || {}, cks = (res[1] || []).slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
      state.pgData = res[2] || {};
      var prog = pgProg();
      if (setup) setup.hidden = !state.pgNoTable;

      /* الاسم والصورة الرمزية */
      var name = c.name || "—";
      setText(q('[data-hook="pgWho"]'), name);
      setText(q('[data-hook="pgSideName"]'), name);
      var parts = String(name).trim().split(/\s+/).filter(function (x) { return x; });
      var initials = (parts[0] || "?").charAt(0) + (parts[1] ? parts[1].charAt(0) : "");
      setText(q('[data-hook="pgSideAv"]'), initials.toUpperCase());

      /* الفترة + السلسلة + الهدف */
      var firstD = cks.length ? cks[0].date : null, lastD = cks.length ? cks[cks.length - 1].date : null;
      setText(q('[data-hook="pgPeriod"]'), firstD ? (dmy(firstD) + " — " + dmy(lastD)) : S["pg.noRange"]);
      var streak = 0, seen = {};
      cks.forEach(function (x) { seen[x.date] = 1; });
      var probe = todayLocal();
      while (seen[probe]) {
        streak++;
        var d = new Date(probe + "T12:00:00");
        d.setDate(d.getDate() - 1);
        probe = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
        if (streak > 400) break;
      }
      var streakEl = q('[data-hook="pgStreakPill"]');
      if (streakEl) { streakEl.hidden = !streak; if (streak) streakEl.textContent = S["pg.streak"].replace("{x}", streak); }
      var targetW = pgNum(c.targetWeightKg || c.targetWeight || c.goalWeight || 0);
      var goalEl = q('[data-hook="pgGoalPill"]');
      if (goalEl) { goalEl.hidden = !targetW; if (targetW) goalEl.textContent = S["pg.goalPill"].replace("{x}", fmt(targetW) + " " + S.kg); }

      /* الأرقام الأساسية */
      var w = cks.map(function (x) { return Number(x.weightKg) || 0; }).filter(function (v) { return v > 0; });
      var last = w.length ? w[w.length - 1] : null;
      var first = w.length ? w[0] : null;
      var weekAgo = w.length > 1 ? w[Math.max(0, w.length - 2)] : null;
      setText(q('[data-hook="pgWeight"]'), last != null ? fmt(last) + " " + S.kg : "—");
      setText(q('[data-hook="pgDelta"]'), (last != null && weekAgo != null) ? ((last - weekAgo > 0 ? "+" : "") + fmt(last - weekAgo) + " " + S.kg) : "—");

      var today = cks.filter(function (x) { return x.date === todayLocal(); })[0] || null;
      var todayMl = today ? (today.waterMl != null ? today.waterMl : (Number(today.waterCups) || 0) * 250) : 0;
      var todaySleep = today ? pgNum(today.sleepHours) : 0;
      var u = waterUnit();

      setText(q('[data-hook="pgWaist"]'), prog.meas.waist ? fmt(prog.meas.waist) + " " + S.cm : "—");
      setText(q('[data-hook="pgWaistChg"]'), prog.meas.waist ? S["pg.lastMeasure"] : S["pg.noMeasure"]);
      setText(q('[data-hook="pgWater"]'), fmtWater(todayMl));
      setText(q('[data-hook="pgSleep"]'), todaySleep ? fmt(todaySleep) + " " + S["home.sleepUnit"] : "—");
      setText(q('[data-hook="pgCal"]'), prog.intake.cal ? fmt(prog.intake.cal) : "—");

      /* مقاسات الجسم حول المجسم */
      var measHooks = [["pgMChest", "chest"], ["pgMWaist", "waist"], ["pgMHips", "hips"], ["pgMArms", "arms"], ["pgMThighs", "thighs"]];
      measHooks.forEach(function (pair) {
        var v = prog.meas[pair[1]];
        setText(q('[data-hook="' + pair[0] + '"]'), v ? fmt(v) + " " + S.cm : "—");
      });
      var h = pgNum(c.heightCm);
      setText(q('[data-hook="pgHeight"]'), h ? fmt(h) + " " + S.cm : "—");
      var bmi = (h > 0 && last != null) ? last / Math.pow(h / 100, 2) : 0;
      setText(q('[data-hook="pgBmi"]'), bmi ? bmi.toFixed(1) : "—");
      setText(q('[data-hook="pgBmiTag"]'), bmi ? (bmi < 18.5 ? S["pg.bmiLow"] : bmi < 25 ? S["pg.bmiOk"] : bmi < 30 ? S["pg.bmiHigh"] : S["pg.bmiObese"]) : "");
      setText(q('[data-hook="pgFat"]'), prog.meas.fat ? fmt(prog.meas.fat) + "%" : "—");

      /* الكالوري والماكروز */
      var g = prog.goals;
      var calGoal = pgNum(g.cal), proGoal = pgNum(g.protein), carbGoal = pgNum(g.carbs), fatGoal = pgNum(g.fats);
      var cal = pgNum(prog.intake.cal), pro = pgNum(prog.intake.protein), carb = pgNum(prog.intake.carbs), fat = pgNum(prog.intake.fats);
      var calPct = pgPct(cal, calGoal);
      setText(q('[data-hook="pgCalPct"]'), Math.round(calPct) + "%");
      var arc = q('[data-hook="pgCalArc"]');
      if (arc) arc.setAttribute("stroke-dashoffset", String(Math.round(326 - (326 * calPct / 100))));
      setText(q('[data-hook="pgCalTxt"]'), fmt(cal) + " / " + (calGoal ? fmt(calGoal) : "—") + " " + S["pg.kcal"]);
      setText(q('[data-hook="pgProteinTxt"]'), fmt(pro) + " / " + (proGoal ? fmt(proGoal) : "—"));
      setText(q('[data-hook="pgCarbsTxt"]'), fmt(carb) + " / " + (carbGoal ? fmt(carbGoal) : "—"));
      setText(q('[data-hook="pgFatsTxt"]'), fmt(fat) + " / " + (fatGoal ? fmt(fatGoal) : "—"));
      pgBar('[data-hook="pgProteinBar"]', pro, proGoal);
      pgBar('[data-hook="pgCarbsBar"]', carb, carbGoal);
      pgBar('[data-hook="pgFatsBar"]', fat, fatGoal);

      /* المايه والنوم */
      var waterGoalMl = pgNum(g.waterMl) || 2500;
      var sleepGoal = pgNum(g.sleepH) || 8;
      var wp = pgPct(todayMl, waterGoalMl), sp = pgPct(todaySleep, sleepGoal);
      pgRing('[data-hook="pgWaterRing"]', wp);
      pgRing('[data-hook="pgSleepRing"]', sp);
      setText(q('[data-hook="pgWaterPct"]'), Math.round(wp) + "%");
      setText(q('[data-hook="pgSleepPct"]'), Math.round(sp) + "%");
      setText(q('[data-hook="pgWaterVal"]'), fmtWater(todayMl) + " / " + fmtWater(waterGoalMl));
      setText(q('[data-hook="pgSleepVal"]'), fmt(todaySleep) + " / " + fmt(sleepGoal) + " " + S["home.sleepUnit"]);
      setText(q('[data-hook="pgWaterStatPct"]'), Math.round(wp) + "% " + S["pg.ofGoal"]);
      setText(q('[data-hook="pgSleepStatPct"]'), Math.round(sp) + "% " + S["pg.ofGoal"]);
      setText(q('[data-hook="pgCalStatPct"]'), Math.round(calPct) + "% " + S["pg.ofGoal"]);
      var wb = q('[data-hook="pgWaterBar"]'); if (wb) wb.style.width = wp.toFixed(1) + "%";
      var sb = q('[data-hook="pgSleepBar"]'); if (sb) sb.style.width = sp.toFixed(1) + "%";
      var cb = q('[data-hook="pgCalBarTop"]'); if (cb) cb.style.width = calPct.toFixed(1) + "%";

      /* الملاحظات */
      var leftMl = Math.max(0, waterGoalMl - todayMl);
      setText(q('[data-hook="pgInsWater"]'), wp >= 100 ? S["pg.waterDone"] : S["pg.waterLeft"].replace("{x}", fmtWater(leftMl)));
      setText(q('[data-hook="pgInsSleep"]'), sp >= 100 ? S["pg.sleepDone"] : S["pg.sleepLeft"].replace("{x}", fmt(Math.max(0, sleepGoal - todaySleep))));
      setText(q('[data-hook="pgInsCal"]'), !calGoal ? S["pg.calNoGoal"] : (cal >= calGoal ? S["pg.calDone"] : S["pg.calLeft"].replace("{x}", fmt(Math.max(0, calGoal - cal)))));

      /* سطر الصورة */
      var lost = (last != null && first != null) ? (first - last) : 0;
      setText(q('[data-hook="pgPhotoSub"]'), lost > 0 ? S["pg.photoSub"].replace("{x}", fmt(lost) + " " + S.kg) : S["pg.photoSubNone"]);

      /* الرسم */
      chart(q('[data-hook="pgChart"]'), cks.map(function (x) { return Number(x.weightKg) || 0; }),
        { labels: cks.map(function (x) { return x.date; }), w: 700, h: 176, onPick: function (d) { location.hash = "day/" + d; route(); } });

      /* الفورمات */
      var setV = function (sel, v) { var el = q(sel); if (el) el.value = (v == null || v === "") ? "" : v; };
      setV('[data-hook="pgChest"]', prog.meas.chest);
      setV('[data-hook="pgWaistIn"]', prog.meas.waist);
      setV('[data-hook="pgHips"]', prog.meas.hips);
      setV('[data-hook="pgArms"]', prog.meas.arms);
      setV('[data-hook="pgThighs"]', prog.meas.thighs);
      setV('[data-hook="pgFatIn"]', prog.meas.fat);
      setV('[data-hook="pgCalIn"]', prog.intake.cal || "");
      setV('[data-hook="pgProteinIn"]', prog.intake.protein || "");
      setV('[data-hook="pgCarbsIn"]', prog.intake.carbs || "");
      setV('[data-hook="pgFatsIn"]', prog.intake.fats || "");
      setV('[data-hook="pgCalGoalIn"]', g.cal);
      setV('[data-hook="pgProteinGoalIn"]', g.protein);
      setV('[data-hook="pgCarbsGoalIn"]', g.carbs);
      setV('[data-hook="pgFatsGoalIn"]', g.fats);
      setV('[data-hook="pgWaterGoalIn"]', g.waterMl ? mlToUnit(pgNum(g.waterMl), u) : "");
      setV('[data-hook="pgSleepGoalIn"]', g.sleepH);
      setV('[data-hook="pgSleepIn"]', todaySleep || "");
      [["pgMeasBox"], ["pgNutBox"], ["pgGoalBox"]].forEach(function (pair) {
        var box = q('[data-hook="' + pair[0] + '"]'); if (box) box.hidden = true;
      });
      state.pgClientId = id;
    }).catch(function () {
      setText(q('[data-hook="pgWho"]'), S["pg.noWeight"]);
    });
  }

  function pgSave(patch) {
    var id = state.pgClientId || selectedClientId;
    if (!id) return Promise.resolve(false);
    var cur = state.pgData || {};
    var next = {
      meas: Object.assign({}, cur.meas || {}, (patch && patch.meas) || {}),
      goals: Object.assign({}, cur.goals || {}, (patch && patch.goals) || {}),
      intake: (patch && patch.intake) || cur.intake || { date: todayLocal() }
    };
    state.pgData = next;
    return window.AYDataLive.saveProgress(id, next).then(function () {
      state.pgNoTable = false;
      var msg = q('[data-hook="pgMsg"]');
      if (msg) { msg.hidden = false; msg.textContent = S["pg.saved"]; }
      return renderProgress().then(function () { return true; });
    }, function (err) {
      if (err && err.code === "no_progress_table") {
        state.pgNoTable = true;
        var setup = q('[data-hook="pgSetup"]'); if (setup) setup.hidden = false;
        return false;
      }
      var msg2 = q('[data-hook="pgMsg"]');
      if (msg2) { msg2.hidden = false; msg2.textContent = (err && err.message) || "error"; }
      return false;
    });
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
      if (metaEl) {
        var lid = sm.client_id || (sm.answers && sm.answers._client) || "";
        var lnm = "";
        (state.clients || []).forEach(function (c) { if (c.id === lid) lnm = c.name; });
        metaEl.textContent = dmy(sm.created_at) + " " + String(sm.created_at || "").slice(11, 16) + (sm.phone ? " · " + sm.phone : "") +
          (lnm ? " · " + S["coach.linked"] + ": " + lnm : "");
      }
      var form = assessForm();
      var byQ = {};
      res.photos.forEach(function (p) {
        var k = p.questionId || "—";
        (byQ[k] = byQ[k] || []).push(p);
      });

      /* مجموعة صور سؤال واحد: خانة لكل صورة باسمها زي ما الفورم طالبها */
      function photoGroup(qid) {
        var q = form.byId[qid] || null;
        var slots = (q && q.photos) ? q.photos.slice() : [];
        var mine = (byQ[qid] || []).slice().sort(function (a, b) { return (a.slot || 0) - (b.slot || 0); });
        var total = Math.max(slots.length, mine.length ? (Math.max.apply(null, mine.map(function (p) { return p.slot || 0; })) + 1) : 0);
        if (!total) return null;
        var group = document.createElement("div");
        group.className = "dsubgroup";
        var full = q ? String(q.label || qid) : qid;
        var shortT = full.split("(")[0].split("（")[0].trim();
        if (shortT.length > 58) shortT = shortT.slice(0, 55).trim() + "…";
        var head = document.createElement("div");
        head.className = "dsubgroup__t";
        head.textContent = shortT || full;
        head.setAttribute("title", full);
        group.appendChild(head);
        var grid = document.createElement("div");
        grid.className = "dsubslots";
        if (total === 1) grid.style.gridTemplateColumns = "minmax(0,58%)";
        else if (total === 2) grid.style.gridTemplateColumns = "repeat(2,1fr)";
        for (var si = 0; si < total; si++) {
          var p = mine.filter(function (x) { return (x.slot || 0) === si; })[0];
          var cell = document.createElement(p && p.url ? "a" : "div");
          cell.className = "dslot" + (p && p.url ? "" : " dslot--empty");
          if (p && p.url) { cell.href = p.url; cell.target = "_blank"; cell.rel = "noopener"; cell.setAttribute("title", S["sub.open"]); }
          var cap = document.createElement("span");
          cap.className = "dslot__tag";
          var tagTxt = slots[si] || (S["sub.photosFor"] + " " + (si + 1));
          cap.setAttribute("title", tagTxt);
          if (tagTxt.length > 34) tagTxt = tagTxt.slice(0, 31).trim() + "…";
          cap.textContent = tagTxt;
          if (p && p.url) {
            var im = document.createElement("img");
            im.src = p.url;
            im.alt = cap.textContent;
            im.addEventListener("error", function () {
              this.parentNode.classList.add("dslot--empty");
              this.parentNode.removeChild(this);
            });
            cell.appendChild(im);
          } else {
            var none = document.createElement("span");
            none.className = "dslot__none";
            none.textContent = S["sub.slotEmpty"];
            cell.appendChild(none);
          }
          cell.appendChild(cap);
          grid.appendChild(cell);
        }
        group.appendChild(grid);
        return group;
      }

      /* كل حاجة بترتيب الفورم: سؤال، وبعده صوره أو إجابته */
      if (an) {
        an.innerHTML = "";
        var ans = sm.answers || {};
        var empty = function (v) { return v == null || v === "" || (Array.isArray(v) && !v.length); };
        var keys = form.order.concat(Object.keys(ans).filter(function (k) { return form.order.indexOf(k) < 0 && k.charAt(0) !== "_"; }));
        var seen = {};
        keys.forEach(function (k) {
          if (seen[k]) return;
          seen[k] = 1;
          var q = form.byId[k] || null;
          var v = ans[k];
          if (q && q.type === "photo") {
            var g = photoGroup(k);
            if (g) an.appendChild(g);
            return;
          }
          if (empty(v)) return;
          if (q && q.type === "measures") {
            var head2 = document.createElement("div");
            head2.className = "danswers__t";
            head2.textContent = q.label;
            an.appendChild(head2);
            /* الصورة اللي الفورم بيحطها مع المقاسات، والأرقام تحتها */
            if (q.image) {
              var mi = document.createElement("img");
              mi.className = "dmeasure__img";
              mi.src = "../" + q.image;
              mi.alt = q.label;
              mi.loading = "lazy";
              an.appendChild(mi);
            }
            var opts = (q.options || []).slice();
            var vals = Array.isArray(v) ? v : [v];
            opts.forEach(function (o, i) {
              var val = vals[i];
              if (val == null || String(val).trim() === "") return;
              var r2 = document.createElement("div");
              r2.className = "danswer danswer--measure";
              var n2 = document.createElement("div"); n2.className = "dq"; n2.textContent = o;
              var v2 = document.createElement("div"); v2.className = "da"; v2.textContent = String(val);
              r2.appendChild(n2); r2.appendChild(v2);
              an.appendChild(r2);
            });
            vals.slice(opts.length).forEach(function (extra, i2) {
              if (extra == null || String(extra).trim() === "") return;
              var r3 = document.createElement("div");
              r3.className = "danswer danswer--measure";
              var n3 = document.createElement("div"); n3.className = "dq"; n3.textContent = String(opts.length + i2 + 1);
              var v3 = document.createElement("div"); v3.className = "da"; v3.textContent = String(extra);
              r3.appendChild(n3); r3.appendChild(v3);
              an.appendChild(r3);
            });
            return;
          }
          var row = document.createElement("div");
          row.className = "danswer";
          var qq = document.createElement("div"); qq.className = "dq"; qq.textContent = q ? q.label : qLabel(k);
          var aa = document.createElement("div"); aa.className = "da"; aa.textContent = Array.isArray(v) ? v.join(" · ") : String(v);
          row.appendChild(qq); row.appendChild(aa);
          an.appendChild(row);
        });
      }
      /* كارت الصور القديم اتشال: كل صورة بقت في مكانها جوه الترتيب */
      var phCard = q('[data-hook="subPhotosCard"]');
      if (phCard) phCard.hidden = true;
    }).catch(function () { if (nameEl) nameEl.textContent = S["sub.empty"]; });
  }

  /* زرار الموافقة: بيستخدم في قائمة العملاء وفي ملف العميل */
  function approveButton(id, after) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "btn btn--sm dapprove";
    b.setAttribute("data-hook", "approveBtn");
    b.textContent = S["coach.approve"];
    b.addEventListener("click", function (ev) {
      try { ev.stopPropagation(); } catch (e) {}
      b.disabled = true;
      window.AYDataLive.setApproved(id, true).then(function () {
        b.textContent = S["coach.approvedNow"];
        renderPendingList();
        if (after) after();
      }, function () { b.disabled = false; });
    });
    return b;
  }

  /* ملف العميل: لو لسه مستني موافقة، الموافقة لازم تبقى هنا مش بعيدة في شاشة تانية */
  function renderClientPending(c) {
    var card = q('[data-hook="clientPending"]');
    if (!card) return;
    var pending = !!(c && c.approved === false);
    card.hidden = !pending;
    if (!pending) return;
    setText(q('[data-hook="clientPendingTitle"]'), S["client.pendingTitle"]);
    setText(q('[data-hook="clientPendingLead"]'), S["client.pendingLead"]);
    var ok = q('[data-hook="clientApprove"]');
    var no = q('[data-hook="clientReject"]');
    if (ok) {
      ok.textContent = S["coach.approve"]; ok.disabled = false;
      ok.onclick = function () {
        ok.disabled = true;
        window.AYDataLive.setApproved(c.id, true).then(function () {
          ok.textContent = S["coach.approvedNow"];
          renderPendingList();
          return renderClient();
        }, function () { ok.disabled = false; });
      };
    }
    if (no) {
      no.textContent = S["coach.reject"]; no.disabled = false;
      no.onclick = function () {
        no.disabled = true;
        window.AYDataLive.setApproved(c.id, false).then(function () {
          no.disabled = false;
          renderPendingList();
          renderCoach();
        }, function () { no.disabled = false; });
      };
    }
  }

  /* لينك العميل: بيتقري من الدعوة المربوطة بيه، ولو مفيش ندوّر برقمه */
  function linkUrl(tok) { return location.origin + location.pathname + "?invite=" + tok; }

  function linkConfirm(host, text, yesText, onYes) {
    var old = q(".dconfirm--row");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    if (!host || !host.parentNode) return;
    var box = document.createElement("div");
    box.className = "dconfirm dconfirm--row";
    var p2 = document.createElement("p");
    p2.className = "small";
    p2.textContent = text;
    var yes = document.createElement("button");
    yes.type = "button"; yes.className = "btn ddanger__go"; yes.textContent = yesText;
    var no = document.createElement("button");
    no.type = "button"; no.className = "btn btn--ghost"; no.textContent = S.cancel;
    no.addEventListener("click", function () { if (box.parentNode) box.parentNode.removeChild(box); });
    yes.addEventListener("click", function () { yes.disabled = true; no.disabled = true; onYes(box); });
    var acts = document.createElement("div");
    acts.className = "invacts";
    acts.appendChild(yes); acts.appendChild(no);
    box.appendChild(p2); box.appendChild(acts);
    host.parentNode.insertBefore(box, host.nextSibling);
  }

  function renderClientLink(c) {
    var inp = q('[data-hook="clLink"]');
    if (!inp) return Promise.resolve();
    var st = q('[data-hook="clStatus"]'), msg = q('[data-hook="clMsg"]');
    var copyB = q('[data-hook="clCopy"]'), editB = q('[data-hook="clEdit"]'),
        delB = q('[data-hook="clDel"]'), newB = q('[data-hook="clNew"]'), saveB = q('[data-hook="clSave"]');
    var box = q('[data-hook="clEditBox"]'), acts = q('[data-hook="clActs"]');
    var nEl = q('[data-hook="clName"]'), pEl = q('[data-hook="clPhone"]');
    var cid = c.id;
    inp.value = ""; inp.placeholder = S["client.linkLoading"];
    setText(st, "");
    if (msg) { msg.hidden = true; msg.textContent = ""; }
    if (box) box.hidden = true;
    [copyB, editB, delB, newB].forEach(function (b) { if (b) b.hidden = true; });
    if (state.mode !== "live" || !state.coach) return Promise.resolve();

    function say(txt) { if (msg) { msg.hidden = false; msg.textContent = txt; } }

    function paint(inv) {
      state.clientInvite = inv || null;
      inp.value = ""; inp.placeholder = S["client.linkNone"];
      setText(st, "");
      [copyB, editB, delB, newB].forEach(function (b) { if (b) b.hidden = true; });
      if (!inv) {
        inp.value = ""; inp.placeholder = S["client.linkNone"];
        if (newB) newB.hidden = false;
        return;
      }
      var used = !!inv.used_at, exp = new Date(inv.expires_at) < new Date(), off = !!inv.revoked;
      inp.value = linkUrl(inv.token);
      if (copyB) copyB.hidden = false;
      if (editB) editB.hidden = false;
      if (delB) delB.hidden = false;
      if (newB) newB.hidden = !(used || exp || off);
      var word = off ? S["client.linkOff"] : used ? S["client.linkUsed"] : exp ? S["client.linkExpired"] : S["client.linkReady"];
      setText(st, word + (inv.expires_at ? " · " + S["client.linkUntil"].replace("{d}", dmy(String(inv.expires_at).slice(0, 10))) : ""));
    }

    function reload() {
      return window.AYDataLive.clientInvite(cid, c.phone).then(paint, function () { paint(null); });
    }

    inp.onclick = function () { try { inp.focus(); inp.select(); } catch (e) {} };

    if (copyB) copyB.onclick = function () {
      var val = inp.value;
      if (!val) return;
      var done = function () {
        copyB.textContent = S["client.linkCopied"];
        setTimeout(function () { copyB.textContent = S["client.linkCopy"]; }, 1800);
      };
      var pick = function () { try { inp.focus(); inp.select(); } catch (e) {} done(); };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(val).then(done, pick);
        else pick();
      } catch (e) { pick(); }
    };

    if (editB) editB.onclick = function () {
      if (!box) return;
      var inv = state.clientInvite || {};
      if (nEl) nEl.value = inv.label || c.name || "";
      if (pEl) pEl.value = inv.phone || c.phone || "";
      box.hidden = !box.hidden;
      if (!box.hidden && nEl) { try { nEl.focus(); } catch (e) {} }
    };

    if (saveB) saveB.onclick = function () {
      var inv = state.clientInvite;
      if (!inv) return;
      saveB.disabled = true;
      window.AYDataLive.updateInvite(inv.token, {
        label: (nEl && nEl.value || "").trim(),
        phone: (pEl && pEl.value || "").trim()
      }).then(function () {
        if (box) box.hidden = true;
        say(S["client.linkSaved"]);
        return reload();
      }, function (err) {
        say((err && err.message) || S["client.linkSaved"]);
      }).then(function () { saveB.disabled = false; });
    };

    if (delB) delB.onclick = function () {
      var inv = state.clientInvite;
      if (!inv) return;
      linkConfirm(acts, S["client.linkDelAsk"], S["client.linkDelYes"], function (b) {
        window.AYDataLive.deleteInvite(inv.token).then(function () {
          if (b && b.parentNode) b.parentNode.removeChild(b);
          window.AYDataLive.linkInviteToClient(cid, null);
          say(S["client.linkDeleted"]);
          return reload();
        }, function (err) { deleteFailed(b, err); });
      });
    };

    if (newB) newB.onclick = function () {
      newB.disabled = true;
      window.AYDataLive.createInvite(c.name || "", c.phone || "").then(function (row) {
        if (!row || !row.token) throw new Error("no token");
        return window.AYDataLive.linkInviteToClient(cid, row.token).then(function () {
          say(S["client.linkCreated"]);
          return reload();
        });
      }, function (err) {
        say((err && err.message) || S["client.linkNone"]);
      }).then(function () { newB.disabled = false; });
    };

    return reload();
  }

  function renderClient() {
    /* أمان: الشاشة دي بتعرض ملف عميل، فمش بتترسم غير للمدرب */
    if (state.mode === "live" && !state.coach) { location.hash = "home"; return Promise.resolve(); }
    var id = selectedClientId || (state.coach && state.clients[0] && state.clients[0].id);
    if (!id) return Promise.resolve();
    return Promise.all([window.AYData.getClient(id), window.AYData.listCheckins(id), window.AYData.listPhotos(id),
      window.AYData.listSubmissions().catch(function () { return []; })]).then(function (res) {
      var c = res[0] || {}, cks = res[1] || [], ph = res[2] || [], subsAll = res[3] || [];
      /* ترتيب الأيام من الأقدم للأحدث عشان الرسم وآخر تسجيل يطلعوا صح */
      cks = cks.slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
      setText(q('[data-hook="cName"]'), c.name || "—");
      renderAvatar(id, c);
      setText(q('[data-hook="cMeta"]'), (c.age || "—") + " " + S.years + " · " + (c.heightCm || "—") + " " + S.cm);
      /* بيانات العميل فوق خالص */
      setText(q('[data-hook="cdName"]'), c.name || "—");
      setText(q('[data-hook="cdAge"]'), c.age != null && c.age !== "" ? c.age + " " + S.years : "—");
      setText(q('[data-hook="cdHeight"]'), c.heightCm != null && c.heightCm !== "" ? c.heightCm + " " + S.cm : "—");
      setText(q('[data-hook="cdPhone"]'), c.phone || "—");
      setText(q('[data-hook="cdEmail"]'), c.email || "—");
      /* وكل اللي هو سجله تحت: ميه ووزن ونوم يوم بيوم */
      var ent = q('[data-hook="cEntries"]');
      if (ent) {
        ent.innerHTML = "";
        var rowsC = cks.slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
        if (!rowsC.length) ent.innerHTML = '<p class="muted small">' + S["client.noEntries"] + "</p>";
        rowsC.forEach(function (x) {
          var rowMl = x.waterMl != null ? x.waterMl : (Number(x.waterCups) || 0) * 250;
          var eb = document.createElement("button");
          eb.type = "button";
          eb.className = "dday";
          eb.setAttribute("data-day", x.date);
          var dayPhoto = (ph || []).filter(function (p) {
            return p && (p.storagePath || p.url) && String(p.takenAt || "").slice(0, 10) === String(x.date).slice(0, 10);
          })[0];
          eb.innerHTML = (dayPhoto ? '<img class="dday__thumb" src="' + (dayPhoto.storagePath || dayPhoto.url) + '" alt="">' : "") +
            '<span class="dday__txt"><span class="dday__d">' + dmy(x.date) + "</span>" +
            '<span class="dday__m">' + fmt(x.weightKg) + " " + S.kg + " · " + fmtWater(rowMl) +
            " · " + fmt(x.sleepHours) + " " + S["home.sleepUnit"] + "</span></span>";
          eb.addEventListener("click", function () { location.hash = "day/" + x.date; route(); });
          var wrapE = document.createElement("div");
          wrapE.className = "dclientrow";
          wrapE.appendChild(eb);
          wrapE.appendChild(rowActions(function () { openEntryEditor(wrapE, x, id); }, null));
          ent.appendChild(wrapE);
        });
      }
      var pm = q('[data-hook="cPhotoMsg"]');
      if (pm) pm.hidden = true;
      if (editFocus) {
        editFocus = false;
        setTimeout(function () {
          var ec = q('[data-hook="ceName"]');
          var card = ec && ec.closest ? ec.closest(".card") : null;
          if (card) { try { card.scrollIntoView({ block: "start" }); } catch (e) {} }
        }, 90);
      }
      renderClientPending(c);

      /* تقييم العميل جوه ملفه: زرار بيفتحه، وزرار مسح لو عايز يشيله */
      /* تقييم العميل من زرار في كارت العميل فوق */
      var mineA = subsAll.filter(function (x) { return x.client_id === id; });
      state.clientAssessId = mineA.length ? mineA[0].id : null;
      var aBtn0 = q('[data-hook="cAssessBtn"]');
      if (aBtn0) aBtn0.title = state.clientAssessId ? S["sub.openOne"] : S["sub.none"];
      var aNote = q('[data-hook="cAssessNote"]');
      if (aNote) { aNote.hidden = true; aNote.textContent = ""; }
      renderClientLink(c);
      var ahost = q('[data-hook="cAssess"]');
      if (ahost) {
        ahost.innerHTML = "";
        var mine = subsAll.filter(function (x) { return x.client_id === id; });
        if (!mine.length) {
          ahost.innerHTML = '<p class="muted small">' + S["sub.none"] + "</p>";
        } else {
          mine.forEach(function (x) {
            var wrapA = document.createElement("div");
            wrapA.className = "dclientrow";
            var ab = document.createElement("button");
            ab.type = "button";
            ab.className = "dclient";
            ab.innerHTML = '<span class="dassess__ico">' + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6a1 1 0 0 1 1 1v1h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2V4a1 1 0 0 1 1-1Z"/><path d="M8 11h8M8 15h5"/></svg></span>' +
              '<span><span class="dn">' + S["sub.openOne"] + '</span><br><span class="dm">' + dmy(x.created_at) + (x.name ? " · " + x.name : "") + "</span></span>";
            ab.addEventListener("click", function () { location.hash = "sub/" + x.id; route(); });
            wrapA.appendChild(ab);
            wrapA.appendChild(rowActions(null, function () {
              askDelete(wrapA, (x.name || S["client.assessTitle"]), function (box) {
                window.AYDataLive.deleteSubmission(x.id).then(function (r2) {
                  if (box.parentNode) box.parentNode.removeChild(box);
                  coachNotice(S["sub.deletedLine"].replace("{photos}", (r2 && r2.photos) || 0));
                  renderClient();
                }, function (err) { deleteFailed(box, err); });
              });
            }));
            ahost.appendChild(wrapA);
          });
        }
      }
      var w = cks.map(function (x) { return x.weightKg; });
      var last = w[w.length - 1], first = w[0];
      setText(q('[data-hook="cWeight"]'), last != null ? fmt(last) + " " + S.kg : "—");
      setText(q('[data-hook="cDelta"]'), (last != null && first != null) ? (last - first > 0 ? "+" : "") + fmt(last - first) + " " + S.kg : "—");
      setText(q('[data-hook="cLast"]'), relDate(cks.length ? cks[cks.length - 1].date : null));
      var cDates = cks.map(function (x) { return x.date; });
      var cPick = function (d) { location.hash = "day/" + d; route(); };
      chart(q('[data-hook="cChart"]'), w, { labels: cDates, onPick: cPick });

      photoGrid(q('[data-hook="cPhotos"]'), ph, state.mode === "live" ? deletePhotoHandler : null);

      /* بيانات العميل قابلة للتعديل من هنا */
      setText(q('[data-hook="ceWho"]'), c.name || "");
      var n1 = q('[data-hook="ceName"]'); if (n1) n1.value = c.name || "";
      var a1 = q('[data-hook="ceAge"]'); if (a1) a1.value = c.age != null ? c.age : "";
      var h1 = q('[data-hook="ceHeight"]'); if (h1) h1.value = c.heightCm != null ? c.heightCm : "";
      var p1 = q('[data-hook="cePhone"]'); if (p1) p1.value = c.phone || "";
      var m1 = q('[data-hook="ceMsg"]'); if (m1) m1.hidden = true;
      var conf = q('[data-hook="ceDeleteConfirm"]'); if (conf) conf.hidden = true;
      var go = q('[data-hook="ceDeleteGo"]'); if (go) go.disabled = false;
    });
  }

  /* شاشة يوم واحد: الوزن والماء والنوم والملاحظة وصور اليوم */
  var dayDate = "";
  function renderDay(date) {
    /* العميل بيفتح يوم من أيامه هو بس */
    if (state.mode === "live" && !state.coach) {
      var mine = (state.checkins || []).some(function (x) { return x.date === date; });
      if (!mine) { location.hash = "home"; return; }
    }
    dayDate = date || todayLocal();
    /* المدرب بيفتح يوم من جوه ملف العميل: بنقرا سجلات العميل نفسه مش سجلات المدرب */
    if (state.mode === "live" && state.coach && selectedClientId) {
      return Promise.all([
        window.AYData.listCheckins(selectedClientId).catch(function () { return []; }),
        window.AYData.listPhotos(selectedClientId).catch(function () { return []; })
      ]).then(function (res) { paintDay(dayDate, res[0] || [], res[1] || [], true); });
    }
    return Promise.resolve(paintDay(dayDate, state.checkins || [], state.photos || [], false));
  }

  /* يوم واحد: للمدرب بيتعرض للقراية بس، وللعميل بيتعدل ويتحفظ */
  function paintDay(dayDate, cks, photos, readOnly) {
    var row = (cks || []).filter(function (x) { return x.date === dayDate; })[0];
    setText(q('[data-hook="dayTitle"]'), dmy(dayDate));
    var editCard = q('[data-hook="dayEditCard"]'), readCard = q('[data-hook="dayReadCard"]');
    var addWrap = q('[data-hook="dayAddWrap"]');
    if (editCard) editCard.hidden = !!readOnly;
    if (readCard) readCard.hidden = !readOnly;
    if (addWrap) addWrap.hidden = !!readOnly;
    var rowMl = row ? (row.waterMl != null ? row.waterMl : (Number(row.waterCups) || 0) * 250) : 0;

    if (readOnly) {
      setText(q('[data-hook="drWeight"]'), row ? fmt(row.weightKg) + " " + S.kg : "—");
      setText(q('[data-hook="drWater"]'), row ? fmtWater(rowMl) : "—");
      setText(q('[data-hook="drSleep"]'), row ? fmt(row.sleepHours) + " " + S["home.sleepUnit"] : "—");
      setText(q('[data-hook="drNote"]'), row && row.note ? row.note : "—");
    } else {
      var w = q('[data-hook="dayWeight"]'); if (w) w.value = row ? row.weightKg : "";
      state.dayWater = row ? (row.waterCups || 0) : 0;
      state.dayWaterMl = rowMl;
      var dIn = q('[data-hook="dayWaterVal"]');
      if (dIn) dIn.value = rowMl ? mlToUnit(rowMl, waterUnit()) : "";
      renderWaterUnits(q('[data-hook="dayWaterUnits"]'), function () { renderDay(dayDate); });
      var sl = q('[data-hook="daySleep"]'); if (sl) sl.value = row ? row.sleepHours : "";
      var nt = q('[data-hook="dayNote"]'); if (nt) nt.value = row ? (row.note || "") : "";
      var saved = q('[data-hook="daySaved"]'); if (saved) saved.hidden = true;
    }

    var mine = (photos || []).filter(function (x) { return String(x.takenAt || "").slice(0, 10) === dayDate; });
    photoGrid(q('[data-hook="dayPhotos"]'), mine, (readOnly || state.mode !== "live") ? null : deletePhotoHandler);

    /* الفترة: أسبوع / شهر / سنة / مخصص */
    var allDates = (cks || []).map(function (x) { return x.date; }).filter(Boolean).sort();
    var anchor = todayLocal();
    var from = "", to = anchor;
    if (dayPeriod.mode === "week") { from = addDaysISO(anchor, -6); }
    else if (dayPeriod.mode === "month") { from = addDaysISO(anchor, -29); }
    else if (dayPeriod.mode === "year") { from = addDaysISO(anchor, -364); }
    else { from = dayPeriod.from || (allDates[0] || addDaysISO(anchor, -29)); to = dayPeriod.to || anchor; }
    if (from > to) { var tmp = from; from = to; to = tmp; }
    var inRange = (cks || []).filter(function (x) { return x.date >= from && x.date <= to; });
    qa('[data-hook="dayPeriodSeg"] .dseg__btn').forEach(function (b) {
      var on = b.getAttribute("data-period") === dayPeriod.mode;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    var cust = q('[data-hook="dayPeriodCustom"]');
    if (cust) cust.hidden = dayPeriod.mode !== "custom";
    var fIn = q('[data-hook="dayFrom"]'), tIn = q('[data-hook="dayTo"]');
    if (fIn) fIn.value = from;
    if (tIn) tIn.value = to;
    var emptyMsg = q('[data-hook="dayPeriodEmpty"]');
    if (emptyMsg) emptyMsg.hidden = inRange.length > 0;

    /* تلات رسومات مع بعض: الوزن والماء والنوم */
    var dDates = inRange.map(function (x) { return x.date; }).filter(Boolean);
    var dPick = function (d) { location.hash = "day/" + d; route(); };
    var dUnit = waterUnit();
    setText(q('[data-hook="dayWTitle"]'), S["home.chart"]);
    setText(q('[data-hook="dayWaTitle"]'), S["trend.water"] + " (" + S[dUnit.key] + ")");
    setText(q('[data-hook="daySlTitle"]'), S["trend.sleep"]);
    chart(q('[data-hook="dayWChart"]'), inRange.map(function (x) { return Number(x.weightKg) || 0; }),
      { labels: dDates, onPick: dPick, title: S["home.chart"] });
    chart(q('[data-hook="dayWaChart"]'), inRange.map(function (x) {
      var ml = x.waterMl != null ? x.waterMl : (Number(x.waterCups) || 0) * 250;
      return mlToUnit(ml, dUnit);
    }), { labels: dDates, onPick: dPick, title: S["trend.water"] });
    chart(q('[data-hook="daySlChart"]'), inRange.map(function (x) { return Number(x.sleepHours) || 0; }),
      { labels: dDates, onPick: dPick, title: S["trend.sleep"] });

    /* تنقل بين الأيام المسجلة */
    var dates = (cks || []).map(function (x) { return x.date; }).filter(Boolean).sort();
    var before = dates.filter(function (d) { return d < dayDate; });
    var after = dates.filter(function (d) { return d > dayDate; });
    var prevD = before.length ? before[before.length - 1] : null;
    var nextD = after.length ? after[0] : null;
    var pb = q('[data-hook="dayPrev"]'), nb = q('[data-hook="dayNext"]');
    if (pb) {
      pb.disabled = !prevD;
      pb.setAttribute("data-day", prevD || "");
    }
    if (nb) {
      nb.disabled = !nextD;
      nb.setAttribute("data-day", nextD || "");
    }
    state.dayRow = row || { date: dayDate, weightKg: null, waterMl: 0, sleepHours: null, note: "" };
    state.dayClientId = selectedClientId;
    var dEdit = q('[data-hook="dayEditBtn"]');
    if (dEdit) dEdit.hidden = !readOnly;
    var who = q('[data-hook="dayWho"]');
    if (who) {
      var cl = null;
      (state.clients || []).forEach(function (x) { if (x.id === selectedClientId) cl = x; });
      if (readOnly && cl) { who.hidden = false; who.textContent = cl.name || ""; }
      else { who.hidden = true; who.textContent = ""; }
    }
    var back = q('[data-hook="dayBack"]');
    if (back) back.setAttribute("data-back", (readOnly && selectedClientId) ? "client" : "home");
  }

  /* صورة صغيرة للعميل: بنصغرها في المتصفح قبل الرفع */
  function shrinkImage(file, maxSide) {
    return new Promise(function (resolve) {
      try {
        var img = new Image(), url = URL.createObjectURL(file);
        img.onload = function () {
          var w = img.width, h = img.height, k = Math.min(1, maxSide / Math.max(w, h));
          var cw = Math.max(1, Math.round(w * k)), ch = Math.max(1, Math.round(h * k));
          var cv = document.createElement("canvas");
          cv.width = cw; cv.height = ch;
          cv.getContext("2d").drawImage(img, 0, 0, cw, ch);
          try { URL.revokeObjectURL(url); } catch (e) {}
          cv.toBlob(function (b) { resolve(new File([b], "avatar.jpg", { type: "image/jpeg" })); }, "image/jpeg", 0.85);
        };
        img.onerror = function () { try { URL.revokeObjectURL(url); } catch (e) {} resolve(file); };
        img.src = url;
      } catch (e) { resolve(file); }
    });
  }

  /* صورة العميل جنب اسمه في ملفه */
  function renderAvatar(id, c) {
    var img = q('[data-hook="cAvatar"]'), ini = q('[data-hook="cAvatarIni"]');
    var nm = ((c && c.name) || "").trim();
    if (ini) { ini.textContent = nm ? nm.charAt(0) : "?"; ini.hidden = false; }
    if (img) { img.hidden = true; img.removeAttribute("src"); }
    if (!id || !window.AYData || !window.AYData.getAvatar) return;
    window.AYData.getAvatar(id).then(function (url) {
      if (!url) return;
      if (img) { img.src = url; img.hidden = false; }
      if (ini) ini.hidden = true;
    }, function () {});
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
  var SCREENS = ["signin", "home", "log", "photos", "plan", "coach", "coach-dark", "client", "sub", "how", "day", "progress"];
  /* معاينة الشكل الغامق: بتشتغل بس لما الرابط يكون فيه ?skin=dark */
  var SKIN_DARK = true; /* النسخه الليليه: الشكل الغامق هو الافتراضي */
  /* أزرار اليوم + إدارة صور العميل + تعديل/حذف العميل من لوحة المدرب */
  function bindDayAndAdmin() {
    qa("[data-daywater]").forEach(function (b) {
      if (b.getAttribute("data-bound") === "1") return;
      b.setAttribute("data-bound", "1");
      b.addEventListener("click", function () {
        var d = parseInt(b.getAttribute("data-daywater"), 10) || 0;
        state.dayWater = Math.max(0, (state.dayWater || 0) + d);
        setText(q('[data-hook="dayWater"]'), state.dayWater);
      });
    });

    [["inWaterVal", "waterErr"], ["dayWaterVal", "dayWaterErr"]].forEach(function (pair) {
      var inp = q('[data-hook="' + pair[0] + '"]');
      if (!inp || inp.getAttribute("data-vbound") === "1") return;
      inp.setAttribute("data-vbound", "1");
      inp.addEventListener("input", function () {
        var box = q('[data-hook="' + pair[1] + '"]');
        if (box) { box.hidden = true; box.className = "dwater__err"; }
      });
    });

    var daySave = q('[data-hook="daySave"]');
    if (daySave && daySave.getAttribute("data-bound") !== "1") {
      daySave.setAttribute("data-bound", "1");
      daySave.addEventListener("click", function () {
        var w = parseFloat((q('[data-hook="dayWeight"]') || {}).value);
        var sl = parseFloat((q('[data-hook="daySleep"]') || {}).value);
        var nt = (q('[data-hook="dayNote"]') || {}).value || "";
        daySave.disabled = true;
        var dchk = waterFieldCheck("dayWaterVal", "dayWaterErr");
        if (!dchk.ok) { daySave.disabled = false; return; }
        var dMl = dchk.amountMl;
        window.AYData.addCheckin(null, {
          date: dayDate, weightKg: isNaN(w) ? 0 : w, waterMl: dMl, waterCups: Math.round(dMl / 250),
          sleepHours: isNaN(sl) ? 0 : sl, note: nt.trim()
        }).then(function () { return loadClient(); }).then(function () {
          renderDay(dayDate);
          var msg = q('[data-hook="daySaved"]');
          var wbox = q('[data-hook="dayWaterErr"]');
          if (wbox) { wbox.hidden = true; wbox.className = "dwater__err"; }
          if (msg) {
            msg.hidden = false;
            msg.textContent = dchk.warning ? S["water.warnBig"] : S["day.saved"];
            try { msg.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { msg.scrollIntoView(); }
          }
          daySave.disabled = false;
        }).catch(function () { daySave.disabled = false; });
      });
    }

    var dayPhoto = q('[data-hook="dayPhotoIn"]');
    if (dayPhoto && dayPhoto.getAttribute("data-bound") !== "1") {
      dayPhoto.setAttribute("data-bound", "1");
      dayPhoto.addEventListener("change", function () {
        var f = dayPhoto.files && dayPhoto.files[0];
        if (!f) return;
        window.AYData.addPhoto(null, f, "today").then(function () { return loadClient(); })
          .then(function () { renderDay(dayDate); dayPhoto.value = ""; }).catch(function () {});
      });
    }

    var photoAdd = q('[data-hook="photoAdd"]');
    if (photoAdd && photoAdd.getAttribute("data-bound") !== "1") {
      photoAdd.setAttribute("data-bound", "1");
      photoAdd.addEventListener("change", function () {
        var f = photoAdd.files && photoAdd.files[0];
        if (!f) return;
        window.AYData.addPhoto(null, f, "today").then(function () { return loadClient(); })
          .then(function () { renderPhotos(); photoAdd.value = ""; }).catch(function () {});
      });
    }

    /* صورة العميل: تغييرها من جوه الملف */
    var avBtn = q('[data-hook="cAvatarBtn"]'), avFile = q('[data-hook="cAvatarFile"]');
    if (avBtn && avFile && avBtn.getAttribute("data-bound") !== "1") {
      avBtn.setAttribute("data-bound", "1");
      avBtn.addEventListener("click", function () { avFile.click(); });
      avFile.addEventListener("change", function () {
        var f = avFile.files && avFile.files[0];
        if (!f) return;
        var id = selectedClientId;
        if (!id) return;
        var msg = q('[data-hook="cAvatarMsg"]');
        if (msg) { msg.hidden = false; msg.textContent = S["avatar.saving"]; }
        shrinkImage(f, 480).then(function (small) {
          return window.AYDataLive.setAvatar(id, small);
        }).then(function () {
          if (msg) msg.textContent = S["avatar.saved"];
          avFile.value = "";
          return renderClient();
        }, function (err) {
          if (msg) msg.textContent = S["avatar.failed"] + " " + ((err && err.message) || "");
          avFile.value = "";
        });
      });
    }

    /* تنقل بين الأيام من شاشة اليوم */
    [["dayPrev", -1], ["dayNext", 1]].forEach(function (pair) {
      var b = q('[data-hook="' + pair[0] + '"]');
      if (!b || b.getAttribute("data-bound") === "1") return;
      b.setAttribute("data-bound", "1");
      b.addEventListener("click", function () {
        var d = b.getAttribute("data-day");
        if (!d) return;
        location.hash = "day/" + d;
        route();
      });
    });
    qa('[data-hook="dayPeriodSeg"] .dseg__btn').forEach(function (b) {
      if (b.getAttribute("data-bound") === "1") return;
      b.setAttribute("data-bound", "1");
      b.addEventListener("click", function () {
        dayPeriod.mode = b.getAttribute("data-period") || "week";
        if (dayPeriod.mode === "custom") {
          var f = q('[data-hook="dayFrom"]'), t2 = q('[data-hook="dayTo"]');
          if (f && f.value) dayPeriod.from = f.value;
          if (t2 && t2.value) dayPeriod.to = t2.value;
        }
        renderDay(dayDate);
      });
    });
    [["dayFrom", "from"], ["dayTo", "to"]].forEach(function (pair) {
      var inp = q('[data-hook="' + pair[0] + '"]');
      if (!inp || inp.getAttribute("data-bound") === "1") return;
      inp.setAttribute("data-bound", "1");
      inp.addEventListener("change", function () {
        dayPeriod[pair[1]] = inp.value || "";
        dayPeriod.mode = "custom";
        renderDay(dayDate);
      });
    });
    qa('[data-hook="homePeriodSeg"] .dseg__btn').forEach(function (b) {
      if (b.getAttribute("data-bound") === "1") return;
      b.setAttribute("data-bound", "1");
      b.addEventListener("click", function () {
        homePeriod.mode = b.getAttribute("data-period") || "week";
        if (homePeriod.mode === "custom") {
          var f = q('[data-hook="homeFrom"]'), t3 = q('[data-hook="homeTo"]');
          if (f && f.value) homePeriod.from = f.value;
          if (t3 && t3.value) homePeriod.to = t3.value;
        }
        renderHome();
      });
    });
    [["homeFrom", "from"], ["homeTo", "to"]].forEach(function (pair) {
      var inp = q('[data-hook="' + pair[0] + '"]');
      if (!inp || inp.getAttribute("data-bound") === "1") return;
      inp.setAttribute("data-bound", "1");
      inp.addEventListener("change", function () {
        homePeriod[pair[1]] = inp.value || "";
        homePeriod.mode = "custom";
        renderHome();
      });
    });
    var aBtn = q('[data-hook="cAssessBtn"]');
    if (aBtn && aBtn.getAttribute("data-bound") !== "1") {
      aBtn.setAttribute("data-bound", "1");
      aBtn.addEventListener("click", function () {
        if (!state.clientAssessId) {
          var n = q('[data-hook="cAssessNote"]');
          if (n) { n.hidden = false; n.textContent = S["sub.none"]; }
          return;
        }
        location.hash = "sub/" + state.clientAssessId;
        route();
      });
    }
    var pBtn = q('[data-hook="cProgBtn"]');
    if (pBtn && pBtn.getAttribute("data-bound") !== "1") {
      pBtn.setAttribute("data-bound", "1");
      pBtn.addEventListener("click", function () { location.hash = "progress"; route(); });
    }
    var pgBack = q('[data-screen="progress"] .dback');
    if (pgBack && pgBack.getAttribute("data-bound") !== "1") {
      pgBack.setAttribute("data-bound", "1");
      pgBack.addEventListener("click", function () { location.hash = "client"; route(); });
    }
    [["pgMeasEdit", "pgMeasBox"], ["pgNutEdit", "pgNutBox"], ["pgGoalEdit", "pgGoalBox"]].forEach(function (pair) {
      var b = q('[data-hook="' + pair[0] + '"]');
      if (!b || b.getAttribute("data-bound") === "1") return;
      b.setAttribute("data-bound", "1");
      b.addEventListener("click", function () {
        var box = q('[data-hook="' + pair[1] + '"]');
        if (box) box.hidden = !box.hidden;
      });
    });
    qa("[data-edit]").forEach(function (b) {
      if (b.getAttribute("data-bound") === "1") return;
      b.setAttribute("data-bound", "1");
      b.addEventListener("click", function () {
        var kind = b.getAttribute("data-edit");
        var map = { meas: "pgMeasBox", nut: "pgNutBox", goal: "pgGoalBox" };
        var target = q('[data-hook="' + map[kind] + '"]');
        if (!target) return;
        var wasOpen = !target.hidden;
        Object.keys(map).forEach(function (k) { var el = q('[data-hook="' + map[k] + '"]'); if (el) el.hidden = true; });
        target.hidden = wasOpen;
        if (!target.hidden) {
          try { target.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) { target.scrollIntoView(); }
          var f = b.getAttribute("data-field");
          if (f) {
            var inp = q('[data-hook="' + f + '"]');
            if (inp) setTimeout(function () { inp.focus(); if (inp.select) inp.select(); }, 140);
          }
        }
      });
    });
    qa("[data-close]").forEach(function (b) {
      if (b.getAttribute("data-bound") === "1") return;
      b.setAttribute("data-bound", "1");
      b.addEventListener("click", function () {
        var el = q('[data-hook="' + b.getAttribute("data-close") + '"]');
        if (el) el.hidden = true;
      });
    });
    var measSave = q('[data-hook="pgMeasSave"]');
    if (measSave && measSave.getAttribute("data-bound") !== "1") {
      measSave.setAttribute("data-bound", "1");
      measSave.addEventListener("click", function () {
        var val = function (sel) { var el = q(sel); return el && el.value !== "" ? Number(el.value) : null; };
        measSave.disabled = true;
        pgSave({ meas: {
          chest: val('[data-hook="pgChest"]'), waist: val('[data-hook="pgWaistIn"]'), hips: val('[data-hook="pgHips"]'),
          arms: val('[data-hook="pgArms"]'), thighs: val('[data-hook="pgThighs"]'), fat: val('[data-hook="pgFatIn"]')
        } }).then(function () { measSave.disabled = false; });
      });
    }
    var nutSave = q('[data-hook="pgNutSave"]');
    if (nutSave && nutSave.getAttribute("data-bound") !== "1") {
      nutSave.setAttribute("data-bound", "1");
      nutSave.addEventListener("click", function () {
        var val = function (sel) { var el = q(sel); return el && el.value !== "" ? Number(el.value) : 0; };
        nutSave.disabled = true;
        pgSave({ intake: { date: todayLocal(), cal: val('[data-hook="pgCalIn"]'), protein: val('[data-hook="pgProteinIn"]'),
          carbs: val('[data-hook="pgCarbsIn"]'), fats: val('[data-hook="pgFatsIn"]') } })
          .then(function () { nutSave.disabled = false; });
      });
    }
    var goalSave = q('[data-hook="pgGoalSave"]');
    if (goalSave && goalSave.getAttribute("data-bound") !== "1") {
      goalSave.setAttribute("data-bound", "1");
      goalSave.addEventListener("click", function () {
        var val = function (sel) { var el = q(sel); return el && el.value !== "" ? Number(el.value) : null; };
        var wg = val('[data-hook="pgWaterGoalIn"]');
        goalSave.disabled = true;
        pgSave({ goals: { cal: val('[data-hook="pgCalGoalIn"]'), protein: val('[data-hook="pgProteinGoalIn"]'),
          carbs: val('[data-hook="pgCarbsGoalIn"]'), fats: val('[data-hook="pgFatsGoalIn"]'),
          waterMl: wg != null ? unitToMl(wg, waterUnit()) : null, sleepH: val('[data-hook="pgSleepGoalIn"]') } })
          .then(function () { goalSave.disabled = false; });
      });
    }
    qa('[data-hook="pgWaterAdd"]').forEach(function (b) {
      if (b.getAttribute("data-bound") === "1") return;
      b.setAttribute("data-bound", "1");
      b.addEventListener("click", function () {
        var id = state.pgClientId || selectedClientId;
        if (!id) return;
        var add = Number(b.getAttribute("data-add")) || 0;
        b.disabled = true;
        window.AYData.listCheckins(id).then(function (cks) {
          var t = (cks || []).filter(function (x) { return x.date === todayLocal(); })[0] || null;
          var ml = (t ? (t.waterMl != null ? t.waterMl : (Number(t.waterCups) || 0) * 250) : 0) + add;
          return window.AYData.addCheckin(id, {
            date: todayLocal(), weightKg: t ? pgNum(t.weightKg) : 0, waterMl: ml, waterCups: Math.round(ml / 250),
            sleepHours: t ? pgNum(t.sleepHours) : 0, note: t ? (t.note || "") : ""
          });
        }).then(function () { b.disabled = false; return renderProgress(); }, function () { b.disabled = false; });
      });
    });
    var sleepSave = q('[data-hook="pgSleepSave"]');
    if (sleepSave && sleepSave.getAttribute("data-bound") !== "1") {
      sleepSave.setAttribute("data-bound", "1");
      sleepSave.addEventListener("click", function () {
        var id = state.pgClientId || selectedClientId;
        var el = q('[data-hook="pgSleepIn"]');
        var hours = el && el.value !== "" ? Number(el.value) : 0;
        if (!id) return;
        sleepSave.disabled = true;
        window.AYData.listCheckins(id).then(function (cks) {
          var t = (cks || []).filter(function (x) { return x.date === todayLocal(); })[0] || null;
          var ml = t ? (t.waterMl != null ? t.waterMl : (Number(t.waterCups) || 0) * 250) : 0;
          return window.AYData.addCheckin(id, {
            date: todayLocal(), weightKg: t ? pgNum(t.weightKg) : 0, waterMl: ml, waterCups: Math.round(ml / 250),
            sleepHours: hours, note: t ? (t.note || "") : ""
          });
        }).then(function () { sleepSave.disabled = false; return renderProgress(); }, function () { sleepSave.disabled = false; });
      });
    }
    var dEditBtn = q('[data-hook="dayEditBtn"]');
    if (dEditBtn && dEditBtn.getAttribute("data-bound") !== "1") {
      dEditBtn.setAttribute("data-bound", "1");
      dEditBtn.addEventListener("click", function () {
        if (!state.dayClientId) return;
        openEntryEditor(dEditBtn, state.dayRow || { date: dayDate }, state.dayClientId, function () {
          loadClient().then(function () { renderDay(dayDate); renderCoach(); }, function () { renderDay(dayDate); });
        });
      });
    }
    var dback = q('[data-hook="dayBack"]');
    if (dback && dback.getAttribute("data-bound") !== "1") {
      dback.setAttribute("data-bound", "1");
      dback.addEventListener("click", function () {
        var to = dback.getAttribute("data-back") || "home";
        location.hash = to;
        route();
      });
    }

    /* المدرب بيضيف صورة للعميل من جوه ملفه */
    var cPhotoBtn = q('[data-hook="cPhotoBtn"]');
    if (cPhotoBtn && cPhotoBtn.getAttribute("data-bound") !== "1") {
      cPhotoBtn.setAttribute("data-bound", "1");
      cPhotoBtn.addEventListener("click", function () { var i = q('[data-hook="cPhotoAdd"]'); if (i) i.click(); });
    }
    var cPhotoAdd = q('[data-hook="cPhotoAdd"]');
    if (cPhotoAdd && cPhotoAdd.getAttribute("data-bound") !== "1") {
      cPhotoAdd.setAttribute("data-bound", "1");
      cPhotoAdd.addEventListener("change", function () {
        var f = cPhotoAdd.files && cPhotoAdd.files[0];
        var id = selectedClientId;
        var msg = q('[data-hook="cPhotoMsg"]');
        if (!f || !id) return;
        window.AYData.addPhoto(id, f, "coach").then(function () {
          cPhotoAdd.value = "";
          return renderClient();
        }).then(function () {
          var m2 = q('[data-hook="cPhotoMsg"]');
          if (m2) { m2.hidden = false; m2.textContent = S["client.photoAdded"]; }
        }, function () {
          if (msg) { msg.hidden = false; msg.textContent = S["client.photoNo"]; }
        });
      });
    }

    /* تعديل بيانات العميل */
    var ceSave = q('[data-hook="ceSave"]');
    if (ceSave && ceSave.getAttribute("data-bound") !== "1") {
      ceSave.setAttribute("data-bound", "1");
      ceSave.addEventListener("click", function () {
        var id = selectedClientId;
        if (!id) return;
        ceSave.disabled = true;
        window.AYDataLive.updateClient(id, {
          name: ((q('[data-hook="ceName"]') || {}).value || "").trim(),
          age: ((q('[data-hook="ceAge"]') || {}).value || ""),
          heightCm: ((q('[data-hook="ceHeight"]') || {}).value || ""),
          phone: ((q('[data-hook="cePhone"]') || {}).value || "").trim()
        }).then(function () {
          ceSave.disabled = false;
          var m = q('[data-hook="ceMsg"]');
          if (m) { m.hidden = false; m.textContent = S["client.saved"]; }
          renderClient(); renderCoach();
        }, function () { ceSave.disabled = false; });
      });
    }

    /* حذف العميل: خطوتين، والتانية لازم تكتب اسمه */
    var start = q('[data-hook="ceDeleteStart"]');
    if (start && start.getAttribute("data-bound") !== "1") {
      start.setAttribute("data-bound", "1");
      start.addEventListener("click", function () {
        var conf = q('[data-hook="ceDeleteConfirm"]');
        if (conf) conf.hidden = false;
        var go2 = q('[data-hook="ceDeleteGo"]');
        if (go2) go2.disabled = false;
      });
    }
    var cancelDel = q('[data-hook="ceDeleteCancel"]');
    if (cancelDel && cancelDel.getAttribute("data-bound") !== "1") {
      cancelDel.setAttribute("data-bound", "1");
      cancelDel.addEventListener("click", function () {
        var conf2 = q('[data-hook="ceDeleteConfirm"]');
        if (conf2) conf2.hidden = true;
      });
    }
    var goBtn = q('[data-hook="ceDeleteGo"]');
    if (goBtn && goBtn.getAttribute("data-bound") !== "1") {
      goBtn.setAttribute("data-bound", "1");
      goBtn.addEventListener("click", function () {
        var id = selectedClientId;
        if (!id) return;
        goBtn.disabled = true;
        window.AYDataLive.deleteClient(id).then(function (res) {
          var line = S["client.deletedLine"]
            .replace("{photos}", res.photos || 0)
            .replace("{checkins}", res.checkins || 0);
          selectedClientId = null;
          location.hash = "coach";
          route();
          return Promise.resolve(renderCoach()).then(function () {
            /* الرسالة تفضل ظاهرة في لوحة المدرب: الحساب نفسه لسه موجود في Supabase */
            var n = q('[data-hook="coachNotice"]');
            if (n) { n.hidden = false; n.textContent = line; try { n.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {} }
          });
        }, function (err) {
          goBtn.disabled = false;
          var m2 = q('[data-hook="ceMsg"]');
          if (m2) {
            m2.hidden = false;
            m2.className = "note dconfirm__raw";
            m2.textContent = S["del.blocked"] + " " + ((err && err.message) || "");
          }
        });
      });
    }
  }

  function bindEditToday() {
    var g = q('[data-hook="editToday"]');
    if (!g || g.getAttribute("data-bound") === "1") return;
    g.setAttribute("data-bound", "1");
    g.addEventListener("click", function () { location.hash = "log"; route(); });
  }

  function route() {
    var h = (location.hash || "#signin").replace("#", "");
    var subId = null;
    var dayArg = "";
    if (h.indexOf("sub/") === 0) { subId = h.slice(4); h = "sub"; }
    if (h.indexOf("day/") === 0) { dayArg = h.slice(4); h = "day"; }
    if (SKIN_DARK && h === "coach") h = "coach-dark";
    if (!SKIN_DARK && h === "coach-dark") h = "coach";
    if (SCREENS.indexOf(h) < 0) h = "signin";
    if (state.mode === "live" && !state.session) h = "signin";
    if (state.mode === "live" && state.session && !state.approved) h = "pending";
    if ((h === "coach" || h === "coach-dark") && state.mode === "live" && !state.coach) h = "home";
    /* ملف أي عميل للمدرب بس — العميل العادي مستحيل يفتح ملف حد تاني */
    if ((h === "client" || h === "sub" || h === "progress") && state.mode === "live" && !state.coach) h = "home";
    qa(".screen").forEach(function (s) { s.classList.toggle("is-on", s.getAttribute("data-screen") === h); });
    qa(".dtab a").forEach(function (a) { a.classList.toggle("is-on", a.getAttribute("data-tab") === h); });
    var tabs = q(".dtab");
    if (tabs) tabs.hidden = (h === "signin");
    window.scrollTo(0, 0);
    if (h === "coach") renderCoach();
    if (h === "coach-dark") renderCoachDark();
    if (h === "client") renderClient();
    if (h === "sub") {
      if (state.mode === "live" && !state.coach) { location.hash = "home"; return; }
      renderSub(subId);
    }
    if (h === "day") renderDay(dayArg);
    if (h === "progress") renderProgress();
  }

  /* ---------- interactions ---------- */
  function init() {
    initChrome();
    bindAcct();
    initPasswordToggles();
    bindEditToday();
    bindDayAndAdmin();
    renderHow();
    boot().then(function (mode) {
      applyMode();
      renderHow();
      if (mode === "live" && !state.session) { renderHow(); route(); return; }
      if (state.mode === "live" && state.session && !state.approved) { route(); return; }
      return loadClient().then(function () {
        renderCoach();
        /* اللي داخل بالفعل بيفتح على شاشته على طول، مش على شاشة الدخول */
        var h0 = (location.hash || "").replace("#", "");
        if (state.mode === "live") {
          if (state.coach) location.hash = "coach";
          else if (!h0 || h0 === "signin" || h0 === "pending") location.hash = "home";
        }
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
    var invGo = q('[data-hook="invGo"]');
    if (invGo) invGo.addEventListener("click", inviteSignUp);
    var invCreate = q('[data-hook="invCreate"]');
    if (invCreate) invCreate.addEventListener("click", function () {
      var nm = (q('[data-hook="invNewName"]') || {}).value || "";
      var ph = (q('[data-hook="invNewPhone"]') || {}).value || "";
      invCreate.disabled = true;
      window.AYDataLive.createInvite(nm.trim(), ph.trim()).then(function () {
        var i1 = q('[data-hook="invNewName"]'), i2 = q('[data-hook="invNewPhone"]');
        if (i1) i1.value = ""; if (i2) i2.value = "";
        renderInvites();
      }).catch(function () {}).then(function () { invCreate.disabled = false; });
    });
    var cBtn = q('[data-hook="coachBtn"]');
    if (cBtn) cBtn.addEventListener("click", function () { location.hash = "coach"; route(); });
    var pOut = q('[data-hook="pendingOut"]');
    if (pOut) pOut.addEventListener("click", function () {
      selectedClientId = null; state.clients = []; state.client = null;
      window.AYDataLive.signOut().then(function () { location.reload(); });
    });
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
        selectedClientId = null; state.clients = []; state.client = null;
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
        var noteIn = q('[data-hook="inNote"]');
        var already = state.checkins.some(function (x) { return x.date === todayLocal(); });
        var wchk = waterFieldCheck("inWaterVal", "waterErr");
        if (!wchk.ok) { save.disabled = false; return; }
        var mlNow = wchk.amountMl;
        /* لو الكمية كبيرة بنسيب التحذير ظاهر جنب زرار الحفظ حتى بعد ما الحفظ يخلص */
        var done = function (okFlag) {
          var el = q('[data-hook="saved"]') || note;
          var box = q('[data-hook="waterErr"]');
          if (okFlag && box) { box.hidden = true; box.className = "dwater__err"; }
          if (!el) return;
          el.hidden = false;
          el.textContent = okFlag
            ? (wchk.warning ? S["water.warnBig"] : (already ? S["log.savedEdit"] : S["log.saved"]))
            : S.notSaved;
          /* نازل بالشاشة لحد الرسالة عشان تبان مش مستخبية تحت الشريط */
          try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { el.scrollIntoView(); }
        };
        window.AYData.addCheckin(null, {
          weightKg: isNaN(wv) ? (state.checkins.length ? state.checkins[state.checkins.length - 1].weightKg : 0) : wv,
          waterMl: mlNow, waterCups: Math.round(mlNow / 250), sleepHours: isNaN(sv) ? 0 : sv,
          note: (noteIn && noteIn.value || "").trim()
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

  }


  /* ---------- شريط البروجريس الجانبي: كل بند بينزّل على قسمه ---------- */
  function pgJumpBind() {
    var menu = document.querySelector(".pgmenu");
    if (!menu || menu.dataset.jumpBound) return;
    menu.dataset.jumpBound = "1";
    menu.addEventListener("click", function (ev) {
      var a = ev.target.closest("[data-pg-jump]");
      if (!a) return;
      ev.preventDefault();
      var host = document.querySelector('[data-screen="progress"]');
      var tgt = host && host.querySelector('[data-hook="' + a.getAttribute("data-pg-jump") + '"]');
      if (!tgt) return;
      menu.querySelectorAll("a").forEach(function (x) { x.classList.remove("is-on"); });
      a.classList.add("is-on");
      try { tgt.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) { tgt.scrollIntoView(); }
      tgt.classList.add("pgflash");
      setTimeout(function () { tgt.classList.remove("pgflash"); }, 900);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ init(); pgJumpBind(); });
  else { init(); pgJumpBind(); }
})();
