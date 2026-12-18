/* 2026-12-18: Horizontal swipes stay on the diagram. The page still scrolls vertically.
   2026-12-18: The case header types the request, then the done line, then fades each station in.
   Scenarios swipe, and the wait between them is twice as long. There is no pause control.
   On a phone the stations, title, and terminal checks are centered, and the terminal note is hidden.
   2026-12-17: MAX-1588/MAX-1598 order the trace and rotate scenarios; static readers retain all three cases.
   2026-12-17: The diagram title sits under Model and Retrieval. The tabs sit under the terminal.
   The scenario lines are left-aligned.
   2026-12-17: No auto-cycle. A tab stays selected. The trail plays once, then rests.
   Connector labels are pills. System of Record sits in the center of the lower row.
   Terminal checks keep their own icons and X marks. The panel itself stays neutral.
   2026-12-17: Serpentine local trail, quiet auto-cycle, separate terminal assessment.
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
import { useEffect, useRef, useState } from 'react';
import { storySectionProps } from '../../content/sections';

type IconName = 'chip' | 'store' | 'code' | 'queue' | 'record';
type CheckIconName = 'subscription' | 'payment' | 'owner' | 'follow' | 'invoice' | 'account';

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
  checks: { label: string; result: string; icon: CheckIconName }[];
};

const SCENARIO_DURATION = 14000;
const TYPE_MS = 18;

function sentence(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function Typed({ text, run, delay = 0 }: { text: string; run: boolean; delay?: number }) {
  const [count, setCount] = useState(text.length);

  useEffect(() => {
    if (!run) {
      setCount(text.length);
      return;
    }
    setCount(0);
    let interval = 0;
    const start = window.setTimeout(() => {
      let i = 0;
      interval = window.setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) window.clearInterval(interval);
      }, TYPE_MS);
    }, delay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [run, delay, text]);

  return <>{text.slice(0, count)}</>;
}

const WORKFLOWS: Workflow[] = [
  {
    id: 'refund',
    label: 'Cancel and Refund',
    wanted: 'A customer asked to cancel the subscription and get the payment back.',
    doneMeans: 'the subscription is canceled and the payment is refunded.',
    joins: ['Context Loss', 'Handoff Delay', 'Retry Risk', 'State Mismatch'],
    steps: [
      { label: 'Model', detail: 'Cancel and refund request read.', reported: 'Reported Success', icon: 'chip' },
      { label: 'Retrieval', detail: 'Refund policy located.', reported: 'Reported Success', icon: 'store' },
      { label: 'API', detail: 'Refund call returned HTTP 200.', reported: 'Acknowledged', icon: 'code' },
      { label: 'Queue', detail: 'Cancellation job accepted.', reported: 'Accepted', icon: 'queue' },
      { label: 'System of Record', detail: 'Subscription still active.', reported: 'Record Disagrees', icon: 'record' },
    ],
    checks: [
      { label: 'Subscription Canceled?', result: 'Not shown', icon: 'subscription' },
      { label: 'Payment Refunded?', result: 'Not settled', icon: 'payment' },
    ],
  },
  {
    id: 'lead',
    label: 'Lead Follow-up',
    wanted: 'A new lead asked for a person to follow up.',
    doneMeans: 'someone owns the lead and a follow-up is logged.',
    joins: ['Account lookup', 'CRM handoff', 'Follow-up queued', 'No follow-up logged'],
    steps: [
      { label: 'Model', detail: 'The lead inquiry was read.', reported: 'Reported Success', icon: 'chip' },
      { label: 'Retrieval', detail: 'The account record opened.', reported: 'Reported Success', icon: 'store' },
      { label: 'API', detail: 'The CRM write was accepted.', reported: 'Acknowledged', icon: 'code' },
      { label: 'Queue', detail: 'A follow-up task was queued.', reported: 'Accepted', icon: 'queue' },
      { label: 'System of Record', detail: 'No follow-up is stored on the lead.', reported: 'Record Disagrees', icon: 'record' },
    ],
    checks: [
      { label: 'Owner Assigned?', result: 'Not recorded', icon: 'owner' },
      { label: 'Follow-up Logged?', result: 'Missing', icon: 'follow' },
    ],
  },
  {
    id: 'invoice',
    label: 'Invoice Collection',
    wanted: 'A customer was asked to pay an open invoice.',
    doneMeans: 'the invoice is paid and the account is current.',
    joins: ['Balance lookup', 'Payment request', 'Reminder sent', 'Invoice still open'],
    steps: [
      { label: 'Model', detail: 'The invoice request was read.', reported: 'Reported Success', icon: 'chip' },
      { label: 'Retrieval', detail: 'The open balance was found.', reported: 'Reported Success', icon: 'store' },
      { label: 'API', detail: 'The payment request was accepted.', reported: 'Acknowledged', icon: 'code' },
      { label: 'Queue', detail: 'The reminder was marked sent.', reported: 'Reported Success', icon: 'queue' },
      { label: 'System of Record', detail: 'The invoice is still open.', reported: 'Record Disagrees', icon: 'record' },
    ],
    checks: [
      { label: 'Invoice Paid?', result: 'Not settled', icon: 'invoice' },
      { label: 'Account Current?', result: 'Still due', icon: 'account' },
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
  return (
    <svg {...common}>
      <rect x="4" y="5" width="16" height="5" rx="1.5" />
      <rect x="4" y="14" width="16" height="5" rx="1.5" />
    </svg>
  );
}


function CheckIcon({ name }: { name: CheckIconName }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  if (name === 'subscription') {
    return <svg {...common}><path d="M16.5 7.5A6.5 6.5 0 1 0 19 12" /><path d="M19 7.5V12h-4.5" /></svg>;
  }
  if (name === 'payment') {
    return <svg {...common}><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18M7 14h4" /></svg>;
  }
  if (name === 'owner') {
    return <svg {...common}><circle cx="12" cy="8" r="3" /><path d="M6.5 19c.6-2.6 2.7-4 5.5-4s4.9 1.4 5.5 4" /></svg>;
  }
  if (name === 'follow') {
    return <svg {...common}><path d="M7 4h8l4 4v12H7z" /><path d="M15 4v4h4M9 13h6M9 17h4" /></svg>;
  }
  if (name === 'invoice') {
    return <svg {...common}><path d="M6 3h12v18l-2-1.5L14 21l-2-1.5L10 21l-2-1.5L6 21z" /><path d="M9 8h6M9 12h6" /></svg>;
  }
  return <svg {...common}><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 9h8M8 13h8M8 17h5" /></svg>;
}

export function Mechanism() {
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [mode, setMode] = useState<'live' | 'final' | 'reduced' | null>(null);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [hasChanged, setHasChanged] = useState(false);
  const [revealed, setRevealed] = useState(true);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const diagramRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);
  const rotating = mode === 'live' && inView && pageVisible && !hovering && !focused;

  useEffect(() => {
    const node = diagramRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.documentElement;
    const syncMotion = () => {
      if (media.matches || root.dataset.motion === 'reduced') {
        setIndex(0);
        setHasChanged(false);
        setFocused(false);
        setMode('reduced');
      } else {
        setMode(root.dataset.motion === 'final' ? 'final' : 'live');
      }
    };
    const syncVisibility = () => setPageVisible(!document.hidden);
    const observer = new MutationObserver(syncMotion);
    observer.observe(root, { attributes: true, attributeFilter: ['data-motion'] });
    syncMotion();
    syncVisibility();
    media.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      media.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncVisibility);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => {
      setDirection('next');
      setIndex((current) => (current + 1) % WORKFLOWS.length);
      setHasChanged(true);
    }, SCENARIO_DURATION);
    return () => window.clearTimeout(timer);
  }, [rotating, index]);

  useEffect(() => {
    if (mode !== 'live') {
      setRevealed(true);
      return;
    }
    setRevealed(false);
    const workflow = WORKFLOWS[index];
    const wait = (workflow.wanted.length + workflow.doneMeans.length) * TYPE_MS + 280;
    const timer = window.setTimeout(() => setRevealed(true), wait);
    return () => window.clearTimeout(timer);
  }, [mode, index]);

  function show(next: number) {
    const forward = (next - index + WORKFLOWS.length) % WORKFLOWS.length;
    setDirection(forward === 0 || forward <= WORKFLOWS.length / 2 ? 'next' : 'prev');
    setIndex(next);
    setHasChanged(true);
  }

  function tone(reported: string) {
    if (reported === 'Acknowledged') return 'ack';
    if (reported === 'Accepted') return 'accepted';
    if (reported === 'Record Disagrees') return 'gap';
    return 'reported';
  }

  return (
    <section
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
          className="s3-carousel"
          role="group"
          aria-roledescription="carousel"
          aria-label="Illustrative workflows"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
          }}
        >
          <div
            className="s3-diagram"
            ref={diagramRef}
            data-mode={mode ?? undefined}
            onPointerDown={(event) => { swipeStart.current = event.clientX; }}
            onPointerUp={(event) => {
              if (swipeStart.current == null || mode !== 'live') return;
              const delta = event.clientX - swipeStart.current;
              swipeStart.current = null;
              if (Math.abs(delta) < 48) return;
              const next = delta < 0
                ? (index + 1) % WORKFLOWS.length
                : (index - 1 + WORKFLOWS.length) % WORKFLOWS.length;
              show(next);
            }}
            onPointerCancel={() => { swipeStart.current = null; }}
          >
            <h3 className="s3-diagram-title">Local Success ≠ Terminal Success</h3>
            <div className="s3-slides">
              {WORKFLOWS.map((workflow, itemIndex) => (
                <article
                  key={workflow.id}
                  className="s3-slide"
                  id={`s3-slide-${workflow.id}`}
                  aria-labelledby={`s3-scenario-${workflow.id}`}
                  aria-hidden={mode && itemIndex !== index ? true : undefined}
                  data-inactive={itemIndex !== index ? 'true' : undefined}
                  data-entering={mode === 'live' && hasChanged && itemIndex === index ? 'true' : undefined}
                  data-revealed={itemIndex === index && revealed ? 'true' : undefined}
                  data-dir={direction}
                >
                  <div className="s3-setup">
                    <h4 id={`s3-scenario-${workflow.id}`}>{workflow.label}</h4>
                    <p className="s3-request">
                      <svg className="s3-request-arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>
                        <Typed text={workflow.wanted} run={mode === 'live' && itemIndex === index} />
                      </span>
                    </p>
                    <p className="s3-done">
                      <span className="s3-done-check" aria-hidden="true" />
                      <span>
                        <Typed
                          text={sentence(workflow.doneMeans)}
                          run={mode === 'live' && itemIndex === index}
                          delay={workflow.wanted.length * TYPE_MS}
                        />
                      </span>
                    </p>
                  </div>
                  <ol className="s3-chain" role="list" aria-label="Local evidence, in order">
                    {workflow.steps.map((step, stepIndex) => (
                      <li className="s3-station" key={step.label}>
                        <div className="s3-step">
                          <span className="s3-step-icon">
                            <span className="s3-order" aria-hidden="true">{stepIndex + 1}</span>
                            <StepIcon name={step.icon} />
                          </span>
                          <span className="s3-step-label">{step.label}</span>
                          <span className="s3-step-detail">{step.detail}</span>
                          <span className={`s3-status is-${tone(step.reported)}`}>
                            <span className="s3-status-mark" aria-hidden="true" />
                            {step.reported}
                          </span>
                        </div>
                        {workflow.joins[stepIndex] && (
                          <div className="s3-join">{workflow.joins[stepIndex]}</div>
                        )}
                      </li>
                    ))}
                  </ol>
                  <aside className="s3-terminal" aria-labelledby={`s3-terminal-${workflow.id}`}>
                    <h4 className="s3-band" id={`s3-terminal-${workflow.id}`}>Terminal Evidence</h4>
                    <p className="s3-terminal-note">Checked in the system of record, apart from the steps above.</p>
                    <div className="s3-checks">
                      {workflow.checks.map((check) => (
                        <p key={check.label}>
                          <CheckIcon name={check.icon} />
                          <span>{check.label}</span>
                          <strong><i className="s3-x" aria-hidden="true" />{check.result}</strong>
                        </p>
                      ))}
                    </div>
                  </aside>
                </article>
              ))}
            </div>
          </div>
          <div className="s3-controls">
            {mode && (
              <div className="s3-dots" role="group" aria-label="Choose a scenario">
                {WORKFLOWS.map((workflow, itemIndex) => (
                  <button
                    className="s3-dot"
                    key={workflow.id}
                    type="button"
                    aria-label={workflow.label}
                    aria-current={itemIndex === index ? 'true' : undefined}
                    aria-controls={`s3-slide-${workflow.id}`}
                    onClick={() => show(itemIndex)}
                  />
                ))}
              </div>
            )}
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
        .s3-sub {
          margin: 0 auto 28px;
          max-width: 62ch;
          text-align: center;
          font-size: 18px;
          line-height: 1.5;
          color: var(--text-secondary);
        }
        .s3-diagram {
          padding: clamp(20px, 3vw, 36px);
          border: 1px solid var(--border-default);
          border-radius: 12px;
          background: var(--surface-raised);
          touch-action: pan-y;
        }
        .s3-diagram-title {
          margin: 0 0 16px;
          text-align: center;
          font-family: var(--font-body);
          font-size: 13px;
          font-weight: 650;
          letter-spacing: 0.04em;
          color: var(--text-secondary);
        }
        /* The non-current scenarios reserve space without exposing duplicate evidence. */
        .s3-slides { display: grid; }
        .s3-slide { min-width: 0; }
        html.js .s3-slide { grid-area: 1 / 1; }
        html.js .s3-slide[data-inactive='true'] { visibility: hidden; }
        html.no-js .s3-slide + .s3-slide { margin-top: 32px; border-top: 1px solid var(--border-default); padding-top: 32px; }
        .s3-diagram[data-mode='reduced'] .s3-slide[aria-hidden='true'] { display: none; }
        .s3-setup {
          margin: 0 auto 24px;
          max-width: 640px;
          padding: 16px 16px 18px;
          border: 1px solid var(--border-default);
          border-radius: 12px;
          background: var(--surface-base);
          text-align: center;
        }
        .s3-setup h4 {
          margin: 0;
          font-family: var(--font-display);
          font-size: clamp(28px, 4vw, 40px);
          font-weight: 650;
          letter-spacing: -0.02em;
          line-height: 1.1;
          color: var(--text-primary);
        }
        .s3-request, .s3-done {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          margin: 14px auto 0;
          max-width: 100%;
          text-align: left;
          font-size: 16px;
          line-height: 1.45;
          color: var(--text-primary);
        }
        .s3-request {
          width: fit-content;
          padding: 8px 14px;
          border-radius: 999px;
          background: color-mix(in srgb, var(--accent-info) 14%, var(--surface-base));
        }
        .s3-request-arrow { flex: none; margin-top: 3px; color: var(--accent-info); }
        .s3-done { justify-content: center; }
        .s3-done-check {
          flex: none;
          width: 18px;
          height: 18px;
          margin-top: 2px;
          border-radius: 50%;
          background: var(--accent-success);
          position: relative;
        }
        .s3-done-check::after {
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
        .s3-controls {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          width: 100%;
          min-height: 44px;
          align-items: center;
          margin-top: 8px;
        }
        .s3-dots { display: flex; grid-column: 2; grid-row: 1; }
        .s3-controls button {
          display: grid;
          place-items: center;
          width: 44px;
          height: 44px;
          padding: 0;
          border: 0;
          border-radius: 4px;
          background: transparent;
          color: var(--text-primary);
          cursor: pointer;
        }
        .s3-controls button:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: -2px; }
        .s3-dot::before {
          content: "";
          width: 10px;
          height: 10px;
          border-radius: 50%;
          border: 1px solid var(--text-secondary);
        }
        .s3-dot[aria-current='true']::before { background: var(--text-primary); border-color: var(--text-primary); }
        .s3-chain {
          display: grid;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .s3-station { min-width: 0; }
        .s3-step {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
          padding: 12px;
          border-top: 1px solid var(--border-default);
        }
        .s3-order { color: var(--text-muted); font-size: 12px; font-weight: 650; letter-spacing: 0.08em; }
        .s3-step-icon { color: var(--text-primary); display: flex; align-items: center; gap: 8px; }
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
          border-radius: 4px;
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
          align-items: center;
          gap: 8px;
          position: relative;
          padding: 4px 12px 12px;
          font-size: 13px;
          line-height: 1.3;
          color: var(--text-secondary);
        }
        .s3-join::before {
          content: "";
          width: 0;
          height: 18px;
          border-left: 1px dashed var(--text-secondary);
        }
        .s3-join::after {
          content: "";
          position: absolute;
          width: 6px;
          height: 6px;
          left: 9.5px;
          top: 16px;
          border-right: 1px solid var(--text-secondary);
          border-bottom: 1px solid var(--text-secondary);
          transform: rotate(45deg);
        }
        .s3-terminal {
          margin-top: auto;
          padding-top: 20px;
          border-top: 1px solid var(--border-default);
        }
        .s3-slide { display: flex; flex-direction: column; }
        .s3-chain { margin-bottom: 24px; }
        .s3-terminal-note { margin: -8px 0 18px; font-size: 16px; line-height: 1.4; color: var(--text-secondary); }
        .s3-band {
          margin: 0 0 18px;
          font-family: var(--font-display);
          font-size: 28px;
          font-weight: 650;
          letter-spacing: -0.02em;
          text-transform: none;
          color: var(--text-primary);
        }
        .s3-checks { display: grid; gap: 22px; }
        .s3-checks p { margin: 0; display: grid; grid-template-columns: 36px minmax(0, 1fr); column-gap: 12px; row-gap: 4px; align-items: center; }
        .s3-checks svg { grid-row: 1 / span 2; color: var(--text-primary); }
        .s3-checks span { font-size: 16px; color: var(--text-secondary); }
        .s3-checks strong {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          justify-self: start;
          font-family: var(--font-display);
          font-size: clamp(26px, 2.6vw, 36px);
          font-weight: 650;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .s3-x {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: var(--accent-divergence);
          position: relative;
          flex: 0 0 22px;
        }
        .s3-x::before, .s3-x::after {
          content: "";
          position: absolute;
          left: 10px;
          top: 5px;
          width: 1.5px;
          height: 12px;
          background: var(--on-accent);
        }
        .s3-x::before { transform: rotate(45deg); }
        .s3-x::after { transform: rotate(-45deg); }
        .s3-close {
          margin: 24px auto 0;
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
        .s3-diagram[data-mode='live'] .s3-slide:not([data-revealed='true']) .s3-station {
          opacity: 0;
          transform: translateY(8px);
        }
        .s3-station {
          transition: opacity 420ms var(--v3-ease, cubic-bezier(0.16, 1, 0.3, 1)), transform 420ms var(--v3-ease, cubic-bezier(0.16, 1, 0.3, 1));
        }
        .s3-station:nth-child(2) { transition-delay: 160ms; }
        .s3-station:nth-child(3) { transition-delay: 320ms; }
        .s3-station:nth-child(4) { transition-delay: 480ms; }
        .s3-station:nth-child(5) { transition-delay: 640ms; }
        @media (prefers-reduced-motion: no-preference) {
          .s3-slide[data-entering='true'][data-dir='next'] {
            animation: s3-swipe-next 520ms var(--v3-ease, cubic-bezier(0.16, 1, 0.3, 1));
          }
          .s3-slide[data-entering='true'][data-dir='prev'] {
            animation: s3-swipe-prev 520ms var(--v3-ease, cubic-bezier(0.16, 1, 0.3, 1));
          }
        }
        @keyframes s3-swipe-next {
          from { transform: translateX(16%); }
          to { transform: none; }
        }
        @keyframes s3-swipe-prev {
          from { transform: translateX(-16%); }
          to { transform: none; }
        }
        @media (min-width: 1000px) {
          .s3-checks { grid-template-columns: 1fr 1fr; }
          .s3-chain {
            grid-template-columns: repeat(5, minmax(0, 1fr));
            grid-template-rows: auto auto;
            column-gap: 16px;
          }
          .s3-station { display: grid; grid-row: span 2; grid-template-rows: subgrid; }
          .s3-join {
            align-items: start;
            flex-direction: column;
            padding: 0 0 0 12px;
            margin-right: -16px;
          }
          .s3-join::before { width: 100%; height: 0; border-left: 0; border-top: 1px dashed var(--text-secondary); }
          .s3-join::after { left: auto; right: 0; top: -2.5px; transform: rotate(-45deg); }
        }
        @media (max-width: 700px) {
          .s3 h2 { font-size: 32px; }
          .s3-step { align-items: center; text-align: center; border-top: 0; }
          .s3-step-icon { justify-content: center; }
          .s3-status { justify-content: center; }
          .s3-join { justify-content: center; padding-inline: 0; }
          .s3-join::before, .s3-join::after { display: none; }
          .s3-terminal { border-top: 0; text-align: center; }
          .s3-terminal-note { display: none; }
          .s3-band { text-align: center; }
          .s3-checks { grid-template-columns: 1fr 1fr; gap: 16px 12px; }
          .s3-checks p { grid-template-columns: 1fr; justify-items: center; text-align: center; }
          .s3-checks svg { grid-row: auto; }
          .s3-checks strong { justify-self: center; font-size: 22px; }
        }
      `}</style>
    </section>
  );
}
