'use client'

import { Container, ButtonLink, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

export default function FinalCta() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.finalCta

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="final-cta-title">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-line bg-void-surface">
            {/* background image — existing verified asset */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                backgroundImage: 'url(/images/hero-bg.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.4,
              }}
            />
            {/* gradient overlay for contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(135deg, rgba(10,11,10,0.75) 0%, rgba(10,11,10,0.45) 50%, rgba(10,11,10,0.75) 100%)',
              }}
            />
            {/* accent glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage: 'radial-gradient(50% 50% at 50% 0%, rgba(45,140,255,0.8) 0%, rgba(45,140,255,0) 70%)',
              }}
            />
            {/* grid pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
                backgroundSize: '64px 64px',
              }}
            />
            {/* bottom hairline */}
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />

            <div className="relative px-6 py-20 text-center md:py-28">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.label}</p>
              <h2 id="final-cta-title" className="mx-auto mt-8 max-w-4xl font-sans text-display-md text-balance text-text">
                {c.title}
              </h2>
              <p className="mx-auto mt-8 max-w-2xl text-lg text-text-muted">{c.body}</p>
              <div className="mt-12 flex flex-col items-center gap-4">
                <ButtonLink href={`/${locale}/contact?interest=pilot`} size="lg">
                  {c.cta}
                </ButtonLink>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
                  {locale === 'it' ? 'Ambito circoscritto · Ambito dati concordato · Nessun obbligo' : 'Bounded scope · Agreed data scope · No obligation'}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
