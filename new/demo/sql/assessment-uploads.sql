-- =========================================================
-- AY Nutrition — تقييم العملاء: استقبال الإجابات والصور
-- Run this ONCE in: Supabase Dashboard -> SQL Editor -> Run
-- Safe to run more than once.
--
-- ده الجزء التاني بعد سكربت الحسابات. بيعمل:
--   • جدول submissions  = كل تقييم بيتبعت (الإجابات كلها)
--   • جدول submission_photos = صور كل تقييم
--   • bucket خاص اسمه assessment-photos
-- الزائر اللي بيملا التقييم يقدر يضيف صف وصور في فولدر باسم التقييم بتاعه بس،
-- ومحدش يقدر يقرا أي حاجة غير المدرب.
-- =========================================================

-- (1) الجداول
create table if not exists public.submissions (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name       text,
  phone      text,
  email      text,
  lang       text not null default 'ar',
  answers    jsonb not null default '{}'::jsonb,
  status     text not null default 'new' check (status in ('new','seen')),
  seen_at    timestamptz
);

create table if not exists public.submission_photos (
  id            uuid primary key default gen_random_uuid(),
  submission_id uuid not null references public.submissions(id) on delete cascade,
  question_id   text not null,
  slot          int not null default 0,
  storage_path  text not null,
  content_type  text not null default 'image/jpeg',
  byte_size     int not null default 0,
  created_at    timestamptz not null default now()
);

create index if not exists submissions_created on public.submissions (created_at desc);
create index if not exists submission_photos_sub on public.submission_photos (submission_id, slot);

-- (2) دالة بتقول للزائر: التقييم ده موجود؟ (من غير ما يقدر يقرا الجدول)
create or replace function public.submission_exists(sid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.submissions s where s.id = sid);
$$;

grant execute on function public.submission_exists(uuid) to anon, authenticated;

-- (3) الصلاحيات
alter table public.submissions       enable row level security;
alter table public.submission_photos enable row level security;

-- الزائر: يضيف تقييم جديد بس. مفيش قراءة، مفيش تعديل، مفيش مسح.
drop policy if exists submissions_insert_public on public.submissions;
create policy submissions_insert_public on public.submissions for insert to anon, authenticated
  with check (true);

-- المدرب: يقرا كل التقييمات ويعلّم عليها.
drop policy if exists submissions_read_coach on public.submissions;
create policy submissions_read_coach on public.submissions for select to authenticated
  using (public.is_coach());

drop policy if exists submissions_update_coach on public.submissions;
create policy submissions_update_coach on public.submissions for update to authenticated
  using (public.is_coach()) with check (public.is_coach());

-- الزائر: يضيف صف صورة لتقييم موجود بس.
drop policy if exists submission_photos_insert_public on public.submission_photos;
create policy submission_photos_insert_public on public.submission_photos for insert to anon, authenticated
  with check (public.submission_exists(submission_id));

drop policy if exists submission_photos_read_coach on public.submission_photos;
create policy submission_photos_read_coach on public.submission_photos for select to authenticated
  using (public.is_coach());

-- (4) مخزن الصور: bucket خاص، كل تقييم في فولدر باسمه
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('assessment-photos', 'assessment-photos', false, 12582912,
        array['image/jpeg','image/png','image/webp','image/heic'])
on conflict (id) do update
  set public = false,
      file_size_limit = 12582912,
      allowed_mime_types = excluded.allowed_mime_types;

-- الزائر: يرفع جوه فولدر تقييم موجود بس (اسم الفولدر = رقم التقييم).
drop policy if exists assess_obj_insert_public on storage.objects;
create policy assess_obj_insert_public on storage.objects for insert to anon, authenticated
  with check (
    bucket_id = 'assessment-photos'
    -- الفولدر الأول لازم يكون رقم تقييم (uuid)، والملف جواه بس
    and ((storage.foldername(name))[1]) ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    and array_length(storage.foldername(name), 1) = 1
    and lower(name) ~ '\.(jpg|jpeg|png|webp|heic)$'
  );

