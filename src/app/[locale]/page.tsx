import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import HeroCinematic from '@/components/hero/HeroCinematic'
import InstitutionalProblem from '@/components/sections/InstitutionalProblem'
import PlatformCapabilities from '@/components/sections/PlatformCapabilities'
import HowItWorksFlow from '@/components/sections/HowItWorksFlow'
import ProductExperience from '@/components/sections/ProductExperience'
import HospitalUseCases from '@/components/sections/HospitalUseCases'
import AgencyCollaboration from '@/components/sections/AgencyCollaboration'
import IntegrationArchitecture from '@/components/sections/IntegrationArchitecture'
import SecurityResponsibility from '@/components/sections/SecurityResponsibility'
import ResearchEvidence from '@/components/sections/ResearchEvidence'
import FounderMessage from '@/components/sections/FounderMessage'
import PilotProgramme from '@/components/sections/PilotProgramme'
import FaqSection from '@/components/sections/FaqSection'
import FinalCta from '@/components/sections/FinalCta'

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <HeroCinematic />
        <InstitutionalProblem />
        <PlatformCapabilities />
        <HowItWorksFlow />
        <ProductExperience />
        <HospitalUseCases />
        <AgencyCollaboration />
        <IntegrationArchitecture />
        <SecurityResponsibility />
        <ResearchEvidence />
        <FounderMessage />
        <PilotProgramme />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
