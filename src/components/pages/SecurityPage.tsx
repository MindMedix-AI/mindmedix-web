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

  const c = isIt
    ? {
        hero: {
          eyebrow: 'Sicurezza, Privacy e IA Responsabile',
          title: 'Intelligenza operativa, con governance by design.',
          lead:
            'Le esigenze di governance vengono considerate durante lo sviluppo del prodotto e concordate con ogni ospedale prima di una valutazione che coinvolga i propri dati. Le disposizioni proposte sono distinte dai controlli implementati e verificati.',
        },
        lifecycle: {
          eyebrow: 'Ciclo di vita dei dati',
          title: 'Come verrebbe gestita l’informazione concordata.',
          lead: 'Questo è un modello di governance proposto, non una dichiarazione che ogni controllo sia già operativo.',
          steps: [
            { title: 'Ambito e fonti', body: 'Definire insieme categoria di dati, sistemi di origine e titolarità delle informazioni.' },
            { title: 'Minimizzazione e trasferimento', body: 'Limitare i dati al necessario e concordare un metodo di trasferimento appropriato.' },
            { title: 'Mappatura e validazione', body: 'Allineare definizioni, verificare qualità e riconciliare le informazioni concordate.' },
            { title: 'Accesso e trattamento consentito', body: 'Stabilire chi può accedere ai dati e per quali finalità analitiche concordate.' },
            { title: 'Uso analitico', body: 'Utilizzare le informazioni esclusivamente entro l’ambito e le finalità concordate.' },
            { title: 'Conservazione e cancellazione', body: 'Definire retention e cancellazione secondo gli accordi del progetto.' },
          ],
        },
        privacy: {
          eyebrow: 'Privacy e minimizzazione',
          title: 'Dati concordati, footprint limitato.',
          items: [
            { title: 'Categorie concordate', body: 'Le categorie di dati della forza lavoro vengono definite con l’ospedale prima di qualsiasi valutazione.' },
            { title: 'Focus iniziale', body: 'Il design iniziale è incentrato sulla forza lavoro ospedaliera e non richiede cartelle cliniche a livello di paziente.' },
            { title: 'Aggregazione e identificabilità', body: 'L’aggregazione viene considerata tutti i casi, ma non equivale automaticamente all’anonimizzazione.' },
            { title: 'Salvaguardie concordate', body: 'Accesso, trattamento, conservazione e salvaguardie vengono definiti nel contesto dell’accordo.' },
          ],
          note: 'Non viene promesso che tutti i dati siano anonimi o che non vengano mai trattati dati personali.',
        },
        security: {
          eyebrow: 'Disposizioni di sicurezza',
          title: 'Le domande che i team IT ospedalieri pongono.',
          items: [
            { title: 'Come vengono scelti i metodi di trasferimento?', body: 'Vengono valutati con l’IT ospedaliero e concordati prima dello scambio. Nessuna integrazione operativa viene presupposta senza verifica.' },
            { title: 'Come vengono determinati i permessi di accesso?', body: 'L’ambito di accesso e le finalità di trattamento vengono definiti con l’ospedale e associati al ruolo e alla valutazione concordata.' },
            { title: 'Come vengono valutati hosting e residenza dei dati?', body: 'Qualsiasi scelta di hosting o residenza richiede conferma esplicita prima dell’utilizzo esterno. Non viene garantita una residenza europea specifica.' },
            { title: 'Come vengono gestiti conservazione e cancellazione?', body: 'Retention e cancellazione sono oggetto degli accordi di progetto e devono essere verificati nel contesto operativo.' },
            { title: 'Quali prove di controlli tecnici sono disponibili?', body: 'I controlli effettivamente implementati vengono distinti dalle misure proposte. Non vengono dichiarate certificazioni, audit o pen test non documentati.' },
          ],
        },
        responsible: {
          eyebrow: 'IA responsabile e supervisione umana',
          title: 'Tre capacità analitiche e un livello di supporto trasversale.',
          items: [
            'Le tre capacità analitiche producono o presentano output analitici; l’Analista della Forza Lavoro Assistito da IA le interpreta e le prepara per la revisione.',
            'I professionisti ospedalieri mantengono l’autorità decisionale sulle operazioni e sugli interventi.',
            'Non vengono effettuate assegnazioni autonome di personale né decisioni automatiche sul lavoro.',
            'Non si presume alcuna scrittura automatica nei sistemi ospedalieri.',
            'Non vengono forniti punteggi di rischio individuale, diagnosi di burnout o valutazioni cliniche.',
          ],
        },
        status: {
          eyebrow: 'Stato attuale e trasparenza',
          title: 'Nessuna garanzia normativa o certificazione non verificata.',
          body:
            'Questa pagina descrive principi e disposizioni proposte. Non sostituisce una valutazione formale della protezione dei dati, non dichiara certificazioni di sicurezza, conformità GDPR o EU AI Act, qualifiche ACN o residenza garantita dei dati e non fornisce garanzie legali.',
        },
      }
    : {
        hero: {
          eyebrow: 'Security, Privacy & Responsible AI',
          title: 'Operational intelligence, governed by design.',
          lead:
            'Governance requirements are considered during product development and agreed with each hospital before an evaluation involving its data. Proposed arrangements are distinguished from controls that have been implemented and verified.',
        },
        lifecycle: {
          eyebrow: 'Data lifecycle and governance',
          title: 'How agreed information would be handled.',
          lead: 'This is a proposed governance model, not a claim that every control is already operational.',
          steps: [
            { title: 'Scope and sources', body: 'Agree data categories, source systems and ownership of information with the hospital.' },
            { title: 'Minimisation and transfer', body: 'Limit data to what is needed and agree an appropriate transfer method.' },
            { title: 'Mapping and validation', body: 'Align definitions, assess quality and reconcile agreed information.' },
            { title: 'Access and permitted processing', body: 'Define who may access data and for which agreed analytical purposes.' },
            { title: 'Analytical use', body: 'Use information only within the agreed scope and purposes.' },
            { title: 'Retention and deletion', body: 'Address retention and deletion according to project agreements.' },
          ],
        },
        privacy: {
          eyebrow: 'Privacy and data minimisation',
          title: 'Agreed data, limited footprint.',
          items: [
            { title: 'Agreed categories', body: 'Workforce data categories are defined with the hospital before any evaluation.' },
            { title: 'Initial focus', body: 'The initial design is workforce-focused and does not require patient-level clinical records.' },
            { title: 'Aggregation and identifiability', body: 'Aggregation is considered where appropriate but is not automatically anonymisation.' },
            { title: 'Agreed safeguards', body: 'Access, processing, retention and safeguards are defined in the project agreement.' },
          ],
          note: 'We do not promise that all data is anonymous or that personal data is never processed.',
        },
        security: {
          eyebrow: 'Security arrangements',
          title: 'Questions institutional IT stakeholders will ask.',
          items: [
            { title: 'How are transfer methods selected?', body: 'They are assessed with hospital IT and agreed before exchange. No operational integration is assumed without verification.' },
            { title: 'How are access permissions determined?', body: 'Access scope and permitted processing are defined with the hospital and tied to role and agreed evaluation.' },
            { title: 'How are hosting and residency assessed?', body: 'Any hosting or residency choice requires explicit confirmation before external use. No specific European residency is guaranteed.' },
            { title: 'How are retention and deletion addressed?', body: 'Retention and deletion are part of project agreements and must be verified in the operational context.' },
            { title: 'What evidence of technical controls exists?', body: 'Implemented controls are distinguished from proposed measures. No certification, audit or penetration test is claimed without documentation.' },
          ],
        },
        responsible: {
          eyebrow: 'Responsible AI and human oversight',
          title: 'Three analytical capabilities and one cross-cutting support layer.',
          items: [
            'The three analytical capabilities produce or present analytical outputs; the AI-Assisted Workforce Analyst interprets and prepares them for hospital review.',
            'Hospital professionals retain authority over operational decisions and interventions.',
            'No autonomous staff allocation or automated employment decision is performed.',
            'No automatic write-back into hospital systems is assumed.',
            'No individual employee risk scoring, burnout diagnosis or clinical assessment is provided.',
          ],
        },
        status: {
          eyebrow: 'Current status and transparency',
          title: 'No unverified regulatory or certification claim.',
          body:
            'This page describes principles and proposed arrangements. It does not replace a formal data-protection assessment, claim security certification, GDPR or EU AI Act compliance, ACN qualification, guaranteed data residency or any legal assurance.',
        },
      }

  return (
    <>
      <Nav />
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} lead={c.hero.lead} />

      <section className="bg-void py-24 md:py-32" aria-labelledby="security-lifecycle">
        <Container>
          <SectionHeader id="security-lifecycle" eyebrow={c.lifecycle.eyebrow} title={c.lifecycle.title} lead={c.lifecycle.lead} />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {c.lifecycle.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 60}>
                <div className="h-full rounded-card border border-line bg-void-surface p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal-critical">0{i + 1}</p>
                  <h3 className="mt-4 font-sans text-base font-medium text-text">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-24 md:py-32" aria-labelledby="security-privacy">
        <Container>
          <SectionHeader id="security-privacy" eyebrow={c.privacy.eyebrow} title={c.privacy.title} tone="light" />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {c.privacy.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 60}>
                <div className="h-full rounded-card border border-line-light bg-paper-warm p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-600">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-4 font-sans text-base font-medium text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-sm leading-relaxed text-ink-soft/70">{c.privacy.note}</p>
        </Container>
      </section>

      <section className="bg-void py-24 md:py-32" aria-labelledby="security-arrangements">
        <Container>
          <SectionHeader id="security-arrangements" eyebrow={c.security.eyebrow} title={c.security.title} />
          <div className="mt-14 space-y-4">
            {c.security.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 50}>
                <div className="grid gap-4 rounded-card border border-line bg-void-surface p-6 md:grid-cols-[1fr_1.4fr]">
                  <h3 className="font-sans text-base font-medium text-text">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-24 md:py-32" aria-labelledby="security-responsible">
        <Container>
          <SectionHeader id="security-responsible" eyebrow={c.responsible.eyebrow} title={c.responsible.title} tone="light" />
          <ul className="mt-14 grid gap-3 md:grid-cols-2">
            {c.responsible.items.map((item) => (
              <li key={item} className="flex gap-3 rounded-card border border-line-light bg-paper-warm p-5 text-sm leading-relaxed text-ink-soft/75">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-stable" />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-void py-24 md:py-32" aria-labelledby="security-status">
        <Container>
          <Reveal>
            <div className="max-w-4xl rounded-card border border-line bg-void-surface p-8 md:p-12">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.status.eyebrow}</p>
              <h2 id="security-status" className="mt-6 font-sans text-2xl font-light tracking-tight text-text md:text-3xl">{c.status.title}</h2>
              <p className="mt-6 text-base leading-relaxed text-text-muted">{c.status.body}</p>
            </div>
          </Reveal>
        </Container>
      </section>
      <Footer />
    </>
  )
}
