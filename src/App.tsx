/* 2026-12-18: Match the prerender's initial theme controls during homepage hydration.
   2026-12-17: MAX-1592 observes landing sections for progressive one-shot entry.
   2026-12-17: MAX-1594 moves the failure concepts inside Verification.
   2026-12-17: MAX-1581 archives Approach; Diagnostic Artifacts now leads directly to the invitation.
   2026-12-16: MAX-1573 landing order matches sections.ts:
   Hero, CaseSection, Mechanism, NewStandard, Recognition, CrossDomain,
   Deliverables, FailureMap, Method, Engagement, DiagnosticArtifacts, Credibility, FinalCta.
   2026-12-09: /method is the longer method page. Trust stays off the landing page.
   2026-11-06: MAX-1029 renders /privacy and /terms from the URL.
   2026-11-04: MAX-1014 mounts scroll seams beside the spine.
   2026-11-04: MAX-1012 mounts the scroll spine on the landing page only.
   2026-11-03: MAX-998 raised font sizes under 12px to 12px.
    2026-11-03: MAX-994 gates the Preview bar and Style Guide behind import.meta.env.DEV.
   Production keeps the stored-theme / prefers-color-scheme class effect and always shows the landing page.
   2026-11-03: ported from the Figma Make scratch app. Sections imported by job name (MAX-993).
   2026-11-03: MAX-996 honors ?mode= and hides the preview bar when ?shot=1. setMode events stay in dev.
   2026-11-04: MAX-1006 marks main with data-anim so final and reduced captures share one settled state.
   2026-11-04: MAX-1013. Main is the skip-to-content target. */
import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { SiteHeader } from './components/shell/SiteHeader';
import { Hero } from './components/sections/Hero';
import { CaseSection } from './components/sections/CaseSection';
import { Mechanism } from './components/sections/Mechanism';
import { NewStandard } from './components/sections/NewStandard';
import { CrossDomain } from './components/sections/CrossDomain';
import { DiagnosticArtifacts } from './components/sections/DiagnosticArtifacts';
import { Recognition } from './components/sections/Recognition';
import { Deliverables } from './components/sections/Deliverables';
import { Method } from './components/sections/Method';
import { Engagement } from './components/sections/Engagement';
import { FinalCta } from './components/sections/FinalCta';
import { SiteFooter } from './components/shell/SiteFooter';
import { LegalPage } from './components/LegalPage';
import { MethodPage } from './components/MethodPage';
import { StyleGuide } from './components/StyleGuide';

const PageTrace = lazy(() => import('./components/shell/PageTrace').then((mod) => ({ default: mod.PageTrace })));

type Page = 'landing' | 'styleguide';

function readQueryMode(): 'dark' | 'light' | null {
  try {
    const mode = new URLSearchParams(window.location.search).get('mode');
    if (mode === 'dark' || mode === 'light') return mode;
  } catch {}
  return null;
}

function getInitialDark(): boolean {
  const flagged = typeof window !== 'undefined' ? readQueryMode() : null;
  if (flagged) return flagged === 'dark';
  try {
    const stored = localStorage.getItem('galactos-theme');
    if (stored === 'dark') return true;
    if (stored === 'light') return false;
  } catch {}
  if (typeof window !== 'undefined') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
}

function getInitialPage(): Page {
  if (!import.meta.env.DEV) return 'landing';
  try {
    if (window.location.hash === '#styleguide') return 'styleguide';
  } catch {}
  return 'landing';
}

