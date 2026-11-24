'use client'

import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import PageHero from '@/components/pages/PageHero'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'

export default function SecurityPage() {
  const { locale } = useLanguage()
  const isIt = locale === 'it'

  const content = isIt
    ? {
        heroEyebrow: 'Sicurezza, Privacy e IA Responsabile',
        heroTitle: 'Intelligenza operativa, con governance by design.',
        heroLead:
          'MindMedix opera come livello di intelligence per le operazioni della forza lavoro ospedaliera. Sicurezza, privacy e IA responsabile sono affrontate come requisiti di progetto e governance, non come claim generici.',
        principlesEyebrow: 'Governance',
        principlesTitle: 'Quattro aree di controllo',
        principles: [
          {
            title: 'Ambito dati e minimizzazione',
            body: 'L’ambito dei dati operativi della forza lavoro viene definito con l’ospedale prima di qualsiasi pilot. Il design iniziale è orientato alla minimizzazione dei dati e non richiede cartelle cliniche a livello di paziente.',
          },
          {
            title: 'Trattamento, accesso e conservazione',
            body: 'Modalità di trasferimento, controlli di accesso, conservazione e cancellazione vengono concordati nel contesto del deployment. Qualsiasi scelta di hosting o residenza dati deve essere confermata prima dell’uso esterno.',
          },
          {
            title: 'Supervisione umana e responsabilità',
            body: 'MindMedix supporta la revisione operativa; non sostituisce il giudizio clinico o la responsabilità gestionale. Le decisioni sul personale restano sotto supervisione umana e autorità ospedaliera.',
          },
          {
            title: 'Auditabilità e governance',
            body: 'I flussi di revisione, le approvazioni e le decisioni operative dovrebbero essere tracciabili. Controlli implementati e disposizioni di governance proposte vengono distinti durante la valutazione.',
          },
        ],
        note:
          'Nota: MindMedix AI è una piattaforma di intelligence operativa. Non è un dispositivo medico e non fornisce supporto decisionale clinico. Nessuna certificazione di sicurezza o conformità normativa viene dichiarata se non documentata e verificata.',
      }
    : {
        heroEyebrow: 'Security, Privacy & Responsible AI',
        heroTitle: 'Operational intelligence, governed by design.',
        heroLead:
          'MindMedix operates as an intelligence layer for hospital workforce operations. Security, privacy, and responsible AI are treated as design and governance requirements, not generic claims.',
        principlesEyebrow: 'Governance',
        principlesTitle: 'Four control areas',
        principles: [
          {
            title: 'Data scope and minimisation',
            body: 'Operational workforce data scope is defined with the hospital before any pilot. The initial design is oriented toward data minimisation and does not require patient-level clinical records.',
          },
          {
            title: 'Processing, access, and retention',
            body: 'Transfer methods, access controls, retention, and deletion are agreed for the deployment context. Any hosting or data residency choice must be confirmed before external use.',
          },
          {
            title: 'Human oversight and accountability',
            body: 'MindMedix supports operational review; it does not replace clinical judgement or management accountability. Staffing decisions remain under human oversight and hospital authority.',
          },
          {
            title: 'Auditability and governance',
            body: 'Review workflows, approvals, and operational decisions should be traceable. Implemented controls and proposed governance arrangements are distinguished during evaluation.',
          },
        ],
        note:
          'Note: MindMedix AI is an operational intelligence platform. It is not a medical device and does not provide clinical decision support. No security certification or regulatory compliance claim is made unless documented and verified.',
      }

  return (
    <>
      <Nav />
      <PageHero
        eyebrow={content.heroEyebrow}
        title={content.heroTitle}
        lead={content.heroLead}
      />

      <section className="bg-void py-24 md:py-32" aria-labelledby="security-items">
        <Container>
          <SectionHeader eyebrow={content.principlesEyebrow} title={content.principlesTitle} />
          <div className="mt-20 grid gap-6 md:grid-cols-2">
            {content.principles.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="rounded-card border border-line bg-void-surface p-8">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">0{i + 1}</p>
                  <h3 className="mt-4 font-sans text-2xl font-light tracking-tight text-text">{item.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <p className="mt-16 max-w-3xl border-l border-line pl-6 text-sm leading-relaxed text-text-muted">
              {content.note}
            </p>
          </Reveal>
        </Container>
      </section>

      <Footer />
    </>
  )
}
