'use client'

import { useState } from 'react'
import { Container, SectionHeader } from '@/components/ui'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import type { PlatformEn } from '@/content/platform/en'
import type { Locale } from '@/content/platform/demo-data'
import { WorkspaceShell } from './workspace/WorkspaceShell'
import WorkforceOutlookView from './workspace/WorkforceOutlookView'
import PressureInsightsView from './workspace/PressureInsightsView'
import ScenarioComparisonView from './workspace/ScenarioComparisonView'
import AnalystBriefView from './workspace/AnalystBriefView'

export default function PlatformWorkspace({
  content,
  labels,
}: {
  content: PlatformEn['workspace']
  labels: { illustrative: string; maturity: string }
}) {
  const { locale } = useLanguage()
  const activeLocale: Locale = locale === 'it' ? 'it' : 'en'
  const [active, setActive] = useState(0)

  return (
    <section className="bg-paper py-24 md:py-32" aria-labelledby="platform-workspace-title">
      <Container>
        <SectionHeader id="platform-workspace-title" eyebrow={content.eyebrow} title={content.title} lead={content.lead} tone="light" />
        <Reveal delay={100}>
          <WorkspaceShell
            views={content.views.map((view) => ({ id: view.id, name: view.name, maturity: view.maturity }))}
            active={active}
            onViewChange={setActive}
            notice={content.ui.notice}
            illustrativeLabel={labels.illustrative}
            maturityLabel={labels.maturity}
            locale={activeLocale}
          >
            <div key={active}>
              {active === 0 ? <WorkforceOutlookView ui={content.ui} locale={activeLocale} /> : null}
              {active === 1 ? <PressureInsightsView ui={content.ui} locale={activeLocale} /> : null}
              {active === 2 ? <ScenarioComparisonView ui={content.ui} locale={activeLocale} /> : null}
              {active === 3 ? <AnalystBriefView ui={content.ui} locale={activeLocale} onOpenSource={setActive} /> : null}
            </div>
          </WorkspaceShell>
        </Reveal>
      </Container>
    </section>
  )
}