export default function App({ initialPath = '/', hydrateLanding = false }: {
  initialPath?: string;
  hydrateLanding?: boolean;
}) {
  const pathname = typeof window !== 'undefined' ? window.location.pathname.replace(/\/$/, '') || '/' : initialPath
  const [theme, setTheme] = useState<boolean | null>(() =>
    hydrateLanding || typeof window === 'undefined' ? null : getInitialDark()
  );
  const isDark = theme ?? false;
  const toggleMode = () => setTheme((current) => !(current ?? getInitialDark()));
  const [page, setPage] = useState<Page>(() =>
    typeof window !== 'undefined' ? getInitialPage() : 'landing'
  );
  const [showLab, setShowLab] = useState(false);
  const [trace, setTrace] = useState(false);
  const [Lab, setLab] = useState<React.ComponentType | null>(null);
  const landingRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const landing = landingRef.current;
    if (!landing || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('v3-section-entered');
        observer.unobserve(target);
      }
    }, { threshold: 0.06 });
    for (const section of landing.querySelectorAll(':scope > section[id]')) {
      // Initial viewport content has already painted; don't dim it on hydration.
      if (section.getBoundingClientRect().top >= window.innerHeight) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [page]);
  useEffect(() => {
    const on = new URLSearchParams(window.location.search).get('fixture') === 'motion';
    setShowLab(on);
  }, []);

  /* Apply dark class + persist */
  useEffect(() => {
    if (theme === null) {
      // The inline bootstrap already painted the right colors; now sync the controls.
      setTheme(getInitialDark());
      return;
    }
    const root = document.documentElement;
    root.classList.toggle('dark', theme);
    try { localStorage.setItem('galactos-theme', theme ? 'dark' : 'light'); } catch {}
  }, [theme]);

  /* Sync hash (dev style guide only; production stays on the landing page) */
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    history.replaceState(null, '', page === 'styleguide' ? '#styleguide' : '#');
  }, [page]);

  /* Dev capture bridge can switch mode without remounting. */
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const onMode = (event: Event) => {
      const mode = (event as CustomEvent<string>).detail;
      if (mode === 'dark' || mode === 'light') setTheme(mode === 'dark');
    };
    window.addEventListener('galactos:set-mode', onMode);
    return () => window.removeEventListener('galactos:set-mode', onMode);
  }, []);

  useEffect(() => {
    let cancel = false
    const start = () => { if (!cancel) setTrace(true) }
    const idle = window.requestIdleCallback?.(start, { timeout: 2000 })
    const timer = idle == null ? window.setTimeout(start, 1) : 0
    return () => {
      cancel = true
      if (idle != null) window.cancelIdleCallback?.(idle)
      if (timer) window.clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    if (!showLab) return
    let cancel = false
    void import('./motion/MotionLab').then((mod) => { if (!cancel) setLab(() => mod.MotionLab) })
    return () => { cancel = true }
  }, [showLab])

  /* System preference */
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('galactos-theme')) setTheme(e.matches);
      } catch { setTheme(e.matches); }
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--surface-base)' }}>

      {/* ── Main content ── */}
      {import.meta.env.DEV && page === 'styleguide' ? (
        /* Style guide gets its own minimal chrome */
        <div>
          <div
            style={{
              backgroundColor: 'var(--surface-base)',
              borderBottom: '1px solid var(--border-default)',
              padding: '0 24px',
              height: 48,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="10" stroke="var(--text-primary)" strokeWidth="1.2" />
              <circle cx="11" cy="11" r="2.5" fill="var(--accent-info)" />
            </svg>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
              Galactos
            </span>
            <span style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: 12, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginLeft: 4 }}>
              · Observatory Editorial — Design System
            </span>
          </div>
          <StyleGuide />
        </div>
      ) : pathname === '/privacy' || pathname === '/terms' ? (
        <LegalPage kind={pathname === '/privacy' ? 'privacy' : 'terms'} />
      ) : pathname === '/method' ? (
        <MethodPage isDark={isDark} onToggleMode={toggleMode} />
      ) : (
        /* Landing page with real site header */
        <div className="page-frame">
          {trace ? <Suspense fallback={null}><PageTrace /></Suspense> : null}
          <SiteHeader isDark={isDark} onToggleMode={toggleMode} />
          <main ref={landingRef} id="content" data-anim="page">
            {Lab ? <Lab /> : null}
            <Hero />
            <CaseSection />
            <Mechanism />
            <NewStandard staticReview />
            <Recognition />
            <CrossDomain omitRefund />
            <Deliverables />
            <Method />
            <Engagement />
            <DiagnosticArtifacts />
            <FinalCta />
          </main>
          <SiteFooter />
        </div>
      )}
    </div>
  );
}
