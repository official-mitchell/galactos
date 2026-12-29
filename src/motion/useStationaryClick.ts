import { useRef, type MouseEvent, type PointerEvent } from "react"

export function useStationaryClick() {
  const pointer = useRef({ x: 0, y: 0, moved: false })

  return {
    pointerProps: {
      onPointerDownCapture: (event: PointerEvent) => {
        pointer.current = { x: event.clientX, y: event.clientY, moved: false }
      },
      onPointerMoveCapture: (event: PointerEvent) => {
        if (!event.buttons && event.pointerType === "mouse") return
        const start = pointer.current
        if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 6)
          start.moved = true
      },
    },
    isStationaryClick: (event: MouseEvent) =>
      event.detail === 0 ||
      (!pointer.current.moved && (window.getSelection()?.isCollapsed ?? true)),
  }
}

export function isOverText(x: number, y: number) {
  const range = document.caretRangeFromPoint?.(x, y)
  const node = range?.startContainer
  if (!range || node?.nodeType !== Node.TEXT_NODE) return false

  const offset = range.startOffset
  for (const index of [offset - 1, offset]) {
    if (index < 0 || index >= (node.textContent?.length ?? 0)) continue
    if (!node.textContent?.[index]?.trim()) continue
    range.setStart(node, index)
    range.setEnd(node, index + 1)
    const bounds = range.getBoundingClientRect()
    if (
      x >= bounds.left &&
      x <= bounds.right &&
      y >= bounds.top &&
      y <= bounds.bottom
    )
      return true
  }
  return false
}
