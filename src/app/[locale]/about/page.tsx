import type { Metadata } from 'next'
import AboutPage from '@/components/pages/AboutPage'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = params.locale === 'en'
  return {
    title: (isEn ? 'About' : 'Chi Siamo') + ' | MindMedix AI',
    description: isEn
      ? 'MindMedix AI: operational excellence for hospitals through predictive workforce intelligence.'
      : 'MindMedix AI: eccellenza operativa per gli ospedali attraverso l’intelligenza predittiva della forza lavoro.',
  }
}

export default function AboutPageRoute() {
  return <AboutPage />
}
