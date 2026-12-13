"use client"

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"

import { cn } from "@/lib/utils"

interface StageState {
  /** Shown large and motion allowed: timelines run. */
  playing: boolean
  /** Thumbnails and reduced motion: figures render their finished frame. */
  still: boolean
}

const StageContext = createContext<StageState>({ playing: false, still: true })

export const useStage = () => useContext(StageContext)

// Below this on-screen width the slide is a filmstrip thumbnail or a cover,
// so the phone holds its last frame instead of running a dozen loops.
const PLAY_WIDTH = 560

/**
 * Runs the figure inside it when its slide is shown large: the stage, the
 * presenter's current slide, or the deck playing fullscreen.
 */
export function Stage({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<StageState>({
    playing: false,
    still: true,
  })

  useEffect(() => {
    const canvas = ref.current?.closest("[data-slide-canvas]")
    if (!canvas) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => {
      const large = canvas.getBoundingClientRect().width >= PLAY_WIDTH
      const play = large && !reduce.matches
      setState((s) =>
        s.playing === play ? s : { playing: play, still: !play }
      )
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(canvas)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={ref} className={cn("relative", className)}>
      <StageContext.Provider value={state}>{children}</StageContext.Provider>
    </div>
  )
}

/**
 * A scripted sequence: `times` are the ms (from the start) at which each
 * step lands. Returns how many steps have landed. Runs while the stage is
 * playing, holds where it is when it scrolls away, and loops after `rest` ms
 * on the last frame. Reduced motion jumps straight to the end.
 */
export function useTimeline(times: readonly number[], rest = 3200) {
  const { playing, still } = useStage()
  const [step, setStep] = useState(0)
  const end = times.length

  useEffect(() => {
    if (!playing) return
    const delay =
      step < end ? times[step] - (step > 0 ? times[step - 1] : 0) : rest
    const id = setTimeout(() => setStep(step < end ? step + 1 : 0), delay)
    return () => clearTimeout(id)
  }, [playing, step, end, times, rest])

  return still ? end : step
}

/** Seconds counted up while `running`, from `from`. */
export function useCounter(running: boolean, from = 0) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!running) return
    const t0 = Date.now()
    const id = setInterval(
      () => setN(Math.floor((Date.now() - t0) / 1000)),
      250
    )
    return () => {
      clearInterval(id)
      setN(0)
    }
  }, [running])
  return running ? from + n : from
}

export const clock = (s: number) =>
  `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
