-- For a new Supabase project: run once in the SQL editor. It already contains everything in migrations/.
-- Public visitors can read; editors and admins in public.members can write; only admins can delete.
-- The full setup, step by step, is in docs/MEMBER_LOGIN.md.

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

-- Writes: signed in AND listed in public.members. Roles match src/lib/access.ts; change both together.
-- Add a member: insert into public.members (user_id, role) select id, 'editor' from auth.users where email = '...';
create table if not exists public.members (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'editor' check (role in ('editor', 'admin')),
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

-- The role of the signed-in user, or null when they are not a member. Called by the website after sign-in.
create or replace function public.my_role()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select role from public.members where user_id = (select auth.uid());
$$;

revoke execute on function public.my_role() from public, anon;
grant execute on function public.my_role() to authenticated;

create policy "members insert posts" on public.posts
  for insert to authenticated with check ((select public.is_member()));
create policy "members update posts" on public.posts
  for update to authenticated using ((select public.is_member())) with check ((select public.is_member()));
create policy "admins delete posts" on public.posts
  for delete to authenticated using ((select public.my_role()) = 'admin');

create policy "members insert testimonials" on public.testimonials
  for insert to authenticated with check ((select public.is_member()));
create policy "members update testimonials" on public.testimonials
  for update to authenticated using ((select public.is_member())) with check ((select public.is_member()));
create policy "admins delete testimonials" on public.testimonials
  for delete to authenticated using ((select public.my_role()) = 'admin');
