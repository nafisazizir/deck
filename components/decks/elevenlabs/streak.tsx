"use client"

import * as React from "react"

import type { LayerPreset } from "@/components/shaders/layers"
import { RECREATIONS } from "@/components/labs/streaks/recreations"
import {
  createStreakRenderer,
  type StreakRenderer,
} from "@/components/labs/streaks/renderer"
import { cn } from "@/lib/utils"

// One renderer for every streak on the page. The study shows the same slide
// as a stage and as a dozen thumbnails, and a GL context each would run into
// the browser's cap; the Labs renderer already draws into plain 2D canvases.
let shared: StreakRenderer | null | undefined
const waiting = new Set<() => void>()

function getRenderer() {
  if (shared === undefined) {
    shared = createStreakRenderer(() => {
      shared = undefined
      getRenderer()
      waiting.forEach((cb) => cb())
    })
  }
  return shared
}

export type StreakLook = (typeof RECREATIONS)[number]["id"]

// A still of one of the Labs streak looks, which were fitted to ElevenLabs'
// own gradient art. It is literal artwork like a photo, so it reads the same
// in both themes.
export function Streak({
  look,
  flip,
  layers,
  className,
}: {
  look: StreakLook
  flip?: boolean
  // Post layers in place of the look's own, such as another look's grain.
  layers?: LayerPreset[]
  className?: string
}) {
  const ref = React.useRef<HTMLCanvasElement>(null)
  const rec = RECREATIONS.find((r) => r.id === look)!

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    let frame = 0
    const draw = () => {
      const renderer = getRenderer()
      if (!renderer) return
      // The canvas sits inside a scaled slide: draw at its on-screen size
      // (the transform included), so a thumbnail costs a thumbnail's pixels.
      // Until the slide has been scaled the box is empty; try next frame.
      const rect = el.getBoundingClientRect()
      if (!rect.width) {
        frame = requestAnimationFrame(draw)
        return
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.max(1, Math.round(rect.width * dpr))
      const h = Math.max(1, Math.round(rect.height * dpr))
      if (el.width === w && el.height === h) return
      el.width = w
      el.height = h
      renderer.render(el.getContext("2d")!, w, h, rec.params, {
        samples: 24,
        layers: layers ?? rec.layers,
      })
    }
    const redraw = () => {
      el.width = 0
      draw()
    }
    draw()
    // The slide's outer box resizes, not the canvas, when the stage scales.
    const ro = new ResizeObserver(draw)
    const stage = el.closest("[data-slide-canvas]")
    if (stage) ro.observe(stage)
    waiting.add(redraw)
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      waiting.delete(redraw)
    }
  }, [rec, layers])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn(
        "absolute inset-0 size-full",
        flip && "-scale-x-100",
        className
      )}
    />
  )
}
