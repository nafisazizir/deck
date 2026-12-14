import { cn } from "@/lib/utils"

// Real product marks, drawn in the text colour so they stay monochrome like
// the rest of the deck. Each SVG in public/raising-adam/logos is used as a
// mask, so its own colours don't matter, only its shape. Most come from
// Simple Icons or the company's own site; Photon's is traced from its icon.
// Set the height with a class; the width follows the mark's proportions.
const RATIOS = {
  amp: 281 / 123,
  cursor: 1,
  devin: 1,
  elevenlabs: 1,
  eve: 169 / 53,
  exa: 1,
  garmin: 24 / 6.53,
  gmail: 1,
  hevy: 1,
  mcp: 1,
  openai: 1,
  photon: 1,
  resend: 1,
  strava: 1,
  twilio: 1,
  vercel: 1,
  workflow: 317 / 42,
} as const

export type LogoName = keyof typeof RATIOS

export function Logo({
  name,
  className,
}: {
  name: LogoName
  className?: string
}) {
  const src = `url(/raising-adam/logos/${name}.svg)`
  return (
    <span
      role="img"
      aria-label={name}
      className={cn("inline-block shrink-0 bg-current", className)}
      style={{
        aspectRatio: RATIOS[name],
        maskImage: src,
        WebkitMaskImage: src,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  )
}
