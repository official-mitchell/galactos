/* 2026-12-16: MAX-1575. Diagram title, two-row local evidence, three keyboard workflows.
   Section heading and close line are centered. The long caption and the component-success paragraph are gone.
   2026-12-16: MAX-1573 drops the s3-s4 seam. This section is Local vs terminal success.
   Desktop padding matches the 88px sections so the gap stays within --space-section + 48px.
   2026-12-07: checkmark strokes use var(--on-accent) so lint:tokens passes.
   2026-11-05: Enlarged the local-success diagram: cards, icons, dashed joins, and the obligation circle.
   2026-11-05: Rebuilt the diagram to match galactos-mock-section-3-local-success:
   seven local steps, all OK, dashed gaps, and an unresolved business obligation.
   2026-11-04: MAX-1014 starts the S3→S4 closing line on the shared seam x.
   2026-11-04: MAX-1011 carries the Mechanism reader question and seam from sections.ts.
   2026-11-03: MAX-998 raised font sizes under 12px to 12px.
   2026-11-03: decomposed from the Figma Make landing export into the root app (MAX-993). */
import React, { useState } from 'react';
import { storySectionProps } from '../../content/sections';

type Step = {
  id: string;
  label: string;
  status: string;
  icon: 'chip' | 'store' | 'code' | 'queue' | 'gear' | 'person' | 'record';
};

const STEPS: Step[] = [
  { id: 'model', label: 'Model', status: 'OK', icon: 'chip' },
  { id: 'retrieval', label: 'Retrieval', status: 'OK', icon: 'store' },
  { id: 'api', label: 'API', status: 'OK', icon: 'code' },
  { id: 'queue', label: 'Queue', status: 'OK', icon: 'queue' },
  { id: 'automation', label: 'Automation', status: 'OK', icon: 'gear' },
  { id: 'hitl', label: 'HITL approval', status: 'Accepted', icon: 'person' },
  { id: 'record', label: 'System of record', status: 'OK', icon: 'record' },
];

/** Named on the join that leaves this step. Blank means the join stays unlabeled. */
const GAPS = ['Context loss', '', 'Handoff delay', 'Retry risk', '', 'Approval ambiguity', 'State mismatch'];

const WORKFLOWS = [
  {
    id: 'refund',
    label: 'Cancel and refund',
    obligation: 'The subscription is canceled and the payment is refunded.',
  },
  {
    id: 'lead',
    label: 'Lead follow-up',
    obligation: 'Someone owns the lead and a follow-up exists.',
  },
  {
    id: 'invoice',
    label: 'Invoice collection',
    obligation: 'The invoice is paid and the account is current.',
  },
];

function StepIcon({ name }: { name: Step['icon'] }) {
  const common = {
    width: 26,
    height: 26,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  if (name === 'chip') {
    return (
      <svg {...common}>
        <rect x="7" y="7" width="10" height="10" rx="1" />
        <path d="M9 3v4M12 3v4M15 3v4M9 17v4M12 17v4M15 17v4M3 9h4M3 12h4M3 15h4M17 9h4M17 12h4M17 15h4" />
      </svg>
    );
  }
  if (name === 'store' || name === 'record') {
    return (
      <svg {...common}>
        <ellipse cx="12" cy="6" rx="7" ry="2.5" />
        <path d="M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" />
        <path d="M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" />
      </svg>
    );
  }
  if (name === 'code') {
    return (
      <svg {...common}>
        <path d="M8 8 4 12l4 4M16 8l4 4-4 4" />
      </svg>
    );
  }
  if (name === 'queue') {
    return (
      <svg {...common}>
        <rect x="4" y="5" width="16" height="5" rx="1.5" />
        <rect x="4" y="14" width="16" height="5" rx="1.5" />
      </svg>
    );
  }
  if (name === 'gear') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="8" r="3" />
      <path d="M6.5 19c.6-2.6 2.7-4 5.5-4s4.9 1.4 5.5 4" />
      <path d="m16 11 1.2 1.2 2.3-2.4" />
    </svg>
  );
}

