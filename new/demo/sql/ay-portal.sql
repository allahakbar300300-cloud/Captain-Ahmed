-- =========================================================
-- AY Nutrition — client portal
-- Run this ONCE in: Supabase Dashboard -> SQL Editor -> Run
-- It creates the tables, the row-level security rules, and the photo bucket.
-- Safe to run more than once.
-- =========================================================

-- (1) المدرب: الإيميل ده هو إيميل حساب المدرب. لو اتغير، غيّره هنا وشغّل السكربت تاني.
create table if not exists public.coaches (
  email      text primary key,
  created_at timestamptz not null default now()
);

insert into public.coaches (email) values ('allahakbar300300@gmail.com')
  on conflict (email) do nothing;

-- تأكيد حساب المدرب: لو حساب المدرب اتسجل قبل ما نقفل "Confirm email"،
-- الإيميل بيفضل غير مؤكد و is_coach() بترجع false فالصفحة بتعامله كعميل.
-- السطر ده بيأكد الإيميل بتاعه، ومن غير أي ضرر لو كان متأكد أصلاً.
update auth.users
   set email_confirmed_at = coalesce(email_confirmed_at, now())
 where email_confirmed_at is null
   and lower(email) in (select lower(email) from public.coaches);

-- تنظيف: لو كان فيه إيميل مؤقت من نسخة قديمة من السكربت، بيتشال.
delete from public.coaches where email = 'coach-email@example.com';

alter table public.coaches enable row level security;
-- مفيش أي policy هنا بالعمد: الجدول ده بيتقري من الدالة اللي تحت بس،
-- ومفيش حد بيوصله من المتصفح.

-- الدالة اللي بتقول: هل اللي بيسأل ده المدرب؟
-- بتشترط إن الإيميل متأكد (email_confirmed_at) عشان محدش يسجّل بإيميل حد تاني.
create or replace function public.is_coach()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1
    from public.coaches c
    join auth.users u on lower(u.email) = lower(c.email)
    where u.id = auth.uid()
      and u.email_confirmed_at is not null
  );
$$;

grant execute on function public.is_coach() to anon, authenticated;

