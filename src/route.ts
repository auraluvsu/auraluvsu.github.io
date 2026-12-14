// The shape of one screen of track, in pixels. The drawn rails and the train
// both come from here, so they can't drift apart.

export type Curve = [number, number, number, number, number, number, number, number]

// A point the track passes through heading straight down. `u` runs from the
// centre of the screen (0) to the station (1); `v` is the height within a half.
type Point = [u: number, v: number, loop?: 'loop']

const shapes = {
  bend: [],
  loop: [[0.85, 0.5, 'loop']],
  wiggle: [[1.1, 0.3], [0.1, 0.65]],
  wide: [[1.45, 0.55]],
} satisfies Record<string, Point[]>

type Shape = keyof typeof shapes

// Shape before and after each station. Repeats if there are more stops.
const screens: [Shape, Shape][] = [
  ['bend', 'loop'],
  ['loop', 'bend'],
  ['wiggle', 'bend'],
  ['bend', 'wiggle'],
  ['loop', 'loop'],
  ['wide', 'wide'],
  ['wiggle', 'loop'],
  ['loop', 'wiggle'],
  ['wide', 'loop'],
  ['wiggle', 'wiggle'],
]

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

/** Curves for screen `i`; the first `station` of them lead up to the stop. */
export function route(i: number, width: number, height: number, side: number) {
  const centre = width / 2
  const stationX = (side / 100) * width
  const outward = Math.sign(stationX - centre)
  const narrow = width < 120 // the phone layout's slim rail
  const r = narrow ? 22 : clamp(Math.min(width * 0.05, height * 0.07), 30, 72)
  const curves: Curve[] = []
  let x = centre
  let y = 0

  // An S-curve that starts and ends heading straight down.
  const to = (nx: number, ny: number) => {
    const mid = (y + ny) / 2
    curves.push([x, y, x, mid, nx, mid, nx, ny])
    x = nx
    y = ny
  }

  // A full curl that crosses over itself and carries on downwards.
  const curl = () => {
    const d = x + outward * 2.2 * r > 4 && x + outward * 2.2 * r < width - 4 ? outward : -outward
    const left = x
    const top = y
    const piece = (...n: Curve) =>
      curves.push(n.map((v, k) => (k % 2 === 0 ? left + d * v * r : top + v * r)) as Curve)
    piece(0, 0, 0, 0.7, 0.6, 1.2, 1.2, 1.2)
    piece(1.2, 1.2, 1.75, 1.2, 2.2, 0.75, 2.2, 0.2)
    piece(2.2, 0.2, 2.2, -0.35, 1.75, -0.8, 1.2, -0.8)
    piece(1.2, -0.8, 0.4, -0.8, 0, 0.2, 0, 1.6)
    y = top + 1.6 * r
  }

  const half = (shape: Shape, from: number, endX: number) => {
    for (const [u, v, loop] of shapes[shape] as Point[]) {
      // On a phone a loop only fits if it starts at the left edge.
      const px = loop && narrow ? 12 : clamp(centre + u * (stationX - centre), 12, width - 12)
      to(px, from + v * (height / 2) - (loop ? 0.4 * r : 0))
      if (loop) curl()
    }
    to(endX, from + height / 2)
  }

  const [before, after] = screens[i % screens.length]
  half(before, 0, stationX)
  const station = curves.length
  half(after, height / 2, centre)

  return { curves, station }
}
