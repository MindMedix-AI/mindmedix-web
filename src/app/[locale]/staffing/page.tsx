import type { Metadata } from 'next'
import StaffingPage from '@/components/pages/StaffingPage'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = params.locale === 'en'
  return {
    title: (isEn ? 'Staffing Agencies' : 'Agenzie di Staffing') + ' | MindMedix AI',
    description: isEn
      ? 'How MindMedix coordinates hospital staffing with approved external staffing agencies.'
      : 'Come MindMedix coordina il staffing ospedaliero con agenzie esterne approvate.',
  }
}

export default function StaffingPageRoute() {
  return <StaffingPage />
}
