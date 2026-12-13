import { cn } from "@/lib/utils"

// A scroll edge as frosted glass rather than a hard cut, ported from
// nafisazizir.com's EdgeFade (itself from ziiz). A gradient dissolves the
// content into the background, and under it a stack of masked backdrop
// blurs ramps the blur up toward the edge: each layer blurs twice as much as
// the one below over roughly half the distance, and blur compounds where
// they overlap, so the last few pixels go soft.
const LAYERS = [
  { blur: 0.5, reach: 100 },
  { blur: 1, reach: 62 },
  { blur: 2, reach: 38 },
  { blur: 4, reach: 20 },
]

// Sticky inside a ScrollArea's viewport: put the top one first and the
// bottom one last. The h-12 strip gives its height straight back with a
// negative margin, so it overlays the content without pushing it. Pass a
// className that shows it only while there is more to scroll that way (the
// root's data-overflow-y-start / -end).
export function EdgeFade({
  side,
  className,
}: {
  side: "top" | "bottom"
  className?: string
}) {
  const away = side === "top" ? "bottom" : "top"

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none sticky z-10 h-12 shrink-0",
        side === "top" ? "top-0 -mb-12" : "bottom-0 -mt-12",
        className
      )}
    >
      {LAYERS.map(({ blur, reach }) => {
        const mask = `linear-gradient(to ${away}, #000 0%, transparent ${reach}%)`

        return (
          <div
            key={blur}
            className="absolute inset-0"
            style={{
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              maskImage: mask,
              WebkitMaskImage: mask,
            }}
          />
        )
      })}
      <div
        className={cn(
          "absolute inset-0 from-background-100 to-transparent",
          side === "top" ? "bg-linear-to-b" : "bg-linear-to-t"
        )}
      />
    </div>
  )
}
