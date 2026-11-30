'use client'

import type { Label, Locale, Point } from '@/content/platform/demo-data'

const chartStyles = `
  .mm-chart-line { stroke-dasharray: 1000; stroke-dashoffset: 1000; animation: mm-draw 0.9s cubic-bezier(0.16,1,0.3,1) forwards; }
  @keyframes mm-draw { to { stroke-dashoffset: 0; } }
  @media (prefers-reduced-motion: reduce) {
    .mm-chart-line { animation: none; stroke-dashoffset: 0; }
  }
`

export function Sparkline({
  values,
  activeIndex,
  onSelect,
  ariaLabel,
}: {
  values: number[]
  activeIndex: number | null
  onSelect: (index: number) => void
  ariaLabel: string
}) {
  const w = 180
  const h = 48
  const min = Math.min(...values) - 4
  const max = Math.max(...values) + 4
  const x = (i: number) => 4 + (i * (w - 8)) / Math.max(1, values.length - 1)
  const y = (v: number) => h - 4 - ((v - min) / Math.max(1, max - min)) * (h - 8)
  const points = values.map((v, i) => `${x(i)},${y(v)}`).join(' ')

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-12 w-full" role="img" aria-label={ariaLabel}>
      <style dangerouslySetInnerHTML={{ __html: chartStyles }} />
      <polyline points={points} fill="none" className="mm-chart-line" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      {values.map((v, i) => (
        <circle
          key={i}
          cx={x(i)}
          cy={y(v)}
          r={activeIndex === i ? 3.4 : 2}
          fill="currentColor"
          tabIndex={0}
          role="button"
          aria-label={`${ariaLabel} ${i + 1}`}
          onMouseEnter={() => onSelect(i)}
          onFocus={() => onSelect(i)}
          onClick={() => onSelect(i)}
          className="cursor-pointer outline-none"
        />
      ))}
    </svg>
  )
}

