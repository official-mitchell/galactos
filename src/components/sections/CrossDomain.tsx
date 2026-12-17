/* 2026-12-17: MAX-1021. No eyebrow, a larger heading, and cards that fill their space.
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
import React, { useEffect, useRef, useState } from 'react';
import { trackSectionView } from '../../analytics/track';
import { storySectionProps } from '../../content/sections';
import { prefersReducedMotion } from '../../motion/reduced';
import { Evidence } from '../Evidence';

/* ── Data ── */
const MODULES = [
  {
    id: 'support',
    index: '01',
    domain: 'Support',
    subtitle: 'Cancellation and refund',
    motif: 'support' as const,
    reported: '"Refund issued."',
    actual:
      'The refund request was accepted, but settlement failed or the subscription remained active.',
    verified:
      'The authoritative payment and subscription states confirm the requested remedy.',
  },
  {
    id: 'revenue',
    index: '02',
    domain: 'Revenue',
    subtitle: 'Lead routing and follow-up',
    motif: 'revenue' as const,
    reported: '"Lead qualified and routed."',
    actual:
      'The lead was classified correctly, but ownership failed to propagate or no follow-up was created.',
    verified:
      'The correct owner receives the lead and the required downstream action exists in the CRM.',
  },
  {
    id: 'knowledge',
    index: '03',
    domain: 'Knowledge',
    subtitle: 'Answer generation and citation',
    motif: 'knowledge' as const,
    reported: '"Answer generated."',
    actual:
      'The response relied on obsolete, conflicting, or unauthorized source material.',
    verified:
      'The answer uses the correct authoritative source set, version, and permissions.',
  },
] as const;

type MotifType = 'support' | 'revenue' | 'knowledge';

