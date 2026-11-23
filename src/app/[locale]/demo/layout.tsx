import type { Metadata } from 'next'

export async function generateMetadata(
  { params: { locale } }: { params: { locale: string } }
): Promise<Metadata> {
  const isEn = locale === 'en'
  return {
    title: isEn
      ? 'Live Demo — MindMedix AI | Hospital Staffing Risk Prediction'
      : 'Demo Live — MindMedix AI | Previsione Rischio Personale Ospedaliero',
    description: isEn
      ? 'Interactive demo: see how MindMedix AI predicts staffing crises 3 weeks in advance, validated on real hospital wards. Operational intelligence, not clinical AI.'
      : 'Demo interattiva: scopri come MindMedix AI prevede le crisi del personale 3 settimane prima, validata su reparti ospedalieri reali. Intelligenza operativa, non IA clinica.',
    alternates: {
      canonical: `/${locale}/demo`,
      types: {
        'application/rss+xml': '/feed.xml',
      },
    },
  }
}

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
