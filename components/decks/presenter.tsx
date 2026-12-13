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
import { useDeckNav, useStepKeys } from "@/components/decks/use-deck-nav"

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

  const slide = deck.slides[index]
  const next = deck.slides[index + 1]

  return (
    <div className="flex h-dvh flex-col gap-4 bg-background-100 p-4 text-gray-1000">
      <header className="flex shrink-0 items-center gap-4">
        <h1 className="truncate text-label-14 text-gray-900">{deck.title}</h1>
        <span className="text-label-14-mono text-gray-1000 tabular-nums">
          {index + 1} / {total}
        </span>
        <div className="ms-auto flex items-center gap-2">
          <span className="text-label-20 text-gray-1000 tabular-nums">
            {start === null ? "00:00" : formatClock(now - start)}
          </span>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Reset timer"
            title="Reset timer"
            onClick={() => {
              setStart(Date.now())
              setNow(Date.now())
            }}
          >
            <IconRefresh />
          </Button>
        </div>
      </header>

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[3fr_2fr]">
        <section
          aria-label="Current slide"
          className="flex min-h-0 flex-col gap-2"
        >
          <h2 className="text-label-12 text-gray-900">Current</h2>
          <FitStage
            className="min-h-0 flex-1"
            frameClassName="overflow-hidden rounded-lg border border-gray-alpha-400"
          >
            <slide.Slide />
          </FitStage>
        </section>

        <div className="flex min-h-0 flex-col gap-4">
          <section aria-label="Next slide" className="flex flex-col gap-2">
            <h2 className="text-label-12 text-gray-900">
              {next ? `Next · ${next.title}` : "End of deck"}
            </h2>
            <div className="h-48 xl:h-56">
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
            className="flex min-h-0 flex-1 flex-col gap-2 overflow-auto rounded-lg border border-gray-alpha-400 p-5"
          >
            <h2 className="text-label-12 text-gray-900">Notes</h2>
            <p className="text-copy-24 text-gray-1000">{slide.notes}</p>
          </section>
        </div>
      </div>

      <footer className="flex shrink-0 items-center justify-between gap-2">
        <p className="text-label-12 text-gray-900">
          ← → step · this window keeps the main window in sync
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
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
