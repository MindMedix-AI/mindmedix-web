'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

export default function ScrollProgressText({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => {
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const start = vh * 0.85
      const end = vh * 0.25
      const raw = (start - r.top) / (start - end + r.height * 0.6)
      const p = Math.min(1, Math.max(0, raw))
      setProgress(p)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const words = String(children).split(' ')
  const lit = Math.floor(progress * words.length)

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {words.map((w, i) => (
        <span
          key={i}
          className="word"
          style={{
            color: i < lit ? '#f2f2f2' : i < lit + 2 ? '#4a4a4a' : 'rgba(144,144,144,0.26)',
            transition: 'color 0.25s linear',
          }}
        >
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </div>
  )
}
