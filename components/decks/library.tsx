"use client"

import Link from "next/link"

import { Skeleton } from "@/components/ui/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { decks } from "@/components/decks/decks"
import { SlideCanvas } from "@/components/decks/slide-canvas"
import { useThemeKey } from "@/components/decks/use-deck-theme"
import { cn } from "@/lib/utils"

// Rows of 16:9 covers laid like bricks and running past both edges of the
// screen. Each row is centred and longer than any screen, so it overflows
// evenly on both sides; alternating an even and an odd count of tiles puts
// a gap, then a tile, on the centre line, which shifts every other row by
// half a tile. The first row has the parity that centres the real decks;
// every other slot is a still ziiz Skeleton. The page is exactly one screen
// tall: there are more rows than any screen needs, and the shelf clips and
// fades out at the bottom edge instead of scrolling.
const ROWS = 6
const LONG = 11

function rowLength(row: number) {
  const centred = decks.length % 2 === LONG % 2 ? LONG : LONG - 1
  return row % 2 === 0 ? centred : centred === LONG ? LONG - 1 : LONG
}

// Below sm the shelf is one column: each row stacks its tiles full width,
// the slots before the decks drop out, and the column clips at the bottom
// like the rows do.
const ROW = "flex gap-6 max-sm:flex-col max-sm:px-6 sm:justify-center"

const TILE = "w-full shrink-0 sm:w-60 md:w-80"

// The front page: a big centred title over the shelf, and nothing else.
export function DeckLibrary() {
  useThemeKey()
  const first = rowLength(0)
  const lead = (first - decks.length) / 2

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background-100">
      <main className="flex min-h-0 flex-1 flex-col items-center pt-24 md:pt-32">
        <h1 className="px-6 text-heading-48 text-gray-1000 md:text-heading-72">
          Decks
        </h1>
        <div className="mt-12 flex min-h-0 w-full flex-1 flex-col gap-6 overflow-hidden mask-b-from-40% md:mt-16">
          <ul className={ROW}>
            {Array.from({ length: lead }, (_, i) => (
              <Placeholder key={`lead-${i}`} className="max-sm:hidden" />
            ))}
            {decks.map((deck) => {
              const Cover = deck.slides[0].Slide
              return (
                <li key={deck.slug} className={TILE}>
                  <Tooltip>
                    <TooltipTrigger
                      render={<Link href={`/${deck.slug}`} />}
                      aria-label={deck.title}
                      className="group/card block outline-none"
                    >
                      <div
                        inert
                        className="pointer-events-none overflow-hidden rounded-lg border border-gray-alpha-400 transition-colors group-hover/card:border-gray-alpha-500 group-focus-visible/card:border-gray-600 group-focus-visible/card:ring-3 group-focus-visible/card:ring-gray-600/50"
                      >
                        <SlideCanvas>
                          <Cover />
                        </SlideCanvas>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">{deck.title}</TooltipContent>
                  </Tooltip>
                </li>
              )
            })}
            {Array.from({ length: first - lead - decks.length }, (_, i) => (
              <Placeholder key={`trail-${i}`} />
            ))}
          </ul>
          {Array.from({ length: ROWS - 1 }, (_, r) => (
            <ul key={r} aria-hidden className={ROW}>
              {Array.from({ length: rowLength(r + 1) }, (_, i) => (
                <Placeholder key={i} />
              ))}
            </ul>
          ))}
        </div>
      </main>
    </div>
  )
}

// An empty slot shaped like a deck cover.
function Placeholder({ className }: { className?: string }) {
  return (
    <li aria-hidden className={cn(TILE, className)}>
      <Skeleton className="aspect-video animate-none rounded-lg" />
    </li>
  )
}
