'use client'

import { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Container, Field } from '@/components/ui'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'

function ContactForm({ initialInterest }: { initialInterest: string }) {
  const { locale } = useLanguage()
  const isIt = locale === 'it'
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    interest: initialInterest,
    message: '',
    website: '',
  })

  const searchParams = useSearchParams()
  const request = searchParams.get('request')

  const copy = isIt
    ? {
        eyebrow: 'Contatto',
        title: 'Parlaci del tuo ospedale.',
        intro:
          'Condividi il contesto operativo che vuoi supportare con il livello di intelligence. Il team risponde con ambito, aspettative e prossimi passi.',
        directTitle: 'Canale diretto',
        directBody: 'Per domande operative urgenti, scrivi direttamente al team:',
        nextTitle: 'Cosa succede dopo',
        nextSteps: [
          '1. Esaminiamo il tuo contesto operativo (ambito dati concordato, nessuna cartella clinica richiesta nel design iniziale).',
          '2. Valutiamo l’idoneità a una partnership fondatrice di progettazione e l’ambito di valutazione.',
          '3. Concordiamo insieme ambito, governance, tempistiche e criteri di successo.',
        ],
        receivedEyebrow: 'Richiesta ricevuta',
        receivedTitle: 'Grazie. Leggiamo ogni richiesta con attenzione.',
        receivedBody:
          'Il team di valutazione esamina ogni richiesta in base alla capacità attuale.',
        name: 'Nome e cognome',
        email: 'Email di lavoro',
        organization: 'Organizzazione',
        interest: 'Interesse',
        message: 'Messaggio',
        messagePlaceholder: 'Descrivi il contesto operativo, i reparti di interesse o le domande di valutazione.',
        interests: {
          pilot: 'Programma di valutazione ospedaliera',
          partnership: 'Programma di partnership con gli ospedali fondatori',
          investment: 'Investimento / funding',
          paper: 'Richiesta paper di validazione',
          other: 'Richiesta generale',
        },
        warning:
          'Non includere informazioni sui pazienti, cartelle cliniche, identificativi dei dipendenti o altri dati personali sensibili in questo modulo.',
        privacy: 'Informativa sulla privacy',
        send: 'Invia messaggio',
        sending: 'Invio in corso…',
        error: 'Non è stato possibile ricevere il messaggio in questo momento. Scrivi direttamente a contact@mindmedixai.health.',
      }
    : {
        eyebrow: 'Contact',
        title: 'Tell us about your hospital.',
        intro:
          'Share the operational context you want the intelligence layer to support. The team responds with scope, expectations, and next steps.',
        directTitle: 'Direct channel',
        directBody: 'For time-sensitive operational questions, write to the team directly:',
        nextTitle: 'What happens next',
        nextSteps: [
          '1. We review your operational context (agreed data scope; no clinical records required in the initial design).',
          '2. We assess fit for a founding design partnership and evaluation scope.',
          '3. We agree together on scope, governance, timeline, and success criteria.',
        ],
        receivedEyebrow: 'Request received',
        receivedTitle: 'Thank you. We read every request carefully.',
        receivedBody:
          'The evaluation team reviews each request against current capacity.',
        name: 'Full name',
        email: 'Work email',
        organization: 'Organisation',
        interest: 'Interest',
        message: 'Message',
        messagePlaceholder: 'Describe the operational context, wards of interest, or evaluation questions.',
        interests: {
          pilot: 'Hospital evaluation programme',
          partnership: 'Founding Hospital Design Partner Programme',
          investment: 'Investment / funding',
          paper: 'Validation paper request',
          other: 'General inquiry',
        },
        warning:
          'Please do not include patient information, clinical records, employee identifiers or other sensitive personal data in this form.',
        privacy: 'Privacy Policy',
        send: 'Send message',
        sending: 'Sending…',
        error: 'We could not receive your message right now. Please email contact@mindmedixai.health directly.',
      }

  useEffect(() => {
    if (request === 'paper') {
      setFormData((prev) => ({ ...prev, interest: 'paper' }))
    }
  }, [request])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Failed to send')
      setSubmitted(true)
    } catch {
      setError(copy.error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="contact-title">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{copy.eyebrow}</p>
            <h1 id="contact-title" className="mt-6 font-sans text-display-md text-balance text-text">
              {copy.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-text-muted">{copy.intro}</p>
            <div className="mt-10 space-y-6">
              <div className="rounded-card border border-line bg-void-surface p-8">
                <h3 className="font-sans text-lg font-light tracking-tight text-text">{copy.directTitle}</h3>
                <p className="mt-3 text-sm text-text-muted">{copy.directBody}</p>
                <a href="mailto:contact@mindmedixai.health" className="mt-3 inline-block text-base text-accent-bright hover:text-accent">
                  contact@mindmedixai.health
                </a>
              </div>
              <div className="rounded-card border border-line bg-void-surface p-8">
                <h3 className="font-sans text-lg font-light tracking-tight text-text">{copy.nextTitle}</h3>
                <ol className="mt-4 space-y-2 text-sm text-text-muted">
                  {copy.nextSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <Reveal delay={120}>
            <div className="rounded-card border border-line bg-void-surface p-8 md:p-10">
              {submitted ? (
                <div className="mx-auto max-w-xl text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-signal-stable/40 bg-signal-stable/10">
                    <svg className="h-6 w-6 text-signal-stable" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-signal-stable">{copy.receivedEyebrow}</p>
                  <h1 id="contact-thanks" className="mt-6 font-sans text-display-md text-balance text-text">
                    {copy.receivedTitle}
                  </h1>
                  <p className="mt-6 text-lg text-text-muted">{copy.receivedBody}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-6">
                  <Field label={copy.name} name="name" required value={formData.name} onChange={handleChange} autoComplete="name" />
                  <Field label={copy.email} name="email" type="email" required value={formData.email} onChange={handleChange} autoComplete="email" />
                  <Field label={copy.organization} name="organization" value={formData.organization} onChange={handleChange} autoComplete="organization" />
                  <Field label={copy.interest} name="interest" value={formData.interest} onChange={handleChange}>
                    <select
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      className="w-full rounded-control border border-line-strong bg-void px-4 py-3 text-base text-text focus:border-accent focus:outline-none"
                    >
                      <option value="pilot">{copy.interests.pilot}</option>
                      <option value="partnership">{copy.interests.partnership}</option>
                      <option value="investment">{copy.interests.investment}</option>
                      <option value="paper">{copy.interests.paper}</option>
                      <option value="other">{copy.interests.other}</option>
                    </select>
                  </Field>
                  <Field label={copy.message} name="message" value={formData.message} onChange={handleChange}>
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={copy.messagePlaceholder}
                      className="w-full rounded-control border border-line-strong bg-void px-4 py-3 text-base text-text placeholder-text-faint focus:border-accent focus:outline-none"
                    />
                  </Field>
                  <input type="text" name="website" value={formData.website} onChange={handleChange} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

                  <p className="text-xs leading-relaxed text-text-muted">
                    {copy.warning}{' '}
                    <Link href={`/${locale}/privacy`} className="text-accent-bright underline-offset-2 hover:underline">
                      {copy.privacy}
                    </Link>
                  </p>

                  {error ? (
                    <p role="alert" className="rounded-control border border-signal-critical/40 bg-signal-critical/10 px-4 py-3 text-sm text-signal-critical">
                      {error}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex w-full items-center justify-center rounded-pill bg-paper px-8 py-4 text-base font-medium text-ink transition duration-slow ease-out hover:bg-paper-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 disabled:opacity-60"
                  >
                    {loading ? copy.sending : copy.send}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

export default function ContactPage({ initialInterest }: { initialInterest: string }) {
  return (
    <>
      <Nav />
      <Suspense fallback={null}>
        <ContactForm initialInterest={initialInterest} />
      </Suspense>
      <Footer />
    </>
  )
}
