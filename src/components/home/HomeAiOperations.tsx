'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homepageEn } from '@/content/homepage/en'
import { homepageIt } from '@/content/homepage/it'

export default function HomeAiOperations() {
  const { locale } = useLanguage()
  const c = (locale === 'en' ? homepageEn : homepageIt).aiOperations

  return (
    <section className="bg-paper py-24 md:py-32" aria-labelledby="home-ai-operations-title">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionHeader id="home-ai-operations-title" eyebrow={c.eyebrow} title={c.title} lead={c.lead} tone="light" />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-600">{c.maturity}</span>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {c.items.map((item, i) => (
            <Reveal key={item.name} delay={i * 70}>
              <div className="h-full rounded-card border border-line-light bg-paper-warm p-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">0{i + 1}</p>
                <h3 className="mt-4 font-sans text-lg font-medium tracking-tight text-ink">{item.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <p className="mt-8 border-t border-line-light pt-6 text-xs leading-relaxed text-ink-soft/60">{c.note}</p>
        </Reveal>
      </Container>
    </section>
  )
}
