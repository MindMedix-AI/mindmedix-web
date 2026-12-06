'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

const GOV_PILLARS = [
  { key: 'privacy', color: '#2d8cff' },
  { key: 'human', color: '#2f9e6e' },
  { key: 'transparency', color: '#e8a33d' },
  { key: 'governance', color: '#9aa09a' },
]

const ITEM_ICONS = [
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
      <path d="M16 11l2 2 4-4" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
]

function PrivacyFlowDiagram({ locale }: { locale: string }) {
  const steps = locale === 'it'
    ? ['Dati forza lavoro', 'Minimizzazione', 'Dataset operativo concordato', 'Intelligenza MindMedix']
    : ['Workforce data', 'Minimisation', 'Agreed operational dataset', 'MindMedix intelligence']
  const descs = locale === 'it'
    ? ['Turni, presenze, costi', 'Ambito e salvaguardie rivisti', 'Uso operativo definito', 'Previsione e pianificazione']
    : ['Shifts, attendance, costs', 'Scope and safeguards reviewed', 'Defined operational use', 'Forecasting & planning']
  const colors = ['#e5484d', '#e8a33d', '#2d8cff', '#2f9e6e']

  return (
    <svg viewBox="0 0 720 140" className="h-auto w-full" role="img" aria-label={locale === 'it' ? 'Flusso privacy dei dati' : 'Data privacy flow'}>
      <defs>
        <linearGradient id="privacyFlow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(229,72,77,0.3)" />
          <stop offset="33%" stopColor="rgba(232,163,61,0.4)" />
          <stop offset="66%" stopColor="rgba(45,140,255,0.4)" />
          <stop offset="100%" stopColor="rgba(47,158,110,0.4)" />
        </linearGradient>
      </defs>
      {steps.map((s, i) => {
        const x = 30 + i * 175
        const color = colors[i]
        const pathId = `privacy-path-${i}`
        return (
          <g key={s}>
            <rect x={x} y="20" width="150" height="70" rx="8" fill="rgba(255,255,255,0.03)" stroke={color} strokeWidth="1" strokeOpacity="0.4" />
            <circle cx={x + 20} cy="42" r="8" fill={`${color}20`} stroke={color} strokeWidth="1" />
            <text x={x + 20} y="46" textAnchor="middle" fill={color} fontSize="9" fontFamily="IBM Plex Mono, monospace" fontWeight="600">{i + 1}</text>
            <text x={x + 75} y="46" textAnchor="middle" fill="#f2f2f2" fontSize="11" fontWeight="500" fontFamily="Inter, sans-serif">{s}</text>
            <text x={x + 75} y="66" textAnchor="middle" fill="rgba(154,160,154,0.7)" fontSize="8" fontFamily="IBM Plex Mono, monospace">{descs[i]}</text>
            {i < steps.length - 1 && (
              <>
                <path
                  id={pathId}
                  d={`M${x + 150} 55 L ${x + 175} 55`}
                  fill="none"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <circle r="3" fill={color} opacity="0.9">
                  <animateMotion dur="1.8s" repeatCount="indefinite" begin={`${i * 0.4}s`}>
                    <mpath href={`#${pathId}`} />
                  </animateMotion>
                  <animate attributeName="opacity" values="0;1;1;0" dur="1.8s" repeatCount="indefinite" begin={`${i * 0.4}s`} />
                </circle>
              </>
            )}
          </g>
        )
      })}
      <text x="360" y="118" textAnchor="middle" fill="rgba(154,160,154,0.6)" fontSize="9" fontFamily="IBM Plex Mono, monospace">
        {locale === 'it' ? 'Ambito dati concordato · Salvaguardie riviste · Supervisione umana' : 'Agreed data scope · Safeguards reviewed · Human oversight'}
      </text>
      <line x1="60" y1="108" x2="660" y2="108" stroke="rgba(47,158,110,0.2)" strokeWidth="1" />
    </svg>
  )
}

