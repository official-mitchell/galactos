/* 2026-12-20: Proof stages use line drawings, and the stage names read as headers.
   2026-12-17: MAX-1595 reduces artwork, emphasizes the approved phrases, and puts neutral verification status below it.
   2026-12-17: The verification warning is only the Not verified label.
   The requirements use should, and the closing sentence italicizes one phrase.
   2026-12-17: The closing sentence sits under both cards, larger and bolder.
   Both verification rows say they are not verified, with an amber warning.
   The six illustrations keep a little more vertical room.
   2026-12-17: Proof is the illustrated Revenue and Knowledge composition.
   Each stage uses its own supplied image. The sentences stay the existing cases.
   2026-12-17: Proof type is back at page scale. The one-shot row sequence stays.
   2026-12-17: MAX-1021. No eyebrow, a larger heading, and cards that fill their space.
   Corner numbers and the revenue footnote are gone. Each card reveals, then its three rows.
   2026-12-16: MAX-1573. From 1280px up, vertical padding is 88px so the section gap stays within --space-section + 48px.
   2026-12-07: mark glyph uses var(--on-accent) so lint:tokens passes.
   2026-11-05: legend row under the plates removed.
   2026-11-05: MAX-1021 visual target is galactos-mock-show-proof.png.
   Cards show a domain subtitle, a status rail, and a tinted Actual row.
   2026-11-05: MAX-1021 §6.2. Plates share REPORTED / ACTUAL / VERIFIED.
   Support carries E9, Revenue carries E7, Knowledge renders no Evidence.
   ?motion=final settles every row. s5_view fires once.
   2026-11-04: MAX-1011 carries the Cross-domain reader question and seam from sections.ts.
   2026-11-03: MAX-998 raised font sizes under 12px to 12px.
    2026-11-03: decomposed from the Figma Make landing export into the root app (MAX-993). */
import { useEffect, useRef } from 'react'
import { trackSectionView } from '../../analytics/track'
import { storySectionProps } from '../../content/sections'
import { ProofIcon, type ProofIconName } from './ProofIcon'

const PLATES = [
  {
    id: 'revenue',
    domain: 'Revenue',
    subtitle: 'Lead routing and follow-up',
    stages: [
      {
        label: 'Reported',
        text: 'Lead qualified and routed.',
        icon: 'revenue-reported',
        alt: 'A CRM lead marked qualified and routed.',
      },
      {
        label: 'Actual',
        text: 'The lead was classified correctly, but ownership failed to propagate or no follow-up was created.',
        icon: 'revenue-actual',
        alt: 'The same CRM lead with no owner, and a follow-up that was not created.',
      },
      {
        label: 'Verification requirement',
        text: 'The correct owner should receive the lead, and the downstream action should be in the CRM.',
        icon: 'revenue-verified',
        alt: 'A lead owner card and a required follow-up card.',
      },
    ],
  },
  {
    id: 'knowledge',
    domain: 'Knowledge',
    subtitle: 'Answer generation and citation',
    stages: [
      {
        label: 'Reported',
        text: 'The model generated an answer using the knowledge base.',
        icon: 'knowledge-reported',
        alt: 'An answer card with a green status dot.',
      },
      {
        label: 'Actual',
        text: 'The response relied on obsolete, conflicting, or unauthorized source material.',
        icon: 'knowledge-actual',
        alt: 'An answer beside source versions, with version 2.0 marked obsolete.',
      },
      {
        label: 'Verification requirement',
        text: 'The answers should use the correct authoritative source set, version, and permissions.',
        icon: 'knowledge-verified',
        alt: 'Authoritative source versions beside authorized and permitted access.',
      },
    ],
  },
] as const

