'use client'

import Link from 'next/link'
import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homepageEn } from '@/content/homepage/en'
import { homepageIt } from '@/content/homepage/it'

export default function HomeIntegrationTeaser() {
  const { locale } = useLanguage()
  const c = (locale === 'en' ? homepageEn : homepageIt).systems

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="home-systems-title">
      <Container>
        <SectionHeader id="home-systems-title" eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
        <Reveal delay={100}>
          <div className="mt-14 rounded-card border border-line bg-void-surface p-6 md:p-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {c.steps.map((step, i) => (
                <div key={step} className="relative rounded-control border border-line bg-void p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent/80">0{i + 1}</p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-text">{step}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-3xl text-xs leading-relaxed text-text-muted">{c.note}</p>
            <div className="mt-6">
              <Link
                href={`/${locale}/integrations`}
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-bright hover:text-accent"
              >
                {c.cta}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
