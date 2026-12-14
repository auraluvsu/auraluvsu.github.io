import { useEffect, useRef, type RefObject } from 'react'
import { route } from './route'

type Point = { x: number; y: number; d: number } // d: distance along the track
type Mark = { y: number; d: number }

const bezier = (t: number, a: number, b: number, c: number, e: number) =>
  (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * e

// Samples every screen of track into one polyline. `marks` ties heights on the
// page to distances along it: loops go back up, so height alone can't.
function measure(list: HTMLElement, sides: number[]) {
  const points: Point[] = []
  const marks: Mark[] = [{ y: 0, d: 0 }]
  Array.from(list.children).forEach((item, i) => {
    const li = item as HTMLElement
    const rail = li.querySelector<HTMLElement>('.rail')!
    const { curves, station } = route(i, rail.offsetWidth, li.offsetHeight, sides[i])
    curves.forEach(([x0, y0, x1, y1, x2, y2, x3, y3], c) => {
      for (let s = 0; s <= 32; s++) {
        const t = s / 32
        const x = bezier(t, x0, x1, x2, x3)
        const y = li.offsetTop + bezier(t, y0, y1, y2, y3)
        const last = points[points.length - 1]
        points.push({ x, y, d: last ? last.d + Math.hypot(x - last.x, y - last.y) : 0 })
      }
      const d = points[points.length - 1].d
      if (c === station - 1) marks.push({ y: li.offsetTop + li.offsetHeight / 2, d })
      if (c === curves.length - 1) marks.push({ y: li.offsetTop + li.offsetHeight, d })
    })
  })
  return { points, marks }
}

/** The values either side of `value` in a list sorted by `key`, and how far between them it is. */
function between<T extends Record<K, number>, K extends string>(list: T[], key: K, value: number) {
  let lo = 0
  let hi = list.length - 1
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1
    if (list[mid][key] < value) lo = mid
    else hi = mid
  }
  const a = list[lo]
  const b = list[hi]
  return { a, b, k: Math.min(1, Math.max(0, (value - a[key]) / (b[key] - a[key] || 1))) }
}

/** Position and heading at a given distance along the track. */
function at(points: Point[], distance: number) {
  const { a, b, k } = between(points, 'd', distance)
  return {
    x: a.x + (b.x - a.x) * k,
    y: a.y + (b.y - a.y) * k,
    angle: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI - 90,
  }
}

const CARS = 3

// Drawn from above, heading down the page. Car 0 is the engine.
function Car({ engine }: { engine: boolean }) {
  return (
    <svg viewBox="0 0 40 72">
      <rect x="3" y="2" width="34" height="68" rx="7" fill={engine ? '#a50044' : '#004d98'} stroke="#f4f1f6" strokeWidth="2.5" />
      <rect x="17" y="4" width="6" height="64" fill="#edbb00" />
      {engine ? (
        <>
          <path d="M8 52 H32 V62 Q20 70 8 62 Z" fill="#0b0d17" />
          <circle cx="11" cy="66" r="3" fill="#edbb00" />
          <circle cx="29" cy="66" r="3" fill="#edbb00" />
          <rect x="9" y="14" width="22" height="22" rx="4" fill="#0b0d17" opacity=".45" />
        </>
      ) : (
        [12, 30, 48].map((y) => <rect key={y} x="8" y={y} width="24" height="12" rx="3" fill="#0b0d17" opacity=".55" />)
      )}
    </svg>
  )
}

/** A train that sits level with the middle of the screen and follows the track as you scroll. */
export default function Train({ list, sides }: { list: RefObject<HTMLOListElement | null>; sides: number[] }) {
  const cars = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const track = list.current!
    let { points, marks } = measure(track, sides)
    let frame = 0

    const draw = () => {
      frame = 0
      const length = cars.current[0]!.offsetHeight
      const step = length + 4
      const end = points[points.length - 1].d
      const middle = window.innerHeight / 2 - track.getBoundingClientRect().top
      const { a, b, k } = between(marks, 'y', middle)
      // Keep the whole train on the track at both ends.
      const engine = Math.min(end - length / 2, Math.max(step * (CARS - 1) + length / 2, a.d + (b.d - a.d) * k))
      cars.current.forEach((car, i) => {
        const p = at(points, engine - i * step)
        car!.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) rotate(${p.angle}deg)`
      })
    }
    const schedule = () => { frame ||= requestAnimationFrame(draw) }
    const resize = new ResizeObserver(() => { ;({ points, marks } = measure(track, sides)); schedule() })

    resize.observe(track)
    window.addEventListener('scroll', schedule, { passive: true })
    draw()
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      cancelAnimationFrame(frame)
    }
  }, [list, sides])

  return (
    <div className="train" aria-hidden="true">
      {Array.from({ length: CARS }, (_, i) => (
        <div className="car" key={i} ref={(el) => { cars.current[i] = el }}>
          <Car engine={i === 0} />
        </div>
      ))}
    </div>
  )
}
