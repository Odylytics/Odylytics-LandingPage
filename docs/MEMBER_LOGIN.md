# Member login

How the login at `#/login` works, how to switch it on, and how to extend it.

The login has one job: let the team edit news posts and testimonials without a deploy. Visitors never need an account. Everything below follows from three decisions:

1. **Accounts are by invitation.** There is no sign-up form, and public sign-ups stay off in Supabase.
2. **A correct password is not enough.** The account must also be in the `members` table, with a role.
3. **The database decides.** The website hides buttons a member cannot use, but the rules that count are the row-level security policies in [`supabase/schema.sql`](../supabase/schema.sql).

## Where things are

| File | Holds |
| --- | --- |
| [`src/lib/auth.ts`](../src/lib/auth.ts) | The login states, and sign in, sign out, reset and set password |
| [`src/lib/access.ts`](../src/lib/access.ts) | Roles and what each may do |
| [`src/lib/collection.ts`](../src/lib/collection.ts) | Reading and saving posts and testimonials |
| [`src/lib/backend.ts`](../src/lib/backend.ts) | The Supabase connection |
| [`src/pages/Login.tsx`](../src/pages/Login.tsx) | Every login screen |
| [`src/pages/Admin.tsx`](../src/pages/Admin.tsx) | The editor at `#/admin` |
| [`supabase/schema.sql`](../supabase/schema.sql) | Tables, roles and access rules for a new project |
| [`supabase/migrations/`](../supabase/migrations) | The same changes, one at a time, for a project that already exists |

## States

The login is always in exactly one of these. Pages switch on `useAuth().status`.

| Status | Means | What the person sees |
| --- | --- | --- |
| `unavailable` | No database connected, or it cannot be reached | A short explanation and our email address |
| `signed-out` | No session. `expired` is set when one ended by itself | The sign-in form, with a note if the session ended |
| `loading` | A session exists and its role is being checked | An empty page for a moment |
| `no-access` | The password was right, but the account is not in `members` | "This account has no access yet" and a sign-out button |
| `member` | Signed in, with a role | The editor |

## Screens

| Address | For |
| --- | --- |
| `#/login` | Signing in |
| `#/login/forgot` | Asking for a reset link. The answer is the same whether or not the account exists |
| `#/login/new-password` | Choosing a password from an invitation or reset email |
| `#/admin` | Editing content |

## Roles

| | Editor | Admin |
| --- | :---: | :---: |
| Read published content | yes | yes |
| Add and edit posts and testimonials | yes | yes |
| Delete posts and testimonials | no | yes |
| Manage the member list | no | no, it is done in Supabase |

## Switch it on

1. Create a project at Supabase. Pick a region close to Vietnam, and add the region to the sub-processor list in [`src/data/legal.extra.ts`](../src/data/legal.extra.ts).
2. In the SQL editor, run `supabase/schema.sql`. For a project that already has the tables, run the files in `supabase/migrations/` in date order instead.
3. In the authentication settings, turn **off** new sign-ups, and set the minimum password length to 12.
4. Set the site URL to `https://odylytics.com`.
5. Change the link in two email templates. The website reads the link itself, because the part after `#` belongs to its own pages.

   Reset password:

   ```html
   <a href="{{ .SiteURL }}/?token_hash={{ .TokenHash }}&type=recovery#/login/new-password">Choose a new password</a>
   ```

   Invite user:

   ```html
   <a href="{{ .SiteURL }}/?token_hash={{ .TokenHash }}&type=invite#/login/new-password">Choose your password</a>
   ```

6. Connect your own email sender (SMTP). The built-in one is only meant for testing.
7. In Vercel, set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` for production, then redeploy. Both are public by design. **Never** put the service role key in a `VITE_` variable: everything with that prefix is sent to every visitor.
8. Invite yourself, add yourself as an admin (below), sign in and press **Save starter content** once on each tab.

## Everyday tasks

Invite the person in the Supabase dashboard first, then run one of these in the SQL editor.

Add a member:

```sql
insert into public.members (user_id, role)
select id, 'editor' from auth.users where email = 'member@example.com';
```

Change a role:

```sql
update public.members set role = 'admin'
where user_id = (select id from auth.users where email = 'member@example.com');
```

Remove access at once, then delete the user in the dashboard:

```sql
delete from public.members
where user_id = (select id from auth.users where email = 'member@example.com');
```

## Work on it locally

Without the two variables, `npm run dev` runs a demo: any email and password works, and edits stay in your browser. An email that starts with `editor` gets the editor role, any other gets admin. The demo does not exist in the production build.

## Extend it

- **A new permission:** add it to `Permission` and `GRANTS` in `access.ts`, check it with `can()` where the button is, and add the matching policy in a new migration and in `schema.sql`.
- **A new role:** the same, plus the `check` on `members.role`.
- **A new kind of content:** add a table with the same three columns and policies, then `createCollection('name', SEED)` in `src/lib/stores.ts` and a tab with its fields in `Admin.tsx`.
- **A new state,** such as a second sign-in step: add it to `AuthState` first. TypeScript then points at the screens that need to handle it.

After any change to the access rules, check all four people: a visitor, a signed-in stranger, an editor and an admin.

## What comes next

In the order we would do it, with the reason to start.

| Step | Start when |
| --- | --- |
| Second sign-in step for admins (authenticator app) | Before a second admin is added |
| Uploading images from the editor | Members ask for it. Today an image is a path or a link |
| Drafts, and a check before publishing | More than two people write posts |
| A log of who changed what | More than two people write posts |
| Editing the full text of a post, not only its card | A member needs to publish without a developer |
| A member list inside the editor | Adding people in Supabase becomes a weekly task |
| Signing in with a university or Google account | The team has its own domain accounts |

## Before going live

- [ ] New sign-ups are off
- [ ] A signed-in account that is not in `members` sees the no-access screen and cannot save
- [ ] An editor cannot delete
- [ ] The invitation and reset links open `#/login/new-password`, and work once
- [ ] The Privacy Policy, Cookie Policy and sub-processor list still describe what is stored and where
- [ ] Everyone who has left the team is out of `members`
