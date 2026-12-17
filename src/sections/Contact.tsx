import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Mail } from 'lucide-react'
import type { Copy } from '../translations'
import { SectionIntro } from '../components/SectionIntro'
import { SocialIcon } from '../components/SocialIcon'

type Status = 'idle' | 'sending' | 'success' | 'error'

export function Contact({ t }: { t: Copy }) {
  const [status, setStatus] = useState<Status>('idle')
  const [notice, setNotice] = useState('')
  const f = t.contact.form

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const subject = String(data.get('subject') || '').trim()
    const message = String(data.get('message') || '').trim()
    if (!name || !email || !subject || !message) {
      setStatus('error')
      setNotice(f.required)
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error')
      setNotice(f.invalidEmail)
      return
    }
    setStatus('sending')
    setNotice('')
    try {
      const res = await fetch('https://formspree.io/f/mbgodnko', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      })
      if (res.ok) {
        setStatus('success')
        setNotice(f.success)
        form.reset()
      } else {
        setStatus('error')
        setNotice(f.error)
      }
    } catch {
      setStatus('error')
      setNotice(f.error)
    }
  }

  const buttonLabel = status === 'sending' ? f.sending : status === 'success' ? f.sent : f.send

  return <section id="contact" className="section contact-section"><div className="container"><SectionIntro kicker={t.contact.kicker} title={t.contact.title} subtitle={t.contact.subtitle} /><div className="contact-form-wrap reveal"><h3 className="contact-form-heading">{f.heading}</h3><form className="contact-form contact-form-panel" onSubmit={handleSubmit} noValidate><div className="contact-form-row"><label className="contact-field"><span className="contact-label">{f.name}</span><input className="contact-input" type="text" name="name" placeholder={f.namePlaceholder} autoComplete="name" required /></label><label className="contact-field"><span className="contact-label">{f.email}</span><input className="contact-input" type="email" name="email" placeholder={f.emailPlaceholder} autoComplete="email" required /></label></div><label className="contact-field"><span className="contact-label">{f.subject}</span><input className="contact-input" type="text" name="subject" placeholder={f.subjectPlaceholder} required /></label><label className="contact-field"><span className="contact-label">{f.message}</span><textarea className="contact-input contact-textarea" name="message" placeholder={f.messagePlaceholder} rows={5} required /></label><div className="contact-form-actions"><button className="button button--line contact-submit" type="submit" disabled={status === 'sending'}>{buttonLabel}</button></div>{notice && <p className={`contact-notice ${status === 'success' ? 'is-success' : 'is-error'}`} role="status" aria-live="polite">{notice}</p>}</form></div><div className="contact-layout reveal"><a className="email-link" href="mailto:ulildrs@gmail.com"><span>{t.contact.email}</span><strong>ulildrs@gmail.com<ArrowUpRight /></strong></a><div className="social-list"><a href="https://github.com/darsaulil" target="_blank" rel="noreferrer"><SocialIcon name="github" size={16} />{t.contact.github}</a><a href="https://www.instagram.com/tsudartsa_/" target="_blank" rel="noreferrer"><SocialIcon name="instagram" size={16} />{t.contact.instagram} <small>@tsudartsa_</small></a><a href="https://www.threads.net/@tsudartsa_" target="_blank" rel="noreferrer"><SocialIcon name="threads" size={16} />{t.contact.threads} <small>@tsudartsa_</small></a><a href="mailto:ulildrs@gmail.com"><Mail size={16} />{t.contact.email} <small>ulildrs@gmail.com</small></a></div></div></div></section>
}
