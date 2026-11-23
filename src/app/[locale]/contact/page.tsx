import type { Metadata } from 'next'
import ContactPage from '@/components/pages/ContactPage'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = params.locale === 'en'
  return {
    title: (isEn ? 'Contact' : 'Contatti') + ' | MindMedix AI',
    description: isEn
      ? 'Request a hospital pilot or speak with the MindMedix AI team about workforce intelligence.'
      : 'Richiedi un pilot ospedaliero o contattaci per la piattaforma MindMedix AI.',
  }
}

export default function ContactPageRoute({
  searchParams,
}: {
  searchParams?: { interest?: string }
}) {
  const interest = searchParams?.interest === 'pilot' ? 'pilot' : 'general'
  return <ContactPage initialInterest={interest} />
}
