'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

export default function IntegrationArchitecture() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.integration

  const sources = locale === 'it'
    ? [
        { name: 'Capacità forza lavoro', sub: 'copertura, ruoli, disponibilità aggregata' },
        { name: 'Pianificazione turni', sub: 'pattern roster e turni' },
        { name: 'Segnali di domanda', sub: 'carico reparto, vincoli operativi' },
        { name: 'Indicatori operativi', sub: 'assenze e straordinari aggregati' },
      ]
    : [
        { name: 'Workforce capacity', sub: 'coverage, roles, aggregate availability' },
        { name: 'Rostering patterns', sub: 'shift and roster patterns' },
        { name: 'Demand signals', sub: 'ward-level demand, operational constraints' },
        { name: 'Operational indicators', sub: 'aggregated absence and overtime indicators' },
      ]

  const workflows = locale === 'it'
    ? [
        { name: 'Pianificazione turni', sub: 'scenari operativi' },
        { name: 'Coordinamento agenzie', sub: 'capacità approvata' },
        { name: 'Reportistica', sub: 'risultati misurati' },
      ]
    : [
        { name: 'Shift planning', sub: 'operational scenarios' },
        { name: 'Agency coordination', sub: 'approved capacity' },
        { name: 'Reporting', sub: 'measured outcomes' },
      ]

  const layerLabel = locale === 'it' ? 'Livello di intelligenza MindMedix' : 'MindMedix intelligence layer'
  const layerSub = locale === 'it' ? 'prevedi · spiega · simula · decidi · coordina · impara' : 'forecast · explain · simulate · decide · coordinate · learn'

  const trustPoints = locale === 'it'
    ? [
        { title: 'Accanto ai sistemi esistenti', note: 'MindMedix è progettato per operare come livello di intelligence accanto ai sistemi HR, rostering e gestione della forza lavoro esistenti. Non è destinato a sostituirli. L’ambito di integrazione viene confermato durante la valutazione iniziale.' },
        { title: 'Ambito dati concordato', note: 'La direzione iniziale si concentra su capacità della forza lavoro aggregata e segnali di domanda operativa. Campi dati, livelli di aggregazione, identificabilità, trattamento e salvaguardie vengono valutati e concordati con l’ospedale prima di qualsiasi valutazione.' },
        { title: 'Onboarding controllato', note: 'La valutazione iniziale parte da export strutturati o metodi di trasferimento concordati, soggetti ad approvazione IT e protezione dati. Nessun dato clinico a livello di paziente è richiesto come requisito iniziale del prodotto.' },
      ]
    : [
        { title: 'Alongside existing systems', note: 'MindMedix is designed to operate as an intelligence layer alongside existing HR, rostering, and workforce management systems. It is not intended to replace them. Integration scope is confirmed during initial evaluation.' },
        { title: 'Agreed data scope', note: 'The initial product direction focuses on aggregated workforce capacity and operational demand information. Data fields, aggregation levels, identifiability, processing arrangements, and safeguards are assessed and agreed with the hospital before an evaluation.' },
        { title: 'Controlled onboarding', note: 'Initial evaluation starts with structured exports or agreed transfer methods, subject to hospital IT and data protection approval. Patient-level clinical data is not an initial product requirement.' },
      ]

  const onboardingSteps = locale === 'it'
    ? [
        { title: 'Sistemi sorgente esistenti', body: 'Identificare i sistemi HR, rostering, presenze e operativi rilevanti che contengono informazioni sulla forza lavoro e sulla domanda operativa.' },
        { title: 'Ambito dati concordato', body: 'Definire le informazioni operative minime necessarie, con focus su capacità aggregata della forza lavoro e segnali di domanda operativa, con revisione IT e protezione dati.' },
        { title: 'Preparazione dati e mappatura campi', body: 'Allineare campi, definizioni e formati tra i sistemi sorgente e il modello operativo canonico concordato.' },
        { title: 'Metodo di export e trasferimento concordato', body: 'Concordare un metodo di trasferimento sicuro e appropriato prima di qualsiasi scambio di dati.' },
        { title: 'Revisione qualità dei dati', body: 'Verificare completezza, coerenza e limiti dei dati prima dell’analisi operativa.' },
        { title: 'Valutazione operativa iniziale', body: 'Eseguire una valutazione delimitata rispetto al contesto operativo dell’ospedale, con ambito e criteri concordati.' },
      ]
    : [
        { title: 'Existing source systems', body: 'Identify relevant HR, rostering, attendance, and operational systems that hold workforce and operational demand information.' },
        { title: 'Agreed data scope', body: 'Define the minimum operational information needed, focusing on aggregated workforce capacity and operational demand signals, with IT and data protection review.' },
        { title: 'Data preparation and field mapping', body: 'Align fields, definitions, and formats between source systems and the agreed canonical workforce operations model.' },
        { title: 'Agreed export and transfer method', body: 'Agree a secure and appropriate transfer method before any data exchange.' },
        { title: 'Data-quality review', body: 'Check completeness, consistency, and limitations of the data before operational analysis.' },
        { title: 'Initial operational evaluation', body: 'Run a bounded evaluation against the hospital’s operational context, with agreed scope and criteria.' },
      ]

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="integration-title">
      <style>{`
        @keyframes flowRight {
          0% { offset-distance: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { offset-distance: 100%; opacity: 0; }
        }
        .flow-node { animation: flowRight 2.8s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .flow-node-2 { animation: flowRight 2.8s cubic-bezier(0.4, 0, 0.2, 1) infinite; animation-delay: 0.9s; }
        .flow-node-3 { animation: flowRight 2.8s cubic-bezier(0.4, 0, 0.2, 1) infinite; animation-delay: 1.8s; }
        @media (prefers-reduced-motion: reduce) {
          .flow-node, .flow-node-2, .flow-node-3 { animation: none; opacity: 0; }
        }
      `}</style>
      <Container>
        <SectionHeader eyebrow={c.label} title={c.title} lead={c.copy} />

        {/* Architecture diagram */}
        <Reveal>
          <div className="mt-16 rounded-card border border-line bg-void-surface p-6 md:p-10">
            <div className="mb-6 flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-faint">
                {locale === 'it' ? 'Architettura di integrazione' : 'Integration architecture'}
              </p>
              <span className="rounded-pill border border-line bg-void px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                {locale === 'it' ? 'Metodo concordato' : 'Agreed method'}
              </span>
            </div>
            <svg viewBox="0 0 920 300" className="h-auto w-full" role="img" aria-label={locale === 'it' ? 'Architettura di integrazione MindMedix' : 'MindMedix integration architecture'}>
              <defs>
                <linearGradient id="srcGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(45,140,255,0.12)" />
                  <stop offset="100%" stopColor="rgba(45,140,255,0.04)" />
                </linearGradient>
                <linearGradient id="outGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(47,158,110,0.12)" />
                  <stop offset="100%" stopColor="rgba(47,158,110,0.04)" />
                </linearGradient>
                <linearGradient id="flowGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(45,140,255,0.2)" />
                  <stop offset="50%" stopColor="rgba(45,140,255,0.5)" />
                  <stop offset="100%" stopColor="rgba(47,158,110,0.4)" />
                </linearGradient>
              </defs>

              {/* Source column label */}
              <text x="100" y="18" textAnchor="middle" fill="rgba(154,160,154,0.7)" fontSize="9" fontFamily="IBM Plex Mono, monospace" letterSpacing="2">
                {locale === 'it' ? 'SISTEMI ESISTENTI' : 'EXISTING SYSTEMS'}
              </text>

              {/* Source nodes */}
              {sources.map((s, i) => {
                const y = 34 + i * 62
                const pathId = `src-path-${i}`
                return (
                  <g key={s.name}>
                    <rect x="20" y={y} width="160" height="48" rx="8" fill="url(#srcGrad)" stroke="rgba(45,140,255,0.3)" strokeWidth="1" />
                    <text x="100" y={y + 20} textAnchor="middle" fill="#f2f2f2" fontSize="11" fontWeight="500" fontFamily="Inter, sans-serif">{s.name}</text>
                    <text x="100" y={y + 36} textAnchor="middle" fill="rgba(154,160,154,0.7)" fontSize="8" fontFamily="IBM Plex Mono, monospace">{s.sub}</text>
                    {/* connector path */}
                    <path
                      id={pathId}
                      d={`M180 ${y + 24} C 260 ${y + 24}, 280 150, 340 150`}
                      fill="none"
                      stroke="rgba(45,140,255,0.2)"
                      strokeWidth="1"
                      strokeDasharray="4 3"
                    />
                    {/* animated flow dot */}
                    <circle r="3" fill="#5cadff" opacity="0.9">
                      <animateMotion dur="2.4s" repeatCount="indefinite" begin={`${i * 0.3}s`}>
                        <mpath href={`#${pathId}`} />
                      </animateMotion>
                      <animate attributeName="opacity" values="0;1;1;0" dur="2.4s" repeatCount="indefinite" begin={`${i * 0.3}s`} />
                    </circle>
                  </g>
                )
              })}

              {/* MindMedix core layer */}
              <rect x="340" y="100" width="200" height="100" rx="12" fill="rgba(45,140,255,0.08)" stroke="rgba(45,140,255,0.45)" strokeWidth="1.5" />
              <rect x="340" y="100" width="200" height="28" rx="12" fill="rgba(45,140,255,0.12)" />
              <text x="440" y="120" textAnchor="middle" fill="#f2f2f2" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">{layerLabel}</text>
              <text x="440" y="140" textAnchor="middle" fill="rgba(154,160,154,0.9)" fontSize="9" fontFamily="IBM Plex Mono, monospace">{layerSub}</text>
              {/* capability pills */}
              <g>
                {['P', 'R', 'O', 'C'].map((letter, i) => (
                  <g key={letter}>
                    <circle cx={370 + i * 50} cy="175" r="11" fill="rgba(45,140,255,0.12)" stroke="rgba(45,140,255,0.35)" strokeWidth="1" />
                    <text x={370 + i * 50} y="179" textAnchor="middle" fill="#5cadff" fontSize="9" fontFamily="IBM Plex Mono, monospace" fontWeight="600">{letter}</text>
                  </g>
                ))}
              </g>

              {/* Output column label */}
              <text x="780" y="18" textAnchor="middle" fill="rgba(154,160,154,0.7)" fontSize="9" fontFamily="IBM Plex Mono, monospace" letterSpacing="2">
                {locale === 'it' ? 'FLUSSI OPERATIVI' : 'OPERATIONAL WORKFLOWS'}
              </text>

              {/* Output nodes */}
              {workflows.map((w, i) => {
                const y = 34 + i * 62
                const pathId = `out-path-${i}`
                return (
                  <g key={w.name}>
                    {/* connector path */}
                    <path
                      id={pathId}
                      d={`M540 150 C 600 150, 620 ${y + 24}, 700 ${y + 24}`}
                      fill="none"
                      stroke="rgba(47,158,110,0.25)"
                      strokeWidth="1"
                      strokeDasharray="4 3"
                    />
                    {/* animated flow dot */}
                    <circle r="3" fill="#2f9e6e" opacity="0.9">
                      <animateMotion dur="2.4s" repeatCount="indefinite" begin={`${0.4 + i * 0.3}s`}>
                        <mpath href={`#${pathId}`} />
                      </animateMotion>
                      <animate attributeName="opacity" values="0;1;1;0" dur="2.4s" repeatCount="indefinite" begin={`${0.4 + i * 0.3}s`} />
                    </circle>
                    <rect x="700" y={y} width="180" height="48" rx="8" fill="url(#outGrad)" stroke="rgba(47,158,110,0.3)" strokeWidth="1" />
                    <text x="790" y={y + 20} textAnchor="middle" fill="#f2f2f2" fontSize="11" fontWeight="500" fontFamily="Inter, sans-serif">{w.name}</text>
                    <text x="790" y={y + 36} textAnchor="middle" fill="rgba(154,160,154,0.7)" fontSize="8" fontFamily="IBM Plex Mono, monospace">{w.sub}</text>
                  </g>
                )
              })}

              {/* flow direction indicator */}
              <g>
                <path d="M300 270 L 620 270" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <polygon points="620,266 628,270 620,274" fill="rgba(45,140,255,0.4)" />
                <text x="460" y="285" textAnchor="middle" fill="rgba(154,160,154,0.5)" fontSize="8" fontFamily="IBM Plex Mono, monospace" letterSpacing="1">
                  {locale === 'it' ? 'flusso dati → intelligenza → azione operativa' : 'data flow → intelligence → operational action'}
                </text>
              </g>
            </svg>
          </div>
        </Reveal>

        {/* Onboarding process */}
        <Reveal delay={120}>
          <div className="mt-10 rounded-card border border-line bg-void-surface p-6 md:p-8">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-faint">
                {locale === 'it' ? 'Onboarding ospedaliero' : 'Hospital onboarding'}
              </p>
              <h3 className="mt-3 font-sans text-2xl font-light tracking-tight text-text">
                {locale === 'it' ? 'Requisiti pratici per la valutazione iniziale.' : 'Practical requirements for initial evaluation.'}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                {locale === 'it'
                  ? 'L’ambito tecnico e di dati viene confermato con i team IT e protezione dati dell’ospedale. Nessun formato, sistema o infrastruttura viene presupposto prima della valutazione.'
                  : 'Technical and data scope is confirmed with the hospital’s IT and data protection teams. No format, system, or infrastructure capability is assumed before evaluation.'}
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {onboardingSteps.map((step, i) => (
                <div key={step.title} className="rounded-card border border-line bg-void p-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent/80">{String(i + 1).padStart(2, '0')}</span>
                  <h4 className="mt-3 font-sans text-base font-medium tracking-tight text-text">{step.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Trust points */}
        <Reveal delay={160}>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {trustPoints.map((tp) => (
              <div key={tp.title} className="rounded-card border border-line bg-void-surface p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-signal-stable/10">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2f9e6e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <h3 className="font-sans text-base font-medium tracking-tight text-text">{tp.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{tp.note}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Integration notes */}
        <Reveal delay={200}>
          <ul className="mt-10 space-y-3">
            {c.notes.map((n) => (
              <li key={n} className="flex gap-3 text-sm text-text-muted">
                <span aria-hidden className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-stable" />
                {n}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}
