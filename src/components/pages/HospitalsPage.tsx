'use client'

import { Container, SectionHeader, ButtonLink } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import PageHero from '@/components/pages/PageHero'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

export default function HospitalsPage() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.hospitals

  return (
    <>
      <Nav />
      <PageHero eyebrow={c.label} title={c.title} lead="Operational workforce intelligence for hospitals — from emergency departments to inpatient wards, surgical programmes and critical care." />

      <section className="bg-void py-24 md:py-32" aria-labelledby="hospitals-cases">
        <Container>
          <SectionHeader eyebrow={c.label} title="Use cases" />
          <div className="mt-20 grid gap-6 md:grid-cols-2">
            {c.cases.map((usecase, i) => (
              <Reveal key={usecase.id} delay={i * 80}>
                <div className="rounded-card border border-line bg-void-surface p-8">
                  <h2 className="font-sans text-xl font-light tracking-tight text-text">{usecase.name}</h2>
                  <p className="mt-4 text-base leading-relaxed text-text-muted">{usecase.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-void py-24 md:py-32" aria-labelledby="hospitals-coordination">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
            <SectionHeader eyebrow={content.agencies.label} title={content.agencies.title} lead={content.agencies.copy} />
            <Reveal>
              <div className="rounded-card border border-line bg-void-surface p-8 md:p-10">
                <h3 className="font-sans text-xl font-light tracking-tight text-text">Planned coordination</h3>
                <ul className="mt-6 space-y-4">
                  {content.agencies.planned.map((p) => (
                    <li key={p.name} className="flex flex-col gap-1">
                      <span className="font-medium text-text">{p.name}</span>
                      <span className="text-sm text-text-muted">{p.body}</span>
                      <span className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-signal-warning">Planned</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-sm text-text-faint">{content.agencies.note}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-void py-24 md:py-32" aria-labelledby="hospitals-pilot">
        <Container>
          <div className="rounded-card bg-void-surface px-6 py-20 text-center md:py-28">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{content.pilot.label}</p>
            <h2 id="hospitals-pilot" className="mx-auto mt-8 max-w-3xl font-sans text-display-md text-balance text-text">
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
