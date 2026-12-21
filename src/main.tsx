/* 2026-12-18: Hydrate the prerendered homepage without replacing the live hero animation.
   2026-12-09: GSAP registers from PageTrace, after the first paint.
   2026-11-03: app entry. Styles live in src/styles (MAX-993).
   2026-11-03: MAX-996 installs the dev-only capture bridge before first render.
   2026-11-03: MAX-1003 logs theme source (stored|system) in dev only.
   2026-11-04: MAX-1004 imports the GSAP plugin register once. */
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { captureWebVitals } from './motion/vitals'
import './styles/index.css'
import './styles/edition.css'
import './styles/method.css'

async function boot() {
  if (import.meta.env.DEV) {
    const source = window.__galactosThemeSource
    if (source === 'stored' || source === 'system') console.log(source)
    await import('./motion/register')
    const { installGalactosHarness } = await import('./harness/devBridge')
    installGalactosHarness()
  }
  captureWebVitals()
  const root = document.getElementById('root')!
  const hydrateLanding = (window.location.pathname === '/' ? root.querySelector('#section-hero') : root.querySelector('.method-book')) !== null &&
    !(import.meta.env.DEV && window.location.hash === '#styleguide')
  const app = (
    <React.StrictMode>
      <App hydrateLanding={hydrateLanding} />
    </React.StrictMode>
  )
  if (hydrateLanding) ReactDOM.hydrateRoot(root, app)
  else ReactDOM.createRoot(root).render(app)
}

void boot()
