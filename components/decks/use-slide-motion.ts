"use client"

import * as React from "react"

// Below this on-screen width the slide is a filmstrip thumbnail or a cover,
// so motion holds its finished frame instead of running a dozen loops.
const PLAY_WIDTH = 560

/**
 * Whether the slide holding `ref` should move: it is shown large (the stage,
 * the presenter's current slide, or the deck playing fullscreen) and the
 * reader allows motion.
 */
export function useSlideMotion(ref: React.RefObject<HTMLElement | null>) {
  const [playing, setPlaying] = React.useState(false)

  React.useEffect(() => {
    const canvas = ref.current?.closest("[data-slide-canvas]")
    if (!canvas) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () =>
      setPlaying(
        canvas.getBoundingClientRect().width >= PLAY_WIDTH && !reduce.matches
      )
    update()
    const ro = new ResizeObserver(update)
    ro.observe(canvas)
    reduce.addEventListener("change", update)
    return () => {
      ro.disconnect()
      reduce.removeEventListener("change", update)
    }
  }, [ref])

  return playing
}
