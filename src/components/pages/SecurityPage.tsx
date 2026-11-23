'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import PageHero from '@/components/pages/PageHero'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'

export default function SecurityPage() {
  const { locale } = useLanguage()
  return (
    <>
      <Nav />
      <PageHero
        eyebrow="Security, Privacy & Responsible AI"
        title="Operational intelligence, governed by design."
        lead="MindMedix operates as an intelligence layer for hospital workforce operations. Security, privacy and responsible-AI positioning are designed into the platform, not added afterwards."
      />

      <section className="bg-void py-24 md:py-32" aria-labelledby="security-items">
        <Container>
          <SectionHeader eyebrow="Governance" title="Principles" />
          <div className="mt-20 grid gap-6 md:grid-cols-2">
            {[
              { title: 'Privacy first', body: 'Operational metadata only — no clinical data.' },
              { title: 'EU data context', body: 'Processing within European regulatory frameworks.' },
              { title: 'Human in the loop', body: 'Decisions remain with operational leadership.' },
              { title: 'Responsible AI', body: 'Governance, auditability and oversight.' },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="rounded-card border border-line bg-void-surface p-8">
                  <h2 className="font-sans text-xl font-light tracking-tight text-text">{item.title}</h2>
                  <p className="mt-4 text-base leading-relaxed text-text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-12 flex flex-wrap gap-4">
              <a href={`/${locale}/privacy`} className="rounded-pill border border-line-strong px-8 py-4 text-base font-medium text-text transition duration-slow ease-out hover:border-line-stronger hover:bg-white/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3">
                Privacy policy
              </a>
              <a href={`/${locale}/terms`} className="rounded-pill border border-line-strong px-8 py-4 text-base font-medium text-text transition duration-slow ease-out hover:border-line-stronger hover:bg-white/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3">
                Terms of service
              </a>
            </div>
          </Reveal>
        </Container>
      </section>
      <Footer />
    </>
  )
}
