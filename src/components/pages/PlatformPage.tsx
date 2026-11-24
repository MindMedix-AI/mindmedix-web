'use client'

import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import Reveal from '@/components/motion/Reveal'
import { ButtonLink, Container } from '@/components/ui'
import WhoMindMedixServes from '@/components/sections/WhoMindMedixServes'
import IntegrationArchitecture from '@/components/sections/IntegrationArchitecture'
import PlatformCapabilities from '@/components/sections/PlatformCapabilities'
import HowItWorksFlow from '@/components/sections/HowItWorksFlow'
import ProductExperience from '@/components/sections/ProductExperience'
import HospitalUseCases from '@/components/sections/HospitalUseCases'
import AgencyCollaboration from '@/components/sections/AgencyCollaboration'
import SecurityResponsibility from '@/components/sections/SecurityResponsibility'
import ResearchEvidence from '@/components/sections/ResearchEvidence'
import PilotProgramme from '@/components/sections/PilotProgramme'
import FaqSection from '@/components/sections/FaqSection'
import FinalCta from '@/components/sections/FinalCta'
import { useLanguage } from '@/context/LanguageContext'

export default function PlatformPage() {
  const { locale } = useLanguage()
  const isEn = locale === 'en'

  return (
    <>
      <Nav />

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
        <div
          aria-hidden="true"
          className="absolute inset-0 md:hidden"
          style={{ background: 'rgba(10,11,10,0.56)' }}
        />

        <Container className="relative">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">
              {isEn ? 'The Platform' : 'La Piattaforma'}
            </p>
            <h1
              id="platform-hero-title"
              className="mt-6 max-w-4xl font-sans text-display-lg text-balance text-text"
            >
              {isEn
                ? 'Hospital Workforce Intelligence & Orchestration.'
                : 'Intelligenza e orchestrazione della forza lavoro ospedaliera.'}
            </h1>
            <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-text-muted">
              {isEn
                ? 'MindMedix connects workforce data to predictive intelligence, capacity planning, and coordinated staffing workflows alongside the systems hospitals already use. It is an intelligence layer for operational leaders, not a replacement for existing HR or rostering infrastructure.'
                : 'MindMedix collega i dati della forza lavoro all’intelligenza predittiva, alla pianificazione della capacità e ai flussi di coordinamento del personale accanto ai sistemi che gli ospedali utilizzano già. È un livello di intelligenza per i responsabili operativi, non una sostituzione dell’infrastruttura HR o di pianificazione turni esistente.'}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href={`/${locale}/contact?interest=pilot`} size="lg">
                {isEn ? 'Request a Hospital Pilot' : 'Richiedi un Pilot Ospedaliero'}
              </ButtonLink>
              <ButtonLink href="#platform-architecture" size="lg" variant="outline">
                {isEn ? 'Explore the architecture' : 'Esplora l’architettura'}
              </ButtonLink>
            </div>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
              {isEn
                ? 'Operational intelligence · Human-led decisions · Alongside existing systems'
                : 'Intelligenza operativa · Decisioni guidate dall’uomo · Accanto ai sistemi esistenti'}
            </p>
          </Reveal>
        </Container>
      </section>

      <WhoMindMedixServes />
      <div id="platform-architecture">
        <IntegrationArchitecture />
      </div>
      <PlatformCapabilities />
      <HowItWorksFlow />
      <ProductExperience />
      <HospitalUseCases />
      <AgencyCollaboration />
      <SecurityResponsibility />
      <ResearchEvidence />
      <PilotProgramme />
      <FaqSection />
      <FinalCta />
      <Footer />
    </>
  )
}
