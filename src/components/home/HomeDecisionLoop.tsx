'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homepageEn } from '@/content/homepage/en'
import { homepageIt } from '@/content/homepage/it'

export default function HomeDecisionLoop() {
  const { locale } = useLanguage()
  const c = (locale === 'en' ? homepageEn : homepageIt).approach

  return (
    <section className="bg-paper py-24 md:py-32" aria-labelledby="home-approach-title">
      <Container>
        <SectionHeader id="home-approach-title" eyebrow={c.eyebrow} title={c.title} lead={c.lead} tone="light" />
        <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {c.steps.map((stage, i) => (
            <Reveal key={stage.name} delay={i * 70}>
              <div className="h-full rounded-card border border-line-light bg-paper-warm p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-mono text-xs text-accent">
                    {i + 1}
                  </span>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/55">0{i + 1}</p>
                </div>
                <h3 className="mt-5 font-sans text-xl font-medium tracking-tight text-ink">{stage.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{stage.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <div className="mt-8 border-t border-line-light pt-6">
            <p className="max-w-4xl text-xs leading-relaxed text-ink-soft/60">{c.note}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
