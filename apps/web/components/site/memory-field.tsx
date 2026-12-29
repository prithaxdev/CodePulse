"use client"

import { useState, type CSSProperties, type KeyboardEvent } from "react"
import {
  DAYS,
  dayToShare,
  recallWithReviews,
  recallWithoutReview,
  REVIEW_DAYS,
  shareToDay,
} from "@/lib/recall"
import { CleanupCode } from "./demos"
import { Grain } from "./grain"

const STEPS = 1000
const START_DAY = 18
const DAY_KEYS: Record<string, number> = {
  ArrowRight: 1,
  ArrowUp: 1,
  ArrowLeft: -1,
  ArrowDown: -1,
}

const dayToPosition = (day: number) => Math.round(dayToShare(day) * STEPS)
const percent = (share: number) => `${Math.round(share * 100)}%`

/** Ninety days of one snippet's memory. Drag, or use the arrow keys, to read any day. */
export function MemoryField() {
  const [position, setPosition] = useState(dayToPosition(START_DAY))
  const [reviewed, setReviewed] = useState(true)

  const day = Math.round(shareToDay(position / STEPS))
  const kept = recallWithReviews(day)
  const lost = recallWithoutReview(day)
  const label =
    reviewed && REVIEW_DAYS.includes(day)
      ? `Day ${day}, reviewed`
      : `Day ${day}`

  // Positions are finer than days, so the arrow keys step by day instead.
  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const step = DAY_KEYS[event.key]
    if (!step) return
    event.preventDefault()
    setPosition(dayToPosition(Math.min(DAYS, Math.max(0, day + step))))
  }

  return (
    <>
      <div
        className="cp-field"
        data-flip={position > STEPS * 0.56}
        style={{ "--at": `${(position / STEPS) * 100}%` } as CSSProperties}
      >
        <Grain art={reviewed ? "memory" : "forgetting"} className="cp-draw" />
        <input
          className="cp-range"
          type="range"
          min={0}
          max={STEPS}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          onKeyDown={handleKeyDown}
          aria-label="Days since you saved the snippet"
          aria-valuetext={`Day ${day}: ${percent(kept)} remembered with SM-2, ${percent(lost)} without review`}
        />
        <div className="cp-hand cp-enter-block [--i:4]" />
        <div className="cp-day label cp-enter-block [--i:4]" aria-hidden="true">
          {label}
        </div>
        <div
          className="fk-window cp-ride cp-enter-block [--i:5]"
          aria-hidden="true"
        >
          <div className="fk-window-bar">
            <span>useEffect cleanup</span>
            <span className="fk-chip">TypeScript</span>
          </div>
          <pre
            className="fk-code fk-code--s overflow-hidden px-4 py-3"
            style={{
              opacity: 0.12 + 0.88 * Math.pow(reviewed ? kept : lost, 1.6),
            }}
          >
            <CleanupCode />
          </pre>
          <div className="grid gap-2.5 px-4 pb-3.5">
            <Recall label="With SM-2" share={kept} color="var(--recall-full)" />
            <Recall
              label="Without review"
              share={lost}
              color="var(--recall-lost)"
            />
          </div>
        </div>
      </div>

      <div className="cp-axis body-s soft" aria-hidden="true">
        <span className="left-[clamp(20px,4vw,56px)]">Day 0</span>
        {REVIEW_DAYS.filter((review) => review <= DAYS).map((review) => (
          <span
            key={review}
            className="-translate-x-1/2"
            style={{ left: percent(dayToShare(review)) }}
          >
            {review}
          </span>
        ))}
        <span className="right-3 max-md:hidden">{DAYS}</span>
      </div>

      <div className="cp-wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-4 pt-5">
        <div
          className="fk-tabs"
          role="group"
          aria-label="Show memory"
          data-second={!reviewed}
        >
          <button
            type="button"
            aria-pressed={reviewed}
            onClick={() => setReviewed(true)}
          >
            With SM-2
          </button>
          <button
            type="button"
            aria-pressed={!reviewed}
            onClick={() => setReviewed(false)}
          >
            Without review
          </button>
        </div>
        <p className="body-s muted">
          Illustrative decay, real review days. Drag across the field to read
          any day.
        </p>
      </div>
    </>
  )
}

function Recall({
  label,
  share,
  color,
}: {
  label: string
  share: number
  color: string
}) {
  return (
    <div className="grid gap-1.25">
      <span className="flex justify-between">
        <span>{label}</span>
        <span>{percent(share)}</span>
      </span>
      <span className="fk-meter" style={{ "--meter": color } as CSSProperties}>
        <span style={{ width: percent(share) }} />
      </span>
    </div>
  )
}
