import { useMemo, useSyncExternalStore } from 'react'

export type Lang = 'en' | 'vi' | 'fr' | 'zh' | 'ja'

export const LANGUAGES: { id: Lang; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'vi', label: 'Tiếng Việt' },
  { id: 'fr', label: 'Français' },
  { id: 'zh', label: '中文' },
  { id: 'ja', label: '日本語' },
]

const STORAGE_KEY = 'odylytics-lang'
const COLUMN: Record<Exclude<Lang, 'en'>, number> = { vi: 0, fr: 1, zh: 2, ja: 3 }
const listeners = new Set<() => void>()

/** The translations load only once a visitor needs them; most read the site in English. */
let dictionary: Record<string, [string, string, string, string]> = {}
const loadDictionary = async () => {
  dictionary = (await import('../data/i18n')).DICTIONARY
}

function getLang(): Lang {
  const value = document.documentElement.lang
  return LANGUAGES.some((item) => item.id === value) ? (value as Lang) : 'en'
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Reads the saved language into `<html lang>` before the first render; English until the visitor picks another. */
export async function initLang() {
  let saved: string | null = null
  try {
    saved = localStorage.getItem(STORAGE_KEY)
  } catch {
    // Storage can be unavailable; English stays.
  }
  if (!saved || saved === 'en' || !LANGUAGES.some((item) => item.id === saved)) return
  try {
    await loadDictionary()
    document.documentElement.lang = saved
  } catch {
    // The translations did not load; the site opens in English.
  }
}

/** Resolves once the new language shows; the current one stays if its translations cannot load. */
export async function setLang(lang: Lang) {
  if (lang !== 'en') {
    try {
      await loadDictionary()
    } catch {
      return
    }
  }
  document.documentElement.lang = lang
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // The language still applies for this visit.
  }
  listeners.forEach((listener) => listener())
}

export function useLang() {
  return useSyncExternalStore(subscribe, getLang, (): Lang => 'en')
}

/** Translates an English UI string; anything without a translation stays in English. */
export function translate(lang: Lang, text: string) {
  if (lang === 'en') return text
  return dictionary[text]?.[COLUMN[lang]] || text
}

export function useT() {
  const lang = useLang()
  return useMemo(() => (text: string) => translate(lang, text), [lang])
}
