import { FormEvent, useState } from 'react'
import { Icon } from './Icon'

type FormState = 'idle' | 'sending' | 'success' | 'error'

type FormValues = {
  name: string
  email: string
  phone: string
  goal: string
  website: string
}

const initialValues: FormValues = { name: '', email: '', phone: '', goal: '', website: '' }

export function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [state, setState] = useState<FormState>('idle')
  const [message, setMessage] = useState('')

  const update = (key: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [key]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (values.website) return

    setState('sending')
    setMessage('')

    try {
      const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/enquiry'
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          goal: values.goal,
          source: 'website',
        }),
      })

      if (!response.ok) throw new Error('Unable to send request')
      setState('success')
      setValues(initialValues)
      setMessage('Thanks — your consultation request has been received. We’ll be in touch soon.')
    } catch {
      setState('error')
      setMessage('We could not send your request just now. Please try again in a moment.')
    }
  }

  return (
    <form className={compact ? 'enquiry-form enquiry-form--compact' : 'enquiry-form'} onSubmit={handleSubmit} noValidate>
      <div className="form-heading">
        <span className="form-heading__icon"><Icon name="calendar" size={18} /></span>
        <div>
          <p className="eyebrow">A clear next step</p>
          <h2>{compact ? 'Start with a free consultation' : 'Let’s map your next step'}</h2>
        </div>
      </div>
      <p className="form-intro">Tell us a little about your study plans. There’s no pressure and no obligation.</p>

      <div className="form-grid">
        <label>
          <span>Your name</span>
          <input
            required
            autoComplete="name"
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            placeholder="Your full name"
          />
        </label>
        <label>
          <span>Email address</span>
          <input
            required
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            placeholder="you@example.com"
          />
        </label>
        <label>
          <span>Phone number</span>
          <input
            required
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update('phone', event.target.value)}
            placeholder="03XX XXX XXXX"
          />
        </label>
        <label>
          <span>What are you planning?</span>
          <select required value={values.goal} onChange={(event) => update('goal', event.target.value)}>
            <option value="" disabled>Select an option</option>
            <option>Study abroad</option>
            <option>University applications</option>
            <option>Visa preparation</option>
            <option>Career and course guidance</option>
          </select>
        </label>
      </div>

      <label className="honeypot" aria-hidden="true">
        Leave this blank
        <input tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => update('website', event.target.value)} />
      </label>

      <button className="button button--primary button--wide" disabled={state === 'sending'} type="submit">
        {state === 'sending' ? 'Sending request…' : 'Request my consultation'}
        {state !== 'sending' && <Icon name="arrow" size={18} />}
      </button>
      <p className="form-privacy"><Icon name="shield" size={15} /> Your details are used only to respond to this request.</p>
      {message && <p className={`form-message form-message--${state}`} role="status" aria-live="polite">{message}</p>}
    </form>
  )
}
