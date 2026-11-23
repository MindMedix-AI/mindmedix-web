import type { Metadata } from 'next'
import PilotPage from '@/components/pages/PilotPage'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = params.locale === 'en'
  return {
    title: (isEn ? 'Hospital Pilot Programme' : 'Programma Pilota Ospedaliero') + ' | MindMedix AI',
    description: isEn
      ? 'Founding hospital pilot programme of MindMedix AI: eight weeks, one ward, a forecast you can check.'
      : 'Programma pilota ospedaliero fondatore di MindMedix AI: otto settimane, un reparto, una previsione che puoi verificare.',
  }
}

export default function PilotPageRoute() {
  return <PilotPage />
}
