import React from 'react'
import { trackContact, trackEvent } from '../../analytics/track'
import { homeCopy } from '../../content/copy'
import { scrollTo, sectionHref, storySectionProps } from '../../content/sections'
import { HeroDiagram } from '../diagram/HeroDiagram'
import { SeamAnchor } from '../shell/SeamAnchor'

const text = homeCopy.hero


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
          <p className="text-label hero-eyebrow" style={{ marginBottom: 16 }}>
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
              {text.secondaryCta} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <HeroDiagram />
      </div>
      <SeamAnchor id="hero-s2" />
    </section>
  )
}
