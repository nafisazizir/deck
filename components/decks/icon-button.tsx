"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

// A ziiz tooltip naming a control and its shortcut, so the toolbar can stay
// icons only without hiding what each one does.
export function Hint({
  label,
  shortcut,
  children,
}: {
  label: string
  shortcut?: string
  children: React.ReactElement
}) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent side="bottom">
        {label}
        {shortcut && <Kbd>{shortcut}</Kbd>}
      </TooltipContent>
    </Tooltip>
  )
}

export function IconButton({
  label,
  shortcut,
  ...props
}: React.ComponentProps<typeof Button> & {
  label: string
  shortcut?: string
}) {
  return (
    <Hint label={label} shortcut={shortcut}>
      <Button variant="ghost" size="icon-sm" aria-label={label} {...props} />
    </Hint>
  )
}
