'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

const STEP_ICONS = [
  // 1. Data provenance — database
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
      <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
    </svg>
  ),
  // 2. Sample definition — users/group
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  // 3. Crisis labels — tag
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <circle cx="7" cy="7" r="1" fill="currentColor" />
    </svg>
  ),
  // 4. LOWO validation — shield check
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  // 5. Results — bar chart
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M18 20V10M12 20V4M6 20v-6" />
    </svg>
  ),
  // 6. Limitations — alert triangle
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
]

const POINT_ICONS = [
  // Methodology transparency — book/document
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
    </svg>
  ),
  // Limitations — shield alert
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),
  // Oversight — eye
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
]

const EVIDENCE_LABELS = (locale: string) =>
  locale === 'it'
    ? [
        { status: 'in verifica', color: '#e8a33d' },
        { status: 'in verifica', color: '#e8a33d' },
        { status: 'in verifica', color: '#e8a33d' },
        { status: 'in verifica', color: '#e8a33d' },
        { status: 'in verifica', color: '#e8a33d' },
        { status: 'documentato', color: '#2f9e6e' },
      ]
    : [
        { status: 'under review', color: '#e8a33d' },
        { status: 'under review', color: '#e8a33d' },
        { status: 'under review', color: '#e8a33d' },
        { status: 'under review', color: '#e8a33d' },
        { status: 'under review', color: '#e8a33d' },
        { status: 'documented', color: '#2f9e6e' },
      ]

