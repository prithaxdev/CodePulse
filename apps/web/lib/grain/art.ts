import {
  recallWithReviews,
  recallWithoutReview,
  shareToDay,
} from "@/lib/recall"
import {
  mix,
  rgb,
  smooth,
  type Field,
  type GrainOptions,
  type RGB,
} from "./engine"

type Sample = ReturnType<Field>

const at = (color: RGB, density: number): Sample => [
  color[0],
  color[1],
  color[2],
  Math.min(1, Math.max(0, density)),
]

// ─── Memory: how much is left, day by day ──────────────────────────

const RAMP: [number, RGB][] = [
  [1, rgb("#1f9b78")],
  [0.93, rgb("#4fb98a")],
  [0.86, rgb("#a5d98a")],
  [0.78, rgb("#e9e48f")],
  [0.7, rgb("#f6bd7c")],
  [0.6, rgb("#ef8f72")],
  [0, rgb("#ef8f72")],
]

function recallColor(recall: number): RGB {
  for (let i = 1; i < RAMP.length; i++) {
    const [low, color] = RAMP[i]
    const [high, brighter] = RAMP[i - 1]
    if (recall >= low) {
      return mix(color, brighter, Math.min(1, (recall - low) / (high - low)))
    }
  }
  return RAMP[RAMP.length - 1][1]
}

const memory: Field = (x, y, w, h) => {
  const recall = recallWithReviews(shareToDay(x / w))
  const top = h * (1 - recall) * 1.5 + h * 0.05
  const depth = (y - top) / h
  const density =
    depth < 0
      ? 0
      : smooth(0, 0.035, depth) *
        (1 - smooth(0.12, 0.94 - (top / h) * 0.4, depth)) *
        (0.35 + (0.75 * (recall - 0.55)) / 0.45) *
        (1 - smooth(0.78, 1, y / h))
  return at(recallColor(recall - Math.max(0, depth) * 0.22), density)
}

const forgetting: Field = (x, y, w, h) => {
  const recall = recallWithoutReview(shareToDay(x / w))
  const top = h * (1 - recall) * 0.92 + h * 0.05
  const depth = (y - top) / h
  const shade = 0.6 + ((recall - 0.2) / 0.8) * 0.4
  const density =
    depth < 0
      ? 0
      : smooth(0, 0.05, depth) *
        (1 - smooth(0.1, 0.95, depth)) *
        (0.1 + 0.95 * Math.pow(recall, 0.8)) *
        (1 - 0.6 * smooth(0.3, 1, x / w)) *
        (1 - smooth(0.84, 1, y / h))
  return at(recallColor(shade - Math.max(0, depth) * 0.2), density)
}

// ─── Washes: fill a stage behind a product window ──────────────────

/** A base colour lit by soft sources: [x, y, radius, colour] in box shares. */
function wash(base: string, lights: [number, number, number, string][]): Field {
  const ground = rgb(base)
  const sources = lights.map(
    ([x, y, radius, color]) => [x, y, radius, rgb(color)] as const
  )
  return (x, y, w, h) => {
    let color = ground
    for (const [cx, cy, radius, light] of sources) {
      const distance = Math.hypot((x / w - cx) * 1.15, (y / h - cy) * 0.95)
      color = mix(
        color,
        light,
        1 - smooth(radius * 0.15, radius * 1.25, distance)
      )
    }
    return at(color, 1)
  }
}

/** The light behind the three steps, warming from faded to remembered. */
function dawn(from: string, to: string, high: string, low: string): Field {
  const [a, b, c, d] = [from, to, high, low].map(rgb)
  return (x, y, w, h) => {
    const u = x / w
    const v = y / h
    const base = mix(a, b, smooth(0, 1, u * 0.75 + v * 0.35))
    const upper = 1 - smooth(0.05, 0.6, Math.hypot((u - 0.85) * 1.1, v - 0.1))
    const lower = 1 - smooth(0.05, 0.6, Math.hypot(u - 0.1, v - 1))
    return at(mix(mix(base, c, upper), d, lower), 1)
  }
}

// ─── Plates: one drawing per algorithm ─────────────────────────────

const C = {
  emerald: rgb("#1f9b78"),
  lime: rgb("#a5d98a"),
  yellow: rgb("#e9e48f"),
  apricot: rgb("#f2a968"),
  salmon: rgb("#ef8f72"),
  plum: rgb("#c184b2"),
  pink: rgb("#f0c3dd"),
  violet: rgb("#8a7fd0"),
  iris: rgb("#c6bff0"),
  ocean: rgb("#5fb4de"),
  ice: rgb("#bfe6f2"),
}

/** p and q run from the centre, in units of the shorter side; W is the width. */
function plate(draw: (p: number, q: number, W: number) => Sample): Field {
  return (x, y, w, h) => {
    const unit = Math.min(w / 1.16, h)
    return draw((x - w / 2) / unit, (y - h / 2) / unit, w / unit)
  }
}

