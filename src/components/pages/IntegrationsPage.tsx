'use client'

import { Fragment, useId, useRef, useState, type KeyboardEvent } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ButtonLink, Container, Eyebrow, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'

type ArchitectureLayer = {
  id: string
  name: string
  role: string
  nodes: string[]
  detail: string
}

type Faq = { q: string; a: string }

type JourneyStage = {
  n: string
  short: string
  title: string
  body: string
}

const pageStyles = `
  .mm-arch-flow {
    stroke-dasharray: 2 6;
    animation: mm-arch-flow 2.2s linear infinite;
  }
  @keyframes mm-arch-flow {
    to { stroke-dashoffset: -16; }
  }
  .mm-status-dot {
    animation: mm-status-dot 3.8s ease-in-out infinite;
  }
  @keyframes mm-status-dot {
    0%, 100% { opacity: 0.4; }
    50% { opacity: 1; }
  }
  .mm-progress {
    transition: width 520ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  @media (prefers-reduced-motion: reduce) {
    .mm-arch-flow, .mm-status-dot { animation: none; }
    .mm-progress { transition: none; }
  }
`

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  )
}

function ArrowLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M20 12H4M10 6l-6 6 6 6" />
    </svg>
  )
}

function DataCategoryIcon({ index }: { index: number }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    'aria-hidden': true,
  } as const

  switch (index) {
    case 0:
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    case 1:
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M8 2v4M16 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
        </svg>
      )
    case 2:
      return (
        <svg {...props}>
          <path d="M3 12h4l3-7 4 14 3-7h4" />
        </svg>
      )
    case 3:
      return (
        <svg {...props}>
          <path d="M3 3v18h18" />
          <path d="M7 15l4-4 3 3 5-6" />
        </svg>
      )
    default:
      return (
        <svg {...props}>
          <path d="M4 6h16M4 12h16M4 18h16" />
          <circle cx="8" cy="6" r="1.5" />
          <circle cx="15" cy="12" r="1.5" />
          <circle cx="10" cy="18" r="1.5" />
        </svg>
      )
  }
}

