'use client'

import type { ReactNode } from 'react'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'

type Locale = 'en' | 'it'

type Capability = {
  id: string
  index: string
  name: string
  problem: string
  body: string
  maturity: string
  maturityTone: 'prototype' | 'validation' | 'development'
  inputs: string[]
  outputs: string[]
  useCase: string
  caption: string
}

function getCapabilities(locale: Locale): Capability[] {
  const en: Capability[] = [
    {
      id: 'predictive',
      index: '01',
      name: 'Predictive Workforce Intelligence',
      problem: 'Staffing pressure is often visible only when a shift is already exposed.',
      body: 'Forecast workforce demand, available capacity, and ward-level pressure before gaps reach the roster. The view is designed for operational review, not automated staffing decisions.',
      maturity: 'Prototype',
      maturityTone: 'prototype',
      inputs: ['Roster and shift patterns', 'Attendance and absence records', 'Ward-level demand signals', 'Overtime and agency usage history'],
      outputs: ['Ward pressure indicators', 'Shift-based forecast view', 'Capacity gap signals for review', 'Planning horizon for operational teams'],
      useCase: 'A ward manager reviews next-week pressure by ward and shift, identifies where coverage is tightening, and prepares options before the schedule is locked.',
      caption: 'Illustrative product interface — synthetic operational data for demonstration only.',
    },
    {
      id: 'resilience',
      index: '02',
      name: 'Workforce Resilience',
      problem: 'Organisational strain accumulates across teams long before it appears in a single metric.',
      body: 'Monitor aggregate workforce pressure across wards, time periods, and operational indicators. The capability focuses on organisational patterns, not individual staff diagnosis.',
      maturity: 'Under validation',
      maturityTone: 'validation',
      inputs: ['Aggregate overtime trends', 'Absence and leave patterns', 'Coverage and staffing ratios', 'Ward-level operational metadata'],
      outputs: ['Aggregate pressure indicators', 'Trend changes over time', 'Ward strain comparison views', 'Review signals for leadership'],
      useCase: 'An operations lead compares ward-level strain over recent weeks, sees where overtime and absence patterns are rising together, and escalates the pattern for human review.',
      caption: 'Illustrative product interface — aggregate synthetic data; no individual staff diagnosis or risk score.',
    },
    {
      id: 'optimisation',
      index: '03',
      name: 'Workforce Scenario Optimisation',
      problem: 'Staffing decisions involve trade-offs that are difficult to compare consistently under pressure.',
      body: 'Compare staffing scenarios against coverage, overtime, and external staffing dependence. Scenarios support human-reviewed planning; they do not automate operational decisions.',
      maturity: 'Under validation',
      maturityTone: 'validation',
      inputs: ['Baseline roster configuration', 'Available internal capacity', 'Approved external staffing options', 'Operational constraints and rules'],
      outputs: ['Scenario comparison view', 'Coverage and overtime trade-offs', 'External dependence indicators', 'Human-reviewed decision summary'],
      useCase: 'A workforce planner compares a baseline roster against a planned alternative, evaluates coverage and overtime trade-offs, and submits the preferred option for operational approval.',
      caption: 'Illustrative product interface — qualitative scenario comparison for demonstration only.',
    },
    {
      id: 'coordination',
      index: '04',
      name: 'Staffing Coordination',
      problem: 'When internal capacity is insufficient, coordination with approved staffing partners can be slow and fragmented.',
      body: 'Structure the workflow from staffing requirement to approved partner availability, human review, and confirmation. The interface clearly separates current workflow support from planned integration functionality.',
      maturity: 'In development',
      maturityTone: 'development',
      inputs: ['Forecast staffing requirement', 'Approved partner pool', 'Availability responses', 'Human approval rules'],
      outputs: ['Coordination request status', 'Availability review view', 'Human approval checkpoint', 'Confirmation record for audit'],
      useCase: 'A coordinator identifies a forecast gap, requests availability from an approved staffing partner, routes the option for human review, and records the confirmation decision.',
      caption: 'Illustrative product interface — planned integrations and automated confirmations are not represented as live functionality.',
    },
  ]

  const it: Capability[] = [
    {
      id: 'predictive',
      index: '01',
      name: 'Intelligenza Predittiva della Forza Lavoro',
      problem: 'La pressione sul personale spesso diventa visibile solo quando un turno è già esposto.',
      body: 'Prevede domanda di personale, capacità disponibile e pressione a livello di reparto prima che i gap arrivino al turno. La vista è progettata per la revisione operativa, non per decisioni automatizzate sul personale.',
      maturity: 'Prototipo',
      maturityTone: 'prototype',
      inputs: ['Pattern di turni e roster', 'Presenze e registri di assenza', 'Segnali di domanda per reparto', 'Storico straordinari e agenzie'],
      outputs: ['Indicatori di pressione per reparto', 'Vista previsionale per turno', 'Segnali di gap di capacità da rivedere', 'Orizzonte di pianificazione per i team operativi'],
      useCase: 'Un responsabile di reparto esamina la pressione della settimana successiva per reparto e turno, identifica dove la copertura si riduce e prepara opzioni prima che il piano sia bloccato.',
      caption: 'Interfaccia prodotto illustrativa — dati operativi sintetici solo a scopo dimostrativo.',
    },
    {
      id: 'resilience',
      index: '02',
      name: 'Resilienza della Forza Lavoro',
      problem: 'La tensione organizzativa si accumula tra i team molto prima di apparire in una singola metrica.',
      body: 'Monitora la pressione aggregata della forza lavoro tra reparti, periodi temporali e indicatori operativi. La capacità si concentra su pattern organizzativi, non su diagnosi individuali del personale.',
      maturity: 'In validazione',
      maturityTone: 'validation',
      inputs: ['Trend aggregati degli straordinari', 'Pattern di assenze e permessi', 'Rapporti di copertura e personale', 'Metadati operativi per reparto'],
      outputs: ['Indicatori aggregati di pressione', 'Variazioni dei trend nel tempo', 'Viste comparative di tensione per reparto', 'Segnali di revisione per la leadership'],
      useCase: 'Un responsabile operativo confronta la tensione per reparto nelle ultime settimane, osserva dove straordinari e assenze crescono insieme ed escala il pattern per una revisione umana.',
      caption: 'Interfaccia prodotto illustrativa — dati sintetici aggregati; nessuna diagnosi o punteggio di rischio individuale.',
    },
    {
      id: 'optimisation',
      index: '03',
      name: 'Ottimizzazione degli Scenari di Forza Lavoro',
      problem: 'Le decisioni sul personale comportano compromessi difficili da confrontare in modo coerente sotto pressione.',
      body: 'Confronta scenari di staffing rispetto a copertura, straordinari e dipendenza da personale esterno. Gli scenari supportano la pianificazione con revisione umana; non automatizzano le decisioni operative.',
      maturity: 'In validazione',
      maturityTone: 'validation',
      inputs: ['Configurazione roster di base', 'Capacità interna disponibile', 'Opzioni approvate di personale esterno', 'Vincoli e regole operative'],
      outputs: ['Vista di confronto scenari', 'Compromessi tra copertura e straordinari', 'Indicatori di dipendenza esterna', 'Sintesi decisionale con revisione umana'],
      useCase: 'Un pianificatore confronta un roster di base con un’alternativa pianificata, valuta i compromessi tra copertura e straordinari e invia l’opzione preferita per l’approvazione operativa.',
      caption: 'Interfaccia prodotto illustrativa — confronto qualitativo degli scenari solo a scopo dimostrativo.',
    },
    {
      id: 'coordination',
      index: '04',
      name: 'Coordinamento del Personale',
      problem: 'Quando la capacità interna è insufficiente, il coordinamento con partner di staffing approvati può essere lento e frammentato.',
      body: 'Struttura il flusso dal fabbisogno di personale alla disponibilità del partner approvato, alla revisione umana e alla conferma. L’interfaccia distingue chiaramente il supporto attuale del flusso dalle funzionalità di integrazione pianificate.',
      maturity: 'In sviluppo',
      maturityTone: 'development',
      inputs: ['Fabbisogno previsto di personale', 'Pool di partner approvati', 'Risposte di disponibilità', 'Regole di approvazione umana'],
      outputs: ['Stato della richiesta di coordinamento', 'Vista di revisione disponibilità', 'Checkpoint di approvazione umana', 'Registro di conferma per audit'],
      useCase: 'Un coordinatore identifica un gap previsto, richiede disponibilità a un partner di staffing approvato, instrada l’opzione per la revisione umana e registra la decisione di conferma.',
      caption: 'Interfaccia prodotto illustrativa — integrazioni pianificate e conferme automatizzate non rappresentate come funzionalità attive.',
    },
  ]

  return locale === 'it' ? it : en
}

