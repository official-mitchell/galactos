/* 2026-12-16: MAX-1574 review. Cards are centered on the rail and say who did what.
   Each rail step has its own glyph. The check or X is a separate mark.
   The last link is dashed. One outcome, no failure-type tags. */
import React from 'react'
import { homeCopy } from '../../content/copy'

const cards = [
  { title: 'Request understood', detail: 'The model read the customer’s request to cancel the subscription and refund the payment.' },
  { title: 'Refund request accepted', detail: 'The refund API accepted the refund request.' },
  { title: 'Cancel job accepted', detail: 'The cancellation job was accepted. The subscription did not change.' },
  { title: 'Support ticket closed', detail: 'Support closed the ticket. The customer will be charged again.' },
  { title: 'Actual business outcome', detail: 'Subscription still active', foot: 'The payment has not been refunded.' },
]

type GlyphName = 'model' | 'api' | 'job' | 'ticket' | 'outcome'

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
            <article key={node.id} className={`hero-card hero-card-${failed ? 'divergence' : 'success'}`}>
              <div className="hero-card-title">
                <span className={`hero-card-mark${failed ? ' is-fail' : ''}`} aria-hidden="true">{failed ? '×' : '✓'}</span>
                <span>
                  {card.title}
                  <span className="hero-card-step">{node.label}</span>
                </span>
              </div>
              <p className={failed ? 'hero-card-body hero-card-highlight' : 'hero-card-body'}>{card.detail}</p>
              {card.foot ? <p className="hero-card-foot">{card.foot}</p> : null}
            </article>
          )
        })}
      </div>
      <ol className="hero-steps" aria-label="Model to outcome">
        {homeCopy.hero.nodes.map((node) => {
          const failed = node.mark === 'bad'
          return (
            <li key={node.id} className={`hero-step hero-step-${node.id}${failed ? ' is-outcome' : ''}`}>
              <span className="hero-node" aria-hidden="true">
                <Glyph name={node.id as GlyphName} />
                <span className={`hero-node-badge${failed ? ' is-fail' : ''}`}>{failed ? '×' : '✓'}</span>
              </span>
              <span className="hero-step-label">{node.label}</span>
              <span className="visually-hidden">{failed ? 'Outcome not completed' : 'Reported success'}</span>
            </li>
          )
        })}
      </ol>
    </figure>
  )
}