-- المدرب بس: يقرا الصور (بلينك موقّع).
drop policy if exists assess_obj_read_coach on storage.objects;
create policy assess_obj_read_coach on storage.objects for select to authenticated
  using (bucket_id = 'assessment-photos' and public.is_coach());

drop policy if exists assess_obj_delete_coach on storage.objects;
create policy assess_obj_delete_coach on storage.objects for delete to authenticated
  using (bucket_id = 'assessment-photos' and public.is_coach());

-- (5) تأكيد — النتيجة اللي هتظهر تحت
select 'tables' as item,
       (select string_agg(tablename, ', ' order by tablename)
          from pg_tables
         where schemaname = 'public'
           and tablename in ('submissions','submission_photos')) as value
union all
select 'policies', count(*)::text
  from pg_policies
 where schemaname in ('public','storage')
   and policyname like any (array['submissions_%','submission_photos_%','assess_obj_%'])
union all
select 'assessment bucket',
       coalesce((select case when public then 'PUBLIC (!)' else 'private' end
                   from storage.buckets where id = 'assessment-photos'), 'MISSING')
union all
select 'submission_exists()',
       coalesce((select 'ok' from pg_proc p join pg_namespace n on n.oid = p.pronamespace
                  where n.nspname = 'public' and p.proname = 'submission_exists'), 'MISSING');

-- =========================================================
-- (6) الدعوات وموافقة المدرب
-- لينك واحد لكل عميل، استخدام مرة واحدة، وبيوقف بعد أول تسجيل أو بعد 14 يوم.
-- والعميل مايشوفش أي بيانات غير بعد موافقة المدرب.
-- =========================================================

create table if not exists public.invites (
  token      uuid primary key default gen_random_uuid(),
  label      text,          -- اسم العميل زي ما المدرب كتبه
  phone      text,          -- رقمه: اللينك مقفول على الرقم ده
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '14 days'),
  used_at    timestamptz,
  used_by    uuid references auth.users(id) on delete set null,
  revoked    boolean not null default false
);

alter table public.invites enable row level security;

drop policy if exists invites_coach on public.invites;
create policy invites_coach on public.invites for all to authenticated
  using (public.is_coach()) with check (public.is_coach());

alter table public.invites add column if not exists phone text;
alter table public.clients add column if not exists approved boolean not null default false;
alter table public.clients add column if not exists invite_token uuid references public.invites(token) on delete set null;
alter table public.clients add column if not exists approved_at timestamptz;

-- هل العميل الحالي معتمد؟
create or replace function public.i_am_approved()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select c.approved from public.clients c where c.id = auth.uid()), false);
$$;
grant execute on function public.i_am_approved() to authenticated;

-- فحص لينك الدعوة قبل ما نعرض الفورم
create or replace function public.invite_status(t uuid)
returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(
    (select jsonb_build_object('valid', (not i.revoked and i.used_at is null and i.expires_at > now()), 'label', i.label)
       from public.invites i where i.token = t),
    jsonb_build_object('valid', false, 'label', null));
$$;
grant execute on function public.invite_status(uuid) to anon, authenticated;

-- استهلاك الدعوة عند التسجيل
create or replace function public.claim_invite(t uuid, p_name text default null, p_phone text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare inv public.invites; uid uuid := auth.uid();
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'no_session'); end if;
  select * into inv from public.invites where token = t for update;
  if not found then return jsonb_build_object('ok', false, 'reason', 'unknown'); end if;
  if inv.revoked then return jsonb_build_object('ok', false, 'reason', 'revoked'); end if;
  if inv.used_at is not null and inv.used_by is distinct from uid then
    return jsonb_build_object('ok', false, 'reason', 'used');
  end if;
  if inv.expires_at < now() then return jsonb_build_object('ok', false, 'reason', 'expired'); end if;
  -- اللينك مقفول على رقم العميل: لازم نفس الرقم اللي المدرب كتبه
  if coalesce(trim(inv.phone), '') <> '' then
    if right(regexp_replace(coalesce(p_phone, ''), '\D', '', 'g'), 9)
       <> right(regexp_replace(inv.phone, '\D', '', 'g'), 9) then
      return jsonb_build_object('ok', false, 'reason', 'phone_mismatch');
    end if;
  end if;
  update public.invites set used_at = coalesce(used_at, now()), used_by = uid where token = t;
  update public.clients
     set name = coalesce(nullif(trim(p_name), ''), name),
         phone = coalesce(nullif(trim(p_phone), ''), phone),
         invite_token = t
   where id = uid;
  return jsonb_build_object('ok', true);
