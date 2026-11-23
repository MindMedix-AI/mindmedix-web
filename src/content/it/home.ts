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
    steps: homeEn.howItWorks.steps.map((s) => ({ ...s })),
  },
  product: {
    ...homeEn.product,
    label: 'L’Esperienza Prodotto',
    title: 'Una superficie di pianificazione per decisioni già maturate.',
    body: 'L’esperienza è costruita attorno al momento decisionale: un orizzonte per reparto, uno scenario, un piano di staffing, un esito. I dati illustrativi sono usati nelle anteprime — la logica di pianificazione non è un mock.',
    blocks: homeEn.product.blocks.map((b) => ({ ...b })),
  },
  hospitals: {
    ...homeEn.hospitals,
    label: 'Casi d’Uso Ospedalieri',
    title: 'Progettato per i reparti e i turni che prima si afflacciano.',
    cases: homeEn.hospitals.cases.map((c) => ({ ...c })),
  },
  agencies: {
    ...homeEn.agencies,
    label: 'Collaborazione con le Agenzie di Staffing',
    title: 'Coordina la capacità esterna approvata.',
    note: 'Le capacità indicate come pianificate non sono disponibili per il deployment oggi.',
  },
  integration: {
    ...homeEn.integration,
    label: 'Architettura di Integrazione',
    title: 'Un livello di intelligence, non un sistema sostitutivo.',
  },
  security: {
    ...homeEn.security,
    label: 'Sicurezza, Privacy e IA Responsabile',
    title: 'Intelligence operativa, governata dalla progettazione.',
  },
  evidence: {
    ...homeEn.evidence,
    label: 'Ricerca e Prove',
    title: 'Trasparente per design.',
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
    title: 'Otto settimane. Un reparto. Una previsione che puoi verificare.',
    cta: 'Richiedi un Pilot Ospedaliero',
  },
  faq: {
    ...homeEn.faq,
    label: 'Domande Frequenti',
    title: 'Domande Frequenti',
  },
  finalCta: {
    ...homeEn.finalCta,
    cta: 'Richiedi un Pilot Ospedaliero',
  },
}

export type HomeIt = typeof homeIt
export default homeIt
