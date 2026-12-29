import type { ReactNode } from "react"
import type { ArtName } from "@/lib/grain/art"
import { cn } from "@/lib/utils"
import { Grain } from "./grain"

/** A field of grain holding one product window. */
export function Stage({
  art,
  className,
  children,
}: {
  art: ArtName
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn("fk-stage", className)}>
      <div className="fk-stage-grain">
        <Grain art={art} />
      </div>
      {children}
    </div>
  )
}
