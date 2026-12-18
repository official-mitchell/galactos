/* 2026-12-18: Larger trace marks and a dashed route from each execution step to its divergence.
   2026-12-17: Static steps and evidence panel, with paired divergence traces and waiting marks.
   2026-12-17: MAX-1548 midnight exhibit. Seven station images, HTML for the outcome words.
   The execution-chain PNG is not rendered, because it repeats those stations and their labels.
   2026-12-09: MAX-1542 text comes from homeCopy.method.
   2026-12-09: v2 section 6. Six steps visible at rest. One citation, the τ-bench note.
   2026-11-05: MAX-1025 replay control, s9_view, method_replay. */
import { useEffect, useRef } from 'react'
import { V3StatusMark } from '../V3LineIcon'
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'

const text = homeCopy.method

const stations = [
  { src: '/art/method/request.png', name: 'Request', width: 167, height: 157, status: 'Customer intent understood.' },
  { src: '/art/method/policy.png', name: 'Policy', width: 168, height: 157, status: 'Refund eligibility confirmed.' },
  { src: '/art/method/payments-api.png', name: 'Payments (API)', width: 172, height: 157, status: 'API returned 200.', trace: 'refund' },
  { src: '/art/method/billing.png', name: 'Billing', width: 164, height: 157, status: 'Cancellation job accepted.', trace: 'subscription' },
  { src: '/art/method/help-desk.png', name: 'Help desk', width: 165, height: 157, status: 'Support ticket closed.' },
] as const

const traceId = (trace: 'subscription' | 'refund') => `method-evidence-${trace}`

function TraceMark({ trace }: { trace: 'subscription' | 'refund' }) {
  return (
    <svg className="method-trace" data-method-trace={trace} width="36" height="28" viewBox="0 0 36 28" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      {trace === 'subscription' ? <path d="M11 3 19 14 11 25 3 14Z" /> : <circle cx="11" cy="14" r="8" />}
    </svg>
  )
}

