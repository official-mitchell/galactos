/* 2026-12-11: created. Wires every [data-replay="<selector>"] button to restart the CSS animations inside that element.
   Loaded only through the lazy PageTrace chunk, so the first script does not carry it. */
import { useEffect } from 'react'

export function ReplayButtons() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const button = (event.target as Element | null)?.closest<HTMLElement>('[data-replay]')
      if (!button) return
      const root = document.querySelector(button.dataset.replay ?? '')
      if (!root) return
      root.getAnimations({ subtree: true }).forEach((animation) => {
        animation.cancel()
        animation.play()
      })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
