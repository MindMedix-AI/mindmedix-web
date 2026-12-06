import type { Metadata } from 'next'
import HospitalsPage from '@/components/pages/HospitalsPage'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = params.locale === 'en'
  return {
    title: (isEn ? 'For Hospitals' : 'Per gli ospedali') + ' | MindMedix AI',
    description: isEn
      ? 'MindMedix helps hospitals anticipate workforce capacity gaps, understand operational pressure, evaluate staffing scenarios, and support human-led decisions alongside existing systems.'
      : 'MindMedix aiuta gli ospedali ad anticipare le carenze di capacità della forza lavoro, comprendere la pressione operativa, valutare scenari di staffing e supportare decisioni guidate dall’uomo accanto ai sistemi esistenti.',
  alternates: {
    canonical: `/${params.locale}/hospitals`,
    languages: { en: `/en/hospitals`, it: `/it/hospitals`, 'x-default': `/en/hospitals` },
  },
  }
}

export default function HospitalsPageRoute() {
  return <HospitalsPage />
}
