export type Locale = 'en' | 'it'
export type Label = { en: string; it: string }

export type Department = {
  id: string
  label: Label
  scale: number
  wards: { id: string; label: Label }[]
}

export const DEPARTMENTS: Department[] = [
  {
    id: 'emergency',
    label: { en: 'Emergency department', it: 'Pronto soccorso' },
    scale: 3,
    wards: [
      { id: 'ed-main', label: { en: 'Emergency ward', it: 'Reparto emergenze' } },
      { id: 'ed-obs', label: { en: 'Observation unit', it: 'Unità di osservazione' } },
    ],
  },
  {
    id: 'inpatient',
    label: { en: 'Inpatient wards', it: 'Reparti di degenza' },
    scale: 2,
    wards: [
      { id: 'ward-3', label: { en: 'Ward 3', it: 'Reparto 3' } },
      { id: 'ward-7', label: { en: 'Ward 7', it: 'Reparto 7' } },
      { id: 'ward-9', label: { en: 'Ward 9', it: 'Reparto 9' } },
    ],
  },
  {
    id: 'surgical',
    label: { en: 'Surgical programmes', it: 'Programmi chirurgici' },
    scale: 1,
    wards: [
      { id: 'surg-day', label: { en: 'Day surgery', it: 'Chirurgia ambulatoriale' } },
      { id: 'theatre', label: { en: 'Theatre list', it: 'Programma operatorio' } },
    ],
  },
  {
    id: 'critical',
    label: { en: 'Maternity & critical care', it: 'Maternità e terapia intensiva' },
    scale: 4,
    wards: [
      { id: 'maternity', label: { en: 'Maternity', it: 'Maternità' } },
      { id: 'icu', label: { en: 'Critical care', it: 'Terapia intensiva' } },
    ],
  },
]

export const SHIFTS: Label[] = [
  { en: 'Morning', it: 'Mattina' },
  { en: 'Afternoon', it: 'Pomeriggio' },
  { en: 'Night', it: 'Notte' },
]

export const INDICATORS = [
  { id: 'overtime', label: { en: 'Overtime pattern', it: 'Andamento straordinari' } },
  { id: 'absence', label: { en: 'Absence pattern', it: 'Andamento assenze' } },
  { id: 'coverage', label: { en: 'Coverage pattern', it: 'Andamento copertura' } },
  { id: 'demand', label: { en: 'Demand pattern', it: 'Andamento domanda' } },
] as const

export type Point = { day: string; demand: number; capacity: number; future: boolean }

export function getOutlookSeries(departmentId: string, days: number): Point[] {
  const dept = DEPARTMENTS.find((d) => d.id === departmentId) ?? DEPARTMENTS[0]
  const referenceDays = Math.ceil(days / 2)
  return Array.from({ length: days }, (_, i) => ({
    day: `D${i + 1}`,
    demand: Math.max(20, Math.min(95, Math.round(52 + dept.scale * 6 + 7 * Math.sin(i * 0.72 + dept.scale)))),
    capacity: Math.max(20, Math.min(95, Math.round(64 + dept.scale * 3 - 5 * Math.cos(i * 0.55 + dept.scale)))),
    future: i >= referenceDays,
  }))
}

export function getShiftTimeline(departmentId: string, wardId: string): number[] {
  const dept = DEPARTMENTS.find((d) => d.id === departmentId) ?? DEPARTMENTS[0]
  const wardIndex = Math.max(0, dept.wards.findIndex((w) => w.id === wardId))
  return SHIFTS.map((_, i) => Math.max(25, Math.min(95, 55 + dept.scale * 4 + ((wardIndex * 9 + i * 11) % 23))))
}

export function getHeatmap(departmentId: string): { ward: Label; cells: number[] }[] {
  const dept = DEPARTMENTS.find((d) => d.id === departmentId) ?? DEPARTMENTS[0]
  return dept.wards.map((ward, w) => ({
    ward: ward.label,
    cells: SHIFTS.map((_, s) => (dept.scale + w + s * 2) % 4),
  }))
}

export function getPressureSeries(indicator: string, departmentId: string, days: number): number[] {
  const dept = DEPARTMENTS.find((d) => d.id === departmentId) ?? DEPARTMENTS[0]
  const offset = indicator === 'overtime' ? 4 : indicator === 'absence' ? 1 : indicator === 'coverage' ? -3 : 2
  return Array.from({ length: days }, (_, i) =>
    Math.max(18, Math.min(92, Math.round(48 + dept.scale * 4 + offset * i + 6 * Math.sin(i * 0.6 + offset)))),
  )
}

