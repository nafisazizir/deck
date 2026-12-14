"use client"

import * as React from "react"

type Message = { type: "go"; index: number }

// The current slide of one deck, shared by every window that has it open:
// the main view and the presenter view stay on the same slide through a
// BroadcastChannel. With `hash`, the slide number also lives in the URL, so
// a link like /grok-bot#5 opens on slide 5.
export function useDeckNav(
  slug: string,
  total: number,
  { hash = false }: { hash?: boolean } = {}
) {
  const [index, setIndex] = React.useState(0)
  const channel = React.useRef<BroadcastChannel | null>(null)

  const clamp = React.useCallback(
    (n: number) => Math.min(Math.max(n, 0), total - 1),
    [total]
  )

  // The URL is written when the slide changes, not after every render: an
  // effect would write #1 on the first render, before the hash is read, and
  // Strict Mode's second pass would then read that #1 back.
  const show = React.useCallback(
    (next: number) => {
      setIndex(next)
      if (hash) history.replaceState(null, "", `#${next + 1}`)
    },
    [hash]
  )

  React.useEffect(() => {
    const bc = new BroadcastChannel(`deck:${slug}`)
    channel.current = bc
    bc.onmessage = (e: MessageEvent<Message>) => {
      if (e.data?.type === "go") show(clamp(e.data.index))
    }
    return () => bc.close()
  }, [slug, clamp, show])

  React.useEffect(() => {
    if (!hash) return
    const fromHash = () => {
      const n = Number(window.location.hash.slice(1))
      if (Number.isInteger(n) && n >= 1) setIndex(clamp(n - 1))
    }
    fromHash()
    window.addEventListener("hashchange", fromHash)
    return () => window.removeEventListener("hashchange", fromHash)
  }, [hash, clamp])

  const go = React.useCallback(
    (n: number) => {
      const next = clamp(n)
      show(next)
      channel.current?.postMessage({
        type: "go",
        index: next,
      } satisfies Message)
    },
    [clamp, show]
  )

  return [index, go] as const
}

// The keys every deck window shares: arrows, space and page keys step,
// Home and End jump. Anything else goes to `extra`.
export function useStepKeys(
  index: number,
  go: (n: number) => void,
  total: number,
  extra?: (e: KeyboardEvent) => void
) {
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (
        e.target instanceof HTMLElement &&
        e.target.closest("input,textarea,[contenteditable]")
      )
        return
      const k = e.key
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(k)) {
        // On a focused button, Enter and space press the button.
        if (
          (k === "Enter" || k === " ") &&
          e.target instanceof HTMLElement &&
          e.target.closest("button,a")
        )
          return
        e.preventDefault()
        go(index + 1)
      } else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(k)) {
        e.preventDefault()
        go(index - 1)
      } else if (k === "Home") go(0)
      else if (k === "End") go(total - 1)
      else extra?.(e)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [index, go, total, extra])
}