-- (2) الجداول
create table if not exists public.clients (
  id         uuid primary key references auth.users(id) on delete cascade,
  name       text not null default 'عميل',
  email      text not null default '',
  phone      text,
  age        int,
  height_cm  numeric,
  goal       text check (goal in ('lose','gain','recomp','performance')),
  status     text not null default 'active' check (status in ('active','paused','archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.checkins (
  id          uuid primary key default gen_random_uuid(),
  client_id   uuid not null references public.clients(id) on delete cascade,
  date        date not null,
  weight_kg   numeric not null check (weight_kg > 0 and weight_kg < 500),
  water_cups  int not null default 0 check (water_cups between 0 and 40),
  sleep_hours numeric not null default 0 check (sleep_hours >= 0 and sleep_hours <= 24),
  note        text not null default '',
  created_at  timestamptz not null default now(),
  unique (client_id, date)
);

create table if not exists public.progress_photos (
  id           uuid primary key default gen_random_uuid(),
  client_id    uuid not null references public.clients(id) on delete cascade,
  checkin_id   uuid references public.checkins(id) on delete set null,
  taken_at     date not null default current_date,
  storage_path text not null,
  label        text not null default 'other' check (label in ('before','week4','after','today','other')),
  content_type text not null default 'image/jpeg',
  byte_size    int not null default 0,
  uploaded_at  timestamptz not null default now()
);

create table if not exists public.plans (
  id         uuid primary key default gen_random_uuid(),
  client_id  uuid not null references public.clients(id) on delete cascade,
  name       text not null,
  weeks      int,
  items      text[] not null default '{}',
  meals      text[] not null default '{}',
  updated_at timestamptz not null default now()
);

create index if not exists checkins_client_date on public.checkins (client_id, date desc);
create index if not exists photos_client on public.progress_photos (client_id, taken_at desc);
create index if not exists plans_client on public.plans (client_id, updated_at desc);

-- (3) كل عميل بيتعمل له سجل تلقائي أول ما يسجّل
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- حساب المدرب مش عميل، فمش بنعمل له سجل في جدول العملاء.
  insert into public.clients (id, email, name)
  select new.id, coalesce(new.email, ''), split_part(coalesce(new.email, 'عميل'), '@', 1)
  where not exists (
    select 1 from public.coaches c where lower(c.email) = lower(coalesce(new.email, ''))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- لو حساب المدرب كان اتسجل قبل كده كعميل، بيتشال من جدول العملاء.
delete from public.clients c
where exists (select 1 from public.coaches k where lower(k.email) = lower(c.email));

-- (4) الصلاحيات: العميل بيشوف سجله هو بس، والمدرب بيشوف الكل
alter table public.clients         enable row level security;
alter table public.checkins        enable row level security;
alter table public.progress_photos enable row level security;
alter table public.plans           enable row level security;

drop policy if exists clients_read   on public.clients;
drop policy if exists clients_insert on public.clients;
drop policy if exists clients_update on public.clients;
create policy clients_read on public.clients for select to authenticated
  using (id = auth.uid() or public.is_coach());
create policy clients_insert on public.clients for insert to authenticated
  with check (id = auth.uid());
create policy clients_update on public.clients for update to authenticated
  using (id = auth.uid() or public.is_coach())
  with check (id = auth.uid() or public.is_coach());

drop policy if exists checkins_read   on public.checkins;
drop policy if exists checkins_insert on public.checkins;
drop policy if exists checkins_update on public.checkins;
drop policy if exists checkins_delete on public.checkins;
create policy checkins_read on public.checkins for select to authenticated
  using (client_id = auth.uid() or public.is_coach());
create policy checkins_insert on public.checkins for insert to authenticated
  with check (client_id = auth.uid());
create policy checkins_update on public.checkins for update to authenticated
  using (client_id = auth.uid()) with check (client_id = auth.uid());
create policy checkins_delete on public.checkins for delete to authenticated
  using (client_id = auth.uid());

drop policy if exists photos_read   on public.progress_photos;
drop policy if exists photos_insert on public.progress_photos;
drop policy if exists photos_update on public.progress_photos;
drop policy if exists photos_delete on public.progress_photos;
create policy photos_read on public.progress_photos for select to authenticated
  using (client_id = auth.uid() or public.is_coach());
create policy photos_insert on public.progress_photos for insert to authenticated
  with check (client_id = auth.uid());
create policy photos_update on public.progress_photos for update to authenticated
  using (client_id = auth.uid()) with check (client_id = auth.uid());
create policy photos_delete on public.progress_photos for delete to authenticated
  using (client_id = auth.uid() or public.is_coach());

drop policy if exists plans_read  on public.plans;
drop policy if exists plans_write on public.plans;
drop policy if exists plans_update on public.plans;
drop policy if exists plans_delete on public.plans;
create policy plans_read on public.plans for select to authenticated
  using (client_id = auth.uid() or public.is_coach());
create policy plans_write on public.plans for insert to authenticated
  with check (public.is_coach());
create policy plans_update on public.plans for update to authenticated
  using (public.is_coach()) with check (public.is_coach());
create policy plans_delete on public.plans for delete to authenticated
  using (public.is_coach());

-- (5) مخزن الصور: bucket خاص (مش عام)، كل صورة في فولدر باسم صاحبها
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('progress-photos', 'progress-photos', false, 10485760,
        array['image/jpeg','image/png','image/webp','image/heic'])
on conflict (id) do update
  set public = false,
      file_size_limit = 10485760,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists photos_obj_read   on storage.objects;
drop policy if exists photos_obj_insert on storage.objects;
drop policy if exists photos_obj_update on storage.objects;
drop policy if exists photos_obj_delete on storage.objects;

create policy photos_obj_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'progress-photos' and (storage.foldername(name))[1] = auth.uid()::text);

create policy photos_obj_read on storage.objects for select to authenticated
  using (bucket_id = 'progress-photos'
         and ((storage.foldername(name))[1] = auth.uid()::text or public.is_coach()));

create policy photos_obj_update on storage.objects for update to authenticated
  using (bucket_id = 'progress-photos'
         and ((storage.foldername(name))[1] = auth.uid()::text or public.is_coach()));

create policy photos_obj_delete on storage.objects for delete to authenticated
  using (bucket_id = 'progress-photos'
         and ((storage.foldername(name))[1] = auth.uid()::text or public.is_coach()));

-- (6) تأكيد إن كل حاجة اتعملت — النتيجة اللي هتظهر تحت
select 'tables' as item, string_agg(tablename, ', ' order by tablename) as value
from pg_tables where schemaname = 'public'
  and tablename in ('clients','checkins','progress_photos','plans','coaches')
union all
select 'policies', count(*)::text from pg_policies where schemaname in ('public','storage')
union all
select 'photo bucket', coalesce((select case when public then 'PUBLIC (!)' else 'private' end
                                 from storage.buckets where id = 'progress-photos'), 'MISSING')
union all
select 'coach email', coalesce((select string_agg(email, ', ') from public.coaches), 'none');

-- =========================================================
-- سجل واحد لكل عميل في اليوم
-- لو العميل دوس "سجل" أكتر من مرة في نفس اليوم، الصفوف المتكررة بتتشال
-- وبيتبقى صف واحد، وبعد كده قاعدة البيانات نفسها بتمنع التكرار.
-- =========================================================
delete from public.checkins a
 using public.checkins b
 where a.client_id = b.client_id
   and a.date = b.date
   and a.ctid < b.ctid;

create unique index if not exists checkins_client_day on public.checkins (client_id, date);

select 'checkins one-per-day index' as item,
       coalesce((select 'ok' from pg_indexes
                  where schemaname='public' and tablename='checkins' and indexname='checkins_client_day'), 'MISSING') as value;

-- =========================================================
-- المدرب يقدر يمسح عميل بكل اللي يخصه
-- =========================================================
drop policy if exists clients_delete on public.clients;
create policy clients_delete on public.clients for delete to authenticated
  using (public.is_coach());

drop policy if exists checkins_delete on public.checkins;
create policy checkins_delete on public.checkins for delete to authenticated
  using (client_id = auth.uid() or public.is_coach());

select 'coach delete policies' as item,
       coalesce((select string_agg(policyname, ', ' order by policyname) from pg_policies
                  where schemaname='public' and cmd='DELETE' and tablename in ('clients','checkins')), 'MISSING') as value;

-- =========================================================
-- الماء بأي وحدة: بنحفظ المقدار بالملي في العمود الجديد
-- (الكوب لسه بيتحفظ في water_cups عشان الحسابات القديمة تفضل شغالة)
-- =========================================================
alter table public.checkins add column if not exists water_ml integer;

select 'water_ml column' as item,
       coalesce((select 'ok' from information_schema.columns
                  where table_schema='public' and table_name='checkins' and column_name='water_ml'), 'MISSING') as value;
