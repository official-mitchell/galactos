import React from 'react'
import { caseFile } from '../../content/caseFile'
import { homeCopy } from '../../content/copy'

const [request, , refund, cancel, support] = caseFile.steps
const cards = [
  { title: 'Request understood', detail: request.reported },
  { title: 'Refund request accepted', detail: refund.reported, foot: refund.actual },
  { title: 'Cancel job accepted', detail: cancel.reported },
  { title: 'Support ticket closed', detail: support.reported },
  { title: 'Actual business state', detail: 'Subscription still active', foot: 'Cancellation never applied. Refund not yet settled.' },
]

export function HeroDiagram() {
  return (
    <figure className="hero-diagram" aria-label="Illustrative cancellation and refund workflow">
      <div className="hero-diagram-grid">
        <div className="hero-bracket hero-bracket-success">
          <div className="hero-bracket-label">Local success signals</div>
          <div className="hero-bracket-bar" aria-hidden="true" />
        </div>
        <div className="hero-bracket hero-bracket-divergence">
          <div className="hero-bracket-label">Actual business outcome</div>
          <div className="hero-bracket-bar" aria-hidden="true" />
        </div>
        {cards.map((card, i) => {
          const node = homeCopy.hero.nodes[i]
          const failed = node.mark === 'bad'
          return (
            <article key={node.id} className={`hero-card hero-card-${failed ? 'divergence' : 'success'}`}>
              <div className="hero-card-title">
                <span className={`hero-card-mark hero-step-mark${failed ? ' is-fail' : ''}`} aria-hidden="true">{failed ? '×' : '✓'}</span>
                <span>{card.title}<span className="hero-card-step">{node.label}</span></span>
              </div>
              <p className={failed ? 'hero-card-body hero-card-highlight' : 'hero-card-body'}>{card.detail}</p>
              {card.foot && <p className="hero-card-foot">{card.foot}</p>}
            </article>
          )
        })}
      </div>
      <ol className="hero-steps" aria-label="Workflow steps">
        {homeCopy.hero.nodes.map(node => (
          <li key={node.id} className={`hero-step hero-step-${node.id}`}>
            <span className={`hero-step-mark${node.mark === 'bad' ? ' is-fail' : ''}`} aria-hidden="true">{node.mark === 'bad' ? '×' : '✓'}</span>
            <span className="hero-step-label">{node.label}</span>
          </li>
        ))}
      </ol>
    </figure>
  )
}
