import { useEffect, useSyncExternalStore } from 'react'
import { backendConfigured, demoMode, getClient, readPublic } from './backend'

export type Collection<T extends { id: string }> = {
  /** Backing store: a Supabase table (`id`, `data` jsonb, `sort`), or localStorage in demo mode. */
  useItems: () => T[]
  /** True when items come from the seed because nothing has been saved yet. */
  isSeeded: () => boolean
  save: (item: T) => Promise<string | null>
  remove: (id: string) => Promise<string | null>
  /** Writes the seed content into the store (for first-time setup). */
  importSeed: () => Promise<string | null>
}

type Row = { id: string; data: unknown; sort: number }

/**
 * Editable content. Starts from `seed` so the site renders instantly, then swaps in the saved
 * rows. Public visitors only read; writes need a member (enforced by row-level security). A save
 * touches one row only, so two members editing at the same time do not overwrite each other.
 */
export function createCollection<T extends { id: string }>(table: string, seed: T[]): Collection<T> {
  const lsKey = `odylytics-${table}`
  let items = seed
  let seeded = true
  let firstSort = 0
  let loading: Promise<boolean> | null = null
  const listeners = new Set<() => void>()

  const publish = (next: T[], fromSeed = false) => {
    items = next
    seeded = fromSeed
    listeners.forEach((listener) => listener())
  }

  /** Resolves to false when the saved rows could not be read. */
  function load() {
    loading ??= (async () => {
      if (demoMode) {
        try {
          const raw = localStorage.getItem(lsKey)
          if (raw) publish(JSON.parse(raw) as T[])
        } catch {
          // Keep the seed.
        }
        return true
      }
      const rows = await readPublic<Row>(`${table}?select=id,data,sort&order=sort.asc`)
      if (!rows) {
        loading = null
        return false
      }
      if (rows.length > 0) {
        firstSort = rows[0].sort
        publish(rows.map((row) => ({ ...(row.data as T), id: row.id })))
      }
      return true
    })()
    return loading
  }

  const subscribe = (listener: () => void) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }

  function writeLocal(next: T[]) {
    try {
      localStorage.setItem(lsKey, JSON.stringify(next))
    } catch {
      return 'Could not save to this browser.'
    }
    publish(next)
    return null
  }

  async function upsert(rows: Partial<Row>[]) {
    const supabase = await getClient()
    if (!supabase) return 'Content editing is not configured yet.'
    const { error } = await supabase.from(table).upsert(rows)
    return error ? error.message : null
  }

  /** The whole list, in order. Only for a table that is still empty. */
  async function writeAll(next: T[]) {
    if (demoMode) return writeLocal(next)
    const error = await upsert(next.map((item, sort) => ({ id: item.id, data: item, sort })))
    if (error) return error
    firstSort = 0
    publish(next)
    return null
  }

  /** Writing over content we failed to read could replace newer work with the starter copy. */
  const ready = async () => ((await load()) ? null : 'The saved content could not be loaded, so nothing was changed. Reload the page and try again.')

  return {
    useItems() {
      useEffect(() => {
        if (backendConfigured || demoMode) void load()
      }, [])
      return useSyncExternalStore(subscribe, () => items, () => seed)
    },
    isSeeded: () => seeded,
    async save(item) {
      const blocked = await ready()
      if (blocked) return blocked
      const exists = items.some((current) => current.id === item.id)
      const next = exists ? items.map((current) => (current.id === item.id ? item : current)) : [item, ...items]
      if (seeded) return writeAll(next)
      if (demoMode) return writeLocal(next)
      const error = await upsert([{ id: item.id, data: item, ...(exists ? {} : { sort: firstSort - 1 }) }])
      if (error) return error
      if (!exists) firstSort -= 1
      publish(next)
      return null
    },
    async remove(id) {
      const blocked = await ready()
      if (blocked) return blocked
      const next = items.filter((item) => item.id !== id)
      if (seeded) return writeAll(next)
      if (demoMode) return writeLocal(next)
      const supabase = await getClient()
      if (!supabase) return 'Content editing is not configured yet.'
      const { data, error } = await supabase.from(table).delete().eq('id', id).select('id')
      if (error) return error.message
      // Row-level security hides rows a member may not delete instead of reporting an error.
      if (data.length === 0) return 'Your account cannot delete this, or it is already gone.'
      publish(next)
      return null
    },
    async importSeed() {
      return (await ready()) ?? (seeded ? writeAll(seed) : 'There is saved content already.')
    },
  }
}
