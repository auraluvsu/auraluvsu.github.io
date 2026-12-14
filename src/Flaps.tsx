import { useEffect, useState } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Flap({ char, tick, delay }: { char: string; tick: number; delay: number }) {
  const [shown, setShown] = useState({ char: ' ', step: 0 })

  // Riffle through a few characters, then settle on the real one.
  useEffect(() => {
    if (reduced()) {
      setShown({ char, step: 0 })
      return
    }
    const flips = char === ' ' ? 1 : 5
    const timers = Array.from({ length: flips }, (_, i) =>
      window.setTimeout(() => {
        const next = i === flips - 1 ? char : CHARS[Math.floor(Math.random() * CHARS.length)]
        setShown((s) => ({ char: next, step: s.step + 1 }))
      }, delay + i * 70),
    )
    return () => timers.forEach(clearTimeout)
  }, [char, tick, delay])

  return (
    <span className="flap">
      <span key={shown.step} className={shown.step ? 'turn' : undefined}>{shown.char}</span>
    </span>
  )
}

/** A row of split-flap cells. Decorative: give the real text to assistive tech separately. */
export default function Flaps({ text, length, tick = 0, delay = 0, className = '' }: {
  text: string
  length: number
  tick?: number
  delay?: number
  className?: string
}) {
  const chars = text.toUpperCase().padEnd(length).slice(0, length).split('')
  return (
    <span className={`flaps ${className}`} style={{ gridTemplateColumns: `repeat(${length}, minmax(0, 1fr))` }} aria-hidden="true">
      {chars.map((c, i) => <Flap key={i} char={c} tick={tick} delay={delay + i * 35} />)}
    </span>
  )
}
