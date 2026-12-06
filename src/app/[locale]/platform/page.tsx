import type { Metadata } from 'next'
import PlatformPage from '@/components/pages/PlatformPage'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = params.locale === 'en'
  return {
    title: (isEn ? 'Platform' : 'Piattaforma') + ' | MindMedix AI',
    description: isEn
      ? 'MindMedix AI platform: predictive workforce intelligence, workforce resilience monitoring, scenario optimization and staffing coordination for European hospitals.'
      : 'Piattaforma MindMedix AI: intelligenza predittiva della forza lavoro, monitoraggio della resilienza operativa, ottimizzazione di scenari e coordinamento del staffing per ospedali europei.',
  alternates: {
    canonical: `/${params.locale}/platform`,
    languages: { en: `/en/platform`, it: `/it/platform`, 'x-default': `/en/platform` },
  },
  }
}

export default function PlatformPageRoute() {
  return <PlatformPage />
}
