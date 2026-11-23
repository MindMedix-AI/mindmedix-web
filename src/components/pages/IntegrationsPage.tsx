'use client'

import { Container, SectionHeader, ButtonLink } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import PageHero from '@/components/pages/PageHero'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

export default function IntegrationsPage() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.integration

  return (
    <>
      <Nav />
      <PageHero eyebrow={c.label} title={c.title} lead={c.copy} />

      <section className="bg-void py-24 md:py-32" aria-labelledby="integrations-architecture">
        <Container>
          <SectionHeader eyebrow={c.label} title="How the layer fits" />
          <Reveal>
            <div className="rounded-card border border-line bg-void-surface p-8 md:p-12">
              <ol className="grid gap-6 md:grid-cols-3">
                {[
                  { t: 'Workforce data sources', d: 'HR, rostering, attendance and finance systems of the hospital.' },
                  { t: 'MindMedix intelligence layer', d: 'Predictive, planning, coordination and measurement layers.' },
                  { t: 'Operational workflow', d: 'Decisions executed within existing operational processes.' },
                ].map((s, i) => (
                  <li key={s.t} className="rounded-card border border-line bg-void p-8">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-text-faint">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-6 font-sans text-xl font-light tracking-tight text-text">{s.t}</h3>
                    <p className="mt-4 text-base leading-relaxed text-text-muted">{s.d}</p>
                  </li>
                ))}
              </ol>
              <ul className="mt-8 space-y-3">
                {c.notes.map((n) => (
                  <li key={n} className="flex gap-3 text-sm text-text-muted">
                    <span aria-hidden className="mt-1 h-1.5 w-1.5 rounded-full bg-signal-stable" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-void py-24 md:py-32" aria-labelledby="integrations-cta">
        <Container>
          <div className="rounded-card bg-void-surface px-6 py-20 text-center md:py-28">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{content.finalCta.label}</p>
            <h2 id="integrations-cta" className="mx-auto mt-8 max-w-3xl font-sans text-display-md text-balance text-text">
              {content.finalCta.title}
            </h2>
            <div className="mt-12">
              <ButtonLink href={locale + '/contact?interest=pilot'} size="lg">
                {content.finalCta.cta}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
      <Footer />
    </>
  )
}
