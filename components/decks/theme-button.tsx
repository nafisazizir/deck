"use client"

import { IconMoon, IconSun } from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import { useDeckTheme } from "@/components/decks/use-deck-theme"

export function ThemeButton({
  variant = "ghost",
}: {
  variant?: "ghost" | "outline"
}) {
  const [theme, setTheme] = useDeckTheme()
  const next = theme === "dark" ? "light" : "dark"
  return (
    <Button
      variant={variant}
      size="icon"
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme (T)`}
      onClick={() => setTheme(next)}
    >
      {theme === "dark" ? <IconSun /> : <IconMoon />}
    </Button>
  )
}
