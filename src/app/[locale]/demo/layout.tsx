import type { Metadata } from 'next'

export async function generateMetadata(
  { params: { locale } }: { params: { locale: string } }
): Promise<Metadata> {
  const isEn = locale === 'en'
  return {
    title: isEn
      ? 'Product Experience | MindMedix AI'
      : 'Esperienza prodotto | MindMedix AI',
    description: isEn
      ? 'The illustrative MindMedix product experience uses fictional data. The earlier demonstration with performance figures is retired.'
      : 'L’esperienza prodotto illustrativa di MindMedix usa dati fittizi. La precedente demo con cifre di performance è stata ritirata.',
    alternates: {
      canonical: `/${locale}/demo`,
    languages: {
      en: '/en/demo',
      it: '/it/demo',
      'x-default': '/en/demo',
    },
    },
  }
}

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
