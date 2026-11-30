'use client'

import { Container, ButtonLink } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homepageEn } from '@/content/homepage/en'
import { homepageIt } from '@/content/homepage/it'

export default function HomeFinalCta() {
  const { locale } = useLanguage()
  const c = (locale === 'en' ? homepageEn : homepageIt).finalCta

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="home-final-cta-title">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-line bg-void-surface">
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                backgroundImage: 'url(/images/hero/hero-background.webp)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.38,
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(135deg, rgba(10,11,10,0.8) 0%, rgba(10,11,10,0.55) 50%, rgba(10,11,10,0.8) 100%)',
              }}
            />
            <div className="relative px-6 py-20 text-center md:py-28">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.eyebrow}</p>
              <h2 id="home-final-cta-title" className="mx-auto mt-8 max-w-4xl font-sans text-display-md text-balance text-text">
                {c.title}
              </h2>
              <p className="mx-auto mt-8 max-w-2xl text-lg font-light leading-relaxed text-text-muted">{c.body}</p>
              <div className="mt-12 flex flex-col items-center gap-5">
                <ButtonLink href={`/${locale}/contact?interest=partnership`} size="lg">
                  {c.cta}
                </ButtonLink>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{c.note}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
