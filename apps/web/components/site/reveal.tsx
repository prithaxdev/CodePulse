"use client"

import type { ReactNode } from "react"

/** Blocks that arrive together follow one another, up to this many steps. */
const MAX_STEPS = 3

let observer: IntersectionObserver | undefined

function handleEntries(entries: IntersectionObserverEntry[]) {
  let step = 0
  for (const { target, isIntersecting, boundingClientRect } of entries) {
    const block = target as HTMLElement
    if (!block.dataset.reveal) {
      // First look, once the browser has settled on a scroll position. What's
      // already on screen, or above it, stays as it is.
      if (boundingClientRect.top < window.innerHeight) {
        observer?.unobserve(block)
      } else {
        block.dataset.reveal = "waiting"
      }
    } else if (isIntersecting) {
      block.style.setProperty("--i", String(Math.min(step++, MAX_STEPS)))
      block.dataset.reveal = "shown"
      observer?.unobserve(block)
    }
  }
}

function watch(block: HTMLDivElement) {
  observer ??= new IntersectionObserver(handleEntries, {
    rootMargin: "0px 0px -10% 0px",
  })
  observer.observe(block)
  return () => observer?.unobserve(block)
}

/**
 * Fades its content up the first time it scrolls into view. The server sends
 * it visible, so nothing depends on this script having run.
 */
export function Reveal({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div ref={watch} className={className}>
      {children}
    </div>
  )
}
