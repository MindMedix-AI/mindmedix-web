'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Container, SectionHeader, ButtonLink } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'
import WorkflowExplorer from '@/components/hospitals/WorkflowExplorer'
import ArchitectureExplorer from '@/components/hospitals/ArchitectureExplorer'
import EvaluationPathway from '@/components/hospitals/EvaluationPathway'
import HospitalFaqAccordion from '@/components/hospitals/HospitalFaqAccordion'

export default function HospitalsPage() {
  const { locale } = useLanguage()
  const isIt = locale === 'it'

  const c = isIt
    ? {
        heroEyebrow: 'Per gli ospedali',
        heroTitle: 'Un ospedale. Una sfida operativa sulla forza lavoro. Una valutazione mirata.',
        heroLead:
          'MindMedix sta sviluppando una piattaforma di decision intelligence della forza lavoro che opera accanto ai sistemi HR, di rostering, delle presenze e di gestione della forza lavoro già in uso negli ospedali. Collega dati concordati su forza lavoro e operazioni per comprendere la pressione emergente, approfondire i fattori contribuenti e valutare possibili interventi.',
        heroPrimary: 'Discuti una valutazione ospedaliera',
        heroSecondary: 'Esplora la piattaforma',
        heroNote:
          'Progettata per le operazioni ospedaliere. Le decisioni restano ai professionisti ospedalieri. Una valutazione iniziale non richiede la sostituzione dei sistemi esistenti.',
        challengeLabel: 'La sfida istituzionale della forza lavoro',
        challengeTitle: 'La pressione sulla forza lavoro raramente arriva senza segnali operativi.',
        challengeLead:
          'I responsabili ospedalieri devono bilanciare domanda, capacità, competenze e vincoli operativi. Quando le informazioni sono frammentate e le decisioni vengono prese sotto pressione, gli stessi schemi si ripetono.',
        challenges: [
          {
            n: '01',
            title: 'Pressione ricorrente sulla forza lavoro',
            body: 'Interruzioni a breve termine e straordinari ripetuti portano i responsabili a decisioni di copertura reattive. La dipendenza dal personale temporaneo può aumentare, il carico di gestione operativa cresce e i fattori che determinano i costi restano difficili da capire.',
          },
          {
            n: '02',
            title: 'Informazioni sulla forza lavoro frammentate',
            body: 'Dati HR e del personale, rostering e presenze, assenze e disponibilità, domanda operativa, requisiti di staffing e competenze rilevanti sono distribuiti tra sistemi e processi di reporting diversi.',
          },
          {
            n: '03',
            title: 'Rischi nascosti di capacità e mix di competenze',
            body: 'Un numero adeguato di persone non garantisce una copertura adeguata delle competenze. La disponibilità limitata di competenze critiche e la dipendenza da pochi professionisti esperti possono rendere fragile un reparto.',
          },
          {
            n: '04',
            title: 'Decisioni operative difficili',
            body: 'Confrontare possibili interventi di staffing richiede di capire le conseguenze delle modifiche, bilanciare capacità e requisiti operativi e valutare gli scenari prima di impegnare risorse.',
          },
        ],
        valueLabel: 'Cosa porta MindMedix',
        valueTitle: 'Un approccio di decision intelligence costruito sui dati concordati dall’ospedale.',
        valueLead:
          'MindMedix sta sviluppando un livello di intelligence che collega i dati concordati, spiega la pressione emergente, anticipa rischi di capacità e supporta il confronto tra scenari. Il flusso descrive la direzione prevista del prodotto; le capacità sono a diversi stadi di sviluppo e validazione.',
        workflowLabel: 'Flusso di decision intelligence',
        loop: [
          {
            name: 'Collega',
            body: 'Riunisce dati concordati su forza lavoro e operazioni dai sistemi esistenti dell’ospedale.',
            purpose: 'Definire i dati sorgente concordati necessari a tutte le fasi successive.',
          },
          {
            name: 'Comprendi',
            body: 'Individua pressione emergente sulla capacità, interruzioni ricorrenti e fattori contribuenti.',
            purpose: 'Spiegare dove emerge la pressione e quali fattori vi contribuiscono.',
          },
          {
            name: 'Prevedi',
            body: 'Stima potenziali rischi futuri per la forza lavoro con metodi analitici documentati, appropriati a ciascuna capacità.',
            purpose: 'Anticipare possibili rischi futuri di capacità prima che influiscano sul turno.',
          },
          {
            name: 'Simula',
            body: 'Confronta scenari alternativi e le loro implicazioni operative. Le dimensioni finanziarie dipendono da dati affidabili e ipotesi concordate.',
            purpose: 'Confrontare gli interventi rispetto ai vincoli e a ipotesi trasparenti.',
          },
          {
            name: 'Decidi',
            body: 'Presenta evidenze e raccomandazioni a professionisti ospedalieri autorizzati per la revisione.',
            purpose: 'Mantenere evidenze e raccomandazioni presso i professionisti ospedalieri autorizzati.',
          },
          {
            name: 'Impara',
            body: 'Confronta gli esiti effettivi con le previsioni e le baseline operative concordate.',
            purpose: 'Verificare le aspettative precedenti rispetto agli esiti effettivi.',
          },
        ],
        workflowNote: 'La maturità delle capacità è dichiarata esplicitamente; il flusso non implica che ogni fase sia già completamente implementata.',
        platformLink: 'Vedi la piattaforma in dettaglio',
        whoLabel: 'Stakeholder ospedalieri',
        whoTitle: 'Interessi diversi, un’unica domanda operativa condivisa.',
        whoLead:
          'MindMedix è pensata per supportare diversi ruoli ospedalieri. Questi sono gruppi di partecipanti previsti, non affermazioni che ogni ruolo utilizzi direttamente il prodotto.',
        stakeholders: [
          { role: 'Direzione generale e leadership ospedaliera', body: 'Visione organizzativa della pressione sulla forza lavoro, dell’esposizione operativa e delle priorità di pianificazione.' },
          { role: 'Direttori delle infermieristiche e delle operazioni infermieristiche', body: 'Visibilità sulla capacità dei reparti, sul mix di competenze e sulle conseguenze operative delle decisioni sul personale.' },
          { role: 'Direttori HR e della forza lavoro', body: 'Una visione più chiara di disponibilità, fabbisogni di copertura, andamento degli straordinari e tendenze della forza lavoro.' },
          { role: 'Responsabili delle operazioni ospedaliere', body: 'Segnali utili alla pianificazione, alla revisione delle escalation e al coordinamento operativo.' },
          { role: 'Caposala e responsabili operativi di reparto', body: 'Contesto per la pressione emergente, i requisiti di copertura e le discussioni all’interno del reparto o della divisione.' },
          { role: 'CIO, trasformazione digitale, IT e protezione dati', body: 'Chiarezza su ambito dati, approccio di integrazione, governance, deployment e fattibilità tecnica.' },
        ],
        stakeholderNote: 'Champion, titolare del budget e percorso di procurement dipendono dall’ospedale e dall’ambito di valutazione concordato.',
        useCasesLabel: 'Possibili contesti di valutazione ospedaliera',
        useCasesTitle: 'Quattro contesti illustrativi in cui potrebbe iniziare una valutazione mirata.',
        useCasesLead:
          'Questi sono contesti potenziali, non evidenze di deployment validati in ogni specialità. L’idoneità dipende dai dati disponibili e dall’ambito concordato con l’ospedale.',
        useCases: [
          {
            name: 'Pronto soccorso',
            context: 'La domanda può cambiare rapidamente, mentre la copertura dei turni e le competenze richieste devono restare allineate.',
            challenge: 'I responsabili devono valutare se la capacità disponibile è sufficiente di fronte a picchi previsti e requisiti di escalation.',
            brings: 'MindMedix potrebbe aiutare a mettere in relazione segnali di domanda operativa, pattern di turno e capacità disponibile della forza lavoro.',
            human: 'I team autorizzati restano responsabili della revisione, delle priorità e delle decisioni operative.',
            note: 'Possibile contesto di valutazione, subordinato alla disponibilità di dati adatti.',
          },
          {
            name: 'Reparti di degenza',
            context: 'Le variazioni di capacità, le assenze e gli straordinari possono creare pressione graduale tra più reparti.',
            challenge: 'La direzione operativa ha bisogno di visibilità sulla pressione emergente prima che influisca sulla copertura.',
            brings: 'MindMedix potrebbe aiutare a combinare indicatori aggregati di capacità, straordinari e assenze con il contesto di reparto.',
            human: 'Le decisioni di copertura e riallocazione restano sotto supervisione e responsabilità umana.',
            note: 'Un progetto circoscritto su uno o due reparti può essere un punto di partenza gestibile, ove i dati siano adatti.',
          },
          {
            name: 'Programmi chirurgici',
            context: 'L’attività programmata richiede coordinamento tra disponibilità del personale, competenze e vincoli operativi.',
            challenge: 'I team devono valutare la copertura pianificata rispetto alla disponibilità reale e ai vincoli di programmazione.',
            brings: 'MindMedix potrebbe aiutare a considerare insieme disponibilità della forza lavoro, attività programmata e vincoli operativi.',
            human: 'La pianificazione finale e le modifiche operative restano ai team ospedalieri competenti.',
            note: 'Contesto potenziale, subordinato ai dati disponibili e all’ambito concordato.',
          },
          {
            name: 'Maternità e terapia intensiva',
            context: 'I contesti ad alta acuità richiedono attenzione a competenze, copertura e continuità operativa.',
            challenge: 'I responsabili devono anticipare vincoli di staffing in contesti con margini operativi ridotti.',
            brings: 'MindMedix potrebbe aiutare a collegare requisiti di staffing, competenze rilevanti, capacità disponibile e vincoli operativi ad alta acuità.',
            human: 'Ogni risposta operativa richiede revisione clinico-operativa e decisione umana.',
            note: 'Contesto ad alta acuità: qualsiasi valutazione richiederebbe revisione operativa e dati adatti.',
          },
        ],
        useCasesNote: 'Non sono implicati clienti, deployment o risultati misurati.',
        infraLabel: 'Sistemi esistenti e Workforce Data Layer',
        infraTitle: 'Mantieni i sistemi di riferimento. Aggiungi un livello di intelligence.',
        infraLead:
          'MindMedix è progettata per completare i sistemi HR, delle presenze, delle paghe e di pianificazione turni degli ospedali, non per sostituirli. I sistemi esistenti restano la fonte di riferimento.',
        infraSteps: ['Sistemi ospedalieri esistenti', 'Scambio di dati concordato', 'Workforce Data Layer', 'Valutazione degli scenari', 'Decisioni guidate dall’uomo'],
        architectureLayers: [
          {
            id: 'A',
            label: 'Sistemi ospedalieri esistenti',
            role: 'Fonti di riferimento',
            items: ['Dati HR e del personale', 'Rostering e presenze', 'Assenze e disponibilità', 'Domanda operativa e requisiti di staffing'],
            detail: 'I sistemi ospedalieri esistenti restano le fonti di riferimento. MindMedix è progettata per completarli, non per sostituirli.',
            boundary: 'Non si presume alcuna scrittura automatica nei sistemi ospedalieri.',
          },
          {
            id: 'B',
            label: 'Scambio di dati concordato',
            role: 'Ambito concordato con l’ospedale',
            items: ['Esportazioni CSV o da foglio di calcolo, ove concordate', 'Trasferimento sicuro di file, se valutato', 'API solo dove esista un’interfaccia approvata'],
            detail: 'Categorie di dati e metodi di integrazione vengono valutati e concordati con l’IT e la governance ospedaliera prima di qualsiasi valutazione.',
            boundary: 'Nessuna integrazione viene descritta come operativa senza verifica.',
          },
          {
            id: 'C',
            label: 'Validazione e riconciliazione dei dati',
            role: 'Controlli di qualità',
            items: ['Osservazioni sulla readiness dei dati', 'Controlli di qualità e completezza', 'Riconciliazione con definizioni concordate'],
            detail: 'La qualità e la validazione dei dati vengono riviste prima dell’uso operativo, sulla base dei dati forniti nell’ambito concordato.',
            boundary: 'Le osservazioni dipendono dai dati forniti e dall’ambito di valutazione concordato.',
          },
          {
            id: 'D',
            label: 'Workforce Data Layer MindMedix',
            role: 'Dati strutturati della forza lavoro',
            items: ['Informazioni concordate sulla forza lavoro', 'Contesto della domanda operativa', 'Modello canonico delle operazioni della forza lavoro'],
            detail: 'Il Workforce Data Layer struttura le informazioni concordate per l’analisi e si affianca ai sistemi di riferimento ospedalieri.',
            boundary: 'Architettura concettuale; non è una dichiarazione di integrazioni già operative.',
          },
          {
            id: 'E',
            label: 'Quattro capacità di intelligence',
            role: 'Capacità previste',
            items: [
              'Intelligenza Predittiva della Forza Lavoro · Prototipo',
              'Insights sulla Pressione e sulla Resilienza della Forza Lavoro · In sviluppo / in validazione',
              'Simulazione degli Scenari della Forza Lavoro · In validazione',
              'Analista della Forza Lavoro Assistito da IA · Concetto / in sviluppo',
            ],
            detail: 'Le quattro capacità riflettono la direzione prevista del prodotto. Le etichette di maturità sono quelle approvate nella homepage.',
            boundary: 'Nessuna decisione autonoma sul personale; gli output sono destinati alla revisione professionale.',
          },
          {
            id: 'F',
            label: 'Revisione e autorità ospedaliera',
            role: 'Decisioni guidate dall’uomo',
            items: ['Professionisti ospedalieri autorizzati', 'Revisione di risultati, ipotesi e limitazioni', 'Decisioni operative mantenute dall’ospedale'],
            detail: 'I professionisti ospedalieri esaminano i risultati analitici e mantengono l’autorità sulle decisioni e sugli interventi operativi.',
            boundary: 'MindMedix offre supporto decisionale, non azioni di staffing autonome.',
          },
        ],
        infraPoints: [
          'Le valutazioni iniziali possono utilizzare esportazioni CSV o da foglio di calcolo concordate.',
          'Il trasferimento sicuro di file può essere valutato per scambi ricorrenti di dati.',
          'Le API vengono considerate solo dove esista un’interfaccia approvata e validabile con l’ospedale.',
          'Il deployment è soggetto ai requisiti IT, di sicurezza e di governance dell’ospedale.',
          'Non si presume alcuna scrittura automatica nei sistemi ospedalieri.',
          'Nessuna integrazione viene descritta come operativa senza verifica.',
        ],
        dataDirection:
          'Direzione iniziale dei dati: capacità aggregata della forza lavoro, pattern di turni e roster, domanda operativa di reparto, indicatori aggregati di straordinari e assenze, requisiti di staffing e vincoli operativi.',
        dataNote:
          'L’indirizzo iniziale, incentrato sulla forza lavoro, evita dove possibile i dati clinici a livello di paziente. Campi, aggregazione, identificabilità, trattamento, accesso, conservazione e salvaguardie vengono valutati e concordati con l’ospedale. L’aggregazione non equivale automaticamente all’anonimizzazione.',
        integrationsLink: 'Vedi le integrazioni',
        partnerLabel: 'Programma di partnership con gli ospedali fondatori',
        partnerTitle: 'Un ospedale. Un problema. Un ambito dati concordato. Una valutazione mirata.',
        partnerLead:
          'Il programma è pensato come un ingresso concreto e a basso attrito per un ospedale che vuole esaminare una specifica questione operativa sulla forza lavoro senza sostituire i sistemi esistenti.',
        entryTitle: 'Il punto di partenza',
        entryText:
          'Si parte da una sfida operativa sulla forza lavoro e, ove opportuno, da un reparto o una divisione selezionati. Ambito, durata, responsabilità, termini commerciali e risultati attesi vengono concordati individualmente.',
        hospitalContribTitle: 'Cosa contribuisce l’ospedale',
        hospitalContrib: [
          'Una sfida operativa sulla forza lavoro chiaramente definita.',
          'Il contesto e le priorità operative rilevanti.',
          'Esportazioni di dati concordate e adeguatamente protette.',
          'La partecipazione dei professionisti operativi coinvolti.',
          'Feedback e obiettivi di valutazione definiti insieme.',
        ],
        mindContribTitle: 'Cosa propone di fornire MindMedix',
        mindContrib: [
          'Una valutazione mirata del problema concordato.',
          'Osservazioni sulla readiness e sulla qualità dei dati.',
          'Analisi degli indicatori concordati su forza lavoro e operazioni.',
          'Risultati analitici con ipotesi e limitazioni.',
          'Sessioni di revisione degli scenari, dove la capacità pertinente lo consente.',
          'Un report scritto e strutturato con i risultati.',
          'Raccomandazioni sui prossimi passi basate sui risultati della valutazione.',
        ],
        partnerSteps: [
          'Discussione di idoneità e ambito',
          'Accordo di partnership di progettazione',
          'Revisione della readiness dei dati e della governance',
          'Valutazione mirata e sessioni di revisione',
          'Risultati scritti e prossimi passi',
        ],
        partnerStepDetails: [
          {
            n: '01',
            title: 'Discussione di idoneità e ambito',
            detail: 'Una conversazione iniziale sulla sfida della forza lavoro, sulla rilevanza di una valutazione mirata e su ciò che l’ospedale dovesse concordare prima che vengano considerati i dati.',
          },
          {
            n: '02',
            title: 'Accordo di partnership di progettazione',
            detail: 'Ospedale e MindMedix definiscono la sfida, i professionisti coinvolti, le responsabilità, l’ambito e gli obiettivi di valutazione previsti. Una richiesta di informazioni non costituisce una partnership.',
          },
          {
            n: '03',
            title: 'Revisione della readiness dei dati e della governance',
            detail: 'L’ospedale verifica con i propri stakeholder IT e protezione dati l’adeguatezza dei dati, i campi, l’aggregazione, l’identificabilità, il trattamento, l’accesso, la conservazione e le salvaguardie.',
          },
          {
            n: '04',
            title: 'Valutazione mirata e sessioni di revisione',
            detail: 'MindMedix analizza gli indicatori concordati e discute risultati, ipotesi e limitazioni con i professionisti ospedalieri. Dove la capacità pertinente lo consente, gli scenari vengono esaminati insieme.',
          },
          {
            n: '05',
            title: 'Risultati scritti e prossimi passi',
            detail: 'Un report strutturato riassume osservazioni, limitazioni e raccomandazioni sui prossimi passi. I risultati sono soggetti ad ambito concordato, adeguatezza dei dati e maturità del prodotto.',
          },
        ],
        partnerNote:
          'I risultati proposti sono soggetti ad ambito concordato, adeguatezza dei dati e maturità del prodotto. MindMedix non promette prestazioni predittive, miglioramenti operativi, risparmi economici, software gratuito o esiti garantiti. Una discussione non costituisce una partnership né concede l’accesso ai dati ospedalieri; partnership di progettazione e valutazione formale sono fasi distinte e concordate.',
        partnerCta: 'Discuti una valutazione ospedaliera',
        partnerSecondary: 'Esplora la partnership',
        trustLabel: 'Governance e maturità del prodotto',
        trustTitle: 'La fiducia va dichiarata con cautela, non data per scontata.',
        trustLead: 'Gli accordi di governance dipendono dal contesto del progetto e richiedono revisione da parte dell’ospedale. La maturità delle capacità è indicata esplicitamente.',
        trustPoints: [
          { title: 'Ambito dati definito e minimizzazione', body: 'Vengono definite solo le informazioni necessarie alla valutazione concordata.' },
          { title: 'Trattamento, accesso e conservazione', body: 'Le modalità vengono valutate e concordate con gli stakeholder ospedalieri.' },
          { title: 'Supervisione umana e responsabilità', body: 'I professionisti ospedalieri mantengono l’autorità sulle decisioni operative.' },
          { title: 'Tracciabilità e limitazioni', body: 'Gli output analitici dovrebbero indicare dati, ipotesi e limitazioni.' },
        ],
        maturity: [
          { name: 'Intelligenza Predittiva della Forza Lavoro', status: 'Prototipo' },
          { name: 'Insights sulla Pressione e sulla Resilienza della Forza Lavoro', status: 'In sviluppo / in validazione' },
          { name: 'Simulazione degli Scenari della Forza Lavoro', status: 'In validazione' },
          { name: 'Analista della Forza Lavoro Assistito da IA', status: 'Concetto / in sviluppo' },
        ],
        trustLinks: { security: 'Sicurezza e privacy', research: 'Ricerca ed evidenze', platform: 'Piattaforma' },
        faqLabel: 'Domande per gli ospedali',
        faqTitle: 'Domande frequenti degli stakeholder ospedalieri.',
        faqs: [
          {
            q: 'Cosa è progettata a fare MindMedix AI per gli ospedali?',
            a: 'MindMedix sta sviluppando una piattaforma di decision intelligence della forza lavoro per aiutare gli ospedali a comprendere la pressione emergente, approfondire i fattori contribuenti, valutare scenari e supportare decisioni operative guidate dall’uomo.',
          },
          {
            q: 'Chi partecipa all’interno dell’ospedale?',
            a: 'A seconda dell’ambito concordato: leadership ospedaliera, direzioni infermieristiche e delle operazioni infermieristiche, HR e forza lavoro, responsabili operativi, caposala e responsabili clinico-operativi, team IT, trasformazione digitale e protezione dati.',
          },
          {
            q: 'MindMedix sostituisce i sistemi HR o di rostering esistenti?',
            a: 'No. È progettata come livello di intelligence accanto ai sistemi esistenti, che restano la fonte di riferimento.',
          },
          {
            q: 'Quali dati sono necessari?',
            a: 'L’indirizzo iniziale riguarda capacità aggregata della forza lavoro, turni pianificati ed effettivi, assenze, requisiti di staffing e selezionati indicatori operativi. Campi e livelli di aggregazione vengono concordati con l’ospedale prima della valutazione.',
          },
          {
            q: 'Come vengono affrontate privacy e governance?',
            a: 'Ambito dati, metodi di trasferimento, accessi, conservazione e salvaguardie vengono valutati e concordati con IT e protezione dati. L’aggregazione non equivale automaticamente all’anonimizzazione.',
          },
          {
            q: 'MindMedix prende decisioni di staffing in modo automatico?',
            a: 'No. Fornisce analisi e supporto decisionale; i professionisti ospedalieri autorizzati mantengono l’autorità decisionale.',
          },
          {
            q: 'Cosa è attualmente implementato e cosa è in sviluppo?',
            a: 'Intelligenza Predittiva della Forza Lavoro è un prototipo; Insights sulla Pressione e sulla Resilienza della Forza Lavoro sono in sviluppo e validazione; Simulazione degli Scenari della Forza Lavoro è in validazione; Analista della Forza Lavoro Assistito da IA è in fase di concetto e sviluppo.',
          },
          {
            q: 'Cosa comporta una partnership con gli ospedali fondatori?',
            a: 'Una discussione iniziale, un eventuale accordo di partnership di progettazione e una valutazione formale separata. Ambito, responsabilità e risultati attesi vengono concordati individualmente.',
          },
          {
            q: 'Un ospedale può iniziare da un solo reparto o da una sola divisione?',
            a: 'Sì, ove i dati siano adatti e l’ambito concordato. Un progetto circoscritto su uno o due reparti può essere un punto di partenza gestibile.',
          },
          {
            q: 'Cosa riceve l’ospedale da una valutazione?',
            a: 'Sono proposti: osservazioni sulla readiness e qualità dei dati, analisi degli indicatori concordati, risultati con ipotesi e limitazioni, sessioni di revisione degli scenari, un report scritto e raccomandazioni sui prossimi passi, soggetti ad ambito concordato, adeguatezza dei dati e maturità del prodotto.',
          },
          {
            q: 'Esiste una durata fissa o un impegno commerciale?',
            a: 'No. Durata, termini commerciali, responsabilità e risultati attesi vengono discussi e concordati individualmente in base al contesto dell’ospedale.',
          },
          {
            q: 'MindMedix lavora con agenzie di staffing?',
            a: 'Le agenzie di staffing restano potenziali partner approvati dell’ecosistema, all’interno di flussi di coordinamento governati dall’ospedale. Il coordinamento del personale è un’estensione futura, non una delle quattro capacità di intelligence principali.',
          },
        ],
        finalLabel: 'Partnership fondatrice',
        finalTitle: 'Inizia da una sfida sulla forza lavoro che il tuo ospedale vuole comprendere.',
        finalBody:
          'Discuti una valutazione mirata costruita su un ambito dati concordato, con i sistemi esistenti mantenuti e le decisioni operative in capo ai professionisti ospedalieri.',
        finalCta: 'Discuti una valutazione ospedaliera',
      }
    : {
        heroEyebrow: 'For hospitals',
        heroTitle: 'One hospital. One operational workforce challenge. One focused evaluation.',
        heroLead:
          'MindMedix is building a workforce decision-intelligence platform that works alongside the HR, rostering, attendance and workforce-management systems hospitals already use. It connects agreed workforce and operational information so hospital teams can understand emerging pressure, investigate contributing factors and evaluate possible interventions.',
        heroPrimary: 'Discuss a hospital evaluation',
        heroSecondary: 'Explore the Platform',
        heroNote:
          'Designed for hospital operations. Human-led decisions remain with hospital professionals. No replacement of existing systems is required for an initial evaluation.',
        challengeLabel: 'The institutional workforce challenge',
        challengeTitle: 'Workforce pressure rarely arrives without operational signals.',
        challengeLead:
          'Hospital leaders must balance demand, capacity, skills and operational constraints. When information is fragmented and decisions are made under time pressure, the same patterns recur.',
        challenges: [
          {
            n: '01',
            title: 'Recurring workforce pressure',
            body: 'Short-notice staffing disruptions and repeated overtime pull managers into reactive coverage decisions. Dependency on temporary staff can grow, operational management workload increases, and the underlying cost drivers remain difficult to understand.',
          },
          {
            n: '02',
            title: 'Fragmented workforce information',
            body: 'HR and employee information, rostering and attendance, absence and availability, operational demand, staffing requirements and relevant skills sit in different systems and reporting processes.',
          },
          {
            n: '03',
            title: 'Hidden capacity and skill-mix risks',
            body: 'Adequate headcount does not necessarily mean adequate skill coverage. Limited availability of critical competencies and dependency on a small number of experienced people can make a department fragile.',
          },
          {
            n: '04',
            title: 'Difficult operational decisions',
            body: 'Comparing possible staffing interventions requires understanding the consequences of changes, balancing capacity against operational requirements and evaluating scenarios before committing resources.',
          },
        ],
        valueLabel: 'What MindMedix brings',
        valueTitle: 'A decision-intelligence approach built around the hospital’s agreed data.',
        valueLead:
          'MindMedix is developing intelligence that connects agreed data, explains emerging pressure, anticipates capacity risks and supports scenario comparison. This workflow describes the intended product direction; capabilities are at different stages of development and validation.',
        workflowLabel: 'Decision-intelligence workflow',
        loop: [
          {
            name: 'Connect',
            body: 'Bring together agreed workforce and operational data from the hospital’s existing systems.',
            purpose: 'Establish the agreed source data needed for every later stage.',
          },
          {
            name: 'Understand',
            body: 'Identify emerging capacity pressure, recurring disruptions and the factors contributing to them.',
            purpose: 'Explain where pressure is emerging and which factors contribute to it.',
          },
          {
            name: 'Predict',
            body: 'Estimate potential future workforce risks using documented analytical methods appropriate to each capability.',
            purpose: 'Anticipate possible future capacity risks before they affect the shift.',
          },
          {
            name: 'Simulate',
            body: 'Compare alternative workforce scenarios and their operational implications. Financial dimensions depend on reliable data and agreed assumptions.',
            purpose: 'Compare interventions against constraints and transparent assumptions.',
          },
          {
            name: 'Decide',
            body: 'Present evidence and recommendations for authorised hospital professionals to review.',
            purpose: 'Keep evidence and recommendations with authorised hospital professionals.',
          },
          {
            name: 'Learn',
            body: 'Compare actual outcomes with forecasts and agreed operational baselines.',
            purpose: 'Test earlier expectations against actual outcomes.',
          },
        ],
        workflowNote: 'Capability maturity is stated explicitly; the workflow does not imply that every stage is fully implemented.',
        platformLink: 'View the platform in detail',
        whoLabel: 'Hospital stakeholders',
        whoTitle: 'Different interests, one shared operational question.',
        whoLead: 'MindMedix is intended to support a range of hospital roles. These are anticipated participant groups, not claims that every role uses the product directly.',
        stakeholders: [
          { role: 'Hospital executive leadership', body: 'Organisation-wide view of workforce pressure, operational exposure and planning priorities.' },
          { role: 'Directors of nursing and nursing operations', body: 'Visibility of ward-level capacity, skill mix and the operational consequences of staffing decisions.' },
          { role: 'HR and workforce directors', body: 'A clearer view of availability, coverage needs, overtime patterns and workforce trends.' },
          { role: 'Hospital operations managers', body: 'Signals that support planning, escalation review and operational coordination.' },
          { role: 'Ward managers and clinical operations leaders', body: 'Context for emerging pressure, coverage requirements and discussions within the ward or department.' },
          { role: 'CIO, digital transformation, IT and data protection stakeholders', body: 'Clarity on data scope, integration approach, governance, deployment and technical feasibility.' },
        ],
        stakeholderNote: 'The actual champion, budget owner and procurement route depend on the hospital and the agreed evaluation scope.',
        useCasesLabel: 'Potential hospital evaluation contexts',
        useCasesTitle: 'Four illustrative settings where a focused evaluation could begin.',
        useCasesLead: 'These are potential contexts, not evidence of validated deployments in each specialty. Suitability depends on the hospital’s data and agreed scope.',
        useCases: [
          {
            name: 'Emergency departments',
            context: 'Demand can change rapidly while shift coverage and required skills must stay aligned.',
            challenge: 'Leaders need to assess whether available capacity is sufficient against anticipated surges and escalation requirements.',
            brings: 'MindMedix could help bring together operational demand signals, shift patterns and available workforce capacity.',
            human: 'Authorised teams remain responsible for review, prioritisation and operational decisions.',
            note: 'A possible evaluation context where suitable data is available.',
          },
          {
            name: 'Inpatient wards',
            context: 'Capacity variation, absence and overtime can create gradual pressure across wards.',
            challenge: 'Operational leadership needs visibility of emerging pressure before it affects coverage.',
            brings: 'MindMedix could help combine aggregate capacity, overtime and absence indicators with ward-level context.',
            human: 'Coverage and reallocation decisions remain under human oversight and accountability.',
            note: 'A bounded one- or two-ward evaluation may be a manageable initial setting where data is suitable.',
          },
          {
            name: 'Surgical programmes',
            context: 'Planned activity requires coordination across workforce availability, skills and operational constraints.',
            challenge: 'Teams need to evaluate planned coverage against real availability and scheduling constraints.',
            brings: 'MindMedix could help consider workforce availability, scheduled activity and operational constraints together.',
            human: 'Final planning and operational adjustments remain with responsible hospital teams.',
            note: 'A potential context, subject to available data and agreed scope.',
          },
          {
            name: 'Maternity and critical care',
            context: 'High-acuity settings require close attention to skills, coverage and operational continuity.',
            challenge: 'Leaders need to anticipate staffing constraints in settings where operational margins are limited.',
            brings: 'MindMedix could help connect staffing requirements, relevant skills, available capacity and high-acuity operational constraints.',
            human: 'Any operational response requires clinical-operational review and human-led decision-making.',
            note: 'A high-acuity context; any evaluation would require operational review and suitable data.',
          },
        ],
        useCasesNote: 'No customer, deployment or measured outcome is implied.',
        infraLabel: 'Existing systems and the Workforce Data Layer',
        infraTitle: 'Keep the systems of record. Add an intelligence layer.',
        infraLead: 'MindMedix is designed to complement hospital HR, attendance, payroll and rostering systems, not replace them. Existing systems remain the source of record.',
        infraSteps: ['Existing hospital systems', 'Agreed data exchange', 'Workforce Data Layer', 'Scenario evaluation', 'Human-led decisions'],
        architectureLayers: [
          {
            id: 'A',
            label: 'Existing hospital systems',
            role: 'Systems of record',
            items: ['HR and workforce records', 'Rostering and attendance', 'Absence and availability', 'Operational demand and staffing requirements'],
            detail: 'Existing hospital systems remain the source of record. MindMedix is designed to complement them, not replace them.',
            boundary: 'No automatic write-back into hospital systems is assumed.',
          },
          {
            id: 'B',
            label: 'Agreed data exchange',
            role: 'Hospital-agreed scope',
            items: ['CSV or spreadsheet exports where agreed', 'Secure file transfer where assessed', 'APIs only where an approved interface exists'],
            detail: 'Data categories and integration methods are assessed and agreed with hospital IT and governance before any evaluation.',
            boundary: 'No integration is described as operational without verification.',
          },
          {
            id: 'C',
            label: 'Data validation and reconciliation',
            role: 'Quality checks',
            items: ['Data-readiness observations', 'Quality and completeness checks', 'Reconciliation against agreed definitions'],
            detail: 'Data quality and validation are reviewed before operational use, using the data provided under the agreed scope.',
            boundary: 'Observations depend on the data supplied and the agreed evaluation scope.',
          },
          {
            id: 'D',
            label: 'MindMedix Workforce Data Layer',
            role: 'Structured workforce data',
            items: ['Agreed workforce information', 'Operational demand context', 'Canonical workforce operations model'],
            detail: 'The Workforce Data Layer structures agreed information for analysis and sits alongside hospital systems of record.',
            boundary: 'Conceptual architecture; not a claim of deployed integrations.',
          },
          {
            id: 'E',
            label: 'Four intelligence capabilities',
            role: 'Intended capabilities',
            items: [
              'Predictive Workforce Intelligence · Prototype',
              'Workforce Pressure & Resilience Insights · Under development / validation',
              'Workforce Scenario Simulation · Under validation',
              'AI-Assisted Workforce Analyst · Concept / development',
            ],
            detail: 'These four capabilities reflect the intended product direction. Maturity labels are shown exactly as approved on the homepage.',
            boundary: 'No autonomous staffing decisions; outputs are for professional review.',
          },
          {
            id: 'F',
            label: 'Hospital review and decision authority',
            role: 'Human-led decisions',
            items: ['Authorised hospital professionals', 'Review of findings, assumptions and limitations', 'Operational decisions retained by the hospital'],
            detail: 'Hospital professionals review analytical findings and retain authority over operational decisions and interventions.',
            boundary: 'MindMedix provides decision support, not autonomous staffing actions.',
          },
        ],
        infraPoints: [
          'Initial evaluations may use agreed CSV or spreadsheet exports.',
          'Secure file transfer may be assessed for recurring data exchange.',
          'APIs are considered only where an approved interface exists and can be validated with the hospital.',
          'Deployment is subject to hospital IT, security and governance requirements.',
          'No automatic write-back into hospital systems is assumed.',
          'No integration is described as operational without verification.',
        ],
        dataDirection: 'Initial data direction: aggregated workforce capacity, shift and roster patterns, ward-level operational demand, aggregated overtime and absence indicators, staffing requirements and operational constraints.',
        dataNote:
          'The initial workforce-focused direction avoids patient-level clinical records where possible. Fields, aggregation, identifiability, processing, access, retention and safeguards are assessed and agreed with the hospital. Aggregation is not automatically anonymisation.',
        integrationsLink: 'View integrations',
        partnerLabel: 'Founding Hospital Design Partner Programme',
        partnerTitle: 'One hospital. One problem. One agreed data scope. One focused evaluation.',
        partnerLead: 'The programme is designed as a tangible, low-friction entry point for a hospital that wants to examine a specific workforce operations question without replacing existing systems.',
        entryTitle: 'The entry point',
        entryText: 'Start with one operational workforce challenge and, where suitable, one selected department or ward. Scope, duration, responsibilities, commercial terms and deliverables are agreed individually.',
        hospitalContribTitle: 'What the hospital contributes',
        hospitalContrib: [
          'One defined operational workforce challenge.',
          'Relevant operational context and priorities.',
          'Agreed and appropriately protected data exports.',
          'Participation from relevant operational stakeholders.',
          'Feedback and jointly defined evaluation objectives.',
        ],
        mindContribTitle: 'What MindMedix proposes to provide',
        mindContrib: [
          'A focused assessment of the agreed problem.',
          'Data-readiness and data-quality observations.',
          'Analysis of agreed workforce and operational indicators.',
          'Analytical findings with assumptions and limitations.',
          'Scenario-review sessions where the relevant capability supports them.',
          'A structured written findings report.',
          'Recommended next steps based on evaluation results.',
        ],
        partnerSteps: [
          'Discussion of fit and scope',
          'Design partnership agreement',
          'Data readiness and governance review',
          'Focused evaluation and review sessions',
          'Written findings and next steps',
        ],
        partnerStepDetails: [
          {
            n: '01',
            title: 'Discussion of fit and scope',
            detail: 'An initial conversation about the workforce problem, whether a focused evaluation is relevant, and what the hospital would need to agree before any data is considered.',
          },
          {
            n: '02',
            title: 'Design partnership agreement',
            detail: 'Hospital and MindMedix agree the challenge, participating professionals, responsibilities, scope and intended evaluation objectives. An enquiry alone does not create a partnership.',
          },
          {
            n: '03',
            title: 'Data readiness and governance review',
            detail: 'The hospital reviews data suitability, fields, aggregation, identifiability, processing, access, retention and safeguards with its IT and data protection stakeholders.',
          },
          {
            n: '04',
            title: 'Focused evaluation and review sessions',
            detail: 'MindMedix analyses the agreed indicators and discusses findings, assumptions and limitations with the relevant hospital professionals. Where a capability supports it, scenarios are reviewed together.',
          },
          {
            n: '05',
            title: 'Written findings and next steps',
            detail: 'A structured written report summarises observations, limitations and recommended next steps. Deliverables depend on agreed scope, data suitability and product maturity.',
          },
        ],
        partnerNote:
          'Proposed deliverables are subject to agreed scope, data suitability and product maturity. MindMedix does not promise forecasting performance, operational improvements, cost savings, free software or guaranteed evaluation outcomes. A discussion does not create a partnership or grant access to hospital data; a design partnership and a formal evaluation are separate, agreed stages.',
        partnerCta: 'Discuss a hospital evaluation',
        partnerSecondary: 'Explore the partnership',
        trustLabel: 'Governance and product maturity',
        trustTitle: 'Trust is stated carefully, not assumed.',
        trustLead: 'Governance arrangements depend on project context and require hospital review. Capability maturity is labelled explicitly.',
        trustPoints: [
          { title: 'Defined data scope and minimisation', body: 'Only information needed for the agreed evaluation is defined.' },
          { title: 'Processing, access and retention', body: 'Arrangements are assessed and agreed with hospital stakeholders.' },
          { title: 'Human oversight and accountability', body: 'Hospital professionals retain authority over operational decisions.' },
          { title: 'Traceability and limitations', body: 'Analytical outputs should identify data, assumptions and limitations.' },
        ],
        maturity: [
          { name: 'Predictive Workforce Intelligence', status: 'Prototype' },
          { name: 'Workforce Pressure & Resilience Insights', status: 'Under development / validation' },
          { name: 'Workforce Scenario Simulation', status: 'Under validation' },
          { name: 'AI-Assisted Workforce Analyst', status: 'Concept / development' },
        ],
        trustLinks: { security: 'Security & Privacy', research: 'Research & Evidence', platform: 'Platform' },
        faqLabel: 'Hospital FAQs',
        faqTitle: 'Questions from hospital stakeholders.',
        faqs: [
          {
            q: 'What is MindMedix AI designed to do for hospitals?',
            a: 'MindMedix is developing a workforce decision-intelligence platform to help hospitals understand emerging pressure, investigate contributing factors, evaluate scenarios and support human-led operational decisions.',
          },
          {
            q: 'Who inside the hospital participates?',
            a: 'Depending on the agreed scope: hospital leadership, nursing and nursing operations directors, HR and workforce leaders, operations managers, ward and clinical operations leaders, and IT, digital transformation and data protection teams.',
          },
          {
            q: 'Does MindMedix replace our existing HR or rostering systems?',
            a: 'No. It is designed as an intelligence layer alongside existing systems, which remain the source of record.',
          },
          {
            q: 'What data is required?',
            a: 'The initial direction covers aggregated workforce capacity, planned and actual shifts, absence, staffing requirements and selected operational indicators. Fields and aggregation levels are agreed with the hospital before evaluation.',
          },
          {
            q: 'How are privacy and governance addressed?',
            a: 'Data scope, transfer methods, access, retention and safeguards are assessed and agreed with hospital IT and data protection stakeholders. Aggregation is not automatically anonymisation.',
          },
          {
            q: 'Does MindMedix make staffing decisions automatically?',
            a: 'No. It provides analysis and decision support; authorised hospital professionals retain decision authority.',
          },
          {
            q: 'What is currently implemented versus under development?',
            a: 'Predictive Workforce Intelligence is a prototype; Workforce Pressure & Resilience Insights are under development and validation; Workforce Scenario Simulation is under validation; AI-Assisted Workforce Analyst is at concept and development stage.',
          },
          {
            q: 'What does a founding hospital partnership involve?',
            a: 'An initial discussion, an optional design partnership agreement, and a separate formal evaluation. Scope, responsibilities and expected deliverables are agreed individually.',
          },
          {
            q: 'Can a hospital begin with one ward or department?',
            a: 'Yes, where data is suitable and the scope is agreed. A bounded one- or two-ward project may be a manageable starting point.',
          },
          {
            q: 'What does the hospital receive from an evaluation?',
            a: 'Proposed outputs include data-readiness and quality observations, analysis of agreed indicators, findings with assumptions and limitations, scenario-review sessions, a structured written report and recommended next steps. All are subject to agreed scope, data suitability and product maturity.'
          },
          {
            q: 'Is there a fixed duration or commercial commitment?',
            a: 'No. Duration, commercial terms, responsibilities and expected deliverables are discussed and agreed individually based on the hospital context.',
          },
          {
            q: 'Does MindMedix work with staffing agencies?',
            a: 'Staffing agencies remain potential approved ecosystem partners within hospital-governed coordination workflows. Staffing coordination is a future coordination extension, not one of the four core intelligence capabilities.',
          },
        ],
        finalLabel: 'Founding partnership',
        finalTitle: 'Start with one workforce challenge your hospital wants to understand.',
        finalBody: 'Discuss a focused evaluation built around one agreed data scope, with existing systems retained and hospital professionals retaining decision authority.',
        finalCta: 'Discuss a hospital evaluation',
      }

  return (
    <>
      <Nav />
      <main id="main-content" tabIndex={-1}>

      {/* 1. Hero */}
      <section className="bg-void pt-32 pb-20 md:pt-40 md:pb-28" aria-labelledby="h-hero">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.heroEyebrow}</p>
              <h1 id="h-hero" className="mt-6 max-w-4xl font-sans text-display-lg text-balance text-text">{c.heroTitle}</h1>
              <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-text-muted">{c.heroLead}</p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <ButtonLink href={`/${locale}/contact?interest=partnership`} size="lg">{c.heroPrimary}</ButtonLink>
                <ButtonLink href={`/${locale}/platform`} variant="outline" size="lg">{c.heroSecondary}</ButtonLink>
              </div>
              <p className="mt-8 max-w-2xl text-sm leading-relaxed text-text-faint">{c.heroNote}</p>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative overflow-hidden rounded-card border border-line bg-void-surface">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/hospital-team.webp"
                    alt={isIt ? 'Team ospedaliero in contesto operativo' : 'Hospital team in an operational setting'}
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

      {/* 2. Institutional challenge */}
      <section className="bg-paper py-24 md:py-32" aria-labelledby="h-challenge">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
            <SectionHeader id="h-challenge" eyebrow={c.challengeLabel} title={c.challengeTitle} lead={c.challengeLead} tone="light" />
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

      {/* 3. Approach / canonical workflow */}
      <section className="bg-void py-24 md:py-32" aria-labelledby="h-value">
        <Container>
          <div>
            <div>
              <SectionHeader id="h-value" eyebrow={c.valueLabel} title={c.valueTitle} lead={c.valueLead} />
              <div className="mt-10">
                <WorkflowExplorer
                  steps={c.loop}
                  label={c.workflowLabel}
                  note={c.workflowNote}
                  selectLabel={isIt ? 'Seleziona una fase per esaminarne descrizione e scopo.' : 'Select a stage to inspect its description and purpose.'}
                  descriptionLabel={isIt ? 'Descrizione' : 'Description'}
                  purposeLabel={isIt ? 'Scopo previsto' : 'Intended purpose'}
                />
                <div className="mt-8">
                  <Link href={`/${locale}/platform`} className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-bright hover:text-accent">
                    {c.platformLink} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Stakeholders */}
      <section className="bg-paper py-24 md:py-32" aria-labelledby="h-who">
        <Container>
          <SectionHeader id="h-who" eyebrow={c.whoLabel} title={c.whoTitle} lead={c.whoLead} tone="light" />
          <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {c.stakeholders.map((s, i) => (
              <Reveal key={s.role} delay={i * 60}>
                <div className="h-full rounded-card border border-line-light bg-paper-warm p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent/80">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-4 font-sans text-base font-medium tracking-tight text-ink">{s.role}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-xs leading-relaxed text-ink-soft/65">{c.stakeholderNote}</p>
        </Container>
      </section>

      {/* 5. Potential evaluation contexts */}
      <section className="bg-void py-24 md:py-32" aria-labelledby="h-usecases">
        <Container>
          <SectionHeader id="h-usecases" eyebrow={c.useCasesLabel} title={c.useCasesTitle} lead={c.useCasesLead} />
          <div className="mt-14 space-y-6">
            {c.useCases.map((u, i) => (
              <Reveal key={u.name} delay={i * 80}>
                <article className="grid gap-0 overflow-hidden rounded-card border border-line bg-void-surface lg:grid-cols-[0.9fr_1.1fr]">
                  <div className="p-8 md:p-10">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{String(i + 1).padStart(2, '0')}</p>
                    <h3 className="mt-4 font-sans text-2xl font-light tracking-tight text-text">{u.name}</h3>
                    <p className="mt-4 text-base leading-relaxed text-text-muted">{u.context}</p>
                    <div className="mt-6 rounded-control border border-line bg-void p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{isIt ? 'Sfida decisionale' : 'Decision challenge'}</p>
                      <p className="mt-2 text-sm leading-relaxed text-text-muted">{u.challenge}</p>
                    </div>
                  </div>
                  <div className="border-t border-line p-8 md:p-10 lg:border-l lg:border-t-0">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent/80">{isIt ? 'Cosa MindMedix potrebbe riunire' : 'What MindMedix could help bring together'}</p>
                      <p className="mt-3 text-sm leading-relaxed text-text-muted">{u.brings}</p>
                    </div>
                    <div className="mt-6 border-t border-line pt-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{isIt ? 'Revisione guidata dall’uomo' : 'Human-led review'}</p>
                      <p className="mt-3 text-sm leading-relaxed text-text-muted">{u.human}</p>
                    </div>
                    <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-text-muted">{u.note}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-xs leading-relaxed text-text-muted">{c.useCasesNote}</p>
        </Container>
      </section>

      {/* 6. Existing systems and Workforce Data Layer */}
      <section className="bg-paper py-24 md:py-32" aria-labelledby="h-infra">
        <Container>
          <SectionHeader id="h-infra" eyebrow={c.infraLabel} title={c.infraTitle} lead={c.infraLead} tone="light" />
          <div className="mt-14">
            <ArchitectureExplorer
              layers={c.architectureLayers}
              label={c.infraLabel}
              selectLabel={isIt ? 'Seleziona un livello per esaminarne ruolo, contenuto e perimetro.' : 'Select a layer to inspect its role, contents and boundary.'}
              conceptualLabel={isIt ? 'Architettura concettuale. Non sono implicate integrazioni già operative.' : 'Conceptual architecture. No deployed integrations are implied.'}
              hospitalLabel={isIt ? 'Ospedale' : 'Hospital'}
              mindmedixLabel={isIt ? 'MindMedix' : 'MindMedix'}
              detailLabel={isIt ? 'Livello' : 'Layer'}
              boundaryLabel={isIt ? 'Nota di perimetro' : 'Boundary note'}
              footNote={isIt
                ? 'Categorie di dati e metodi di integrazione dipendono dall’accordo con l’ospedale. Nessuna scrittura automatica nei sistemi ospedalieri e nessuna decisione di staffing autonoma.'
                : 'Data categories and integration methods depend on hospital agreement. No automatic write-back into hospital systems and no autonomous staffing decisions.'}
            />
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <div className="h-full rounded-card border border-line-light bg-paper-warm p-6">
                <ul className="space-y-3">
                  {c.infraPoints.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-ink-soft/80">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link href={`/${locale}/integrations`} className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-accent hover:text-accent/80">
                    {c.integrationsLink} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="h-full rounded-card border border-line-light bg-paper-warm p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/55">{isIt ? 'Direzione iniziale dei dati' : 'Initial data direction'}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft/80">{c.dataDirection}</p>
                <p className="mt-6 border-t border-line-light pt-4 text-xs leading-relaxed text-ink-soft/65">{c.dataNote}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 7. Founding Hospital Design Partner Programme */}
      <section className="bg-void py-24 md:py-32" aria-labelledby="h-partner">
        <Container>
          <SectionHeader id="h-partner" eyebrow={c.partnerLabel} title={c.partnerTitle} lead={c.partnerLead} />
          <Reveal delay={60}>
            <div className="mt-10 rounded-card border border-accent-500/40 bg-void-surface p-6 md:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-400">{c.entryTitle}</p>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-text">{c.entryText}</p>
            </div>
          </Reveal>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[{ title: c.hospitalContribTitle, items: c.hospitalContrib }, { title: c.mindContribTitle, items: c.mindContrib }].map((col, i) => (
              <Reveal key={col.title} delay={i * 90}>
                <div className="h-full rounded-card border border-line bg-void-surface p-8">
                  <h3 className="font-sans text-xl font-light tracking-tight text-text">{col.title}</h3>
                  <ul className="mt-6 space-y-3">
                    {col.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-text-muted">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <div className="mt-8 rounded-card border border-line bg-void-surface p-6 md:p-8">
              <EvaluationPathway
                steps={c.partnerStepDetails}
                label={isIt ? 'Fasi di collaborazione' : 'Engagement stages'}
                selectLabel={isIt ? 'Seleziona una fase per leggerne lo scopo.' : 'Select a stage to read its explanation.'}
                detailLabel={isIt ? 'Fase della valutazione' : 'Evaluation stage'}
              />
              <p className="mt-6 text-sm leading-relaxed text-text-muted">{c.partnerNote}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <ButtonLink href={`/${locale}/contact?interest=partnership`} size="lg">{c.partnerCta}</ButtonLink>
                <ButtonLink href={`/${locale}/contact?interest=partnership`} variant="outline" size="lg">{c.partnerSecondary}</ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 8. Governance and maturity */}
      <section className="bg-paper py-24 md:py-32" aria-labelledby="h-trust">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
            <div>
              <SectionHeader id="h-trust" eyebrow={c.trustLabel} title={c.trustTitle} lead={c.trustLead} tone="light" />
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {c.trustPoints.map((t, i) => (
                  <Reveal key={t.title} delay={i * 60}>
                    <div className="h-full rounded-card border border-line-light bg-paper-warm p-5">
                      <h3 className="font-sans text-sm font-medium text-ink">{t.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft/75">{t.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href={`/${locale}/security`} className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent hover:text-accent/80">{c.trustLinks.security}</Link>
                <Link href={`/${locale}/research`} className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent hover:text-accent/80">{c.trustLinks.research}</Link>
                <Link href={`/${locale}/platform`} className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent hover:text-accent/80">{c.trustLinks.platform}</Link>
              </div>
            </div>
            <Reveal delay={100}>
              <div className="rounded-card border border-line-light bg-paper-warm p-6 md:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/55">{isIt ? 'Maturità delle capacità' : 'Capability maturity'}</p>
                <div className="mt-6 space-y-4">
                  {c.maturity.map((m) => (
                    <div key={m.name} className="flex items-start justify-between gap-4 border-b border-line-light pb-4 last:border-b-0 last:pb-0">
                      <p className="text-sm font-medium text-ink">{m.name}</p>
                      <span className="shrink-0 text-right font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/60">{m.status}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-6 border-t border-line-light pt-4 text-xs leading-relaxed text-ink-soft/65">
                  {isIt
                    ? 'Il coordinamento del personale resta una possibile estensione futura, non una capacità di intelligence principale.'
                    : 'Staffing coordination remains a possible future extension, not a core intelligence capability.'}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 9. FAQ */}
      <HospitalFaqAccordion eyebrow={c.faqLabel} title={c.faqTitle} items={c.faqs} />

      {/* 10. Final CTA */}
      <section className="bg-paper py-24 md:py-32" aria-labelledby="h-final">
        <Container>
          <Reveal>
            <div
              className="relative overflow-hidden rounded-card border border-white/15 p-8 md:p-12 text-center"
              style={{ backgroundImage: 'url(/platform-hero-hospital.jpeg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
              <div aria-hidden="true" className="absolute inset-0" style={{ background: 'rgba(10,11,10,0.88)' }} />
              <div className="relative">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.finalLabel}</p>
                <h2 id="h-final" className="mx-auto mt-6 max-w-3xl font-sans text-display-md text-balance text-text">{c.finalTitle}</h2>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#dfe5df]">{c.finalBody}</p>
                <div className="mt-10">
                  <ButtonLink href={`/${locale}/contact?interest=partnership`} variant="primary" className="border-paper bg-paper text-ink hover:bg-paper-soft focus-visible:outline-white" size="lg">{c.finalCta}</ButtonLink>
                </div>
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
