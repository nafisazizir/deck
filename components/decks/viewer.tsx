"use client"

import * as React from "react"
import Link from "next/link"
import {
  IconChevronLeft,
  IconChevronRight,
  IconNotes,
  IconPlayerPlayFilled,
  IconPresentation,
} from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Toggle } from "@/components/ui/toggle"
import { getDeck } from "@/components/decks/decks"
import { FitStage } from "@/components/decks/fit-stage"
import { Hint, IconButton } from "@/components/decks/icon-button"
import { Mark } from "@/components/decks/mark"
import { SlideCanvas } from "@/components/decks/slide-canvas"
import { useDeckNav, useStepKeys } from "@/components/decks/use-deck-nav"
import { useThemeKey } from "@/components/decks/use-deck-theme"
import { cn } from "@/lib/utils"

// One deck, the way a slides app opens it but with no editing: a filmstrip
// of every slide, the selected one large, its notes underneath, and two ways
// to present. Present (P) goes fullscreen in this window; Presenter view (S)
// opens a second window with notes, the next slide and a timer, kept on the
// same slide as this one.
//
// Alignment: the header and filmstrip inset 16px, so the mark and the slide
// numbers share one left edge, and the solid Present button closes the same
// 16px on the right.
export function DeckViewer({ slug }: { slug: string }) {
  const deck = getDeck(slug)!
  const total = deck.slides.length
  const [index, go] = useDeckNav(slug, total, { hash: true })
  useThemeKey()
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
  })

  React.useEffect(() => {
    stripRef.current
      ?.querySelector<HTMLElement>(`[data-index="${index}"]`)
      ?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }, [index])

  const slide = deck.slides[index]

  return (
    <div className="flex h-dvh flex-col bg-background-100">
      <header className="flex h-12 shrink-0 items-center gap-3 border-b border-gray-alpha-400 px-4">
        <Link
          href="/"
          aria-label="All decks"
          className="rounded-md outline-none focus-visible:ring-3 focus-visible:ring-gray-600/50"
        >
          <Mark />
        </Link>
        <h1 className="min-w-0 truncate text-label-14 text-gray-1000">
          {deck.title}
          <span className="text-gray-900 max-md:hidden"> · {deck.author}</span>
        </h1>
        <div className="ms-auto flex items-center gap-1">
          <Hint label={notesOpen ? "Hide notes" : "Show notes"} shortcut="N">
            <Toggle
              size="sm"
              aria-label="Speaker notes"
              className="w-8 px-0"
              pressed={notesOpen}
              onPressedChange={setNotesOpen}
            >
              <IconNotes />
            </Toggle>
          </Hint>
          <IconButton
            label="Presenter view"
            shortcut="S"
            onClick={openPresenter}
          >
            <IconPresentation />
          </IconButton>
          <Button
            size="sm"
            className="ms-1"
            onClick={() => setPresenting(true)}
          >
            <IconPlayerPlayFilled data-icon="inline-start" />
            Present
          </Button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col-reverse md:flex-row">
        <ScrollArea className="shrink-0 border-gray-alpha-400 max-md:border-t md:w-56 md:border-e">
          <ol
            ref={stripRef}
            aria-label="Slides"
            className="flex gap-4 p-4 md:flex-col"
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
                        "w-4 shrink-0 text-end text-label-12-mono tabular-nums transition-colors",
                        current
                          ? "text-gray-1000"
                          : "text-gray-900 group-hover/thumb:text-gray-1000"
                      )}
                    >
                      {i + 1}
                    </span>
                    <div
                      inert
                      className={cn(
                        "pointer-events-none min-w-0 flex-1 overflow-hidden rounded-md border transition-colors",
                        current
                          ? "border-gray-1000 ring-1 ring-gray-1000"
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
        </ScrollArea>

        <main className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="flex min-h-0 flex-1 flex-col bg-background-200">
            <FitStage
              className="flex-1 p-6 md:p-8"
              frameClassName="overflow-hidden rounded-lg border border-gray-alpha-400"
              caption={
                <nav
                  aria-label="Slide navigation"
                  className="flex items-center gap-1 pt-3"
                >
                  <IconButton
                    label="Previous slide"
                    shortcut="←"
                    disabled={index === 0}
                    onClick={() => go(index - 1)}
                  >
                    <IconChevronLeft />
                  </IconButton>
                  <span className="px-1 text-label-13-mono text-gray-900 tabular-nums">
                    <span className="text-gray-1000">{index + 1}</span> /{" "}
                    {total}
                  </span>
                  <IconButton
                    label="Next slide"
                    shortcut="→"
                    disabled={index === total - 1}
                    onClick={() => go(index + 1)}
                  >
                    <IconChevronRight />
                  </IconButton>
                </nav>
              }
            >
              <slide.Slide />
            </FitStage>
          </div>
          {notesOpen && (
            <section
              aria-label="Speaker notes"
              className="h-36 shrink-0 overflow-auto border-t border-gray-alpha-400 px-4 py-3"
            >
              <h2 className="text-label-12 text-gray-900">Notes</h2>
              <p className="mt-1.5 max-w-prose text-copy-16 text-gray-1000">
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
