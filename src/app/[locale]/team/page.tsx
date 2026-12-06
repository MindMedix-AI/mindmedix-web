'use client'

import Image from 'next/image'
import { Container, SectionHeader, ButtonLink } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'

const teamStyles = `
  .mm-team-bg { animation: mm-team-bg 18s cubic-bezier(0.16,1,0.3,1) both; }
  @keyframes mm-team-bg {
    from { transform: scale(1.04) translate3d(0,0,0); }
    to { transform: scale(1.1) translate3d(-1.5%, -1%, 0); }
  }
  .mm-team-portrait { animation: mm-team-portrait 0.9s cubic-bezier(0.16,1,0.3,1) both; }
  @keyframes mm-team-portrait {
    from { opacity: 0; transform: translateY(18px) scale(0.98); }
    to { opacity: 1; transform: none; }
  }
  .mm-team-card { transition: transform 300ms cubic-bezier(0.16,1,0.3,1), border-color 300ms ease, background-color 300ms ease; }
  .mm-team-card:hover { transform: translateY(-4px); }
  @media (prefers-reduced-motion: reduce) {
    .mm-team-bg, .mm-team-portrait { animation: none; }
    .mm-team-card { transition: none; }
    .mm-team-card:hover { transform: none; }
  }
`

function FocusIcon({ index }: { index: number }) {
  const common = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, 'aria-hidden': true as const }
  if (index === 0) {
    return <svg {...common}><path d="M4 21V8l8-5 8 5v13" /><path d="M9 21v-6h6v6" /><path d="M8 11h.01M12 11h.01M16 11h.01" /></svg>
  }
  if (index === 1) {
    return <svg {...common}><rect x="3" y="4" width="12" height="12" rx="2" /><path d="M9 20h9a3 3 0 0 0 3-3V8" /></svg>
  }
  if (index === 2) {
    return <svg {...common}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h5" /></svg>
  }
  return <svg {...common}><circle cx="12" cy="8" r="3" /><path d="M5 21a7 7 0 0 1 14 0" /><path d="M16 11l2 2 3-3" /></svg>
}

