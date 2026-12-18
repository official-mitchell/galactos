/* 2026-12-18: Publish the sticky header's height to its landing-page anchors; improve brand text contrast.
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
import { sectionHref, scrollTo, type NavAnchorKey } from '../../content/sections';
import { ModeToggle } from './ModeToggle';

interface SiteHeaderProps {
  isDark: boolean;
  onToggleMode: () => void;
}

const NAV_LINKS: { label: string; key: NavAnchorKey }[] = [
  { label: 'Deliverables', key: 'deliverables' },
  { label: 'Method', key: 'method' },
  { label: 'Engagement', key: 'engagement' },
];
const DESKTOP_NAV = '(min-width: 1024px)';

function focusableIn(root: HTMLElement): HTMLElement[] {
  return Array.from(
    root.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
  ).filter((el) => el.getAttribute('aria-hidden') !== 'true' && el.getClientRects().length > 0);
}

export function SiteHeader({ isDark, onToggleMode }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const workflowHref = sectionHref('workflow');
  const heroHref = sectionHref('hero');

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

  function go(event: React.SyntheticEvent, href: string) {
    const id = href.slice(1);
    trackEvent({ name: 'nav_click', target: id });
    if (!document.getElementById(id)) {
      window.location.assign(`/${href}`);
      return;
    }
    event.preventDefault();
    scrollTo(href);
    setMenuOpen(false);
  }

  function onAnchorKey(event: React.KeyboardEvent<HTMLAnchorElement>, href: string) {
    if (event.key === 'Enter') go(event, href);
  }

  function renderLink(label: string, key: NavAnchorKey, block: boolean) {
    const href = sectionHref(key);
    return (
      <a
        key={label}
        href={href}
        data-scroll-target={href.slice(1)}
        onClick={(event) => go(event, href)}
        onKeyDown={(event) => onAnchorKey(event, href)}
        style={{
          fontFamily: 'var(--font-body)',
          fontWeight: 500,
          fontSize: block ? 15 : 13,
          color: 'var(--text-secondary)',
          textDecoration: 'none',
          padding: block ? '0 0' : '6px 16px',
          letterSpacing: '0.01em',
          transition: 'color 150ms ease',
          minHeight: 44,
          display: block ? 'flex' : 'inline-flex',
          alignItems: 'center',
          borderBottom: block ? '1px solid var(--border-default)' : undefined,
        }}
        onMouseEnter={(event) => (event.currentTarget.style.color = 'var(--text-primary)')}
        onMouseLeave={(event) => (event.currentTarget.style.color = 'var(--text-secondary)')}
      >
        {label}
      </a>
    );
  }

  const cta = (fullWidth: boolean) => (
    <a
      href={workflowHref}
      data-scroll-target={workflowHref.slice(1)}
      className="btn-secondary"
      onClick={(event) => go(event, workflowHref)}
      onKeyDown={(event) => onAnchorKey(event, workflowHref)}
      style={{
        fontSize: fullWidth ? 14 : 13,
        padding: fullWidth ? '10px 16px' : '10px 20px',
        whiteSpace: 'nowrap',
        width: fullWidth ? '100%' : undefined,
        minHeight: 44,
        justifyContent: 'center',
      }}
    >
      Walk me through the workflow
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
        borderBottom: `1px solid ${scrolled ? 'var(--border-strong)' : 'transparent'}`,
        transition: 'background-color 200ms ease, border-color 200ms ease',
      }}
    >
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <div
        className="container-editorial"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: 64,
          gap: 12,
        }}
      >
        <a
          href={heroHref}
          data-scroll-target={heroHref.slice(1)}
          onClick={(event) => go(event, heroHref)}
          onKeyDown={(event) => onAnchorKey(event, heroHref)}
          style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: 0, minHeight: 44 }}
          aria-label="Galactos — home"
        >
          <span className="brand-lockup">
            Galactos
            <span className="brand-tag"> | AI Workflow Reliability</span>
          </span>
        </a>

        <nav
          style={{ display: 'flex', alignItems: 'center', gap: 0 }}
          aria-label="Site navigation"
          className="desktop-nav"
        >
          {NAV_LINKS.map(({ label, key }) => renderLink(label, key, false))}

          <div style={{ width: 1, height: 20, backgroundColor: 'var(--border-default)', margin: '0 16px' }} />

          <ModeToggle isDark={isDark} onToggle={onToggleMode} />

          <div style={{ width: 12 }} />

          {cta(false)}
        </nav>

        <div className="mobile-nav" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ModeToggle isDark={isDark} onToggle={onToggleMode} />
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
            style={{
              background: 'transparent',
              border: '1px solid var(--border-default)',
              borderRadius: 4,
              width: 44,
              height: 44,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
              cursor: 'pointer',
            }}
          >
            <span
              style={{
                display: 'block',
                width: 18,
                height: 1.5,
                backgroundColor: 'var(--text-primary)',
                transition: 'transform 200ms ease, opacity 200ms ease',
                transform: menuOpen ? 'translateY(3.5px) rotate(45deg)' : 'none',
              }}
            />
            <span
              style={{
                display: 'block',
                width: 18,
                height: 1.5,
                backgroundColor: 'var(--text-primary)',
                transition: 'opacity 200ms ease',
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                display: 'block',
                width: 18,
                height: 1.5,
                backgroundColor: 'var(--text-primary)',
                transition: 'transform 200ms ease, opacity 200ms ease',
                transform: menuOpen ? 'translateY(-3.5px) rotate(-45deg)' : 'none',
              }}
            />
          </button>
        </div>
      </div>

      <div className="mobile-cta container-editorial" style={{ paddingBottom: 12 }}>
        {cta(true)}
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
          {NAV_LINKS.map(({ label, key }) => renderLink(label, key, true))}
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
        .brand-lockup {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 18px;
          color: var(--text-primary);
          letter-spacing: -0.015em;
          line-height: 1;
          white-space: nowrap;
        }
        .brand-tag {
          color: color-mix(in srgb, var(--accent-info-text) 76%, var(--text-primary));
          font-weight: 500;
        }
        @media (max-width: 767px) {
          .brand-tag { display: none; }
        }
        @media ${DESKTOP_NAV} {
          .desktop-nav { display: flex !important; }
          .mobile-nav, .mobile-cta, #site-menu { display: none !important; }
        }
        @media not all and ${DESKTOP_NAV} {
          .desktop-nav { display: none !important; }
          .mobile-nav { display: flex !important; }
          .mobile-cta { display: block !important; }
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
