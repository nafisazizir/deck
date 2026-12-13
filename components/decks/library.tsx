"use client"

import Link from "next/link"

import { decks } from "@/components/decks/decks"
import { Mark } from "@/components/decks/mark"
import { SlideCanvas } from "@/components/decks/slide-canvas"
import { useThemeKey } from "@/components/decks/use-deck-theme"

// The front page: every deck as its cover slide, the way a slides app lists
// files. The header and the grid share one column, so the mark sits on the
// same edge as the first cover.
export function DeckLibrary() {
  useThemeKey()
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-6">
      <header className="flex h-16 items-center gap-2.5">
        <Mark className="size-7" />
        <h1 className="text-label-16 text-gray-1000">Decks</h1>
      </header>
      <main className="pt-6 pb-16">
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {decks.map((deck) => {
            const Cover = deck.slides[0].Slide
            return (
              <li key={deck.slug}>
                <Link
                  href={`/${deck.slug}`}
                  className="group/card flex flex-col gap-3 outline-none"
                >
                  <div
                    inert
                    className="pointer-events-none overflow-hidden rounded-lg border border-gray-alpha-400 transition-colors group-hover/card:border-gray-alpha-500 group-focus-visible/card:border-gray-600 group-focus-visible/card:ring-3 group-focus-visible/card:ring-gray-600/50"
                  >
                    <SlideCanvas>
                      <Cover />
                    </SlideCanvas>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h2 className="text-label-14 text-gray-1000">
                      {deck.title}
                    </h2>
                    <p className="text-label-13 text-gray-900">
                      {deck.author} · {deck.slides.length} slides
                    </p>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </main>
    </div>
  )
}
