'use client'

import { useLanguage } from '@/context/LanguageContext'

// Illustrative product preview. All data shown is synthetic demonstration data.
// It must never be described as deployed functionality or real customer results.

const WARDS = [
  { name: 'A&E', level: 'stable', fill: 0.92 },
  { name: 'ICU', level: 'risk', fill: 1.18 },
  { name: 'Ward 3', level: 'stable', fill: 0.88 },
  { name: 'Ward 7', level: 'crisis', fill: 1.42 },
  { name: 'Maternity', level: 'risk', fill: 1.12 },
  { name: 'Surg. Day', level: 'stable', fill: 0.78 },
]

const LEVEL_COLOR = {
  stable: '#2f9e6e',
  risk: '#e8a33d',
  crisis: '#e5484d',
}

const CAPACITY = [
  { d: 'Mon', v: 0.86 },
  { d: 'Tue', v: 0.91 },
  { d: 'Wed', v: 0.97 },
  { d: 'Thu', v: 1.05 },
  { d: 'Fri', v: 1.14 },
  { d: 'Sat', v: 1.22 },
  { d: 'Sun', v: 1.08 },
]

const SCENARIOS = [
  {
    label: 'Baseline',
    labelIt: 'Scenario base',
    coverage: 'Capacity pressure',
    coverageIt: 'Pressione sulla capacità',
    overtime: 'Higher dependence',
    overtimeIt: 'Maggiore dipendenza',
    agency: 'Greater reliance',
    agencyIt: 'Maggiore ricorso',
  },
  {
    label: 'Alternative',
    labelIt: 'Scenario alternativo',
    coverage: 'More stable coverage',
    coverageIt: 'Copertura più stabile',
    overtime: 'Lower projected dependence',
    overtimeIt: 'Minore dipendenza prevista',
    agency: 'Reduced projected reliance',
    agencyIt: 'Minore ricorso previsto',
  },
]

