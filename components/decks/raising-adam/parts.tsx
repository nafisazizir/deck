import * as React from "react"

import { cn } from "@/lib/utils"

// Nafis's deck template: Grok Bot's frame (title pinned top-left, black
// statement slides, a dark sweep for the cover) with ElevenLabs' type and
// surfaces (two-tone titles, numbered rounded panels, centred questions).
// Monochrome: emphasis is contrast, an inverted box or the full-contrast
// half of a title, never a hue. Nothing here is specific to one talk.
//
// Spacing scale: 40px margins on every edge, 48px from a title to its
// content, 12px between sibling panels, 24px inside a panel.

// Two-tone title: the claim in gray-1000, the rest in gray-900.
export function Title({
  first,
  second,
  className,
}: {
  first: React.ReactNode
  second?: React.ReactNode
  className?: string
}) {
  return (
    <h2 className={cn("text-heading-48", className)}>
      <span className="block text-gray-1000">{first}</span>
      {second && <span className="block text-gray-900">{second}</span>}
    </h2>
  )
}

// The default slide: page background, 40px margins, an optional two-tone
// title top-left and content stacked below it.
export function Frame({
  first,
  second,
  children,
  className,
}: {
  first?: React.ReactNode
  second?: React.ReactNode
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative flex size-full flex-col overflow-hidden bg-background-100 p-10",
        className
      )}
    >
      {first && <Title first={first} second={second} />}
      {children}
    </div>
  )
}

// A centred two-line question or claim on a plain slide, ElevenLabs style.
export function Centered({
  first,
  second,
  sub,
}: {
  first: React.ReactNode
  second: React.ReactNode
  sub?: React.ReactNode
}) {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-10 bg-background-100 p-10 text-center">
      <Title first={first} second={second} className="text-heading-56" />
      {sub && <p className="text-label-20 text-gray-900">{sub}</p>}
    </div>
  )
}

// The cover and closing field: Grok's soft grey sweep across a dark floor.
// A .dark subtree keeps it dark in both themes.
export function Sweep({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "dark relative flex size-full flex-col overflow-hidden bg-background-100 p-10",
        className
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 60% at 75% 95%, var(--ds-gray-alpha-500), transparent 60%), radial-gradient(80% 40% at 40% 110%, var(--ds-gray-alpha-300), transparent 70%), linear-gradient(to bottom, var(--ds-background-100), var(--ds-background-200))",
        }}
      />
      <div className="relative flex flex-1 flex-col">{children}</div>
    </div>
  )
}

// Black statement slide: one big line top-left, a short follow-up at the
// bottom. Stays black in both themes.
export function Statement({
  line,
  sub,
}: {
  line: React.ReactNode
  sub: React.ReactNode
}) {
  return (
    <div className="dark flex size-full flex-col bg-background-100 p-10">
      <h2 className="w-[56rem] text-heading-72 text-gray-1000">{line}</h2>
      <p className="mt-auto w-[48rem] text-copy-24 text-gray-900">{sub}</p>
    </div>
  )
}

// A rounded grey panel, the template's resting surface. `solid` inverts it
// for the one thing on the slide that matters most.
export function Panel({
  children,
  className,
  solid,
  style,
}: {
  children: React.ReactNode
  className?: string
  solid?: boolean
  style?: React.CSSProperties
}) {
  return (
    <div
      style={style}
      className={cn(
        "relative flex flex-col rounded-lg p-6",
        solid
          ? "bg-gray-1000 text-background-100"
          : "bg-gray-alpha-100 text-gray-1000",
        className
      )}
    >
      {children}
    </div>
  )
}

// A panel's two-digit index, top-left.
export function Index({ n, solid }: { n: number; solid?: boolean }) {
  return (
    <span
      className={cn(
        "text-label-20 tabular-nums",
        solid ? "text-gray-500" : "text-gray-900"
      )}
    >
      {String(n).padStart(2, "0")}
    </span>
  )
}

// A diagram box: hairline on the page, or inverted when `solid`.
export function Node({
  children,
  className,
  solid,
}: {
  children: React.ReactNode
  className?: string
  solid?: boolean
}) {
  return (
    <div
      className={cn(
        "flex items-center rounded-md border px-4 text-label-18",
        solid
          ? "border-gray-1000 bg-gray-1000 text-background-100"
          : "border-gray-alpha-400 bg-background-100 text-gray-1000",
        className
      )}
    >
      {children}
    </div>
  )
}

// A horizontal connector between flex items.
export function Wire({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("h-px w-8 shrink-0 bg-gray-alpha-500", className)}
    />
  )
}
