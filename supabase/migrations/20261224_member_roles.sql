-- Roles for members: editors write content, admins can also delete it.
--
-- Before: everyone in public.members could insert, update and delete.
-- After: public.members has a role. People who are members today become admins, so
-- nobody loses anything; anyone added from now on is an editor unless you say otherwise.
--
-- Run once in the Supabase SQL editor, after 20261216_member_allowlist.sql.
-- Change a role:
--   update public.members set role = 'editor'
--   where user_id = (select id from auth.users where email = 'member@example.com');

alter table public.members
  add column if not exists role text not null default 'admin' check (role in ('editor', 'admin'));
alter table public.members alter column role set default 'editor';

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

drop policy if exists "members delete posts" on public.posts;
drop policy if exists "members delete testimonials" on public.testimonials;
drop policy if exists "admins delete posts" on public.posts;
drop policy if exists "admins delete testimonials" on public.testimonials;

create policy "admins delete posts" on public.posts
  for delete to authenticated using ((select public.my_role()) = 'admin');
create policy "admins delete testimonials" on public.testimonials
  for delete to authenticated using ((select public.my_role()) = 'admin');
