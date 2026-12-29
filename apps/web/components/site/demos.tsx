"use client"

import { useState, type CSSProperties, type ReactNode } from "react"

// The product windows. Every number in them is real output from apps/api:
//   review     sm2.py on a new snippet (ease 2.5)
//   search     /api/search for "cleanup interval" over these snippets plus the
//              50 in tests/fixtures/sample_snippets.json
//   duplicate  duplicate.py on the whole snippet, with one variable renamed
//   topics     /api/clusters over eight snippets
//   thread     /api/summarize over three React snippets from the fixtures
// Only the review window answers. The rest are pictures of the app, so they
// are inert: nothing in them can be focused or clicked.

const tone = (color: string) => ({ "--tone": color }) as CSSProperties
const meter = (color: string) => ({ "--meter": color }) as CSSProperties
const chip = (color: string) => ({ "--chip": color }) as CSSProperties

export function CleanupCode({ name = "id" }: { name?: ReactNode }) {
  return (
    <>
      <span className="f">useEffect</span>
      {"(() => {\n  "}
      <span className="k">const</span> {name} ={" "}
      <span className="f">setInterval</span>(tick,{" "}
      <span className="n">1000</span>){"\n  "}
      <span className="k">return</span> () =&gt;{" "}
      <span className="f">clearInterval</span>({name}){"\n}, [])"}
    </>
  )
}

const RATINGS = [
  {
    label: "Forgot",
    next: "1 day",
    tone: "var(--recall-lost)",
    outcome: "Back tomorrow. Its schedule starts over.",
  },
  {
    label: "Hard",
    next: "2 days",
    tone: "var(--butter)",
    outcome: "Next review in 2 days. Ease 2.5 to 2.36.",
  },
  {
    label: "Easy",
    next: "4 days",
    tone: "var(--mint)",
    outcome: "Next review in 4 days. Ease 2.5 to 2.6.",
  },
]

export function ReviewDemo() {
  const [picked, setPicked] = useState(RATINGS[2])

  return (
    <div className="fk-window">
      <div className="fk-window-bar">
        <span>useEffect cleanup</span>
        <span className="fk-chip">TypeScript</span>
      </div>
      <pre className="fk-code">
        <CleanupCode />
      </pre>
      <div className="grid gap-3 px-4 pb-4">
        <div
          className="fk-rate"
          role="group"
          aria-label="How well did you remember it?"
        >
          {RATINGS.map((rating) => (
            <button
              key={rating.label}
              type="button"
              aria-pressed={rating === picked}
              onClick={() => setPicked(rating)}
              style={tone(rating.tone)}
            >
              {rating.label}
              <small>{rating.next}</small>
            </button>
          ))}
        </div>
        <p className="soft" aria-live="polite">
          {picked.outcome}
        </p>
      </div>
    </div>
  )
}

const RESULTS = [
  { title: "useEffect cleanup", score: 0.47, meter: "var(--ink)" },
  { title: "clearTimeout on unmount", score: 0.22, meter: "var(--ink-soft)" },
  {
    title: "Supabase real-time subscription",
    score: 0.11,
    meter: "var(--line-control)",
  },
]

export function SearchDemo() {
  return (
    <div className="fk-window p-3" inert>
      <div className="fk-field">cleanup interval</div>
      <ol className="grid gap-4.5 px-2 pt-4 pb-2">
        {RESULTS.map((result, i) => (
          <li key={result.title} className="grid gap-2">
            <span className="flex justify-between gap-3">
              <span className={i === 0 ? "font-medium" : undefined}>
                {result.title}
              </span>
              <span className="tabular-nums">{result.score.toFixed(2)}</span>
            </span>
            <span className="fk-meter" style={meter(result.meter)}>
              <span style={{ width: `${result.score * 100}%` }} />
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function DuplicateDemo() {
  return (
    <div className="fk-window" inert>
      <pre className="fk-code bg-(--panel)">
        <CleanupCode
          name={
            <b className="rounded-[4px] bg-[#ffdfbd] px-1 py-0.5 font-medium">
              timer
            </b>
          }
        />
      </pre>
      <div className="p-5">
        <p className="title-m mb-1.5">92% similar to “useEffect cleanup”</p>
        <p className="soft mb-5">Flagged from 85% up. Save anyway?</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="fk-btn fk-btn--primary">
            Save anyway
          </button>
          <button type="button" className="fk-btn">
            Open the saved one
          </button>
        </div>
      </div>
    </div>
  )
}

const TOPICS = [
  {
    label: "fetch / cleanup / cleartimeout",
    snippets: "useEffect cleanup, clearTimeout on unmount",
    count: 3,
    color: "var(--recall-full)",
  },
  {
    label: "git / bisect / commit",
    snippets: "Undo last commit, Bisect to find a bug",
    count: 2,
    color: "#8a7fd0",
  },
  {
    label: "grid / ratio / div",
    snippets: "Responsive grid with auto-fill, aspect-ratio",
    count: 3,
    color: "#f2a968",
  },
]

export function TopicsDemo() {
  return (
    <div className="fk-window" inert>
      <div className="fk-window-bar">
        <span>Topics</span>
        <span className="soft">Sorted by k-means</span>
      </div>
      {TOPICS.map((topic) => (
        <div key={topic.label} className="fk-row">
          <span>
            <strong>{topic.label}</strong>
            <small>{topic.snippets}</small>
          </span>
          <span className="fk-chip" style={chip(topic.color)}>
            <i />
            {topic.count}
          </span>
        </div>
      ))}
    </div>
  )
}

const POSTS = [
  "useMemo caches a computed value, useCallback caches a function reference.",
  "useReducer for state machines with multiple related values.",
  "Context + custom hook pattern.",
]

export function ThreadDemo() {
  return (
    <div className="fk-window" inert>
      <div className="fk-window-bar">
        <span>Draft from React hooks</span>
        <span className="soft">{POSTS.length} posts</span>
      </div>
      {POSTS.map((post, i) => (
        <div
          key={post}
          className={`fk-row items-baseline justify-start ${i === 0 ? "is-selected" : ""}`}
        >
          <span className="soft tabular-nums">
            {i + 1}/{POSTS.length}
          </span>
          <span>{post}</span>
        </div>
      ))}
      <div className="px-4 pt-3 pb-4">
        <button type="button" className="fk-btn">
          Copy thread
        </button>
      </div>
    </div>
  )
}
