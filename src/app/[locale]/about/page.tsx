import type { Metadata } from 'next'
import AboutPage from '@/components/pages/AboutPage'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = params.locale === 'en'
  return {
    title: (isEn ? 'About' : 'Chi Siamo') + ' | MindMedix AI',
    description: isEn
      ? 'MindMedix is developing workforce decision intelligence for hospitals, alongside existing systems and with human-led decisions.'
      : 'MindMedix sta sviluppando la decision intelligence della forza lavoro per gli ospedali, accanto ai sistemi esistenti e con decisioni guidate dall’uomo.',
  alternates: {
    canonical: `/${params.locale}/about`,
    languages: { en: `/en/about`, it: `/it/about`, 'x-default': `/en/about` },
  },
  }
}

export default function AboutPageRoute() {
  return <AboutPage />
}
