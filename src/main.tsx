/* 2026-12-09: first render runs in a transition so React yields and no single task passes 200 ms on a slow runner.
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

async function boot() {
  if (import.meta.env.DEV) {
    const source = window.__galactosThemeSource
    if (source === 'stored' || source === 'system') console.log(source)
    await import('./motion/register')
    const { installGalactosHarness } = await import('./harness/devBridge')
    installGalactosHarness()
  }
  captureWebVitals()
  const root = ReactDOM.createRoot(document.getElementById('root')!)
  React.startTransition(() => {
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    )
  })
}

void boot()
