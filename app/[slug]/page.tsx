import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { decks, getDeck } from "@/components/decks/decks"
import { DeckViewer } from "@/components/decks/viewer"

export const dynamicParams = false

export function generateStaticParams() {
  return decks.map((d) => ({ slug: d.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  return { title: getDeck(slug)?.title }
}

export default async function DeckPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (!getDeck(slug)) notFound()
  return <DeckViewer slug={slug} />
}
