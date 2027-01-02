/* =========================================================
   AY Nutrition — طبقة البيانات الحقيقية (Supabase)
   ---------------------------------------------------------
   نفس واجهة window.AYDataDemo بالظبط، فالشاشات مش عارفة الفرق:
   كل الدوال بترجع Promise بنفس الشكل.

   اللي بيحصل هنا:
   - الدخول والتسجيل: Supabase Auth (إيميل + كلمة سر).
   - القراءة والكتابة: جداول clients / checkins / progress_photos / plans.
   - الصور: بتترفع على bucket خاص اسمه progress-photos، وبتتعرض
     بلينك موقّع بيخلص بعد ساعة. مفيش أي صورة بتبقى عامة.

   الصلاحيات مش في الملف ده: قاعدة البيانات نفسها هي اللي بترفض أي
   قراءة أو كتابة لغير صاحبها (Row Level Security). الصفحة بتطلب،
   والسيرفر هو اللي بيقول لأ.
   ========================================================= */
window.AYDataLive = (function () {
  "use strict";
  var C = window.AYConfig || {};
  var bucket = C.bucket || "progress-photos";
  var maxBytes = C.maxPhotoBytes || 10485760;
  var sb = null;
  var userId = null;
  var coach = false;
  var SIGNED_SECONDS = 3600;

  /* نفس تاريخ الجهاز المحلي، مش UTC */
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function fail(e) {
    var m = (e && e.message) || (e && e.error_description) || String(e || "backend error");
    return new Error(m);
  }
  function check(res) {
    if (res && res.error) throw res.error;
    return res;
  }

  function mapClient(r) {
    if (!r) return null;
    return {
      id: r.id, name: r.name, email: r.email, phone: r.phone,
      age: r.age, heightCm: r.height_cm != null ? Number(r.height_cm) : null,
      goal: r.goal, planId: null, coachId: null, status: r.status, createdAt: r.created_at,
      approved: r.approved !== false
    };
  }
  function mapCheckin(r) {
    return {
      id: r.id, clientId: r.client_id, date: r.date, weightKg: Number(r.weight_kg),
      waterCups: r.water_cups || 0,
      waterMl: r.water_ml != null ? Number(r.water_ml) : (Number(r.water_cups || 0) * 250),
      sleepHours: Number(r.sleep_hours || 0),
      note: r.note || "", createdAt: r.created_at
    };
  }
  function mapPhoto(r, url) {
    return {
      id: r.id, clientId: r.client_id, checkinId: r.checkin_id, takenAt: r.taken_at,
      storagePath: url || "", label: r.label, contentType: r.content_type,
      byteSize: r.byte_size, uploadedAt: r.uploaded_at, path: r.storage_path
    };
  }
  function mapPlan(r) {
    return {
      id: r.id, clientId: r.client_id, name: r.name, weeks: r.weeks,
      items: r.items || [], meals: r.meals || [], updatedAt: r.updated_at
    };
  }

  return {
    MODE: "live",

    /* يبدأ مكتبة Supabase. بيرجع false لو المكتبة مش موجودة أو مفيش إعدادات. */
    init: function () {
      if (!window.supabase || !window.supabase.createClient) return false;
      if (!C.url || !C.key) return false;
      sb = window.supabase.createClient(C.url, C.key, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
      return true;
    },

    /* فحص سريع: في جلسة؟ والجداول موجودة؟ ولو فيه جلسة، صاحبها مدرب ولا عميل؟
       لو الجداول لسه مش موجودة بيرجع { ok:false } عشان الصفحة ترجع للبيانات الوهمية. */
    probe: function () {
      /* الأول: الجداول موجودة أصلاً؟ لو الجداول لسه مش متعملة، PostgREST بيرجع
         404 فالصفحة بترجع للبيانات الوهمية بدل ما تقع. (جدول موجود بس مش مقروء
         للزائر بيرجع فاضي 200 — يعني الفحص ده بيفرّق بين الحالتين.) */
      return sb.from("clients").select("id").limit(1).then(function (r) {
        if (r.error) throw r.error;
        return sb.auth.getSession();
      }).then(function (res) {
        var s = res && res.data && res.data.session;
        userId = s && s.user ? s.user.id : null;
        if (!s) return { ok: true, session: null, coach: false };
        return sb.rpc("is_coach").then(function (c) {
          coach = c && c.data === true;
          return { ok: true, session: s, coach: coach };
        }, function () { coach = false; return { ok: true, session: s, coach: false }; });
      }).catch(function (e) {
        return { ok: false, error: fail(e).message };
      });
    },

    refreshRole: function () {
      return sb.rpc("is_coach").then(function (c) {
        coach = c && c.data === true;
        return coach;
      }, function () { coach = false; return false; });
    },

    /* ---------- الحساب ---------- */
    signIn: function (email, password) {
      return sb.auth.signInWithPassword({ email: email, password: password }).then(function (r) {
        check(r);
        userId = r.data.user.id;
        return { clientId: userId, email: r.data.user.email };
      }).catch(function (e) { throw fail(e); });
    },
    signUp: function (email, password) {
      return sb.auth.signUp({ email: email, password: password }).then(function (r) {
        check(r);
        var s = r.data && r.data.session;
        if (!s) return { needsConfirm: true, email: email };
        userId = s.user.id;
        return { clientId: userId, needsConfirm: false };
      }).catch(function (e) { throw fail(e); });
    },
    resend: function (email) {
      return sb.auth.resend({ type: "signup", email: email }).then(function (r) {
        check(r);
        return { ok: true };
      }).catch(function (e) { throw fail(e); });
    },
    signOut: function () {
      return sb.auth.signOut().then(function () { userId = null; coach = false; return { ok: true }; })
        .catch(function (e) { throw fail(e); });
    },
    /* صورة العميل: بنحطها في فولدر باسم رقمه جوه مخزن التقييمات،
       عشان المدرب يقدر يرفعها من غير أي صلاحيات زيادة. */
    getAvatar: function (clientId) {
      if (!clientId) return Promise.resolve("");
      return sb.storage.from("assessment-photos").createSignedUrl(clientId + "/avatar.jpg", SIGNED_SECONDS)
        .then(function (s) { return (s && s.data && s.data.signedUrl) || ""; })
        .catch(function () { return ""; });
    },
    setAvatar: function (clientId, file) {
      if (!clientId || !file) return Promise.reject(new Error("missing"));
      var path = clientId + "/avatar.jpg";
      var bkt = sb.storage.from("assessment-photos");
      /* مش مسموح نعدّل صف موجود في التخزين، فبنمسح القديم الأول وبعدها بنرفع */
      return Promise.resolve(bkt.remove([path])).catch(function () { return null; })
        .then(function () { return bkt.upload(path, file, { upsert: false, contentType: file.type || "image/jpeg" }); })
        .then(function (u) { check(u); return bkt.createSignedUrl(path, SIGNED_SECONDS); })
        .then(function (s) { return (s && s.data && s.data.signedUrl) || ""; })
        .catch(function (e) { throw fail(e); });
    },
    isCoach: function () { return Promise.resolve(coach); },
    currentClientId: function () { return Promise.resolve(userId); },

    /* ---------- العميل ---------- */
    getClient: function (clientId) {
      /* العميل بيشوف سجله هو بس: لو مش مدرب، أي id تاني بيتجاهل وبنقرا حساب نفسه */
      var id = coach ? (clientId || userId) : userId;
      if (!id) return Promise.resolve(null);
      return sb.from("clients").select("*").eq("id", id).maybeSingle().then(function (r) {
        check(r);
        var c = mapClient(r.data);
        /* تأكيد أخير: سجل مش بتاع الحساب ده ميرجعش لعميل */
        if (c && !coach && userId && c.id !== userId) return null;
        return c;
      }).catch(function (e) { throw fail(e); });
    },

    listCheckins: function (clientId) {
      var id = clientId || userId;
      return sb.from("checkins").select("*").eq("client_id", id).order("date", { ascending: true })
        .then(function (r) { check(r); return (r.data || []).map(mapCheckin); })
        .catch(function (e) { throw fail(e); });
    },

    addCheckin: function (clientId, data) {
      var id = clientId || userId;
      if (!id) return Promise.reject(new Error("no session"));
      var ml = Math.max(0, Math.round(Number((data && data.waterMl) != null ? data.waterMl : ((data && data.waterCups) || 0) * 250)));
      var row = {
        client_id: id,
        date: (data && data.date) || todayISO(),
        weight_kg: Number(data && data.weightKg),
        water_cups: Math.min(40, Math.round(ml / 250)),
        sleep_hours: Number((data && data.sleepHours) || 0),
        note: (data && data.note) || ""
      };
      var rowMl = Object.assign({}, row, { water_ml: ml });
      /* سجل واحد لكل عميل في اليوم: بنعدّل سجل النهاردة لو موجود، وبنضيف بس لو مش موجود.
         الطريقة دي شغالة سواء فيه قيد unique في قاعدة البيانات أو لسه. */
      function write(useMl) {
        var payload = useMl ? rowMl : row;
        return sb.from("checkins").update(payload).eq("client_id", id).eq("date", row.date).select()
          .then(function (r) {
            check(r);
            if (r.data && r.data.length) return mapCheckin(r.data[0]);
            return sb.from("checkins").insert(payload).select().then(function (r2) {
              check(r2);
              return mapCheckin((r2.data || [])[0] || payload);
            });
          });
      }
      return write(true).catch(function (e) {
        /* عمود water_ml لسه متضافش: بنحفظ بالكوب زي الأول */
        var m = (e && (e.message || e.details || e.hint)) || "";
        if (/water_ml/i.test(m)) return write(false);
        throw fail(e);
      }).catch(function (e) { throw fail(e); });
    },

    deleteCheckin: function (checkinId) {
      if (!checkinId) return Promise.resolve(false);
      return sb.from("checkins").delete().eq("id", checkinId).then(function (r) { check(r); return true; })
        .catch(function (e) { throw fail(e); });
    },

    listPhotos: function (clientId) {
      var id = clientId || userId;
      return sb.from("progress_photos").select("*").eq("client_id", id).order("taken_at", { ascending: true })
        .then(function (r) {
          check(r);
          var rows = r.data || [];
          if (!rows.length) return [];
          var paths = rows.map(function (x) { return x.storage_path; });
          return sb.storage.from(bucket).createSignedUrls(paths, SIGNED_SECONDS).then(function (s) {
            var byPath = {};
            ((s && s.data) || []).forEach(function (u) { if (u && u.path) byPath[u.path] = u.signedUrl; });
            return rows.map(function (x) { return mapPhoto(x, byPath[x.storage_path] || ""); });
          });
        }).catch(function (e) { throw fail(e); });
    },

    /* تعديل بيانات عميل (المدرب) */
    updateClient: function (id, patch) {
      var row = {};
      if (patch.name != null) row.name = patch.name;
      if (patch.phone != null) row.phone = patch.phone;
      if (patch.age != null) row.age = patch.age === "" ? null : Number(patch.age);
      if (patch.heightCm != null) row.height_cm = patch.heightCm === "" ? null : Number(patch.heightCm);
      if (patch.goal != null) row.goal = patch.goal;
      if (patch.status != null) row.status = patch.status;
      return sb.from("clients").update(row).eq("id", id).select().then(function (r) {
        check(r);
        return mapClient((r.data || [])[0]);
      }).catch(function (e) { throw fail(e); });
    },

    /* مسح صورة: من المخزن الأول وبعدين الصف */
    deletePhoto: function (photo) {
      if (!photo) return Promise.reject(new Error("no photo"));
      var path = photo.path || photo.storagePath || "";
      var first = path ? sb.storage.from(bucket).remove([path]).catch(function () { return null; }) : Promise.resolve(null);
      return first.then(function () {
        return sb.from("progress_photos").delete().eq("id", photo.id);
      }).then(function (r) { check(r); return true; })
        .catch(function (e) { throw fail(e); });
    },

    /* حذف عميل بكل اللي يخصه. بيرجع عدد اللي اتمسح من كل نوع.
       كل خطوة لوحدها: لو صلاحية نوع واحد ناقصة، الباقي بيكمل،
       ولو صف العميل نفسه ماتمسحش بنقول للمستخدم بصراحة. */
    deleteClient: function (id) {
      var out = { photos: 0, checkins: 0, submissions: 0, client: 0 };
      /* بعض نتائج supabase مش Promise حقيقي (مفيش فيها .catch)، فبنلفها الأول */
      var soft = function (p) { return Promise.resolve(p).catch(function () { return null; }); };
      return soft(sb.from("progress_photos").select("storage_path").eq("client_id", id)).then(function (r) {
        var paths = ((r && r.data) || []).map(function (x) { return x.storage_path; }).filter(Boolean);
        out.photos = paths.length;
        return paths.length ? soft(sb.storage.from(bucket).remove(paths)) : null;
      }).then(function () {
        return soft(sb.from("progress_photos").delete().eq("client_id", id));
      }).then(function () {
        return soft(sb.from("checkins").delete().eq("client_id", id).select());
      }).then(function (r) {
        out.checkins = ((r && r.data) || []).length;
        return soft(sb.from("plans").delete().eq("client_id", id));
      }).then(function () {
        return soft(sb.from("submissions").delete().eq("client_id", id).select());
      }).then(function (r) {
        out.submissions = ((r && r.data) || []).length;
        return sb.from("clients").delete().eq("id", id).select();
      }).then(function (r) {
        check(r);
        out.client = ((r && r.data) || []).length;
        if (out.client) return out;
        /* الصف ماترجعش في الرد: نتأكد إنه اتمسح فعلا ولا لسه موجود */
        return sb.from("clients").select("id").eq("id", id).maybeSingle().then(function (chk) {
          if (chk && !chk.error && !chk.data) { out.client = 1; return out; }
          var e2 = new Error("delete_blocked");
          e2.code = "delete_blocked";
          throw e2;
        });
      }).catch(function (e) {
        if (e && e.code === "delete_blocked") throw e;
        throw fail(e);
      });
    },

    addPhoto: function (clientId, file, label) {
      var id = clientId || userId;
      if (!id) return Promise.reject(new Error("no session"));
      if (!file) return Promise.reject(new Error("no file"));
      if (file.size > maxBytes) return Promise.reject(new Error("too big"));
      var ext = (file.name && file.name.split(".").pop()) || "jpg";
      var path = id + "/" + Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;
      var row = null;
      return sb.storage.from(bucket).upload(path, file, { contentType: file.type || "image/jpeg", upsert: false })
        .then(function (u) { check(u); return sb.from("progress_photos").insert({
          client_id: id, taken_at: todayISO(), storage_path: path, label: label || "other",
          content_type: file.type || "image/jpeg", byte_size: file.size
        }).select(); })
        .then(function (r) { check(r); row = (r.data || [])[0]; return sb.storage.from(bucket).createSignedUrl(path, SIGNED_SECONDS); })
        .then(function (s) { return mapPhoto(row || { id: path, client_id: id, taken_at: todayISO(), storage_path: path, label: label || "other", content_type: file.type, byte_size: file.size }, (s && s.data && s.data.signedUrl) || ""); })
        .catch(function (e) { throw fail(e); });
    },

    getPlan: function (clientId) {
      var id = clientId || userId;
      return sb.from("plans").select("*").eq("client_id", id).order("updated_at", { ascending: false }).limit(1)
        .then(function (r) { check(r); var row = (r.data || [])[0]; return row ? mapPlan(row) : null; })
        .catch(function (e) { throw fail(e); });
    },

    /* ---------- المدرب ---------- */
    coachSummary: function () {
      var t = todayISO();
      return Promise.all([
        sb.from("clients").select("id", { count: "exact", head: true }).neq("status", "archived"),
        sb.from("checkins").select("id", { count: "exact", head: true }).eq("date", t)
      ]).then(function (res) {
        check(res[0]); check(res[1]);
        return { totalClients: res[0].count || 0, checkinsToday: res[1].count || 0 };
      }).catch(function (e) { throw fail(e); });
    },

    /* ---------- البروجريس: صف لكل عميل ---------- */
    getProgress: function (clientId) {
      return sb.from("client_progress").select("data,updated_at").eq("client_id", clientId).maybeSingle()
        .then(function (r) { check(r); return (r && r.data && r.data.data) || {}; })
        .catch(function (e) {
          var _m = (e && (e.message || e.error_description)) || "";
          if ((e && (e.code === "42P01" || e.code === "PGRST205")) || /does not exist|relation|could not find the table/i.test(_m)) {
            var er = new Error("no_progress_table");
            er.code = "no_progress_table";
            throw er;
          }
          throw fail(e);
        });
    },
    saveProgress: function (clientId, data) {
      return sb.from("client_progress")
        .upsert({ client_id: clientId, data: data || {}, updated_at: new Date().toISOString() }, { onConflict: "client_id" })
        .then(function (r) { check(r); return true; })
        .catch(function (e) {
          var _m = (e && (e.message || e.error_description)) || "";
          if ((e && (e.code === "42P01" || e.code === "PGRST205")) || /does not exist|relation|could not find the table/i.test(_m)) {
            var er = new Error("no_progress_table");
            er.code = "no_progress_table";
            throw er;
          }
          throw fail(e);
        });
    },

    /* ---------- الدعوات والموافقة ---------- */
    createInvite: function (name, phone) {
      return sb.from("invites").insert({ label: name || null, phone: phone || null }).select()
        .then(function (r) { check(r); return (r.data || [])[0]; })
        .catch(function (e) { throw fail(e); });
    },
    listInvites: function () {
      return sb.from("invites").select("token,label,phone,created_at,expires_at,used_at,revoked")
        .order("created_at", { ascending: false }).limit(60)
        .then(function (r) { check(r); return r.data || []; })
        .catch(function (e) { throw fail(e); });
    },
    deleteInvite: function (token) {
      return sb.from("invites").delete().eq("token", token).select().then(function (r) {
        check(r);
        if (!((r && r.data) || []).length) {
          var e2 = new Error("delete_blocked");
          e2.code = "delete_blocked";
          throw e2;
        }
        return true;
      }).catch(function (e) {
        if (e && e.code === "delete_blocked") throw e;
        throw fail(e);
      });
    },
    updateInvite: function (token, patch) {
      return sb.from("invites").update({ label: patch.label, phone: patch.phone }).eq("token", token)
        .then(function (r) { check(r); return true; }).catch(function (e) { throw fail(e); });
    },
    setInviteRevoked: function (token, val) {
      return sb.from("invites").update({ revoked: !!val }).eq("token", token).select()
        .then(function (r) { check(r); return true; }).catch(function (e) { throw fail(e); });
    },
    revokeInvite: function (token) {
      return sb.from("invites").update({ revoked: true }).eq("token", token)
        .then(function (r) { check(r); return true; })
        .catch(function (e) { throw fail(e); });
    },
    /* لينك العميل اللي بيدخل منه ويسجل: مربوط بالعميل، ولو مفيش ندوّر برقمه */
    clientInvite: function (clientId, phone) {
      var tok = null, ph = phone || "";
      return sb.from("clients").select("invite_token,phone").eq("id", clientId).maybeSingle()
        .then(function (r) { if (r && r.data) { tok = r.data.invite_token || null; ph = r.data.phone || ph; } })
        .catch(function () {})
        .then(function () {
          return sb.from("invites").select("token,label,phone,created_at,expires_at,used_at,revoked")
            .order("created_at", { ascending: false }).limit(200);
        })
        .then(function (r) {
          check(r);
          var rows = r.data || [];
          if (tok) {
            var m = rows.filter(function (x) { return x.token === tok; })[0];
            if (m) return m;
          }
          var d = String(ph || "").replace(/\D/g, "").slice(-9);
          if (!d) return null;
          var hit = rows.filter(function (x) {
            return String(x.phone || "").replace(/\D/g, "").slice(-9) === d;
          })[0];
          return hit || null;
        })
        .catch(function (e) { throw fail(e); });
    },
    linkInviteToClient: function (clientId, token) {
      return sb.from("clients").update({ invite_token: token }).eq("id", clientId)
        .then(function (r) { check(r); return true; })
        .catch(function () { return false; });
    },
    inviteStatus: function (token) {
      return sb.rpc("invite_status", { t: token })
        .then(function (r) { check(r); return r.data || { valid: false }; })
        .catch(function () { return { valid: false }; });
    },
    claimInvite: function (token, name, phone) {
      return sb.rpc("claim_invite", { t: token, p_name: name, p_phone: phone })
        .then(function (r) { check(r); return r.data || { ok: false, reason: "unknown" }; })
        .catch(function (e) { throw fail(e); });
    },
    myApproval: function () {
      if (!userId) return Promise.resolve(null);
      return sb.from("clients").select("approved,name,phone").eq("id", userId).maybeSingle()
        .then(function (r) { check(r); return r.data || null; })
        .catch(function () { return null; });
    },
    listPending: function () {
      return sb.from("clients").select("id,name,phone,created_at,approved").eq("approved", false)
        .order("created_at", { ascending: false }).limit(100)
        .then(function (r) { check(r); return r.data || []; })
        .catch(function (e) { throw fail(e); });
    },
    setApproved: function (id, ok) {
      return sb.from("clients").update({ approved: !!ok, approved_at: ok ? new Date().toISOString() : null })
        .eq("id", id)
        .then(function (r) { check(r); return true; })
        .catch(function (e) { throw fail(e); });
    },

    /* مسح تقييم بكل صوره: الصور من المخزن، وبعدها الصف نفسه (صور الجدول بتتمسح معاه) */
    deleteSubmission: function (id) {
      if (!id) return Promise.reject(new Error("no id"));
      var out = { photos: 0, submission: 0 };
      return sb.from("submission_photos").select("storage_path").eq("submission_id", id).then(function (r) {
        var paths = ((r && r.data) || []).map(function (x) { return x.storage_path; }).filter(Boolean);
        out.photos = paths.length;
        return paths.length ? sb.storage.from("assessment-photos").remove(paths).catch(function () { return null; }) : null;
      }).then(function () {
        return sb.from("submissions").delete().eq("id", id).select();
      }).then(function (r) {
        check(r);
        out.submission = ((r && r.data) || []).length;
        if (!out.submission) {
          var e2 = new Error("delete_blocked");
          e2.code = "delete_blocked";
          throw e2;
        }
        return out;
      }).catch(function (e) {
        if (e && e.code === "delete_blocked") throw e;
        throw fail(e);
      });
    },

    listSubmissions: function () {
      var cols = "id,created_at,name,phone,lang,status";
      return sb.from("submissions").select(cols + ",client_id")
        .order("created_at", { ascending: false }).limit(100)
        .then(function (r) { check(r); return r.data || []; })
        .catch(function () {
          /* العمود لسه متضافش في قاعدة البيانات: نقرا من غير ربط الحساب */
          return sb.from("submissions").select(cols)
            .order("created_at", { ascending: false }).limit(100)
            .then(function (r) { check(r); return r.data || []; })
            .catch(function (e) { throw fail(e); });
        });
    },

    /* تقييم صاحب الحساب الحالي، لو بعت واحد */
    mySubmission: function () {
      if (!userId) return Promise.resolve(null);
      return sb.from("submissions").select("id,created_at,status,client_id").eq("client_id", userId)
        .order("created_at", { ascending: false }).limit(1)
        .then(function (r) { check(r); return (r.data && r.data[0]) || null; })
        .catch(function () { return null; });
    },

    getSubmission: function (id) {
      return sb.from("submissions").select("*").eq("id", id).maybeSingle().then(function (r) {
        check(r);
        var row = r.data;
        if (!row) return null;
        return sb.from("submission_photos").select("*").eq("submission_id", id).order("slot", { ascending: true })
          .then(function (pr) {
            check(pr);
            var rows = pr.data || [];
            if (!rows.length) return { submission: row, photos: [] };
            return sb.storage.from("assessment-photos").createSignedUrls(rows.map(function (x) { return x.storage_path; }), 3600)
              .then(function (sg) {
                var byPath = {};
                ((sg && sg.data) || []).forEach(function (u) { if (u && u.path) byPath[u.path] = u.signedUrl; });
                return {
                  submission: row,
                  photos: rows.map(function (x) {
                    return { id: x.id, questionId: x.question_id, slot: x.slot, path: x.storage_path,
                             url: byPath[x.storage_path] || "", contentType: x.content_type };
                  })
                };
              });
          });
      }).catch(function (e) { throw fail(e); });
    },

    listClients: function (includeArchived) {
      var q0 = sb.from("clients").select("id,name,age,height_cm,status,created_at,approved,phone");
      if (!includeArchived) q0 = q0.neq("status", "archived");
      return q0.order("created_at", { ascending: false })
        .then(function (r) {
          check(r);
          var rows = r.data || [];
          if (!rows.length) return [];
          return sb.from("checkins").select("client_id,date,weight_kg").order("date", { ascending: true }).then(function (c) {
            check(c);
            var by = {};
            (c.data || []).forEach(function (x) { (by[x.client_id] = by[x.client_id] || []).push(x); });
            return rows.map(function (cl) {
              var arr = by[cl.id] || [];
              var w = arr.map(function (x) { return Number(x.weight_kg); });
              return {
                id: cl.id, name: cl.name, age: cl.age, approved: cl.approved !== false,
                phone: cl.phone || "", status: cl.status || "active",
                heightCm: cl.height_cm != null ? Number(cl.height_cm) : null,
                currentWeightKg: w.length ? w[w.length - 1] : null,
                startWeightKg: w.length ? w[0] : null,
                lastCheckinDate: arr.length ? arr[arr.length - 1].date : null,
                weights: w
              };
            });
          });
        }).catch(function (e) { throw fail(e); });
    }
  };
})();
