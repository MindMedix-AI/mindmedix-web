'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { homeEn } from '@/content/en/home'
import { homeIt } from '@/content/it/home'

// Editorial visual compositions — one per use case. Larger, more detailed than before.
const USECASE_VISUALS = [
  // 0 — Emergency department: triage flow with urgency lanes
  () => (
    <svg viewBox="0 0 320 180" className="h-44 w-full" aria-hidden="true">
      <defs>
        <linearGradient id="edGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(229,72,77,0.08)" />
          <stop offset="100%" stopColor="rgba(229,72,77,0.02)" />
        </linearGradient>
      </defs>
      {/* department frame */}
      <rect x="12" y="12" width="296" height="156" rx="8" fill="url(#edGrad)" stroke="rgba(229,72,77,0.2)" strokeWidth="1" />
      {/* triage lanes */}
      {[
        { y: 28, label: 'RED', color: 'rgba(229,72,77,0.7)', w: 60 },
        { y: 62, label: 'AMBER', color: 'rgba(232,163,61,0.7)', w: 90 },
        { y: 96, label: 'GREEN', color: 'rgba(47,158,110,0.7)', w: 140 },
      ].map((lane) => (
        <g key={lane.label}>
          <rect x="24" y={lane.y} width={lane.w} height="22" rx="4" fill={lane.color} opacity="0.25" stroke={lane.color} strokeWidth="1" />
          <text x="28" y={lane.y + 15} fill={lane.color} fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="600">{lane.label}</text>
          {/* flow dots */}
          {[0,1,2].map((d) => (
            <circle key={d} cx={lane.w + 40 + d*24} cy={lane.y + 11} r="3" fill={lane.color} opacity="0.5" />
          ))}
          <path d={`M${lane.w + 30} ${lane.y + 11} L ${280} ${lane.y + 11}`} stroke={lane.color} strokeWidth="1" strokeDasharray="4 3" opacity="0.4" />
        </g>
      ))}
      {/* staff allocation markers */}
      <g>
        <rect x="24" y="134" width="80" height="22" rx="4" fill="rgba(45,140,255,0.12)" stroke="rgba(45,140,255,0.4)" strokeWidth="1" />
        <text x="64" y="149" textAnchor="middle" fill="#2d8cff" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="500">STAFF PLAN</text>
        <rect x="116" y="134" width="80" height="22" rx="4" fill="rgba(47,158,110,0.12)" stroke="rgba(47,158,110,0.4)" strokeWidth="1" />
        <text x="156" y="149" textAnchor="middle" fill="#2f9e6e" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="500">CAPACITY</text>
        <rect x="208" y="134" width="88" height="22" rx="4" fill="rgba(232,163,61,0.12)" stroke="rgba(232,163,61,0.4)" strokeWidth="1" />
        <text x="252" y="149" textAnchor="middle" fill="#e8a33d" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="500">ESCALATION</text>
      </g>
      <text x="160" y="172" textAnchor="middle" fill="rgba(154,160,154,0.6)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        ED · triage &amp; flow
      </text>
    </svg>
  ),
  // 1 — Inpatient wards: ward grid with occupancy heat
  () => (
    <svg viewBox="0 0 320 180" className="h-44 w-full" aria-hidden="true">
      <rect x="12" y="12" width="296" height="156" rx="8" fill="rgba(45,140,255,0.04)" stroke="rgba(45,140,255,0.15)" strokeWidth="1" />
      <g>
        {[0,1,2].map((r) =>
          [0,1,2,3,4,5].map((col) => {
            const idx = r*6 + col
            const heat = [0.2,0.35,0.5,0.7,0.85,0.45,0.6,0.3,0.75,0.55,0.4,0.65,0.25,0.5,0.8,0.35,0.6,0.45][idx] || 0.4
            const color = heat > 0.7 ? 'rgba(229,72,77,0.5)' : heat > 0.5 ? 'rgba(232,163,61,0.4)' : 'rgba(47,158,110,0.35)'
            return (
              <rect key={`${r}-${col}`} x={20 + col*48} y={24 + r*34} width="40" height="26" rx="3" fill={color} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
            )
          })
        )}
      </g>
      {/* legend */}
      <g>
        <rect x="24" y="138" width="12" height="8" rx="2" fill="rgba(47,158,110,0.35)" />
        <text x="40" y="145" fill="rgba(47,47,47,0.6)" fontSize="7" fontFamily="IBM Plex Mono, monospace">stable</text>
        <rect x="80" y="138" width="12" height="8" rx="2" fill="rgba(232,163,61,0.4)" />
        <text x="96" y="145" fill="rgba(47,47,47,0.6)" fontSize="7" fontFamily="IBM Plex Mono, monospace">at risk</text>
        <rect x="132" y="138" width="12" height="8" rx="2" fill="rgba(229,72,77,0.5)" />
        <text x="148" y="145" fill="rgba(47,47,47,0.6)" fontSize="7" fontFamily="IBM Plex Mono, monospace">crisis</text>
      </g>
      {/* capacity indicator */}
      <g>
        <rect x="200" y="24" width="96" height="108" rx="4" fill="rgba(0,0,0,0.03)" stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
        <text x="248" y="40" textAnchor="middle" fill="rgba(47,47,47,0.5)" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="500">CAPACITY</text>
        {[0,1,2,3].map((i) => {
          const w = 60 - i * 8
          return <rect key={i} x={216} y={50 + i*18} width={w} height="10" rx="2" fill="rgba(45,140,255,0.25)" stroke="rgba(45,140,255,0.4)" strokeWidth="0.5" />
        })}
        <text x="248" y="124" textAnchor="middle" fill="#2d8cff" fontSize="9" fontFamily="IBM Plex Mono, monospace" fontWeight="600">HIGH</text>
      </g>
      <text x="160" y="172" textAnchor="middle" fill="rgba(154,160,154,0.6)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        wards · occupancy heat
      </text>
    </svg>
  ),
  // 2 — Surgical programmes: theatre schedule with resource allocation
  () => (
    <svg viewBox="0 0 320 180" className="h-44 w-full" aria-hidden="true">
      <rect x="12" y="12" width="296" height="156" rx="8" fill="rgba(47,158,110,0.03)" stroke="rgba(47,158,110,0.15)" strokeWidth="1" />
      {/* theatre rows */}
      {[0,1,2,3].map((i) => (
        <g key={i}>
          <text x="20" y={30 + i*30} fill="rgba(47,47,47,0.5)" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="500">TH{i+1}</text>
          <line x1="48" y1={26 + i*30} x2="300" y2={26 + i*30} stroke="rgba(0,0,0,0.06)" strokeWidth="1" />
        </g>
      ))}
      {/* scheduled blocks */}
      <g>
        <rect x="50" y="20" width="70" height="18" rx="3" fill="rgba(47,158,110,0.35)" stroke="rgba(47,158,110,0.6)" strokeWidth="1" />
        <text x="85" y="33" textAnchor="middle" fill="#2f9e6e" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="500">SURG A</text>
        <rect x="126" y="20" width="50" height="18" rx="3" fill="rgba(232,163,61,0.3)" stroke="rgba(232,163,61,0.5)" strokeWidth="1" />
        <text x="151" y="33" textAnchor="middle" fill="#e8a33d" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="500">PREP</text>
        <rect x="182" y="20" width="60" height="18" rx="3" fill="rgba(45,140,255,0.25)" stroke="rgba(45,140,255,0.45)" strokeWidth="1" />
        <text x="212" y="33" textAnchor="middle" fill="#2d8cff" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="500">SURG B</text>

        <rect x="50" y="50" width="90" height="18" rx="3" fill="rgba(47,158,110,0.35)" stroke="rgba(47,158,110,0.6)" strokeWidth="1" />
        <text x="95" y="63" textAnchor="middle" fill="#2f9e6e" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="500">SURG C</text>
        <rect x="146" y="50" width="40" height="18" rx="3" fill="rgba(229,72,77,0.25)" stroke="rgba(229,72,77,0.45)" strokeWidth="1" />
        <text x="166" y="63" textAnchor="middle" fill="#e5484d" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="500">GAP</text>
        <rect x="192" y="50" width="70" height="18" rx="3" fill="rgba(47,158,110,0.35)" stroke="rgba(47,158,110,0.6)" strokeWidth="1" />
        <text x="227" y="63" textAnchor="middle" fill="#2f9e6e" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="500">SURG D</text>

        <rect x="50" y="80" width="55" height="18" rx="3" fill="rgba(45,140,255,0.25)" stroke="rgba(45,140,255,0.45)" strokeWidth="1" />
        <text x="77" y="93" textAnchor="middle" fill="#2d8cff" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="500">SURG E</text>
        <rect x="111" y="80" width="80" height="18" rx="3" fill="rgba(47,158,110,0.35)" stroke="rgba(47,158,110,0.6)" strokeWidth="1" />
        <text x="151" y="93" textAnchor="middle" fill="#2f9e6e" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="500">SURG F</text>
        <rect x="197" y="80" width="45" height="18" rx="3" fill="rgba(232,163,61,0.3)" stroke="rgba(232,163,61,0.5)" strokeWidth="1" />
        <text x="219" y="93" textAnchor="middle" fill="#e8a33d" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="500">PREP</text>

        <rect x="50" y="110" width="100" height="18" rx="3" fill="rgba(47,158,110,0.35)" stroke="rgba(47,158,110,0.6)" strokeWidth="1" />
        <text x="100" y="123" textAnchor="middle" fill="#2f9e6e" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="500">SURG G</text>
        <rect x="156" y="110" width="60" height="18" rx="3" fill="rgba(45,140,255,0.25)" stroke="rgba(45,140,255,0.45)" strokeWidth="1" />
        <text x="186" y="123" textAnchor="middle" fill="#2d8cff" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="500">SURG H</text>
        <rect x="222" y="110" width="70" height="18" rx="3" fill="rgba(232,163,61,0.3)" stroke="rgba(232,163,61,0.5)" strokeWidth="1" />
        <text x="257" y="123" textAnchor="middle" fill="#e8a33d" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="500">PREP</text>
      </g>
      <text x="160" y="162" textAnchor="middle" fill="rgba(154,160,154,0.6)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        surgical · theatre plan
      </text>
    </svg>
  ),
  // 3 — Maternity / critical care: concentric rings with risk markers
  () => (
    <svg viewBox="0 0 320 180" className="h-44 w-full" aria-hidden="true">
      <rect x="12" y="12" width="296" height="156" rx="8" fill="rgba(232,163,61,0.03)" stroke="rgba(232,163,61,0.15)" strokeWidth="1" />
      <g transform="translate(160, 90)">
        {[60, 44, 28].map((r, i) => (
          <circle key={r} cx="0" cy="0" r={r} fill="none" stroke={`rgba(232,163,61,${0.15 + i*0.1})`} strokeWidth="1.2" strokeDasharray={i === 0 ? '4 4' : 'none'} />
        ))}
        <circle cx="0" cy="0" r="10" fill="rgba(232,163,61,0.2)" stroke="#e8a33d" strokeWidth="1.5" />
        <text x="0" y="3" textAnchor="middle" fill="#e8a33d" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="600">ICU</text>
      </g>
      {/* risk markers on rings */}
      <g>
        <circle cx="220" cy="90" r="4" fill="rgba(229,72,77,0.6)" />
        <text x="220" y="80" textAnchor="middle" fill="#e5484d" fontSize="7" fontFamily="IBM Plex Mono, monospace">risk</text>
        <circle cx="116" cy="50" r="4" fill="rgba(47,158,110,0.6)" />
        <text x="100" y="44" textAnchor="middle" fill="#2f9e6e" fontSize="7" fontFamily="IBM Plex Mono, monospace">stable</text>
        <circle cx="130" cy="130" r="4" fill="rgba(232,163,61,0.6)" />
        <text x="114" y="140" textAnchor="middle" fill="#e8a33d" fontSize="7" fontFamily="IBM Plex Mono, monospace">watch</text>
        <circle cx="196" cy="52" r="4" fill="rgba(232,163,61,0.6)" />
      </g>
      {/* staffing allocation legend */}
      <g>
        <rect x="24" y="24" width="72" height="44" rx="4" fill="rgba(0,0,0,0.03)" stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
        <text x="60" y="38" textAnchor="middle" fill="rgba(47,47,47,0.5)" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="500">STAFFING</text>
        <rect x="32" y="44" width="56" height="6" rx="2" fill="rgba(47,158,110,0.3)" />
        <rect x="32" y="54" width="40" height="6" rx="2" fill="rgba(232,163,61,0.3)" />
        <rect x="32" y="64" width="24" height="6" rx="2" fill="rgba(229,72,77,0.3)" />
      </g>
      <text x="160" y="172" textAnchor="middle" fill="rgba(154,160,154,0.6)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        maternity · critical care
      </text>
    </svg>
  ),
]

export default function HospitalUseCases() {
  const { locale } = useLanguage()
  const content = locale === 'en' ? homeEn : homeIt
  const c = content.hospitals

  return (
    <section className="bg-void py-24 md:py-32" aria-labelledby="hospitals-title">
      <Container>
        <SectionHeader eyebrow={c.label} title={c.title} />
        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {c.cases.map((usecase, i) => (
            <Reveal key={usecase.id} delay={i * 100}>
              <div className="group rounded-card border border-line bg-void-surface p-6 transition duration-slow ease-out hover:border-line-stronger">
                <div className="rounded-control border border-line bg-void p-3 md:p-4">
                  {USECASE_VISUALS[i]?.()}
                </div>
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-sans text-xl font-light tracking-tight text-text">{usecase.name}</h3>
                    <p className="mt-3 text-base leading-relaxed text-text-muted">{usecase.body}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs uppercase tracking-[0.14em] text-text-faint">0{i + 1}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
