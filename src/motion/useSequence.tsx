import { useEffect, useRef, useState } from "react"
import { isMotionPaused, subscribeMotion } from "./store"
import { Pause, Play } from "lucide-react"

// Prerender every observation. Only start the clock in a visible, motion-enabled browser.
export function useSequence(
  delays: readonly number[],
  cycles = 1,
  repeat = false,
) {
  const ref = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const [paused, setPaused] = useState(false)
  const [cycle, setCycle] = useState(0)
  const [step, setStep] = useState(0)
  const [reading, setReading] = useState(false)
  const last = delays.length - 1
  useEffect(() => {
    setReady(true)
    const node = ref.current
    if (
      !node ||
      !window.IntersectionObserver ||
      ["final", "reduced"].includes(
        document.documentElement.dataset.motion ?? "",
      )
    )
      return
    const mq = matchMedia("(prefers-reduced-motion: reduce)")
    let inView = false
    const sync = () => {
      setVisible(inView && !document.hidden)
      setEnabled(!mq.matches && !isMotionPaused())
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        sync()
      },
      { rootMargin: "-8% 0px -8% 0px" },
    )
    sync()
    const unsubscribe = subscribeMotion(sync)
    observer.observe(node)
    mq.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)
    return () => {
      unsubscribe()
      observer.disconnect()
      mq.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [])
  const running =
    visible && enabled && !paused && !(step === last && (reading || !repeat))
  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => {
      if (step < last) setStep(step + 1)
      else {
        setStep(0)
        setCycle((c) => (c + 1) % cycles)
      }
    }, delays[step])
    return () => clearTimeout(timer)
  }, [step, delays, cycles, last, running])
  function select(index: number) {
    setCycle(index)
    setStep(last)
    setPaused(true)
  }
  return {
    ref,
    ready,
    cycle,
    select,
    step: enabled ? step : last,
    running,
    readingProps: {
      onMouseEnter: () => setReading(true),
      onMouseLeave: () => setReading(!!ref.current?.matches(":focus-within")),
      onFocus: () => setReading(true),
      onBlur: () => setReading(!!ref.current?.matches(":hover")),
    },
    control: enabled && (repeat || step < last) && (
      <button
        type="button"
        className="time-control"
        aria-label={paused ? "Resume animation" : "Pause animation"}
        onClick={() => {
          setPaused(!paused)
          if (paused) setReading(false)
        }}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    ),
  }
}
