"use client"

import * as React from "react"

export type DeckTheme = "light" | "dark"

const KEY = "deck-study-theme"
const listeners = new Set<() => void>()

function read(): DeckTheme {
  return localStorage.getItem(KEY) === "dark" ? "dark" : "light"
}

function apply(theme: DeckTheme) {
  const root = document.documentElement
  root.classList.toggle("dark", theme === "dark")
  root.style.colorScheme = theme
}

// ziiz's dark ramp is the .dark class on <html>. The choice is kept in
// localStorage; the inline script in app/layout.tsx applies it before first
// paint, and this hook flips it when the reader presses T. There is no
// on-screen control: every page calls this once, so T works everywhere.
export function useThemeKey() {
  const theme = React.useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    read,
    () => "light" as DeckTheme
  )

  React.useEffect(() => {
    apply(theme)
  }, [theme])

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.toLowerCase() !== "t")
        return
      if (
        e.target instanceof HTMLElement &&
        e.target.closest("input,textarea,[contenteditable]")
      )
        return
      localStorage.setItem(KEY, read() === "dark" ? "light" : "dark")
      listeners.forEach((l) => l())
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])
}
