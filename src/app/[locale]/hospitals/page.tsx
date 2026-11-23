import type { Metadata } from 'next'
import HospitalsPage from '@/components/pages/HospitalsPage'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = params.locale === 'en'
  return {
    title: (isEn ? 'Hospitals' : 'Ospedali') + ' | MindMedix AI',
    description: isEn
      ? 'Hospital workforce intelligence use cases: emergency, inpatient, surgical and critical-care capacity planning for European hospitals.'
      : 'Casi d’uso della forza lavoro ospedaliera: gestione delle emergenze, reparti inpatientsi, programmi chirurgici e area critica per ospedali europei.',
  }
}

export default function HospitalsPageRoute() {
  return <HospitalsPage />
}
