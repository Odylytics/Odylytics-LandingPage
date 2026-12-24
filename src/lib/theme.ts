import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import { prefersReducedMotion } from './motion'

export type Theme = 'dark' | 'light'

const KEY = 'odylytics-theme'
/** Browser-bar colour per theme; the same values as --bg in index.css. */
const BAR_COLOR: Record<Theme, string> = { dark: '#0B0A0E', light: '#F3F2EE' }
const listeners = new Set<() => void>()

/** Dark unless the visitor chose light. The inline script in index.html applies the stored choice before first paint. */
const getTheme = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

type ViewTransitionDocument = Document & { startViewTransition?: (update: () => void) => unknown }

export function setTheme(next: Theme) {
  try {
    localStorage.setItem(KEY, next)
  } catch {
    // Storage can be unavailable; the choice applies for this visit.
  }
  if (next === getTheme()) return
  const commit = () => {
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR_COLOR[next])
    listeners.forEach((listener) => listener())
  }
  const doc = document as ViewTransitionDocument
  if (doc.startViewTransition && !prefersReducedMotion()) doc.startViewTransition(() => flushSync(commit))
  else commit()
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, (): Theme => 'dark')
}
