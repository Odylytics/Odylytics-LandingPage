import { useEffect, useSyncExternalStore } from 'react'
import { isRole } from './access'
import type { Role } from './access'
import { SESSION_KEY, backendConfigured, demoMode, getClient } from './backend'

export type Member = { email: string; role: Role }

/**
 * Every state the login can be in. Pages switch on `status`; add a state here first when the flow grows.
 *
 * unavailable → no database connected, or it cannot be reached
 * signed-out  → no session (`expired` when one ended by itself)
 * loading     → a session exists and its role is being checked
 * no-access   → the password was right, but the account is not in public.members
 * member      → signed in, with a role
 */
export type AuthState =
  | { status: 'unavailable' }
  | { status: 'loading' }
  | { status: 'signed-out'; expired?: boolean }
  | { status: 'no-access'; email: string }
  | { status: 'member'; member: Member }

/** What the link in an invitation or password-reset email carries. */
export type EmailLink = { token: string; type: 'recovery' | 'invite' }

const DEMO_KEY = 'odylytics-demo-member'
const OFFLINE = 'We could not reach the member database. Check your connection and try again.'

const listeners = new Set<() => void>()
let state: AuthState = initial()
let leaving = false

function hasStoredSession() {
  try {
    return localStorage.getItem(SESSION_KEY) !== null
  } catch {
    return false
  }
}

function readDemo(): Member | null {
  try {
    const saved = JSON.parse(localStorage.getItem(DEMO_KEY) ?? 'null') as Partial<Member> | null
    return saved?.email && isRole(saved.role) ? { email: saved.email, role: saved.role } : null
  } catch {
    return null
  }
}

function initial(): AuthState {
  if (demoMode) {
    const member = readDemo()
    return member ? { status: 'member', member } : { status: 'signed-out' }
  }
  if (!backendConfigured) return { status: 'unavailable' }
  return { status: hasStoredSession() ? 'loading' : 'signed-out' }
}

function set(next: AuthState) {
  state = next
  listeners.forEach((listener) => listener())
}

/** Asks the database which role the signed-in account has. */
async function resolve(email: string | undefined) {
  if (!email) {
    set({ status: 'signed-out' })
    return
  }
  const supabase = await getClient()
  const { data, error } = (await supabase?.rpc('my_role')) ?? { data: null, error: true }
  if (error) set({ status: 'unavailable' })
  else set(isRole(data) ? { status: 'member', member: { email, role: data } } : { status: 'no-access', email })
}

let started: Promise<void> | null = null
/** Loads the SDK, restores the session and follows it from then on. */
function start() {
  started ??= (async () => {
    const supabase = await getClient()
    if (!supabase) return
    supabase.auth.onAuthStateChange((event) => {
      if (event !== 'SIGNED_OUT') return
      set({ status: 'signed-out', expired: !leaving })
      leaving = false
    })
    const { data } = await supabase.auth.getSession()
    if (data.session) await resolve(data.session.user.email)
    else if (state.status === 'loading') set({ status: 'signed-out', expired: true })
  })().catch(() => {
    started = null
    set({ status: 'unavailable' })
  })
  return started
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useAuth(): AuthState {
  useEffect(() => {
    // Ordinary visitors have no stored session, so nothing is downloaded for them.
    if (backendConfigured && hasStoredSession()) void start()
  }, [])
  return useSyncExternalStore(subscribe, () => state, () => state)
}

/** Plain wording for the errors a member can act on. */
function explain(error: { code?: string; message: string }) {
  switch (error.code) {
    case 'invalid_credentials':
      return 'That email and password do not match an account.'
    case 'email_not_confirmed':
      return 'Open the invitation email first and choose a password.'
    case 'user_banned':
      return 'This account has been closed.'
    case 'over_request_rate_limit':
    case 'over_email_send_rate_limit':
      return 'Too many attempts. Wait a few minutes and try again.'
    case 'otp_expired':
      return 'This link has expired or was already used. Ask for a new one.'
    case 'same_password':
      return 'Choose a password you have not used here before.'
    case 'weak_password':
      return 'Choose a longer password, with letters, numbers and symbols.'
    default:
      return error.message
  }
}

/** The actions below return an error message, or null on success. */
export async function signIn(email: string, password: string): Promise<string | null> {
  if (demoMode) {
    // Any email works; one that starts with "editor" gets the editor role, to try both.
    const member: Member = { email, role: email.startsWith('editor') ? 'editor' : 'admin' }
    try {
      localStorage.setItem(DEMO_KEY, JSON.stringify(member))
    } catch {
      // Storage unavailable: the demo login lasts until the tab closes.
    }
    set({ status: 'member', member })
    return null
  }
  try {
    await start()
    const supabase = await getClient()
    if (!supabase) return 'Member login is not switched on yet.'
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return explain(error)
    await resolve(data.user.email)
    return null
  } catch {
    return OFFLINE
  }
}

export async function signOut() {
  if (demoMode) {
    try {
      localStorage.removeItem(DEMO_KEY)
    } catch {
      // Nothing was stored.
    }
    set({ status: 'signed-out' })
    return
  }
  leaving = true
  const supabase = await getClient()
  await supabase?.auth.signOut()
}

export async function requestReset(email: string): Promise<string | null> {
  if (demoMode) return null
  try {
    const supabase = await getClient()
    if (!supabase) return 'Member login is not switched on yet.'
    const { error } = await supabase.auth.resetPasswordForEmail(email)
    return error ? explain(error) : null
  } catch {
    return OFFLINE
  }
}

/** Reads ?token_hash=…&type=… from the address; null when the page was opened without a link. */
export function readEmailLink(): EmailLink | null {
  const params = new URLSearchParams(window.location.search)
  const token = params.get('token_hash')
  const type = params.get('type')
  return token && (type === 'recovery' || type === 'invite') ? { token, type } : null
}

let usedToken = ''
/** Uses the link once, when the form is sent, so an email scanner that opens it does not spend it. */
export async function setPassword(link: EmailLink, password: string): Promise<string | null> {
  try {
    await start()
    const supabase = await getClient()
    if (!supabase) return 'Member login is not switched on yet.'
    if (usedToken !== link.token) {
      const { error } = await supabase.auth.verifyOtp({ token_hash: link.token, type: link.type })
      if (error) return explain(error)
      usedToken = link.token
    }
    const { data, error } = await supabase.auth.updateUser({ password })
    if (error) return explain(error)
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.hash}`)
    await resolve(data.user.email)
    return null
  } catch {
    return OFFLINE
  }
}
