'use client'

import { useId, useState } from 'react'
import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'

export type FaqItemData = { q: string; a: string }

export default function HospitalFaqAccordion({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string
  title: string
  items: FaqItemData[]
}) {
  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="h-faq">
      <Container>
        <SectionHeader id="h-faq" eyebrow={eyebrow} title={title} />
        <Reveal delay={100}>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {items.map((item, i) => (
              <FaqItem key={item.q} item={item} index={i} defaultOpen={i === 0} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

function FaqItem({
  item,
  index,
  defaultOpen = false,
}: {
  item: FaqItemData
  index: number
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  const baseId = useId()
  const buttonId = `${baseId}-button`
  const panelId = `${baseId}-panel`

  return (
    <div className="h-full rounded-card border border-line bg-void-surface p-6">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="flex w-full items-start gap-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent/80">{String(index + 1).padStart(2, '0')}</span>
          <span className="flex-1 font-sans text-base font-medium tracking-tight text-text">{item.q}</span>
          <span
            aria-hidden="true"
            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-line text-text-muted transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
        <p className="mt-4 text-sm leading-relaxed text-text-muted">{item.a}</p>
      </div>
    </div>
  )
}
