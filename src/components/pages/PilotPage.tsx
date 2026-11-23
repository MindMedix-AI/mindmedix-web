'use client'

import { Container, SectionHeader, ButtonLink } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import PageHero from '@/components/pages/PageHero'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

export default function PilotPage() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.pilot

  return (
    <>
      <Nav />
      <PageHero eyebrow={c.label} title={c.title} />

      <section className="bg-void py-24 md:py-32" aria-labelledby="pilot-steps">
        <Container>
          <SectionHeader eyebrow={c.label} title="How the pilot works" />
          <div className="mt-20 grid gap-6 md:grid-cols-3">
            {c.steps.map((s, i) => (
              <Reveal key={s.key} delay={i * 90}>
                <div className="rounded-card border border-line bg-void-surface p-8">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-text-faint">Step {s.key}</span>
                  <h2 className="mt-6 font-sans text-xl font-light tracking-tight text-text">{s.title}</h2>
                  <p className="mt-4 text-base leading-relaxed text-text-muted">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-void py-24 md:py-32" aria-labelledby="pilot-cta">
        <Container>
          <div className="rounded-card bg-void-surface px-6 py-20 text-center md:py-28">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.label}</p>
            <h2 id="pilot-cta" className="mx-auto mt-8 max-w-3xl font-sans text-display-md text-balance text-text">
              {content.finalCta.title}
            </h2>
            <p className="mx-auto mt-8 max-w-2xl text-lg text-text-muted">{content.finalCta.body}</p>
            <div className="mt-12">
              <ButtonLink href={locale + '/contact?interest=pilot'} size="lg">
                {c.cta}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
      <Footer />
    </>
  )
}
