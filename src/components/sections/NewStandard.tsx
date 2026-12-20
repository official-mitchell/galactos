/* 2026-12-18: The terminal arrow draws from the blue check into the question. Verified sits above that evidence on a phone.
   2026-12-18: Phone evidence is a centered column. Joins draw in green as each check appears.
   Self-report is a loading ring. The terminal mark is an open question.
   2026-12-17: MAX-1594 places the six concepts below the evidence exhibit.
   2026-12-17: MAX-1589 gives the evidence diagram its own frame and routes connectors between labels.
   2026-12-17: Larger step labels, a shorter blue route, no ghost sentence, a drawn terminal arrow.
   “local success” is the italic accent, and the rule sits under that close.
   2026-12-17: Drop the “local evidence can be necessary” line. Keep the verification sentence.
   2026-12-16: MAX-1573 drops the s3-s4 seam. This section is "Done" has two meanings.
   From 1280px up, vertical padding is 88px so the section gap stays within --space-section + 48px.
   2026-11-05: Match galactos-mock-done.png. One diagram: local evidence ends at a
   ghost self-report; terminal evidence drops to independent verification.
   Definitions sit in a wide left column. The fork is a wide sweep, not a short hook.
   2026-11-05: MAX-1020 §6.1. Lane labels are diagram-system rails, not a second headline.
   Reported lane ends at a ghost node. Verified lane fills the terminal node.
   "Authoritative state" is a focusable term described by a visible footnote.
   ?motion=final settles both lanes. Evidence E1 sits under the section.
   2026-11-04: MAX-1014 placeholder eyebrow. The S3 closing line and arrow land on this x.
   2026-11-04: MAX-1011 carries the New standard reader question and seam from sections.ts.
   2026-11-03: MAX-998 raised font sizes under 12px to 12px.
    2026-11-03: decomposed from the Figma Make landing export into the root app (MAX-993).
    2026-11-04: MAX-1008 shows the authoritative-state definition in the page. It is not a hover tooltip. */
import React, { useEffect, useRef, useState } from 'react';
import { trackSectionView } from '../../analytics/track';
import { storySectionProps } from '../../content/sections';
import { prefersReducedMotion } from '../../motion/reduced';
import { FailureMap } from './FailureMap';

/* ── Timing ── */
const NODE_DELAYS = [0, 260, 520, 800];
const RIGHT_DELAY = 1900;
const TERMINAL_DELAY = 2300;

