/* 2026-12-18: Narrow screens keep the cancel outcome only, centered, without the charge line.
   The subscription label is plain text: User Subscription.
   2026-12-18: Use dark ink on the orange Subscription badge.
   2026-12-17: MAX-1587 widens the headline and aligns the workflow marks and copy.
   2026-12-17: The divider and Business Outcomes heading arrive with the left heading.
   Refund, Subscription, and Support appear with their own calls, connectors included.
   The workflow blocks sit toward the divider. Text inside each row stays left-aligned.
   2026-12-17: The board fades once, then the five workflow rows reveal in order.
   Neutral gutter lines join Refund Call, Cancel Call, and Help Desk to their own outcomes.
   A dotted divider and a Business Outcomes heading sit between the columns.
   Narrow screens keep the same pairs as labels when the lines do not fit.
   2026-12-17: The cancel-and-refund case follows the illustrated mock.
   Workflow steps stay on the left. The business outcome is the right-hand column.
   Illustrations are the supplied PNGs, not a screenshot of the mock.
   2026-12-17: Workflow execution track and a separate business-outcome band.
   Refund and cancel stay acknowledged, not completed. No table, no replay.
   2026-12-16: Numeral first, icon beside the header, short action then observed outcome.
   The illustrative eyebrow is gone. Divergence lines share the hero tint.
   2026-12-16: MAX-1570 review. Each refund step names the actor and the result. */
import { useEffect, useRef } from 'react'
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'
import { prefersReducedMotion } from '../../motion/reduced'
import { SeamAnchor } from '../shell/SeamAnchor'

const text = homeCopy.case

const STEPS = [
  {
    id: 'request-read',
    title: 'Request Read',
    caption: 'Customer intent understood.',
    src: '/art/case/request-read.png',
    alt: 'An envelope with a letter, for the request that was read.',
    settled: true,
    width: 143,
    height: 149,
  },
  {
    id: 'policy-check',
    title: 'Policy Check',
    caption: 'Refund eligibility confirmed.',
    src: '/art/case/policy-check.png',
    alt: 'A policy book with a balance scale.',
    settled: true,
    width: 126,
    height: 149,
  },
  {
    id: 'refund-call',
    title: 'Refund Call',
    caption: 'API returned 200.',
    src: '/art/case/refund-call.png',
    alt: 'A server stack labeled API, for the refund call.',
    settled: false,
    width: 167,
    height: 132,
  },
  {
    id: 'cancel-call',
    title: 'Cancel Call',
    caption: 'Cancellation job accepted.',
    src: '/art/case/cancel-call.png',
    alt: 'A calendar, for the cancellation job.',
    settled: false,
    width: 142,
    height: 138,
  },
  {
    id: 'help-desk',
    title: 'Help Desk',
    caption: 'Support ticket closed.',
    src: '/art/case/help-desk.png',
    alt: 'A support ticket with a headset.',
    settled: true,
    width: 187,
    height: 122,
  },
] as const

const LINKS = [
  { from: 'refund-call', to: 'refund', label: 'From Refund Call', lane: 0.22 },
  { from: 'cancel-call', to: 'subscription', label: 'From Cancel Call', lane: 0.62 },
  { from: 'help-desk', to: 'support', label: 'From Help Desk', lane: 0.84 },
] as const

function rowInView(row: HTMLElement) {
  const rect = row.getBoundingClientRect()
  const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0)
  return visible > rect.height * 0.55
}

