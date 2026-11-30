'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import type { PlatformEn } from '@/content/platform/en'

type Capability = PlatformEn['capabilities'][number]

export default function CapabilityExplorer({
  eyebrow,
  title,
  lead,
  capabilities,
  labels,
}: {
  eyebrow: string
  title: string
  lead: string
  capabilities: Capability[]
  labels: {
    select: string
    question: string
    inputs: string
    approach: string
    outputs: string
    relevance: string
    maturity: string
    limits: string
  }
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
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (active + 1) % capabilities.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (active - 1 + capabilities.length) % capabilities.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = capabilities.length - 1
    else return
    event.preventDefault()
    select(next)
    requestAnimationFrame(() => refs.current[next]?.focus())
  }

  const detailId = `${baseId}-detail`
  const hintId = `${baseId}-hint`
  const capability = capabilities[display]

  return (
    <section className="bg-paper py-24 md:py-32" aria-labelledby="platform-capabilities-title">
      <Container>
        <SectionHeader id="platform-capabilities-title" eyebrow={eyebrow} title={title} lead={lead} tone="light" />
        <Reveal delay={100}>
          <p id={hintId} className="mt-12 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/60">{labels.select}</p>
          <div
            role="group"
            aria-label={eyebrow}
            aria-describedby={hintId}
            onKeyDown={handleKeyDown}
            className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-4"
          >
            {capabilities.map((item, i) => (
              <button
                key={item.id}
                ref={(node) => { refs.current[i] = node }}
                type="button"
                aria-pressed={active === i}
                aria-controls={detailId}
                aria-label={`${item.name}. ${item.maturity}`}
                onFocus={() => setActive(i)}
                onMouseEnter={() => setPreview(i)}
                onMouseLeave={() => setPreview(null)}
                onClick={() => select(i)}
                className={`flex h-full flex-col rounded-card border p-5 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  display === i ? 'border-accent bg-accent/10' : 'border-line-light bg-paper-warm hover:border-accent/30'
                }`}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-red-700">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-right font-mono text-[9px] uppercase tracking-[0.1em] text-ink-soft/60">{item.maturity}</span>
                </span>
                <span className="mt-4 font-sans text-base font-medium leading-tight tracking-tight text-ink">{item.name}</span>
                <span className="mt-3 text-sm leading-relaxed text-ink-soft/75">{item.summary}</span>
              </button>
            ))}
          </div>

          <div id={detailId} aria-live="polite" className="mt-6 rounded-card border border-line-light bg-paper-warm p-6 md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-light pb-5">
              <h3 className="font-sans text-xl font-light tracking-tight text-ink">{capability.name}</h3>
              <span className="rounded-pill border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-600">
                {labels.maturity}: {capability.maturity}
              </span>
            </div>

            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">{labels.question}</p>
            <p className="mt-2 text-base leading-relaxed text-ink-soft/80">{capability.question}</p>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/55">{labels.inputs}</p>
                <ul className="mt-3 space-y-2">
                  {capability.inputs.map((input) => (
                    <li key={input} className="flex gap-2 text-sm leading-relaxed text-ink-soft/75">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-accent" />
                      {input}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/55">{labels.outputs}</p>
                <ul className="mt-3 space-y-2">
                  {capability.outputs.map((output) => (
                    <li key={output} className="flex gap-2 text-sm leading-relaxed text-ink-soft/75">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-signal-stable" />
                      {output}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-line-light pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/55">{labels.approach}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft/80">{capability.approach}</p>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/55">{labels.relevance}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft/75">{capability.relevance}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal-warning">{labels.limits}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft/75">{capability.limits}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
