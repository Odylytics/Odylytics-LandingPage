export type Chunk<M> = { module: M | null; load: () => Promise<M> }

function chunk<M>(importer: () => Promise<M>): Chunk<M> {
  const entry: Chunk<M> = {
    module: null,
    load: async () => (entry.module ??= await importer()),
  }
  return entry
}

/** Home ships in the main bundle; every other page has its own chunk. */
export const CHUNKS = {
  team: chunk(() => import('./Team')),
  profile: chunk(() => import('./TeamProfile')),
  product: chunk(() => import('./Product')),
  blog: chunk(() => import('./Blog')),
  research: chunk(() => import('./Research')),
  contact: chunk(() => import('./Contact')),
  legal: chunk(() => import('./Legal')),
  login: chunk(() => import('./Login')),
  admin: chunk(() => import('./Admin')),
}

const TEAM_PAGES = ['', 'co-founders', 'partners', 'resources']

/** Loads the code of a route ahead of rendering it. Never rejects: a failed load surfaces when the page renders. */
export async function preloadPage(route: string) {
  const [, section = '', page = ''] = route.split('?')[0].split('/')
  const name = section === 'team' && !TEAM_PAGES.includes(page) ? 'profile' : section
  if (!(name in CHUNKS)) return
  try {
    await CHUNKS[name as keyof typeof CHUNKS].load()
  } catch {
    // Offline or a stale deploy; see the vite:preloadError handler in main.tsx.
  }
}

/** Pages a visitor is likely to open next, fetched once the browser is idle. Legal, login and admin stay on demand. */
export function prefetchPages() {
  for (const route of ['/product', '/team', '/team/profile', '/blog', '/research', '/contact']) void preloadPage(route)
}
