'use client'

import { useState } from 'react'
import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'
import WorkforceDashboard from '@/components/visuals/WorkforceDashboard'

export default function ProductExperience() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.product
  const [active, setActive] = useState(0)

  const tabLabels = locale === 'it'
    ? ['Orizzonte reparto', 'Scenari', 'Coordinamento', 'Risultati']
    : ['Ward horizon', 'Scenarios', 'Coordination', 'Outcomes']

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="product-title">
      <Container>
        <SectionHeader eyebrow={c.label} title={c.title} lead={c.body} />

        {/* Segmented tab control */}
        <Reveal delay={80}>
          <div className="mt-12 inline-flex flex-wrap items-center gap-1 rounded-pill border border-line bg-void-surface p-1.5">
            {c.blocks.map((b, i) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={`rounded-pill px-5 py-2.5 text-sm font-medium transition duration-slow ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 ${
                  active === i
                    ? 'bg-paper text-ink shadow-sm'
                    : 'text-text-muted hover:text-text'
                }`}
              >
                {tabLabels[i] ?? b.name}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Product frame with browser chrome */}
        <Reveal delay={160}>
          <div className="mt-8 rounded-2xl border border-line bg-void-surface p-3 md:p-4 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.5)]">
            {/* browser chrome bar */}
            <div className="flex items-center justify-between border-b border-line px-4 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-signal-critical/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-signal-warning/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-signal-stable/60" />
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint sm:inline">
                  mindmedix.ai / {tabLabels[active] ?? c.blocks[active].name}
                </span>
                <span className="rounded-pill border border-line-strong bg-void px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                  {locale === 'it' ? 'Anteprima illustrativa' : 'Illustrative preview'}
                </span>
              </div>
            </div>
            <div className="pt-4">
              <WorkforceDashboard active={active} />
            </div>
          </div>
        </Reveal>

        {/* Context row: active capability + methodology note */}
        <Reveal delay={280}>
          <div className="mt-8 grid gap-6 md:grid-cols-[1.2fr_1fr]">
            <div className="rounded-card border border-line bg-void-surface p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 font-mono text-xs text-accent">
                  {String(active + 1).padStart(2, '0')}
                </span>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">
                  {c.blocks[active].name}
                </p>
              </div>
              <p className="mt-4 text-base leading-relaxed text-text-muted">{c.blocks[active].body}</p>
            </div>
            <div className="rounded-card border border-line bg-void-surface p-8">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-faint">
                {locale === 'it' ? 'Metodologia' : 'Methodology'}
              </p>
              <p className="mt-4 text-base leading-relaxed text-text-muted">
                {locale === 'it'
                  ? 'I valori mostrati sono dimostrativi. Il comportamento dell’interfaccia riflette la maturità della capacità indicata in questa pagina; non implica performance predittive validate o disponibilità operativa live.'
                  : 'Values shown are demonstrative. Interface behaviour reflects the capability maturity indicated on this page; no validated predictive performance or live operational availability is implied.'}
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
