'use client'

import { Fragment, useId, useRef, useState, type KeyboardEvent } from 'react'

export type WorkflowStage = { name: string; body: string; purpose: string }

export default function WorkflowExplorer({
  steps,
  label,
  note,
  selectLabel,
  descriptionLabel,
  purposeLabel,
}: {
  steps: WorkflowStage[]
  label: string
  note: string
  selectLabel: string
  descriptionLabel: string
  purposeLabel: string
}) {
  const [active, setActive] = useState(0)
  const [preview, setPreview] = useState<number | null>(null)
  const baseId = useId()
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const display = preview ?? active

  const select = (index: number) => {
    setActive(index)
    setPreview(null)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next = active
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (active + 1) % steps.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (active - 1 + steps.length) % steps.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = steps.length - 1
    else return
    event.preventDefault()
    select(next)
    requestAnimationFrame(() => refs.current[next]?.focus())
  }

  const detailId = `${baseId}-detail`
  const hintId = `${baseId}-hint`
  const stage = steps[display]

  return (
    <div>
      <p id={hintId} className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
        {selectLabel}
      </p>

      <div
        role="group"
        aria-label={label}
        aria-describedby={hintId}
        onKeyDown={handleKeyDown}
        className="mt-4 flex flex-col gap-2 xl:flex-row xl:items-stretch"
      >
        {steps.map((s, i) => (
          <Fragment key={s.name}>
            <button
              ref={(node) => { refs.current[i] = node }}
              type="button"
              aria-pressed={active === i}
              aria-controls={detailId}
              aria-label={`${s.name}. ${s.purpose}`}
              onFocus={() => setActive(i)}
              onMouseEnter={() => setPreview(i)}
              onMouseLeave={() => setPreview(null)}
              onClick={() => select(i)}
              className={`flex flex-1 items-center gap-3 rounded-control border px-4 py-3 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 ${
                display === i ? 'border-accent-500 bg-accent-500/10' : 'border-line bg-void-surface hover:border-line-strong'
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center border font-mono text-[10px] transition-colors duration-300 ${
                  display === i ? 'border-accent-500 bg-accent-500 text-void' : 'border-line-strong text-text-muted'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className={`font-sans text-sm font-medium ${display === i ? 'text-text' : 'text-text-muted'}`}>{s.name}</span>
            </button>
            {i < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className={`mx-auto h-5 w-px shrink-0 transition-colors duration-300 xl:h-px xl:w-5 xl:self-center ${
                  display > i ? 'bg-accent-500' : 'bg-line-strong'
                }`}
              />
            ) : null}
          </Fragment>
        ))}
      </div>

      <div id={detailId} aria-live="polite" className="mt-6 rounded-card border border-line bg-void-surface p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-400">{stage.name}</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{label}</p>
        </div>
        <p className="mt-5 font-sans text-lg font-light tracking-tight text-text">{descriptionLabel}</p>
        <p className="mt-2 text-sm leading-relaxed text-text-muted">{stage.body}</p>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{purposeLabel}</p>
        <p className="mt-2 text-sm leading-relaxed text-text-muted">{stage.purpose}</p>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-text-muted">{note}</p>
    </div>
  )
}