export function AreaChart({
  points,
  activeIndex,
  onSelect,
  labels,
}: {
  points: Point[]
  activeIndex: number | null
  onSelect: (index: number) => void
  labels: { demand: string; capacity: string; reference: string; planning: string }
}) {
  const w = 620
  const h = 220
  const min = 20
  const max = 100
  const x = (i: number) => 36 + (i * (w - 52)) / Math.max(1, points.length - 1)
  const y = (v: number) => h - 28 - ((v - min) / (max - min)) * (h - 48)
  const line = (key: 'demand' | 'capacity') => points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(p[key])}`).join(' ')
  const area = `M ${x(0)} ${h - 28} ` + points.map((p, i) => `L ${x(i)} ${y(p.capacity)}`).join(' ') + ` L ${x(points.length - 1)} ${h - 28} Z`

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full" role="img" aria-label={`${labels.demand} / ${labels.capacity}`}>
      <style dangerouslySetInnerHTML={{ __html: chartStyles }} />
      <defs>
        <linearGradient id="mmWorkspaceArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5cadff" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#5cadff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[40, 60, 80].map((v) => (
        <line key={v} x1="36" x2={w - 16} y1={y(v)} y2={y(v)} stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
      ))}
      <path d={area} fill="url(#mmWorkspaceArea)" />
      <path d={line('capacity')} fill="none" className="mm-chart-line" stroke="#5cadff" strokeWidth="2" />
      <path d={line('demand')} fill="none" className="mm-chart-line" stroke="#e8a33d" strokeWidth="2" strokeDasharray="5 4" />
      {points.map((p, i) => (
        <g
          key={p.day}
          tabIndex={0}
          role="button"
          aria-label={`${p.day} · ${labels.capacity} ${p.capacity} · ${labels.demand} ${p.demand}`}
          onMouseEnter={() => onSelect(i)}
          onFocus={() => onSelect(i)}
          onClick={() => onSelect(i)}
          className="cursor-pointer outline-none"
        >
          <rect x={x(i) - 12} y="16" width="24" height={h - 44} fill="transparent" />
          <circle cx={x(i)} cy={y(p.capacity)} r={activeIndex === i ? 4 : 2.4} fill="#5cadff" />
          <circle cx={x(i)} cy={y(p.demand)} r={activeIndex === i ? 4 : 2.4} fill="#e8a33d" />
          {activeIndex === i ? <line x1={x(i)} x2={x(i)} y1="24" y2={h - 28} stroke="rgba(255,255,255,0.3)" /> : null}
        </g>
      ))}
      <text x="36" y={h - 8} fill="rgba(154,164,155,0.9)" fontSize="9" fontFamily="IBM Plex Mono, monospace">{labels.reference}</text>
      <text x={w - 16} y={h - 8} textAnchor="end" fill="rgba(154,164,155,0.9)" fontSize="9" fontFamily="IBM Plex Mono, monospace">{labels.planning}</text>
    </svg>
  )
}

export function Bars({
  items,
  activeIndex,
  onSelect,
  ariaLabel,
}: {
  items: { label: string; value: number; note?: string }[]
  activeIndex: number | null
  onSelect: (index: number) => void
  ariaLabel: string
}) {
  return (
    <div className="space-y-2" role="group" aria-label={ariaLabel}>
      {items.map((item, i) => (
        <button
          key={item.label}
          type="button"
          aria-pressed={activeIndex === i}
          onClick={() => onSelect(i)}
          onMouseEnter={() => onSelect(i)}
          onFocus={() => onSelect(i)}
          className={`block w-full rounded-control border px-3 py-2 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 ${
            activeIndex === i ? 'border-accent-500 bg-accent-500/10' : 'border-white/10 bg-[#252e25]'
          }`}
        >
          <span className="flex items-center justify-between gap-3">
            <span className="text-xs text-[#dfe5df]">{item.label}</span>
            <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#9aa49b]">{item.note ?? ''}</span>
          </span>
          <span className="mt-2 block h-1.5 rounded-full bg-white/10">
            <span
              className="block h-1.5 rounded-full bg-accent-500 transition-all duration-500 ease-out"
              style={{ width: `${Math.max(4, Math.min(100, item.value))}%` }}
            />
          </span>
        </button>
      ))}
    </div>
  )
}

export function Heatmap({
  rows,
  selectedWard,
  onSelectWard,
  selectedCell,
  onSelectCell,
  shifts,
  stateLabels,
  locale,
}: {
  rows: { ward: Label; cells: number[] }[]
  selectedWard: number
  onSelectWard: (index: number) => void
  selectedCell: { ward: number; shift: number } | null
  onSelectCell: (ward: number, shift: number) => void
  shifts: Label[]
  stateLabels: string[]
  locale: Locale
}) {
  const colors = ['rgba(47,158,110,0.55)', 'rgba(232,163,61,0.55)', 'rgba(232,163,61,0.8)', 'rgba(229,72,77,0.7)']

  return (
    <div className="space-y-2" role="group" aria-label="Ward shift heatmap">
      <div className="grid grid-cols-[minmax(116px,1.3fr)_repeat(3,minmax(32px,1fr))] gap-1.5">
        <span />
        {shifts.map((s) => <span key={s[locale]} className="text-center font-mono text-[9px] uppercase tracking-[0.1em] text-[#9aa49b]">{s[locale]}</span>)}
      </div>
      {rows.map((row, w) => (
        <div key={row.ward[locale]} className="grid grid-cols-[minmax(116px,1.3fr)_repeat(3,minmax(32px,1fr))] items-center gap-1.5">
          <button
            type="button"
            aria-pressed={selectedWard === w}
            onClick={() => onSelectWard(w)}
            title={row.ward[locale]}
            className={`whitespace-normal rounded-control px-2 py-1.5 text-left text-[11px] leading-tight transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400 ${
              selectedWard === w ? 'bg-accent-500/20 text-[#dfe5df]' : 'text-[#9aa49b] hover:text-[#dfe5df]'
            }`}
          >
            {row.ward[locale]}
          </button>
          {row.cells.map((state, s) => (
            <button
              key={s}
              type="button"
              aria-label={`${row.ward[locale]} ${shifts[s][locale]}: ${stateLabels[state]}`}
              aria-pressed={selectedCell?.ward === w && selectedCell?.shift === s}
              onMouseEnter={() => onSelectCell(w, s)}
              onFocus={() => onSelectCell(w, s)}
              onClick={() => { onSelectWard(w); onSelectCell(w, s) }}
              className={`aspect-square rounded-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400 ${
                selectedCell?.ward === w && selectedCell?.shift === s ? 'ring-2 ring-white/60' : ''
              }`}
              style={{ background: colors[state] }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
