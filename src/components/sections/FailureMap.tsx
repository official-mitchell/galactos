/* 2026-12-18: Share desktop concept rows without moving the waiting indicator control.
   2026-12-17: MAX-1601 gives the six concepts line graphics and enforcement or waiting marks.
   2026-12-17: MAX-1594 nests the six concepts in Verification with ink examples and no standalone close.
   2026-12-17: MAX-1547 three groups, two entries each. The six diagrams stay separate from the question and the control.
   2026-12-09: MAX-1542 text comes from homeCopy.failures.
   2026-12-09: v2 section 5. Six families, no mini diagrams. */
import { useState } from 'react'
import { homeCopy } from '../../content/copy'
import { V3LineIcon, V3StatusMark, type V3LineIconName } from '../V3LineIcon'

const text = homeCopy.failures

type Concept = (typeof text.families)[number][0]
const graphic: Record<Concept, { icon: V3LineIconName; enforcement?: true }> = {
  Definition: { icon: 'definition' },
  Authority: { icon: 'authority', enforcement: true },
  Judgment: { icon: 'judgment' },
  Execution: { icon: 'execution', enforcement: true },
  'Follow-through': { icon: 'follow-through' },
  'Change and visibility': { icon: 'change-visibility' },
}

const groups = [
  ['Intent and authority', 'Definition', 'Authority'],
  ['Decision and action', 'Judgment', 'Execution'],
  ['Durability and assurance', 'Follow-through', 'Change and visibility'],
] as const

export function FailureMap() {
  const byName = new Map(text.families.map((family) => [family[0], family]))
  const [paused, setPaused] = useState(false)

  return (
    <section className="fail-map" aria-labelledby="verification-concepts-title">
        <h3 id="verification-concepts-title">{text.headline}</h3>
        <div className="fail-groups">
          {groups.map(([group, left, right]) => (
            <section key={group} className="fail-group" aria-label={group}>
              <h4>{group}</h4>
              <ul>
                {[left, right].map((name) => {
                  const family = byName.get(name)
                  const { icon, enforcement } = graphic[name]
                  if (!family) return null
                  const [, ask, example, control] = family
                  return (
                    <li key={name}>
                      <h5>{name}</h5>
                      <p className="fail-ask">{ask}</p>
                      <p className="fail-example"><span className="visually-hidden">{text.examplePrefix} </span>{example}</p>
                      <V3LineIcon className="fail-icon" name={icon} size={52} />
                      <p className="fail-control">
                        <V3StatusMark status={enforcement ? 'confirmed' : 'waiting'} loop={name === 'Definition' && !paused} />
                        <span>{control}</span>
                      </p>
                      {name === 'Definition' && (
                        <div className="fail-motion">
                          <button className="motion-toggle" type="button" onClick={() => setPaused(!paused)}>
                            {paused ? 'Resume' : 'Pause'} waiting indicator
                          </button>
                        </div>
                      )}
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
          margin: 0 0 12px;
          color: var(--text-primary);
          font-weight: 600;
        }
        .fail-icon { margin: 16px auto 0; }
        .fail-control {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 4px;
          margin: 8px 0 0;
          padding: 8px;
          border-radius: 8px;
          background: color-mix(in srgb, var(--text-primary) 6%, var(--surface-base));
          text-align: center;
          font-size: 15px;
        }
        .fail-motion { display: none; }
        @media (prefers-reduced-motion: no-preference) {
          html.js:not([data-motion='reduced']):not([data-motion='final']) .fail-motion { display: flex; justify-content: center; margin-top: 8px; }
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
