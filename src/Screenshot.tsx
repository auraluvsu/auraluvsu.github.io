import { useState } from 'react'
import type { Project } from './projects'

export default function Screenshot({ project }: { project: Project }) {
  const [missing, setMissing] = useState(false)
  return (
    <figure className="window">
      <div className="window-bar" aria-hidden="true" />
      {missing ? (
        <div className="window-empty" role="img" aria-label={`Screenshot of ${project.name} coming soon`}>
          <i /><i /><i /><b />
          {import.meta.env.DEV && <code>public/{project.slug}.png</code>}
        </div>
      ) : (
        <img
          src={`${import.meta.env.BASE_URL}${project.slug}.png`}
          alt={`Screenshot of ${project.name}`}
          onError={() => setMissing(true)}
        />
      )}
    </figure>
  )
}
