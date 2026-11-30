import type { Metadata } from 'next'
import ResearchPage from '@/components/pages/ResearchPage'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = params.locale === 'en'
  return {
    title: (isEn ? 'Research & Evidence' : 'Ricerca & Prove') + ' | MindMedix AI',
    description: isEn
      ? 'Research and evidence methodology, validation transparency and limitations of the MindMedix AI workforce intelligence platform.'
      : 'Metodologia di ricerca e trasparenza delle prove della piattaforma MindMedix AI di intelligenza della forza lavoro.',
  alternates: {
    canonical: `/${params.locale}/research`,
    languages: { en: `/en/research`, it: `/it/research`, 'x-default': `/en/research` },
  },
  }
}

export default function ResearchPageRoute() {
  return <ResearchPage />
}
