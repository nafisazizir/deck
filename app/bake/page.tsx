import Link from "next/link"

import { decks } from "@/components/decks/decks"

// Every slide's bake page, which scripts/bake.mjs walks to find Baked art.
export default function BakeIndex() {
  return (
    <ul className="p-6 text-copy-14">
      {decks.flatMap((deck) =>
        deck.slides.map((s, i) => (
          <li key={`${deck.slug}/${s.id}`}>
            <Link data-slide href={`/bake/${deck.slug}/${i + 1}`}>
              {deck.slug} {i + 1}: {s.title}
            </Link>
          </li>
        ))
      )}
    </ul>
  )
}
