/* 2026-12-18: The phone bar is one row. The workflow link stays on desktop. The menu mark turns into an X.
   2026-12-18: Publish the sticky header's height to its landing-page anchors; improve brand text contrast.
   2026-12-17: Use compact navigation on tablets and keep keyboard focus on visible controls.
   2026-12-09: off the homepage, nav links go to the matching /#section instead of a missing id.
   2026-12-09: nav is Deliverables, Method, Engagement. CTA matches the hero button.
   2026-11-03: MAX-998 raised font sizes under 12px to 12px.
   2026-11-03: decomposed from the Figma Make landing export into the root app (MAX-993).
   2026-11-04: MAX-1013. Anchors come from sections.ts. Scroll border, skip link,
   mobile focus trap, and nav_click.
   2026-11-04: Text lockup, icon theme buttons, no pause control, Audit Your Workflow. */
import React, { useEffect, useRef, useState } from 'react';
import { trackEvent } from '../../analytics/track';
import { BrandMark } from './BrandMark';
import { ModeToggle } from './ModeToggle';

interface SiteHeaderProps {
  isDark: boolean;
  page?: 'home' | 'method' | 'legal';
  onToggleMode: () => void;
}

const NAV_LINKS = [
  { label: 'How It Works', href: '/method' },
  { label: 'Sample Handoff', href: '/method#section-artifacts' },
  { label: 'The Diagnostic', href: '/#section-engagement' },
];
const DESKTOP_NAV = '(min-width: 1024px)';

function focusableIn(root: HTMLElement): HTMLElement[] {
  return Array.from(
    root.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
  ).filter((el) => el.getAttribute('aria-hidden') !== 'true' && el.getClientRects().length > 0);
}