function maturityStyles(tone: Capability['maturityTone']) {
  if (tone === 'prototype') return 'border-signal-stable/30 bg-signal-stable/10 text-signal-stable'
  if (tone === 'development') return 'border-ink/20 bg-ink/5 text-ink-soft'
  return 'border-signal-warning/30 bg-signal-warning/10 text-signal-warning'
}

function VisualFrame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="rounded-card border border-line-light bg-paper p-4 md:p-5 shadow-[0_24px_60px_-40px_rgba(20,22,20,0.25)]">
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-line-light pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-signal-critical/60" />
          <span className="h-2 w-2 rounded-full bg-signal-warning/60" />
          <span className="h-2 w-2 rounded-full bg-signal-stable/60" />
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft/60">MindMedix</span>
      </div>
      {children}
      <p className="mt-4 border-t border-line-light pt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft/55">
        {label}
      </p>
    </div>
  )
}

function PredictiveVisual({ locale }: { locale: Locale }) {
  const wards = [
    { name: locale === 'it' ? 'Pronto Soccorso' : 'Emergency Dept.', demand: 92, capacity: 84, pressure: 'high' },
    { name: locale === 'it' ? 'Reparto Medico' : 'Medical Ward', demand: 78, capacity: 80, pressure: 'stable' },
    { name: locale === 'it' ? 'Chirurgia' : 'Surgical Unit', demand: 88, capacity: 76, pressure: 'high' },
    { name: locale === 'it' ? 'Terapia Intensiva' : 'ICU', demand: 74, capacity: 72, pressure: 'watch' },
  ]
  const shifts = locale === 'it' ? ['Mattina', 'Pomeriggio', 'Notte'] : ['Morning', 'Afternoon', 'Night']
  const pressureLabel = (p: string) => {
    if (locale === 'it') return p === 'high' ? 'Alta' : p === 'watch' ? 'Da monitorare' : 'Stabile'
    return p === 'high' ? 'High' : p === 'watch' ? 'Watch' : 'Stable'
  }
  const pressureColor = (p: string) => (p === 'high' ? '#e5484d' : p === 'watch' ? '#e8a33d' : '#2f9e6e')

  return (
    <VisualFrame label={locale === 'it' ? 'Dati illustrativi — interfaccia di previsione' : 'Illustrative data — forecasting interface'}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/60">{locale === 'it' ? 'Previsione per reparto' : 'Ward-level forecast'}</p>
          <p className="mt-1 font-sans text-sm font-medium text-ink">{locale === 'it' ? 'Orizzonte operativo: prossimi turni' : 'Operational horizon: upcoming shifts'}</p>
        </div>
        <span className="rounded-pill border border-accent/25 bg-accent/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
          {locale === 'it' ? 'Revisione umana' : 'Human review'}
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {shifts.map((s, i) => (
          <div key={s} className={`rounded-control border px-3 py-2 text-center ${i === 1 ? 'border-accent/30 bg-accent/5' : 'border-line-light bg-paper-warm'}`}>
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft/60">{s}</p>
            <p className={`mt-1 text-xs font-medium ${i === 1 ? 'text-accent' : 'text-ink-soft'}`}>{i === 1 ? (locale === 'it' ? 'Focus' : 'Focus') : (locale === 'it' ? 'Pianificato' : 'Planned')}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-3">
        {wards.map((w) => (
          <div key={w.name} className="rounded-control border border-line-light bg-paper-warm p-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-medium text-ink">{w.name}</p>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em]" style={{ color: pressureColor(w.pressure) }}>{pressureLabel(w.pressure)}</span>
            </div>
            <div className="mt-2 grid grid-cols-[1fr_1fr] gap-2">
              <div>
                <div className="flex justify-between font-mono text-[9px] text-ink-soft/60"><span>{locale === 'it' ? 'Domanda' : 'Demand'}</span><span>{w.demand}</span></div>
                <div className="mt-1 h-1.5 rounded-full bg-ink/5"><div className="h-1.5 rounded-full bg-accent/70" style={{ width: `${w.demand}%` }} /></div>
              </div>
              <div>
                <div className="flex justify-between font-mono text-[9px] text-ink-soft/60"><span>{locale === 'it' ? 'Capacità' : 'Capacity'}</span><span>{w.capacity}</span></div>
                <div className="mt-1 h-1.5 rounded-full bg-ink/5"><div className="h-1.5 rounded-full bg-signal-stable/70" style={{ width: `${w.capacity}%` }} /></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </VisualFrame>
  )
}

function ResilienceVisual({ locale }: { locale: Locale }) {
  const weeks = locale === 'it' ? ['Sett. 1', 'Sett. 2', 'Sett. 3', 'Sett. 4', 'Sett. 5', 'Sett. 6'] : ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5', 'Wk 6']
  const series = { overtime: [42, 46, 48, 54, 57, 60], absence: [28, 30, 29, 34, 36, 38], coverage: [88, 86, 85, 82, 80, 78] }
  const wards = [
    { name: locale === 'it' ? 'Medicina' : 'Medical', strain: locale === 'it' ? 'In aumento' : 'Rising', color: '#e8a33d', width: 72 },
    { name: locale === 'it' ? 'Pronto Soccorso' : 'Emergency', strain: locale === 'it' ? 'Elevata' : 'Elevated', color: '#e5484d', width: 84 },
    { name: locale === 'it' ? 'Chirurgia' : 'Surgical', strain: locale === 'it' ? 'Stabile' : 'Stable', color: '#2f9e6e', width: 54 },
  ]
  const chartW = 320, chartH = 120, padL = 24, padR = 10, padT = 10, padB = 24, maxY = 100
  const x = (i: number) => padL + (i * (chartW - padL - padR)) / (weeks.length - 1)
  const y = (v: number) => padT + ((maxY - v) * (chartH - padT - padB)) / maxY
  const line = (values: number[]) => values.map((v, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(v)}`).join(' ')
  return (
    <VisualFrame label={locale === 'it' ? 'Dati illustrativi aggregati — nessun punteggio individuale' : 'Illustrative aggregate data — no individual risk score'}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/60">{locale === 'it' ? 'Monitoraggio resilienza' : 'Resilience monitoring'}</p>
          <p className="mt-1 font-sans text-sm font-medium text-ink">{locale === 'it' ? 'Pressione aggregata nel tempo' : 'Aggregate pressure over time'}</p>
        </div>
        <span className="rounded-pill border border-line-light bg-paper-warm px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft/60">{locale === 'it' ? 'Aggregato' : 'Aggregate'}</span>
      </div>
      <svg viewBox={`0 0 ${chartW} ${chartH}`} className="mt-4 h-auto w-full" role="img" aria-label={locale === 'it' ? 'Trend aggregati di resilienza' : 'Aggregate resilience trends'}>
        <line x1={padL} y1={padT} x2={padL} y2={chartH - padB} stroke="rgba(20,22,20,0.12)" />
        <line x1={padL} y1={chartH - padB} x2={chartW - padR} y2={chartH - padB} stroke="rgba(20,22,20,0.12)" />
        {[0,1,2,3].map((t) => { const gy = padT + (t * (chartH - padT - padB)) / 3; return <line key={t} x1={padL} y1={gy} x2={chartW - padR} y2={gy} stroke="rgba(20,22,20,0.06)" /> })}
        <path d={line(series.coverage)} fill="none" stroke="#2f9e6e" strokeWidth="1.8" strokeLinecap="round" />
        <path d={line(series.overtime)} fill="none" stroke="#e8a33d" strokeWidth="1.8" strokeLinecap="round" />
        <path d={line(series.absence)} fill="none" stroke="#2d8cff" strokeWidth="1.8" strokeLinecap="round" />
        {weeks.map((w, i) => <text key={w} x={x(i)} y={chartH - 8} textAnchor="middle" fontSize="8" fill="rgba(47,47,47,0.55)" fontFamily="IBM Plex Mono, monospace">{w}</text>)}
      </svg>
      <div className="mt-2 flex flex-wrap gap-3 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft/65">
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-signal-warning" />{locale === 'it' ? 'Straordinari' : 'Overtime'}</span>
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-accent" />{locale === 'it' ? 'Assenze' : 'Absence'}</span>
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-signal-stable" />{locale === 'it' ? 'Copertura' : 'Coverage'}</span>
      </div>
      <div className="mt-4 space-y-2">
        {wards.map((w) => (
          <div key={w.name} className="grid grid-cols-[88px_1fr_72px] items-center gap-3">
            <span className="text-xs text-ink-soft/80">{w.name}</span>
            <div className="h-1.5 rounded-full bg-ink/5"><div className="h-1.5 rounded-full" style={{ width: `${w.width}%`, background: w.color }} /></div>
            <span className="text-right font-mono text-[9px] uppercase tracking-[0.12em]" style={{ color: w.color }}>{w.strain}</span>
          </div>
        ))}
      </div>
    </VisualFrame>
  )
}

function OptimisationVisual({ locale }: { locale: Locale }) {
  const rows = [
    { label: locale === 'it' ? 'Copertura' : 'Coverage', baseline: locale === 'it' ? 'Adeguata' : 'Adequate', planned: locale === 'it' ? 'Più stabile' : 'More stable', baselineTone: 'text-signal-warning', plannedTone: 'text-signal-stable' },
    { label: locale === 'it' ? 'Straordinari' : 'Overtime', baseline: locale === 'it' ? 'Più alto' : 'Higher', planned: locale === 'it' ? 'Più basso' : 'Lower', baselineTone: 'text-signal-warning', plannedTone: 'text-signal-stable' },
    { label: locale === 'it' ? 'Dipendenza esterna' : 'External dependence', baseline: locale === 'it' ? 'Media' : 'Medium', planned: locale === 'it' ? 'Più bassa' : 'Lower', baselineTone: 'text-ink-soft', plannedTone: 'text-signal-stable' },
    { label: locale === 'it' ? 'Compromesso operativo' : 'Operational trade-off', baseline: locale === 'it' ? 'Reattivo' : 'Reactive', planned: locale === 'it' ? 'Pianificato' : 'Planned', baselineTone: 'text-ink-soft', plannedTone: 'text-accent' },
  ]
  return (
    <VisualFrame label={locale === 'it' ? 'Dati illustrativi — confronto qualitativo degli scenari' : 'Illustrative data — qualitative scenario comparison'}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/60">{locale === 'it' ? 'Ottimizzazione scenari' : 'Scenario optimisation'}</p>
          <p className="mt-1 font-sans text-sm font-medium text-ink">{locale === 'it' ? 'Confronto per revisione umana' : 'Comparison for human review'}</p>
        </div>
        <span className="rounded-pill border border-signal-warning/30 bg-signal-warning/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-signal-warning">{locale === 'it' ? 'Decisione umana' : 'Human-reviewed'}</span>
      </div>
      <div className="mt-4 grid grid-cols-[1fr_1fr] gap-3">
        <div className="rounded-control border border-line-light bg-paper-warm p-3"><p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft/55">{locale === 'it' ? 'Scenario A' : 'Scenario A'}</p><p className="mt-1 text-sm font-medium text-ink">{locale === 'it' ? 'Baseline' : 'Baseline'}</p></div>
        <div className="rounded-control border border-accent/25 bg-accent/5 p-3"><p className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent/70">{locale === 'it' ? 'Scenario B' : 'Scenario B'}</p><p className="mt-1 text-sm font-medium text-ink">{locale === 'it' ? 'Pianificato' : 'Planned'}</p></div>
      </div>
      <div className="mt-3 overflow-hidden rounded-control border border-line-light">
        <div className="grid grid-cols-[1.1fr_1fr_1fr] bg-paper-warm px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft/55"><span>{locale === 'it' ? 'Fattore' : 'Factor'}</span><span>{locale === 'it' ? 'Baseline' : 'Baseline'}</span><span>{locale === 'it' ? 'Pianificato' : 'Planned'}</span></div>
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-[1.1fr_1fr_1fr] border-t border-line-light px-3 py-2.5 text-xs">
            <span className="text-ink-soft/80">{r.label}</span><span className={`font-medium ${r.baselineTone}`}>{r.baseline}</span><span className={`font-medium ${r.plannedTone}`}>{r.planned}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-control border border-line-light bg-paper-warm p-3">
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft/55">{locale === 'it' ? 'Esito della revisione' : 'Review outcome'}</p>
        <p className="mt-1 text-xs leading-relaxed text-ink-soft/80">{locale === 'it' ? 'Lo scenario pianificato è selezionato per revisione operativa. Nessuna modifica automatica applicata.' : 'Planned scenario selected for operational review. No automated changes applied.'}</p>
      </div>
    </VisualFrame>
  )
}

function CoordinationVisual({ locale }: { locale: Locale }) {
  const steps = [
    { title: locale === 'it' ? 'Fabbisogno ospedaliero' : 'Hospital staffing requirement', detail: locale === 'it' ? 'Gap previsto identificato dal team operativo.' : 'Forecast gap identified by the operational team.', status: locale === 'it' ? 'Supporto attuale' : 'Current workflow support', tone: 'current' as const },
    { title: locale === 'it' ? 'Partner di staffing approvato' : 'Approved staffing partner', detail: locale === 'it' ? 'Richiesta instradata a un partner approvato.' : 'Request routed to an approved partner.', status: locale === 'it' ? 'Supporto attuale' : 'Current workflow support', tone: 'current' as const },
    { title: locale === 'it' ? 'Disponibilità' : 'Availability', detail: locale === 'it' ? 'La disponibilità viene raccolta e rivista.' : 'Availability is collected and reviewed.', status: locale === 'it' ? 'Pianificato' : 'Planned', tone: 'planned' as const },
    { title: locale === 'it' ? 'Revisione umana' : 'Human review', detail: locale === 'it' ? 'Un responsabile operativo valuta l’opzione.' : 'An operational lead evaluates the option.', status: locale === 'it' ? 'Supporto attuale' : 'Current workflow support', tone: 'current' as const },
    { title: locale === 'it' ? 'Conferma' : 'Confirmation', detail: locale === 'it' ? 'La decisione viene registrata per audit.' : 'The decision is recorded for audit.', status: locale === 'it' ? 'Pianificato' : 'Planned', tone: 'planned' as const },
  ]
  return (
    <VisualFrame label={locale === 'it' ? 'Dati illustrativi — flusso di coordinamento; nessuna integrazione live implicata' : 'Illustrative data — coordination workflow; no live integration implied'}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/60">{locale === 'it' ? 'Coordinamento staffing' : 'Staffing coordination'}</p>
          <p className="mt-1 font-sans text-sm font-medium text-ink">{locale === 'it' ? 'Dal fabbisogno alla conferma' : 'From requirement to confirmation'}</p>
        </div>
        <span className="rounded-pill border border-ink/15 bg-ink/5 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft">{locale === 'it' ? 'In sviluppo' : 'In development'}</span>
      </div>
      <div className="mt-4 space-y-2">
        {steps.map((s, i) => (
          <div key={s.title} className="relative rounded-control border border-line-light bg-paper-warm p-3">
            <div className="flex items-start gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line-light bg-paper font-mono text-[10px] text-ink-soft/70">{i + 1}</div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium text-ink">{s.title}</p>
                  <span className={`rounded-pill px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] ${s.tone === 'planned' ? 'bg-signal-warning/10 text-signal-warning' : 'bg-signal-stable/10 text-signal-stable'}`}>{s.status}</span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-soft/70">{s.detail}</p>
              </div>
            </div>
            {i < steps.length - 1 && <div aria-hidden="true" className="ml-3 mt-2 h-3 w-px bg-line-light" />}
          </div>
        ))}
      </div>
    </VisualFrame>
  )
}

function CapabilityBlock({ capability, locale, reverse }: { capability: Capability; locale: Locale; reverse: boolean }) {
  const visual = capability.id === 'predictive' ? <PredictiveVisual locale={locale} />
    : capability.id === 'resilience' ? <ResilienceVisual locale={locale} />
    : capability.id === 'optimisation' ? <OptimisationVisual locale={locale} />
    : <CoordinationVisual locale={locale} />
  const labels = locale === 'it'
    ? { problem: 'Problema operativo', inputs: 'Input', outputs: 'Output', useCase: 'Caso d’uso ospedaliero' }
    : { problem: 'Operational problem', inputs: 'Inputs', outputs: 'Outputs', useCase: 'Hospital use case' }

  return (
    <Reveal>
      <article id={`capability-${capability.id}`} className="scroll-mt-28 rounded-card border border-line-light bg-paper-warm p-6 md:p-8 lg:p-10">
        <div className={`grid gap-8 lg:grid-cols-2 lg:gap-12 ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-red-700">{capability.index}</span>
              <span className={`rounded-pill border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${maturityStyles(capability.maturityTone)}`}>{capability.maturity}</span>
            </div>
            <h3 className="mt-4 font-sans text-2xl font-light tracking-tight text-ink md:text-3xl">{capability.name}</h3>
            <p className="mt-4 text-base leading-relaxed text-ink-soft/85">{capability.body}</p>
            <div className="mt-6 rounded-control border border-line-light bg-paper p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/55">{labels.problem}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft/80">{capability.problem}</p>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-control border border-line-light bg-paper p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/55">{labels.inputs}</p>
                <ul className="mt-3 space-y-2">{capability.inputs.map((item) => <li key={item} className="flex gap-2 text-sm leading-relaxed text-ink-soft/80"><span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/60" /><span>{item}</span></li>)}</ul>
              </div>
              <div className="rounded-control border border-line-light bg-paper p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/55">{labels.outputs}</p>
                <ul className="mt-3 space-y-2">{capability.outputs.map((item) => <li key={item} className="flex gap-2 text-sm leading-relaxed text-ink-soft/80"><span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal-stable/60" /><span>{item}</span></li>)}</ul>
              </div>
            </div>
            <div className="mt-4 rounded-control border border-line-light bg-paper p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/55">{labels.useCase}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft/80">{capability.useCase}</p>
            </div>
          </div>
          <div className="min-w-0">{visual}</div>
        </div>
      </article>
    </Reveal>
  )
}

export default function FourCapabilityDetails() {
  const { locale } = useLanguage()
  const isEn = locale === 'en'
  const loc: Locale = isEn ? 'en' : 'it'
  const capabilities = getCapabilities(loc)

  return (
    <div className="mt-16 space-y-8 md:space-y-10">
      {capabilities.map((capability, i) => (
        <CapabilityBlock key={capability.id} capability={capability} locale={loc} reverse={i % 2 === 1} />
      ))}
    </div>
  )
}
