-- Restrict writes on posts and testimonials to an explicit member allowlist.
--
-- Before: any authenticated user could insert, update or delete rows
-- ("to authenticated using (true)"). That was only safe while public sign-ups
-- stayed disabled in the Supabase dashboard; if that setting is ever turned on,
-- anyone could register and edit the blog and testimonials.
-- After: a user must also be listed in public.members.
--
-- Run once in the Supabase SQL editor, then add each member:
--   insert into public.members (user_id)
--   select id from auth.users where email = 'member@example.com';

create table if not exists public.members (
  user_id uuid primary key references auth.users (id) on delete cascade,
  added_at timestamptz not null default now()
);

-- RLS on with no policies: only the service role (dashboard / SQL editor) can
-- read or change the allowlist.
alter table public.members enable row level security;

create or replace function public.is_member()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.members where user_id = (select auth.uid()));
$$;

revoke execute on function public.is_member() from public, anon;
grant execute on function public.is_member() to authenticated;

drop policy if exists "members write posts" on public.posts;
drop policy if exists "members write testimonials" on public.testimonials;

create policy "members insert posts" on public.posts
  for insert to authenticated with check ((select public.is_member()));
create policy "members update posts" on public.posts
  for update to authenticated using ((select public.is_member())) with check ((select public.is_member()));
create policy "members delete posts" on public.posts
  for delete to authenticated using ((select public.is_member()));

create policy "members insert testimonials" on public.testimonials
  for insert to authenticated with check ((select public.is_member()));
create policy "members update testimonials" on public.testimonials
  for update to authenticated using ((select public.is_member())) with check ((select public.is_member()));
create policy "members delete testimonials" on public.testimonials
  for delete to authenticated using ((select public.is_member()));
