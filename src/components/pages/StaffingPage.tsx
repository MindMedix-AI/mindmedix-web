'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Container, SectionHeader, ButtonLink } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'

function WorkflowDiagram({ isIt }: { isIt: boolean }) {
  const steps = isIt
    ? [
        { t: 'L’ospedale identifica un fabbisogno', s: 'contesto attuale' },
        { t: 'MindMedix supporta la visibilità del requisito', s: 'direzione prodotto' },
        { t: 'L’agenzia autorizzata dall’ospedale riceve informazioni rilevanti', s: 'flusso previsto' },
        { t: 'Il personale dell’agenzia valuta la disponibilità', s: 'flusso previsto' },
        { t: 'L’agenzia comunica la risposta', s: 'flusso previsto' },
        { t: 'L’ospedale esamina e mantiene l’autorità di approvazione', s: 'controllo umano' },
        { t: 'La decisione può essere documentata', s: 'flusso previsto' },
      ]
    : [
        { t: 'Hospital identifies a workforce capacity requirement', s: 'current context' },
        { t: 'MindMedix supports visibility of the operational requirement', s: 'product direction' },
        { t: 'Approved agency receives relevant information through an agreed workflow', s: 'intended workflow' },
        { t: 'Agency personnel review the requirement and assess availability', s: 'intended workflow' },
        { t: 'Agency communicates its response', s: 'intended workflow' },
        { t: 'Hospital reviews the option and retains approval authority', s: 'human control' },
        { t: 'Resulting decision can be documented through the agreed process', s: 'intended workflow' },
      ]
  return (
    <div className="rounded-card border border-line bg-void-surface p-6 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{isIt ? 'Flusso di coordinamento previsto' : 'Intended coordination workflow'}</p>
        <span className="rounded-pill border border-signal-warning/40 bg-signal-warning/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-signal-warning">{isIt ? 'In sviluppo' : 'In development'}</span>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-7">
        {steps.map((step, i) => (
          <div key={step.t} className="rounded-control border border-line bg-void p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent/80">0{i + 1}</p>
            <p className="mt-3 text-sm leading-relaxed text-text">{step.t}</p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-text-faint">{step.s}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function EcosystemDiagram({ isIt }: { isIt: boolean }) {
  const cols = isIt
    ? [
        { name: 'Ospedale', items: ['Definisce il fabbisogno di forza lavoro', 'Stabilisce relazioni con partner autorizzati dall’ospedale', 'Definisce requisiti e vincoli', 'Esamina le risposte delle agenzie', 'Mantiene l’autorità di approvazione e assegnazione'] },
        { name: 'MindMedix', items: ['Sviluppa decision intelligence per la forza lavoro', 'Supporta la visibilità sulle carenze di capacità previste', 'Sta sviluppando flussi di coordinamento strutturati', 'Supporta revisione e tracciabilità con la maturazione delle capacità'] },
        { name: 'Agenzia per il lavoro autorizzata dall’ospedale', items: ['Esamina i requisiti autorizzati', 'Valuta la capacità disponibile rilevante', 'Comunica le risposte tramite i canali concordati', 'Fornisce informazioni operative accurate', 'Rispetta i requisiti di approvazione e conformità dell’ospedale'] },
      ]
    : [
        { name: 'Hospital', items: ['Defines workforce requirements', 'Establishes approved partner relationships', 'Defines relevant staffing requirements and constraints', 'Reviews agency responses', 'Retains staffing approval and assignment authority'] },
        { name: 'MindMedix', items: ['Develops workforce decision intelligence', 'Supports visibility into anticipated capacity gaps', 'Is developing structured coordination workflows', 'Supports operational review and traceability as capabilities mature'] },
        { name: 'Approved staffing agency', items: ['Reviews authorised staffing requirements', 'Assesses relevant available capacity', 'Communicates responses through agreed channels', 'Provides accurate operational information', 'Follows hospital approval and compliance requirements'] },
      ]
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cols.map((col, i) => (
        <Reveal key={col.name} delay={i * 90}>
          <div className="h-full rounded-card border border-line-light bg-paper-warm p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent/80">0{i + 1}</p>
            <h3 className="mt-3 font-sans text-xl font-light tracking-tight text-ink">{col.name}</h3>
            <ul className="mt-5 space-y-3">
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
  )
}

export default function StaffingPage() {
  const { locale } = useLanguage()
  const isIt = locale === 'it'

  const c = isIt
    ? {
        heroEyebrow: 'Per le agenzie per il lavoro',
        heroTitle: 'Un modo più coordinato per supportare i fabbisogni di personale ospedaliero.',
        heroLead: 'MindMedix sta sviluppando strumenti di supporto decisionale per la gestione del personale e flussi strutturati di coordinamento, con l’obiettivo di mettere in relazione, attraverso processi operativi più chiari, i fabbisogni di personale degli ospedali e la disponibilità di risorse esterne autorizzate.',
        heroBody: 'MindMedix è progettato per le organizzazioni ospedaliere e per la collaborazione con le agenzie per il lavoro. Queste possono partecipare come partner di coordinamento solo quando autorizzate dall’ospedale e all’interno di flussi da esso definiti, non come acquirenti primari della piattaforma ospedaliera.',
        heroPrimary: 'Discuti una collaborazione con l’agenzia',
        heroSecondary: 'Esplora la piattaforma',
        heroNote: 'Il Coordinamento del personale è in sviluppo. Questa pagina descrive una direzione di prodotto e una collaborazione prevista, non una piattaforma operativa di intermediazione del personale.',
        challengeLabel: 'La sfida del coordinamento',
        challengeTitle: 'Il coordinamento esterno richiede chiarezza operativa.',
        challengeLead: 'Quando ospedali e agenzie collaborano, il coordinamento può essere ostacolato da canali frammentati, informazioni incomplete e responsabilità poco definite.',
        challenges: [
          { n: '01', title: 'Richieste di personale frammentate', body: 'I requisiti possono arrivare attraverso canali, formati e referenti diversi, rendendo difficile un coordinamento coerente.' },
          { n: '02', title: 'Visibilità limitata sui requisiti', body: 'Le agenzie hanno bisogno di chiarezza su ruolo, competenze richieste, dettagli del turno, tempistiche e condizioni specifiche dell’ospedale prima di poter rispondere.' },
          { n: '03', title: 'Coordinamento di disponibilità e risposte', body: 'I team delle agenzie necessitano di un modo strutturato per esaminare le richieste, valutare la capacità disponibile e comunicare la disponibilità secondo processi concordati.' },
          { n: '04', title: 'Responsabilità operativa', body: 'Ospedali e agenzie hanno bisogno di responsabilità chiare, punti di approvazione e tracciabilità delle decisioni di coordinamento rilevanti.' },
        ],
        workflowLabel: 'Il ruolo di un partner di coordinamento autorizzato dall’ospedale',
        workflowTitle: 'Un flusso previsto, con l’ospedale al centro delle decisioni.',
        workflowLead: 'Il flusso seguente descrive come potrebbe funzionare la collaborazione man mano che le capacità di coordinamento maturano. Si tratta di una direzione di prodotto prevista, non di un flusso già operativo.',
        workflowNote: 'Nessuna assegnazione o conferma automatica. La partecipazione dell’agenzia dipende dall’approvazione dell’ospedale, dai processi concordati e dagli eventuali accordi formali pertinenti.',
        valueLabel: 'Valore potenziale per le agenzie per il lavoro',
        valueTitle: 'I benefici potenziali di un modello di coordinamento strutturato.',
        valueLead: 'Le aree seguenti descrivono il valore potenziale del modello di collaborazione proposto, non risultati garantiti o già dimostrati.',
        values: [
          { title: 'Requisiti di personale più chiari', body: 'Informazioni strutturate sui fabbisogni ospedalieri, sulle competenze richieste, sui turni e sui vincoli operativi.' },
          { title: 'Risposte più organizzate', body: 'Un processo coerente per esaminare i requisiti e comunicare la disponibilità, in funzione dello sviluppo del prodotto e dei flussi concordati.' },
          { title: 'Migliore contesto di coordinamento', body: 'Una visione più chiara del contesto operativo alla base di una richiesta di personale, limitata alle informazioni che l’ospedale autorizza a condividere.' },
          { title: 'Collaborazione con supervisione umana', body: 'Le agenzie forniscono disponibilità e informazioni rilevanti, mentre gli ospedali mantengono l’autorità di approvazione.' },
          { title: 'Coordinamento tracciabile', body: 'Il flusso previsto supporta registrazioni più chiare di richieste, risposte, approvazioni e decisioni.' },
        ],
        valueDisclaimer: 'Nessuna promessa di maggiori prenotazioni, ricavi garantiti, turni garantiti, accesso prioritario, esclusività, margini più elevati o allocazione automatica della domanda.',
        rolesLabel: 'Le figure coinvolte nell’agenzia',
        rolesTitle: 'Figure professionali coinvolte nell’agenzia.',
        roles: [
          { role: 'Leadership dell’agenzia', body: 'Decisioni strategiche sulla partnership, allineamento commerciale e governance della relazione.' },
          { role: 'Responsabili operativi e di filiale', body: 'Coordinamento dei requisiti ospedalieri, della capacità interna e delle risposte operative dell’agenzia.' },
          { role: 'Pianificatori della forza lavoro e coordinatori del personale', body: 'Revisione dei fabbisogni, della disponibilità e dei dettagli operativi rilevanti.' },
          { role: 'Team di reclutamento e talenti', body: 'Individuazione di personale con le competenze richieste e verifica della corrispondenza con i requisiti dei ruoli, secondo i processi concordati.' },
          { role: 'Team responsabili di conformità, qualità e protezione dei dati', body: 'Revisione delle responsabilità contrattuali, del trattamento dei dati personali, della condivisione delle informazioni e della governance operativa.' },
        ],
        ecoLabel: 'Collaborazione nell’ecosistema ospedaliero',
        ecoTitle: 'Responsabilità distinte, con l’approvazione dell’ospedale sempre al centro.',
        ecoLead: 'Si tratta di un modello di collaborazione proposto, soggetto all’impegno concordato, alla maturità del prodotto e agli accordi formali.',
        trustLabel: 'Dati, privacy e fiducia operativa',
        trustTitle: 'Condivisione delle informazioni con cautela e governance chiara.',
        trustLead: 'Le agenzie per il lavoro gestiscono informazioni sulla forza lavoro e sui candidati. Qualsiasi partecipazione richiede un ambito definito, autorizzazioni e responsabilità chiare.',
        trustPoints: [
          'La condivisione delle informazioni deve essere autorizzata e definita per finalità.',
          'Ospedali e agenzie mantengono le rispettive responsabilità contrattuali.',
          'Il trattamento dei dati personali deve essere valutato nel contesto di ciascun flusso operativo.',
          'Ambito dei dati, accessi, conservazione e misure di sicurezza devono essere concordati prima del trattamento.',
          'La partecipazione dell’agenzia deve seguire i processi autorizzati dall’ospedale.',
          'MindMedix non elimina la necessità di adeguati accordi contrattuali e di governance.',
        ],
        trustNote: 'Nessuna dichiarazione di anonimizzazione assoluta, accesso libero ai dati della forza lavoro ospedaliera, condivisione automatica dei dati personali di dipendenti o candidati, certificazione GDPR/EU AI Act o residenza dei dati in Europa garantita.',
        securityLink: 'Vedi Sicurezza e Privacy',
        engageLabel: 'Percorso di collaborazione con l’agenzia',
        engageTitle: 'Una conversazione strutturata, senza promesse infondate.',
        engageSteps: [
          { title: 'Conversazione iniziale', body: 'Comprendere le attività dell’agenzia per il lavoro nel settore sanitario, la copertura dei servizi e l’interesse a collaborare.' },
          { title: 'Idoneità operativa', body: 'Discutere i ruoli pertinenti, la copertura geografica, i processi operativi e i potenziali requisiti di coordinamento ospedaliero.' },
          { title: 'Requisiti dei processi operativi', body: 'Comprendere come vengono gestite oggi le richieste di personale, le risposte sulla disponibilità, le approvazioni e le comunicazioni.' },
          { title: 'Governance e ambito di partecipazione', body: 'Discutere autorizzazioni, responsabilità sui dati, condivisione delle informazioni, aspetti contrattuali e requisiti di approvazione ospedaliera.' },
          { title: 'Potenziale collaborazione', body: 'Valutare se esista un flusso futuro adatto, una valutazione strutturata o un’opportunità di partnership.' },
        ],
        engageNote: 'Una conversazione iniziale non rende automaticamente un’agenzia un partner ospedaliero autorizzato dall’ospedale né garantisce accesso a opportunità ospedaliere. Questa non è la pagina del Programma di partnership con gli ospedali fondatori, che è specifico per gli ospedali.',
        maturityLabel: 'Maturità attuale delle funzionalità',
        maturityTitle: 'Trasparenza su ciò che è disponibile e ciò che è in sviluppo.',
        maturityAvailable: 'Direzione principale della piattaforma',
        maturityAvailableBody: 'MindMedix sta sviluppando una decision intelligence per la forza lavoro per aiutare gli ospedali ad anticipare e comprendere le carenze di capacità.',
        maturityCoord: 'Coordinamento del personale',
        maturityCoordStatus: 'In sviluppo',
        maturityFuture: 'Funzionalità future di coordinamento',
        maturityFutureBody: 'Subordinate allo sviluppo del prodotto e agli accordi tra ospedale e agenzia: richieste di personale strutturate, risposte sulla disponibilità, stato del coordinamento, flussi per partner autorizzati dall’ospedale, registri di revisione e conferma, e integrazioni pertinenti.',
        maturityNote: 'Questa pagina è un invito a discutere l’ecosistema futuro, non la presentazione di una piattaforma operativa di intermediazione del personale.',
        platformLink: 'Vedi i dettagli della piattaforma',
        faqLabel: 'FAQ per le agenzie per il lavoro',
        faqTitle: 'Domande che le agenzie si pongono prima di collaborare.',
        faqs: [
          { q: 'Cos’è MindMedix AI?', a: 'MindMedix AI sta sviluppando una piattaforma di decision intelligence e orchestrazione della forza lavoro ospedaliera per aiutare gli ospedali ad anticipare la pressione sulla forza lavoro e supportare decisioni operative con supervisione umana.' },
          { q: 'Le agenzie per il lavoro sono clienti o partner di coordinamento?', a: 'Le agenzie per il lavoro sono potenziali partner autorizzati dall’ospedale, che operano all’interno di flussi da esso definiti. Gli acquirenti istituzionali principali sono gli ospedali.' },
          { q: 'Come potrebbe partecipare un’agenzia all’ecosistema MindMedix?', a: 'Attraverso una conversazione iniziale, una valutazione dell’idoneità operativa, la revisione dei requisiti dei processi operativi e della governance, e solo se appropriato una futura collaborazione concordata.' },
          { q: 'MindMedix distribuisce automaticamente le richieste di personale?', a: 'No. La distribuzione automatica, le integrazioni attualmente operative e le conferme automatizzate non sono presentate come capacità operative già disponibili; il Coordinamento del personale è in sviluppo.' },
          { q: 'Le agenzie possono accedere ai dati della forza lavoro ospedaliera?', a: 'Solo le informazioni autorizzate e definite per finalità potrebbero essere condivise tramite processi concordati. Le agenzie non ottengono accesso libero ai dati della forza lavoro ospedaliera.' },
          { q: 'Chi approva le assegnazioni del personale?', a: 'L’ospedale mantiene l’autorità di approvazione e assegnazione. MindMedix è progettato per supportare la revisione, non per prendere decisioni autonome.' },
          { q: 'Sono già disponibili integrazioni con le agenzie?', a: 'No. Eventuali integrazioni o automazioni operative sono funzionalità future soggette a sviluppo, verifica e accordi.' },
          { q: 'Diventare partner di collaborazione garantisce opportunità ospedaliere?', a: 'No. Una conversazione iniziale non garantisce approvazione, opportunità, volume o accesso esclusivo.' },
          { q: 'Cosa comporta una conversazione iniziale con l’agenzia?', a: 'Una conversazione strutturata su attività operative, copertura, processi, responsabilità sui dati e idoneità a una possibile collaborazione futura.' },
          { q: 'Come vengono concordati gli accordi commerciali e di condivisione dei dati?', a: 'Vengono discussi e concordati individualmente tra le parti competenti, in base al contesto, ai requisiti di governance e agli accordi formali.' },
        ],
        finalLabel: 'Collaborazione con le agenzie',
        finalTitle: 'Costruiamo insieme un ecosistema più coordinato per il personale ospedaliero.',
        finalBody: 'Discuti le attività della tua agenzia nel settore sanitario, le partnership con gli ospedali e se una collaborazione con MindMedix possa avere senso man mano che la piattaforma si sviluppa.',
        finalCta: 'Discuti una collaborazione con l’agenzia',
      }
    : {
        heroEyebrow: 'For staffing agencies',
        heroTitle: 'A more coordinated way to support hospital workforce needs.',
        heroLead: 'MindMedix is developing workforce decision intelligence and structured coordination workflows that bring hospital staffing requirements and approved external capacity into a clearer operational process.',
        heroBody: 'MindMedix is designed for hospital organisations and potential staffing partners. Agencies participate as potential approved coordination partners within hospital-defined workflows, not as the primary buyers of the hospital platform.',
        heroPrimary: 'Discuss Agency Collaboration',
        heroSecondary: 'Explore the Platform',
        heroNote: 'Staffing Coordination is in development. This page describes an intended product and collaboration direction, not an operational staffing marketplace.',
        challengeLabel: 'The coordination challenge',
        challengeTitle: 'External coordination needs operational clarity.',
        challengeLead: 'When hospitals and agencies collaborate, coordination can be affected by fragmented channels, incomplete information, and unclear responsibilities.',
        challenges: [
          { n: '01', title: 'Fragmented staffing requests', body: 'Requirements can arrive through separate channels, formats, and contacts, making consistent coordination difficult.' },
          { n: '02', title: 'Limited visibility into requirements', body: 'Agencies need clarity on role requirements, relevant skills, shift details, timing, and hospital-specific conditions before responding.' },
          { n: '03', title: 'Availability and response coordination', body: 'Agency teams need an organised way to review requests, assess capacity, and communicate availability through agreed processes.' },
          { n: '04', title: 'Operational accountability', body: 'Hospitals and agencies need clear responsibilities, approval checkpoints, and records of relevant coordination decisions.' },
        ],
        workflowLabel: 'The role of an approved staffing partner',
        workflowTitle: 'An intended workflow, with the hospital retaining decision authority.',
        workflowLead: 'The flow below describes how collaboration could work as coordination capabilities mature. It is an intended product direction, not a currently deployed workflow.',
        workflowNote: 'No automatic assignments or confirmations. Agency participation depends on hospital approval, agreed processes, and relevant formal arrangements.',
        valueLabel: 'Potential value for staffing agencies',
        valueTitle: 'The potential benefits of a structured coordination model.',
        valueLead: 'The areas below describe the potential value of the proposed collaboration model, not guaranteed or already proven outcomes.',
        values: [
          { title: 'Clearer staffing requirements', body: 'Structured information about hospital needs, relevant skills, shifts, and operational constraints.' },
          { title: 'More organised responses', body: 'A consistent process for reviewing requirements and communicating availability, subject to product development and agreed workflows.' },
          { title: 'Better coordination context', body: 'A clearer view of the operational context behind a staffing requirement, limited to information the hospital authorises sharing.' },
          { title: 'Human-controlled collaboration', body: 'Agencies provide availability and relevant information while hospitals retain approval authority.' },
          { title: 'Traceable coordination', body: 'The intended workflow supports clearer records of requests, responses, approvals, and decisions.' },
        ],
        valueDisclaimer: 'No promise of more bookings, guaranteed revenue, guaranteed shifts, priority access, exclusivity, higher margins, or automatic demand allocation.',
        rolesLabel: 'Who inside an agency participates',
        rolesTitle: 'Intended agency stakeholder groups.',
        roles: [
          { role: 'Agency leadership', body: 'Strategic partnership decisions, commercial alignment, and relationship governance.' },
          { role: 'Operations and branch managers', body: 'Coordination of hospital requirements, internal capacity, and agency operational responses.' },
          { role: 'Workforce planners and staffing coordinators', body: 'Review of staffing needs, availability, and relevant operational details.' },
          { role: 'Recruitment and talent teams', body: 'Coordination of relevant workforce capacity and role requirements within agreed processes.' },
          { role: 'Compliance, quality, and data protection teams', body: 'Review of contractual responsibilities, personal data handling, information sharing, and operational governance.' },
        ],
        ecoLabel: 'Collaboration across the hospital ecosystem',
        ecoTitle: 'Distinct responsibilities, with hospital approval at the centre.',
        ecoLead: 'This is a proposed collaboration model, subject to the agreed engagement, product maturity, and formal arrangements.',
        trustLabel: 'Data, privacy, and operational trust',
        trustTitle: 'Information sharing with caution and clear governance.',
        trustLead: 'Staffing agencies handle workforce and candidate information. Any participation requires defined scope, authorisation, and clear responsibilities.',
        trustPoints: [
          'Information sharing must be authorised and purpose-defined.',
          'Hospitals and agencies retain their respective contractual responsibilities.',
          'Personal data handling must be assessed in the context of each workflow.',
          'Data scope, access, retention, and security arrangements must be agreed before processing.',
          'Agency participation must follow the hospital’s approved processes.',
          'MindMedix does not eliminate the need for appropriate contractual and governance arrangements.',
        ],
        trustNote: 'No claim of absolute anonymisation, free access to hospital workforce data, automatic sharing of employee/candidate personal data, GDPR certification, EU AI Act certification, or guaranteed European data residency.',
        securityLink: 'View Security & Privacy',
        engageLabel: 'Agency partnership and engagement process',
        engageTitle: 'A structured conversation, without false promises.',
        engageSteps: [
          { title: 'Initial conversation', body: 'Understand the agency’s healthcare staffing operations, service coverage, and interest in collaboration.' },
          { title: 'Operational fit', body: 'Discuss relevant roles, geographical coverage, operational processes, and potential hospital coordination requirements.' },
          { title: 'Workflow requirements', body: 'Understand how staffing requests, availability responses, approvals, and communication currently operate.' },
          { title: 'Governance and participation scope', body: 'Discuss authorisation, data responsibilities, information sharing, contractual considerations, and hospital approval requirements.' },
          { title: 'Potential collaboration', body: 'Determine whether a suitable future workflow, structured evaluation, or partnership opportunity exists.' },
        ],
        engageNote: 'An initial discussion does not automatically make an agency an approved hospital partner or guarantee access to hospital opportunities. This is not the Founding Hospital Design Partner Programme, which is specific to hospitals.',
        maturityLabel: 'Current capability maturity',
        maturityTitle: 'Transparency about what is available and what is in development.',
        maturityAvailable: 'Core platform direction',
        maturityAvailableBody: 'MindMedix is developing workforce decision intelligence to help hospitals anticipate and understand capacity gaps.',
        maturityCoord: 'Staffing Coordination',
        maturityCoordStatus: 'In development',
        maturityFuture: 'Future coordination capabilities',
        maturityFutureBody: 'Subject to product development and hospital/agency agreements: structured staffing requests, availability responses, coordination status, approved partner workflows, review and confirmation records, and relevant integrations.',
        maturityNote: 'This page is an invitation to discuss the future ecosystem, not an advertisement for an operational staffing marketplace.',
        platformLink: 'View platform details',
        faqLabel: 'Staffing agency FAQs',
        faqTitle: 'Questions agencies ask before collaborating.',
        faqs: [
          { q: 'What is MindMedix AI?', a: 'MindMedix AI is developing a hospital workforce decision intelligence and orchestration platform to help hospitals anticipate workforce pressure and support human-led operational decisions.' },
          { q: 'Are staffing agencies customers or coordination partners?', a: 'Staffing agencies are potential approved coordination partners within hospital-defined workflows. The primary institutional buyers are hospitals.' },
          { q: 'How would an agency participate in the MindMedix ecosystem?', a: 'Through an initial conversation, operational fit assessment, workflow and governance review, and only if appropriate a future agreed collaboration.' },
          { q: 'Does MindMedix distribute staffing requests automatically?', a: 'No. Automatic distribution, live integrations, and automated confirmations are not presented as currently operational capabilities; Staffing Coordination is in development.' },
          { q: 'Can agencies access hospital workforce data?', a: 'Only authorised, purpose-defined information may be shared through agreed processes. Agencies do not get free access to hospital workforce data.' },
          { q: 'Who approves staffing assignments?', a: 'The hospital retains staffing approval and assignment authority. MindMedix is designed to support review, not make autonomous decisions.' },
          { q: 'Are live agency integrations already available?', a: 'No. Any live integrations or automation are future capabilities subject to development, verification, and agreements.' },
          { q: 'Does becoming a collaboration partner guarantee hospital opportunities?', a: 'No. An initial discussion does not guarantee approval, opportunities, volume, or exclusive access.' },
          { q: 'What does an initial agency discussion involve?', a: 'A structured conversation about operations, coverage, workflows, data responsibilities, and fit for a possible future collaboration.' },
          { q: 'How are commercial and data-sharing arrangements agreed?', a: 'They are discussed and agreed individually between the relevant parties, based on context, governance requirements, and formal arrangements.' },
        ],
        finalLabel: 'Agency collaboration',
        finalTitle: 'Let’s build a more coordinated hospital staffing ecosystem.',
        finalBody: 'Discuss your healthcare staffing operations, your hospital partnerships, and whether a collaboration with MindMedix could make sense as the platform develops.',
        finalCta: 'Discuss Agency Collaboration',
      }

  const partnershipHref = `/${locale}/contact?interest=partnership`

  return (
    <>
      <Nav />

      {/* 1. Hero */}
      <section className="bg-void pt-32 pb-20 md:pt-40 md:pb-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.heroEyebrow}</p>
              <h1 className="mt-6 max-w-4xl font-sans text-display-lg text-balance text-text">{c.heroTitle}</h1>
              <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-text-muted">{c.heroLead}</p>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-muted">{c.heroBody}</p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <ButtonLink href={partnershipHref} size="lg">{c.heroPrimary}</ButtonLink>
                <ButtonLink href={`/${locale}/platform`} variant="outline" size="lg">{c.heroSecondary}</ButtonLink>
              </div>
              <p className="mt-8 max-w-2xl text-sm leading-relaxed text-text-faint">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal-warning">{isIt ? 'Stato della funzionalità: ' : 'Capability status: '}</span>
                {c.heroNote}
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative overflow-hidden rounded-card border border-line bg-void-surface">
                <div className="relative aspect-[3/2] w-full">
                  <Image
                    src="/images/staffing-hospital-team.webp"
                    alt={isIt ? 'Professionisti sanitari in un contesto ospedaliero' : 'Healthcare professionals in a hospital setting'}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/40 via-transparent to-transparent" />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 2. Challenge */}
      <section className="bg-paper py-24 md:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
            <SectionHeader eyebrow={c.challengeLabel} title={c.challengeTitle} lead={c.challengeLead} tone="light" />
            <div className="grid gap-4 sm:grid-cols-2">
              {c.challenges.map((item, i) => (
                <Reveal key={item.n} delay={i * 70}>
                  <div className="h-full rounded-card border border-line-light bg-paper-warm p-6">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{item.n}</p>
                    <h3 className="mt-4 font-sans text-lg font-medium tracking-tight text-ink">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Workflow */}
      <section className="bg-void py-24 md:py-32">
        <Container>
          <SectionHeader eyebrow={c.workflowLabel} title={c.workflowTitle} lead={c.workflowLead} />
          <div className="mt-14">
            <WorkflowDiagram isIt={isIt} />
          </div>
          <p className="mt-6 max-w-4xl text-sm leading-relaxed text-text-muted">{c.workflowNote}</p>
        </Container>
      </section>

      {/* 4. Value */}
      <section className="bg-paper py-24 md:py-32">
        <Container>
          <SectionHeader eyebrow={c.valueLabel} title={c.valueTitle} lead={c.valueLead} tone="light" />
          <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {c.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 70}>
                <div className="h-full rounded-card border border-line-light bg-paper-warm p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent/80">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-4 font-sans text-base font-medium tracking-tight text-ink">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-4xl text-sm leading-relaxed text-ink-soft/70">{c.valueDisclaimer}</p>
        </Container>
      </section>

      {/* 5. Roles */}
      <section className="bg-void py-24 md:py-32">
        <Container>
          <SectionHeader eyebrow={c.rolesLabel} title={c.rolesTitle} />
          <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {c.roles.map((r, i) => (
              <Reveal key={r.role} delay={i * 70}>
                <div className="h-full rounded-card border border-line bg-void-surface p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent/80">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-4 font-sans text-base font-medium tracking-tight text-text">{r.role}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">{r.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Ecosystem */}
      <section className="bg-paper py-24 md:py-32">
        <Container>
          <SectionHeader eyebrow={c.ecoLabel} title={c.ecoTitle} lead={c.ecoLead} tone="light" />
          <div className="mt-14">
            <EcosystemDiagram isIt={isIt} />
          </div>
        </Container>
      </section>

      {/* 7. Trust */}
      <section className="bg-void py-24 md:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
            <SectionHeader eyebrow={c.trustLabel} title={c.trustTitle} lead={c.trustLead} />
            <Reveal delay={100}>
              <div className="rounded-card border border-line bg-void-surface p-6 md:p-8">
                <ul className="space-y-3">
                  {c.trustPoints.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-text-muted">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-text-faint">{c.trustNote}</p>
                <div className="mt-6">
                  <Link href={`/${locale}/security`} className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-bright hover:text-accent">
                    {c.securityLink}
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 8. Engagement */}
      <section className="bg-paper py-24 md:py-32">
        <Container>
          <SectionHeader eyebrow={c.engageLabel} title={c.engageTitle} tone="light" />
          <div className="mt-14 grid gap-4 md:grid-cols-5">
            {c.engageSteps.map((s, i) => (
              <Reveal key={s.title} delay={i * 70}>
                <div className="h-full rounded-card border border-line-light bg-paper-warm p-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent/80">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-4 font-sans text-base font-medium tracking-tight text-ink">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-4xl text-sm leading-relaxed text-ink-soft/70">{c.engageNote}</p>
        </Container>
      </section>

      {/* 9. Maturity */}
      <section className="bg-void py-24 md:py-32">
        <Container>
          <SectionHeader eyebrow={c.maturityLabel} title={c.maturityTitle} />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <Reveal>
              <div className="h-full rounded-card border border-line bg-void-surface p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent/80">{c.maturityAvailable}</p>
                <p className="mt-4 text-sm leading-relaxed text-text-muted">{c.maturityAvailableBody}</p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="h-full rounded-card border border-signal-warning/30 bg-void-surface p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal-warning">{c.maturityCoord}</p>
                <p className="mt-3 font-sans text-xl font-light text-text">{c.maturityCoordStatus}</p>
                <p className="mt-4 text-sm leading-relaxed text-text-muted">{isIt ? 'I flussi di coordinamento agenzia-ospedale sono in fase di sviluppo e non sono presentati come operativi.' : 'Agency-hospital coordination workflows are in development and are not presented as operational.'}</p>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="h-full rounded-card border border-line bg-void-surface p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{c.maturityFuture}</p>
                <p className="mt-4 text-sm leading-relaxed text-text-muted">{c.maturityFutureBody}</p>
              </div>
            </Reveal>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <p className="max-w-3xl text-sm leading-relaxed text-text-faint">{c.maturityNote}</p>
            <Link href={`/${locale}/platform`} className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-bright hover:text-accent">
              {c.platformLink}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
        </Container>
      </section>

      {/* 10. FAQ */}
      <section className="bg-paper py-24 md:py-32">
        <Container>
          <SectionHeader eyebrow={c.faqLabel} title={c.faqTitle} tone="light" />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {c.faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 50}>
                <div className="h-full rounded-card border border-line-light bg-paper-warm p-6">
                  <h3 className="font-sans text-base font-medium tracking-tight text-ink">{f.q}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{f.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 11. Final CTA */}
      <section className="bg-void py-24 md:py-32">
        <Container>
          <Reveal>
            <div
              className="relative overflow-hidden rounded-card border border-white/15 p-8 md:p-12 text-center"
              style={{ backgroundImage: 'url(/platform-hero-hospital.jpeg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
              <div aria-hidden="true" className="absolute inset-0" style={{ background: 'rgba(10,11,10,0.88)' }} />
              <div className="relative">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.finalLabel}</p>
                <h2 className="mx-auto mt-6 max-w-3xl font-sans text-display-md text-balance text-text">{c.finalTitle}</h2>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#dfe5df]">{c.finalBody}</p>
                <div className="mt-10">
                  <ButtonLink href={partnershipHref} variant="primary" className="border-paper bg-paper text-ink hover:bg-paper-soft focus-visible:outline-white" size="lg">{c.finalCta}</ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <Footer />
    </>
  )
}
