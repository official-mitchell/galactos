/* 2026-12-17: Groups fade once in reading order. The two entries inside a group follow a short beat later.
   2026-12-17: MAX-1547 three groups, two entries each. The six diagrams stay separate from the question and the control.
   2026-12-09: MAX-1542 text comes from homeCopy.failures.
   2026-12-09: v2 section 5. Six families, no mini diagrams. */
import { useEffect, useRef } from 'react'
import { homeCopy } from '../../content/copy'
import { prefersReducedMotion } from '../../motion/reduced'
import { storySectionProps } from '../../content/sections'

const text = homeCopy.failures

const art: Record<string, { src: string; width: number; height: number; alt: string }> = {
  Definition: {
    src: '/art/failures/definition.png',
    width: 458,
    height: 207,
    alt: 'A closed support ticket beside an unmet business obligation and a completion contract.',
  },
  Authority: {
    src: '/art/failures/authority.png',
    width: 451,
    height: 189,
    alt: 'A message and a refund request reaching a dashed external permission boundary.',
  },
  Judgment: {
    src: '/art/failures/judgment.png',
    width: 423,
    height: 220,
    alt: 'An outdated policy pointing at an authoritative policy and its sources.',
  },
  Execution: {
    src: '/art/failures/execution.png',
    width: 423,
    height: 176,
    alt: 'One intended refund splitting into a second, duplicate transaction.',
  },
  'Follow-through': {
    src: '/art/failures/follow-through.png',
    width: 482,
    height: 208,
    alt: 'A subscription leading to a scheduled renewal and an exception task.',
  },
  'Change and visibility': {
    src: '/art/failures/change-and-visibility.png',
    width: 482,
    height: 184,
    alt: 'A changed prompt, a missing check, a response, and a trace and regression book.',
  },
}

const groups = [
  ['Intent and authority', 'Definition', 'Authority'],
  ['Decision and action', 'Judgment', 'Execution'],
  ['Durability and assurance', 'Follow-through', 'Change and visibility'],
] as const

export function FailureMap() {
  const sectionRef = useRef<HTMLElement>(null)
  const byName = new Map(text.families.map((family) => [family[0], family]))

  useEffect(() => {
    const root = sectionRef.current
    if (!root || prefersReducedMotion()) return
    const groups = [...root.querySelectorAll<HTMLElement>('.fail-group')]
    const seen = new Set<HTMLElement>()
    const observer = new IntersectionObserver((entries) => {
      const fresh = entries
        .filter((entry) => entry.isIntersecting && !seen.has(entry.target as HTMLElement))
        .map((entry) => entry.target as HTMLElement)
        .sort((a, b) => groups.indexOf(a) - groups.indexOf(b))
      fresh.forEach((group, index) => {
        seen.add(group)
        const base = fresh.length > 1 ? index * 560 : 0
        group.style.setProperty('--in', `${base}ms`)
        group.querySelectorAll('li').forEach((item, itemIndex) => {
          item.style.setProperty('--in', `${base + itemIndex * 220}ms`)
        })
        group.classList.add('is-in')
      })
    }, { threshold: 0.2 })
    groups.forEach((group) => observer.observe(group))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="section-failures" className="fail-map" {...storySectionProps('section-failures')}>
      <div className="container-editorial">
        <h2>{text.headline}</h2>
        <div className="fail-groups">
          {groups.map(([group, left, right]) => (
            <section key={group} className="fail-group" aria-label={group}>
              <h3>{group}</h3>
              <ul>
                {[left, right].map((name) => {
                  const family = byName.get(name)
                  const plate = art[name]
                  if (!family || !plate) return null
                  const [, ask, example, control] = family
                  return (
                    <li key={name}>
                      <h4>{name}</h4>
                      <p className="fail-ask">{ask}</p>
                      <p className="fail-example"><span className="visually-hidden">{text.examplePrefix} </span>{example}</p>
                      <img src={plate.src} alt={plate.alt} width={plate.width} height={plate.height} />
                      <p className="fail-control"><span>{text.controlPrefix}</span> {control}</p>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
        <p className="fail-close">{text.closing}</p>
      </div>
      <style>{`
        .fail-map { padding: 88px 0; }
        .fail-map h2 {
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
        .fail-group h3 {
          margin: 0 0 14px;
          font-family: var(--font-display);
          font-size: 26px;
          font-weight: 650;
          letter-spacing: -0.02em;
        }
        .fail-group ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 22px; }
        .fail-group h4 { margin: 0 0 4px; font-size: 20px; font-weight: 700; }
        .fail-ask { margin: 0 0 4px; color: var(--text-secondary); }
        .fail-example {
          margin: 0 0 12px;
          color: hsl(16 72% 32%);
          font-style: italic;
          font-weight: 600;
        }
        .dark .fail-example { color: hsl(24 90% 74%); }
        .fail-group img {
          width: 100%;
          height: auto;
          display: block;
          background: hsl(40 24% 96%);
          border-radius: 12px;
        }
        .fail-control {
          margin: 12px 0 0;
          padding: 8px 12px;
          border-radius: 8px;
          background: color-mix(in srgb, var(--text-primary) 6%, var(--surface-base));
          font-size: 15px;
        }
        .fail-control span { font-weight: 700; }
        .fail-close { max-width: 68ch; margin: 22px 0 0; color: var(--text-secondary); }
        @media (prefers-reduced-motion: no-preference) {
          html.js:not([data-motion='reduced']):not([data-motion='final']) .fail-group.is-in,
          html.js:not([data-motion='reduced']):not([data-motion='final']) .fail-group.is-in li {
            animation: fail-in 560ms cubic-bezier(0.16, 1, 0.3, 1) both;
            animation-delay: var(--in, 0ms);
          }
        }
        @keyframes fail-in { from { opacity: 0.15; } to { opacity: 1; } }
        @media (min-width: 1000px) {
          .fail-groups { grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: start; }
        }
      `}</style>
    </section>
  )
}