const disc = (p: number, q: number, cx: number, cy: number, r: number) =>
  Math.hypot(p - cx, q - cy) / r

/** Discs spaced and sized by the interval before each review. */
const sm2 = plate((p, q, W) => {
  const xs = [0.05, 0.13, 0.26, 0.47, 0.8]
  const radii = [0.045, 0.065, 0.1, 0.155, 0.235]
  const shrink = Math.min(1, W / 1.45)
  let density = 0
  let color = C.emerald
  xs.forEach((x, i) => {
    const r = radii[i] * shrink
    const cx = (x - 0.5) * W * 0.94
    const k = disc(p, q, cx, 0.235 - r, r)
    if (k >= 1.05) return
    const side = (p - cx) / r
    const d = (1 - smooth(0.94, 1.04, k)) * (0.72 - 0.42 * side)
    if (d > density) {
      density = d
      color = mix(C.emerald, i > 2 ? C.yellow : C.lime, smooth(-1, 1.1, side))
    }
  })
  return at(color, density)
})

/** Word frequencies: the common ones stay thin, the rare one goes solid. */
const tfidf = plate((p, q, W) => {
  const heights = [0.3, 0.42, 0.26, 0.48, 0.34, 0.74, 0.3, 0.4, 0.24]
  const u = (p / (W * 0.86) + 0.5) * heights.length
  const i = Math.floor(u)
  const f = u - i
  if (i < 0 || i >= heights.length || f < 0.12 || f > 0.88) return at(C.ice, 0)
  const top = 0.36 - heights[i]
  if (q < top || q > 0.36) return at(C.ice, 0)
  const v = (q - top) / heights[i]
  return i === 5
    ? at(mix(C.violet, C.ocean, v), 1 - 0.35 * v)
    : at(mix(C.ocean, C.ice, v), 0.42 * (1 - v * 0.75))
})

/** Two vectors from one origin, and the angle between them. */
const similarity = plate((p, q) => {
  const x = p + 0.42
  const y = 0.34 - q
  const r = Math.hypot(x, y)
  const angle = Math.atan2(y, x)
  const low = 0.22
  const high = 0.92
  let density = 0
  if (r < 0.88) {
    if (angle > low && angle < high) {
      density = 0.72 * (1 - smooth(0.15, 0.8, r)) + 0.06
    }
    if (r < 0.8) {
      const line = (a: number) =>
        1 - smooth(0.006, 0.02, Math.abs(angle - a) * r)
      density = Math.max(density, line(low), line(high))
    }
  }
  return at(mix(C.violet, C.pink, smooth(low, high, angle)), density)
})

/** Three clouds, each gathering round its centroid. */
const clustering = plate((p, q) => {
  const clouds: [number, number, number, RGB, RGB][] = [
    [-0.32, -0.08, 0.22, C.emerald, C.lime],
    [0.1, 0.17, 0.19, C.apricot, C.yellow],
    [0.36, -0.17, 0.2, C.violet, C.iris],
  ]
  let density = 0
  let color = C.lime
  for (const [cx, cy, r, core, edge] of clouds) {
    const k = disc(p, q, cx, cy, r)
    const d = k < 0.2 ? 1 : 0.62 * Math.exp(-k * k * 1.5)
    if (d > density) {
      density = d
      color = mix(core, edge, smooth(0.2, 1.3, k))
    }
  }
  return at(color, density < 0.03 ? 0 : density)
})

/** The edit-distance matrix: cheap along the diagonal, dear away from it. */
const duplicate = plate((p, q) => {
  const n = 7
  const size = 0.76
  const u = (p / size + 0.5) * n
  const v = (q / size + 0.5) * n
  const i = Math.floor(u)
  const j = Math.floor(v)
  const inCell = (f: number) => f >= 0.07 && f <= 0.93
  if (i < 0 || j < 0 || i >= n || j >= n || !inCell(u - i) || !inCell(v - j)) {
    return at(C.apricot, 0)
  }
  if (i === 4 && j === 4) return at(C.salmon, 1)
  const off = Math.abs(i - j)
  return at(
    mix(C.apricot, C.yellow, Math.min(1, off / 4)),
    [0.92, 0.42, 0.24, 0.14, 0.09, 0.06, 0.04][off]
  )
})

/** Each pick keeps only what the earlier picks did not already say. */
const summarizer = plate((p, q) => {
  const xs = [-0.3, -0.09, 0.11, 0.29]
  for (let i = 0; i < xs.length; i++) {
    const k = disc(p, q, xs[i], 0, 0.25)
    if (k >= 1) continue
    const t = i ? 0.25 + i * 0.12 : smooth(-0.5, 0.2, p) * 0.4
    return at(
      mix(C.plum, i % 2 ? C.pink : C.apricot, t),
      (1 - smooth(0.95, 1, k)) *
        (0.96 - i * 0.2) *
        (1 - 0.35 * smooth(-0.25, 0.25, q))
    )
  }
  return at(C.plum, 0)
})