export function SiteHeader({ isDark, onToggleMode, page = 'home' }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const workflowHref = page === 'legal' ? '/#section-cta' : '#section-cta';
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const frame = header?.closest<HTMLElement>('.page-frame');
    if (!header || !frame) return;
    const update = () => frame.style.setProperty('--sticky-header-height', `${header.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => {
      observer.disconnect();
      frame.style.removeProperty('--sticky-header-height');
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const root = headerRef.current;
    if (!root) return;
    const previously = document.activeElement as HTMLElement | null;
    const menu = root.querySelector<HTMLElement>('#site-menu');
    const firstLink = menu?.querySelector<HTMLElement>('a[href]');
    firstLink?.focus();
    const desktop = window.matchMedia(DESKTOP_NAV);
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !headerRef.current) return;
      const items = focusableIn(headerRef.current);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', closeOnDesktop);
      if (!desktop.matches) previously?.focus();
    };
  }, [menuOpen]);

  function go(href: string) {
    trackEvent({name:'nav_click',target:href.split('#').pop()!})
    setMenuOpen(false)
  }
  function renderLink(label: string, path: string, block: boolean) {
    const current = page === 'home' ? '/' : page === 'method' ? '/method' : null
    const href = current && path.startsWith(current + '#') ? path.slice(current.length) : path
    return <a key={label} href={href} className={block?'menu-item':'nav-item'} onClick={()=>go(href)}>{label}</a>
  }

  const cta = (fullWidth: boolean) => (
    <a
      href={workflowHref}
      data-scroll-target={page === 'legal' ? undefined : 'section-cta'}
      className="action"
      onClick={() => go(workflowHref)}
      style={{
        fontSize: fullWidth ? 14 : 13,
        padding: fullWidth ? '10px 16px' : '10px 20px',
        whiteSpace: 'nowrap',
        width: fullWidth ? '100%' : undefined,
        minHeight: 44,
        justifyContent: 'center',
      }}
    >
      Describe Your Workflow
    </a>
  );

  return (
    <header
      ref={headerRef}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 200,
        backgroundColor: 'var(--surface-base)',
        borderBottom: `1px solid ${scrolled ? 'color-mix(in srgb, var(--ink) 30%, transparent)' : 'var(--border-default)'}`,
        transition: 'background-color 200ms ease, border-color 200ms ease',
      }}
    >
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <div
        className="container-editorial header-bar"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <a
          href="/" className="identity" aria-label="Galactos — home"
          onClick={()=>go('/')}>
          <BrandMark height={33}/>Galactos
        </a>

        <nav
          style={{ display: 'flex', alignItems: 'center', gap: 0 }}
          aria-label="Site navigation"
          className="desktop-nav"
        >
          {NAV_LINKS.map(({ label, href }) => renderLink(label, href, false))}

          <div style={{ width: 1, height: 20, backgroundColor: 'var(--border-default)', margin: '0 16px' }} />

          <ModeToggle isDark={isDark} onToggle={onToggleMode} />

          <div style={{ width: 12 }} />

          {cta(false)}
        </nav>

        <div className="mobile-nav" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <ModeToggle isDark={isDark} onToggle={onToggleMode} />
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            data-open={menuOpen ? 'true' : 'false'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="site-menu"
          role="navigation"
          aria-label="Mobile"
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            backgroundColor: 'var(--surface-base)',
            borderBottom: '1px solid var(--border-strong)',
            padding: '8px 24px 24px',
            zIndex: 300,
          }}
        >
          {NAV_LINKS.map(({ label, href }) => renderLink(label, href, true))}
          {cta(true)}
        </div>
      )}

      <style>{`
        .skip-link {
          position: absolute;
          left: 12px;
          top: 8px;
          z-index: 400;
          padding: 10px 14px;
          min-height: 44px;
          display: inline-flex;
          align-items: center;
          background: var(--surface-base);
          color: var(--text-primary);
          border: 1px solid var(--border-strong);
          text-decoration: none;
          font-family: var(--font-body);
          font-size: 14px;
          transform: translateY(-140%);
        }
        .skip-link:focus {
          transform: none;
        }
        .header-bar { min-height: 76px; }
        .menu-toggle {
          position: relative;
          width: 44px;
          height: 44px;
          padding: 0;
          border: 0;
          background: transparent;
          color: var(--text-secondary);
          cursor: pointer;
        }
        .menu-toggle span {
          position: absolute;
          left: 13px;
          width: 18px;
          height: 1.5px;
          background: currentColor;
          border-radius: 1px;
          transition: transform 180ms ease, opacity 180ms ease, top 180ms ease;
        }
        .menu-toggle span:nth-child(1) { top: 15px; }
        .menu-toggle span:nth-child(2) { top: 21px; }
        .menu-toggle span:nth-child(3) { top: 27px; }
        .menu-toggle[data-open='true'] span:nth-child(1) { top: 21px; transform: rotate(45deg); }
        .menu-toggle[data-open='true'] span:nth-child(2) { opacity: 0; }
        .menu-toggle[data-open='true'] span:nth-child(3) { top: 21px; transform: rotate(-45deg); }
        #site-menu a {
          border-radius: 8px;
          color: var(--text-primary);
          font-size: 16px;
          font-weight: 600;
        }
        #site-menu a::after {
          content: "";
          width: 7px;
          height: 7px;
          border-top: 1.5px solid currentColor;
          border-right: 1.5px solid currentColor;
          transform: rotate(45deg);
        }
        #site-menu a:hover, #site-menu a:focus-visible {
          background: color-mix(in srgb, var(--text-primary) 6%, transparent);
        }
        @media ${DESKTOP_NAV} {
          .desktop-nav { display: flex !important; }
          .mobile-nav, .mobile-cta, #site-menu { display: none !important; }
        }
        @media not all and ${DESKTOP_NAV} {
          .desktop-nav { display: none !important; }
          .mobile-nav { display: flex !important; }
          .header-bar { min-height: 56px; }
        }
        @media (768px <= width < 1024px) {
          html.no-js .brand-lockup { white-space: normal; }
          html.no-js .desktop-nav { display: flex !important; flex-wrap: wrap; justify-content: flex-end; }
          html.no-js .mobile-nav, html.no-js .mobile-cta { display: none !important; }
        }
      `}</style>
    </header>
  );
}
