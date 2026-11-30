'use client'

import { Fragment, useId, useRef, useState, type KeyboardEvent } from 'react'

export type PathwayStep = { n: string; title: string; detail: string }

export default function EvaluationPathway({
  steps,
  label,
  selectLabel,
  detailLabel,
}: {
  steps: PathwayStep[]
  label: string
  selectLabel: string
  detailLabel: string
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
  const step = steps[display]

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
        className="mt-4 flex flex-col gap-2 lg:flex-row lg:items-stretch"
      >
        {steps.map((s, i) => (
          <Fragment key={s.n}>
            <button
              ref={(node) => { refs.current[i] = node }}
              type="button"
              aria-pressed={active === i}
              aria-controls={detailId}
              aria-label={`${s.title}. ${s.detail}`}
              onFocus={() => setActive(i)}
              onMouseEnter={() => setPreview(i)}
              onMouseLeave={() => setPreview(null)}
              onClick={() => select(i)}
              className={`flex flex-1 flex-col rounded-control border p-4 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 ${
                display === i ? 'border-accent-500 bg-accent-500/10' : 'border-line bg-void hover:border-line-strong'
              }`}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center border font-mono text-[10px] transition-colors duration-300 ${
                  display === i ? 'border-accent-500 bg-accent-500 text-void' : 'border-line-strong text-text-muted'
                }`}
              >
                {s.n}
              </span>
              <span className={`mt-3 text-sm font-medium leading-relaxed ${display === i ? 'text-text' : 'text-text-muted'}`}>
                {s.title}
              </span>
            </button>
            {i < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className={`mx-auto h-4 w-px shrink-0 transition-colors duration-300 lg:h-px lg:w-4 lg:self-center ${display > i ? 'bg-accent-500' : 'bg-line-strong'}`}
              />
            ) : null}
          </Fragment>
        ))}
      </div>

      <div id={detailId} aria-live="polite" className="mt-6 rounded-control border border-line bg-void p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-400">{step.n}</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{detailLabel}</p>
        </div>
        <p className="mt-4 font-sans text-base font-medium text-text">{step.title}</p>
        <p className="mt-2 text-sm leading-relaxed text-text-muted">{step.detail}</p>
      </div>
    </div>
  )
}
