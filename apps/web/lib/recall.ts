/**
 * The memory curve on the home page.
 *
 * The review days are real: they're what sm2.py returns for a new snippet
 * rated Easy every time (4, 6, 16, 45, then 130 days apart). The decay between
 * them is illustrative.
 */

/** Days the chart covers. */
export const DAYS = 90

/** Day each review falls on. The last one is off the chart. */
export const REVIEW_DAYS = [4, 10, 26, 71, 201]

/** Recall just before each review: every review flattens the next decay. */
const LOWS = [0.6, 0.75, 0.8, 0.82, 0.84]

export function recallWithReviews(day: number): number {
  const next = REVIEW_DAYS.findIndex((review) => day < review)
  const i = next === -1 ? REVIEW_DAYS.length - 1 : next
  const from = i === 0 ? 0 : REVIEW_DAYS[i - 1]
  const share = (day - from) / (REVIEW_DAYS[i] - from)
  return 1 - (1 - LOWS[i]) * Math.pow(share, 0.615)
}

export function recallWithoutReview(day: number): number {
  return 0.2 + 0.8 * Math.exp(-1.75 * Math.pow(day, 0.6))
}

// The axis is a square root, so the busy first days get room: a day sits at
// sqrt(day / DAYS) across the field.
export const dayToShare = (day: number) => Math.sqrt(day / DAYS)
export const shareToDay = (share: number) => share * share * DAYS
