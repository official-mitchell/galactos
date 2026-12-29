import { useEffect, useRef, useState } from "react"
import { isMotionPaused, subscribeMotion } from "./store"
import { Pause, Play } from "lucide-react"

// Prerender every observation. Only start the clock in a visible, motion-enabled browser.
export function useSequence(
  delays: readonly number[],
  restartSelected = false,
  hold = false,
  selectionCount = 1,
) {
  const ref = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const [paused, setPaused] = useState(false)
  const [cycle, setCycle] = useState(0)
  const [step, setStep] = useState(0)
  const [run, setRun] = useState(0)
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
  const inMotion = visible && enabled && !paused && !hold
  const running = inMotion && !(step === last && !restartSelected)
  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => {
      if (step < last) setStep(step + 1)
      else {
        setStep(0)
        if (selectionCount > 1)
          setCycle((index) => (index + 1) % selectionCount)
        setRun((count) => count + 1)
      }
    }, delays[step])
    return () => clearTimeout(timer)
  }, [step, delays, last, running, run, selectionCount])
  function select(index: number) {
    setCycle(index)
    setStep(restartSelected ? 0 : last)
    setPaused(!restartSelected)
    setRun((count) => count + 1)
  }
  return {
    ref,
    ready,
    enabled,
    inMotion,
    paused,
    togglePaused: () => setPaused((current) => !current),
    cycle,
    select,
    step: enabled ? step : last,
    running,
    run,
    control: enabled && (restartSelected || step < last) && (
      <button
        type="button"
        className="time-control"
        aria-label={paused ? "Resume animation" : "Pause animation"}
        onClick={() => {
          setPaused(!paused)
        }}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    ),
  }
}
