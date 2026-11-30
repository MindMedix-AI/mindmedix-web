'use client'

import { Container, SectionHeader, ButtonLink } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homepageEn } from '@/content/homepage/en'
import { homepageIt } from '@/content/homepage/it'

export default function HomeEngagement() {
  const { locale } = useLanguage()
  const c = (locale === 'en' ? homepageEn : homepageIt).partnership

  return (
    <section className="bg-paper py-24 md:py-32" aria-labelledby="home-partnership-title">
      <Container>
        <Reveal>
          <div className="rounded-card border border-line-light bg-paper-warm p-8 md:p-12">
            <SectionHeader id="home-partnership-title" eyebrow={c.eyebrow} title={c.title} lead={c.lead} tone="light" />
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink-soft/75">{c.leadSecondary}</p>
            <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-600">{c.listLabel}</p>
                <ul className="mt-5 space-y-3">
                  {c.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-soft/75">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-signal-stable/80" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="self-end">
                <p className="border-l border-line-light pl-4 text-xs leading-relaxed text-ink-soft/60">{c.note}</p>
                <div className="mt-7">
                  <ButtonLink href={`/${locale}/contact?interest=partnership`} size="lg">
                    {c.cta}
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
