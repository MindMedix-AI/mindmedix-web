'use client'

import Link from 'next/link'
import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homepageEn } from '@/content/homepage/en'
import { homepageIt } from '@/content/homepage/it'

export default function HomeCapabilities() {
  const { locale } = useLanguage()
  const c = (locale === 'en' ? homepageEn : homepageIt).capabilities

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="home-capabilities-title">
      <Container>
        <SectionHeader id="home-capabilities-title" eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {c.items.map((item, i) => (
            <Reveal key={item.name} delay={i * 70}>
              <div className="flex h-full flex-col rounded-card border border-line bg-void-surface p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">0{i + 1}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{item.maturity}</span>
                </div>
                <h3 className="mt-4 font-sans text-lg font-medium tracking-tight text-text">{item.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <div className="mt-10">
            <Link
              href={`/${locale}/platform`}
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-bright hover:text-accent"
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