function LocalStep({ step, gap }: { step: Step; gap: string }) {
  return (
    <article className="s3-step" data-status={step.status}>
      <span className="s3-step-label">{step.label}</span>
      <span className="s3-step-icon">
        <StepIcon name={step.icon} />
      </span>
      <span className="s3-step-status">
        <span className="s3-check" aria-hidden="true" />
        {step.status}
      </span>
      {gap ? <span className="s3-join">{gap}</span> : <span className="s3-join s3-join-quiet" aria-hidden="true" />}
    </article>
  );
}

export function Mechanism() {
  const [active, setActive] = useState(WORKFLOWS[0].id);
  const workflow = WORKFLOWS.find((item) => item.id === active) ?? WORKFLOWS[0];
  const top = STEPS.slice(0, 4);
  const bottom = STEPS.slice(4);

  function onTabsKey(event: React.KeyboardEvent<HTMLDivElement>) {
    const index = WORKFLOWS.findIndex((item) => item.id === active);
    const next = event.key === 'ArrowRight' || event.key === 'ArrowDown'
      ? (index + 1) % WORKFLOWS.length
      : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
        ? (index - 1 + WORKFLOWS.length) % WORKFLOWS.length
        : event.key === 'Home' ? 0
        : event.key === 'End' ? WORKFLOWS.length - 1
        : -1;
    if (next < 0) return;
    event.preventDefault();
    const id = WORKFLOWS[next].id;
    setActive(id);
    document.getElementById(`s3-tab-${id}`)?.focus();
  }

  return (
    <section
      id="section-mechanism"
      className="seam-host"
      {...storySectionProps('section-mechanism')}
    >
      <div className="container-editorial s3">
        <h2>Every component can report success while the workflow still fails.</h2>
        <p className="s3-sub">
          The gap becomes harder to see when work crosses models, retrieval, APIs, queues,
          automation, approvals, and the system of record.
        </p>

        <div className="s3-diagram" aria-label="Local success is not terminal success">
          <p className="s3-diagram-title">Local Success ≠ Terminal Success</p>
          <div className="s3-tabs" role="tablist" aria-label="Illustrative workflows" onKeyDown={onTabsKey}>
            {WORKFLOWS.map((item) => (
              <button
                key={item.id}
                id={`s3-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={item.id === workflow.id}
                aria-controls="s3-panel"
                tabIndex={item.id === workflow.id ? 0 : -1}
                className={item.id === workflow.id ? 'is-on' : undefined}
                onClick={() => setActive(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div id="s3-panel" role="tabpanel" aria-labelledby={`s3-tab-${workflow.id}`}>
            <div className="s3-stage">
              <div className="s3-local">
                <p className="s3-band">Local Evidence</p>
                <div className="s3-local-grid">
                  {top.map((step, index) => (
                    <LocalStep key={step.id} step={step} gap={GAPS[index]} />
                  ))}
                  {bottom.map((step, index) => (
                    <LocalStep key={step.id} step={step} gap={GAPS[index + 4]} />
                  ))}
                </div>
                <p className="s3-point">
                  <strong>Local signals do not</strong> prove the intended business outcome was achieved.
                </p>
              </div>
              <div className="s3-terminal">
                <p className="s3-band">Terminal Evidence</p>
                <div className="s3-obligation" key={workflow.id}>
                  <div className="s3-obligation-mark">
                    <span>Business obligation</span>
                    <strong>?</strong>
                  </div>
                  <p>{workflow.obligation}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="s3-close">
          Reliability therefore requires a different standard for <span>“done.”</span>
        </p>
      </div>

      <style>{`
        #section-mechanism {
          background: var(--surface-base);
          padding: clamp(96px, 11vw, 160px) 0;
        }
        @media (min-width: 1280px) {
          #section-mechanism { padding: 88px 0; }
        }
        .s3 h2 {
          margin: 0 auto 16px;
          max-width: 18em;
          text-align: center;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(36px, 4.4vw, 60px);
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: var(--text-primary);
        }
        .s3-sub {
          margin: 0 auto 36px;
          max-width: 62ch;
          text-align: center;
          font-size: 18px;
          line-height: 1.5;
          color: var(--text-secondary);
        }
        .s3-diagram { min-width: 0; }
        .s3-diagram-title {
          margin: 0 0 16px;
          text-align: center;
          font-family: var(--font-display);
          font-size: clamp(22px, 2vw, 28px);
          font-weight: 650;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .s3-tabs {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          margin-bottom: 24px;
        }
        .s3-tabs button {
          min-height: 44px;
          padding: 8px 14px;
          border-radius: 4px;
          border: 1px solid var(--border-default);
          background: var(--surface-base);
          color: var(--text-primary);
          font: 600 15px/1.2 var(--font-body);
          cursor: pointer;
        }
        .s3-tabs button.is-on {
          background: var(--text-primary);
          color: var(--surface-base);
          border-color: var(--text-primary);
        }
        .s3-tabs button:focus-visible {
          outline: 2px solid var(--focus-ring);
          outline-offset: 2px;
        }
        .s3-stage {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(200px, 260px);
          gap: 28px;
          align-items: stretch;
        }
        .s3-band {
          margin: 0 0 12px;
          padding-bottom: 6px;
          border-bottom: 1px solid var(--border-default);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-secondary);
        }
        .s3-local-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
        }
        .s3-step {
          min-width: 0;
          min-height: 148px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
          padding: 14px 12px 12px;
          border: 1px solid var(--border-default);
          border-radius: 4px;
          background: var(--surface-raised);
          box-sizing: border-box;
        }
        .s3-step-label {
          font-size: 15px;
          font-weight: 650;
          line-height: 1.25;
          color: var(--text-primary);
        }
        .s3-step-icon { color: var(--text-primary); display: flex; }
        .s3-step-status {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-secondary);
        }
        .s3-check {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--accent-success);
          display: inline-grid;
          place-items: center;
        }
        .s3-check::after {
          content: "";
          width: 6px;
          height: 3px;
          border-left: 1.5px solid var(--on-accent);
          border-bottom: 1.5px solid var(--on-accent);
          transform: rotate(-45deg) translate(0, -1px);
        }
        .s3-join {
          margin-top: auto;
          padding-top: 8px;
          border-top: 1px dashed var(--text-muted);
          font-size: 12px;
          line-height: 1.3;
          color: var(--text-secondary);
        }
        .s3-join-quiet { min-height: 1px; border-top-color: transparent; }
        .s3-point {
          margin: 18px 0 0;
          max-width: 46ch;
          font-size: 16px;
          line-height: 1.45;
          color: var(--text-primary);
        }
        .s3-terminal { min-width: 0; }
        .s3-obligation {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          text-align: center;
        }
        .s3-obligation-mark {
          width: 148px;
          height: 148px;
          border-radius: 50%;
          border: 3px solid var(--accent-divergence);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          color: var(--accent-divergence);
          background: var(--surface-base);
        }
        .s3-obligation-mark span {
          max-width: 12ch;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          line-height: 1.2;
        }
        .s3-obligation-mark strong {
          font-family: var(--font-display);
          font-size: 36px;
          font-weight: 600;
          line-height: 1;
        }
        .s3-obligation p {
          margin: 0;
          font-size: 16px;
          line-height: 1.4;
          color: var(--text-primary);
        }
        .s3-close {
          margin: 48px auto 0;
          max-width: 18em;
          text-align: center;
          font-family: var(--font-display);
          font-style: italic;
          font-weight: 500;
          font-size: clamp(28px, 3.2vw, 44px);
          line-height: 1.15;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .s3-close span { font-style: normal; font-weight: 700; }
        @keyframes s3-swap {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: none; }
        }
        @media (prefers-reduced-motion: no-preference) {
          html.js:not([data-motion='final']):not([data-motion='reduced']) .s3-obligation {
            animation: s3-swap 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          }
        }
        @media (max-width: 900px) {
          .s3-stage { grid-template-columns: 1fr; }
          .s3-local-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 560px) {
          .s3-local-grid { grid-template-columns: 1fr; }
          .s3 h2 { font-size: 32px; }
        }
      `}</style>
    </section>
  );
}