export const FACTORS = [
  { id: 'overtime', label: { en: 'Overtime pattern', it: 'Andamento straordinari' }, note: { en: 'Rising overtime in recent planning periods.', it: 'Straordinari in aumento nei periodi recenti.' }, weight: 72 },
  { id: 'absence', label: { en: 'Absence pattern', it: 'Andamento assenze' }, note: { en: 'Absence frequency is a signal for review.', it: 'La frequenza delle assenze è un segnale da rivedere.' }, weight: 58 },
  { id: 'coverage', label: { en: 'Coverage configuration', it: 'Configurazione della copertura' }, note: { en: 'Planned coverage may differ from available capacity.', it: 'La copertura pianificata può differire dalla capacità disponibile.' }, weight: 64 },
  { id: 'skillmix', label: { en: 'Skill mix context', it: 'Contesto del mix di competenze' }, note: { en: 'Skill availability may constrain the ward.', it: 'La disponibilità di competenze può vincolare il reparto.' }, weight: 47 },
] as const

export type Assumptions = { capacity: number; absence: number; overtime: number; external: number }

export const DEFAULT_ASSUMPTIONS: Assumptions = { capacity: 0, absence: 0, overtime: 0, external: 0 }

export function calculateScenario(a: Assumptions) {
  const clamp = (v: number) => Math.max(0, Math.min(100, Math.round(v)))
  const coverage = clamp(52 + a.capacity * 0.45 - a.absence * 0.32 + a.external * 0.18)
  const overtime = clamp(34 + a.overtime * 0.5 - a.capacity * 0.18 + a.absence * 0.14)
  const external = clamp(12 + a.external * 0.6 - a.capacity * 0.1)
  const state = (v: number, low: number, high: number) => (v < low ? 0 : v < high ? 1 : 2)
  return {
    coverage,
    overtime,
    external,
    states: { coverage: state(coverage, 45, 70), overtime: state(overtime, 45, 70), external: state(external, 35, 60) },
  }
}

export type Finding = {
  id: string
  title: Label
  summary: Label
  evidence: Label
  assumptions: Label
  limitations: Label
  question: Label
  source: 'outlook' | 'pressure' | 'scenario'
}

export const FINDINGS: Finding[] = [
  {
    id: 'f1',
    title: { en: 'Coverage outlook needs review', it: 'Prospettiva di copertura da rivedere' },
    summary: { en: 'Illustrative demand and capacity signals diverge in the planning segment for the selected ward.', it: 'I segnali illustrativi di domanda e capacità divergono nel segmento di pianificazione del reparto selezionato.' },
    evidence: { en: 'Workforce Outlook: capacity-versus-demand chart and shift heatmap.', it: 'Prospettiva forza lavoro: grafico domanda/capacità e mappa turni.' },
    assumptions: { en: 'Fictional reference and planning periods; no validated forecast.', it: 'Periodi di riferimento e pianificazione fittizi; nessuna previsione validata.' },
    limitations: { en: 'Illustrative values only; no hospital measurement or confirmed gap.', it: 'Solo valori illustrativi; nessuna misurazione ospedaliera o gap confermato.' },
    question: { en: 'Which ward-level context would hospital professionals add before interpreting this signal?', it: 'Quale contesto di reparto aggiungerebbero i professionisti ospedalieri prima di interpretare questo segnale?' },
    source: 'outlook',
  },
  {
    id: 'f2',
    title: { en: 'Overtime pattern is a signal to investigate', it: 'L’andamento degli straordinari è un segnale da approfondire' },
    summary: { en: 'Aggregate overtime and absence signals move together in the illustrative reference period.', it: 'Nell’aggregato, straordinari e assenze si muovono insieme nel periodo di riferimento illustrativo.' },
    evidence: { en: 'Pressure Insights: aggregate indicator trend and illustrative signals.', it: 'Insights sulla pressione: trend aggregato e segnali illustrativi.' },
    assumptions: { en: 'Aggregate organisational scope; no individual employee data.', it: 'Ambito organizzativo aggregato; nessun dato individuale del personale.' },
    limitations: { en: 'Signals are not proven causes and carry no validated weight.', it: 'I segnali non sono cause provate e non hanno pesi validati.' },
    question: { en: 'Which operational explanations should be tested with hospital teams?', it: 'Quali spiegazioni operative andrebbero verificate con i team ospedalieri?' },
    source: 'pressure',
  },
  {
    id: 'f3',
    title: { en: 'Assumptions materially change the comparison', it: 'Le ipotesi modificano il confronto' },
    summary: { en: 'Local demonstration logic shows how illustrative coverage and overtime trade-offs shift when assumptions change.', it: 'La logica dimostrativa locale mostra come cambiano i compromessi illustrativi tra copertura e straordinari al variare delle ipotesi.' },
    evidence: { en: 'Scenario Comparison: assumption controls and comparison bars.', it: 'Confronto scenari: controlli delle ipotesi e barre di confronto.' },
    assumptions: { en: 'User-adjusted illustrative assumptions and explicit constraints.', it: 'Ipotesi illustrative regolabili dall’utente e vincoli espliciti.' },
    limitations: { en: 'Not the production optimisation engine; no guaranteed improvement.', it: 'Non è il motore di ottimizzazione di produzione; nessun miglioramento garantito.' },
    question: { en: 'Which constraints should hospital professionals validate before using a scenario?', it: 'Quali vincoli andrebbero validati dai professionisti ospedalieri prima di usare uno scenario?' },
    source: 'scenario',
  },
]
