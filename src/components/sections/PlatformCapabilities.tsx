'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'
import FourCapabilityDetails from '@/components/sections/FourCapabilities'

export default function PlatformCapabilities() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.platform
  const isEn = locale === 'en'

  const overview = [
    {
      id: 'predictive',
      index: '01',
      name: isEn ? 'Predictive Workforce Intelligence' : 'Intelligenza Predittiva della Forza Lavoro',
      body: isEn ? 'Ward-level forecasting, demand/capacity comparison, and review signals.' : 'Previsione per reparto, confronto domanda/capacità e segnali di revisione.',
      maturity: isEn ? 'Prototype' : 'Prototipo',
    },
    {
      id: 'resilience',
      index: '02',
      name: isEn ? 'Workforce Resilience' : 'Resilienza della Forza Lavoro',
      body: isEn ? 'Aggregate overtime, absence, coverage pressure, and organisational trends.' : 'Straordinari, assenze, pressione di copertura e trend organizzativi aggregati.',
      maturity: isEn ? 'Under validation' : 'In validazione',
    },
    {
      id: 'optimisation',
      index: '03',
      name: isEn ? 'Workforce Scenario Optimisation' : 'Ottimizzazione degli Scenari di Forza Lavoro',
      body: isEn ? 'Baseline vs planned scenarios with human-reviewed trade-offs.' : 'Scenari base vs pianificati con compromessi rivisti dall’uomo.',
      maturity: isEn ? 'Under validation' : 'In validazione',
    },
    {
      id: 'coordination',
      index: '04',
      name: isEn ? 'Staffing Coordination' : 'Coordinamento del Personale',
      body: isEn ? 'Requirement to approved partner availability, review, and confirmation.' : 'Dal fabbisogno alla disponibilità partner approvata, revisione e conferma.',
      maturity: isEn ? 'In development' : 'In sviluppo',
    },
  ]

  return (
    <section className="bg-paper py-24 md:py-32" aria-labelledby="platform-title">
      <Container>
        <SectionHeader eyebrow={c.label} title={c.title} lead={c.subtitle} tone="light" />

        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {overview.map((cap) => (
            <Reveal key={cap.id}>
              <a
                href={`#capability-${cap.id}`}
                className="group flex h-full flex-col rounded-card border border-line-light bg-paper-warm p-6 transition duration-slow ease-out hover:border-accent/30 hover:bg-paper"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-red-700">{cap.index}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/55">{cap.maturity}</span>
                </div>
                <h3 className="mt-4 font-sans text-lg font-medium tracking-tight text-ink">{cap.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{cap.body}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-accent/80 group-hover:text-accent">
                  {isEn ? 'View capability' : 'Vedi capacità'}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <FourCapabilityDetails />
      </Container>
    </section>
  )
}
