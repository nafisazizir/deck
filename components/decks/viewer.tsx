"use client"

import * as React from "react"
import Link from "next/link"
import {
  IconArrowLeft,
  IconChevronLeft,
  IconChevronRight,
  IconNotes,
  IconPlayerPlayFilled,
  IconPresentation,
} from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import { getDeck } from "@/components/decks/decks"
import { FitStage } from "@/components/decks/fit-stage"
import { SlideCanvas } from "@/components/decks/slide-canvas"
import { ThemeButton } from "@/components/decks/theme-button"
import { useDeckNav, useStepKeys } from "@/components/decks/use-deck-nav"
import { useDeckTheme } from "@/components/decks/use-deck-theme"
import { cn } from "@/lib/utils"

// One deck, the way a slides app opens it but with no editing: a filmstrip of
// every slide, the selected one large, its speaker notes underneath, and two
// ways to present. P or the Present button goes fullscreen in this window;
// Presenter view opens a second window with notes, the next slide and a
// timer, kept on the same slide as this one.
export function DeckViewer({ slug }: { slug: string }) {
  const deck = getDeck(slug)!
  const total = deck.slides.length
  const [index, go] = useDeckNav(slug, total, { hash: true })
  const [theme, setTheme] = useDeckTheme()
  const [presenting, setPresenting] = React.useState(false)
  const [notesOpen, setNotesOpen] = React.useState(true)
  const stripRef = React.useRef<HTMLOListElement>(null)

  const openPresenter = React.useCallback(() => {
    window.open(
      `/${slug}/presenter#${index + 1}`,
      `presenter:${slug}`,
      "popup,width=1280,height=800"
    )
  }, [slug, index])

  useStepKeys(index, go, total, (e: KeyboardEvent) => {
    const k = e.key.toLowerCase()
    if (k === "escape") setPresenting(false)
    else if (k === "p" || k === "f" || e.key === "F5") {
      e.preventDefault()
      setPresenting(true)
    } else if (k === "s") openPresenter()
    else if (k === "n") setNotesOpen((o) => !o)
    else if (k === "t") setTheme(theme === "dark" ? "light" : "dark")
  })

  React.useEffect(() => {
    stripRef.current
      ?.querySelector<HTMLElement>(`[data-index="${index}"]`)
      ?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }, [index])

  const slide = deck.slides[index]

  return (
    <div className="flex h-dvh flex-col bg-background-100">
      <header className="flex h-14 shrink-0 items-center gap-3 border-b border-gray-alpha-400 px-3">
        <Button
          variant="ghost"
          size="icon"
          aria-label="All decks"
          title="All decks"
          render={<Link href="/" />}
          nativeButton={false}
        >
          <IconArrowLeft />
        </Button>
        <div className="flex min-w-0 flex-col">
          <h1 className="truncate text-label-14 text-gray-1000">
            {deck.title}
          </h1>
          <p className="truncate text-label-12 text-gray-900">
            {deck.author} · {deck.event}
          </p>
        </div>
        <div className="ms-auto flex items-center gap-1.5">
          <span className="me-2 hidden text-label-13-mono text-gray-900 tabular-nums sm:block">
            {index + 1} / {total}
          </span>
          <ThemeButton />
          <Button
            variant="ghost"
            size="icon"
            aria-label={notesOpen ? "Hide speaker notes" : "Show speaker notes"}
            aria-pressed={notesOpen}
            title="Speaker notes (N)"
            onClick={() => setNotesOpen((o) => !o)}
          >
            <IconNotes />
          </Button>
          <Button
            variant="outline"
            className="hidden sm:inline-flex"
            title="Presenter view (S)"
            onClick={openPresenter}
          >
            <IconPresentation data-icon="inline-start" />
            Presenter view
          </Button>
          <Button title="Present (P)" onClick={() => setPresenting(true)}>
            <IconPlayerPlayFilled data-icon="inline-start" />
            Present
          </Button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col-reverse md:flex-row">
        <ol
          ref={stripRef}
          aria-label="Slides"
          className="flex shrink-0 gap-3 overflow-auto border-gray-alpha-400 p-3 max-md:border-t md:w-60 md:flex-col md:border-e"
        >
          {deck.slides.map((s, i) => {
            const Thumb = s.Slide
            const current = i === index
            return (
              <li key={s.id} data-index={i} className="shrink-0">
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={current ? "true" : undefined}
                  aria-label={`Slide ${i + 1}: ${s.title}`}
                  className="group/thumb flex w-36 items-start gap-2 text-start outline-none md:w-full"
                >
                  <span
                    className={cn(
                      "w-5 shrink-0 pt-0.5 text-end text-label-12-mono tabular-nums",
                      current ? "text-gray-1000" : "text-gray-900"
                    )}
                  >
                    {i + 1}
                  </span>
                  <div
                    inert
                    className={cn(
                      "pointer-events-none min-w-0 flex-1 overflow-hidden rounded-md border transition-colors",
                      current
                        ? "border-blue-700 ring-2 ring-blue-700"
                        : "border-gray-alpha-400 group-hover/thumb:border-gray-alpha-500",
                      "group-focus-visible/thumb:ring-3 group-focus-visible/thumb:ring-gray-600/50"
                    )}
                  >
                    <SlideCanvas>
                      <Thumb />
                    </SlideCanvas>
                  </div>
                </button>
              </li>
            )
          })}
        </ol>

        <main className="flex min-h-0 min-w-0 flex-1 flex-col bg-background-200">
          <div className="relative flex min-h-0 flex-1">
            <FitStage
              className="flex-1 p-4 md:p-8"
              frameClassName="overflow-hidden rounded-lg border border-gray-alpha-400"
            >
              <slide.Slide />
            </FitStage>
            <div className="absolute end-3 bottom-3 flex gap-1.5">
              <Button
                variant="outline"
                size="icon-sm"
                aria-label="Previous slide"
                disabled={index === 0}
                onClick={() => go(index - 1)}
              >
                <IconChevronLeft />
              </Button>
              <Button
                variant="outline"
                size="icon-sm"
                aria-label="Next slide"
                disabled={index === total - 1}
                onClick={() => go(index + 1)}
              >
                <IconChevronRight />
              </Button>
            </div>
          </div>
          {notesOpen && (
            <section
              aria-label="Speaker notes"
              className="h-36 shrink-0 overflow-auto border-t border-gray-alpha-400 bg-background-100 px-5 py-4 md:h-40"
            >
              <h2 className="text-label-12 text-gray-900">Speaker notes</h2>
              <p className="mt-2 max-w-3xl text-copy-16 text-gray-1000">
                {slide.notes}
              </p>
            </section>
          )}
        </main>
      </div>

      {presenting && (
        <Presentation
          index={index}
          go={go}
          total={total}
          onExit={() => setPresenting(false)}
        >
          <slide.Slide />
        </Presentation>
      )}
    </div>
  )
}

