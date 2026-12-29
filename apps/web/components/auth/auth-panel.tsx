import Link from "next/link"
import type { ReactNode } from "react"

/** Heading, Clerk's form, and the way to the other form. */
export function AuthPanel({
  title,
  lead,
  swap,
  children,
}: {
  title: string
  lead: string
  swap: { question: string; label: string; href: string }
  children: ReactNode
}) {
  return (
    <div className="cp-auth grid max-w-100 gap-8">
      <div className="grid gap-3">
        <h1 className="display-s">{title}</h1>
        <p className="body-l muted">{lead}</p>
      </div>
      {children}
      <p className="body-m muted">
        {swap.question}{" "}
        <Link className="fk-link ml-1 text-base" href={swap.href}>
          {swap.label}
        </Link>
      </p>
    </div>
  )
}
