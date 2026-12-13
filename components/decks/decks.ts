import { elevenlabsDeck } from "@/components/decks/elevenlabs/deck"
import { grokDeck } from "@/components/decks/grok/deck"
import { raisingAdamDeck } from "@/components/decks/raising-adam/deck"
import type { Deck } from "@/components/decks/types"

export const decks: Deck[] = [raisingAdamDeck, grokDeck, elevenlabsDeck]

export function getDeck(slug: string) {
  return decks.find((d) => d.slug === slug)
}
