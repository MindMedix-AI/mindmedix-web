'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

export default function AgencyCollaboration() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.agencies

  const labels = locale === 'it'
    ? {
        hospital: 'Ospedale',
        hospitalSub: 'segnale di domanda',
        agencies: 'Agenzie approvate',
        agenciesSub: 'roster verificato',
        capacity: 'Capacità disponibile',
        capacitySub: 'turni liberi',
        approval: 'Approvazione umana',
        approvalSub: 'il direttore decide',
        output: 'Turno coperto',
        outputSub: 'confermato',
        flowLabel: 'Flusso di coordinamento',
      }
    : {
        hospital: 'Hospital',
        hospitalSub: 'demand signal',
        agencies: 'Approved agencies',
        agenciesSub: 'verified roster',
        capacity: 'Available capacity',
        capacitySub: 'open shifts',
        approval: 'Human approval',
        approvalSub: 'director decides',
        output: 'Staffed shift',
        outputSub: 'confirmed',
        flowLabel: 'Coordination flow',
      }

  const trustPoints = locale === 'it'
    ? [
        { title: 'Solo agenzie approvate', note: 'Nessuna agenzia esterna senza verifica preliminare' },
        { title: 'Approvazione sempre umana', note: 'Nessuna assegnazione automatica senza conferma del direttore' },
        { title: 'Tracciabilità operativa', note: 'Richieste, approvazioni e conferme dovrebbero essere documentate e verificabili' },
      ]
    : [
        { title: 'Approved agencies only', note: 'No external agency without prior verification' },
        { title: 'Human approval always', note: 'No assignment without director confirmation' },
        { title: 'Operational traceability', note: 'Requests, approvals, and confirmations should be documented and verifiable' },
      ]

  return (
    <section className="bg-paper py-24 md:py-32" aria-labelledby="agencies-title">
      <Container>
        <SectionHeader eyebrow={c.label} title={c.title} lead={c.copy} tone="light" />

        {/* Operating model */}
        <Reveal>
          <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {(locale === 'it' ? [
              { title: 'Partner approvati', body: 'Solo agenzie approvate dall’ospedale possono partecipare ai flussi di coordinamento.' },
              { title: 'Responsabilità ospedale', body: 'L’ospedale definisce il fabbisogno, approva le opzioni e mantiene l’autorità decisionale.' },
              { title: 'Responsabilità agenzia', body: 'Il partner approvato conferma disponibilità e informazioni operative secondo il processo concordato.' },
              { title: 'Approvazione umana', body: 'Nessuna assegnazione dovrebbe essere finalizzata senza revisione e approvazione umana.' },
              { title: 'Responsabilità e tracciabilità', body: 'Richieste, approvazioni e conferme dovrebbero essere registrate per audit operativo.' },
              { title: 'Stato attuale vs roadmap', body: 'Il supporto al flusso di coordinamento è in sviluppo; integrazioni live e conferme automatizzate restano elementi di roadmap salvo verifica.' },
            ] : [
              { title: 'Approved partners', body: 'Only hospital-approved agencies can participate in coordination workflows.' },
              { title: 'Hospital responsibilities', body: 'The hospital defines demand, approves options, and retains decision authority.' },
              { title: 'Agency responsibilities', body: 'The approved partner confirms availability and operational information through the agreed process.' },
              { title: 'Human approval', body: 'No assignment should be finalised without human review and approval.' },
              { title: 'Accountability and traceability', body: 'Requests, approvals, and confirmations should be recorded for operational audit.' },
              { title: 'Current functionality vs roadmap', body: 'Coordination workflow support is in development; live integrations and automated confirmations remain roadmap items unless verified.' },
            ]).map((item) => (
              <div key={item.title} className="rounded-card border border-line-light bg-paper-warm p-6">
                <h3 className="font-sans text-base font-medium tracking-tight text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{item.body}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Workflow diagram */}
        <Reveal delay={80}>
          <div className="mt-8 rounded-card border border-line-light bg-paper-warm p-6 md:p-10">
            <div className="mb-6 flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-soft/60">{labels.flowLabel}</p>
              <span className="rounded-pill border border-line-light bg-paper px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/60">
                {locale === 'it' ? 'Illustrativo' : 'Illustrative'}
              </span>
            </div>
            <svg viewBox="0 0 880 240" className="h-auto w-full" role="img" aria-label={locale === 'it' ? 'Flusso di collaborazione con agenzie' : 'Agency collaboration workflow'}>
              <defs>
                <linearGradient id="agencyLine" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(45,140,255,0.2)" />
                  <stop offset="50%" stopColor="rgba(47,158,110,0.4)" />
                  <stop offset="100%" stopColor="rgba(232,163,61,0.4)" />
                </linearGradient>
              </defs>

              {/* hospital node */}
              <g>
                <rect x="20" y="80" width="160" height="80" rx="10" fill="rgba(45,140,255,0.08)" stroke="rgba(45,140,255,0.4)" strokeWidth="1.2" />
                <circle cx="50" cy="108" r="12" fill="rgba(45,140,255,0.15)" stroke="rgba(45,140,255,0.4)" strokeWidth="1" />
                <path d="M44 108h12M50 102v12" stroke="#2d8cff" strokeWidth="1.5" strokeLinecap="round" />
                <text x="110" y="104" textAnchor="middle" fill="#141614" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">{labels.hospital}</text>
                <text x="110" y="122" textAnchor="middle" fill="rgba(47,47,47,0.6)" fontSize="9" fontFamily="IBM Plex Mono, monospace">{labels.hospitalSub}</text>
                <text x="110" y="148" textAnchor="middle" fill="rgba(47,47,47,0.4)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
                  {locale === 'it' ? 'domanda di personale' : 'staffing demand'}
                </text>
              </g>

              {/* connector: hospital → agencies */}
              <g stroke="url(#agencyLine)" strokeWidth="1.5" strokeDasharray="5 4" fill="none">
                <path d="M180 100 C 220 100, 230 55, 270 55" />
                <path d="M180 130 C 220 130, 230 175, 270 175" />
              </g>
              {/* arrowheads */}
              <g fill="rgba(47,158,110,0.6)">
                <path d="M266 51 L 274 55 L 266 59 z" />
                <path d="M266 171 L 274 175 L 266 179 z" />
              </g>

              {/* agency node 1: approved agencies */}
              <g>
                <rect x="274" y="28" width="160" height="54" rx="8" fill="rgba(47,158,110,0.08)" stroke="rgba(47,158,110,0.4)" strokeWidth="1.2" />
                <circle cx="300" cy="46" r="10" fill="rgba(47,158,110,0.15)" stroke="rgba(47,158,110,0.4)" strokeWidth="1" />
                <path d="M295 46l3 3 6-6" stroke="#2f9e6e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <text x="364" y="46" textAnchor="middle" fill="#141614" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">{labels.agencies}</text>
                <text x="364" y="64" textAnchor="middle" fill="rgba(47,47,47,0.6)" fontSize="9" fontFamily="IBM Plex Mono, monospace">{labels.agenciesSub}</text>
              </g>

              {/* agency node 2: available capacity */}
              <g>
                <rect x="274" y="148" width="160" height="54" rx="8" fill="rgba(47,158,110,0.08)" stroke="rgba(47,158,110,0.4)" strokeWidth="1.2" />
                <circle cx="300" cy="166" r="10" fill="rgba(47,158,110,0.15)" stroke="rgba(47,158,110,0.4)" strokeWidth="1" />
                <path d="M296 166h8M300 162v8" stroke="#2f9e6e" strokeWidth="1.5" strokeLinecap="round" />
                <text x="364" y="166" textAnchor="middle" fill="#141614" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">{labels.capacity}</text>
                <text x="364" y="184" textAnchor="middle" fill="rgba(47,47,47,0.6)" fontSize="9" fontFamily="IBM Plex Mono, monospace">{labels.capacitySub}</text>
              </g>

              {/* connector: agencies → approval */}
              <g stroke="rgba(232,163,61,0.5)" strokeWidth="1.5" strokeDasharray="5 4" fill="none">
                <path d="M434 55 C 470 55, 480 100, 520 100" />
                <path d="M434 175 C 470 175, 480 130, 520 130" />
              </g>
              <g fill="rgba(232,163,61,0.6)">
                <path d="M516 96 L 524 100 L 516 104 z" />
                <path d="M516 126 L 524 130 L 516 134 z" />
              </g>

              {/* approval node */}
              <g>
                <rect x="524" y="78" width="170" height="74" rx="10" fill="rgba(232,163,61,0.08)" stroke="rgba(232,163,61,0.45)" strokeWidth="1.2" />
                <circle cx="558" cy="104" r="12" fill="rgba(232,163,61,0.15)" stroke="rgba(232,163,61,0.4)" strokeWidth="1" />
                <path d="M552 104h12M558 98v12" stroke="#e8a33d" strokeWidth="1.5" strokeLinecap="round" />
                <text x="624" y="100" textAnchor="middle" fill="#141614" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">{labels.approval}</text>
                <text x="624" y="118" textAnchor="middle" fill="rgba(47,47,47,0.6)" fontSize="9" fontFamily="IBM Plex Mono, monospace">{labels.approvalSub}</text>
                <text x="624" y="140" textAnchor="middle" fill="rgba(47,47,47,0.4)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
                  {locale === 'it' ? 'nessuna assegnazione automatica' : 'no auto-assignment'}
                </text>
              </g>

              {/* connector: approval → output */}
              <g stroke="rgba(47,158,110,0.5)" strokeWidth="1.5" strokeDasharray="5 4" fill="none">
                <path d="M694 115 L 730 115" />
              </g>
              <g fill="rgba(47,158,110,0.6)">
                <path d="M726 111 L 734 115 L 726 119 z" />
              </g>

              {/* output node */}
              <g>
                <rect x="734" y="88" width="126" height="54" rx="10" fill="rgba(47,158,110,0.1)" stroke="rgba(47,158,110,0.45)" strokeWidth="1.2" />
                <circle cx="760" cy="106" r="10" fill="rgba(47,158,110,0.15)" stroke="rgba(47,158,110,0.4)" strokeWidth="1" />
                <path d="M755 106l3 3 6-6" stroke="#2f9e6e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <text x="807" y="104" textAnchor="middle" fill="#141614" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">{labels.output}</text>
                <text x="807" y="122" textAnchor="middle" fill="rgba(47,47,47,0.6)" fontSize="9" fontFamily="IBM Plex Mono, monospace">{labels.outputSub}</text>
              </g>
            </svg>
          </div>
        </Reveal>

        {/* Trust points */}
        <Reveal delay={120}>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {trustPoints.map((tp, i) => (
              <div key={tp.title} className="rounded-card border border-line-light bg-paper-warm p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-signal-stable/10">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2f9e6e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <h3 className="font-sans text-base font-medium tracking-tight text-ink">{tp.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/70">{tp.note}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Roadmap cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {c.planned.map((p, i) => (
            <Reveal key={p.name} delay={i * 80}>
              <div className="rounded-card border border-line-light bg-paper-warm p-8">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-sans text-xl font-light tracking-tight text-ink">{p.name}</h3>
                  <span className="shrink-0 rounded-pill border border-signal-warning/40 bg-signal-warning/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-signal-warning">
                    {locale === 'it' ? 'Roadmap' : 'Roadmap'}
                  </span>
                </div>
                <p className="mt-4 text-base leading-relaxed text-ink-soft/80">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-10 max-w-3xl text-base leading-relaxed text-ink-soft/70">{c.note}</p>
        </Reveal>
      </Container>
    </section>
  )
}
