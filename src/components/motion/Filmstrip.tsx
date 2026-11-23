'use client'

import { useRef, type ReactNode } from 'react'

export default function Filmstrip({
  children,
  cardWidth = 583,
  gap = 16,
}: {
  children: ReactNode
  cardWidth?: number
  gap?: number
}) {
  const trackRef = useRef<HTMLDivElement | null>(null)

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-strip-card]')
    if (!card) return
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: 'smooth' })
  }

  return (
    <div>
      <div className="group relative">
        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto scroll-smooth"
          style={{
            scrollSnapType: 'x proximity',
            scrollbarWidth: 'none',
            paddingLeft: 0,
          }}
          tabIndex={0}
          role="group"
          aria-label="Stories"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault()
              scrollByCard(1)
            }
            if (e.key === 'ArrowLeft') {
              e.preventDefault()
              scrollByCard(-1)
            }
          }}
        >
          {children}
        </div>
        <button
          type="button"
          aria-label="Scroll back"
          onClick={() => scrollByCard(-1)}
          className="absolute left-0 top-1/2 hidden -translate-y-1/2 rounded-full border border-line-strong bg-void/80 p-3 backdrop-blur md:flex"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Scroll forward"
          onClick={() => scrollByCard(1)}
          className="absolute right-0 top-1/2 hidden -translate-y-1/2 rounded-full border border-line-strong bg-void/80 p-3 backdrop-blur md:flex"
        >
          ›
        </button>
      </div>
    </div>
  )
}

export function StripCard({
  className = '',
  children,
  width = 583,
}: {
  className?: string
  children: ReactNode
  width?: number
}) {
  return (
    <div data-strip-card className={`shrink-0 snap-start overflow-hidden rounded-[10px] border border-line ${className}`} style={{ width }}>
      {children}
    </div>
  )
}
