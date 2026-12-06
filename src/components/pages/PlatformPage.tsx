'use client'

import { useId, useState } from 'react'
import Link from 'next/link'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import Reveal from '@/components/motion/Reveal'
import { ButtonLink, Container, SectionHeader } from '@/components/ui'
import WhoMindMedixServes from '@/components/sections/WhoMindMedixServes'
import PlatformArchitecture from '@/components/platform/PlatformArchitecture'
import CapabilityExplorer from '@/components/platform/CapabilityExplorer'
import PlatformWorkflow from '@/components/platform/PlatformWorkflow'
import PlatformWorkspace from '@/components/platform/PlatformWorkspace'
import { platformEn } from '@/content/platform/en'
import { platformIt } from '@/content/platform/it'
import { useLanguage } from '@/context/LanguageContext'

function PlatformFaqItem({ q, a, index, defaultOpen = false }: { q: string; a: string; index: number; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const baseId = useId()
  const buttonId = `${baseId}-button`
  const panelId = `${baseId}-panel`

  return (
    <div className="rounded-card border border-line bg-void-surface p-6">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="flex w-full items-start gap-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent/80">{String(index + 1).padStart(2, '0')}</span>
          <span className="flex-1 font-sans text-base font-medium tracking-tight text-text">{q}</span>
          <span
            aria-hidden="true"
            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-line text-text-muted transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
        <p className="mt-4 text-sm leading-relaxed text-text-muted">{a}</p>
      </div>
    </div>
  )
}

export default function PlatformPage() {
  const { locale } = useLanguage()
  const isIt = locale === 'it'
  const c = (isIt ? platformIt : platformEn)

  return (
    <>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <section
          className="relative min-h-[88vh] overflow-hidden bg-void pt-32 pb-16 md:pt-40 md:pb-24"
          aria-labelledby="platform-hero-title"
          style={{
            backgroundImage: 'url(/platform-hero-hospital.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(10,11,10,0.92) 0%, rgba(10,11,10,0.84) 42%, rgba(10,11,10,0.58) 72%, rgba(10,11,10,0.36) 100%)',
            }}
          />
          <div aria-hidden="true" className="absolute inset-0 md:hidden" style={{ background: 'rgba(10,11,10,0.56)' }} />
          <Container className="relative">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.hero.eyebrow}</p>
              <h1 id="platform-hero-title" className="mt-6 max-w-4xl font-sans text-display-lg text-balance text-text">
                {c.hero.title}
              </h1>
              <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-text-muted">{c.hero.lead}</p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <ButtonLink href={`/${locale}/pilot`} size="lg">{c.hero.primary}</ButtonLink>
                <ButtonLink href="#platform-architecture" size="lg" variant="outline">{c.hero.secondary}</ButtonLink>
              </div>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{c.hero.note}</p>
            </Reveal>
          </Container>
        </section>

        <WhoMindMedixServes />

        <div id="platform-architecture">
          <PlatformArchitecture content={c.architecture} />
        </div>

        <CapabilityExplorer
          eyebrow={isIt ? 'Capacità analitiche' : 'Analytical capabilities'}
          title={isIt ? 'Quattro capacità, tre motori analitici e un livello di supporto trasversale.' : 'Four capabilities, three analytical engines and one cross-cutting support layer.'}
          lead={isIt
            ? 'Le tre capacità analitiche sono volte a generare output analitici. L’Analista della Forza Lavoro Assistito da IA è progettato per interpretare e preparare tali output per la revisione ospedaliera.'
            : 'The three analytical capabilities are intended to generate analytical outputs. The AI-Assisted Workforce Analyst is designed to interpret and prepare those outputs for hospital review.'}
          capabilities={c.capabilities}
          labels={{
            select: isIt ? 'Seleziona una capacità per esaminarne i dettagli.' : 'Select a capability to inspect its details.',
            question: isIt ? 'Domanda operativa' : 'Operational question',
            inputs: isIt ? 'Input potenziali' : 'Potential inputs',
            approach: isIt ? 'Approccio analitico' : 'Analytical approach',
            outputs: isIt ? 'Output previsti' : 'Intended outputs',
            relevance: isIt ? 'Rilevanza ospedaliera' : 'Hospital relevance',
            maturity: isIt ? 'Maturità' : 'Maturity',
            limits: isIt ? 'Limitazioni' : 'Limitations',
          }}
        />

        <PlatformWorkflow content={c.workflow} />

        <PlatformWorkspace
          content={c.workspace}
          labels={{
            illustrative: isIt ? 'Illustrazione' : 'Illustrative',
            maturity: isIt ? 'Maturità' : 'Maturity',
          }}
        />

        {/* Operational applications */}
        <section className="bg-void py-24 md:py-32" aria-labelledby="platform-applications-title">
          <Container>
            <SectionHeader
              id="platform-applications-title"
              eyebrow={c.applications.eyebrow}
              title={c.applications.title}
              lead={c.applications.lead}
            />
            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {c.applications.items.map((item, i) => (
                <Reveal key={item.question} delay={i * 60}>
                  <div className="h-full rounded-card border border-line bg-void-surface p-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent/80">{String(i + 1).padStart(2, '0')}</p>
                    <h3 className="mt-4 font-sans text-base font-medium tracking-tight text-text">{item.question}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">{item.answer}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* Existing-system compatibility */}
        <section className="bg-paper py-24 md:py-32" aria-labelledby="platform-compatibility-title">
          <Container>
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <SectionHeader
                id="platform-compatibility-title"
                eyebrow={c.compatibility.eyebrow}
                title={c.compatibility.title}
                lead={c.compatibility.lead}
                tone="light"
              />
              <Reveal delay={100}>
                <div className="h-full rounded-card border border-line-light bg-paper-warm p-6 md:p-8">
                  <ul className="space-y-3">
                    {c.compatibility.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink-soft/80">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link href={`/${locale}/integrations`} className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-accent hover:text-accent/80">
                      {c.compatibility.cta}
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* Governance, maturity and evidence */}
        <section className="bg-void py-24 md:py-32" aria-labelledby="platform-governance-title">
          <Container>
            <SectionHeader
              id="platform-governance-title"
              eyebrow={c.governance.eyebrow}
              title={c.governance.title}
              lead={c.governance.lead}
            />
            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {c.governance.points.map((point, i) => (
                <Reveal key={point.title} delay={i * 60}>
                  <div className="h-full rounded-card border border-line bg-void-surface p-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal-critical">{String(i + 1).padStart(2, '0')}</p>
                    <h3 className="mt-4 font-sans text-base font-medium tracking-tight text-text">{point.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">{point.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href={`/${locale}/security`} className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-bright hover:text-accent">{c.governance.security}</Link>
              <Link href={`/${locale}/research`} className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-bright hover:text-accent">{c.governance.research}</Link>
            </div>
          </Container>
        </section>

        {/* Future ecosystem extension */}
        <section className="bg-paper py-24 md:py-32" aria-labelledby="platform-ecosystem-title">
          <Container>
            <Reveal>
              <div className="max-w-4xl rounded-card border border-line-light bg-paper-warm p-8 md:p-12">
                <SectionHeader
                  id="platform-ecosystem-title"
                  eyebrow={c.ecosystem.eyebrow}
                  title={c.ecosystem.title}
                  lead={c.ecosystem.lead}
                  tone="light"
                />
                <p className="mt-6 text-xs leading-relaxed text-ink-soft/65">{c.ecosystem.note}</p>
                <div className="mt-8">
                  <Link href={`/${locale}/staffing`} className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-accent hover:text-accent/80">
                    {c.ecosystem.cta}
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </Link>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>

        {/* Platform FAQ */}
        <section className="bg-void py-24 md:py-32" aria-labelledby="platform-faq-title">
          <Container>
            <SectionHeader id="platform-faq-title" eyebrow={c.faq.eyebrow} title={c.faq.title} />
            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {c.faq.items.map((item, i) => (
                <Reveal key={item.q} delay={i * 40}>
                  <PlatformFaqItem q={item.q} a={item.a} index={i} defaultOpen={i === 0} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* Founding hospital evaluation CTA */}
        <section className="bg-paper py-24 md:py-32" aria-labelledby="platform-cta-title">
          <Container>
            <Reveal>
              <div
                className="relative overflow-hidden rounded-card border border-white/15 p-8 md:p-12 text-center"
                style={{
                  backgroundImage: 'url(/platform-hero-hospital.jpeg)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{ background: 'rgba(10,11,10,0.88)' }}
                />
                <div className="relative">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.cta.eyebrow}</p>
                  <h2 id="platform-cta-title" className="mx-auto mt-6 max-w-3xl font-sans text-display-md text-balance text-text">{c.cta.title}</h2>
                  <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#dfe5df]">{c.cta.body}</p>
                  <div className="mt-10">
                    <ButtonLink href={`/${locale}/pilot`} variant="primary" className="border-paper bg-paper text-ink hover:bg-paper-soft focus-visible:outline-white" size="lg">{c.cta.cta}</ButtonLink>
                  </div>
                  <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-[#b8bfb8]">{c.cta.note}</p>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
