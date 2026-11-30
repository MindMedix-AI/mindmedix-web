'use client'

import { Container, SectionHeader, ButtonLink } from '@/components/ui'
import PageHero from '@/components/pages/PageHero'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'

export default function DemoPage() {
  const { locale } = useLanguage()
  const isIt = locale === 'it'

  return (
    <>
      <Nav />
      <PageHero
        eyebrow={isIt ? 'Product experience' : 'Product experience'}
        title={isIt ? 'L’esperienza prodotto illustrativa.' : 'The illustrative product experience.'}
        lead={isIt
          ? 'La precedente demo con valori di prestazione non è più pubblicata. L’attuale esperienza prodotto usa dati illustrativi fittizi e si trova nella pagina Piattaforma.'
          : 'The earlier demonstration containing performance figures is no longer published. The current product experience uses fictional illustrative data and is available on the Platform page.'}
      />

      <section className="bg-void py-24 md:py-32" aria-labelledby="demo-notice">
        <Container>
          <RevealNotice>
            <div id="demo-notice">
              <SectionHeader
                title={isIt ? 'Una valutazione va concordata con l’ospedale.' : 'An evaluation must be agreed with the hospital.'}
                lead={isIt
                  ? 'MindMedix sta sviluppando capacità analitiche a diversi stadi di maturità. Non vengono pubblicate previsioni validate, soglie di rischio garantite o risultati di deployment.'
                  : 'MindMedix is developing analytical capabilities at different maturity stages. No validated forecasts, guaranteed risk thresholds or deployment outcomes are published here.'}
              />
              <div className="mt-10 flex flex-wrap gap-4">
                <ButtonLink href={`/${locale}/platform`} size="lg">
                  {isIt ? 'Vedi la piattaforma' : 'View the platform'}
                </ButtonLink>
                <ButtonLink href={`/${locale}/contact?interest=partnership`} size="lg" variant="outline">
                  {isIt ? 'Discuti una valutazione' : 'Discuss an evaluation'}
                </ButtonLink>
              </div>
              <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
                {isIt
                  ? 'Dati illustrativi fittizi · Nessun dato ospedaliero reale'
                  : 'Fictional illustrative data · No real hospital data'}
              </p>
            </div>
          </RevealNotice>
        </Container>
      </section>
      <Footer />
    </>
  )
}

function RevealNotice({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-card border border-line bg-void-surface p-8 md:p-12">
      {children}
    </div>
  )
}