function PlateIcon({ type }: { type: MotifType }) {
  if (type === 'support') {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M4 7a4 4 0 0 1 8 0v2H4V7Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M3 9h2v3H3a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1Zm10 0h-2v3h2a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1Z" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }
  if (type === 'revenue') {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <ellipse cx="8" cy="4" rx="5" ry="2" stroke="currentColor" strokeWidth="1.2" />
        <path d="M3 4v4c0 1.1 2.2 2 5 2s5-.9 5-2V4" stroke="currentColor" strokeWidth="1.2" />
        <path d="M3 8v4c0 1.1 2.2 2 5 2s5-.9 5-2V8" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 2 14 5 8 8 2 5 8 2Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M2 8l6 3 6-3M2 11l6 3 6-3" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/* ── Single row inside a specimen module ── */
function SpecimenRow({
  label,
  text,
  tone,
  italic,
  resolved,
  last,
}: {
  label: string;
  text: string;
  tone: 'reported' | 'actual' | 'verified';
  italic?: boolean;
  resolved: boolean;
  last?: boolean;
}) {
  const color =
    tone === 'reported'
      ? 'var(--accent-success)'
      : tone === 'actual'
        ? 'var(--accent-divergence)'
        : 'var(--accent-info)';
  return (
    <div
      data-row={label}
      className={`s5-row${tone === 'actual' ? ' is-actual' : ''}`}
      style={{ opacity: resolved ? 1 : 0.28 }}
    >
      <div className="s5-rail">
        <span className="s5-mark" aria-hidden="true" style={{ background: color }}>
          {tone === 'actual' ? '×' : '✓'}
        </span>
        {!last && (
          <span aria-hidden="true" style={{ width: 1.5, flex: 1, minHeight: 18, marginTop: 4, background: color, opacity: 0.45 }} />
        )}
      </div>
      <div>
        <div className="s5-row-label" style={{ color }}>{label}</div>
        <p
          className="s5-row-copy"
          style={{ fontStyle: italic ? 'italic' : 'normal' }}
        >
          {text}
        </p>
      </div>
    </div>
  );
}

/* ── Specimen module card ── */
function SpecimenModule({
  module,
  moduleVisible,
  rowsResolved,
}: {
  module: typeof MODULES[number];
  moduleVisible: boolean;
  rowsResolved: boolean[];
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-plate={module.id}
      className="s5-card"
      style={{
        borderColor: hovered ? 'var(--text-primary)' : undefined,
        opacity: moduleVisible ? 1 : 0,
        transform: moduleVisible ? 'none' : 'translateY(10px)',
      }}
    >
      <div className="s5-card-head">
        <span className="s5-icon" aria-hidden="true">
          <PlateIcon type={module.motif} />
        </span>
        <div>
          <div className="s5-domain">{module.domain}</div>
          <div className="s5-sub">{module.subtitle}</div>
        </div>
      </div>
      <div className="s5-rows">
        <SpecimenRow label="Reported" text={module.reported} tone="reported" italic resolved={rowsResolved[0]} />
        <SpecimenRow label="Actual" text={module.actual} tone="actual" resolved={rowsResolved[1]} />
        <SpecimenRow label="Verified" text={module.verified} tone="verified" resolved={rowsResolved[2]} last />
      </div>
      {module.id === 'support' && (
        <Evidence
          id="E9"
          plate="support"
          kind="VENDOR · 2026"
          label="A help-desk vendor separates contained resolutions from resolutions that pass an extra check."
          href="https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers"
        />
      )}
    </div>
  );
}

const FULL: boolean[][] = [
  [true, true, true],
  [true, true, true],
  [true, true, true],
];

/* ── Section 5 ── */
export function CrossDomain({ omitRefund = false }: { omitRefund?: boolean } = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [moduleVisible, setModuleVisible] = useState([true, true, true]);
  const [rowsResolved, setRowsResolved] = useState<boolean[][]>(FULL);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    trackSectionView('s5_view');
    if (prefersReducedMotion()) return;
    const shown = MODULES.map((module, index) => (omitRefund && module.id === 'support' ? -1 : index)).filter((index) => index >= 0);
    setModuleVisible(MODULES.map((_, index) => !shown.includes(index)));
    setRowsResolved(MODULES.map(() => [false, false, false]));
    const entered = shown.map(() => false);
    const started = shown.map(() => false);
    const timers: number[] = [];
    const reveal = (slot: number) => {
      if (started[slot] || !entered[slot]) return;
      if (slot > 0 && !started[slot - 1]) return;
      started[slot] = true;
      const index = shown[slot];
      setModuleVisible((prev) => prev.map((value, i) => (i === index ? true : value)));
      [0, 1, 2].forEach((row) => {
        timers.push(window.setTimeout(() => {
          setRowsResolved((prev) => prev.map((rows, i) => (
            i === index ? rows.map((value, ri) => (ri === row ? true : value)) : rows
          )));
          if (row === 2) reveal(slot + 1);
        }, 520 + row * 780));
      });
    };
    const observers = shown.map((index, slot) => {
      const node = root.querySelector(`[data-plate="${MODULES[index].id}"]`);
      if (!node) return null;
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        entered[slot] = true;
        reveal(slot);
      }, { threshold: 0.12 });
      observer.observe(node);
      return observer;
    });
    return () => {
      observers.forEach((observer) => observer?.disconnect());
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [omitRefund]);

  return (
    <section
      ref={sectionRef}
      id="section-proof"
      {...storySectionProps('section-proof')}
      data-plates={rowsResolved.every((rows) => rows.every(Boolean)) ? 'complete' : 'drawing'}
      style={{ backgroundColor: 'var(--surface-base)' }}
    >
      <div className="container-editorial">
        <h2 className="s5-headline">
          This problem appears anywhere AI <em>crosses systems.</em>
        </h2>
        <p className="text-lede" style={{ marginTop: 0, marginBottom: 40, maxWidth: 640 }}>
          Work can look complete in one system, while the real business outcome tells a different story.
        </p>
        <div className={omitRefund ? 's5-grid s5-grid--pair' : 's5-grid'}>
          {MODULES.map((module, i) => omitRefund && module.id === 'support' ? null : (
            <SpecimenModule
              key={module.id}
              module={module}
              moduleVisible={moduleVisible[i]}
              rowsResolved={rowsResolved[i]}
            />
          ))}
        </div>
      </div>
      <style>{`
        #section-proof { padding: 120px 0; }
        @media (min-width: 1280px) {
          #section-proof { padding: 88px 0; }
        }
        .s5-headline {
          margin: 0 0 18px;
          max-width: 14em;
          color: var(--text-primary);
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(40px, 4.8vw, 80px);
          line-height: 1.05;
          letter-spacing: -0.02em;
        }
        .s5-headline em {
          font-style: italic;
          font-weight: 400;
          color: var(--text-secondary);
        }
        .s5-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          align-items: stretch;
        }
        .s5-grid--pair { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .s5-card {
          position: relative;
          display: flex;
          flex-direction: column;
          min-width: 0;
          background: var(--surface-raised);
          border: 1px solid var(--border-default);
          border-radius: 12px;
          padding: 28px 24px 32px;
          transition: opacity 420ms ease, transform 420ms ease, border-color 160ms ease;
        }
        .s5-card-head { display: flex; gap: 16px; align-items: flex-start; margin-bottom: 28px; }
        .s5-rows { flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; }
        .s5-icon {
          width: 48px;
          height: 48px;
          border-radius: 8px;
          background: var(--surface-base);
          display: grid;
          place-items: center;
          color: var(--text-secondary);
          flex: 0 0 48px;
        }
        .s5-icon svg { width: 28px; height: 28px; }
        .s5-domain {
          font-family: var(--font-display);
          font-weight: 650;
          font-size: 28px;
          line-height: 1.15;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .s5-sub {
          margin-top: 6px;
          font-family: var(--font-body);
          font-size: 18px;
          line-height: 1.35;
          color: var(--text-secondary);
        }
        .s5-row { display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 14px; padding: 14px 0; transition: opacity 280ms ease; }
        .s5-row.is-actual { margin: 6px 0; padding: 16px 12px; border-radius: 8px; background: color-mix(in srgb, var(--accent-divergence) 10%, transparent); }
        .s5-rail { display: flex; flex-direction: column; align-items: center; }
        .s5-mark {
          width: 22px; height: 22px; border-radius: 50%;
          color: var(--on-accent); font-size: 14px; line-height: 22px; text-align: center; font-weight: 700;
        }
        .s5-row-label {
          margin-bottom: 6px;
          font-family: var(--font-body);
          font-weight: 650;
          font-size: 16px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .s5-row-copy {
          margin: 0;
          font-family: var(--font-body);
          font-weight: 400;
          font-size: 18px;
          line-height: 1.4;
          color: var(--text-primary);
        }
        @media (min-width: 1000px) {
          .s5-card { padding: 36px 32px 40px; }
          .s5-domain { font-size: 48px; }
          .s5-sub { font-size: 39px; line-height: 1.25; }
          .s5-row { grid-template-columns: 48px minmax(0, 1fr); gap: 18px; padding: 22px 0; }
          .s5-mark { width: 36px; height: 36px; font-size: 20px; line-height: 36px; }
          .s5-row-label { font-size: 36px; letter-spacing: 0.04em; }
          .s5-row-copy { font-size: 42px; line-height: 1.28; }
          .s5-icon { width: 64px; height: 64px; flex-basis: 64px; }
          .s5-icon svg { width: 36px; height: 36px; }
        }
        @media (max-width: 1099px) {
          .s5-grid, .s5-grid--pair { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
