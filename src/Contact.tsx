import { useState, type FormEvent } from 'react'
import Flaps from './Flaps'
import { photo } from './photo'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  // Design only: nothing is sent yet. Wire this to an email service later.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="contact">
      <div className="backdrop" style={photo('snow-station')} />
      <div className="contact-intro">
        <h1><span className="sr">Get in touch</span><Flaps text="Get in" length={6} /><Flaps text="touch" length={6} delay={250} /></h1>
        <p>Hiring for a backend or systems role? Tell me about it.</p>
        <p>You can also find me on <a href="https://github.com/auraluvsu">GitHub</a>.</p>
      </div>
      <form onSubmit={onSubmit} onChange={() => setSubmitted(false)}>
        <label>
          Your name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Message
          <textarea name="message" rows={6} required />
        </label>
        <button className="button" type="submit">Send message</button>
        <p className="form-status" role="status">
          {submitted && 'This form isn’t connected yet, so your message was not sent.'}
        </p>
      </form>
    </div>
  )
}
