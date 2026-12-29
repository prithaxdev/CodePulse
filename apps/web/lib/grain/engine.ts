/**
 * Fleck's grain engine: paints a field of colour that breaks into flecks
 * where it thins out. Every picture on the public pages is one of these.
 */

export type RGB = [number, number, number]

/**
 * Colour and density at a point, in CSS pixels. Density 1 is solid; as it
 * falls to 0 the colour breaks into flecks.
 */
export type Field = (
  x: number,
  y: number,
  w: number,
  h: number
) => [number, number, number, number]

export interface GrainOptions {
  /** Distance between field samples; colour is interpolated in between. */
  step?: number
  seed?: number
}

/** How far each fleck strays from its colour, in 8-bit levels. */
const GRAIN = 30
/** Past this many pixels, paint at a lower resolution instead. */
const MAX_PIXELS = 2_600_000

export function rgb(hex: string): RGB {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

export function smooth(a: number, b: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export function mix(a: RGB, b: RGB, t: number): RGB {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ]
}

export function paint(
  canvas: HTMLCanvasElement,
  field: Field,
  { step = 4, seed = 1 }: GrainOptions = {}
): void {
  const w = canvas.clientWidth
  const h = canvas.clientHeight
  const ctx = canvas.getContext("2d")
  if (!w || !h || !ctx) return

  let scale = window.devicePixelRatio > 1 ? 1.5 : 1
  if (w * h * scale * scale > MAX_PIXELS)
    scale = Math.sqrt(MAX_PIXELS / (w * h))
  const width = Math.round(w * scale)
  const height = Math.round(h * scale)
  canvas.width = width
  canvas.height = height

  // Sample the field on a coarse grid…
  const cols = Math.ceil(w / step) + 2
  const rows = Math.ceil(h / step) + 2
  const grid = new Float32Array(cols * rows * 4)
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      grid.set(field(i * step, j * step, w, h), (j * cols + i) * 4)
    }
  }

  // …then interpolate it per pixel and let xorshift noise decide what shows.
  const image = ctx.createImageData(width, height)
  const data = image.data
  const inverse = 1 / (scale * step)
  let r = (seed * 2654435761) >>> 0 || 1
  for (let j = 0; j < height; j++) {
    const fy = j * inverse
    const y0 = fy | 0
    const ty = fy - y0
    for (let i = 0; i < width; i++) {
      const fx = i * inverse
      const x0 = fx | 0
      const tx = fx - x0
      const a = (y0 * cols + x0) * 4
      const b = a + cols * 4
      const wa = (1 - tx) * (1 - ty)
      const wb = tx * (1 - ty)
      const wc = (1 - tx) * ty
      const wd = tx * ty

      r ^= r << 13
      r ^= r >>> 17
      r ^= r << 5
      const noise = (r >>> 0) / 4294967296
      const density =
        grid[a + 3] * wa +
        grid[a + 7] * wb +
        grid[b + 3] * wc +
        grid[b + 7] * wd
      const alpha = (density * 1.35 - noise) * 2.4
      if (alpha <= 0) continue

      const light = (((r >>> 8) & 255) / 255 - 0.5) * GRAIN
      const p = (j * width + i) * 4
      for (let c = 0; c < 3; c++) {
        data[p + c] =
          grid[a + c] * wa +
          grid[a + 4 + c] * wb +
          grid[b + c] * wc +
          grid[b + 4 + c] * wd +
          light
      }
      data[p + 3] = Math.min(1, alpha) * 255
    }
  }
  ctx.putImageData(image, 0, 0)
}

/**
 * Paint once the canvas is about to scroll into view, and again whenever its
 * box changes size. The first paint sets `data-painted`, for CSS to animate
 * from. Returns a cleanup function.
 */
export function mount(
  canvas: HTMLCanvasElement,
  field: Field,
  options?: GrainOptions
): () => void {
  let painted = ""
  const draw = () => {
    const size = `${canvas.clientWidth}x${canvas.clientHeight}`
    if (size === painted) return
    painted = size
    paint(canvas, field, options)
    canvas.dataset.painted = ""
  }

  const resize = new ResizeObserver(draw)
  const approach = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      approach.disconnect()
      draw()
      resize.observe(canvas)
    },
    { rootMargin: "400px" }
  )
  approach.observe(canvas)

  return () => {
    approach.disconnect()
    resize.disconnect()
  }
}
