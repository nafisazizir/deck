"use client"

import * as React from "react"
import Link from "next/link"
import {
  IconArrowLeft,
  IconArrowsMaximize,
  IconChevronLeft,
  IconChevronRight,
  IconMoon,
  IconSun,
} from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { getPack } from "@/components/decks/packs"
import { SlideCanvas } from "@/components/decks/slide-canvas"
import { useDeckTheme } from "@/components/decks/use-deck-theme"
import { cn } from "@/lib/utils"

type Mode = "compare" | "clone" | "original"

const MODES: { value: Mode; label: string; key: string }[] = [
  { value: "compare", label: "Side by side", key: "1" },
  { value: "clone", label: "Clone", key: "2" },
  { value: "original", label: "Original", key: "3" },
]

export function ThemeButton() {
  const [theme, setTheme] = useDeckTheme()
  const next = theme === "dark" ? "light" : "dark"
  return (
    <Button
      variant="outline"
      size="icon"
      aria-label={`Switch to ${next} theme`}
      onClick={() => setTheme(next)}
    >
      {theme === "dark" ? <IconSun /> : <IconMoon />}
    </Button>
  )
}

function pad(n: number) {
  return String(n).padStart(2, "0")
}

// One pack, one slide at a time: the ziiz clone beside the capture it was
// built from. Arrow keys step, 1 to 3 switch the view, T flips the theme and
// F presents the clone fullscreen. The slide number lives in the hash so a
// link lands on the slide it names.
export function DeckViewer({ slug }: { slug: string }) {
  const pack = getPack(slug)!
  const total = pack.slides.length
  const [index, setIndex] = React.useState(0)
  const [mode, setMode] = React.useState<Mode>("compare")
  const [theme, setTheme] = useDeckTheme()
  const presentRef = React.useRef<HTMLDivElement>(null)
  const stripRef = React.useRef<HTMLOListElement>(null)

  React.useEffect(() => {
    const fromHash = () => {
      const n = Number(window.location.hash.slice(1))
      if (Number.isInteger(n) && n >= 1 && n <= total) setIndex(n - 1)
    }
    fromHash()
    window.addEventListener("hashchange", fromHash)
    return () => window.removeEventListener("hashchange", fromHash)
  }, [total])

  const go = React.useCallback(
    (n: number) => {
      const next = Math.min(Math.max(n, 0), total - 1)
      setIndex(next)
      history.replaceState(null, "", `#${next + 1}`)
    },
    [total]
  )

  React.useEffect(() => {
    stripRef.current
      ?.querySelector<HTMLElement>(`[data-index="${index}"]`)
      ?.scrollIntoView({
        block: "nearest",
        inline: "center",
        behavior: "smooth",
      })
  }, [index])

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.target instanceof HTMLElement && e.target.closest("input,textarea"))
        return
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault()
        go(index + 1)
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault()
        go(index - 1)
      } else if (e.key === "Home") go(0)
      else if (e.key === "End") go(total - 1)
      else if (e.key === "t") setTheme(theme === "dark" ? "light" : "dark")
      else if (e.key === "f") presentRef.current?.requestFullscreen()
      else {
        const m = MODES.find((m) => m.key === e.key)
        if (m) setMode(m.value)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [go, index, total, theme, setTheme])

  const slide = pack.slides[index]
  const Clone = slide.Clone

  return (
    <div className="flex min-h-screen flex-col gap-6 px-5 pt-8 pb-10 md:px-8">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <Button
          variant="ghost"
          size="sm"
          render={<Link href="/" />}
          nativeButton={false}
        >
          <IconArrowLeft data-icon="inline-start" />
          Deck study
        </Button>
        <h1 className="text-heading-20 text-gray-1000">{pack.name}</h1>
        <span className="text-label-14-mono text-gray-900 tabular-nums">
          {pad(index + 1)} / {pad(total)}
        </span>
        <div className="ms-auto flex items-center gap-2">
          <ToggleGroup
            variant="outline"
            size="sm"
            spacing={0}
            value={[mode]}
            onValueChange={(v: unknown[]) => v[0] && setMode(v[0] as Mode)}
          >
            {MODES.map((m) => (
              <ToggleGroupItem key={m.value} value={m.value}>
                {m.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <ThemeButton />
          <Button
            variant="outline"
            size="icon"
            aria-label="Present the clone fullscreen"
            onClick={() => presentRef.current?.requestFullscreen()}
          >
            <IconArrowsMaximize />
          </Button>
        </div>
      </header>

      <div
        className={cn(
          "grid items-start gap-4",
          mode === "compare" ? "lg:grid-cols-2" : "mx-auto w-full max-w-6xl"
        )}
      >
        {mode !== "original" && (
          <figure className="flex flex-col gap-2">
            <figcaption className="flex items-center gap-2 text-label-13 text-gray-900">
              <span className="size-2 rounded-full bg-blue-700" />
              ziiz clone · {theme}
            </figcaption>
            <div
              ref={presentRef}
              className="overflow-hidden rounded-lg border border-gray-alpha-400 [&:fullscreen]:flex [&:fullscreen]:items-center [&:fullscreen]:rounded-none [&:fullscreen]:border-0 [&:fullscreen]:bg-black"
            >
              <SlideCanvas>
                <Clone />
              </SlideCanvas>
            </div>
          </figure>
        )}
        {mode !== "clone" && (
          <figure className="flex flex-col gap-2">
            <figcaption className="flex items-center gap-2 text-label-13 text-gray-900">
              <span className="size-2 rounded-full bg-gray-700" />
              Original · {slide.source}
            </figcaption>
            <div className="overflow-hidden rounded-lg border border-gray-alpha-400 bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.ref}
                alt={`Original: ${slide.title}`}
                className="aspect-video w-full object-contain"
              />
            </div>
          </figure>
        )}
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex max-w-3xl flex-col gap-1">
          <h2 className="text-heading-24 text-gray-1000">{slide.title}</h2>
          <p className="text-copy-14 text-gray-900">{slide.note}</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous slide"
            disabled={index === 0}
            onClick={() => go(index - 1)}
          >
            <IconChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next slide"
            disabled={index === total - 1}
            onClick={() => go(index + 1)}
          >
            <IconChevronRight />
          </Button>
        </div>
      </div>

      <ol
        ref={stripRef}
        className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 md:-mx-8 md:px-8"
      >
        {pack.slides.map((s, i) => {
          const Thumb = s.Clone
          return (
            <li key={s.id} data-index={i} className="w-44 shrink-0">
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={i === index ? "true" : undefined}
                aria-label={`Slide ${i + 1}: ${s.title}`}
                className="group/thumb flex w-full flex-col gap-1.5 text-start outline-none"
              >
                <div
                  className={cn(
                    "pointer-events-none overflow-hidden rounded-md border transition-colors",
                    i === index
                      ? "border-gray-1000"
                      : "border-gray-alpha-400 group-hover/thumb:border-gray-alpha-500",
                    "group-focus-visible/thumb:ring-3 group-focus-visible/thumb:ring-gray-600/50"
                  )}
                  inert
                >
                  <SlideCanvas>
                    <Thumb />
                  </SlideCanvas>
                </div>
                <span
                  className={cn(
                    "truncate text-label-12",
                    i === index ? "text-gray-1000" : "text-gray-900"
                  )}
                >
                  {pad(i + 1)} {s.title}
                </span>
              </button>
            </li>
          )
        })}
      </ol>

      <p className="text-label-12 text-gray-900">
        ← → step · 1 2 3 switch view · T theme · F present
      </p>
    </div>
  )
}
