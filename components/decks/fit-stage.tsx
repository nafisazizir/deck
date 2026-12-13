"use client"

import * as React from "react"

import { SlideCanvas, STAGE_H, STAGE_W } from "@/components/decks/slide-canvas"
import { cn } from "@/lib/utils"

// Letterboxes a slide inside whatever box it is given: as wide as fits while
// the 16:9 slide still fits the height, centred both ways.
export function FitStage({
  children,
  className,
  frameClassName,
}: {
  children: React.ReactNode
  className?: string
  frameClassName?: string
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [width, setWidth] = React.useState(0)

  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () =>
      setWidth(
        Math.floor(
          Math.min(el.clientWidth, (el.clientHeight * STAGE_W) / STAGE_H)
        )
      )
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn("flex min-h-0 items-center justify-center", className)}
    >
      {width > 0 && (
        <div style={{ width }} className={frameClassName}>
          <SlideCanvas>{children}</SlideCanvas>
        </div>
      )}
    </div>
  )
}
