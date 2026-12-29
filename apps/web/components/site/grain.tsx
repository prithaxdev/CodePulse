"use client"

import { useCallback } from "react"
import { getArt, type ArtName } from "@/lib/grain/art"
import { mount } from "@/lib/grain/engine"
import { cn } from "@/lib/utils"

/**
 * A picture made of grain. Fills its parent, which needs a height. It's
 * decoration: say in text whatever it shows.
 */
export function Grain({
  art,
  className,
}: {
  art: ArtName
  className?: string
}) {
  const ref = useCallback(
    (canvas: HTMLCanvasElement) => {
      const { field, ...options } = getArt(art)
      return mount(canvas, field, options)
    },
    [art]
  )

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 block size-full",
        className
      )}
    />
  )
}
