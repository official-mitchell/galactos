/* 2026-12-17: Timed workflow cycle, distinct evidence, sequential dotted joins, specific terminal checks.
   The close line is upright; “done” is the italic accent.
   2026-12-16: MAX-1575. Diagram title, two-row local evidence, three keyboard workflows.
   Section heading and close line are centered. The long caption and the component-success paragraph are gone.
   2026-12-16: MAX-1573 drops the s3-s4 seam. This section is Local vs terminal success.
   Desktop padding matches the 88px sections so the gap stays within --space-section + 48px.
   2026-12-07: checkmark strokes use var(--on-accent) so lint:tokens passes.
   2026-11-05: Enlarged the local-success diagram.
   2026-11-03: decomposed from the Figma Make landing export into the root app (MAX-993). */
import React, { useEffect, useRef, useState } from 'react';
import { storySectionProps } from '../../content/sections';

type IconName = 'chip' | 'store' | 'code' | 'queue' | 'gear' | 'person' | 'record';

type Evidence = {
  label: string;
  detail: string;
  reported: string;
  icon: IconName;
};

type Workflow = {
  id: string;
  label: string;
  steps: Evidence[];
  joins: string[];
  checks: { label: string; result: string }[];
};

const WORKFLOWS: Workflow[] = [
  {
    id: 'refund',
    label: 'Cancel and Refund',
    joins: ['Context loss', 'Handoff delay', 'Retry risk', 'State mismatch'],
    steps: [
      { label: 'Model', detail: 'Cancel and refund request read.', reported: 'Reported success', icon: 'chip' },
      { label: 'Retrieval', detail: 'Refund policy located.', reported: 'Reported success', icon: 'store' },
      { label: 'API', detail: 'Refund call returned HTTP 200.', reported: 'Acknowledged', icon: 'code' },
      { label: 'Queue', detail: 'Cancellation job accepted.', reported: 'Accepted', icon: 'queue' },
      { label: 'System of Record', detail: 'Subscription still active.', reported: 'Record disagrees', icon: 'record' },
    ],
    checks: [
      { label: 'Subscription Canceled?', result: 'Not shown' },
      { label: 'Payment Refunded?', result: 'Not settled' },
    ],
  },
  {
    id: 'lead',
    label: 'Lead Follow-up',
    joins: ['Context loss', 'Handoff delay', 'Retry risk', 'State mismatch'],
    steps: [
      { label: 'Model', detail: 'The lead inquiry was read.', reported: 'Reported success', icon: 'chip' },
      { label: 'Retrieval', detail: 'The account record opened.', reported: 'Reported success', icon: 'store' },
      { label: 'API', detail: 'The CRM write was accepted.', reported: 'Acknowledged', icon: 'code' },
      { label: 'Queue', detail: 'A follow-up task was queued.', reported: 'Accepted', icon: 'queue' },
      { label: 'System of Record', detail: 'No follow-up is stored on the lead.', reported: 'Record disagrees', icon: 'record' },
    ],
    checks: [
      { label: 'Owner Assigned?', result: 'Not recorded' },
      { label: 'Follow-up Logged?', result: 'Missing' },
    ],
  },
  {
    id: 'invoice',
    label: 'Invoice Collection',
    joins: ['Context loss', 'Handoff delay', 'Retry risk', 'State mismatch'],
    steps: [
      { label: 'Model', detail: 'The invoice request was read.', reported: 'Reported success', icon: 'chip' },
      { label: 'Retrieval', detail: 'The open balance was found.', reported: 'Reported success', icon: 'store' },
      { label: 'API', detail: 'The payment request was accepted.', reported: 'Acknowledged', icon: 'code' },
      { label: 'Automation', detail: 'The reminder was marked sent.', reported: 'Reported success', icon: 'gear' },
      { label: 'System of Record', detail: 'The invoice is still open.', reported: 'Record disagrees', icon: 'record' },
    ],
    checks: [
      { label: 'Invoice Paid?', result: 'Not settled' },
      { label: 'Account Current?', result: 'Still due' },
    ],
  },
];

