'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

// Distinct visual for each capability — not repeated card chrome.
const CAP_VISUALS = [
  // 01 — Predictive: forward forecast curve with confidence band
  () => (
    <svg viewBox="0 0 200 110" className="h-28 w-full" aria-hidden="true">
      <defs>
        <linearGradient id="predBand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(45,140,255,0.18)" />
          <stop offset="100%" stopColor="rgba(45,140,255,0.02)" />
        </linearGradient>
      </defs>
      {/* axis */}
      <line x1="16" y1="96" x2="184" y2="96" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
      {/* confidence band */}
      <path d="M16 78 Q 60 70, 100 52 T 184 22 L 184 40 Q 140 58, 100 68 T 16 90 Z" fill="url(#predBand)" />
      {/* forecast line */}
      <path d="M16 84 Q 60 76, 100 58 T 184 28" fill="none" stroke="#2d8cff" strokeWidth="1.8" />
      {/* now marker */}
      <line x1="100" y1="16" x2="100" y2="96" stroke="rgba(0,0,0,0.15)" strokeDasharray="3 3" strokeWidth="1" />
      <text x="100" y="14" textAnchor="middle" fill="rgba(47,47,47,0.6)" fontSize="8" fontFamily="IBM Plex Mono, monospace">now</text>
      {/* future dot */}
      <circle cx="184" cy="28" r="3.5" fill="#2d8cff" />
      <text x="170" y="22" textAnchor="end" fill="#2d8cff" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="500">+3w</text>
      <text x="100" y="108" textAnchor="middle" fill="rgba(47,47,47,0.5)" fontSize="7" fontFamily="IBM Plex Mono, monospace">forecast horizon</text>
    </svg>
  ),
  // 02 — Resilience: stacked capacity bars with a resilience line
  () => (
    <svg viewBox="0 0 200 110" className="h-28 w-full" aria-hidden="true">
      <g>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const stable = 22 + (i % 2) * 8
          const risk = 14 + (i % 3) * 6
          return (
            <g key={i}>
              <rect x={14 + i * 30} y={96 - stable - risk} width="20" height={stable} rx="2" fill="rgba(47,158,110,0.45)" />
              <rect x={14 + i * 30} y={96 - risk} width="20" height={risk} rx="2" fill="rgba(232,163,61,0.4)" />
            </g>
          )
        })}
      </g>
      <path d="M24 60 L 54 54 L 84 62 L 114 48 L 144 52 L 174 44" fill="none" stroke="rgba(45,140,255,0.7)" strokeWidth="1.4" />
      <g fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="1">
        <line x1="14" y1="96" x2="194" y2="96" />
      </g>
      <g>
        <rect x="26" y="14" width="8" height="8" rx="2" fill="rgba(47,158,110,0.45)" />
        <text x="38" y="21" fill="rgba(47,47,47,0.6)" fontSize="7" fontFamily="IBM Plex Mono, monospace">stable</text>
        <rect x="74" y="14" width="8" height="8" rx="2" fill="rgba(232,163,61,0.4)" />
        <text x="86" y="21" fill="rgba(47,47,47,0.6)" fontSize="7" fontFamily="IBM Plex Mono, monospace">at risk</text>
      </g>
    </svg>
  ),
  // 03 — Optimization: two scenario columns with a comparison arrow
  () => (
    <svg viewBox="0 0 200 110" className="h-28 w-full" aria-hidden="true">
      <g fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="1">
        <rect x="14" y="16" width="76" height="76" rx="6" />
        <rect x="110" y="16" width="76" height="76" rx="6" />
      </g>
      <text x="52" y="30" textAnchor="middle" fill="rgba(47,47,47,0.5)" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="500">BASELINE</text>
      <text x="148" y="30" textAnchor="middle" fill="#2d8cff" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="500">PLANNED</text>
      <g fill="rgba(229,72,77,0.3)">
        <rect x="22" y="40" width="60" height="6" rx="2" />
        <rect x="22" y="52" width="44" height="6" rx="2" />
        <rect x="22" y="64" width="52" height="6" rx="2" />
        <rect x="22" y="76" width="38" height="6" rx="2" />
      </g>
      <g fill="rgba(47,158,110,0.4)">
        <rect x="118" y="40" width="60" height="6" rx="2" />
        <rect x="118" y="52" width="60" height="6" rx="2" />
        <rect x="118" y="64" width="52" height="6" rx="2" />
        <rect x="118" y="76" width="48" height="6" rx="2" />
      </g>
      <path d="M90 54 L 110 54" stroke="rgba(45,140,255,0.7)" strokeWidth="1.4" markerEnd="url(#arrow)" />
      <defs>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0 0 L 6 3 L 0 6 z" fill="#2d8cff" />
        </marker>
      </defs>
    </svg>
  ),
  // 04 — Coordination: hub-and-spoke with hospital center and agency nodes
  () => (
    <svg viewBox="0 0 200 110" className="h-28 w-full" aria-hidden="true">
      <g>
        <circle cx="100" cy="55" r="22" fill="rgba(45,140,255,0.12)" stroke="rgba(45,140,255,0.5)" strokeWidth="1.2" />
        <text x="100" y="52" textAnchor="middle" fill="#141614" fontSize="8" fontFamily="Inter, sans-serif" fontWeight="500">Hospital</text>
        <text x="100" y="63" textAnchor="middle" fill="rgba(47,47,47,0.6)" fontSize="7" fontFamily="IBM Plex Mono, monospace">demand</text>
      </g>
      {[
        { x: 30, y: 22, label: 'Agency A' },
        { x: 170, y: 22, label: 'Agency B' },
        { x: 30, y: 88, label: 'Internal' },
        { x: 170, y: 88, label: 'Reserve' },
      ].map((n) => (
        <g key={n.label}>
          <line x1="100" y1="55" x2={n.x} y2={n.y} stroke="rgba(0,0,0,0.15)" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={n.x} cy={n.y} r="16" fill="rgba(47,158,110,0.1)" stroke="rgba(47,158,110,0.45)" strokeWidth="1" />
          <text x={n.x} y={n.y + 3} textAnchor="middle" fill="#141614" fontSize="7" fontFamily="Inter, sans-serif" fontWeight="500">{n.label}</text>
        </g>
      ))}
    </svg>
  ),
]