// Fullscreen slideshow. Clicking the right two thirds advances and the left
// third goes back; Escape, or leaving fullscreen, ends it.
function Presentation({
  children,
  index,
  go,
  total,
  onExit,
}: {
  children: React.ReactNode
  index: number
  go: (n: number) => void
  total: number
  onExit: () => void
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const exit = React.useRef(onExit)
  React.useEffect(() => {
    exit.current = onExit
  })

  // Runs once per presentation: re-running on each render would leave
  // fullscreen in the cleanup and end the show on the first slide change.
  React.useEffect(() => {
    const el = ref.current
    el?.requestFullscreen?.().catch(() => {})
    const onChange = () => {
      if (!document.fullscreenElement) exit.current()
    }
    document.addEventListener("fullscreenchange", onChange)
    return () => {
      document.removeEventListener("fullscreenchange", onChange)
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    }
  }, [])

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={`Presenting slide ${index + 1} of ${total}`}
      className="group/present fixed inset-0 z-50 flex cursor-none bg-black"
      onClick={(e) => {
        const x = e.clientX / e.currentTarget.clientWidth
        go(x < 1 / 3 ? index - 1 : index + 1)
      }}
    >
      <FitStage className="flex-1">{children}</FitStage>
      <span className="absolute end-4 bottom-3 text-label-12-mono text-white opacity-0 transition-opacity group-hover/present:opacity-60">
        {index + 1} / {total} · Esc to exit
      </span>
    </div>
  )
}
