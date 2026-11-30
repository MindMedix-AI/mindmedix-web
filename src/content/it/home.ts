import { homeEn, type HomeEn } from '../en/home'

export const homeIt: HomeEn = {
  ...homeEn,
  meta: {
    title: 'Intelligenza Operativa per Ospedali Europei | MindMedix AI',
    description:
      'MindMedix AI collega i dati di forza lavoro ospedaliera all’intelligence predittiva, alla pianificazione operativa e ai workflow coordinati di staffing accanto ai sistemi esistenti.',
  },
  nav: {
    ...homeEn.nav,
    platform: 'Piattaforma',
    problem: 'Il problema',
    how: 'Come funziona',
    product: 'Prodotto',
    hospitals: 'Ospedali',
    agencies: 'Agenzie di staffing',
    integrations: 'Integrazioni',
    security: 'Sicurezza e AI',
    evidence: 'Ricerca',
    founder: 'Fondatore',
    pilot: 'Partnership fondatrice',
    faq: 'FAQ',
    contact: 'Contatto',
    requestPilot: 'Partnership con gli ospedali fondatori',
    explorePlatform: 'Esplora la Piattaforma',
  },
  hero: {
    ...homeEn.hero,
    kicker: null as string | null,
    headline: 'Anticipa la pressione sul personale. Prendi decisioni di staffing migliori.',
    subheadline:
      'MindMedix sta costruendo un livello di decision intelligence per la forza lavoro ospedaliera che unisce capacità della forza lavoro e segnali di domanda operativa per prevedere carenze di personale, spiegare la pressione emergente e supportare la pianificazione operativa guidata dall’uomo accanto ai sistemi esistenti.',
    ctas: [
      { label: 'Esplora la Piattaforma', href: '/platform' },
      { label: 'Esplora la partnership fondatrice', href: '/contact?interest=partnership' },
    ],
    assurance: 'Intelligenza operativa della forza lavoro per ospedali europei — non un sistema di decisione clinica.',
    pillars: [
      { title: 'Prevedi', body: 'Anticipa le carenze di capacità.' },
      { title: 'Spiega', body: 'Comprendi i fattori contribuenti.' },
      { title: 'Simula', body: 'Confronta scenari di staffing.' },
      { title: 'Decidi', body: 'Mantieni l’autorità umana.' },
      { title: 'Coordina', body: 'Supporta la capacità approvata.' },
      { title: 'Impara', body: 'Rivedi gli esiti nel tempo.' },
    ],
  },
  problem: {
    ...homeEn.problem,
    label: 'Il Problema Istituzionale',
    title: 'La tensione sulla forza lavoro cresce in silenzio — finché il turno non risulta già sotto-organizzato.',
    copy: 'Le operazioni ospedaliere sono reattive sotto pressione. Le decisioni di staffing vengono prese dopo il fatto, da dati operativi frammentati, senza una visione coordinata della capacità. Il risultato è prevedibile: la pressione si accumula, gli standard si erodono e la risposta rimane indietro rispetto al rischio.',
    points: homeEn.problem.points.map((p) => ({ ...p, title: p.title })),
  },
  platform: {
    ...homeEn.platform,
    label: 'La Piattaforma',
    title: 'Un’unica livello operativo, quattro capacità.',
    subtitle: 'MindMedix opera come livello di intelligence accanto ai sistemi esistenti di HR, rostering e gestione della forza lavoro negli ospedali.',
    capabilities: homeEn.platform.capabilities.map((c) => ({ ...c })),
  },
  howItWorks: {
    ...homeEn.howItWorks,
    label: 'Come funziona MindMedix',
    title: 'Dal segnale operativo alla decisione guidata dall’uomo.',
    steps: [
      { key: 'Forecast', name: 'Prevedi', body: 'Anticipa le carenze di capacità della forza lavoro tra reparti, turni e gruppi di competenze rilevanti utilizzando informazioni concordate su domanda operativa e capacità disponibile.' },
      { key: 'Explain', name: 'Spiega', body: 'Identifica e comunica i fattori operativi che contribuiscono a una carenza di capacità prevista.' },
      { key: 'Simulate', name: 'Simula', body: 'Confronta possibili scenari di staffing rispetto a requisiti di copertura, capacità disponibile e vincoli operativi.' },
      { key: 'Decide', name: 'Decidi', body: 'Consenti ai team ospedalieri autorizzati di valutare i compromessi mantenendo l’autorità decisionale.' },
      { key: 'Coordinate', name: 'Coordina', body: 'Supporta il coordinamento strutturato della capacità interna e delle opzioni esterne approvate, in base alla maturità del prodotto.' },
      { key: 'Learn', name: 'Impara', body: 'Confronta gli esiti operativi con i piani e le baseline concordate per informare la pianificazione e la valutazione successive.' },
    ],
  },
  product: {
    ...homeEn.product,
    label: 'L’Esperienza Prodotto',
    title: 'Una superficie di pianificazione per decisioni già maturate.',
    body: 'L’esperienza è costruita attorno al momento decisionale: un orizzonte per reparto, uno scenario, un piano di staffing, un esito. I valori mostrati nelle anteprime sono illustrativi e vanno interpretati in base alla maturità della capacità indicata in questa pagina.',
    blocks: [
      { id: 'horizon', name: 'Orizzonte reparto', body: 'Una vista prospettica della capacità per reparto e turno.' },
      { id: 'scenarios', name: 'Scenari', body: 'Configurazioni di staffing what-if valutate rispetto ai vincoli operativi.' },
      { id: 'coordination', name: 'Coordinamento', body: 'Allocazione della capacità interna rispetto ad agenzie approvate.' },
      { id: 'outcomes', name: 'Esiti', body: 'Impatto misurato su capacità, escalation e resilienza.' },
    ],
  },
  hospitals: {
    ...homeEn.hospitals,
    label: 'Casi d’Uso Ospedalieri',
    title: 'Progettato per i reparti e i turni che prima si afflacciano.',
    cases: [
      { id: 'emergency', name: 'Pronto soccorso', body: 'Gestisci i picchi di domanda con visibilità anticipata sulla capacità.' },
      { id: 'inpatient', name: 'Reparti di degenza', body: 'Bilancia il carico infermieristico tra turni e reparti.' },
      { id: 'surgical', name: 'Programmi chirurgici', body: 'Allinea la disponibilità del personale ai programmi operatori.' },
      { id: 'maternity', name: 'Maternità e terapia intensiva', body: 'Proteggi i reparti ad alta acuità con segnali di preavviso.' },
    ],
  },
  agencies: {
    ...homeEn.agencies,
    label: 'Collaborazione con le Agenzie di Staffing',
    title: 'Coordina la capacità esterna approvata.',
    copy: 'MindMedix supporta il coordinamento delle agenzie di staffing approvate come parte del flusso operativo — capacità offerta, copertura mappata, responsabilità mantenuta.',
    planned: [
      { name: 'Copertura agenzie e collegamento della capacità', body: 'Mappatura strutturata del fabbisogno verso la capacità delle agenzie approvate nel flusso operativo.' },
      { name: 'Raccomandazione partner (pianificata)', body: 'Revisione operativa della capacità proposta dai partner, con approvazione umana prima di qualsiasi conferma.' },
    ],
    note: 'Le capacità indicate come pianificate non sono disponibili per il deployment oggi.',
  },
  integration: {
    ...homeEn.integration,
    label: 'Architettura di integrazione',
    title: 'Un livello di intelligence, non un sistema sostitutivo.',
    copy: 'MindMedix opera accanto ai sistemi esistenti di HR, rostering e gestione della forza lavoro ospedaliera. La direzione iniziale del prodotto si concentra su informazioni aggregate relative alla capacità della forza lavoro e alla domanda operativa; campi, livelli di aggregazione, identificabilità, modalità di trattamento e salvaguardie vengono concordati con ciascun ospedale prima della valutazione.',
    notes: [
      'L’ambito dati viene definito con l’ospedale durante la valutazione; i dati clinici a livello di paziente non sono un requisito iniziale del prodotto.',
      'I sistemi esistenti restano la fonte di riferimento.',
      'L’integrazione è progettata per essere data-first, non per sostituire i sistemi.',
    ],
  },
  security: {
    ...homeEn.security,
    label: 'Sicurezza, Privacy e IA Responsabile',
    title: 'Intelligence operativa, governata dalla progettazione.',
    items: [
      { title: 'Ambito dati e minimizzazione', body: 'L’ambito dei dati operativi della forza lavoro viene definito e minimizzato con l’ospedale prima di qualsiasi valutazione.' },
      { title: 'Elaborazione, accesso e conservazione', body: 'Metodi di trasferimento, controlli di accesso e modalità di conservazione vengono concordati per il contesto del progetto e rivisti con gli stakeholder ospedalieri.' },
      { title: 'Supervisione umana e responsabilità', body: 'I responsabili operativi mantengono l’autorità decisionale. MindMedix supporta la revisione; non prende autonomamente decisioni di staffing.' },
      { title: 'Auditabilità e governance', body: 'Flussi di revisione, decisioni e principi di governance dovrebbero essere tracciabili e verificabili, con assessment formale ove richiesto.' },
    ],
  },
  evidence: {
    ...homeEn.evidence,
    label: 'Ricerca e Prove',
    title: 'Trasparente per design.',
    body: 'MindMedix documenta il proprio approccio di valutazione, includendo provenienza dei dati, metodologia di validazione, limitazioni e processo di revisione. Le statistiche di performance vengono pubblicate solo dove sono documentate e verificabili.',
    points: [
      { title: 'Trasparenza metodologica', body: 'Il framework di valutazione e lo stato attuale della documentazione sono descritti insieme alle capacità del prodotto.' },
      { title: 'Limitazioni', body: 'I confini noti e le aree non ancora validate sono dichiarati esplicitamente.' },
      { title: 'Supervisione', body: 'La revisione umana resta parte del processo di valutazione e decisione.' },
    ],
  },
  founder: {
    ...homeEn.founder,
    label: 'Messaggio del Fondatore',
    title: 'Una missione per le persone che reggono il turno.',
    message:
      'Gli ospedali non esauriscono i letti. Esauriscono l’anticipazione. MindMedix esiste per rendere questa anticipazione impossibile da ignorare — trasformando i dati della forza lavoro in visione, pianificazione e azione coordinata, accanto ai sistemi che gli ospedali già utilizzano.',
    role: 'Fondatore & CEO',
    affiliation: 'MindMedix AI',
  },
  pilot: {
    ...homeEn.pilot,
    label: 'Programma di partnership con gli ospedali fondatori',
    title: 'Plasma la decision intelligence della forza lavoro con MindMedix.',
    steps: [
      { key: '1', title: 'Esplorare l’idoneità della partnership', body: 'Discutere il contesto operativo, le priorità e se una partnership fondatrice di progettazione rappresenta un’opportunità reciproca adatta.' },
      { key: '2', title: 'Concordare ambito, dati e governance', body: 'Definire il focus operativo, i requisiti dei dati, le salvaguardie e la revisione di governance necessarie prima di qualsiasi attività di valutazione.' },
      { key: '3', title: 'Collaborare su flussi e valutazione', body: 'Contribuire con competenza operativa, rivedere i flussi rilevanti e definire insieme obiettivi di valutazione e criteri di successo.' },
      { key: '4', title: 'Rivedere feedback e risultati', body: 'Valutare aderenza al flusso, limitazioni e risultati con gli stakeholder ospedalieri attraverso feedback e revisione strutturati.' },
      { key: '5', title: 'Decidere insieme i prossimi passi', body: 'Rivedere gli esiti e decidere insieme i prossimi passi; l’ospedale mantiene la decisione di continuare, estendere o fermarsi.' },
    ],
    cta: 'Discuti una partnership fondatrice',
  },
  faq: {
    ...homeEn.faq,
    label: 'Domande frequenti',
    title: 'Domande frequenti',
    items: [
      {
        q: 'Cos’è MindMedix AI?',
        a: 'MindMedix AI sta costruendo un livello di decision intelligence per la forza lavoro ospedaliera per aiutare gli ospedali ad anticipare le carenze di capacità, comprendere la pressione operativa, valutare scenari di staffing e supportare decisioni operative guidate dall’uomo accanto ai sistemi esistenti.',
      },
      {
        q: 'Quali dati sono necessari per una valutazione iniziale?',
        a: 'La direzione iniziale del prodotto si concentra su informazioni aggregate relative alla capacità della forza lavoro e alla domanda operativa. Campi dati, livelli di aggregazione, identificabilità, modalità di trattamento e salvaguardie vengono valutati e concordati con ciascun ospedale prima di una valutazione.',
      },
      {
        q: 'Come funziona accanto ai sistemi esistenti?',
        a: 'MindMedix è progettato come livello di intelligence accanto ai sistemi HR, rostering e gestione della forza lavoro esistenti. Non è destinato a sostituire tali sistemi. Ambito di integrazione e metodo di trasferimento vengono confermati durante la valutazione.',
      },
      {
        q: 'Come vengono revisionati sicurezza, privacy e governance?',
        a: 'Ambito dati, metodo di trasferimento, controlli di accesso, conservazione e requisiti di governance vengono rivisti con gli stakeholder IT e protezione dati dell’ospedale prima di qualsiasi valutazione. Qualsiasi posizionamento di conformità deve essere confermato tramite assessment formale.',
      },
      {
        q: 'Cosa prevede una valutazione ospedaliera?',
        a: 'Una valutazione ospedaliera è strutturata attorno ad ambito, dati, governance, baseline e punti di revisione concordati. Ambito e durata dipendono dal contesto e dalla readiness dell’ospedale. L’ospedale mantiene la decisione di adottare, estendere o fermarsi.',
      },
      {
        q: 'Qual è l’attuale maturità del prodotto?',
        a: 'L’Intelligenza Predittiva della Forza Lavoro è un prototipo, Resilienza della Forza Lavoro e Ottimizzazione degli Scenari di Forza Lavoro sono in validazione, e il Coordinamento del Personale è in sviluppo. Capacità ed elementi di roadmap sono etichettati chiaramente nella pagina Piattaforma.',
      },
    ],
  },
  finalCta: {
    ...homeEn.finalCta,
    label: 'Coinvolgimento istituzionale',
    title: 'Esplora la decision intelligence della forza lavoro per il tuo ospedale.',
    body: 'Confrontati con il nostro team su come la decision intelligence della forza lavoro può supportare la pianificazione operativa del tuo ospedale. Ambito della valutazione, requisiti dei dati e governance vengono concordati con il tuo team.',
    cta: 'Discuti una partnership fondatrice',
  },
}

export type HomeIt = typeof homeIt
export default homeIt
