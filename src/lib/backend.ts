import type { SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/** True when a Supabase project is wired up through env vars. */
export const backendConfigured = Boolean(url && key)

/** Local-only demo mode: dev builds without Supabase fall back to localStorage and a fake login. */
export const demoMode = !backendConfigured && import.meta.env.DEV

/** Where the browser keeps a member's session. Named in the Cookie Policy. */
export const SESSION_KEY = 'odylytics-member'

let client: Promise<SupabaseClient> | null = null

/** Lazy so the Supabase SDK is only downloaded by members, never by ordinary visitors. */
export function getClient(): Promise<SupabaseClient> | null {
  if (!backendConfigured) return null
  client ??= import('@supabase/supabase-js').then((module) =>
    // The address hash belongs to the router, so the SDK must not read it; links in emails carry ?token_hash instead.
    module.createClient(url as string, key as string, { auth: { storageKey: SESSION_KEY, detectSessionInUrl: false } }),
  )
  return client
}

/** Reads a public table over plain HTTP, without the SDK. Null when the request fails. */
export async function readPublic<Row>(path: string): Promise<Row[] | null> {
  if (!backendConfigured) return null
  try {
    const response = await fetch(`${url}/rest/v1/${path}`, { headers: { apikey: key as string } })
    return response.ok ? ((await response.json()) as Row[]) : null
  } catch {
    return null
  }
}
