'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

const STEP_ICONS = [
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
      <path d="M8 11h6M11 8v6" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M17 7h4v4" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 3v18M5 8l7-5 7 5M5 8l-2 6h4l-2-6M19 8l-2 6h4l-2-6" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="5" r="2" />
      <circle cx="5" cy="19" r="2" />
      <circle cx="19" cy="19" r="2" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      <path d="M12 7v2.5M10.5 13.5L6.5 17.5M13.5 13.5L17.5 17.5" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
]

export default function HowItWorksFlow() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.howItWorks
  const steps = c.steps

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="how-title">
      <style>{`
        @keyframes flowDot {
          0% { transform: translateX(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateX(calc(100% - 6px)); opacity: 0; }
        }
        @keyframes flowPulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.4); }
        }
        .flow-dot { animation: flowDot 3.6s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .flow-dot-2 { animation: flowDot 3.6s cubic-bezier(0.4, 0, 0.2, 1) infinite; animation-delay: 1.2s; }
        .flow-dot-3 { animation: flowDot 3.6s cubic-bezier(0.4, 0, 0.2, 1) infinite; animation-delay: 2.4s; }
        .node-pulse { animation: flowPulse 3.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .flow-dot, .flow-dot-2, .flow-dot-3, .node-pulse { animation: none; }
        }
      `}</style>
      <Container>
        <SectionHeader eyebrow={c.label} title={c.title} />

        {/* Desktop: horizontal process with animated flow */}
        <div className="mt-20 hidden md:block">
          <div className="relative">
            {/* gradient connecting line */}
            <div
              aria-hidden
              className="absolute left-[6%] right-[6%] top-8 h-px"
              style={{
                background: 'linear-gradient(90deg, rgba(45,140,255,0.15) 0%, rgba(45,140,255,0.5) 30%, rgba(45,140,255,0.5) 70%, rgba(45,140,255,0.15) 100%)',
              }}
            />
            {/* animated flow dots */}
            <div aria-hidden className="absolute left-[6%] right-[6%] top-8 h-px overflow-visible">
              <span className="flow-dot absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_8px_2px_rgba(45,140,255,0.6)]" style={{ left: 0 }} />
              <span className="flow-dot-2 absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_8px_2px_rgba(45,140,255,0.6)]" style={{ left: 0 }} />
              <span className="flow-dot-3 absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_8px_2px_rgba(45,140,255,0.6)]" style={{ left: 0 }} />
            </div>
            <ol className="relative grid grid-cols-6 gap-3">
              {steps.map((s, i) => (
                <li key={s.key} className="flex flex-col items-center text-center">
                  <Reveal delay={i * 90}>
                    <div className="relative z-10 flex h-16 w-16 flex-col items-center justify-center rounded-2xl border border-line-strong bg-void-surface shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5)] transition duration-slow ease-out hover:border-accent/60 hover:shadow-[0_8px_32px_-8px_rgba(45,140,255,0.25)]">
                      <span className="text-accent">{STEP_ICONS[i]?.()}</span>
                      <span className="mt-0.5 font-mono text-[9px] text-text-faint">{String(i + 1).padStart(2, '0')}</span>
                      {/* pulse ring */}
                      <span className="node-pulse absolute inset-0 rounded-2xl border border-accent/40" style={{ animationDelay: `${i * 0.6}s` }} />
                    </div>
                    <h3 className="mt-6 font-sans text-base font-medium tracking-tight text-text">{s.name}</h3>
                    <p className="mt-2 max-w-[140px] text-xs leading-relaxed text-text-muted">{s.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Mobile: vertical process with numbered nodes */}
        <div className="mt-16 md:hidden">
          <ol className="relative space-y-8 border-l border-line pl-10">
            {steps.map((s, i) => (
              <Reveal key={s.key} delay={i * 70}>
                <li className="relative">
                  <span className="absolute -left-[46px] top-0 flex h-10 w-10 items-center justify-center rounded-xl border border-line-strong bg-void-surface text-accent">
                    {STEP_ICONS[i]?.()}
                  </span>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-text-faint">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="font-sans text-lg font-medium tracking-tight text-text">{s.name}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{s.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* connecting summary line */}
        <Reveal delay={600}>
          <div className="mt-16 flex flex-col items-center justify-center gap-3 text-center">
            <div className="flex items-center gap-3">
              <span className="h-px w-12 bg-line" />
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-faint">
                {locale === 'it' ? 'Prevedi → Spiega → Simula → Decidi → Coordina → Impara' : 'Forecast → Explain → Simulate → Decide → Coordinate → Learn'}
              </p>
              <span className="h-px w-12 bg-line" />
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-text-muted">
              {locale === 'it'
                ? 'Il flusso è supportato da una base dati operativa della forza lavoro concordata: fonti ospedaliere, ambito dati concordato, modello canonico e controlli di qualità supportano l’intero ciclo di decision intelligence.'
                : 'The workflow is powered by an agreed workforce data foundation: hospital sources, agreed data scope, a canonical workforce operations model, and data quality checks support the entire decision-intelligence loop.'}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
