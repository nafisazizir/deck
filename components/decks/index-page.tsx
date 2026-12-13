"use client"

import Link from "next/link"
import { IconArrowRight } from "@tabler/icons-react"

import { packs } from "@/components/decks/packs"
import { SlideCanvas } from "@/components/decks/slide-canvas"
import { ThemeButton } from "@/components/decks/viewer"

// The study's front page: one section per company, each with its traits and
// a strip of its clones. Every thumbnail opens the viewer on that slide.
export function DeckIndex() {
  return (
    <main className="mx-auto flex w-full max-w-327.5 flex-col gap-20 px-5 pt-16 pb-32 md:px-6 lg:pt-20">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <h1 className="text-heading-48 text-balance text-gray-1000 md:max-w-[75%]">
          Deck study:
          <span className="block text-gray-900">
            three keynote styles, rebuilt in ziiz
          </span>
        </h1>
        <ThemeButton />
      </header>

      {packs.map((pack) => (
        <section key={pack.slug} className="flex flex-col gap-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
            <div className="flex flex-col gap-3">
              <h2 className="text-heading-32 text-gray-1000">
                {pack.headline[0]}
                <span className="text-gray-900">: {pack.headline[1]}</span>
              </h2>
              <p className="max-w-2xl text-copy-16 text-gray-900">
                {pack.blurb}
              </p>
              <p className="text-label-13 text-gray-900">
                {pack.slides.length} slides · originally{" "}
                {pack.native === "dark" ? "dark" : "light"} ·{" "}
                {pack.sources.map((s, i) => (
                  <span key={s.href}>
                    {i > 0 && ", "}
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-gray-1000 underline underline-offset-4"
                    >
                      {s.label}
                    </a>
                  </span>
                ))}
              </p>
            </div>
            <ul className="flex flex-col gap-1.5 border-s border-gray-alpha-400 ps-4">
              {pack.traits.map((t) => (
                <li key={t} className="text-copy-14 text-gray-900">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <ol className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {pack.slides.map((s, i) => {
              const Clone = s.Clone
              return (
                <li key={s.id}>
                  <Link
                    href={`/${pack.slug}#${i + 1}`}
                    className="group/card flex flex-col gap-1.5 outline-none"
                  >
                    <div
                      inert
                      className="pointer-events-none overflow-hidden rounded-md border border-gray-alpha-400 transition-colors group-hover/card:border-gray-alpha-500 group-focus-visible/card:border-gray-600 group-focus-visible/card:ring-3 group-focus-visible/card:ring-gray-600/50"
                    >
                      <SlideCanvas>
                        <Clone />
                      </SlideCanvas>
                    </div>
                    <span className="truncate text-label-13 text-gray-900 group-hover/card:text-gray-1000">
                      {String(i + 1).padStart(2, "0")} {s.title}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ol>

          <Link
            href={`/${pack.slug}`}
            className="flex w-fit items-center gap-1.5 text-label-14 text-gray-1000 underline-offset-4 hover:underline"
          >
            Compare side by side
            <IconArrowRight className="size-4" />
          </Link>
        </section>
      ))}
    </main>
  )
}
