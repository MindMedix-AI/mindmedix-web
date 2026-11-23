'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

export default function Tabs({
  tabs,
  defaultIndex = 0,
}: {
  tabs: { id: string; label: string; content: React.ReactNode }[]
  defaultIndex?: number
}) {
  const [active, setActive] = useState(defaultIndex)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  return (
    <div>
      <div role="tablist" aria-label="Capabilities" className="flex flex-wrap gap-3">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              tabRefs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={active === i}
            aria-controls={`panel-${t.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
              if (!keys.includes(e.key)) return
              e.preventDefault()
              const next =
                e.key === 'ArrowRight'
                  ? (active + 1) % tabs.length
                  : e.key === 'ArrowLeft'
                    ? (active - 1 + tabs.length) % tabs.length
                    : e.key === 'Home'
                      ? 0
                      : tabs.length - 1
              setActive(next)
              tabRefs.current[next]?.focus()
            }}
            className={`rounded-pill border px-5 py-2 text-sm transition duration-base ease-out ${
              active === i ? 'bg-ink text-paper border-ink' : 'border-line-strong text-text-muted hover:text-text'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div
        id={`panel-${tabs[active].id}`}
        role="tabpanel"
        aria-labelledby={`tab-${tabs[active].id}`}
        className="mt-10"
      >
        {tabs[active].content}
      </div>
    </div>
  )
}
