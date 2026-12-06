'use client'

import { useState } from 'react'
import type { PlatformEn } from '@/content/platform/en'
import { FINDINGS, type Locale } from '@/content/platform/demo-data'
import { Panel, ViewLayout } from './WorkspaceShell'

type Ui = PlatformEn['workspace']['ui']

export default function AnalystBriefView({
  ui,
  locale,
  onOpenSource,
}: {
  ui: Ui
  locale: Locale
  onOpenSource: (view: number) => void
}) {
  const [selected, setSelected] = useState(0)
  const [reportOpen, setReportOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const finding = FINDINGS[selected]

  const copyBrief = async () => {
    const text = `${finding.title[locale]}\n\n${finding.summary[locale]}\n\n${finding.assumptions[locale]}\n\n${finding.limitations[locale]}\n\n${finding.question[locale]}\n\n${ui.humanReview}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <ViewLayout
      main={
        <>
          <Panel title={locale === 'it' ? 'Risultati selezionabili' : 'Selectable findings'} meta={ui.humanReview}>
            <div className="space-y-2">
              {FINDINGS.map((f, i) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={selected === i}
                  onClick={() => setSelected(i)}
                  className={`w-full rounded-control border px-4 py-3 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 ${
                    selected === i ? 'border-accent-500 bg-accent-500/10' : 'border-white/10 bg-void hover:border-white/25'
                  }`}
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#9aa49b]">{ui.finding} {String(i + 1).padStart(2, '0')}</span>
                  <span className="mt-1 block text-sm font-medium text-[#dfe5df]">{f.title[locale]}</span>
                </button>
              ))}
            </div>
          </Panel>

          <Panel title={finding.title[locale]} meta={ui.sourceView}>
            <p className="text-sm leading-relaxed text-[#dfe5df]">{finding.summary[locale]}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onOpenSource(finding.source === 'outlook' ? 0 : finding.source === 'pressure' ? 1 : 2)}
                className="rounded-control border border-accent-500/50 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-accent-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400"
              >
                {ui.evidence} → {finding.source}
              </button>
              <button
                type="button"
                aria-expanded={reportOpen}
                aria-controls="analyst-report-preview"
                onClick={() => setReportOpen((value) => !value)}
                className="rounded-control border border-white/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#dfe5df] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400"
              >
                {ui.report}
              </button>
              <button
                type="button"
                onClick={copyBrief}
                className="rounded-control border border-white/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#dfe5df] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400"
              >
                {copied ? ui.copied : ui.copy}
              </button>
            </div>
            {reportOpen ? (
              <div id="analyst-report-preview" className="mt-5 rounded-control border border-white/10 bg-void p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9aa49b]">{ui.report}</p>
                <h4 className="mt-3 font-sans text-base font-medium text-[#dfe5df]">{finding.title[locale]}</h4>
                <p className="mt-3 text-sm leading-relaxed text-[#dfe5df]">{finding.summary[locale]}</p>
                <p className="mt-4 text-xs leading-relaxed text-[#9aa49b]">{finding.evidence[locale]}</p>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-signal-warning">{ui.humanReview}</p>
              </div>
            ) : null}
          </Panel>
        </>
      }
      inspector={
        <Panel title={ui.inspector} meta="Concept / development">
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">{ui.evidence}</p>
          <p className="mt-2 text-xs leading-relaxed text-[#dfe5df]">{finding.evidence[locale]}</p>
          <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">{ui.assumptions}</p>
          <p className="mt-2 text-xs leading-relaxed text-[#dfe5df]">{finding.assumptions[locale]}</p>
          <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">{ui.limitations}</p>
          <p className="mt-2 text-xs leading-relaxed text-[#dfe5df]">{finding.limitations[locale]}</p>
          <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-accent-400">{ui.question}</p>
          <p className="mt-2 text-xs leading-relaxed text-[#dfe5df]">{finding.question[locale]}</p>
          <p className="mt-6 rounded-control border border-white/10 bg-void p-3 text-xs leading-relaxed text-[#9aa49b]">{ui.analystNote}</p>
        </Panel>
      }
    />
  )
}
