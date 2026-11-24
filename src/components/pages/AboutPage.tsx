'use client'

import Link from 'next/link'
import { Container, SectionHeader, ButtonLink } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import PageHero from '@/components/pages/PageHero'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

export default function AboutPage() {
  const { locale } = useLanguage()
  const t = translations[locale].about
  const trust = translations[locale].trust

  const isIt = locale === 'it'

  return (
    <>
      <Nav />
      <PageHero eyebrow={t.label} title={t.title} lead={t.p1} />

      <section className="bg-void py-24 md:py-32" aria-labelledby="about-mission">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
            <Reveal>
              <SectionHeader eyebrow={t.label} title={isIt ? 'Nostra Missione' : 'Our Mission'} />
              <div className="mt-8 space-y-6">
                <p className="text-lg leading-relaxed text-text-muted">{t.p2}</p>
                <p className="text-lg leading-relaxed text-text-muted">{t.p3}</p>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="rounded-card border border-line bg-void-surface p-8 md:p-10">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-faint">Operational focus</p>
                <p className="mt-6 font-sans text-3xl font-light tracking-tight text-text md:text-4xl">97% Crisis Recall</p>
                <p className="mt-4 text-sm leading-relaxed text-text-muted">
                  Crisis recall validated on 34 real hospital wards (Ceschia et al., 2023); macro F1 0.97. Methodology and limitations published on the Research page.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-void py-24 md:py-32" aria-labelledby="about-pillars">
        <Container>
          <SectionHeader eyebrow={trust.label ?? 'Values'} title={isIt ? 'Cosa ci guida' : 'What guides us'} />
          <div className="mt-20 grid gap-6 sm:grid-cols-2">
            {trust.pillars.map((pillar: { title: string; description: string }, i: number) => (
              <Reveal key={pillar.title} delay={i * 80}>
                <div className="rounded-card border border-line bg-void-surface p-8">
                  <h2 className="font-sans text-xl font-light tracking-tight text-text">{pillar.title}</h2>
                  <p className="mt-4 text-base leading-relaxed text-text-muted">{pillar.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-void py-24 md:py-32" aria-labelledby="about-distinction">
        <Container>
          <Reveal>
            <div className="rounded-card border border-line bg-void-surface p-8 md:p-14">
              <h2 id="about-distinction" className="max-w-2xl font-sans text-display-md text-balance text-text">
                {isIt ? 'La distinzione fondamentale' : 'The fundamental distinction'}
              </h2>
              <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-text-muted">
                {isIt
                  ? 'A differenza della maggior parte delle soluzioni IA nel settore sanitario, MindMedix AI è focalizzata esclusivamente sull’eccellenza operativa, non sulla diagnostica clinica.'
                  : 'Unlike most AI solutions in the healthcare sector, MindMedix AI is focused exclusively on operational excellence, not clinical diagnostics.'}
              </p>
              <div className="mt-12 grid gap-6 sm:grid-cols-2">
                <div className="rounded-card border border-line bg-void p-8">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{isIt ? 'Ambito non clinico' : 'Non-clinical scope'}</p>
                  <p className="mt-4 font-sans text-xl font-light tracking-tight text-text">{isIt ? 'Nessuna cartella clinica richiesta nel design iniziale' : 'No clinical records required in the initial design'}</p>
                </div>
                <div className="rounded-card border border-line bg-void p-8">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{isIt ? 'Focus operativo' : 'Operational focus'}</p>
                  <p className="mt-4 font-sans text-xl font-light tracking-tight text-text">{isIt ? 'Intelligence della forza lavoro' : 'Workforce intelligence'}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-void py-24 md:py-32" aria-labelledby="about-meta">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
            <div className="rounded-card border border-line bg-void-surface p-8 md:p-12">
              <h2 id="about-meta" className="font-sans text-2xl font-light tracking-tight text-text">
                {isIt ? 'La società' : 'The company'}
              </h2>
              <dl className="mt-10 space-y-8">
                {[
                  { label: t.location, value: t.locationValue },
                  { label: t.stage, value: t.stageValue },
                  { label: t.focus, value: t.focusValue },
                ].map((row) => (
                  <div key={row.label} className="border-b border-line pb-6">
                    <dt className="font-mono text-xs uppercase tracking-[0.14em] text-text-faint">{row.label}</dt>
                    <dd className="mt-3 font-sans text-xl font-light tracking-tight text-text">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Reveal delay={120}>
              <div className="rounded-card border border-line bg-void-surface p-8 md:p-12">
                <h2 className="font-sans text-2xl font-light tracking-tight text-text">
                  {isIt ? 'La missione' : 'The mission'}
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-text-muted">{t.p1}</p>
                <div className="mt-10">
                  <ButtonLink href={locale + '/contact?interest=pilot'} size="lg">
                    {isIt ? 'Richiedi un pilot ospedaliero' : 'Request a hospital pilot'}
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
      <Footer />
    </>
  )
}
