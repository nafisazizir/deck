"use client"

import * as React from "react"
import {
  IconChevronLeft,
  IconChevronRight,
  IconRefresh,
} from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import { getDeck } from "@/components/decks/decks"
import { FitStage } from "@/components/decks/fit-stage"
import { IconButton } from "@/components/decks/icon-button"
import { Mark } from "@/components/decks/mark"
import { useDeckNav, useStepKeys } from "@/components/decks/use-deck-nav"
import { useThemeKey } from "@/components/decks/use-deck-theme"

function formatClock(ms: number) {
  const s = Math.floor(ms / 1000)
  const m = Math.floor(s / 60)
  const h = Math.floor(m / 60)
  const pad = (n: number) => String(n).padStart(2, "0")
  return h ? `${h}:${pad(m % 60)}:${pad(s % 60)}` : `${pad(m)}:${pad(s % 60)}`
}

// The speaker's window: the current slide, the next one, the notes and a
// timer. It follows and drives the main window through useDeckNav's channel,
// so it can sit on a laptop while the main window presents on the projector.
export function DeckPresenter({ slug }: { slug: string }) {
  const deck = getDeck(slug)!
  const total = deck.slides.length
  const [index, go] = useDeckNav(slug, total, { hash: true })
  const [start, setStart] = React.useState<number | null>(null)
  const [now, setNow] = React.useState(0)

  React.useEffect(() => {
    // The clock starts on the first tick, so the server render and the
    // first client render agree on 00:00.
    const id = setInterval(() => {
      const t = Date.now()
      setStart((s) => s ?? t)
      setNow(t)
    }, 1000)
    return () => clearInterval(id)
  }, [])

  useStepKeys(index, go, total)
  useThemeKey()

  const slide = deck.slides[index]
  const next = deck.slides[index + 1]

  return (
    <div className="flex h-dvh flex-col gap-4 bg-background-100 p-4 text-gray-1000">
      <header className="flex h-8 shrink-0 items-center gap-3">
        <Mark />
        <h1 className="min-w-0 truncate text-label-14 text-gray-1000">
          {deck.title}
        </h1>
        <span className="text-label-13-mono text-gray-900 tabular-nums">
          <span className="text-gray-1000">{index + 1}</span> / {total}
        </span>
        <div className="ms-auto -me-2 flex items-center gap-1">
          <span className="text-label-16-mono text-gray-1000 tabular-nums">
            {start === null ? "00:00" : formatClock(now - start)}
          </span>
          <IconButton
            label="Reset timer"
            onClick={() => {
              setStart(Date.now())
              setNow(Date.now())
            }}
          >
            <IconRefresh />
          </IconButton>
        </div>
      </header>

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[3fr_2fr]">
        <section
          aria-label="Current slide"
          className="flex min-h-0 flex-col gap-2"
        >
          <h2 className="text-label-12 text-gray-900">Current</h2>
          <FitStage
            className="min-h-0 flex-1 justify-start"
            frameClassName="overflow-hidden rounded-lg border border-gray-alpha-400"
          >
            <slide.Slide />
          </FitStage>
        </section>

        <div className="flex min-h-0 flex-col gap-4">
          <section aria-label="Next slide" className="flex flex-col gap-2">
            <h2 className="text-label-12 text-gray-900">
              {next ? "Next" : "End of deck"}
            </h2>
            <div className="aspect-video w-full">
              {next ? (
                <FitStage
                  className="size-full justify-start"
                  frameClassName="overflow-hidden rounded-md border border-gray-alpha-400"
                >
                  <next.Slide />
                </FitStage>
              ) : (
                <div className="flex size-full items-center justify-center rounded-md border border-dashed border-gray-alpha-400 text-label-14 text-gray-900">
                  Last slide
                </div>
              )}
            </div>
          </section>
          <section
            aria-label="Speaker notes"
            className="flex min-h-0 flex-1 flex-col gap-2 overflow-auto rounded-lg bg-background-200 p-5"
          >
            <h2 className="text-label-12 text-gray-900">Notes</h2>
            <p className="text-copy-24 whitespace-pre-line text-gray-1000">
              {slide.notes}
            </p>
          </section>
        </div>
      </div>

      <footer className="flex shrink-0 items-center justify-end gap-2">
        <div className="flex gap-2">
          <Button
            variant="secondary"
            aria-label="Previous slide"
            disabled={index === 0}
            onClick={() => go(index - 1)}
          >
            <IconChevronLeft data-icon="inline-start" />
            Back
          </Button>
          <Button
            aria-label="Next slide"
            disabled={index === total - 1}
            onClick={() => go(index + 1)}
          >
            Next
            <IconChevronRight data-icon="inline-end" />
          </Button>
        </div>
      </footer>
    </div>
  )
}
