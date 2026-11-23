'use client'

import { Container, SectionHeader, ButtonLink } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import PageHero from '@/components/pages/PageHero'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

export default function ResearchPage() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.evidence

  return (
    <>
      <Nav />
      <PageHero eyebrow={c.label} title={c.title} lead={c.body} />

      <section className="bg-void py-24 md:py-32" aria-labelledby="research-points">
        <Container>
          <SectionHeader eyebrow={c.label} title="Transparency commitments" />
          <div className="mt-20 grid gap-6 md:grid-cols-3">
            {c.points.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div className="rounded-card border border-line bg-void-surface p-8">
                  <h2 className="font-sans text-xl font-light tracking-tight text-text">{p.title}</h2>
                  <p className="mt-4 text-base leading-relaxed text-text-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-void py-24 md:py-32" aria-labelledby="research-cta">
        <Container>
          <div className="rounded-card bg-void-surface px-6 py-20 text-center md:py-28">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{content.pilot.label}</p>
            <h2 id="research-cta" className="mx-auto mt-8 max-w-3xl font-sans text-display-md text-balance text-text">
              {content.pilot.title}
            </h2>
            <div className="mt-12">
              <ButtonLink href={locale + '/contact?interest=pilot'} size="lg">
                {content.pilot.cta}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
      <Footer />
    </>
  )
}
