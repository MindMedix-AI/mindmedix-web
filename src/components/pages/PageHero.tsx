import { Container } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'

export default function PageHero({
  eyebrow,
  title,
  lead,
  tone = 'dark',
}: {
  eyebrow: string
  title: string
  lead?: string
  tone?: 'dark' | 'paper'
}) {
  const sectionTone = tone === 'paper' ? 'bg-paper' : 'bg-void'
  const titleTone = tone === 'paper' ? 'text-ink' : 'text-text'
  const leadTone = tone === 'paper' ? 'text-ink-soft/80' : 'text-text-muted'

  return (
    <section className={`${sectionTone} pt-32 pb-16 md:pt-40 md:pb-20`} aria-labelledby="page-title">
      <Container>
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-critical">{eyebrow}</p>
          <h1 id="page-title" className={`mt-6 max-w-3xl font-sans text-display-lg text-balance ${titleTone}`}>
            {title}
          </h1>
          {lead ? <p className={`mt-8 max-w-2xl text-lg font-light leading-relaxed ${leadTone}`}>{lead}</p> : null}
        </Reveal>
      </Container>
    </section>
  )
}