function StepIcon({ name }: { name: IconName }) {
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


export function Mechanism() {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const workflow = WORKFLOWS[index];

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.documentElement;
    if (media.matches || root.dataset.motion === 'reduced' || root.dataset.motion === 'final') {
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.documentElement;
    const blocked = media.matches || root.dataset.motion === 'reduced' || root.dataset.motion === 'final';
    if (blocked || paused || held || !inView) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % WORKFLOWS.length);
    }, 5600);
    return () => window.clearInterval(timer);
  }, [paused, held, inView]);

  function choose(next: number) {
    setIndex(next);
    setPaused(true);
    document.getElementById(`s3-tab-${WORKFLOWS[next].id}`)?.focus();
  }

  function onTabsKey(event: React.KeyboardEvent<HTMLDivElement>) {
    const next = event.key === 'ArrowRight' || event.key === 'ArrowDown'
      ? (index + 1) % WORKFLOWS.length
      : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
        ? (index - 1 + WORKFLOWS.length) % WORKFLOWS.length
        : event.key === 'Home' ? 0
        : event.key === 'End' ? WORKFLOWS.length - 1
        : -1;
    if (next < 0) return;
    event.preventDefault();
    choose(next);
  }

  return (
    <section
      ref={sectionRef}
      id="section-mechanism"
      className="seam-host"
      {...storySectionProps('section-mechanism')}
    >
      <div className="container-editorial s3">
        <h2>Every component can report success while the workflow still <em>fails.</em></h2>
        <p className="s3-sub">
          The gap becomes harder to see when work crosses models, retrieval, APIs, queues,
          automation, approvals, and the system of record.
        </p>

        <div
          className="s3-diagram"
          aria-label="Local success is not terminal success"
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false);
          }}
        >
          <p className="s3-diagram-title">Local Success ≠ Terminal Success</p>
          <div className="s3-controls">
            <div className="s3-tabs" role="tablist" aria-label="Illustrative workflows" onKeyDown={onTabsKey}>
              {WORKFLOWS.map((item, itemIndex) => (
                <button
                  key={item.id}
                  id={`s3-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={itemIndex === index}
                  aria-controls="s3-panel"
                  tabIndex={itemIndex === index ? 0 : -1}
                  className={itemIndex === index ? 'is-on' : undefined}
                  onClick={() => choose(itemIndex)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="s3-pause"
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? 'Play' : 'Pause'}
            </button>
          </div>

          <div id="s3-panel" role="tabpanel" aria-labelledby={`s3-tab-${workflow.id}`}>
            <p className="s3-band">Local Evidence</p>
            <ol className="s3-chain">
              {workflow.steps.map((step, stepIndex) => (
                <React.Fragment key={step.label}>
                  <li className="s3-step">
                    <span className="s3-step-label">{step.label}</span>
                    <span className="s3-step-icon"><StepIcon name={step.icon} /></span>
                    <span className="s3-step-detail">{step.detail}</span>
                    <span className={`s3-step-status${step.reported === 'Record disagrees' ? ' is-gap' : ''}`}>{step.reported}</span>
                  </li>
                  <li className="s3-dot" aria-hidden="true">
                    {workflow.joins[stepIndex] ? <span>{workflow.joins[stepIndex]}</span> : null}
                  </li>
                </React.Fragment>
              ))}
              <li className="s3-terminal">
                <p className="s3-band">Terminal Evidence</p>
                <div className="s3-checks">
                  {workflow.checks.map((check) => (
                    <p key={check.label}>
                      <span>{check.label}</span>
                      <strong>{check.result}</strong>
                    </p>
                  ))}
                </div>
              </li>
            </ol>
          </div>
        </div>

        <p className="s3-close">
          Reliability therefore requires a different standard for <em>“done.”</em>
        </p>
      </div>

      <style>{`
        #section-mechanism { background: var(--surface-base); padding: clamp(96px, 11vw, 160px) 0; }
        @media (min-width: 1280px) { #section-mechanism { padding: 88px 0; } }
        .s3 h2 {
          margin: 0 auto 16px;
          max-width: 18em;
          text-align: center;
          font-family: var(--font-display);
          font-weight: 700;
          font-style: normal;
          font-size: clamp(36px, 4.4vw, 60px);
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: var(--text-primary);
        }
        .s3 h2 em { font-style: italic; font-weight: 500; }
        .s3-sub {
          margin: 0 auto 36px;
          max-width: 62ch;
          text-align: center;
          font-size: 18px;
          line-height: 1.5;
          color: var(--text-secondary);
        }
        .s3-diagram-title {
          margin: 0 0 16px;
          text-align: center;
          font-family: var(--font-display);
          font-size: clamp(22px, 2vw, 28px);
          font-weight: 650;
          letter-spacing: -0.02em;
        }
        .s3-controls { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 8px; margin-bottom: 20px; }
        .s3-tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
        .s3-tabs button, .s3-pause {
          min-height: 44px;
          padding: 8px 14px;
          border-radius: 4px;
          border: 1px solid var(--border-default);
          background: var(--surface-base);
          color: var(--text-primary);
          font: 600 15px/1.2 var(--font-body);
          cursor: pointer;
        }
        .s3-tabs button.is-on { background: var(--text-primary); color: var(--surface-base); border-color: var(--text-primary); }
        .s3-tabs button:focus-visible, .s3-pause:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
        .s3-band {
          margin: 0 0 12px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-secondary);
        }
        .s3-chain {
          display: flex;
          flex-wrap: nowrap;
          align-items: stretch;
          gap: 0;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .s3-step, .s3-terminal {
          flex: 1 1 0;
          max-width: none;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 14px 12px;
          border: 1px solid var(--border-default);
          border-radius: 4px;
          background: var(--surface-raised);
        }
        .s3-terminal { flex: 0 0 210px; background: var(--tint-divergence); }
        .s3-step-label { font-size: 16px; font-weight: 650; }
        .s3-step-icon { color: var(--text-primary); display: flex; }
        .s3-step-detail { font-size: 14px; line-height: 1.35; color: var(--text-primary); }
        .s3-step-status { margin-top: auto; font-size: 13px; font-weight: 650; color: var(--text-secondary); }
        .s3-step-status.is-gap { color: var(--accent-divergence); }
        .s3-dot {
          flex: 0 0 48px;
          align-self: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          min-height: 18px;
        }
        .s3-dot::before {
          content: "";
          width: 100%;
          border-top: 2px dotted var(--text-muted);
        }
        .s3-dot span {
          max-width: 9ch;
          text-align: center;
          font-size: 12px;
          line-height: 1.25;
          color: var(--text-secondary);
        }
        .s3-checks { display: grid; gap: 12px; }
        .s3-checks p { margin: 0; display: grid; gap: 2px; }
        .s3-checks span { font-size: 15px; font-weight: 650; }
        .s3-checks strong {
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 650;
          color: var(--accent-divergence);
        }
        .s3-close {
          margin: 48px auto 0;
          max-width: 18em;
          text-align: center;
          font-family: var(--font-display);
          font-style: normal;
          font-weight: 650;
          font-size: clamp(28px, 3.2vw, 44px);
          line-height: 1.15;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .s3-close em { font-style: italic; font-weight: 500; }
        @media (max-width: 1100px) {
          .s3-chain { flex-direction: column; align-items: stretch; }
          .s3-step, .s3-terminal { max-width: none; flex-basis: auto; }
          .s3-dot { flex-basis: auto; width: auto; align-items: flex-start; margin-left: 24px; }
          .s3-dot::before { width: 0; height: 22px; border-top: 0; border-left: 2px dotted var(--text-muted); }
          .s3 h2 { font-size: 32px; }
        }
      `}</style>
    </section>
  );
}
