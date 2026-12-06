'use client'

import Image from 'next/image'
import { Container, SectionHeader, ButtonLink } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'
import { site } from '@/content/site'
import platformEn from '@/content/platform/en'
import platformIt from '@/content/platform/it'

const aboutStyles = `
  .mm-about-media { animation: mm-about-reveal 1s cubic-bezier(0.16, 1, 0.3, 1) both; }
  @keyframes mm-about-reveal {
    from { opacity: 0; transform: translateY(20px) scale(0.985); }
    to { opacity: 1; transform: none; }
  }
  .mm-about-image { animation: mm-about-drift 18s cubic-bezier(0.16, 1, 0.3, 1) both; }
  @keyframes mm-about-drift {
    from { transform: scale(1.02) translate3d(0, 0, 0); }
    to { transform: scale(1.07) translate3d(-1%, -0.5%, 0); }
  }
  @media (prefers-reduced-motion: reduce) {
    .mm-about-media, .mm-about-image { animation: none; }
  }
`

export default function AboutPage() {
  const { locale } = useLanguage()
  const isIt = locale === 'it'
  const workflow = isIt ? platformIt.workflow : platformEn.workflow

  const c = isIt
    ? {
        hero: {
          eyebrow: 'Chi siamo MindMedix AI',
          title: 'Costruire intelligenza per la complessità delle operazioni della forza lavoro ospedaliera.',
          lead:
            'MindMedix AI sta sviluppando un livello indipendente di decision intelligence della forza lavoro per aiutare gli ospedali a comprendere la pressione operativa, esplorare potenziali scenari e supportare decisioni più consapevoli sulla forza lavoro.',
          alt: 'Spazio di ricerca sanitaria moderno con pareti in vetro e luce naturale',
          primary: 'Esplora la piattaforma',
          secondary: 'Conosci il team',
        },
        why: {
          eyebrow: 'Perché esiste MindMedix',
          title: 'Le decisioni sulla forza lavoro richiedono contesto operativo connesso.',
          body:
            'Le decisioni ospedaliere sulla forza lavoro coinvolgono informazioni interconnesse su personale, turni, presenze, disponibilità e domanda operativa. I team devono comprendere come questi segnali si relazionino, esaminare possibili vincoli futuri e valutare alternative mantenendo l’autorità decisionale professionale.',
          note: 'Questa è la sfida che MindMedix si propone di affrontare. Non si presume che tutti gli ospedali abbiano problemi identici.',
        },
        approach: workflow,
        building: {
          eyebrow: 'Cosa stiamo costruendo',
          title: 'Un livello di intelligence indipendente, insieme ai sistemi esistenti.',
          body:
            'MindMedix AI sta sviluppando un livello indipendente di decision intelligence della forza lavoro, progettato per aiutare gli ospedali a comprendere la pressione operativa, esplorare potenziali scenari e supportare decisioni guidate dall’uomo. È pensato per completare i sistemi HR, di rostering e di gestione della forza lavoro, non per sostituirli.',
        },
        principles: {
          eyebrow: 'I nostri principi',
          title: 'Quattro principi guida.',
          items: [
            { title: 'Rilevanza operativa', body: 'Sviluppare attorno a domande operative reali e flussi ospedalieri concordati, completando i sistemi HR, di rostering e di gestione della forza lavoro senza sostituirli.' },
            { title: 'Chiarezza delle evidenze', body: 'Comunicare con chiarezza maturità, ipotesi, stato di validazione e limitazioni.' },
            { title: 'Supervisione umana', body: 'Fornire supporto analitico lasciando ai professionisti ospedalieri la responsabilità operativa e l’autorità decisionale.' },
            { title: 'Uso responsabile dei dati', body: 'Lavorare con dati operativi concordati, provenienza chiara e salvaguardie appropriate. Il design iniziale non intende richiedere cartelle cliniche a livello di paziente.' },
          ],
        },
        company: {
          eyebrow: 'Azienda e leadership',
          title: 'Una missione di prodotto focalizzata.',
          founderLabel: 'Founder & CEO',
          founderName: 'Sassi Hamdi',
          founderBody: 'MindMedix AI è guidata dal Founder & CEO Sassi Hamdi. Le informazioni aziendali pubblicate in questa pagina si limitano ai ruoli verificabili e alla direzione di prodotto.',
          founderLink: 'Profilo LinkedIn',
          teamLink: 'Vedi il team',
          note: 'Non vengono dichiarati team ampliati, affiliazioni istituzionali o endorsement ospedalieri non documentati.',
        },
        scope: {
          eyebrow: 'Ambito operativo previsto',
          title: 'Operazioni della forza lavoro, non diagnosi clinica.',
          body:
            'MindMedix è progettata per il contesto operativo della forza lavoro ospedaliera, non per la diagnosi o il trattamento clinico. Questa descrizione riflette l’ambito previsto e non costituisce una determinazione formale di classificazione normativa.',
          note: 'Il design iniziale è incentrato sulla forza lavoro e non intende richiedere cartelle cliniche a livello di paziente.',
        },
        status: {
          eyebrow: 'Stato dell’azienda',
          title: 'Sviluppo del prodotto in fasi successive.',
          body:
            'MindMedix si trova in una fase di sviluppo strutturato. Le capacità sono in prototipazione, sviluppo o validazione e non vengono presentate come deployment verificati. Invitiamo organizzazioni ospedaliere a valutare una partnership fondatrice di progettazione e una valutazione mirata.',
          items: [
            { label: 'Fase', value: 'Sviluppo del prodotto' },
            { label: 'Focus', value: 'Partnership con ospedali fondatori' },
            { label: 'Deployments', value: 'Nessun numero di clienti o implementazioni dichiarato' },
          ],
        },
        cta: {
          eyebrow: 'Collaborazione istituzionale',
          title: 'Discutere una partnership fondatrice di progettazione.',
          body: 'Una conversazione iniziale può esplorare una sfida operativa, un ambito dati concordato e una valutazione focalizzata, senza presupporre una partnership formale o un pilota garantito.',
          cta: 'Contatta il team',
        },
      }
    : {
        hero: {
          eyebrow: 'About MindMedix AI',
          title: 'Building intelligence for the complexity of hospital workforce operations.',
          lead:
            'MindMedix AI is developing an independent workforce decision-intelligence layer to help hospitals understand operational pressure, explore potential scenarios and support better-informed workforce decisions.',
          alt: 'Modern healthcare research workspace with glass partitions and natural daylight',
          primary: 'Explore the Platform',
          secondary: 'Meet the Team',
        },
        why: {
          eyebrow: 'Why MindMedix exists',
          title: 'Workforce decisions depend on connected operational context.',
          body:
            'Hospital workforce decisions involve interconnected information across staffing, rostering, attendance, availability and operational demand. Teams need to understand how these signals relate, examine possible future constraints and consider alternatives while retaining professional decision authority.',
          note: 'This is the problem MindMedix is being built to address. It does not assume that all hospitals have identical problems.',
        },
        approach: workflow,
        building: {
          eyebrow: 'What we are building',
          title: 'An independent intelligence layer, alongside existing systems.',
          body:
            'MindMedix AI is developing an independent workforce decision-intelligence layer designed to help hospitals understand operational pressure, explore potential scenarios and support human-led decisions. It is intended to complement HR, rostering and workforce-management systems rather than replace them.',
        },
        principles: {
          eyebrow: 'Our principles',
          title: 'Four guiding principles.',
          items: [
            { title: 'Operational relevance', body: 'Develop around real operational questions and agreed hospital workflows, complementing HR, rostering and workforce-management systems rather than replacing them.' },
            { title: 'Evidence clarity', body: 'Communicate product maturity, assumptions, validation status and limitations clearly.' },
            { title: 'Human oversight', body: 'Provide analytical support while hospital professionals retain operational responsibility and decision authority.' },
            { title: 'Responsible data use', body: 'Work with agreed operational data, clear provenance and appropriate safeguards. The initial design does not intend to require patient-level clinical records.' },
          ],
        },
        company: {
          eyebrow: 'Company and leadership',
          title: 'Led by a focused product mission.',
          founderLabel: 'Founder & CEO',
          founderName: 'Sassi Hamdi',
          founderBody: 'MindMedix AI is led by Founder & CEO Sassi Hamdi. Published company information is limited to verifiable roles and product direction.',
          founderLink: 'LinkedIn profile',
          teamLink: 'View the Team page',
          note: 'No larger team, institutional affiliations or hospital endorsements are claimed without documentation.',
        },
        scope: {
          eyebrow: 'Intended operational scope',
          title: 'Workforce operations, not clinical decision-making.',
          body:
            'MindMedix is being developed for hospital workforce operations rather than clinical diagnosis or treatment. This describes the intended scope and does not constitute a formal regulatory classification determination.',
          note: 'The initial design is workforce-focused and does not intend to require patient-level clinical records.',
        },
        status: {
          eyebrow: 'Company status',
          title: 'Staged product development.',
          body:
            'MindMedix is at a structured development stage. Capabilities are at prototype, development or validation stage and are not presented as verified deployments. We invite hospital organisations to discuss a founding hospital design partnership and a focused evaluation.',
          items: [
            { label: 'Stage', value: 'Product development' },
            { label: 'Focus', value: 'Founding hospital design partners' },
            { label: 'Deployments', value: 'No customer or deployment count claimed' },
          ],
        },
        cta: {
          eyebrow: 'Institutional collaboration',
          title: 'Discuss a founding hospital design partnership.',
          body: 'An initial conversation can explore an operational challenge, an agreed data scope and a focused evaluation, without assuming a formal partnership or a guaranteed pilot.',
          cta: 'Contact the team',
        },
      }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: aboutStyles }} />
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden bg-void pt-32 pb-20 md:pb-28" aria-labelledby="about-hero-title">
        <div aria-hidden="true" className="pointer-events-none absolute -left-[20%] -top-[20%] h-[520px] w-[520px] rounded-full bg-accent/5 blur-[120px]" />
        <Container className="relative">
          <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
            <Reveal>
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.hero.eyebrow}</p>
                <h1 id="about-hero-title" className="mt-6 font-sans text-display-lg text-balance text-text">
                  {c.hero.title}
                </h1>
                <p className="mt-8 max-w-xl text-lg font-light leading-relaxed text-text-muted md:text-xl">{c.hero.lead}</p>
                <div className="mt-12 flex flex-wrap items-center gap-4">
                  <ButtonLink href={`/${locale}/platform`} size="lg">{c.hero.primary}</ButtonLink>
                  <ButtonLink href={`/${locale}/team`} size="lg" variant="outline">{c.hero.secondary}</ButtonLink>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="mm-about-media relative aspect-[16/10] overflow-hidden rounded-card border border-white/15 bg-void-surface shadow-[0_40px_100px_-50px_rgba(0,0,0,0.95)]">
                <Image
                  src="/images/about/about-hero.webp"
                  alt={c.hero.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="mm-about-image object-cover"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-void/45 via-transparent to-transparent" />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Why MindMedix exists */}
      <section className="bg-void py-24 md:py-32" aria-labelledby="about-why">
        <Container>
          <Reveal>
            <div className="max-w-4xl rounded-card border border-line bg-void-surface p-8 md:p-12">
              <SectionHeader id="about-why" eyebrow={c.why.eyebrow} title={c.why.title} tone="dark" />
              <p className="mt-8 text-lg leading-relaxed text-text-muted">{c.why.body}</p>
              <p className="mt-6 border-t border-line pt-5 text-sm leading-relaxed text-text-muted">{c.why.note}</p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Our approach */}
      <section className="bg-paper py-24 md:py-32" aria-labelledby="about-approach">
        <Container>
          <SectionHeader
            id="about-approach"
            eyebrow={c.approach.eyebrow}
            title={c.approach.title}
            lead={c.approach.lead}
            tone="light"
          />
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.approach.stages.map((stage, i) => (
              <Reveal key={stage.name} delay={i * 60}>
                <div className="h-full rounded-card border border-line-light bg-paper-warm p-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-600">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-5 font-sans text-lg font-medium tracking-tight text-ink">{stage.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{stage.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-soft/70">{c.approach.note}</p>
        </Container>
      </section>

      {/* What we are building */}
      <section className="bg-void py-24 md:py-32" aria-labelledby="about-building">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <SectionHeader id="about-building" eyebrow={c.building.eyebrow} title={c.building.title} />
              <p className="mt-8 text-lg leading-relaxed text-text-muted">{c.building.body}</p>
            </Reveal>
            <Reveal delay={100}>
              <div className="h-full rounded-card border border-line bg-void-surface p-8 md:p-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal-critical">{c.scope.eyebrow}</p>
                <h3 className="mt-4 font-sans text-xl font-light tracking-tight text-text">{c.scope.title}</h3>
                <p className="mt-5 text-sm leading-relaxed text-text-muted">{c.scope.body}</p>
                <p className="mt-4 border-t border-line pt-5 text-sm leading-relaxed text-text-muted">{c.scope.note}</p>
                <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-signal-critical">{c.status.eyebrow}</p>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{c.status.body}</p>
                <dl className="mt-6 space-y-4 border-t border-line pt-6">
                  {c.status.items.map((row) => (
                    <div key={row.label}>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{row.label}</dt>
                      <dd className="mt-1 text-sm text-text">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Principles */}
      <section className="bg-paper py-24 md:py-32" aria-labelledby="about-principles">
        <Container>
          <SectionHeader id="about-principles" eyebrow={c.principles.eyebrow} title={c.principles.title} tone="light" />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {c.principles.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 60}>
                <div className="h-full rounded-card border border-line-light bg-paper-warm p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-600">0{i + 1}</p>
                  <h3 className="mt-4 font-sans text-lg font-medium tracking-tight text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Leadership */}
      <section className="bg-void py-24 md:py-32" aria-labelledby="about-company">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <SectionHeader id="about-company" eyebrow={c.company.eyebrow} title={c.company.title} />
            <Reveal delay={100}>
              <div className="rounded-card border border-line bg-void-surface p-8 md:p-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal-critical">{c.company.founderLabel}</p>
                <h3 className="mt-4 font-sans text-2xl font-light tracking-tight text-text">{c.company.founderName}</h3>
                <p className="mt-4 text-sm leading-relaxed text-text-muted">{c.company.founderBody}</p>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <a
                    href={site.socials.founderLinkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex font-mono text-[10px] uppercase tracking-[0.14em] text-accent-bright hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400"
                  >
                    {c.company.founderLink}
                  </a>
                  <ButtonLink href={`/${locale}/team`} variant="outline" size="sm">{c.company.teamLink}</ButtonLink>
                </div>
                <p className="mt-8 border-t border-line pt-5 text-xs leading-relaxed text-text-faint">{c.company.note}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Closing CTA */}
      <section className="bg-void py-24 md:py-32" aria-labelledby="about-cta">
        <Container>
          <Reveal>
            <div className="rounded-card bg-void-surface px-6 py-20 text-center md:py-28">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.cta.eyebrow}</p>
              <h2 id="about-cta" className="mx-auto mt-8 max-w-3xl font-sans text-display-md text-balance text-text">{c.cta.title}</h2>
              <p className="mx-auto mt-8 max-w-2xl text-lg text-text-muted">{c.cta.body}</p>
              <div className="mt-12">
                <ButtonLink href={`/${locale}/contact?interest=partnership`} size="lg">{c.cta.cta}</ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
      <Footer />
    </>
  )
}
