import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Flaps from './Flaps'
import Screenshot from './Screenshot'
import { projects, shared } from './projects'

const EVERY_MS = 4500

export default function Board() {
  const { hash, key } = useLocation()
  const [open, setOpen] = useState('')
  const [tick, setTick] = useState(0)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => setTick((t) => t + 1), EVERY_MS)
    return () => clearInterval(timer)
  }, [paused])

  // Links such as /#polaris open that row.
  useEffect(() => {
    const slug = hash.slice(1)
    if (projects.some((p) => p.slug === slug)) setOpen(slug)
  }, [hash, key])

  return (
    <section className="board" id="work" aria-label="Projects">
      <div className="board-head" aria-hidden="true">
        <span>Project</span><span>Built with</span><span>Status</span>
      </div>
      <ul>
        {projects.map((p, row) => {
          const isOpen = open === p.slug
          const delay = row * 140
          return (
            <li key={p.slug} id={p.slug}>
              <h2>
                <button className="row" type="button" aria-expanded={isOpen} aria-controls={`${p.slug}-detail`} onClick={() => setOpen(isOpen ? '' : p.slug)}>
                  <span className="sr">{p.name}, {p.tag}</span>
                  <span className={`lamp ${p.colour}`} aria-hidden="true" />
                  <Flaps className="name" text={p.name.replace('’', "'")} length={15} tick={tick} delay={delay} />
                  <Flaps className="built" text={p.stack[(tick + row) % p.stack.length]} length={14} tick={tick} delay={delay + 200} />
                  <Flaps className={`status ${row % 2 ? 'pink' : 'gold-text'}`} text={p.tag === 'open source' ? 'source' : p.tag} length={7} tick={tick} delay={delay + 350} />
                </button>
              </h2>
              <div className={`detail ${p.colour}`} id={`${p.slug}-detail`} hidden={!isOpen}>
                <div className="detail-text">
                  <p className="summary">{p.summary}</p>
                  <dl>
                    {p.parts.map(([name, detail]) => (
                      <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>
                    ))}
                  </dl>
                  <p className="stack">{[...p.stack, ...shared].join(' / ')}</p>
                  {(p.live || p.code) && (
                    <p className="actions">
                      {p.live && <a className="button" href={p.live}>Visit the site</a>}
                      {p.code && <a className="button" href={p.code}>Read the code</a>}
                    </p>
                  )}
                </div>
                {isOpen && <Screenshot project={p} />}
              </div>
            </li>
          )
        })}
      </ul>
      <div className="board-foot">
        <p>Select a row for details.</p>
        <button type="button" onClick={() => setPaused(!paused)}>{paused ? 'Start flipping' : 'Pause flipping'}</button>
      </div>
    </section>
  )
}
