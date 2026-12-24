import { Suspense, lazy, useEffect, useState } from 'react'
import type { ComponentType } from 'react'
import './App.css'
import { Consent } from './layout/Consent'
import { ErrorBoundary } from './layout/ErrorBoundary'
import { OfflineScreen } from './layout/OfflineScreen'
import { Footer } from './layout/Footer'
import { Nav } from './layout/Nav'
import { PageTransition } from './layout/PageTransition'
import { useRoute } from './hooks/useRoute'
import { useReveal } from './hooks/useReveal'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { CHUNKS, prefetchPages } from './pages/chunks'
import type { Chunk } from './pages/chunks'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

/** A page from its chunk: rendered straight away when the chunk is already in, otherwise through Suspense. */
function page<M, P extends object>(chunk: Chunk<M>, pick: (module: M) => ComponentType<P>) {
  const Lazy = lazy(async () => ({ default: pick(await chunk.load()) })) as unknown as ComponentType<P>
  return function LoadedPage(props: P) {
    const [View] = useState<ComponentType<P>>(() => (chunk.module ? pick(chunk.module) : Lazy))
    return <View {...props} />
  }
}

const CoFounders = page(CHUNKS.team, (m) => m.CoFounders)
const PartnersPage = page(CHUNKS.team, (m) => m.PartnersPage)
const Resources = page(CHUNKS.team, (m) => m.Resources)
const TeamProfile = page(CHUNKS.profile, (m) => m.TeamProfile)
const Product = page(CHUNKS.product, (m) => m.Product)
const Blog = page(CHUNKS.blog, (m) => m.Blog)
const BlogPost = page(CHUNKS.blog, (m) => m.BlogPost)
const ResearchOverview = page(CHUNKS.research, (m) => m.ResearchOverview)
const ResearchOngoing = page(CHUNKS.research, (m) => m.ResearchOngoing)
const ResearchPublications = page(CHUNKS.research, (m) => m.ResearchPublications)
const ResearchArticle = page(CHUNKS.research, (m) => m.ResearchArticle)
const Contact = page(CHUNKS.contact, (m) => m.Contact)
const Legal = page(CHUNKS.legal, (m) => m.Legal)
const LegalHub = page(CHUNKS.legal, (m) => m.LegalHub)
const Login = page(CHUNKS.login, (m) => m.Login)
const Admin = page(CHUNKS.admin, (m) => m.Admin)

function Page({ route: fullRoute }: { route: string }) {
  const [route, query = ''] = fullRoute.split('?')
  switch (route) {
    case '/':
      return <Home />
    case '/product/climate-tech':
      return <Product id="climate-tech" />
    case '/product/accessibility':
      return <Product id="accessibility" />
    case '/product/fintech':
      return <Product id="fintech" />
    case '/product/incoming':
      return <Product id="incoming" />
    case '/research':
      return <ResearchOverview />
    case '/research/ongoing':
      return <ResearchOngoing />
    case '/research/publications':
      return <ResearchPublications key={query} query={query} />
    case '/team':
    case '/team/co-founders':
      return <CoFounders />
    case '/team/partners':
      return <PartnersPage />
    case '/team/resources':
      return <Resources />
    case '/blog':
      return <Blog />
    case '/contact':
      return <Contact />
    case '/login':
      return <Login />
    case '/login/forgot':
      return <Login view="forgot" />
    case '/login/new-password':
      return <Login view="new-password" />
    case '/admin':
      return <Admin />
    case '/legal':
      return <LegalHub />
  }
  const article = /^\/research\/([a-z0-9-]+)$/.exec(route)
  if (article) return <ResearchArticle slug={article[1]} />
  const post = /^\/blog\/([a-z0-9-]+)$/.exec(route)
  if (post) return <BlogPost id={post[1]} />
  const profile = /^\/team\/([a-z0-9-]+)$/.exec(route)
  if (profile) return <TeamProfile slug={profile[1]} />
  const legal = /^\/legal\/([a-z0-9-]+)$/.exec(route)
  if (legal) return <Legal slug={legal[1]} />
  return <NotFound />
}

function App() {
  const route = useRoute()
  useReveal(route)
  useSmoothScroll()
  useEffect(() => {
    const id = setTimeout(prefetchPages, 4000)
    return () => clearTimeout(id)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav route={route} />
      <main id="main">
        <ErrorBoundary key={route}>
          <Suspense fallback={<div className="pagewait" />}>
            <Page route={route} />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <Consent />
      <OfflineScreen />
      <PageTransition />
    </>
  )
}

export default App
