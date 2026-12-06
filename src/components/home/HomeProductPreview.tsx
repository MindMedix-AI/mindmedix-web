'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homepageEn } from '@/content/homepage/en'
import { homepageIt } from '@/content/homepage/it'

export default function HomeProductPreview() {
  const { locale } = useLanguage()
  const c = (locale === 'en' ? homepageEn : homepageIt).product

  return (
    <section className="bg-paper py-24 md:py-32" aria-labelledby="home-product-title">
      <Container>
        <SectionHeader id="home-product-title" eyebrow={c.eyebrow} title={c.title} lead={c.lead} tone="light" />
        <Reveal delay={100}>
          <div className="mt-14 rounded-2xl border border-line-light bg-paper-warm p-4 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-light pb-4">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-signal-critical/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-signal-warning/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-signal-stable/60" />
              </div>
              <span className="rounded-pill border border-line-light bg-paper px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/70">
                {c.badge}
              </span>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
              <div className="rounded-card border border-line-light bg-paper p-6">
                <dl className="divide-y divide-line-light">
                  {c.values.map((row) => (
                    <div key={row.label} className="flex items-start justify-between gap-6 py-3">
                      <dt className="text-sm text-ink-soft/75">{row.label}</dt>
                      <dd className="text-right font-mono text-[11px] uppercase tracking-[0.1em] text-ink">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-card border border-line-light bg-paper p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/55">{c.questionsLabel}</p>
                <ul className="mt-5 space-y-3">
                  {c.questions.map((question) => (
                    <li key={question} className="flex gap-3 text-sm leading-relaxed text-ink-soft/75">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                      <span>{question}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-line-light pt-4 text-xs leading-relaxed text-ink-soft/60">{c.note}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
