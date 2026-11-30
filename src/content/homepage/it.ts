import { homepageEn, type HomepageEn } from './en'

export const homepageIt: HomepageEn = {
  ...homepageEn,
  hero: {
    headline: 'Comprendi la pressione sulla forza lavoro prima che diventi un problema operativo.',
    lead:
      'MindMedix sta sviluppando una piattaforma di decision intelligence della forza lavoro per gli ospedali. Collega i dati esistenti su forza lavoro e operazioni per individuare rischi emergenti di capacità, analizzarne le cause, valutare possibili interventi e aiutare i team ospedalieri a prendere decisioni più consapevoli.',
    alongside: 'Lavoriamo accanto ai sistemi ospedalieri esistenti. Non li sostituiamo.',
    primary: { label: 'Esplora la piattaforma', href: '/platform' },
    secondary: { label: 'Discuti una valutazione ospedaliera', href: '/contact?interest=partnership' },
    assurance: 'Intelligenza indipendente sulla forza lavoro · Integrazione con i sistemi esistenti · Decisioni guidate dall’uomo',
  },
  problem: {
    eyebrow: 'La sfida operativa',
    title: 'Gli ospedali hanno dati sulla forza lavoro. Ma hanno l’intelligence per agire?',
    lead:
      'Le informazioni sulla forza lavoro sono distribuite tra sistemi HR, rostering, presenze e operativi. Quando la pressione si manifesta come interruzione nel turno, spesso si risponde con straordinari e personale temporaneo, senza una visione chiara della capacità futura, del mix di competenze e delle conseguenze di interventi alternativi.',
    points: [
      {
        title: 'Pressione ricorrente sulla forza lavoro',
        body: 'Le interruzioni ripetute della copertura portano i responsabili a decisioni affrettate. Gli straordinari diventano ricorrenti e la dipendenza da personale temporaneo può crescere senza una visione chiara delle conseguenze operative e finanziarie.',
      },
      {
        title: 'Informazioni frammentate',
        body: 'I dati sulla forza lavoro sono distribuiti tra sistemi HR, rostering, presenze e processi di reporting: domanda, capacità e competenze raramente sono visibili insieme.',
      },
      {
        title: 'Rischi nascosti di capacità',
        body: 'Un reparto può sembrare adeguatamente coperto per numero di persone, mentre il mix di competenze o l’esperienza necessaria al turno diventa fragile. Questa fragilità è facile da ignorare nei report aggregati.',
      },
      {
        title: 'Visibilità limitata sugli scenari',
        body: 'I responsabili devono capire le conseguenze di possibili cambiamenti di staffing, compresa l’interruzione delle routine esistenti, prima di attuare un intervento.'
      },
    ],
  },
  approach: {
    eyebrow: 'L’approccio MindMedix',
    title: 'Dai dati della forza lavoro a decisioni operative consapevoli.',
    lead:
      'MindMedix introduce un livello di intelligence che collega i dati esistenti, analizza i pattern emergenti e aiuta i team ospedalieri a valutare possibili risposte.',
    steps: [
      { name: 'Collega', body: 'Riunisce dati concordati su forza lavoro e operazioni dai sistemi ospedalieri esistenti.' },
      { name: 'Comprendi', body: 'Individua pressione emergente sulla capacità, interruzioni ricorrenti e fattori contribuenti.' },
      { name: 'Prevedi', body: 'Stima potenziali rischi futuri per la forza lavoro con metodi analitici documentati, appropriati a ciascuna capacità.' },
      {
        name: 'Simula',
        body: 'Confronta scenari alternativi e le loro implicazioni operative. Le dimensioni finanziarie dipendono da dati affidabili e ipotesi concordate.',
      },
      { name: 'Decidi', body: 'Presenta evidenze e raccomandazioni a professionisti ospedalieri autorizzati per la revisione.' },
      { name: 'Impara', body: 'Confronta gli esiti effettivi con le previsioni e le baseline operative concordate.' },
    ],
    note:
      'Le capacità di prodotto sono a diversi stadi di sviluppo e validazione. Il flusso descrive la direzione prevista della piattaforma, non un insieme di funzionalità già implementate.',
  },
  capabilities: {
    eyebrow: 'Capacità della piattaforma',
    title: 'Quattro capacità di intelligence. Una vista operativa connessa.',
    lead: 'MindMedix sta sviluppando la decision intelligence della forza lavoro per gli ospedali. Ogni capacità è etichettata con il proprio stato di maturità.',
    items: [
      {
        name: 'Intelligenza Predittiva della Forza Lavoro',
        body: 'Prevede dove la capacità della forza lavoro rischia di essere insufficiente, utilizzando dati concordati su forza lavoro e operazioni per anticipare la pressione prima che compaia nel turno.',
        maturity: 'Prototipo',
      },
      {
        name: 'Insights sulla Pressione e sulla Resilienza della Forza Lavoro',
        body: 'Spiega come si sviluppa la pressione nel tempo: straordinari ricorrenti, dipendenza da personale temporaneo, interruzioni a breve termine e pattern aggregati tra reparti e team.',
        maturity: 'In sviluppo / in validazione',
      },
      {
        name: 'Simulazione degli Scenari della Forza Lavoro',
        body: 'Confronta interventi candidati rispetto a requisiti di copertura, disponibilità, mix di competenze e vincoli operativi concordati. Le dimensioni finanziarie vengono considerate solo dove dati affidabili e ipotesi concordate lo consentono.',
        maturity: 'In validazione',
      },
      {
        name: 'Analista della Forza Lavoro Assistito da IA',
        body: 'Supporta la revisione professionale analizzando dataset approvati, spiegando cambiamenti significativi e predisponendo brief strutturati per la validazione umana. Non prende decisioni sul personale.',
        maturity: 'Concetto / in sviluppo',
      },
    ],
    cta: 'Esplora le capacità della piattaforma',
  },
  product: {
    eyebrow: 'Esperienza prodotto',
    title: 'Vedi il quadro operativo dietro un segnale di pressione.',
    lead:
      'MindMedix è progettato per aiutare i responsabili operativi ospedalieri a superare i singoli indicatori di staffing e a comprendere i fattori alla base della pressione emergente.',
    badge: 'Esempio illustrativo: reparto medico',
    values: [
      { label: 'Pressione sulla forza lavoro', value: 'In aumento' },
      { label: 'Prospettiva di copertura', value: 'Da rivedere' },
      { label: 'Disponibilità di competenze', value: 'Vincolo potenziale' },
      { label: 'Andamento degli straordinari', value: 'Sopra la baseline storica' },
      { label: 'Confronto scenari', value: 'Disponibile per la revisione' },
      { label: 'Autorità decisionale', value: 'Direzione ospedaliera' },
    ],
    questionsLabel: 'Cosa può approfondire il responsabile',
    questions: [
      'Quali fattori contribuiscono alla pressione?',
      'Come potrebbe evolversi la situazione?',
      'Cosa cambia se le ipotesi di staffing variano?',
      'Quale intervento presenta i compromessi attesi più favorevoli?',
    ],
    note:
      'Solo concetto di prodotto illustrativo. Valori e scenari non rappresentano funzionalità implementate, dati ospedalieri reali o risultati ottenuti.',
  },
  systems: {
    eyebrow: 'Intelligence accanto ai sistemi esistenti',
    title: 'Mantieni i sistemi esistenti. Aggiungi un livello di intelligence.',
    lead:
      'MindMedix non è progettato per sostituire i sistemi HR, delle presenze, delle paghe o di pianificazione turni degli ospedali. Lavora accanto ai sistemi esistenti, usando dati concordati sulla forza lavoro per fornire capacità analitiche e di supporto decisionale.',
    steps: [
      'Sistemi ospedalieri esistenti',
      'Scambio di dati concordato',
      'Workforce Data Layer',
      'Valutazione degli scenari',
      'Decisioni guidate dall’uomo',
    ],
    note: 'Le valutazioni iniziali possono basarsi su esportazioni di dati esistenti, ove ritenute appropriate dall’ospedale.',
    cta: 'Vedi le integrazioni',
  },
  aiOperations: {
    eyebrow: 'Operazioni della forza lavoro assistite da IA',
    title: 'Meno analisi manuale. Decisioni meglio preparate.',
    lead:
      'I team ospedalieri devono spesso raccogliere informazioni, riconciliare report, approfondire cambiamenti e preparare aggiornamenti operativi. MindMedix sta sviluppando flussi di lavoro assistiti da IA per supportare questa attività.',
    maturity: 'Concetto / in sviluppo',
    items: [
      { name: 'Analizza', body: 'Esamina dataset approvati sulla forza lavoro e individua cambiamenti o anomalie significative.' },
      { name: 'Spiega', body: 'Riassume le evidenze alla base dei pattern operativi emergenti.' },
      { name: 'Valuta', body: 'Prepara confronti tra scenari utilizzando le capacità analitiche e di simulazione previste dalla piattaforma.' },
      { name: 'Prepara', body: 'Predispone brief strutturati e raccomandazioni per la revisione da parte di professionisti.' },
      { name: 'Traccia', body: 'Supporta la documentazione degli interventi approvati e degli esiti successivi.' },
    ],
    note:
      'Le capacità assistite da IA sono progettate per supportare professionisti autorizzati, non per prendere autonomamente decisioni su personale o staffing.',
  },
  integrations: {
    eyebrow: 'Integrazioni e deployment',
    title: 'Progettato per i sistemi su cui gli ospedali contano.',
    lead:
      'MindMedix mira a ridurre lo sforzo necessario per valutare l’intelligence sulla forza lavoro. Le opzioni tecniche vengono valutate con l’IT ospedaliero e concordate prima di qualsiasi attività; nessuna viene data per disponibile.',
    bullets: [
      'Scambio tramite esportazioni CSV o fogli di calcolo, ove concordato con l’ospedale.',
      'Trasferimento sicuro di file per aggiornamenti ricorrenti, soggetto a revisione da parte dell’IT e della sicurezza ospedaliera.',
      'Scambio tramite API solo dove esista un’interfaccia approvata dal fornitore del sistema sorgente e validata con l’ospedale.',
      'Opzioni di deployment concordate in base ai requisiti IT, di sicurezza e di governance dei dati dell’ospedale.',
    ],
    note:
      'Ogni valutazione inizia da un ambito dati concordato, da una valutazione tecnica e da un piano di integrazione. Non si presume alcuna scrittura automatica nei sistemi ospedalieri.',
  },
  trust: {
    eyebrow: 'Intelligenza operativa responsabile',
    title: 'La fiducia fa parte dell’architettura.',
    lead:
      'Le informazioni sulla forza lavoro ospedaliera richiedono una gestione attenta. MindMedix è progettato attorno a un ambito dati definito, a salvaguardie appropriate e a decisioni umane responsabili.',
    items: [
      { title: 'Minimizzazione dei dati', body: 'Vengono utilizzate solo le informazioni necessarie all’ambito di valutazione concordato.' },
      { title: 'Accesso e sicurezza', body: 'Autorizzazioni di accesso, modalità di trattamento, conservazione e deployment vengono definite con l’ospedale.' },
      { title: 'Supervisione umana', body: 'I professionisti ospedalieri mantengono l’autorità sulle decisioni operative e sugli interventi.' },
      { title: 'Trasparenza e tracciabilità', body: 'Gli output analitici dovrebbero indicare dati, ipotesi e limiti sottostanti.' },
    ],
    cta: 'Vedi sicurezza e privacy',
  },
  evidence: {
    eyebrow: 'Ricerca ed evidenze',
    title: 'Un’intelligence credibile parte da evidenze verificabili.',
    lead:
      'Riteniamo che le decisioni ospedaliere sulla forza lavoro debbano basarsi su metodi analitici trasparenti, valutazione riproducibile e comunicazione chiara dei limiti.',
    focusLabel: 'Il nostro lavoro di ricerca e valutazione si concentra su:',
    focus: [
      'Provenienza e qualità dei dati.',
      'Approccio alla validazione dei modelli predittivi.',
      'Affidabilità delle previsioni e preavviso utile.',
      'Ipotesi degli scenari e vincoli operativi.',
      'Rilevanza pratica ed esiti misurabili.',
    ],
    note:
      'Distinguiamo le capacità prototipo dalle prestazioni validate e comunichiamo affermazioni di performance solo quando supportate da evidenze verificabili.',

    cta: 'Vedi ricerca ed evidenze',
  },
  partnership: {
    eyebrow: 'Partnership con gli ospedali fondatori',
    title: 'Contribuisci a plasmare la prossima generazione di decision intelligence della forza lavoro.',
    lead:
      'Cerchiamo un numero limitato di organizzazioni ospedaliere con cui approfondire le sfide operative della forza lavoro, definire criteri di valutazione significativi e valutare il valore dell’intelligence predittiva e basata su scenari.',
    leadSecondary:
      'Un coinvolgimento fondatore parte da tre elementi: una sfida operativa sulla forza lavoro, un ambito dati concordato e una valutazione mirata, rivista insieme ai professionisti ospedalieri.',
    listLabel: 'Cosa può prevedere la partecipazione',
    items: [
      'Individuare una sfida operativa sulla forza lavoro.',
      'Definire un ambito dati limitato.',
      'Rivedere i risultati analitici con professionisti ospedalieri.',
      'Valutare scenari rispetto alle realtà operative.',
      'Concordare esiti misurabili per un pilota strutturato.',
    ],
    note:
      'Non è richiesta la sostituzione dei sistemi esistenti per una valutazione iniziale, che può essere in sola lettura, con ambito concordato da ciascun ospedale.',
    cta: 'Discuti una partnership con gli ospedali fondatori',
  },
  faq: {
    eyebrow: 'Domande frequenti',
    title: 'Le domande che i team ospedalieri pongono prima di una valutazione.',
    items: [
      {
        q: 'Cos’è MindMedix AI?',
        a: 'MindMedix sta sviluppando una piattaforma di decision intelligence della forza lavoro per gli ospedali. Analizza le informazioni esistenti su forza lavoro e operazioni per individuare pressione emergente, valutare scenari e supportare decisioni operative guidate dall’uomo.',
      },
      {
        q: 'MindMedix sostituisce i nostri sistemi HR o di pianificazione turni?',
        a: 'No. La piattaforma è progettata per operare accanto ai sistemi esistenti e completarne le capacità.',
      },
      {
        q: 'Quali dati sono necessari?',
        a: 'L’ambito iniziale può includere disponibilità della forza lavoro, turni pianificati ed effettivi, totali di assenze, requisiti di staffing e selezionati indicatori operativi. I requisiti esatti vengono concordati con l’ospedale prima della valutazione.',
      },
      {
        q: 'MindMedix richiede dati dei pazienti?',
        a: 'I casi d’uso iniziali, incentrati sulla forza lavoro, sono progettati per evitare dati a livello di paziente. Eventuali requisiti operativi aggiuntivi verrebbero valutati e concordati separatamente.',
      },
      {
        q: 'MindMedix può integrarsi con i nostri software esistenti?',
        a: 'Le opzioni di integrazione vengono valutate con l’IT ospedaliero. Possono includere esportazioni concordate, trasferimento sicuro di file o API dove esista un’interfaccia approvata; nessun connettore è dato per disponibile.',
      },
      {
        q: 'MindMedix prende decisioni sul personale in modo automatico?',
        a: 'No. Il suo ruolo previsto è fornire analisi, confronti tra scenari e supporto decisionale. I professionisti ospedalieri autorizzati mantengono l’autorità decisionale.',
      },
      {
        q: 'Qual è l’attuale maturità del prodotto?',
        a: 'MindMedix è un prodotto in fase iniziale. Le capacità hanno livelli di maturità diversi, come prototipo, sviluppo e validazione. Non presentiamo funzionalità illustrative come risultati ospedalieri implementati.',
      },
      {
        q: 'Come può partecipare un ospedale?',
        a: 'Può iniziare da una conversazione per individuare una sfida rilevante sulla forza lavoro, verificare la fattibilità dei dati e stabilire se una valutazione mirata sia appropriata. L’ambito viene concordato con l’ospedale.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Avvia una conversazione',
    title: 'Prendi decisioni sulla forza lavoro con un quadro operativo più chiaro.',
    body:
      'Esplora come l’intelligence sulla forza lavoro potrebbe supportare il tuo ospedale. Inizia da una sfida operativa, da un ambito dati concordato e da una conversazione su esiti misurabili.',
    cta: 'Discuti una partnership con gli ospedali fondatori',
    note: 'Valutazione guidata dall’ospedale · Ambito dati concordato · Sistemi esistenti mantenuti',
  },
}

export default homepageIt
