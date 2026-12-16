"use client"

import * as React from "react"
import Link from "next/link"
import {
  IconChevronLeft,
  IconFileTypePdf,
  IconNotes,
  IconPlayerPlayFilled,
  IconPresentation,
} from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Toggle } from "@/components/ui/toggle"
import { getDeck } from "@/components/decks/decks"
import { EdgeFade } from "@/components/decks/edge-fade"
import { FitStage } from "@/components/decks/fit-stage"
import { Hint, IconButton } from "@/components/decks/icon-button"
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
// Layout: no hairlines. The page is background-100, and the slide and its
// notes sit on two rounded gray-100/50 panels, 8px apart. Everything else
// keeps a 16px inset: the Present button and the panels share the right
// edge, and the first thumbnail starts on the panel's top edge. The header
// reuses the filmstrip's columns: the back button (32px, like the toolbar's)
// overhangs the slide numbers' 24px column by 4px each side so both share a
// centre, and the title starts on the thumbnails' left edge.
export function DeckViewer({ slug }: { slug: string }) {
  const deck = getDeck(slug)!
  const total = deck.slides.length
  const [index, go] = useDeckNav(slug, total, { hash: true })
  useThemeKey()
  const [presenting, setPresenting] = React.useState(false)
  const [notesOpen, setNotesOpen] = React.useState(true)
  const [exporting, setExporting] = React.useState(false)
  const stripRef = React.useRef<HTMLOListElement>(null)

  const openPresenter = React.useCallback(() => {
    window.open(
      `/${slug}/presenter${location.search}#${index + 1}`,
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

  // Export PDF loads /<deck>/print in a hidden iframe, which prints itself
  // and posts back when the dialog closes. Cmd+P exports too, instead of
  // printing this page's chrome.
  React.useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin === location.origin && e.data?.type === "deck-printed")
        setExporting(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "p") {
        e.preventDefault()
        setExporting(true)
      }
    }
    window.addEventListener("message", onMessage)
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("message", onMessage)
      window.removeEventListener("keydown", onKey)
    }
  }, [])

  React.useEffect(() => {
    stripRef.current
      ?.querySelector<HTMLElement>(`[data-index="${index}"]`)
      ?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }, [index])

  const slide = deck.slides[index]

  return (
    <div className="flex h-dvh flex-col bg-background-100">
      <header className="flex h-12 shrink-0 items-center gap-2 px-4">
        <IconButton
          label="All decks"
          className="-mx-1"
          nativeButton={false}
          render={<Link href="/" />}
        >
          <IconChevronLeft />
        </IconButton>
        <h1 className="min-w-0 truncate text-label-14 text-gray-1000">
          {deck.title}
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
            label="Export PDF"
            shortcut="⌘P"
            disabled={exporting}
            onClick={() => setExporting(true)}
          >
            <IconFileTypePdf />
          </IconButton>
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
        {/* The scrollbar shows only while the pointer is over the strip or
            it is scrolling, and each end frosts over while there is more to
            scroll that way; Base UI marks all four on the root and bar. */}
        <ScrollArea className="group/strip shrink-0 **:data-[slot=scroll-area-scrollbar]:opacity-0 **:data-[slot=scroll-area-scrollbar]:transition-opacity **:data-[slot=scroll-area-scrollbar]:duration-200 **:data-[slot=scroll-area-scrollbar]:data-hovering:opacity-100 **:data-[slot=scroll-area-scrollbar]:data-scrolling:opacity-100 md:w-56 md:**:data-[slot=scroll-area-viewport]:scroll-py-12">
          <EdgeFade
            side="top"
            className="hidden opacity-0 transition-opacity duration-200 group-data-overflow-y-start/strip:opacity-100 md:block"
          />
          <ol
            ref={stripRef}
            aria-label="Slides"
            className="flex gap-4 p-4 md:flex-col md:pt-0"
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
                        "w-6 shrink-0 text-center text-label-12-mono tabular-nums transition-colors",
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
          <EdgeFade
            side="bottom"
            className="hidden opacity-0 transition-opacity duration-200 group-data-overflow-y-end/strip:opacity-100 md:block"
          />
        </ScrollArea>

        <main className="flex min-h-0 min-w-0 flex-1 flex-col gap-2 px-4 md:ps-0 md:pb-4">
          <div className="flex min-h-0 flex-1 flex-col rounded-xl bg-gray-100/50">
            <FitStage
              className="flex-1 p-6 md:p-8"
              frameClassName="overflow-hidden rounded-lg border border-gray-alpha-400"
            >
              <slide.Slide />
            </FitStage>
          </div>
          {notesOpen && (
            <section
              aria-label="Speaker notes"
              className="h-36 shrink-0 overflow-auto rounded-xl bg-gray-100/50 px-4 py-3"
            >
              <h2 className="text-label-12 text-gray-900">Notes</h2>
              <p className="mt-1.5 max-w-prose text-copy-16 whitespace-pre-line text-gray-1000">
                {slide.notes}
              </p>
            </section>
          )}
        </main>
      </div>

      {exporting && (
        <iframe
          src={`/${slug}/print`}
          title={`${deck.title} for print`}
          aria-hidden
          tabIndex={-1}
          className="pointer-events-none fixed top-0 -left-[10000px] h-[720px] w-[1280px] border-0 opacity-0"
        />
      )}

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
