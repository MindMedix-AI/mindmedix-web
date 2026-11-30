import type { Metadata } from 'next'
import SecurityPage from '@/components/pages/SecurityPage'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = params.locale === 'en'
  return {
    title: (isEn ? 'Security & AI' : 'Sicurezza & IA') + ' | MindMedix AI',
    description: isEn
      ? 'Security, privacy and responsible-AI principles of the MindMedix AI operational intelligence platform.'
      : 'Principi di sicurezza, privacy e IA responsabile della piattaforma MindMedix AI.',
  alternates: {
    canonical: `/${params.locale}/security`,
    languages: { en: `/en/security`, it: `/it/security`, 'x-default': `/en/security` },
  },
  }
}

export default function SecurityPageRoute() {
  return <SecurityPage />
}
