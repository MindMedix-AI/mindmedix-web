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
      ? 'Interactive demo: explore how MindMedix AI presents workforce pressure signals for operational planning review. Illustrative operational intelligence, not clinical AI.'
      : 'Demo interattiva: esplora come MindMedix AI presenta segnali di pressione della forza lavoro per la revisione della pianificazione operativa. Intelligenza operativa illustrativa, non IA clinica.',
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
