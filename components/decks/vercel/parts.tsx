import * as React from "react"

import { cn } from "@/lib/utils"

// The keynote's frame: black page, the "Ship" wordmark small top-left with
// its event tag, and one idea placed freely on the 1280×720 stage. The page
// is background-100 on the gray ramp, so the light theme gives a white deck.
export function ShipSlide({
  event,
  product,
  children,
  className,
}: {
  event: "25" | "LDN" | "NYC" | "SF"
  product?: React.ReactNode
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative size-full overflow-hidden bg-background-100 text-gray-1000",
        className
      )}
    >
      {children}
      <div className="absolute start-16 top-[58px] flex flex-col items-start">
        <div className="flex items-center gap-1">
          <span className="text-heading-32 text-gray-1000">
            {event === "25" ? "Vercel Ship" : "Ship"}
          </span>
          <Tag>{event}</Tag>
        </div>
        {product}
      </div>
    </div>
  )
}

// The boxed event tag beside the wordmark (LDN, NYC, SF, 25).
export function Tag({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        "rounded-sm border border-gray-1000 px-1 py-0.5 text-label-12-mono text-gray-1000",
        className
      )}
    >
      {children}
    </span>
  )
}

// Product lockups such as "AI (SDK)" and "AI (GATEWAY)": a word and an
// outlined pill badge.
export function ProductMark({
  name,
  badge,
  className,
  nameClassName = "text-heading-32",
}: {
  name: React.ReactNode
  badge?: string
  className?: string
  nameClassName?: string
}) {
  return (
    <span className={cn("flex items-center gap-1", className)}>
      <span className={cn("text-gray-1000", nameClassName)}>{name}</span>
      {badge && (
        <span className="rounded-full border border-gray-1000 px-1.5 text-label-12 text-gray-1000">
          {badge}
        </span>
      )}
    </span>
  )
}

// The Vercel triangle, filled from the ramp.
export function Triangle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 87"
      aria-hidden
      className={cn("fill-gray-1000", className)}
    >
      <path d="M50 0 100 87H0Z" />
    </svg>
  )
}

// Keynote numbers run far past the largest role. Rather than a raw font
// size, the role is set once and the line scaled up as a whole; the wrapper
// reserves the scaled line height so the layout below it stays honest.
export function Zoom({
  scale,
  lh = 72,
  align = "center",
  className,
  children,
}: {
  scale: number
  lh?: number
  align?: "start" | "center" | "end"
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "flex",
        align === "center" && "justify-center",
        align === "end" && "justify-end"
      )}
      style={{ height: lh * scale }}
    >
      <span
        className={cn("whitespace-nowrap", className)}
        style={{
          transform: `scale(${scale})`,
          transformOrigin: `${align === "start" ? "left" : align === "end" ? "right" : "center"} top`,
        }}
      >
        {children}
      </span>
    </div>
  )
}
