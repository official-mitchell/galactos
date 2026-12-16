/* 2026-12-16: MAX-1570 review. Each refund step names the actor and the result.
   No repeated column labels, no closing paragraph, no replay control.
   A short in-view sequence runs only when motion is allowed. Pending stays dashed. */
import React from 'react'
import { caseFile, type CaseResult } from '../../content/caseFile'
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'
import { SeamAnchor } from '../shell/SeamAnchor'

const text = homeCopy.case

const MARK: Record<CaseResult, { word: string; glyph: string }> = {
  confirmed: { word: text.marks.confirmed, glyph: '✓' },
  pending: { word: 'Pending', glyph: '–' },
  failed: { word: 'Not applied', glyph: '×' },
  wrong: { word: 'Still scheduled', glyph: '×' },
}

const LINES: Record<string, string> = {
  'request-read': 'The customer asked to cancel the subscription and refund the payment. The model read that request.',
  'policy-check': 'The refund policy marked the request eligible.',
  'refund-call': 'The refund API returned 200. That acknowledged the request. The payment has not settled.',
  'cancel-call': 'The cancellation job was accepted. The subscription record did not change.',
  'help-desk': 'Support closed the ticket. The customer will be charged again.',
}

const STATUS: Record<string, string> = {
  'request-read': 'The request was read correctly.',
  'policy-check': 'The policy rule matched.',
  'refund-call': 'Settlement has not happened.',
  'cancel-call': 'The subscription is unchanged.',
  'help-desk': 'The next charge is still on the subscription.',
}

function titleCase(value: string) {
  return value.replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function StepIcon({ id }: { id: string }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  if (id === 'request-read') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 6h14v9H8l-3 3V6z" {...common} />
      </svg>
    )
  }
  if (id === 'policy-check') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3l7 3v6c0 4.2-2.8 7.2-7 9-4.2-1.8-7-4.8-7-9V6l7-3z" {...common} />
        <path d="M9 12l2 2 4-4" {...common} />
      </svg>
    )
  }
  if (id === 'refund-call') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="6" width="18" height="12" rx="2" {...common} />
        <path d="M3 10h18" {...common} />
      </svg>
    )
  }
  if (id === 'cancel-call') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="7" {...common} />
        <path d="M9 12h6" {...common} />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z" {...common} />
    </svg>
  )
}

export function CaseSection() {
  return (
    <section
      id="section-case"
      className="seam-host"
      {...storySectionProps('section-case')}
      style={{ padding: '88px 0', position: 'relative' }}
    >
      <div className="container-editorial">
        <p className="text-label" style={{ marginBottom: 12 }}>{text.illustrative}</p>
        <h2 className="text-display-lg" style={{ maxWidth: 720, marginBottom: 28 }}>
          {text.headline}
        </h2>
        <p className="visually-hidden">{text.caption}</p>
        <ol className="case-rail" aria-label={text.caption}>
          {caseFile.steps.map((step, index) => {
            const mark = MARK[step.result]
            return (
              <li key={step.id} className="case-step">
                <span className="case-icon" aria-hidden="true"><StepIcon id={step.id} /></span>
                <span className="case-index" aria-hidden="true">{index + 1}</span>
                <div className="case-step-body">
                  <h3 className="case-step-name">{titleCase(step.step)}</h3>
                  <p className="case-line">{LINES[step.id]}</p>
                  <p className="case-status">
                    <span className={`case-mark case-mark-${step.result}`} aria-hidden="true">{mark.glyph}</span>
                    <span><strong className="case-word">{mark.word}.</strong> {STATUS[step.id]}</span>
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
      <SeamAnchor id="hero-s2" end role="node" />
    </section>
  )
}
