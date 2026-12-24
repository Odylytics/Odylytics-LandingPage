import { useEffect, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Label } from '../components/Section'
import { readEmailLink, requestReset, setPassword, signIn, signOut, useAuth } from '../lib/auth'
import { demoMode } from '../lib/backend'
import { CONTACT } from '../data/content'

export type LoginView = 'sign-in' | 'forgot' | 'new-password'

const MIN_PASSWORD = 12

/** Runs a form action and keeps its error and busy state. */
function useAction(action: (form: FormData) => Promise<string | null>) {
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (busy) return
    const form = new FormData(event.currentTarget)
    setBusy(true)
    setError(null)
    setError(await action(form))
    setBusy(false)
  }
  return { error, busy, onSubmit }
}

function Shell({ title, lead, children }: { title: string; lead: ReactNode; children?: ReactNode }) {
  return (
    <section className="login" aria-labelledby="login-title">
      <div className="container login__shell">
        <div className="login__form">
          <Label>Members only</Label>
          <h1 id="login-title" className="login__title">
            {title}
          </h1>
          <p className="login__lead">{lead}</p>
          {demoMode && <p className="notice">Demo mode: no database is connected, so any email and password works and edits stay in this browser.</p>}
          {children}
        </div>
      </div>
    </section>
  )
}

function EmailField() {
  return (
    <label className="field">
      <span className="field__label">Email</span>
      <input name="email" type="email" autoComplete="username" required />
    </label>
  )
}

function PasswordField({ label, autoComplete, minLength, hint }: { label: string; autoComplete: 'current-password' | 'new-password'; minLength?: number; hint?: string }) {
  const [show, setShow] = useState(false)
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <span className="field__password">
        <input name="password" type={show ? 'text' : 'password'} autoComplete={autoComplete} minLength={minLength} required />
        <button type="button" className="field__toggle" onClick={() => setShow((value) => !value)} aria-pressed={show}>
          {show ? 'Hide' : 'Show'}
        </button>
      </span>
      {hint && <span className="field__hint">{hint}</span>}
    </label>
  )
}

function Submit({ busy, error, children }: { busy: boolean; error: string | null; children: string }) {
  return (
    <>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="btn btn--primary login__submit" type="submit" disabled={busy}>
        {busy ? 'One moment…' : children}
      </button>
    </>
  )
}

function SignIn({ expired }: { expired?: boolean }) {
  const { error, busy, onSubmit } = useAction((form) => signIn(String(form.get('email')).trim(), String(form.get('password'))))
  return (
    <Shell title="Sign in" lead="For the Odylytics team. Members publish news and edit testimonials here.">
      {expired && <p className="notice">Your session has ended. Sign in again to continue.</p>}
      <form className="login__fields" onSubmit={onSubmit}>
        <EmailField />
        <PasswordField label="Password" autoComplete="current-password" />
        <Submit busy={busy} error={error}>
          Sign in
        </Submit>
      </form>
      <p className="login__fine">
        <a href="#/login/forgot">Forgot your password?</a> Accounts are by invitation. By signing in you agree to the <a href="#/legal/terms">Terms of Use</a> and the{' '}
        <a href="#/legal/privacy">Privacy Policy</a>.
      </p>
    </Shell>
  )
}

function Forgot() {
  const [sent, setSent] = useState(false)
  const { error, busy, onSubmit } = useAction(async (form) => {
    const problem = await requestReset(String(form.get('email')).trim())
    if (!problem) setSent(true)
    return problem
  })
  if (sent) {
    // The same answer whether or not the account exists, so nobody can use it to find member emails.
    return (
      <Shell title="Check your email" lead="If that address has an account, a link to choose a new password is on its way. It works once.">
        <a className="btn btn--outline login__submit" href="#/login">
          Back to sign in
        </a>
      </Shell>
    )
  }
  return (
    <Shell title="Reset your password" lead="Enter the email of your member account and we will send you a link.">
      <form className="login__fields" onSubmit={onSubmit}>
        <EmailField />
        <Submit busy={busy} error={error}>
          Send the link
        </Submit>
      </form>
      <p className="login__fine">
        <a href="#/login">Back to sign in</a>
      </p>
    </Shell>
  )
}

function NewPassword() {
  const [link] = useState(readEmailLink)
  const { error, busy, onSubmit } = useAction(async (form) => (link ? setPassword(link, String(form.get('password'))) : null))
  if (!link) {
    return (
      <Shell title="This link is not complete" lead="Open the link from your email again, or ask for a new one.">
        <a className="btn btn--outline login__submit" href="#/login/forgot">
          Send a new link
        </a>
      </Shell>
    )
  }
  return (
    <Shell title={link.type === 'invite' ? 'Choose a password' : 'Choose a new password'} lead="You will be signed in straight after.">
      <form className="login__fields" onSubmit={onSubmit}>
        <PasswordField label="New password" autoComplete="new-password" minLength={MIN_PASSWORD} hint={`At least ${MIN_PASSWORD} characters. Use one you have nowhere else.`} />
        <Submit busy={busy} error={error}>
          Save password
        </Submit>
      </form>
    </Shell>
  )
}

/** Member login. What each screen is for, and how to extend it: docs/MEMBER_LOGIN.md. */
export function Login({ view = 'sign-in' }: { view?: LoginView }) {
  const auth = useAuth()

  useEffect(() => {
    if (auth.status === 'member') window.location.hash = '#/admin'
  }, [auth.status])

  switch (auth.status) {
    case 'member':
    case 'loading':
      return <div className="pagewait" aria-busy="true" />
    case 'unavailable':
      return (
        <Shell title="Member login is not available" lead={<>Nothing is wrong with your account. If you are on the team and need to edit the site, write to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</>}>
          <a className="btn btn--outline login__submit" href="#/">
            Back to the site
          </a>
        </Shell>
      )
    case 'no-access':
      return (
        <Shell title="This account has no access yet" lead={`${auth.email} is signed in, but an admin still has to add it to the member list.`}>
          <button type="button" className="btn btn--outline login__submit" onClick={() => void signOut()}>
            Sign out
          </button>
        </Shell>
      )
  }
  if (view === 'forgot') return <Forgot />
  if (view === 'new-password') return <NewPassword />
  return <SignIn expired={auth.expired} />
}
