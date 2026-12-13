import type { ComponentType } from "react"

export type StudySlide = {
  id: string
  title: string
  // The original capture, under public/decks/ref/<pack>/.
  ref: string
  // Where the capture came from, such as "Ship 26 London · 12:40".
  source: string
  // What the clone keeps from the original and how it maps onto ziiz.
  note: string
  Clone: ComponentType
}

export type StudyPack = {
  slug: string
  name: string
  // A two-tone headline: the first part in Color 10, the rest in Color 9.
  headline: [string, string]
  blurb: string
  // The theme the originals were presented in.
  native: "light" | "dark"
  sources: { label: string; href: string }[]
  traits: string[]
  slides: StudySlide[]
}
