'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

export default function WordReveal({
  text,
  className = '',
  as: Tag = 'h2',
  duration = 800,
  baseDelay = 0,
}: {
  text: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  duration?: number
  baseDelay?: number
}) {
  const ref = useRef<HTMLElement | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true)
            io.disconnect()
          }
        }
      },
      { threshold: 0.35, rootMargin: '0px 0px -8% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const TagComp = Tag as 'h1' | 'h2' | 'h3' | 'p' | 'div'
  const cls = `font-sans font-light tracking-tight ${className}`
  const nodes: ReactNode[] = []

  const words = text.split(' ')
  words.forEach((w, i) => {
    nodes.push(
      <span
        key={`${i}`}
        className={`word inline-block ${inView ? 'opacity-100' : 'opacity-0'}`}
        style={{
          transitionDelay: `${baseDelay + i * 30}ms`,
          transitionDuration: `${duration}ms`,
          transitionProperty: 'opacity, transform',
          transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        {w}
        {i < words.length - 1 ? '\u00A0' : ''}
      </span>
    )
  })

  if (TagComp === 'h1' || TagComp === 'h2') {
    const Heading = TagComp
    return (
      <Heading ref={ref as never} className={cls}>
        {nodes}
      </Heading>
    )
  }

  return <div ref={ref as never} className={cls}>{nodes}</div>
}
