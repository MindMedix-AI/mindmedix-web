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
      setError('We could not send your message right now. Please try again in a few moments.')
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
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">Contact</p>
            <h2 id="contact-title" className="mt-6 font-sans text-display-md text-balance text-text">
              Tell us about your hospital.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-text-muted">
              Share the operational context you want the intelligence layer to support. The pilot team responds with
              scope, expectations and next steps.
            </p>
            <div className="mt-10 space-y-6">
              <div className="rounded-card border border-line bg-void-surface p-8">
                <h3 className="font-sans text-lg font-light tracking-tight text-text">Direct channel</h3>
                <p className="mt-3 text-sm text-text-muted">For time-sensitive operational questions, write to the team directly:</p>
                <a href="mailto:contact@mindmedixai.health" className="mt-3 inline-block text-base text-accent-bright hover:text-accent">
                  contact@mindmedixai.health
                </a>
              </div>
              <div className="rounded-card border border-line bg-void-surface p-8">
                <h3 className="font-sans text-lg font-light tracking-tight text-text">What happens next</h3>
                <ol className="mt-4 space-y-2 text-sm text-text-muted">
                  <li>1. We review your operational context (no clinical data required).</li>
                  <li>2. We map it against current pilot capacity.</li>
                  <li>3. We propose scope, timeline and success measures.</li>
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
                  <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-signal-stable">Request received</p>
                  <h2 id="contact-thanks" className="mt-6 font-sans text-display-md text-balance text-text">
                    Thank you — we read every request carefully.
                  </h2>
                  <p className="mt-6 text-lg text-text-muted">
                    The founding hospital pilot team reviews each request against current pilot capacity. We will reply
                    within two working days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-6">
                  <Field label="Full name" name="name" required value={formData.name} onChange={handleChange} autoComplete="name" />
                  <Field label="Work email" name="email" type="email" required value={formData.email} onChange={handleChange} autoComplete="email" />
                  <Field label="Organisation" name="organization" value={formData.organization} onChange={handleChange} autoComplete="organization" />
                  <Field label="Interest" name="interest" value={formData.interest} onChange={handleChange}>
                    <select
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      className="w-full rounded-control border border-line-strong bg-void px-4 py-3 text-base text-text focus:border-accent focus:outline-none"
                    >
                      <option value="pilot">Hospital pilot programme</option>
                      <option value="partnership">Strategic partnership</option>
                      <option value="investment">Investment / funding</option>
                      <option value="paper">Validation paper request</option>
                      <option value="other">General inquiry</option>
                    </select>
                  </Field>
                  <Field label="Message" name="message" value={formData.message} onChange={handleChange}>
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full rounded-control border border-line-strong bg-void px-4 py-3 text-base text-text placeholder-text-faint focus:border-accent focus:outline-none"
                    />
                  </Field>
                  <input type="text" name="website" value={formData.website} onChange={handleChange} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

                  <p className="text-xs leading-relaxed text-text-muted">
                    {isIt
                      ? 'Non includere informazioni sui pazienti, cartelle cliniche o dati personali sensibili in questo modulo. '
                      : 'Please do not include patient information, clinical records, or sensitive personal data in this form. '}
                    <Link href={`/${locale}/privacy`} className="text-accent-bright underline-offset-2 hover:underline">
                      {isIt ? 'Informativa sulla privacy' : 'Privacy Policy'}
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
                    {loading ? 'Sending…' : 'Send message'}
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
