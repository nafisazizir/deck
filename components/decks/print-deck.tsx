"use client"

import * as React from "react"

import { getDeck } from "@/components/decks/decks"
import { SlideCanvas, STAGE_H, STAGE_W } from "@/components/decks/slide-canvas"
import { useThemeKey } from "@/components/decks/use-deck-theme"
import { StillSlides } from "@/components/decks/use-slide-motion"

// Every slide of a deck, one per 1280×720 page, for the browser to print to
// PDF. Slides stay DOM, so their text comes out as real, selectable text and
// only images and baked art are pictures. Opened in the viewer's hidden
// iframe (Export PDF), it prints itself once the fonts and images are in and
// tells the viewer when the dialog closes. Opened on its own, Cmd+P prints it.
export function PrintDeck({ slug }: { slug: string }) {
  const deck = getDeck(slug)!
  useThemeKey()

  React.useEffect(() => {
    if (window.parent === window) return
    let cancelled = false
    const done = () => window.parent.postMessage({ type: "deck-printed" }, "*")
    ;(async () => {
      await document.fonts.ready
      await Promise.all(
        Array.from(document.images, (img) => img.decode().catch(() => {}))
      )
      // Entrance animations, such as the eve wordmark drawing in, jump to
      // their last frame; loops have none, so finish() throws for them.
      for (const a of document.getAnimations()) {
        try {
          a.finish()
        } catch {}
      }
      // Let the slides lay out at their measured scale before printing.
      await new Promise((r) => requestAnimationFrame(() => r(null)))
      if (cancelled) return
      window.addEventListener("afterprint", done, { once: true })
      window.print()
    })()
    return () => {
      cancelled = true
      window.removeEventListener("afterprint", done)
    }
  }, [])

  return (
    <StillSlides>
      <style>{`
        @page { size: ${STAGE_W}px ${STAGE_H}px; margin: 0; }
        html, body { margin: 0; }
        * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      `}</style>
      <main aria-label={deck.title} style={{ width: STAGE_W }}>
        {deck.slides.map(({ id, Slide }) => (
          <section
            key={id}
            className="break-inside-avoid break-after-page last:break-after-auto"
          >
            <SlideCanvas>
              <Slide />
            </SlideCanvas>
          </section>
        ))}
      </main>
    </StillSlides>
  )
}
