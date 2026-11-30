import type { Metadata } from 'next'
import ContactPage from '@/components/pages/ContactPage'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = params.locale === 'en'
  return {
    title: (isEn ? 'Contact' : 'Contatti') + ' | MindMedix AI',
    description: isEn
      ? 'Discuss a founding hospital design partnership or speak with the MindMedix AI team about workforce decision intelligence.'
      : 'Discuti una partnership fondatrice con gli ospedali o contatta il team MindMedix AI sulla decision intelligence della forza lavoro.',
  alternates: {
    canonical: `/${params.locale}/contact`,
    languages: { en: `/en/contact`, it: `/it/contact`, 'x-default': `/en/contact` },
  },
  }
}

export default function ContactPageRoute({
  searchParams,
}: {
  searchParams?: { interest?: string }
}) {
  const allowed = new Set(['pilot', 'partnership', 'investment', 'paper', 'other', 'general'])
  const raw = searchParams?.interest
  const interest = raw && allowed.has(raw) ? raw : 'general'
  return <ContactPage initialInterest={interest} />
}
