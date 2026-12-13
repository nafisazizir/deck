import * as React from "react"

import { cn } from "@/lib/utils"

// The lecture's frame: a large title pinned top-left, nothing else in the
// chrome, and the content filling whatever is left below it.
export function GrokSlide({
  title,
  children,
  className,
  titleClassName,
}: {
  title?: React.ReactNode
  children?: React.ReactNode
  className?: string
  titleClassName?: string
}) {
  return (
    <div
      className={cn(
        "relative flex size-full flex-col overflow-hidden bg-background-100 px-10 pt-8 pb-10",
        className
      )}
    >
      {title && (
        <h2 className={cn("text-heading-64 text-gray-1000", titleClassName)}>
          {title}
        </h2>
      )}
      {children}
    </div>
  )
}

type BlobShape = "circle" | "triangle" | "square" | "drop" | "cloud"

const SHAPES: Record<BlobShape, React.ReactNode> = {
  circle: <circle cx="50" cy="50" r="50" />,
  triangle: (
    <path d="M50 4c6 0 10 4 14 11l32 58c6 11 0 23-14 23H18C4 96-2 84 4 73L36 15c4-7 8-11 14-11Z" />
  ),
  square: <rect x="4" y="4" width="92" height="92" rx="30" />,
  drop: <path d="M50 2c20 22 46 44 46 64a46 46 0 0 1-92 0C4 46 30 24 50 2Z" />,
  cloud: (
    <path d="M30 26a24 24 0 0 1 40 0 24 24 0 0 1 22 38 22 22 0 0 1-26 30 24 24 0 0 1-32 0A22 22 0 0 1 8 64a24 24 0 0 1 22-38Z" />
  ),
}

// The mascots: flat shapes in one hue with two pill eyes. The hue comes from
// the ramp (step 700, the high-contrast fill) so both themes keep them loud.
export function Blob({
  shape = "circle",
  className,
  eyes = "center",
}: {
  shape?: BlobShape
  className?: string
  eyes?: "center" | "left" | "none"
}) {
  const ex = eyes === "left" ? 30 : 42
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className={cn("absolute fill-purple-700", className)}
    >
      {SHAPES[shape]}
      {eyes !== "none" && (
        <g className="fill-white">
          <rect
            x={ex - 5}
            y="40"
            width="8"
            height="18"
            rx="4"
            transform={`rotate(-12 ${ex} 49)`}
          />
          <rect
            x={ex + 11}
            y="40"
            width="8"
            height="18"
            rx="4"
            transform={`rotate(-12 ${ex + 15} 49)`}
          />
        </g>
      )}
    </svg>
  )
}

// A dark code panel that stays dark in both themes: a .dark subtree flips the
// ramp underneath it, so the panel speaks the same tokens as the page.
export function CodePanel({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "dark rounded-xl border border-gray-alpha-400 bg-background-100 p-8",
        className
      )}
    >
      <pre className="text-label-16-mono whitespace-pre text-gray-1000">
        {children}
      </pre>
    </div>
  )
}

// Grey resting box: the diagrams' default node.
export function Node({
  children,
  className,
  accent,
}: {
  children: React.ReactNode
  className?: string
  accent?: "soft" | "solid"
}) {
  return (
    <div
      className={cn(
        "flex items-center rounded-sm border px-4 text-label-16",
        accent === "solid"
          ? "border-purple-700 bg-purple-700 text-white"
          : accent === "soft"
            ? "border-purple-600 bg-purple-100 text-purple-1000"
            : "border-gray-alpha-300 bg-gray-100 text-gray-1000",
        className
      )}
    >
      {children}
    </div>
  )
}
