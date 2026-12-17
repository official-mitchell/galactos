/* 2026-12-17: The six steps play in order while the section is in view. Pause holds the place.
   The panel fades once. The chain fades one station at a time. The cause line and the two closers are gone.
   2026-12-17: MAX-1548 midnight exhibit. Seven station images, HTML for the outcome words.
   The execution-chain PNG is not rendered, because it repeats those stations and their labels.
   2026-12-09: MAX-1542 text comes from homeCopy.method.
   2026-12-09: v2 section 6. Six steps visible at rest. One citation, the τ-bench note.
   2026-11-05: MAX-1025 replay control, s9_view, method_replay. */
import { useEffect, useRef, useState } from 'react'
import { Evidence } from '../Evidence'
import { prefersReducedMotion } from '../../motion/reduced'
import { homeCopy } from '../../content/copy'
import { evidenceById } from '../../content/evidence'
import { storySectionProps } from '../../content/sections'

const text = homeCopy.method
const note = evidenceById.E1

const stations = [
  { src: '/art/method/request.png', name: 'Request', width: 167, height: 157, status: 'Customer intent understood.', tone: 'yes' },
  { src: '/art/method/policy.png', name: 'Policy', width: 168, height: 157, status: 'Refund eligibility confirmed.', tone: 'yes' },
  { src: '/art/method/payments-api.png', name: 'Payments (API)', width: 172, height: 157, status: 'API returned 200.', tone: 'open' },
  { src: '/art/method/billing.png', name: 'Billing', width: 164, height: 157, status: 'Cancellation job accepted.', tone: 'open' },
  { src: '/art/method/help-desk.png', name: 'Help desk', width: 165, height: 157, status: 'Support ticket closed.', tone: 'yes' },
] as const

const STEP_MS = 1200

