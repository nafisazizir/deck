"use client"

import * as React from "react"

import manifest from "@/components/decks/baked.json"
import {
  useSlideMotion,
  useStillSlides,
} from "@/components/decks/use-slide-motion"
import { cn } from "@/lib/utils"

// Heavy slide art (shaders, glass blurs, scripted phones, looping SVG) is
// exported once by `pnpm bake` (scripts/bake.mjs) and shown as a still or a
// looping video, so a slide costs an <img> or a <video>, not a GPU pass or a
// timeline per thumbnail. The code stays the source: `?live` on any page, or
// an id missing from baked.json, renders the children instead.
//
// Each still also has a .jpg twin for the PDF export (StillSlides): Chrome
// copies a JPEG into a PDF as is but re-encodes a WebP losslessly, about
// 8 MB per full-slide still.

type Entry = {
  kind: "image" | "video"
  // Empty when one export serves both themes.
  themes: ("light" | "dark")[]
  width: number
  height: number
  slide: string
}

const BAKED = manifest as Record<string, Entry>

const LiveContext = React.createContext(false)

// Renders every Baked inside it live; the bake route exports from these.
export function LiveSlides({ children }: { children: React.ReactNode }) {
  return <LiveContext value={true}>{children}</LiveContext>
}

const subscribe = () => () => {}

function useLive() {
  const forced = React.useContext(LiveContext)
  const query = React.useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(location.search).has("live"),
    () => false
  )
  return forced || query
}

// Whether `ref` sits in a .dark subtree, kept up to date as T flips <html>.
function useDark(ref: React.RefObject<HTMLElement | null>) {
  const [dark, setDark] = React.useState(false)
  React.useEffect(() => {
    const update = () => setDark(!!ref.current?.closest(".dark"))
    update()
    const mo = new MutationObserver(update)
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })
    return () => mo.disconnect()
  }, [ref])
  return dark
}

const file = (id: string, theme: string | undefined, ext: string) =>
  `/baked/${id}${theme ? `.${theme}` : ""}.${ext}`

/**
 * The exported art for `id`, or its live children. It takes the box the
 * children filled, so give it one (`absolute inset-0`, `size-full`): the
 * export is that box's pixels, with what sits under it and nothing over it.
 *
 * - `loop`: ms the children take to come back to their first frame. Exports
 *   a video that plays while the slide is shown large, and a still (the
 *   reduced-motion frame) for thumbnails.
 * - `themed`: the art changes with light and dark, so both are exported.
 */
export function Baked({
  id,
  loop,
  themed,
  className,
  children,
}: {
  id: string
  loop?: number
  themed?: boolean
  className?: string
  children: React.ReactNode
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const live = useLive()
  const playing = useSlideMotion(ref)
  const dark = useDark(ref)
  const print = useStillSlides()
  const entry = BAKED[id]

  if (live || !entry) {
    return (
      <div
        ref={ref}
        data-bake={id}
        data-bake-loop={loop}
        data-bake-themed={themed || undefined}
        className={cn("relative", className)}
      >
        {children}
      </div>
    )
  }

  const themes = entry.themes.length ? entry.themes : [undefined]
  const video = entry.kind === "video" && playing
  const theme = entry.themes.length ? (dark ? "dark" : "light") : undefined

  return (
    <div ref={ref} aria-hidden className={cn("relative", className)}>
      {!video &&
        themes.map((t) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={t ?? "any"}
            src={file(id, t, print ? "jpg" : "webp")}
            alt=""
            width={entry.width}
            height={entry.height}
            decoding="async"
            className={cn(
              "absolute inset-0 size-full",
              t === "light" && "dark:hidden",
              t === "dark" && "not-dark:hidden"
            )}
          />
        ))}
      {video && (
        <video
          key={theme ?? "any"}
          src={file(id, theme, "mp4")}
          width={entry.width}
          height={entry.height}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 size-full"
        />
      )}
    </div>
  )
}