function ArchFlow({ active }: { active: boolean }) {
  return (
    <div className="flex h-10 items-center justify-center xl:h-full" aria-hidden="true">
      <svg
        width="24"
        height="40"
        viewBox="0 0 24 40"
        fill="none"
        className={`xl:hidden ${active ? 'text-accent-400' : 'text-[#9aa49b]/40'}`}
      >
        <line
          x1="12"
          y1="0"
          x2="12"
          y2="31"
          stroke="currentColor"
          strokeWidth="1"
          className={active ? 'mm-arch-flow' : ''}
        />
        <path d="M8 28l4 5 4-5" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg
        width="100%"
        height="12"
        viewBox="0 0 40 12"
        preserveAspectRatio="none"
        fill="none"
        className={`hidden xl:block ${active ? 'text-accent-400' : 'text-[#9aa49b]/40'}`}
      >
        <line
          x1="0"
          y1="6"
          x2="32"
          y2="6"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          className={active ? 'mm-arch-flow' : ''}
        />
        <path d="M28 2l7 4-7 4" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}

function PlatformFlow({ active }: { active: boolean }) {
  return (
    <div className="flex h-6 items-center justify-center" aria-hidden="true">
      <svg
        width="18"
        height="24"
        viewBox="0 0 18 24"
        fill="none"
        className={active ? 'text-accent-400' : 'text-[#9aa49b]/40'}
      >
        <line
          x1="9"
          y1="0"
          x2="9"
          y2="17"
          stroke="currentColor"
          strokeWidth="1"
          className={active ? 'mm-arch-flow' : ''}
        />
        <path d="M5 14l4 5 4-5" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  )
}

function ArchitectureExplorer({ isIt, layers }: { isIt: boolean; layers: ArchitectureLayer[] }) {
  const [active, setActive] = useState(0)
  const [preview, setPreview] = useState<number | null>(null)
  const displayIndex = preview ?? active
  const displayLayer = layers[displayIndex]
  const guards = (isIt
    ? {
        A: 'I sistemi esistenti restano la fonte di riferimento. MindMedix non sostituisce sistemi HR, rostering, presenze o clinici.',
        B: 'Il perimetro viene concordato prima del lavoro tecnico. Nessuna integrazione è presunta finché non è stata validata tecnicamente e approvata dall’ospedale.',
        C: 'I dati approvati vengono strutturati per l’analisi della forza lavoro. Qualità, completezza e definizioni vengono valutate prima dell’uso.',
        D: 'Solo supporto decisionale. Il Coordinamento del personale è in sviluppo; modifiche automatiche dei turni e assegnazioni automatiche non rientrano nell’ambito attuale.',
        E: 'Gli utenti ospedalieri autorizzati esaminano gli insight nei flussi esistenti. L’autorità decisionale e di approvazione resta all’ospedale.',
      }
    : {
        A: 'Existing systems remain the source of record. MindMedix does not replace HR, rostering, attendance, or clinical systems.',
        B: 'The boundary is agreed before technical work. No integration is assumed until it has been technically validated and approved by the hospital.',
        C: 'Approved data is structured for workforce analysis. Quality, completeness, and definitions are assessed before use.',
        D: 'Decision support only. Staffing Coordination is in development; automated roster changes and automatic staffing assignments are outside the current scope.',
        E: 'Authorised hospital users review insights within existing workflows. Decision and approval authority remains with the hospital.',
      }) as Record<string, string>

  const t = isIt
    ? {
        figure: 'Fig. 01 · Architettura del sistema',
        hospital: 'Ospedale',
        mindmedix: 'MindMedix',
        authority: 'Autorità ospedaliera',
        hint: 'Seleziona un livello per esaminarne ruolo, contenuto e perimetro.',
        layersLabel: 'Livelli dell’architettura',
        gateLabel: 'Scambio controllato',
        gate: ['Dati approvati', 'Ambito e mappatura', 'Validazione', 'Accesso e governance'],
        platformName: 'Piattaforma MindMedix',
        platformRole: 'Livello di supporto decisionale',
        humanLed: 'Supervisione umana',
        staffing: 'Coordinamento del personale · In sviluppo',
        noWriteBack: 'Nessuna scrittura automatica nei sistemi ospedalieri',
        flow: 'I dati approvati attraversano il perimetro concordato ed entrano nella piattaforma. Gli insight tornano agli utenti ospedalieri autorizzati per revisione e decisione.',
        source: 'Fonte di riferimento',
        sourceValue: 'Sistemi ospedalieri',
        decision: 'Autorità decisionale',
        decisionValue: 'Team ospedalieri',
        layer: 'Livello',
        of: 'di',
        contents: 'Contenuto del livello',
        boundaryNote: 'Nota di perimetro',
        footers: {
          A: 'Sistemi esistenti preservati',
          B: 'Concordato prima del lavoro tecnico',
          E: 'Revisione e approvazione umane',
        },
        diagramNote:
          'Il diagramma descrive l’architettura prevista. Ambito, interfacce e componenti vengono validati con ciascun ospedale prima dell’uso; non si presume alcuna scrittura automatica nei sistemi ospedalieri.',
      }
    : {
        figure: 'Fig. 01 · System architecture',
        hospital: 'Hospital',
        mindmedix: 'MindMedix',
        authority: 'Hospital authority',
        hint: 'Select a layer to inspect its role, contents, and boundary.',
        layersLabel: 'Architecture layers',
        gateLabel: 'Controlled exchange',
        gate: ['Approved data', 'Scope & mapping', 'Validation', 'Access & governance'],
        platformName: 'MindMedix platform',
        platformRole: 'Decision-support layer',
        humanLed: 'Human-led',
        staffing: 'Staffing Coordination · In development',
        noWriteBack: 'No automatic write-back into hospital systems',
        flow: 'Approved data moves through the agreed boundary into the platform. Insights return to authorised hospital users for review and decision.',
        source: 'Source of record',
        sourceValue: 'Hospital systems',
        decision: 'Decision authority',
        decisionValue: 'Hospital teams',
        layer: 'Layer',
        of: 'of',
        contents: 'Layer contents',
        boundaryNote: 'Boundary note',
        footers: {
          A: 'Existing systems preserved',
          B: 'Agreed before technical work',
          E: 'Human review and approval',
        },
        diagramNote:
          'The diagram describes the intended architecture. Scope, interfaces, and components are validated with each hospital before use; no automatic write-back into hospital systems is assumed.',
      }

  const select = (index: number) => {
    setActive(index)
    setPreview(null)
  }

  const selectProps = (index: number) => ({
    type: 'button' as const,
    onClick: () => select(index),
    onMouseEnter: () => setPreview(index),
    onMouseLeave: () => setPreview(null),
    onFocus: () => setActive(index),
    'aria-pressed': active === index,
    'aria-controls': 'integration-layer-detail',
  })

  const chip = (index: number) =>
    `flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-[9px] leading-none transition duration-300 ${
      displayIndex === index
        ? 'border-accent-500 bg-accent-500 text-void'
        : 'border-white/25 text-[#d6ddd6]'
    }`

  const zoneTone = (index: number) =>
    displayIndex === index
      ? 'border-accent-500 bg-[#1a2a36] ring-1 ring-accent-500/30'
      : 'border-white/10 bg-[#1b221b] hover:border-white/30 hover:bg-[#1f271f]'

  const innerTone = (index: number) =>
    displayIndex === index
      ? 'border-accent-500 bg-[#20303d]'
      : 'border-white/10 bg-[#1e2720] hover:border-white/25'

  const layerA = layers[0]
  const layerB = layers[1]
  const layerC = layers[2]
  const layerD = layers[3]
  const layerE = layers[4]

  return (
    <div>
      <div className="relative overflow-hidden rounded-card border border-white/15 bg-[#121712] p-4 md:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 82%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 82%)',
          }}
        />
        <span aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l border-t border-white/25" />
        <span aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r border-t border-white/25" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b border-l border-white/25" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b border-r border-white/25" />

        <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9aa49b]">{t.figure}</p>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-[#9aa49b] md:gap-3">
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true" className="h-px w-4 bg-white/45" />
              {t.hospital}
            </span>
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true" className="h-px w-4 bg-accent-500" />
              {t.mindmedix}
            </span>
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true" className="h-px w-4 bg-white/45" />
              {t.authority}
            </span>
          </div>
        </div>

        <p id="integration-layers-hint" className="relative mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">
          {t.hint}
        </p>

        <div
          role="group"
          aria-label={t.layersLabel}
          aria-describedby="integration-layers-hint"
          className="relative mt-4 grid grid-cols-1 xl:grid-cols-[minmax(0,0.92fr)_40px_168px_40px_minmax(0,1.4fr)_56px_minmax(0,0.86fr)] xl:items-stretch"
        >
          <button
            {...selectProps(0)}
            aria-label={`${layerA.name}. ${layerA.role}`}
            className={`flex w-full flex-col rounded-control border p-3.5 text-left transition duration-300 md:p-4 xl:self-center ${zoneTone(0)}`}
          >
            <span className="flex items-start justify-between gap-2">
              <span className={chip(0)}>{layerA.id}</span>
              <span className="pt-0.5 text-right font-mono text-[9px] uppercase leading-tight tracking-[0.12em] text-[#9aa49b]">
                {layerA.role}
              </span>
            </span>
            <span className="mt-3 block font-sans text-[15px] font-medium tracking-tight text-text">{layerA.name}</span>
            <span className="mt-3 grid gap-1.5">
              {layerA.nodes.map((node) => (
                <span
                  key={node}
                  className="flex items-start gap-2 border border-white/10 bg-[#252e25] px-2 py-1.5 text-[12px] leading-snug text-[#dfe5df]"
                >
                  <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 bg-white/45" />
                  {node}
                </span>
              ))}
            </span>
            <span className="mt-3 flex items-center gap-2 border-t border-white/10 pt-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#9aa49b]">
              <span aria-hidden="true" className="h-1 w-1 bg-white/45" />
              {t.footers.A}
            </span>
          </button>

          <ArchFlow active={displayIndex === 0 || displayIndex === 1} />

          <div className="relative flex w-full items-center justify-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 border-l border-dashed border-white/20 xl:block"
            />
            <button
              {...selectProps(1)}
              aria-label={`${layerB.name}. ${layerB.role}`}
              className={`relative flex w-full flex-col rounded-control border border-dashed p-3.5 text-left transition duration-300 md:p-4 xl:self-center ${
                displayIndex === 1
                  ? 'border-accent-500 bg-[#1a2a36] ring-1 ring-accent-500/30'
                  : 'border-white/25 bg-[#161d16] hover:border-accent-500/50'
              }`}
            >
            <span className="flex items-start justify-between gap-2">
              <span className={chip(1)}>{layerB.id}</span>
              <span className="pt-0.5 text-right font-mono text-[9px] uppercase leading-tight tracking-[0.12em] text-[#9aa49b]">
                {layerB.role}
              </span>
            </span>
            <span className="mt-3 block font-sans text-[15px] font-medium tracking-tight text-text">{layerB.name}</span>
            <span className="mt-2 block border-y border-dashed border-white/10 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent-400/80">
              {t.gateLabel}
            </span>
            <span className="mt-2.5 grid gap-1.5">
              {t.gate.map((label) => (
                <span key={label} className="flex items-center gap-2 border border-white/10 bg-[#252e25] px-2 py-1.5 text-[12px] leading-snug text-[#dfe5df]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 border border-accent-400/60" />
                  {label}
                </span>
              ))}
            </span>
            <span className="mt-3 border-t border-dashed border-white/10 pt-2.5 font-mono text-[9px] uppercase leading-tight tracking-[0.08em] text-[#9aa49b]">
              {t.footers.B}
            </span>
            </button>
          </div>

          <ArchFlow active={displayIndex === 1 || displayIndex === 2} />

          <div
            role="group"
            aria-label={t.platformName}
            className={`relative flex flex-col rounded-control border p-2.5 transition duration-300 ${
              displayIndex === 2 || displayIndex === 3
                ? 'border-accent-500/60 bg-[#141d25]'
                : 'border-accent-500/30 bg-[#131b22]'
            }`}
          >
            <span
              aria-hidden="true"
              className="absolute -top-px left-5 right-5 h-px bg-gradient-to-r from-transparent via-accent-500/70 to-transparent"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-2.5">
              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-accent-400">
                <span aria-hidden="true" className="flex gap-0.5">
                  <span className="h-1 w-1 bg-accent-400" />
                  <span className="h-1 w-1 bg-accent-400/60" />
                  <span className="h-1 w-1 bg-accent-400/30" />
                </span>
                {t.platformName}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#9aa49b]">{t.platformRole}</span>
            </div>

            <div className="flex flex-1 flex-col gap-1.5">
              <button
                {...selectProps(2)}
                aria-label={`${layerC.name}. ${layerC.role}`}
                className={`flex w-full flex-col rounded-control border p-3 text-left transition duration-300 ${innerTone(2)}`}
              >
                <span className="flex items-start justify-between gap-2">
                  <span className={chip(2)}>{layerC.id}</span>
                  <span className="pt-0.5 text-right font-mono text-[9px] uppercase leading-tight tracking-[0.12em] text-[#9aa49b]">
                    {layerC.role}
                  </span>
                </span>
                <span className="mt-2.5 block font-sans text-[14px] font-medium tracking-tight text-text">{layerC.name}</span>
                <span className="mt-2.5 grid grid-cols-2 gap-1.5">
                  {layerC.nodes.map((node, index) => (
                    <span key={node} className="flex items-start gap-1.5 border border-white/10 bg-[#252e25] px-1.5 py-1">
                      <span aria-hidden="true" className="mt-px font-mono text-[7px] leading-none text-accent-400/80">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[12px] leading-snug text-[#dfe5df]">{node}</span>
                    </span>
                  ))}
                </span>
              </button>

              <PlatformFlow active={displayIndex === 2 || displayIndex === 3} />

              <button
                {...selectProps(3)}
                aria-label={`${layerD.name}. ${layerD.role}`}
                className={`flex w-full flex-col rounded-control border p-3 text-left transition duration-300 ${innerTone(3)}`}
              >
                <span className="flex items-start justify-between gap-2">
                  <span className={chip(3)}>{layerD.id}</span>
                  <span className="pt-0.5 text-right font-mono text-[9px] uppercase leading-tight tracking-[0.12em] text-[#9aa49b]">
                    {layerD.role}
                  </span>
                </span>
                <span className="mt-2.5 block font-sans text-[14px] font-medium tracking-tight text-text">{layerD.name}</span>
                <span className="mt-2.5 grid grid-cols-3 gap-1.5">
                  {layerD.nodes.map((node, index) => (
                    <span
                      key={node}
                      className="flex flex-col items-center justify-center gap-1 border border-white/10 bg-[#252e25] px-1 py-1.5 text-center"
                    >
                      <span aria-hidden="true" className="font-mono text-[7px] leading-none text-accent-400/70">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-mono text-[11px] uppercase leading-none tracking-[0.02em] text-[#dfe5df]">{node}</span>
                    </span>
                  ))}
                </span>
              </button>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-white/10 px-1 pt-2.5">
              <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#9aa49b]">{t.humanLed}</span>
              <span className="flex items-center gap-1.5 text-right font-mono text-[9px] uppercase leading-tight tracking-[0.06em] text-signal-warning">
                <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-signal-warning" />
                {t.staffing}
              </span>
            </div>
          </div>

          <ArchFlow active={displayIndex === 3 || displayIndex === 4} />

          <button
            {...selectProps(4)}
            aria-label={`${layerE.name}. ${layerE.role}`}
            className={`flex w-full flex-col rounded-control border p-3.5 text-left transition duration-300 md:p-4 xl:self-center ${zoneTone(4)}`}
          >
            <span className="flex items-start justify-between gap-2">
              <span className={chip(4)}>{layerE.id}</span>
              <span className="pt-0.5 text-right font-mono text-[9px] uppercase leading-tight tracking-[0.12em] text-[#9aa49b]">
                {layerE.role}
              </span>
            </span>
            <span className="mt-3 block font-sans text-[15px] font-medium tracking-tight text-text">{layerE.name}</span>
            <span className="mt-3 grid gap-1.5">
              {layerE.nodes.map((node) => (
                <span
                  key={node}
                  className="flex items-start gap-2 border border-white/10 bg-[#252e25] px-2 py-1.5 text-[12px] leading-snug text-[#dfe5df]"
                >
                  <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 bg-white/45" />
                  {node}
                </span>
              ))}
            </span>
            <span className="mt-3 flex items-center gap-2 border-t border-white/10 pt-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#9aa49b]">
              <span aria-hidden="true" className="h-1 w-1 bg-accent-500/60" />
              {t.footers.E}
            </span>
          </button>
        </div>

        <div className="relative mt-4 flex flex-col gap-2 border-t border-white/10 pt-3.5 md:flex-row md:items-start md:justify-between md:gap-8">
          <p className="flex max-w-3xl items-start gap-2 text-xs leading-relaxed text-[#9aa49b]">
            <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 bg-accent-500" />
            {t.flow}
          </p>
          <p className="shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b] md:text-right">
            {t.noWriteBack}
          </p>
        </div>

        <div
          id="integration-layer-detail"
          aria-live="polite"
          className="relative mt-4 overflow-hidden rounded-control border border-white/10 bg-void-surface"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5 md:px-5">
            <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">
              <span className="flex h-5 w-5 items-center justify-center bg-accent-500 font-mono text-[9px] leading-none text-void">
                {displayLayer.id}
              </span>
              {t.layer} {displayIndex + 1} {t.of} 05 · <span className="text-accent-400">{displayLayer.role}</span>
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">{displayLayer.name}</p>
          </div>
          <div className="grid gap-5 p-4 md:grid-cols-[1.1fr_1fr_1fr] md:gap-0 md:p-0">
            <div className="md:p-5">
              <h3 className="font-sans text-lg font-light tracking-tight text-text">{displayLayer.name}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#d6ddd6]">{displayLayer.detail}</p>
            </div>
            <div className="hidden md:block md:border-l md:border-white/10 md:p-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">{t.contents}</p>
              <ul className="mt-3 grid gap-1.5 sm:grid-cols-2 md:grid-cols-1">
                {displayLayer.nodes.map((node) => (
                  <li key={node} className="flex items-start gap-2 text-xs leading-relaxed text-[#d6ddd6]">
                    <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 bg-accent-500/70" />
                    {node}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:border-l md:border-white/10 md:p-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">{t.boundaryNote}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#d6ddd6]">{guards[displayLayer.id]}</p>
            </div>
          </div>
        </div>

        <div className="relative mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#9aa49b]">
            {t.source}: <span className="text-[#d6ddd6]">{t.sourceValue}</span>
          </p>
          <span aria-hidden="true" className="hidden h-3 w-px bg-line sm:block" />
          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#9aa49b]">
            {t.decision}: <span className="text-[#d6ddd6]">{t.decisionValue}</span>
          </p>
          <span aria-hidden="true" className="hidden h-3 w-px bg-line sm:block" />
          <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-signal-warning">
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-signal-warning" />
            {t.staffing}
          </p>
        </div>

        <p className="relative mt-3 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-[#9aa49b]">{t.diagramNote}</p>
      </div>
    </div>
  )
}

function DataLedger({
  isIt,
  categories,
  scopeTitle,
  scopeBody,
  scopeNote,
  scopeLink,
}: {
  isIt: boolean
  categories: { title: string; kicker: string; items: string[] }[]
  scopeTitle: string
  scopeBody: string
  scopeNote: string
  scopeLink: string
}) {
  return (
    <div className="mt-16 grid gap-12 lg:grid-cols-[0.8fr_1.55fr] lg:gap-16">
      <div className="self-start lg:sticky lg:top-28">
        <div className="border-t border-line-light pt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-600">
            {isIt ? 'Principio di ambito' : 'Scope principle'}
          </p>
          <h3 className="mt-4 max-w-sm font-sans text-2xl font-light tracking-tight text-ink">{scopeTitle}</h3>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft/75">{scopeBody}</p>
          <p className="mt-5 max-w-sm border-l border-line-stronger pl-4 text-xs leading-relaxed text-ink-soft/65">{scopeNote}</p>
          <Link
            href={`/${isIt ? 'it' : 'en'}/security`}
            className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/70 underline decoration-line-stronger underline-offset-4 transition hover:text-ink"
          >
            {scopeLink}
            <ArrowRightIcon />
          </Link>
        </div>
      </div>

      <div className="border-t border-line-light">
        {categories.map((category, index) => (
          <div
            key={category.title}
            className="group grid grid-cols-[32px_1fr] gap-x-4 gap-y-4 border-b border-line-light py-7 transition-colors duration-300 hover:bg-paper/60 md:grid-cols-[40px_1.05fr_1.35fr] md:gap-x-8"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-600">
                {String.fromCharCode(65 + index)}
              </span>
              <span aria-hidden="true" className="mt-3 block h-px w-4 bg-line-stronger transition-all duration-300 group-hover:w-7" />
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-line-light text-ink-soft/70">
                <DataCategoryIcon index={index} />
              </span>
              <div>
                <h3 className="font-sans text-base font-medium tracking-tight text-ink">{category.title}</h3>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft/50">{category.kicker}</p>
              </div>
            </div>
            <ul className="col-span-2 grid gap-2 sm:grid-cols-2 md:col-span-1 md:grid-cols-1">
              {category.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft/75">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-accent-500/60" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

function DataJourney({
  isIt,
  stages,
  labels,
}: {
  isIt: boolean
  stages: JourneyStage[]
  labels: { stage: string; of: string; previous: string; next: string; conceptual: string }
}) {
  const [active, setActive] = useState(0)
  const baseId = useId()
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const stage = stages[active]

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next = active
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (active + 1) % stages.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (active - 1 + stages.length) % stages.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = stages.length - 1
    else return
    event.preventDefault()
    setActive(next)
    requestAnimationFrame(() => tabRefs.current[next]?.focus())
  }

  const tabId = (index: number) => `${baseId}-stage-${index}`
  const panelId = `${baseId}-stage-panel`

  return (
    <div className="mt-14">
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute left-[26px] right-[calc(12.5%_-_26px)] top-[26px] hidden h-px bg-line lg:block"
        />
        <div
          aria-hidden="true"
          className="mm-progress absolute left-[26px] top-[26px] hidden h-px bg-accent-500 lg:block"
          style={{ width: `${(active / stages.length) * 100}%` }}
        />
        <div
          role="tablist"
          aria-label={isIt ? 'Fasi del percorso dati' : 'Data journey stages'}
          onKeyDown={handleKeyDown}
          className="relative grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8 lg:gap-0"
        >
          {stages.map((item, index) => {
            const selected = index === active
            return (
              <button
                key={item.n}
                ref={(node) => {
                  tabRefs.current[index] = node
                }}
                type="button"
                role="tab"
                id={tabId(index)}
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                className={`group flex flex-col items-start gap-3 border bg-void-surface p-3 text-left transition duration-base lg:border-0 lg:bg-transparent lg:pr-4 ${
                  selected ? 'border-accent-500/40' : 'border-line hover:border-line-strong'
                }`}
              >
                <span
                  className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full border font-mono text-[10px] transition duration-base ${
                    selected
                      ? 'border-accent-500 bg-accent-500 text-void'
                      : 'border-line-strong bg-void text-text-faint group-hover:text-text-muted'
                  }`}
                >
                  {item.n}
                </span>
                <span className={`text-xs leading-snug transition ${selected ? 'text-text' : 'text-text-faint group-hover:text-text-muted'}`}>
                  {item.short}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(active)}
        tabIndex={0}
        className="mt-8 rounded-card border border-line bg-void-surface p-6 md:mt-10 md:p-10"
      >
        <div className="grid gap-8 md:grid-cols-[0.75fr_1.5fr] md:gap-12">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
              {labels.stage} {stage.n} {labels.of} {String(stages.length).padStart(2, '0')}
            </p>
            <p aria-hidden="true" className="mt-5 font-sans text-[64px] font-light leading-none tracking-tight text-accent-400/75 md:text-[80px]">
              {stage.n}
            </p>
          </div>
          <div>
            <h3 className="font-sans text-2xl font-light tracking-tight text-text md:text-3xl">{stage.title}</h3>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-muted">{stage.body}</p>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-text-faint">{labels.conceptual}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActive((value) => (value - 1 + stages.length) % stages.length)}
                  aria-label={labels.previous}
                  className="flex h-9 w-9 items-center justify-center rounded-control border border-line text-text-muted transition hover:border-line-strong hover:text-text"
                >
                  <ArrowLeftIcon />
                </button>
                <button
                  type="button"
                  onClick={() => setActive((value) => (value + 1) % stages.length)}
                  aria-label={labels.next}
                  className="flex h-9 w-9 items-center justify-center rounded-control border border-line text-text-muted transition hover:border-line-strong hover:text-text"
                >
                  <ArrowRightIcon />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ApproachMatrix({
  approaches,
  headers,
}: {
  approaches: { title: string; body: string; tag: string }[]
  headers: { approach: string; involves: string; basis: string }
}) {
  return (
    <div className="mt-14 border-t border-line-light">
      <div className="hidden grid-cols-[0.9fr_1.45fr_0.55fr] gap-8 border-b border-line-light py-3 md:grid">
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft/50">{headers.approach}</p>
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft/50">{headers.involves}</p>
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft/50">{headers.basis}</p>
      </div>
      {approaches.map((approach, index) => (
        <div
          key={approach.title}
          className="group grid gap-3 border-b border-line-light py-6 transition-colors duration-300 hover:bg-paper-soft/70 md:grid-cols-[0.9fr_1.45fr_0.55fr] md:items-start md:gap-8"
        >
          <div className="flex items-start gap-4">
            <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-600">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="font-sans text-base font-medium tracking-tight text-ink">{approach.title}</h3>
          </div>
          <p className="text-sm leading-relaxed text-ink-soft/75 md:pl-0">{approach.body}</p>
          <span className="w-fit border border-line-light px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-soft/55">
            {approach.tag}
          </span>
        </div>
      ))}
    </div>
  )
}

function DecisionFlow({
  isIt,
  steps,
  provides,
  retains,
  providesTitle,
  retainsTitle,
  note,
}: {
  isIt: boolean
  steps: { n: string; title: string; body: string }[]
  provides: string[]
  retains: string[]
  providesTitle: string
  retainsTitle: string
  note: string
}) {
  return (
    <div className="mt-14">
      <div className="relative">
        <div aria-hidden="true" className="absolute bottom-0 left-[15px] top-0 w-px bg-line md:hidden" />
        <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:items-stretch md:gap-0">
          {steps.map((step, index) => (
            <Fragment key={step.n}>
              <div className="relative pl-10 pt-1 md:border md:border-line md:bg-void-surface md:p-5 md:pl-5 md:pt-5">
                <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-void font-mono text-[10px] text-accent-400 md:static md:mb-5 md:h-8 md:w-8">
                  {step.n}
                </span>
                <h3 className="font-sans text-base font-medium tracking-tight text-text">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{step.body}</p>
              </div>
              {index < steps.length - 1 ? (
                <div className="hidden items-center justify-center px-2 text-text-faint/50 md:flex" aria-hidden="true">
                  <ArrowRightIcon />
                </div>
              ) : null}
            </Fragment>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-2">
        <div className="bg-void-surface p-6 md:p-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-400">{providesTitle}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {provides.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-text-muted">
                <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-accent-500/80" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-void p-6 md:p-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{retainsTitle}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {retains.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-text-muted">
                <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-signal-stable/80" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-6 max-w-4xl border-l border-signal-warning/40 pl-4 text-sm leading-relaxed text-text-faint">
        {note}
      </p>

      <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.14em] text-text-faint">
        {isIt
          ? 'Fonte di riferimento: sistemi ospedalieri · Decisione: ospedale'
          : 'Source of record: hospital systems · Decision: hospital'}
      </p>
    </div>
  )
}

function FaqItem({ q, a, index, defaultOpen = false }: { q: string; a: string; index: number; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const baseId = useId()
  const buttonId = `${baseId}-button`
  const panelId = `${baseId}-panel`

  return (
    <div className="border-b border-line-light">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="group flex w-full items-start gap-4 py-5 text-left"
        >
          <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-600">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className={`flex-1 font-sans text-base font-medium tracking-tight transition ${open ? 'text-ink' : 'text-ink-soft group-hover:text-ink'}`}>
            {q}
          </span>
          <span
            aria-hidden="true"
            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-line-light text-ink-soft/60 transition-transform duration-300 ${open ? 'rotate-45 border-ink/20 text-ink' : ''}`}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
        <p className="pb-6 pl-8 pr-10 text-sm leading-relaxed text-ink-soft/75">{a}</p>
      </div>
    </div>
  )
}

export default function IntegrationsPage() {
  const { locale } = useLanguage()
  const isIt = locale === 'it'

  const c = isIt
    ? {
        hero: {
          eyebrow: 'Integrazioni e architettura dati',
          title: 'Collega i dati della forza lavoro. Preserva i sistemi su cui gli ospedali già fanno affidamento.',
          lead: 'MindMedix è progettato per operare accanto ai sistemi HR, di rostering e di gestione della forza lavoro già presenti in ospedale. È progettato per portare informazioni concordate sulla capacità della forza lavoro e sulla domanda operativa in un livello di decision intelligence che supporta previsione, pianificazione operativa e coordinamento con supervisione umana.',
          primary: 'Discuti una partnership fondatrice',
          secondary: 'Esplora l’architettura',
          note: 'Supervisione umana · Sistemi esistenti preservati · Ambito dati concordato',
        },
        architecture: {
          eyebrow: 'Architettura del sistema',
          title: 'Una vista a cinque livelli di come si inserisce MindMedix.',
          lead: 'I sistemi ospedalieri restano la fonte di riferimento. Un perimetro di integrazione concordato definisce quali dati possono essere scambiati, il livello dati li rende utilizzabili e il livello di intelligence supporta decisioni operative con supervisione umana.',
          layers: [
            {
              id: 'A',
              name: 'Sistemi ospedalieri',
              role: 'Fonte di riferimento',
              nodes: ['HR e gestione della forza lavoro', 'Rostering e pianificazione turni', 'Presenze e assenze', 'Domanda operativa di reparto'],
              detail: 'I sistemi ospedalieri esistenti restano la fonte di riferimento. MindMedix non sostituisce HR, rostering, presenze o sistemi operativi.',
            },
            {
              id: 'B',
              name: 'Perimetro di integrazione',
              role: 'Scambio dati concordato',
              nodes: ['Dati sorgente approvati', 'Ambito e mappatura', 'Validazione', 'Accesso e governance'],
              detail: 'Il perimetro definisce quali dati approvati possono essere scambiati, con quale granularità e in base a quali condizioni di accesso e governance. Viene concordato prima del lavoro tecnico.',
            },
            {
              id: 'C',
              name: 'Livello dati MindMedix',
              role: 'Dati strutturati',
              nodes: ['Acquisizione', 'Validazione della qualità', 'Standardizzazione', 'Modello operativo della forza lavoro'],
              detail: 'I dati approvati vengono strutturati in un modello operativo della forza lavoro, con controlli di qualità e completezza prima di alimentare il livello di intelligence.',
            },
            {
              id: 'D',
              name: 'Decision intelligence',
              role: 'Supporto decisionale',
              nodes: ['Prevedi', 'Spiega', 'Simula', 'Decidi', 'Coordina', 'Impara'],
              detail: 'Il livello di intelligence supporta previsione, spiegazione, confronto di scenari e coordinamento con supervisione umana. Il Coordinamento del personale è in sviluppo.',
            },
            {
              id: 'E',
              name: 'Operazioni ospedaliere',
              role: 'Autorità mantenuta',
              nodes: ['Utenti autorizzati', 'Revisione umana', 'Approvazione ospedaliera', 'Flussi operativi esistenti'],
              detail: 'Gli utenti ospedalieri autorizzati esaminano gli insight nei flussi di lavoro esistenti. L’ospedale mantiene l’autorità decisionale e di approvazione.',
            },
          ] satisfies ArchitectureLayer[],
        },
        data: {
          eyebrow: 'Dati della forza lavoro',
          title: 'Un ambito dati mirato, concordato con ogni ospedale.',
          lead: 'La direzione iniziale del prodotto si concentra su informazioni aggregate sulla capacità della forza lavoro e sulla domanda operativa. Non è progettata attorno a dati clinici a livello di paziente.',
          categories: [
            {
              title: 'Capacità della forza lavoro',
              kicker: 'Capacità aggregata',
              items: [
                'Capacità aggregata per livello organizzativo concordato',
                'Indicatori di disponibilità del personale',
                'Requisiti di ruolo e competenza a un livello di aggregazione adeguato',
              ],
            },
            {
              title: 'Rostering e turni',
              kicker: 'Copertura e pattern',
              items: ['Pattern dei turni', 'Copertura pianificata del personale', 'Mix di ruoli e competenze', 'Vincoli di pianificazione e copertura'],
            },
            {
              title: 'Domanda operativa',
              kicker: 'Pressione di reparto',
              items: ['Indicatori di domanda per reparto o dipartimento', 'Fabbisogni previsti di personale', 'Segnali di capacità e pressione sul servizio'],
            },
            {
              title: 'Indicatori aggregati',
              kicker: 'Tendenze della forza lavoro',
              items: ['Indicatori aggregati di assenza', 'Tendenze aggregate degli straordinari', 'Indicatori di utilizzo di agenzie, ove autorizzati'],
            },
            {
              title: 'Requisiti e vincoli operativi',
              kicker: 'Regole operative',
              items: [
                'Copertura richiesta del personale',
                'Requisiti minimi di personale, ove forniti',
                'Vincoli di qualifica e competenza',
                'Regole operative specifiche dell’ospedale',
              ],
            },
          ],
          scopeTitle: 'L’ambito viene definito prima della valutazione.',
          scopeBody:
            'Campi esatti, granularità, livelli di aggregazione, identificabilità, finalità e salvaguardie vengono concordati con ciascun ospedale. Non tutti gli ospedali devono fornire tutte le categorie.',
          scopeNote:
            'Le informazioni aggregate non sono automaticamente anonime. Identificabilità e requisiti di trattamento vengono valutati nel contesto.',
          scopeLink: 'Leggi sicurezza e privacy',
        },
        journey: {
          eyebrow: 'Percorso dei dati',
          title: 'Dalla fonte ospedaliera alla revisione con supervisione umana.',
          lead: 'Un percorso strutturato rende utilizzabili le informazioni sulla forza lavoro senza modificare i sistemi che le detengono. Le fasi descrivono il processo concettuale; le modalità operative dipendono dall’ambiente ospedaliero e dall’ambito concordato.',
          stages: [
            {
              n: '01',
              short: 'Identificazione delle fonti',
              title: 'Identificazione delle fonti',
              body: 'Identificare i sistemi ospedalieri e le fonti operative che contengono informazioni rilevanti sulla forza lavoro.',
            },
            {
              n: '02',
              short: 'Accordo sull’ambito dati',
              title: 'Accordo sull’ambito dati',
              body: 'Concordare campi, finalità, aggregazione, responsabilità e governance prima di definire il lavoro tecnico.',
            },
            {
              n: '03',
              short: 'Scambio e acquisizione',
              title: 'Scambio e acquisizione',
              body: 'Definire un canale autorizzato e tecnicamente validato per portare i dati approvati in MindMedix.',
            },
            {
              n: '04',
              short: 'Validazione e standardizzazione',
              title: 'Validazione e standardizzazione',
              body: 'Valutare completezza, coerenza, definizioni, mappatura e qualità prima dell’uso.',
            },
            {
              n: '05',
              short: 'Modello operativo',
              title: 'Modello operativo della forza lavoro',
              body: 'Organizzare le informazioni approvate in una struttura coerente per analizzare capacità e domanda operativa.',
            },
            {
              n: '06',
              short: 'Decision intelligence',
              title: 'Decision intelligence',
              body: 'Rendere le informazioni validate disponibili a previsione, spiegazione e analisi di scenario.',
            },
            {
              n: '07',
              short: 'Revisione umana',
              title: 'Revisione con supervisione umana',
              body: 'Supportare gli utenti ospedalieri autorizzati nella revisione degli insight all’interno dei processi esistenti.',
            },
            {
              n: '08',
              short: 'Apprendimento',
              title: 'Apprendimento e misurazione',
              body: 'Ove concordato, confrontare gli esiti con i piani e migliorare l’approccio di supporto decisionale.',
            },
          ] satisfies JourneyStage[],
          labels: { stage: 'Fase', of: 'di', previous: 'Fase precedente', next: 'Fase successiva', conceptual: 'Processo concettuale' },
        },
        approaches: {
          eyebrow: 'Integrazione tecnica',
          title: 'Approcci valutati con il team IT, non dati per scontati.',
          lead: 'L’approccio di integrazione più adatto dipende dai sistemi, dalle interfacce, dai requisiti di sicurezza e dalla governance dell’ospedale. Ogni opzione viene valutata durante la discovery tecnica.',
          noteTitle: 'La compatibilità viene stabilita individualmente.',
          noteBody:
            'La compatibilità con specifici sistemi, la disponibilità delle interfacce e la fattibilità dell’integrazione vengono valutate con il team IT di ciascun ospedale. Nessuna integrazione viene data per scontata finché non è stata validata tecnicamente e approvata.',
          headers: { approach: 'Approccio', involves: 'Cosa comporta', basis: 'Base di valutazione' },
          items: [
            {
              title: 'Infrastruttura di integrazione ospedaliera esistente',
              body: 'Utilizzare i meccanismi già approvati e supportati dall’ospedale, se adatti all’ambito dati concordato.',
              tag: 'Discovery con il team IT',
            },
            {
              title: 'Scambio dati strutturato',
              body: 'Formati o modalità di scambio strutturati, concordati e validati per completezza, coerenza e governance.',
              tag: 'Definito per ambito dati',
            },
            {
              title: 'Interfacce basate su API',
              body: 'Ove esista un’interfaccia approvata e supportata, tecnicamente validabile.',
              tag: 'Valutate se disponibili',
            },
            {
              title: 'Trasferimenti sicuri approvati',
              body: 'Modalità di trasferimento concordate con i team IT e sicurezza dell’ospedale per le informazioni autorizzate.',
              tag: 'Concordati con la sicurezza',
            },
            {
              title: 'Altri meccanismi approvati dall’ospedale',
              body: 'Qualsiasi altro metodo esistente già approvato e supportato dall’ospedale.',
              tag: 'Caso per caso',
            },
          ],
        },
        decision: {
          eyebrow: 'Perimetro decisionale operativo',
          title: 'Supporto decisionale per gli ospedali. L’autorità resta all’ospedale.',
          lead: 'MindMedix è progettato per informare le decisioni operative, non per prenderle. I sistemi esistenti restano la fonte di riferimento e i team ospedalieri autorizzati mantengono l’autorità di approvazione.',
          steps: [
            { n: '01', title: 'Sistemi ospedalieri', body: 'HR, rostering, presenze e sistemi operativi restano la fonte di riferimento.' },
            { n: '02', title: 'Intelligence MindMedix', body: 'Previsioni, spiegazioni e confronti di scenario vengono generati dai dati concordati.' },
            { n: '03', title: 'Revisione autorizzata', body: 'Gli utenti ospedalieri esaminano gli insight nei flussi operativi esistenti.' },
            { n: '04', title: 'Decisioni ospedaliere', body: 'Le decisioni su personale, turni e coordinamento restano all’ospedale.' },
          ],
          providesTitle: 'MindMedix offre',
          provides: [
            'Segnali di capacità e domanda',
            'Previsione e confronto di scenari',
            'Spiegazione dei fattori operativi rilevanti',
            'Supporto al coordinamento strutturato',
          ],
          retainsTitle: 'L’ospedale mantiene',
          retains: [
            'La proprietà dei sistemi sorgente',
            'L’autorità di approvazione del personale',
            'Le modifiche e approvazioni dei turni',
            'Le decisioni di coinvolgimento delle agenzie',
          ],
          note: 'Il Coordinamento del personale è in sviluppo. Modifiche automatiche dei turni e assegnazioni automatiche del personale non fanno parte dell’attuale ambito del prodotto.',
        },
        governance: {
          eyebrow: 'Sicurezza, privacy e governance',
          title: 'Controlli chiari, valutati con l’ospedale.',
          lead: 'La governance dei dati fa parte del design dell’integrazione. Salvaguardie, modalità di trattamento e requisiti applicabili vengono valutati e concordati con ciascun ospedale.',
          controls: [
            'Limitazione delle finalità',
            'Minimizzazione dei dati',
            'Ambito dati concordato',
            'Aggregazione e identificabilità',
            'Accesso autorizzato',
            'Proprietà e responsabilità',
            'Modalità di conservazione',
            'Salvaguardie di trattamento',
            'Valutazione della sicurezza tecnica',
            'Revisione IT e DPO',
          ],
          teamsTitle: 'Valutati con i tuoi team',
          teams: [
            {
              title: 'IT e sicurezza ospedaliera',
              body: 'Disponibilità delle interfacce, controlli di accesso, requisiti di sicurezza tecnica e fattibilità dell’integrazione.',
            },
            {
              title: 'Protezione dei dati',
              body: 'Finalità, ambito dati, aggregazione e identificabilità, conservazione e modalità di trattamento.',
            },
            {
              title: 'Responsabilità operativa',
              body: 'Diritti decisionali, adozione dei flussi, responsabilità di revisione e misure di successo.',
            },
          ],
          note: 'Le informazioni aggregate non sono automaticamente anonime. Identificabilità e requisiti di trattamento vengono valutati nel contesto specifico e riflessi negli accordi pertinenti.',
          link: 'Vedi Sicurezza e Privacy',
        },
        readiness: {
          eyebrow: 'Readiness di integrazione',
          title: 'Un percorso di discovery concreto, senza promesse di fattibilità.',
          lead: 'L’idoneità tecnica e di governance viene stabilita prima che le parti si impegnino nel lavoro di integrazione. La discovery può essere calibrata sulle priorità e sulla readiness dei dati dell’ospedale.',
          steps: [
            { n: '01', title: 'Discovery tecnica', body: 'Comprendere sistemi HR, rostering, forza lavoro e operativi, incluse interfacce e vincoli.' },
            { n: '02', title: 'Readiness dei dati', body: 'Esaminare disponibilità, definizioni, aggregazione, qualità e completezza dei dati.' },
            { n: '03', title: 'Ambito dati e governance', body: 'Concordare finalità, ruoli, responsabilità, salvaguardie e requisiti di valutazione.' },
            { n: '04', title: 'Valutazione dell’architettura', body: 'Determinare quale approccio di scambio è adatto e tecnicamente fattibile.' },
            { n: '05', title: 'Pianificazione della valutazione', body: 'Definire ambito, responsabilità, misure di successo e modalità di revisione operativa.' },
          ],
          outputsTitle: 'Output tipici della discovery',
          outputs: [
            'Panoramica di sistemi e interfacce',
            'Vista della readiness dei dati',
            'Ambito di governance e trattamento',
            'Opzioni di integrazione',
            'Piano di valutazione',
          ],
          note: 'Il risultato è una base chiara per decidere se e come procedere.',
        },
        faq: {
          eyebrow: 'Domande frequenti su integrazioni e dati',
          title: 'Chiarezza tecnica e istituzionale prima della valutazione.',
          intro:
            'Domande che i team IT, operativi e di protezione dei dati pongono nelle prime discussioni. Le risposte descrivono la direzione del prodotto e il processo di valutazione.',
          questionsLabel: '14 domande',
          beforeTitle: 'Prima della valutazione',
          before: [
            'Ambito dati concordato con l’ospedale',
            'Revisione IT e protezione dati coinvolta',
            'Nessuna integrazione o tempistica promessa',
          ],
          contact: 'Contatta il team',
          items: [
            {
              q: 'MindMedix sostituisce il nostro sistema HR o di rostering?',
              a: 'No. MindMedix è progettato come livello di intelligence accanto ai sistemi esistenti. I sistemi ospedalieri restano la fonte di riferimento e non vengono sostituiti.',
            },
            {
              q: 'Con quali sistemi ospedalieri può operare MindMedix?',
              a: 'Le categorie rilevanti includono sistemi HR e di gestione della forza lavoro, rostering e pianificazione turni, presenze e assenze, oltre a fonti di domanda operativa. La compatibilità effettiva dipende dalle interfacce disponibili, dai requisiti di sicurezza e dall’ambito concordato, e viene valutata durante la discovery con il team IT.',
            },
            {
              q: 'Di quali dati ha bisogno MindMedix?',
              a: 'La direzione iniziale si concentra su capacità aggregata della forza lavoro e segnali di domanda operativa, ad esempio disponibilità del personale, copertura pianificata, pattern dei turni e indicatori di pressione operativa. Campi esatti e granularità vengono concordati prima della valutazione.',
            },
            {
              q: 'Dobbiamo fornire informazioni identificabili sui dipendenti?',
              a: 'Non per impostazione predefinita. L’ambito viene definito a partire dalle finalità e dalla granularità necessaria. Ove possibile, si privilegiano informazioni aggregate; identificabilità e requisiti di trattamento vengono valutati con l’ospedale.',
            },
            {
              q: 'MindMedix richiede dati clinici a livello di paziente?',
              a: 'No. I dati clinici a livello di paziente non sono un requisito iniziale del prodotto. L’attenzione è rivolta a informazioni sulla forza lavoro e sulla domanda operativa.',
            },
            {
              q: 'Come vengono valutati aggregazione e identificabilità?',
              a: 'Vengono valutati nel contesto del progetto con i team IT, sicurezza e protezione dati dell’ospedale, considerando finalità, granularità, rischio di re-identificazione e salvaguardie. L’aggregazione non è automaticamente anonimizzazione.',
            },
            {
              q: 'MindMedix supporta integrazioni in tempo reale?',
              a: 'La sincronizzazione in tempo reale non è attualmente presentata come capacità disponibile. Modalità e frequenza dello scambio dati vengono valutate durante la discovery tecnica e concordate con l’ospedale.',
            },
            {
              q: 'Sono già disponibili connettori predefiniti?',
              a: 'Non vengono presentati connettori predefiniti o integrazioni specifiche con fornitori come capacità disponibili. L’approccio di integrazione viene valutato con il team IT dell’ospedale.',
            },
            {
              q: 'MindMedix può scrivere modifiche nel nostro sistema di rostering?',
              a: 'Non come capacità attuale. Qualsiasi scrittura richiederebbe un ambito esplicito, validazione tecnica e governance approvata. MindMedix non modifica automaticamente i turni e l’ospedale mantiene l’autorità decisionale.',
            },
            {
              q: 'Chi è proprietario dei dati ospedalieri originali?',
              a: 'L’ospedale resta titolare o proprietario dei propri dati sorgente, secondo quanto applicabile. Ruoli, responsabilità e modalità di trattamento vengono definiti negli accordi pertinenti.',
            },
            {
              q: 'Come vengono concordati accesso e responsabilità sul trattamento?',
              a: 'Attraverso la revisione di ambito, finalità, ruoli, accessi, conservazione, trasferimento, sicurezza e requisiti contrattuali con i team competenti dell’ospedale.',
            },
            {
              q: 'Cosa succede se i nostri dati sono incompleti o incoerenti?',
              a: 'Qualità, completezza e coerenza vengono valutate durante discovery e validazione. L’ambito della valutazione può essere adattato alla readiness dei dati, e i limiti vengono discussi prima di trarre conclusioni.',
            },
            {
              q: 'Quanto tempo richiede l’integrazione?',
              a: 'Non viene promessa una tempistica fissa. I tempi dipendono dai sistemi, dalle interfacce, dalla qualità dei dati, dai requisiti di sicurezza e governance e dall’ambito concordato. La pianificazione avviene durante la discovery.',
            },
            {
              q: 'Una valutazione può iniziare con un ambito dati limitato?',
              a: 'Sì. Un ambito ristretto e ben definito può essere utile per validare fattibilità tecnica, governance e aderenza operativa. L’ampliamento avviene solo se concordato e supportato dai risultati.',
            },
          ] satisfies Faq[],
        },
        final: {
          label: 'Programma di partnership con gli ospedali fondatori',
          title: 'Costruisci un livello di intelligence della forza lavoro attorno ai sistemi che già utilizzi.',
          body: 'Discuti i sistemi di forza lavoro esistenti del tuo ospedale, i dati operativi disponibili e i requisiti di integrazione. Lavoreremo con il tuo team per valutare un ambito dati adeguato, un approccio di governance e un possibile percorso di valutazione.',
          cta: 'Discuti una partnership fondatrice',
          note: 'Valutazione guidata dall’ospedale · Ambito dati concordato · Sistemi esistenti preservati',
          asideLabel: 'Primo confronto',
          aside: [
            'Sistemi di forza lavoro attuali',
            'Dati operativi disponibili',
            'Requisiti di integrazione e sicurezza',
            'Ambito di valutazione e governance',
          ],
          status: 'Coordinamento del personale · In sviluppo',
        },
      }
    : {
        hero: {
          eyebrow: 'Integrations & Data Architecture',
          title: 'Connect workforce data. Preserve the systems hospitals already rely on.',
          lead: 'MindMedix is designed to work alongside existing hospital HR, rostering, and workforce management systems. It is designed to bring agreed workforce capacity and operational demand information into a decision-intelligence layer that supports forecasting, operational planning, and human-led coordination.',
          primary: 'Discuss a Founding Partnership',
          secondary: 'Explore the architecture',
          note: 'Human oversight · Existing systems preserved · Agreed data scope',
        },
        architecture: {
          eyebrow: 'System architecture',
          title: 'A five-layer view of where MindMedix fits.',
          lead: 'Hospital systems remain the source of record. An agreed integration boundary defines what data can move, the data layer makes it usable, and the intelligence layer supports human-led operational decisions.',
          layers: [
            {
              id: 'A',
              name: 'Hospital systems',
              role: 'Source of record',
              nodes: ['HR and workforce management', 'Rostering and scheduling', 'Attendance and absence', 'Ward and operational demand'],
              detail: 'Existing hospital systems remain the source of record. MindMedix does not replace HR, rostering, attendance, or operational systems.',
            },
            {
              id: 'B',
              name: 'Integration boundary',
              role: 'Agreed data exchange',
              nodes: ['Approved source data', 'Data scope and mapping', 'Validation', 'Access and governance'],
              detail: 'The boundary defines which approved data can move, at what granularity, and under which access and governance conditions. It is agreed before technical work begins.',
            },
            {
              id: 'C',
              name: 'MindMedix data layer',
              role: 'Structured workforce data',
              nodes: ['Ingestion', 'Quality validation', 'Standardisation', 'Workforce operations model'],
              detail: 'Approved data is structured into a workforce operations model, with quality and completeness checks before it supports decision intelligence.',
            },
            {
              id: 'D',
              name: 'Decision intelligence',
              role: 'Human-led decision support',
              nodes: ['Forecast', 'Explain', 'Simulate', 'Decide', 'Coordinate', 'Learn'],
              detail: 'The intelligence layer supports forecasting, explanation, scenario comparison, and human-led coordination. Staffing Coordination is in development.',
            },
            {
              id: 'E',
              name: 'Hospital operations',
              role: 'Authority retained',
              nodes: ['Authorised users', 'Human review', 'Hospital approval', 'Existing operational workflows'],
              detail: 'Authorised hospital users review insights within existing workflows. The hospital retains decision and approval authority.',
            },
          ] satisfies ArchitectureLayer[],
        },
        data: {
          eyebrow: 'Workforce data',
          title: 'A focused data scope, agreed with each hospital.',
          lead: 'The initial product direction centres on aggregated workforce capacity and operational demand information. It is not designed around patient-level clinical data.',
          categories: [
            {
              title: 'Workforce capacity',
              kicker: 'Aggregate capacity',
              items: [
                'Aggregated capacity by agreed organisational level',
                'Staffing availability indicators',
                'Role and skill requirements at appropriate aggregation',
              ],
            },
            {
              title: 'Rostering and shifts',
              kicker: 'Coverage and patterns',
              items: ['Shift patterns', 'Planned staffing coverage', 'Role and skill mix', 'Scheduling and coverage constraints'],
            },
            {
              title: 'Operational demand',
              kicker: 'Ward and service pressure',
              items: ['Ward or department demand indicators', 'Expected workforce requirements', 'Capacity and service-pressure signals'],
            },
            {
              title: 'Aggregate workforce indicators',
              kicker: 'Workforce trends',
              items: ['Aggregate absence indicators', 'Aggregate overtime trends', 'Agency usage indicators, where authorised'],
            },
            {
              title: 'Staffing requirements and constraints',
              kicker: 'Operating rules',
              items: [
                'Required workforce coverage',
                'Minimum staffing requirements, where provided',
                'Qualification and skill constraints',
                'Hospital-specific operating rules',
              ],
            },
          ],
          scopeTitle: 'Scope is defined before evaluation.',
          scopeBody:
            'Exact fields, granularity, aggregation levels, identifiability, purposes, and safeguards are agreed with each hospital. Not every hospital needs to provide every category.',
          scopeNote:
            'Aggregated information is not automatically anonymous. Identifiability and processing requirements are assessed in context.',
          scopeLink: 'Read about security and privacy',
        },
        journey: {
          eyebrow: 'Data journey',
          title: 'From hospital source to human-led review.',
          lead: 'A structured path helps make workforce information usable without changing the systems that own it. The stages describe the conceptual process; detailed arrangements depend on the hospital environment and agreed scope.',
          stages: [
            {
              n: '01',
              short: 'Source identification',
              title: 'Source identification',
              body: 'Identify the hospital systems and operational sources that hold relevant workforce information.',
            },
            {
              n: '02',
              short: 'Data scope agreement',
              title: 'Data scope agreement',
              body: 'Agree required fields, purposes, aggregation, responsibilities, and governance before defining technical work.',
            },
            {
              n: '03',
              short: 'Exchange and ingestion',
              title: 'Data exchange and ingestion',
              body: 'Establish an authorised, technically validated way for approved data to reach MindMedix.',
            },
            {
              n: '04',
              short: 'Validation and standardisation',
              title: 'Data validation and standardisation',
              body: 'Assess completeness, consistency, definitions, mapping, and quality before use.',
            },
            {
              n: '05',
              short: 'Workforce operations model',
              title: 'Workforce operations model',
              body: 'Organise approved information into a consistent structure for workforce capacity and operational demand analysis.',
            },
            {
              n: '06',
              short: 'Decision intelligence',
              title: 'Decision intelligence',
              body: 'Make validated information available to forecasting, explanation, and scenario analysis.',
            },
            {
              n: '07',
              short: 'Human-led review',
              title: 'Human-led operational review',
              body: 'Support authorised hospital users in reviewing insights within existing operational processes.',
            },
            {
              n: '08',
              short: 'Learning and measurement',
              title: 'Learning and measurement',
              body: 'Where agreed, compare outcomes with plans and improve the decision-support approach.',
            },
          ] satisfies JourneyStage[],
          labels: { stage: 'Stage', of: 'of', previous: 'Previous stage', next: 'Next stage', conceptual: 'Conceptual process' },
        },
        approaches: {
          eyebrow: 'Technical integration',
          title: 'Approaches assessed with hospital IT, not assumed in advance.',
          lead: 'The right integration approach depends on the hospital’s systems, interfaces, security requirements, and governance. Each option below is assessed during technical discovery.',
          noteTitle: 'Compatibility is established individually.',
          noteBody:
            'Specific system compatibility, interface availability, and integration feasibility are assessed with each hospital’s IT team. No integration is assumed until it has been technically validated and approved.',
          headers: { approach: 'Approach', involves: 'What it involves', basis: 'Assessment basis' },
          items: [
            {
              title: 'Existing hospital integration infrastructure',
              body: 'Use mechanisms the hospital already approves and supports, where suitable for the agreed data scope.',
              tag: 'Hospital IT discovery',
            },
            {
              title: 'Structured data exchange',
              body: 'Agreed structured formats or exchange arrangements, validated for completeness, consistency, and governance.',
              tag: 'Defined per data scope',
            },
            {
              title: 'API-based interfaces',
              body: 'Where an approved, supported interface exists and can be technically validated.',
              tag: 'Assessed where available',
            },
            {
              title: 'Approved secure transfer arrangements',
              body: 'Transfer methods agreed with hospital IT and security teams for authorised information.',
              tag: 'Agreed with security teams',
            },
            {
              title: 'Other hospital-approved mechanisms',
              body: 'Any other existing method the hospital already approves and supports.',
              tag: 'Case by case',
            },
          ],
        },
        decision: {
          eyebrow: 'Operational decision boundary',
          title: 'Decision support for hospitals. Authority stays with hospitals.',
          lead: 'MindMedix is designed to inform operational decisions, not to make them. Existing systems remain the source of record, and authorised hospital teams retain approval authority.',
          steps: [
            { n: '01', title: 'Hospital systems', body: 'HR, rostering, attendance, and operational systems remain the source of record.' },
            { n: '02', title: 'MindMedix intelligence', body: 'Forecasts, explanations, and scenario comparisons are generated from agreed data.' },
            { n: '03', title: 'Authorised review', body: 'Hospital users review insights within their existing operational workflows.' },
            { n: '04', title: 'Hospital decisions', body: 'Staffing, roster, and coordination decisions remain with the hospital.' },
          ],
          providesTitle: 'MindMedix provides',
          provides: [
            'Workforce capacity and demand signals',
            'Forecasting and scenario comparison',
            'Explanation of relevant operational drivers',
            'Structured coordination support',
          ],
          retainsTitle: 'The hospital retains',
          retains: [
            'Ownership of source systems',
            'Staffing approval authority',
            'Roster changes and approvals',
            'Agency engagement decisions',
          ],
          note: 'Staffing Coordination is in development. Automated roster changes and automatic staffing assignments are not part of the current product scope.',
        },
        governance: {
          eyebrow: 'Security, privacy, and governance',
          title: 'Clear controls, assessed with the hospital.',
          lead: 'Data governance is part of the integration design. Applicable safeguards, processing arrangements, and requirements are assessed and agreed with each hospital.',
          controls: [
            'Purpose limitation',
            'Data minimisation',
            'Agreed data scope',
            'Aggregation and identifiability',
            'Authorised access',
            'Ownership and responsibilities',
            'Retention arrangements',
            'Processing safeguards',
            'Technical security assessment',
            'Hospital IT and DPO review',
          ],
          teamsTitle: 'Assessed with your teams',
          teams: [
            {
              title: 'Hospital IT and security',
              body: 'Interface availability, access controls, technical security requirements, and integration feasibility.',
            },
            {
              title: 'Data protection',
              body: 'Purposes, data scope, aggregation and identifiability, retention, and processing arrangements.',
            },
            {
              title: 'Operational ownership',
              body: 'Decision rights, workflow adoption, review responsibilities, and success measures.',
            },
          ],
          note: 'Aggregated information is not automatically anonymous. Identifiability and processing requirements are assessed in the specific context and reflected in the relevant agreements.',
          link: 'View Security & Privacy',
        },
        readiness: {
          eyebrow: 'Integration readiness',
          title: 'A practical discovery path, without feasibility promises.',
          lead: 'Technical and governance fit are established before either side commits to integration work. Discovery can be scoped to the hospital’s priorities and data readiness.',
          steps: [
            { n: '01', title: 'Technical discovery', body: 'Understand current HR, rostering, workforce, and operational systems, including interfaces and constraints.' },
            { n: '02', title: 'Data readiness', body: 'Review data availability, definitions, aggregation, quality, and completeness.' },
            { n: '03', title: 'Data and governance scope', body: 'Agree purposes, roles, responsibilities, safeguards, and evaluation requirements.' },
            { n: '04', title: 'Architecture assessment', body: 'Determine which exchange approach is appropriate and technically feasible.' },
            { n: '05', title: 'Evaluation planning', body: 'Define scope, responsibilities, success measures, and operational review arrangements.' },
          ],
          outputsTitle: 'Typical discovery outputs',
          outputs: [
            'System and interface landscape',
            'Data readiness view',
            'Governance and processing scope',
            'Integration options',
            'Evaluation plan',
          ],
          note: 'The output is a clear basis for deciding whether, and how, to proceed.',
        },
        faq: {
          eyebrow: 'Integration and data FAQs',
          title: 'Technical and institutional clarity before evaluation.',
          intro:
            'Questions hospital IT, operations, and data protection teams ask during early discussions. The answers describe the product direction and the evaluation process.',
          questionsLabel: '14 questions',
          beforeTitle: 'Before evaluation',
          before: [
            'Data scope agreed with the hospital',
            'IT and data protection review involved',
            'No integration or timeline promised',
          ],
          contact: 'Contact the team',
          items: [
            {
              q: 'Does MindMedix replace our existing HR or rostering system?',
              a: 'No. MindMedix is designed as an intelligence layer alongside existing systems. Hospital systems remain the source of record and are not replaced.',
            },
            {
              q: 'Which hospital systems can MindMedix work alongside?',
              a: 'Relevant categories include HR and workforce management, rostering and scheduling, attendance and absence, and operational demand sources. Actual compatibility depends on available interfaces, security requirements, and the agreed scope, and is assessed during discovery with hospital IT.',
            },
            {
              q: 'What data does MindMedix need?',
              a: 'The initial direction focuses on aggregated workforce capacity and operational demand signals, such as staffing availability, planned coverage, shift patterns, and operational pressure indicators. Exact fields and granularity are agreed before evaluation.',
            },
            {
              q: 'Do we need to provide identifiable employee information?',
              a: 'Not by default. Scope is defined from the purpose and the granularity required. Where possible, aggregated information is preferred; identifiability and processing requirements are assessed with the hospital.',
            },
            {
              q: 'Does MindMedix require patient-level clinical data?',
              a: 'No. Patient-level clinical data is not an initial product requirement. The focus is on workforce and operational demand information.',
            },
            {
              q: 'How is data aggregation and identifiability assessed?',
              a: 'It is assessed in the project context with hospital IT, security, and data protection teams, considering purpose, granularity, re-identification risk, and safeguards. Aggregation is not automatically anonymisation.',
            },
            {
              q: 'Does MindMedix support real-time integrations?',
              a: 'Real-time synchronisation is not currently presented as an available capability. Exchange mode and frequency are assessed during technical discovery and agreed with the hospital.',
            },
            {
              q: 'Are prebuilt connectors already available?',
              a: 'Prebuilt connectors or vendor-specific integrations are not presented as available capabilities. The integration approach is assessed with the hospital’s IT team.',
            },
            {
              q: 'Can MindMedix write changes back into our rostering system?',
              a: 'Not as a current capability. Any write-back would require explicit scope, technical validation, and approved governance. MindMedix does not automatically modify rosters, and the hospital retains decision authority.',
            },
            {
              q: 'Who owns the original hospital data?',
              a: 'The hospital remains the owner or controller of its source data as applicable. Roles, responsibilities, and processing arrangements are defined in the relevant agreements.',
            },
            {
              q: 'How are data access and processing responsibilities agreed?',
              a: 'Through review of scope, purposes, roles, access, retention, transfer, security, and contractual requirements with the relevant hospital teams.',
            },
            {
              q: 'What happens if our data is incomplete or inconsistent?',
              a: 'Data quality, completeness, and consistency are assessed during discovery and validation. Evaluation scope may be adapted to data readiness, and limitations are discussed before conclusions are drawn.',
            },
            {
              q: 'How long does integration take?',
              a: 'No fixed timeline is promised. Timing depends on systems, interfaces, data quality, security and governance requirements, and the agreed scope. Planning takes place during discovery.',
            },
            {
              q: 'Can an evaluation start with a limited data scope?',
              a: 'Yes. A narrow, well-defined scope can help validate technical feasibility, governance, and operational fit. Expansion happens only if agreed and supported by the results.',
            },
          ] satisfies Faq[],
        },
        final: {
          label: 'Founding Hospital Design Partner Programme',
          title: 'Build a workforce intelligence layer around the systems you already use.',
          body: 'Discuss your hospital’s existing workforce systems, available operational data, and integration requirements. We will work with your team to assess a suitable data scope, governance approach, and potential evaluation pathway.',
          cta: 'Discuss a Founding Partnership',
          note: 'Hospital-led evaluation · Agreed data scope · Existing systems preserved',
          asideLabel: 'First conversation',
          aside: [
            'Current workforce systems',
            'Available operational data',
            'Integration and security requirements',
            'Evaluation scope and governance',
          ],
          status: 'Staffing Coordination · In development',
        },
      }

  const localePrefix = `/${locale}`

  return (
    <>
      <style>{pageStyles}</style>
      <Nav />

      <main id="main-content" tabIndex={-1}>
        <section
          className="relative flex min-h-[88vh] items-center overflow-hidden bg-void pb-16 pt-32 md:pb-24 md:pt-40"
          aria-labelledby="integrations-hero-title"
        >
          <Image
            src="/images/integrations/hospital-workforce-collaboration.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[62%_45%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(10,11,10,0.96) 0%, rgba(10,11,10,0.9) 38%, rgba(10,11,10,0.64) 68%, rgba(10,11,10,0.38) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 md:hidden"
            style={{ background: 'rgba(10,11,10,0.66)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-void/80 to-transparent"
          />
          <Container className="relative">
            <Reveal className="max-w-3xl">
              <Eyebrow className="text-signal-critical">{c.hero.eyebrow}</Eyebrow>
              <h1 id="integrations-hero-title" className="mt-6 font-sans text-display-lg text-balance text-text">
                {c.hero.title}
              </h1>
              <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-text-muted">{c.hero.lead}</p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <ButtonLink href={`${localePrefix}/contact?interest=partnership`} size="lg">
                  {c.hero.primary}
                </ButtonLink>
                <ButtonLink href="#architecture" size="lg" variant="outline">
                  {c.hero.secondary}
                </ButtonLink>
              </div>
              <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{c.hero.note}</p>
            </Reveal>
          </Container>
        </section>

        <section
          id="architecture"
          className="scroll-mt-24 bg-paper py-24 md:py-32"
          aria-labelledby="integrations-architecture-title"
        >
          <Container>
            <SectionHeader
              id="integrations-architecture-title"
              eyebrow={c.architecture.eyebrow}
              title={c.architecture.title}
              lead={c.architecture.lead}
              tone="light"
            />
            <div className="mt-14">
              <Reveal>
                <ArchitectureExplorer isIt={isIt} layers={c.architecture.layers} />
              </Reveal>
            </div>
          </Container>
        </section>

        <section className="bg-paper-soft py-24 md:py-32" aria-labelledby="integrations-data-title">
          <Container>
            <SectionHeader
              id="integrations-data-title"
              eyebrow={c.data.eyebrow}
              title={c.data.title}
              lead={c.data.lead}
              tone="light"
            />
            <DataLedger
              isIt={isIt}
              categories={c.data.categories}
              scopeTitle={c.data.scopeTitle}
              scopeBody={c.data.scopeBody}
              scopeNote={c.data.scopeNote}
              scopeLink={c.data.scopeLink}
            />
          </Container>
        </section>

        <section className="bg-void py-24 md:py-32" aria-labelledby="integrations-journey-title">
          <Container>
            <SectionHeader
              id="integrations-journey-title"
              eyebrow={c.journey.eyebrow}
              title={c.journey.title}
              lead={c.journey.lead}
            />
            <Reveal>
              <DataJourney isIt={isIt} stages={c.journey.stages} labels={c.journey.labels} />
            </Reveal>
          </Container>
        </section>

        <section className="bg-paper py-24 md:py-32" aria-labelledby="integrations-approaches-title">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
              <SectionHeader
                id="integrations-approaches-title"
                eyebrow={c.approaches.eyebrow}
                title={c.approaches.title}
                lead={c.approaches.lead}
                tone="light"
              />
              <Reveal delay={100}>
                <div className="border-l-2 border-accent-500 pl-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-600">{c.approaches.noteTitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{c.approaches.noteBody}</p>
                </div>
              </Reveal>
            </div>
            <ApproachMatrix approaches={c.approaches.items} headers={c.approaches.headers} />
          </Container>
        </section>

        <section className="bg-void py-24 md:py-32" aria-labelledby="integrations-decision-title">
          <Container>
            <SectionHeader
              id="integrations-decision-title"
              eyebrow={c.decision.eyebrow}
              title={c.decision.title}
              lead={c.decision.lead}
            />
            <DecisionFlow
              isIt={isIt}
              steps={c.decision.steps}
              provides={c.decision.provides}
              retains={c.decision.retains}
              providesTitle={c.decision.providesTitle}
              retainsTitle={c.decision.retainsTitle}
              note={c.decision.note}
            />
          </Container>
        </section>

        <section className="bg-paper-warm py-24 md:py-32" aria-labelledby="integrations-governance-title">
          <Container>
            <SectionHeader
              id="integrations-governance-title"
              eyebrow={c.governance.eyebrow}
              title={c.governance.title}
              lead={c.governance.lead}
              tone="light"
            />
            <div className="mt-14 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
              <div className="border-t border-line-light">
                {c.governance.controls.map((control, index) => (
                  <div
                    key={control}
                    className="group flex items-center gap-5 border-b border-line-light py-4 transition-colors duration-300 hover:bg-paper/50"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent-600">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-base leading-relaxed text-ink-soft">{control}</span>
                    <span aria-hidden="true" className="ml-auto h-px w-6 bg-line-stronger transition-all duration-300 group-hover:w-10" />
                  </div>
                ))}
              </div>
              <div>
                <div className="rounded-card border border-line-light bg-paper p-6 md:p-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/55">{c.governance.teamsTitle}</p>
                  <div className="mt-5 divide-y divide-line-light">
                    {c.governance.teams.map((team) => (
                      <div key={team.title} className="py-4 first:pt-0 last:pb-0">
                        <h3 className="font-sans text-sm font-medium tracking-tight text-ink">{team.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-soft/70">{team.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-6 border-l border-line-stronger pl-4 text-xs leading-relaxed text-ink-soft/65">{c.governance.note}</p>
                <Link
                  href={`${localePrefix}/security`}
                  className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/70 underline decoration-line-stronger underline-offset-4 transition hover:text-ink"
                >
                  {c.governance.link}
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-void py-24 md:py-32" aria-labelledby="integrations-readiness-title">
          <Container>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <SectionHeader
                  id="integrations-readiness-title"
                  eyebrow={c.readiness.eyebrow}
                  title={c.readiness.title}
                  lead={c.readiness.lead}
                />
                <div className="mt-9 rounded-card border border-line bg-void-surface p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{c.readiness.outputsTitle}</p>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {c.readiness.outputs.map((output) => (
                      <li key={output} className="flex items-start gap-2.5 text-xs leading-relaxed text-text-muted">
                        <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 bg-accent-500/70" />
                        {output}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-text-faint">{c.readiness.note}</p>
                </div>
              </div>
              <ol className="relative">
                <div aria-hidden="true" className="absolute bottom-5 left-5 top-5 w-px bg-line" />
                {c.readiness.steps.map((step) => (
                  <li key={step.n} className="relative grid grid-cols-[40px_1fr] gap-5 pb-8 last:pb-0">
                    <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-void font-mono text-[10px] text-accent-400">
                      {step.n}
                    </span>
                    <div className="pt-1">
                      <h3 className="font-sans text-base font-medium tracking-tight text-text">{step.title}</h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-text-muted">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </section>

        <section className="bg-paper py-24 md:py-32" aria-labelledby="integrations-faq-title">
          <Container>
            <SectionHeader
              id="integrations-faq-title"
              eyebrow={c.faq.eyebrow}
              title={c.faq.title}
              lead={c.faq.intro}
              tone="light"
            />
            <div className="mt-14 grid gap-12 lg:grid-cols-[0.62fr_1.38fr] lg:gap-16">
              <div className="self-start lg:sticky lg:top-28">
                <div className="border-t border-line-light pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-600">{c.faq.questionsLabel}</p>
                  <h3 className="mt-4 font-sans text-xl font-medium tracking-tight text-ink">{c.faq.beforeTitle}</h3>
                  <ul className="mt-5 space-y-3">
                    {c.faq.before.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft/75">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-signal-stable/80" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`${localePrefix}/contact`}
                    className="mt-7 inline-flex items-center gap-2 rounded-pill border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-paper transition duration-fast ease-out hover:bg-ink/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3"
                  >
                    {c.faq.contact}
                    <ArrowRightIcon />
                  </Link>
                </div>
              </div>
              <div className="border-t border-line-light">
                {c.faq.items.map((item, index) => (
                  <FaqItem
                    key={item.q}
                    q={item.q}
                    a={item.a}
                    index={index}
                    defaultOpen={index === 0}
                  />
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section className="relative overflow-hidden bg-void py-24 md:py-32" aria-labelledby="integrations-final-title">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
              maskImage: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.8) 35%, rgba(0,0,0,0.8))',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.8) 35%, rgba(0,0,0,0.8))',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 50% 55% at 22% 65%, rgba(45,140,255,0.12), transparent 70%)',
            }}
          />
          <Container className="relative">
            <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
              <Reveal>
                <Eyebrow className="text-signal-critical">{c.final.label}</Eyebrow>
                <h2 id="integrations-final-title" className="mt-6 max-w-3xl font-sans text-display-md text-balance text-text">
                  {c.final.title}
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-muted md:text-lg">{c.final.body}</p>
                <div className="mt-10">
                  <ButtonLink href={`${localePrefix}/contact?interest=partnership`} size="lg">
                    {c.final.cta}
                  </ButtonLink>
                </div>
                <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{c.final.note}</p>
              </Reveal>
              <Reveal delay={120}>
                <div className="rounded-card border border-line bg-void-surface p-6 md:p-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{c.final.asideLabel}</p>
                  <ol className="mt-5 divide-y divide-line">
                    {c.final.aside.map((item, index) => (
                      <li key={item} className="flex items-start gap-4 py-3.5 first:pt-0 last:pb-0">
                        <span className="font-mono text-[10px] text-accent-400/80">{String(index + 1).padStart(2, '0')}</span>
                        <span className="text-sm leading-relaxed text-text-muted">{item}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                    <span aria-hidden="true" className="mm-status-dot h-1.5 w-1.5 rounded-full bg-signal-warning" />
                    <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-text-faint">{c.final.status}</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  )
}
