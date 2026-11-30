'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homepageEn } from '@/content/homepage/en'
import { homepageIt } from '@/content/homepage/it'

export default function HomeProblem() {
  const { locale } = useLanguage()
  const c = (locale === 'en' ? homepageEn : homepageIt).problem

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="home-problem-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <SectionHeader id="home-problem-title" eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
          <div className="grid gap-4 sm:grid-cols-2">
            {c.points.map((point, i) => (
              <Reveal key={point.title} delay={i * 70}>
                <div className="h-full rounded-card border border-line bg-void-surface p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">0{i + 1}</p>
                  <h3 className="mt-4 font-sans text-xl font-light tracking-tight text-text">{point.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">{point.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