/** Snippets, and what they build on. */
const NODES = [
  [-0.42, 0.06, 0.085],
  [-0.12, -0.2, 0.065],
  [-0.1, 0.22, 0.05],
  [0.18, 0.02, 0.075],
  [0.42, -0.2, 0.05],
  [0.44, 0.2, 0.06],
]
const EDGES = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [3, 4],
  [3, 5],
]
const graph = plate((p, q) => {
  let density = 0
  let color = C.emerald
  for (const [from, to] of EDGES) {
    const [ax, ay] = NODES[from]
    const dx = NODES[to][0] - ax
    const dy = NODES[to][1] - ay
    const t = ((p - ax) * dx + (q - ay) * dy) / (dx * dx + dy * dy)
    if (t < 0 || t > 1) continue
    const distance = Math.hypot(p - ax - t * dx, q - ay - t * dy)
    const d = (1 - smooth(0.006, 0.03, distance)) * (0.85 - 0.5 * t)
    if (d > density) {
      density = d
      color = mix(C.emerald, C.yellow, t)
    }
  }
  NODES.forEach(([cx, cy, r], i) => {
    const k = disc(p, q, cx, cy, r)
    if (k >= 1.04) return
    density = 1 - smooth(0.92, 1.04, k)
    color = mix(C.emerald, C.lime, i / 6)
  })
  return at(color, density)
})

/** Languages ranked by score: a long tail that thins out. */
const language = plate((p, q, W) => {
  const n = 8
  const u = (q / 0.76 + 0.5) * n
  const i = Math.floor(u)
  const f = u - i
  const x = p / (W * 0.86) + 0.5
  if (i < 0 || i >= n || f < 0.16 || f > 0.84 || x < 0) return at(C.ocean, 0)
  const length = Math.pow(i + 1, -0.62)
  return at(
    mix(C.emerald, C.ocean, i / 7),
    x > length ? 0 : (1 - smooth(0.25, 1, x / length)) * 0.95 + 0.06
  )
})

// ─── Everything a <Grain> can show ─────────────────────────────────

interface Art extends GrainOptions {
  field: Field
}

const curve = (field: Field, seed: number): Art => ({ field, seed, step: 3 })
const drawing = (field: Field, seed: number): Art => ({ field, seed, step: 2 })
const light = (field: Field, seed: number): Art => ({ field, seed, step: 5 })

const ART = {
  memory: curve(memory, 8),
  forgetting: curve(forgetting, 12),

  faded: light(dawn("#f4c39a", "#efe3a6", "#f7e9b8", "#f0a98c"), 7),
  warming: light(dawn("#ece6a2", "#c3e2a0", "#f3eeb4", "#e6d48f"), 8),
  remembered: light(dawn("#bfe2a4", "#7fc99a", "#dff0b6", "#4fb98a"), 9),

  dusk: light(
    wash("#e8d3ea", [
      [0.1, 0.2, 0.42, "#b2c6d8"],
      [0.62, 0.3, 0.46, "#edcfe8"],
      [0.95, 0.75, 0.4, "#bdb4dc"],
      [0.18, 0.95, 0.38, "#c4bde2"],
    ]),
    3
  ),
  plum: light(
    wash("#ddb9c6", [
      [0.9, 0.15, 0.5, "#c184b2"],
      [0.12, 0.1, 0.34, "#cb94b4"],
      [0.38, 0.62, 0.46, "#ecdcc0"],
      [0.95, 0.95, 0.36, "#d3a3c2"],
    ]),
    2
  ),
  meadow: light(
    wash("#c3e6b4", [
      [0.12, 0.22, 0.44, "#9cd394"],
      [0.72, 0.18, 0.4, "#dcf2b8"],
      [0.9, 0.85, 0.44, "#93cdb2"],
      [0.35, 0.9, 0.36, "#e6f3cc"],
    ]),
    4
  ),
  apricot: light(
    wash("#ecd0ab", [
      [0.3, 0.16, 0.42, "#e5ac74"],
      [0.96, 0.1, 0.36, "#d8cfd6"],
      [0.06, 0.3, 0.26, "#bcb6de"],
      [0.66, 0.8, 0.48, "#f1dfc4"],
    ]),
    5
  ),

  sm2: drawing(sm2, 5),
  tfidf: drawing(tfidf, 7),
  similarity: drawing(similarity, 8),
  clustering: drawing(clustering, 8),
  duplicate: drawing(duplicate, 13),
  summarizer: drawing(summarizer, 5),
  graph: drawing(graph, 7),
  language: drawing(language, 10),
} satisfies Record<string, Art>

export type ArtName = keyof typeof ART

export const getArt = (name: ArtName): Art => ART[name]
