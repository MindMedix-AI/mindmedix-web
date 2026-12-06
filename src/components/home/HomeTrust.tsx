'use client'

import Link from 'next/link'
import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homepageEn } from '@/content/homepage/en'
import { homepageIt } from '@/content/homepage/it'

export default function HomeTrust() {
  const { locale } = useLanguage()
  const c = (locale === 'en' ? homepageEn : homepageIt).trust

  return (
    <section className="bg-paper py-24 md:py-32" aria-labelledby="home-trust-title">
      <Container>
        <SectionHeader id="home-trust-title" eyebrow={c.eyebrow} title={c.title} lead={c.lead} tone="light" />
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {c.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 70}>
              <div className="h-full rounded-card border border-line-light bg-paper-warm p-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">0{i + 1}</p>
                <h3 className="mt-4 font-sans text-lg font-medium tracking-tight text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <div className="mt-8">
            <Link
              href={`/${locale}/security`}
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent hover:text-accent/80"
            >
              {c.cta}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
