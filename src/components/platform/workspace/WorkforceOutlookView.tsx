'use client'

import { useState } from 'react'
import type { PlatformEn } from '@/content/platform/en'
import { DEPARTMENTS, SHIFTS, getHeatmap, getOutlookSeries, getShiftTimeline, type Locale } from '@/content/platform/demo-data'
import { AreaChart, Bars, Heatmap } from './WorkspaceCharts'
import { Panel, ViewLayout } from './WorkspaceShell'

type Ui = PlatformEn['workspace']['ui']

export default function WorkforceOutlookView({ ui, locale }: { ui: Ui; locale: Locale }) {
  const [department, setDepartment] = useState(0)
  const [ward, setWard] = useState(0)
  const [days, setDays] = useState(14)
  const [point, setPoint] = useState<number | null>(null)
  const [cell, setCell] = useState<{ ward: number; shift: number } | null>(null)

  const dept = DEPARTMENTS[department]
  const series = getOutlookSeries(dept.id, days)
  const shiftValues = getShiftTimeline(dept.id, dept.wards[ward]?.id ?? dept.wards[0].id)
  const heatmap = getHeatmap(dept.id)
  const active = point === null ? series.length - 1 : point
  const stateLabel = (state: number) => ui.states[state === 0 ? 'stable' : state === 1 ? 'watch' : state === 2 ? 'review' : 'elevated']

  return (
    <ViewLayout
      main={
        <>
          <Panel title={ui.department} meta={ui.range}>
            <div className="flex flex-wrap gap-2">
              {DEPARTMENTS.map((d, i) => (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={department === i}
                  onClick={() => { setDepartment(i); setWard(0); setPoint(null); setCell(null) }}
                  className={`rounded-control border px-3 py-2 text-xs transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 ${
                    department === i ? 'border-accent-500 bg-accent-500/15 text-[#dfe5df]' : 'border-white/10 text-[#9aa49b]'
                  }`}
                >
                  {d.label[locale]}
                </button>
              ))}
              {[7, 14].map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={days === d}
                  onClick={() => { setDays(d); setPoint(null) }}
                  className={`rounded-control border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 ${
                    days === d ? 'border-accent-500 bg-accent-500/15 text-[#dfe5df]' : 'border-white/10 text-[#9aa49b]'
                  }`}
                >
                  {d === 7 ? ui.days7 : ui.days14}
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {dept.wards.map((w, i) => (
                <button
                  key={w.id}
                  type="button"
                  aria-pressed={ward === i}
                  onClick={() => { setWard(i); setCell(null) }}
                  className={`rounded-control border px-3 py-2 text-xs transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 ${
                    ward === i ? 'border-accent-500 text-[#dfe5df]' : 'border-white/10 text-[#9aa49b]'
                  }`}
                >
                  {w.label[locale]}
                </button>
              ))}
            </div>
          </Panel>

          <Panel title={`${ui.demand} / ${ui.capacity}`} meta={series[active].day}>
            <AreaChart
              points={series}
              activeIndex={active}
              onSelect={setPoint}
              labels={{ demand: ui.demand, capacity: ui.capacity, reference: ui.reference, planning: ui.planning }}
            />
            <div className="mt-3 flex flex-wrap gap-4 font-mono text-[9px] uppercase tracking-[0.1em] text-[#9aa49b]">
              <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-accent-400" />{ui.legendCapacity}</span>
              <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-signal-warning" />{ui.legendDemand}</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#9aa49b]">
              {series[active].day} · {ui.capacity} {series[active].capacity} · {ui.demand} {series[active].demand}
            </p>
          </Panel>

          <div className="grid gap-4 md:grid-cols-2">
            <Panel title={ui.shift} meta={dept.wards[ward]?.label[locale]}>
              <Bars
                items={SHIFTS.map((s, i) => ({ label: s[locale], value: shiftValues[i], note: stateLabel(shiftValues[i] > 70 ? 3 : shiftValues[i] > 58 ? 2 : 0) }))}
                activeIndex={cell?.shift ?? null}
                onSelect={(i) => setCell({ ward, shift: i })}
                ariaLabel={ui.shift}
              />
            </Panel>
            <Panel title={ui.heatmap} meta={dept.label[locale]}>
              <Heatmap
                rows={heatmap}
                selectedWard={ward}
                onSelectWard={setWard}
                selectedCell={cell}
                onSelectCell={(w, s) => setCell({ ward: w, shift: s })}
                shifts={SHIFTS}
                stateLabels={[ui.states.stable, ui.states.watch, ui.states.review, ui.states.elevated]}
                locale={locale}
              />
            </Panel>
          </div>
          <p className="text-xs leading-relaxed text-[#9aa49b]">{ui.illustrativeStates}</p>
        </>
      }
      inspector={
        <Panel title={ui.inspector} meta="Prototype">
          <p className="text-sm leading-relaxed text-[#dfe5df]">
            {locale === 'it'
              ? `Il reparto selezionato è ${dept.wards[ward]?.label[locale] ?? ''}. I segnali di domanda e capacità sono valori fittizi usati per esplorare l’interfaccia.`
              : `The selected ward is ${dept.wards[ward]?.label[locale] ?? ''}. Demand and capacity signals are fictional values used to explore the interface.`}
          </p>
          <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">{ui.assumptions}</p>
          <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[#dfe5df]">
            <li>{ui.reference} · D1–D{Math.ceil(days / 2)}</li>
            <li>{ui.planning} · D{Math.ceil(days / 2) + 1}–D{days}</li>
            <li>{ui.department}: {dept.label[locale]}</li>
          </ul>
          <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">{ui.limitations}</p>
          <p className="mt-2 text-xs leading-relaxed text-[#9aa49b]">{ui.outlookNote}</p>
          {cell ? (
            <p className="mt-5 rounded-control border border-white/10 bg-void p-3 text-xs text-[#dfe5df]">
              {heatmap[cell.ward]?.ward[locale]} · {SHIFTS[cell.shift][locale]} · {stateLabel(heatmap[cell.ward]?.cells[cell.shift] ?? 0)}
            </p>
          ) : null}
        </Panel>
      }
    />
  )
}
