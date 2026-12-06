'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homepageEn } from '@/content/homepage/en'
import { homepageIt } from '@/content/homepage/it'

export default function HomeIntegrationsDeployment() {
  const { locale } = useLanguage()
  const c = (locale === 'en' ? homepageEn : homepageIt).integrations

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="home-integrations-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <SectionHeader id="home-integrations-title" eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
          <Reveal delay={100}>
            <div className="rounded-card border border-line bg-void-surface p-6 md:p-8">
              <ul className="space-y-4">
                {c.bullets.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-text-muted">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-accent-500/70" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-line pt-5 text-xs leading-relaxed text-text-muted">{c.note}</p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
