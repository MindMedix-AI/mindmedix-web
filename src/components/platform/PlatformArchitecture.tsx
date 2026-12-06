'use client'

import { Fragment, useId, useRef, useState, type KeyboardEvent } from 'react'
import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import type { PlatformEn } from '@/content/platform/en'

type Layer = PlatformEn['architecture']['layers'][number]

function PhaseArrow({ active, vertical = false }: { active: boolean; vertical?: boolean }) {
  return (
    <span aria-hidden="true" className="mx-auto flex h-5 w-5 shrink-0 items-center justify-center xl:h-6 xl:w-6 xl:self-center">
      <svg
        viewBox="0 0 32 12"
        className={`w-full transition-colors duration-300 ${active ? 'text-accent-500' : 'text-white/30'} ${vertical ? 'rotate-90 xl:rotate-0' : ''}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M1 6h27M24 2l4 4-4 4" />
      </svg>
    </span>
  )
}

export default function PlatformArchitecture({ content }: { content: PlatformEn['architecture'] }) {
  const layers: Layer[] = content.layers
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

  const tone = (index: number) => {
    const isHospital = index <= 2 || index === 6
    if (display === index) return isHospital ? 'border-accent-500 bg-[#1a2a36]' : 'border-accent-500 bg-[#131b22]'
    return isHospital ? 'border-white/15 bg-[#1b221b]' : 'border-accent-500/40 bg-[#131b22]'
  }

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="platform-architecture-title">
      <Container>
        <SectionHeader
          id="platform-architecture-title"
          eyebrow={content.eyebrow}
          title={content.title}
          lead={content.lead}
        />
        <Reveal delay={100}>
          <div className="mt-14 overflow-hidden rounded-card border border-white/15 bg-[#121712] p-4 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">{content.conceptualLabel}</p>
              <div className="flex flex-wrap items-center gap-4 font-mono text-[9px] uppercase tracking-[0.1em] text-[#9aa49b]">
                <span className="flex items-center gap-1.5"><span className="h-px w-4 bg-white/45" />{content.hospitalLabel}</span>
                <span className="flex items-center gap-1.5"><span className="h-px w-4 bg-accent-500" />{content.mindmedixLabel}</span>
              </div>
            </div>

            <p id={hintId} className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9aa49b]">{content.selectLabel}</p>

            <div
              role="group"
              aria-label={content.eyebrow}
              aria-describedby={hintId}
              onKeyDown={handleKeyDown}
              className="mt-4 flex flex-col gap-3 xl:flex-row xl:items-stretch"
            >
              {content.phases.map((phase, p) => (
                <Fragment key={phase.title}>
                  <div className="flex min-w-0 flex-1 flex-col rounded-card border border-white/10 bg-void p-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent-400">0{p + 1} · {phase.title}</p>
                    <p className="mt-1 text-[10px] leading-relaxed text-[#9aa49b]">{phase.note}</p>
                    <div className="mt-3 flex flex-col gap-2">
                      {[0, 1].map((offset) => {
                        const i = p * 2 + offset
                        const item = layers[i]
                        if (!item) return null
                        return (
                          <Fragment key={item.id}>
                            <button
                              ref={(node) => { refs.current[i] = node }}
                              type="button"
                              aria-pressed={active === i}
                              aria-controls={detailId}
                              aria-label={`${item.label}. ${item.role}`}
                              onFocus={() => setActive(i)}
                              onMouseEnter={() => setPreview(i)}
                              onMouseLeave={() => setPreview(null)}
                              onClick={() => select(i)}
                              className={`w-full rounded-control border p-3 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 ${tone(i)}`}
                            >
                              <span className="flex items-start justify-between gap-2">
                                <span className={`flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-[9px] ${display === i ? 'border-accent-500 bg-accent-500 text-void' : 'border-white/25 text-[#dfe5df]'}`}>
                                  {item.id}
                                </span>
                                <span className="pt-0.5 text-right font-mono text-[9px] uppercase leading-tight tracking-[0.08em] text-[#9aa49b]">{item.role}</span>
                              </span>
                              <span className="mt-3 block whitespace-normal font-sans text-[13px] font-medium leading-snug text-[#dfe5df]">{item.label}</span>
                              <span className="mt-3 grid gap-1.5">
                                {item.items.slice(0, 2).map((node) => (
                                  <span key={node} className="flex items-start gap-2 border border-white/10 bg-[#252e25] px-2 py-1.5 text-[10px] leading-tight text-[#dfe5df]">
                                    <span aria-hidden="true" className="mt-1 h-1 w-1 shrink-0 bg-white/45" />
                                    <span className="line-clamp-2">{node.split(' · ')[0]}</span>
                                  </span>
                                ))}
                                {item.items.length > 2 ? <span className="font-mono text-[9px] text-[#9aa49b]">+{item.items.length - 2}</span> : null}
                              </span>
                            </button>
                            {offset === 0 ? <PhaseArrow active={display > i} vertical /> : null}
                          </Fragment>
                        )
                      })}
                    </div>
                  </div>
                  {p < content.phases.length - 1 ? <PhaseArrow active={display >= (p + 1) * 2} /> : null}
                </Fragment>
              ))}
            </div>

            <div id={detailId} aria-live="polite" className="mt-5 rounded-control border border-white/10 bg-void-surface p-4 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">
                  <span className="flex h-5 w-5 items-center justify-center bg-accent-500 font-mono text-[9px] text-void">{layer.id}</span>
                  {content.detailLabel} {display + 1} · <span className="text-accent-400">{layer.role}</span>
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#dfe5df]">{layer.label}</p>
              </div>
              <p className="mt-4 text-[13px] leading-relaxed text-[#dfe5df] md:text-sm">{layer.detail}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {layer.items.map((node) => (
                  <li key={node} className="flex gap-2 text-[12px] leading-relaxed text-[#dfe5df]">
                    <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 bg-accent-500" />
                    {node}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-white/10 pt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">
                {content.boundaryLabel}: {layer.boundary}
              </p>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#dfe5df]">{content.footNote}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
