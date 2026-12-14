import * as React from "react"

import { Baked } from "@/components/decks/baked"
import { Streak, type StreakLook } from "@/components/decks/elevenlabs/streak"
import { cn } from "@/lib/utils"

// Mati Staniszewski, ElevenLabs Summit NYC keynote, Nov 2026. Light, warm
// slides: large light-weight type, two-tone titles, and colour only from soft
// fields and blurred orbs. Inline gradients read the --ds-* ramp variables so
// they flip with the nearest .dark ancestor, not just with <html>.

type Field = "white" | "blush" | "amber" | "aurora"

const FIELDS: Record<Field, string> = {
  // The default slide: plain page white (black in dark). The lilac in the
  // stage recording is the camera's cast on the LED wall, not the deck.
  white: "var(--ds-background-100)",
  // The welcome card: cream in the top-left warming to peach and a soft
  // coral in the bottom-right corner.
  blush: [
    "radial-gradient(55% 70% at 100% 100%, color-mix(in oklch, var(--ds-amber-600) 55%, var(--ds-pink-500)), transparent 75%)",
    "radial-gradient(60% 70% at 0% 0%, var(--ds-amber-200), transparent 75%)",
    "linear-gradient(120deg, var(--ds-amber-200) 0%, color-mix(in oklch, var(--ds-amber-400) 70%, var(--ds-pink-300)) 60%, color-mix(in oklch, var(--ds-amber-500) 60%, var(--ds-pink-400)) 100%)",
  ].join(", "),
  // ElevenAI: yellow with one orange streak falling from the top.
  amber: [
    "linear-gradient(118deg, transparent 32%, color-mix(in oklch, var(--ds-amber-800) 70%, transparent) 42%, transparent 52%)",
    "radial-gradient(45% 70% at 0% 30%, color-mix(in oklch, var(--ds-green-500) 50%, transparent), transparent 70%)",
    "linear-gradient(120deg, var(--ds-amber-500) 0%, var(--ds-amber-500) 40%, var(--ds-amber-400) 100%)",
  ].join(", "),
  // The section field: indigo on the left, a black diagonal through the
  // middle, light lavender on the right. Always rendered inside .dark.
  aurora: [
    "radial-gradient(35% 45% at 30% 0%, color-mix(in oklch, var(--ds-purple-900) 50%, transparent), transparent 70%)",
    "radial-gradient(30% 50% at 95% 15%, color-mix(in oklch, var(--ds-blue-700) 70%, var(--ds-purple-700)), transparent 70%)",
    "linear-gradient(108deg, color-mix(in oklch, var(--ds-blue-800) 70%, var(--ds-purple-800)) 0%, color-mix(in oklch, var(--ds-blue-800) 50%, var(--ds-background-100)) 20%, var(--ds-background-100) 40%, color-mix(in oklch, var(--ds-blue-700) 40%, var(--ds-purple-700)) 60%, color-mix(in oklch, var(--ds-purple-900) 70%, var(--ds-blue-900)) 78%, color-mix(in oklch, var(--ds-blue-700) 50%, var(--ds-purple-700)) 100%)",
  ].join(", "),
}

// A full-bleed slide on one of the keynote's fields. The aurora field stays
// dark in both themes: it sits in a .dark subtree, so its text should be
// placed inside `Dark` too.
export function ElevenSlide({
  field = "white",
  streak,
  flip,
  children,
  className,
}: {
  field?: Field
  // A Labs streak look painted over the field; the field shows until the
  // shader has drawn, and stays as the fallback without WebGL.
  streak?: StreakLook
  flip?: boolean
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative size-full overflow-hidden bg-background-100",
        className
      )}
    >
      <div
        aria-hidden
        className={cn("absolute inset-0", field === "aurora" && "dark")}
        style={{ background: FIELDS[field] }}
      />
      {streak && (
        <Baked
          id={`elevenlabs/streak-${streak}${flip ? "-flipped" : ""}`}
          className="absolute inset-0"
        >
          <Streak look={streak} flip={flip} />
        </Baked>
      )}
      {children}
    </div>
  )
}

