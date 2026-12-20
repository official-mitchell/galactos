/* 2026-12-20: Line drawings replace the cropped proof photographs.
   Each stage keeps the same scene: the reported record, the missing handoff, and the required check. */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  pathLength: 1,
}

export type ProofIconName =
  | 'revenue-reported'
  | 'revenue-actual'
  | 'revenue-verified'
  | 'knowledge-reported'
  | 'knowledge-actual'
  | 'knowledge-verified'

export function ProofIcon({ name, label }: { name: ProofIconName; label: string }) {
  return (
    <svg className="s5-icon" viewBox="0 0 220 96" role="img" aria-label={label}>
      {name === 'revenue-reported' ? <RevenueReported /> : null}
      {name === 'revenue-actual' ? <RevenueActual /> : null}
      {name === 'revenue-verified' ? <RevenueVerified /> : null}
      {name === 'knowledge-reported' ? <KnowledgeReported /> : null}
      {name === 'knowledge-actual' ? <KnowledgeActual /> : null}
      {name === 'knowledge-verified' ? <KnowledgeVerified /> : null}
    </svg>
  )
}

function RevenueReported() {
  return (
    <g>
      <rect x="28" y="10" width="164" height="76" rx="8" {...stroke} />
      <path d="M28 28h164" {...stroke} />
      <circle cx="42" cy="19" r="2.2" {...stroke} />
      <circle cx="52" cy="19" r="2.2" {...stroke} />
      <circle cx="62" cy="19" r="2.2" {...stroke} />
      <path d="M78 19h28" {...stroke} />
      <path d="M44 44h36M44 58h28" {...stroke} />
      <rect x="118" y="38" width="58" height="16" rx="4" {...stroke} />
      <path d="M128 46h12" {...stroke} />
      <rect x="118" y="60" width="58" height="16" rx="4" {...stroke} />
      <path d="M128 68h16" {...stroke} />
    </g>
  )
}

function RevenueActual() {
  return (
    <g>
      <rect x="12" y="8" width="132" height="80" rx="8" {...stroke} />
      <path d="M12 26h132" {...stroke} />
      <path d="M24 18h22" {...stroke} />
      <path d="M24 40h28M24 54h22" {...stroke} />
      <rect x="78" y="34" width="52" height="14" rx="3" className="s5-icon-gap" {...stroke} />
      <path d="M96 41h16" {...stroke} />
      <rect x="78" y="54" width="52" height="14" rx="3" {...stroke} />
      <path d="M90 61h18" {...stroke} />
      <rect x="154" y="42" width="54" height="42" rx="7" {...stroke} />
      <path d="M154 56h54" {...stroke} />
      <path d="M164 49h16" {...stroke} />
      <path d="M168 70h26" className="s5-icon-gap" {...stroke} />
    </g>
  )
}

function RevenueVerified() {
  return (
    <g>
      <rect x="10" y="16" width="96" height="64" rx="8" {...stroke} />
      <circle cx="28" cy="36" r="6" {...stroke} />
      <path d="M18 52c2-8 18-8 20 0" {...stroke} />
      <path d="M46 36h46" {...stroke} />
      <rect x="22" y="58" width="72" height="14" rx="3" {...stroke} />
      <path d="M34 65h28" {...stroke} />
      <rect x="114" y="16" width="96" height="64" rx="8" {...stroke} />
      <rect x="126" y="28" width="14" height="14" rx="2" {...stroke} />
      <path d="M130 26v4M136 26v4" {...stroke} />
      <path d="M148 36h48" {...stroke} />
      <rect x="126" y="58" width="72" height="14" rx="3" {...stroke} />
      <path d="M138 65h32" {...stroke} />
    </g>
  )
}

function KnowledgeReported() {
  return (
    <g>
      <rect x="36" y="10" width="148" height="76" rx="8" {...stroke} />
      <path d="M52 30h52" {...stroke} />
      <circle cx="164" cy="28" r="5" className="s5-icon-ok" {...stroke} />
      <path d="M52 48h112M52 60h96M52 72h72" {...stroke} />
    </g>
  )
}

function KnowledgeActual() {
  return (
    <g>
      <rect x="10" y="8" width="108" height="80" rx="8" {...stroke} />
      <path d="M10 26h108" {...stroke} />
      <path d="M22 18h28" {...stroke} />
      <path d="M22 40h80M22 68h64" {...stroke} />
      <path d="M22 54h72" className="s5-icon-gap" {...stroke} />
      <rect x="128" y="10" width="82" height="22" rx="5" {...stroke} />
      <path d="M140 21h28" {...stroke} />
      <rect x="128" y="37" width="82" height="22" rx="5" className="s5-icon-gap" {...stroke} />
      <path d="M140 48h28" {...stroke} />
      <rect x="128" y="64" width="82" height="22" rx="5" {...stroke} />
      <path d="M140 75h28" {...stroke} />
    </g>
  )
}

function KnowledgeVerified() {
  return (
    <g>
      <rect x="8" y="12" width="112" height="72" rx="8" {...stroke} />
      <path d="M20 28h52" {...stroke} />
      <rect x="20" y="38" width="88" height="16" rx="3" {...stroke} />
      <path d="M30 46h28" {...stroke} />
      <rect x="20" y="60" width="88" height="16" rx="3" {...stroke} />
      <path d="M30 68h28" {...stroke} />
      <rect x="128" y="12" width="84" height="72" rx="8" {...stroke} />
      <path d="M142 28h28" {...stroke} />
      <path d="M140 48l3 3 6-6" {...stroke} />
      <path d="M156 50h40" {...stroke} />
      <path d="M140 68l3 3 6-6" {...stroke} />
      <path d="M156 70h40" {...stroke} />
    </g>
  )
}