export function CrossDomain({ omitRefund = false }: { omitRefund?: boolean } = {}) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    trackSectionView('s5_view')
  }, [])

  return (
    <section
      ref={sectionRef}
      id="section-proof"
      {...storySectionProps('section-proof')}
      data-plates="complete"
      data-omit-refund={omitRefund ? 'true' : 'false'}
    >
      <div className="container-editorial">
        <h2 className="s5-headline">
          This problem appears anywhere AI <em>crosses systems.</em>
        </h2>
        <div className="s5-grid s5-grid--pair">
          {PLATES.map((plate) => (
            <article key={plate.id} data-plate={plate.id} className="s5-card">
              <header>
                <h3>{plate.domain}</h3>
                <p>{plate.subtitle}</p>
              </header>
              {plate.stages.map((stage) => {
                const missing = stage.label === 'Verification requirement'
                const emphasis = stage.label === 'Actual'
                  ? plate.id === 'revenue' ? 'no follow-up was created' : 'obsolete, conflicting, or unauthorized'
                  : ''
                const at = emphasis ? stage.text.indexOf(emphasis) : -1
                return (
                  <div key={stage.label} className={stage.label === 'Actual' ? 's5-stage is-actual' : missing ? 's5-stage is-missing' : 's5-stage'} data-row={stage.label}>
                    <div className="s5-art">
                      <ProofIcon name={stage.icon as ProofIconName} label={stage.alt} />
                      {missing ? (
                        <p className="s5-warn">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 4.2 21 20H3L12 4.2Z" />
                            <path d="M12 9.2v5.2" />
                            <path d="M12 17.2h.01" />
                          </svg>
                          Not verified
                        </p>
                      ) : null}
                    </div>
                    <div>
                      <p className="s5-label">{stage.label}</p>
                      <p className="s5-line">{at === -1 ? stage.text : <>{stage.text.slice(0, at)}<strong>{emphasis}</strong>{stage.text.slice(at + emphasis.length)}</>}</p>
                    </div>
                  </div>
                )
              })}
            </article>
          ))}
        </div>
        <p className="s5-lede">
          Work can look complete in one system, while the <em>real business outcome</em> tells a different story.
        </p>
      </div>
      <style>{`
        #section-proof { padding: 88px 0; background: var(--surface-base); }
        .s5-headline {
          margin: 0 auto 28px;
          max-width: 16em;
          text-align: center;
          color: var(--text-primary);
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(40px, 4vw, 56px);
          line-height: 1.08;
          letter-spacing: -0.02em;
        }
        .s5-headline em, .s5-lede em { font-style: italic; font-weight: 400; color: var(--text-secondary); }
        .s5-lede {
          margin: 36px auto 0;
          max-width: 18em;
          text-align: center;
          font-family: var(--font-display);
          font-weight: 650;
          font-size: clamp(26px, 2.3vw, 34px);
          line-height: 1.25;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .s5-grid { display: grid; gap: 20px; }
        .s5-card {
          min-width: 0;
          padding: 22px 18px 12px;
          border: 1px solid var(--border-default);
          border-radius: 18px;
          background: var(--surface-raised);
        }
        .s5-card h3 {
          margin: 0;
          font-family: var(--font-display);
          font-size: 32px;
          font-weight: 650;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .s5-card header p { margin: 4px 0 12px; font-size: 16px; color: var(--text-secondary); }
        .s5-stage {
          display: grid;
          grid-template-columns: minmax(0, 34%) minmax(0, 1fr);
          gap: 12px;
          align-items: center;
          margin: 0 0 8px;
          padding: 10px 8px;
          border-radius: 14px;
        }
        .s5-warn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin: 6px 0 0;
          padding: 3px 8px;
          border-radius: 8px;
          background: var(--surface-base);
          font-size: 13px;
          font-weight: 700;
          color: var(--text-secondary);
        }
        .s5-warn svg { width: 18px; height: 18px; flex: 0 0 auto; }
        .s5-warn path {
          fill: none;
          stroke: currentColor;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .s5-stage.is-actual { background: var(--tint-divergence); }
        .s5-art { display: grid; justify-items: center; min-width: 0; }
        .s5-icon { width: 100%; max-height: 100px; height: auto; display: block; color: var(--text-primary); }
        .s5-icon-gap { stroke: var(--accent-divergence); }
        .s5-icon-ok { stroke: var(--accent-success); }
        .s5-label {
          margin: 0 0 8px;
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 650;
          letter-spacing: -0.02em;
          line-height: 1.15;
          color: var(--text-primary);
        }
        .s5-stage.is-actual .s5-label { color: var(--text-primary); }
        @media (prefers-reduced-motion: no-preference) {
          html.js:not([data-motion='reduced']):not([data-motion='final']) .s5-icon :is(path, rect, circle) {
            stroke-dasharray: 1;
            stroke-dashoffset: 1;
            animation: s5-draw 720ms cubic-bezier(0.16, 1, 0.3, 1) both;
          }
        }
        @keyframes s5-draw {
          from { stroke-dashoffset: 1; }
          to { stroke-dashoffset: 0; }
        }
        .s5-line { margin: 0; font-size: 16px; line-height: 1.4; color: var(--text-primary); }
        @media (min-width: 1100px) {
          .s5-grid--pair { grid-template-columns: 1fr 1fr; align-items: start; }
        }
        @media (max-width: 700px) {
          .s5-stage { grid-template-columns: 1fr; }
          .s5-card h3 { font-size: 28px; }
        }
      `}</style>
    </section>
  )
}
