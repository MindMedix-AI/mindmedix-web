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
    requestPilot: 'Richiedi un Pilot Ospedaliero',
    explorePlatform: 'Esplora la Piattaforma',
  },
  hero: {
    ...homeEn.hero,
    headline: 'Anticipa la pressione sul personale. Prendi decisioni di staffing migliori.',
    subheadline:
      'MindMedix collega i dati di forza lavoro ospedaliera all’intelligence predittiva, alla pianificazione operativa e ai workflow coordinati di staffing — accanto ai tuoi sistemi esistenti.',
    ctas: [
      { label: 'Esplora la Piattaforma', href: '/platform' },
      { label: 'Richiedi un Pilot Ospedaliero', href: '/contact?interest=pilot' },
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
    label: 'Come Funziona MindMedix',
    title: 'Dai dati alla decisione in sei passaggi.',
    steps: [
      { key: 'Connect', name: 'Connetti', body: 'Acquisisci un dataset operativo della forza lavoro concordato e definito dai sistemi HR e di rostering esistenti, con ambito confermato durante la valutazione.' },
      { key: 'Analyse', name: 'Analizza', body: 'Valuta pattern organizzativi e capacità nell’operazione utilizzando il dataset operativo concordato.' },
      { key: 'Forecast', name: 'Prevedi', body: 'Modella la futura pressione della forza lavoro per reparto, turno e scenario a supporto della revisione operativa.' },
      { key: 'Evaluate', name: 'Valuta', body: 'Confronta gli scenari rispetto a vincoli operativi e tolleranza al rischio.' },
      { key: 'Coordinate', name: 'Coordina', body: 'Pianifica i flussi di staffing tra capacità interna e agenzie approvate, con revisione umana.' },
      { key: 'Measure', name: 'Misura', body: 'Monitora gli esiti operativi rispetto alla baseline concordata.' },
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
    label: 'Architettura di Integrazione',
    title: 'Un livello di intelligence, non un sistema sostitutivo.',
    copy: 'MindMedix opera accanto ai sistemi ospedalieri esistenti di HR, rostering, presenze e finanza. I dati della forza lavoro vengono acquisiti come dataset operativo concordato; pianificazione, coordinamento e misurazione si collocano sopra questo livello.',
    notes: [
      'Ambito dati, inclusa l’eventuale esclusione di dati clinici, viene definito con l’ospedale durante la valutazione.',
      'I sistemi esistenti restano la fonte di riferimento.',
      'L’integrazione è progettata per essere data-first, non per sostituire i sistemi.',
    ],
  },
  security: {
    ...homeEn.security,
    label: 'Sicurezza, Privacy e IA Responsabile',
    title: 'Intelligence operativa, governata dalla progettazione.',
    items: [
      { title: 'Ambito dati e minimizzazione', body: 'L’ambito dei dati operativi della forza lavoro viene definito e minimizzato con l’ospedale prima della valutazione o del pilot.' },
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
    label: 'Programma Pilota Ospedaliero Fondatore',
    title: 'Otto settimane. Un reparto. Una valutazione che puoi verificare.',
    steps: [
      { key: '1', title: 'Valutazione iniziale di readiness', body: 'Confermare il reparto partecipante, gli stakeholder, gli obiettivi operativi e la readiness alla valutazione.' },
      { key: '2', title: 'Ambito dati e baseline concordati', body: 'Definire ambito minimo dei dati operativi, metodo di trasferimento, salvaguardie e baseline con gli stakeholder ospedalieri.' },
      { key: '3', title: 'Valutazione operativa', body: 'Eseguire la valutazione concordata entro l’ambito definito di un singolo reparto e nel contesto operativo.' },
      { key: '4', title: 'Revisione con stakeholder ospedalieri', body: 'Rivedere risultati, aderenza al flusso, limitazioni e considerazioni di governance con il team ospedaliero.' },
      { key: '5', title: 'Risultati, limitazioni e decisione', body: 'Documentare risultati e limitazioni; l’ospedale decide se adottare, estendere o fermarsi.' },
    ],
    cta: 'Richiedi un Pilot Ospedaliero',
  },
  faq: {
    ...homeEn.faq,
    label: 'Domande Frequenti',
    title: 'Domande Frequenti',
    items: [
      {
        q: 'Cos’è MindMedix AI?',
        a: 'MindMedix AI è una piattaforma di intelligence per la forza lavoro ospedaliera progettata per supportare intelligenza predittiva, pianificazione operativa e flussi coordinati di staffing accanto ai sistemi ospedalieri esistenti.',
      },
      {
        q: 'Quali dati sono necessari per una valutazione iniziale?',
        a: 'L’ambito dei dati richiesti viene definito con l’ospedale durante la valutazione iniziale. Di norma si concentra su informazioni operative della forza lavoro, con revisione IT e protezione dati prima di qualsiasi pilot.',
      },
      {
        q: 'Come funziona accanto ai sistemi esistenti?',
        a: 'MindMedix è progettato come livello di intelligence accanto ai sistemi HR, rostering e gestione della forza lavoro esistenti. L’ambito di integrazione e il metodo di trasferimento vengono confermati durante la valutazione.',
      },
      {
        q: 'Come vengono revisionati sicurezza, privacy e governance?',
        a: 'Ambito dati, metodo di trasferimento, controlli di accesso, conservazione e requisiti di governance vengono rivisti con gli stakeholder IT e protezione dati dell’ospedale prima di qualsiasi pilot. Qualsiasi posizionamento di conformità deve essere confermato tramite assessment formale.',
      },
      {
        q: 'Cosa prevede il programma pilot?',
        a: 'Il programma pilot ospedaliero fondatore è strutturato come una valutazione delimitata con ambito, dati, baseline e punti di revisione concordati. Al termine, l’ospedale decide se adottare, estendere o fermarsi.',
      },
      {
        q: 'Qual è l’attuale maturità del prodotto?',
        a: 'L’Intelligenza Predittiva della Forza Lavoro è un prototipo, Resilienza della Forza Lavoro e Ottimizzazione degli Scenari di Forza Lavoro sono in validazione, e il Coordinamento del Personale è in sviluppo. Capacità ed elementi di roadmap sono etichettati chiaramente nella pagina Piattaforma.',
      },
    ],
  },
  finalCta: {
    ...homeEn.finalCta,
    cta: 'Richiedi un Pilot Ospedaliero',
  },
}

export type HomeIt = typeof homeIt
export default homeIt
