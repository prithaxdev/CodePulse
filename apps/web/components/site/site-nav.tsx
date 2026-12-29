"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSyncExternalStore } from "react"
import { Logo } from "@/components/brand/logo"
import { watchJumps } from "@/lib/smooth-jumps"

const LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/features", label: "Features" },
  { href: "/algorithms", label: "Algorithms" },
]

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true })
  return () => window.removeEventListener("scroll", onChange)
}

export function SiteNav() {
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 8,
    () => false
  )

  return (
    <>
      <header ref={watchJumps} className="cp-bar" data-scrolled={scrolled}>
        <div className="fk-nav cp-wrap py-2 md:py-4">
          <Link href="/" className="md:mr-3">
            <Logo className="h-5 w-auto md:h-6" />
          </Link>
          <nav aria-label="Main" className="hidden gap-x-8 md:flex">
            <PageLinks />
          </nav>
          <div className="ml-auto flex gap-2">
            <Link className="fk-btn" href="/sign-in">
              Sign in
            </Link>
            <Link className="fk-btn fk-btn--primary" href="/sign-up">
              Start free
            </Link>
          </div>
        </div>
      </header>
      {/* A phone has no room to keep two rows on screen: this one scrolls away. */}
      <nav
        aria-label="Main"
        className="fk-nav cp-wrap justify-between pb-4 md:hidden"
      >
        <PageLinks />
      </nav>
    </>
  )
}

function PageLinks() {
  const pathname = usePathname()

  return LINKS.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname === href ? "page" : undefined}
    >
      {label}
    </Link>
  ))
}
