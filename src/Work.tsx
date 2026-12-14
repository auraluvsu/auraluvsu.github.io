import { useState } from 'react'
import { Link } from 'react-router-dom'
import Board from './Board'
import { photo } from './photo'
import { projects, shared, skillGroups, uses } from './projects'

function Skills() {
  const [picked, setPicked] = useState('Rust')
  const matches = projects.filter((p) => uses(p, picked))
  const used = (skill: string) => projects.some((p) => uses(p, skill))

  return (
    <section className="skills" id="skills">
      <h2>Skills</h2>
      <p className="lede">Pick a highlighted skill to see which projects use it. Every project uses {shared.join(', ')}.</p>
      {skillGroups.map(([group, skills]) => (
        <div className="skill-row" key={group}>
          <h3>{group}</h3>
          <ul>
            {skills.map((skill) => (
              <li key={skill}>
                {used(skill) ? (
                  <button type="button" aria-pressed={picked === skill} onClick={() => setPicked(skill)}>
                    {skill}
                  </button>
                ) : (
                  <span>{skill}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="matches" aria-live="polite">
        <p>{picked} is used in</p>
        <ul>
          {matches.map((p) => (
            <li key={p.slug}>
              <Link className={p.colour} to={`/#${p.slug}`}>{p.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function Work() {
  return (
    <>
      <div className="hero-photo backdrop" style={photo('light-trails')} />
      <div className="intro">
        <h1>Nasir Treasure</h1>
        <p>Backend and systems engineer. Now showing: five projects.</p>
      </div>
      <Board />
      <Skills />
    </>
  )
}
