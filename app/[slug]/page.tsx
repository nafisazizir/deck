import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getPack, packs } from "@/components/decks/packs"
import { DeckViewer } from "@/components/decks/viewer"

export const dynamicParams = false

export function generateStaticParams() {
  return packs.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  return { title: getPack(slug)?.name }
}

export default async function DeckPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (!getPack(slug)) notFound()
  return <DeckViewer slug={slug} />
}
