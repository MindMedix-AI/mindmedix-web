'use client'

import { useId, useState } from 'react'
import { Container, SectionHeader, ButtonLink } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homepageEn } from '@/content/homepage/en'
import { homepageIt } from '@/content/homepage/it'

export default function HomeFaq() {
  const { locale } = useLanguage()
  const c = (locale === 'en' ? homepageEn : homepageIt).faq

  return (
    <section id="faq" className="bg-paper py-24 md:py-32" aria-labelledby="home-faq-title">
      <Container>
        <SectionHeader id="home-faq-title" eyebrow={c.eyebrow} title={c.title} tone="light" />
        <div className="mt-16 grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <Reveal>
            <div className="rounded-card border border-line-light bg-paper-warm p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-600">
                {locale === 'it' ? 'Hai altre domande?' : 'Still have questions?'}
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-soft/80">
                {locale === 'it'
                  ? 'Il team può rispondere su ambito, dati richiesti, opzioni di integrazione e processo di valutazione. L’ambito viene concordato con l’ospedale.'
                  : 'The team can answer questions about scope, data requirements, integration options and the evaluation process. Scope is agreed with the hospital.'}
              </p>
              <div className="mt-6">
                <ButtonLink href={`/${locale}/contact`} size="sm">
                  {locale === 'it' ? 'Contattaci' : 'Contact us'}
                </ButtonLink>
              </div>
              <div className="mt-8 border-t border-line-light pt-5">
                <ul className="space-y-3">
                  {[
                    locale === 'it' ? 'Ambito dati concordato prima della valutazione' : 'Data scope agreed before evaluation',
                    locale === 'it' ? 'Opzioni di integrazione valutate con l’IT ospedaliero' : 'Integration options assessed with hospital IT',
                    locale === 'it' ? 'Autorità decisionale ospedaliera' : 'Hospital decision authority retained',
                  ].map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-soft/75">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-stable" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-card border border-line-light bg-paper-warm px-6 md:px-8">
              {c.items.map((item, i) => (
                <FaqItem key={item.q} question={item.q} answer={item.a} index={i} defaultOpen={i === 0} />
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
  index,
  defaultOpen = false,
}: {
  question: string
  answer: string
  index: number
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  const baseId = useId()
  const buttonId = `${baseId}-button`
  const panelId = `${baseId}-panel`

  return (
    <div className="border-b border-line-light last:border-b-0">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="flex w-full items-start gap-4 py-6 text-left"
        >
          <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-600">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="flex-1 font-sans text-base font-medium tracking-tight text-ink">{question}</span>
          <span
            aria-hidden="true"
            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-line-light text-ink-soft/60 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
        <p className="pb-6 pl-10 pr-4 text-sm leading-relaxed text-ink-soft/75">{answer}</p>
      </div>
    </div>
  )
}
