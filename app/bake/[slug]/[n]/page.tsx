import { notFound } from "next/navigation"

import { BakeSlide } from "@/components/decks/bake-slide"
import { decks, getDeck } from "@/components/decks/decks"

export const dynamicParams = false

export function generateStaticParams() {
  return decks.flatMap((d) =>
    d.slides.map((_, i) => ({ slug: d.slug, n: String(i + 1) }))
  )
}

export default async function BakePage({
  params,
}: {
  params: Promise<{ slug: string; n: string }>
}) {
  const { slug, n } = await params
  const deck = getDeck(slug)
  if (!deck?.slides[Number(n) - 1]) notFound()
  return <BakeSlide slug={slug} n={Number(n)} />
}
