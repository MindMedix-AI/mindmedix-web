'use client'

import { useEffect, useState } from 'react'
import { Container, SectionHeader, ButtonLink } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

const FAQ_ICONS = [
  // What is MindMedix — info
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  ),
  // Clinical data — shield
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  // Existing systems — plug
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  ),
  // Pilot programme — rocket
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  ),
]

export default function FaqSection() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.faq

  useEffect(() => {
    const scroll = () => {
      if (window.location.hash === '#faq') {
        setTimeout(() => {
          const el = document.getElementById('faq')
          if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY
            window.scrollTo({ top, behavior: 'instant' })
          }
        }, 150)
      }
    }
    scroll()
    window.addEventListener('hashchange', scroll)
    return () => window.removeEventListener('hashchange', scroll)
  }, [])

  return (
    <section id="faq" className="bg-paper py-24 md:py-32" aria-labelledby="faq-title">
      <Container>
        <SectionHeader eyebrow={c.label} title={c.title} tone="light" />
        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          {/* Left column: intro + CTA */}
          <Reveal>
            <div className="flex flex-col gap-8">
              <div className="rounded-card border border-line-light bg-paper-warm p-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-soft/60">
                  {locale === 'it' ? 'Hai altre domande?' : 'Still have questions?'}
                </p>
                <p className="mt-4 text-base leading-relaxed text-ink-soft/80">
                  {locale === 'it'
                    ? 'Il team può rispondere a domande su ambito, dati richiesti, governance e processo di valutazione. I requisiti sui dati vengono confermati durante la valutazione iniziale.'
                    : 'The team can answer questions about scope, data requirements, governance, and the evaluation process. Data requirements are confirmed during initial evaluation.'}
                </p>
                <div className="mt-6">
                  <ButtonLink href={`/${locale}/contact`} size="sm">
                    {locale === 'it' ? 'Contattaci' : 'Contact us'}
                  </ButtonLink>
                </div>
              </div>
              <div className="rounded-card border border-line-light bg-paper-warm p-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-soft/60">
                  {locale === 'it' ? 'Ambito operativo' : 'Operational scope'}
                </p>
                <ul className="mt-4 space-y-3">
                  {[
                    locale === 'it' ? 'Ambito dati concordato prima di qualsiasi valutazione' : 'Data scope agreed before any evaluation',
                    locale === 'it' ? 'Revisione IT e protezione dati richiesta' : 'IT and data protection review required',
                    locale === 'it' ? 'Supervisione umana nelle decisioni operative' : 'Human oversight in operational decisions',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-stable" />
                      <span className="text-sm text-ink-soft/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Right column: accordion with icons */}
          <Reveal delay={120}>
            <div className="rounded-card border border-line-light bg-paper-warm px-6 md:px-8">
              {c.items.map((item, i) => (
                <FaqItem key={item.q} question={item.q} answer={item.a} icon={FAQ_ICONS[i] ?? FAQ_ICONS[0]} defaultOpen={i === 0} />
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

function FaqItem({
  question,
  answer,
  icon: Icon,
  defaultOpen = false,
}: {
  question: string
  answer: string
  icon: () => React.JSX.Element
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="border-b border-line-light last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center gap-4 py-6 text-left"
      >
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition duration-slow ease-out ${open ? 'bg-accent/10 text-accent' : 'bg-ink/5 text-ink-soft'}`}>
          <Icon />
        </span>
        <span className="flex-1 font-sans text-base font-medium tracking-tight text-ink md:text-lg">{question}</span>
        <span
          aria-hidden="true"
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition duration-base ease-out ${open ? 'border-accent bg-accent text-paper rotate-45' : 'border-line-light text-ink-soft'}`}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>
      <div
        className={`grid transition-all duration-base ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <p className="pb-6 pl-14 text-base leading-relaxed text-ink-soft/80">{answer}</p>
        </div>
      </div>
    </div>
  )
}
