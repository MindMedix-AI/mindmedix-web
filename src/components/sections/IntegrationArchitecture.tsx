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
        { name: 'Risorse umane', sub: 'anagrafica, contratti' },
        { name: 'Pianificazione turni', sub: 'roster, turni' },
        { name: 'Presenze', sub: 'assenze, straordinari' },
        { name: 'Finanza', sub: 'costi, budget' },
      ]
    : [
        { name: 'Human resources', sub: 'staff records, contracts' },
        { name: 'Rostering', sub: 'shifts, schedules' },
        { name: 'Attendance', sub: 'absences, overtime' },
        { name: 'Finance', sub: 'costs, budgets' },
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
  const layerSub = locale === 'it' ? 'predittivo · pianificazione · coordinamento · misurazione' : 'predictive · planning · coordination · measurement'

  const trustPoints = locale === 'it'
    ? [
        { title: 'Nessuna integrazione IT complessa', note: 'Export CSV settimanale dal sistema HR esistente. Zero API, zero installazioni nella fase pilot.' },
        { title: 'Dati anonimizzati', note: 'Solo metadati operativi. Nessun dato clinico. Nessun accesso a cartelle paziente.' },
        { title: 'Accanto ai sistemi esistenti', note: 'MindMedix opera come livello di intelligenza sopra i vostri sistemi HR, rostering e gestione della forza lavoro.' },
      ]
    : [
        { title: 'No complex IT integration', note: 'Weekly CSV export from your existing HR system. Zero APIs, zero installations in the pilot phase.' },
        { title: 'Anonymised data only', note: 'Operational metadata only. No clinical data. No access to patient records.' },
        { title: 'Alongside existing systems', note: 'MindMedix operates as an intelligence layer on top of your existing HR, rostering and workforce management systems.' },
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
                {locale === 'it' ? 'CSV · settimanale' : 'CSV · weekly'}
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

        {/* Trust points */}
        <Reveal delay={120}>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {trustPoints.map((tp, i) => (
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
