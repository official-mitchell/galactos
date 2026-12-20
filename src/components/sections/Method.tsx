/* 2026-12-20: Method steps are numbered pills, and the phone reading names each station.
   2026-12-18: Larger trace marks and a dashed route from each execution step to its divergence.
   2026-12-17: Static steps and evidence panel, with paired divergence traces and waiting marks.
   2026-12-17: MAX-1548 midnight exhibit. Seven station images, HTML for the outcome words.
   The execution-chain PNG is not rendered, because it repeats those stations and their labels.
   2026-12-09: MAX-1542 text comes from homeCopy.method.
   2026-12-09: v2 section 6. Six steps visible at rest. One citation, the τ-bench note.
   2026-11-05: MAX-1025 replay control, s9_view, method_replay. */
import { useEffect, useRef, useState } from 'react'
import { V3StatusMark } from '../V3LineIcon'
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'
import { prefersReducedMotion } from '../../motion/reduced'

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
        const x2 = narrow
          ? (end.left + end.right) / 2 - box.left
          : end.left - box.left
        const y2 = (end.top + end.bottom) / 2 - box.top
        const lane = narrow
          ? Math.min(x1, x2) - (trace === 'subscription' ? 10 : 18)
          : end.left - box.left - (trace === 'subscription' ? 14 : 24)
        const aligned = narrow && Math.abs(x1 - x2) < 3
        route.setAttribute('d', aligned
          ? `M ${x1} ${y1} V ${y2} H ${x2}`
          : narrow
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
  const railRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  const [cursorY, setCursorY] = useState(18)
  const [live, setLive] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion()) return
    setLive(true)
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % text.steps.length)
    }, 1800)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const place = () => {
      const rail = railRef.current
      const item = listRef.current?.children[active] as HTMLElement | undefined
      if (!rail || !item) return
      const railBox = rail.getBoundingClientRect()
      const itemBox = item.getBoundingClientRect()
      setCursorY(itemBox.top - railBox.top + itemBox.height / 2)
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [active, live])

  return (
    <section id="section-method" className="method-exhibit" {...storySectionProps('section-method')}>
      <div className="container-editorial">
        <h2>{text.headline}</h2>
        <div className="method-board">
          <div className="method-rail" ref={railRef}>
            <span
              className={live ? 'method-cursor is-live' : 'method-cursor'}
              aria-hidden="true"
              style={{ transform: `translateY(${cursorY}px)` }}
            >
              <svg viewBox="0 0 16 16" width="14" height="14">
                <path d="M3 2.2 13 8 3 13.8Z" />
              </svg>
            </span>
            <ol ref={listRef} className={live ? 'is-live' : undefined}>
              {text.steps.map(([title, body], index) => (
                <li key={title} className={live && index === active ? 'is-active' : undefined}>
                  <span className="method-num">{index + 1}</span>
                  <span className="method-step">
                    <strong>{title}</strong>
                    <span>{body}</span>
                  </span>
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
                <div className="method-waits">
                  <p><V3StatusMark status="waiting" /> Subscription canceled.</p>
                  <p><V3StatusMark status="waiting" /> Refund settled.</p>
                </div>
              </div>
            </div>
            <div className="method-evidence">
              <h3>Execution Evidence</h3>
              <div className="method-chain">
                {stations.map((station) => {
                  const trace = 'trace' in station ? station.trace : undefined
                  return (
                    <figure key={station.name} className={trace ? 'method-station has-trace' : 'method-station'}>
                      {trace ? <TraceMark trace={trace} /> : <i className="method-mark is-yes" aria-hidden="true" />}
                      <img src={station.src} alt="" width={station.width} height={station.height} />
                      <figcaption id={trace ? traceId(trace) : undefined}>
                        <strong>{station.name}</strong>
                        <span className="method-status">{station.status}</span>
                      </figcaption>
                    </figure>
                  )
                })}
              </div>
            </div>
            <div className="method-divergence">
              <h3>Observed Divergence</h3>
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
        .method-rail { position: relative; padding-left: 22px; }
        .method-cursor {
          display: none;
          position: absolute;
          left: 0;
          top: 0;
          width: 14px;
          height: 14px;
          margin-top: -7px;
          color: hsl(214 90% 78%);
          pointer-events: none;
        }
        .method-cursor.is-live { display: block; }
        .method-cursor svg { display: block; fill: currentColor; }
        .method-rail ol {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          gap: 10px;
        }
        .method-rail li {
          display: grid;
          grid-template-columns: 32px minmax(0, 1fr);
          gap: 10px;
          align-items: center;
        }
        .method-num {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid hsl(214 40% 62%);
          background: hsl(207 40% 16%);
          color: hsl(40 24% 96%);
          display: grid;
          place-items: center;
          font-size: 14px;
          font-weight: 700;
          line-height: 1;
        }
        .method-step {
          display: grid;
          gap: 2px;
          padding: 10px 14px;
          border: 1px solid hsl(214 28% 32%);
          border-radius: 12px;
          background: hsl(207 42% 13%);
        }
        .method-rail strong {
          font-size: 16px;
          font-weight: 700;
          color: hsl(40 24% 96%);
        }
        .method-step > span {
          font-size: 14px;
          line-height: 1.4;
          color: hsl(40 14% 78%);
        }
        .method-rail ol.is-live li:not(.is-active) .method-num,
        .method-rail ol.is-live li:not(.is-active) .method-step {
          border-color: hsl(214 18% 28%);
          background: hsl(207 36% 11%);
        }
        .method-rail ol.is-live li:not(.is-active) strong,
        .method-rail ol.is-live li:not(.is-active) .method-step > span,
        .method-rail ol.is-live li:not(.is-active) .method-num {
          color: hsl(214 12% 62%);
        }
        .method-rail ol.is-live li.is-active .method-step {
          border-color: hsl(214 70% 68%);
          background: hsl(207 46% 16%);
          transform: scale(1.035);
          transform-origin: left center;
        }
        .method-rail ol.is-live li.is-active .method-num {
          border-color: hsl(214 80% 74%);
          background: hsl(214 42% 28%);
        }
        @media (prefers-reduced-motion: no-preference) {
          html:not([data-motion='reduced']):not([data-motion='final']) .method-cursor.is-live {
            transition: transform 520ms ease-in-out;
          }
          html:not([data-motion='reduced']):not([data-motion='final']) .method-rail ol.is-live .method-step,
          html:not([data-motion='reduced']):not([data-motion='final']) .method-rail ol.is-live .method-num {
            transition: transform 520ms ease-in-out, background-color 520ms ease-in-out, border-color 520ms ease-in-out, color 520ms ease-in-out;
          }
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
        .method-station {
          margin: 0;
          min-width: 0;
          position: relative;
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          grid-template-areas:
            "image image"
            "mark status";
          align-items: start;
          column-gap: 8px;
          row-gap: 6px;
        }
        .method-station img { grid-area: image; width: 100%; }
        .method-station figcaption { display: contents; }
        .method-station strong { display: none; }
        .method-station .method-mark,
        .method-station .method-trace { grid-area: mark; margin-top: 1px; }
        .method-station .method-status {
          grid-area: status;
          color: hsl(40 14% 82%);
          font-size: 13px;
          line-height: 1.35;
        }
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
          display: grid;
          align-items: flex-start;
          gap: 4px;
          color: hsl(40 14% 82%);
          font-size: 13px;
        }
        .method-station figcaption strong { display: none; }
        .method-station figcaption > span {
          display: flex;
          align-items: center;
          gap: 8px;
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
          .method-visual h3 { text-align: center; }
          .method-requirement {
            grid-template-columns: 1fr;
            justify-items: center;
            text-align: center;
          }
          .method-requirement img { max-width: 168px; margin-inline: auto; }
          .method-requirement > div { display: grid; justify-items: center; }
          .method-waits { display: grid; justify-items: start; }
          .method-requirement p { justify-content: flex-start; }
          .method-chain {
            grid-template-columns: 1fr;
            gap: 0;
          }
          .method-station {
            grid-template-areas: none;
            grid-template-columns: 28px 64px minmax(0, 1fr);
            grid-template-rows: auto auto;
            align-items: center;
            column-gap: 10px;
            row-gap: 2px;
            padding: 10px 12px 10px 8px;
            border: 1px solid hsl(214 28% 32%);
            border-radius: 12px;
            background: hsl(207 42% 13%);
          }
          .method-station .method-mark,
          .method-station .method-trace {
            grid-area: auto;
            grid-column: 1;
            grid-row: 1 / span 2;
            justify-self: center;
            margin-top: 0;
          }
          .method-station img {
            grid-area: auto;
            grid-column: 2;
            grid-row: 1 / span 2;
          }
          .method-station strong { grid-column: 3; grid-row: 1; }
          .method-station .method-status { grid-area: auto; grid-column: 3; grid-row: 2; }
          .method-station + .method-station { margin-top: 18px; }
          .method-station figcaption strong {
            display: block;
            color: hsl(40 24% 96%);
            font-size: 16px;
            font-weight: 700;
          }
          .method-station:not(:last-child)::after {
            top: auto;
            right: auto;
            bottom: -14px;
            left: 50%;
            width: 8px;
            height: 8px;
            transform: translateX(-50%) rotate(135deg);
          }
          .method-observed {
            grid-template-columns: 1fr;
            justify-items: center;
            padding: 14px 12px 12px 8px;
            border: 1px solid hsl(214 28% 32%);
            border-radius: 12px;
          }
          .method-observed img { max-width: 168px; }
          .method-observed dl { width: 100%; }
          .method-observed div { grid-template-columns: 28px minmax(0, 1fr); gap: 2px 10px; }
          .method-observed dt { grid-column: 2; padding-left: 0; }
          .method-observed dt .method-trace {
            position: absolute;
            left: -42px;
            top: 50%;
            transform: translateY(-50%);
          }
          .method-observed dd { grid-column: 2; padding-left: 0; }
        }
      `}</style>
    </section>
  )
}
