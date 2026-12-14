import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Flaps from './Flaps'
import { photo } from './photo'
import { route } from './route'
import { stops } from './stops'
import Train from './Train'

// Where each screen's track swings to, as a percentage across.
const sides = stops.map((_, i) => (i % 2 === 0 ? 22 : 78))
const photos = ['junction', 'snow-station', 'dusk-lines', 'light-trails', 'platform']

// One screen of track: enters and leaves at the centre so the screens join up.
function Track({ index, side }: { index: number; side: number }) {
  const svg = useRef<SVGSVGElement>(null)
  const [[width, height], setSize] = useState([0, 0])

  useEffect(() => {
    const rail = svg.current!.parentElement!
    const observer = new ResizeObserver(() => setSize([rail.offsetWidth, rail.offsetHeight]))
    observer.observe(rail)
    return () => observer.disconnect()
  }, [])

  const path = width
    ? route(index, width, height, side)
        .curves.map(([x0, y0, ...rest], k) => `${k === 0 ? `M${x0} ${y0} ` : ''}C${rest.join(' ')}`)
        .join(' ')
    : ''

  return (
    <svg ref={svg} className="track" viewBox={`0 0 ${width || 1} ${height || 1}`} preserveAspectRatio="none" aria-hidden="true">
      <path className="sleepers" d={path} />
      <path className="rails" d={path} />
      <path className="bed" d={path} />
    </svg>
  )
}

const sectionFor = (i: number) => document.getElementById(`stop-${stops[i].id}`)!

export default function Journey() {
  // Index of the next stop below the top of the screen; stops.length at the end.
  const [next, setNext] = useState(0)
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const update = () => {
      const i = stops.findIndex((_, n) => sectionFor(n).getBoundingClientRect().top > 8)
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8
      setNext(i === -1 || atEnd ? stops.length : i)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const ended = next === stops.length

  function go() {
    if (ended) window.scrollTo({ top: 0 })
    else sectionFor(next).scrollIntoView()
  }

  return (
    <div className="journey">
      <div className="journey-intro">
        <div className="backdrop" style={photo('junction')} />
        <h1>My journey</h1>
        <p>College, work and projects, in the order they happened.</p>
      </div>
      <div className="line">
      <ol ref={list}>
        {stops.map((stop, i) => {
          const side = sides[i]
          const left = side < 50
          return (
            <li key={stop.id} id={`stop-${stop.id}`} className={`stop ${stop.colour} ${left ? 'on-left' : 'on-right'}`}>
              <div className="backdrop" style={photo(photos[(i + 1) % photos.length])} />
              <div className="rail">
                <Track index={i} side={side} />
                <span className="station" style={{ left: `${side}%` }} aria-hidden="true" />
              </div>
              <article className="stop-card">
                <span className="sr">{stop.date}</span>
                <Flaps className="date" text={stop.date} length={8} />
                <p className="kind">{stop.kind}</p>
                <h2>{stop.title}</h2>
                <p>{stop.text}</p>
                {stop.more?.map((para) => <p className="more" key={para}>{para}</p>)}
                {stop.slug && <Link className="button" to={`/#${stop.slug}`}>See the project</Link>}
              </article>
            </li>
          )
        })}
      </ol>
      <Train list={list} sides={sides} />
      </div>
      <button className="next" type="button" onClick={go}>
        <span>{ended ? 'Back to the start' : `Next stop: ${stops[next].title}`}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className={ended ? 'up' : undefined}>
          <path d="M12 4v15M5 13l7 7 7-7" />
        </svg>
      </button>
    </div>
  )
}
