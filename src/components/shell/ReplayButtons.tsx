/* 2026-12-11: also adds .motion-on to every [data-motion-view] element when it first scrolls into view, so below-the-fold animations do not run at load.
   2026-12-11: created. Wires every [data-replay="<selector>"] button to restart the CSS animations inside that element.
   Loaded only through the lazy PageTrace chunk, so the first script does not carry it. */
import { useEffect } from 'react'

export function ReplayButtons() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('motion-on')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.4 },
    )
    document.querySelectorAll('[data-motion-view]').forEach((element) => observer.observe(element))

    const onClick = (event: MouseEvent) => {
      const button = (event.target as Element | null)?.closest<HTMLElement>('[data-replay]')
      if (!button) return
      const root = document.querySelector(button.dataset.replay ?? '')
      if (!root) return
      if (root.hasAttribute('data-motion-view') && !root.classList.contains('motion-on')) {
        root.classList.add('motion-on')
        return
      }
      root.getAnimations({ subtree: true }).forEach((animation) => {
        animation.cancel()
        animation.play()
      })
    }
    document.addEventListener('click', onClick)
    return () => {
      observer.disconnect()
      document.removeEventListener('click', onClick)
    }
  }, [])

  return null
}
