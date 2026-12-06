'use client'

import { Fragment, useId, useRef, useState, type KeyboardEvent } from 'react'

export type ArchitectureLayer = {
  id: string
  label: string
  role: string
  items: string[]
  detail: string
  boundary: string
}

function FlowArrow({
  active,
  orientation = 'right',
  className = '',
}: {
  active: boolean
  orientation?: 'right' | 'down'
  className?: string
}) {
  const down = orientation === 'down'
  return (
    <span
      aria-hidden="true"
      className={`shrink-0 items-center justify-center ${down ? 'h-6 w-full lg:w-6' : 'h-6 w-6 lg:w-7'} ${className}`}
    >
      <svg
        viewBox={down ? '0 0 12 32' : '0 0 32 12'}
        className={`${down ? 'h-5 w-3' : 'w-full'} transition-colors duration-300 ${active ? 'text-accent-500' : 'text-white/30'}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d={down ? 'M6 1v27M2 24l4 4 4-4' : 'M1 6h27M24 2l4 4-4 4'} />
      </svg>
    </span>
  )
}

export default function ArchitectureExplorer({
  layers,
  label,
  selectLabel,
  conceptualLabel,
  hospitalLabel,
  mindmedixLabel,
  detailLabel,
  boundaryLabel,
  footNote,
}: {
  layers: ArchitectureLayer[]
  label: string
  selectLabel: string
  conceptualLabel: string
  hospitalLabel: string
  mindmedixLabel: string
  detailLabel: string
  boundaryLabel: string
  footNote: string
}) {
  const [active, setActive] = useState(0)
  const [preview, setPreview] = useState<number | null>(null)
  const baseId = useId()
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const display = preview ?? active
  const columns = 3
  const rows: number[][] = []
  for (let start = 0; start < layers.length; start += columns) {
    rows.push(layers.slice(start, start + columns).map((_, offset) => start + offset))
  }

  const select = (index: number) => {
    setActive(index)
    setPreview(null)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next = active
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (active + 1) % layers.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (active - 1 + layers.length) % layers.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = layers.length - 1
    else return
    event.preventDefault()
    select(next)
    requestAnimationFrame(() => refs.current[next]?.focus())
  }

  const detailId = `${baseId}-detail`
  const hintId = `${baseId}-hint`
  const layer = layers[display]

  const zoneTone = (index: number) => {
    if (index >= 3 && index <= 4) {
      return display === index ? 'border-accent-500 bg-[#131b22]' : 'border-accent-500/40 bg-[#131b22]'
    }
    if (display === index && index <= 2) return 'border-accent-500 bg-[#1a2a36]'
    if (display === index) return 'border-accent-500 bg-[#1b221b]'
    return 'border-white/15 bg-[#1b221b]'
  }

  return (
    <div className="overflow-hidden rounded-card border border-white/15 bg-[#121712] p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9aa49b]">{label}</p>
        <div className="flex flex-wrap items-center gap-4 font-mono text-[9px] uppercase tracking-[0.1em] text-[#9aa49b]">
          <span className="flex items-center gap-1.5"><span className="h-px w-4 bg-white/45" />{hospitalLabel}</span>
          <span className="flex items-center gap-1.5"><span className="h-px w-4 bg-accent-500" />{mindmedixLabel}</span>
        </div>
      </div>

      <p id={hintId} className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-[#9aa49b]">
        {selectLabel}
      </p>

      <div
        role="group"
        aria-label={label}
        aria-describedby={hintId}
        onKeyDown={handleKeyDown}
        className="mt-4 flex flex-col gap-2 lg:gap-3"
      >
        {rows.map((row, rowIndex) => (
          <Fragment key={`row-${rowIndex}`}>
            {rowIndex > 0 ? (
              <FlowArrow active={display >= row[0] - 1} orientation="down" className="mx-auto hidden lg:flex" />
            ) : null}
            <div className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-2">
              {row.map((i, columnIndex) => (
                <Fragment key={layers[i].id}>
                  <button
                    ref={(node) => { refs.current[i] = node }}
                    type="button"
                    aria-pressed={active === i}
                    aria-controls={detailId}
                    aria-label={`${layers[i].label}. ${layers[i].role}`}
                    onFocus={() => setActive(i)}
                    onMouseEnter={() => setPreview(i)}
                    onMouseLeave={() => setPreview(null)}
                    onClick={() => select(i)}
                    className={`flex min-w-0 flex-1 flex-col rounded-control border p-4 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 md:p-5 ${zoneTone(i)}`}
                  >
                    <span className="flex items-start justify-between gap-2">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-[9px] transition-colors duration-300 ${
                          display === i ? 'border-accent-500 bg-accent-500 text-void' : 'border-white/25 text-[#dfe5df]'
                        }`}
                      >
                        {layers[i].id}
                      </span>
                    </span>
                    <span className="mt-4 block break-words text-[15px] font-medium leading-snug text-[#eef1ee] md:text-base">
                      {layers[i].label}
                    </span>
                    <span className="mt-auto break-words pt-3 text-xs leading-relaxed text-[#b9c1b9]">
                      {layers[i].role}
                    </span>
                  </button>
                  {columnIndex < row.length - 1 ? (
                    <FlowArrow active={display > i} className="hidden lg:flex" />
                  ) : null}
                  {i < layers.length - 1 ? (
                    <FlowArrow active={display > i} orientation="down" className="flex lg:hidden" />
                  ) : null}
                </Fragment>
              ))}
            </div>
          </Fragment>
        ))}
      </div>

      <div id={detailId} aria-live="polite" className="mt-5 rounded-control border border-white/10 bg-void-surface p-4 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">
            <span className="flex h-5 w-5 items-center justify-center bg-accent-500 font-mono text-[9px] text-void">{layer.id}</span>
            {detailLabel} {display + 1} · <span className="text-accent-400">{layer.role}</span>
          </p>
          <p className="break-words font-mono text-[9px] uppercase tracking-[0.12em] text-[#dfe5df]">{layer.label}</p>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[#dfe5df] md:text-[15px]">{layer.detail}</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {layer.items.map((node) => (
            <li key={node} className="flex gap-2 break-words text-[13px] leading-relaxed text-[#dfe5df] md:text-sm">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-accent-500" />
              {node}
            </li>
          ))}
        </ul>
        <p className="mt-5 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#b9c1b9]">
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">{boundaryLabel}: </span>
          <span className="break-words">{layer.boundary}</span>
        </p>
      </div>

      <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-[#9aa49b]">{conceptualLabel}</p>
      <p className="mt-2 break-words text-xs leading-relaxed text-[#b9c1b9]">{footNote}</p>
    </div>
  )
}