export default function TeamPage({ params: { locale } }: { params: { locale: string } }) {
  const isIt = locale === 'it'

  const c = isIt
    ? {
        heroEyebrow: 'Azienda e leadership',
        heroTitle: 'Le persone dietro decisioni migliori sulla forza lavoro ospedaliera.',
        heroLead: 'MindMedix AI riunisce leadership tecnologica, prospettiva clinica e competenze di analisi dati. Il nostro lavoro prende forma dalle operazioni ospedaliere e lascia le decisioni ai professionisti sanitari.',
        heroNote: 'Founder & CEO · Consulente clinico · Data Analyst Engineer',
        teamEyebrow: 'Il team',
        teamTitle: 'Tre prospettive.',
        teamLead: 'Leadership di prodotto, pratica clinica e analisi dei dati definiscono la direzione di MindMedix AI.',
        team: [
          { name: 'Sassi Hamdi', role: 'Founder & CEO', bio: 'Sassi è un architetto software e di sistemi, concentrato sulla costruzione di piattaforme tecnologiche data-intensive. Ha fondato MindMedix AI per sviluppare un livello indipendente di decision intelligence della forza lavoro per gli ospedali, collegando dati operativi, identificando pressione emergente e aiutando i dirigenti sanitari a esplorare scenari e prendere decisioni più consapevoli. Guida la visione di prodotto, l’architettura tecnica e lo sviluppo dell’azienda.', image: '/images/team/sassi-hamdi.webp', linkedin: 'https://www.linkedin.com/in/sassi-hamdi/' },
          { name: 'Dott. Pietro Coletta', role: 'Consulente clinico', bio: 'Chirurgo in servizio presso Villa Igea ad Ancona, Pietro porta a MindMedix AI una prospettiva clinica diretta. Contribuisce con conoscenze sulle realtà operative ospedaliere, tra cui coordinamento della forza lavoro, esigenze di capacità variabili e pressioni affrontate dai professionisti sanitari. Il suo ruolo aiuta a orientare la rilevanza clinica della piattaforma e l’allineamento ai flussi ospedalieri reali.', image: '/images/team/pietro-coletta.webp', linkedin: 'https://www.linkedin.com/in/pietro-coletta-a9279960/' },
          { name: 'Asma Taba', role: 'Data Analyst Engineer', bio: 'Asma lavora su analisi dei dati della forza lavoro sanitaria, modellazione dei dati e flussi di machine learning. Il suo lavoro comprende la preparazione e l’analisi di serie temporali operative, lo sviluppo di feature e il supporto alle pipeline analitiche alla base delle capacità predittive di MindMedix AI. Contribuisce a trasformare dati complessi sulla forza lavoro in input strutturati per analisi, previsione e valutazione.', image: '/images/team/asma-taba.webp', linkedin: 'https://www.linkedin.com/in/asma-taba/' },
        ],
        focusEyebrow: 'Direzione del prodotto',
        focusTitle: 'Una missione di prodotto focalizzata.',
        focusItems: [
          { title: 'Contesto ospedaliero', body: 'Sviluppare attorno a domande operative reali e flussi concordati con gli ospedali.' },
          { title: 'Sistemi esistenti', body: 'Agire come livello di intelligence indipendente senza sostituire i sistemi HR, di rostering o di gestione della forza lavoro.' },
          { title: 'Chiarezza sulle evidenze', body: 'Comunicare maturità, ipotesi, stato di validazione e limitazioni.' },
          { title: 'Supervisione umana', body: 'Fornire supporto analitico mantenendo ai professionisti ospedalieri l’autorità decisionale.' },
        ],
        scopeEyebrow: 'Ambito previsto',
        scopeTitle: 'Operazioni della forza lavoro, non diagnosi clinica.',
        scopeBody: 'Il prodotto è progettato per la forza lavoro ospedaliera e non per diagnosi o trattamento clinico. Questa descrizione riflette l’ambito previsto e non costituisce una determinazione formale di classificazione normativa. Il design iniziale non intende richiedere cartelle cliniche a livello di paziente.',
        ctaEyebrow: 'Collaborazione',
        ctaTitle: 'Discutere una partnership fondatrice di progettazione.',
        ctaBody: 'Una conversazione iniziale può esplorare una sfida operativa, un ambito dati concordato e una valutazione ospedaliera focalizzata.',
        cta: 'Contatta il team',
      }
    : {
        heroEyebrow: 'Company and leadership',
        heroTitle: 'The people behind better hospital workforce decisions.',
        heroLead: 'MindMedix AI brings together technology leadership, frontline clinical perspective and data expertise. Our work is shaped by hospital operations and keeps decisions with hospital professionals.',
        heroNote: 'Founder & CEO · Clinical Advisor · Data Analyst Engineer',
        teamEyebrow: 'The team',
        teamTitle: 'Three perspectives.',
        teamLead: 'Product leadership, clinical practice and data analysis shape how MindMedix AI is being developed.',
        team: [
          { name: 'Sassi Hamdi', role: 'Founder & CEO', bio: 'Sassi is a software and systems architect focused on building data-intensive technology platforms. He founded MindMedix AI to develop an independent workforce decision-intelligence layer for hospitals, connecting operational data, identifying emerging workforce pressure, and helping healthcare leaders explore scenarios and make better-informed decisions. He leads the company’s product vision, technical architecture, and development.', image: '/images/team/sassi-hamdi.webp', linkedin: 'https://www.linkedin.com/in/sassi-hamdi/' },
          { name: 'Dr. Pietro Coletta', role: 'Clinical Advisor', bio: 'A practicing surgeon at Villa Igea in Ancona, Pietro brings a frontline clinical perspective to MindMedix AI. He contributes insight into the operational realities of hospital work, including workforce coordination, changing capacity needs, and the pressures healthcare professionals face. His role helps guide the platform’s clinical relevance and alignment with real hospital workflows.', image: '/images/team/pietro-coletta.webp', linkedin: 'https://www.linkedin.com/in/pietro-coletta-a9279960/' },
          { name: 'Asma Taba', role: 'Data Analyst Engineer', bio: 'Asma works across healthcare workforce data analysis, data modelling, and machine-learning workflows. Her work includes preparing and analysing operational time-series data, developing features, and supporting the analytical pipelines behind MindMedix AI’s predictive capabilities. She helps translate complex workforce data into structured inputs for analysis, forecasting, and evaluation.', image: '/images/team/asma-taba.webp', linkedin: 'https://www.linkedin.com/in/asma-taba/' },
        ],
        focusEyebrow: 'Product direction',
        focusTitle: 'One focused product mission.',
        focusItems: [
          { title: 'Hospital context', body: 'Develop around real operational questions and agreed hospital workflows.' },
          { title: 'Existing systems', body: 'Act as an independent intelligence layer rather than replace HR, rostering or workforce-management systems.' },
          { title: 'Evidence clarity', body: 'Communicate maturity, assumptions, validation status and limitations clearly.' },
          { title: 'Human oversight', body: 'Provide analytical support while hospital professionals retain decision authority.' },
        ],
        scopeEyebrow: 'Intended scope',
        scopeTitle: 'Workforce operations, not clinical decision-making.',
        scopeBody: 'The product is being developed for hospital workforce operations rather than clinical diagnosis or treatment. This describes the intended scope and does not constitute a formal regulatory classification. The initial design does not intend to require patient-level clinical records.',
        ctaEyebrow: 'Institutional collaboration',
        ctaTitle: 'Discuss a founding hospital design partnership.',
        ctaBody: 'An initial conversation can explore an operational challenge, an agreed data scope and a focused hospital evaluation.',
        cta: 'Contact the team',
      }

  const portraitPositions = [
    'lg:left-[2%] lg:top-[12%] lg:w-[46%]',
    'lg:right-[4%] lg:top-[2%] lg:w-[34%]',
    'lg:right-[12%] lg:bottom-[2%] lg:w-[36%]',
  ]

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: teamStyles }} />
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-void pt-32 pb-20 md:pb-28" aria-labelledby="team-hero-title">
          <div aria-hidden="true" className="absolute inset-0">
            <Image
              src="/images/team/team-hero.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="mm-team-bg object-cover opacity-70"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(10,11,10,0.94) 0%, rgba(10,11,10,0.82) 42%, rgba(10,11,10,0.54) 100%), radial-gradient(80% 70% at 12% 88%, rgba(45,140,255,0.06) 0%, rgba(45,140,255,0) 65%)',
              }}
            />
          </div>

          <Container className="relative">
            <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
              <Reveal>
                <div className="max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.heroEyebrow}</p>
                  <h1 id="team-hero-title" className="mt-6 font-sans text-display-lg text-balance text-text">
                    {c.heroTitle}
                  </h1>
                  <p className="mt-8 max-w-xl text-lg font-light leading-relaxed text-text-muted md:text-xl">{c.heroLead}</p>
                  <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{c.heroNote}</p>
                </div>
              </Reveal>

              <div className="grid grid-cols-3 gap-3 lg:relative lg:block lg:h-[560px] lg:gap-0">
                {c.team.map((member, i) => (
                  <div
                    key={member.name}
                    className={`mm-team-portrait relative aspect-square overflow-hidden rounded-card border border-white/20 bg-void shadow-[0_30px_80px_-45px_rgba(0,0,0,0.9)] ${portraitPositions[i]}`}
                    style={{ animationDelay: `${140 + i * 140}ms` }}
                  >
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      priority
                      sizes="(max-width: 1024px) 33vw, 420px"
                      className="object-cover object-top"
                    />
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-paper py-24 md:py-32" aria-labelledby="team-people">
          <Container>
            <SectionHeader id="team-people" eyebrow={c.teamEyebrow} title={c.teamTitle} lead={c.teamLead} tone="light" />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {c.team.map((member, i) => (
                <Reveal key={member.name} delay={i * 80}>
                  <article className="mm-team-card h-full overflow-hidden rounded-card border border-line-light bg-paper-warm">
                    <div className="relative aspect-square w-full overflow-hidden bg-paper-soft">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        loading="eager"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-600">{member.role}</p>
                      <h3 className="mt-3 font-sans text-xl font-medium tracking-tight text-ink">{member.name}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{member.bio}</p>
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-600 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        LinkedIn
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-void py-24 md:py-32" aria-labelledby="team-focus">
          <Container>
            <SectionHeader id="team-focus" eyebrow={c.focusEyebrow} title={c.focusTitle} />
            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {c.focusItems.map((item, i) => (
                <Reveal key={item.title} delay={i * 60}>
                  <div className="mm-team-card h-full rounded-card border border-white/10 bg-void-surface p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-control border border-white/15 text-accent-400">
                      <FocusIcon index={i} />
                    </div>
                    <h3 className="mt-5 font-sans text-lg font-medium tracking-tight text-text">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-paper py-24 md:py-32" aria-labelledby="team-scope">
          <Container>
            <Reveal>
              <div className="max-w-4xl rounded-card border border-line-light bg-paper-warm p-8 md:p-12">
                <SectionHeader id="team-scope" eyebrow={c.scopeEyebrow} title={c.scopeTitle} tone="light" />
                <p className="mt-8 text-base leading-relaxed text-ink-soft/80">{c.scopeBody}</p>
              </div>
            </Reveal>
          </Container>
        </section>

        <section className="bg-void py-24 md:py-32" aria-labelledby="team-cta">
          <Container>
            <Reveal>
              <div
                className="relative overflow-hidden rounded-card border border-white/15 px-6 py-20 text-center md:py-28"
                style={{ backgroundImage: 'url(/images/team/team-hero.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }}
              >
                <div aria-hidden="true" className="absolute inset-0" style={{ background: 'rgba(10,11,10,0.86)' }} />
                <div className="relative">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{c.ctaEyebrow}</p>
                  <h2 id="team-cta" className="mx-auto mt-8 max-w-3xl font-sans text-display-md text-balance text-text">{c.ctaTitle}</h2>
                  <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-[#dfe5df]">{c.ctaBody}</p>
                  <div className="mt-12">
                    <ButtonLink href={`/${locale}/contact?interest=partnership`} size="lg" className="border-paper bg-paper text-ink hover:bg-paper-soft focus-visible:outline-white">{c.cta}</ButtonLink>
                  </div>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
