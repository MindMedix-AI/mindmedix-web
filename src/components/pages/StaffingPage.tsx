'use client'

import { Container, SectionHeader, ButtonLink } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import PageHero from '@/components/pages/PageHero'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

export default function StaffingPage() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.agencies

  return (
    <>
      <Nav />
      <PageHero eyebrow={c.label} title={c.title} lead={c.copy} />

      <section className="bg-void py-24 md:py-32" aria-labelledby="staffing-workflow">
        <Container>
          <SectionHeader eyebrow={content.integration.label} title={content.integration.title} lead={content.integration.copy} />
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
                {content.integration.notes.map((n) => (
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

      <section className="bg-void py-24 md:py-32" aria-labelledby="staffing-planned">
        <Container>
          <SectionHeader eyebrow={c.label} title="Planned capabilities" />
          <div className="mt-20 grid gap-6 md:grid-cols-2">
            {c.planned.map((p, i) => (
              <Reveal key={p.name} delay={i * 80}>
                <div className="rounded-card border border-line-light bg-void-surface p-8">
                  <h2 className="font-sans text-xl font-light tracking-tight text-text">{p.name}</h2>
                  <p className="mt-4 text-base leading-relaxed text-text-muted">{p.body}</p>
                  <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-signal-warning">Planned</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-10 max-w-3xl text-base leading-relaxed text-text-faint">{c.note}</p>
          </Reveal>
        </Container>
      </section>
      <Footer />
    </>
  )
}
