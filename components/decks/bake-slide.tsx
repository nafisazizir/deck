"use client"

import { LiveSlides } from "@/components/decks/baked"
import { getDeck } from "@/components/decks/decks"
import { SlideCanvas, STAGE_W } from "@/components/decks/slide-canvas"

// One slide alone at its authored size with everything live, for
// scripts/bake.mjs to export its Baked art from.
export function BakeSlide({ slug, n }: { slug: string; n: number }) {
  const { Slide } = getDeck(slug)!.slides[n - 1]
  return (
    <LiveSlides>
      <div style={{ width: STAGE_W }}>
        <SlideCanvas>
          <Slide />
        </SlideCanvas>
      </div>
    </LiveSlides>
  )
}
