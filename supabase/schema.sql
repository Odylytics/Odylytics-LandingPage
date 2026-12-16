-- Run once in the Supabase SQL editor (Project → SQL Editor).
-- Public visitors can read; only allowlisted members (public.members) can write.
-- Create members in Authentication → Users (disable public sign-ups in Authentication → Providers → Email).

create table if not exists public.posts (
  id text primary key,
  data jsonb not null,
  sort int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id text primary key,
  data jsonb not null,
  sort int not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.posts enable row level security;
alter table public.testimonials enable row level security;

create policy "public read posts" on public.posts for select using (true);
create policy "public read testimonials" on public.testimonials for select using (true);

-- Writes: signed-in AND listed in public.members (see supabase/migrations/20261216_member_allowlist.sql).
-- Add a member: insert into public.members (user_id) select id from auth.users where email = '...';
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