export function Method() {
  const sectionRef = useRef<HTMLElement>(null)
  const [paused, setPaused] = useState(false)
  const pausedRef = useRef(false)

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    const root = sectionRef.current
    if (!root || prefersReducedMotion()) return
    const steps = [...root.querySelectorAll<HTMLElement>('.method-rail li')]
    if (steps.length === 0) return
    let index = 0
    let timer = 0
    let inView = false
    let focused = false
    const paint = () => {
      steps.forEach((step, stepIndex) => step.classList.toggle('is-current', stepIndex === index))
    }
    const stop = () => window.clearInterval(timer)
    const sync = () => {
      stop()
      if (pausedRef.current || !inView || focused || document.hidden) return
      timer = window.setInterval(() => {
        index = (index + 1) % steps.length
        paint()
      }, STEP_MS)
    }
    paint()
    root.querySelector('.method-visual')?.classList.add('is-open')
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      sync()
    }, { threshold: 0.35 })
    observer.observe(root)
    const onHide = () => sync()
    document.addEventListener('visibilitychange', onHide)
    const onSync = () => sync()
    root.addEventListener('method-sync', onSync)
    const onFocusIn = (event: FocusEvent) => {
      if ((event.target as Element | null)?.closest('.method-pause')) return
      focused = true
      sync()
    }
    const onFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget
      if (next instanceof Node && root.contains(next) && !(next instanceof Element && next.closest('.method-pause'))) return
      focused = false
      sync()
    }
    root.addEventListener('focusin', onFocusIn)
    root.addEventListener('focusout', onFocusOut)
    return () => {
      stop()
      observer.disconnect()
      document.removeEventListener('visibilitychange', onHide)
      root.removeEventListener('method-sync', onSync)
      root.removeEventListener('focusin', onFocusIn)
      root.removeEventListener('focusout', onFocusOut)
    }
  }, [])

  return (
    <section ref={sectionRef} id="section-method" className="method-exhibit" {...storySectionProps('section-method')}>
      <div className="container-editorial">
        <h2>{text.headline}</h2>
        <div className="method-board">
          <div className="method-rail">
            <ol>
              {text.steps.map(([title, body], index) => (
                <li key={title}>
                  <strong>{index + 1}. {title}</strong>
                  <span>{body}</span>
                </li>
              ))}
            </ol>
            <button
              type="button"
              className="method-pause"
              aria-pressed={paused}
              onClick={() => {
                pausedRef.current = !pausedRef.current
                setPaused(pausedRef.current)
                sectionRef.current?.dispatchEvent(new Event('method-sync'))
              }}
            >
              {paused ? 'Resume' : 'Pause'}
            </button>
          </div>
          <div className="method-visual" aria-label="Illustrative refund reading">
            <div className="method-requirement method-reveal">
              <img src="/art/method/contract.png" alt="" width={254} height={164} />
              <div>
                <h3>Completion requirement</h3>
                <p><i className="method-x" aria-hidden="true" /> Subscription canceled.</p>
                <p><i className="method-x" aria-hidden="true" /> Refund settled.</p>
              </div>
            </div>
            <div className="method-evidence method-reveal">
            <h3>Execution evidence</h3>
            <div className="method-chain">
              {stations.map((station) => (
                <figure key={station.name} className="method-station">
                  <img src={station.src} alt="" width={station.width} height={station.height} />
                  <figcaption>
                    <span className="visually-hidden">{station.name}. </span>
                    <i className={`method-mark is-${station.tone}`} aria-hidden="true" />
                    {station.status}
                  </figcaption>
                </figure>
              ))}
            </div>
            </div>
            <div className="method-divergence method-reveal">
            <h3>Observed divergence</h3>
            <div className="method-observed">
              <img src="/art/method/subscription-active.png" alt="" width={272} height={209} />
              <dl>
                <div>
                  <dt>Subscription</dt>
                  <dd className="is-active">Still active.</dd>
                </div>
                <div>
                  <dt>Next charge</dt>
                  <dd>Still scheduled.</dd>
                </div>
                <div>
                  <dt>Refund</dt>
                  <dd>Pending settlement.</dd>
                </div>
              </dl>
            </div>
            </div>
          </div>
        </div>
        <Evidence id="E1" kind={note.kind} label={note.label} href={note.href} />
      </div>
      <style>{`
        .method-exhibit {
          background: hsl(207 46% 8%);
          color: hsl(40 24% 96%);
          padding: 88px 0;
        }
        .method-exhibit h2 {
          max-width: none;
          margin: 0 0 28px;
          padding-left: 4px;
          font-family: var(--font-display);
          font-size: clamp(40px, 4.4vw, 64px);
          font-weight: 650;
          letter-spacing: -0.03em;
          line-height: 1.02;
          color: hsl(40 24% 96%);
        }
        .method-board {
          display: grid;
          gap: 22px;
        }
        .method-rail ol {
          list-style: none;
          margin: 0 0 16px;
          padding: 0;
          display: grid;
          gap: 4px;
        }
        .method-rail li {
          display: grid;
          gap: 2px;
          padding: 10px 14px 10px 16px;
          border-radius: 10px;
        }
        .method-rail li.is-current {
          background: color-mix(in srgb, hsl(40 24% 96%) 8%, transparent);
          box-shadow: inset 3px 0 0 hsl(24 92% 58%);
        }
        .method-pause {
          margin-top: 4px;
          padding: 4px 10px;
          border: 1px solid color-mix(in srgb, hsl(40 24% 96%) 35%, transparent);
          border-radius: 999px;
          background: transparent;
          color: hsl(40 18% 84%);
          font: inherit;
          font-size: 13px;
          cursor: pointer;
        }
        html.no-js .method-pause,
        html[data-motion='reduced'] .method-pause,
        html[data-motion='final'] .method-pause { display: none; }
        @media (prefers-reduced-motion: reduce) {
          .method-pause { display: none; }
        }
        .method-rail strong {
          font-size: 16px;
          font-weight: 700;
        }
        .method-rail span {
          font-size: 14px;
          line-height: 1.4;
          color: hsl(40 14% 78%);
        }
        .method-visual {
          border: 1px solid color-mix(in srgb, hsl(40 24% 96%) 18%, transparent);
          border-radius: 18px;
          background: hsl(207 52% 10%);
          padding: 22px 18px 16px;
        }
        .method-visual h3 {
          margin: 0 0 12px;
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 650;
          letter-spacing: -0.02em;
        }
        .method-requirement {
          display: grid;
          grid-template-columns: minmax(120px, 180px) minmax(0, 1fr);
          gap: 16px;
          align-items: center;
          padding-bottom: 16px;
          margin-bottom: 16px;
          border-bottom: 1px solid color-mix(in srgb, hsl(40 24% 96%) 16%, transparent);
        }
        .method-requirement img,
        .method-station img,
        .method-observed img {
          width: 100%;
          height: auto;
          display: block;
        }
        .method-requirement p,
        .method-station figcaption,
        .method-observed p {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0 0 6px;
          font-size: 15px;
          line-height: 1.35;
        }
        .method-x, .method-mark {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          flex: none;
          position: relative;
        }
        .method-x { background: hsl(16 78% 52%); }
        .method-x::before, .method-x::after {
          content: "";
          position: absolute;
          left: 50%;
          top: 50%;
          width: 1.5px;
          height: 8px;
          background: hsl(40 24% 96%);
        }
        .method-x::before { transform: translate(-50%, -50%) rotate(45deg); }
        .method-x::after { transform: translate(-50%, -50%) rotate(-45deg); }
        .method-mark.is-yes { background: hsl(142 58% 42%); }
        .method-mark.is-yes::after {
          content: "";
          position: absolute;
          left: 50%;
          top: 46%;
          width: 7px;
          height: 3px;
          border-left: 1.5px solid hsl(40 24% 96%);
          border-bottom: 1.5px solid hsl(40 24% 96%);
          transform: translate(-58%, -78%) rotate(-45deg);
        }
        .method-mark.is-open {
          background: transparent;
          border: 1.5px solid color-mix(in srgb, hsl(40 24% 96%) 70%, transparent);
        }
        .method-chain {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 10px;
          margin-bottom: 18px;
        }
        .method-station { margin: 0; min-width: 0; position: relative; }
        .method-station:not(:last-child)::after {
          content: "";
          position: absolute;
          top: 28%;
          right: -8px;
          width: 8px;
          height: 8px;
          border-top: 1.5px solid hsl(40 18% 78%);
          border-right: 1.5px solid hsl(40 18% 78%);
          transform: rotate(45deg);
        }
        .method-station figcaption {
          align-items: flex-start;
          color: hsl(40 14% 82%);
          font-size: 13px;
        }
        .method-station figcaption .is-yes + span, .method-observed b { color: hsl(40 24% 96%); }
        .method-observed {
          display: grid;
          grid-template-columns: minmax(140px, 220px) minmax(0, 1fr);
          gap: 18px;
          align-items: center;
        }
        .method-observed dl { margin: 0; display: grid; gap: 12px; }
        .method-observed div { display: grid; grid-template-columns: 8.5em minmax(0, 1fr); gap: 10px; align-items: baseline; }
        .method-observed dt { margin: 0; color: hsl(40 14% 78%); font-size: 15px; }
        .method-observed dd { margin: 0; font-size: 18px; font-weight: 650; }
        .method-observed dd.is-active {
          font-family: var(--font-display);
          font-size: clamp(32px, 3vw, 44px);
          font-weight: 650;
          letter-spacing: -0.03em;
          line-height: 1.05;
          color: hsl(24 92% 62%);
        }
        .method-exhibit .evidence-footnote, .method-exhibit .evidence-footnote__link, .method-exhibit .text-diagram-system, .method-exhibit .text-meta {
          color: hsl(40 18% 84%);
        }
        .method-exhibit .evidence-footnote__rule { border-top-color: color-mix(in srgb, hsl(40 24% 96%) 28%, transparent); }
        @media (min-width: 1000px) {
          .method-board { grid-template-columns: minmax(260px, 0.78fr) minmax(0, 1.35fr); gap: 28px; align-items: start; }
        }
        @media (max-width: 760px) {
          .method-chain { grid-template-columns: 1fr; max-width: 240px; }
          .method-station:not(:last-child)::after {
            top: auto;
            right: auto;
            bottom: -8px;
            left: 46%;
            transform: rotate(135deg);
          }
          .method-requirement, .method-observed { grid-template-columns: 1fr; }
          .method-observed div { grid-template-columns: 1fr; gap: 2px; }
        }
        @media (prefers-reduced-motion: no-preference) {
          html.js:not([data-motion='reduced']):not([data-motion='final']) .method-visual.is-open .method-reveal {
            animation: method-fade 560ms cubic-bezier(0.16, 1, 0.3, 1) both;
          }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .method-visual.is-open .method-evidence { animation-delay: 1200ms; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .method-visual.is-open .method-divergence { animation-delay: 3600ms; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .method-visual.is-open .method-station {
            animation: method-fade 480ms cubic-bezier(0.16, 1, 0.3, 1) both;
          }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .method-visual.is-open .method-station:nth-child(1) { animation-delay: 1400ms; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .method-visual.is-open .method-station:nth-child(2) { animation-delay: 1680ms; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .method-visual.is-open .method-station:nth-child(3) { animation-delay: 1960ms; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .method-visual.is-open .method-station:nth-child(4) { animation-delay: 2240ms; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .method-visual.is-open .method-station:nth-child(5) { animation-delay: 2520ms; }
        }
        @keyframes method-fade {
          from { opacity: 0.2; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  )
}
