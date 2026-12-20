/* 2026-12-20: Phone step names sit above each card. Failure lines carry a warning mark.
   2026-12-18: On narrow screens the check or X is its own column and the copy sits in one container.
   2026-12-16: Title-case titles sit with the check or X. Divergence lines are their own tinted rows.
   Cards and rail nodes share one in-view pass. Reduced motion and no JS stay fully readable.
   2026-12-16: MAX-1574 review. Cards are centered on the rail and say who did what.
   Each rail step has its own glyph. The check or X is a separate mark.
   The last link is dashed. One outcome, no failure-type tags. */
import React from 'react'
import { homeCopy } from '../../content/copy'

type HeroCard = { title: string; detail: string; aside?: string; foot?: string }

const cards: HeroCard[] = [
  { title: 'Request Understood', detail: 'The model reads a subscription cancellation and payment refund request.' },
  { title: 'Refund Request Accepted', detail: 'The refund API accepted the refund request.' },
  { title: 'Cancel Job Accepted', detail: 'The cancellation job was accepted.', aside: 'The subscription did not change.' },
  { title: 'Support Ticket Closed', detail: 'Support closed the ticket.', aside: 'The customer will be charged again.' },
  { title: 'Actual Business Outcome', detail: 'Subscription still active', foot: 'The payment has not been refunded.' },
]

type GlyphName = 'model' | 'api' | 'job' | 'ticket' | 'outcome'

function WarnMark() {
  return (
    <svg className="hero-warn" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4.2 21 20H3L12 4.2Z" />
      <path d="M12 9.2v5.2" />
      <path d="M12 17.2h.01" />
    </svg>
  )
}

function Glyph({ name }: { name: GlyphName }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  if (name === 'model') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="7" y="7" width="10" height="10" rx="2" {...common} />
        <path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" {...common} />
      </svg>
    )
  }
  if (name === 'api') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 8L4 12l4 4M16 8l4 4-4 4M13 6l-2 12" {...common} />
      </svg>
    )
  }
  if (name === 'job') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="3" {...common} />
        <path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6" {...common} />
      </svg>
    )
  }
  if (name === 'ticket') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z" {...common} />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8" {...common} />
      <circle cx="12" cy="12" r="3" {...common} />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" {...common} />
    </svg>
  )
}

export function HeroDiagram() {
  return (
    <figure className="hero-diagram" aria-label="Example cancellation. Local steps report success. The subscription is still active.">
      <p className="visually-hidden">{homeCopy.hero.stepsText}</p>
      <div className="hero-diagram-grid">
        <div className="hero-customer-request">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="8" r="3" />
            <path d="M5 20v-1a7 7 0 0 1 14 0v1" />
          </svg>
          Customer request
        </div>
        <div className="hero-bracket hero-bracket-success">
          <div className="hero-bracket-label">Local Success Signals</div>
          <div className="hero-bracket-bar" aria-hidden="true" />
        </div>
        <div className="hero-bracket hero-bracket-divergence">
          <div className="hero-bracket-label">Actual Business Outcome</div>
          <div className="hero-bracket-bar" aria-hidden="true" />
        </div>
        {cards.map((card, i) => {
          const node = homeCopy.hero.nodes[i]
          const failed = node.mark === 'bad'
          return (
            <article key={node.id} className={`hero-card hero-beat-${i} hero-card-${node.id} hero-card-${failed ? 'divergence' : 'success'}`}>
              {failed ? null : <span className="hero-card-stem" aria-hidden="true" />}
              <span className={`hero-card-mark${failed ? ' is-fail' : ''}`} aria-hidden="true">{failed ? '×' : '✓'}</span>
              {node.id === 'outcome' ? null : <span className="hero-card-step">{node.label}</span>}
              <div className="hero-card-copy">
                <div className="hero-card-title">
                  <span>{card.title}</span>
                </div>
                <p className={failed ? 'hero-card-body hero-card-highlight' : 'hero-card-body'}>
                  {failed ? <WarnMark /> : null}
                  <span>{card.detail}</span>
                </p>
                {card.aside ? (
                  <p className="hero-card-aside">
                    <WarnMark />
                    <span>{card.aside}</span>
                  </p>
                ) : null}
                {card.foot ? <p className="hero-card-foot">{card.foot}</p> : null}
              </div>
            </article>
          )
        })}
      </div>
      <div className="hero-rail">
        <div className="hero-rail-decoration" aria-hidden="true">
          <div className="hero-progress" />
          <div className="hero-attempt">
            <span className="hero-attempt-ticks" />
            <span className="hero-buffer" />
          </div>
        </div>
        <ol className="hero-steps" aria-label="Model to outcome">
          {homeCopy.hero.nodes.map((node, i) => {
            const failed = node.mark === 'bad'
            return (
              <li key={node.id} className={`hero-step hero-beat-${i} hero-step-${node.id}${failed ? ' is-outcome' : ''}`}>
                <span className="hero-node" aria-hidden="true">
                  <Glyph name={node.id as GlyphName} />
                  <span className={`hero-node-badge${failed ? ' is-fail' : ''}`}>{failed ? '×' : '✓'}</span>
                </span>
                <span className="hero-step-label">{node.label}</span>
                <span className="visually-hidden">{failed ? 'Outcome not completed' : 'Local success reported'}</span>
                {node.id === 'ticket' ? <span className="visually-hidden">Waiting for confirmation</span> : null}
              </li>
            )
          })}
        </ol>
      </div>
    </figure>
  )
}
