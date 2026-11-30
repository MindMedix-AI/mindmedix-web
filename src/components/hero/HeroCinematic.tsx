'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import { homepageEn } from '@/content/homepage/en'
import { homepageIt } from '@/content/homepage/it'
import { Container } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'

export default function HeroCinematic() {
  const { locale } = useLanguage()
  const c = (locale === 'en' ? homepageEn : homepageIt).hero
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
      <div aria-hidden="true" className="absolute inset-0">
        <img
          src="/images/hero/hero-video-poster.webp"
          alt=""
          className="h-full w-full object-cover opacity-60 md:opacity-40"
          loading="eager"
          decoding="async"
        />
        {!reducedMotion && (
          <video
            ref={videoRef}
            className="absolute inset-0 hidden h-full w-full object-cover sm:block"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/hero/hero-video-poster.webp"
            onCanPlay={() => videoRef.current?.play().catch(() => {})}
          >
            <source src="/hero-bg-optimized.webm" type="video/webm" />
            <source src="/hero-bg-optimized.mp4" type="video/mp4" />
          </video>
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(10,11,10,0.88) 0%, rgba(10,11,10,0.64) 42%, rgba(10,11,10,0.72) 100%), radial-gradient(90% 80% at 10% 90%, rgba(232,163,61,0.05) 0%, rgba(232,163,61,0) 60%)',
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
          <Reveal>
            <h1
              className="font-sans font-light tracking-tight text-balance text-text"
              style={{ fontSize: 'clamp(34px, 5.2vw, 70px)', lineHeight: '1.04', letterSpacing: '-0.035em' }}
            >
              {c.headline}
            </h1>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-text-muted md:text-xl">{c.lead}</p>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-6 border-l border-accent-500/60 pl-4 font-sans text-base font-medium text-text md:text-lg">
              {c.alongside}
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href={`/${locale}${c.primary.href}`}
                className="inline-flex items-center rounded-pill bg-paper px-8 py-4 text-base font-medium text-ink transition duration-slow ease-out hover:bg-paper-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3"
              >
                {c.primary.label}
              </Link>
              <Link
                href={`/${locale}${c.secondary.href}`}
                className="inline-flex items-center rounded-pill border border-line-strong px-8 py-4 text-base font-medium text-text transition duration-slow ease-out hover:border-line-stronger hover:bg-white/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3"
              >
                {c.secondary.label}
              </Link>
            </div>
          </Reveal>
          <Reveal delay={360}>
            <p className="mt-10 max-w-2xl text-[11px] uppercase leading-relaxed tracking-[0.14em] text-text-faint">
              {c.assurance}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
