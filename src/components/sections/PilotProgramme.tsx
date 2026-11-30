'use client'

import { Container, ButtonLink, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

const STEP_ICONS = [
  // 1. Readiness assessment
  () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M9 11l2 2 4-4" />
      <path d="M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" />
    </svg>
  ),
  // 2. Data scope and baseline
  () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h10" />
      <rect x="3" y="4" width="18" height="16" rx="2" />
    </svg>
  ),
  // 3. Operational evaluation
  () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
  // 4. Stakeholder review
  () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  // 5. Decision
  () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
]

export default function PilotProgramme() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.pilot

  const benefits = locale === 'it'
    ? [
        { title: 'Ambito concordato', note: 'Obiettivi, confini e criteri di valutazione definiti insieme all’ospedale' },
        { title: 'Dati e governance concordati', note: 'Requisiti dei dati, trasferimento e salvaguardie definiti prima di qualsiasi trattamento' },
        { title: 'Durata in base al contesto', note: 'Tempistiche e ambito dipendono dal contesto e dalla readiness dell’ospedale' },
        { title: 'Decisione dell’ospedale', note: 'L’ospedale mantiene la decisione di adottare, estendere o fermarsi' },
      ]
    : [
        { title: 'Scope agreed together', note: 'Objectives, boundaries, and evaluation criteria defined with the hospital' },
        { title: 'Agreed data and governance', note: 'Data requirements, transfer, and safeguards defined before any processing' },
        { title: 'Context-dependent duration', note: 'Timeline and scope depend on the hospital’s context and readiness' },
        { title: 'Hospital-led decision', note: 'The hospital retains the decision to adopt, extend, or stop' },
      ]

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="pilot-title">
      <style>{`
        @keyframes pilotFlow {
          0% { offset-distance: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { offset-distance: 100%; opacity: 0; }
        }
        .pilot-flow-dot { animation: pilotFlow 2.4s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .pilot-flow-dot-2 { animation: pilotFlow 2.4s cubic-bezier(0.4, 0, 0.2, 1) infinite; animation-delay: 0.8s; }
        @media (prefers-reduced-motion: reduce) {
          .pilot-flow-dot, .pilot-flow-dot-2 { animation: none; opacity: 0; }
        }
      `}</style>
      <Container>
        <SectionHeader eyebrow={c.label} title={c.title} />

        {/* Timeline */}
        <Reveal>
          <div className="mt-20 rounded-card border border-line bg-void-surface p-6 md:p-10">
            <div className="relative">
              {/* connecting line with animated dots */}
              <div aria-hidden className="absolute left-8 right-8 top-10 hidden h-px lg:block lg:left-12 lg:right-12">
                <div className="h-full w-full" style={{ background: 'linear-gradient(90deg, rgba(45,140,255,0.15) 0%, rgba(45,140,255,0.5) 50%, rgba(45,140,255,0.15) 100%)' }} />
                <span className="pilot-flow-dot absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_10px_3px_rgba(45,140,255,0.5)]" style={{ left: 0 }} />
                <span className="pilot-flow-dot-2 absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_10px_3px_rgba(45,140,255,0.5)]" style={{ left: 0 }} />
              </div>
              <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
                {c.steps.map((s, i) => (
                  <li key={s.key} className="flex flex-col items-center text-center">
                    <Reveal delay={i * 120}>
                      <div className="relative z-10 flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-line-strong bg-void-surface shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)] transition duration-slow ease-out hover:border-accent/60 hover:shadow-[0_12px_40px_-12px_rgba(45,140,255,0.2)]">
                        <span className="text-accent">{STEP_ICONS[i]?.()}</span>
                        <span className="mt-1 font-mono text-[9px] text-text-faint">{String(i + 1).padStart(2, '0')}</span>
                      </div>
                      <h3 className="mt-8 font-sans text-xl font-light tracking-tight text-text">{s.title}</h3>
                      <p className="mt-3 max-w-[240px] text-sm leading-relaxed text-text-muted">{s.body}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>

        {/* Benefits grid */}
        <Reveal delay={200}>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <div key={b.title} className="rounded-card border border-line bg-void-surface p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-signal-stable/10">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2f9e6e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <h4 className="font-sans text-sm font-medium tracking-tight text-text">{b.title}</h4>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-text-muted">{b.note}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal delay={300}>
          <div className="mt-16 flex flex-col items-center gap-6">
            <ButtonLink href={`/${locale}/pilot`} size="lg">
              {c.cta}
            </ButtonLink>
            <p className="max-w-lg text-center text-sm text-text-muted">
              {locale === 'it'
                ? 'Ambito circoscritto · Ambito dati concordato · Decisione di adozione dell’ospedale'
                : 'Bounded scope · Agreed data scope · Hospital adoption decision'}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
