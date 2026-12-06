'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

// Editorial visual panels. Each is a self-contained SVG composition.
// No fabricated data, logos, or statistics — purely illustrative diagrams.

const PANELS = [
  // 01 — Reactive scheduling: a timeline where the crisis lands before the response
  (locale: string) => (
    <svg viewBox="0 0 280 160" className="h-36 w-full" aria-hidden="true">
      <defs>
        <linearGradient id="reactiveFade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(229,72,77,0)" />
          <stop offset="100%" stopColor="rgba(229,72,77,0.35)" />
        </linearGradient>
      </defs>
      <line x1="24" y1="110" x2="256" y2="110" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      {[0,1,2,3,4].map((i) => (
        <g key={i}>
          <line x1={40 + i*52} y1="106" x2={40 + i*52} y2="114" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <text x={40 + i*52} y="128" textAnchor="middle" fill="rgba(154,160,154,0.7)" fontSize="8" fontFamily="IBM Plex Mono, monospace">W{i+1}</text>
        </g>
      ))}
      <path d="M40 96 Q 90 92, 120 78 T 180 48 T 256 30" fill="none" stroke="rgba(232,163,61,0.7)" strokeWidth="1.6" />
      <rect x="172" y="26" width="16" height="84" rx="2" fill="rgba(229,72,77,0.18)" stroke="rgba(229,72,77,0.6)" strokeWidth="1" />
      <text x="180" y="20" textAnchor="middle" fill="#e5484d" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="500">CRISIS</text>
      <path d="M196 70 L 232 70" stroke="rgba(154,160,154,0.6)" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M228 66 L 232 70 L 228 74" fill="none" stroke="rgba(154,160,154,0.6)" strokeWidth="1" />
      <text x="214" y="64" textAnchor="middle" fill="rgba(154,160,154,0.7)" fontSize="7" fontFamily="IBM Plex Mono, monospace">response</text>
      <circle cx="100" cy="88" r="4" fill="rgba(45,140,255,0.6)" stroke="#5cadff" strokeWidth="1" />
      <text x="100" y="78" textAnchor="middle" fill="#5cadff" fontSize="7" fontFamily="IBM Plex Mono, monospace">decision</text>
      <text x="140" y="150" textAnchor="middle" fill="rgba(154,160,154,0.6)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        {locale === 'it' ? 'reattivo' : 'reactive'}
      </text>
    </svg>
  ),
  // 02 — Fragmented data: four systems with broken links
  (locale: string) => (
    <svg viewBox="0 0 280 160" className="h-36 w-full" aria-hidden="true">
      <g>
        {[
          { x: 24, y: 24, label: 'HR' },
          { x: 160, y: 24, label: 'Rostering' },
          { x: 24, y: 100, label: 'Attendance' },
          { x: 160, y: 100, label: 'Finance' },
        ].map((s) => (
          <g key={s.label}>
            <rect x={s.x} y={s.y} width="96" height="36" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <text x={s.x + 48} y={s.y + 22} textAnchor="middle" fill="rgba(242,242,242,0.85)" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="500">{s.label}</text>
          </g>
        ))}
      </g>
      <g stroke="rgba(232,163,61,0.5)" strokeWidth="1" strokeDasharray="3 3">
        <path d="M120 42 L 160 42" />
        <path d="M72 60 L 72 100" />
        <path d="M160 60 L 208 100" />
        <path d="M120 118 L 160 118" />
      </g>
      <g>
        <circle cx="140" cy="42" r="8" fill="rgba(229,72,77,0.15)" stroke="rgba(229,72,77,0.5)" strokeWidth="1" />
        <path d="M136 38 L 144 46 M 144 38 L 136 46" stroke="#e5484d" strokeWidth="1.2" />
      </g>
      <text x="140" y="150" textAnchor="middle" fill="rgba(154,160,154,0.6)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        {locale === 'it' ? 'frammentato' : 'fragmented'}
      </text>
    </svg>
  ),
  // 03 — Capacity without coordination: demand vs supply with a gap
  (locale: string) => (
    <svg viewBox="0 0 280 160" className="h-36 w-full" aria-hidden="true">
      <defs>
        <linearGradient id="demandGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(229,72,77,0.4)" />
          <stop offset="100%" stopColor="rgba(229,72,77,0.05)" />
        </linearGradient>
      </defs>
      <line x1="24" y1="130" x2="256" y2="130" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      {[0,1,2,3,4,5].map((i) => {
        const h = 30 + (i % 3) * 12
        return <rect key={i} x={34 + i*38} y={130 - h} width="22" height={h} rx="2" fill="rgba(47,158,110,0.3)" stroke="rgba(47,158,110,0.5)" strokeWidth="1" />
      })}
      <path d="M34 60 L 72 52 L 110 44 L 148 38 L 186 30 L 224 24 L 256 20" fill="none" stroke="rgba(229,72,77,0.8)" strokeWidth="1.6" />
      <path d="M34 60 L 72 52 L 110 44 L 148 38 L 186 30 L 224 24 L 256 20 L 256 130 L 34 130 Z" fill="url(#demandGrad)" opacity="0.35" />
      <g>
        <line x1="232" y1="24" x2="232" y2="90" stroke="rgba(229,72,77,0.6)" strokeWidth="1" strokeDasharray="2 2" />
        <text x="248" y="60" fill="#e5484d" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="500">GAP</text>
      </g>
      <text x="60" y="148" fill="rgba(47,158,110,0.8)" fontSize="7" fontFamily="IBM Plex Mono, monospace">supply</text>
      <text x="200" y="18" fill="rgba(229,72,77,0.8)" fontSize="7" fontFamily="IBM Plex Mono, monospace">demand</text>
      <text x="140" y="158" textAnchor="middle" fill="rgba(154,160,154,0.6)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        {locale === 'it' ? 'gap di capacità' : 'capacity gap'}
      </text>
    </svg>
  ),
  // 04 — Resilience without measurement: monitoring with empty metric slots
  (locale: string) => (
    <svg viewBox="0 0 280 160" className="h-36 w-full" aria-hidden="true">
      <rect x="20" y="18" width="240" height="110" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
      {[
        { x: 32, y: 30, w: 68, h: 40 },
        { x: 110, y: 30, w: 68, h: 40 },
        { x: 188, y: 30, w: 60, h: 40 },
        { x: 32, y: 78, w: 108, h: 38 },
        { x: 150, y: 78, w: 98, h: 38 },
      ].map((t, i) => (
        <g key={i}>
          <rect x={t.x} y={t.y} width={t.w} height={t.h} rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <line x1={t.x + 8} y1={t.y + 12} x2={t.x + t.w - 8} y2={t.y + 12} stroke="rgba(154,160,154,0.25)" strokeWidth="1" strokeDasharray="2 3" />
          <text x={t.x + t.w/2} y={t.y + t.h/2 + 6} textAnchor="middle" fill="rgba(154,160,154,0.35)" fontSize="14" fontFamily="IBM Plex Mono, monospace">?</text>
        </g>
      ))}
      <g>
        <circle cx="40" cy="142" r="3" fill="rgba(47,158,110,0.5)" />
        <circle cx="56" cy="142" r="3" fill="rgba(232,163,61,0.5)" />
        <circle cx="72" cy="142" r="3" fill="rgba(229,72,77,0.5)" />
      </g>
      <text x="90" y="146" fill="rgba(154,160,154,0.6)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        {locale === 'it' ? 'non misurato' : 'unmeasured'}
      </text>
      <text x="140" y="158" textAnchor="middle" fill="rgba(154,160,154,0.6)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        {locale === 'it' ? 'resilienza non misurata' : 'unmeasured resilience'}
      </text>
    </svg>
  ),
]

