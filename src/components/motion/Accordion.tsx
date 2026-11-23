'use client'

import { useId, useState } from 'react'
import { useInView } from '@/hooks/useInView'

export default function Accordion({
  items,
  className = '',
}: {
  items: { q: string; a: string }[]
  className?: string
}) {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <div className={className}>
      {items.map((item, i) => {
        const isOpen = open === i
        const btnId = `${baseId}-btn-${i}`
        const panelId = `${baseId}-panel-${i}`
        return (
          <div key={i} className="border-b border-line">
            <button
              type="button"
              id={btnId}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className="font-sans text-xl font-light tracking-tight text-ink">{item.q}</span>
              <span
                aria-hidden="true"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition duration-base ease-out ${
                  isOpen ? 'border-ink bg-ink text-paper' : 'border-line-strong text-ink-soft'
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`grid transition-all duration-base ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <div className="overflow-hidden">
                <p className="pb-6 text-base leading-relaxed text-ink-soft">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function useAccordionItemCount() {
  const { ref, inView } = useInView<HTMLDivElement>(0.1)
  return { ref, inView }
}
