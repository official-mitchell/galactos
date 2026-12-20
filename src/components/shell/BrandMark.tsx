/* 2026-12-20: Galactos G-and-orbit mark for lockups next to the wordmark.
   Light pages use the navy mark. Dark pages and the always-dark footer use the white mark. */
import './BrandMark.css'

const MARK_WIDTH = 157
const MARK_HEIGHT = 128

export function BrandMark({
  tone = 'auto',
  height = 28,
}: {
  tone?: 'auto' | 'on-dark'
  height?: number
}) {
  const width = Math.round((height * MARK_WIDTH) / MARK_HEIGHT)

  if (tone === 'on-dark') {
    return (
      <img
        className="brand-mark"
        src="/brand/galactos-mark-white.png"
        alt=""
        width={width}
        height={height}
        style={{ height }}
        aria-hidden="true"
      />
    )
  }

  return (
    <span className="brand-mark-pair" aria-hidden="true">
      <img
        className="brand-mark brand-mark-light"
        src="/brand/galactos-mark-navy.png"
        alt=""
        width={width}
        height={height}
        style={{ height }}
      />
      <img
        className="brand-mark brand-mark-dark"
        src="/brand/galactos-mark-white.png"
        alt=""
        width={width}
        height={height}
        style={{ height }}
      />
    </span>
  )
}
