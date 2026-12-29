import { describe, expect, it } from "vitest"
import {
  DAYS,
  dayToShare,
  recallWithReviews,
  recallWithoutReview,
  REVIEW_DAYS,
  shareToDay,
} from "@/lib/recall"

/** Python's round(): halves go to the even neighbour. */
function pythonRound(value: number): number {
  const floor = Math.floor(value)
  const half = Math.abs(value - floor - 0.5) < 1e-9
  return half ? floor + (floor % 2) : Math.round(value)
}

/** sm2.py, for a snippet rated Easy (5) every time. */
function easySchedule(reviews: number): number[] {
  const days: number[] = []
  let day = 0
  let interval = 1
  let ease = 2.5
  for (let i = 0; i < reviews; i++) {
    interval = i === 0 ? 4 : i === 1 ? 6 : pythonRound(interval * ease)
    ease += 0.1
    day += interval
    days.push(day)
  }
  return days
}

describe("memory curve", () => {
  it("reviews fall on the days SM-2 schedules", () => {
    expect(REVIEW_DAYS).toEqual(easySchedule(5))
  })

  it("starts full, and every review fills it again", () => {
    const charted = REVIEW_DAYS.filter((day) => day <= DAYS)
    for (const day of [0, ...charted]) {
      expect(recallWithReviews(day)).toBe(1)
    }
    expect(recallWithoutReview(0)).toBe(1)
  })

  it("reviewing never leaves you worse off", () => {
    for (let day = 1; day <= DAYS; day++) {
      expect(recallWithReviews(day)).toBeGreaterThan(recallWithoutReview(day))
    }
  })

  it("maps a day to the axis and back", () => {
    for (const day of [0, 4, 26, DAYS]) {
      expect(shareToDay(dayToShare(day))).toBeCloseTo(day)
    }
  })
})
