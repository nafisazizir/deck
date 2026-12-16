import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { decks, getDeck } from "@/components/decks/decks"
import { PrintDeck } from "@/components/decks/print-deck"

export const dynamicParams = false

export function generateStaticParams() {
  return decks.map((d) => ({ slug: d.slug }))
}

// The title is the PDF's default file name.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  return { title: { absolute: getDeck(slug)?.title ?? "Deck" } }
}

export default async function PrintPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (!getDeck(slug)) notFound()
  return <PrintDeck slug={slug} />
}
