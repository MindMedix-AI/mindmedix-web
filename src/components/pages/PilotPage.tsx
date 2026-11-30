'use client'

import Image from 'next/image'
import { Container, SectionHeader, ButtonLink } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'

const foundingStyles = `
  .mm-founding-media { animation: mm-founding-reveal 1s cubic-bezier(0.16, 1, 0.3, 1) both; }
  @keyframes mm-founding-reveal {
    from { opacity: 0; transform: translateY(20px) scale(0.985); }
    to { opacity: 1; transform: none; }
  }
  .mm-founding-image { animation: mm-founding-drift 18s cubic-bezier(0.16, 1, 0.3, 1) both; }
  @keyframes mm-founding-drift {
    from { transform: scale(1.02) translate3d(0, 0, 0); }
    to { transform: scale(1.07) translate3d(-1%, -0.5%, 0); }
  }
  @media (prefers-reduced-motion: reduce) {
    .mm-founding-media, .mm-founding-image { animation: none; }
  }
`

export default function PilotPage() {
  const { locale } = useLanguage()
  const isIt = locale === 'it'

  const c = isIt
    ? {
        heroEyebrow: 'Partnership con gli ospedali fondatori',
        heroTitle: 'Contribuisci a plasmare il futuro della decision intelligence sulla forza lavoro ospedaliera.',
        heroLead: 'Invitiamo gli ospedali a esplorare una partnership di progettazione focalizzata: identificare una sfida operativa sulla forza lavoro, concordare un ambito di dati adatto e valutare come l’intelligence predittiva e l’analisi degli scenari possano supportare decisioni più consapevoli.',
        heroAlt: 'Professionisti ospedalieri che esaminano insieme materiali di pianificazione della forza lavoro in una sala riunioni di un ospedale moderno',
        heroCta: 'Discuti una partnership con gli ospedali fondatori',
        whyLabel: 'Perché una partnership fondatrice',
        whyTitle: 'Costruire con il contesto ospedaliero, non intorno ad esso.',
        whyBody: 'Le decisioni sulla forza lavoro ospedaliera sono complesse, sensibili al contesto e guidate dall’uomo. Una partnership fondatrice di progettazione crea uno spazio strutturato per allineare il prodotto alle reali esigenze operative, alla governance e ai flussi decisionali ospedalieri.',
        partnershipLabel: 'Cosa significa la partnership',
        partnershipTitle: 'Collaborazione strutturata, ambito concordato insieme.',
        partnershipCards: [
          { title: 'Collaborazione istituzionale precoce', body: 'Un dialogo strutturato tra MindMedix e gli stakeholder ospedalieri sulle sfide operative e sull’idoneità a una partnership fondatrice di progettazione.' },
          { title: 'Contributo ai flussi di prodotto', body: 'Le organizzazioni partner contribuiscono con requisiti operativi, feedback sui flussi e contesto decisionale.' },
          { title: 'Pianificazione della valutazione', body: 'Obiettivi, criteri di successo e ambito di una valutazione ospedaliera focalizzata vengono definiti insieme, con revisione strutturata.' },
          { title: 'Decisione guidata dall’ospedale', body: 'La partecipazione, l’ambito e i prossimi passi sono concordati individualmente; l’ospedale mantiene l’autorità decisionale.' },
        ],
        contributeLabel: 'Contributo reciproco',
        contributeTitle: 'Cosa apporta ciascuna parte.',
        hospitalTitle: 'Cosa contribuisce l’ospedale',
        hospitalItems: [
          'Competenza operativa e contesto della forza lavoro.',
          'Requisiti sui flussi e priorità operative.',
          'Feedback strutturato durante la collaborazione.',
          'Input per la valutazione e revisione con gli stakeholder.',
        ],
        mindTitle: 'Cosa contribuisce MindMedix',
        mindItems: [
          'Competenze di prodotto, dati e decision intelligence.',
          'Un processo di valutazione strutturato e trasparente.',
          'Configurazione dell’ambito di collaborazione concordato.',
          'Documentazione dei risultati, dei limiti e dei prossimi passi.',
        ],
        exploreLabel: 'Aree di esplorazione',
        exploreTitle: 'Sfide operative da esplorare insieme.',
        exploreItems: [
          'Anticipare la pressione sulla forza lavoro tra reparti e turni.',
          'Comprendere la domanda operativa rispetto alla capacità disponibile.',
          'Valutare scenari di staffing con vincoli operativi.',
          'Supportare il coordinamento strutturato e la revisione guidata dall’uomo.',
        ],
        processLabel: 'Come funziona la collaborazione',
        processTitle: 'Un processo chiaro, concordato insieme.',
        steps: [
          { title: 'Conversazione iniziale', body: 'Discutere contesto operativo, priorità e idoneità reciproca a una partnership fondatrice di progettazione.' },
          { title: 'Accordo sulla partnership', body: 'Definire ambito operativo, requisiti dei dati, salvaguardie e governance prima di qualsiasi attività di valutazione.' },
          { title: 'Valutazione ospedaliera focalizzata', body: 'Lavorare insieme su flussi rilevanti, obiettivi di valutazione e criteri di successo concordati.' },
          { title: 'Feedback e revisione', body: 'Raccogliere feedback strutturato, rivedere risultati e limiti con gli stakeholder ospedalieri.' },
          { title: 'Risultati e prossimi passi', body: 'Documentare i risultati e decidere insieme se continuare, estendere o fermarsi.' },
        ],
        note: 'Una conversazione iniziale non costituisce una partnership fondatrice di progettazione e una valutazione ospedaliera focalizzata viene concordata separatamente. L’ambito e la partecipazione sono definiti individualmente; l’invio di una richiesta non concede automaticamente una valutazione.',
        ctaLabel: 'Avvia una conversazione',
        ctaTitle: 'Esplora una partnership fondatrice di progettazione con MindMedix.',
        ctaBody: 'Se la tua organizzazione è interessata a contribuire alla decision intelligence della forza lavoro ospedaliera, parliamo di una valutazione ospedaliera focalizzata.',
        cta: 'Discuti una partnership fondatrice di progettazione',
      }
    : {
        heroEyebrow: 'Founding Hospital Design Partnership',
        heroTitle: 'Help shape the future of hospital workforce intelligence.',
        heroLead: 'We are inviting hospitals to explore a focused design partnership: identifying an operational workforce challenge, agreeing on a suitable data scope, and evaluating how predictive intelligence and scenario analysis could support better-informed decisions.',
        heroAlt: 'Hospital professionals reviewing workforce planning materials together in a modern hospital meeting room',
        heroCta: 'Discuss a Founding Hospital Partnership',
        whyLabel: 'Why a founding partnership',
        whyTitle: 'Build with hospital context, not around it.',
        whyBody: 'Hospital workforce decisions are complex, context-sensitive, and human-led. A founding design partnership creates a structured space to align the product with real operational needs, governance, and hospital decision workflows.',
        partnershipLabel: 'What the partnership means',
        partnershipTitle: 'Structured collaboration, with scope agreed together.',
        partnershipCards: [
          { title: 'Early institutional collaboration', body: 'A structured dialogue between MindMedix and hospital stakeholders on workforce challenges and mutual fit for a founding hospital design partnership.' },
          { title: 'Input into product workflows', body: 'Partner organisations contribute operational requirements, workflow feedback, and decision context.' },
          { title: 'Joint evaluation planning', body: 'Objectives, success criteria and scope for a focused hospital evaluation are defined together, with structured review.' },
          { title: 'Hospital-led decision-making', body: 'Participation, scope, and next steps are agreed individually; the hospital retains decision authority.' },
        ],
        contributeLabel: 'Mutual contribution',
        contributeTitle: 'What each side brings.',
        hospitalTitle: 'What hospitals contribute',
        hospitalItems: [
          'Operational expertise and workforce context.',
          'Workflow requirements and operational priorities.',
          'Structured feedback during collaboration.',
          'Evaluation input and stakeholder review.',
        ],
        mindTitle: 'What MindMedix contributes',
        mindItems: [
          'Product, data, and decision-intelligence expertise.',
          'A structured and transparent evaluation process.',
          'Configuration of the agreed collaboration scope.',
          'Documentation of findings, limitations, and next steps.',
        ],
        exploreLabel: 'Areas to explore',
        exploreTitle: 'Operational challenges to explore together.',
        exploreItems: [
          'Anticipating workforce pressure across wards and shifts.',
          'Understanding operational demand versus available workforce capacity.',
          'Evaluating staffing scenarios against operational constraints.',
          'Supporting structured coordination and human-led review.',
        ],
        processLabel: 'How collaboration works',
        processTitle: 'A clear process, agreed together.',
        steps: [
          { title: 'Initial conversation', body: 'Discuss the operational context, priorities and mutual fit for a founding hospital design partnership.' },
          { title: 'Agree the partnership', body: 'Agree operational focus, data requirements, safeguards and governance before any evaluation activity.' },
          { title: 'Focused hospital evaluation', body: 'Work together on relevant workflows, evaluation objectives and jointly agreed success criteria.' },
          { title: 'Feedback and review', body: 'Collect structured feedback and review findings and limitations with hospital stakeholders.' },
          { title: 'Findings and next steps', body: 'Document outcomes and decide together whether to continue, extend, or stop.' },
        ],
        note: 'An initial conversation does not create a founding hospital design partnership, and a focused hospital evaluation is agreed separately. Partnership scope and participation are agreed individually; submitting an enquiry does not automatically grant an evaluation.',
        ctaLabel: 'Start a conversation',
        ctaTitle: 'Explore a founding hospital design partnership with MindMedix.',
        ctaBody: 'If your organisation is interested in helping shape hospital workforce decision intelligence, we welcome a conversation about a focused hospital evaluation.',
        cta: 'Discuss a founding hospital design partnership',
      }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: foundingStyles }} />
      <Nav />
      <section className="relative overflow-hidden bg-void pt-32 pb-20 md:pb-28" aria-labelledby="founding-hero-title">
        <div aria-hidden="true" className="pointer-events-none absolute -left-[20%] -top-[20%] h-[520px] w-[520px] rounded-full bg-accent/5 blur-[120px]" />
        <Container className="relative">
          <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
            <Reveal>
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.heroEyebrow}</p>
                <h1 id="founding-hero-title" className="mt-6 font-sans text-display-lg text-balance text-text">
                  {c.heroTitle}
                </h1>
                <p className="mt-8 max-w-xl text-lg font-light leading-relaxed text-text-muted md:text-xl">{c.heroLead}</p>
                <div className="mt-12">
                  <ButtonLink href={`/${locale}/contact?interest=partnership`} size="lg">
                    {c.heroCta}
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="mm-founding-media relative aspect-[16/10] overflow-hidden rounded-card border border-white/15 bg-void-surface shadow-[0_40px_100px_-50px_rgba(0,0,0,0.95)]">
                <Image
                  src="/images/founding/founding-hero.webp"
                  alt={c.heroAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="mm-founding-image object-cover"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-void/40 via-transparent to-transparent" />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-void py-24 md:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
            <SectionHeader eyebrow={c.whyLabel} title={c.whyTitle} lead={c.whyBody} />
            <div className="grid gap-4 sm:grid-cols-2">
              {c.partnershipCards.map((card, i) => (
                <Reveal key={card.title} delay={i * 70}>
                  <div className="h-full rounded-card border border-line bg-void-surface p-6">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">0{i + 1}</p>
                    <h3 className="mt-4 font-sans text-lg font-medium tracking-tight text-text">{card.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">{card.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <Container>
          <SectionHeader eyebrow={c.contributeLabel} title={c.contributeTitle} tone="light" />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {[{ title: c.hospitalTitle, items: c.hospitalItems }, { title: c.mindTitle, items: c.mindItems }].map((col, i) => (
              <Reveal key={col.title} delay={i * 90}>
                <div className="h-full rounded-card border border-line-light bg-paper-warm p-8">
                  <h3 className="font-sans text-xl font-light tracking-tight text-ink">{col.title}</h3>
                  <ul className="mt-6 space-y-3">
                    {col.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-soft/80">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-void py-24 md:py-32">
        <Container>
          <SectionHeader eyebrow={c.exploreLabel} title={c.exploreTitle} />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {c.exploreItems.map((item, i) => (
              <Reveal key={item} delay={i * 70}>
                <div className="rounded-card border border-line bg-void-surface p-6">
                  <div className="flex gap-4">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">0{i + 1}</span>
                    <p className="text-base leading-relaxed text-text-muted">{item}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <Container>
          <SectionHeader eyebrow={c.processLabel} title={c.processTitle} tone="light" />
          <div className="mt-14 grid gap-4 md:grid-cols-5">
            {c.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 80}>
                <div className="h-full rounded-card border border-line-light bg-paper-warm p-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent/80">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-4 font-sans text-base font-medium tracking-tight text-ink">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-soft/70">{c.note}</p>
        </Container>
      </section>

      <section className="bg-void py-24 md:py-32">
        <Container>
          <div className="rounded-card bg-void-surface px-6 py-20 text-center md:py-28">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.ctaLabel}</p>
            <h2 className="mx-auto mt-8 max-w-3xl font-sans text-display-md text-balance text-text">{c.ctaTitle}</h2>
            <p className="mx-auto mt-8 max-w-2xl text-lg text-text-muted">{c.ctaBody}</p>
            <div className="mt-12">
              <ButtonLink href={`/${locale}/contact?interest=partnership`} size="lg">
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
