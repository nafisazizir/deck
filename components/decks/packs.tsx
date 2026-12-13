import { elevenlabsPack } from "@/components/decks/elevenlabs/pack"
import { grokPack } from "@/components/decks/grok/pack"
import type { StudyPack } from "@/components/decks/types"
import { vercelPack } from "@/components/decks/vercel/pack"

export const packs: StudyPack[] = [grokPack, vercelPack, elevenlabsPack]

export function getPack(slug: string) {
  return packs.find((p) => p.slug === slug)
}