// Intelligence layer diagram — shows MindMedix as a layer between data sources and workflows
function IntelligenceLayerDiagram({ locale }: { locale: string }) {
  const sources = locale === 'it'
    ? ['Risorse umane', 'Turni', 'Presenze', 'Finanza']
    : ['Human resources', 'Rostering', 'Attendance', 'Finance']
  const workflows = locale === 'it'
    ? ['Pianificazione turni', 'Coordinamento', 'Reportistica']
    : ['Shift planning', 'Coordination', 'Reporting']
  const layerLabel = locale === 'it' ? 'Livello di intelligenza MindMedix' : 'MindMedix intelligence layer'
  const capLabels = locale === 'it'
    ? ['Predittivo', 'Resilienza', 'Ottimizzazione', 'Coordinamento']
    : ['Predictive', 'Resilience', 'Optimization', 'Coordination']

  return (
    <svg viewBox="0 0 720 200" className="h-auto w-full" role="img" aria-label={locale === 'it' ? 'Architettura del livello di intelligenza' : 'Intelligence layer architecture'}>
      {/* source row */}
      <text x="360" y="16" textAnchor="middle" fill="rgba(47,47,47,0.5)" fontSize="9" fontFamily="IBM Plex Mono, monospace" letterSpacing="2">
        {locale === 'it' ? 'SISTEMI ESISTENTI' : 'EXISTING SYSTEMS'}
      </text>
      {sources.map((s, i) => {
        const x = 60 + i * 160
        return (
          <g key={s}>
            <rect x={x} y="24" width="120" height="32" rx="6" fill="rgba(0,0,0,0.04)" stroke="rgba(0,0,0,0.15)" />
            <text x={x + 60} y="44" textAnchor="middle" fill="#141614" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="500">{s}</text>
            <line x1={x + 60} y1="56" x2={x + 60} y2="80" stroke="rgba(45,140,255,0.3)" strokeWidth="1" strokeDasharray="3 3" />
          </g>
        )
      })}

      {/* MindMedix layer */}
      <rect x="40" y="80" width="640" height="56" rx="10" fill="rgba(45,140,255,0.06)" stroke="rgba(45,140,255,0.4)" strokeWidth="1.2" />
      <text x="360" y="100" textAnchor="middle" fill="#141614" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">{layerLabel}</text>
      <text x="360" y="118" textAnchor="middle" fill="rgba(47,47,47,0.6)" fontSize="9" fontFamily="IBM Plex Mono, monospace">
        {capLabels.join('  ·  ')}
      </text>

      {/* workflow row */}
      <text x="360" y="156" textAnchor="middle" fill="rgba(47,47,47,0.5)" fontSize="9" fontFamily="IBM Plex Mono, monospace" letterSpacing="2">
        {locale === 'it' ? 'FLUSSI OPERATIVI' : 'OPERATIONAL WORKFLOWS'}
      </text>
      {workflows.map((w, i) => {
        const x = 160 + i * 160
        return (
          <g key={w}>
            <line x1={x + 60} y1="136" x2={x + 60} y2="160" stroke="rgba(47,158,110,0.35)" strokeWidth="1" strokeDasharray="3 3" />
            <rect x={x} y="160" width="120" height="32" rx="6" fill="rgba(47,158,110,0.08)" stroke="rgba(47,158,110,0.35)" />
            <text x={x + 60} y="180" textAnchor="middle" fill="#141614" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="500">{w}</text>
          </g>
        )
      })}
    </svg>
  )
}

export default function PlatformCapabilities() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.platform

  return (
    <section className="bg-paper py-24 md:py-32" aria-labelledby="platform-title">
      <Container>
        <SectionHeader eyebrow={c.label} title={c.title} lead={c.subtitle} tone="light" />

        {/* Intelligence layer diagram */}
        <Reveal delay={80}>
          <div className="mt-16 rounded-card border border-line-light bg-paper-warm p-6 md:p-10">
            <IntelligenceLayerDiagram locale={locale} />
            <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/60">
              {locale === 'it'
                ? 'MindMedix opera come livello di intelligenza a fianco dei sistemi esistenti — non li sostituisce'
                : 'MindMedix operates as an intelligence layer alongside existing systems — it does not replace them'}
            </p>
          </div>
        </Reveal>

        {/* Capabilities — 2x2 with distinct visuals, not identical cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {c.capabilities.map((cap, i) => (
            <Reveal key={cap.id} delay={i * 90}>
              <article className="group rounded-card border border-line-light bg-paper-warm p-8 transition duration-slow ease-out hover:border-line-stronger">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-red-700">{cap.index}</span>
                  <div className="h-1 w-12 rounded-full bg-ink/10 group-hover:bg-accent/40 transition duration-slow" />
                </div>
                <div className="mt-6 rounded-control border border-line-light bg-paper p-4">
                  {CAP_VISUALS[i]?.()}
                </div>
                <h3 className="mt-6 font-sans text-2xl font-light tracking-tight text-ink md:text-3xl">{cap.name}</h3>
                <p className="mt-4 text-base leading-relaxed text-ink-soft/80">{cap.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
