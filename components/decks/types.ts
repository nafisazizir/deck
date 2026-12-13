import type { ComponentType } from "react"

export type DeckSlide = {
  id: string
  title: string
  // Speaker notes, shown under the slide and in the presenter view.
  notes: string
  Slide: ComponentType
}

export type Deck = {
  slug: string
  title: string
  author: string
  event: string
  // ISO date the deck was presented.
  date: string
  slides: DeckSlide[]
}