end $$;
grant execute on function public.claim_invite(uuid, text, text) to authenticated;

-- البيانات ما تتفتحش غير بعد الموافقة: نعيد كتابة سياسات العميل
drop policy if exists checkins_read   on public.checkins;
drop policy if exists checkins_insert on public.checkins;
drop policy if exists checkins_update on public.checkins;
drop policy if exists checkins_delete on public.checkins;
create policy checkins_read on public.checkins for select to authenticated
  using (public.is_coach() or (client_id = auth.uid() and public.i_am_approved()));
create policy checkins_insert on public.checkins for insert to authenticated
  with check (client_id = auth.uid() and public.i_am_approved());
create policy checkins_update on public.checkins for update to authenticated
  using (client_id = auth.uid() and public.i_am_approved())
  with check (client_id = auth.uid() and public.i_am_approved());
create policy checkins_delete on public.checkins for delete to authenticated
  using (public.is_coach() or (client_id = auth.uid() and public.i_am_approved()));

drop policy if exists photos_read   on public.progress_photos;
drop policy if exists photos_insert on public.progress_photos;
drop policy if exists photos_update on public.progress_photos;
create policy photos_read on public.progress_photos for select to authenticated
  using (public.is_coach() or (client_id = auth.uid() and public.i_am_approved()));
create policy photos_insert on public.progress_photos for insert to authenticated
  with check (client_id = auth.uid() and public.i_am_approved());
create policy photos_update on public.progress_photos for update to authenticated
  using (client_id = auth.uid() and public.i_am_approved())
  with check (client_id = auth.uid() and public.i_am_approved());

drop policy if exists photos_delete on public.progress_photos;
create policy photos_delete on public.progress_photos for delete to authenticated
  using (public.is_coach() or client_id = auth.uid());

drop policy if exists plans_read on public.plans;
create policy plans_read on public.plans for select to authenticated
  using (public.is_coach() or (client_id = auth.uid() and public.i_am_approved()));

-- تأكيد إضافي
select 'invites' as item,
       coalesce((select count(*)::text from public.invites), '0') as value
union all
select 'approved column',
       coalesce((select 'ok' from information_schema.columns
                  where table_schema='public' and table_name='clients' and column_name='approved'), 'MISSING');

-- =========================================================
-- (7) ربط التقييم بحساب العميل
-- عميل واحد = ملف واحد: التقييم اللي بيتفتح من جوه حساب العميل
-- بيتسجل عليه رقم حسابه، فمش محتاج تطابق بالاسم والرقم.
-- =========================================================
alter table public.submissions add column if not exists client_id uuid;
create index if not exists submissions_client on public.submissions (client_id);

-- العميل يقدر يشوف تقييمه هو بس، عشان شاشته تقول له "وصل التقييم"
drop policy if exists submissions_read_own on public.submissions;
create policy submissions_read_own on public.submissions for select to authenticated
  using (client_id = auth.uid());

-- تأكيد
select 'client_id column' as item,
       coalesce((select 'ok' from information_schema.columns
                  where table_schema='public' and table_name='submissions' and column_name='client_id'), 'MISSING') as value;

-- =========================================================
-- (8) المدرب يقدر يمسح تقييم (بيستخدم لما يمسح عميل بالكامل)
-- =========================================================
drop policy if exists submissions_delete_coach on public.submissions;
create policy submissions_delete_coach on public.submissions for delete to authenticated
  using (public.is_coach());
