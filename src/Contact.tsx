import { useState, type FormEvent } from 'react'
import Flaps from './Flaps'
import { photo } from './photo'

// Web3Forms forwards messages by email. The key is meant to be public: it can
// only send to the address it was registered with.
const ACCESS_KEY = 'edff35ff-0def-4f13-859f-f6a78f4078fe'

const messages = {
  idle: '',
  sending: 'Sending…',
  sent: 'Thanks, your message has been sent.',
  failed: 'Your message could not be sent. Please try again, or reach me on GitHub.',
}

export default function Contact() {
  const [status, setStatus] = useState<keyof typeof messages>('idle')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    data.set('access_key', ACCESS_KEY)
    data.set('subject', `Portfolio message from ${data.get('name')}`)
    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      const result = await response.json()
      if (!result.success) throw new Error(result.message)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed') // the typed message stays in the form
    }
  }

  return (
    <div className="contact">
      <div className="backdrop" style={photo('snow-station')} />
      <div className="contact-intro">
        <h1><span className="sr">Get in touch</span><Flaps text="Get in" length={6} /><Flaps text="touch" length={6} delay={250} /></h1>
        <p>Hiring for a backend or systems role? Tell me about it.</p>
        <p>You can also find me on <a href="https://github.com/auraluvsu">GitHub</a>.</p>
      </div>
      <form onSubmit={onSubmit} onChange={() => status !== 'sending' && setStatus('idle')}>
        {/* Spam trap: people never see it, so a ticked box means a bot. */}
        <input type="checkbox" name="botcheck" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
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
        <button className="button" type="submit" disabled={status === 'sending'}>Send message</button>
        <p className="form-status" role="status">
          {messages[status]}
        </p>
      </form>
    </div>
  )
}
