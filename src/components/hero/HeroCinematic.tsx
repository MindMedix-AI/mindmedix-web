'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'
import { Container } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'

export default function HeroCinematic() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.hero
  const videoRef = useRef<HTMLVideoElement>(null)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (reducedMotion) {
      v.pause()
    } else {
      v.play().catch(() => {})
    }
  }, [reducedMotion])

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-void">
      {/* video background (desktop only; static poster on mobile / reduced motion) */}
      <div aria-hidden="true" className="absolute inset-0">
        {/* poster fallback (always present, shows if video fails or on mobile) */}
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="h-full w-full object-cover opacity-60 md:opacity-40"
          loading="eager"
          decoding="async"
        />
        {/* video (desktop only) */}
        {!reducedMotion && (
          <video
            ref={videoRef}
            className="absolute inset-0 hidden h-full w-full object-cover md:block"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero-bg.jpg"
          >
            <source src="/hero-bg.mp4" type="video/mp4" />
          </video>
        )}
        {/* contrast overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(10,11,10,0.85) 0%, rgba(10,11,10,0.55) 45%, rgba(10,11,10,0.7) 100%), radial-gradient(90% 80% at 10% 90%, rgba(232,163,61,0.05) 0%, rgba(232,163,61,0) 60%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '88px 88px',
          }}
        />
      </div>

      <Container className="relative py-20 md:py-24">
        <div className="max-w-3xl">
          {/* copy */}
          <div>
            <Reveal>
              <h1 className="font-sans font-light tracking-tight text-balance text-text" style={{ fontSize: 'clamp(36px, 5.6vw, 76px)', lineHeight: '1.02', letterSpacing: '-0.04em' }}>
                {c.headline}
              </h1>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-8 max-w-xl text-lg font-light leading-relaxed text-text-muted md:text-xl">
                {c.subheadline}
              </p>
            </Reveal>
            <Reveal delay={260}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href={`/${locale}${c.ctas[0].href}`}
                  className="inline-flex items-center rounded-pill bg-paper px-8 py-4 text-base font-medium text-ink transition duration-slow ease-out hover:bg-paper-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3"
                >
                  {c.ctas[0].label}
                </Link>
                <Link
                  href={`/${locale}${c.ctas[1].href}`}
                  className="inline-flex items-center rounded-pill border border-line-strong px-8 py-4 text-base font-medium text-text transition duration-slow ease-out hover:border-line-stronger hover:bg-white/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3"
                >
                  {c.ctas[1].label}
                </Link>
              </div>
            </Reveal>
            <Reveal delay={360}>
              <p className="mt-12 max-w-xl text-sm uppercase tracking-[0.14em] text-text-faint">{c.assurance}</p>
            </Reveal>
            {c.pillars && (
              <Reveal delay={460}>
                <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 max-w-xl">
                  {c.pillars.map((p) => (
                    <li key={p.title} className="border-l border-line pl-4">
                      <p className="font-sans text-sm font-medium text-text">{p.title}</p>
                      <p className="mt-1 text-sm text-text-muted">{p.body}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