export function CaseSection() {
  const boardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const board = boardRef.current
    if (!board) return
    const gutter = board.querySelector<SVGSVGElement>('.refund-links')
    const rows = [...board.querySelectorAll<HTMLElement>('ol li')]
    let started = false
    const pending = new Set(rows)

    const draw = () => {
      if (!gutter) return
      const wide = window.innerWidth >= 1000
      if (!wide) {
        board.classList.remove('is-linked')
        gutter.replaceChildren()
        return
      }
      const host = gutter.parentElement
      if (!host) return
      const bounds = host.getBoundingClientRect()
      if (bounds.width < 8 || bounds.height < 8) return
      gutter.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`)
      gutter.replaceChildren()
      for (const link of LINKS) {
        const source = board.querySelector<HTMLElement>(`[data-step="${link.from}"]`)
        const target = board.querySelector<HTMLElement>(`[data-outcome="${link.to}"]`)
        if (!source || !target) continue
        const from = source.getBoundingClientRect()
        const to = target.getBoundingClientRect()
        const y1 = from.top + from.height / 2 - bounds.top
        const y2 = to.top + to.height / 2 - bounds.top
        const lane = bounds.width * link.lane
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        path.setAttribute('d', `M 0 ${y1} H ${lane} V ${y2} H ${bounds.width}`)
        path.setAttribute('fill', 'none')
        path.setAttribute('data-link', link.to)
        gutter.appendChild(path)
      }
      board.classList.add('is-linked')
      syncPaths()
    }

    const syncPaths = () => {
      if (!gutter) return
      for (const link of LINKS) {
        const path = gutter.querySelector<SVGPathElement>(`[data-link="${link.to}"]`)
        const outcome = board.querySelector<HTMLElement>(`[data-outcome="${link.to}"]`)
        if (!path || !outcome?.classList.contains('is-sequenced')) continue
        path.classList.add('is-sequenced')
        path.style.animationDelay = outcome.style.animationDelay
      }
    }

    const armOutcome = (stepId: string, delay: number, requireView: boolean) => {
      const link = LINKS.find((item) => item.from === stepId)
      if (!link) return
      const outcome = board.querySelector<HTMLElement>(`[data-outcome="${link.to}"]`)
      if (!outcome || outcome.classList.contains('is-sequenced')) return
      if (requireView && !rowInView(outcome)) return
      outcome.style.animationDelay = `${delay}ms`
      outcome.classList.add('is-sequenced')
      syncPaths()
    }

    const arm = (row: HTMLElement, delay: number, requireView: boolean) => {
      if (!pending.has(row)) return
      pending.delete(row)
      const inner = row.querySelector<HTMLElement>('.refund-row')
      if (inner) inner.style.animationDelay = `${delay}ms`
      row.classList.add('is-sequenced')
      if (row.dataset.step) armOutcome(row.dataset.step, delay, requireView)
    }

    const open = () => {
      if (started) return
      const wide = window.innerWidth >= 1000
      const fits = rows.every(rowInView)
      const tallerThanView = board.offsetHeight > window.innerHeight * 0.92
      if (wide && !fits && !tallerThanView) return
      started = true
      window.removeEventListener('scroll', open)
      if (fits) board.classList.add('is-entered')
      board.classList.add('is-playing')
      const opening = fits ? rows : rows.filter(rowInView)
      opening.forEach((row, index) => arm(row, (fits ? 720 : 40) + index * 640, !fits))
      draw()
    }

    const onLater = (entries: IntersectionObserverEntry[]) => {
      if (!started) return
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const row = entry.target as HTMLElement
        const index = rows.indexOf(row)
        const earlierWaiting = rows.slice(0, index).some((item) => pending.has(item) && rowInView(item))
        if (earlierWaiting || !rowInView(row)) continue
        arm(row, 40, true)
      }
    }

    draw()
    const resize = new ResizeObserver(() => draw())
    resize.observe(board)
    const reduced = prefersReducedMotion()
    const boardWatch = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) open()
    }, { threshold: [0.2, 0.45, 0.7] })
    const rowWatch = new IntersectionObserver(onLater, { threshold: 0.4 })
    if (!reduced) {
      boardWatch.observe(board)
      rows.forEach((row) => rowWatch.observe(row))
      window.addEventListener('scroll', open, { passive: true })
    }

    return () => {
      resize.disconnect()
      boardWatch.disconnect()
      rowWatch.disconnect()
      window.removeEventListener('scroll', open)
    }
  }, [])

  return (
    <section
      id="section-case"
      className="seam-host"
      {...storySectionProps('section-case')}
    >
      <div className="container-editorial refund-wrap">
        <h2>{text.headline}</h2>
        <p className="visually-hidden">{text.caption}</p>
        <div className="refund-board" ref={boardRef}>
          <div className="refund-flow">
            <h3>Workflow Execution</h3>
            <ol>
              {STEPS.map((step) => (
                <li key={step.id} data-step={step.id}>
                  <div className="refund-row">
                    <img src={step.src} alt={step.alt} width={step.width} height={step.height} />
                    <span className={step.settled ? 'refund-mark is-done' : 'refund-mark'} aria-hidden="true" />
                    <span className="visually-hidden">{step.settled ? 'Confirmed. ' : 'Not settled. '}</span>
                    <span className="refund-copy">
                      <strong>{step.title}</strong>
                      <span>{step.caption}</span>
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="refund-gutter" aria-hidden="true">
            <svg className="refund-links" />
          </div>
          <div className="refund-outcomes">
            <h3>Business Outcomes</h3>
            <article data-outcome="refund">
              <p className="refund-from">{LINKS[0].label}</p>
              <img src="/art/case/refund.png" alt="A stack of coins, for the refund." width={161} height={134} />
              <div>
                <strong>Refund</strong>
                <span>Pending settlement.</span>
              </div>
            </article>
            <article className="is-open" data-outcome="subscription">
              <p className="refund-from">{LINKS[1].label}</p>
              <img src="/art/case/subscription.png" alt="A browser window, for the subscription record." width={197} height={189} />
              <div>
                <strong className="refund-record">User Subscription</strong>
                <p>Still active.</p>
              </div>
            </article>
            <article data-outcome="support">
              <p className="refund-from">{LINKS[2].label}</p>
              <img src="/art/case/support.png" alt="A support headset." width={132} height={125} />
              <div>
                <strong>Support system</strong>
                <span><i className="refund-mark is-done" aria-hidden="true" /> Ticket closed.</span>
              </div>
            </article>
          </div>
        </div>
      </div>
      <SeamAnchor id="hero-s2" end role="node" />
      <style>{`
        #section-case { padding: 88px 0; position: relative; }
        .refund-wrap h2 {
          max-width: 20em;
          margin: 0 0 28px;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(40px, 4vw, 56px);
          line-height: 1.08;
          letter-spacing: -0.02em;
          color: var(--text-primary);
          text-wrap: balance;
        }
        .refund-board {
          display: grid;
          gap: 20px;
          padding: 28px 24px;
          border-radius: 20px;
          background: color-mix(in srgb, var(--surface-raised) 72%, var(--surface-base));
        }
        .refund-board h3 {
          margin: 0 0 18px;
          font-family: var(--font-display);
          font-size: 28px;
          font-weight: 650;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .refund-board ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 18px; }
        .refund-row {
          display: grid;
          grid-template-columns: 84px 28px minmax(0, 1fr);
          gap: 14px;
          align-items: center;
        }
        .refund-row img { grid-column: 1; grid-row: 1; }
        .refund-row .refund-mark { grid-column: 2; grid-row: 1; }
        .refund-row .refund-copy { grid-column: 3; grid-row: 1; }
        .refund-board img { width: 84px; height: 72px; object-fit: contain; }
        .refund-mark {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          border: 2px solid var(--text-muted);
          background: var(--surface-base);
          position: relative;
          justify-self: center;
        }
        .refund-board li { position: relative; }
        .refund-board li:not(:last-child) .refund-mark::before {
          content: "";
          position: absolute;
          left: 50%;
          translate: -50% 0;
          top: 20px;
          width: 2px;
          height: 46px;
          background: var(--border-strong);
        }
        .refund-mark.is-done { border-color: transparent; background: var(--accent-success); }
        .refund-mark.is-done::after {
          content: "";
          position: absolute;
          left: calc(50% - 4px);
          top: calc(50% - 3px);
          width: 8px;
          height: 4px;
          border-left: 2px solid var(--on-accent);
          border-bottom: 2px solid var(--on-accent);
          transform: rotate(-45deg);
        }
        .refund-copy { display: grid; gap: 2px; }
        .refund-copy strong, .refund-outcomes strong {
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 650;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .refund-copy span, .refund-outcomes article span { font-size: 16px; line-height: 1.35; color: var(--text-secondary); }
        .refund-outcomes { display: grid; gap: 14px; align-content: start; }
        .refund-outcomes article {
          position: relative;
          display: grid;
          grid-template-columns: 96px minmax(0, 1fr);
          gap: 16px;
          align-items: center;
          padding: 16px 18px;
          border-radius: 16px;
          background: var(--surface-base);
        }
        .refund-from {
          grid-column: 1 / -1;
          margin: 0;
          font-size: 14px;
          font-weight: 700;
          line-height: 1.3;
          color: var(--text-secondary);
        }
        .refund-board.is-linked .refund-from {
          position: absolute;
          width: 1px;
          height: 1px;
          margin: -1px;
          padding: 0;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
        .refund-gutter { border-top: 2px dotted var(--border-strong); }
        .refund-links { display: none; }
        .refund-outcomes img { width: 96px; height: 84px; }
        .refund-outcomes article div { display: grid; gap: 4px; }
        .refund-outcomes article.is-open {
          background: var(--tint-divergence);
          align-items: center;
        }
        .refund-record {
          justify-self: start;
          color: var(--text-primary);
          font-size: 16px;
          font-weight: 700;
        }
        .refund-outcomes .is-open p:not(.refund-from) {
          margin: 0;
          font-family: var(--font-display);
          font-size: clamp(32px, 3vw, 44px);
          font-weight: 650;
          letter-spacing: -0.03em;
          line-height: 1.05;
          color: color-mix(in srgb, var(--accent-divergence) 78%, var(--text-primary));
        }
        .refund-outcomes article span .refund-mark { display: inline-block; width: 18px; height: 18px; margin-right: 6px; vertical-align: -3px; }
        .refund-outcomes article span .refund-mark::before { display: none; }
        @media (min-width: 1000px) {
          .refund-board {
            grid-template-columns: minmax(0, 1.08fr) 88px minmax(260px, 0.92fr);
            column-gap: 0;
            row-gap: 0;
            padding: 32px;
          }
          .refund-gutter {
            position: relative;
            border-top: 0;
          }
          .refund-gutter::before {
            content: "";
            position: absolute;
            top: 0;
            bottom: 0;
            left: 50%;
            border-left: 2px dotted var(--border-strong);
          }
          .refund-links {
            display: block;
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            overflow: visible;
          }
          .refund-links path {
            stroke: var(--border-strong);
            stroke-width: 1.5;
            fill: none;
            stroke-linecap: round;
            stroke-linejoin: round;
          }
          .refund-flow ol { grid-template-columns: minmax(0, 440px); justify-content: end; }
          .refund-row { padding-right: 18px; }
        }
        @media (max-width: 700px) {
          .refund-row { grid-template-columns: 64px 24px minmax(0, 1fr); gap: 10px; }
          .refund-board img, .refund-outcomes img { width: 64px; height: 56px; }
          .refund-outcomes article:not([data-outcome='subscription']) { display: none; }
          .refund-outcomes .refund-from { display: none; }
          .refund-outcomes article.is-open {
            grid-template-columns: 1fr;
            justify-items: center;
            text-align: center;
          }
          .refund-outcomes article.is-open div { justify-items: center; text-align: center; }
          .refund-record { justify-self: center; }
          .refund-copy strong { font-size: 18px; }
        }
        @media (prefers-reduced-motion: no-preference) {
          html:not([data-motion='reduced']):not([data-motion='final']) .refund-board.is-entered {
            animation: refund-board-in var(--v3-entry-duration, 460ms) var(--v3-ease, cubic-bezier(0.16, 1, 0.3, 1)) both;
          }
          html:not([data-motion='reduced']):not([data-motion='final']) .refund-board ol li.is-sequenced .refund-row {
            animation: refund-row-in var(--v3-entry-duration, 460ms) var(--v3-ease, cubic-bezier(0.16, 1, 0.3, 1)) both;
          }
          html:not([data-motion='reduced']):not([data-motion='final']) .refund-board.is-playing article.is-sequenced,
          html:not([data-motion='reduced']):not([data-motion='final']) .refund-board.is-playing .refund-links path.is-sequenced {
            animation: refund-pair-in var(--v3-entry-duration, 460ms) var(--v3-ease, cubic-bezier(0.16, 1, 0.3, 1)) both;
          }
        }
        @media (max-width: 999px) {
          .refund-board.is-entered { animation: none; }
        }
        @keyframes refund-board-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes refund-row-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: none; }
        }
        @keyframes refund-pair-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  )
}