function EvidenceRoutes() {
  const ref = useRef<SVGSVGElement>(null)
  useEffect(() => {
    const svg = ref.current
    const root = svg?.closest<HTMLElement>('.method-visual')
    if (!svg || !root) return
    const draw = () => {
      const box = root.getBoundingClientRect()
      const chain = root.querySelector('.method-chain')?.getBoundingClientRect()
      if (!chain || box.width < 1 || box.height < 1) return
      svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`)
      const channel = chain.bottom - box.top + 8
      const narrow = box.width < 700
      for (const trace of ['subscription', 'refund'] as const) {
        const [from, to] = root.querySelectorAll<SVGSVGElement>(`[data-method-trace="${trace}"]`)
        const route = svg.querySelector(`[data-method-route="${trace}"]`)
        if (!from || !to || !route) continue
        const start = from.getBoundingClientRect()
        const end = to.getBoundingClientRect()
        const x1 = (start.left + start.right) / 2 - box.left
        const y1 = (start.top + start.bottom) / 2 - box.top
        const x2 = end.left - box.left
        const y2 = (end.top + end.bottom) / 2 - box.top
        const lane = narrow
          ? (trace === 'subscription' ? 10 : 18)
          : end.left - box.left - (trace === 'subscription' ? 14 : 24)
        route.setAttribute('d', narrow
          ? `M ${x1} ${y1} H ${lane} V ${y2} H ${x2}`
          : `M ${x1} ${y1} V ${channel} H ${lane} V ${y2} H ${x2}`)
      }
    }
    draw()
    const observer = new ResizeObserver(draw)
    observer.observe(root)
    window.addEventListener('resize', draw)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', draw)
    }
  }, [])
  return (
    <svg ref={ref} className="method-routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path data-method-route="subscription" d="" vectorEffect="non-scaling-stroke" />
      <path data-method-route="refund" d="" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function Method() {
  return (
    <section id="section-method" className="method-exhibit" {...storySectionProps('section-method')}>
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
          </div>
          <div className="method-visual" aria-label="Illustrative refund reading">
            <EvidenceRoutes />
            <div className="method-requirement">
              <img src="/art/method/contract.png" alt="" width={254} height={164} />
              <div>
                <h3>Completion requirement</h3>
                <p><V3StatusMark status="waiting" /> Subscription canceled.</p>
                <p><V3StatusMark status="waiting" /> Refund settled.</p>
              </div>
            </div>
            <div className="method-evidence">
              <h3>Execution evidence</h3>
              <div className="method-chain">
                {stations.map((station) => {
                  const trace = 'trace' in station ? station.trace : undefined
                  return (
                    <figure key={station.name} className="method-station">
                      <img src={station.src} alt="" width={station.width} height={station.height} />
                      <figcaption id={trace ? traceId(trace) : undefined}>
                        <span className="visually-hidden">{station.name}. </span>
                        {trace ? <TraceMark trace={trace} /> : <i className="method-mark is-yes" aria-hidden="true" />}
                        {station.status}
                      </figcaption>
                    </figure>
                  )
                })}
              </div>
            </div>
            <div className="method-divergence">
              <h3>Observed divergence</h3>
              <div className="method-observed">
                <img src="/art/method/subscription-active.png" alt="" width={272} height={209} />
                <dl>
                  <div>
                    <dt><TraceMark trace="subscription" />Subscription</dt>
                    <dd className="is-active" aria-describedby={traceId('subscription')}>Still active.</dd>
                  </div>
                  <div>
                    <dt>Next charge</dt>
                    <dd>Still scheduled.</dd>
                  </div>
                  <div>
                    <dt><TraceMark trace="refund" />Refund</dt>
                    <dd aria-describedby={traceId('refund')}>Pending settlement.</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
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
          margin: 0;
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
          position: relative;
          border: 1px solid color-mix(in srgb, hsl(40 24% 96%) 18%, transparent);
          border-radius: 18px;
          background: hsl(207 52% 10%);
          padding: 22px 18px 16px;
        }
        .method-routes {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          stroke: hsl(214 90% 78%);
          stroke-width: 1.5;
          stroke-dasharray: 5 4;
          fill: none;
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
        .method-station figcaption {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0 0 6px;
          font-size: 15px;
          line-height: 1.35;
        }
        .method-mark {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          flex: none;
          position: relative;
        }
        .method-requirement .v3-status-mark { flex: none; color: inherit; }
        .method-trace {
          position: relative;
          z-index: 1;
          flex: none;
          color: hsl(214 90% 78%);
          background: hsl(207 52% 10%);
        }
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
        .method-observed {
          display: grid;
          grid-template-columns: minmax(140px, 220px) minmax(0, 1fr);
          gap: 18px;
          align-items: center;
        }
        .method-observed dl { margin: 0; display: grid; gap: 12px; }
        .method-observed div { display: grid; grid-template-columns: 9em minmax(0, 1fr); gap: 10px; align-items: baseline; }
        .method-observed dt { position: relative; margin: 0; padding-left: 44px; color: hsl(40 14% 78%); font-size: 15px; }
        .method-observed dt .method-trace { position: absolute; left: 0; top: 50%; transform: translateY(-50%); }
        .method-observed dd { margin: 0; font-size: 18px; font-weight: 650; }
        .method-observed dd.is-active {
          font-family: var(--font-display);
          font-size: clamp(32px, 3vw, 44px);
          font-weight: 650;
          letter-spacing: -0.03em;
          line-height: 1.05;
          color: hsl(24 92% 62%);
        }
        @media (min-width: 1000px) {
          .method-board { grid-template-columns: minmax(260px, 0.78fr) minmax(0, 1.35fr); gap: 28px; align-items: start; }
        }
        @media (max-width: 760px) {
          .method-chain { grid-template-columns: 1fr; }
          .method-station {
            display: grid;
            grid-template-columns: 80px minmax(0, 1fr);
            align-items: center;
            gap: 12px;
          }
          .method-station:not(:last-child)::after {
            top: auto;
            right: auto;
            bottom: -7px;
            left: 36px;
            transform: rotate(135deg);
          }
          .method-requirement, .method-observed { grid-template-columns: 1fr; }
          .method-requirement img, .method-observed img { max-width: 200px; }
          .method-observed div { grid-template-columns: 1fr; gap: 2px; }
          .method-observed dd { padding-left: 44px; }
        }
      `}</style>
    </section>
  )
}
