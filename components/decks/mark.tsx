import { cn } from "@/lib/utils"

// The Decks mark, drawn in the ziiz Z's language: hairline bars at the Z's
// stroke weight, and the letter's heavy stroke (the stem here, the diagonal
// there) drawn hollow as two parallel hairlines. The bowl runs slightly past
// the Z's right edge so the round letter reads as the same width. The tile
// inverts with the theme. app/icon.svg is the same drawing in black.
export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 512 512"
      aria-hidden
      className={cn("size-6 shrink-0", className)}
    >
      <rect width="512" height="512" rx="112" className="fill-gray-1000" />
      <path
        className="fill-background-100"
        fillRule="evenodd"
        transform="translate(-22.748226596 -23.748226596) scale(0.559496453)"
        d="M250 194H456A306 306 0 0 1 456 806H250ZM402.28 241.14H456A258.86 258.86 0 0 1 456 758.86H402.28ZM297.14 241.14H355.14V758.86H297.14Z"
      />
    </svg>
  )
}
