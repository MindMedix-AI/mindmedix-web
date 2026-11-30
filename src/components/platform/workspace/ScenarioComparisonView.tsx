'use client'

import { useState } from 'react'
import type { PlatformEn } from '@/content/platform/en'
import { DEFAULT_ASSUMPTIONS, calculateScenario, type Assumptions, type Locale } from '@/content/platform/demo-data'
import { Bars } from './WorkspaceCharts'
import { Panel, ViewLayout } from './WorkspaceShell'

type Ui = PlatformEn['workspace']['ui']

const controls: { key: keyof Assumptions; en: string; it: string; hintEn: string; hintIt: string }[] = [
  { key: 'capacity', en: 'Internal capacity change', it: 'Variazione capacità interna', hintEn: 'Illustrative change in available internal capacity.', hintIt: 'Variazione illustrativa della capacità interna disponibile.' },
  { key: 'absence', en: 'Absence level', it: 'Livello di assenze', hintEn: 'Illustrative absence assumption.', hintIt: 'Ipotesi illustrativa sulle assenze.' },
  { key: 'overtime', en: 'Overtime tolerance', it: 'Tolleranza agli straordinari', hintEn: 'Illustrative overtime assumption.', hintIt: 'Ipotesi illustrativa sugli straordinari.' },
  { key: 'external', en: 'External capacity use', it: 'Uso di capacità esterna', hintEn: 'Illustrative approved external capacity assumption.', hintIt: 'Ipotesi illustrativa su capacità esterna approvata.' },
]

export default function ScenarioComparisonView({ ui, locale }: { ui: Ui; locale: Locale }) {
  const [assumptions, setAssumptions] = useState<Assumptions>(DEFAULT_ASSUMPTIONS)
  const [selected, setSelected] = useState(0)
  const base = calculateScenario(DEFAULT_ASSUMPTIONS)
  const alt = calculateScenario(assumptions)

  const labels = [
    { key: 'coverage' as const, en: 'Coverage balance', it: 'Equilibrio di copertura' },
    { key: 'overtime' as const, en: 'Overtime pressure', it: 'Pressione straordinari' },
    { key: 'external' as const, en: 'External dependency', it: 'Dipendenza esterna' },
  ]

  const setPreset = (values: Assumptions) => { setAssumptions(values); setSelected(0) }

  return (
    <ViewLayout
      main={
        <>
          <Panel title={locale === 'it' ? 'Configurazione scenario' : 'Scenario configuration'} meta={ui.assumptions}>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setPreset(DEFAULT_ASSUMPTIONS)} className="rounded-control border border-white/10 px-3 py-2 text-xs text-[#9aa49b]">{ui.baseline}</button>
              <button type="button" onClick={() => setPreset({ capacity: 4, absence: 6, overtime: 2, external: 3 })} className="rounded-control border border-white/10 px-3 py-2 text-xs text-[#9aa49b]">{locale === 'it' ? 'Conservativo' : 'Conservative'}</button>
              <button type="button" onClick={() => setPreset({ capacity: 14, absence: 3, overtime: 5, external: 8 })} className="rounded-control border border-white/10 px-3 py-2 text-xs text-[#9aa49b]">{locale === 'it' ? 'Capacità ampliata' : 'Expanded capacity'}</button>
            </div>
            <div className="mt-6 space-y-5">
              {controls.map((control) => (
                <label key={control.key} className="block">
                  <span className="flex items-center justify-between gap-3 text-xs text-[#dfe5df]">
                    <span>{control[locale]}</span>
                    <span className="font-mono text-[10px] text-accent-400">{assumptions[control.key]}</span>
                  </span>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    step="1"
                    value={assumptions[control.key]}
                    onChange={(e) => setAssumptions((prev) => ({ ...prev, [control.key]: Number(e.target.value) }))}
                    className="mt-2 w-full accent-accent-500"
                    aria-label={control[locale]}
                  />
                  <span className="mt-1 block text-[10px] leading-relaxed text-[#9aa49b]">{control[locale === 'it' ? 'hintIt' : 'hintEn']}</span>
                </label>
              ))}
            </div>
          </Panel>

          <Panel title={locale === 'it' ? 'Confronto illustrativo' : 'Illustrative comparison'} meta={locale === 'it' ? 'Modifica le ipotesi' : 'Adjust assumptions'}>
            <div className="space-y-4">
              {labels.map((label, i) => (
                <div key={label.key}>
                  <div className="flex items-center justify-between gap-3 text-xs text-[#dfe5df]">
                    <span>{label[locale]}</span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#9aa49b]">
                      {ui.baseline} {base[label.key]} · {ui.alternative} {alt[label.key]}
                    </span>
                  </div>
                  <div className="mt-2 space-y-1.5">
                    <div className="h-1.5 rounded-full bg-white/10"><div className="h-1.5 rounded-full bg-[#9aa49b] transition-all duration-500" style={{ width: `${base[label.key]}%` }} /></div>
                    <div className="h-1.5 rounded-full bg-white/10"><div className="h-1.5 rounded-full bg-accent-500 transition-all duration-500" style={{ width: `${alt[label.key]}%` }} /></div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-[#9aa49b]">{ui.scenarioNote}</p>
          </Panel>

          <Panel title={locale === 'it' ? 'Vincoli espliciti' : 'Explicit constraints'}>
            <Bars
              items={labels.map((label) => ({ label: label[locale], value: alt.states[label.key] === 0 ? 32 : alt.states[label.key] === 1 ? 62 : 88, note: ui.states[alt.states[label.key] === 0 ? 'stable' : alt.states[label.key] === 1 ? 'watch' : 'elevated'] }))}
              activeIndex={selected}
              onSelect={setSelected}
              ariaLabel={locale === 'it' ? 'Vincoli' : 'Constraints'}
            />
          </Panel>
        </>
      }
      inspector={
        <Panel title={ui.inspector} meta="Under validation">
          <p className="text-sm leading-relaxed text-[#dfe5df]">
            {locale === 'it'
              ? 'Gli indicatori mostrati sono calcolati localmente da ipotesi regolabili. Non sono previsioni validate né risultati di un motore di ottimizzazione distribuito.'
              : 'The displayed indices are computed locally from adjustable assumptions. They are not validated predictions or outputs of a deployed optimisation engine.'}
          </p>
          <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">{ui.assumptions}</p>
          <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[#dfe5df]">
            {controls.map((control) => (
              <li key={control.key}>{control[locale]}: {assumptions[control.key]}</li>
            ))}
          </ul>
          <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">{ui.limitations}</p>
          <p className="mt-2 text-xs leading-relaxed text-[#9aa49b]">
            {locale === 'it' ? 'Nessuna alternativa è garantita o inevitabilmente migliore. Nessun risparmio o raccomandazione di staffing viene generato.' : 'No alternative is guaranteed or inherently better. No savings estimate or staffing recommendation is generated.'}
          </p>
        </Panel>
      }
    />
  )
}