export default function WorkforceDashboard({ compact = false, active = 0 }: { compact?: boolean; active?: number }) {
  const { locale } = useLanguage()
  const previewLabel = locale === 'it' ? 'Anteprima illustrativa del prodotto' : 'Illustrative product preview'

  // Compact mode: show only ward forecast + capacity trend in a denser layout
  if (compact) {
    return (
      <div
        className="relative rounded-card border border-line bg-void-surface p-4 md:p-5 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.6)]"
        role="img"
        aria-label={previewLabel}
      >
        <div className="flex items-center justify-between border-b border-line pb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
            MindMedix · Workforce Intelligence
          </span>
          <span className="rounded-pill border border-line-strong bg-void px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-text-muted">
            {previewLabel}
          </span>
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <div className="rounded-control border border-line bg-void p-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-text-faint">
              {locale === 'it' ? 'Previsione per reparto' : 'Ward forecast'}
            </p>
            <div className="mt-2 space-y-2">
              {WARDS.map((w) => (
                <div key={w.name} className="grid grid-cols-[70px_1fr_36px] items-center gap-2">
                  <span className="text-[10px] text-text-muted">{w.name}</span>
                  <div className="relative h-1.5 rounded-full bg-white/[0.06]">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full"
                      style={{
                        width: `${Math.min(w.fill, 1.6) * 62.5}%`,
                        background: LEVEL_COLOR[w.level as keyof typeof LEVEL_COLOR],
                      }}
                    />
                  </div>
                  <span
                    className="font-mono text-[9px] uppercase tracking-[0.1em]"
                    style={{ color: LEVEL_COLOR[w.level as keyof typeof LEVEL_COLOR] }}
                  >
                    {w.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-control border border-line bg-void p-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-text-faint">
              {locale === 'it' ? 'Trend capacità (7g)' : 'Capacity trend (7d)'}
            </p>
            <svg viewBox="0 0 200 70" className="mt-2 h-16 w-full" aria-hidden="true">
              <defs>
                <linearGradient id="capGradCompact" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5cadff" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#5cadff" stopOpacity="0" />
                </linearGradient>
              </defs>
              {(() => {
                const area = `M10,60 ` + CAPACITY.map((c, i) => `L${10 + i * 28},${60 - (c.v - 0.7) * 60}`).join(' ') + ` L${10 + (CAPACITY.length - 1) * 28},60 Z`
                const pts = CAPACITY.map((c, i) => `${10 + i * 28},${60 - (c.v - 0.7) * 60}`).join(' ')
                return (
                  <>
                    <path d={area} fill="url(#capGradCompact)" />
                    <polyline points={pts} fill="none" stroke="#5cadff" strokeWidth="1.4" />
                  </>
                )
              })()}
            </svg>
          </div>
        </div>
        <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-text-faint">
          {locale === 'it' ? 'Dati illustrativi' : 'Illustrative data'}
        </p>
      </div>
    )
  }

  // Full mode (used in Product Experience section)
  return (
    <div
      className="relative rounded-card border border-line bg-void-surface p-4 md:p-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.6)]"
      role="img"
      aria-label={previewLabel}
    >
      {/* window chrome */}
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-signal-critical/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-signal-warning/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-signal-stable/70" />
          <span className="ml-3 font-mono text-[11px] uppercase tracking-[0.14em] text-text-faint">
            MindMedix · Workforce Intelligence
          </span>
        </div>
        <span className="rounded-pill border border-line-strong bg-void px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
          {previewLabel}
        </span>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[1.3fr_1fr]">
        {/* Ward forecast */}
        <div className={`rounded-card border bg-void p-4 transition-all duration-500 ${active === 0 ? 'border-accent bg-accent/[0.04] shadow-[0_0_12px_-2px_rgba(45,140,255,0.35)] scale-[1.01]' : 'border-line opacity-70'}`}>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
            {locale === 'it' ? 'Previsione carenza per reparto' : 'Ward-level staffing forecast'}
          </p>
          <div className="mt-4 space-y-3">
            {WARDS.map((w) => (
              <div key={w.name} className="grid grid-cols-[84px_1fr_44px] items-center gap-3">
                <span className="text-xs text-text-muted">{w.name}</span>
                <div className="relative h-2 rounded-full bg-white/[0.06]">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{
                      width: `${Math.min(w.fill, 1.6) * 62.5}%`,
                      background: LEVEL_COLOR[w.level as keyof typeof LEVEL_COLOR],
                    }}
                  />
                  <div className="absolute inset-y-0 left-[62.5%] w-px bg-white/20" />
                </div>
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.12em]"
                  style={{ color: LEVEL_COLOR[w.level as keyof typeof LEVEL_COLOR] }}
                >
                  {w.level}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.12em] text-text-faint">
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-signal-stable" />{locale === 'it' ? 'Stabile' : 'Stable'}</span>
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-signal-warning" />{locale === 'it' ? 'A rischio' : 'At risk'}</span>
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-signal-critical" />{locale === 'it' ? 'Crisi' : 'Crisis'}</span>
          </div>
        </div>

        {/* Capacity trend */}
        <div className={`rounded-card border bg-void p-4 transition-all duration-500 ${active === 0 ? 'border-accent bg-accent/[0.04] shadow-[0_0_12px_-2px_rgba(45,140,255,0.35)] scale-[1.01]' : 'border-line opacity-70'}`}>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
            {locale === 'it' ? 'Trend capacità (7 giorni)' : 'Capacity trend (7 days)'}
          </p>
          <svg viewBox="0 0 200 90" className="mt-3 h-24 w-full" aria-hidden="true">
            <defs>
              <linearGradient id="capGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5cadff" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#5cadff" stopOpacity="0" />
              </linearGradient>
            </defs>
            {(() => {
              const pts = CAPACITY.map((c, i) => {
                const x = 10 + i * 28
                const y = 80 - (c.v - 0.7) * 90
                return `${x},${y}`
              }).join(' ')
              const area = `M10,80 ` + CAPACITY.map((c, i) => `L${10 + i * 28},${80 - (c.v - 0.7) * 90}`).join(' ') + ` L${10 + (CAPACITY.length - 1) * 28},80 Z`
              return (
                <>
                  <path d={area} fill="url(#capGrad)" />
                  <polyline points={pts} fill="none" stroke="#5cadff" strokeWidth="1.6" />
                  {CAPACITY.map((c, i) => (
                    <circle key={c.d} cx={10 + i * 28} cy={80 - (c.v - 0.7) * 90} r="2.2" fill="#5cadff" />
                  ))}
                </>
              )
            })()}
            <line x1="10" y1="45" x2="190" y2="45" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
          </svg>
          <div className="mt-1 grid grid-cols-7 gap-1 font-mono text-[9px] uppercase tracking-[0.1em] text-text-faint">
            {CAPACITY.map((c) => (
              <span key={c.d} className="text-center">{c.d}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {/* Shift calendar */}
        <div className={`rounded-card border bg-void p-4 transition-all duration-500 ${active === 2 ? 'border-accent bg-accent/[0.04] shadow-[0_0_12px_-2px_rgba(45,140,255,0.35)] scale-[1.01]' : 'border-line opacity-70'}`}>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
            {locale === 'it' ? 'Calendario turni' : 'Shift calendar'}
          </p>
          <div className="mt-3 grid grid-cols-7 gap-1">
            {Array.from({ length: 28 }).map((_, i) => {
              const r = (i * 7 + 3) % 11
              const color = r > 8 ? '#e5484d' : r > 6 ? '#e8a33d' : '#2f9e6e'
              return <span key={i} className="aspect-square rounded-sm" style={{ background: color, opacity: 0.55 + (i % 3) * 0.1 }} />
            })}
          </div>
        </div>

        {/* Scenario comparison */}
        <div className={`rounded-card border bg-void p-4 transition-all duration-500 ${active === 1 ? 'border-accent bg-accent/[0.04] shadow-[0_0_12px_-2px_rgba(45,140,255,0.35)] scale-[1.01]' : 'border-line opacity-70'}`}>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
            {locale === 'it' ? 'Confronto scenari' : 'Scenario comparison'}
          </p>
          <div className="mt-3 space-y-2">
            {SCENARIOS.map((s) => (
              <div key={s.label} className="rounded-control border border-line bg-void-surface p-2.5">
                <p className="text-xs font-medium text-text">{locale === 'it' ? s.labelIt : s.label}</p>
                <dl className="mt-2 space-y-1 font-mono text-[10px] uppercase tracking-[0.1em] text-text-faint">
                  <div className="flex justify-between gap-2"><dt>{locale === 'it' ? 'Copertura' : 'Coverage'}</dt><dd className="text-right text-text-muted normal-case tracking-normal">{locale === 'it' ? s.coverageIt : s.coverage}</dd></div>
                  <div className="flex justify-between gap-2"><dt>{locale === 'it' ? 'Straordinari' : 'Overtime'}</dt><dd className="text-right text-text-muted normal-case tracking-normal">{locale === 'it' ? s.overtimeIt : s.overtime}</dd></div>
                  <div className="flex justify-between gap-2"><dt>{locale === 'it' ? 'Staffing esterno' : 'External staffing'}</dt><dd className="text-right text-text-muted normal-case tracking-normal">{locale === 'it' ? s.agencyIt : s.agency}</dd></div>
                </dl>
              </div>
            ))}
          </div>
        </div>

        {/* Operational overview */}
        <div className={`rounded-card border bg-void p-4 transition-all duration-500 ${active === 3 ? 'border-accent bg-accent/[0.04] shadow-[0_0_12px_-2px_rgba(45,140,255,0.35)] scale-[1.01]' : 'border-line opacity-70'}`}>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
            {locale === 'it' ? 'Panoramica operativa' : 'Operational overview'}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {[
              { k: locale === 'it' ? 'Ambito reparti' : 'Ward scope', v: locale === 'it' ? 'Reparti prioritari' : 'Priority wards' },
              { k: locale === 'it' ? 'Segnali di carenza' : 'Gap signals', v: locale === 'it' ? 'Da rivedere' : 'Under review' },
              { k: locale === 'it' ? 'Capacità disponibile' : 'Available capacity', v: locale === 'it' ? 'Sotto pressione' : 'Constrained' },
              { k: locale === 'it' ? 'Revisione' : 'Review', v: locale === 'it' ? 'Guidata dall’uomo' : 'Human-led' },
            ].map((k) => (
              <div key={k.k} className="rounded-control border border-line bg-void-surface p-2.5">
                <p className="font-mono text-[10px] text-text-faint">{k.k}</p>
                <p className="mt-1 font-sans text-sm font-light tracking-tight text-text">{k.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
        {locale === 'it'
          ? 'Dati illustrativi — non rappresentano funzionalità distribuite o risultati di clienti.'
          : 'Illustrative data — not deployed functionality or customer results.'}
      </p>
    </div>
  )
}
