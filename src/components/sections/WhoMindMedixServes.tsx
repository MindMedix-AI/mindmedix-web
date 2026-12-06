'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'

export default function WhoMindMedixServes() {
  const { locale } = useLanguage()
  const isEn = locale === 'en'

  const hospitalRoles = isEn
    ? [
        { title: 'Hospital executives and leadership', body: 'Strategic visibility into workforce pressure, operational risk, and planning decisions across the organisation.' },
        { title: 'Workforce and HR directors', body: 'A structured view of staffing demand, capacity, overtime patterns, and planning trade-offs.' },
        { title: 'Hospital operations managers', body: 'Operational signals to support day-to-day staffing decisions and escalation review.' },
        { title: 'Ward managers', body: 'Ward-level context for upcoming pressure, coverage needs, and shift planning conversations.' },
        { title: 'Hospital IT and Data Protection stakeholders', body: 'Clear visibility into data scope, integration approach, access controls, and governance requirements.' },
      ]
    : [
        { title: 'Direzione e leadership ospedaliera', body: 'Visibilità strategica su pressione della forza lavoro, rischio operativo e decisioni di pianificazione nell’organizzazione.' },
        { title: 'Direttori HR e della forza lavoro', body: 'Una vista strutturata di domanda di personale, capacità, pattern di straordinari e compromessi di pianificazione.' },
        { title: 'Responsabili delle operazioni ospedaliere', body: 'Segnali operativi per supportare le decisioni quotidiane sul personale e la revisione delle escalation.' },
        { title: 'Responsabili di reparto', body: 'Contesto a livello di reparto su pressione imminente, esigenze di copertura e conversazioni sulla pianificazione dei turni.' },
        { title: 'Stakeholder IT e Protezione Dati ospedalieri', body: 'Chiarezza su ambito dei dati, approccio di integrazione, controlli di accesso e requisiti di governance.' },
      ]

  return (
    <section className="bg-paper py-20 md:py-24" aria-label={isEn ? 'Who MindMedix serves' : 'A chi si rivolge MindMedix'}>
      <Container>
        <SectionHeader
          eyebrow={isEn ? 'Who it serves' : 'A chi si rivolge'}
          title={isEn ? 'Built for hospital workforce decision-makers.' : 'Progettato per i decisori della forza lavoro ospedaliera.'}
          lead={isEn
            ? 'MindMedix supports the operational roles responsible for anticipating pressure, planning coverage, and reviewing staffing decisions.'
            : 'MindMedix supporta i ruoli operativi responsabili di anticipare la pressione, pianificare la copertura e rivedere le decisioni sul personale.'}
          tone="light"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {hospitalRoles.map((role, i) => (
            <Reveal key={role.title} delay={i * 60}>
              <div className="h-full rounded-card border border-line-light bg-paper-warm p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent/80">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 font-sans text-base font-medium tracking-tight text-ink">{role.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft/75">{role.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-6 max-w-3xl rounded-card border border-line-light bg-paper-soft p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/55">
              {isEn ? 'Ecosystem partners' : 'Partner dell’ecosistema'}
            </p>
            <p className="mt-2 font-sans text-base font-medium tracking-tight text-ink">
              {isEn ? 'Hospital-approved staffing partners' : 'Partner di staffing approvati dall’ospedale'}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft/75">
              {isEn
                ? "Staffing agencies may participate as approved coordination partners within hospital-defined workflows. Their involvement depends on the hospital's agreed scope, governance and operational requirements."
                : 'Le agenzie di staffing possono partecipare come partner di coordinamento approvati all’interno di flussi definiti dall’ospedale. La loro partecipazione dipende dall’ambito concordato, dalla governance e dai requisiti operativi dell’ospedale.'}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
