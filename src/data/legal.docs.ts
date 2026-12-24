import { COOKIES, PRIVACY, TERMS } from './legal'
import type { LegalDoc } from './legal'
import { EXTRA_LEGAL } from './legal.extra'

/** Policy text by slug; every slug in LEGAL_ENTRIES (site.ts) needs one. */
export const LEGAL_DOCS: Record<string, LegalDoc | undefined> = { terms: TERMS, privacy: PRIVACY, cookies: COOKIES, ...EXTRA_LEGAL }
