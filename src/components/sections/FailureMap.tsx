/* 2026-12-18: Phone concepts sit in two columns. Examples read as failures. Controls read as the fix.
   The waiting-indicator pause control is gone. Headings are title case.
   2026-12-18: Share desktop concept rows without moving the waiting indicator control.
   2026-12-17: MAX-1601 gives the six concepts line graphics and enforcement or waiting marks.
   2026-12-17: MAX-1594 nests the six concepts in Verification with ink examples and no standalone close.
   2026-12-17: MAX-1547 three groups, two entries each. The six diagrams stay separate from the question and the control.
   2026-12-09: MAX-1542 text comes from homeCopy.failures.
   2026-12-09: v2 section 5. Six families, no mini diagrams. */
import { homeCopy } from '../../content/copy'
import { V3LineIcon, V3StatusMark, type V3LineIconName } from '../V3LineIcon'

const text = homeCopy.failures

type Concept = (typeof text.families)[number][0]
const graphic: Record<Concept, { icon: V3LineIconName; enforcement?: true }> = {
  Definition: { icon: 'definition' },
  Authority: { icon: 'authority', enforcement: true },
  Judgment: { icon: 'judgment' },
  Execution: { icon: 'execution', enforcement: true },
  'Follow-Through': { icon: 'follow-through' },
  'Change and Visibility': { icon: 'change-visibility' },
}

const groups = [
  ['Intent and authority', 'Definition', 'Authority'],
  ['Decision and action', 'Judgment', 'Execution'],
  ['Durability and assurance', 'Follow-Through', 'Change and Visibility'],
] as const

function titleCase(value: string) {
  return value
    .split(/([\s-])/)
    .map((part, index) => {
      if (/^[\s-]$/.test(part) || (index > 0 && /^(and|or|of|the)$/i.test(part))) return part
      return part.charAt(0).toUpperCase() + part.slice(1)
    })
    .join('')
}

export function FailureMap() {
  const byName = new Map(text.families.map((family) => [family[0], family]))

  return (
    <section className="fail-map" aria-labelledby="verification-concepts-title">
        <h3 id="verification-concepts-title">{text.headline}</h3>
        <div className="fail-groups">
          {groups.map(([group, left, right]) => (
            <section key={group} className="fail-group" aria-label={titleCase(group)}>
              <h4>{titleCase(group)}</h4>
              <ul>
                {[left, right].map((name) => {
                  const family = byName.get(name)
                  const { icon, enforcement } = graphic[name]
                  if (!family) return null
                  const [, ask, example, control] = family
                  return (
                    <li key={name}>
                      <h5>{titleCase(name)}</h5>
                      <p className="fail-ask">{ask}</p>
                      <p className="fail-example">
                        <svg className="fail-error" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                          <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
                          <path d="M8 4.5v4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                          <circle cx="8" cy="11.2" r="0.8" fill="currentColor" />
                        </svg>
                        <span className="visually-hidden">{text.examplePrefix} </span>
                        <span>{example}</span>
                      </p>
                      <V3LineIcon className="fail-icon" name={icon} size={52} />
                      <p className="fail-control">
                        <span className="fail-fix" aria-hidden="true" />
                        <V3StatusMark status={enforcement ? 'confirmed' : 'waiting'} loop={name === 'Definition'} />
                        <span>{control}</span>
                      </p>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
      <style>{`
        .fail-map { padding-top: var(--space-6); }
        .fail-map > h3 {
          max-width: 18ch;
          margin: 0 0 28px;
          font-family: var(--font-display);
          font-size: clamp(36px, 4vw, 56px);
          font-weight: 650;
          letter-spacing: -0.03em;
          line-height: 1.05;
        }
        .fail-groups {
          display: grid;
          gap: 22px;
        }
        .fail-group {
          border: 1px solid var(--border-default);
          border-radius: 16px;
          background: var(--surface-raised);
          padding: 18px 16px 16px;
        }
        .fail-group h4 {
          margin: 0 0 14px;
          font-family: var(--font-display);
          font-size: 26px;
          font-weight: 650;
          letter-spacing: -0.02em;
        }
        .fail-group ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 22px; }
        .fail-group h5 { margin: 0 0 4px; font-size: 20px; font-weight: 700; }
        .fail-ask { margin: 0 0 4px; color: var(--text-secondary); }
        .fail-example {
          display: flex;
          align-items: flex-start;
          gap: 6px;
          margin: 8px 0 12px;
          color: var(--text-primary);
          font-weight: 400;
          line-height: 1.35;
        }
        .fail-error { display: none; flex: none; }
        .fail-icon { margin: 16px auto 0; }
        .fail-control {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 6px;
          margin: 8px 0 0;
          padding: 8px;
          border-radius: 8px;
          background: color-mix(in srgb, var(--text-primary) 6%, var(--surface-base));
          text-align: center;
          font-size: 15px;
        }
        .fail-fix { display: none; }
        @media (max-width: 700px) {
          .fail-group ul { grid-template-columns: 1fr 1fr; align-items: start; gap: 16px 10px; }
          .fail-group li { min-width: 0; }
          .fail-group h5, .fail-ask { text-align: center; }
          .fail-ask { font-size: 14px; }
          .fail-example {
            padding: 8px;
            border-radius: 8px;
            background: var(--tint-divergence);
            color: var(--accent-divergence);
            font-size: 14px;
            font-weight: 400;
            text-align: left;
          }
          .fail-error { display: block; margin-top: 1px; }
          .fail-control {
            flex-wrap: wrap;
            border: 1.5px solid var(--accent-success);
            background: color-mix(in srgb, var(--accent-success) 14%, var(--surface-base));
            color: color-mix(in srgb, var(--accent-success) 72%, var(--text-primary));
            font-weight: 650;
          }
          .fail-fix {
            display: grid;
            place-items: center;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: var(--accent-success);
            color: var(--on-accent);
          }
          .fail-fix::after {
            content: "";
            width: 7px;
            height: 4px;
            margin-top: -2px;
            border-left: 1.5px solid currentColor;
            border-bottom: 1.5px solid currentColor;
            transform: rotate(-45deg);
          }
        }
        @media (max-width: 700px) and (prefers-reduced-motion: no-preference) {
          html.js:not([data-motion='reduced']):not([data-motion='final']) .fail-group li:nth-child(2) .fail-icon {
            animation-delay: 180ms;
          }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .fail-fix,
          html.js:not([data-motion='reduced']):not([data-motion='final']) .fail-control .v3-status-mark {
            animation: fail-fix-in 420ms cubic-bezier(0.16, 1, 0.3, 1) both;
          }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .fail-control .v3-status-mark {
            animation-delay: 140ms;
          }
        }
        @keyframes fail-fix-in {
          from { opacity: 0; transform: scale(0.6); }
          to { opacity: 1; transform: none; }
        }
        @media (min-width: 1000px) {
          .fail-groups { grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: start; }
          @supports (grid-template-rows: subgrid) {
            .fail-groups { row-gap: 0; align-items: stretch; }
            .fail-group { display: grid; grid-row: span 3; grid-template-rows: subgrid; }
            .fail-group ul { grid-row: span 2; grid-template-rows: subgrid; }
          }
        }
      `}</style>
    </section>
  )
}
