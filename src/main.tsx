import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { currentRoute } from './hooks/useRoute'
import { initLang } from './lib/lang'
import { initMotion } from './lib/motion'
import { preloadPage } from './pages/chunks'

// After a new deploy an open tab can ask for a page chunk that no longer exists: reload once to pick up the new build.
window.addEventListener('vite:preloadError', (event) => {
  try {
    const last = Number(sessionStorage.getItem('odylytics-reload') ?? 0)
    if (Date.now() - last < 30_000) return
    sessionStorage.setItem('odylytics-reload', String(Date.now()))
  } catch {
    return
  }
  event.preventDefault()
  window.location.reload()
})

initMotion()
void Promise.all([initLang(), preloadPage(currentRoute())]).then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
