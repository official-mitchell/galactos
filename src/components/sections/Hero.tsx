/* 2026-12-11: MAX-1553 primary button sends hero_cta.
   2026-12-11: five nodes play once in CSS: four green, pause, outcome orange. The replay button is wired by the lazy PageTrace chunk.
   2026-12-09: MAX-1542 text comes from homeCopy.hero.
   2026-12-09: v2 hook. Five nodes, no cards of detail. Link goes to deliverables.
   2026-11-05: Phone size drops the headline and turns the diagram into a vertical rail.
   2026-11-03: layout and copy matched to instructions/design/mocks/galactos-mock-hero.png. */
import React from 'react'
import { trackContact, trackEvent } from '../../analytics/track'
import { homeCopy } from '../../content/copy'
import { scrollTo, sectionHref, storySectionProps } from '../../content/sections'
import { SeamAnchor } from '../shell/SeamAnchor'

const text = homeCopy.hero
const NODES = text.nodes

export function Hero() {
  return (
    <section
      id="section-hero"
      className="seam-host"
      {...storySectionProps('section-hero')}
      style={{ position: 'relative', display: 'flex', overflow: 'visible', paddingBottom: 64 }}
    >
      <div className="container-editorial hero-grid">
        <div className="hero-left" style={{ position: 'relative', zIndex: 1 }}>
          <p className="text-label" style={{ marginBottom: 16 }}>
            {text.eyebrow}
          </p>
          <h1
            className="text-display-xl"
            style={{
              fontSize: 'clamp(34px, 3.1vw, 46px)',
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: 'var(--text-primary)',
              marginBottom: 22,
              maxWidth: 520,
            }}
          >
            {text.headline}
          </h1>
          <p className="text-lede" style={{ marginBottom: 28, maxWidth: 460, fontSize: 17 }}>
            {text.lede}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
            <a
              href={sectionHref('workflow')}
              data-scroll-target={sectionHref('workflow').slice(1)}
              className="btn-primary"
              onClick={(event) => {
                event.preventDefault()
                trackContact('hero_cta')
                trackEvent({ name: 'nav_click', target: sectionHref('workflow').slice(1) })
                scrollTo(sectionHref('workflow'))
              }}
            >
              {text.primaryCta}
            </a>
            <a
              href={sectionHref('deliverables')}
              data-scroll-target={sectionHref('deliverables').slice(1)}
              className="btn-tertiary"
              onClick={(event) => {
                event.preventDefault()
                trackEvent({ name: 'nav_click', target: sectionHref('deliverables').slice(1) })
                scrollTo(sectionHref('deliverables'))
              }}
              style={{ fontSize: 15, paddingLeft: 2, minHeight: 44 }}
            >
              {text.secondaryCta}
            </a>
          </div>
          <p className="text-meta" style={{ marginTop: 18 }}>
            {text.microline}
          </p>
        </div>
        <div className="hero-diagram" style={{ position: 'relative', minWidth: 0 }}>
          <div className="motif motif-arc" aria-hidden="true">
            <svg viewBox="0 0 320 80" fill="none">
              <circle cx="250" cy="8" r="46" stroke="currentColor" />
              <circle cx="40" cy="70" r="18" stroke="currentColor" />
            </svg>
          </div>
          <ol id="hero-trace" className="hero-diagram-grid" style={{ display: 'flex', gap: 12, listStyle: 'none', margin: 0, padding: 0 }}>
            {NODES.map((node, index) => (
              <li
                key={node.id}
                className={node.mark === 'bad' ? 'hero-card hero-card-divergence hero-beat hero-beat-bad' : 'hero-card hero-card-success hero-beat hero-beat-ok'}
                aria-label={node.mark === 'bad' ? `${node.label}, ${text.failed}` : `${node.label}, ${text.passed}`}
                style={{ minWidth: 0, animationDelay: node.mark === 'bad' ? '1.3s' : `${index * 0.15}s` }}
              >
                <span aria-hidden="true" className="hero-beat-mark">
                  {node.mark === 'bad' ? '×' : '●'}
                </span>
                <span className={node.mark === 'bad' ? 'hero-card-highlight' : 'hero-card-title'}>{node.label}</span>
              </li>
            ))}
          </ol>
          <button type="button" className="btn-tertiary hero-replay" data-replay="#hero-trace">
            Replay the trace
          </button>
          <p className="hero-steps" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden' }}>
            {text.stepsText}
          </p>
        </div>
      </div>
      <SeamAnchor id="hero-s2" />
    </section>
  )
}
