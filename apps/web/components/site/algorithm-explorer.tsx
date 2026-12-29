"use client"

import { useRef, useState, type CSSProperties } from "react"
import {
  ALGORITHM_DIR,
  algorithmSources,
  type AlgorithmSource,
} from "@/lib/algorithm-sources"
import { highlightLine } from "@/lib/highlight-python"
import { Grain } from "./grain"

// Room for the longest excerpt, so switching never moves the page.
const MAX_LINES = Math.max(
  ...algorithmSources.map((source) => source.code.split("\n").length)
)

export function AlgorithmExplorer({
  initialId,
}: {
  initialId: AlgorithmSource["id"]
}) {
  const [id, setId] = useState(initialId)
  const panel = useRef<HTMLDivElement>(null)
  const active =
    algorithmSources.find((source) => source.id === id) ?? algorithmSources[0]

  function pick(next: AlgorithmSource["id"]) {
    setId(next)
    // On a phone the code sits below the list: bring it up, or the tap
    // seems to do nothing.
    const top = panel.current?.getBoundingClientRect().top ?? 0
    if (top > window.innerHeight * 0.75) {
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches
      panel.current?.scrollIntoView({ behavior: still ? "auto" : "smooth" })
    }
  }

  return (
    <section
      aria-label="The code"
      className="cp-enter-block grid items-start gap-x-15 gap-y-10 pb-18 [--i:2] md:pb-25 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
    >
      <div>
        <ul>
          {algorithmSources.map((source) => (
            <li key={source.id} className="border-t border-(--line-list)">
              <button
                type="button"
                className="cp-pick py-5.25"
                aria-pressed={source.id === id}
                onClick={() => pick(source.id)}
              >
                <span className="flex items-baseline justify-between gap-4">
                  <span className="title-m">{source.name}</span>
                  <span className="body-s">{source.lines} lines</span>
                </span>
                <span className="body-s muted mt-1 block">
                  {source.purpose}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="body-m muted border-t border-(--line-list) pt-5">
          Python standard library only.
        </p>
      </div>

      <div ref={panel} className="min-w-0 rounded-2xl bg-(--panel) p-2.5">
        <div className="relative h-80">
          <Grain art={active.id} />
        </div>
        <div className="fk-window">
          <div className="fk-window-bar">
            <span className="code-s min-w-0 [overflow-wrap:anywhere]">
              {ALGORITHM_DIR}/{active.file}
            </span>
            <span className="fk-chip">Python</span>
          </div>
          <pre
            key={active.id}
            className="fk-code min-h-[calc(var(--lines)*1lh+32px)] animate-in duration-150 fade-in focus-visible:-outline-offset-2"
            style={{ "--lines": MAX_LINES } as CSSProperties}
            tabIndex={0}
            role="region"
            aria-label={`${active.name} source code`}
          >
            {active.code.split("\n").map((line, i) => (
              <span key={i}>
                {highlightLine(line).map((part, j) => (
                  <span key={j} className={part.kind}>
                    {part.text}
                  </span>
                ))}
                {"\n"}
              </span>
            ))}
          </pre>
          <p className="soft border-t border-(--line) px-4 py-3">
            Excerpt from a {active.lines}-line file
          </p>
        </div>
      </div>
    </section>
  )
}