export default function ResearchEvidence() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.evidence

  const steps = locale === 'it'
    ? ['Provenienza dati', 'Definizione campioni', 'Etichette di crisi', 'Validazione con reparto escluso', 'Risultati', 'Limitazioni']
    : ['Data provenance', 'Sample definition', 'Crisis labels', 'Ward-held-out validation', 'Results', 'Limitations']

  const evidenceLabels = EVIDENCE_LABELS(locale)

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="research-title">
      <style>{`
        @keyframes flowRight2 {
          0% { offset-distance: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { offset-distance: 100%; opacity: 0; }
        }
        .flow-step { animation: flowRight2 3s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .flow-step-2 { animation: flowRight2 3s cubic-bezier(0.4, 0, 0.2, 1) infinite; animation-delay: 1s; }
        @media (prefers-reduced-motion: reduce) {
          .flow-step, .flow-step-2 { animation: none; opacity: 0; }
        }
      `}</style>
      <Container>
        <SectionHeader eyebrow={c.label} title={c.title} lead={c.body} />

        {/* Methodology flow diagram */}
        <Reveal>
          <div className="mt-16 rounded-card border border-line bg-void-surface p-6 md:p-10">
            <div className="mb-6 flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-faint">
                {locale === 'it' ? 'Metodologia di ricerca' : 'Research methodology'}
              </p>
              <span className="rounded-pill border border-line bg-void px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                {locale === 'it' ? 'Evidenze etichettate' : 'Labelled evidence'}
              </span>
            </div>
            {/* Desktop: horizontal flow */}
            <div className="hidden md:block">
              <div className="relative">
                <svg viewBox="0 0 760 160" className="h-auto w-full" role="img" aria-label={locale === 'it' ? 'Metodologia di ricerca' : 'Research methodology'}>
                  {steps.map((s, i) => {
                    const x = 50 + i * 120
                    const pathId = `research-path-${i}`
                    return (
                      <g key={s}>
                        {/* connector */}
                        {i < steps.length - 1 && (
                          <>
                            <path
                              id={pathId}
                              d={`M${x + 22} 48 L ${x + 98} 48`}
                              fill="none"
                              stroke="rgba(255,255,255,0.15)"
                              strokeWidth="1"
                              strokeDasharray="4 4"
                            />
                            <circle r="2.5" fill="#5cadff" opacity="0.9">
                              <animateMotion dur="2s" repeatCount="indefinite" begin={`${i * 0.3}s`}>
                                <mpath href={`#${pathId}`} />
                              </animateMotion>
                              <animate attributeName="opacity" values="0;1;1;0" dur="2s" repeatCount="indefinite" begin={`${i * 0.3}s`} />
                            </circle>
                          </>
                        )}
                        {/* node */}
                        <circle cx={x} cy="48" r="20" fill="rgba(45,140,255,0.08)" stroke="rgba(45,140,255,0.4)" strokeWidth="1.2" />
                        <foreignObject x={x - 10} y="38" width="20" height="20">
                          <div className="flex h-full w-full items-center justify-center text-accent">
                            {STEP_ICONS[i]?.()}
                          </div>
                        </foreignObject>
                        <text x={x} y="48" textAnchor="middle" fill="#f2f2f2" fontSize="9" fontFamily="IBM Plex Mono, monospace" fontWeight="600" dy="26">
                          {String(i + 1).padStart(2, '0')}
                        </text>
                        <text x={x} y="95" textAnchor="middle" fill="rgba(242,242,242,0.85)" fontSize="9" fontFamily="Inter, sans-serif" fontWeight="500">{s}</text>
                        {/* evidence label */}
                        <g>
                          <rect x={x - 32} y="108" width="64" height="16" rx="8" fill={`${evidenceLabels[i].color}15`} stroke={evidenceLabels[i].color} strokeWidth="0.5" strokeOpacity="0.5" />
                          <text x={x} y="120" textAnchor="middle" fill={evidenceLabels[i].color} fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="500">
                            {evidenceLabels[i].status}
                          </text>
                        </g>
                      </g>
                    )
                  })}
                </svg>
              </div>
            </div>
            {/* Mobile: vertical flow */}
            <div className="md:hidden">
              <ol className="relative space-y-6 border-l border-line pl-10">
                {steps.map((s, i) => (
                  <Reveal key={s} delay={i * 70}>
                    <li className="relative">
                      <span className="absolute -left-[46px] top-0 flex h-10 w-10 items-center justify-center rounded-xl border border-line-strong bg-void-surface text-accent">
                        {STEP_ICONS[i]?.()}
                      </span>
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[10px] text-text-faint">{String(i + 1).padStart(2, '0')}</span>
                        <h3 className="font-sans text-base font-medium tracking-tight text-text">{s}</h3>
                      </div>
                      <span className="mt-1 inline-block rounded-pill px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em]" style={{ color: evidenceLabels[i].color, background: `${evidenceLabels[i].color}15` }}>
                        {evidenceLabels[i].status}
                      </span>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
            <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
              {locale === 'it' ? 'Metodologia · evidenze etichettate · statistiche in verifica' : 'Methodology · labelled evidence · statistics under verification'}
            </p>
          </div>
        </Reveal>

        {/* Evidence point cards with icons */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {c.points.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="group rounded-card border border-line bg-void-surface p-8 transition duration-slow ease-out hover:border-line-stronger">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition duration-slow group-hover:bg-accent/20">
                    {POINT_ICONS[i]?.()}
                  </span>
                  <div>
                    <h3 className="font-sans text-xl font-light tracking-tight text-text">{p.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-text-muted">{p.body}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Evidence register note */}
        <Reveal delay={200}>
          <div className="mt-10 rounded-card border border-line bg-void-surface p-6 md:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-signal-warning/10 text-signal-warning">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-faint">
                  {locale === 'it' ? 'Registro delle evidenze' : 'Evidence register'}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {locale === 'it'
                    ? 'Le statistiche di performance vengono pubblicate solo dove documentate e verificabili. Tutte le figure sono in fase di revisione scientifica. Nessuna affermazione viene presentata come risultato validato fino a completamento della verifica.'
                    : 'Performance statistics are published only where documented and verifiable. All figures are under scientific review. No claim is presented as validated until verification is complete.'}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
