'use client'

import { useState } from 'react'
import type { PlatformEn } from '@/content/platform/en'
import { DEPARTMENTS, FACTORS, INDICATORS, getPressureSeries, type Locale } from '@/content/platform/demo-data'
import { Bars, Sparkline } from './WorkspaceCharts'
import { Panel, ViewLayout } from './WorkspaceShell'

type Ui = PlatformEn['workspace']['ui']

export default function PressureInsightsView({ ui, locale }: { ui: Ui; locale: Locale }) {
  const [department, setDepartment] = useState(0)
  const [indicator, setIndicator] = useState<string>('overtime')
  const [days, setDays] = useState(14)
  const [point, setPoint] = useState<number | null>(null)
  const [factor, setFactor] = useState(0)

  const dept = DEPARTMENTS[department]
  const values = getPressureSeries(indicator, dept.id, days)
  const active = point ?? values.length - 1
  const selectedIndicator = INDICATORS.find((i) => i.id === indicator) ?? INDICATORS[0]

  return (
    <ViewLayout
      main={
        <>
          <Panel title={ui.indicator} meta={ui.range}>
            <div className="flex flex-wrap gap-2">
              {INDICATORS.map((i) => (
                <button
                  key={i.id}
                  type="button"
                  aria-pressed={indicator === i.id}
                  onClick={() => { setIndicator(i.id); setPoint(null) }}
                  className={`rounded-control border px-3 py-2 text-xs transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 ${
                    indicator === i.id ? 'border-accent-500 bg-accent-500/15 text-[#dfe5df]' : 'border-white/10 text-[#9aa49b]'
                  }`}
                >
                  {i.label[locale]}
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {DEPARTMENTS.map((d, i) => (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={department === i}
                  onClick={() => { setDepartment(i); setPoint(null) }}
                  className={`rounded-control border px-3 py-2 text-xs transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 ${
                    department === i ? 'border-accent-500 text-[#dfe5df]' : 'border-white/10 text-[#9aa49b]'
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
                    days === d ? 'border-accent-500 text-[#dfe5df]' : 'border-white/10 text-[#9aa49b]'
                  }`}
                >
                  {d === 7 ? ui.days7 : ui.days14}
                </button>
              ))}
            </div>
          </Panel>

          <Panel title={selectedIndicator.label[locale]} meta={`${dept.label[locale]} · D${active + 1}`}>
            <Sparkline values={values} activeIndex={active} onSelect={setPoint} ariaLabel={selectedIndicator.label[locale]} />
            <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[#9aa49b]">
              {values.map((v, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={active === i}
                  onClick={() => setPoint(i)}
                  onFocus={() => setPoint(i)}
                  className={`rounded-control border px-1.5 py-1 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400 ${
                    active === i ? 'border-accent-500 text-[#dfe5df]' : 'border-white/10'
                  }`}
                >
                  D{i + 1}
                </button>
              ))}
            </div>
          </Panel>

          <Panel title={ui.contributors} meta={ui.factors}>
            <Bars
              items={FACTORS.map((f) => ({ label: f.label[locale], value: f.weight, note: f.note[locale] }))}
              activeIndex={factor}
              onSelect={setFactor}
              ariaLabel={ui.factors}
            />
          </Panel>
        </>
      }
      inspector={
        <Panel title={ui.inspector} meta="Under development / validation">
          <p className="text-sm leading-relaxed text-[#dfe5df]">{FACTORS[factor].note[locale]}</p>
          <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">{ui.assumptions}</p>
          <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[#dfe5df]">
            <li>{ui.indicator}: {selectedIndicator.label[locale]}</li>
            <li>{ui.department}: {dept.label[locale]}</li>
            <li>{ui.range}: D1–D{days}</li>
          </ul>
          <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">{ui.limitations}</p>
          <p className="mt-2 text-xs leading-relaxed text-[#9aa49b]">{ui.pressureNote}</p>
        </Panel>
      }
    />
  )
}
