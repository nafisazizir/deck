"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

// Every slide is authored on a fixed 1280×720 stage, the size the reference
// captures come in, so type roles and spacing can be read straight off the
// originals. The stage scales to whatever box it is given.
export const STAGE_W = 1280
export const STAGE_H = 720

export function SlideCanvas({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [scale, setScale] = React.useState(0)

  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setScale(el.clientWidth / STAGE_W)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-slide-canvas
      className={cn(
        "relative aspect-video w-full overflow-hidden bg-background-100",
        className
      )}
    >
      <div
        className="absolute start-0 top-0 origin-top-left"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          transform: `scale(${scale})`,
          visibility: scale ? "visible" : "hidden",
        }}
      >
        {children}
      </div>
    </div>
  )
}
