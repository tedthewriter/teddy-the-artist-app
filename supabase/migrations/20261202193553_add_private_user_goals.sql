create table public.user_goals (
  user_id uuid not null references auth.users(id) on delete cascade,
  id text not null check (char_length(id) between 1 and 100),
  title text not null check (char_length(btrim(title)) between 1 and 200),
  notes text not null default '' check (char_length(notes) <= 20000),
  is_focus boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);
alter table public.user_goals enable row level security;
revoke all on public.user_goals from public, anon, authenticated;
grant select, insert, update on public.user_goals to authenticated;
create policy "Members can read their goals" on public.user_goals for select to authenticated
using ((select auth.uid()) = user_id and exists (select 1 from public.app_members where user_id = (select auth.uid())));
create policy "Members can add their goals" on public.user_goals for insert to authenticated
with check ((select auth.uid()) = user_id and exists (select 1 from public.app_members where user_id = (select auth.uid())));
create policy "Members can edit their goals" on public.user_goals for update to authenticated
using ((select auth.uid()) = user_id and exists (select 1 from public.app_members where user_id = (select auth.uid())))
with check ((select auth.uid()) = user_id and exists (select 1 from public.app_members where user_id = (select auth.uid())));
