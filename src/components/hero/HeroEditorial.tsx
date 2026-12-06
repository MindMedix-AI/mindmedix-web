'use client'

import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'
import { Container } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'

export default function HeroEditorial() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.hero

  return (
    <section className="relative overflow-hidden bg-paper">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(20,22,20,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(20,22,20,0.05) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />
      <Container className="relative py-32">
        <Reveal>
          <h1 className="max-w-4xl font-sans font-light tracking-tight text-balance text-ink" style={{ fontSize: 'clamp(36px, 5.4vw, 64px)', lineHeight: '0.98', letterSpacing: '-0.04em' }}>
            {c.headline}
          </h1>
        </Reveal>
        <Reveal delay={150}>
          <p className="mt-10 max-w-2xl text-lg font-light leading-relaxed text-ink-soft/80 md:text-xl">
            {c.subheadline}
          </p>
        </Reveal>
        <Reveal delay={260}>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <a
              href={`/${locale}/platform`}
              className="inline-flex items-center rounded-pill bg-ink px-10 py-5 text-base font-medium text-paper transition duration-slow ease-out hover:bg-ink-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3"
            >
              {c.ctas[0].label}
            </a>
            <a
              href={`/${locale}/contact?interest=partnership`}
              className="inline-flex items-center rounded-pill border border-line-stronger bg-transparent px-10 py-5 text-base font-medium text-ink transition duration-slow ease-out hover:bg-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3"
            >
              {c.ctas[1].label}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
