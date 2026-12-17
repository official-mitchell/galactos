/* 2026-12-17: Serpentine local trail, quiet auto-cycle, separate terminal assessment.
   Icons sit above titles. Status is a word plus a mark. The close line keeps italic “done.”
   2026-12-17: Timed workflow cycle, distinct evidence, sequential dotted joins, specific terminal checks.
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
  wanted: string;
  doneMeans: string;
  steps: Evidence[];
  joins: string[];
  checks: { label: string; result: string }[];
};

const JOINS = ['Context Loss', 'Handoff Delay', 'Retry Risk', 'State Mismatch'];

const WORKFLOWS: Workflow[] = [
  {
    id: 'refund',
    label: 'Cancel and Refund',
    wanted: 'A customer asked to cancel the subscription and get the payment back.',
    doneMeans: 'the subscription is canceled and the payment is refunded.',
    joins: JOINS,
    steps: [
      { label: 'Model', detail: 'Cancel and refund request read.', reported: 'Reported Success', icon: 'chip' },
      { label: 'Retrieval', detail: 'Refund policy located.', reported: 'Reported Success', icon: 'store' },
      { label: 'API', detail: 'Refund call returned HTTP 200.', reported: 'Acknowledged', icon: 'code' },
      { label: 'Queue', detail: 'Cancellation job accepted.', reported: 'Accepted', icon: 'queue' },
      { label: 'System of Record', detail: 'Subscription still active.', reported: 'Record Disagrees', icon: 'record' },
    ],
    checks: [
      { label: 'Subscription Canceled?', result: 'Not shown' },
      { label: 'Payment Refunded?', result: 'Not settled' },
    ],
  },
  {
    id: 'lead',
    label: 'Lead Follow-up',
    wanted: 'A new lead asked for a person to follow up.',
    doneMeans: 'someone owns the lead and a follow-up is logged.',
    joins: JOINS,
    steps: [
      { label: 'Model', detail: 'The lead inquiry was read.', reported: 'Reported Success', icon: 'chip' },
      { label: 'Retrieval', detail: 'The account record opened.', reported: 'Reported Success', icon: 'store' },
      { label: 'API', detail: 'The CRM write was accepted.', reported: 'Acknowledged', icon: 'code' },
      { label: 'Queue', detail: 'A follow-up task was queued.', reported: 'Accepted', icon: 'queue' },
      { label: 'System of Record', detail: 'No follow-up is stored on the lead.', reported: 'Record Disagrees', icon: 'record' },
    ],
    checks: [
      { label: 'Owner Assigned?', result: 'Not recorded' },
      { label: 'Follow-up Logged?', result: 'Missing' },
    ],
  },
  {
    id: 'invoice',
    label: 'Invoice Collection',
    wanted: 'A customer was asked to pay an open invoice.',
    doneMeans: 'the invoice is paid and the account is current.',
    joins: JOINS,
    steps: [
      { label: 'Model', detail: 'The invoice request was read.', reported: 'Reported Success', icon: 'chip' },
      { label: 'Retrieval', detail: 'The open balance was found.', reported: 'Reported Success', icon: 'store' },
      { label: 'API', detail: 'The payment request was accepted.', reported: 'Acknowledged', icon: 'code' },
      { label: 'Automation', detail: 'The reminder was marked sent.', reported: 'Reported Success', icon: 'gear' },
      { label: 'System of Record', detail: 'The invoice is still open.', reported: 'Record Disagrees', icon: 'record' },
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
  const [autoCycle, setAutoCycle] = useState(true);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const [motionOk, setMotionOk] = useState(false);
  const [beat, setBeat] = useState(9);
  const sectionRef = useRef<HTMLElement>(null);
  const heldRef = useRef(false);
  const inViewRef = useRef(false);
  const autoRef = useRef(true);
  const workflow = WORKFLOWS[index];
  heldRef.current = held;
  inViewRef.current = inView;
  autoRef.current = autoCycle;
  const playing = motionOk && autoCycle && inView && !held;

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(node.querySelector('.s3-diagram') ?? node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.documentElement;
    const blocked = media.matches || root.dataset.motion === 'reduced' || root.dataset.motion === 'final';
    setMotionOk(!blocked);
    if (blocked) setAutoCycle(false);
  }, []);

  useEffect(() => {
    if (!motionOk || !autoCycle) {
      setBeat(9);
      return;
    }
    let cancelled = false;
    const timers: number[] = [];
    const later = (ms: number, run: () => void) => {
      let spent = 0;
      let last = performance.now();
      const step = () => {
        if (cancelled || !autoRef.current) return;
        const now = performance.now();
        if (!heldRef.current && inViewRef.current) spent += now - last;
        last = now;
        if (spent >= ms) run();
        else timers.push(window.setTimeout(step, 80));
      };
      timers.push(window.setTimeout(step, 80));
    };
    setBeat(0);
    const advance = (next: number) => {
      later(820, () => {
        setBeat(next);
        if (next < 9) advance(next + 1);
        else later(6200, () => setIndex((current) => (current + 1) % WORKFLOWS.length));
      });
    };
    advance(1);
    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [motionOk, autoCycle, index]);

  function choose(next: number) {
    setIndex(next);
    setAutoCycle(false);
    setBeat(9);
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

  function tone(reported: string) {
    if (reported === 'Acknowledged') return 'ack';
    if (reported === 'Accepted') return 'accepted';
    if (reported === 'Record Disagrees') return 'gap';
    return 'reported';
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
          data-playing={playing ? 'true' : 'false'}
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
              className="s3-cycle"
              aria-pressed={autoCycle}
              onClick={() => setAutoCycle((value) => !value)}
            >
              Auto-cycle {autoCycle ? 'on' : 'off'}
            </button>
          </div>

          <div id="s3-panel" role="tabpanel" aria-labelledby={`s3-tab-${workflow.id}`}>
            <div className="s3-setup">
              <p>{workflow.wanted}</p>
              <p><span>Done would mean </span>{workflow.doneMeans}</p>
            </div>
            <div className="s3-stage">
              <ol className="s3-chain" aria-label="Local evidence, in order">
                {workflow.steps.map((step, stepIndex) => (
                  <React.Fragment key={step.label}>
                    <li className={`s3-step s3-at-${stepIndex}${beat >= stepIndex * 2 ? ' is-reached' : ''}${beat === stepIndex * 2 ? ' is-current' : ''}`}>
                      <span className="s3-order">{stepIndex + 1}</span>
                      <span className="s3-step-icon" aria-hidden="true"><StepIcon name={step.icon} /></span>
                      <span className="s3-step-label">{step.label}</span>
                      <span className="s3-step-detail">{step.detail}</span>
                      <span className={`s3-status is-${tone(step.reported)}`}>
                        <span className="s3-status-mark" aria-hidden="true" />
                        {step.reported}
                      </span>
                    </li>
                    {stepIndex < workflow.joins.length ? (
                      <li className={`s3-join s3-at-j${stepIndex}${beat >= stepIndex * 2 + 1 ? ' is-reached' : ''}${beat === stepIndex * 2 + 1 ? ' is-current' : ''}`}>
                        <span>{workflow.joins[stepIndex]}</span>
                      </li>
                    ) : null}
                  </React.Fragment>
                ))}
              </ol>
              <aside className={`s3-terminal${beat >= 9 ? ' is-assessing' : ''}`} aria-label="Terminal evidence">
                <p className="s3-band">Terminal Evidence</p>
                <div className="s3-checks">
                  {workflow.checks.map((check) => (
                    <p key={check.label}>
                      <span>{check.label}</span>
                      <strong>{check.result}</strong>
                    </p>
                  ))}
                </div>
              </aside>
            </div>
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
        .s3 h2 em, .s3-close em { font-style: italic; font-weight: 500; }
        .s3-sub, .s3-setup p {
          margin: 0 auto 28px;
          max-width: 62ch;
          text-align: center;
          font-size: 18px;
          line-height: 1.5;
          color: var(--text-secondary);
        }
        .s3-setup { margin-bottom: 28px; }
        .s3-setup p { margin: 0 auto 6px; }
        .s3-setup p:last-child {
          font-family: var(--font-display);
          font-size: 22px;
          line-height: 1.3;
          color: var(--text-primary);
        }
        .s3-setup span { font-family: var(--font-body); font-size: 16px; color: var(--text-secondary); }
        .s3-diagram-title {
          margin: 0 0 16px;
          text-align: center;
          font-family: var(--font-display);
          font-size: clamp(22px, 2vw, 28px);
          font-weight: 650;
          letter-spacing: -0.02em;
        }
        .s3-controls { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 12px 16px; margin-bottom: 22px; }
        .s3-tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
        .s3-tabs button {
          min-height: 44px;
          padding: 8px 14px;
          border-radius: 4px;
          border: 1px solid var(--border-default);
          background: var(--surface-raised);
          color: var(--text-primary);
          font: 600 15px/1.2 var(--font-body);
          cursor: pointer;
        }
        .s3-tabs button.is-on { background: var(--text-primary); color: var(--surface-base); border-color: var(--text-primary); }
        .s3-cycle {
          min-height: 44px;
          padding: 4px 2px;
          border: 0;
          background: transparent;
          color: var(--text-secondary);
          font: 600 14px/1.2 var(--font-body);
          text-decoration: underline;
          text-underline-offset: 3px;
          cursor: pointer;
        }
        .s3-tabs button:focus-visible, .s3-cycle:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
        .s3-stage { display: block; }
        .s3-chain {
          display: flex;
          flex-direction: column;
          gap: 0;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .s3-step {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
          min-height: 0;
          padding: 18px 16px 16px;
          border: 1px solid var(--border-default);
          border-radius: 8px;
          background: var(--surface-raised);
        }
        .s3-order { color: var(--text-muted); font-size: 12px; font-weight: 650; letter-spacing: 0.08em; }
        .s3-step-icon { color: var(--text-primary); display: flex; }
        .s3-step-label {
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 650;
          letter-spacing: -0.02em;
          line-height: 1.15;
        }
        .s3-step-detail { font-size: 15px; line-height: 1.4; color: var(--text-primary); }
        .s3-status {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          max-width: 100%;
          min-height: 28px;
          padding: 4px 8px 4px 4px;
          border-radius: 8px;
          background: var(--surface-base);
          color: var(--text-primary);
          font-size: 13px;
          font-weight: 650;
          line-height: 1.25;
        }
        .s3-status-mark { width: 18px; height: 18px; border-radius: 50%; flex: 0 0 18px; position: relative; }
        .s3-status.is-reported .s3-status-mark { background: var(--accent-success); }
        .s3-status.is-reported .s3-status-mark::after {
          content: "";
          position: absolute;
          left: 5px;
          top: 6px;
          width: 6px;
          height: 3px;
          border-left: 1.5px solid var(--on-accent);
          border-bottom: 1.5px solid var(--on-accent);
          transform: rotate(-45deg);
        }
        .s3-status.is-ack .s3-status-mark { border: 1.5px dashed var(--text-secondary); }
        .s3-status.is-accepted .s3-status-mark { border: 1.5px solid var(--text-primary); }
        .s3-status.is-accepted .s3-status-mark::after {
          content: "";
          position: absolute;
          left: 4px;
          right: 4px;
          top: 8px;
          border-top: 1.5px solid var(--text-primary);
        }
        .s3-status.is-gap { background: var(--tint-divergence); }
        .s3-status.is-gap .s3-status-mark { background: var(--accent-divergence); }
        .s3-status.is-gap .s3-status-mark::before,
        .s3-status.is-gap .s3-status-mark::after {
          content: "";
          position: absolute;
          left: 8px;
          top: 4px;
          width: 1.5px;
          height: 10px;
          background: var(--on-accent);
        }
        .s3-status.is-gap .s3-status-mark::before { transform: rotate(45deg); }
        .s3-status.is-gap .s3-status-mark::after { transform: rotate(-45deg); }
        .s3-join {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 12px;
          min-height: 56px;
          padding: 8px 0 8px 22px;
        }
        .s3-join::before {
          content: "";
          width: 0;
          height: 28px;
          border-left: 2px dotted var(--text-muted);
        }
        .s3-join span { font-size: 14px; line-height: 1.3; color: var(--text-secondary); }
        .s3-join.is-reached::before { border-color: var(--text-primary); }
        .s3-join.is-current::before { border-color: var(--text-primary); }
        .s3-terminal {
          margin-top: 28px;
          padding: 28px 24px;
          border: 1px solid var(--border-default);
          border-radius: 12px;
          background: var(--surface-raised);
        }
        .s3-terminal.is-assessing { border-color: var(--accent-divergence); background: var(--tint-divergence); }
        .s3-band {
          margin: 0 0 18px;
          font-family: var(--font-display);
          font-size: 28px;
          font-weight: 650;
          letter-spacing: -0.02em;
          text-transform: none;
          color: var(--text-primary);
        }
        .s3-checks { display: grid; gap: 18px; }
        .s3-checks p { margin: 0; display: grid; gap: 4px; }
        .s3-checks span { font-size: 16px; color: var(--text-secondary); }
        .s3-checks strong {
          font-family: var(--font-display);
          font-size: clamp(28px, 3vw, 40px);
          font-weight: 650;
          letter-spacing: -0.02em;
          color: var(--text-primary);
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
        .s3-diagram[data-playing='true'] .s3-step,
        .s3-diagram[data-playing='true'] .s3-join { opacity: 0.38; }
        .s3-diagram[data-playing='true'] .is-reached { opacity: 1; }
        .s3-diagram[data-playing='true'] .is-current { outline: 2px solid var(--text-primary); outline-offset: 3px; }
        @media (prefers-reduced-motion: reduce) {
          .s3-diagram[data-playing='true'] .s3-step,
          .s3-diagram[data-playing='true'] .s3-join { opacity: 1; }
        }
        @media (min-width: 1000px) {
          .s3-terminal { margin-top: 36px; padding: 36px 32px; }
          .s3-checks { grid-template-columns: 1fr 1fr; align-items: end; }
          .s3-chain {
            display: grid;
            grid-template-columns: minmax(0, 1fr) 128px minmax(0, 1fr) 128px minmax(0, 1fr);
            grid-template-rows: auto 72px auto;
            align-items: stretch;
          }
          .s3-at-0 { grid-column: 1; grid-row: 1; }
          .s3-at-j0 { grid-column: 2; grid-row: 1; }
          .s3-at-1 { grid-column: 3; grid-row: 1; }
          .s3-at-j1 { grid-column: 4; grid-row: 1; }
          .s3-at-2 { grid-column: 5; grid-row: 1; }
          .s3-at-j2 { grid-column: 5; grid-row: 2; }
          .s3-at-3 { grid-column: 5; grid-row: 3; }
          .s3-at-j3 { grid-column: 2 / 5; grid-row: 3; }
          .s3-at-4 { grid-column: 1; grid-row: 3; }
          .s3-join { flex-direction: column; padding: 0 8px; min-height: 0; align-self: center; }
          .s3-join::before { width: 100%; height: 0; border-left: 0; border-top: 2px dotted var(--text-muted); }
          .s3-at-j2 { flex-direction: row; align-self: stretch; }
          .s3-at-j2::before { width: 0; height: 100%; border-top: 0; border-left: 2px dotted var(--text-muted); }
          .s3-step { height: 100%; }
        }
        @media (max-width: 700px) {
          .s3 h2 { font-size: 32px; }
          .s3-checks strong { font-size: 28px; }
        }
      `}</style>
    </section>
  );
}
