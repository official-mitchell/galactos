/* 2026-12-09: v2 hook. Five nodes, no cards of detail. Link goes to deliverables.
   2026-11-05: Phone size drops the headline and turns the diagram into a vertical rail.
   2026-11-03: layout and copy matched to instructions/design/mocks/galactos-mock-hero.png. */
import React from 'react'
import { trackEvent } from '../../analytics/track'
import { scrollTo, sectionHref, storySectionProps } from '../../content/sections'
import { SeamAnchor } from '../shell/SeamAnchor'

const NODES = [
  { id: 'model', label: 'model', mark: 'ok' },
  { id: 'api', label: 'API', mark: 'ok' },
  { id: 'job', label: 'job', mark: 'ok' },
  { id: 'ticket', label: 'ticket', mark: 'ok' },
  { id: 'outcome', label: 'outcome', mark: 'bad' },
] as const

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
            For teams already running AI agents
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
            Your AI workflow can say “done” before the real work is done.
          </h1>
          <p className="text-lede" style={{ marginBottom: 28, maxWidth: 460, fontSize: 17 }}>
            Galactos checks whether one critical workflow produces its intended business outcome, then shows your engineers what to test and fix.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
            <a
              href={sectionHref('workflow')}
              data-scroll-target={sectionHref('workflow').slice(1)}
              className="btn-primary"
              onClick={(event) => {
                event.preventDefault()
                trackEvent({ name: 'nav_click', target: sectionHref('workflow').slice(1) })
                scrollTo(sectionHref('workflow'))
              }}
            >
              Walk me through the workflow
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
              See what your engineers receive
            </a>
          </div>
          <p className="text-meta" style={{ marginTop: 18 }}>
            One workflow. Your stack. Your engineers stay in control.
          </p>
        </div>
        <div className="hero-diagram" style={{ position: 'relative', minWidth: 0 }}>
          <ol className="hero-diagram-grid" style={{ display: 'flex', gap: 12, listStyle: 'none', margin: 0, padding: 0 }}>
            {NODES.map((node) => (
              <li
                key={node.id}
                className={node.mark === 'bad' ? 'hero-card hero-card-divergence' : 'hero-card hero-card-success'}
                style={{ minWidth: 0 }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    display: 'inline-block',
                    width: 12,
                    height: 12,
                    borderRadius: 999,
                    background: node.mark === 'bad' ? 'var(--accent-divergence)' : 'var(--accent-success)',
                  }}
                />
                <span className={node.mark === 'bad' ? 'hero-card-highlight' : 'hero-card-title'}>{node.label}</span>
              </li>
            ))}
          </ol>
          <p className="hero-steps" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden' }}>
            model API job ticket outcome
          </p>
        </div>
      </div>
      <SeamAnchor id="hero-s2" />
    </section>
  )
}
