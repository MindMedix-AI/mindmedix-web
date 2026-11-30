'use client'

import Link from 'next/link'
import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homepageEn } from '@/content/homepage/en'
import { homepageIt } from '@/content/homepage/it'

export default function HomeEvidence() {
  const { locale } = useLanguage()
  const c = (locale === 'en' ? homepageEn : homepageIt).evidence

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="home-evidence-title">
      <Container>
        <Reveal>
          <div className="max-w-5xl rounded-card border border-line bg-void-surface p-8 md:p-12">
            <SectionHeader id="home-evidence-title" eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
            <div className="mt-10 border-t border-line pt-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{c.focusLabel}</p>
              <ul className="mt-6 grid gap-3 md:grid-cols-2">
                {c.focus.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-text-muted">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-accent-500/70" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-8 max-w-3xl text-xs leading-relaxed text-text-muted">{c.note}</p>
            </div>
            <div className="mt-8">
              <Link
                href={`/${locale}/research`}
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
