-- جدول البروجريس: صف واحد لكل عميل، والبيانات جواه JSON
create table if not exists public.client_progress (
  client_id  uuid primary key references public.clients(id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.client_progress enable row level security;

drop policy if exists cp_coach on public.client_progress;
create policy cp_coach on public.client_progress for all to authenticated
  using (public.is_coach()) with check (public.is_coach());

drop policy if exists cp_self_read on public.client_progress;
create policy cp_self_read on public.client_progress for select to authenticated
  using (client_id = auth.uid());

drop policy if exists cp_self_insert on public.client_progress;
create policy cp_self_insert on public.client_progress for insert to authenticated
  with check (client_id = auth.uid() and public.i_am_approved());

drop policy if exists cp_self_update on public.client_progress;
create policy cp_self_update on public.client_progress for update to authenticated
  using (client_id = auth.uid() and public.i_am_approved())
  with check (client_id = auth.uid() and public.i_am_approved());

grant select, insert, update, delete on public.client_progress to authenticated;

select 'client_progress' as item, count(*)::text as value from public.client_progress
union all
select 'policies', coalesce(string_agg(policyname, ', ' order by policyname), 'none')
  from pg_policies where schemaname = 'public' and tablename = 'client_progress';
