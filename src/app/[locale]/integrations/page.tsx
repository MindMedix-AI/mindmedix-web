import type { Metadata } from 'next'
import IntegrationsPage from '@/components/pages/IntegrationsPage'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = params.locale === 'en'
  return {
    title: (isEn ? 'Integrations & Data Architecture' : 'Integrazioni e architettura dati') + ' | MindMedix AI',
    description: isEn
      ? 'How MindMedix is designed to work alongside hospital HR, rostering, and workforce systems with an agreed data scope, governance, and human-led decision support.'
      : 'Come MindMedix è progettato per operare accanto ai sistemi HR, rostering e forza lavoro ospedalieri, con ambito dati concordato, governance e supporto decisionale con supervisione umana.',
  alternates: {
    canonical: `/${params.locale}/integrations`,
    languages: { en: `/en/integrations`, it: `/it/integrations`, 'x-default': `/en/integrations` },
  },
  }
}

export default function IntegrationsPageRoute() {
  return <IntegrationsPage />
}
