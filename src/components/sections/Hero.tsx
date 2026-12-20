/* 2026-12-16: Hero copy is centered above the diagram. CTAs and wording stay.
   2026-12-16: MAX-1574 review. Larger headline and eyebrow. Side arrow stays. Jargon line stays off. */
import { trackContact, trackEvent } from '../../analytics/track'
import { homeCopy } from '../../content/copy'
import { scrollTo, sectionHref, storySectionProps } from '../../content/sections'
import { HeroDiagram } from '../diagram/HeroDiagram'
import { SeamAnchor } from '../shell/SeamAnchor'
import './Hero.css'

const text = homeCopy.hero
const headlineBreak = text.headline.indexOf(' before ')
const headlineLines = headlineBreak === -1
  ? [text.headline]
  : [text.headline.slice(0, headlineBreak), text.headline.slice(headlineBreak + 1)]


export function Hero() {
  return (
    <section
      id="section-hero"
      className="seam-host"
      {...storySectionProps('section-hero')}
      style={{ position: 'relative', display: 'flex', overflow: 'visible', paddingBottom: 64 }}
    >
      <div className="container-editorial hero-grid">
        <div className="hero-left">
          <p className="text-label hero-eyebrow" style={{ marginBottom: 16 }}>
            {text.eyebrow}
          </p>
          <h1 className="text-display-xl hero-heading">
            {headlineLines.map((line, index) => (
              <span className="hero-heading-line" key={line}>{index === 0 ? line : ` ${line}`}</span>
            ))}
          </h1>
          <p className="text-lede hero-intro">
            {text.lede}
          </p>
          <div className="hero-actions">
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
              <svg className="hero-arrow" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M3 9h11M10 5l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
        <HeroDiagram />
      </div>
      <SeamAnchor id="hero-s2" />
    </section>
  )
}
