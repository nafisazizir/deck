"use client"

import * as React from "react"

// Below this on-screen width the slide is a filmstrip thumbnail or a cover,
// so motion holds its finished frame instead of running a dozen loops.
const PLAY_WIDTH = 560

const StillContext = React.createContext(false)

// Holds every slide inside it on its finished frame, however large it is
// shown, as the PDF export does: a page cannot play a video or a loop.
export function StillSlides({ children }: { children: React.ReactNode }) {
  return <StillContext value={true}>{children}</StillContext>
}

export const useStillSlides = () => React.useContext(StillContext)

/**
 * Whether the slide holding `ref` should move: it is shown large (the stage,
 * the presenter's current slide, or the deck playing fullscreen), the reader
 * allows motion, and it is not inside StillSlides.
 */
export function useSlideMotion(ref: React.RefObject<HTMLElement | null>) {
  const still = useStillSlides()
  const [playing, setPlaying] = React.useState(false)

  React.useEffect(() => {
    const canvas = ref.current?.closest("[data-slide-canvas]")
    if (still || !canvas) return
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
  }, [ref, still])

  return playing
}