export default function SecurityResponsibility() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.security

  const labels = locale === 'it'
    ? ['Ambito dati', 'Supervisione umana', 'Auditabilità', 'Governance']
    : ['Data scope', 'Human oversight', 'Auditability', 'Governance']

  const trustMarkers = locale === 'it'
    ? [
        { title: 'Ambito e minimizzazione dati', note: 'L’ambito dei dati operativi viene definito e minimizzato con l’ospedale prima di qualsiasi valutazione.' },
        { title: 'Elaborazione, accesso e conservazione', note: 'Metodi di trasferimento, controlli di accesso e conservazione vengono concordati nel contesto del progetto.' },
        { title: 'Supervisione umana e responsabilità', note: 'I leader operativi mantengono l’autorità decisionale; l’AI supporta la revisione.' },
        { title: 'Auditabilità e governance', note: 'Le decisioni e i flussi di revisione dovrebbero essere tracciabili e verificabili.' },
      ]
    : [
        { title: 'Data scope and minimisation', note: 'Operational data scope is defined and minimised with the hospital before any evaluation.' },
        { title: 'Processing, access, and retention', note: 'Transfer methods, access controls, and retention are agreed for the project context.' },
        { title: 'Human oversight and accountability', note: 'Operational leaders retain decision authority; AI supports review.' },
        { title: 'Auditability and governance', note: 'Decisions and review workflows should be traceable and verifiable.' },
      ]

  return (
    <section className="bg-paper py-24 md:py-32" aria-labelledby="security-title">
      <style>{`
        @keyframes govPulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        @keyframes ringRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .gov-center { animation: govPulse 3s ease-in-out infinite; }
        .gov-ring { animation: ringRotate 20s linear infinite; transform-origin: 180px 180px; }
        @media (prefers-reduced-motion: reduce) {
          .gov-center, .gov-ring { animation: none; }
        }
      `}</style>
      <Container>
        <SectionHeader eyebrow={c.label} title={c.title} tone="light" />

        {/* Privacy data flow diagram */}
        <Reveal delay={80}>
          <div className="mt-16 rounded-card border border-line-light bg-paper-warm p-6 md:p-10">
            <div className="mb-6 flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-soft/60">
                {locale === 'it' ? 'Flusso privacy dei dati' : 'Data privacy flow'}
              </p>
              <span className="rounded-pill border border-line-light bg-paper px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/60">
                {locale === 'it' ? 'Ambito definito' : 'Defined scope'}
              </span>
            </div>
            <PrivacyFlowDiagram locale={locale} />
          </div>
        </Reveal>

        {/* Governance diagram + item cards */}
        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* governance diagram */}
          <Reveal>
            <div className="rounded-card border border-line-light bg-paper-warm p-6 md:p-10">
              <p className="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-ink-soft/60">
                {locale === 'it' ? 'Governance responsabile' : 'Responsible governance'}
              </p>
              <svg viewBox="0 0 360 360" className="mx-auto h-72 w-72 md:h-80 md:w-80" role="img" aria-label={locale === 'it' ? 'Governance della sicurezza' : 'Security governance'}>
                {/* outer rotating dashed ring */}
                <g className="gov-ring">
                  <circle cx="180" cy="180" r="155" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="1" strokeDasharray="6 6" />
                </g>
                <circle cx="180" cy="180" r="110" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
                <circle cx="180" cy="180" r="65" fill="rgba(45,140,255,0.06)" stroke="rgba(45,140,255,0.35)" strokeWidth="1.2" />
                {/* center with pulse */}
                <g className="gov-center">
                  <circle cx="180" cy="180" r="32" fill="rgba(45,140,255,0.1)" stroke="rgba(45,140,255,0.5)" strokeWidth="1.5" />
                </g>
                <text x="180" y="176" textAnchor="middle" fill="#141614" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">MindMedix</text>
                <text x="180" y="190" textAnchor="middle" fill="rgba(47,47,47,0.6)" fontSize="7" fontFamily="IBM Plex Mono, monospace">governance</text>
                {/* pillars */}
                {GOV_PILLARS.map((p, i) => {
                  const angle = (i / GOV_PILLARS.length) * Math.PI * 2 - Math.PI / 2
                  const r = 135
                  const x = 180 + Math.cos(angle) * r
                  const y = 180 + Math.sin(angle) * r
                  const pillarLabels = labels[i]
                  return (
                    <g key={p.key}>
                      <line x1="180" y1="180" x2={x} y2={y} stroke="rgba(0,0,0,0.1)" strokeWidth="1" strokeDasharray="3 3" />
                      <circle cx={x} cy={y} r="38" fill="rgba(255,255,255,0.7)" stroke={p.color} strokeWidth="1.2" />
                      <text x={x} y={y - 4} textAnchor="middle" fill="#141614" fontSize="8" fontFamily="Inter, sans-serif" fontWeight="500">{pillarLabels}</text>
                      <circle cx={x} cy={y + 10} r="3" fill={p.color} opacity="0.7" />
                    </g>
                  )
                })}
              </svg>
            </div>
          </Reveal>

          {/* item cards with icons */}
          <div className="grid gap-4 sm:grid-cols-2">
            {c.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="group rounded-card border border-line-light bg-paper-warm p-6 transition duration-slow ease-out hover:border-line-stronger">
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink/5 text-ink-soft group-hover:bg-accent/10 group-hover:text-accent transition duration-slow">
                      {ITEM_ICONS[i]?.()}
                    </span>
                    <div>
                      <h3 className="font-sans text-lg font-medium tracking-tight text-ink">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft/80">{item.body}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Trust markers */}
        <Reveal delay={200}>
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {trustMarkers.map((tm, i) => (
              <div key={tm.title} className="rounded-card border border-line-light bg-paper-warm p-5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-signal-stable" />
                  <h4 className="font-sans text-sm font-medium tracking-tight text-ink">{tm.title}</h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink-soft/70">{tm.note}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