export default function InstitutionalProblem() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.problem

  const trustMarkers = locale === 'it'
    ? [
        { label: 'Contesto sanitario europeo', note: 'Progettato per i sistemi ospedalieri europei' },
        { label: 'Privacy by design', note: 'Ambito dati operativi concordato, rivisto prima della valutazione' },
        { label: 'Human-in-the-loop', note: 'L’AI segnala, il direttore decide' },
        { label: 'Ambito operativo', note: 'Nessuna decisione clinica automatizzata' },
      ]
    : [
        { label: 'European healthcare context', note: 'Designed for European hospital systems' },
        { label: 'Privacy by design', note: 'Agreed operational data scope, reviewed before evaluation' },
        { label: 'Human-in-the-loop', note: 'AI flags, the director decides' },
        { label: 'Operational scope', note: 'No automated clinical decisions' },
      ]

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="problem-title">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <div className="flex flex-col justify-between gap-12">
            <SectionHeader eyebrow={c.label} title={c.title} lead={c.copy} />
            {/* Institutional trust block filling the vertical space below the intro */}
            <Reveal delay={200}>
              <div className="rounded-card border border-line bg-void-surface p-6 md:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-faint">
                  {locale === 'it' ? 'Fondamenta istituzionali' : 'Institutional foundations'}
                </p>
                <ul className="mt-5 space-y-4">
                  {trustMarkers.map((m) => (
                    <li key={m.label} className="flex items-start gap-3">
                      <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-stable" />
                      <div>
                        <p className="text-sm font-medium text-text">{m.label}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-text-muted">{m.note}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {c.points.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div className="group rounded-card border border-line bg-void-surface p-6 transition duration-slow ease-out hover:border-line-stronger">
                  <div className="rounded-control border border-line bg-void p-4">
                    {PANELS[i]?.(locale)}
                  </div>
                  <p className="mt-5 font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">0{i + 1}</p>
                  <h3 className="mt-3 font-sans text-xl font-light tracking-tight text-text">{p.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-text-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
