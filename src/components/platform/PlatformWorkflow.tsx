'use client'

import { Fragment, useId, useRef, useState, type KeyboardEvent } from 'react'
import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import type { PlatformEn } from '@/content/platform/en'

type Stage = PlatformEn['workflow']['stages'][number]

export default function PlatformWorkflow({ content }: { content: PlatformEn['workflow'] }) {
  const stages: Stage[] = content.stages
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
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (active + 1) % stages.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (active - 1 + stages.length) % stages.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = stages.length - 1
    else return
    event.preventDefault()
    select(next)
    requestAnimationFrame(() => refs.current[next]?.focus())
  }

  const detailId = `${baseId}-detail`
  const hintId = `${baseId}-hint`
  const stage = stages[display]

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="platform-workflow-title">
      <Container>
        <SectionHeader id="platform-workflow-title" eyebrow={content.eyebrow} title={content.title} lead={content.lead} />
        <Reveal delay={100}>
          <p id={hintId} className="mt-12 font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{content.selectLabel}</p>
          <div
            role="group"
            aria-label={content.eyebrow}
            aria-describedby={hintId}
            onKeyDown={handleKeyDown}
            className="mt-4 flex flex-col gap-2 xl:flex-row xl:items-stretch"
          >
            {stages.map((item, i) => (
              <Fragment key={item.name}>
                <button
                  ref={(node) => { refs.current[i] = node }}
                  type="button"
                  aria-pressed={active === i}
                  aria-controls={detailId}
                  aria-label={`${item.name}. ${item.purpose}`}
                  onFocus={() => setActive(i)}
                  onMouseEnter={() => setPreview(i)}
                  onMouseLeave={() => setPreview(null)}
                  onClick={() => select(i)}
                  className={`flex flex-1 items-center gap-3 rounded-control border px-4 py-3 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 ${
                    display === i ? 'border-accent-500 bg-accent-500/10' : 'border-line bg-void-surface hover:border-line-strong'
                  }`}
                >
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center border font-mono text-[10px] ${display === i ? 'border-accent-500 bg-accent-500 text-void' : 'border-line-strong text-text-muted'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={`font-sans text-sm font-medium ${display === i ? 'text-text' : 'text-text-muted'}`}>{item.name}</span>
                </button>
                {i < stages.length - 1 ? (
                  <span aria-hidden="true" className={`mx-auto h-5 w-px shrink-0 transition-colors duration-300 xl:h-px xl:w-5 xl:self-center ${display > i ? 'bg-accent-500' : 'bg-line-strong'}`} />
                ) : null}
              </Fragment>
            ))}
          </div>

          <div id={detailId} aria-live="polite" className="mt-6 rounded-card border border-line bg-void-surface p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-400">{stage.name}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{content.eyebrow}</p>
            </div>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{content.descriptionLabel}</p>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">{stage.body}</p>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{content.purposeLabel}</p>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">{stage.purpose}</p>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-text-muted">{content.note}</p>
        </Reveal>
      </Container>
    </section>
  )
}
