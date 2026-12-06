import type { Metadata } from 'next'

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = locale === 'en'
  return {
    title: isEn
      ? 'Leadership | MindMedix AI'
      : 'Leadership | MindMedix AI',
    description: isEn
      ? 'Learn about the founder-led company developing workforce decision intelligence for hospitals.'
      : 'Scopri l’azienda guidata dal fondatore che sviluppa la decision intelligence della forza lavoro per gli ospedali.',
    alternates: {
      canonical: `/${locale}/team`,
    languages: {
      en: '/en/team',
      it: '/it/team',
      'x-default': '/en/team',
    },
      types: {
        'application/rss+xml': '/feed.xml',
      },
    },
  }
}

export default function TeamLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

