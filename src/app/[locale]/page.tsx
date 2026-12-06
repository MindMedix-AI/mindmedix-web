import Nav from '@/components/layout/Nav'
import HomeFooter from '@/components/home/HomeFooter'
import HeroCinematic from '@/components/hero/HeroCinematic'
import HomeProblem from '@/components/home/HomeProblem'
import HomeDecisionLoop from '@/components/home/HomeDecisionLoop'
import HomeCapabilities from '@/components/home/HomeCapabilities'
import HomeProductPreview from '@/components/home/HomeProductPreview'
import HomeIntegrationTeaser from '@/components/home/HomeIntegrationTeaser'
import HomeAiOperations from '@/components/home/HomeAiOperations'
import HomeIntegrationsDeployment from '@/components/home/HomeIntegrationsDeployment'
import HomeTrust from '@/components/home/HomeTrust'
import HomeEvidence from '@/components/home/HomeEvidence'
import HomeEngagement from '@/components/home/HomeEngagement'
import HomeFaq from '@/components/home/HomeFaq'
import HomeFinalCta from '@/components/home/HomeFinalCta'

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <HeroCinematic />
        <HomeProblem />
        <HomeDecisionLoop />
        <HomeCapabilities />
        <HomeProductPreview />
        <HomeIntegrationTeaser />
        <HomeAiOperations />
        <HomeIntegrationsDeployment />
        <HomeTrust />
        <HomeEvidence />
        <HomeEngagement />
        <HomeFaq />
        <HomeFinalCta />
      </main>
      <HomeFooter />
    </>
  )
}