// A subtree on the dark ramp, for type that sits on an always-dark field.
export function Dark({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return <div className={cn("dark", className)}>{children}</div>
}

// The keynote's title: first part in Color 10, the rest in Color 9.
export function TwoTone({
  first,
  second,
  className,
  secondClassName,
}: {
  first: React.ReactNode
  second: React.ReactNode
  className?: string
  secondClassName?: string
}) {
  return (
    <h2 className={cn("text-heading-48", className)}>
      <span className="block text-gray-1000">{first}</span>
      <span className={cn("block text-gray-900", secondClassName)}>
        {second}
      </span>
    </h2>
  )
}

export type OrbTone = "violet" | "magenta" | "blue" | "citrus"

const lift = (v: string, p: number) =>
  `color-mix(in oklch, var(${v}) ${p}%, white)`
const sink = (v: string, p: number) =>
  `color-mix(in oklch, var(${v}) ${p}%, black)`

// Built from the 700/800 steps, which barely move between themes, mixed with
// literal white and black, so an orb reads the same on a light field and
// glows on a dark one.
const ORBS: Record<OrbTone, string> = {
  violet: [
    `radial-gradient(22% 55% at 42% 28%, ${lift("--ds-purple-700", 18)}, transparent 70%)`,
    `radial-gradient(22% 60% at 62% 60%, ${lift("--ds-blue-700", 35)}, transparent 70%)`,
    `radial-gradient(25% 45% at 88% 25%, ${sink("--ds-purple-800", 45)}, transparent 75%)`,
    `radial-gradient(35% 45% at 15% 85%, ${sink("--ds-blue-800", 60)}, transparent 75%)`,
    "linear-gradient(135deg, var(--ds-blue-700), var(--ds-purple-700))",
  ].join(", "),
  magenta: [
    `radial-gradient(25% 45% at 35% 30%, ${lift("--ds-pink-700", 25)}, transparent 70%)`,
    `radial-gradient(25% 40% at 70% 70%, ${lift("--ds-purple-700", 40)}, transparent 70%)`,
    `radial-gradient(35% 50% at 85% 20%, ${sink("--ds-purple-800", 55)}, transparent 75%)`,
    `radial-gradient(30% 40% at 15% 80%, ${sink("--ds-purple-800", 70)}, transparent 75%)`,
    "linear-gradient(135deg, var(--ds-pink-700), var(--ds-purple-800))",
  ].join(", "),
  blue: [
    `radial-gradient(25% 50% at 55% 35%, ${lift("--ds-blue-700", 25)}, transparent 70%)`,
    `radial-gradient(30% 40% at 25% 75%, ${lift("--ds-purple-700", 45)}, transparent 70%)`,
    `radial-gradient(30% 45% at 85% 60%, ${sink("--ds-blue-800", 80)}, transparent 75%)`,
    `linear-gradient(135deg, ${lift("--ds-blue-700", 60)}, ${lift("--ds-purple-700", 70)})`,
  ].join(", "),
  citrus: [
    `radial-gradient(35% 35% at 30% 25%, var(--ds-green-700), transparent 70%)`,
    `radial-gradient(30% 35% at 20% 80%, ${lift("--ds-pink-700", 15)}, transparent 70%)`,
    `radial-gradient(25% 30% at 65% 70%, var(--ds-amber-800), transparent 70%)`,
    `radial-gradient(25% 35% at 80% 30%, ${lift("--ds-amber-700", 40)}, transparent 70%)`,
    "linear-gradient(135deg, var(--ds-amber-700), var(--ds-amber-700))",
  ].join(", "),
}

export function Orb({
  tone = "violet",
  className,
  blur = 16,
}: {
  tone?: OrbTone
  className?: string
  blur?: number
}) {
  return (
    <div
      aria-hidden
      className={cn("absolute overflow-hidden rounded-full", className)}
    >
      <div
        className="absolute -inset-[15%]"
        style={{ background: ORBS[tone], filter: `blur(${blur}px)` }}
      />
    </div>
  )
}
