'use client'

import Image from 'next/image'
import { Container, SectionHeader, ButtonLink } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'

const researchStyles = `
  .mm-research-media { animation: mm-research-reveal 1s cubic-bezier(0.16, 1, 0.3, 1) both; }
  @keyframes mm-research-reveal {
    from { opacity: 0; transform: translateY(20px) scale(0.985); }
    to { opacity: 1; transform: none; }
  }
  .mm-research-image { animation: mm-research-drift 18s cubic-bezier(0.16, 1, 0.3, 1) both; }
  @keyframes mm-research-drift {
    from { transform: scale(1.02) translate3d(0, 0, 0); }
    to { transform: scale(1.07) translate3d(-1%, -0.5%, 0); }
  }
  @media (prefers-reduced-motion: reduce) {
    .mm-research-media, .mm-research-image { animation: none; }
  }
`

export default function ResearchPage() {
  const { locale } = useLanguage()
  const isIt = locale === 'it'

  const c = isIt
    ? {
        hero: {
          eyebrow: 'Ricerca ed evidenze',
          title: 'Evidenze prima delle affermazioni. Intelligenza attraverso la valutazione.',
          lead:
            'Il nostro approccio alla decision intelligence della forza lavoro ospedaliera si basa su metodi trasparenti, dati definiti con cura e valutazione in contesti operativi reali.',
          alt: 'Ricercatori al lavoro in un moderno laboratorio di ricerca sanitaria con luce naturale',
          note: 'Distinguiano ricerca pubblicata, maturità attuale del prodotto, dimostrazioni illustrative e future valutazioni specifiche per ospedale. Le affermazioni sulle prestazioni vengono pubblicate solo quando supportate da evidenze documentate e verificabili.',
          cta: 'Esplora il programma',
        },
        status: {
          eyebrow: 'Stato attuale delle evidenze',
          title: 'Distinguere maturità, evidenza e dimostrazione.',
          lead: 'Le diverse fasi di sviluppo non implicano una distribuzione in produzione o una validazione completata.',
          stages: [
            { name: 'Intelligenza Predittiva della Forza Lavoro', maturity: 'Prototipo', meaning: 'Fase iniziale di prototipazione volta a esplorare metodi adatti a partire da dati concordati.' },
            { name: 'Insights sulla Pressione e sulla Resilienza della Forza Lavoro', maturity: 'In sviluppo / in validazione', meaning: 'Capacità in costruzione e valutazione, con analisi aggregate ancora soggette a verifica.' },
            { name: 'Simulazione degli Scenari della Forza Lavoro', maturity: 'In validazione', meaning: 'Approccio di confronto scenario in fase di valutazione rispetto a ipotesi e vincoli espliciti.' },
            { name: 'Analista della Forza Lavoro Assistito da IA', maturity: 'Concetto / in sviluppo', meaning: 'Assistente trasversale pianificato per interpretare output approvati e preparare materiale per la revisione umana.' },
          ],
          performanceTitle: 'Evidenze sulle prestazioni di MindMedix',
          performanceBody:
            'MindMedix non pubblica attualmente cifre di prestazione predittiva validate in modo indipendente, né garantisce esiti operativi. Le capacità sono in fase di prototipo, sviluppo o validazione e non vengono presentate come risultati clinici o ospedalieri verificati.',
          demoTitle: 'Dati dimostrativi del prodotto',
          demoBody:
            'Le viste interattive del sito contengono valori fittizi e illustrativi. Sono dimostrazioni dell’interfaccia prevista, non misurazioni ospedaliere reali, risultati di ricerca o output di modelli validati.',
        },
        reference: {
          eyebrow: 'Ricerca esterna e riferimenti',
          title: 'Contesto accademico pertinente, non validazione di prodotto.',
          lead: 'Un riferimento noto viene presentato come background accademico correlato. Non viene utilizzato per sostenere prestazioni di MindMedix.',
          authors: 'Sara Ceschia, Luca Di Gaspero, Vincenzo Mazzaracchio, Giuseppe Policante e Andrea Schaerf (2023)',
          paper: '“Solving a real-world nurse rostering problem by Simulated Annealing.”',
          journal: 'Operations Research for Health Care, Volume 36, Articolo 100379.',
          doiLabel: 'DOI',
          doi: 'https://doi.org/10.1016/j.orhc.2023.100379',
          relevance:
            'Il contributo descrive un approccio alla programmazione matematica e al simulated annealing per il problema della pianificazione dei turni infermieristici, valutato su 34 casi reali provenienti da istituzioni sanitarie dell’Italia settentrionale. È pertinente come background accademico sull’ottimizzazione dei turni.',
          notTitle: 'Cosa non stabilisce',
          not: [
            'Non è una ricerca MindMedix e non costituisce una collaborazione di ricerca.',
            'Non dimostra capacità MindMedix di previsione, richiamo delle crisi, macro-F1, previsione di carenze o validazione del prodotto.',
            'Non supporta alcun orizzonte temporale, soglia di performance o risparmio economico.',
          ],
        },
        method: {
          eyebrow: 'Metodologia di valutazione proposta',
          title: 'Come verrebbe strutturata una valutazione ospedaliera.',
          lead: 'Questo è un approccio proposto, da concordare con ogni ospedale. Non è un protocollo di validazione universale già operativo.',
          steps: [
            { title: 'Definire la domanda', body: 'Stabilire la domanda operativa, l’ambito di valutazione e gli stakeholder coinvolti.' },
            { title: 'Concordare i dati', body: 'Definire fonti, provenienza, definizioni, requisiti di qualità e salvaguardie.' },
            { title: 'Stabilire il disegno', body: 'Individuare baseline adeguate e un disegno di valutazione coerente con il caso d’uso.' },
            { title: 'Valutare gli output', body: 'Esaminare gli output analitici secondo criteri e limitazioni concordati in anticipo.' },
            { title: 'Rivedere con professionisti', body: 'Condividere i risultati con professionisti ospedalieri autorizzati per la revisione.' },
            { title: 'Documentare ed evolvere', body: 'Registrare risultati, incertezza, limitazioni e raccomandazioni per una valutazione successiva.' },
          ],
          note: 'Non vengono prescritte soglie metriche arbitrarie né dichiarato che un metodo di valutazione sia già operativo.',
        },
        capability: {
          eyebrow: 'Cosa significa valutare ogni capacità',
          title: 'Criteri di valutazione per capacità.',
          lead: 'Ogni capacità richiede domande e criteri diversi, coerenti con la propria maturità.',
          items: [
            { name: 'Intelligenza Predittiva della Forza Lavoro', body: 'Valutare l’adeguatezza delle previsioni, le baseline pertinenti, misure coerenti con il compito e la generalizzazione su dati concordati.' },
            { name: 'Insights sulla Pressione e sulla Resilienza della Forza Lavoro', body: 'Valutare pattern aggregati, qualità dei dati, interpretabilità e utilità per la revisione operativa. Non viene rivendicata attribuzione causale.' },
            { name: 'Simulazione degli Scenari della Forza Lavoro', body: 'Valutare ipotesi, vincoli, fattibilità e coerenza del confronto tra scenari. Non vengono promessi esiti ottimali.' },
            { name: 'Analista della Forza Lavoro Assistito da IA', body: 'Valutare tracciabilità delle fonti, coerenza fattuale, interpretazione appropriata e supervisione umana. Non diventa un motore predittivo indipendente né un decisore autonomo.' },
          ],
        },
        provenance: {
          eyebrow: 'Provenienza e qualità dei dati',
          title: 'Perché la provenienza conta.',
          lead: 'Una valutazione credibile richiede chiarezza su origine, definizioni e limitazioni delle informazioni concordate.',
          items: [
            { title: 'Origine e proprietà', body: 'Identificare i sistemi ospedalieri di origine e la titolarità delle informazioni concordate.' },
            { title: 'Definizioni e mappatura', body: 'Allineare campi, definizioni e conversioni tra fonti e modello concordato.' },
            { title: 'Periodi e granularità', body: 'Documentare intervalli temporali e livello di dettaglio dei dati utilizzati.' },
            { title: 'Completezza e lacune', body: 'Registrare informazioni mancanti e possibili effetti sull’analisi.' },
            { title: 'Qualità e riconciliazione', body: 'Verificare coerenza e risolvere discrepanze prima dell’uso analitico.' },
            { title: 'Aggregazione e identificabilità', body: 'Valutare rischi di identificabilità e salvaguardie appropriate. L’aggregazione non equivale automaticamente all’anonimizzazione.' },
            { title: 'Ipotesi e limitazioni', body: 'Documentare le assunzioni di analisi e i confini di interpretazione.' },
          ],
        },
        limitations: {
          eyebrow: 'Limitazioni e principi di pubblicazione',
          title: 'Cosa non dichiariamo.',
          lead: 'La trasparenza include limiti chiari e condizioni per la pubblicazione dei risultati.',
          items: [
            'Non viene attualmente dichiarata una cifra di prestazione validata o un orizzonte di previsione garantito.',
            'Non vengono promessi risparmi operativi o miglioramenti garantiti.',
            'Gli output degli scenari dipendono da ipotesi e vincoli concordati.',
            'I risultati analitici richiedono interpretazione professionale.',
            'I valori mostrati nel sito sono fittizi e illustrativi.',
            'I risultati di valutazioni specifiche possono essere pubblicati solo con autorizzazione e contesto appropriati.',
          ],
        },
        cta: {
          eyebrow: 'Collaborazione alla ricerca',
          title: 'Discutere una valutazione mirata con un ospedale.',
          body: 'Il programma Founding Hospital Design Partner offre l’opportunità di definire insieme una domanda operativa, un ambito dati concordato e una valutazione focalizzata. Non costituisce una partnership di ricerca esistente né un pilota garantito.',
          cta: 'Esplora il programma',
          note: 'Valutazione concordata · Revisione professionale · Pubblicazione solo con autorizzazione',
        },
      }
    : {
        hero: {
          eyebrow: 'Research & Evidence',
          title: 'Evidence before claims. Intelligence through evaluation.',
          lead:
            'Our approach to hospital workforce intelligence is grounded in transparent methods, carefully defined data, and evaluation against real operational contexts.',
          alt: 'Researchers working in a modern healthcare research laboratory with natural daylight',
          note: 'We distinguish published research, current product maturity, illustrative demonstrations and future hospital-specific evaluation. Performance claims are published only when supported by documented and verifiable evidence.',
          cta: 'Explore the programme',
        },
        status: {
          eyebrow: 'Current evidence status',
          title: 'Distinguishing maturity, evidence and demonstration.',
          lead: 'Development stages do not imply production deployment or completed validation.',
          stages: [
            { name: 'Predictive Workforce Intelligence', maturity: 'Prototype', meaning: 'Early prototyping to explore suitable methods using agreed data.' },
            { name: 'Workforce Pressure & Resilience Insights', maturity: 'Under development / validation', meaning: 'Capability being built and assessed; aggregate analysis remains subject to review.' },
            { name: 'Workforce Scenario Simulation', maturity: 'Under validation', meaning: 'Scenario-comparison approach being evaluated against explicit assumptions and constraints.' },
            { name: 'AI-Assisted Workforce Analyst', maturity: 'Concept / development', meaning: 'Planned cross-cutting assistant to interpret approved outputs and prepare material for human review.' },
          ],
          performanceTitle: 'MindMedix-specific performance evidence',
          performanceBody:
            'MindMedix is not currently publishing independently validated predictive-performance figures or guaranteed outcomes. Capabilities are at prototype, development or validation stage and are not presented as verified clinical or hospital results.',
          demoTitle: 'Product demonstration data',
          demoBody:
            'The interactive workspace on this website contains fictional illustrative values. These demonstrate the intended interface; they are not real hospital measurements, research results or validated model outputs.',
        },
        reference: {
          eyebrow: 'External research and references',
          title: 'Relevant academic context, not product validation.',
          lead: 'One known publication is presented as related academic background. It is not used to support MindMedix performance claims.',
          authors: 'Sara Ceschia, Luca Di Gaspero, Vincenzo Mazzaracchio, Giuseppe Policante and Andrea Schaerf (2023)',
          paper: '“Solving a real-world nurse rostering problem by Simulated Annealing.”',
          journal: 'Operations Research for Health Care, Volume 36, Article 100379.',
          doiLabel: 'DOI',
          doi: 'https://doi.org/10.1016/j.orhc.2023.100379',
          relevance:
            'The paper describes a mathematical programming and simulated-annealing approach to nurse rostering, evaluated on 34 real-world instances from healthcare institutions in Northern Italy. It is relevant as academic background in rostering optimisation.',
          notTitle: 'What it does not establish',
          not: [
            'It is not MindMedix research and does not represent a research collaboration.',
            'It does not demonstrate MindMedix predictive recall, macro-F1, crisis detection, shortage forecasting or product validation.',
            'It does not support any forecasting horizon, performance threshold or savings figure.',
          ],
        },
        method: {
          eyebrow: 'Proposed evaluation methodology',
          title: 'How a hospital evaluation would be approached.',
          lead: 'This is a proposed approach to be agreed with each hospital. It is not a completed universal validation protocol.',
          steps: [
            { title: 'Define the question', body: 'Agree the operational question, evaluation scope and stakeholders.' },
            { title: 'Agree the data', body: 'Define sources, provenance, definitions, quality requirements and safeguards.' },
            { title: 'Set the design', body: 'Establish suitable baselines and an evaluation design appropriate to the use case.' },
            { title: 'Evaluate outputs', body: 'Assess analytical outputs against pre-agreed criteria and limitations.' },
            { title: 'Review with professionals', body: 'Review findings with authorised hospital professionals.' },
            { title: 'Document and evolve', body: 'Record results, uncertainty, limitations and recommendations for subsequent evaluation.' },
          ],
          note: 'No arbitrary metric thresholds are prescribed, and no evaluation method is claimed to be already operational.',
        },
        capability: {
          eyebrow: 'What evaluation means for each capability',
          title: 'Evaluation criteria by capability.',
          lead: 'Each capability requires different questions and criteria, consistent with its maturity.',
          items: [
            { name: 'Predictive Workforce Intelligence', body: 'Evaluate the suitability of forecasts, relevant baselines, task-appropriate performance measures and generalisation using agreed data.' },
            { name: 'Workforce Pressure & Resilience Insights', body: 'Assess aggregate patterns, data quality, interpretability and usefulness for operational review. Causal attribution is not claimed.' },
            { name: 'Workforce Scenario Simulation', body: 'Assess assumptions, constraints, feasibility and consistency of scenario comparisons. Optimal outcomes are not promised.' },
            { name: 'AI-Assisted Workforce Analyst', body: 'Assess source traceability, factual consistency, appropriate interpretation and human review. It does not become an independent predictive engine or autonomous decision-maker.' },
          ],
        },
        provenance: {
          eyebrow: 'Data provenance and quality',
          title: 'Why provenance matters.',
          lead: 'Credible evaluation requires clarity on origin, definitions and limitations of agreed information.',
          items: [
            { title: 'Origin and ownership', body: 'Identify source hospital systems and ownership of agreed information.' },
            { title: 'Definitions and mapping', body: 'Align fields, definitions and transformations between sources and the agreed model.' },
            { title: 'Periods and granularity', body: 'Document time periods and level of detail in the data used.' },
            { title: 'Completeness and gaps', body: 'Record missing information and possible effects on analysis.' },
            { title: 'Quality and reconciliation', body: 'Check consistency and resolve discrepancies before analytical use.' },
            { title: 'Aggregation and identifiability', body: 'Consider identifiability risks and safeguards. Aggregation is not automatically anonymisation.' },
            { title: 'Assumptions and limitations', body: 'Document analytical assumptions and boundaries of interpretation.' },
          ],
        },
        limitations: {
          eyebrow: 'Limitations and publication principles',
          title: 'What we do not claim.',
          lead: 'Transparency includes clear boundaries and conditions for publishing results.',
          items: [
            'No validated performance figure or forecasting horizon is currently claimed.',
            'No guaranteed operational savings or improvement is promised.',
            'Scenario outputs depend on agreed assumptions and constraints.',
            'Analytical findings require professional interpretation.',
            'Website demonstration values are fictional.',
            'Hospital-specific evaluation results may only be published with appropriate permission and context.',
          ],
        },
        cta: {
          eyebrow: 'Research collaboration',
          title: 'Discuss a focused hospital evaluation.',
          body: 'The Founding Hospital Design Partner pathway offers an opportunity to agree an operational question, a defined data scope and a focused evaluation. It is not an existing research partnership or a guaranteed pilot.',
          cta: 'Explore the programme',
          note: 'Agreed evaluation · Professional review · Publication only with permission',
        },
      }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: researchStyles }} />
      <Nav />
      <section className="relative overflow-hidden bg-void pt-32 pb-20 md:pb-28" aria-labelledby="research-hero-title">
        <div aria-hidden="true" className="pointer-events-none absolute -left-[20%] -top-[20%] h-[520px] w-[520px] rounded-full bg-accent/5 blur-[120px]" />
        <Container className="relative">
          <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
            <Reveal>
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.hero.eyebrow}</p>
                <h1 id="research-hero-title" className="mt-6 font-sans text-display-lg text-balance text-text">
                  {c.hero.title}
                </h1>
                <p className="mt-8 max-w-xl text-lg font-light leading-relaxed text-text-muted md:text-xl">{c.hero.lead}</p>
                <p className="mt-6 max-w-xl text-sm leading-relaxed text-text-faint">{c.hero.note}</p>
                <div className="mt-10">
                  <ButtonLink href={`/${locale}/pilot`} size="lg">
                    {c.hero.cta}
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="mm-research-media relative aspect-[16/10] overflow-hidden rounded-card border border-white/15 bg-void-surface shadow-[0_40px_100px_-50px_rgba(0,0,0,0.95)]">
                <Image
                  src="/images/research/search-hero.webp"
                  alt={c.hero.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="mm-research-image object-cover"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-void/40 via-transparent to-transparent" />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Evidence status */}
      <section className="bg-void py-24 md:py-32" aria-labelledby="research-status">
        <Container>
          <SectionHeader id="research-status" eyebrow={c.status.eyebrow} title={c.status.title} lead={c.status.lead} />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {c.status.stages.map((stage, i) => (
              <Reveal key={stage.name} delay={i * 60}>
                <div className="h-full rounded-card border border-line bg-void-surface p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal-critical">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-4 font-sans text-lg font-medium tracking-tight text-text">{stage.name}</h3>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-400">{stage.maturity}</p>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">{stage.meaning}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-card border border-line bg-void-surface p-6">
                <h3 className="font-sans text-base font-medium text-text">{c.status.performanceTitle}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{c.status.performanceBody}</p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="h-full rounded-card border border-line bg-void-surface p-6">
                <h3 className="font-sans text-base font-medium text-text">{c.status.demoTitle}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{c.status.demoBody}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* External reference */}
      <section className="bg-paper py-24 md:py-32" aria-labelledby="research-reference">
        <Container>
          <SectionHeader id="research-reference" eyebrow={c.reference.eyebrow} title={c.reference.title} lead={c.reference.lead} tone="light" />
          <Reveal delay={100}>
            <div className="mt-14 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
              <div className="rounded-card border border-line-light bg-paper-warm p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-600">Reference</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft/80">{c.reference.authors}</p>
                <h3 className="mt-4 font-sans text-xl font-light tracking-tight text-ink">{c.reference.paper}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{c.reference.journal}</p>
                <a
                  href={c.reference.doi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex font-mono text-[10px] uppercase tracking-[0.14em] text-accent-600 hover:text-accent"
                >
                  {c.reference.doiLabel}: 10.1016/j.orhc.2023.100379
                </a>
                <p className="mt-6 border-t border-line-light pt-5 text-sm leading-relaxed text-ink-soft/75">{c.reference.relevance}</p>
              </div>
              <div className="rounded-card border border-line-light bg-paper-warm p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal-warning">{c.reference.notTitle}</p>
                <ul className="mt-5 space-y-3">
                  {c.reference.not.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-soft/75">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-warning" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Methodology */}
      <section className="bg-void py-24 md:py-32" aria-labelledby="research-method">
        <Container>
          <SectionHeader id="research-method" eyebrow={c.method.eyebrow} title={c.method.title} lead={c.method.lead} />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {c.method.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 60}>
                <div className="h-full rounded-card border border-line bg-void-surface p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent/80">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-4 font-sans text-base font-medium text-text">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-xs leading-relaxed text-text-muted">{c.method.note}</p>
        </Container>
      </section>

      {/* Capability evaluation */}
      <section className="bg-paper py-24 md:py-32" aria-labelledby="research-capability">
        <Container>
          <SectionHeader id="research-capability" eyebrow={c.capability.eyebrow} title={c.capability.title} lead={c.capability.lead} tone="light" />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {c.capability.items.map((item, i) => (
              <Reveal key={item.name} delay={i * 60}>
                <div className="h-full rounded-card border border-line-light bg-paper-warm p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-600">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-4 font-sans text-base font-medium text-ink">{item.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Provenance */}
      <section className="bg-void py-24 md:py-32" aria-labelledby="research-provenance">
        <Container>
          <SectionHeader id="research-provenance" eyebrow={c.provenance.eyebrow} title={c.provenance.title} lead={c.provenance.lead} />
          <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {c.provenance.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 50}>
                <div className="h-full rounded-card border border-line bg-void-surface p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal-critical">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-4 font-sans text-base font-medium text-text">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Limitations */}
      <section className="bg-paper py-24 md:py-32" aria-labelledby="research-limitations">
        <Container>
          <SectionHeader id="research-limitations" eyebrow={c.limitations.eyebrow} title={c.limitations.title} lead={c.limitations.lead} tone="light" />
          <ul className="mt-14 grid gap-3 md:grid-cols-2">
            {c.limitations.items.map((item) => (
              <li key={item} className="flex gap-3 rounded-card border border-line-light bg-paper-warm p-5 text-sm leading-relaxed text-ink-soft/75">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-warning" />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-void py-24 md:py-32" aria-labelledby="research-cta">
        <Container>
          <Reveal>
            <div
              className="relative overflow-hidden rounded-card border border-white/15 px-6 py-20 text-center md:py-28"
              style={{ backgroundImage: 'url(/platform-hero-hospital.jpeg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
              <div aria-hidden="true" className="absolute inset-0" style={{ background: 'rgba(10,11,10,0.88)' }} />
              <div className="relative">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.cta.eyebrow}</p>
                <h2 id="research-cta" className="mx-auto mt-8 max-w-3xl font-sans text-display-md text-balance text-text">{c.cta.title}</h2>
                <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-[#dfe5df]">{c.cta.body}</p>
                <div className="mt-12">
                  <ButtonLink href={`/${locale}/pilot`} variant="primary" className="border-paper bg-paper text-ink hover:bg-paper-soft focus-visible:outline-white" size="lg">{c.cta.cta}</ButtonLink>
                </div>
                <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-[#b8bfb8]">{c.cta.note}</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
      <Footer />
    </>
  )
}
