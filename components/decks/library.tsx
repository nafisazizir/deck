"use client"

import Link from "next/link"

import { decks } from "@/components/decks/decks"
import { SlideCanvas } from "@/components/decks/slide-canvas"
import { ThemeButton } from "@/components/decks/theme-button"

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

// The front page: every deck as a card with its cover slide, like a slides
// app's file list. A card opens the deck on its first slide.
export function DeckLibrary() {
  return (
    <div className="min-h-dvh bg-background-100">
      <header className="flex h-14 items-center gap-3 border-b border-gray-alpha-400 px-5">
        <h1 className="text-label-16 text-gray-1000">
          <strong>Decks</strong>
        </h1>
        <span className="text-label-13 text-gray-900">
          {decks.length} presentations
        </span>
        <div className="ms-auto">
          <ThemeButton />
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-5 py-10">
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
                  <div className="flex flex-col gap-1">
                    <h2 className="text-label-16 text-gray-1000">
                      {deck.title}
                    </h2>
                    <p className="text-label-13 text-gray-900">
                      {deck.author} · {deck.event}
                    </p>
                    <p className="text-label-13 text-gray-900">
                      {deck.slides.length} slides · {formatDate(deck.date)}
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
