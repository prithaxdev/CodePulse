"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Logo } from "@/components/brand/logo"

const LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/features", label: "Features" },
  { href: "/algorithms", label: "Algorithms" },
]

export function SiteNav() {
  const pathname = usePathname()

  return (
    <header>
      <nav className="fk-nav cp-wrap py-4" aria-label="Main">
        <Link href="/" className="md:mr-3">
          <Logo className="h-5 w-auto md:h-6" />
        </Link>
        <div className="order-last flex w-full justify-between gap-x-8 md:order-none md:w-auto">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="ml-auto flex gap-2">
          <Link className="fk-btn" href="/sign-in">
            Sign in
          </Link>
          <Link className="fk-btn fk-btn--primary" href="/sign-up">
            Start free
          </Link>
        </div>
      </nav>
    </header>
  )
}