/* ── Small node ── */
function SmNode({
  resolved,
  type = 'success',
  size = 18,
}: {
  resolved: boolean;
  type?: 'success' | 'cobalt' | 'terminal' | 'ghost';
  size?: number;
}) {
  const fills = {
    success: 'var(--accent-success)',
    cobalt: 'var(--accent-info)',
    terminal: 'var(--text-primary)',
    ghost: 'transparent',
  };
  const borders = {
    success: resolved ? 'var(--accent-success)' : 'var(--border-strong)',
    cobalt: resolved ? 'var(--accent-info)' : 'var(--border-strong)',
    terminal: 'var(--text-primary)',
    ghost: 'var(--text-muted)',
  };

  if (type === 'ghost') {
    return (
      <div className="s4-buffer" style={{ width: size, height: size }} aria-hidden="true">
        <span className="s4-buffer-arc" />
      </div>
    );
  }

  if (type === 'terminal') {
    return (
      <div
        className="s4-question"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        ?
      </div>
    );
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        flexShrink: 0,
        backgroundColor: resolved ? fills[type] : 'transparent',
        border: `1.5px solid ${borders[type]}`,
        transition: 'background-color 300ms ease, border-color 260ms ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {(type === 'success' || type === 'cobalt') && resolved && (
        <svg className="s4-check-pop" width={size * 0.52} height={size * 0.52} viewBox="0 0 10 10" fill="none">
          <polyline points="1.5,5 4,7.5 8.5,2.5" stroke="var(--on-accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}

/* ── Inline arrow ── */
function SmArrow({
  visible,
  width = 36,
  tone = 'local',
}: {
  visible: boolean;
  width?: number;
  tone?: 'local' | 'terminal';
}) {
  const stroke = 'var(--text-primary)';
  const weight = tone === 'terminal' ? 2.4 : 1.6;
  const head = tone === 'terminal' ? 7 : 5;
  return (
    <svg
      width={width}
      height={tone === 'terminal' ? 22 : 18}
      viewBox={`0 0 ${width} ${tone === 'terminal' ? 22 : 18}`}
      fill="none"
      style={{ flexShrink: 0, opacity: visible ? 1 : 0 }}
      aria-hidden="true"
      data-evidence-route
    >
      <line x1="0" y1={tone === 'terminal' ? 11 : 9} x2={width - head - 2} y2={tone === 'terminal' ? 11 : 9} stroke={stroke} strokeWidth={weight} />
      <polygon
        points={`${width - head - 4},${tone === 'terminal' ? 5 : 4.5} ${width - 1},${tone === 'terminal' ? 11 : 9} ${width - head - 4},${tone === 'terminal' ? 17 : 13.5}`}
        fill={stroke}
      />
    </svg>
  );
}

/* ── Node unit: node + label stacked ── */
function NodeUnit({
  label,
  resolved,
  type = 'success',
  size = 18,
  maxW = 56,
}: {
  label: string;
  resolved: boolean;
  type?: 'success' | 'cobalt' | 'terminal' | 'ghost';
  size?: number;
  maxW?: number;
}) {
  return (
    <div className={`s4-node-unit is-${type}`}>
      <SmNode resolved={resolved} type={type} size={size} />
      <span
        className="s4-node-label"
        style={{
          fontFamily: 'var(--font-body)',
          fontWeight: 400,
          fontSize: 15,
          letterSpacing: '0.01em',
          color: 'var(--text-secondary)',
          lineHeight: 1.35,
          maxWidth: maxW,
          whiteSpace: 'normal',
          opacity: resolved || type === 'ghost' ? 1 : 0.3,
          transition: 'opacity 240ms ease',
        }}
      >
        {label}
      </span>
    </div>
  );
}

/* ── Shared labels ── */
const SHARED_LABELS = ['Model Response', 'API Accepted', 'Automation Complete', 'Case Closed'];

/* ── Done diagram: local row, ghost self-report, terminal drop ── */
function DoneDiagram({
  resolved,
  cobaltResolved,
  terminalResolved,
}: {
  resolved: boolean[];
  cobaltResolved: boolean;
  terminalResolved: boolean;
}) {
  const forkOn = resolved[3];
  return (
    <>
        <div className="s4-local-col">
          <div className="s4-rail s4-rail-local">
            <span>Local evidence</span>
          </div>
          <div className="s4-local">
            {SHARED_LABELS.map((label, i) => (
              <React.Fragment key={label}>
                <NodeUnit label={label} resolved={resolved[i]} type="success" size={44} maxW={112} />
                {i < 3 && (
                  <div className="s4-join" data-drawn={resolved[i] ? 'true' : 'false'}>
                    <SmArrow visible={resolved[i]} width={36} />
                  </div>
                )}
              </React.Fragment>
            ))}
            <svg className="s4-dashed" data-drawn={forkOn ? 'true' : 'false'} viewBox="0 0 36 18" width="36" height="18" aria-hidden="true" data-evidence-route style={{ opacity: forkOn ? 1 : 0.25 }}>
              <path d="M1 9 H28" fill="none" stroke="var(--text-muted)" strokeWidth="1.6" strokeDasharray="3 3" />
              <path d="M26 5 L35 9 L26 13 Z" fill="var(--text-muted)" />
            </svg>
            <NodeUnit label="Self-reported completion" resolved={false} type="ghost" size={44} maxW={132} />
          </div>
        </div>
        <div className="s4-bridge">
          <svg viewBox="0 0 20 48" width="20" height="48" fill="none" aria-hidden="true" data-evidence-route style={{ opacity: cobaltResolved ? 1 : 0.25 }}>
            <path d="M10 2 V44 M3 36 L10 44 L17 36" stroke="var(--accent-info)" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
          <div className="s4-terminal-block">
            <div className="s4-rail s4-rail-terminal">
              <span>Terminal evidence</span>
            </div>
            <div className="s4-terminal">
              <NodeUnit label="Independent verification" resolved={cobaltResolved} type="cobalt" size={44} maxW={132} />
              <div className="s4-join s4-join-terminal" data-drawn={cobaltResolved ? 'true' : 'false'}>
                <SmArrow visible={cobaltResolved} width={52} tone="terminal" />
              </div>
              <div className="s4-terminal-node">
                <SmNode resolved={terminalResolved} type="terminal" size={48} />
                <span className="s4-node-label">Authoritative state confirmed</span>
              </div>
            </div>
          </div>
    </>
  );
}

/* ── Section 4 ── */
export function NewStandard({ staticReview = false }: { staticReview?: boolean } = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [resolved, setResolved] = useState([true, true, true, true]);
  const [cobaltResolved, setCobaltResolved] = useState(true);
  const [terminalResolved, setTerminalResolved] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const settle = () => {
      setResolved([true, true, true, true]);
      setCobaltResolved(true);
      setTerminalResolved(true);
    };
    trackSectionView('s4_view');
    if (staticReview || prefersReducedMotion()) {
      settle();
      return;
    }
    setResolved([false, false, false, false]);
    setCobaltResolved(false);
    setTerminalResolved(false);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        NODE_DELAYS.forEach((delay, i) => {
          setTimeout(() => setResolved(prev => prev.map((v, j) => (j === i ? true : v))), delay);
        });
        setTimeout(() => setCobaltResolved(true), RIGHT_DELAY);
        setTimeout(() => setTerminalResolved(true), TERMINAL_DELAY);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-verification"
      {...storySectionProps('section-verification')}
      data-lanes={resolved.every(Boolean) && cobaltResolved && terminalResolved ? 'complete' : 'drawing'}
      data-terminal={terminalResolved ? 'filled' : 'open'}
      style={{
        backgroundColor: 'var(--surface-base)',
      }}
    >
      <div className="container-editorial">

        <div className="s4-frame">
          <h2 className="s4-headline">“Done” has two meanings.</h2>
          <div className="s4-evidence">
            <div className="s4-board">
              <div className="s4-def s4-def-reported">
                <h3>Reported</h3>
                <p>The workflow, component, or interaction says the work finished.</p>
              </div>
              <DoneDiagram
                resolved={resolved}
                cobaltResolved={cobaltResolved}
                terminalResolved={terminalResolved}
              />
              <div className="s4-def s4-def-verified">
                <h3>Verified</h3>
                <p>
                  The intended business state has been independently checked in the authoritative state.
                </p>
              </div>
            </div>
            <div className="s4-close">
              <p className="s4-close-title">Verification begins where <em>local success</em> ends.</p>
            </div>
          </div>
          <FailureMap />
        </div>

      </div>

      <style>{`
        #section-verification { padding: 120px 0 96px; }
        @media (min-width: 1280px) {
          #section-verification { padding: 88px 0; }
        }
        .s4-frame { border-top: 1px solid var(--border-default); }
        .s4-headline {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(40px, 4.6vw, 64px);
          line-height: 1.08;
          letter-spacing: -0.02em;
          color: var(--text-primary);
          margin: 0;
          padding: 28px 0 32px;
        }
        .s4-evidence {
          border-block: 1px solid var(--border-default);
          padding-block: var(--space-6);
        }
        .s4-board {
          display: grid;
          grid-template-columns: minmax(180px, 240px) minmax(0, 1fr);
          column-gap: var(--space-4);
          row-gap: var(--space-3);
          --s4-tracks: repeat(4, minmax(0, 1fr) clamp(18px, 2.5vw, 36px)) minmax(0, 1.15fr);
        }
        .s4-def { border-right: 1px solid var(--border-default); padding-right: 20px; }
        .s4-def-reported { grid-column: 1; grid-row: 1; }
        .s4-def-verified { grid-column: 1; grid-row: 3; }
        .s4-local-col { grid-column: 2; grid-row: 1; }
        .s4-bridge { grid-column: 2; grid-row: 2; display: grid; grid-template-columns: var(--s4-tracks); }
        .s4-bridge svg { grid-column: 7; justify-self: center; }
        .s4-terminal-block { grid-column: 2; grid-row: 3; display: grid; grid-template-columns: var(--s4-tracks); }
        .s4-def h3 {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 40px;
          line-height: 1.2;
          color: var(--text-primary);
          margin: 0 0 8px;
        }
        .s4-def p {
          font-family: var(--font-body);
          font-size: 18px;
          line-height: 1.5;
          color: var(--text-secondary);
          margin: 0;
        }
        .s4-join { margin-top: 13px; }
        .s4-join svg { display: block; max-width: 100%; }
        .s4-local .s4-join svg {
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 420ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .s4-local .s4-join[data-drawn='true'] svg { transform: scaleX(1); }
        .s4-check-pop { transform-origin: center; animation: s4-check-in 280ms cubic-bezier(0.16, 1, 0.3, 1); }
        .s4-buffer {
          flex-shrink: 0;
          border-radius: 50%;
          border: 1.5px solid var(--border-strong);
          display: grid;
          place-items: center;
        }
        .s4-buffer-arc {
          width: 68%;
          height: 68%;
          border-radius: 50%;
          border: 2px solid transparent;
          border-top-color: var(--accent-info);
          animation: s4-spin 900ms linear infinite;
        }
        .s4-question {
          flex-shrink: 0;
          border-radius: 50%;
          border: 1.5px solid var(--text-primary);
          background: transparent;
          color: var(--text-primary);
          display: grid;
          place-items: center;
          font-family: var(--font-display);
          font-weight: 650;
          font-size: 22px;
          line-height: 1;
        }
        @keyframes s4-check-in { from { transform: scale(0.4); opacity: 0; } to { transform: none; opacity: 1; } }
        @keyframes s4-spin { to { transform: rotate(360deg); } }
        .s4-rail {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-family: var(--font-body);
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-muted);
        }
        .s4-rail::before, .s4-rail::after {
          content: "";
          flex: 1;
          height: 8px;
          margin-top: 4px;
          border-top: 1px solid var(--border-strong);
        }
        .s4-rail::before { border-left: 1px solid var(--border-strong); }
        .s4-rail::after { border-right: 1px solid var(--border-strong); }
        .s4-rail-local { margin-bottom: 12px; }
        .s4-local { display: grid; grid-template-columns: var(--s4-tracks); align-items: start; }
        .s4-node-unit { display: flex; flex-direction: column; align-items: center; gap: 7px; min-width: 0; }
        .s4-node-unit .s4-node-label { text-align: center; overflow-wrap: anywhere; }
        .s4-dashed { margin-top: 13px; max-width: 100%; }
        .s4-rail-terminal { grid-column: 5 / -1; color: var(--accent-info); margin-bottom: 12px; }
        .s4-rail-terminal::before, .s4-rail-terminal::after { border-color: var(--accent-info); }
        .s4-terminal { grid-column: 1 / -1; display: grid; grid-template-columns: var(--s4-tracks); align-items: start; }
        .s4-terminal .s4-node-unit { grid-column: 7; }
        .s4-join-terminal { grid-column: 8; }
        .s4-terminal-node {
          grid-column: 9;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 7px;
        }
        .s4-join-terminal { margin-top: 12px; }
        .s4-join-terminal svg {
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 640ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .s4-join-terminal[data-drawn='true'] svg { transform: scaleX(1); }
        .s4-join-terminal svg line, .s4-join-terminal svg polygon { stroke: var(--accent-info); }
        .s4-join-terminal svg polygon { fill: var(--accent-info); }
        .s4-terminal-node span {
          font-family: var(--font-body);
          font-size: 16px;
          font-weight: 500;
          color: var(--text-secondary);
          text-align: center;
          max-width: 148px;
          line-height: 1.35;
        }
        .s4-close {
          text-align: center;
          padding: var(--space-5) 16px 0;
        }
        .s4-close-title {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(28px, 3vw, 40px);
          line-height: 1.15;
          color: var(--text-primary);
          margin: 0;
        }
        .s4-close-title em {
          font-style: italic;
          font-weight: 500;
          color: var(--text-secondary);
        }
        @media (max-width: 900px) {
          .s4-board { grid-template-columns: 1fr; grid-template-rows: auto; }
          .s4-def, .s4-def-reported, .s4-def-verified, .s4-local-col, .s4-bridge, .s4-terminal-block {
            grid-column: 1;
            grid-row: auto;
          }
          .s4-def { border-right: 0; padding: 0; }
          .s4-def-reported { order: 1; }
          .s4-local-col { order: 2; }
          .s4-def-verified { order: 3; border-top: 0; padding-top: var(--space-4); }
          .s4-bridge { order: 4; }
          .s4-terminal-block { order: 5; }
        }
        @media (max-width: 600px) {
          .s4-local {
            display: grid;
            grid-template-columns: 44px minmax(0, 1fr);
            width: min(100%, 320px);
            margin-inline: auto;
            align-items: center;
            justify-items: center;
            column-gap: 12px;
          }
          .s4-local .s4-node-unit { display: contents; }
          .s4-local .s4-node-unit > :first-child { grid-column: 1; }
          .s4-local .s4-node-label {
            grid-column: 2;
            justify-self: start;
            text-align: left;
            max-width: none !important;
            font-size: 18px !important;
            font-weight: 700 !important;
            color: var(--text-primary);
          }
          .s4-local .s4-join, .s4-dashed {
            grid-column: 1;
            width: 44px;
            height: 28px;
            margin: -10px 0;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .s4-local .s4-join svg line,
          .s4-local .s4-join svg polygon,
          .s4-dashed path { stroke: var(--accent-success); }
          .s4-local .s4-join svg polygon,
          .s4-dashed path:last-child { fill: var(--accent-success); }
          .s4-local .s4-join svg,
          .s4-dashed {
            width: 28px;
            height: 28px;
            transform: rotate(90deg) scaleX(0);
            transform-origin: left center;
          }
          .s4-local .s4-join[data-drawn='true'] svg,
          .s4-dashed[data-drawn='true'] { transform: rotate(90deg) scaleX(1); }
          .s4-bridge, .s4-terminal-block { grid-template-columns: 1fr; }
          .s4-bridge {
            display: grid;
            grid-template-columns: 44px minmax(0, 1fr);
            width: min(100%, 320px);
            margin: 0 auto;
            min-height: 56px;
            justify-items: center;
          }
          .s4-bridge svg { display: none; }
          .s4-bridge::before {
            content: "";
            grid-column: 1;
            width: 2px;
            height: 56px;
            background: var(--accent-info);
          }
          .s4-rail-terminal { grid-column: 1; justify-content: center; }
          .s4-terminal-block { margin-block: 28px; }
          .s4-terminal {
            grid-template-columns: minmax(0, 1fr) 44px minmax(0, 1fr);
            column-gap: 0;
            justify-items: center;
            align-items: start;
            padding-block: 18px;
          }
          .s4-terminal .s4-node-unit { justify-self: end; align-items: flex-end; }
          .s4-terminal .s4-node-unit .s4-node-label { text-align: right; }
          .s4-terminal-node { justify-self: start; align-items: flex-start; }
          .s4-terminal-node span { text-align: left; }
          .s4-join-terminal { margin: 11px 0 0; width: 44px; }
          .s4-terminal .s4-node-unit, .s4-join-terminal, .s4-terminal-node { grid-column: auto; }
        }
        @media (prefers-reduced-motion: reduce) {
          .s4-buffer-arc { animation: none; }
          .s4-local .s4-join svg, .s4-join-terminal svg { transform: scaleX(1); }
        }
        @media (prefers-reduced-motion: reduce) and (max-width: 600px) {
          .s4-local .s4-join svg, .s4-dashed { transform: rotate(90deg) scaleX(1); }
        }
      `}</style>
    </section>
  );
}
