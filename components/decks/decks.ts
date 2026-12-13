import { elevenlabsDeck } from "@/components/decks/elevenlabs/deck"
import { grokDeck } from "@/components/decks/grok/deck"
import type { Deck } from "@/components/decks/types"

export const decks: Deck[] = [grokDeck, elevenlabsDeck]

export function getDeck(slug: string) {
  return decks.find((d) => d.slug === slug)
}
