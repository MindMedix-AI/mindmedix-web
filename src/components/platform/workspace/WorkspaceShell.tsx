'use client'

import { useRef, type KeyboardEvent, type ReactNode } from 'react'
import type { Locale } from '@/content/platform/demo-data'

export function WorkspaceShell({
  views,
  active,
  onViewChange,
  notice,
  illustrativeLabel,
  maturityLabel,
  locale,
  children,
}: {
  views: { id: string; name: string; maturity: string }[]
  active: number
  onViewChange: (index: number) => void
  notice: string
  illustrativeLabel: string
  maturityLabel: string
  locale: Locale
  children: ReactNode
}) {
  const refs = useRef<Array<HTMLButtonElement | null>>([])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next = active
    if (event.key === 'ArrowRight') next = (active + 1) % views.length
    else if (event.key === 'ArrowLeft') next = (active - 1 + views.length) % views.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = views.length - 1
    else return
    event.preventDefault()
    onViewChange(next)
    requestAnimationFrame(() => refs.current[next]?.focus())
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#121712] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.55)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 md:px-6">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#dfe5df]">MindMedix · Workforce Intelligence</span>
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b] sm:inline">/{views[active].id}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-pill border border-white/15 bg-void px-3 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#9aa49b]">
            {illustrativeLabel}
          </span>
          <span className="rounded-pill border border-accent-500/40 bg-accent-500/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-accent-400">
            {maturityLabel}: {views[active].maturity}
          </span>
        </div>
      </div>

      <div
        role="tablist"
        aria-label={locale === 'it' ? 'Viste workspace' : 'Workspace views'}
        onKeyDown={handleKeyDown}
        className="flex gap-1 overflow-x-auto border-b border-white/10 px-2 py-2 md:px-4"
      >
        {views.map((view, i) => (
          <button
            key={view.id}
            ref={(node) => { refs.current[i] = node }}
            type="button"
            role="tab"
            id={`workspace-tab-${view.id}`}
            aria-selected={active === i}
            aria-controls="workspace-panel"
            tabIndex={active === i ? 0 : -1}
            onClick={() => onViewChange(i)}
            className={`shrink-0 rounded-control px-4 py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 ${
              active === i ? 'bg-accent-500 text-void' : 'text-[#9aa49b] hover:text-[#dfe5df]'
            }`}
          >
            {view.name}
          </button>
        ))}
      </div>

      <div id="workspace-panel" role="tabpanel" aria-labelledby={`workspace-tab-${views[active].id}`} className="p-4 md:p-6">
        {children}
      </div>

      <p className="border-t border-white/10 px-4 py-3 text-center font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-[#9aa49b] md:px-6">
        {notice}
      </p>
    </div>
  )
}

export function ViewLayout({ main, inspector }: { main: ReactNode; inspector: ReactNode }) {
  return (
    <div className="mm-view-grid grid gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
      <style dangerouslySetInnerHTML={{ __html: `
        .mm-view-grid * { animation: mm-view-in 0.5s cubic-bezier(0.16,1,0.3,1) both; }
        .mm-view-grid *:last-child { animation-delay: 90ms; }
        @keyframes mm-view-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .mm-view-grid * { animation: none; } }
      ` }} />
      <div className="min-w-0 space-y-4">{main}</div>
      <div className="min-w-0">{inspector}</div>
    </div>
  )
}

export function Panel({
  title,
  meta,
  children,
}: {
  title: string
  meta?: string
  children: ReactNode
}) {
  return (
    <div className="rounded-card border border-white/10 bg-void p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <h3 className="font-sans text-sm font-medium text-[#dfe5df]">{title}</h3>
        {meta ? <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#9aa49b]">{meta}</span> : null}
      </div>
      <div className="mt-4">{children}</div>
    </div>
  )
}
