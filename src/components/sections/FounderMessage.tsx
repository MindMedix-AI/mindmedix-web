'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

export default function FounderMessage() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.founder

  const principles = locale === 'it'
    ? [
        { label: 'Certezza sui dati', note: 'Decisioni basate su evidenze, non su congetture' },
        { label: 'Rispetto del personale', note: 'La tecnologia supporta le persone, non le sostituisce' },
        { label: 'Trasparenza', note: 'Metodologia e limitazioni pubblicate apertamente' },
      ]
    : [
        { label: 'Data certainty', note: 'Decisions grounded in evidence, not conjecture' },
        { label: 'Respect for staff', note: 'Technology supports people, it does not replace them' },
        { label: 'Transparency', note: 'Methodology and limitations published openly' },
      ]

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="founder-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          {/* Left column: founder identity + principles */}
          <div className="flex flex-col gap-8">
            <SectionHeader eyebrow={c.label} title={c.title} />
            <Reveal delay={120}>
              <div className="rounded-card border border-line bg-void-surface p-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-line-strong bg-void font-sans text-xl font-light tracking-tight text-text">
                    SH
                  </div>
                  <div>
                    <p className="font-sans text-lg font-light tracking-tight text-text">{c.affiliation}</p>
                    <p className="mt-1 text-sm text-text-muted">{c.role}</p>
                  </div>
                </div>
                <div className="mt-8 border-t border-line pt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
                    {locale === 'it' ? 'Fondatore & CEO' : 'Founder & CEO'}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-text-muted">
                    {locale === 'it'
                      ? 'MindMedix AI nasce dalla necessità di stabilizzare le operazioni ospedaliere europee attraverso dati certi, non congetture.'
                      : 'MindMedix AI was founded to stabilise European hospital operations through certain data, not conjecture.'}
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={240}>
              <div className="rounded-card border border-line bg-void-surface p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
                  {locale === 'it' ? 'Principi fondanti' : 'Founding principles'}
                </p>
                <ul className="mt-5 space-y-4">
                  {principles.map((p) => (
                    <li key={p.label} className="flex items-start gap-3">
                      <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <div>
                        <p className="text-sm font-medium text-text">{p.label}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-text-muted">{p.note}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Right column: editorial quote */}
          <Reveal delay={160}>
            <div className="relative">
              <div aria-hidden className="pointer-events-none absolute -left-4 top-0 font-sans text-[120px] font-light leading-none text-line/40 select-none md:-left-8 md:text-[180px]">
                &ldquo;
              </div>
              <blockquote className="relative rounded-card border border-line bg-void-surface p-10 md:p-14">
                <p className="relative font-sans text-2xl font-light leading-relaxed tracking-tight text-text md:text-3xl">
                  {c.message}
                </p>
                <footer className="mt-10 flex items-center gap-4 border-t border-line pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-void font-sans text-sm font-light tracking-tight text-text">
                    SH
                  </div>
                  <div>
                    <p className="font-sans text-base font-medium tracking-tight text-text">{c.affiliation}</p>
                    <p className="mt-0.5 text-sm text-text-muted">{c.role}</p>
                  </div>
                </footer>
              </blockquote>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
