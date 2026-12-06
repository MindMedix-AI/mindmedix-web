import type { Metadata } from 'next'
import PilotPage from '@/components/pages/PilotPage'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = params.locale === 'en'
  return {
    title: (isEn ? 'Founding Hospital Design Partner Programme' : 'Programma di partnership con gli ospedali fondatori') + ' | MindMedix AI',
    description: isEn
      ? 'Explore becoming a founding hospital design partner with MindMedix AI to shape workforce decision intelligence through structured collaboration and evaluation.'
      : 'Esplora la possibilità di diventare ospedale partner fondatore di progettazione con MindMedix AI per plasmare la decision intelligence della forza lavoro attraverso collaborazione e valutazione strutturate.',
  alternates: {
    canonical: `/${params.locale}/pilot`,
    languages: { en: `/en/pilot`, it: `/it/pilot`, 'x-default': `/en/pilot` },
  },
  }
}

export default function PilotPageRoute() {
  return <PilotPage />
}
