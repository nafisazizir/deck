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
// paint, and this hook keeps the class in step when the reader flips it.
export function useDeckTheme() {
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

  const setTheme = React.useCallback((next: DeckTheme) => {
    localStorage.setItem(KEY, next)
    listeners.forEach((l) => l())
  }, [])

  return [theme, setTheme] as const
}
