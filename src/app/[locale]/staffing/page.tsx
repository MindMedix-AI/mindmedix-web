import type { Metadata } from 'next'
import StaffingPage from '@/components/pages/StaffingPage'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = params.locale === 'en'
  return {
    title: (isEn ? 'For Staffing Agencies' : 'Per le agenzie per il lavoro') + ' | MindMedix AI',
    description: isEn
      ? 'Explore agency collaboration with MindMedix: structured coordination workflows between hospitals and approved staffing partners, with clear responsibilities, governance, and product maturity.'
      : 'Esplora la collaborazione con MindMedix: flussi di coordinamento strutturati tra ospedali e agenzie per il lavoro approvate, con responsabilità, governance e maturità del prodotto chiare.',
  alternates: {
    canonical: `/${params.locale}/staffing`,
    languages: { en: `/en/staffing`, it: `/it/staffing`, 'x-default': `/en/staffing` },
  },
  }
}

export default function StaffingPageRoute() {
  return <StaffingPage />
}
