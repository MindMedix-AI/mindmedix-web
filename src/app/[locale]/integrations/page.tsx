import type { Metadata } from 'next'
import IntegrationsPage from '@/components/pages/IntegrationsPage'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = params.locale === 'en'
  return {
    title: (isEn ? 'Integrations' : 'Integrazioni') + ' | MindMedix AI',
    description: isEn
      ? 'How MindMedix AI works alongside existing hospital HR, rostering, attendance and finance systems.'
      : 'Come MindMedix AI opera accanto ai sistemi esistenti di HR, rostering, presenze e finanza ospedaliera.',
  }
}

export default function IntegrationsPageRoute() {
  return <IntegrationsPage />
}
